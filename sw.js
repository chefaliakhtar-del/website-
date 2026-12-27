const CACHE_NAME = "cnc-app-v21";
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/recipe.html",
  "/chefs.html",
  "/consulting.html",
  "/chef-submit.html",
  "/styles.css",
  "/script.js",
  "/recipe-page.js",
  "/recipes.js",
  "/recipes-store.js",
  "/firebase-config.js",
  "/manifest.json",
  "/images/logo.jpeg",
  "/images/icon-192.png",
  "/images/icon-512.png",
  "/images/hero-feast.jpg",
  "/images/bg-spices.jpg",
  "/images/bg-tandoor.jpg",
  "/images/recipe-curry-bg.jpg",
  "/images/recipe-south-indian-bg.jpg",
  "/images/hero-biryani.jpg",
  "/images/hero-chai-sweets.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME && !k.startsWith("cnc-admin-")).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Never cache Firebase, YouTube, or external origins
  if (url.origin !== self.location.origin) return;

  // Network-first so recipe updates are always fresh, with offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
