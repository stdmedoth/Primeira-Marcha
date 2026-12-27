// Guarda o app para abrir sem internet. A rede vem primeiro, para a versão nova chegar logo.
const CAIXA = 'app-5571ea0afb', ARQ = ['./', 'manifesto.webmanifest', 'icone-192.png', 'icone-512.png']
addEventListener('install', e => e.waitUntil(caches.open(CAIXA).then(c => c.addAll(ARQ)).then(() => skipWaiting())))
addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('app-') && k !== CAIXA).map(k => caches.delete(k)))).then(() => clients.claim())))
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CAIXA).then(c => c.put(e.request, k)) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))))
})
