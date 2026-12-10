// Kerala PSC Tradesman CHM - Service Worker for PWA & Offline Support
const CACHE_NAME = 'chm-psc-prep-v17';

const STATIC_ASSETS = [
  './',
  './index.html',
  './app.js',
  './sample_data.js',
  './psc_previous_data.js',
  './psc_tradesman_191_2015.js',
  './psc_tradesman_170_2014.js',
  './psc_chm_028_2024.js',
  './syllabus_extra_questions.js',
  './cheatsheet_data.js',
  './syllabus_data.js',
  './revision_data.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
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
  // Ignore non-GET requests or Google Apps Script/Gemini API calls from caching
  if (event.request.method !== 'GET' || 
      event.request.url.includes('script.google.com') ||
      event.request.url.includes('generativelanguage.googleapis.com')) {
    return;
  }

  // Network-First strategy so index.html and app.js always stay in sync when online,
  // with seamless Cache fallback when offline.
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
      })
  );
});

