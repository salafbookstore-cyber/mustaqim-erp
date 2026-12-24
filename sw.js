self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    const url = req.url || '';

    // Jangan pernah cegat request selain GET atau request ke Supabase / API eksternal
    if (req.method !== 'GET' || url.includes('supabase.co') || !url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        fetch(req).catch(async () => {
            const cached = await caches.match(req);
            return cached || Response.error();
        })
    );
});