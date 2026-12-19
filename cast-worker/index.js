// Cast to Screen relay: one Durable Object per 4-character room code pairs a TV with one controller (host).
// Uses the WebSocket Hibernation API, so an idle room costs nothing. Storage holds only the two random
// connection tokens that lock the room: never family codes, names or games.
// Keep the protocol in step with tools/cast-relay.js (the local node server.js relay).
import { DurableObject } from 'cloudflare:workers';

// Room codes use CAST_CHARS from tools/cast-relay.js: no I, L, O, 0 or 1.
const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/;
const TOKEN_RE = /^[a-zA-Z0-9_-]{12,64}$/;
const MAX_BYTES = 65536;
const IDLE_MS = 2 * 60 * 60 * 1000;
const OPEN = 1;
const other = (role) => (role === 'tv' ? 'host' : 'tv');

export class CastRoom extends DurableObject {
  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('websocket_required', { status: 426 });
    const url = new URL(request.url);
    const role = url.searchParams.get('role');
    const code = (url.searchParams.get('code') || '').toUpperCase();
    const token = url.searchParams.get('token') || '';
    const { 0: client, 1: server } = new WebSocketPair();
    // Accept first and close with a code, so the browser learns why it was turned away.
    this.ctx.acceptWebSocket(server, [role === 'tv' || role === 'host' ? role : 'bad']);
    server.serializeAttachment({ role, token });
    if ((role !== 'tv' && role !== 'host') || !CODE_RE.test(code) || !TOKEN_RE.test(token)) {
      this.drop(server, 4000, 'bad_params');
    } else {
      await this.join(server, role, code, token);
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  // Open sockets for a role, leaving out ones this room already closed on purpose.
  live(role, except) {
    return this.ctx.getWebSockets(role).filter((ws) => ws !== except && ws.readyState === OPEN && !ws.deserializeAttachment()?.gone);
  }

  // Close without telling the peer: used for rejects, replacements and unpair.
  drop(ws, code, reason) {
    try {
      ws.serializeAttachment({ ...ws.deserializeAttachment(), gone: true });
      ws.close(code, reason);
    } catch { /* already closed */ }
  }

  send(ws, msg) {
    try { ws.send(JSON.stringify(msg)); } catch { /* peer went away */ }
  }

  async state() {
    const s = await this.ctx.storage.get(['tvToken', 'hostToken']);
    return { tvToken: s.get('tvToken') ?? null, hostToken: s.get('hostToken') ?? null };
  }

  async touch() {
    await this.ctx.storage.setAlarm(Date.now() + IDLE_MS);
  }

  async join(ws, role, code, token) {
    const room = await this.state();
    if (role === 'tv') {
      const tvs = this.live('tv', ws);
      if (tvs.length && room.tvToken !== token) return this.drop(ws, 4009, 'room_in_use');
      for (const old of tvs) this.drop(old, 4010, 'replaced');
      if (room.tvToken !== token) {
        // A new TV claims a free code: forget the previous pairing.
        await this.ctx.storage.put({ tvToken: token });
        await this.ctx.storage.delete('hostToken');
        for (const h of this.live('host', ws)) this.drop(h, 4004, 'no_tv');
      }
      const hosts = this.live('host', ws);
      this.send(ws, { type: 'welcome', role, code, paired: hosts.length > 0 });
      for (const h of hosts) this.send(h, { type: 'peer', role: 'tv', connected: true });
    } else {
      const tvs = this.live('tv', ws);
      if (!tvs.length || !room.tvToken) return this.drop(ws, 4004, 'no_tv');
      if (room.hostToken && room.hostToken !== token) return this.drop(ws, 4003, 'room_locked');
      for (const old of this.live('host', ws)) this.drop(old, 4010, 'replaced');
      await this.ctx.storage.put({ hostToken: token });
      this.send(ws, { type: 'welcome', role, code, paired: true });
      for (const tv of tvs) this.send(tv, { type: 'peer', role: 'host', connected: true });
    }
    await this.touch();
  }

  async webSocketMessage(ws, message) {
    const { role, gone } = ws.deserializeAttachment() || {};
    if (gone || (role !== 'tv' && role !== 'host')) return;
    const bytes = typeof message === 'string' ? new TextEncoder().encode(message).length : message.byteLength;
    if (bytes > MAX_BYTES) return this.drop(ws, 4013, 'too_large');
    if (typeof message !== 'string') return;
    let msg;
    try { msg = JSON.parse(message); } catch { return; }
    if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return;
    await this.touch();
    if (msg.type === 'ping') return this.send(ws, { type: 'pong' });
    if (msg.type === 'unpair') {
      await this.ctx.storage.delete('hostToken');
      for (const peer of this.live(other(role), ws)) this.send(peer, { type: 'unpaired', by: role });
      // The controller leaves either way, so the TV goes back to showing its pairing code.
      for (const h of this.live('host')) this.drop(h, 1000, 'unpaired');
      return;
    }
    for (const peer of this.live(other(role), ws)) peer.send(message);
  }

  async webSocketClose(ws, code) {
    const { role, gone } = ws.deserializeAttachment() || {};
    this.drop(ws, code === 1005 || code === 1006 ? 1000 : code, 'bye'); // completes the close handshake
    if (gone || (role !== 'tv' && role !== 'host')) return;
    // Tokens stay, so a phone that slept or a TV that dropped Wi-Fi can reconnect into the same room.
    if (!this.live(role).length) for (const peer of this.live(other(role))) this.send(peer, { type: 'peer', role, connected: false });
    await this.touch();
  }

  async webSocketError(ws) {
    await this.webSocketClose(ws, 1006);
  }

  // Two hours with no traffic: close everything and forget the room.
  async alarm() {
    for (const ws of this.ctx.getWebSockets()) this.drop(ws, 1000, 'idle');
    await this.ctx.storage.deleteAll();
  }
}

export default {
  // Clients connect through the Pages Function at /api/cast, which forwards to the room's Durable Object.
  fetch() {
    return new Response('Not found', { status: 404 });
  },
};
