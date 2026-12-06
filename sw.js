// Service worker de despedida: borra las cachés de la versión vieja, se desregistra y recarga las pestañas abiertas
// (que entonces cargan index.html, que redirige a https://betting-carlos.vercel.app/).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
