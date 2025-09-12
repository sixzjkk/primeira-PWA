let cacheName = "my-first-pwa";
let filesToCache = ["/", "/index.html", "/css/style.css", "/js/main.js", "/pages/exercicio1", "/pages/exercicio2", "/pages/exercicio3", 
                    "/pages/exercicio5", "/pages/exercicio6", "/pages/exercicio7", "/pages/exercicio8", "/pages/exercicio9"];

self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.addAll(filesToCache);
        })
    );
});

self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});