const CACHE_NAME = 'inclusive-leadership-v2';
const STATIC_CACHE_NAME = 'inclusive-leadership-static-v2';
const DYNAMIC_CACHE_NAME = 'inclusive-leadership-dynamic-v2';

// Resources to cache on install
const staticUrlsToCache = [
  '/',
  '/offline.html',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

// API endpoints to cache dynamically
const apiEndpoints = [
  '/api/auth/user',
  '/api/units',
  '/api/teams/my',
  '/api/modules',
  '/api/progress',
  '/api/time-capsules',
  '/api/leadership-canvas',
  '/api/cultural-context',
  '/api/rooted-cards'
];

// Install event - cache static resources
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker');
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE_NAME)
        .then((cache) => {
          console.log('[SW] Caching static resources');
          return cache.addAll(staticUrlsToCache);
        }),
      // Skip waiting to activate immediately
      self.skipWaiting()
    ])
  );
});

// Activate event - clean up old caches and claim clients
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker');
  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      }),
      // Claim all clients immediately
      self.clients.claim()
    ])
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle API requests
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(handleApiRequest(request));
    return;
  }

  // Handle static resources
  if (url.pathname.includes('/static/') || url.pathname === '/manifest.json') {
    event.respondWith(handleStaticRequest(request));
    return;
  }

  // Handle navigation requests
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  // Default: network first, fallback to cache
  event.respondWith(
    fetch(request).then(response => {
      // Clone response for caching
      const responseClone = response.clone();
      caches.open(DYNAMIC_CACHE_NAME).then(cache => {
        cache.put(request, responseClone);
      });
      return response;
    }).catch(() => {
      return caches.match(request);
    })
  );
});

// API request handler - Cache first for performance
async function handleApiRequest(request) {
  const cache = await caches.open(DYNAMIC_CACHE_NAME);
  const cachedResponse = await cache.match(request);

  try {
    // Fetch from network
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Update cache with fresh data
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
    
    // If network fails but we have cache, return cache
    if (cachedResponse) {
      return cachedResponse;
    }
    
    throw new Error('Network error and no cache available');
  } catch (error) {
    console.log('[SW] API request failed, returning cached version:', request.url);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline fallback for API requests
    return new Response(JSON.stringify({
      error: 'Offline',
      message: 'This feature is not available offline',
      offline: true
    }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Static resource handler - Cache first
async function handleStaticRequest(request) {
  const cache = await caches.open(STATIC_CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    cache.put(request, networkResponse.clone());
    return networkResponse;
  } catch (error) {
    console.log('[SW] Static resource failed to load:', request.url);
    throw error;
  }
}

// Navigation handler - Network first with offline fallback
async function handleNavigationRequest(request) {
  try {
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch (error) {
    console.log('[SW] Navigation request failed, serving offline page');
    const cache = await caches.open(STATIC_CACHE_NAME);
    return cache.match('/offline.html') || cache.match('/');
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag);
  
  if (event.tag === 'sync-time-capsules') {
    event.waitUntil(syncTimeCapsules());
  } else if (event.tag === 'sync-progress') {
    event.waitUntil(syncProgress());
  } else if (event.tag === 'sync-reflections') {
    event.waitUntil(syncReflections());
  } else if (event.tag === 'sync-canvas-updates') {
    event.waitUntil(syncCanvasUpdates());
  }
});

// Push notification handler
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification received');
  
  const options = {
    body: 'You have new insights available!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'inclusive-leadership-notification',
    requireInteraction: true,
    actions: [
      {
        action: 'view',
        title: 'View Dashboard',
        icon: '/icons/dashboard-icon.png'
      },
      {
        action: 'dismiss',
        title: 'Dismiss'
      }
    ]
  };

  if (event.data) {
    const data = event.data.json();
    options.body = data.body || options.body;
    options.tag = data.tag || options.tag;
    
    if (data.type === 'time-capsule') {
      options.body = `Time Capsule Delivered: ${data.title}`;
      options.actions[0].action = 'view-capsule';
      options.actions[0].title = 'Open Time Capsule';
    } else if (data.type === 'team-insight') {
      options.body = `New Team Insight: ${data.message}`;
      options.actions[0].action = 'view-team';
      options.actions[0].title = 'View Team Dashboard';
    }
  }

  event.waitUntil(
    self.registration.showNotification('Inclusive Leadership', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event.action);
  event.notification.close();

  const urlToOpen = getUrlForAction(event.action, event.notification.tag);
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Check if app is already open
        for (const client of clientList) {
          if (client.url.includes(self.location.origin)) {
            client.navigate(urlToOpen);
            return client.focus();
          }
        }
        // Open new window if app not open
        return clients.openWindow(urlToOpen);
      })
  );
});

// Background sync functions
async function syncTimeCapsules() {
  try {
    console.log('[SW] Syncing time capsules');
    // Get pending time capsules from IndexedDB
    const pendingCapsules = await getPendingData('time-capsules');
    
    for (const capsule of pendingCapsules) {
      try {
        const response = await fetch('/api/time-capsules', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(capsule.data)
        });
        
        if (response.ok) {
          await removePendingData('time-capsules', capsule.id);
          console.log('[SW] Time capsule synced successfully');
        }
      } catch (error) {
        console.error('[SW] Failed to sync time capsule:', error);
      }
    }
  } catch (error) {
    console.error('[SW] Time capsule sync failed:', error);
  }
}

async function syncProgress() {
  try {
    console.log('[SW] Syncing progress updates');
    const pendingProgress = await getPendingData('progress');
    
    for (const progress of pendingProgress) {
      try {
        const response = await fetch(`/api/progress/${progress.data.moduleId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(progress.data)
        });
        
        if (response.ok) {
          await removePendingData('progress', progress.id);
          console.log('[SW] Progress synced successfully');
        }
      } catch (error) {
        console.error('[SW] Failed to sync progress:', error);
      }
    }
  } catch (error) {
    console.error('[SW] Progress sync failed:', error);
  }
}

async function syncReflections() {
  try {
    console.log('[SW] Syncing reflections');
    const pendingReflections = await getPendingData('reflections');
    
    for (const reflection of pendingReflections) {
      try {
        const response = await fetch('/api/reflections', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reflection.data)
        });
        
        if (response.ok) {
          await removePendingData('reflections', reflection.id);
          console.log('[SW] Reflection synced successfully');
        }
      } catch (error) {
        console.error('[SW] Failed to sync reflection:', error);
      }
    }
  } catch (error) {
    console.error('[SW] Reflection sync failed:', error);
  }
}

async function syncCanvasUpdates() {
  try {
    console.log('[SW] Syncing canvas updates');
    const pendingUpdates = await getPendingData('canvas-updates');
    
    for (const update of pendingUpdates) {
      try {
        const response = await fetch(`/api/leadership-canvas/${update.data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(update.data)
        });
        
        if (response.ok) {
          await removePendingData('canvas-updates', update.id);
          console.log('[SW] Canvas update synced successfully');
        }
      } catch (error) {
        console.error('[SW] Failed to sync canvas update:', error);
      }
    }
  } catch (error) {
    console.error('[SW] Canvas sync failed:', error);
  }
}

// Helper functions for notification actions
function getUrlForAction(action, tag) {
  switch (action) {
    case 'view-capsule':
      return '/time-capsule';
    case 'view-team':
      return '/team-dynamics';
    case 'view':
    default:
      return '/';
  }
}

// IndexedDB helpers for offline storage
async function getPendingData(store) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('inclusive-leadership-offline', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction([store], 'readonly');
      const objectStore = transaction.objectStore(store);
      const getAllRequest = objectStore.getAll();
      
      getAllRequest.onsuccess = () => resolve(getAllRequest.result || []);
      getAllRequest.onerror = () => reject(getAllRequest.error);
    };
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      ['time-capsules', 'progress', 'reflections', 'canvas-updates'].forEach(storeName => {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true });
        }
      });
    };
  });
}

async function removePendingData(store, id) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('inclusive-leadership-offline', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const deleteRequest = objectStore.delete(id);
      
      deleteRequest.onsuccess = () => resolve();
      deleteRequest.onerror = () => reject(deleteRequest.error);
    };
  });
}

console.log('[SW] Service Worker loaded with Phase 5 PWA enhancements');