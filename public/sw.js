// Self-cleaning Service Worker killer: wipes all old caches and unregisters itself
// so static deploys on GitHub Pages NEVER serve stale HTML or cause blank screens.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) =>
        Promise.all(
          clients.map((client) => {
            if ('navigate' in client) {
              return client.navigate(client.url).catch(() => {});
            }
            return Promise.resolve();
          })
        )
      )
  );
});
