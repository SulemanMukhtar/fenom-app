// Keeps the app opening when GitHub Pages is slow or the phone is offline, and saves Pages' bandwidth when many people arrive at once.
// The page (index.html) comes from the network first, so a new release shows at once; its hashed files never change, so they are kept.
// The API is never touched: answers about players and matches are never stored here. Written by hand, with no outside code.
const CACHE = 'fenom-shell-v2'; // v2: drops any page an older worker kept under a script's name
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Each release adds new file names, so old ones are let go: the newest MOST stay, which is several releases' worth.
const MOST = 200;
const trim = () => caches.open(CACHE).then(async (c) => { const keys = (await c.keys()).filter((k) => k.url.includes('/assets/')); await Promise.all(keys.slice(0, Math.max(0, keys.length - MOST)).map((k) => c.delete(k))); });
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  const scope = new URL(self.registration.scope).pathname;
  if (req.mode === 'navigate') { // the page: fresh when online, the last one kept when not
    e.respondWith(fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(scope, copy)); } return res.status >= 500 ? caches.match(scope).then((r) => r ?? res) : res; }) // down, but there: the app opens and says so itself
      .catch(() => caches.match(scope).then((r) => r ?? Response.error())));
    return;
  }
  if (url.pathname.startsWith(`${scope}assets/`)) { // named by their contents, so a kept copy is always right
    e.respondWith(caches.match(req).then((hit) => hit ?? fetch(req).then((res) => {
      // A missing file can come back as the page itself (Firebase sends index.html for unknown paths), so HTML is never kept under a file's name.
      if (res.ok && !(res.headers.get('content-type') ?? '').includes('text/html')) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).then(trim)); }
      return res;
    })));
  }
});
