// 온끼 서비스워커 - 정적 자산 오프라인 캐시
const CACHE = "onggi-v1";
const ASSETS = ["/", "/selfcheck", "/recommend", "/login", "/register", "/mypage", "/history", "/manifest.json", "/icon.svg", "/globals.css"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  // API는 네트워크 우선, 실패 시 캐시
  if (request.url.includes("/api/")) {
    event.respondWith(
      fetch(request).catch(() => caches.match(request))
    );
    return;
  }
  // 정적 자산은 캐시 우선
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match("/")))
  );
});
