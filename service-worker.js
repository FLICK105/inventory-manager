// Service Worker for Data Centre Inventory Manager
// Enables offline access and data persistence

const CACHE_NAME = 'data-centre-inventory-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/service-worker.js'
];

// Install event - cache essential files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: Caching app shell');
      return cache.addAll(urlsToCache).catch(err => {
        console.log('Service Worker: Cache addAll error:', err);
        // Continue even if some URLs fail
        return cache.add('/index.html');
      });
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(response => {
      // If found in cache, return it
      if (response) {
        console.log('Service Worker: Serving from cache:', event.request.url);
        return response;
      }

      // Otherwise, try to fetch from network
      return fetch(event.request).then(response => {
        // Don't cache non-successful responses
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Clone the response for caching
        const responseToCache = response.clone();

        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseToCache);
        });

        return response;
      }).catch(() => {
        // If offline and not in cache, serve a fallback
        console.log('Service Worker: Offline - resource not cached:', event.request.url);
        // Return the cached index.html as fallback for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});

// Handle background sync for data when online
self.addEventListener('sync', event => {
  if (event.tag === 'sync-inventory-data') {
    event.waitUntil(syncInventoryData());
  }
});

async function syncInventoryData() {
  try {
    console.log('Service Worker: Syncing inventory data...');
    // Data is automatically synced through localStorage
    // No additional sync needed
    return Promise.resolve();
  } catch (error) {
    console.error('Service Worker: Sync failed:', error);
    return Promise.reject(error);
  }
}

// Message handling for communication with the app
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data && event.data.type === 'GET_CACHE_STATUS') {
    caches.keys().then(cacheNames => {
      event.ports[0].postMessage({
        type: 'CACHE_STATUS',
        caches: cacheNames
      });
    });
  }
});

console.log('Service Worker: Loaded and ready for offline support');