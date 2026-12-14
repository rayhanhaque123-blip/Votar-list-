const CACHE_NAME = 'vis-offline-v1';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
const PDFJS_FILES = [
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];
self.addEventListener('install', event => {
 event.waitUntil((async () => {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_FILES);
  await Promise.allSettled(PDFJS_FILES.map(async url => {
   const response = await fetch(url, {mode:'cors', cache:'reload'});
   if (response.ok) await cache.put(url, response);
  }));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('vis-offline-') && k !== CACHE_NAME).map(k => caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET') return;
 const url = new URL(req.url);
 const pdfjs = PDFJS_FILES.includes(req.url);
 if (!pdfjs && url.origin !== self.location.origin) return;
 event.respondWith((async () => {
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(req) || await cache.match(req.url);
  if (hit) return hit;
  try {
   const response = await fetch(req);
   if (response.ok || response.type === 'opaque') cache.put(req, response.clone());
   return response;
  } catch (e) {
   if (req.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
   return Response.error();
  }
 })());
});
