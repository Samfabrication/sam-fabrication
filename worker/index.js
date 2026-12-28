// Edge entry for samfabrication.in.
// Sends every plain-HTTP request and every www request to the single canonical
// origin (https://samfabrication.in) with a 301, so Google sees one version of
// each page. All other requests are served from the static build in ./dist
// (including _headers and _redirects rules).
const CANONICAL_HOST = 'samfabrication.in';
const SITE_HOSTS = new Set([CANONICAL_HOST, `www.${CANONICAL_HOST}`]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (SITE_HOSTS.has(url.hostname) && (url.protocol === 'http:' || url.hostname !== CANONICAL_HOST)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
