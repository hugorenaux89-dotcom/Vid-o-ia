// Balade : un personnage se déplace sur la vraie carte, à pied, en voiture, en bateau ou en hélicoptère.
// Le terrain vient de donnees/terrain.png (1 case = 4 px). Les vitesses sont accélérées : à l'échelle, traverser Leonida à pied prendrait des heures.
const LOOKS = [ // peau, cheveux, longs, haut, bas
  ['Sunny', '#c98a5e', '#2b1a12', 0, '#ff6f61', '#2f4a7a'], ['Marina', '#8a5535', '#1d1210', 1, '#ffc233', '#3a1766'], ['Rio', '#f0c19a', '#d9a441', 0, '#13a89e', '#e9e2d0'],
  ['Coral', '#f3cba8', '#a63d2a', 1, '#ffffff', '#1f86b5'], ['Duke', '#5b3724', '#15100e', 0, '#5a2fd0', '#22242c'], ['Jade', '#dba77c', '#22305c', 1, '#ff8ac4', '#24103f'],
];
const VEH = { foot: ['À pied', 'walk'], car: ['Voiture', 'car'], boat: ['Bateau', 'boat'], heli: ['Hélico', 'heli'] };
const VMAX = { foot: [42, 24, 42, 42, 42], car: [75, 0, 170, 215, 110], boat: [60, 170, 60, 60, 110], heli: [260, 260, 260, 260, 260] }; // px de carte par seconde, selon le terrain
const GW = 1343, GH = 1875, PLACES = LIEUX.filter(l => l.cat !== 'comte');
const PJ = { on: false, x: 0, y: 0, veh: 'foot', ang: 0, v: 0, keys: new Set(), joy: null, to: null, goals: [], t: 0, saved: 0, near: null };
const seenN = () => PLACES.filter(l => S.seen[l.id]).length;
const ground = (x, y) => x < 0 || y < 0 || x >= GW * 4 || y >= GH * 4 ? -1 : M.grid[(y / 4 | 0) * GW + (x / 4 | 0)];
// Un bateau passe sous un pont : on accepte une case de route si elle est entourée d'eau.
function wet(x, y) { let n = 0; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (ground(x + i * 4, y + j * 4) === 1) n++; return n >= 37; }
// Pleine eau : pas un étang ni un canal, pour faire partir un bateau.
const open_ = (x, y) => { for (let a = 0; a < 16; a++) for (const r of [0, 20, 40]) if (ground(x + Math.cos(a * Math.PI / 8) * r, y + Math.sin(a * Math.PI / 8) * r) !== 1) return false; return true; };
function canGo(veh, x, y) { const t = ground(x, y); return t < 0 ? false : veh === 'car' ? t !== 1 : veh === 'boat' ? t === 1 || wet(x, y) : true; }
function closest(x, y, ok, max) { for (let r = 0; r <= max; r += 4) for (let a = 0; a < 32; a++) { const px = x + Math.cos(a * Math.PI / 16) * r, py = y + Math.sin(a * Math.PI / 16) * r; if (ok(px, py)) return { x: px, y: py }; } return null; }

const person = ([, skin, hair, long, top, pants]) => `<svg viewBox="0 0 48 72" aria-hidden="true"><g stroke="#24103f" stroke-width="2" stroke-linejoin="round">
  ${long ? `<path class="hb" d="M13 15q-3 14 1 20h20q4-6 1-20z" fill="${hair}"/>` : ''}
  <g class="leg a"><path d="M16 44h8v19h-8z" fill="${pants}"/><path d="M14 62h10v6H13z" fill="#fff"/></g><g class="leg b"><path d="M24 44h8v19h-8z" fill="${pants}"/><path d="M24 62h10l1 6H24z" fill="#fff"/></g>
  <path class="arm a" d="M10 29q-4 9-2 18h6l2-16z" fill="${skin}"/><path class="arm b" d="M38 29q4 9 2 18h-6l-2-16z" fill="${skin}"/>
  <path d="M10 30q4-4 14-4t14 4l-2 8-3-1v10H15V37l-3 1z" fill="${top}"/>
  <circle cx="24" cy="15" r="11" fill="${skin}"/><path class="hair" d="M12 16Q11 3 24 3t12 13q-3-6-9-7-8 3-15 7z" fill="${hair}"/><path class="back" d="M12 17Q11 3 24 3t12 14q-1 8-12 8T12 17z" fill="${hair}"/></g>
  <g class="face" fill="#24103f"><circle cx="20" cy="16" r="1.700"/><circle cx="28" cy="16" r="1.700"/><path d="M20.500 20.500q3.500 3 7 0" fill="none" stroke="#24103f" stroke-width="1.800" stroke-linecap="round"/></g></svg>`;
const RIDES = {
  car: c => `<svg viewBox="0 0 80 40"><g stroke="#24103f" stroke-width="2"><path d="M10 3h10v5H10zM56 3h10v5H56zM10 32h10v5H10zM56 32h10v5H56z" fill="#24103f"/><rect x="3" y="5" width="74" height="30" rx="10" fill="${c}"/><path d="M50 9q8 11 0 22l-8-3V12z" fill="#bfeaf5"/><path d="M17 11h22v18H17z" fill="#24103f"/><path d="M14 11v18" stroke="#fff"/><path d="M73 9v6M73 25v6" stroke="#ffd166" stroke-width="4"/></g></svg>`,
  boat: c => `<svg viewBox="0 0 80 40"><path d="M2 8q-8 12 0 24" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/><g stroke="#24103f" stroke-width="2"><path d="M6 5h40q22 3 32 15-10 12-32 15H6z" fill="#fff"/><path d="M12 11h32q14 2 20 9-6 7-20 9H12z" fill="${c}"/><path d="M42 11q7 9 0 18l-6-2V13z" fill="#bfeaf5"/></g></svg>`,
  heli: c => `<svg viewBox="0 0 80 80"><g stroke="#24103f" stroke-width="2"><path d="M4 37h34v6H4z" fill="${c}"/><path d="M3 29h7v22H3z" fill="${c}"/><path d="M26 22h34M26 58h34" stroke-width="4"/><ellipse cx="48" cy="40" rx="22" ry="14" fill="${c}"/><path d="M56 29q12 4 13 11-1 7-13 11 4-11 0-22z" fill="#bfeaf5"/></g><g class="rotor"><circle cx="44" cy="40" r="36" fill="#fff" opacity=".18"/><path d="M8 40h72M44 4v72" stroke="#24103f" stroke-width="3.500" opacity=".8"/></g></svg>`,
};

async function startPlay(at, veh = 'foot', goals = []) {
  if (!M.ready) return;
  try { await road(); } catch { return toast('La carte n’a pas pu se charger. Vérifie ta connexion.'); }
  if (current !== 'carte') return;
  const o = at || (S.me.x ? S.me : lieu('ocean-beach')), dry = (x, y) => ground(x, y) !== 1 && ground(x, y) >= 0;
  const p = (veh === 'foot' || veh === 'car' ? closest(o.x, o.y, dry, 200) : veh === 'boat' ? closest(o.x, o.y, open_, 500) : null) || o;
  if (veh === 'boat' && p === o) veh = 'foot';
  Object.assign(PJ, { x: p.x, y: p.y, veh, ang: 0, v: 0, joy: null, to: null, goals: goals.map(g => { const w = veh === 'boat' && closest(g.x, g.y, open_, 500); return { ...g, r: w ? gap(w, g) + 60 : 75 }; }), near: null, t: performance.now() }); PJ.keys.clear();
  M.tool = ''; M.ruler = []; M.open = false; gSel.clearLayers(); $('#m-q').blur();
  if (!PJ.on) {
    PJ.on = true; PJ.full = M.full; if ($('#gm').clientWidth <= 760) M.full = true;
    map.dragging.disable(); map.keyboard.disable(); map.doubleClickZoom.disable(); map.setMaxBounds(null); map.options.scrollWheelZoom = map.options.touchZoom = 'center'; map.setMinZoom(3);
    requestAnimationFrame(playTick);
  }
  scrollTo(0, 0); drawMap(); drawHud(); map.invalidateSize({ animate: false }); map.setView(ll(PJ.x, PJ.y), 5, { animate: false });
  const coarse = matchMedia('(pointer:coarse)').matches; if (!Object.keys(S.seen).length) toast(coarse ? 'Glisse le rond pour marcher' : 'Flèches ou ZQSD pour marcher, Maj pour courir'); paint(0);
}
function stopPlay() {
  if (!PJ.on) return; PJ.on = false; PJ.goals = []; M.full = PJ.full; S.me = { ...S.me, x: PJ.x, y: PJ.y }; save();
  map.dragging.enable(); map.keyboard.enable(); map.doubleClickZoom.enable(); map.options.scrollWheelZoom = map.options.touchZoom = true; map.setMinZoom(-1);
  map.setMaxBounds(L.latLngBounds(ll(-900, -900), ll(MW + 900, MH + 900))); $('#play').hidden = true; $('#gm').classList.remove('play'); document.body.classList.remove('balade');
  if (location.hash === '#balade') history.replaceState(null, '', '#carte');
  if (current === 'carte') { drawMap(); map.invalidateSize(); }
}
function drawHud() {
  const h = $('#play'), l = LOOKS[S.me.look] || LOOKS[0]; $('#gm').classList.add('play'); document.body.classList.add('balade'); h.hidden = false;
  h.innerHTML = `<div class="perso" id="p-hero">${PJ.veh === 'foot' ? person(l) : `<div class="ride">${RIDES[PJ.veh](l[4] === '#ffffff' ? '#ff6f61' : l[4])}</div>`}</div>
    <div class="p-top"><button class="btn" data-act="p-quit">${ic('x')}Quitter</button><button class="btn" data-act="p-look">${ic('user')}Personnage</button></div>
    <div class="mini" aria-hidden="true">${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => `<img src="tuiles/2/${x}/${y}.webp" alt="" style="left:${x * 76.2}%;top:${y * 54.6}%">`).join('')}<i id="p-dot"></i><i id="p-flag" hidden></i></div>
    <div class="p-where" role="status"><b id="p-name"></b><span id="p-count"></span></div><div class="p-goal" id="p-goal" hidden></div>
    <div class="p-veh" role="group" aria-label="Se déplacer">${Object.entries(VEH).map(([k, v]) => `<button data-act="p-veh" data-id="${k}" aria-pressed="${PJ.veh === k}">${ic(v[1])}<span>${v[0]}</span></button>`).join('')}</div>
    <div class="joy" id="joy" aria-label="Manette"><i></i></div>`;
  const j = $('#joy'), knob = $('i', j);
  const mv = e => { const r = j.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width * .38), y = (e.clientY - r.top - r.height / 2) / (r.height * .38); const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } PJ.joy = d < .15 ? null : { x, y }; PJ.to = null; knob.style.transform = `translate(${x * 36}px,${y * 36}px)`; };
  j.onpointerdown = e => { e.preventDefault(); j.setPointerCapture(e.pointerId); mv(e); }; j.onpointermove = e => { if (j.hasPointerCapture(e.pointerId)) mv(e); };
  j.onpointerup = j.onpointercancel = j.onlostpointercapture = () => { PJ.joy = null; knob.style.transform = ''; };
  PJ.near = null; where();
}
const KEYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
function step(dt) {
  let x = 0, y = 0, push = 1;
  for (const k of PJ.keys) if (KEYS[k]) { x += KEYS[k][0]; y += KEYS[k][1]; }
  if (x || y) PJ.to = null; else if (PJ.joy) { ({ x, y } = PJ.joy); push = Math.hypot(x, y); } else if (PJ.to) { x = PJ.to.x - PJ.x; y = PJ.to.y - PJ.y; if (Math.hypot(x, y) < 5) { PJ.to = null; x = y = 0; } }
  const go = !!(x || y), t = Math.max(0, ground(PJ.x, PJ.y)), run = PJ.keys.has('ShiftLeft') || PJ.keys.has('ShiftRight') || (PJ.joy && push > .9);
  let max = VMAX[PJ.veh][t] * (PJ.veh === 'foot' && run && t !== 1 ? 2 : 1) * (PJ.joy ? Math.max(.35, push) : 1);
  if (PJ.veh === 'car' && !max) max = 60;
  PJ.v += ((go ? max : 0) - PJ.v) * Math.min(1, dt * (PJ.veh === 'foot' ? 14 : 3.5));
  if (go) PJ.ang = PJ.veh === 'foot' ? Math.atan2(y, x) : PJ.ang + Math.atan2(Math.sin(Math.atan2(y, x) - PJ.ang), Math.cos(Math.atan2(y, x) - PJ.ang)) * Math.min(1, dt * 9);
  if (PJ.v < 2) { PJ.v = 0; return; }
  for (let left = PJ.v * dt; left > 0; left -= 3) { // petits pas : on ne saute jamais par-dessus un obstacle
    const d = Math.min(3, left), stuck = !canGo(PJ.veh, PJ.x, PJ.y); let ok = false;
    for (const a of [0, .4, -.4, .8, -.8, 1.3, -1.3]) { const nx = PJ.x + Math.cos(PJ.ang + a) * d, ny = PJ.y + Math.sin(PJ.ang + a) * d; if (ground(nx, ny) >= 0 && (stuck || canGo(PJ.veh, nx, ny))) { PJ.x = nx; PJ.y = ny; ok = true; break; } }
    if (!ok) { PJ.v = 0; PJ.to = null; break; }
  }
}
function paint(now) {
  const h = $('#p-hero'); if (!h) return;
  if (!map._animatingZoom) map.setView(ll(PJ.x, PJ.y), map.getZoom(), { animate: false });
  const c = Math.cos(PJ.ang), s = Math.sin(PJ.ang), side = Math.abs(c) > Math.abs(s);
  h.className = `perso ${PJ.veh} ${PJ.v > 4 ? 'go' : ''} ${PJ.v > 60 ? 'run' : ''} ${PJ.veh === 'foot' && ground(PJ.x, PJ.y) === 1 ? 'swim' : ''} ${side ? c < 0 ? 'left' : 'right' : s < 0 && PJ.v ? 'up' : 'down'}`;
  if (PJ.veh !== 'foot') $('.ride', h).style.transform = `rotate(${PJ.ang}rad)`;
  const d = $('#p-dot'); d.style.left = PJ.x / MW * 100 + '%'; d.style.top = PJ.y / MH * 100 + '%';
  const g = PJ.goals[0], b = $('#p-goal'), f = $('#p-flag'); b.hidden = f.hidden = !g;
  if (g) {
    f.style.left = g.x / MW * 100 + '%'; f.style.top = g.y / MH * 100 + '%';
    if (now - (PJ.goalT || 0) > 120) { PJ.goalT = now; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(${Math.atan2(g.y - PJ.y, g.x - PJ.x)}rad)"><path d="M3 12h16M13 5l7 7-7 7"/></svg><span>${esc(g.name)}, ${kmTxt(gap(g, PJ) * KM)}</span>`; }
    if (gap(g, PJ) < g.r) { PJ.goals.shift(); toast(PJ.goals.length ? `${g.name} : étape atteinte` : `Arrivée à ${g.name} !`); }
  }
}
function where() {
  const [d, l] = PLACES.reduce((b, l) => { const d = gap(l, PJ); return d < b[0] ? [d, l] : b; }, [1e9, null]);
  if (d < 130 && !S.seen[l.id]) { S.seen[l.id] = 1; $('.p-where').classList.remove('new'); void $('.p-where').offsetWidth; $('.p-where').classList.add('new'); PJ.near = null; progress(); }
  if (PJ.near !== l) { PJ.near = l; $('#p-name').textContent = l.name; $('#p-count').textContent = `${seenN()} ${seenN() > 1 ? 'lieux visités' : 'lieu visité'} sur ${PLACES.length}`; }
}
function playTick(now) {
  if (!PJ.on) return; if (current !== 'carte') return stopPlay();
  const dt = Math.min(.05, (now - PJ.t) / 1000); PJ.t = now;
  if (!dlg.open) { step(dt); paint(now); if (now - (PJ.whereT || 0) > 200) { PJ.whereT = now; where(); } if (PJ.v && now - PJ.saved > 5000) { PJ.saved = now; S.me = { ...S.me, x: PJ.x, y: PJ.y }; save(); } }
  requestAnimationFrame(playTick);
}
function ride(k) {
  if (k === PJ.veh) return;
  const ok = { car: (x, y) => ground(x, y) > 1, boat: (x, y) => ground(x, y) === 1, foot: () => true, heli: () => true }[k];
  const p = closest(PJ.x, PJ.y, ok, 80) || (k === 'car' && closest(PJ.x, PJ.y, (x, y) => canGo('car', x, y), 40));
  if (!p) return toast(k === 'boat' ? 'Va au bord de l’eau pour prendre un bateau' : 'Rejoins la terre pour prendre une voiture');
  Object.assign(PJ, p, { veh: k, v: 0, to: null }); drawHud(); paint(performance.now()); $(`[data-act=p-veh][data-id=${k}]`).focus({ preventScroll: true });
}
Object.assign(act, {
  play: () => startPlay(), 'play-here': () => startPlay(M.sel), 'p-quit': stopPlay, 'p-veh': ride,
  'play-trip': () => startPlay(M.stops[0], { car: 'car', boat: 'boat', plane: 'heli' }[M.mode] || 'foot', M.stops.slice(1)),
  'p-look': () => { PJ.keys.clear(); dialog('Choisis ton personnage', `<div class="looks">${LOOKS.map((l, i) => `<button data-act="p-pick" data-id="${i}" aria-pressed="${i === S.me.look}">${person(l)}<b>${l[0]}</b></button>`).join('')}</div>`); },
  'p-pick': i => { S.me.look = +i; save(); closeDialog(); drawHud(); paint(performance.now()); },
});
addEventListener('keydown', e => {
  if (!PJ.on || dlg.open || current !== 'carte' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select')) return;
  if (e.key === 'Escape') return stopPlay();
  if (KEYS[e.code] || /^Shift/.test(e.code)) { PJ.keys.add(e.code); if (KEYS[e.code]) e.preventDefault(); }
});
addEventListener('keyup', e => PJ.keys.delete(e.code)); addEventListener('blur', () => PJ.keys.clear());
