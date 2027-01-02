// Carte façon Google Maps : vraie carte de Leonida en tuiles, recherche, lieux, itinéraires, défis et marqueurs.
const MW = 5374, MH = 7500, KM = 1.609344 / 600; // 600 px = 1 mile, d'après l'échelle imprimée sur la carte
const M = { ready: false, tab: 'lieux', type: '', sel: null, tool: '', ruler: [], stops: null, mode: 'car', res: null, trip: '', job: 0, open: false, full: false };
const MODES = { car: ['Voiture', 'car'], boat: ['Bateau', 'boat'], foot: ['À pied', 'walk'], bike: ['Vélo', 'bike'], plane: ['Vol direct', 'plane'] };
const MTABS = [['lieux', 'Lieux'], ['trajet', 'Itinéraire'], ['defis', 'Défis'], ['moi', 'Mes lieux'], ['zones', 'Exploré']];
const ll = (x, y) => L.latLng(-y / 16, x / 16), px = l => ({ x: clampN(l.lng * 16, 0, MW), y: clampN(-l.lat * 16, 0, MH) });
const cat = id => CATS.find(c => c[0] === id) || CATS[7];
const mIcon = m => m.icon || cat(m.cat)[2], mColor = m => m.color || cat(m.cat)[3];
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const kmTxt = k => k < 1 ? Math.round(k * 100) * 10 + ' m' : k.toFixed(1).replace('.', ',') + ' km';
const minTxt = s => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? m + ' min' : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
const square = p => String.fromCharCode(64 + Math.max(1, Math.floor((p.y - 446) / 600) + 2)) + Math.max(1, Math.floor((p.x - 587) / 600) + 2);
const around = (p, f = l => !['eau', 'comte'].includes(l.cat)) => LIEUX.filter(f).map(l => [gap(l, p), l]).sort((a, b) => a[0] - b[0]);
const pin = (color, icon, cls = '') => L.divIcon({ className: 'pin ' + cls, iconSize: [34, 42], iconAnchor: [17, 41], html: `<svg viewBox="0 0 34 42" width="34" height="42" aria-hidden="true"><path d="M17 41C7 29 1.500 24 1.500 16.500a15.500 15.500 0 0 1 31 0C32.500 24 27 29 17 41z" fill="${color}" stroke="#fff" stroke-width="2"/><use href="#i-${icon}" transform="translate(8 7.500) scale(.75)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` });
let map, gPins, gSel, gRoute, gRuler, worker;

renderers.carte = () => { M.ready ? (map.invalidateSize(), drawMap()) : mountMap(); };

function mountMap() {
  M.ready = true;
  $('#carte').innerHTML = `<h1 class="sr">Carte de Leonida, GTA 6</h1>
  <div class="gm" id="gm"><div id="map" role="application" aria-label="Carte de Leonida. Flèches pour bouger, plus et moins pour zoomer."></div>
    <section class="gm-panel" id="gm-panel" aria-label="Recherche et informations">
      <div class="gm-search"><svg class="i" aria-hidden="true"><use href="#i-search"/></svg><input id="m-q" type="search" placeholder="Chercher un lieu de Leonida" aria-label="Chercher un lieu de Leonida" autocomplete="off"><button class="icon" data-act="m-tab" data-id="trajet" aria-label="Itinéraire" title="Itinéraire">${ic('route')}</button></div>
      <div class="gm-res" id="m-res" hidden></div>
      <div class="gm-sheet" id="gm-sheet"><button class="gm-grip" data-act="m-sheet" id="gm-grip" aria-expanded="false"><span></span><b id="gm-title"></b></button><div class="gm-tabs scroll" id="m-tabs"></div><div class="gm-body" id="m-side"></div></div>
    </section>
    <div class="gm-chips scroll" id="m-types" aria-label="Types de lieux"></div>
    <div class="gm-ctl"><button class="icon" data-act="m-style" id="m-style" aria-label="Mode nuit" title="Mode nuit">${ic('moon')}</button><button class="icon" data-act="tool" data-id="add" aria-label="Ajouter un marqueur" title="Ajouter un marqueur">${ic('pin')}</button><button class="icon" data-act="tool" data-id="measure" aria-label="Mesurer une distance" title="Mesurer une distance">${ic('ruler')}</button><button class="icon" data-act="map-full" id="m-full" aria-label="Plein écran" title="Plein écran">${ic('full')}</button><span class="gm-zoom"><button class="icon" data-act="zoom-in" aria-label="Zoomer">${ic('plus')}</button><button class="icon" data-act="zoom-out" aria-label="Dézoomer">${ic('minus')}</button></span></div>
    <div class="gm-hint" id="m-hint" hidden></div><div id="play" hidden></div>
    <div class="gm-foot"><span id="m-scale"><i></i><b></b></span><span>Carte © Rockstar Games</span></div>
  </div>
  <div class="wrap"><div class="stack"><h2>Tous les lieux de Leonida</h2><p class="mute">${LIEUX.length} lieux relevés sur la carte officielle. Touche un nom pour le voir sur la carte.</p></div>
    ${Object.entries(TYPES).map(([k, t]) => `<div class="stack" style="gap:8px"><h3>${t[1]}</h3><p class="names">${LIEUX.filter(l => l.cat === k).map(l => `<a href="#lieu-${l.id}">${l.name}</a>`).join('')}</p></div>`).join('')}</div>`;
  map = L.map('map', { crs: L.CRS.Simple, minZoom: -1, maxZoom: 6, zoomSnap: .25, zoomDelta: 1, wheelPxPerZoomLevel: 90, zoomControl: false, attributionControl: false, maxBounds: L.latLngBounds(ll(-900, -900), ll(MW + 900, MH + 900)), maxBoundsViscosity: .7 });
  L.tileLayer('tuiles/{z}/{x}/{y}.webp', { tileSize: 1024, minZoom: -1, minNativeZoom: 2, maxNativeZoom: 4, maxZoom: 6, noWrap: true, bounds: L.latLngBounds(ll(0, 0), ll(MW - 1, MH - 1)), keepBuffer: 3 }).addTo(map);
  gRoute = L.layerGroup().addTo(map); gRuler = L.layerGroup().addTo(map); gPins = L.layerGroup().addTo(map); gSel = L.layerGroup().addTo(map);
  map.fitBounds(L.latLngBounds(ll(700, 450), ll(4900, 7000)), pads());
  map.on('click', e => tapMap(px(e.latlng))).on('contextmenu', e => showPoint(px(e.latlng))).on('zoomend', drawScale);
  map.on('zoomend', drawPins);
  const q = $('#m-q');
  q.oninput = drawSearch; q.onfocus = drawSearch;
  q.onkeydown = e => { if (e.key === 'Enter') $('#m-res button')?.click(); if (e.key === 'Escape') { q.value = ''; $('#m-res').hidden = true; } };
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.gm-search,.gm-res')) $('#m-res').hidden = true; });
  new ResizeObserver(() => { if (current === 'carte') map.invalidateSize(); }).observe($('#gm'));
  drawMap(); drawScale();
}
function drawMap() {
  $('#gm').classList.toggle('night', S.mapStyle === 'nuit'); $('#gm').classList.toggle('full', M.full); document.body.classList.toggle('noscroll', M.full || PJ.on);
  $('#m-style').setAttribute('aria-pressed', S.mapStyle === 'nuit'); $('#m-full').setAttribute('aria-pressed', M.full);
  $$('.gm-ctl [data-act=tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === M.tool));
  $('#map').classList.toggle('aim', !!M.tool);
  $('#m-types').innerHTML = `<button class="chip playbtn" data-act="play">${ic('user')}Me balader</button>` + Object.entries(TYPES).filter(([k]) => k !== 'comte').map(([k, t]) => `<button class="chip" data-act="m-type" data-id="${k}" aria-pressed="${M.type === k}">${ic(t[2])}${t[1]}</button>`).join('');
  const len = M.ruler.slice(1).reduce((n, p, i) => n + gap(p, M.ruler[i]), 0), h = $('#m-hint');
  h.hidden = !M.tool; h.innerHTML = M.tool === 'add' ? 'Touche l’endroit du marqueur' : M.tool === 'pick' ? 'Touche la carte pour choisir ce point' : `${M.ruler.length > 1 ? kmTxt(len * KM) : 'Touche deux points ou plus'}${M.ruler.length ? '<button data-act="ruler-x">Effacer</button>' : ''}`;
  gRuler.clearLayers();
  if (M.tool === 'measure') { L.polyline(M.ruler.map(p => ll(p.x, p.y)), { color: '#24103f', weight: 4, dashArray: '8 8' }).addTo(gRuler); M.ruler.forEach(p => L.circleMarker(ll(p.x, p.y), { radius: 6, color: '#24103f', fillColor: '#ffd166', fillOpacity: 1, weight: 2 }).addTo(gRuler)); }
  drawPins(); drawSide();
}
function drawPins() {
  if (!gPins) return; gPins.clearLayers();
  const names = map.getZoom() >= 3;
  const add = (p, icon, title, fn) => { const m = L.marker(ll(p.x, p.y), { icon, title, alt: title, riseOnHover: true }).on('click', fn).addTo(gPins); return m; };
  if (M.type && !(M.res && M.tab === 'trajet')) LIEUX.filter(l => l.cat === M.type).forEach(l => { const m = add(l, pin(TYPES[l.cat][3], TYPES[l.cat][2]), l.name, () => showPlace(l)); if (names) m.bindTooltip(l.name, { permanent: true, direction: 'bottom', offset: [0, 2], className: 'plabel' }); });
  if (M.tab === 'defis' && !M.res) TRIPS.forEach((c, i) => { const p = lieu(c.trip.stops[0]), same = TRIPS.slice(0, i).filter(o => o.trip.stops[0] === c.trip.stops[0]).length; add({ x: p.x + same * 70, y: p.y + 40 }, pin(S.wins[c.id] ? '#0b7d77' : '#e2483f', S.wins[c.id] ? 'check' : 'trophy'), c.name, () => startTrip(c.id)); });
  S.markers.forEach(m => { const k = add(m, pin(mColor(m), m.done ? 'check' : mIcon(m), m.done ? 'dim' : ''), m.name, () => { M.sel = { ...m, mine: 1 }; focusSel(); }); if (names) k.bindTooltip(esc(m.name), { permanent: true, direction: 'bottom', offset: [0, 2], className: 'plabel' }); });
}
function drawScale() {
  const per = 16 / map.getZoomScale(map.getZoom(), 0) * KM * 1000; // mètres par pixel écran
  const t = [50, 100, 200, 500, 1000, 2000, 5000].filter(v => v / per <= 120).pop() || 50;
  $('#m-scale i').style.width = t / per + 'px'; $('#m-scale b').textContent = t < 1000 ? t + ' m' : t / 1000 + ' km';
}

// ---------- Recherche ----------
const found = q => { const n = norm(q.trim()); return [...S.markers.map(m => ({ ...m, mine: 1 })), ...LIEUX].map(l => [norm(l.name).startsWith(n) ? 0 : norm(l.name).includes(n) ? 1 : !l.mine && norm(TYPES[l.cat][0] + TYPES[l.cat][1]).includes(n) ? 2 : 9, l]).filter(r => r[0] < 9).sort((a, b) => a[0] - b[0]).map(r => r[1]); };
const sub = l => l.mine ? 'Mon marqueur' : TYPES[l.cat][0] + (l.cat === 'comte' ? '' : ', case ' + square(l));
const placeBtn = (l, act, id) => `<button class="item" data-act="${act}" data-id="${id}"><span class="dot" style="background:${l.mine ? mColor(l) : TYPES[l.cat][3]}">${ic(l.mine ? mIcon(l) : TYPES[l.cat][2])}</span><span class="grow">${esc(l.name)}<br><span class="mute small">${sub(l)}</span></span></button>`;
function drawSearch() {
  const q = $('#m-q').value, r = $('#m-res'); if (!q.trim()) { r.hidden = true; return; }
  const l = found(q).slice(0, 8); r.hidden = false;
  r.innerHTML = l.map(p => placeBtn(p, 'm-go', (p.mine ? 'm:' : 'l:') + p.id)).join('') || '<p class="mute">Aucun lieu trouvé. Essaie « Vice Beach » ou « circuit ».</p>';
}

// ---------- Sélection ----------
function tapMap(p) {
  if (PJ.on) { PJ.to = p; return; }
  if (M.tool === 'add') { M.tool = ''; drawMap(); return editMarker(null, p); }
  if (M.tool === 'measure') { M.ruler.push(p); return drawMap(); }
  if (M.tool === 'pick') { M.tool = ''; const [d, n] = around(p)[0]; M.stops[M.pick] = { ...p, name: d < 60 ? n.name : `Point ${square(p)}` }; return compute(); }
  const near = around(p, () => true)[0]; near[0] * map.getZoomScale(map.getZoom(), 0) / 16 < 26 ? showPlace(near[1]) : showPoint(p);
}
function showPlace(l) { M.sel = l; focusSel(); if (current === 'carte') history.replaceState(null, '', '#lieu-' + l.id); }
function showPoint(p) { if (PJ.on) return; const [d, n] = around(p)[0]; M.sel = { ...p, name: d < 260 ? 'Près de ' + n.name : 'Point sur la carte', pt: 1 }; focusSel(); }
function focusSel() {
  M.tab = 'lieux'; M.open = true; drawMap(); const p = M.sel;
  gSel.clearLayers(); L.marker(ll(p.x, p.y), { icon: pin('#e2483f', 'pin', 'hot'), zIndexOffset: 1000, interactive: false }).addTo(gSel); flyTo([p]);
}
function pads() { const w = $('#gm').clientWidth; return w > 760 ? { paddingTopLeft: [420, 80], paddingBottomRight: [80, 50] } : { paddingTopLeft: [40, 130], paddingBottomRight: [40, M.open ? $('#gm').clientHeight * .5 : 110] }; }
function flyTo(pts) { const b = L.latLngBounds(pts.map(p => ll(p.x, p.y))); map.fitBounds(b.pad(.05), { ...pads(), maxZoom: pts.length > 1 ? 4 : Math.max(3, Math.min(4.5, map.getZoom())), animate: !S.reduce }); }

// ---------- Itinéraires ----------
async function road() {
  if (worker) return worker;
  const im = new Image(); im.src = 'donnees/terrain.png'; await im.decode();
  const c = document.createElement('canvas'), w = c.width = im.naturalWidth, h = c.height = im.naturalHeight, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, w, h).data, grid = new Uint8Array(w * h); for (let i = 0; i < grid.length; i++) grid[i] = Math.min(4, Math.round(d[i * 4] / 50));
  M.grid = grid.slice();
  worker = new Worker('js/trajet.js'); worker.postMessage({ grid, w, h }, [grid.buffer]);
  worker.onmessage = e => showRoute(e.data); worker.onerror = () => showRoute({ n: M.job, err: 1 });
  return worker;
}
async function compute() {
  const st = M.stops; M.tab = 'trajet'; M.open = true; M.res = null; gRoute.clearLayers();
  if (st.some(s => !s)) { M.wait = false; return drawMap(); }
  const n = ++M.job; M.wait = true; drawMap();
  const stops = st.map(({ x, y }) => ({ x, y }));
  if (M.mode === 'plane') return showRoute({ n, legs: stops.slice(1).map((b, i) => { const m = gap(stops[i], b) * KM * 1000; return { pts: [[stops[i].x, stops[i].y], [b.x, b.y]], m, s: m / (220 / 3.6), eau: 0, terre: 0 }; }) });
  try { (await road()).postMessage({ n, stops, mode: M.mode }); } catch { showRoute({ n, err: 1 }); }
}
function showRoute(r) {
  if (r.n !== M.job) return; M.wait = false;
  if (r.err) { M.res = { err: 1 }; return drawMap(); }
  const sum = k => r.legs.reduce((n, l) => n + l[k], 0), pts = r.legs.flatMap(l => l.pts);
  const via = []; if (M.mode !== 'plane') for (const [x, y] of pts.filter((_, i) => i % 4 === 0)) { const [d, l] = around({ x, y }, l => ['ville', 'quartier'].includes(l.cat))[0]; if (d < 110 && !via.includes(l.name) && !M.stops.some(s => s.name === l.name)) via.push(l.name); }
  M.res = { m: sum('m'), s: sum('s'), eau: sum('eau'), terre: sum('terre'), legs: r.legs.map(l => [l.m, l.s]), via };
  gRoute.clearLayers();
  const line = pts.map(p => ll(p[0], p[1])), dash = M.mode === 'plane' ? '2 12' : null;
  L.polyline(line, { color: '#fff', weight: 11, opacity: .95, interactive: false }).addTo(gRoute); L.polyline(line, { color: '#5a2fd0', weight: 6, dashArray: dash, interactive: false }).addTo(gRoute);
  M.stops.forEach((s, i) => L.marker(ll(s.x, s.y), { icon: L.divIcon({ className: 'stop', iconSize: [28, 28], html: String.fromCharCode(65 + i) }), title: s.name, zIndexOffset: 500 }).addTo(gRoute));
  gSel.clearLayers(); if ($('#gm').clientWidth <= 760) M.open = false; // téléphone : la carte d'abord, le détail en touchant le panneau
  drawMap(); flyTo(pts.map(([x, y]) => ({ x, y })));
}
function startTrip(id) { const c = findChallenge(id); M.trip = id; M.mode = c.trip.mode; M.stops = c.trip.stops.map(s => { const { x, y, name } = lieu(s); return { x, y, name }; }); M.type = ''; compute(); }

// ---------- Panneau ----------
function drawSide() {
  $('#m-tabs').innerHTML = MTABS.map(t => `<button class="chip" data-act="m-tab" data-id="${t[0]}" aria-pressed="${M.tab === t[0]}">${t[1]}</button>`).join('');
  $('#gm-sheet').classList.toggle('open', M.open); $('#gm-sheet').classList.toggle('titled', !!(M.tab === 'trajet' && M.res?.m)); $('#gm-grip').setAttribute('aria-expanded', M.open);
  $('#gm-title').textContent = M.sel && M.tab === 'lieux' ? M.sel.name : M.res?.m && M.tab === 'trajet' ? `${minTxt(M.res.s)}, ${kmTxt(M.res.m / 1000)}` : MTABS.find(t => t[0] === M.tab)[1];
  $('#m-side').innerHTML = { lieux: sLieux, trajet: sTrajet, defis: sDefis, moi: sMoi, zones: sZones }[M.tab](); $('#m-side').scrollTop = 0;
  if (M.tab === 'trajet') bindStops();
  if (M.tab === 'zones') ZONES.forEach(z => { const get = () => S.zones[z.id] ??= { pct: 0, note: '' }, r = $('#zp-' + z.id); r.oninput = () => { get().pct = +r.value; $('#zv-' + z.id).textContent = r.value + ' %'; }; r.onchange = progress; $('#zn-' + z.id).oninput = e => { get().note = e.target.value; save(); }; });
}
function sLieux() {
  const p = M.sel;
  if (!p) { const l = LIEUX.filter(l => M.type ? l.cat === M.type : l.cat === 'ville'); return `${M.type ? '' : `<button class="btn main" data-act="play">${ic('user')}Me balader avec un personnage</button>`}<h2>${M.type ? TYPES[M.type][1] : 'Villes de Leonida'}</h2><div class="items">${l.map(l => placeBtn(l, 'm-go', 'l:' + l.id)).join('')}</div>`; }
  const near = around(p).filter(([d, l]) => l.id !== p.id).slice(0, 4), tr = TRIPS.filter(c => c.trip.stops.includes(p.id));
  return `<div class="row between" style="flex-wrap:nowrap"><h2>${esc(p.name)}</h2><button class="icon" data-act="m-unsel" aria-label="Fermer la fiche">${ic('x')}</button></div><p class="mute">${p.mine ? cat(p.cat)[1] : p.pt ? 'Position choisie' : TYPES[p.cat][0]}, case ${square(p)} de la carte</p>
    <div class="row"><button class="btn main" data-act="m-to">${ic('route')}Itinéraire</button><button class="btn" data-act="m-from">Partir d’ici</button><button class="btn" data-act="play-here">${ic('user')}Me balader ici</button>${p.mine ? `<button class="btn" data-act="m-edit" data-id="${p.id}">Modifier</button>` : `<button class="btn" data-act="m-keep">${ic('heart')}Enregistrer</button>`}</div>
    ${p.mine && p.note ? `<p>${esc(p.note)}</p>` : ''}${p.mine && p.photo ? `<img class="photo" src="${p.photo}" alt="Photo du marqueur">` : ''}
    ${tr.length ? `<h3>Défis qui passent ici</h3><div class="items">${tr.map(tripBtn).join('')}</div>` : ''}
    <h3>À côté</h3><div class="items">${near.map(([d, l]) => `<button class="item" data-act="m-go" data-id="l:${l.id}"><span class="dot" style="background:${TYPES[l.cat][3]}">${ic(TYPES[l.cat][2])}</span><span class="grow">${l.name}</span><span class="mute small">${kmTxt(d * KM)}</span></button>`).join('')}</div>`;
}
const tripBtn = c => `<button class="item" data-act="trip" data-id="${c.id}"><span class="dot" style="background:${S.wins[c.id] ? '#0b7d77' : '#e2483f'}">${ic(S.wins[c.id] ? 'check' : 'trophy')}</span><span class="grow">${c.name}<br><span class="mute small">${LEVELS[c.lvl][0]}, ${MODES[c.trip.mode][0].toLowerCase()}, ${mins(c.min)}</span></span></button>`;
function sTrajet() {
  const st = M.stops ||= [null, null], r = M.res, c = M.trip && findChallenge(M.trip);
  return `${c ? `<div class="trip"><div class="row between" style="flex-wrap:nowrap"><h2>${c.name}</h2><button class="icon" data-act="trip-x" aria-label="Quitter le défi">${ic('x')}</button></div><p>${c.rule}</p><p class="small">Perdu si : ${c.fail}</p><div class="row"><button class="btn main" data-act="c-start" data-id="${c.id}">Lancer le chrono, ${mins(c.min)}</button><button class="btn" data-act="c-win" data-id="${c.id}">Réussi</button></div></div>` : ''}
    <div class="modes">${Object.entries(MODES).map(([k, m]) => `<button data-act="m-mode" data-id="${k}" aria-pressed="${M.mode === k}" aria-label="${m[0]}" title="${m[0]}">${ic(m[1])}</button>`).join('')}</div>
    <div class="stops">${st.map((s, i) => `<div class="stop-row"><b>${String.fromCharCode(65 + i)}</b><input id="st-${i}" class="st" data-i="${i}" value="${esc(s?.name || '')}" placeholder="${i === 0 ? 'Départ' : i === st.length - 1 ? 'Arrivée' : 'Étape'}" aria-label="${i === 0 ? 'Départ' : i === st.length - 1 ? 'Arrivée' : 'Étape ' + i}" autocomplete="off"><button class="icon" data-act="st-pick" data-id="${i}" aria-label="Choisir sur la carte" title="Choisir sur la carte">${ic('pin')}</button>${st.length > 2 ? `<button class="icon" data-act="st-del" data-id="${i}" aria-label="Retirer">${ic('x')}</button>` : ''}</div>`).join('')}<div class="items" id="st-res"></div></div>
    <div class="row">${st.length < 10 ? '<button class="btn" data-act="st-add">Ajouter une étape</button>' : ''}<button class="btn" data-act="st-swap">Inverser</button></div>
    ${M.wait ? '<p role="status">Calcul du trajet…</p>' : r?.err ? '<p role="alert">Le trajet n’a pas pu être calculé. Vérifie ta connexion, puis réessaie.</p>' : r ? `<div class="sum" role="status"><div class="big">${minTxt(r.s)}</div><div class="big">${kmTxt(r.m / 1000)}</div></div>
      ${M.mode !== 'boat' && M.mode !== 'plane' && r.eau > 80 ? '<p><span class="tag warn">Attention</span> Il faut traverser de l’eau : essaie le bateau.</p>' : ''}${M.mode === 'boat' && r.terre > 300 ? '<p><span class="tag warn">Attention</span> Une partie du trajet passe par la terre.</p>' : ''}
      ${r.via.length ? `<p>Tu passes par ${r.via.slice(0, 8).join(', ')}.</p>` : ''}${r.legs.length > 1 ? `<div class="items">${r.legs.map((l, i) => `<div class="leg"><b>${String.fromCharCode(65 + i)} → ${String.fromCharCode(66 + i)}</b><span class="grow">${esc(st[i + 1].name)}</span><span class="mute">${kmTxt(l[0] / 1000)}</span></div>`).join('')}</div>` : ''}
      <p class="small mute">Distance mesurée avec l’échelle de la carte. Le temps est une estimation.</p><div class="row"><button class="btn main" data-act="play-trip">${ic('user')}Le parcourir moi-même</button><button class="btn" data-act="r-save">Enregistrer le trajet</button><button class="btn" data-act="r-clear">Effacer</button></div>` : '<p class="mute">Écris un lieu ou choisis-le sur la carte.</p>'}
    ${S.routes.length ? `<h3>Mes trajets</h3><div class="items">${S.routes.map((t, i) => `<div class="stop-row"><button class="item grow" data-act="r-load" data-id="${i}">${esc(t.name)}</button><button class="icon" data-act="r-drop" data-id="${i}" aria-label="Supprimer ${esc(t.name)}">${ic('x')}</button></div>`).join('')}</div>` : ''}`;
}
function bindStops() {
  $$('#m-side .st').forEach(inp => {
    const i = +inp.dataset.i, set = l => { M.stops[i] = { x: l.x, y: l.y, name: l.name }; M.trip = ''; compute(); };
    const list = () => { const l = inp.value.trim() ? found(inp.value).slice(0, 5) : []; const b = $('#st-res'); b.innerHTML = l.map((p, k) => placeBtn(p, '', k)).join(''); $$('button', b).forEach((e, k) => { e.onclick = () => set(l[k]); }); return l; };
    inp.onfocus = () => inp.select(); inp.oninput = list; inp.onkeydown = e => { if (e.key === 'Enter') { const l = list(); if (l[0]) set(l[0]); } };
  });
}
function sDefis() { const n = TRIPS.filter(c => S.wins[c.id]).length; return `<h2>Défis sur la carte</h2><p>${n} sur ${TRIPS.length} réussis. Choisis-en un pour voir son trajet.</p>${bar(n, TRIPS.length)}<div class="items">${TRIPS.map(tripBtn).join('')}</div><a class="btn" href="#defis">Voir tous les défis</a>`; }
function sMoi() { return `<h2>Mes lieux</h2><div class="row"><button class="btn main" data-act="tool" data-id="add">Ajouter un marqueur</button><button class="btn" data-act="m-share">Partager</button><button class="btn" data-act="import">Importer</button></div><div class="items">${S.markers.map(m => placeBtn({ ...m, mine: 1 }, 'm-go', 'm:' + m.id)).join('') || '<p class="mute">Place ici tes planques, tes voitures ou les objets cachés que tu trouves. Ils restent sur cet appareil.</p>'}</div>`; }
function sZones() { return `<h2>${explored()} % exploré</h2>${bar(explored(), 100)}${ZONES.map(z => { const d = S.zones[z.id] || { pct: 0, note: '' }; return `<details><summary><span class="grow">${z.name}</span><span class="mute" id="zv-${z.id}">${d.pct} %</span></summary><div class="stack" style="gap:10px"><p>${z.vibe} ${z.tip}</p><input type="range" id="zp-${z.id}" min="0" max="100" step="5" value="${d.pct}" aria-label="Exploré à ${z.name}"><textarea id="zn-${z.id}" maxlength="1000" aria-label="Notes sur ${z.name}" placeholder="Ce que j’ai trouvé ici">${esc(d.note)}</textarea><button class="btn" data-act="m-go" data-id="l:${z.place}">Voir sur la carte</button></div></details>`; }).join('')}`; }

// ---------- Fiche d'un marqueur ----------
function editMarker(m, at) {
  const isNew = !m; let d = m ? { ...m } : cleanMarker({ ...at, cat: 'vue' }); if (isNew) d.name = at.name || '';
  dialog(isNew ? 'Nouveau marqueur' : 'Modifier le marqueur', `
    <label for="k-name">Nom<input id="k-name" maxlength="60" value="${esc(d.name)}" placeholder="Garage discret"></label>
    <div class="two" style="gap:12px"><label for="k-cat">Catégorie<select id="k-cat">${CATS.map(c => `<option value="${c[0]}" ${c[0] === d.cat ? 'selected' : ''}>${c[1]}</option>`).join('')}</select></label><label for="k-color">Couleur<input type="color" id="k-color" value="${mColor(d)}"></label></div>
    <label for="k-note">Note<textarea id="k-note" maxlength="600">${esc(d.note)}</textarea></label>
    <label for="k-photo">Photo<input type="file" id="k-photo" accept="image/*"></label><div id="k-prev"></div>
    <label class="check" style="border:0;padding:4px 0;align-items:center"><input type="checkbox" id="k-done" ${d.done ? 'checked' : ''}>Fait</label>
    <div class="row"><button class="btn main" id="k-ok">Enregistrer</button>${isNew ? '<button class="btn" data-act="close">Annuler</button>' : '<button class="btn" id="k-del">Supprimer</button>'}</div>`);
  const prev = () => { $('#k-prev').innerHTML = d.photo ? `<img class="photo" src="${d.photo}" alt="Photo du marqueur"><button class="btn" id="k-nophoto">Retirer la photo</button>` : ''; if (d.photo) $('#k-nophoto').onclick = () => { d.photo = ''; $('#k-photo').value = ''; prev(); }; };
  prev();
  $('#k-cat').onchange = e => { if (!d.color) $('#k-color').value = cat(e.target.value)[3]; };
  $('#k-color').oninput = e => { d.color = e.target.value; };
  $('#k-photo').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const b = await createImageBitmap(f), s = Math.min(1, 640 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * s; c.height = b.height * s; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); d.photo = c.toDataURL('image/jpeg', .72); prev(); }
    catch { toast('Cette image ne peut pas être lue. Essaie en JPEG ou PNG.'); }
  };
  $('#k-ok').onclick = () => {
    const old = S.markers; d = cleanMarker({ ...d, name: $('#k-name').value.trim() || cat($('#k-cat').value)[1], cat: $('#k-cat').value, note: $('#k-note').value, done: $('#k-done').checked });
    S.markers = isNew ? [...old, d] : old.map(o => o.id === d.id ? d : o);
    if (!save()) { S.markers = old; save(); return; }
    closeDialog(); progress(); M.sel = { ...d, mine: 1 }; focusSel(); toast('Marqueur enregistré');
  };
  if (!isNew) $('#k-del').onclick = () => { S.markers = S.markers.filter(o => o.id !== m.id); save(); closeDialog(); act['m-unsel'](); toast('Marqueur supprimé', () => { S.markers.push(m); save(); if (current === 'carte') drawMap(); }); };
}

const mine = id => S.markers.find(m => m.id === id);
Object.assign(act, {
  tool: id => { M.tool = M.tool === id ? '' : id; M.ruler = []; if (M.tool) M.open = false; drawMap(); },
  'ruler-x': () => { M.ruler = []; drawMap(); },
  'zoom-in': () => map.zoomIn(1), 'zoom-out': () => map.zoomOut(1),
  'map-full': () => { M.full = !M.full; drawMap(); setTimeout(() => map.invalidateSize()); },
  'm-style': () => { S.mapStyle = S.mapStyle === 'nuit' ? 'officielle' : 'nuit'; save(); drawMap(); },
  'm-sheet': () => { M.open = !M.open; drawSide(); },
  'm-tab': id => { M.open = M.tab === id && id !== 'trajet' ? !M.open : true; M.tab = id; if (id === 'trajet' && M.sel && !M.stops) M.stops = [null, { x: M.sel.x, y: M.sel.y, name: M.sel.name }]; drawMap(); },
  'm-type': id => { M.type = M.type === id ? '' : id; M.sel = null; gSel.clearLayers(); M.tab = 'lieux'; if (!M.type) M.open = false; drawMap(); if (M.type) flyTo(LIEUX.filter(l => l.cat === id)); },
  'm-go': v => { $('#m-res').hidden = true; $('#m-q').value = ''; $('#m-q').blur(); const id = v.slice(2), l = v[0] === 'm' ? { ...mine(id), mine: 1 } : lieu(id); v[0] === 'm' ? (M.sel = l, focusSel()) : showPlace(l); },
  'm-unsel': () => { M.sel = null; gSel.clearLayers(); if (/^#lieu-/.test(location.hash)) history.replaceState(null, '', '#carte'); M.open = false; drawMap(); },
  'm-to': () => { const { x, y, name } = M.sel; M.trip = ''; M.stops = [M.stops?.[0] && M.stops[0].name !== name ? M.stops[0] : null, { x, y, name }]; compute(); if (!M.stops[0]) $('#st-0')?.focus(); },
  'm-from': () => { const { x, y, name } = M.sel; M.trip = ''; M.stops = [{ x, y, name }, null]; compute(); $('#st-1')?.focus(); },
  'm-keep': () => editMarker(null, { x: M.sel.x, y: M.sel.y, name: M.sel.pt ? '' : M.sel.name }),
  'm-edit': id => editMarker(mine(id)),
  'm-mode': id => { M.mode = id; compute(); },
  'm-share': () => S.markers.length ? shareDialog('Partager mes lieux', pack('M', S.markers.map(({ photo, done, fav, ...m }) => m)), 'Ton ami colle ce code avec « Importer ». Les photos ne sont pas incluses.') : toast('Ajoute d’abord un marqueur'),
  'st-pick': i => { M.pick = +i; M.trip = ''; M.tool = 'pick'; M.open = false; drawMap(); },
  'st-add': () => { M.stops.splice(M.stops.length - 1, 0, null); M.trip = ''; compute(); }, 'st-del': i => { M.stops.splice(+i, 1); M.trip = ''; compute(); },
  'st-swap': () => { M.stops.reverse(); M.trip = ''; compute(); },
  trip: id => { closeDialog(); if (current !== 'carte') go('carte'); setTimeout(() => startTrip(id), current === 'carte' ? 0 : 120); },
  'trip-x': () => { M.trip = ''; act['r-clear'](); M.tab = 'defis'; drawMap(); },
  'r-clear': () => { M.stops = [null, null]; M.res = null; M.trip = ''; M.job++; gRoute.clearLayers(); drawMap(); },
  'r-save': () => { S.routes.push({ name: `${M.stops[0].name} → ${M.stops.at(-1).name}`.slice(0, 60), pts: M.stops.map(s => ({ ...s })) }); progress(); drawSide(); toast('Trajet enregistré'); },
  'r-load': i => { M.stops = S.routes[i].pts.map(p => ({ ...p })); M.trip = ''; compute(); },
  'r-drop': i => { const [r] = S.routes.splice(+i, 1); save(); drawSide(); toast('Trajet supprimé', () => { S.routes.push(r); save(); if (current === 'carte') drawSide(); }); },
});
addEventListener('keydown', e => { if (e.key !== 'Escape' || dlg.open || current !== 'carte') return; if (PJ.on) return; if (M.tool) { M.tool = ''; drawMap(); } else if (M.full) { M.full = false; drawMap(); } });
