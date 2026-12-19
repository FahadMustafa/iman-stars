// Cast to Screen relay for node server.js: a small RFC 6455 WebSocket server plus the same room protocol
// as cast-worker/index.js (the hosted Durable Object). Keep the two in step. No dependencies.
const crypto = require('node:crypto');

const CAST_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0 or 1: easy to read off a TV
const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
const TOKEN_RE = /^[a-zA-Z0-9_-]{12,64}$/;
const MAX_BYTES = 65536;
const IDLE_MS = 2 * 60 * 60 * 1000;
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const isValidCode = (code) => typeof code === 'string' && CODE_RE.test(code);
const isValidToken = (token) => typeof token === 'string' && TOKEN_RE.test(token);
const other = (role) => (role === 'tv' ? 'host' : 'tv');
const utf8 = new TextDecoder('utf-8', { fatal: true });

function frame(opcode, payload) {
  const len = payload.length;
  const head = len < 126 ? Buffer.from([0x80 | opcode, len])
    : len < 65536 ? Buffer.from([0x80 | opcode, 126, len >> 8, len & 255])
      : Buffer.concat([Buffer.from([0x80 | opcode, 127]), (() => { const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(len)); return b; })()]);
  return Buffer.concat([head, payload]);
}

// One client connection: parses masked frames from any TCP chunking and reassembles fragmented messages.
class Conn {
  constructor(socket, onText, onGone) {
    this.socket = socket;
    this.onText = onText;
    this.onGone = onGone;
    this.buf = Buffer.alloc(0);
    this.parts = null; // fragments of a message in progress
    this.closing = false;
    socket.setNoDelay(true);
    socket.on('data', (chunk) => this.read(chunk));
    socket.on('close', () => this.onGone(this));
    socket.on('error', () => socket.destroy());
  }

  send(text) {
    if (!this.closing && this.socket.writable) this.socket.write(frame(0x1, Buffer.from(text, 'utf8')));
  }

  close(code, reason = '') {
    if (this.closing) return;
    this.closing = true;
    const body = Buffer.alloc(2);
    body.writeUInt16BE(code);
    if (this.socket.writable) this.socket.end(frame(0x8, Buffer.concat([body, Buffer.from(reason, 'utf8')])));
    // Give the client a moment to finish the close handshake, then cut the TCP connection.
    setTimeout(() => this.socket.destroy(), 1000).unref();
  }

  read(chunk) {
    this.buf = this.buf.length ? Buffer.concat([this.buf, chunk]) : chunk;
    while (!this.closing && this.buf.length >= 2) {
      const b0 = this.buf[0];
      const b1 = this.buf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      if ((b1 & 0x80) === 0) return this.close(1002, 'unmasked'); // clients must mask
      let len = b1 & 0x7f;
      let at = 2;
      if (len === 126) {
        if (this.buf.length < 4) return;
        len = this.buf.readUInt16BE(2);
        at = 4;
      } else if (len === 127) {
        if (this.buf.length < 10) return;
        const big = this.buf.readBigUInt64BE(2);
        len = big > BigInt(MAX_BYTES) ? MAX_BYTES + 1 : Number(big);
        at = 10;
      }
      const pending = this.parts ? this.parts.reduce((n, p) => n + p.length, 0) : 0;
      if (len + pending > MAX_BYTES) return this.close(4013, 'too_large');
      if (this.buf.length < at + 4 + len) return; // wait for the rest of the frame
      const mask = this.buf.subarray(at, at + 4);
      const payload = Buffer.from(this.buf.subarray(at + 4, at + 4 + len));
      for (let i = 0; i < len; i++) payload[i] ^= mask[i & 3];
      this.buf = this.buf.subarray(at + 4 + len);
      this.handle(fin, opcode, payload);
    }
  }

  handle(fin, opcode, payload) {
    if (opcode === 0x8) {
      const code = payload.length >= 2 ? payload.readUInt16BE(0) : 1000;
      return this.close(code === 1005 || code === 1006 || code < 1000 ? 1000 : code);
    }
    if (opcode === 0x9) return this.socket.write(frame(0xa, payload));
    if (opcode === 0xa) return undefined;
    if (opcode === 0x1 || opcode === 0x2) {
      if (this.parts) return this.close(1002, 'interleaved');
      this.parts = [payload];
      this.opcode = opcode;
    } else if (opcode === 0x0 && this.parts) {
      this.parts.push(payload);
    } else {
      return this.close(1002, 'bad_opcode');
    }
    if (!fin) return undefined;
    const data = Buffer.concat(this.parts);
    this.parts = null;
    if (this.opcode !== 0x1) return undefined; // the protocol is JSON text only
    let text;
    try { text = utf8.decode(data); } catch { return this.close(1007, 'bad_utf8'); }
    return this.onText(this, text);
  }
}

function attachCastRelay(server, { path = '/api/cast', idleMs = IDLE_MS, allow = () => true } = {}) {
  const rooms = new Map(); // code -> { tvToken, hostToken, tv, host, timer }

  const send = (conn, msg) => conn?.send(JSON.stringify(msg));
  // Close without telling the peer: rejects, replacements and unpair.
  const drop = (room, conn, code, reason) => {
    conn.gone = true;
    if (room && room[conn.role] === conn) room[conn.role] = null;
    conn.close(code, reason);
  };
  const touch = (code, room) => {
    clearTimeout(room.timer);
    room.timer = setTimeout(() => {
      // Two hours with no traffic: close everything and forget the room.
      for (const conn of [room.tv, room.host]) if (conn) drop(room, conn, 1000, 'idle');
      rooms.delete(code);
    }, idleMs);
    room.timer.unref();
  };

  function join(conn, code, token) {
    if (!rooms.has(code)) rooms.set(code, { tvToken: null, hostToken: null, tv: null, host: null, timer: null });
    const room = rooms.get(code);
    conn.room = room;
    if (conn.role === 'tv') {
      // A new TV may only claim a free room: while a phone holds the pairing, only the paired TV's token gets in.
      if (room.tvToken !== token && (room.tv || room.hostToken)) return drop(null, conn, 4009, 'room_in_use');
      if (room.tv) drop(room, room.tv, 4010, 'replaced');
      if (room.tvToken !== token) {
        // A new TV claims a free code: forget the previous pairing.
        room.tvToken = token;
        room.hostToken = null;
        if (room.host) drop(room, room.host, 4004, 'no_tv');
      }
      room.tv = conn;
      send(conn, { type: 'welcome', role: 'tv', code, paired: !!room.host });
      send(room.host, { type: 'peer', role: 'tv', connected: true });
    } else {
      if (!room.tv || !room.tvToken) {
        if (!room.tvToken) rooms.delete(code);
        return drop(null, conn, 4004, 'no_tv');
      }
      if (room.hostToken && room.hostToken !== token) return drop(null, conn, 4003, 'room_locked');
      if (room.host) drop(room, room.host, 4010, 'replaced');
      room.hostToken = token;
      room.host = conn;
      send(conn, { type: 'welcome', role: 'host', code, paired: true });
      send(room.tv, { type: 'peer', role: 'host', connected: true });
    }
    return touch(code, room);
  }

  function onText(conn, text) {
    const { room, role } = conn;
    if (conn.gone || !room) return;
    let msg;
    try { msg = JSON.parse(text); } catch { return; }
    if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return;
    touch(conn.code, room);
    if (msg.type === 'ping') return send(conn, { type: 'pong' });
    if (msg.type === 'unpair') {
      room.hostToken = null;
      send(room[other(role)], { type: 'unpaired', by: role });
      // The controller leaves either way, so the TV goes back to showing its pairing code.
      if (room.host) drop(room, room.host, 1000, 'unpaired');
      return;
    }
    room[other(role)]?.send(text);
  }

  function onGone(conn) {
    if (conn.gone || !conn.room) return;
    conn.gone = true;
    const { room, role } = conn;
    if (room[role] === conn) room[role] = null;
    // Tokens stay, so a phone that slept or a TV that dropped Wi-Fi can reconnect into the same room.
    send(room[other(role)], { type: 'peer', role, connected: false });
    touch(conn.code, room);
  }

  server.on('upgrade', (req, socket) => {
    const url = new URL(req.url, 'http://localhost');
    const key = req.headers['sec-websocket-key'];
    if (url.pathname !== path || String(req.headers.upgrade).toLowerCase() !== 'websocket' || !key) {
      socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
      return;
    }
    if (!allow(req)) {
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      return;
    }
    const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    const conn = new Conn(socket, onText, onGone);
    const role = url.searchParams.get('role');
    const code = (url.searchParams.get('code') || '').toUpperCase();
    const token = url.searchParams.get('token') || '';
    if ((role !== 'tv' && role !== 'host') || !isValidCode(code) || !isValidToken(token)) return conn.close(4000, 'bad_params');
    conn.role = role;
    conn.code = code;
    return join(conn, code, token);
  });
  return { rooms };
}

module.exports = { attachCastRelay, CAST_CHARS, isValidCode, isValidToken };
