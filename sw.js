// Hält den Kalender offline bereit. Verschlüsselte Bilder tragen ihren Fingerabdruck im Namen und ändern sich nie.
const CACHE = 'jahr-64153eb08b', PICTURES = 'jahr-bilder'
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "app.js?v=64153eb08b", "app.css?v=64153eb08b", "schloesser.json", "worte/", "bilder/", "karte/", "klang/"])).then(() => self.skipWaiting())))
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== PICTURES).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin) return
  if (url.pathname.includes('/b/')) {
    event.respondWith(caches.open(PICTURES).then(async c => (await c.match(event.request)) ?? fetch(event.request).then(r => { if (r.ok) c.put(event.request, r.clone()); return r })))
    return
  }
  // Alles andere: erst das Netz, damit neue Tage ankommen, sonst der Vorrat.
  event.respondWith(fetch(event.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(event.request, copy)) } return r }).catch(() => caches.match(event.request, { ignoreSearch: true })))
})
