// 有網路就拿最新版,沒網路用快取。音檔檔名含內容雜湊,快取後不必再抓。
const C = 'toeic-v1';
const SHELL = ['./', 'data.json', 'figtree.woff2', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit && r.url.endsWith('.mp3')) return hit;
    const net = fetch(r).then(async res => {
      if (res.status === 200) await c.put(r, res.clone());
      return res;
    });
    if (!hit) return net;
    // 訊號很差時最多等 3 秒就改用快取
    const slow = new Promise(ok => setTimeout(() => ok(hit), 3000));
    return Promise.race([net.catch(() => hit), slow]);
  })());
});
