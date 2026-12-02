/**
 * Service Worker（オフライン対応）
 * ------------------------------------------------------------
 * ・初回にオンラインで開いたとき、下の FILES をすべて端末に保存します
 * ・2回目以降は保存したファイルから表示するので、機内モードでも使えます
 * ・オンラインのときは裏で最新版を取りに行き、次に開いたときに反映します
 *
 * ★ ファイルを追加・名前変更したら FILES を直し、CACHE_VERSION の数字を1つ上げてください
 *   （例：v1 → v2）。上げると、古い保存データは自動で削除されます。
 */
const CACHE_VERSION = "v1";
const CACHE_NAME = `ballet-mikuji-${CACHE_VERSION}`;

const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/config.js",
  "./js/app.js",
  "./data/fortunes.js",
  "./data/trivia.js",
  "./assets/titleLogo.png",
  "./assets/omikujiBox.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
];

// インストール時：必要なファイルをまとめて保存
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

// 有効化時：古いバージョンの保存データを削除
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith("ballet-mikuji-") && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// 読み込み時：保存データがあればそれを返し、裏で最新版に更新（オフラインでも動く）
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      // ?debug などの付いたURLでも、同じファイルとして扱う
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(network); // 裏で更新
        return cached;
      }
      const res = await network;
      if (res) return res;
      // オフラインで未保存のページを開いたときはトップページを返す
      if (req.mode === "navigate") return cache.match("./index.html");
      return new Response("", { status: 504, statusText: "Offline" });
    })
  );
});
