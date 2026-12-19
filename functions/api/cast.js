// Cast to Screen: upgrades /api/cast?role=<tv|host>&code=<XXXX>&token=<token> to a WebSocket in the
// room's Durable Object (cast-worker/, bound as CAST_ROOM). Nothing about the family passes through here.

const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/; // CAST_CHARS in tools/cast-relay.js
const TOKEN_RE = /^[a-zA-Z0-9_-]{12,64}$/;
const MAX_PER_HOUR = 120;

const json = (status, value) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

export async function onRequestGet({ request, env }) {
  if (request.headers.get('Upgrade') !== 'websocket') return json(426, { error: 'websocket_required' });
  const url = new URL(request.url);
  const role = url.searchParams.get('role');
  const code = (url.searchParams.get('code') || '').toUpperCase();
  const token = url.searchParams.get('token') || '';
  if ((role !== 'tv' && role !== 'host') || !CODE_RE.test(code) || !TOKEN_RE.test(token)) {
    return json(400, { error: 'bad_params' });
  }
  if (!env.CAST_ROOM) return json(503, { error: 'cast_unavailable' });

  if (env.STORE) {
    const limitKey = `rl:cast:${request.headers.get('CF-Connecting-IP') || 'unknown'}`;
    const used = Number(await env.STORE.get(limitKey)) || 0;
    if (used >= MAX_PER_HOUR) return json(429, { error: 'slow' });
    await env.STORE.put(limitKey, String(used + 1), { expirationTtl: 3600 });
  }

  url.searchParams.set('code', code);
  return env.CAST_ROOM.get(env.CAST_ROOM.idFromName(code)).fetch(new Request(url, request));
}
