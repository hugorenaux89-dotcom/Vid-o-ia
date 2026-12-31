// Les pas du jour : un objectif choisi par la personne, un nombre noté à la main. Un site ne peut pas lire les pas du téléphone.
import * as M from './memoire.js';
import { $, $$, I, IR, rangIc, boite, info, montrer, retour, vib, bruit } from './ui.js';
const E = () => M.etat, nb = n => n.toLocaleString('fr-FR'), MIN = 1000, MAX = 50000;
export const objectif = () => E().reglages.pasBut || 0, jamaisDemande = () => E().reglages.pasBut === null, faits = (j = M.jour()) => E().pas[j] || 0;
export const TITRE = 'Ton objectif de pas par jour ?', CHOIX = [[4000, '4 000 pas', 'Pour commencer'], [6000, '6 000 pas', 'Un peu plus loin'], [8000, '8 000 pas', 'Une bonne habitude'], [10000, '10 000 pas', 'Tu marches déjà beaucoup'], [0, 'Pas d’objectif', 'Tu pourras en mettre un plus tard']];
// 5 jours à l'objectif dans la même semaine : un paquet de cartes, une seule fois. Rien ne s'achète, rien ne se vend
export const lundi = (j = M.jour()) => M.ajout(j, -((M.semaine(j) + 6) % 7)), TENUS = 5, tenus = (j = M.jour()) => objectif() ? Array.from({ length: 7 }, (_, i) => M.ajout(lundi(j), i)).filter(x => faits(x) >= objectif()).length : 0;
function paquet(j) { const K = E().cartes, c = `pas-${lundi(j)}`; if (tenus(j) < TENUS || K.recus[c]) return false; K.recus[c] = 1; K.paquets++; return true; }
let quand = () => {}; export const surPas = f => { quand = f; };   // jour.js coche la règle du défi
export function choisir(n) { E().reglages.pasBut = n; suivre(); M.garder(); }
// objectif atteint : le jour compte aussi comme jour de marche du programme
function suivre(j = M.jour()) { const P = E().prog; if (!P || P.fini || !objectif() || !faits(j)) return; const ok = faits(j) >= objectif(), a = P.marche.includes(j); if (ok && !a) P.marche.push(j); else if (!ok && a) P.marche = P.marche.filter(x => x !== j); }
function noter(n) { const j = M.jour(), av = faits(j), b = objectif(); if (n) E().pas[j] = n; else delete E().pas[j]; suivre(j); const cadeau = paquet(j); M.garder(); if (b && av < b && n >= b) { vib([40, 50, 120]); bruit('metal', .4); const t = tenus(j); info(cadeau ? '5 jours tenus cette semaine. Tu gagnes un paquet de cartes.' : t < TENUS ? `Objectif atteint. ${t} sur ${TENUS} cette semaine.` : 'Objectif de pas atteint. Bravo.'); } else vib(20); quand(n); }
// la question, seule : pour ceux qui ont déjà répondu aux autres, ou à la fin des questions du programme
export function demander(fin, { avant = null, entete = '' } = {}) {
  montrer('question', `<div class="page plein">${entete || retour(avant ? 'Retour' : 'Plus tard')}<h1>${TITRE}</h1><div class="choix-p">${CHOIX.map(([v, n, d], i) => `<button data-i="${i}" aria-pressed="${E().reglages.pasBut === v}"><b>${n}</b><small>${d}</small></button>`).join('')}</div><p class="doux pousse" style="padding-top:20px">Tu pourras le changer quand tu veux.</p></div>`);
  $('#r').onclick = avant || (() => { choisir(0); fin(); }); $$('[data-i]').forEach(b => b.onclick = () => { choisir(CHOIX[b.dataset.i][0]); fin(); });
}
export const rang = () => { const b = objectif(), n = faits(); return b ? `<button class="rang pas-j ${n >= b ? 'ok' : ''}" id="pasj"><span class="ic-c">${IR.pied}</span><span><b>Mes pas</b><small>${n ? `${nb(n)} sur ${nb(b)}` : `Objectif : ${nb(b)}. Touche pour noter`}</small><i class="jauge" aria-hidden="true"><i style="width:${Math.min(100, 100 * n / b).toFixed(1)}%"></i></i></span>${n >= b ? I.coche : I.plus}</button>` : ''; };
// la ligne de « Santé » : choisir un objectif la première fois, puis noter ses pas
export const ligne = () => jamaisDemande() ? rangIc('pasj', 'pied', 'Mes pas', 'Choisis ton objectif') : rang();
export function brancher(refaire) { const b = $('#pasj'); if (b) b.onclick = () => jamaisDemande() ? demander(refaire, { avant: refaire }) : ouvrir(() => { const y = scrollY; refaire(); scrollTo(0, y); $('#pasj')?.focus({ preventScroll: true }); }); }
const lire = e => { const s = e.value.replace(/[\s.,]/g, ''); return /^\d{1,6}$/.test(s) ? +s : s ? -1 : 0; };
export function ouvrir(fin) {
  const n = faits(), d = boite(`<div class="pile"><h2>Mes pas aujourd’hui</h2><label class="nombre-p"><input id="np" type="text" inputmode="numeric" maxlength="7" autocomplete="off" aria-label="Nombre de pas aujourd’hui" value="${n || ''}" placeholder="0"><span>pas</span></label><p class="er-n" role="alert"></p><button class="btn" id="ok">Garder</button>${objectif() ? `<div class="pas-s" role="img" aria-label="${tenus()} jours tenus sur ${TENUS} cette semaine">${Array.from({ length: TENUS }, (_, i) => `<i class="${i < tenus() ? 'ok' : ''}"></i>`).join('')}</div><p class="centre"><b>${tenus() < TENUS ? `Tiens ${TENUS} jours dans la semaine : un paquet de cartes` : 'Paquet de la semaine gagné'}</b></p>` : ''}<p class="doux">Recopie le nombre de ton téléphone ou de ta montre. Un site ne peut pas le lire tout seul.</p><button class="btn second" id="ob">Changer mon objectif</button><button class="btn lien" data-non>Annuler</button></div>`), e = d.querySelector('#np');
  d.querySelector('#ok').onclick = () => { const v = lire(e); if (v < 0 || v > 100000) { d.querySelector('.er-n').textContent = 'Écris un nombre entre 0 et 100 000.'; return; } d.close(); noter(v); fin(); }; e.onkeydown = x => { if (x.key === 'Enter') d.querySelector('#ok').click(); }; d.querySelector('#ob').onclick = () => regler(fin);
}
export function regler(fin) {
  let v = objectif() || 8000; const d = boite(`<div class="pile"><h2>Mon objectif de pas</h2><div class="combien petit-c"><button type="button" data-p="-500" aria-label="500 de moins">−</button><output id="pv">${nb(v)}</output><button type="button" data-p="500" aria-label="500 de plus">+</button></div><button class="btn" id="ok">Garder</button><button class="btn second" id="sans">Pas d’objectif</button><button class="btn lien" data-non>Annuler</button></div>`);
  d.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { v = Math.min(MAX, Math.max(MIN, v + +b.dataset.p)); d.querySelector('#pv').textContent = nb(v); }); d.querySelector('#ok').onclick = () => { choisir(v); d.close(); fin(); }; d.querySelector('#sans').onclick = () => { choisir(0); d.close(); fin(); };
}
