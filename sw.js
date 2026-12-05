
const CACHE = 'apna-bazar-v13';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll([
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './logo.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
])
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(event.request).then(response =>
        response || fetch(event.request)
      )
    )
  );
});

// Display incoming push notifications.
self.addEventListener('push', event => {
  let payload = {};

  try {
    payload = event.data ? event.data.json() : {};
  } catch (error) {
    payload = {
      title: 'Apna Bazar',
      body: event.data ? event.data.text() : 'You have a new notification.'
    };
  }

  const title = payload.title || 'Apna Bazar';
  const options = {
    body: payload.body || 'You have a new notification.',
    data: { url: payload.url || './' },
    renotify: true
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Open the correct app page when a notification is tapped.
self.addEventListener('notificationclick', event => {
  event.notification.close();

  const requestedPath = event.notification.data?.url || './';
  const relativePath = requestedPath.startsWith('/')
    ? '.' + requestedPath
    : requestedPath;

  let targetUrl;

  try {
    targetUrl = new URL(relativePath, self.registration.scope);

    const scopeUrl = new URL(self.registration.scope);
    if (
      targetUrl.origin !== scopeUrl.origin ||
      !targetUrl.pathname.startsWith(scopeUrl.pathname)
    ) {
      targetUrl = scopeUrl;
    }
  } catch (error) {
    targetUrl = new URL(self.registration.scope);
  }

  event.waitUntil(
    self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.navigate(targetUrl.href).then(() => client.focus());
        }
      }

      return self.clients.openWindow(targetUrl.href);
    })
  );
});
