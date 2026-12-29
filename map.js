// Carte schématique originale. Les formes ne reproduisent pas la carte du jeu.
const SHAPES = {
  kalaga: 'M300 90C380 40 560 40 650 110 690 160 670 230 622 258 540 280 430 272 360 258 300 230 270 140 300 90Z',
  gellhorn: 'M120 250C180 220 300 240 353 268 368 330 350 400 318 442 250 462 150 430 110 380 80 330 80 270 120 250Z',
  ambrosia: 'M362 268C430 283 545 290 625 268 680 300 700 370 692 430 690 480 640 505 590 510 500 515 400 500 328 448 358 400 378 330 362 268Z',
  grassrivers: 'M322 458C400 510 500 526 586 520 600 590 590 670 560 742 500 780 380 770 320 710 270 640 270 520 322 458Z',
  vice: 'M598 520C650 512 698 490 703 440 760 440 820 480 835 540 850 620 830 700 780 750 710 780 630 772 572 743 600 670 612 590 598 520Z',
  keys: 'M625 806c30-14 62-4 60 14s-40 26-60 16-14-22 0-30zM520 838c34-16 78-8 80 14s-46 34-78 24-28-28-2-38zM420 884c26-12 60-6 60 12s-34 26-60 18-20-22 0-30zM335 918c18-8 44-4 44 9s-26 19-44 13-14-16 0-22zM560 916c18-8 44-4 44 9s-26 19-44 13-14-16 0-22z',
};
const DECO = `<path d="M330 215l28-48 28 48M372 215l36-66 36 66M560 210l30-52 30 52M590 120l18-30 18 30M400 95l20-34 20 34"/>
<path d="M150 300h50v22h-50zM150 300l25-15 25 15M250 395a34 20 0 1 0 1 0M250 403a18 9 0 1 0 1 0"/>
<path d="M425 330h70M425 344h70M425 358h70M580 440h70M580 454h70M580 468h70M575 330v30h26v-30l-13-12zM610 342v18h22v-18z"/>
<path d="M340 560q12-10 24 0t24 0M345 680q12-10 24 0t24 0M480 580q12-10 24 0t24 0M470 700q12-10 24 0t24 0M400 545v-16M406 545l5-13M394 545l-5-13M520 660v-16M526 660l5-13M514 660l-5-13"/>
<path d="M650 700v-40h16v40M670 700v-62h18v62M692 700v-34h16v34M740 530v-46h16v46M760 530v-28h14v28M790 660q10-22 24-20M790 660v26M790 660q-12-18-24-12"/>
<path d="M600 830L625 822M482 890L520 868M380 922L420 902" stroke-dasharray="4 5"/>`;
const MAP_STYLES = [['classique', 'Classique'], ['neon', 'Néon'], ['nuit', 'Nuit'], ['tresor', 'Trésor']];
const TOOLS = [
  ['move', 'hand', 'Se déplacer', ''], ['add', 'pin', 'Ajouter un marqueur', 'Touche l’endroit du nouveau marqueur'],
  ['route', 'route', 'Tracer un itinéraire', 'Touche les étapes, ou un marqueur existant'], ['measure', 'ruler', 'Mesurer', 'Touche deux points ou plus'],
  ['draw', 'pen', 'Dessiner', 'Dessine avec le doigt ou la souris'],
];
const M = { tool: 'move', k: 0, x: 0, y: 0, min: .3, sel: '', ruler: [], cats: new Set(CATS.map(c => c[0])), state: 'all', q: '', full: false, live: null, ready: false };
const cat = id => CATS.find(c => c[0] === id) || CATS[7];
const mIcon = m => m.icon || cat(m.cat)[2], mColor = m => m.color || cat(m.cat)[3];
const pathLen = p => p.slice(1).reduce((n, b, i) => n + Math.hypot(b.x - p[i].x, b.y - p[i].y), 0);
const distTxt = u => +S.mapKm > 0 ? `≈ ${(u / 1000 * S.mapKm).toFixed(1).replace('.', ',')} km` : `${Math.round(u / 10)} % de la largeur de la carte`;
const zoneAt = p => { const s = $('#map'); if (!s) return ''; for (const z of ZONES) { const e = $(`#map [data-zone=${z.id}]`), q = s.createSVGPoint(); q.x = p.x; q.y = p.y; if (e.isPointInFill(q)) return z.id; } return ''; };

renderers.carte = () => { M.ready ? (sizeMap(), drawMap(), drawSide()) : mountMap(); };

function mountMap() {
  M.ready = true;
  $('#carte').innerHTML = `
  <div class="stack"><h1>La carte de Leonida</h1><p class="mute">Une carte schématique à compléter en jouant. Les positions des zones sont approximatives.</p>
    <p>Pour la carte détaillée du jeu, consulte <a href="https://www.gamerguides.com/grand-theft-auto-vi/maps/state-of-leonida" rel="noopener">Gamer Guides</a> ou <a href="https://www.gtaboss.gg/gta-6/map" rel="noopener">GTABoss</a> (en anglais). Tu peux aussi mettre ta propre capture en fond avec « Utiliser ma carte ».</p></div>
  <div class="stack">
    <div class="row"><label class="grow" style="min-width:200px"><span hidden>Chercher un marqueur</span><input id="m-q" type="search" placeholder="Chercher un marqueur ou une zone" aria-label="Chercher un marqueur ou une zone" autocomplete="off"></label>
      <div class="scroll" id="m-state"></div></div>
    <div class="scroll" id="m-cats" aria-label="Catégories"></div>
  </div>
  <div class="map-layout">
    <div class="stack">
      <div class="map-box" id="map-box">
        <svg id="map" tabindex="0" role="application" aria-label="Carte : flèches pour bouger, plus et moins pour zoomer">
          <g id="world"><image id="m-img" width="1000" height="1000" preserveAspectRatio="xMidYMid meet" style="display:none"/>${ZONES.map(z => `<path class="zone" data-zone="${z.id}" d="${SHAPES[z.id]}" fill="${z.color}" style="--zc:${z.color}"/>`).join('')}
            <g class="deco" id="deco">${DECO}</g>${ZONES.map(z => `<text class="zname" x="${z.x}" y="${z.id === 'keys' ? z.y + 100 : z.y}">${z.name}</text>`).join('')}<g id="lines"></g></g>
          <g id="marks"></g>
        </svg>
        <div class="mtools l" id="m-tools">${TOOLS.map(t => `<button class="icon" data-act="tool" data-id="${t[0]}" title="${t[2]}" aria-label="${t[2]}">${ic(t[1])}</button>`).join('')}
          <button class="icon" data-act="map-undo" id="m-undo" title="Annuler le dernier tracé" aria-label="Annuler le dernier tracé">${ic('undo')}</button></div>
        <div class="mtools r"><svg class="compass" viewBox="0 0 44 44" role="img" aria-label="Le nord est en haut"><circle cx="22" cy="22" r="21" fill="#24103f"/><path d="M22 14l5 13H17z" fill="#ff6f61"/><path d="M22 38l5-11H17z" fill="#fff"/><text x="22" y="12" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">N</text></svg>
          <button class="icon" data-act="zoom-in" aria-label="Zoomer">${ic('plus')}</button><button class="icon" data-act="zoom-out" aria-label="Dézoomer">${ic('minus')}</button>
          <button class="icon" data-act="map-fit" title="Voir toute la carte" aria-label="Voir toute la carte">${ic('map')}</button><button class="icon" data-act="map-full" id="m-full" title="Plein écran" aria-label="Plein écran">${ic('full')}</button></div>
        <div class="mhint" id="m-hint"></div><span class="mnote">Positions approximatives</span>
        <svg id="mini" viewBox="0 0 1000 1000" aria-hidden="true">${ZONES.map(z => `<path class="zone" d="${SHAPES[z.id]}" fill="${z.color}" style="--zc:${z.color}"/>`).join('')}<rect id="mini-r" fill="none" stroke="#e2483f" stroke-width="24"/></svg>
      </div>
      <div class="row between"><div class="scroll" id="m-styles"></div><div class="row"><button class="btn" data-act="m-bg">Utiliser ma carte</button><button class="btn" data-act="m-share">Partager mes marqueurs</button><button class="btn" data-act="import">Importer un code</button></div></div>
    </div>
    <aside class="stack" id="m-side"></aside>
  </div>`;
  const svg = $('#map');
  $('#m-q').oninput = e => { M.q = e.target.value; drawMarks(); drawList(); };
  bindPointers(svg);
  svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(); zoom(Math.exp(-clampN(e.deltaY, -120, 120) / 400), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  svg.addEventListener('keydown', e => {
    const d = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (d) { e.preventDefault(); M.x += d[0]; M.y += d[1]; view(); } else if (e.key === '+' || e.key === '=') zoom(1.3); else if (e.key === '-') zoom(1 / 1.3);
    const g = e.target.closest?.('.mk'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openMark(g); }
  });
  new ResizeObserver(() => { if (current === 'carte') sizeMap(); }).observe($('#map-box'));
  sizeMap(); drawMap(); drawSide();
  bgStore('get').then(b => b && setBg(b)).catch(() => {});
}
function sizeMap() {
  const r = $('#map').getBoundingClientRect(); if (!r.width) return;
  const top = r.width < 560 ? 64 : 12, min = Math.min(r.width / 820, (r.height - 2 * top) / 960), first = !M.k, ow = M.w || r.width, oh = M.h || r.height;
  M.w = r.width; M.h = r.height; M.min = min;
  if (first || Math.abs(M.k - M.fit) < .001) return fitMap();
  M.x += (r.width - ow) / 2; M.y += (r.height - oh) / 2; M.fit = min; view();
}
function fitMap() { M.k = M.fit = M.min; M.x = M.w / 2 - 465 * M.k; M.y = M.h / 2 - 520 * M.k; view(); } // centré sur les terres
function zoom(f, cx = M.w / 2, cy = M.h / 2) {
  const k = clampN(M.k * f, M.min * .8, M.min * 10); M.x = cx - (cx - M.x) * k / M.k; M.y = cy - (cy - M.y) * k / M.k; M.k = k; view();
}
function view() {
  const pad = 80; M.x = clampN(M.x, pad - 1000 * M.k, M.w - pad); M.y = clampN(M.y, pad - 1000 * M.k, M.h - pad);
  $('#world').setAttribute('transform', `translate(${M.x} ${M.y}) scale(${M.k})`);
  $('#deco').style.display = M.k > M.min * 1.25 ? '' : 'none';
  const t = Math.min(1.25, Math.max(.55, .62 / M.k)); $$('#map .zname').forEach(e => e.style.fontSize = 25 * t + 'px');
  const m = $('#mini-r'); m.setAttribute('x', -M.x / M.k); m.setAttribute('y', -M.y / M.k); m.setAttribute('width', M.w / M.k); m.setAttribute('height', M.h / M.k);
  drawLines(); drawMarks();
}
const toWorld = (sx, sy) => ({ x: clampN((sx - M.x) / M.k, 0, 1000), y: clampN((sy - M.y) / M.k, 0, 1000) });
function center(x, y, k = M.min * 2.4) { M.k = Math.max(M.k, k); M.x = M.w / 2 - x * M.k; M.y = M.h / 2 - y * M.k; view(); }

function drawMap() {
  $('#map-box').className = `map-box s-${S.mapStyle}${M.bg ? ' photo-bg' : ''}${M.full ? ' full' : ''}`;
  $('#map').classList.toggle('tool', M.tool !== 'move');
  $$('#m-tools [data-act=tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === M.tool));
  $('#m-full').setAttribute('aria-pressed', M.full);
  const h = TOOLS.find(t => t[0] === M.tool)[3];
  $('#m-hint').innerHTML = h ? `<span>${M.tool === 'measure' && M.ruler.length > 1 ? distTxt(pathLen(M.ruler)) : h}</span>` : '';
  $('#m-undo').hidden = !['route', 'measure', 'draw'].includes(M.tool);
  $('#m-styles').innerHTML = MAP_STYLES.map(s => `<button class="chip" data-act="m-style" data-id="${s[0]}" aria-pressed="${S.mapStyle === s[0]}">${s[1]}</button>`).join('');
  $('#m-state').innerHTML = [['all', 'Tous'], ['todo', 'À faire'], ['done', 'Faits'], ['fav', 'Favoris']].map(s => `<button class="chip" data-act="m-state" data-id="${s[0]}" aria-pressed="${M.state === s[0]}">${s[1]}</button>`).join('');
  $('#m-cats').innerHTML = CATS.map(c => `<button class="chip" data-act="m-cat" data-id="${c[0]}" aria-pressed="${M.cats.has(c[0])}">${ic(c[2])}${c[1]}</button>`).join('') + `<button class="chip" data-act="m-allcat">${M.cats.size ? 'Tout masquer' : 'Tout afficher'}</button>`;
  $$('#map .zone').forEach(z => z.classList.toggle('sel', z.dataset.zone === M.sel));
  drawLines(); drawMarks();
}
const poly = p => p.map(a => a.x === undefined ? a.join() : a.x + ',' + a.y).join(' ');
function drawLines() {
  const w = 1 / M.k, line = (p, c, n, d = '') => p.length > 1 ? `<polyline points="${poly(p)}" fill="none" stroke="${c}" stroke-width="${n * w}" stroke-linejoin="round" stroke-linecap="round" ${d}/>` : '';
  $('#lines').innerHTML = `<g pointer-events="none">${[...S.strokes, ...(M.live ? [M.live] : [])].map(l => line(l, '#c2328a', 4)).join('')}
    ${line(S.route, '#fff', 8)}${line(S.route, '#7b3fe4', 5)}${line(M.ruler, '#24103f', 6)}${line(M.ruler, '#ffd166', 3, `stroke-dasharray="${8 * w} ${7 * w}"`)}
    ${S.route.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="${11 * w}" fill="#7b3fe4" stroke="#fff" stroke-width="${2 * w}"/><text x="${p.x}" y="${p.y + 4.5 * w}" font-size="${13 * w}" font-weight="700" fill="#fff" text-anchor="middle">${i + 1}</text>`).join('')}
    ${M.ruler.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${6 * w}" fill="#ffd166" stroke="#24103f" stroke-width="${2 * w}"/>`).join('')}</g>`;
}
const shown = () => S.markers.filter(m => M.cats.has(m.cat) && (M.state === 'all' || (M.state === 'fav' ? m.fav : m.done === (M.state === 'done'))) && norm(m.name + ' ' + m.note).includes(norm(M.q)));
let groups = [];
function drawMarks() {
  groups = [];
  for (const m of shown()) {
    const x = m.x * M.k + M.x, y = m.y * M.k + M.y;
    const g = groups.find(g => Math.hypot(g.x - x, g.y - y) < 34); g ? g.ms.push(m) : groups.push({ x, y, ms: [m] });
  }
  $('#marks').innerHTML = groups.map((g, i) => {
    if (g.x < -40 || g.y < -40 || g.x > M.w + 40 || g.y > M.h + 40) return '';
    if (g.ms.length > 1) return `<g class="mk" data-g="${i}" tabindex="0" role="button" aria-label="${g.ms.length} marqueurs regroupés" transform="translate(${g.x} ${g.y})"><circle r="19" fill="#24103f" stroke="#fff" stroke-width="3"/><text y="5">${g.ms.length}</text></g>`;
    const m = g.ms[0];
    return `<g class="mk ${m.done ? 'isdone' : ''}" data-g="${i}" tabindex="0" role="button" aria-label="${esc(m.name)}" transform="translate(${g.x} ${g.y})"><path d="M0 0C-10-12-17-18-17-27a17 17 0 0 1 34 0C17-18 10-12 0 0z" fill="${mColor(m)}" stroke="#fff" stroke-width="2.5"/><use href="#i-${m.done ? 'check' : mIcon(m)}" transform="translate(-9 -36) scale(.75)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${m.fav ? '<circle cx="14" cy="-41" r="7" fill="#ffd166" stroke="#24103f" stroke-width="1.5"/>' : ''}${M.k > M.min * 1.8 ? `<text class="nm" y="16">${esc(m.name)}</text>` : ''}</g>`;
  }).join('');
}
function openMark(el) {
  const g = groups[el.dataset.g]; if (!g) return;
  if (g.ms.length === 1) return M.tool === 'route' ? addStep({ x: g.ms[0].x, y: g.ms[0].y, name: g.ms[0].name }) : editMarker(g.ms[0]);
  if (M.k >= M.min * 9) return dialog('Marqueurs à cet endroit', `<div class="list">${g.ms.map(itemHtml).join('')}</div>`);
  zoom(2.2, g.x, g.y);
}

// ---------- Souris et doigts ----------
function bindPointers(svg) {
  const pts = new Map(); let moved = false, start = null, pinch = null;
  const pos = e => { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  svg.addEventListener('pointerdown', e => {
    if (e.button) return; const p = pos(e); pts.set(e.pointerId, p); try { svg.setPointerCapture(e.pointerId); } catch {}
    if (pts.size === 1) { moved = false; start = { ...p, el: e.target }; if (M.tool === 'draw') { const w = toWorld(p.x, p.y); M.live = [[+w.x.toFixed(1), +w.y.toFixed(1)]]; } }
    if (pts.size === 2) { M.live = null; moved = true; const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drawLines(); }
  });
  svg.addEventListener('pointermove', e => {
    const o = pts.get(e.pointerId); if (!o) return; const p = pos(e);
    if (pts.size === 2) {
      const [a0, b0] = [...pts.values()], mx = (a0.x + b0.x) / 2, my = (a0.y + b0.y) / 2; pts.set(e.pointerId, p);
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), nx = (a.x + b.x) / 2, ny = (a.y + b.y) / 2;
      M.x += nx - mx; M.y += ny - my; zoom(d / (pinch || d), nx, ny); pinch = d; return;
    }
    if (!moved && Math.hypot(p.x - start.x, p.y - start.y) < 7) return;
    moved = true;
    if (M.live) { const w = toWorld(p.x, p.y), l = M.live.at(-1); if (M.live.length < 600 && Math.hypot(w.x - l[0], w.y - l[1]) > 2) { M.live.push([+w.x.toFixed(1), +w.y.toFixed(1)]); drawLines(); } }
    else { M.x += p.x - o.x; M.y += p.y - o.y; view(); }
    pts.set(e.pointerId, p);
  });
  const up = e => {
    if (!pts.delete(e.pointerId)) return; pinch = null;
    if (M.live) { if (M.live.length > 1 && e.type === 'pointerup') { S.strokes.push(M.live); save(); } M.live = null; drawLines(); drawSide(); return; }
    if (moved || e.type === 'pointercancel' || pts.size) return;
    const w = toWorld(start.x, start.y), mk = start.el.closest('.mk');
    if (mk && ['move', 'route', 'add'].includes(M.tool)) return openMark(mk);
    if (M.tool === 'add') editMarker(null, w);
    else if (M.tool === 'route') addStep({ ...w, name: '' });
    else if (M.tool === 'measure') { M.ruler.push(w); drawMap(); }
    else if (M.tool === 'move') { const z = start.el.dataset.zone || ''; if (z !== M.sel) { M.sel = z; drawMap(); drawSide(); } }
  };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
}
function addStep(p) { if (S.route.length >= 60) return toast('60 étapes au maximum'); S.route.push(p); save(); drawLines(); drawSide(); }

// ---------- Panneau ----------
const itemHtml = m => `<button class="item" data-act="m-open" data-id="${m.id}"><span class="dot" style="background:${mColor(m)}">${ic(m.done ? 'check' : mIcon(m))}</span><span class="grow">${esc(m.name)}</span>${m.fav ? ic('heart', 'on') : ''}</button>`;
function drawList() {
  const l = shown(), zs = M.q ? ZONES.filter(z => norm(z.name).includes(norm(M.q))) : [];
  const el = $('#m-list'); if (!el) return;
  el.innerHTML = zs.map(z => `<button class="item" data-act="zone" data-id="${z.id}"><span class="dot" style="background:var(--violet)">${ic('map')}</span>${z.name}</button>`).join('') + l.slice(0, 200).map(itemHtml).join('')
    || `<p class="mute">${S.markers.length ? 'Aucun marqueur ne correspond aux filtres.' : 'Aucun marqueur pour l’instant. Choisis l’outil épingle, puis touche la carte.'}</p>`;
}
function drawSide() {
  const z = ZONES.find(z => z.id === M.sel), d = z && (S.zones[z.id] || { pct: 0, note: '' });
  $('#m-side').innerHTML = (z ? `<div class="card"><div class="row between"><h2>${z.name}</h2><button class="icon" data-act="zone" data-id="" aria-label="Fermer la fiche">${ic('x')}</button></div>
      <p>${z.vibe}</p><p class="mute">${z.tip}</p>
      <label for="z-pct"><span>Exploré : <span id="z-val">${d.pct}</span> %</span><input type="range" id="z-pct" min="0" max="100" step="5" value="${d.pct}"></label>
      <label for="z-note">Mes notes<textarea id="z-note" maxlength="1000" placeholder="Ce que j’ai trouvé ici">${esc(d.note)}</textarea></label>
      <h3>Défis à faire ici</h3><div class="stack" style="gap:8px">${CHALLENGES.filter(c => c.zone === z.id).slice(0, 5).map(c => `<button class="item" data-act="c-open" data-id="${c.id}"><span class="grow">${c.name}</span>${S.wins[c.id] ? ic('check', 'on') : ''}</button>`).join('')}</div></div>`
    : `<div class="card"><h2>${explored()} % exploré</h2><div class="bar"><i style="width:${explored()}%"></i></div><p class="mute">Touche une zone pour voir ses conseils et noter ta progression.</p>${ZONES.map(z => `<button class="item" data-act="zone" data-id="${z.id}"><span class="grow">${z.name}</span><span class="mute">${S.zones[z.id]?.pct || 0} %</span></button>`).join('')}</div>`)
    + (S.route.length || S.routes.length || M.tool === 'route' ? `<div class="card"><h2>Itinéraire</h2>${S.route.length ? `<p class="mute">${S.route.length} étape${S.route.length > 1 ? 's' : ''}${S.route.length > 1 ? ', ' + distTxt(pathLen(S.route)) : ''}</p>
        <div class="list">${S.route.map((p, i) => `<div class="item" style="cursor:default"><b>${i + 1}</b><span class="grow">${esc(p.name || 'Point libre')}</span><button class="icon" data-act="r-up" data-id="${i}" ${i ? '' : 'disabled'} aria-label="Monter l’étape ${i + 1}">${ic('arrow')}</button><button class="icon" data-act="r-del" data-id="${i}" aria-label="Retirer l’étape ${i + 1}">${ic('x')}</button></div>`).join('')}</div>
        <div class="row"><input id="r-name" maxlength="60" placeholder="Nom de l’itinéraire" aria-label="Nom de l’itinéraire" style="flex:1 1 150px;width:auto"><button class="btn main" data-act="r-save">Enregistrer</button><button class="btn" data-act="r-clear">Effacer</button></div>` : '<p class="mute">Touche la carte pour poser la première étape.</p>'}
        ${S.routes.map((r, i) => `<div class="row"><button class="item grow" data-act="r-load" data-id="${i}">${esc(r.name)}<span class="mute">${r.pts.length} étapes</span></button><button class="icon" data-act="r-drop" data-id="${i}" aria-label="Supprimer ${esc(r.name)}">${ic('x')}</button></div>`).join('')}</div>` : '')
    + `<div class="card"><h2>Marqueurs</h2><div class="list" id="m-list"></div>${S.strokes.length ? '<button class="btn" data-act="m-wipe">Effacer les dessins</button>' : ''}
      <label for="m-km">Largeur de la carte en km <span class="mute small" style="font-weight:400">Facultatif : l’échelle du jeu n’est pas fournie, règle-la toi-même pour mesurer en kilomètres.</span><input id="m-km" type="number" min="0" max="1000" inputmode="decimal" value="${esc(S.mapKm)}"></label></div>`;
  drawList();
  $('#m-km').oninput = e => { S.mapKm = +e.target.value > 0 ? String(+e.target.value) : ''; save(); drawMap(); };
  if (z) {
    const get = () => S.zones[z.id] ??= { pct: 0, note: '' };
    $('#z-pct').oninput = e => { get().pct = +e.target.value; $('#z-val').textContent = e.target.value; };
    $('#z-pct').onchange = progress; $('#z-note').oninput = e => { get().note = e.target.value; save(); };
  }
}

// ---------- Fiche d'un marqueur ----------
function editMarker(m, at) {
  const isNew = !m; let d = m ? { ...m } : cleanMarker({ ...at, cat: M.cats.size === 1 ? [...M.cats][0] : 'vue' });
  if (isNew) d.name = '';
  dialog(isNew ? 'Nouveau marqueur' : 'Modifier le marqueur', `
    <label for="k-name">Nom<input id="k-name" maxlength="60" value="${esc(d.name)}" placeholder="Garage discret"></label>
    <div class="two" style="gap:12px"><label for="k-cat">Catégorie<select id="k-cat">${CATS.map(c => `<option value="${c[0]}" ${c[0] === d.cat ? 'selected' : ''}>${c[1]}</option>`).join('')}</select></label>
    <label for="k-icon">Icône<select id="k-icon"><option value="">Celle de la catégorie</option>${CATS.map(c => `<option value="${c[2]}" ${c[2] === d.icon ? 'selected' : ''}>${c[1]}</option>`).join('')}</select></label></div>
    <label for="k-color">Couleur<input type="color" id="k-color" value="${mColor(d)}"></label>
    <label for="k-note">Note<textarea id="k-note" maxlength="600">${esc(d.note)}</textarea></label>
    <label for="k-photo">Photo<input type="file" id="k-photo" accept="image/*"></label><div id="k-prev"></div>
    <div class="row"><label class="check" style="border:0;padding:4px 14px 4px 0;align-items:center"><input type="checkbox" id="k-done" ${d.done ? 'checked' : ''}>Fait</label><label class="check" style="border:0;padding:4px 0;align-items:center"><input type="checkbox" id="k-fav" ${d.fav ? 'checked' : ''}>Favori</label></div>
    <div class="row"><button class="btn main" id="k-ok">Enregistrer</button>${isNew ? '<button class="btn" data-act="close">Annuler</button>' : `<button class="btn" id="k-route">Ajouter à l’itinéraire</button><button class="btn" id="k-del">Supprimer</button>`}</div>`);
  const prev = () => { $('#k-prev').innerHTML = d.photo ? `<img class="photo" src="${d.photo}" alt="Photo du marqueur"><button class="btn" id="k-nophoto">Retirer la photo</button>` : ''; if (d.photo) $('#k-nophoto').onclick = () => { d.photo = ''; $('#k-photo').value = ''; prev(); }; };
  prev();
  $('#k-cat').onchange = e => { if (!d.color) $('#k-color').value = cat(e.target.value)[3]; };
  $('#k-color').oninput = e => d.color = e.target.value;
  $('#k-photo').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const b = await createImageBitmap(f), s = Math.min(1, 640 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * s; c.height = b.height * s; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); d.photo = c.toDataURL('image/jpeg', .72); prev(); }
    catch { toast('Cette image ne peut pas être lue. Essaie en JPEG ou PNG.'); }
  };
  $('#k-ok').onclick = () => {
    const old = S.markers;
    d = cleanMarker({ ...d, name: $('#k-name').value.trim() || cat($('#k-cat').value)[1], cat: $('#k-cat').value, icon: $('#k-icon').value, note: $('#k-note').value, done: $('#k-done').checked, fav: $('#k-fav').checked });
    S.markers = isNew ? [...old, d] : old.map(o => o.id === d.id ? d : o);
    if (!save()) { S.markers = old; save(); return; }
    M.cats.add(d.cat); closeDialog(); progress(); drawMap(); drawSide();
  };
  if (!isNew) {
    $('#k-route').onclick = () => { closeDialog(); addStep({ x: m.x, y: m.y, name: m.name }); toast('Ajouté à l’itinéraire'); };
    $('#k-del').onclick = () => { S.markers = S.markers.filter(o => o.id !== m.id); save(); closeDialog(); drawMap(); drawSide(); toast('Marqueur supprimé', () => { S.markers.push(m); save(); if (current === 'carte') { drawMap(); drawSide(); } }); };
  }
}

Object.assign(act, {
  tool: id => { M.tool = id; if (id !== 'measure') M.ruler = []; drawMap(); drawSide(); },
  'map-undo': () => { if (M.tool === 'draw') S.strokes.pop(); else if (M.tool === 'route') S.route.pop(); else M.ruler.pop(); save(); drawMap(); drawSide(); },
  'zoom-in': () => zoom(1.5), 'zoom-out': () => zoom(1 / 1.5), 'map-fit': fitMap,
  'map-full': () => { M.full = !M.full; drawMap(); },
  'm-style': id => { S.mapStyle = id; save(); drawMap(); },
  'm-state': id => { M.state = id; drawMap(); drawList(); },
  'm-cat': id => { M.cats.has(id) ? M.cats.delete(id) : M.cats.add(id); drawMap(); drawList(); },
  'm-allcat': () => { M.cats = new Set(M.cats.size ? [] : CATS.map(c => c[0])); drawMap(); drawList(); },
  zone: id => { M.sel = id; const z = ZONES.find(z => z.id === id); if (z) center(z.x, z.y, M.min * 1.6); drawMap(); drawSide(); },
  'm-open': id => { const m = S.markers.find(m => m.id === id); if (m) { center(m.x, m.y); editMarker(m); } },
  'm-share': () => S.markers.length ? shareDialog('Partager mes marqueurs', pack('M', S.markers.map(({ photo, done, fav, ...m }) => m)), 'Ton ami colle ce code avec « Importer un code ». Les photos ne sont pas incluses.') : toast('Ajoute d’abord un marqueur'),
  'm-wipe': () => { const o = S.strokes; S.strokes = []; save(); drawMap(); drawSide(); toast('Dessins effacés', () => { S.strokes = o; save(); if (current === 'carte') { drawMap(); drawSide(); } }); },
  'r-up': i => { i = +i; [S.route[i - 1], S.route[i]] = [S.route[i], S.route[i - 1]]; save(); drawLines(); drawSide(); },
  'r-del': i => { S.route.splice(+i, 1); save(); drawLines(); drawSide(); },
  'r-clear': () => { const o = S.route; S.route = []; save(); drawLines(); drawSide(); toast('Itinéraire effacé', () => { S.route = o; save(); if (current === 'carte') { drawLines(); drawSide(); } }); },
  'r-save': () => { if (S.route.length < 2) return toast('Il faut au moins deux étapes'); S.routes.push({ name: $('#r-name').value.trim() || 'Itinéraire ' + (S.routes.length + 1), pts: S.route.map(p => ({ ...p })) }); progress(); drawSide(); toast('Itinéraire enregistré'); },
  'r-load': i => { S.route = S.routes[i].pts.map(p => ({ ...p })); save(); drawLines(); drawSide(); },
  'r-drop': i => { const [r] = S.routes.splice(+i, 1); save(); drawSide(); toast('Itinéraire supprimé', () => { S.routes.push(r); save(); if (current === 'carte') drawSide(); }); },
});
// ---------- Image de fond personnelle (reste sur l'appareil, dans IndexedDB) ----------
function bgStore(op, val) {
  return new Promise((ok, no) => {
    const q = indexedDB.open('leonida-fond', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onerror = () => no(q.error);
    q.onsuccess = () => {
      const db = q.result, t = db.transaction('f', op === 'get' ? 'readonly' : 'readwrite'), s = t.objectStore('f');
      const x = op === 'get' ? s.get('bg') : op === 'put' ? s.put(val, 'bg') : s.delete('bg');
      t.oncomplete = () => { db.close(); ok(x.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); };
    };
  });
}
function setBg(blob) {
  if (M.bg) URL.revokeObjectURL(M.bg);
  M.bg = blob ? URL.createObjectURL(blob) : ''; M.sel = '';
  const i = $('#m-img'); i.style.display = blob ? '' : 'none'; blob ? i.setAttribute('href', M.bg) : i.removeAttribute('href');
  drawMap(); drawSide();
}
act['m-bg'] = () => {
  dialog('Utiliser ma carte', `<p>Choisis une capture que tu as faite dans ton jeu. Elle devient le fond, et tu places tes marqueurs aux vrais endroits.</p><p class="mute">L’image reste sur cet appareil : elle n’est ni envoyée, ni partagée, ni exportée. Les marqueurs déjà posés sur la carte schématique ne seront pas au bon endroit.</p>
    <label for="bg-f">Image<input type="file" id="bg-f" accept="image/*"></label>${M.bg ? '<button class="btn" id="bg-x">Revenir à la carte schématique</button>' : ''}`);
  $('#bg-f').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; let blob;
    try { const b = await createImageBitmap(f), s = Math.min(1, 4096 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * s; c.height = b.height * s; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)); if (!blob) throw 0; }
    catch { return toast('Cette image ne peut pas être lue. Essaie en JPEG ou PNG.'); }
    closeDialog(); setBg(blob);
    try { await bgStore('put', blob); toast('Ta carte est en place'); } catch { toast('Carte affichée, mais elle ne pourra pas être gardée.'); }
  };
  if (M.bg) $('#bg-x').onclick = async () => { closeDialog(); setBg(null); try { await bgStore('del'); toast('Carte schématique rétablie'); } catch { toast('L’image n’a pas pu être supprimée.'); } };
};
addEventListener('keydown', e => { if (e.key === 'Escape' && M.full && !dlg.open) { M.full = false; drawMap(); } });
