/* PAM PUBLIC APP-SHELL CACHE
   Never cache account pages, API calls, payment data, uploads or private creator data.
*/
'use strict';
const CACHE_NAME = 'pam-public-shell-v6';
const APP_SHELL = [
  './',
  './index.html',
  './pam-mobile.css',
  './pam-professional-navigation.css',
  './pam-homepage-professional.css',
  './pam-cultural-mini-icons.css',
  './pam-cultural-mini-icons.js',
  './pam-cultural-mini-icons.svg',
  './pam-professional-navigation.js',
  './pam-mobile-navigation.js',
  './pam-accessibility.js',
  './pam-language-system.js',
  './pam-mobile-pwa.js',
  './manifest.webmanifest',
  './pam-app-icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL.map(path => new Request(path, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('pam-public-shell-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
        }
        return response;
      }).catch(async () => {
        return (await caches.match('./index.html')) || new Response(
          '<!doctype html><title>PAM offline</title><meta name="viewport" content="width=device-width,initial-scale=1"><main style="font:16px Arial;padding:2rem;background:#071426;color:white;min-height:100vh"><h1>Pacific AI Music</h1><p>You are offline. Reconnect to access the latest platform features and your account.</p></main>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      })
    );
    return;
  }
  if (url.pathname.endsWith('.css') || url.pathname.endsWith('.js') || url.pathname.endsWith('.svg') || url.pathname.endsWith('.webmanifest')) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }))
    );
  }
});