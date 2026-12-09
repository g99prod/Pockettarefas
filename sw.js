/* Service worker do Quest Diária: guarda o app no aparelho para abrir sem internet.
   Para publicar uma atualização, mude o número em CACHE (ex.: v0.6) e publique os arquivos de novo. */
const CACHE = 'quest-diaria-v0.5.2';
const SHELL = [
  './', 'index.html', 'privacy.html', 'manifest.webmanifest',
  'css/fonts.css', 'css/style.css', 'js/images.js', 'js/app.js',
  'fonts/press-start-2p.woff2', 'fonts/vt323.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

/* Hospedagens como o Cloudflare Pages redirecionam "privacy.html" para "/privacy" e "index.html" para "/".
   O navegador NÃO aceita que um service worker responda uma navegação com uma resposta marcada como
   "redirecionada" (a página dá erro). Por isso toda resposta é regravada como uma cópia limpa antes de ir para o cache. */
function clean(res) {
  if (!res || !res.redirected) return Promise.resolve(res);
  const copy = res.clone();
  return copy.blob().then(body => new Response(body, { status: copy.status, statusText: copy.statusText, headers: copy.headers }));
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(SHELL.map(u =>
      fetch(new Request(u, { cache: 'reload' }))
        .then(res => { if (!res.ok) throw new Error(u + ' → ' + res.status); return clean(res); })
        .then(res => c.put(u, res)))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {            // atualiza a cópia guardada em segundo plano
      if (res && res.ok) { clean(res.clone()).then(copy => caches.open(CACHE).then(c => c.put(req, copy))); }
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
    return hit ? clean(hit) : net;                  // primeiro o que está guardado (rápido e offline)
  }));
});
