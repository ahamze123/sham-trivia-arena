/**
 * Offline support. vite.config.ts fills in the two file lists at build time.
 * - core: page, code, styles, fonts → saved when the app is installed
 * - media: pictures and sounds → saved quietly in the background after the first visit
 */
const CORE = __CORE__;
const MEDIA = __MEDIA__;
const CORE_CACHE = 'sham-core-__CORE_HASH__';
const MEDIA_CACHE = 'sham-media-__MEDIA_HASH__';
const ROOT = self.registration.scope;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CORE_CACHE)
      .then((cache) => cache.addAll(CORE.map((f) => new Request(ROOT + f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CORE_CACHE && k !== MEDIA_CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

async function downloadMedia() {
  const cache = await caches.open(MEDIA_CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const missing = MEDIA.map((f) => ROOT + f).filter((url) => !have.has(new URL(url).href));
  for (let i = 0; i < missing.length; i += 6) {
    await Promise.all(missing.slice(i, i + 6).map((url) => cache.add(url).catch(() => {})));
  }
}

self.addEventListener('message', (event) => {
  if (event.data === 'download-media') event.waitUntil(downloadMedia());
});

/** Audio players ask for byte ranges; answer them from the saved file. */
async function sliceRange(request, response) {
  const range = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || '');
  if (!range) return response;
  const data = await response.arrayBuffer();
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), data.byteLength - 1) : data.byteLength - 1;
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${data.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

async function freshPage(request) {
  try {
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 5000));
    const response = await Promise.race([fetch(request, { cache: 'no-cache' }), timeout]);
    if (response.ok) return response;
    throw new Error(String(response.status));
  } catch {
    const saved = await caches.match(ROOT + 'index.html');
    return saved || fetch(request);
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  if (request.mode === 'navigate') {
    event.respondWith(freshPage(request));
    return;
  }
  event.respondWith(
    caches.match(request.url, { ignoreSearch: true }).then((hit) => {
      if (hit) return request.headers.has('range') ? sliceRange(request, hit) : hit;
      return fetch(request);
    })
  );
});
