/* ReserveHub — PWA Service Worker */
const CACHE_NAME = 'reservehub-cache-v3';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/variables.css',
  './css/base.css',
  './css/layout.css',
  './css/components.css',
  './css/screens.css',
  './data/images.js',
  './data/constants.js',
  './data/discovery.js',
  './data/venues.js',
  './data/bookings.js',
  './components/icons.js',
  './components/dialogs.js',
  './components/chrome.js',
  './js/state.js',
  './js/router.js',
  './js/u01-home.js',
  './js/u02-search.js',
  './js/u03-shop-detail.js',
  './js/u04-calendar.js',
  './js/u05-booking-input.js',
  './js/u06-booking-confirm.js',
  './js/u07-booking-complete.js',
  './js/u08-mypage.js',
  './js/u09-booking-detail.js',
  './js/u10-login.js',
  './js/u11-register.js',
  './js/u12-password-reset.js',
  './js/u20-account-settings.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('PWA: Some assets failed to precache:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  // Handle HTTP GET requests only
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isScript = url.pathname.endsWith('.js');

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        // Guard against corrupt cache entries where text/html was stored for a .js file
        if (isScript) {
          const contentType = cachedResponse.headers.get('content-type') || '';
          if (contentType.includes('text/html')) {
            caches.open(CACHE_NAME).then((c) => c.delete(request));
            return fetch(request);
          }
        }

        // Fetch in background to revalidate cache
        fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const ct = networkResponse.headers.get('content-type') || '';
            if (!isScript || !ct.includes('text/html')) {
              caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse.clone()));
            }
          }
        }).catch(() => {});
        return cachedResponse;
      }

      return fetch(request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const ct = response.headers.get('content-type') || '';
        // Never cache HTML responses for .js requests
        if (isScript && ct.includes('text/html')) {
          return response;
        }

        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(request, responseToCache);
        });
        return response;
      }).catch(() => {
        // Fallback only for HTML navigation requests
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
