/* ALFARID PWA Service Worker */
const CACHE_VERSION = 'alfarid-pwa-v1';
const APP_CACHE = `${CACHE_VERSION}-app`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const OFFLINE_URL = '/offline.html';
const PRECACHE_URLS = [
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/images/pwa/icon-192.png',
  '/images/pwa/icon-512.png',
  '/images/pwa/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    await cache.addAll(PRECACHE_URLS);
    // Simpan halaman utama ketika instalasi berlangsung agar bisa dibuka offline.
    try {
      const response = await fetch('/', { cache: 'reload', credentials: 'same-origin' });
      if (response.ok && response.type === 'basic') await cache.put('/', response.clone());
    } catch (_) {
      // Offline fallback tetap tersedia jika instalasi dilakukan saat koneksi terbatas.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('alfarid-pwa-') && ![APP_CACHE, RUNTIME_CACHE].includes(key)).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxItems) await cache.delete(keys[0]);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return; // Jangan cache pengiriman formulir/contact atau request mutasi.

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Font/API eksternal tidak diambil alih.
  if (url.pathname.endsWith('.mp4') || url.pathname.includes('/contact')) return; // Hindari cache video besar dan endpoint form.

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(APP_CACHE);
          await cache.put(request, response.clone());
          if (url.pathname === '/') await cache.put('/', response.clone());
        }
        return response;
      } catch (_) {
        const cache = await caches.open(APP_CACHE);
        return (await cache.match(request)) || (await cache.match('/')) || (await cache.match(OFFLINE_URL));
      }
    })());
    return;
  }

  // Aset lokal: cache-first, lalu perbarui cache dari jaringan.
  event.respondWith((async () => {
    const cache = await caches.open(RUNTIME_CACHE);
    const cached = await cache.match(request);
    const network = fetch(request).then((response) => {
      if (response && response.ok && response.type === 'basic') {
        cache.put(request, response.clone());
        trimCache(RUNTIME_CACHE, 80);
      }
      return response;
    }).catch(() => null);
    return cached || (await network) || Response.error();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
