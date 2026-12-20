/* Caisse notifications (2026-12-08): shows the caisse's notifications when it is in the background;
   a tap brings the caisse back. No caching, no push server: the open caisse page does the polling. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if (cs[i].url.indexOf('/caisse/') >= 0) return cs[i].focus();
    return self.clients.openWindow('./');
  }));
});
