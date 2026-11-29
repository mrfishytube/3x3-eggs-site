const CACHE_NAME = "world1-flying-pets-v2";

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll([
      "./",
      "./index.html",
      "./game.js",
      "./assets/pets/mike-house.png",
      "./assets/pets/pizza-bunny.png",
      "./assets/pets/sleepy-cat.png",
      "./assets/pets/harold.png",
      "./assets/pets/pomni-jester.png",
      "./assets/pets/darth-vader.png",
      "./assets/pets/shock-cat.png"
    ]))
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
