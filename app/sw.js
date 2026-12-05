// منهجي service worker: app shell cache-first, lesson data network-first (so GitHub updates show at once, offline still works)
const V = 'mz-v4', SHELL = ['./', 'index.html', 'base.css', 'ui.css', 'gate.css', 'app.js', 'install.js', 'catalog.js', 'media.js', 'manifest.webmanifest',
  'fonts/Cairo.ttf', 'fonts/Poppins-Bold.ttf', 'fonts/Poppins-Medium.ttf', 'fonts/fa.woff2', 'img/logo.png', 'img/lg_mark.png', 'img/lg_word.png', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  if (u.pathname.endsWith('.apk')) return;                         // never cache the installer
  const fresh = u.origin === location.origin && /\/(data|images)\//.test(u.pathname) || /catalog\.js$|media\.js$|config\.js$|\.css$|app\.js$/.test(u.pathname);
  if (fresh || r.mode === 'navigate') {                            // network first
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)) } return res })
      .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else {                                                         // cache first (fonts, icons, audio already heard)
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && (u.origin === location.origin || /fonts\.(googleapis|gstatic)/.test(u.host))) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)) } return res })));
  }
});
