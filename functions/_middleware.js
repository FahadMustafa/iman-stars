// Send www.iman-stars.com to the bare domain so there is one address to share and index.
// shortcut: dist/_routes.json limits functions to / and /api/*, so deeper www paths are served as-is
// (canonical covers search); switch to a Cloudflare Redirect Rule if that ever matters.
export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname !== 'www.iman-stars.com') return next();
  url.hostname = 'iman-stars.com';
  return Response.redirect(url.toString(), 301);
}
