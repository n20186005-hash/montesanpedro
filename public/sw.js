// Retire only this guide's legacy cache after the browser receives this update.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(caches.delete('montesanpedro-v1').then(()=>self.registration.unregister()).then(()=>self.clients.claim())));
