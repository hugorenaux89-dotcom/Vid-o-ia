// Pages Outils et Jeux, et suivi des codes à débloquer.
const X = { tool: 'argent', game: 'fuite', evening: { h: 2, mood: 'mix' }, quiz: null };
const copyBtn = id => `<button class="btn line" data-act="copy-el" data-id="${id}">Copier</button>`;

// ---------- Outils ----------
renderers.outils = () => {
  $('#outils').innerHTML = head('Outils', 'Prépare tes sessions et garde le fil entre deux parties.')
    + chips('x-tool', [['argent', 'Mon argent'], ['plan', 'Plan de braquage'], ['soiree', 'Programme de soirée']], X.tool) + '<div class="stack" id="x-body" style="gap:24px"></div>';
  ({ argent: xMoney, plan: xPlan, soiree: xEvening })[X.tool]($('#x-body'));
};
const balance = () => S.money.reduce((n, m) => n + m.a, 0);
function xMoney(b) {
  const t = balance(), g = +S.goal.amount || 0, p = g ? clampN(100 * t / g, 0, 100) : 0;
  let run = 0; const pts = [0, ...S.money.map(m => run += m.a)], lo = Math.min(...pts), hi = Math.max(...pts, lo + 1);
  b.innerHTML = `<div class="two"><div class="band violet stack"><p>Argent noté</p><div class="big" style="font-size:clamp(2rem,6vw,3rem)">${money(t)}</div>
      ${g ? `<div class="bar"><i style="width:${p}%"></i></div><p>${t >= g ? `Objectif atteint : ${esc(S.goal.name || 'bravo')}.` : `Encore ${money(g - t)} pour ${esc(S.goal.name || 'ton objectif')}.`}</p>` : '<p>Fixe un objectif pour suivre ta progression.</p>'}
      ${S.money.length > 1 ? `<svg viewBox="0 0 300 70" preserveAspectRatio="none" style="width:100%;height:80px" role="img" aria-label="Évolution de ton argent"><polyline points="${pts.map((v, i) => `${(300 * i / (pts.length - 1)).toFixed(1)},${(65 - 60 * (v - lo) / (hi - lo)).toFixed(1)}`).join(' ')}" fill="none" stroke="#ffd166" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>` : ''}</div>
    <div class="card"><h2>Mon objectif</h2><label for="go-n">Je veux<input id="go-n" maxlength="50" placeholder="Une villa, un bateau" value="${esc(S.goal.name)}"></label><label for="go-a">Prix en $<input id="go-a" type="number" min="0" max="999999999" inputmode="numeric" value="${g || ''}"></label><button class="btn main" data-act="goal">Enregistrer</button></div></div>
  <div class="two"><form class="card" id="mo-f"><h2>Ajouter</h2><label for="mo-a">Montant en $<input id="mo-a" type="number" min="1" max="999999999" required inputmode="numeric"></label><label for="mo-l">C’était quoi ?<input id="mo-l" maxlength="60" placeholder="Bijouterie, réparation"></label><div class="row"><button class="btn main" value="1">Gain</button><button class="btn" value="-1">Dépense</button></div></form>
    <div class="card"><h2>Derniers mouvements</h2><div class="list">${[...S.money].reverse().slice(0, 100).map(m => `<div class="item" style="cursor:default"><span class="grow">${esc(m.l || (m.a > 0 ? 'Gain' : 'Dépense'))}<br><span class="small mute">${esc(m.d)}</span></span><b>${m.a > 0 ? '+' : '−'}${money(Math.abs(m.a))}</b><button class="icon" data-act="mo-del" data-id="${m.id}" aria-label="Supprimer ce mouvement">${ic('x')}</button></div>`).join('') || '<p class="mute">Rien pour l’instant.</p>'}</div></div></div>`;
  $('#mo-f').onsubmit = e => {
    e.preventDefault(); const a = Math.round(+$('#mo-a').value) * +(e.submitter?.value || 1);
    S.money.push({ id: uid(), a, l: $('#mo-l').value.trim(), d: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) }); progress(); refresh();
  };
}
const APPROACH = {
  discret: ['Discrète', ['Observe les gardes et les caméras avant d’entrer.', 'Garde ton arme rangée le plus longtemps possible.', 'Occupe-toi des caméras avant de partir.']],
  rapide: ['Rapide', ['Entre, prends l’essentiel et ressors.', 'Fixe une limite de temps et respecte-la.', 'Laisse les petits objets : ils te font perdre du temps.']],
};
const EXITS = { route: ['Par la route', 'Prévois une deuxième voiture, garée à quelques rues.'], eau: ['Par l’eau', 'Laisse un bateau prêt à partir, avec un accès dégagé.'], pied: ['À pied', 'Repère des ruelles et change de tenue en chemin.'] };
function xPlan(b) {
  const p = S.plan, r = ROBS.find(r => r.id === p.rob) || ROBS[0], ap = APPROACH[p.how] || APPROACH.discret, ex = EXITS[p.exit] || EXITS.route;
  const sel = (id, l, o, v) => `<label for="${id}">${l}<select id="${id}">${o.map(x => `<option value="${x[0]}" ${x[0] === v ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;
  const steps = [['Avant', ['Mets ton argent liquide à l’abri.', 'Cache ton visage et prépare une tenue de rechange.', ex[1], ...(r.lvl >= 5 ? ['Viens avec ton partenaire.'] : [])]], ['Pendant', [...ap[1], ...r.tips]], ['Après', ['Range ton arme et change de véhicule.', 'Attends la fin de la recherche avant de vendre.', 'Dépose l’argent dès que possible.']]];
  b.innerHTML = `<div class="card"><div class="grid">${sel('pl-r', 'Cible', ROBS.map(r => [r.id, r.name]), r.id)}${sel('pl-h', 'Approche', Object.entries(APPROACH).map(([k, v]) => [k, v[0]]), p.how)}${sel('pl-e', 'Fuite', Object.entries(EXITS).map(([k, v]) => [k, v[0]]), p.exit)}</div></div>
    <div class="band stack"><div class="row between"><h2>${r.name}</h2><button class="btn line" data-act="plan-clear">Tout décocher</button></div><div class="row"><span class="tag">${ROB_LVL[r.lvl]}</span><span class="tag">${money(r.min)} à ${money(r.max)}</span><span class="tag">Police : ${r.stars.toLowerCase()}</span></div>${meter(r.lvl)}
    <div class="grid">${steps.map(([t, l], i) => `<div><h3>${t}</h3>${l.map((x, j) => `<label class="check"><input type="checkbox" id="pc-${i}-${j}" data-plan="${i}-${j}" ${p.done?.[`${i}-${j}`] ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>`).join('')}</div></div>`;
  for (const [id, k] of [['pl-r', 'rob'], ['pl-h', 'how'], ['pl-e', 'exit']]) $('#' + id).onchange = e => { S.plan = { ...S.plan, [k]: e.target.value, done: {} }; save(); refresh(); };
}
document.addEventListener('change', e => { const k = e.target.dataset?.plan; if (k) { (S.plan.done ??= {})[k] = e.target.checked; save(); } });

const MOODS = { calme: ['Tranquille', [0]], mix: ['Mélange', [0, 1, 3]], action: ['Action', [1, 2]], fou: ['N’importe quoi', [3]] };
function makeEvening() {
  let left = X.evening.h * 60; const pool = CHALLENGES.filter(c => MOODS[X.evening.mood][1].includes(c.lvl)).map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]), out = [];
  for (const c of pool) if (c.min + 5 <= left && out.length < 8) { out.push(c.id); left -= c.min + 5; }
  X.evening.list = out; X.evening.start = Date.now();
}
function xEvening(b) {
  const e = X.evening; if (!e.list) makeEvening(); let t = e.start;
  const hm = ms => new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const rows = e.list.map(id => { const c = findChallenge(id), s = t; t += (c.min + 5) * 60000; return [hm(s), c]; });
  b.innerHTML = `<div class="row">${chips('ev-h', [[1, '1 h'], [2, '2 h'], [3, '3 h'], [4, '4 h']], e.h)}${chips('ev-m', Object.entries(MOODS).map(([k, v]) => [k, v[0]]), e.mood)}</div>
    <div class="band stack"><div class="row between"><h2>Ta soirée</h2><div class="row"><button class="btn main" data-act="ev-new">Mélanger</button>${copyBtn('ev-text')}</div></div>
    <div>${rows.map(([h, c]) => `<div class="check" style="grid-template-columns:62px minmax(0,1fr) auto;align-items:center;cursor:default"><b>${h}</b><span><b>${c.name}</b><span class="mute">${c.rule} ${mins(c.min)}.</span></span><button class="btn line" data-act="c-open" data-id="${c.id}">Voir</button></div>`).join('')}</div>
    <p class="mute">Fin prévue vers ${hm(t)}, avec cinq minutes de pause entre les défis.</p><textarea id="ev-text" hidden>${rows.map(([h, c]) => `${h} ${c.name} (${mins(c.min)}) : ${c.rule}`).join('\n')}</textarea></div>`;
}

// ---------- Débloquer les codes ----------
const target = c => { const m = /\d[\d\s]*/.exec(c.unlock); return m ? +m[0].replace(/\s/g, '') : 1; };
const unlocked = () => CODES.filter(c => (S.unlock[c.id] || 0) >= target(c)).length;
function unlockHtml() {
  const l = codeList().map(c => [c, S.unlock[c.id] || 0, target(c)]).sort((a, b) => (a[1] >= a[2]) - (b[1] >= b[2]) || b[1] / b[2] - a[1] / a[2]);
  return l.map(([c, n, t]) => `<article class="card ${n >= t ? 'done' : ''}"><h3>${c.name}</h3><p>${c.unlock}</p>${bar(Math.min(n, t), t)}<div class="row foot">${t === 1 ? `<button class="btn ${n ? '' : 'main'}" data-act="un-set" data-id="${c.id}|${n ? 0 : 1}">${n ? 'Fait, annuler' : 'C’est fait'}</button>`
    : `<button class="icon" data-act="un-set" data-id="${c.id}|-" aria-label="Retirer un" ${n ? '' : 'disabled'}>${ic('minus')}</button><input type="number" min="0" max="${t}" value="${n}" id="un-${c.id}" data-un="${c.id}" aria-label="Progression pour ${c.name}" inputmode="numeric" style="width:${t > 999 ? 118 : 84}px"><span>sur ${t.toLocaleString('fr-FR')}</span><button class="icon" data-act="un-set" data-id="${c.id}|+" aria-label="Ajouter un" ${n >= t ? 'disabled' : ''}>${ic('plus')}</button>`}</div></article>`).join('');
}
function setUnlock(id, n) { const c = CODES.find(c => c.id === id), was = S.unlock[id] || 0; S.unlock[id] = Math.round(clampN(n, 0, target(c))); progress(); if (S.unlock[id] >= target(c) && was < target(c)) toast(`« ${c.name} » débloqué`); refresh(); }
document.addEventListener('change', e => { const k = e.target.dataset?.un; if (k) setUnlock(k, e.target.value); });

// ---------- Jeux ----------
renderers.jeux = () => {
  stopGame();
  $('#jeux').innerHTML = head('Jeux', 'De quoi patienter pendant un chargement.') + chips('x-game', [['fuite', 'Fuite au crépuscule'], ['quiz', 'Quiz']], X.game) + '<div id="j-body"></div>';
  X.game === 'quiz' ? quizView($('#j-body')) : gameView($('#j-body'));
};

// Mini-jeu original : cinq voies, il reste toujours un passage accessible.
const G = { on: false, W: 400, H: 600, L: 80 };
function gameView(b) {
  b.innerHTML = `<div class="two game"><div class="game-box"><canvas id="cv" width="800" height="1200" tabindex="0" role="img" aria-label="Mini-jeu : évite les voitures avec les flèches gauche et droite"></canvas><div class="game-over" id="g-msg"></div></div>
    <div class="stack"><div class="stats"><div><div class="big" id="g-score">0</div>points</div><div><div class="big">${S.best}</div>record</div></div><div class="stars" id="g-stars" style="max-width:260px"></div>
      <h2>Comment jouer</h2><ul class="tips"><li>Glisse le doigt sur la route, ou utilise les flèches gauche et droite.</li><li>Évite les voitures et les barrages.</li><li>Ramasse les pièces pour marquer plus.</li><li>Un pot de peinture enlève une étoile et te protège d’un choc.</li></ul>
      <div class="row"><button class="btn" data-act="g-left" aria-label="Aller à gauche">${ic('arrow', 'a-l')}</button><button class="btn" data-act="g-right" aria-label="Aller à droite">${ic('arrow', 'a-r')}</button><button class="btn" data-act="g-pause" id="g-pause" disabled>Pause</button></div></div></div>`;
  const cv = $('#cv'); G.ctx = cv.getContext('2d'); G.ctx.setTransform(2, 0, 0, 2, 0, 0);
  const steer = e => { if (!G.on || (e.type === 'pointermove' && !e.buttons)) return; const r = cv.getBoundingClientRect(); G.lane = clampN(Math.floor((e.clientX - r.left) / r.width * 5), 0, 4); };
  cv.onpointerdown = steer; cv.onpointermove = steer;
  resetGame(); drawGame(); gameMsg('Fuite au crépuscule', 'Jouer');
}
const gameMsg = (t, btn, s = '') => { $('#g-msg').hidden = !t; $('#g-msg').innerHTML = t ? `<h2>${t}</h2>${s ? `<p>${s}</p>` : ''}<button class="btn main" data-act="g-play">${btn}</button>` : ''; };
function resetGame() { Object.assign(G, { on: false, over: false, t: 0, score: 0, star: 1, lane: 2, x: 200, free: 2, next: .8, rows: [], items: [], shield: 0, safe: 0, road: 0, since: 0 }); }
function stopGame() { G.on = false; cancelAnimationFrame(G.raf); }
function gameStep(dt) {
  const speed = 230 + 38 * G.star; G.t += dt; G.since += dt; G.road = (G.road + speed * dt) % 60; G.score += dt * 10 * G.star; G.safe = Math.max(0, G.safe - dt);
  if (G.since > 14 && G.star < 6) { G.star++; G.since = 0; }
  G.x += clampN(G.lane * G.L + 40 - G.x, -520 * dt, 520 * dt);
  if ((G.next -= dt) <= 0) {
    G.next = 1.05 - .07 * G.star; G.free = clampN(G.free + Math.floor(Math.random() * 3) - 1, 0, 4);
    const n = Math.min(4, 1 + Math.floor(Math.random() * (1 + G.star * .6))), l = [0, 1, 2, 3, 4].filter(i => i !== G.free).sort(() => Math.random() - .5).slice(0, n);
    l.forEach(i => G.rows.push({ i, y: -60, police: Math.random() < G.star * .13, c: pick(['#ff6f61', '#ffd166', '#f08cc0', '#e8e2f2', '#7b8ff0']) }));
    if (Math.random() < .55) G.items.push({ i: G.free, y: -60, paint: Math.random() < .14 });
  }
  for (const a of [G.rows, G.items]) a.forEach(o => o.y += speed * dt);
  G.items = G.items.filter(o => { if (Math.abs(o.i * 80 + 40 - G.x) < 42 && Math.abs(o.y - 500) < 48) { if (o.paint) { G.shield = 1; G.star = Math.max(1, G.star - 1); G.since = 0; } else G.score += 25; return false; } return o.y < 660; });
  G.rows = G.rows.filter(o => o.y < 660);
  if (!G.safe && G.rows.some(o => Math.abs(o.i * 80 + 40 - G.x) < 46 && Math.abs(o.y - 500) < 72)) { if (G.shield) { G.shield = 0; G.safe = 1.2; } else G.over = true; }
}
function drawGame() {
  const c = G.ctx, car = (x, y, col, pol) => {
    c.fillStyle = '#0005'; c.beginPath(); c.roundRect(x - 20, y - 34, 46, 76, 12); c.fill(); c.fillStyle = '#120722'; for (const [a, b] of [[-25, -24], [19, -24], [-25, 14], [19, 14]]) c.fillRect(x + a, y + b, 6, 16);
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 22, y - 38, 44, 76, 12); c.fill(); c.fillStyle = '#24103f'; c.beginPath(); c.roundRect(x - 16, y - 18, 32, 15, 4); c.roundRect(x - 15, y + 17, 30, 9, 3); c.fill();
    if (pol) { const f = Math.floor(G.t * 5) % 2; c.fillStyle = f ? '#ff4b4b' : '#4b7bff'; c.fillRect(x - 14, y + 2, 14, 7); c.fillStyle = f ? '#4b7bff' : '#ff4b4b'; c.fillRect(x, y + 2, 14, 7); }
  };
  c.fillStyle = '#3a2456'; c.fillRect(0, 0, 400, 600); c.fillStyle = '#ff9a62'; c.fillRect(0, 0, 4, 600); c.fillRect(396, 0, 4, 600);
  c.fillStyle = '#ffffff40'; for (let i = 1; i < 5; i++) for (let y = -60 + G.road; y < 600; y += 60) c.fillRect(i * 80 - 2, y, 4, 30);
  for (const o of G.items) { const x = o.i * 80 + 40; c.fillStyle = o.paint ? '#16b5aa' : '#ffd166'; c.beginPath(); o.paint ? c.roundRect(x - 14, o.y - 16, 28, 32, 5) : c.arc(x, o.y, 13, 0, 7); c.fill(); c.fillStyle = o.paint ? '#fff' : '#b87a00'; o.paint ? c.fillRect(x - 14, o.y - 6, 28, 8) : c.fillRect(x - 2, o.y - 7, 4, 14); }
  for (const o of G.rows) car(o.i * 80 + 40, o.y, o.police ? '#f4f4fa' : o.c, o.police);
  if (!G.safe || Math.floor(G.t * 12) % 2) car(G.x, 500, '#16b5aa');
  if (G.shield) { c.strokeStyle = '#8ff5ec'; c.lineWidth = 4; c.beginPath(); c.ellipse(G.x, 500, 38, 54, 0, 0, 7); c.stroke(); }
  const s = $('#g-score'); if (s) { s.textContent = Math.floor(G.score); if (G.shown !== G.star || !$('#g-stars').children.length) { G.shown = G.star; $('#g-stars').innerHTML = [1, 2, 3, 4, 5, 6].map(i => ic('star', i <= G.star ? 'lit' : '')).join(''); } }
}
function loop(now) {
  if (!G.on) return; if (!$('#cv')) return stopGame();
  let dt = Math.min(.1, (now - G.last) / 1000); G.last = now; while (dt > 0 && !G.over) { gameStep(Math.min(dt, .02)); dt -= .02; }
  drawGame();
  if (G.over) { G.on = false; const n = Math.floor(G.score), rec = n > S.best; if (rec) S.best = n; progress(); $('#g-pause').disabled = true; gameMsg(rec ? 'Nouveau record' : 'Attrapé', 'Rejouer', `${n} points`); $('#g-msg button').focus({ preventScroll: true }); return; }
  G.raf = requestAnimationFrame(loop);
}
function playGame() { if (G.over || !G.t) resetGame(); gameMsg(''); G.on = true; G.last = performance.now(); $('#g-pause').disabled = false; $('#cv').focus({ preventScroll: true }); G.raf = requestAnimationFrame(loop); }
function pauseGame() { if (!G.on) return; stopGame(); if ($('#g-msg')) { $('#g-pause').disabled = true; gameMsg('Pause', 'Reprendre'); } }
document.addEventListener('visibilitychange', () => document.hidden && pauseGame());
addEventListener('hashchange', () => current !== 'jeux' && stopGame());
addEventListener('keydown', e => { if (!G.on || dlg.open) return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); G.lane = clampN(G.lane + d, 0, 4); } else if (e.key === 'Escape') pauseGame(); });

// ---------- Quiz ----------
const QUIZ = [ // la première réponse est la bonne
  ['Combien d’étoiles de recherche existe-t-il au maximum ?', ['6', '5', '4', '10'], 'Il y a six niveaux.'],
  ['Que perds-tu si tu es arrêté ?', ['Le liquide que tu portes', 'Tout ton compte en banque', 'Ta sauvegarde', 'Rien'], 'Dépose ton argent souvent.'],
  ['Que signifient des étoiles clignotantes ?', ['La police t’a perdu de vue', 'Tu es arrêté', 'Un code est actif', 'Les renforts arrivent'], 'Reste caché jusqu’à la fin.'],
  ['Que bloque un code de triche actif ?', ['Les sauvegardes et les trophées', 'La radio', 'Les bateaux', 'La carte'], 'Sauvegarde avant de tricher.'],
  ['Quel braquage est classé le plus facile sur ce site ?', ['La supérette', 'La bijouterie', 'Le fourgon blindé', 'La petite banque'], 'Peu de sécurité et une sortie proche.'],
  ['Comment effacer la chaleur liée à ta voiture ?', ['La repeindre ou en changer', 'Klaxonner', 'Rouler la nuit', 'Faire le plein'], 'C’est le rôle du Pay ’n’ Spray.'],
  ['Quelle zone est connue pour ses marais ?', ['Grassrivers', 'Ambrosia', 'Port Gellhorn', 'Mount Kalaga'], 'Le bateau y est roi.'],
  ['Quand peut-on utiliser les codes ?', ['Après l’histoire principale', 'Dès le début', 'Après une heure', 'Jamais'], 'Il faut aussi réussir le défi lié au code.'],
  ['Changer seulement de chapeau efface-t-il la chaleur de ta tenue ?', ['Non, il faut tout changer', 'Oui, toujours', 'Oui, la nuit', 'Seulement à la plage'], 'Prévois une tenue complète.'],
  ['Qui sont les deux personnages principaux ?', ['Jason et Lucia', 'Jason et Cal', 'Lucia et Duke', 'Cal et Kenton'], 'Un couple entraîné dans une conspiration.'],
  ['Combien de grandes chambres fortes les guides signalent-ils ?', ['8', '2', '14', '91'], 'Il y a aussi 14 petites banques.'],
  ['Quel archipel fait partie de Leonida ?', ['Leonida Keys', 'Ambrosia', 'Mount Kalaga', 'Port Gellhorn'], 'Des îles reliées par des ponts.'],
];
const shuffle = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
function newQuiz() {
  const codes = shuffle(CODES).slice(0, 3).map(c => ({ q: 'Quel code correspond à ces flèches ?', seq: c.seq, a: c.name, o: shuffle([c.name, ...shuffle(CODES.filter(x => x.cat === c.cat && x !== c)).slice(0, 3).map(x => x.name)]), why: `Défi lié : ${c.unlock}.` }));
  X.quiz = { i: 0, ok: 0, picked: null, l: shuffle([...shuffle(QUIZ).slice(0, 7).map(([q, o, why]) => ({ q, a: o[0], o: shuffle(o), why })), ...codes]) };
}
function quizView(b) {
  const z = X.quiz;
  if (!z || z.i >= z.l.length) { b.innerHTML = `<div class="band stack" style="justify-items:start"><h2>${z ? `${z.ok} sur 10` : 'Connais-tu bien Leonida ?'}</h2><p>${z ? (z.ok >= 9 ? 'Incollable.' : z.ok >= 6 ? 'Bien joué, tu connais ton sujet.' : 'Relis les pages Police et Codes, puis réessaie.') : 'Dix questions sur le jeu, les codes et la police.'}</p>${S.quiz ? `<p class="mute">Ton record : ${S.quiz} sur 10</p>` : ''}<button class="btn main" data-act="q-new">${z ? 'Rejouer' : 'Commencer'}</button></div>`; return; }
  const c = z.l[z.i], p = z.picked;
  b.innerHTML = `<div class="band stack" style="max-width:720px"><div class="row between"><span>Question ${z.i + 1} sur ${z.l.length}</span><b>${z.ok} bonne${z.ok > 1 ? 's' : ''}</b></div>${bar(z.i, z.l.length)}<h2>${c.q}</h2>${c.seq ? seqHtml(c.seq) : ''}<div class="stack" style="gap:8px">${c.o.map((o, i) => `<button class="item answer ${p !== null && o === c.a ? 'good' : p === i ? 'wrong' : ''}" data-act="q-pick" data-id="${i}" ${p !== null ? 'disabled' : ''}><span class="grow">${o}</span>${p !== null && o === c.a ? ic('check') : p === i ? ic('x') : ''}</button>`).join('')}</div>
    ${p !== null ? `<p aria-live="polite"><b>${c.o[p] === c.a ? 'Exact.' : 'Raté.'}</b> ${c.why}</p><button class="btn main" id="q-next" data-act="q-next">Suivant</button>` : ''}</div>`;
  if (p !== null) $('#q-next').focus({ preventScroll: true });
}

Object.assign(act, {
  'x-tool': id => { X.tool = id; refresh(); }, 'x-game': id => { X.game = id; refresh(); },
  'copy-el': id => copy($('#' + id).value),
  goal: () => { S.goal = { name: $('#go-n').value.trim(), amount: clampN($('#go-a').value, 0, 999999999) }; progress(); refresh(); toast('Objectif enregistré'); },
  'mo-del': id => { const o = S.money; S.money = o.filter(m => m.id !== id); save(); refresh(); toast('Mouvement supprimé', () => { S.money = o; save(); refresh(); }); },
  'plan-clear': () => { S.plan.done = {}; save(); refresh(); },
  'ev-h': h => { X.evening.h = +h; makeEvening(); refresh(); }, 'ev-m': m => { X.evening.mood = m; makeEvening(); refresh(); }, 'ev-new': () => { makeEvening(); refresh(); },
  'un-set': v => { const [id, n] = v.split('|'), c = S.unlock[id] || 0; setUnlock(id, n === '+' ? c + 1 : n === '-' ? c - 1 : +n); },
  'code-tab': id => { C.tab = id; refresh(); },
  'g-play': playGame, 'g-pause': pauseGame, 'g-left': () => { if (G.on) G.lane = Math.max(0, G.lane - 1); }, 'g-right': () => { if (G.on) G.lane = Math.min(4, G.lane + 1); },
  'q-new': () => { newQuiz(); refresh(); }, 'q-pick': i => { const z = X.quiz; if (z.picked !== null) return; z.picked = +i; if (z.l[z.i].o[i] === z.l[z.i].a) z.ok++; refresh(); },
  'q-next': () => { const z = X.quiz; z.i++; z.picked = null; if (z.i >= z.l.length) { S.quiz = Math.max(S.quiz, z.ok); progress(); } refresh(); },
  accent: id => { S.accent = id; save(); look(); refresh(); },
});
