// Outils communs : sauvegarde, navigation, fenêtres, messages, progression.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
const money = n => n.toLocaleString('fr-FR') + ' $';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pick = a => a[Math.floor(Math.random() * a.length)];
const mins = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 : ''}` : `${m} min`;
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const ACCENTS = { corail: ['Corail', '#ff6f61', '#b8322a', '#ff9a8f'], turquoise: ['Turquoise', '#2cc4b8', '#0b7d77', '#5fd8ce'], soleil: ['Soleil', '#ffc233', '#8a5a00', '#ffd166'], rose: ['Rose', '#ff8ac4', '#b02673', '#ff9fd0'] };

// ---------- Sauvegarde ----------
const KEY = 'leonida-carte';
const blank = () => ({
  v: 1, theme: 'auto', size: 16, reduce: false, steps: {}, wins: {}, daily: {}, weekly: {}, timer: null,
  codes: {}, train: {}, trained: 0, markers: [], route: [], routes: [], zones: {}, mapStyle: 'officielle', off: {}, tro: {}, seen: {}, me: { look: 0, x: 0, y: 0 },
  custom: [], robs: {}, chaos: 0, games: 0, notes: '', draft: {},
  money: [], goal: { name: '', amount: 0 }, plan: { rob: 'superette', how: 'discret', exit: 'route', done: {} }, unlock: {}, best: 0, quiz: 0, sound: false, accent: 'corail',
});
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const clampN = (n, a, b) => Math.min(b, Math.max(a, Number.isFinite(+n) ? +n : a));
const txt = (s, n) => String(s ?? '').slice(0, n);
function cleanMarker(m) {
  return { id: /^[\w-]{1,40}$/.test(m?.id) ? m.id : uid(), x: clampN(m?.x, 0, 5374), y: clampN(m?.y, 0, 7500), name: txt(m?.name, 60) || 'Sans nom',
    cat: CATS.some(c => c[0] === m?.cat) ? m.cat : 'vue', icon: CATS.some(c => c[2] === m?.icon) ? m.icon : '', color: /^#[0-9a-f]{6}$/i.test(m?.color) ? m.color : '',
    note: txt(m?.note, 600), fav: !!m?.fav, done: !!m?.done, photo: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(m?.photo) ? m.photo : '' };
}
function cleanChallenge(c) {
  return { id: /^[\w-]{1,40}$/.test(c?.id) ? c.id : 'p' + uid(), name: txt(c?.name, 60) || 'Défi sans nom', lvl: Math.round(clampN(c?.lvl, 0, 3)), min: Math.round(clampN(c?.min, 1, 240)),
    kind: c?.kind === 't' ? 't' : 'l', rule: txt(c?.rule, 300), fail: txt(c?.fail, 200), zone: ZONES.some(z => z.id === c?.zone) ? c.zone : '', perso: true };
}
function clean(raw) {
  const s = blank();
  if (!isObj(raw)) return s;
  for (const k in s) if (raw[k] !== undefined && raw[k] !== null && typeof raw[k] === typeof s[k] && Array.isArray(raw[k]) === Array.isArray(s[k])) s[k] = raw[k];
  s.v = 1; s.size = clampN(s.size, 14, 22);
  if (!['auto', 'light', 'dark'].includes(s.theme)) s.theme = 'auto';
  if (!['officielle', 'nuit'].includes(s.mapStyle)) s.mapStyle = 'officielle';
  s.markers = s.markers.slice(0, 2000).map(cleanMarker);
  s.custom = s.custom.slice(0, 300).map(cleanChallenge);
  s.route = s.route.slice(0, 60).filter(isObj).map(p => ({ x: clampN(p.x, 0, 5374), y: clampN(p.y, 0, 7500), name: txt(p.name, 60) }));
  s.routes = s.routes.filter(isObj).slice(0, 60).map(r => ({ name: txt(r.name, 60), pts: (Array.isArray(r.pts) ? r.pts : []).filter(isObj).map(p => ({ x: clampN(p.x, 0, 5374), y: clampN(p.y, 0, 7500), name: txt(p.name, 60) })) }));
  const z = {}; for (const { id } of ZONES) if (isObj(s.zones[id])) z[id] = { pct: clampN(s.zones[id].pct, 0, 100), note: txt(s.zones[id].note, 1000) }; s.zones = z;
  for (const k of ['robs', 'wins']) for (const i in s[k]) s[k][i] = Math.round(clampN(s[k][i], 0, 99999));
  for (const k of ['daily', 'weekly', 'codes']) for (const i in s[k]) if (!isObj(s[k][i])) delete s[k][i];
  for (const i in s.train) s.train[i] = clampN(s.train[i], 0, 9999);
  s.money = s.money.filter(isObj).slice(-2000).map(m => ({ id: /^[\w-]{1,40}$/.test(m.id) ? m.id : uid(), a: Math.round(clampN(m.a, -999999999, 999999999)), l: txt(m.l, 60), d: txt(m.d, 20) }));
  s.goal = { name: txt(s.goal.name, 50), amount: clampN(s.goal.amount, 0, 999999999) };
  s.plan = { rob: txt(s.plan.rob, 30), how: txt(s.plan.how, 20), exit: txt(s.plan.exit, 20), done: isObj(s.plan.done) ? s.plan.done : {} };
  for (const i in s.unlock) s.unlock[i] = clampN(s.unlock[i], 0, 999999);
  s.me = { look: Math.round(clampN(s.me.look, 0, 5)), x: clampN(s.me.x, 0, 5370), y: clampN(s.me.y, 0, 7498) };
  if (!ACCENTS[s.accent]) s.accent = 'corail';
  const t = raw.timer;
  s.timer = isObj(t) && t.id ? { id: String(t.id), name: txt(t.name, 60), kind: t.kind === 't' ? 't' : 'l', total: clampN(t.total, 1, 1e8), end: t.end ? +t.end || null : null, left: clampN(t.left, 0, 1e8), rang: !!t.rang } : null;
  return s;
}
let S, storageOk = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { S = blank(); }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; }
  catch { if (storageOk) toast('Sauvegarde impossible : mémoire pleine ou bloquée. Exporte ta progression.'); storageOk = false; }
  return storageOk;
}

// ---------- Codes à partager ----------
// LC1 : ancien site, avec une carte schématique dont les positions ne valent plus rien ici.
const pack = (type, data) => 'LC2-' + type + '-' + toB64(JSON.stringify(data));
function toB64(str) { let b = ''; for (const c of new TextEncoder().encode(str)) b += String.fromCharCode(c); return btoa(b); }
function unpack(code) {
  const m = /^LC([12])-([SMD])-([A-Za-z0-9+/=]+)$/.exec(String(code).replace(/\s+/g, ''));
  if (!m) return null;
  try { return { old: m[1] === '1', type: m[2], data: JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[3]), c => c.charCodeAt(0)))) }; } catch { return null; }
}
async function copy(t) { try { await navigator.clipboard.writeText(t); toast('Copié'); } catch { toast('Copie bloquée : sélectionne le texte et copie-le.'); } }
function shareDialog(title, code, note = '') {
  dialog(title, `<p class="mute">${esc(note)}</p><textarea id="share-out" readonly aria-label="Code à partager">${code}</textarea><button class="btn main" data-act="copy-share">Copier le code</button>`);
}

// ---------- Apparence ----------
const hostTheme = document.documentElement.getAttribute('data-theme');
const darkMq = matchMedia('(prefers-color-scheme: dark)');
function look() {
  const r = document.documentElement;
  r.dataset.theme = S.theme === 'auto' ? hostTheme || (darkMq.matches ? 'dark' : 'light') : S.theme;
  r.style.setProperty('--fs', S.size + 'px');
  document.body.classList.toggle('reduce', S.reduce);
  const a = ACCENTS[S.accent]; r.style.setProperty('--coral', a[1]); r.style.setProperty('--coral-ink', a[r.dataset.theme === 'dark' ? 3 : 2]);
}
darkMq.addEventListener('change', look);

// ---------- Messages et fenêtres ----------
function toast(msg, undo) {
  const d = document.createElement('div'); d.textContent = msg;
  if (undo) { const b = document.createElement('button'); b.textContent = 'Annuler'; b.onclick = () => { undo(); d.remove(); }; d.append(b); }
  const box = $('#toast'); box.append(d); while (box.children.length > 2) box.firstChild.remove();
  try { box.hidePopover(); } catch {} try { box.showPopover(); } catch {} // repasse au-dessus des fenêtres
  setTimeout(() => d.remove(), undo ? 7000 : 3200);
}
const dlg = $('#dlg');
let onClose = null;
function dialog(title, html, closed) {
  if (dlg.open) { const f = onClose; onClose = null; f?.(); }
  dlg.innerHTML = `<div class="row between"><h2 class="grow">${esc(title)}</h2><button class="icon" data-act="close" aria-label="Fermer">${ic('x')}</button></div>${html}`;
  dlg.setAttribute('aria-label', title);
  onClose = closed || null;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const closeDialog = () => dlg.open && dlg.close();
dlg.addEventListener('close', () => { const f = onClose; onClose = null; f?.(); });
dlg.addEventListener('click', e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(); } });
function confirmBox(title, text, label, yes) {
  dialog(title, `<p>${esc(text)}</p><div class="row"><button class="btn main" id="yes">${esc(label)}</button><button class="btn" data-act="close">Annuler</button></div>`);
  $('#yes').onclick = () => { closeDialog(); yes(); };
}

// ---------- Progression ----------
const allChallenges = () => [...CHALLENGES, ...S.custom];
const findChallenge = id => allChallenges().find(c => c.id === id);
const wonCount = () => CHALLENGES.filter(c => S.wins[c.id]).length;
const dailyWins = () => Object.values(S.daily).reduce((n, d) => n + Object.keys(d).length, 0);
const robCount = () => ROBS.reduce((n, r) => n + (S.robs[r.id] || 0), 0);
const tested = () => CODES.filter(c => S.codes[c.id]?.st).length;
const offN = () => OFF_ALL.filter(o => S.off[o.id]).length, troN = () => TROPHEES.filter(t => S.tro[t.id]).length;
const explored = () => Math.round(ZONES.reduce((n, z) => n + (S.zones[z.id]?.pct || 0), 0) / ZONES.length);
function xp() {
  return STEPS.filter(s => S.steps[s[0]]).length * 20 + CHALLENGES.reduce((n, c) => n + (S.wins[c.id] ? LEVELS[c.lvl][1] : 0), 0)
    + S.custom.reduce((n, c) => n + (S.wins[c.id] ? 25 : 0), 0) + dailyWins() * 25 + Object.keys(S.weekly).length * 100
    + offN() * 40 + troN() * 50 + ROBS.reduce((n, r) => n + (S.robs[r.id] ? r.lvl * 25 : 0), 0) + Math.min(S.markers.length, 100) * 5 + tested() * 5 + seenN() * 3 + unlocked() * 10 + explored() * 5;
}
const levelXp = l => 10 * (l - 1) ** 2;
const level = () => Math.min(30, Math.floor(Math.sqrt(xp() / 10)) + 1);
function streak() {
  const d = new Date(); let n = 0;
  const has = () => Object.keys(S.daily[day(d)] || {}).length > 0;
  if (!has()) d.setDate(d.getDate() - 1);
  while (has()) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const BADGES = [
  ['Promeneur', 'Visite 20 lieux avec ton personnage', () => seenN() >= 20], ['Guide de Leonida', 'Visite tous les lieux avec ton personnage', () => seenN() === PLACES.length],
  ['Premier pas', 'Coche une étape du guide', () => STEPS.some(s => S.steps[s[0]])],
  ['Prêt à jouer', 'Termine le guide du débutant', () => STEPS.every(s => S.steps[s[0]])],
  ['Premier défi', 'Réussis un défi', () => wonCount() >= 1], ['En forme', 'Réussis 10 défis', () => wonCount() >= 10],
  ['Mi-chemin', 'Réussis 30 défis', () => wonCount() >= 30], ['Légende', `Réussis les ${TOTAL} défis`, () => wonCount() >= TOTAL],
  ['Pour de vrai', 'Coche 10 défis officiels', () => offN() >= 10], ['One Last Thing', 'Coche 50 défis officiels', () => offN() >= 50], ['Les 80', 'Coche les 80 défis officiels', () => offN() === 80],
  ['Vitrine', 'Coche 20 trophées', () => troN() >= 20], ['Platine', 'Coche les 55 trophées', () => troN() === 55],
  ['Grand voyageur', 'Réussis les 24 défis de la carte', () => TRIPS.every(c => S.wins[c.id])],
  ['Tranquille', 'Tous les défis faciles', () => lvlDone(0)], ['Solide', 'Tous les défis moyens', () => lvlDone(1)],
  ['Acier', 'Tous les défis difficiles', () => lvlDone(2)], ['Sans honte', 'Tous les défis absurdes', () => lvlDone(3)],
  ['Régulier', '3 jours de suite', () => streak() >= 3], ['Inarrêtable', '7 jours de suite', () => streak() >= 7],
  ['Grosse semaine', 'Réussis un défi hebdomadaire', () => Object.keys(S.weekly).length > 0],
  ['Cartographe', 'Place 10 marqueurs', () => S.markers.length >= 10], ['Atlas', 'Place 50 marqueurs', () => S.markers.length >= 50],
  ['Voyageur', 'Explore un peu chaque zone', () => ZONES.every(z => S.zones[z.id]?.pct > 0)], ['Tout vu', 'Explore l’État à 100 %', () => explored() === 100],
  ['Itinéraire bis', 'Enregistre un itinéraire', () => S.routes.length > 0],
  ['Doigts agiles', 'Réussis un entraînement', () => S.trained >= 1], ['Mémoire vive', 'Maîtrise 10 codes', () => Object.keys(S.train).length >= 10],
  ['Testeur', 'Teste 10 codes', () => tested() >= 10],
  ['Petit coup', 'Note un premier braquage', () => robCount() > 0], ['Gros coup', 'Note une chambre forte', () => S.robs.chambreforte > 0],
  ['Inventeur', 'Crée un défi', () => S.custom.length > 0], ['Ami du chaos', 'Tourne la roue 10 fois', () => S.chaos >= 10],
  ['Serrurier', 'Débloque 5 codes', () => unlocked() >= 5], ['Trousseau complet', 'Débloque les 61 codes', () => unlocked() === 61],
  ['Économe', 'Atteins ton objectif d’argent', () => S.goal.amount > 0 && balance() >= S.goal.amount],
  ['Pilote', '1 000 points au mini-jeu', () => S.best >= 1000], ['Incollable', '10 sur 10 au quiz', () => S.quiz >= 10],
];
const lvlDone = l => CHALLENGES.filter(c => c.lvl === l).every(c => S.wins[c.id]);
let seen; // initialisé au démarrage
const snapshotSeen = () => { seen = { lvl: level(), badges: new Set(BADGES.filter(b => b[2]()).map(b => b[0])) }; };
function progress() { // à appeler après chaque action qui rapporte
  save();
  const l = level(); if (l > seen.lvl) toast(`Niveau ${l} atteint`);
  const now = BADGES.filter(b => b[2]()).map(b => b[0]);
  now.filter(b => !seen.badges.has(b)).forEach(b => toast(`Badge débloqué : ${b}`));
  seen = { lvl: l, badges: new Set(now) };
}

// ---------- Défis du jour (les mêmes pour tout le monde) ----------
function seeded(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
function daily() {
  const r = seeded('jour' + day());
  return [0, 1, 3].map(l => { const p = CHALLENGES.filter(c => c.lvl === l && !c.trip); return p[Math.floor(r() * p.length)]; });
}
function weekKey() { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return day(d); }
function weeklyC() { const p = CHALLENGES.filter(c => c.lvl === 2 && !c.trip); return p[Math.floor(seeded('semaine' + weekKey())() * p.length)]; }
function win(id) {
  const c = findChallenge(id); if (!c) return;
  const before = JSON.stringify([S.wins, S.daily, S.weekly]);
  S.wins[id] = (S.wins[id] || 0) + 1;
  if (daily().some(d => d.id === id)) (S.daily[day()] ??= {})[id] = 1;
  if (weeklyC().id === id) S.weekly[weekKey()] = { id };
  toast(`« ${c.name} » réussi`, () => { [S.wins, S.daily, S.weekly] = JSON.parse(before); progress(); refresh(); });
  progress(); refresh();
}

// ---------- Chrono ----------
const timeLeft = () => S.timer ? Math.max(0, S.timer.end ? S.timer.end - Date.now() : S.timer.left) : 0;
const clock = ms => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600); return (h ? h + ':' : '') + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
function startTimer(c) {
  const go = () => { const ms = c.min * 60000; S.timer = { id: c.id, name: c.name, kind: c.kind, total: ms, end: Date.now() + ms, left: ms, rang: false }; save(); drawTimer(); refresh(); };
  S.timer && S.timer.id !== c.id ? confirmBox('Remplacer le chrono ?', `« ${S.timer.name} » est en cours.`, 'Remplacer', go) : go();
}
function stopTimer() { S.timer = null; save(); drawTimer(); refresh(); }
function drawTimer() {
  const b = $('#timer'), t = S.timer; b.hidden = !t; if (!t) return;
  const over = timeLeft() <= 0;
  b.innerHTML = `<div class="row between"><b class="grow">${esc(t.name)}</b><span class="big" id="clock" role="timer">${clock(timeLeft())}</span></div>
    <div class="bar" style="background:#ffffff30"><i id="tbar"></i></div>
    <span class="small" id="tmsg">${over ? (t.kind === 't' ? 'Tu as tenu jusqu’au bout.' : 'Temps écoulé.') : t.kind === 't' ? 'Tiens jusqu’à la fin.' : 'Termine avant la fin.'}</span>
    <div class="row">${findChallenge(t.id) ? '<button class="btn main" data-act="t-win">Réussi</button>' : ''}${over ? '' : `<button class="btn" data-act="t-pause">${t.end ? 'Pause' : 'Reprendre'}</button>`}<button class="btn" data-act="t-stop">Arrêter</button></div>`;
  tick();
}
let audio;
document.addEventListener('pointerdown', () => { if (S.sound && !audio) try { audio = new AudioContext(); } catch {} });
function beep() {
  if (!S.sound || !audio) return; audio.resume();
  [0, .25, .5].forEach((d, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d; o.frequency.value = [660, 660, 880][i]; g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .23); });
}
function tick() {
  const t = S.timer; if (!t || !$('#clock')) return;
  const l = timeLeft(); $('#clock').textContent = clock(l); $('#tbar').style.width = 100 * l / t.total + '%';
  if (l <= 0 && !t.rang) { t.rang = true; t.end = null; t.left = 0; save(); drawTimer(); beep(); toast(t.kind === 't' ? `« ${t.name} » : tu as tenu` : `« ${t.name} » : temps écoulé`); }
}
setInterval(tick, 500);

// ---------- Navigation ----------
let current = 'accueil';
const renderers = {};
const TITRES = { accueil: 'GTA 6 : carte interactive, 80 défis et 61 codes de triche | Leonida Compagnon', carte: 'Carte GTA 6 interactive : Leonida, lieux et itinéraires', defis: 'Défis GTA 6 : les 80 défis officiels, 55 trophées et 124 défis en plus', codes: 'Codes de triche GTA 6 : les 61 codes PS5 et Xbox', braquages: 'Braquages GTA 6 : gains et difficulté', police: 'Police GTA 6 : les six étoiles de recherche', debuter: 'Bien débuter dans GTA 6', outils: 'Outils GTA 6', jeux: 'Mini-jeux et quiz GTA 6', profil: 'Mon profil' };
function route() {
  let id = location.hash.slice(1) || document.body.dataset.page || 'accueil';
  if (id === 'main') return;
  const spot = id.startsWith('lieu-') && lieu(id.slice(5)); if (spot) id = 'carte'; const play = id === 'balade'; if (play) id = 'carte';
  if (!PAGES.some(p => p[0] === id)) id = 'accueil';
  closeDialog(); current = id; document.body.classList.remove('noscroll'); document.title = TITRES[id] || TITRES.accueil; document.body.classList.toggle('on-map', id === 'carte');
  $$('.page').forEach(p => p.hidden = p.id !== id);
  $$('#nav a,#tabs a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  renderers[id]?.(); scrollTo(0, 0); if (spot) showPlace(spot); if (play) startPlay();
}
function go(id) { location.hash === '#' + id ? route() : location.hash = id; }
function refresh() { // redessine la page sans perdre le focus
  const a = document.activeElement, sel = a?.id ? '#' + CSS.escape(a.id) : a?.dataset?.act ? `[data-act="${a.dataset.act}"][data-id="${CSS.escape(a.dataset.id || '')}"]` : '';
  renderers[current]?.();
  if (sel && !dlg.open && !document.contains(a)) $(sel)?.focus({ preventScroll: true });
}
addEventListener('hashchange', route);

// ---------- Actions : chaque bouton porte data-act (et data-id) ----------
const act = {
  close: closeDialog,
  'copy-share': () => { $('#share-out').select(); copy($('#share-out').value); },
  't-win': () => { const id = S.timer.id; S.timer = null; drawTimer(); win(id); },
  't-stop': stopTimer,
  't-pause': () => { const t = S.timer, l = timeLeft(); if (t.end) { t.left = l; t.end = null; } else t.end = Date.now() + t.left; save(); drawTimer(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && act[b.dataset.act]) act[b.dataset.act](b.dataset.id, b); });
