// Hors connexion : tout le site est gardé à la première ouverture. Aux mises à jour, seuls les fichiers changés sont retéléchargés.
const V = '__VERSION__', F = __FICHIERS__, L = '__liste';   // F : { fichier: empreinte }
async function remplir() {
  const c = await caches.open(V), vieux = []; for (const k of await caches.keys()) if (k !== V && k.startsWith('increvable-')) { const v = await caches.open(k), l = await v.match(L); if (l) vieux.push([v, await l.json()]); }
  const neufs = []; await Promise.all(Object.keys(F).map(async f => { for (const [v, l] of vieux) if (l[f] === F[f]) { const r = await v.match(f); if (r) return c.put(f, r); } neufs.push(new Request(f, { cache: 'reload' })); }));
  await c.addAll(neufs); await c.put(L, new Response(JSON.stringify(F)));
}
addEventListener('install', e => e.waitUntil(remplir().then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('increvable-')).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /confidentialite|\.well-known/.test(u.pathname)) return; e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request))); });
