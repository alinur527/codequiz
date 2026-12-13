const files=["192.png","512.png","apple.png","index.html","logo.svg","manifest.webmanifest","mask.png","studio.svg","assets/dashboard-C81xuCTf.js","assets/index-DIIwC6n_.css","assets/index-DjEkFMfL.js","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2"], version="353afdac48b76206";
/* global files, version */
const prefix = 'codequiz:' + self.registration.scope + ':'
const name = prefix + version
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(name)
      .then((cache) =>
        cache.addAll(
          files.map((f) => new Request(new URL(f, self.registration.scope), { cache: 'reload' })),
        ),
      ),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  e.respondWith(
    (async () => {
      const cache = await caches.open(name)
      return (
        (await cache.match(r.mode === 'navigate' ? 'index.html' : r, {
          ignoreSearch: true,
          ignoreVary: true,
        })) || fetch(r)
      )
    })(),
  )
})
