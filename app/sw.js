// منهجي service worker: small app shell, lesson data network-first with a short timeout (falls back to cache), everything else cache-first
const V = 'mz-v13', SHELL = ['./', 'index.html', 'base.css', 'ui.css', 'gate.css', 'app.js', 'install.js', 'catalog.js', 'media.js', 'manifest.webmanifest', 'img/lg_mark.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => { }))))); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
const put = (r, res) => { if (res && res.status === 200) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)).catch(() => { }) } return res };
// network first, but if the network is slow and we have a cached copy, use the copy after `ms`
const netFirst = (r, ms, fallbackNav) => caches.match(r).then(hit => {
  const net = fetch(r, new URL(r.url).pathname.startsWith('/data/') ? { cache: 'reload' } : undefined).then(res => put(r, res));
  const slow = hit ? new Promise(ok => setTimeout(() => ok(hit), ms)) : null;
  return (slow ? Promise.race([net.catch(() => hit), slow]) : net).catch(() => hit || (fallbackNav ? caches.match('index.html') : Response.error()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return; const u = new URL(r.url);
  if (u.pathname.endsWith('.apk') || /\.mp3$/.test(u.pathname)) return;
  const fresh = u.origin === location.origin && /\/(data|images)\//.test(u.pathname) || /catalog\.js$|media\.js$|config\.js$|\.css$|app\.js$/.test(u.pathname);
  if (fresh || r.mode === 'navigate') e.respondWith(netFirst(r, 3500, r.mode === 'navigate'));
  else e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => (u.origin === location.origin || /fonts\.(googleapis|gstatic)/.test(u.host)) ? put(r, res) : res)));
});
