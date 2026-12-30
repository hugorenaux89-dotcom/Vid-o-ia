// Le programme de 8 semaines, les écrans : essai de 30 secondes, questions, chemin, séance, ressenti, bilan, « Mon plan », « Ma vidéo ».
import * as M from './memoire.js';
import * as Son from './son.js';
import * as G from './plan.js';
import * as Q from './defi90.js';
import * as Pas from './pas.js';
import { DOUX, plusDoux } from './mouvements.js';
import { enchainer, demoDouce, posture } from './sequence.js';
import { lancerSeance, calme } from './seance.js';
import { athlete3D } from './athlete.js'; import { im } from './qui.js';
import { filmer, pinceau, fond, rond, disque, img, lettres } from './partage.js'; import { ENCRE, DOUX as DOUXC } from './themes.js'; import { bouge, brancherBouge, maintenant, blocNow, brancherNow, gains, gainSerie, gainDefi, partagerJour } from './maintenant.js';
import { profil, objectif, peser } from './repas.js';
import { cartesAccueil, brancherCartes } from './accueil.js';
import { app, $, $$, I, IR, petite, pl, dateFr, vib, info, montrer, boutonReglages, retour, boite, vivre } from './ui.js';
import { accueil as chezMoi, ctxSeance, partager, seances } from './app.js';
import { depart as departDefi } from './jour.js'; import { respirer } from './forme.js'; import { garde } from './soin.js'; import * as Bien from './bien.js';

const E = () => M.etat, vig = c => `<i class="vigp" style="background-image:url(${im(`prog/${c}.webp`)})"></i>`, imgLogo = k => im(`prog/logo-${k}.webp`), LOGOS = ['depart', 'base', 'montee', 'solide'], NIV = [2, 3, 5, 7, 10];
const mineur = () => E().profil?.age < 18, adulte = () => E().profil?.age >= 18, minutes = n => `${n} min`, maj = s => s[0].toUpperCase() + s.slice(1);
const nomF = (P, f) => P.rep.gene.includes('a') && f === 'debout' ? G.NOMF.assis : G.NOMF[f];
const nomBut = k => k === 'muscle' && !adulte() ? 'Prendre de la force' : G.BUTS[k][0], jourDit = (j, auj = M.jour()) => j === auj ? 'aujourd’hui' : j === M.ajout(auj, 1) ? 'demain' : dateFr(j, { weekday: 'long', day: 'numeric', month: 'long' });
const MEDECIN = 'Cette appli ne remplace ni un médecin ni un kiné.', STOP = 'Arrête-toi si tu as une douleur, un vertige ou du mal à respirer.';
// le programme en cours ; avant 18 ans, jamais de programme pour perdre du poids
export function actuel() { const P = E().prog; if (P && P.rep.but === 'perte' && !adulte()) { P.rep.but = 'forme'; M.garder(); } return P && !P.fini ? P : null; }
const enBoucle = c => { const m = demoDouce(c), d = m.a - m.de; return t => ({ P: posture(m, m.de + .6 + t % (d - 1)), expo: 1.05 }); };
const nivDe = P => NIV[1 + G.etape8(P.sem)], marcheUtile = P => ['perte', 'forme', 'reprise'].includes(P.rep.but) && !P.rep.sante && !P.rep.gene.includes('a');

// ---------- A1 : l'essai de 30 secondes ----------
const ESSAIS = [
  ['Des pompes', [['marche', 8], ['pompe', 12], ['spetit', 10]], 'pompes'], ['Des pompes à genoux', [['marche', 8], ['pgenoux', 12], ['spetit', 10]], 'genoux'],
  ['Rien au sol, plutôt debout', [['marche', 8], ['boxe', 12], ['spetit', 10]], 'debout'], ['Plutôt assis', [['amarche', 10], ['aboxe', 10], ['aouvre', 10]], 'assis']];
export function essayer() {
  montrer('essai', `<div class="page plein">${retour('Retour')}<h1>Aujourd’hui, tu peux faire…</h1><div class="choix-p">${ESSAIS.map(([n, L], i) => `<button data-i="${i}" class="avec-v">${vig(L[1][0])}<b>${n}</b></button>`).join('')}</div><p class="doux pousse" style="padding-top:20px">${STOP} Malade, blessé ou enceinte : demande d’abord à ton médecin.</p></div>`);
  $('#r').onclick = () => chezMoi(); $$('[data-i]').forEach(b => b.onclick = () => { const [, L] = ESSAIS[b.dataset.i], sq = enchainer(L.map(([c, s], i) => ({ c, s, r: i ? 6 : 0 })), { niveau: 2 }); Son.reveiller(); garde(L.map(x => x[0]), () => lancerSeance(ctxSeance, { sq, n: 2, titre: 'Premier essai', sous: '30 secondes', image: imgLogo('essai'), plusDoux: c => plusDoux(c, x => !DOUX[x].mat || DOUX[x].mat === 'mur'), fini: (f, ok) => ok ? bravo(faitsDe(sq, f)) : f < 5 ? essayer() : bravo(faitsDe(sq, f), false) })); });
}
// mouvements faits par l'athlète pendant le temps joué : la personne a suivi le même rythme
function faitsDe(sq, sec) { let n = 0; for (const e of sq.ev) { if (e.place || e.saute || !e.cycle || e.M.tient) continue; const joue = Math.max(0, Math.min(e.temps, sec - (e.n - e.temps))); n += Math.floor(joue / e.cycle); } return n; }
const victoire = t => ({ P: { disc: 'debout', p: { pose: 'victoire', souffle: Math.sin(t * 1.6) }, force: { pectoraux: .5, epaules: .4, ventre: .3 }, eff: .5 }, expo: 1.1 });
function bravo(n, complet = true) {
  E().essai ??= M.jour(); M.marquer(); Son.accord(); vib([40, 50, 120]);
  montrer('bravo', `<div class="page plein centre"><img class="logo-p" src="${imgLogo('essai')}" width="720" height="720" alt="Logo Premier pas"><h1>Bravo, c’est ${complet ? 'fait' : 'commencé'}.</h1><p style="margin-top:12px"><b>${pl(n, 'mouvement')}</b>, au rythme de l’athlète.</p><p class="doux" style="margin-top:6px">Logo « Premier pas » gagné.</p><div class="carte" style="margin-top:22px"><h2 style="margin:0">On te fait ton programme ?</h2><p class="doux" style="margin-top:8px">8 semaines, faites pour toi.</p></div><div class="pile pousse"><button class="btn" id="oui">Oui</button><button class="btn lien" id="non">Plus tard</button></div></div>`);
  $('#oui').onclick = () => commencer(); $('#non').onclick = () => chezMoi();
}

// ---------- A7 et A2 : les questions ----------
export function commencer(R) { NQ = Pas.jamaisDemande() ? 10 : 9; const suite = () => sante(R || E().prog?.rep); E().profil || E().reglages.profilVu ? suite() : profil(0, {}, Object.assign(suite, { or: 1 })); }
const entete = (i, n) => `${retour('Retour')}<div class="pas-p" role="img" aria-label="Question ${i} sur ${n}">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'ok' : ''}"></i>`).join('')}</div>`;
let NQ = 10;   // 9 quand l'objectif de pas vient d'être demandé avec l'âge et le poids
function sante(av) {
  const R = { but: null, sait: null, gene: [], mat: [], jours: [1, 3, 5], temps: 10, calme: true, sante: false, zone: 'tout', ...(av ? structuredClone(av) : {}) };
  if (!av && E().materiel.barre) R.mat.push('barre'); if (!R.sait) { const f = (d, n) => M.D(d).niveau >= n ? 2 : M.D(d).niveau > 1 ? 1 : 0; R.sait = { pompes: f('pompes', 4), squats: f('squats', 4), tractions: f('tractions', 5), gainage: f('abdos', 4) }; }
  montrer('question', `<div class="page plein">${entete(1, NQ)}<h1>As-tu un de ces problèmes ?</h1><ul class="liste-s"><li>Problème au cœur</li><li>Douleur dans la poitrine</li><li>Malaise pendant l’effort</li><li>Grossesse</li><li>Opération récente</li></ul><div class="choix-p"><button data-v="0" aria-pressed="${!!av && !R.sante}"><b>Non</b></button><button data-v="1" aria-pressed="${!!av && R.sante}"><b>Oui, au moins un</b></button></div><p class="doux pousse" style="padding-top:24px">Ta réponse reste dans ce téléphone. ${MEDECIN}</p></div>`);
  $('#r').onclick = () => chezMoi(); $$('[data-v]').forEach(b => b.onclick = () => { R.sante = b.dataset.v === '1'; R.sante ? prudence(R) : but(R); });
}
function prudence(R) {
  montrer('question', `<div class="page plein">${retour('Retour')}<h1>Demande d’abord l’avis de ton médecin.</h1><p style="margin-top:16px">En attendant, ton programme n’aura que de la mobilité douce : pas de saut, pas d’effort dur.</p><p style="margin-top:16px">Si ton médecin dit que tu peux tout faire, change ta réponse dans « Mon programme ».</p><p class="doux" style="margin-top:16px">${MEDECIN}</p><div class="pile pousse"><button class="btn" id="ok">J’ai compris</button></div></div>`);
  $('#r').onclick = () => sante(R); $('#ok').onclick = () => but(R);
}
function but(R) {
  const L = Object.keys(G.BUTS).filter(k => k !== 'perte' || adulte()), age = !E().profil;
  montrer('question', `<div class="page plein">${entete(2, NQ)}<h1>Ton but ?</h1><div class="choix-p">${L.map(k => `<button data-v="${k}" aria-pressed="${R.but === k}"><b>${nomBut(k)}</b><small>${G.BUTS[k][1]}</small></button>`).join('')}</div>${age ? '<button class="btn lien" id="age">Perdre du poids : donne d’abord ton âge</button>' : ''}</div>`);
  $('#r').onclick = () => sante(R); $$('[data-v]').forEach(b => b.onclick = () => { R.but = b.dataset.v; G.aZone(R) ? zone(R) : sait(R); }); if (age) $('#age').onclick = () => profil(0, {}, () => but(R));
}
const zone = R => unChoix(3, 'Tu veux travailler quoi ?', Object.entries(G.ZONES).map(([k, [t, s]]) => [k, t, s]), R.zone || 'tout', () => but(R), v => { R.zone = v; sait(R); });
function sait(R) {
  montrer('question', `<div class="page plein">${entete(4, NQ)}<h1>Aujourd’hui, tu sais faire…</h1><div class="sait">${Object.entries(G.SAIT).map(([k, n]) => `<div role="group" aria-label="${n}"><b>${n}</b><div class="tri">${G.NIVS.map((t, i) => `<button data-k="${k}" data-v="${i}" aria-pressed="${R.sait[k] === i}">${i === 1 ? 'Un peu' : t}</button>`).join('')}</div></div>`).join('')}</div><p class="doux" style="margin-top:20px">« Pas encore » est une bonne réponse : on part de là.</p><div class="pile pousse"><button class="btn" id="ok">Continuer</button></div></div>`);
  $('#r').onclick = () => G.aZone(R) ? zone(R) : but(R); $$('[data-k]').forEach(b => b.onclick = () => { R.sait[b.dataset.k] = +b.dataset.v; $$(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', x === b)); }); $('#ok').onclick = () => gene(R);
}
function plusieurs(R, i, titre, L, cle, rien, avant, apres, note = '') {   // plusieurs réponses, ou « rien »
  montrer('question', `<div class="page plein">${entete(i, NQ)}<h1>${titre}</h1><p class="doux" style="margin-top:10px">Plusieurs réponses possibles.</p><div class="choix-p serre">${Object.entries(L).map(([k, n]) => `<button data-v="${k}" aria-pressed="${R[cle].includes(k)}"><b>${n}</b></button>`).join('')}<button id="rien" aria-pressed="${!R[cle].length}"><b>${rien}</b></button></div>${note}<div class="pile pousse"><button class="btn" id="ok">Continuer</button></div></div>`);
  const voir = () => { $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', R[cle].includes(b.dataset.v))); $('#rien').setAttribute('aria-pressed', !R[cle].length); };
  $('#r').onclick = avant; $('#rien').onclick = () => { R[cle] = []; voir(); }; $$('[data-v]').forEach(b => b.onclick = () => { const k = b.dataset.v; R[cle] = R[cle].includes(k) ? R[cle].filter(x => x !== k) : [...R[cle], k]; voir(); }); $('#ok').onclick = apres;
}
const gene = R => plusieurs(R, 5, 'Quelque chose te gêne ?', G.GENES, 'gene', 'Rien', () => sait(R), () => materiel(R));
const materiel = R => plusieurs(R, 6, 'Ton matériel ?', G.MATERIEL, 'mat', 'Rien', () => gene(R), () => jours(R), '<p class="doux" style="margin-top:14px">La chaise et la table ne doivent pas glisser : cale-les contre un mur.</p>');
function jours(R) {
  montrer('question', `<div class="page plein">${entete(7, NQ)}<h1>Tes jours ?</h1><p class="doux" style="margin-top:10px">De 2 à 5 jours. Les autres servent au repos.</p><div class="choix-p serre">${[1, 2, 3, 4, 5, 6, 0].map(j => `<button data-v="${j}" aria-pressed="${R.jours.includes(j)}"><b>${maj(G.JOURS[j])}</b></button>`).join('')}</div><div class="pile pousse"><button class="btn" id="ok"></button></div></div>`);
  const voir = () => { $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', R.jours.includes(+b.dataset.v))); const n = R.jours.length; $('#ok').textContent = n < 2 ? 'Choisis au moins 2 jours' : `${n} jours par semaine`; $('#ok').disabled = n < 2; }; voir();
  $('#r').onclick = () => materiel(R); $$('[data-v]').forEach(b => b.onclick = () => { const j = +b.dataset.v; if (R.jours.includes(j)) R.jours = R.jours.filter(x => x !== j); else if (R.jours.length >= 5) return info('5 jours au maximum : ton corps a besoin de repos.'); else R.jours = G.ordre([...R.jours, j]); voir(); }); $('#ok').onclick = () => temps(R);
}
const unChoix = (i, titre, L, val, avant, f) => { montrer('question', `<div class="page plein">${entete(i, NQ)}<h1>${titre}</h1><div class="choix-p">${L.map(([v, n, d], k) => `<button data-i="${k}" aria-pressed="${v === val}"><b>${n}</b>${d ? `<small>${d}</small>` : ''}</button>`).join('')}</div></div>`); $('#r').onclick = avant; $$('[data-i]').forEach(b => b.onclick = () => f(L[b.dataset.i][0])); };
const temps = R => unChoix(8, 'Ton temps par séance ?', [[5, '5 minutes'], [10, '10 minutes'], [15, '15 minutes']], R.temps, () => jours(R), v => { R.temps = v; bruitChez(R); });
const bruitChez = R => unChoix(9, 'Il faut éviter le bruit chez toi ?', [[true, 'Oui, pas de sauts'], [false, 'Je peux sauter']], R.calme, () => temps(R), v => { R.calme = v; sansPas(R) ? resume(R) : pasJour(R); });
// pas de question sur les pas pour qui reste assis ou doit voir un médecin
const sansPas = R => NQ === 9 || R.sante || R.gene.includes('a'), pasJour = R => Pas.demander(() => resume(R), { avant: () => bruitChez(R), entete: entete(10, NQ) });
function resume(R) {
  const rep = G.repPropre(R), av = actuel(), L = G.resume(rep); L[1] = nomBut(rep.but);
  montrer('question', `<div class="page plein">${retour('Retour')}<h1>${av ? 'Ton programme change.' : 'Ton programme est prêt.'}</h1><ul class="liste-s grosse">${L.map(x => `<li>${x}</li>`).join('')}</ul><p style="margin-top:20px">8 semaines, en 4 étapes. Il s’adapte à toi après chaque séance.</p><p class="doux" style="margin-top:14px">${rep.but === 'perte' ? 'Le sport aide, mais personne ne peut promettre un nombre de kilos. ' : ''}${rep.sante ? 'Demande l’avis de ton médecin avant de commencer. ' : ''}${MEDECIN}</p><div class="pile pousse"><button class="btn" id="ok">Voir mon programme</button></div></div>`);
  $('#r').onclick = () => sansPas(R) ? bruitChez(R) : pasJour(R); $('#ok').onclick = () => { const auj = M.jour(); if (av) { av.rep = rep; av.num = Math.min(av.num, rep.jours.length); av.rempl = {}; av.bouge = []; av.facile = 0; av.msg = 'Tes réponses ont changé, ton programme aussi.'; } else { ranger(); E().prog = G.nouveau(rep, auj); }
    // les jours sans séance deviennent les jours de repos, aussi pour le défi 90 jours
    M.changerRepos([0, 1, 2, 3, 4, 5, 6].filter(j => !rep.jours.includes(j))); M.garder(); monProgramme(); };
}
const ranger = () => { const P = E().prog; if (P) { if (P.faits.length) E().progs.push(P); E().prog = null; } };

// ---------- A4 : l'accueil ----------
const faitAuj = P => G.faitLe(P, M.jour());
// une douleur notée enlève ses exercices de la séance ; s'il n'en reste pas assez, c'est repos
function adapte(P, auj) { const X = Bien.exclus(); if (!X.length) return { S: G.duJourProg(P, auj) }; const Pm = { ...P, exclus: [...new Set([...P.exclus, ...X])] }; return Object.keys(DOUX).filter(c => DOUX[c].g !== 'etire' && G.permis(Pm, c)).length < 3 ? { S: G.duJourProg(P, auj), mal: true } : { S: G.duJourProg(Pm, auj) }; }
export const repos = (d, n) => ({ d, n, s: 180, mal: Bien.ditMaux() + '. Ton corps récupère', prevu: false, dure: '3 min', go: () => respirer() });
function etat(P) { const auj = M.jour(), av = P.msg; if (G.reprendre(P, auj) !== '' || P.msg !== av) M.garder(); return { auj, fait: G.faitLe(P, auj), prevu: G.prevu(P, auj), ...adapte(P, auj), suite: G.prochaine(P, auj) }; }
// pour la page du défi 90 jours : la séance du programme remplace celle du jour, tant qu'elle n'est pas faite
export function duJour() { const P = actuel(); if (!P || faitAuj(P)) return null; const e = etat(P); if (e.mal) return repos('pompes', nivDe(P)); return { d: 'pompes', n: nivDe(P), prevu: e.prevu, nom: `Semaine\u00a0${P.sem}, séance\u00a0${P.num}`, dit: nomF(P, e.S.foyer), respirer: () => respirer(), dure: minutes(e.S.minutes), pose: enBoucle(e.S.exos[0]), go: () => lancer(P, e.S) }; }
const ligneMarche = P => { if (!marcheUtile(P) || Pas.objectif()) return ''; const ok = P.marche.includes(M.jour()); return `<button class="rang marche ${ok ? 'ok' : ''}" id="mar" aria-pressed="${ok}"><span><b>Marcher 20 minutes</b><small>${ok ? 'Fait aujourd’hui' : 'À ton rythme. Touche quand c’est fait'}</small></span><i class="coche-r">${ok ? I.coche : ''}</i></button>`; };
const petiteMarche = P => { if (!P || !marcheUtile(P) || Pas.objectif()) return ''; const ok = P.marche.includes(M.jour()); return petite('mar', ok ? I.coche : 'pied', 'Marcher 20 min', ok ? 'Fait aujourd’hui' : 'Touche quand c’est fait', null, ok ? 'ok' : '', `aria-pressed="${ok}"`); };
export const cartesProg = () => { const P = actuel(), f = E().prog; return petite('pro', 'chemin', 'Mon programme', P ? `${E().progs.length ? `Bloc ${E().progs.length + 1}, semaine` : 'Semaine'} ${P.sem} sur 8, séance ${P.num}` : f?.fini ? 'Bloc suivant : plus dur' : 'Par blocs de 8 semaines', P ? (P.sem - 1) / 8 : null) + petiteMarche(P); };
export const bloc = () => { const P = actuel(); return `<section class="rangs">${rang()}${P ? ligneMarche(P) : ''}${Pas.rang()}</section>`; };
export const rang = (cl = null) => { const P = actuel(), f = E().prog; return `<button class="rang ${cl ?? (P ? '' : 'vif')}" id="pro"><span class="ic-c">${IR.chemin}</span><span><b>Mon programme</b><small>${P ? `Semaine ${P.sem} sur 8, séance ${P.num} sur ${P.rep.jours.length}` : f?.fini ? '8 semaines finies. Voir mon bilan' : '8 semaines faites pour toi, même en partant de zéro'}</small></span>${I.plus}</button>`; };
export const lienRang = () => { if ($('#pro')) $('#pro').onclick = () => ouvrir(); };
export function brancher(refaire) { lienRang(); Pas.brancher(refaire); if ($('#mar')) $('#mar').onclick = () => { const P = actuel(), j = M.jour(), ok = P.marche.includes(j), y = scrollY; P.marche = ok ? P.marche.filter(x => x !== j) : [...P.marche, j]; M.garder(); vib(25); refaire(); scrollTo(0, y); $('#mar')?.focus({ preventScroll: true }); }; }
export const ouvrir = () => actuel() ? monProgramme() : E().prog?.fini ? bilan() : commencer();
export function accueil() {
  const P = actuel(), SB = { d: E().courante }, k8 = P ? G.etape8(P.sem) : 0, LP = { src: imgLogo(LOGOS[k8]), nom: G.ETAPES8[k8], dit: P ? `Semaine ${P.sem} sur 8` : '8 semaines', go: () => ouvrir() }, scene = (m, reste, n, f, c) => { montrer('jour', `<div class="page maison" style="--c:${c}"><div class="scene0"><b class="derriere" aria-hidden="true">${P ? P.sem : 8}</b><div class="vie" id="z"></div><div class="barre0"><b class="titre">INCREVABLE</b>${boutonReglages}</div>${bouge(SB, { prog: LP })}${blocNow(m)}</div>${reste}${cartesAccueil({ avant: petite('dis', I.seance, 'Les disciplines', 'Pompes, squats, abdos…') + petite('d90', 'mur', 'Mon défi', 'Une case par jour, sans fin') })}</div>`, { onglet: 'jour' }); vivre($('#z'), n, f, '', { fps: 40, douce: true }); $('#dis').onclick = () => seances(); $('#d90').onclick = () => departDefi(); brancherCartes(() => accueil()); brancherBouge(SB, { prog: LP }); brancherNow(m); return true; };
  if (!P) { if (!E().essai || E().prog?.fini || Object.values(E().disc).some(d => d.niveau)) return false; return scene({ t: 'Ton programme', p: '8 semaines faites pour toi, même en partant de zéro', b: 'Faire mon programme', go: () => commencer() }, '', 2, enBoucle('marche')); }
  const e = etat(P), S = e.S, n = nivDe(P), titre = `Semaine\u00a0${P.sem}, séance\u00a0${P.num}`, msg = P.msg && !e.fait ? `<p class="carte mess">${P.msg}</p>` : '';
  const SS = { d: 'pompes', n, nom: `${titre}`, dit: nomF(P, S.foyer), dure: minutes(S.minutes), go: () => lancer(P, S), respirer: () => respirer() }, L = P.rep.gene.includes('a') ? 'aepaules' : 'epaules';
  if (e.mal && !e.fait) return scene({ t: 'Repose-toi aujourd’hui', p: repos().mal, b: 'Respirer 3 minutes', go: () => respirer() }, '', n, enBoucle('epaules'));
  const m = maintenant(SS, { sport: e.fait, repos: !e.prevu }); if (e.fait) m.autre = ['Voir mon programme', () => monProgramme()]; if (e.fait || !e.prevu) m.p = `Prochaine séance : ${jourDit(e.suite)}`;
  return scene(m, msg + (e.prevu && !e.fait && S.adouci ? `<p class="carte mess">${S.adouci}</p>` : ''), n, e.fait ? victoire : enBoucle(e.prevu ? S.exos[0] : L));
}

// ---------- « Mon programme » : le chemin de 8 semaines ----------
export function monProgramme() {
  const P = actuel(); if (!P) return ouvrir(); const e = etat(P), N = P.rep.jours.length, k = G.etape8(P.sem);
  const ligne = (s, n) => { const f = P.faits.findLast(x => x.s === s && x.n === n), ici = s === P.sem && n === P.num, S = f && !ici ? null : ici ? e.S : G.laSeance(P, s, n); return `<button class="rang ${ici ? 'ici' : ''}" data-s="${s}" data-n="${n}" ${f && !ici ? 'disabled' : ''}><span><b>Séance ${n} : ${nomF(P, S ? S.foyer : f.f)}</b><small>${f && !ici ? `Faite le ${dateFr(f.j, { day: 'numeric', month: 'long' })}, ${minutes(Math.max(1, Math.round(f.t / 60)))}` : `${ici ? maj(jourDit(e.suite)) + ', ' : ''}${minutes(S.minutes)}, ${S.exos.length} exercices`}</small></span>${f && !ici ? I.coche : I.plus}</button>`; };
  montrer('prog', `<div class="page">${retour('Aujourd’hui')}<h1>Mon programme</h1><p class="doux" style="margin-top:8px">${nomBut(P.rep.but)}</p>${P.msg ? `<p class="carte mess">${P.msg}</p>` : ''}${P.rep.sante ? '<p class="carte mess">Mobilité douce seulement. Demande l’avis de ton médecin.</p>' : ''}
  ${P.rep.but === 'perte' ? `<button class="rang vif" id="plan"><span><b>Mon plan</b><small>Séances, marche, calories et courbe</small></span>${I.plus}</button>` : ''}
  <ol class="chemin8">${G.ETAPES8.map((nom, i) => `<li class="${i < k ? 'fait' : i === k ? 'ici' : ''}"><img src="${imgLogo(LOGOS[i])}" width="720" height="720" alt="${i < k ? 'Logo gagné' : 'Logo à gagner'}"><div><h2>${nom}</h2>${[1, 2].map(x => { const s = i * 2 + x, fini = s < P.sem; return `<details class="cat" ${s === P.sem ? 'open' : ''}><summary>Semaine ${s}${fini ? `<em>${I.coche}</em>` : ''}</summary>${s <= P.sem + 1 || fini ? Array.from({ length: N }, (_, n) => ligne2(s, n + 1)).join('') : '<p class="doux" style="padding-bottom:14px">Elle se prépare selon tes réponses des semaines d’avant.</p>'}</details>`; }).join('')}</div></li>`).join('')}</ol>
  ${P.rep.but === 'muscle' ? '<p class="doux" style="margin-top:18px">Pour tes muscles, mange des protéines à chaque repas : œufs, poisson, viande, lentilles, yaourt.</p>' : ''}
  <div class="pile" style="margin-top:28px"><button class="btn second" id="rep">Changer mes réponses</button><button class="btn lien" id="fin">Arrêter ce programme</button></div><p class="doux centre" style="margin-top:14px">${MEDECIN}</p></div>`, { onglet: 'jour' });
  function ligne2(s, n) { const f = P.faits.some(x => x.s === s && x.n === n), passe = s < P.sem || s === P.sem && n < P.num; return passe && !f ? '' : ligne(s, n); }
  $('#r').onclick = () => chezMoi(); $$('[data-s]').forEach(b => b.onclick = () => detail(+b.dataset.s, +b.dataset.n)); if ($('#plan')) $('#plan').onclick = () => monPlan(); $('#rep').onclick = () => commencer(P.rep);
  $('#fin').onclick = () => { const d = boite('<div class="pile"><h2>Arrêter ce programme ?</h2><p>Tes séances faites, tes logos et le reste de l’appli sont gardés. Tu pourras refaire un programme quand tu veux.</p><button class="btn" data-non>Je continue</button><button class="btn second" id="oui">Arrêter le programme</button></div>'); d.querySelector('#oui').onclick = () => { d.close(); ranger(); M.garder(); chezMoi(); }; };
}
function detail(s, n) {
  const P = actuel(), e = etat(P), ici = s === P.sem && n === P.num, S = ici ? e.S : G.laSeance(P, s, n), parts = ['Échauffement', 'Exercices', 'Retour au calme'], vus = new Set();
  const L = parts.map((t, p) => { const X = S.items.filter(x => x.partie === p), T = [...new Set(X.map(x => x.c))]; return `<section><h2>${t}</h2>${T.map(c => { const m = X.filter(x => x.c === c); vus.add(c); return `<button class="rang exo" data-c="${c}" data-p="${p}">${vig(c)}<span><b>${DOUX[c].nom}</b><small>${m.length > 1 ? `${m.length} fois ` : ''}${m[0].s} secondes</small></span>${I.plus}</button>`; }).join('')}</section>`; }).join('');
  montrer('detail', `<div class="page">${retour('Mon programme')}<h1>Semaine ${s}, séance ${n}</h1><p style="margin-top:8px">${nomF(P, S.foyer)}, ${S.minutes} minutes</p>${S.adouci && ici ? `<p class="carte mess">${S.adouci}</p>` : ''}${L}<div class="pile" style="margin-top:28px">${ici ? `${e.fait ? '<p class="doux centre">Tu as déjà fait ta séance aujourd’hui. Repose-toi, elle t’attend.</p>' : '<button class="btn" id="go">Commencer</button>'}<button class="btn second" id="dep">Déplacer cette séance</button>` : '<p class="doux centre">Cette séance peut encore changer selon tes réponses.</p>'}</div></div>`);
  $('#r').onclick = () => monProgramme(); $$('[data-c]').forEach(b => b.onclick = () => exercice(b.dataset.c, () => detail(s, n), b.dataset.p === '1')); if ($('#go')) $('#go').onclick = () => lancer(P, S);
  if ($('#dep')) $('#dep').onclick = () => { const J = G.libres(P, e.suite, e.auj), d = boite(`<div class="pile"><h2>Déplacer à quel jour ?</h2><p class="doux">Prévue ${jourDit(e.suite)}.</p>${J.map(j => `<button class="btn second" data-j="${j}">${maj(jourDit(j))}</button>`).join('') || '<p>Aucun jour libre cette semaine.</p>'}<button class="btn lien" data-non>Annuler</button></div>`); d.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { G.deplacer(P, e.suite, b.dataset.j); M.garder(); d.close(); detail(s, n); info(`Séance déplacée : ${jourDit(b.dataset.j)}.`); }); };
}
function exercice(c, fin, change) {
  const P = actuel(), X = DOUX[c], orig = Object.keys(P.rempl).find(k => P.rempl[k] === c), R = change ? G.remplacants(P, orig || c).filter(x => x !== c) : [];
  montrer('exercice', `<div class="page plein">${retour('Séance')}<div class="vie heros demo" id="z"></div><h1>${X.nom}</h1><p class="doux" style="margin-top:6px">${X.muscles}</p><p style="margin-top:14px">${X.aide[0]}</p><p class="doux" style="margin-top:10px">À éviter : ${X.erreur[0].toLowerCase() + X.erreur.slice(1)}</p><div class="pile pousse">${R.length ? '<button class="btn second" id="re">Remplacer cet exercice</button>' : ''}${orig && change ? `<button class="btn lien" id="or">Remettre : ${DOUX[orig].nom.toLowerCase()}</button>` : ''}</div></div>`);
  vivre($('#z'), nivDe(P), enBoucle(c), `<img class="sec" src="${im(`prog/${c}.webp`)}" alt="">`); $('#r').onclick = fin; if ($('#or')) $('#or').onclick = () => { delete P.rempl[orig]; M.garder(); fin(); };
  if ($('#re')) $('#re').onclick = () => { const d = boite(`<div class="pile"><h2>Remplacer par…</h2><div class="rangs">${R.map(x => `<button class="rang exo" data-x="${x}">${vig(x)}<span><b>${DOUX[x].nom}</b><small>${DOUX[x].muscles}</small></span></button>`).join('')}</div><button class="btn lien" data-non>Annuler</button></div>`); d.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { P.rempl[orig || c] = b.dataset.x; M.garder(); d.close(); fin(); info(`${DOUX[b.dataset.x].nom} : c’est noté pour les prochaines séances aussi.`); }); };
}

// ---------- la séance, puis A6 : « C'était… » ----------
const lancer = (P, S) => garde([...new Set(S.items.map(x => x.c))], () => lancerSans(P, S));
function lancerSans(P, S) {
  Son.reveiller(); const n = nivDe(P), sq = enchainer(S.items, { niveau: n }); lancerSeance(ctxSeance, { sq, n, titre: `Semaine ${P.sem}, séance ${P.num}`, sous: `${nomF(P, S.foyer)}<br>${S.minutes} minutes`, image: imgLogo(LOGOS[G.etape8(P.sem)]),
    plusDoux: c => plusDoux(c, x => G.permis(P, x)), mal: c => { if (c && !P.exclus.includes(c)) { P.exclus.push(c); P.mal = c; M.garder(); } }, fini: (f, ok) => { if (!ok && f < 30) { info('Séance arrêtée. Elle reste à faire.'); return chezMoi(); } ressenti(P, S, f, ok, faitsDe(sq, f)); } });
}
function ressenti(P, S, sec, complet, mouv) {
  M.marquer(); const mal = P.mal; delete P.mal;
  montrer('ressenti', `<div class="page plein"><h1>C’était…</h1><div class="choix-p" style="margin-top:32px">${[[1, 'Trop facile'], [0, 'Bien'], [-1, 'Trop dur']].map(([v, t]) => `<button data-v="${v}"><b>${t}</b></button>`).join('')}</div>${mal ? `<p class="carte mess">« ${DOUX[mal].nom} » ne reviendra plus dans ton programme. Si la douleur reste, va voir un médecin.</p>` : ''}</div>`);
  $$('[data-v]').forEach(b => b.onclick = () => { const sem = P.sem, num = P.num, av = G.etape8(P.sem), msg = G.noter(P, { jour: M.jour(), avis: +b.dataset.v, complet, sec, S }); M.garder(); const gagne = P.fini ? 'solide' : G.etape8(P.sem) > av ? LOGOS[av] : null; resultat(P, S, { sem, num, msg, complet, sec, mouv, gagne }); });
}
function resultat(P, S, o) {
  const m = Math.floor(o.sec / 60), s = Math.round(o.sec % 60), dur = `${m}:${String(s).padStart(2, '0')}`; Son.accord(); if (o.gagne) vib([80, 60, 200]);
  montrer('resultat', `<div class="page plein centre">${o.gagne ? `<img class="logo-p" src="${imgLogo(o.gagne)}" width="720" height="720" alt=""><p class="or titre" style="font-weight:900;font-size:22px">Logo « ${G.ETAPES8[LOGOS.indexOf(o.gagne)]} » gagné</p>` : '<div class="vie heros" id="z" style="height:38dvh"></div>'}<h1>${o.complet ? 'C’est fait.' : 'Ce que tu as fait compte.'}</h1><div class="chiffres deux-c"><div><b>${dur}</b><span>d’exercice</span></div><div><b>${o.mouv.toLocaleString('fr-FR')}</b><span>mouvements au rythme de l’athlète</span></div></div>${gains([gainDefi(), gainSerie(), P.fini ? null : [IR.chemin, `Semaine ${P.sem} sur 8`, o.msg]])}<details class="autre"><summary>Autre chose</summary><button class="btn second" id="v">Ma vidéo</button><button class="btn second" id="pj">Partager ma journée</button></details><div class="pile pousse colle-b"><button class="btn" id="a">${P.fini ? 'Voir mon bilan' : 'Continuer'}</button></div></div>`); $('#pj').onclick = partagerJour;
  if ($('#z')) vivre($('#z'), nivDe(P), victoire, '', { douce: true }); $('#a').onclick = () => P.fini ? bilan(true) : chezMoi(); $('#v').onclick = () => maVideo(P, S, { ...o, dur });
}
export function bilan(premiere = false) {
  const P = E().prog, F = P.faits, t = Math.round(F.reduce((s, f) => s + f.t, 0) / 60), sem = Math.max(1, Math.ceil(M.joursEntre(P.debut, P.fini) / 7));
  if (premiere) { Son.effet('grave', 1.2); Son.accord(.2); }
  montrer('bilanp', `<div class="page plein centre"><img class="logo-p" src="${imgLogo('solide')}" width="720" height="720" alt="Logo Solide"><h1 class="or">Programme fini</h1><p style="margin-top:8px">Du ${dateFr(P.debut)} au ${dateFr(P.fini)}</p><div class="chiffres"><div><b>${F.length}</b><span>${F.length > 1 ? 'séances' : 'séance'}</span></div><div><b>${t}</b><span>minutes d’exercice</span></div>${P.marche.length ? `<div><b>${P.marche.length}</b><span>jours de marche</span></div>` : `<div><b>${sem}</b><span>semaines</span></div>`}</div><p style="margin-top:16px">Tu es parti de « ${G.ETAPES8[0]} ». Tu finis « ${G.ETAPES8[3]} ».</p><div class="pile pousse" style="padding-top:20px"><button class="btn" id="plus">Bloc suivant, un cran plus dur</button><button class="btn second" id="defi">${Q.courant() ? 'Je continue mon défi' : 'Je commence un défi sans fin'}</button><button class="btn lien" id="a">Retour à l’accueil</button></div></div>`);
  $('#plus').onclick = () => { const N = G.nouveau(P.rep, M.jour(), P); ranger(); E().prog = N; M.garder(); monProgramme(); info('Même programme, un cran plus haut.'); }; $('#defi').onclick = () => Q.courant() ? chezMoi() : departDefi(); $('#a').onclick = () => chezMoi();
}
// logos gagnés avec le programme, du premier pas à « Solide »
export function logos() { const T = [...E().progs, E().prog].filter(Boolean), haut = Math.max(0, ...T.map(P => P.fini ? 4 : G.etape8(P.sem))); return [['essai', 'Premier pas', !!E().essai], ...LOGOS.map((k, i) => [k, G.ETAPES8[i], i < haut])].map(([k, n, ok]) => ({ src: imgLogo(k), n, ok })); }

// ---------- A5 : « Mon plan », adultes qui veulent perdre du poids ----------
export function monPlan() {
  const P = actuel(); if (!P || P.rep.but !== 'perte' || !adulte()) return monProgramme(); const auj = M.jour(), R = E().profil, lundi = M.ajout(auj, -((new Date(auj + 'T12:00').getDay() + 6) % 7)), J = Array.from({ length: 7 }, (_, i) => M.ajout(lundi, i)), cal = E().reglages.calBut, pts = f => `<div class="sem7">${J.map((j, i) => `<span class="${f(j)}"><i></i>${'LMMJVSD'[i]}</span>`).join('')}</div>`, sf = J.filter(j => G.faitLe(P, j)).length, mf = J.filter(j => P.marche.includes(j)).length;
  montrer('plan', `<div class="page">${retour('Mon programme')}<h1>Mon plan</h1><section class="bloc"><h2>Mes séances</h2><p class="doux">${pl(sf, 'faite')} sur ${P.rep.jours.length} cette semaine</p>${pts(j => G.faitLe(P, j) ? 'ok' : j >= auj && G.prevu(P, j) ? 'prevu' : '')}</section>${marcheUtile(P) ? `<section class="bloc"><h2>Ma marche</h2><p class="doux">${pl(mf, 'jour')} cette semaine. Vise presque tous les jours.</p>${pts(j => P.marche.includes(j) ? 'ok' : '')}${ligneMarche(P) || Pas.rang()}</section>` : Pas.objectif() ? `<section class="bloc">${Pas.rang()}</section>` : ''}
  <section class="bloc"><h2>Mes calories du jour</h2>${cal ? `<p class="eau-n"><b>${cal.k.toLocaleString('fr-FR')}</b> kcal</p><p class="doux">Elles ne baissent jamais si tu rates une séance. Si tu as faim, mange.</p>` : '<p class="doux">Pas encore calculées.</p>'}<button class="btn second" id="nu" style="margin-top:14px">${cal ? 'Ouvrir Nutrition' : 'Les calculer'}</button></section>
  ${R.but === 'moins' && R.cib ? objectif(R, false) : `<section class="bloc"><h2>Mon poids cible</h2><p class="doux">Choisis « Perdre un peu de poids » et ton poids cible : tu verras la durée et la courbe.</p><button class="btn second" id="ci" style="margin-top:14px">Choisir mon poids cible</button></section>`}<p class="doux" style="margin-top:18px">Le sport aide, mais personne ne peut promettre un nombre de kilos. ${MEDECIN}</p></div>`);
  $('#r').onclick = () => monProgramme(); brancher(() => monPlan()); $('#nu').onclick = () => cal ? nutrition() : profil(0, { ...R }, () => monPlan()); if ($('#ci')) $('#ci').onclick = () => profil(6, { ...R, but: 'moins' }, () => monPlan()); if ($('#pes')) $('#pes').onclick = () => peser(() => monPlan());
}

// ---------- A8 : « Ma vidéo », 10 secondes en vertical, ou l'image ----------
const DUREE = 10, li = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
async function maVideo(P, S, o) {
  await lettres(); const cle = o.gagne || LOGOS[G.etape8(o.sem)], L = await img(imgLogo(cle)), X = S.exos.slice(0, 3), A = await athlete3D().catch(() => null), niv = nivDe(P), D = X.map(enBoucle), or = '#e03c00';
  const dessin = (x, t, bouge = true) => {   // 0 à 7 s : les exercices et le chrono ; ensuite le bilan et le logo
    const T = pinceau(x), k = li((t - 7) / .4), i = Math.min(X.length - 1, Math.floor(t / 7 * X.length)); fond(x, or, 860); disque(x, 920, 440, 1 - k);
    if (k < 1) { x.save(); x.globalAlpha = 1 - k; if (A && bouge) { A.rendre(D[i](t + .4).P, { dt: 1 / 30, expo: 1.1 }); x.drawImage(A.gl.domElement, 0, 380, 1080, 1080); } T(DOUX[X[i]].nom, 330, '800 92px Inter', ENCRE); const p = Math.min(1, t / 6.6), s = Math.round(o.sec * p); T(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, 1580, '800 170px Inter', or); T(`${Math.round(o.mouv * p).toLocaleString('fr-FR')} mouvements`, 1660, '800 54px Inter', ENCRE); x.restore(); }
    if (k > 0) { x.save(); x.globalAlpha = k; const s = 720 * (1.2 - .2 * k); rond(x, L, 540 - s / 2, 620 - s / 2, s, .5); T(o.gagne ? 'Logo gagné' : 'C’est fait.', 1150, '800 110px Inter', ENCRE); T(o.dur, 1370, '800 190px Inter', or); T(`${o.mouv.toLocaleString('fr-FR')} mouvements`, 1460, '800 58px Inter', ENCRE); T(`Semaine ${o.sem}, séance ${o.num}`, 1540, '600 44px Inter', DOUXC); x.restore(); }
    T('INCREVABLE', 1800, '800 84px Inter', 'or');
  };
  const image = async () => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; dessin(c.getContext('2d'), DUREE, false); return new Promise((ok, non) => c.toBlob(b => b ? ok(b) : non(Error('image')), 'image/png')); };
  partager({ image, film: A ? async av => { const q = A.q, v = A.vu; try { let coup = false; return await filmer({ duree: DUREE, avance: av, A, avant: a => { a.q = 1.5; a.taille(720, 720); a.niveau(niv); a.calme = true; }, image: (x, t) => { if (!coup && t > 7) { coup = true; Son.effet('grave', 1); Son.accord(.1); } dessin(x, t); } }); } finally { A.q = q; A.vu = v; A.calme = calme(); } } : null }, `Séance finie : ${o.dur}`);
}
