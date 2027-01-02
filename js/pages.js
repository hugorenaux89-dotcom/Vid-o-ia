// Les pages (hors carte) et le démarrage.
const head = (t, p) => `<div class="stack"><h1>${t}</h1><p class="mute">${p}</p></div>`;
const chips = (a, list, on) => `<div class="scroll">${list.map(([id, l]) => `<button class="chip" data-act="${a}" data-id="${id}" aria-pressed="${String(on) === String(id)}">${l}</button>`).join('')}</div>`;
const warn = t => t ? `<p class="small"><span class="tag warn">À vérifier</span> ${t}</p>` : '';
const bar = (n, t) => `<div class="bar"><i style="width:${t ? 100 * n / t : 0}%"></i></div>`;

// ---------- Accueil ----------
renderers.accueil = () => {
  const [a, b, c] = daily(), w = weeklyC(), today = S.daily[day()] || {}, st = streak();
  $('#home-body').innerHTML = `
  <div class="stack"><div class="row between"><h2>Aujourd’hui</h2><span class="mute">${new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}${st ? ` · ${st} jour${st > 1 ? 's' : ''} de suite` : ''}</span></div>
    <div class="grid">${[a, b, c].map(x => cCard(x, today[x.id])).join('')}</div></div>
  <div class="two">
    <div class="band stack"><h2>Défi de la semaine</h2><h3>${w.name}</h3><p>${w.rule}</p><div class="row"><button class="btn main" data-act="c-open" data-id="${w.id}">${S.weekly[weekKey()] ? 'Réussi, revoir' : 'Voir le défi'}</button><span class="tag ok">+100 points</span></div></div>
    <div class="band violet stack"><h2>Niveau ${level()}</h2>${levelBar()}<div class="stats"><div><div class="big">${wonCount()}/${TOTAL}</div>défis</div><div><div class="big">${offN()}/80</div>officiels</div><div><div class="big">${explored()} %</div>exploré</div><div><div class="big">${BADGES.filter(b => b[2]()).length}/${BADGES.length}</div>badges</div></div></div>
  </div>
  ${(n => n ? `<div class="card"><div class="row between"><div class="grow"><p class="mute">Ta prochaine étape</p><h3>${n[1]}</h3><p>${n[2]}</p></div><div class="row"><button class="btn main" data-act="step-ok" data-id="${n[0]}">C’est fait</button><a class="btn" href="#debuter">Voir le guide</a></div></div></div>` : '')(STEPS.find(s => !S.steps[s[0]]))}
  <div class="stack"><h2>Que veux-tu faire ?</h2><div class="grid quick">${[['debuter', 'flag', 'Apprendre les bases', 'Premiers pas, conseils et vocabulaire'], ['codes', 'pad', 'Taper un code', '61 codes en grosses flèches'], ['defis', 'trophy', 'Relever un défi', `80 officiels et ${TOTAL} en plus`], ['braquages', 'bag', 'Choisir un braquage', 'De la supérette à la chambre forte'], ['police', 'star', 'Semer la police', 'Les six étoiles expliquées'], ['carte', 'map', 'Noter un endroit', 'Ta carte, tes marqueurs'], ['outils', 'tool', 'Préparer ma session', 'Argent, plan de braquage, soirée'], ['jeux', 'play', 'Faire une pause', 'Mini-jeu de fuite et quiz'], ['profil', 'user', 'Voir mes progrès', 'Niveau, badges et réglages']]
      .map(([h, i, t, d]) => `<a class="card" href="#${h}"><span class="badge-i">${ic(i)}</span><span><h3>${t}</h3><span class="mute">${d}</span></span></a>`).join('')}</div></div>`;
};
function levelBar() {
  const l = level(), x = xp(); if (l === 30) return `<p>${x} points. Niveau maximum atteint.</p>`;
  return `${bar(x - levelXp(l), levelXp(l + 1) - levelXp(l))}<p>${x} points, encore ${levelXp(l + 1) - x} pour le niveau ${l + 1}.</p>`;
}

// ---------- Débuter ----------
renderers.debuter = () => {
  const n = STEPS.filter(s => S.steps[s[0]]).length, open = $('#spoil')?.open;
  $('#debuter').innerHTML = `${head('Bien commencer', 'L’essentiel en quelques minutes, même si tu n’as jamais joué à un GTA.')}
  <div class="two"><div class="stack"><h2>Le jeu en bref</h2><p>GTA 6 est un jeu d’action en monde ouvert : tu te déplaces librement, tu suis une histoire et tu choisis tes activités. On y joue deux personnages, Jason et Lucia, un couple de criminels entraîné dans une conspiration.</p><p>Tout se passe à Leonida, un État fictif avec une grande ville, des marais, des îles et des montagnes.</p>
    <details id="spoil" ${open ? 'open' : ''}><summary>Voir le spoiler : le tout début</summary><p>D’après les guides, le prologue se joue avec Lucia en prison. Le jeu passe ensuite à Jason, dans les Keys, où il vit de petits boulots. Lucia revient avant l’arrivée à Vice City.</p></details></div>
    <div class="band stack"><h2>Avant de te lancer</h2><ul class="tips">${TIPS.map(t => `<li><b>${t[0]}.</b> ${t[1]}</li>`).join('')}</ul></div></div>
  <div class="stack"><div class="row between"><h2>Tes premiers pas</h2><b>${n} sur ${STEPS.length}</b></div>${bar(n, STEPS.length)}<div>${STEPS.map(s => `<label class="check"><input type="checkbox" id="st-${s[0]}" data-step="${s[0]}" ${S.steps[s[0]] ? 'checked' : ''}><span><b>${s[1]}</b><span class="mute">${s[2]}</span></span></label>`).join('')}</div></div>
  <div class="stack"><h2>Les mots à connaître</h2><dl>${GLOSSARY.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('')}</dl></div>
  <div class="stack"><h2>Questions fréquentes</h2><dl>${FAQ.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('')}</dl></div>`;
};
document.addEventListener('change', e => { const k = e.target.dataset?.step; if (k) { e.target.checked ? S.steps[k] = 1 : delete S.steps[k]; progress(); refresh(); } });

// ---------- Défis ----------
const D = { tab: 'officiel', off: 'combat', hide: false, lvl: 'all', state: 'all', gen: null, rules: [], spin: 0, busy: false, game: null };
function cCard(c, doneToday) {
  const w = S.wins[c.id], z = ZONES.find(z => z.id === c.zone);
  return `<article class="card ${doneToday || (doneToday === undefined && w && current === 'defis') ? 'done' : ''}"><div class="row"><span class="tag">${LEVELS[c.lvl][0]}</span><span class="tag">${mins(c.min)}</span>${w ? `<span class="tag ok">Réussi${w > 1 ? ` ${w} fois` : ''}</span>` : ''}</div>
    <h3>${esc(c.name)}</h3><p>${esc(c.rule)}</p><p class="small mute">Perdu si : ${esc(c.fail || 'le temps est écoulé.')}${z ? `<br>Idéal à ${z.name}` : ''}${c.trip ? `<br>${c.trip.stops.map(s => lieu(s).name).join(' → ')}` : ''}</p>
    <div class="row foot"><button class="btn main" data-act="c-start" data-id="${c.id}">Lancer le chrono</button><button class="btn" data-act="c-win" data-id="${c.id}">Réussi</button>${c.trip ? `<button class="btn" data-act="trip" data-id="${c.id}">Voir le trajet</button>` : ''}${c.perso ? `<button class="btn" data-act="c-share" data-id="${c.id}">Partager</button><button class="btn" data-act="c-del" data-id="${c.id}">Supprimer</button>` : ''}</div></article>`;
}
renderers.defis = () => {
  const p = $('#defis');
  p.innerHTML = head('Défis GTA 6', 'Les 80 défis officiels du jeu, les 55 trophées, et nos propres défis avec chrono. Coche, joue, progresse.')
    + chips('d-tab', [['officiel', `80 défis officiels`], ['trophees', '55 trophées'], ['carte', `${TRIPS.length} défis sur la carte`], ['liste', `${SITE_N} défis maison`], ['chaos', 'Roue du chaos'], ['hasard', 'Au hasard'], ['amis', 'Entre amis'], ['creer', 'Mes défis']], D.tab) + `<div class="stack" id="d-body" style="gap:24px"></div>`;
  ({ officiel: dOff, trophees: dTro, carte: dTrips, liste: dList, chaos: dChaos, hasard: dGen, amis: dGame, creer: dMake })[D.tab]($('#d-body'));
};
function dList(b) {
  const won = CHALLENGES.filter(c => !c.trip && S.wins[c.id]).length, l = CHALLENGES.filter(c => !c.trip && (D.lvl === 'all' || c.lvl === +D.lvl) && (D.state === 'all' || !!S.wins[c.id] === (D.state === 'done')));
  b.innerHTML = `<div class="stack">${bar(won, SITE_N)}<p>${won} défis réussis sur ${SITE_N}</p></div><div class="row">${chips('d-lvl', [['all', 'Tous'], ...LEVELS.map((l, i) => [i, l[0]])], D.lvl)}${chips('d-state', [['all', 'Tous'], ['todo', 'À faire'], ['done', 'Réussis']], D.state)}</div>
    <div class="grid">${l.map(c => cCard(c)).join('') || '<p class="mute">Aucun défi avec ces filtres.</p>'}</div>`;
}
const ticks = (l, kind) => l.map(o => `<label class="check"><input type="checkbox" id="x-${o.id}" data-tick="${kind}" value="${o.id}" ${S[kind][o.id] ? 'checked' : ''}><span><b>${o.n}${o.m ? ` <span class="metal" style="--m:${METAL[o.m][1]}">${METAL[o.m][0]}</span>` : ''}</b><span class="mute">${o.g}</span></span></label>`).join('');
const hideBtn = () => `<button class="chip" data-act="d-hide" data-id="1" aria-pressed="${D.hide}">Cacher ce qui est fait</button>`;
function dOff(b) {
  const c = OFFICIEL.find(c => c.id === D.off), n = c.list.filter(o => S.off[o.id]).length, all = offN();
  b.innerHTML = `<div class="band violet two" style="align-items:center"><div class="stack"><div class="row"><span class="big" style="font-size:3.2rem">${all}</span><span>sur 80 défis officiels</span></div>${bar(all, 80)}</div><p>Dans le jeu : Pause, Progress, Challenges. ${all < 50 ? `Encore ${50 - all} pour le trophée « One Last Thing ».` : all < 70 ? `Trophée « One Last Thing » atteint. Encore ${70 - all} pour le 100 %.` : all < 80 ? `Assez pour le 100 %. Encore ${80 - all} pour le code de l’avion Lazer.` : 'Tout est fait : le code de l’avion P-996 Lazer est à toi.'}</p></div>
    <div class="row">${chips('d-off', OFFICIEL.map(c => [c.id, `${c.name} ${c.list.filter(o => S.off[o.id]).length}/10`]), D.off)}${hideBtn()}</div>
    <div class="two off"><div><h2>${c.name}</h2><div>${ticks(c.list.filter(o => !D.hide || !S.off[o.id]), 'off') || '<p>Tout est fait dans cette catégorie.</p>'}</div></div>
      <aside class="card"><h3>Codes à gagner</h3>${[[5, c.five], [10, c.ten]].map(([k, name]) => { const code = CODES.find(x => x.name.startsWith(name)); return `<div class="stack" style="gap:8px"><div class="row between"><b>${name}</b><span class="tag ${n >= k ? 'ok' : ''}">${n >= k ? 'Débloqué' : `${n}/${k} défis`}</span></div>${code ? `${seqHtml(code.seq)}<button class="btn" data-act="code" data-id="${code.id}">Ouvrir le code</button>` : ''}</div>`; }).join('')}<p class="small mute">Les codes s’utilisent après la fin de l’histoire.</p></aside></div>`;
}
function dTro(b) {
  const n = troN();
  b.innerHTML = `<div class="band violet two" style="align-items:center"><div class="stack"><div class="row"><span class="big" style="font-size:3.2rem">${n}</span><span>sur 55 trophées</span></div>${bar(n, 55)}</div><p>Mêmes objectifs pour les trophées PS5 et les succès Xbox. Un code de triche actif les bloque.</p></div><div class="row">${hideBtn()}</div>
    ${Object.entries(TGROUPS).map(([g, t]) => { const l = TROPHEES.filter(x => x.grp === g && (!D.hide || !S.tro[x.id])); return l.length ? `<details class="tro" data-g="${g}" ${(D.topen ||= { activites: 1 })[g] ? 'open' : ''}><summary><h2>${t}</h2><span class="mute">${TROPHEES.filter(x => x.grp === g && S.tro[x.id]).length}/${TROPHEES.filter(x => x.grp === g).length}</span></summary>${g === 'histoire' ? '<p class="mute">Attention, des titres de missions apparaissent ici.</p>' : ''}<div class="cols">${ticks(l, 'tro')}</div></details>` : ''; }).join('')}`;
  $$('details.tro', b).forEach(d => d.ontoggle = () => { D.topen[d.dataset.g] = d.open; });
}
function dTrips(b) { const n = TRIPS.filter(c => S.wins[c.id]).length; b.innerHTML = `<div class="stack">${bar(n, TRIPS.length)}<p>${n} réussis sur ${TRIPS.length}. Chaque défi suit un trajet sur la vraie carte. Le temps est estimé d’après la distance.</p></div><div class="grid">${TRIPS.map(c => cCard(c)).join('')}</div>`; }
document.addEventListener('change', e => { const k = e.target.dataset?.tick; if (!k) return; e.target.checked ? S[k][e.target.value] = 1 : delete S[k][e.target.value]; progress(); refresh(); });
function dChaos(b) {
  const col = ['#ff6f61', '#13a89e', '#ffd166', '#7b3fe4', '#f08cc0', '#2f6fd6'];
  const pt = (a, r) => { a = (a - 90) * Math.PI / 180; return [150 + r * Math.cos(a), 150 + r * Math.sin(a)].map(n => n.toFixed(1)).join(' '); };
  b.innerHTML = `<div class="band violet two" style="align-items:center"><div class="wheel-box"><svg class="wheel" id="wheel" viewBox="0 0 300 300" role="img" aria-label="Roue de 30 règles" style="transform:rotate(${D.spin}deg)">
      ${CHAOS.map((_, i) => `<path d="M150 150L${pt(i * 12 - 6, 146)}A146 146 0 0 1 ${pt(i * 12 + 6, 146)}Z" fill="${col[i % 6]}"/><text transform="translate(${pt(i * 12, 128)}) rotate(${i * 12})" text-anchor="middle" font-size="12" font-weight="700" fill="${[1, 3, 5].includes(i % 6) ? '#fff' : '#24103f'}" dy="4">${i + 1}</text>`).join('')}<circle cx="150" cy="150" r="30" fill="#24103f"/><circle cx="150" cy="150" r="12" fill="#ffd166"/></svg></div>
    <div class="stack"><h2>${D.rules.length ? `Gains x${D.rules.length}` : 'Tente ta chance'}</h2><p>${D.rules.length ? 'Respecte toutes ces règles pendant dix minutes. Compte les points avec tes amis !' : 'Tourne la roue pour recevoir une règle. Cumule-en jusqu’à trois pour multiplier les gains.'}</p>
      <ul class="rules" aria-live="polite">${D.rules.map(i => `<li>${i + 1}. ${CHAOS[i]}</li>`).join('')}</ul>
      <div class="row"><button class="btn main" data-act="spin" id="spin" ${D.busy || D.rules.length >= 3 ? 'disabled' : ''}>${D.rules.length ? 'Ajouter une règle' : 'Tourner la roue'}</button>${D.rules.length ? `<button class="btn" data-act="chaos-go" ${D.busy ? 'disabled' : ''}>Chrono 10 min</button><button class="btn" data-act="chaos-clear" ${D.busy ? 'disabled' : ''}>Recommencer</button>` : ''}</div></div></div>`;
}
function dGen(b) {
  const g = D.gen ||= newGen();
  b.innerHTML = `<div class="band stack" style="gap:20px"><h2 style="font-size:clamp(1.6rem,4vw,2.4rem)">${g.zone}, ${g.veh} : ${g.goal}.</h2><p>Règle en plus : ${g.rule.toLowerCase()}. Tu as ${g.min} minutes.</p><div class="row"><button class="btn main" data-act="gen">Un autre</button><button class="btn line" data-act="gen-go">Lancer le chrono</button><button class="btn line" data-act="gen-save">Garder ce défi</button></div></div>`;
}
const newGen = () => ({ zone: pick(ZONES).name, veh: pick(GEN_VEHICLES), goal: pick(GEN_GOALS), rule: pick(CHAOS), min: pick([10, 15, 20, 30]) });
function dGame(b) {
  const g = D.game;
  if (!g) {
    b.innerHTML = `<form class="card" id="g-form" style="max-width:560px"><h2>Nouvelle partie</h2><p class="mute">De 2 à 4 joueurs, chacun son tour sur la même console. Une réussite rapporte les points du défi.</p>
      ${[1, 2, 3, 4].map(i => `<label for="g-${i}">Joueur ${i}${i > 2 ? ' (facultatif)' : ''}<input id="g-${i}" maxlength="20" value="${esc(S.draft['g-' + i] || '')}" data-draft autocomplete="off"></label>`).join('')}
      <label for="g-n">Nombre de tours<select id="g-n"><option>3</option><option>5</option><option>10</option></select></label><button class="btn main">Commencer</button></form>`;
    $('#g-form').onsubmit = e => { e.preventDefault(); const names = [1, 2, 3, 4].map(i => $('#g-' + i).value.trim()).filter(Boolean); if (names.length < 2) return toast('Il faut au moins deux joueurs'); D.game = { p: names.map(n => ({ n, s: 0 })), turn: 0, total: +$('#g-n').value * names.length, used: [], c: null }; nextC(); dGame(b); };
    return;
  }
  const end = g.turn >= g.total, best = Math.max(...g.p.map(p => p.s)), top = g.p.filter(p => p.s === best), me = g.p[g.turn % g.p.length];
  b.innerHTML = `<div class="two"><div class="band stack">${end ? `<h2>${top.length > 1 ? 'Égalité entre ' + top.map(p => esc(p.n)).join(' et ') : `${esc(top[0].n)} gagne`}</h2><p>${best} points.</p><button class="btn main" data-act="g-end">Nouvelle partie</button>`
    : `<p>Tour ${Math.floor(g.turn / g.p.length) + 1} sur ${g.total / g.p.length}</p><h2>À toi, ${esc(me.n)}</h2><h3>${g.c.name}</h3><p>${g.c.rule}</p><p class="mute">Perdu si : ${g.c.fail}</p><div class="row"><span class="tag">${mins(g.c.min)}</span><span class="tag ok">${LEVELS[g.c.lvl][1]} points</span></div><div class="row"><button class="btn main" data-act="g-ok">Réussi</button><button class="btn line" data-act="g-no">Raté</button><button class="btn line" data-act="c-start" data-id="${g.c.id}">Chrono</button><button class="btn line" data-act="g-skip">Changer</button></div>`}</div>
    <div class="card"><h2>Scores</h2>${[...g.p].sort((a, b) => b.s - a.s).map(p => `<div class="row between"><b>${esc(p.n)}</b><span class="big">${p.s}</span></div>${bar(p.s, best || 1)}`).join('')}${end ? '' : '<button class="btn" data-act="g-end">Arrêter la partie</button>'}</div></div>`;
}
function nextC() { const g = D.game, l = CHALLENGES.filter(c => c.min <= 20 && !c.trip && !g.used.includes(c.id)); g.c = pick(l.length ? l : CHALLENGES.filter(c => c.min <= 20)); g.used.push(g.c.id); }
function endTurn(ok) { const g = D.game; if (ok) g.p[g.turn % g.p.length].s += LEVELS[g.c.lvl][1]; g.turn++; if (g.turn >= g.total) { S.games++; save(); } else nextC(); refresh(); }
function dMake(b) {
  const v = k => esc(S.draft[k] || '');
  b.innerHTML = `<div class="two"><form class="card" id="n-form"><h2>Créer un défi</h2><label for="n-name">Nom<input id="n-name" required maxlength="60" value="${v('n-name')}" data-draft></label><label for="n-rule">Règle<textarea id="n-rule" required maxlength="300" data-draft>${v('n-rule')}</textarea></label><label for="n-fail">Perdu si<input id="n-fail" maxlength="200" value="${v('n-fail')}" data-draft></label>
      <div class="two" style="gap:12px"><label for="n-min">Durée en minutes<input id="n-min" type="number" min="1" max="240" required value="${v('n-min') || 15}" data-draft></label><label for="n-lvl">Difficulté<select id="n-lvl">${LEVELS.map((l, i) => `<option value="${i}">${l[0]}</option>`).join('')}</select></label></div>
      <label for="n-kind">Type<select id="n-kind"><option value="l">À finir avant la fin du temps</option><option value="t">À tenir pendant tout le temps</option></select></label><button class="btn main">Créer</button></form>
    <div class="stack"><div class="row between"><h2>Mes défis</h2><button class="btn" data-act="import">Importer un code</button></div>${S.custom.map(c => cCard(c)).join('') || '<p class="mute">Tes créations et les défis reçus de tes amis apparaîtront ici.</p>'}</div></div>`;
  $('#n-form').onsubmit = e => {
    e.preventDefault(); const g = k => $('#n-' + k).value.trim();
    S.custom.unshift(cleanChallenge({ name: g('name'), rule: g('rule'), fail: g('fail'), min: g('min'), lvl: g('lvl'), kind: g('kind') }));
    ['name', 'rule', 'fail', 'min'].forEach(k => delete S.draft['n-' + k]); progress(); toast('Défi créé'); refresh();
  };
}
document.addEventListener('input', e => { if (e.target.matches?.('[data-draft]')) { S.draft[e.target.id] = e.target.value; save(); } });

// ---------- Codes ----------
const C = { tab: 'codes', cat: 'all', q: '', run: null };
const dirOf = { '↑': 'u', '→': 'r', '↓': 'd', '←': 'l' }, dirName = { '↑': 'haut', '→': 'droite', '↓': 'bas', '←': 'gauche' };
const arrow = a => ic('arrow', 'a-' + dirOf[a]);
const seqHtml = (seq, cls = '', f = () => '') => `<div class="seq ${cls}" role="img" aria-label="${[...seq].map(a => dirName[a]).join(', ')}">${[...seq].map((a, i) => `<span class="${f(i)}">${arrow(a)}</span>`).join('')}</div>`;
const okTag = c => c.ok ? '<span class="tag ok">Concordant</span>' : '<span class="tag warn">À vérifier</span>';
const codeList = () => CODES.filter(c => (C.cat === 'all' || (C.cat === 'fav' ? S.codes[c.id]?.fav : c.cat === C.cat)) && norm(c.name + c.unlock).includes(norm(C.q)));
renderers.codes = () => {
  $('#codes').innerHTML = `${head('Les 61 codes', 'Les mêmes flèches sur PS5 et Xbox. Touche un code pour l’afficher en grand et le suivre pas à pas.')}
  <div class="band two"><div class="stack"><h2>Comment faire</h2><ol class="tips" style="margin:0;padding-left:1.2em;display:grid;gap:6px"><li>Finis l’histoire principale.</li><li>Réussis le défi lié au code.</li><li>Ouvre le téléphone avec la flèche du haut.</li><li>Maintiens L1 + R1 sur PS5, ou LB + RB sur Xbox.</li><li>Tape les flèches sur la croix directionnelle.</li></ol></div>
    <div class="stack"><h2>Sauvegarde avant</h2><p>Un code actif bloque les sauvegardes et les trophées. Pour revenir à la normale, recharge ta dernière partie.</p><p><span class="tag ok">Concordant</span> Même code sur au moins deux sites.</p><p><span class="tag warn">À vérifier</span> Les sites ne donnent pas tous la même suite ou le même défi.</p></div></div>
  ${chips('code-tab', [['codes', 'Taper un code'], ['suivi', `Débloquer les codes (${unlocked()}/61)`]], C.tab)}
  <div class="stack"><input type="search" id="c-q" placeholder="Chercher un code ou un défi" aria-label="Chercher un code ou un défi" value="${esc(C.q)}" autocomplete="off">${chips('code-cat', [['all', 'Tous'], ['fav', 'Favoris'], ...Object.keys(RAW).map(k => [k, k])], C.cat)}<p class="mute" id="c-n" aria-live="polite"></p></div><div class="grid" id="c-list"></div>`;
  $('#c-q').oninput = e => { C.q = e.target.value; drawCodes(); };
  drawCodes();
};
function drawCodes() {
  const l = codeList(); $('#c-n').textContent = `${l.length} code${l.length > 1 ? 's' : ''}`;
  if (C.tab === 'suivi') { $('#c-list').innerHTML = unlockHtml() || '<p class="mute">Aucun code trouvé.</p>'; return; }
  $('#c-list').innerHTML = l.map(c => { const s = S.codes[c.id] || {}; return `<article class="card"><div class="row" style="flex-wrap:nowrap;align-items:start"><h3 class="grow">${c.name}</h3><button class="icon ${s.fav ? 'on' : ''}" data-act="code-fav" data-id="${c.id}" aria-pressed="false" aria-label="${s.fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${ic('heart')}</button></div>${seqHtml(c.seq)}
    <p class="small mute">Défi : ${c.unlock}</p><div class="row between foot"><div class="row" style="gap:6px">${okTag(c)}${s.st ? `<span class="tag ${s.st === 'ok' ? 'ok' : 'warn'}">${s.st === 'ok' ? 'Marche chez moi' : 'Ne marche pas'}</span>` : ''}</div><button class="btn" data-act="code" data-id="${c.id}">Ouvrir</button></div></article>`; }).join('') || `<p class="mute">${C.cat === 'fav' ? 'Aucun favori. Touche le cœur d’un code pour l’ajouter.' : 'Aucun code trouvé.'}</p>`;
}
function openCode(id) {
  const c = CODES.find(c => c.id === id), s = S.codes[id] || {}; if (!c) return;
  dialog(c.name, `${seqHtml(c.seq, 'xl')}<p>Défi à réussir : ${c.unlock}.</p>${c.note ? warn(c.note) : `<div>${okTag(c)}</div>`}
    <div class="row"><button class="btn main" data-act="step" data-id="${id}">Pas à pas</button><button class="btn" data-act="train" data-id="${id}">M’entraîner</button></div>
    <div class="stack" style="gap:8px"><b>Tu l’as testé ?</b><div class="row">${[['ok', 'Ça marche'], ['no', 'Ne marche pas']].map(([v, l]) => `<button class="chip" data-act="code-st" data-id="${id}|${v}" aria-pressed="${s.st === v}">${l}</button>`).join('')}</div></div>
    ${S.train[id] ? `<p class="mute">Ton meilleur entraînement : ${S.train[id].toFixed(1).replace('.', ',')} s</p>` : ''}`);
}
function stepView(id, i = 0) {
  const c = CODES.find(c => c.id === id), n = c.seq.length;
  const draw = () => {
    $('#sv').innerHTML = i < n ? `${seqHtml(c.seq, '', k => k < i ? 'past' : k === i ? 'now' : '')}<p style="text-align:center;margin:auto" aria-live="assertive">Flèche ${i + 1} sur ${n} : <b>${dirName[c.seq[i]]}</b></p><button class="giant" id="sv-next" style="border:0;cursor:pointer" aria-label="${dirName[c.seq[i]]}, passer à la suivante">${arrow(c.seq[i])}</button><p class="mute small" style="text-align:center;margin:auto">Touche la flèche pour passer à la suivante.</p>`
      : `${seqHtml(c.seq, '', () => 'past')}<h3>Code terminé</h3><p>Une notification doit apparaître dans le jeu. Sinon, vérifie que le défi du code est bien réussi.</p>`;
    $('#sv-back').disabled = !i; const b = $('#sv-next'); if (b) { b.onclick = () => { i++; draw(); }; b.focus({ preventScroll: true }); }
  };
  dialog(c.name, `<div class="stack" id="sv"></div><div class="row"><button class="btn" id="sv-back">Précédente</button><button class="btn" id="sv-re">Recommencer</button><button class="btn" data-act="code" data-id="${id}">Voir le code</button></div>`);
  $('#sv-back').onclick = () => { i--; draw(); }; $('#sv-re').onclick = () => { i = 0; draw(); }; draw();
}
function trainView(id) {
  const c = CODES.find(c => c.id === id); let i = 0, t0 = 0, miss = 0, hide = false;
  const draw = msg => { $('#tv').innerHTML = `${seqHtml(c.seq, '', k => k < i ? 'past' : hide ? 'hid' : k === i ? 'now' : '')}<p aria-live="polite">${msg || (i ? `${miss} erreur${miss > 1 ? 's' : ''}` : 'Le chrono démarre à la première flèche.')}</p>`; };
  const hit = a => {
    if (i >= c.seq.length) { i = 0; miss = 0; }
    if (!i && !miss) t0 = performance.now();
    if (a !== c.seq[i]) { miss++; i = 0; return draw(`Raté, on reprend au début. ${miss} erreur${miss > 1 ? 's' : ''}.`); }
    if (++i < c.seq.length) return draw();
    const t = Math.max(.1, (performance.now() - t0) / 1000), best = S.train[id]; S.trained++; if (!best || t < best) S.train[id] = t; progress();
    draw(`<b>${t.toFixed(1).replace('.', ',')} s</b>${!best || t < best ? ', nouveau record' : `, record : ${best.toFixed(1).replace('.', ',')} s`}. Appuie sur une flèche pour rejouer.`);
  };
  const key = e => { const a = { ArrowUp: '↑', ArrowRight: '→', ArrowDown: '↓', ArrowLeft: '←' }[e.key]; if (a) { e.preventDefault(); hit(a); } };
  dialog('Entraînement : ' + c.name, `<div class="stack" id="tv"></div><div class="dpad">${[['↑', 1, 2], ['←', 2, 1], ['→', 2, 3], ['↓', 3, 2]].map(([a, r, k]) => `<button data-a="${a}" style="grid-area:${r}/${k}" aria-label="${dirName[a]}">${arrow(a)}</button>`).join('')}</div>
    <label class="check" style="border:0;align-items:center"><input type="checkbox" id="tv-hide">Cacher le code pour le faire de mémoire</label><button class="btn" data-act="code" data-id="${id}">Voir le code</button>`, () => removeEventListener('keydown', key));
  addEventListener('keydown', key); $$('.dpad button').forEach(b => b.onclick = () => hit(b.dataset.a)); $('#tv-hide').onchange = e => { hide = e.target.checked; draw(); }; draw();
}

// ---------- Braquages ----------
const R = { lvl: 'all', goal: 100000, pick: 'superette' };
const lvlColor = n => ['', '#2a9d8f', '#6fae3d', '#e0a800', '#f0802e', '#e2483f', '#a81e5b'][n];
const meter = n => `<div class="meter" role="img" aria-label="Difficulté ${n} sur 6" style="--c:${lvlColor(n)}">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</div>`;
renderers.braquages = () => {
  const pos = v => 72 * Math.sqrt(v / 205000), l = ROBS.filter(r => R.lvl === 'all' || (R.lvl === '1' ? r.lvl <= 2 : R.lvl === '2' ? r.lvl === 3 || r.lvl === 4 : r.lvl >= 5));
  $('#braquages').innerHTML = `${head('De la supérette à la chambre forte', 'Neuf types de braquages du jeu, classés du plus simple au plus risqué.')}
  <div class="band stack"><h2>Plus c’est dur, plus ça paie. Presque toujours.</h2><div class="ladder">${ROBS.map(r => `<button data-act="rob-go" data-id="${r.id}"><span>${r.name}<br><span class="small" style="color:var(--mute)">${ROB_LVL[r.lvl]}</span></span><span class="track"><i style="left:${pos(r.min)}%;width:${pos(r.max) - pos(r.min)}%;background:${lvlColor(r.lvl)}"></i><span style="left:${pos(r.max)}%">${money(r.max)}</span></span></button>`).join('')}</div>
    <p class="small mute">Chaque barre va du gain minimum au gain maximum signalé par les guides. L’échelle est resserrée pour que les petits gains restent visibles. La note de difficulté est celle de ce site.</p></div>
  ${chips('r-lvl', [['all', 'Tous'], ['1', 'Faciles'], ['2', 'Moyens et difficiles'], ['3', 'Très difficiles']], R.lvl)}
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">${l.map(r => { const n = S.robs[r.id] || 0; return `<article class="card" id="rob-${r.id}" tabindex="-1"><h2>${r.name}</h2><div class="row between"><b>${ROB_LVL[r.lvl]}</b><span class="mute">${r.lvl} sur 6</span></div>${meter(r.lvl)}<p class="big" style="font-size:1.4rem">${money(r.min)} à ${money(r.max)}</p><p>${r.why}</p>
    <dl style="grid-template-columns:minmax(0,1fr);gap:6px" class="small"><div><dt>Police</dt><dd>${r.stars}</dd></div><div><dt>Disponible</dt><dd>${r.ch}</dd></div><div><dt>Nombre de lieux</dt><dd>${r.nb}</dd></div></dl>
    <h3>Conseils</h3><ul class="tips">${r.tips.map(t => `<li>${t}</li>`).join('')}</ul>${warn(r.check)}
    <div class="row foot"><button class="icon" data-act="rob-minus" data-id="${r.id}" aria-label="Retirer un braquage" ${n ? '' : 'disabled'}>${ic('minus')}</button><b>${n} réussi${n > 1 ? 's' : ''}</b><button class="icon" data-act="rob-plus" data-id="${r.id}" aria-label="Ajouter un braquage réussi">${ic('plus')}</button></div></article>`; }).join('')}</div>
  <div class="band stack"><h2>Combien de coups pour ton objectif ?</h2><div class="two"><label for="r-goal">Argent voulu<input id="r-goal" type="number" min="1" max="999999999" step="1000" inputmode="numeric" value="${R.goal}"></label><label for="r-pick">Type de braquage<select id="r-pick">${ROBS.map(r => `<option value="${r.id}" ${r.id === R.pick ? 'selected' : ''}>${r.name}</option>`).join('')}</select></label></div><p id="r-out" style="font-size:1.15rem" aria-live="polite"></p><p class="small mute">Estimation avant la part du receleur.</p></div>`;
  const calc = () => { R.goal = Math.max(1, +$('#r-goal').value || 1); R.pick = $('#r-pick').value; const r = ROBS.find(r => r.id === R.pick), a = Math.ceil(R.goal / r.max), b = Math.ceil(R.goal / r.min); $('#r-out').innerHTML = a === b ? `Il te faut environ <b>${a}</b> réussite${a > 1 ? 's' : ''}.` : `Il te faut entre <b>${a.toLocaleString('fr-FR')}</b> et <b>${b.toLocaleString('fr-FR')}</b> réussites.`; };
  $('#r-goal').oninput = calc; $('#r-pick').onchange = calc; calc();
};

// ---------- Police ----------
const P = { n: 1, heat: new Set(['visage', 'voiture']) };
renderers.police = () => {
  const s = STARS[P.n - 1];
  $('#police').innerHTML = `${head('La police et ses six étoiles', 'Choisis un niveau pour voir qui te poursuit et comment t’en sortir.')}
  <div class="band violet stack" style="gap:22px"><div class="stars" role="group" aria-label="Nombre d’étoiles">${STARS.map((_, i) => `<button class="${i < P.n ? 'f' : ''}" data-act="star" data-id="${i + 1}" aria-pressed="${i + 1 === P.n}" aria-label="${i + 1} étoile${i ? 's' : ''}">${ic('star')}</button>`).join('')}</div>
    <div class="stack" aria-live="polite"><div class="row"><h2>${s.name}</h2><span class="tag" style="background:#ffd166;color:#24103f">${s.diff}</span></div><div class="grid"><div><h3>Qui te poursuit</h3><p>${s.who}</p></div><div><h3>Comment fuir</h3><p>${s.how}</p></div><div><h3>À éviter</h3><p>${s.avoid}</p></div></div>${warn(s.check)}</div></div>
  <div class="two"><div class="stack"><h2>Ce qui te trahit encore</h2><p>Même loin de la police, la chaleur reste : ces éléments permettent de te reconnaître. Touche ceux qui sont rouges dans ton jeu.</p><div class="heat">${HEAT.map(h => `<button data-act="heat" data-id="${h[0]}" aria-pressed="${P.heat.has(h[0])}">${ic(h[2])}${h[1]}</button>`).join('')}</div></div>
    <div class="card"><h2>Ton plan de fuite</h2><ol class="tips" style="margin:0;padding-left:1.2em;display:grid;gap:10px"><li>Sors du champ de vision des policiers.</li>${HEAT.filter(h => P.heat.has(h[0])).map(h => `<li><b>${h[1]}.</b> ${h[3]}</li>`).join('')}<li>Quitte la zone de recherche et reste caché jusqu’à la fin.</li></ol></div></div>
  <div class="stack"><h2>Lire la couleur des étoiles</h2><dl>${STAR_STATES.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('')}</dl></div>
  <div class="two"><div class="band stack"><h2>Ce que tu perds</h2><p>Mort ou arrêté, tu perds le liquide que tu portes, le butin pas encore vendu et les armes qui ne t’appartiennent pas.</p><p>L’argent en banque est à l’abri.</p>${warn('Des frais de banque pourraient s’ajouter : les guides ne sont pas d’accord.')}</div>
    <div class="band stack"><h2>Entraîne-toi</h2><p>Les défis de fuite sont parfaits pour progresser sans risquer ton argent.</p><div class="row">${['mode', 'semelles', 'fantome', 'tempete'].map(i => findChallenge(i)).map(c => `<button class="btn line" data-act="c-open" data-id="${c.id}">${c.name}</button>`).join('')}</div></div></div>`;
};

// ---------- Profil ----------
renderers.profil = () => {
  $('#profil').innerHTML = `${head('Mon profil', 'Ta progression est gardée sur cet appareil, dans ce navigateur.')}
  <div class="band violet stack"><h2>Niveau ${level()} sur 30</h2>${levelBar()}<div class="stats">${[[wonCount() + '/' + TOTAL, 'défis réussis'], [offN() + '/80', 'défis officiels'], [troN() + '/55', 'trophées'], [streak(), 'jours de suite'], [explored() + ' %', 'exploré'], [S.markers.length, 'marqueurs'], [robCount(), 'braquages notés'], [tested() + '/61', 'codes testés'], [unlocked() + '/61', 'codes débloqués'], [S.best, 'record au mini-jeu'], [S.quiz + '/10', 'record au quiz'], [S.games, 'parties entre amis'], [S.chaos, 'tours de roue']].map(s => `<div><div class="big">${s[0]}</div>${s[1]}</div>`).join('')}</div></div>
  <div class="stack"><h2>Badges</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:10px">${BADGES.map(b => { const ok = b[2](); return `<div class="row" style="flex-wrap:nowrap;${ok ? '' : 'opacity:.62'}"><span class="badge-i" style="${ok ? 'background:#ffd166;color:#24103f' : ''}">${ic(ok ? 'trophy' : 'star')}</span><span><b>${b[0]}</b><br><span class="small mute">${b[1]}${ok ? ' · obtenu' : ''}</span></span></div>`; }).join('')}</div></div>
  <div class="two"><div class="card"><h2>Mes notes</h2><label for="p-notes"><span hidden>Notes</span><textarea id="p-notes" aria-label="Mes notes" maxlength="10000" style="min-height:230px" placeholder="Idées, plaques, rendez-vous avec les amis">${esc(S.notes)}</textarea></label></div>
    <div class="card"><h2>Réglages</h2><b>Thème</b>${chips('theme', [['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']], S.theme)}<b>Couleur</b>${chips('accent', Object.entries(ACCENTS).map(([k, v]) => [k, `<span class="sw" style="background:${v[1]}"></span>${v[0]}`]), S.accent)}<label for="p-size">Taille du texte<input type="range" id="p-size" min="14" max="22" step="1" value="${S.size}"></label><label class="check" style="border:0;align-items:center"><input type="checkbox" id="p-reduce" ${S.reduce ? 'checked' : ''}>Réduire les animations</label><label class="check" style="border:0;align-items:center"><input type="checkbox" id="p-sound" ${S.sound ? 'checked' : ''}>Alarme sonore à la fin du chrono</label></div></div>
  <div class="card"><h2>Sauvegarde</h2><p>Exporte un code pour changer d’appareil ou garder une copie. Les photos des marqueurs n’y sont pas.</p><div class="row"><button class="btn main" data-act="export">Exporter</button><button class="btn" data-act="import">Importer un code</button><button class="btn" data-act="reset">Tout effacer</button></div></div>`;
  $('#p-notes').oninput = e => { S.notes = e.target.value; save(); };
  $('#p-size').oninput = e => { S.size = +e.target.value; save(); look(); };
  $('#p-sound').onchange = e => { S.sound = e.target.checked; save(); if (S.sound) { try { audio ??= new AudioContext(); } catch {} beep(); } };
  $('#p-reduce').onchange = e => { S.reduce = e.target.checked; save(); look(); };
};
function importBox() {
  dialog('Importer un code', `<p>Colle un code de marqueurs, de défi ou de sauvegarde. Il commence par LC.</p><textarea id="im" aria-label="Code à importer"></textarea><button class="btn main" id="im-ok">Importer</button>`);
  $('#im-ok').onclick = () => {
    const r = unpack($('#im').value); if (!r) return toast('Code incomplet ou incorrect');
    if (r.old && r.type === 'M') return toast('Ces marqueurs viennent de l’ancienne carte : leurs positions ne correspondent plus.');
    if (r.old && r.type === 'S' && isObj(r.data)) r.data = { ...r.data, markers: [], route: [], routes: [] };
    if (r.type === 'M' && Array.isArray(r.data)) {
      const ids = new Set(S.markers.map(m => m.id)), add = r.data.slice(0, 500).map(cleanMarker).filter(m => !ids.has(m.id)).slice(0, 2000 - S.markers.length), k = new Set(add.map(m => m.id));
      S.markers.push(...add); closeDialog(); progress(); refresh(); toast(`${add.length} marqueur${add.length > 1 ? 's' : ''} ajouté${add.length > 1 ? 's' : ''}`, () => { S.markers = S.markers.filter(m => !k.has(m.id)); save(); refresh(); });
    } else if (r.type === 'D' && isObj(r.data)) {
      const c = cleanChallenge(r.data); if (findChallenge(c.id)) return toast('Tu as déjà ce défi');
      S.custom.unshift(c); closeDialog(); progress(); D.tab = 'creer'; go('defis'); toast('Défi ajouté');
    } else if (r.type === 'S' && isObj(r.data)) confirmBox('Remplacer ta progression ?', 'Ta progression actuelle sur cet appareil sera remplacée par celle du code.', 'Remplacer', () => {
      const old = S; S = clean(r.data); const apply = () => { snapshotSeen(); save(); look(); drawTimer(); refresh(); }; apply(); toast('Progression importée', () => { S = old; apply(); });
    }); else toast('Code incorrect');
  };
}

// ---------- Recherche générale ----------
function searchBox() {
  const idx = [
    ...PAGES.map(p => [p[1], 'Page', '', () => go(p[0])]), ...CODES.map(c => [c.name, 'Code', c.unlock, () => { go('codes'); setTimeout(() => openCode(c.id), 60); }]),
    ...allChallenges().map(c => [c.name, 'Défi', c.rule, () => openChallenge(c.id)]), ...ROBS.map(r => [r.name, 'Braquage', r.why, () => { R.lvl = 'all'; go('braquages'); setTimeout(() => act['rob-go'](r.id), 60); }]),
    ...LIEUX.map(l => [l.name, 'Lieu', TYPES[l.cat].join(' '), () => go('lieu-' + l.id)]), ...S.markers.map(m => [m.name, 'Marqueur', m.note, () => { go('carte'); setTimeout(() => act['m-go']('m:' + m.id), 60); }]),
    ...OFFICIEL.flatMap(c => c.list.map(o => [o.n, 'Officiel', o.g, () => { D.tab = 'officiel'; D.off = c.id; go('defis'); }])), ...TROPHEES.map(t => [t.n, 'Trophée', t.g, () => { D.tab = 'trophees'; (D.topen ||= {})[t.grp] = 1; go('defis'); }]),
    ...[...GLOSSARY, ...FAQ, ...STEPS.map(s => [s[1], s[2]]), ...TIPS].map(g => [g[0], 'Guide', g[1], () => go('debuter')]), ...STARS.map((s, i) => [`${i + 1} étoile${i ? 's' : ''} : ${s.name.toLowerCase()}`, 'Police', s.how, () => { P.n = i + 1; go('police'); }]),
    ...HEAT.map(h => [h[1], 'Police', h[3], () => go('police')]),
  ];
  dialog('Rechercher', `<input type="search" id="gs" placeholder="Parachute, banque, étoiles" aria-label="Rechercher dans tout le site" autocomplete="off"><div class="list" id="gs-l" aria-live="polite"></div>`);
  let res = [];
  const draw = () => {
    const q = norm($('#gs').value.trim());
    res = q ? idx.map(r => [r, norm(r[0]).startsWith(q) ? 0 : norm(r[0]).includes(q) ? 1 : norm(r[2]).includes(q) ? 2 : 9]).filter(r => r[1] < 9).sort((a, b) => a[1] - b[1]).slice(0, 40).map(r => r[0]) : idx.slice(0, PAGES.length);
    $('#gs-l').innerHTML = res.map((r, i) => `<button class="item" data-r="${i}"><span class="grow">${esc(r[0])}</span><span class="tag">${r[1]}</span></button>`).join('') || '<p class="mute">Aucun résultat.</p>';
  };
  $('#gs').oninput = draw; $('#gs').onkeydown = e => { if (e.key === 'Enter' && res[0]) { closeDialog(); res[0][3](); } };
  $('#gs-l').onclick = e => { const b = e.target.closest('[data-r]'); if (b) { closeDialog(); res[b.dataset.r][3](); } }; draw(); $('#gs').focus();
}
function openChallenge(id) { const c = findChallenge(id); if (c) dialog(c.name, `<div class="row"><span class="tag">${LEVELS[c.lvl][0]}</span><span class="tag">${mins(c.min)}</span><span class="tag ok">${c.perso ? 25 : LEVELS[c.lvl][1]} points</span></div><p>${esc(c.rule)}</p><p class="mute">Perdu si : ${esc(c.fail)}</p><div class="row"><button class="btn main" data-act="c-start" data-id="${id}">Lancer le chrono</button>${c.trip ? `<button class="btn" data-act="trip" data-id="${id}">Voir le trajet</button>` : ''}<button class="btn" data-act="c-win" data-id="${id}">Réussi</button></div>`); }

Object.assign(act, {
  'step-ok': id => { S.steps[id] = 1; progress(); refresh(); },
  search: searchBox, import: importBox,
  menu: () => dialog('Toutes les pages', `<div class="list" style="max-height:none">${PAGES.map(p => `<a class="item" style="color:inherit;text-decoration:none" href="#${p[0]}">${ic(p[2])}${p[1]}</a>`).join('')}</div>`),
  'c-open': openChallenge, 'c-start': id => { closeDialog(); startTimer(findChallenge(id)); },
  'c-win': id => { closeDialog(); if (S.timer?.id === id) { S.timer = null; drawTimer(); } win(id); },
  'c-share': id => { const { perso, ...c } = findChallenge(id); shareDialog('Partager ce défi', pack('D', c), 'Ton ami colle ce code avec « Importer un code ».'); },
  'c-del': id => { const c = findChallenge(id), w = S.wins[id]; S.custom = S.custom.filter(x => x.id !== id); delete S.wins[id]; if (S.timer?.id === id) { S.timer = null; drawTimer(); } save(); refresh(); toast('Défi supprimé', () => { S.custom.unshift(c); if (w) S.wins[id] = w; save(); refresh(); }); },
  'd-tab': id => { D.tab = id; refresh(); }, 'd-off': id => { D.off = id; refresh(); }, 'd-hide': () => { D.hide = !D.hide; refresh(); }, 'd-lvl': id => { D.lvl = id; refresh(); }, 'd-state': id => { D.state = id; refresh(); },
  spin: () => {
    if (D.busy) return; D.busy = true; $('#spin').disabled = true;
    const i = pick(CHAOS.map((_, i) => i).filter(i => !D.rules.includes(i))), from = D.spin % 360; D.spin += 1800 + ((360 - i * 12 - from) % 360 + 360) % 360;
    $('#wheel').style.transform = `rotate(${D.spin}deg)`;
    setTimeout(() => { D.busy = false; D.rules.push(i); S.chaos++; progress(); if (current === 'defis' && D.tab === 'chaos') refresh(); }, S.reduce || matchMedia('(prefers-reduced-motion:reduce)').matches ? 50 : 3300);
  },
  'chaos-clear': () => { D.rules = []; refresh(); }, 'chaos-go': () => startTimer({ id: 'chaos', name: `Chaos x${D.rules.length}`, min: 10, kind: 't' }),
  gen: () => { D.gen = newGen(); refresh(); }, 'gen-go': () => startTimer({ id: 'hasard', name: `Au hasard : ${D.gen.zone}`, min: D.gen.min, kind: 'l' }),
  'gen-save': () => { const g = D.gen; S.custom.unshift(cleanChallenge({ name: `Virée à ${g.zone}`, rule: `${g.zone}, ${g.veh} : ${g.goal}. ${g.rule}.`, fail: 'La règle n’est pas respectée.', min: g.min, lvl: 1, kind: 'l', zone: ZONES.find(z => z.name === g.zone).id })); progress(); D.gen = newGen(); refresh(); toast('Ajouté à « Mes défis »'); },
  'g-ok': () => endTurn(true), 'g-no': () => endTurn(false), 'g-skip': () => { nextC(); refresh(); }, 'g-end': () => { D.game = null; refresh(); },
  'code-cat': id => { C.cat = id; refresh(); }, code: openCode, step: id => stepView(id), train: trainView,
  'code-fav': id => { const s = S.codes[id] ??= {}; s.fav = !s.fav; save(); refresh(); },
  'code-st': v => { const [id, st] = v.split('|'), s = S.codes[id] ??= {}; s.st = s.st === st ? '' : st; progress(); if (current === 'codes') drawCodes(); openCode(id); },
  'r-lvl': id => { R.lvl = id; refresh(); }, 'rob-go': id => { R.lvl = 'all'; refresh(); const e = $('#rob-' + id); e.scrollIntoView({ block: 'start' }); e.focus({ preventScroll: true }); },
  'rob-plus': id => { S.robs[id] = (S.robs[id] || 0) + 1; progress(); refresh(); }, 'rob-minus': id => { S.robs[id] = Math.max(0, (S.robs[id] || 0) - 1); save(); refresh(); },
  star: n => { P.n = +n; refresh(); }, heat: id => { P.heat.has(id) ? P.heat.delete(id) : P.heat.add(id); refresh(); },
  theme: id => { S.theme = id; save(); look(); refresh(); },
  export: () => shareDialog('Exporter ma progression', pack('S', { ...S, markers: S.markers.map(m => ({ ...m, photo: '' })) }), 'Garde ce code dans tes notes, puis colle-le sur l’autre appareil.'),
  reset: () => confirmBox('Tout effacer ?', 'Défis, marqueurs, notes et réglages seront supprimés de cet appareil.', 'Tout effacer', () => { const o = S; S = blank(); const f = () => { snapshotSeen(); save(); look(); drawTimer(); refresh(); }; f(); toast('Progression effacée', () => { S = o; f(); }); }),
});

// ---------- Démarrage ----------
$('#nav').innerHTML = PAGES.map(p => `<a href="#${p[0]}">${p[1]}</a>`).join('');
$('#tabs').innerHTML = [PAGES[0], PAGES[2], PAGES[3], PAGES[4]].map(p => `<a href="#${p[0]}">${ic(p[2])}${p[1]}</a>`).join('') + `<button data-act="menu">${ic('menu')}Plus</button>`;
$('#sources').innerHTML = SOURCES.map(s => `<a href="${s[1]}" rel="noopener">${s[0]}</a>`).join('');
$('.skip').onclick = e => { e.preventDefault(); $('#main').focus(); };
snapshotSeen(); look(); drawTimer(); route();
