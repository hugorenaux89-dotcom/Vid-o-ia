// L'accueil : ce qui a bougé depuis hier, une seule grande chose à faire maintenant, et l'image du jour à partager.
import { DISCIPLINES, NIVEAUX, ETAPES } from './niveaux.js';
import * as M from './memoire.js';
import * as Q from './defi90.js'; import * as S from './sante.js'; import * as D from './defis.js';
import * as Son from './son.js';
import { $, pl, logo, heros, minus, caseHtml, imPaquet, vib, dateFr, IR } from './ui.js'; import { enAction } from './vues.js';
import { ENCRE, DOUX } from './themes.js';
import { img, lettres, pinceau, fond, rond, disque, perso } from './partage.js';
import { athlete3D } from './athlete.js';
import { partager } from './app.js';
import { paquet } from './cartes.js'; import { sommeil } from './forme.js';
const E = () => M.etat, jours = (a, b) => M.joursEntre(a, b) - 1;
// ---------- depuis quand on n'est pas venu ----------
export function venue(auj = M.jour()) { let o = E().ouvert; if (o?.le !== auj) { o = E().ouvert = { le: auj, avant: o?.le || E().jours.filter(j => j < auj).at(-1) || null, vu: 0 }; M.garder(); } return { neuf: !o.vu, absent: o.avant ? jours(o.avant, auj) : 0 }; }
// sept jours sans sport ou plus : la première séance est la plus courte du niveau
export const repriseDouce = (auj = M.jour()) => { const d = E().jours.at(-1); return !!d && d < auj && jours(d, auj) >= 7; };
export const REVOIR = 'Content de te revoir. On reprend doucement.';
export const accueille = () => { const v = venue(); return v.absent >= 4 || repriseDouce() ? REVOIR : ''; };
// ---------- où en est le long défi, et les cartes ----------
export const ditDefi = (g = Q.courant(), auj = M.jour()) => !g ? 'Une case par jour' : Q.statut(g, auj) === 'attente' ? `Départ le ${dateFr(g.depart, { day: 'numeric', month: 'long' })}` : `Jour ${Q.numero(g, auj)}${g.sansFin ? '' : ` sur ${g.duree}`}`, ditCartes = () => { const K = E().cartes; return K.paquets ? `${pl(K.paquets, 'paquet')} à ouvrir` : `${Object.keys(K.a).length} sur 270`; };
// ---------- une seule chose à faire ----------
// après la séance, ou un jour de repos : la prochaine petite chose utile
function ensuite(nr) {
  if (E().cartes.paquets) return { t: 'Ton paquet t’attend', p: 'Tu l’as gagné. 3 cartes dedans.', b: 'Ouvrir mon paquet', go: () => paquet(), img: imPaquet() };
  if (nr) return { t: `${pl(nr, 'règle')} à cocher`, p: 'Garde le doigt appuyé dessus.', b: 'Voir mes règles', go: () => $('#rg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) };
  if (!E().nuits[M.jour()]) return { t: 'Ta nuit', p: 'Note-la en 10 secondes.', b: 'Noter ma nuit', go: () => sommeil(), ph: 'etoiles' };
  return null;
}
const enMots = s => s.replace(/[ \u00a0]s$/, ' secondes').replace(/[ \u00a0]min$/, ' minutes');
export function maintenant(S, { st = '', nr = 0, sport = false, repos = false, bout, reprendre } = {}) {
  if (st === 'bout') return { t: 'Tu es allé au bout.', p: 'Toutes tes cases sont passées.', b: 'Voir ma fin', go: bout };
  if (st === 'pause') return { t: 'En pause', p: 'Soigne-toi, ton défi t’attend.', b: 'Je reprends', go: reprendre, ph: 'etoiles' };
  if (S.mal) return { t: 'Repose-toi aujourd’hui', p: S.mal, b: 'Respirer 3 minutes', go: S.go, ph: 'etoiles' };
  const dur = enMots(S.dure), nom = S.nom || DISCIPLINES[S.d].nom; if (!E().jours.length && !S.nom) return { t: nom, p: `Ta première séance, ${dur}`, b: 'Commencer', go: S.go };
  const salut = accueille();
  if (sport) return { ...(ensuite(nr) || { t: 'Tout est fait.', p: 'Repose-toi. À demain.', b: 'Partager ma journée', go: partagerJour }), autre: [`Faire une autre séance, ${dur}`, S.go] };
  if (repos) return { ...(ensuite(nr) || { t: 'Repos aujourd’hui', p: 'Ton corps devient plus fort.', b: 'Respirer 3 minutes', go: S.respirer, ph: 'etoiles' }), autre: [`Bouger quand même, ${dur}`, S.go], ...(salut ? { p: salut } : {}) };
  return { t: nom, p: salut || (S.dit ? `${S.dit}, ${dur}` : `Aujourd’hui, niveau ${S.n}, ${dur}`), b: 'Commencer', go: S.go };
}
// ---------- fin de séance : ce que j'ai gagné ----------
export const gains = L => `<ul class="gains">${L.filter(Boolean).map(([ic, t, s, x], i) => `<li style="--i:${i}"><span class="bg-i">${ic}</span><span><b>${t}</b><small>${s}</small>${x === undefined ? '' : `<i class="jauge" aria-hidden="true"><i style="width:${Math.round(x * 100)}%"></i></i>`}</span></li>`).join('')}</ul>`;
export const gainSerie = () => { const s = M.serie(); return s ? [IR.eclair, `${pl(s, 'jour')} d’affilée`, 'Repos prévus compris'] : null; };
export const gainDefi = () => { const g = Q.courant(), auj = M.jour(); if (!g || Q.statut(g, auj) !== 'cours' || !Q.reglesDuJour(g, auj).includes('seance')) return null; const r = Q.restantes(g, auj).length; return [`<i class="case" style="${caseHtml(r ? 'commencee' : 'pleine', 0)}"></i>`, r ? 'Ta séance est cochée' : 'Ta case est pleine', r ? `Encore ${pl(r, 'règle')} pour ta case` : `Jour ${Q.numero(g, auj)} tenu`]; };
export const gainJour = () => { const J = D.defiJour(); return [IR.cadeau, `Défi du jour, ${J.ici} sur 7`, J.ici === 7 ? 'Un paquet de cartes t’attend' : 'Un paquet de cartes au bout', J.ici / 7]; };
export const gainLogo = (d, n) => { const e = Math.min(4, M.etapeDe(d, n)); return [`<img src="${logo(d, n)}" width="720" height="720" alt="">`, `Logo ${NIVEAUX[n - 1].nom}`, e === 4 ? 'Il est à toi' : `${pl(e, 'étape')} sur 4. ${e === 3 ? 'L’épreuve est ouverte' : `Ensuite : ${ETAPES[e].toLowerCase()}`}`, e / 4]; };
// ---------- l'image du jour : mon personnage et mon vrai chiffre ----------
function chiffre() {
  const auj = M.jour(), P = Object.entries(E().parJour[auj] || {}).sort((a, b) => b[1] - a[1])[0], g = Q.courant(), f = [E().prog, ...E().progs].flatMap(p => p?.faits || []).filter(x => x.j === auj).at(-1), der = E().sorties.filter(s => s.j === auj).at(-1);
  if (P) return { d: P[0], v: P[1].toLocaleString('fr-FR'), mot: P[0] === 'abdos' ? 'secondes de planche' : `${minus(P[0])} aujourd’hui` };
  if (f) return { v: String(Math.max(1, Math.round(f.t / 60))), mot: 'minutes d’exercice' }; if (der) { const [v, u] = S.mesure(der); return { v, mot: u === 'min' ? 'minutes de sport' : u ? `${u} aujourd’hui` : 'de sport aujourd’hui' }; }
  const pas = E().pas[auj]; if (pas) return { v: pas.toLocaleString('fr-FR'), mot: 'pas aujourd’hui' }; if (g && Q.numero(g, auj)) return { v: String(Q.numero(g, auj)), mot: g.sansFin ? 'jours de défi' : `jours sur ${g.duree}` };
  const s = M.serie(); return s ? { v: String(s), mot: s > 1 ? 'jours d’affilée' : 'jour d’affilée' } : { v: String(M.nbLogos()), mot: 'logos gagnés' };
}
async function afficheJour() {
  await lettres(); const o = chiffre(), d = o.d || E().courante, c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), T = pinceau(x), auj = M.jour(), n = Math.min(10, Math.max(1, M.D(d).niveau)), L = await img(logo(d, n)).catch(() => null); fond(x); disque(x, 1010, 430);
  T(dateFr(auj, { weekday: 'long', day: 'numeric', month: 'long' }), 190, '700 46px Texte', DOUX); T(o.v, 460, '700 300px Texte', 'or', 960); T(o.mot, 548, '700 66px Texte', ENCRE);
  const A = await athlete3D().catch(() => null); if (A) { const q = A.q, w = A.w, h = A.h, v = A.vu; A.q = 1; A.taille(1080, 720); A.niveau(n); const v0 = enAction(d)(0); A.rendre(v0.P, { ...v0, dt: 0 }); perso(x, A, 0, 650, 1080, 720); A.q = q; if (w) A.taille(w, h); A.vu = v && null; } else x.drawImage(await img(heros(d)), 0, 650, 1080, 720);
  const s = M.serie(), mot = [s ? `${pl(s, 'jour')} d’affilée` : '', `${pl(M.nbLogos(), 'logo')} sur 50`].filter(Boolean).join('   ·   '); if (L) rond(x, L, 455, 1500, 170, .24); T(mot, 1730, '700 46px Texte', ENCRE); T('Ravigo', 1840, '700 84px Texte', 'or');
  return new Promise((ok, non) => c.toBlob(b => b ? ok(b) : non(Error('image')), 'image/png'));
}
export const partagerJour = () => { Son.reveiller(); vib(20); partager({ image: afficheJour }, 'Ma journée sur Ravigo'); };
