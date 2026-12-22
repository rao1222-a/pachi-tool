// オフライン（ホール内の電波が弱い場所）でも開けるようにキャッシュする
const CACHE = 'pachi-ev-v26'; // データの形を変えたら必ず上げる
const FILES = ['./', 'index.html', 'machines.js', 'halls.js', 'borders.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
// 同じ github.io 上の別アプリのキャッシュは消さない
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pachi-ev-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
// ネットを先に見て、いつも新しい版を開く。電波が弱く2.5秒で返らないときや圏外はキャッシュで開く
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const cached = () => c.match(e.request, { ignoreSearch: true }).then(h => h || (e.request.mode === 'navigate' ? c.match('./') : undefined));
    // ブラウザのHTTPキャッシュ（GitHub Pagesは10分）も確かめ直す
    const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; });
    const slow = new Promise(res => setTimeout(res, 2500));
    const first = await Promise.race([net.catch(() => null), slow.then(() => null)]);
    if (first) return first;
    const hit = await cached();
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
