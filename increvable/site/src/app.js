import { NIVEAUX, MOUVEMENTS, pompesDe, mouvementsDe, nouveauxDe, niveauConseille } from './niveaux.js';
import * as M from './memoire.js';
import * as Son from './son.js';
import { sequence, posture } from './sequence.js';
import { athlete3D, creerPiste } from './scene.js';
import { carte } from './partage.js';
const app = document.getElementById('app'), $ = (s, r = app) => r.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ESSAI = new URLSearchParams(location.search).has('essai'), CADRE = (() => { try { return window.self !== window.top; } catch { return true; } })();
const I = { cadenas: '<svg class="cadenas" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2.2 0h5.6V7a2.8 2.8 0 0 0-5.6 0v3Z"/></svg>',
  coche: c => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="m4 12.5 5.5 5.5L20 6.5"/></svg>`,
  t: d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>` };
const pl = (n, s) => `${n.toLocaleString('fr-FR')} ${s}${n > 1 ? 's' : ''}`, dateFr = s => new Date(s + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), vib = p => { if (M.etat.reglages.vibration) try { navigator.vibrate?.(p); } catch {} };
const logo = (n, petit = false) => `logos/${n}${petit ? '-p' : ''}.webp`, ETAPES = ['Entraînement 1', 'Entraînement 2', 'Entraînement 3', 'Épreuve'];
let quitter = null, ecran = '', minuteurInfo;
function info(t) { const e = document.getElementById('info'); e.textContent = t; e.classList.add('vu'); clearTimeout(minuteurInfo); minuteurInfo = setTimeout(() => e.classList.remove('vu'), 4200); }
function montrer(nom, html, { onglet } = {}) {
  quitter?.(); quitter = null; ecran = nom; app.innerHTML = (html + (onglet ? barre(onglet) : '')).replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); app.dataset.ecran = nom; scrollTo(0, 0);
  if (onglet) app.querySelectorAll('.onglets button').forEach(b => b.onclick = () => ({ parcours, mouvements, profil, reglages })[b.dataset.o]());
  const h = $('h1'); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
}
const barre = o => `<nav class="onglets" aria-label="Menu">${[['parcours', 'Parcours', '<path d="m4 20 6-9 4 5 3-4 4 8H4Z"/><path d="M10 11V4l5 2-5 2"/>'], ['mouvements', 'Mouvements', '<path d="M3 17h18M5 17l2-6 7-1 4 3M7 11l-1 6"/><circle cx="18.5" cy="8.5" r="2"/>'], ['profil', 'Profil', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'], ['reglages', 'Réglages', '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>']].map(([k, n, d]) => `<button data-o="${k}" ${k === o ? 'aria-current="page"' : ''}>${I.t(d)}${n}</button>`).join('')}</nav>`;
function boite(html) { const d = document.getElementById('boite'); d.innerHTML = html; d.querySelectorAll('[data-non]').forEach(b => b.onclick = () => d.close()); if (!d.open) d.showModal(); return d; }

// ---------- accueil, consigne, test ----------
function accueil() {
  montrer('accueil', `<div class="page plein accueil"><img class="heros" src="${logo(10)}" width="720" height="720" alt=""><h1 class="or">INCREVABLE</h1><p class="accroche">Tiens le tempo.<br>Deviens increvable.</p><p class="doux">10 niveaux de pompes en rythme. 10 logos à gagner. Une seule fin.</p><div class="pile pousse"><button class="btn" id="go">Commencer</button></div></div>`);
  $('#go').onclick = () => { Son.reveiller(); test(); };
}
function compteur(val, max = 999) { return { html: `<div class="combien"><button type="button" data-d="-1" aria-label="Une de moins">−</button><input id="nb" type="number" inputmode="numeric" min="0" max="${max}" value="${val}" aria-label="Nombre de pompes"><button type="button" data-d="1" aria-label="Une de plus">+</button></div>`,
  lire: () => Math.min(max, Math.max(0, Math.round(+$('#nb').value) || 0)), brancher() { app.querySelectorAll('[data-d]').forEach(b => { let r; const f = () => { $('#nb').value = Math.min(max, Math.max(0, (Math.round(+$('#nb').value) || 0) + +b.dataset.d)); }; b.onclick = f; b.onpointerdown = () => { r = setTimeout(() => { r = setInterval(f, 70); }, 450); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { clearTimeout(r); clearInterval(r); }; }); } }; }
function test() {
  const c = compteur(5, 300);
  montrer('test', `<div class="page plein"><h1>Ton point de départ</h1><p class="doux" style="margin-top:12px">Échauffe-toi, puis fais le plus de pompes possible, sans pause. Note ton nombre ici.</p>${c.html}<p class="doux centre">Arrête-toi si tu as une douleur, un vertige ou du mal à respirer.</p><div class="pile pousse"><button class="btn" id="ok">Voir mon niveau</button><button class="btn lien" id="non">Passer : je commence au niveau 1</button></div></div>`);
  c.brancher(); $('#ok').onclick = () => conseil(c.lire()); $('#non').onclick = () => partir(1);
}
const partir = n => { M.etat.niveau = n; M.garder(); parcours(); };
function conseil(max) {
  const n = niveauConseille(max), N = NIVEAUX[n - 1];
  montrer('conseil', `<div class="page plein fiche centre" style="--c:${N.couleur}"><p class="doux">${pl(max, 'pompe')} : on te conseille</p><img class="grand" src="${logo(n)}" width="720" height="720" alt=""><h1>${N.nom}</h1><p style="margin-top:10px">Niveau ${n} sur 10</p>${n > 1 ? `<p class="doux" style="margin-top:10px">Les logos d’avant ne sont pas offerts. Tu peux les gagner quand tu veux en passant leur épreuve.</p>` : ''}<div class="pile pousse"><button class="btn" id="ok">Commencer ici</button>${n > 1 ? '<button class="btn lien" id="un">Je préfère le niveau 1</button>' : ''}</div></div>`);
  $('#ok').onclick = () => partir(n); if (n > 1) $('#un').onclick = () => partir(1);
}
function consigne(suite) {
  montrer('consigne', `<div class="page plein"><h1>Avant de commencer</h1><div class="pile" style="margin-top:20px"><p class="carte">Échauffe-toi 5 minutes : épaules, poignets, coudes.</p><p class="carte">Arrête-toi si tu as une douleur, un vertige ou du mal à respirer.</p><p class="carte">En cas de problème de santé, demande l’avis d’un médecin.</p><p class="carte">Pose ton téléphone au sol, juste devant ta tête, écran vers toi. Monte le son.</p></div><div class="pile pousse" style="padding-top:20px"><button class="btn" id="ok">J’ai compris</button></div></div>`);
  $('#ok').onclick = () => { Son.reveiller(); M.etat.consigne = true; M.garder(); suite(); };
}
// ---------- parcours ----------
function parcours() {
  const E = M.etat; Son.reveiller();
  const li = NIVEAUX.map((N, i) => { const n = i + 1, g = E.gagnes[n], ferme = n > E.niveau, ici = n === E.niveau && !g, e = M.etapeDe(n);
    return `<li><button class="pas ${ferme ? 'ferme' : ''} ${ici ? 'ici' : ''}" data-n="${n}" style="--c:${N.couleur}"><span class="cadre"><img class="logo" src="${logo(n)}" width="104" height="104" alt="" loading="lazy">${ferme ? I.cadenas : g ? I.coche('coche') : ''}</span><span><span class="titre nom">${N.nom}</span><small>${g ? 'Logo gagné' : ferme ? `Verrouillé, ${pl(N.pompes, 'pompe')}` : n < E.niveau ? 'Épreuve à passer pour le logo' : `${ETAPES[e]}, ${pl(pompesDe(n, e), 'pompe')}`}</small>${ici ? `<span class="jauge" aria-hidden="true">${[0, 1, 2, 3].map(k => `<i class="${k < e ? 'ok' : ''}"></i>`).join('')}</span>` : ''}</span></button></li>`; }).reverse().join('');
  montrer('parcours', `<div class="page"><div class="haut"><h1 class="titre or">INCREVABLE</h1><span class="doux">${pl(E.total, 'pompe')}</span></div>${E.fini ? '<div class="carte centre pile"><h2 class="or">Parcours terminé</h2><p>Tu es allé au bout des 10 niveaux.</p><button class="btn second" id="fin">Revoir ma fin</button></div>' : ''}<ol class="chemin" reversed>${li}</ol></div>`, { onglet: 'parcours' });
  app.querySelectorAll('.pas').forEach(b => b.onclick = () => niveau(+b.dataset.n)); if (E.fini) $('#fin').onclick = () => fin(false);
  const ici = $('.pas.ici'); if (ici) { const r = ici.getBoundingClientRect(); scrollTo(0, Math.max(0, r.top + scrollY - innerHeight / 2 + r.height / 2)); }
  if (E.enCours) { info(`Ta dernière séance s’est arrêtée à ${pl(E.enCours.faites, 'pompe')}. Reprends quand tu veux.`); E.enCours = null; M.garder(); }
}
function niveau(n) {
  const N = NIVEAUX[n - 1], E = M.etat, ferme = n > E.niveau, e = M.etapeDe(n), neuf = nouveauxDe(n), repos = !ferme && Object.values(E.gagnes).includes(M.jour()) && !E.gagnes[n];
  montrer('niveau', `<div class="page fiche" style="--c:${N.couleur}"><button class="retour" id="r">${I.t('<path d="m15 5-7 7 7 7"/>').replace('<svg', '<svg width="22" height="22"')}Parcours</button><img class="grand ${ferme ? 'ferme' : ''}" src="${logo(n)}" width="720" height="720" alt="Logo ${N.nom}"><div class="centre"><p class="doux">Niveau ${n} sur 10</p><h1>${N.nom}</h1><p style="margin-top:8px">${N.phrase}</p></div>
  <div class="chiffres"><div><b>${N.pompes}</b><span>pompes</span></div><div><b>${N.tempo.toLocaleString('fr-FR')} s</b><span>entre chaque</span></div><div><b>${mouvementsDe(n).length}</b><span>mouvement${mouvementsDe(n).length > 1 ? 's' : ''}</span></div></div>
  ${ferme ? `<p class="carte centre">Réussis l’épreuve ${NIVEAUX[n - 2].nom} pour ouvrir ce niveau.</p>` : `<div class="pile">${repos ? '<p class="carte">Tu as réussi une épreuve aujourd’hui. Un jour de repos te rendra plus fort.</p>' : ''}${ETAPES.map((t, k) => { const ok = e > k && !(n < E.niveau && !E.gagnes[n]), now = k === e, ouvert = k <= e; return `<button class="etape ${ok ? 'ok' : ''} ${now ? 'now' : ''}" data-k="${k}" ${ouvert ? '' : 'disabled'}><span class="rond">${ok ? I.coche('') : ''}</span><b>${t}</b><span>${pl(pompesDe(n, k), 'pompe')}</span></button>`; }).join('')}<button class="btn" id="go">${e === 4 ? 'Refaire l’épreuve' : e === 3 ? 'Passer l’épreuve' : 'Démarrer'}</button></div>`}
  <section><h2>Mouvements</h2><div class="puces">${mouvementsDe(n).map(m => `<button class="puce ${neuf.includes(m) && n > 1 ? 'neuf' : ''}" data-m="${m}">${MOUVEMENTS[m].nom}${neuf.includes(m) && n > 1 ? ' (nouveau)' : ''}</button>`).join('')}</div>${N.genoux ? '<p class="doux" style="margin-top:12px">Tu peux poser les genoux au sol à ce niveau.</p>' : ''}${N.accelere ? `<p class="doux" style="margin-top:12px">Le rythme accélère ${N.accelere.apres === .5 ? 'à la moitié' : 'sur la fin'}.</p>` : N.varie ? '<p class="doux" style="margin-top:12px">Le rythme change toutes les 5 pompes.</p>' : ''}</section></div>`, { onglet: 'parcours' });
  $('#r').onclick = parcours; app.querySelectorAll('.puce').forEach(b => b.onclick = () => mouvements(b.dataset.m, n)); const go = k => { Son.reveiller(); const f = () => seance(n, k); M.etat.consigne ? f() : consigne(f); };
  if (!ferme) { app.querySelectorAll('.etape').forEach(b => b.onclick = () => go(+b.dataset.k)); $('#go').onclick = () => go(Math.min(3, e)); }
}
// ---------- démonstration des mouvements ----------
function mouvements(choix = 'bas', venant = 0) {
  if (typeof choix !== 'string') choix = 'bas';
  montrer('mouvements', `<div class="page">${venant ? `<button class="retour" id="r">Retour à ${NIVEAUX[venant - 1].nom}</button>` : ''}<h1>Mouvements</h1><div class="scene" id="sc" style="margin:16px 0"></div><h2 id="nom"></h2><p id="aide" style="margin:8px 0 4px;min-height:4.4em"></p><p class="doux" id="des" style="margin-bottom:16px"></p><div class="puces">${Object.entries(MOUVEMENTS).map(([k, m]) => `<button class="puce" data-m="${k}">${m.nom}</button>`).join('')}</div></div>`, { onglet: 'mouvements' });
  if (venant) $('#r').onclick = () => niveau(venant);
  let sq, t0, vivant = true; const choisir = k => { const m = MOUVEMENTS[k]; $('#nom').textContent = m.nom; $('#aide').textContent = m.aide; const d = NIVEAUX.findIndex((_, i) => mouvementsDe(i + 1).includes(k)); $('#des').textContent = `Dès le niveau ${d + 1}, ${NIVEAUX[d].nom}.`; app.querySelectorAll('.puce').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === k));
    const pre = m.descente || .95, tenue = m.tenir || .15, sp = !!m.sansPompe, h = 1.2 + pre + (k === 'claquee' ? 1.05 : tenue + (sp ? 0 : .9)); sq = { ev: [{ mouv: k, t: .9 + pre, descente: .9, tenue: .9 + pre + (k === 'claquee' ? .05 : tenue), haut: h - .3, ecart: m.ecart || 1, lat: m.case, sansPompe: sp }], duree: h + .7 }; t0 = performance.now() / 1000; };
  app.querySelectorAll('.puce').forEach(b => b.onclick = () => choisir(b.dataset.m)); choisir(choix); quitter = () => { vivant = false; };
  const z = $('#sc'); athlete3D().then(A => { if (!vivant) return; z.append(A.gl.domElement); A.couleur('#ffbe4d'); (function boucle() { if (!vivant) return; requestAnimationFrame(boucle); A.taille(z.clientWidth, z.clientHeight); const t = (performance.now() / 1000 - t0) % sq.duree, p = posture(sq, t); if (t > sq.ev[0].haut) p.ecart = 1 + (sq.ev[0].ecart - 1) * Math.max(0, 1 - (t - sq.ev[0].haut) / .6); p.souffle = Math.sin(t * 2) * (1 - p.d); A.rendre(p); })(); }).catch(() => { if (vivant) z.innerHTML = '<p class="attente" style="padding:120px 20px">La démonstration 3D ne marche pas sur ce téléphone.</p>'; });
}
// ---------- séance ----------
function seance(n, etape) {
  const N = NIVEAUX[n - 1], total = pompesDe(n, etape), sq = sequence(n, total, { sansClaquee: M.etat.reglages.sansClaquee }), R = M.etat.reglages;
  montrer('seance', `<div class="seance" style="--c:${N.couleur}"><div class="colonne"><div class="tete"><div><b>${N.nom}</b><small>${ETAPES[etape]}<br>sur ${total}</small></div><div class="compte" id="cpt" aria-live="off">0</div></div><div class="mot" id="mot">Prépare-toi</div><div class="msg" id="msg"></div><canvas class="piste" id="piste" aria-hidden="true"></canvas><div class="decompte" id="dec"></div><div class="zone" id="zone"></div><div class="cmd"><button class="btn second" id="pause">Pause</button><button class="btn second" id="stop">Arrêter</button></div></div><div class="voile" id="voile"><h2>Chargement…</h2></div></div>`);
  const L = new Son.Lecteur(sq), piste = creerPiste($('#piste'), MOUVEMENTS), zone = $('#zone'), el = { cpt: $('#cpt'), mot: $('#mot'), msg: $('#msg'), dec: $('#dec'), voile: $('#voile') };
  let vivant = true, A = null, faites = 0, premier = 0, enPause = true, relance = 0, avantT = 0, coupes = 0, verrou = null, dernierVib = -1, fini = false; const vus = {};
  const mettre = (k, v) => { if (vus[k] !== v) { vus[k] = v; el[k].textContent = v; } };
  const veille = async () => { try { verrou = await navigator.wakeLock?.request('screen'); } catch {} };
  const cache = () => { if (document.hidden) mettreEnPause(); }; document.addEventListener('visibilitychange', cache);
  quitter = () => { vivant = false; L.stop(); document.removeEventListener('visibilitychange', cache); try { verrou?.release(); } catch {} };
  const note = () => { M.etat.enCours = { n, etape, faites }; M.garder(); };
  function mettreEnPause() { if (enPause || fini) return; enPause = true; L.stop(); el.voile.hidden = false; el.voile.innerHTML = `<h2>Pause</h2><p>${pl(faites, 'pompe')} sur ${total}</p><button class="btn" id="rep">Reprendre</button><button class="btn second" id="arr">Arrêter la séance</button>`; $('#rep').onclick = () => { Son.reveiller(); reprendre(); }; $('#arr').onclick = arreter; $('#rep').focus({ preventScroll: true }); }
  function reprendre() { setTimeout(() => { if (!vivant) return; el.voile.hidden = true; enPause = false; veille(); premier = sq.ev.findIndex(r => r.haut > (L.arret || 0) - .02 && (r.sansPompe || r.n > faites)); if (premier < 0) return terminer(); relance = sq.ev[premier].t - 4.2; avantT = relance; L.demarrer(relance, premier); }, 60); }
  function arreter() { fini = true; L.stop(); combien(n, etape, faites, total); }
  function terminer() { if (fini) return; fini = true; combien(n, etape, total, total); }
  $('#pause').onclick = mettreEnPause; $('#stop').onclick = arreter;
  function image() {
    if (!vivant) return; requestAnimationFrame(image); const z = zone.clientWidth, zh = zone.clientHeight, pc = $('#piste'); if (A) A.taille(z, zh); piste.taille(pc.clientWidth, pc.clientHeight);
    if (enPause) return; if (L.coupe()) { if (++coupes > 20) { coupes = 0; mettreEnPause(); } return; } coupes = 0;
    const t = L.temps, ev = sq.ev, dt = t - avantT; avantT = t; let p = posture(sq, t, premier); if (premier && t < ev[premier].descente - .7) p.ecart = 1;
    let k = 0; for (let i = premier; i < ev.length; i++) if (!ev[i].sansPompe && t >= ev[i].haut) k = ev[i].n; if (k > faites) { faites = k; note(); }
    mettre('cpt', String(faites)); const r = p.ev, suivant = ev.find((e, i) => i >= premier && t < e.t);
    for (let i = Math.max(premier, dernierVib + 1); i < ev.length && t >= ev[i].t; i++) { dernierVib = i; if (t - ev[i].t < .2) vib(ev[i].special ? [35, 30, 35] : 35); }
    const nomMouv = r ? MOUVEMENTS[r.mouv].nom : '', debut = ev[premier].t, compteA = t < debut - .6; mettre('mot', compteA ? (premier ? 'On reprend' : 'Prépare-toi') : r ? nomMouv : vus.mot && !/^(Prépare|On rep)/.test(vus.mot) && suivant && t > suivant.t - 9 && t < (ev[ev.indexOf(suivant) - 1]?.haut || 0) + .12 ? vus.mot : suivant ? MOUVEMENTS[suivant.mouv].nom : 'Bravo');
    el.mot.className = 'mot' + (vus.mot.length > 8 ? ' long' : '') + (!compteA && (r || suivant)?.special ? ' sp' : ''); const c = r ? Math.exp(-Math.abs(t - r.t) * 9) : 0; el.mot.style.transform = `scale(${(1 + .10 * c).toFixed(3)})`;
    const j = debut - 3.6, d = t - j; mettre('dec', t >= j && d < 3 ? String(3 - Math.floor(d)) : ''); if (vus.dec) { const f = d % 1; el.dec.style.opacity = f < .8 ? 1 : (1 - f) / .2; el.dec.style.transform = `scale(${1 + .25 * Math.exp(-f * 9)})`; }
    const reste = total - faites, tient = r?.maintien && t >= r.t && t < r.tenue; mettre('msg', compteA ? 'Descends avec les barres' : tient ? `Tiens ${Math.ceil(r.tenue - t)}` : N.accelere && faites / total >= N.accelere.apres && faites / total < N.accelere.apres + .08 ? 'Ça accélère' : reste <= 5 && reste > 1 && total > 7 ? `Encore ${reste}` : reste === 1 ? 'Dernière' : '');
    piste.dessiner(sq, t, premier); p.souffle = Math.sin(t * 2.1) * (1 - p.d); if (A) A.rendre(p, .85 + .3 * faites / total, dt); if (ESSAI) window.__etat = { t, p, faites, suivant };
    if (t >= sq.duree - .6) terminer();
  }
  note(); const pret = Promise.race([athlete3D().then(a => { A = a; }).catch(() => { }), new Promise(r => setTimeout(r, 15000))]);
  const son = new Promise(r => setTimeout(() => { try { Son.preparer(); Son.volume(R.son ? R.volume / 100 : 0); } catch {} r(); }, 50));
  Promise.all([pret, son]).then(() => new Promise(r => setTimeout(r, 120))).then(() => { if (!vivant) return; if (A) { zone.replaceChildren(A.gl.domElement); A.couleur(N.couleur); } else zone.innerHTML = `<img src="${logo(n)}" alt="">`; el.voile.hidden = true; enPause = false; veille(); if (document.hidden) { L.arret = 0; enPause = false; mettreEnPause(); } else L.demarrer(0); image(); if (ESSAI) window.__L = L; });
}
// ---------- résultat ----------
function combien(n, etape, faites, prevues) {
  const c = compteur(faites);
  montrer('combien', `<div class="page plein"><h1>Tu as fait combien de pompes ?</h1><p class="doux" style="margin-top:10px">Sois honnête : c’est ton parcours. Prévu : ${prevues}.</p>${c.html}<div class="pile pousse"><button class="btn" id="ok">Valider</button></div></div>`);
  c.brancher(); $('#ok').onclick = () => { const R = M.valider(n, etape, c.lire(), prevues); R.fin ? fin(true) : R.gagne ? gagne(n) : resultat(R); };
}
function resultat(R) {
  const N = NIVEAUX[R.n - 1], e = M.etapeDe(R.n), encore = R.ok && R.etape < 3 && !R.dejaGagne; if (R.ok) Son.accord();
  montrer('resultat', `<div class="page plein centre" style="--c:${N.couleur}"><p class="doux">${N.nom}, ${ETAPES[R.etape].toLowerCase()}</p><h1 style="margin-top:8px">${R.ok ? (R.etape === 3 ? 'Encore réussi.' : 'C’est fait.') : 'Pas encore.<br>Reviens plus fort.'}</h1><p class="enorme ${R.ok ? 'or' : ''}" style="margin:28px 0 6px">${R.faites}</p><p class="doux">sur ${pl(R.prevues, 'pompe')}</p>${R.record && R.faites ? '<p style="margin-top:14px;color:var(--or)">Nouveau record</p>' : ''}<p style="margin-top:18px">${encore ? (e === 3 ? 'L’épreuve est ouverte.' : `Prochaine étape : ${ETAPES[e].toLowerCase()}.`) : !R.ok ? 'Tu ne perds aucun niveau.' : ''}</p><div class="pile pousse"><button class="btn" id="a">${R.ok ? 'Continuer' : 'Recommencer'}</button><button class="btn lien" id="b">Retour au parcours</button></div></div>`);
  $('#a').onclick = () => { Son.reveiller(); R.ok ? niveau(R.n) : seance(R.n, R.etape); }; $('#b').onclick = parcours;
}
const anneau = n => `<div class="anneau"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="47.5" r="33.5" style="--l:${(210.5 * n / 10).toFixed(1)}"/></svg><img src="${logo(n)}" alt="Logo ${NIVEAUX[n - 1].nom}"></div><div class="eclair"></div>`;
function gagne(n) {
  const N = NIVEAUX[n - 1], suite = M.etat.niveau > n ? NIVEAUX[n] : null; Son.effet('montee', .4); Son.effet('grave', 1.1, { dans: 1.68 }); Son.accord(1.9); setTimeout(() => vib([60, 40, 160]), 1680);
  montrer('gagne', `<div class="page plein gagne" style="--c:${N.couleur}">${anneau(n)}<div class="apres"><p class="doux">Niveau ${n} réussi</p><h1>${N.nom}</h1><p style="margin-top:10px">${N.phrase}</p>${suite && !M.etat.gagnes[n + 1] ? `<p class="doux" style="margin-top:14px">${suite.nom} est ouvert. Repose-toi demain, puis reviens.</p>` : ''}</div><div class="pile pousse apres"><button class="btn" id="a">Continuer</button><button class="btn second" id="p">Partager</button></div></div>`);
  $('#a').onclick = parcours; $('#p').onclick = () => partager({ n, total: M.etat.total }, `Niveau ${N.nom} réussi sur Increvable`);
}
function fin(premiere) {
  const E = M.etat, jours = M.joursEntre(E.debut || E.fini, E.fini); if (premiere) { Son.effet('montee', .5, { dans: 2 }); Son.effet('grave', 1.4, { dans: 4.1 }); Son.accord(4.4, [57, 64, 69, 73, 76, 81, 85, 88]); setTimeout(() => vib([80, 60, 80, 60, 400]), 4100); }
  montrer('fin', `<div class="page gagne fin" style="--c:#ffbe4d;padding-bottom:calc(32px + var(--bas))">${anneau(10)}<div class="apres"><p>Tu es</p><h1 class="or" style="font-size:clamp(44px,14vw,76px)">INCREVABLE</h1><p style="margin-top:10px">Parcours terminé. Il n’y a pas de niveau 11.</p><div class="chiffres"><div><b>${E.total.toLocaleString('fr-FR')}</b><span>pompes</span></div><div><b>${jours}</b><span>jour${jours > 1 ? 's' : ''}</span></div><div><b>${Object.keys(E.gagnes).length}</b><span>logos</span></div></div><p class="doux">Du ${dateFr(E.debut || E.fini)}<br>au ${dateFr(E.fini)}</p><div class="serie" style="margin:20px 0">${NIVEAUX.map((N, i) => `<img src="${logo(i + 1, true)}" class="${E.gagnes[i + 1] ? '' : 'non'}" width="96" height="96" alt="${N.nom}${E.gagnes[i + 1] ? '' : ', pas gagné'}">`).join('')}</div><div class="pile" style="text-align:left"><label for="pre">Ton prénom sur le diplôme (si tu veux)</label><input class="champ" id="pre" maxlength="24" autocomplete="given-name" value="${esc(E.prenom)}"><button class="btn" id="d">Mon diplôme</button><button class="btn second" id="a">Voir mon parcours</button><button class="btn lien" id="z">Tout recommencer</button></div></div></div>`);
  $('#pre').oninput = e => { E.prenom = e.target.value.trim(); M.garder(); }; $('#a').onclick = parcours; $('#z').onclick = remise;
  $('#d').onclick = () => partager({ n: 10, total: E.total, prenom: E.prenom, diplome: { gagnes: E.gagnes, jours, debut: dateFr(E.debut || E.fini), fin: dateFr(E.fini) } }, 'Je suis Increvable');
  if (!premiere) app.querySelectorAll('.anneau img,.apres,.anneau circle,.eclair').forEach(e => { e.style.animation = 'none'; e.style.opacity = e.matches('circle,.eclair') ? 0 : 1; });
}
async function partager(o, texte) {
  let b; try { b = await carte(o); } catch { return info('L’image n’a pas pu être créée. Réessaie.'); }
  const f = new File([b], 'increvable.png', { type: 'image/png' }), u = URL.createObjectURL(b); let peut = false; try { peut = !CADRE && !!navigator.canShare?.({ files: [f] }); } catch {}
  const d = boite(`<div class="pile"><img src="${u}" alt="Image à partager : ${esc(texte)}"><p class="doux centre">Appuie longtemps sur l’image pour l’enregistrer.</p>${peut ? '<button class="btn" id="env">Partager</button>' : ''}${CADRE ? '' : `<a class="btn second" style="text-decoration:none" href="${u}" download="increvable.png">Télécharger</a>`}<button class="btn lien" data-non>Fermer</button></div>`);
  if (peut) d.querySelector('#env').onclick = () => navigator.share({ files: [f], text: texte }).catch(() => {}); d.addEventListener('close', () => URL.revokeObjectURL(u), { once: true });
}
// ---------- profil, réglages ----------
function profil() {
  const E = M.etat, g = Object.keys(E.gagnes).length, s = M.serie();
  montrer('profil', `<div class="page"><h1>Profil</h1><div class="chiffres"><div><b>${E.total.toLocaleString('fr-FR')}</b><span>pompes</span></div><div><b>${E.record}</b><span>record</span></div><div><b>${s}</b><span>jour${s > 1 ? 's' : ''} d’affilée</span></div></div><section><h2>${pl(g, 'logo')} sur 10</h2><div class="serie">${NIVEAUX.map((N, i) => `<img src="${logo(i + 1)}" class="${E.gagnes[i + 1] ? '' : 'non'}" width="140" height="140" alt="${N.nom}${E.gagnes[i + 1] ? ', gagné' : ', à gagner'}">`).join('')}</div></section>${g ? `<section><h2>Mes victoires</h2>${Object.entries(E.gagnes).sort((a, b) => b[0] - a[0]).map(([n, d]) => `<div class="ligne"><b style="color:${NIVEAUX[n - 1].couleur}">${NIVEAUX[n - 1].nom}</b><span class="doux">${dateFr(d)}</span></div>`).join('')}</section>` : '<p class="doux" style="margin-top:20px">Ton premier logo t’attend au niveau Débutant ou à ton niveau de départ.</p>'}</div>`, { onglet: 'profil' });
}
function reglages() {
  const R = M.etat.reglages, inter = (k, t, s = '') => `<label class="ligne"><span>${t}${s ? `<small>${s}</small>` : ''}</span><input class="inter" type="checkbox" role="switch" data-r="${k}" ${R[k] ? 'checked' : ''}></label>`, installe = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent);
  montrer('reglages', `<div class="page"><h1>Réglages</h1><section>${inter('son', 'Son')}<label class="ligne"><span>Volume</span><input type="range" id="vol" min="0" max="100" step="5" value="${R.volume}"></label>${inter('vibration', 'Vibration', 'Ne marche pas sur iPhone')}${inter('sansClaquee', 'Sans pompes claquées', 'Elles deviennent des pompes normales')}</section>
  ${installe || CADRE ? '' : `<section><h2>Installer l’application</h2><p class="doux">${ios ? 'Dans Safari, touche le bouton Partager, puis « Sur l’écran d’accueil ».' : 'Dans le menu de Chrome, touche « Ajouter à l’écran d’accueil ».'}</p></section>`}
  <section class="pile"><h2>Ma progression</h2><p class="doux">${M.durable ? 'Elle est gardée dans ce téléphone. Rien n’est envoyé. Fais une sauvegarde de temps en temps.' : 'Ce navigateur ne garde rien : fais une sauvegarde avant de fermer.'}</p><button class="btn second" id="sauve">Sauvegarder ma progression</button><button class="btn second" id="rest">Restaurer</button><button class="btn lien" id="z">Effacer ma progression</button></section></div>`, { onglet: 'reglages' });
  app.querySelectorAll('[data-r]').forEach(i => i.onchange = () => { R[i.dataset.r] = i.checked; M.garder(); if (i.dataset.r === 'son') { Son.reveiller(); Son.preparer(); Son.volume(R.son ? R.volume / 100 : 0); if (R.son) Son.effet('bip', .4); } if (i.dataset.r === 'vibration') vib(60); });
  $('#vol').onchange = e => { R.volume = +e.target.value; M.garder(); Son.reveiller(); Son.preparer(); Son.volume(R.son ? R.volume / 100 : 0); Son.effet('ton', .6); }; $('#z').onclick = remise;
  $('#sauve').onclick = () => { const t = M.exporter(), d = boite(`<div class="pile"><h2>Sauvegarde</h2><p class="doux">Copie ce texte et garde-le dans tes notes.</p><textarea class="champ" id="txt" readonly rows="6" style="padding:12px;font-size:16px" aria-label="Texte de sauvegarde">${esc(t)}</textarea><button class="btn" id="cop">Copier</button>${CADRE ? '' : `<a class="btn second" style="text-decoration:none" download="increvable-sauvegarde.json" href="data:application/json,${encodeURIComponent(t)}">Télécharger le fichier</a>`}<button class="btn lien" data-non>Fermer</button></div>`); d.querySelector('#cop').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(t); } catch { const x = d.querySelector('#txt'); x.focus(); x.select(); try { if (!document.execCommand('copy')) throw 0; } catch { b.textContent = 'Texte sélectionné : copie-le'; return; } } b.textContent = 'Copié'; }; };
  $('#rest').onclick = () => { const d = boite(`<div class="pile"><h2>Restaurer</h2><p class="doux">Colle ta sauvegarde, ou choisis le fichier. Elle remplace ta progression actuelle.</p><textarea class="champ" id="txt" rows="5" style="padding:12px;font-size:16px" aria-label="Colle ta sauvegarde"></textarea><label class="btn second" for="fic">Choisir un fichier</label><input type="file" id="fic" accept=".json,application/json,text/plain" hidden><button class="btn" id="ok">Restaurer</button><button class="btn lien" data-non>Annuler</button></div>`); d.querySelector('#fic').onchange = async e => { const f = e.target.files[0]; if (f && f.size < 1e6) d.querySelector('#txt').value = await f.text(); }; d.querySelector('#ok').onclick = () => { if (M.importer(d.querySelector('#txt').value)) { d.close(); info('Progression restaurée.'); M.etat.niveau ? parcours() : accueil(); } else info('Cette sauvegarde n’est pas valable.'); }; };
}
function remise() { const d = boite('<div class="pile"><h2>Tout effacer ?</h2><p>Tes logos, ton total et ton niveau seront perdus. Impossible de revenir en arrière.</p><button class="btn" data-non>Garder ma progression</button><button class="btn second" id="oui">Tout effacer</button></div>'); d.querySelector('#oui').onclick = () => { M.effacer(); d.close(); accueil(); }; }

M.etat.niveau ? parcours() : accueil();
if (ESSAI) window.__essai = { NIVEAUX, athlete3D, posture, sequence, M, niveau, parcours, gagne, fin, Son };
if (!CADRE && 'serviceWorker' in navigator && !ESSAI) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
setTimeout(() => athlete3D().catch(() => {}), 1200);   // prépare l'athlète en avance
