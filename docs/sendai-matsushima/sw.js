/* Lưu trang để xem được khi mất sóng. Tăng số phiên bản khi sửa nội dung.
   Các trang khác nằm cùng tên miền: chỉ xoá cache có tiền tố của trang này. */
const PREFIX = 'sendai-matsushima-';
const CACHE = PREFIX + '2026-v1';
const ASSETS = ['./', './index.html', './assets/style.css', './assets/data.js', './assets/images.js', './assets/app.js', './assets/icon.svg', './manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

/* Có mạng thì lấy bản mới nhất, mất mạng thì dùng bản đã lưu. Ảnh Wikimedia cũng được lưu khi đã xem qua. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'upload.wikimedia.org';
  if (!cacheable) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
