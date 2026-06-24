// ==========================================
// JDC Portal Service Worker
// Version: 2025.06.15-1
// Strategy: Stale-While-Revalidate + Offline First
// ==========================================

const CACHE_VERSION = '2025.06.15-1';
const CACHE_NAME = 'jdc-portal-' + CACHE_VERSION;

const PRECACHE_ASSETS = [
  './',
  './jdc-portal.html',
  './index.html',           // Alias for GitHub Pages compatibility
  './manifest.json',
  './jdc_logo.png',
  './icon-192x192.png',
  './icon-512x512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'
];

// ==========================================
// INSTALL: Pre-cache all core assets
// ==========================================
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('[SW] Pre-caching assets...');
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(function() {
        console.log('[SW] All assets pre-cached successfully.');
      })
      .catch(function(err) {
        console.error('[SW] Pre-cache failed:', err);
        // Continue even if some assets fail - partial cache is better than none
        return Promise.resolve();
      })
  );
  self.skipWaiting();
});

// ==========================================
// ACTIVATE: Clean up old caches
// ==========================================
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys()
      .then(function(cacheNames) {
        return Promise.all(
          cacheNames
            .filter(function(name) {
              return name !== CACHE_NAME;
            })
            .map(function(name) {
              console.log('[SW] Deleting old cache:', name);
              return caches.delete(name);
            })
        );
      })
      .then(function() {
        console.log('[SW] Activated. Version:', CACHE_VERSION);
        return self.clients.claim();
      })
  );
});

// ==========================================
// HELPERS
// ==========================================

/**
 * Check if a request is for the index.html alias.
 * We serve jdc-portal.html when index.html is requested.
 */
function isIndexHtmlAlias(req) {
  var url = new URL(req.url);
  var pathname = url.pathname;
  return pathname.endsWith('/index.html') ||
         pathname === '/index' ||
         (pathname === '/' && req.mode === 'navigate');
}

/**
 * Get the effective cache key for a request.
 * index.html navigations map to jdc-portal.html in cache.
 */
function getCacheKey(req) {
  var url = new URL(req.url);
  if (url.pathname.endsWith('/index.html') || url.pathname === '/index') {
    return './jdc-portal.html';
  }
  if (url.pathname === '/' && req.mode === 'navigate') {
    return './jdc-portal.html';
  }
  return req;
}

/**
 * Stale-While-Revalidate:
 * 1. Serve from cache immediately (fast)
 * 2. Fetch from network in background (fresh)
 * 3. Update cache with fresh response
 */
function staleWhileRevalidate(req) {
  return caches.open(CACHE_NAME).then(function(cache) {
    return cache.match(req).then(function(cached) {
      var networkFetch = fetch(req)
        .then(function(response) {
          if (response && response.status === 200) {
            cache.put(req, response.clone());
          }
          return response;
        })
        .catch(function(err) {
          console.warn('[SW] Network fetch failed for:', req.url, err);
          // Return null so we know network failed
          return null;
        });

      if (cached) {
        // Serve cached response immediately
        // Revalidate in background
        networkFetch.then(function(networkResponse) {
          if (networkResponse) {
            console.log('[SW] Background revalidated:', req.url);
          }
        });
        return cached;
      }

      // Nothing in cache - must wait for network
      return networkFetch.then(function(response) {
        if (response) {
          return response;
        }
        // Network failed and nothing cached - serve offline fallback
        return serveOfflineFallback(req);
      });
    });
  });
}

/**
 * Navigation handler: prioritize cached HTML for instant offline display,
 * but always try to revalidate in background.
 */
function handleNavigation(req) {
  var cacheKey = getCacheKey(req);

  return caches.open(CACHE_NAME).then(function(cache) {
    return cache.match(cacheKey).then(function(cached) {
      var networkFetch = fetch(req, { cache: 'no-store' })
        .then(function(response) {
          if (response && response.status === 200) {
            cache.put(cacheKey, response.clone());
          }
          return response;
        })
        .catch(function(err) {
          console.warn('[SW] Navigation network fetch failed:', req.url, err);
          return null;
        });

      if (cached) {
        // Serve cached HTML immediately
        networkFetch.then(function(res) {
          if (res) {
            console.log('[SW] Navigation revalidated:', req.url);
          }
        });
        return cached;
      }

      // No cached HTML - wait for network
      return networkFetch.then(function(response) {
        if (response) {
          return response;
        }
        // Both cache and network failed - last resort
        return serveOfflineFallback(req);
      });
    });
  });
}

/**
 * Serve an offline fallback when nothing else is available.
 */
function serveOfflineFallback(req) {
  // For navigation requests, try the main HTML as last resort
  if (req.mode === 'navigate' || req.destination === 'document') {
    return caches.open(CACHE_NAME).then(function(cache) {
      return cache.match('./jdc-portal.html').then(function(fallback) {
        if (fallback) {
          return fallback;
        }
        return new Response(
          '<!DOCTYPE html>' +
          '<html><head><meta charset="UTF-8"><title>JDC Portal - Offline</title></head>' +
          '<body style="font-family:sans-serif;text-align:center;padding:50px;color:#444;">' +
          '<h1>&#9888; Offline</h1>' +
          '<p>You are currently offline. Please check your connection and try again.</p>' +
          '</body></html>',
          {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          }
        );
      });
    });
  }

  // For non-navigation requests
  return new Response('', {
    status: 404,
    statusText: 'Not Found (Offline)',
    headers: { 'Content-Type': 'text/plain' }
  });
}

// ==========================================
// FETCH: Handle all requests
// ==========================================
self.addEventListener('fetch', function(event) {
  var req = event.request;

  // Skip non-GET requests
  if (req.method !== 'GET') {
    return;
  }

  // Skip cross-origin requests (except known CDN assets)
  var url = new URL(req.url);
  if (url.origin !== self.location.origin &&
      url.hostname !== 'cdnjs.cloudflare.com') {
    return;
  }

  // Navigation requests (HTML pages)
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(handleNavigation(req));
    return;
  }

  // All other resources: Stale-While-Revalidate
  event.respondWith(staleWhileRevalidate(req));
});
