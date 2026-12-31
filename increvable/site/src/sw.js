// Hors connexion : tout le site est gardé à la première ouverture. Aux mises à jour, seuls les fichiers changés sont retéléchargés.
// Les images de la femme sont à part : elles ne sont gardées que si on la choisit.
const V = '__VERSION__', F = __FICHIERS__, G = __FEMME__, L = '__liste', LF = '__femme', json = o => new Response(JSON.stringify(o));   // F, G : { fichier: empreinte }
async function vieux(liste) { const R = []; for (const k of await caches.keys()) if (k !== V && k.startsWith('increvable-')) { const v = await caches.open(k), l = await v.match(liste); if (l) R.push([v, await l.json()]); } return R; }
async function remplir() {
  const c = await caches.open(V), avant = await vieux(L), neufs = []; await Promise.all(Object.keys(F).map(async f => { for (const [v, l] of avant) if (l[f] === F[f]) { const r = await v.match(f); if (r) return c.put(f, r); } neufs.push(new Request(f, { cache: 'reload' })); }));
  await c.addAll(neufs); await c.put(L, json(F)); const deja = await vieux(LF); if (deja.length) await femme(deja).catch(() => {});
}
// garde les images de la femme, sans jamais bloquer le reste
async function femme(avant = []) {
  const c = await caches.open(V), R = Object.keys(G); await c.put(LF, json(G));
  await Promise.all(Array.from({ length: 6 }, async () => { for (let f; f = R.shift();) { if (await c.match(f)) continue; let r; for (const [v, l] of avant) if (l[f] === G[f]) r ??= await v.match(f); try { r ??= await fetch(new Request(f, { cache: 'reload' })); if (r.ok) await c.put(f, r); } catch {} } }));
}
addEventListener('message', e => { if (e.data === 'femme') e.waitUntil(femme()); });
addEventListener('install', e => e.waitUntil(remplir().then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('increvable-')).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /confidentialite|mentions|conditions|404|\/api\/|\.netlify|\.well-known/.test(u.pathname)) return; e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request))); });
