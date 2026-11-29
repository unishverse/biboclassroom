/* The app moved to biboclassroom.pages.dev: retire the old service worker. Saved data is left alone. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(self.registration.unregister()
    .then(function () { return self.clients.matchAll({ type: "window" }); })
    .then(function (list) { list.forEach(function (c) { c.navigate(c.url); }); }));
});
