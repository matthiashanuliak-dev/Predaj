self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Necháva všetky požiadavky (vrátane Google Apps Script API) prechádzať priamo
});
