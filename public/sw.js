// Naikkan versi ini setiap kali mengubah sw.js atau gambar
const CACHE = 'alfarid-v1';

const CORE = [
    '/',
    '/manifest.webmanifest',
    '/af-logo.svg',
    '/images/pwa/icon-192.png',
    '/images/pwa/icon-512.png',
    '/assets/alfarid-person.webp',
    '/assets/home-bg.jpg',
    '/assets/mediarent.jpg',
    '/assets/sidesa.png'
];

const OFFLINE_HTML = '<!DOCTYPE html><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>ALFARID - Offline</title>' +
    '<body style="background:#000;color:#00ff66;font-family:monospace;text-align:center;padding-top:40vh">' +
    'Kamu sedang offline. Sambungkan internet lalu coba lagi.</body>';

// Simpan CSS dan JS hasil build Vite
async function cacheBuild(cache) {
    const response = await fetch('/build/manifest.json', { cache: 'no-store' });
    if (!response.ok) return;
    const files = new Set();
    Object.values(await response.json()).forEach(function (item) {
        [item.file].concat(item.css || [], item.assets || []).forEach(function (f) {
            files.add('/build/' + f);
        });
    });
    await Promise.allSettled([...files].map(function (f) { return cache.add(f); }));
}

self.addEventListener('install', function (event) {
    event.waitUntil((async function () {
        const cache = await caches.open(CACHE);
        await Promise.allSettled(CORE.map(function (url) { return cache.add(url); }));
        await cacheBuild(cache).catch(function () {});
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', function (event) {
    event.waitUntil((async function () {
        const keys = await caches.keys();
        await Promise.all(keys.filter(function (k) { return k !== CACHE; })
            .map(function (k) { return caches.delete(k); }));
        await self.clients.claim();
    })());
});

async function networkFirst(request) {
    const cache = await caches.open(CACHE);
    try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
    } catch (error) {
        return (await cache.match(request)) || (await cache.match('/')) ||
            new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
}

async function cacheFirst(request) {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request);
    if (saved) return saved;
    const response = await fetch(request);
    if (response.ok || response.type === 'opaque') await cache.put(request, response.clone());
    return response;
}

self.addEventListener('fetch', function (event) {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== 'GET' || request.headers.has('range') || url.pathname.endsWith('.mp4')) return;

    if (request.mode === 'navigate') {
        event.respondWith(networkFirst(request));
        return;
    }

    const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
    const isStatic = url.origin === self.location.origin &&
        (url.pathname.startsWith('/build/') || url.pathname.startsWith('/assets/') ||
         url.pathname.startsWith('/images/pwa/') || url.pathname === '/af-logo.svg');

    if (isFont || isStatic) event.respondWith(cacheFirst(request));
});