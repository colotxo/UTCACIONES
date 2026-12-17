self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
// Online-only: no Cache Storage, no API interception, no offline data.
self.addEventListener('fetch', event => { if (event.request.mode === 'navigate' && new URL(event.request.url).origin === self.location.origin) event.respondWith(fetch(event.request, {cache:'no-store'})); });

// UTCACIONES v1.3.20
