// L'accueil : ce qui a bougé depuis hier, une seule grande chose à faire maintenant, et l'image du jour à partager.
import { DISCIPLINES, NIVEAUX, ETAPES } from './niveaux.js';
import * as M from './memoire.js';
import * as Q from './defi90.js';
import * as Son from './son.js';
import { $, pl, logo, minus, caseHtml, imPaquet, vib, dateFr, souffle, IR } from './ui.js';
import { im } from './qui.js';
import { ENCRE, DOUX } from './themes.js';
import { img, lettres, pinceau, fond, rond, disque, perso } from './partage.js';
import { athlete3D } from './athlete.js';
import { partager, niveau, parcours } from './app.js';
import { defi } from './jour.js'; import { cartes, paquet } from './cartes.js'; import { sommeil } from './forme.js';
const E = () => M.etat, jours = (a, b) => M.joursEntre(a, b) - 1;
// ---------- depuis quand on n'est pas venu ----------
export function venue(auj = M.jour()) { let o = E().ouvert; if (o?.le !== auj) { o = E().ouvert = { le: auj, avant: o?.le || E().jours.filter(j => j < auj).at(-1) || null, vu: 0 }; M.garder(); } return { neuf: !o.vu, absent: o.avant ? jours(o.avant, auj) : 0 }; }
// sept jours sans sport ou plus : la première séance est la plus courte du niveau
export const repriseDouce = (auj = M.jour()) => { const d = E().jours.at(-1); return !!d && d < auj && jours(d, auj) >= 7; };
export const REVOIR = 'Content de te revoir. On reprend doucement.';
export const accueille = () => { const v = venue(); return v.absent >= 4 || repriseDouce() ? REVOIR : ''; };
// ---------- ce qui a bougé : la flamme, la case, le prochain logo ----------
const tuile = (id, ic, t, s, plus = '') => `<button class="bg ${plus}" id="bg-${id}"><span class="bg-i">${ic}</span><b>${t}</b><small>${s}</small></button>`;
export function bouge(S, { prog = null } = {}) {
  const auj = M.jour(), hier = M.ajout(auj, -1), g = Q.courant(), K = E().cartes, d = S.d, D = M.D(d), n = Math.min(10, Math.max(1, D.niveau)), e = Math.min(4, M.etapeDe(d, n)), T = [];
  if (g && Q.statut(g, auj) !== 'attente') {
    const F = Q.flamme(g, auj), H = Q.numero(g, hier) ? Q.flamme(g, hier).taille : 0, sem = F.semaines.findLast(s => s.etat !== 'avenir'), C = Q.etatCases(g, auj), h = C.find(c => c.j === hier), a = C.find(c => c.j === auj), pleines = Q.stats(g, auj).pleines;
    T.push(tuile('fl', '<span class="flam" id="fl" aria-hidden="true"></span>', `Flamme ${F.taille}`, F.taille > H ? '+1' : sem?.etat === 'cours' ? `${Math.min(sem.ok, sem.besoin)} j sur ${sem.besoin}` : 'sur 13', F.taille > H ? 'plus' : ''));
    T.push(tuile('ca', `<i class="case" style="${caseHtml(['pleine', 'or', 'commencee'].includes(a?.etat) ? a.etat : h && ['pleine', 'or'].includes(h.etat) ? h.etat : 'pleine', a?.i || 0)}"></i>`, pl(pleines, 'case'), a?.ok ? 'Remplie' : h && ['pleine', 'or'].includes(h.etat) ? '+1 hier' : 'pleines', a?.ok || h && ['pleine', 'or'].includes(h.etat) ? 'plus' : ''));
  } else {
    const s = M.serie(), c = Object.keys(K.a).length; if (s) T.push(tuile('se', IR.eclair, pl(s, 'jour'), 'd’affilée', E().jours.includes(hier) || E().jours.includes(auj) ? 'plus' : '')); if (c || K.paquets) T.push(tuile('ct', `<img src="${imPaquet()}" width="700" height="1018" alt="">`, pl(c, 'carte'), K.paquets ? `${pl(K.paquets, 'paquet')}` : 'sur 270', K.paquets ? 'plus' : ''));
  }
  T.push(prog && !D.niveau ? tuile('lo', `<img src="${prog.src}" width="720" height="720" alt="">`, prog.nom, prog.dit) : tuile('lo', `<img src="${logo(d, n)}" width="720" height="720" alt="">`, NIVEAUX[n - 1].nom, D.gagnes[n] ? 'Logo gagné' : `${Math.min(4, e + 1)} sur 4`, e ? 'plus' : ''));
  const { neuf } = venue(); if (neuf) { E().ouvert.vu = 1; M.garder(); }
  return `<div class="bouge n${T.length} ${neuf ? 'neuf' : ''}" role="group" aria-label="Ce qui a bougé">${T.join('')}</div>`;
}
export function brancherBouge(S, { prog = null } = {}) { const f = (id, g) => { const b = $('#bg-' + id); if (b) b.onclick = g; }; f('fl', () => defi()); f('ca', () => defi()); f('se', () => parcours(S.d)); f('ct', () => cartes()); f('lo', prog && !M.D(S.d).niveau ? prog.go : () => M.D(S.d).niveau ? niveau(S.d, Math.min(10, M.D(S.d).niveau)) : parcours(S.d)); }
// ---------- une seule chose à faire ----------
// après la séance, ou un jour de repos : la prochaine petite chose utile
function ensuite(nr) {
  if (E().cartes.paquets) return { t: 'Ton paquet t’attend', p: 'Tu l’as gagné. 3 cartes dedans.', b: 'Ouvrir mon paquet', go: () => paquet() };
  if (nr) return { t: `${pl(nr, 'règle')} à cocher`, p: 'Garde le doigt appuyé dessus.', b: 'Voir mes règles', go: () => $('#rg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) };
  if (!E().nuits[M.jour()]) return { t: 'Ta nuit', p: 'Note-la en 10 secondes.', b: 'Noter ma nuit', go: () => sommeil() };
  return null;
}
export function maintenant(S, { st = '', nr = 0, sport = false, repos = false, bout, reprendre } = {}) {
  if (st === 'bout') return { t: 'Tu es allé au bout.', p: 'Toutes tes cases sont passées.', b: 'Voir ma fin', go: bout };
  if (st === 'pause') return { t: 'En pause', p: 'Soigne-toi, ton défi t’attend.', b: 'Je reprends', go: reprendre };
  if (S.mal) return { t: 'Repose-toi aujourd’hui', p: S.mal, b: 'Respirer 3 minutes', go: S.go };
  if (!E().jours.length && !S.nom) return { t: `${DISCIPLINES[S.d].nom}, niveau ${S.n}`, p: 'Ta première séance est prête.', b: `Commencer, ${S.dure}`, go: S.go };
  const nom = S.nom || `${DISCIPLINES[S.d].nom}, niveau ${S.n}`, salut = accueille();
  if (sport) return { ...(ensuite(nr) || { t: 'Tout est fait.', p: 'Repose-toi. À demain.', b: 'Partager ma journée', go: partagerJour }), autre: [`Faire une autre séance, ${S.dure}`, S.go] };
  if (repos) return { ...(ensuite(nr) || { t: 'Repos aujourd’hui', p: 'Ton corps devient plus fort.', b: 'Respirer 3 minutes', go: S.respirer }), autre: [`Bouger quand même, ${S.dure}`, S.go], ...(salut ? { p: salut } : {}) };
  return { t: nom, p: salut || S.dit || NIVEAUX[S.n - 1].nom, b: `Commencer, ${S.dure}`, go: S.go };
}
export const blocNow = (m, h = 'h1') => `<div class="bas0 now"><small class="mnt">Maintenant</small><${h} class="t-now">${m.t}</${h}><p>${m.p}</p><button class="btn" id="go">${m.b}</button>${m.autre ? `<button class="btn lien" id="autre">${m.autre[0]}</button>` : ''}</div>`;
export const brancherNow = m => { $('#go').onclick = m.go; if (m.autre) $('#autre').onclick = m.autre[1]; };
// ---------- fin de séance : ce que j'ai gagné ----------
export const gains = L => `<ul class="gains">${L.filter(Boolean).map(([ic, t, s, x], i) => `<li style="--i:${i}"><span class="bg-i">${ic}</span><span><b>${t}</b><small>${s}</small>${x === undefined ? '' : `<i class="jauge" aria-hidden="true"><i style="width:${Math.round(x * 100)}%"></i></i>`}</span></li>`).join('')}</ul>`;
export const gainSerie = () => { const s = M.serie(); return s ? [IR.eclair, `${pl(s, 'jour')} d’affilée`, 'Repos prévus compris'] : null; };
export const gainDefi = () => { const g = Q.courant(), auj = M.jour(); if (!g || Q.statut(g, auj) !== 'cours' || !Q.reglesDuJour(g, auj).includes('seance')) return null; const r = Q.restantes(g, auj).length; return [`<i class="case" style="${caseHtml(r ? 'commencee' : 'pleine', 0)}"></i>`, r ? 'Ta séance est cochée' : 'Ta case est pleine', r ? `Encore ${pl(r, 'règle')} pour ta case` : `Jour ${Q.numero(g, auj)} tenu`]; };
export const gainLogo = (d, n) => { const e = Math.min(4, M.etapeDe(d, n)); return [`<img src="${logo(d, n)}" width="720" height="720" alt="">`, `Logo ${NIVEAUX[n - 1].nom}`, e === 4 ? 'Il est à toi' : `${pl(e, 'étape')} sur 4. ${e === 3 ? 'L’épreuve est ouverte' : `Ensuite : ${ETAPES[e].toLowerCase()}`}`, e / 4]; };
// ---------- l'image du jour : mon personnage et mon vrai chiffre ----------
function chiffre() {
  const auj = M.jour(), P = Object.entries(E().parJour[auj] || {}).sort((a, b) => b[1] - a[1])[0], g = Q.courant(), f = [E().prog, ...E().progs].flatMap(p => p?.faits || []).filter(x => x.j === auj).at(-1), der = E().sorties.filter(s => s.j === auj).at(-1);
  if (P) return { d: P[0], v: P[1].toLocaleString('fr-FR'), mot: P[0] === 'abdos' ? 'secondes de planche' : `${minus(P[0])} aujourd’hui` };
  if (f) return { v: String(Math.max(1, Math.round(f.t / 60))), mot: 'minutes d’exercice' }; if (der) return { v: (der.m / 1000).toFixed(1).replace('.', ','), mot: 'km aujourd’hui' };
  const pas = E().pas[auj]; if (pas) return { v: pas.toLocaleString('fr-FR'), mot: 'pas aujourd’hui' }; if (g && Q.numero(g, auj)) return { v: String(Q.numero(g, auj)), mot: g.sansFin ? 'jours de défi' : `jours sur ${g.duree}` };
  const s = M.serie(); return s ? { v: String(s), mot: s > 1 ? 'jours d’affilée' : 'jour d’affilée' } : { v: String(M.nbLogos()), mot: 'logos gagnés' };
}
async function afficheJour() {
  await lettres(); const o = chiffre(), d = o.d || E().courante, c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), T = pinceau(x), auj = M.jour(), n = Math.min(10, Math.max(1, M.D(d).niveau)), L = await img(logo(d, n)).catch(() => null); fond(x, '', 1000); disque(x, 1010, 460);
  T(dateFr(auj, { weekday: 'long', day: 'numeric', month: 'long' }), 190, '800 46px Inter', DOUX); T(o.v, 460, '800 300px Inter', 'or', 960); T(o.mot, 548, '800 66px Inter', ENCRE);
  const A = await athlete3D().catch(() => null); if (A) { const q = A.q, w = A.w, h = A.h, v = A.vu; A.q = 1; A.taille(1080, 900); A.niveau(n); A.rendre({ ...souffle(d)(.6).P, eff: 1 }, { dt: 0, expo: 1.05 }); perso(x, A, 0, 600, 1080, 900); A.q = q; if (w) A.taille(w, h); A.vu = v && null; } else x.drawImage(await img(im('disciplines/debout.webp')), 330, 620, 480, 560);
  const s = M.serie(), mot = [s ? `${pl(s, 'jour')} d’affilée` : '', `${pl(M.nbLogos(), 'logo')} sur 50`].filter(Boolean).join('   ·   '); if (L) rond(x, L, 455, 1500, 170, .24); T(mot, 1730, '800 46px Inter', ENCRE); T('INCREVABLE', 1840, '800 84px Inter', 'or');
  return new Promise((ok, non) => c.toBlob(b => b ? ok(b) : non(Error('image')), 'image/png'));
}
export const partagerJour = () => { Son.reveiller(); vib(20); partager({ image: afficheJour }, 'Ma journée sur Increvable'); };
