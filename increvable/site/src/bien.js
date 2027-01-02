// Le bien-être, sans écran : humeur, douleurs, étirements, bilan de la semaine. Tout vient de ce que la personne note, et reste dans son téléphone.
import * as M from './memoire.js';
import * as S from './sante.js';
import { DOUX } from './mouvements.js';
import { CLES } from './niveaux.js';
const E = () => M.etat;
// ---------- humeur : un seul bouton par jour ----------
export const HUMEURS = [['Bien', '#b7cbb5'], ['Moyen', '#e2d3a4'], ['Stressé', '#dcb09a'], ['Fatigué', '#b9c3d1']];
export const humeur = (j = M.jour()) => E().humeurs[j];
export function noterHumeur(h, j = M.jour()) { if (E().humeurs[j] === h) delete E().humeurs[j]; else E().humeurs[j] = h; M.garder(); return E().humeurs[j]; }
export const jours = (n, auj = M.jour()) => Array.from({ length: n }, (_, i) => M.ajout(auj, i - n + 1));
const aBouge = j => E().jours.includes(j) || E().sorties.some(s => s.j === j);
// se sent-on mieux après une bonne nuit, ou un jour de sport ? Rien n'est dit avant 7 jours notés, dont 3 de chaque côté
export function lien(quoi, auj = M.jour()) {
  const L = jours(60, auj).filter(j => humeur(j) !== undefined && (quoi !== 'nuit' || S.nuitDe(j))), oui = j => quoi === 'nuit' ? S.dormi(S.nuitDe(j)) >= S.besoinNuit()[0] : aBouge(j), A = L.filter(oui), B = L.filter(j => !oui(j)), bien = X => X.filter(j => humeur(j) === 0).length;
  if (L.length < 7 || A.length < 3 || B.length < 3) return null; const a = bien(A), b = bien(B), e = a / A.length - b / B.length; return { a, na: A.length, b, nb: B.length, sens: e >= .2 ? 1 : e <= -.2 ? -1 : 0 };
}
export const lourd = (auj = M.jour()) => jours(7, auj).filter(j => humeur(j) >= 2).length >= 4;   // 4 jours stressés ou fatigués sur 7
// ---------- « J'ai mal quelque part » : ce que chaque zone met en pause ----------
// d : disciplines ; g : familles d'exercices du programme ; n : gêne ; x : exercices en plus ; c : course et marche rapide
const HAUT = ['pousse', 'tire', 'dips'], BAS = ['bas', 'souffle'];
export const ZONES = {
  cou: { nom: 'Cou', dit: 'au cou', d: ['tractions', 'abdos', 'dips'], g: ['tire', 'dips', 'gainage'], x: ['pont', 'cercles', 'boxe', 'aboxe'] },
  epaule: { nom: 'Épaule', dit: 'à l’épaule', d: ['pompes', 'tractions', 'dips'], g: [...HAUT, 'gainage'], n: 'e', x: ['boxe', 'aboxe', 'ecart', 'epoitrine'] },
  poitrine: { nom: 'Poitrine', dit: 'à la poitrine', d: ['pompes', 'dips'], g: ['pousse', 'dips'], x: ['epoitrine', 'ouvre', 'aouvre'] },
  coude: { nom: 'Coude', dit: 'au coude', d: ['pompes', 'tractions', 'dips'], g: HAUT, x: ['boxe', 'aboxe', 'presse', 'planche', 'ggenoux'] },
  poignet: { nom: 'Poignet ou main', dit: 'au poignet', d: ['pompes', 'tractions', 'dips'], g: HAUT, n: 'p', x: ['grimpeur'] },
  ventre: { nom: 'Ventre', dit: 'au ventre', d: ['pompes', 'tractions', 'abdos'], g: ['gainage', 'tire'], x: ['grimpeur', 'pompe', 'plente', 'pgenoux', 'chat'] },
  dos: { nom: 'Dos', dit: 'au dos', d: CLES, g: [...HAUT, ...BAS, 'gainage'], n: 'd', x: ['chat', 'edos', 'aedos'], c: 1 },
  hanche: { nom: 'Hanche', dit: 'à la hanche', d: ['squats', 'abdos'], g: BAS, x: ['hanches', 'ecuisse', 'releve', 'jambes'], c: 1 },
  cuisse: { nom: 'Cuisse', dit: 'à la cuisse', d: ['squats'], g: BAS, x: ['ecuisse', 'ajambee', 'jambes'], c: 1 },
  genou: { nom: 'Genou', dit: 'au genou', d: ['squats'], g: BAS, n: 'g', x: ['ecuisse'], c: 1 },
  cheville: { nom: 'Mollet ou cheville', dit: 'à la cheville ou au mollet', d: ['squats'], g: BAS, x: ['emollet', 'ajambee'], c: 1 },
};
export const maux = () => E().maux.filter(m => !m.fin), jourMal = (m, auj = M.jour()) => Math.max(1, M.joursEntre(m.d, auj)), aVoir = m => m.f === 2 || jourMal(m) >= 7;
export const bloque = d => maux().some(m => d === 'course' ? ZONES[m.z].c : ZONES[m.z].d.includes(d)), exoBloque = c => maux().some(m => { const Z = ZONES[m.z], X = DOUX[c]; return Z.g.includes(X.g) || Z.x.includes(c) || !!Z.n && X.non.includes(Z.n); });
export const exclus = () => maux().length ? Object.keys(DOUX).filter(exoBloque) : [];
export function noterMal(z, f, depuis = 0, auj = M.jour()) { const L = maux(), d = M.ajout(auj, -depuis), m = L.find(x => x.z === z); if (m) { m.f = f; if (d < m.d) m.d = d; } else E().maux.push({ z, f, d, fin: null }); E().maux = E().maux.slice(-60); M.garder(); }
export function finMal(m, auj = M.jour()) { m.fin = auj; M.garder(); }
export const ditMaux = (L = maux()) => 'Mal ' + L.map(m => ZONES[m.z].dit).join(', ').replace(/, ([^,]*)$/, ' et $1');
// la discipline à faire à la place, ou rien si tout est en pause
export const autre = () => { const L = ['squats', 'abdos', 'pompes', 'dips', 'tractions'].filter(d => M.possible(d) && !bloque(d)); return L.find(d => M.D(d).niveau) || L.find(d => !['dips', 'tractions'].includes(d)) || null; };
// ---------- étirements guidés ----------
export const SUITES = {
  matin: { nom: 'Le matin', dit: 'Réveiller le corps, tout en douceur', s: 33, L: ['epaules', 'cercles', 'ouvre', 'hanches', 'chat', 'eepaule', 'emollet', 'ecuisse'] },
  soir: { nom: 'Le soir', dit: 'Relâcher avant de dormir', s: 45, L: ['epaules', 'epoitrine', 'eepaule', 'emollet', 'chat', 'edos'] },
  apres: { nom: 'Après une séance', dit: 'Les muscles qui viennent de travailler', s: 45, L: ['ecuisse', 'emollet', 'epoitrine', 'eepaule', 'hanches', 'edos'] },
  dos: { nom: 'Dos et posture', dit: '3 petits exercices sur ta chaise', s: 40, L: ['aepaules', 'aouvre', 'aedos'] },
};
export const PAUSE = 4, suite = k => SUITES[k].L.filter(c => !exoBloque(c)), dureeSuite = k => { const n = suite(k).length; return n * SUITES[k].s + n * PAUSE; };
export function etire(k, auj = M.jour()) { const L = E().etires[auj] ??= []; if (!L.includes(k)) L.push(k); M.garder(); }
// ---------- le bilan des 7 derniers jours ----------
export function semaine(auj = M.jour()) {
  const J = jours(7, auj), N = J.map(j => S.dormi(S.nuitDe(j))).filter(Boolean), B = J.map(j => E().boire[j] || 0), but = E().reglages.eauBut, H = J.map(j => humeur(j)), F = J.map(j => E().fruits[j] || 0);
  return { J, nuits: N.length, dormi: N.length ? Math.round(N.reduce((a, b) => a + b, 0) / N.length) : 0, sport: J.filter(aBouge).length, eauNotes: B.filter(Boolean).length, eauOk: B.filter(b => b >= but).length, H, humeurs: H.filter(h => h !== undefined).length, bien: H.filter(h => h === 0).length, fruitsNotes: F.filter(Boolean).length, fruits: F.reduce((a, b) => a + b, 0), etires: J.filter(j => E().etires[j]?.length).length, ecran: E().reglages.ecranBut ? J.filter(j => E().ecran[j]).length : null };
}
// un seul conseil : le plus important d'abord. [texte, où aller, bouton]
export function conseil(auj = M.jour()) {
  const w = semaine(auj), m = maux().find(aVoir), a = S.besoinNuit()[0];
  if (m) return [`Tu as mal ${ZONES[m.z].dit}${jourMal(m, auj) >= 7 ? ` depuis ${jourMal(m, auj)} jours` : ', et c’est fort'}. Montre-le à un médecin cette semaine.`, 'maux', 'Voir'];
  if (lourd(auj)) return ['Plusieurs jours lourds cette semaine. Parles-en à quelqu’un en qui tu as confiance. Ça aide vraiment.', 'calme', 'Souffler 3 minutes'];
  if (w.nuits + w.humeurs + w.eauNotes + w.sport === 0) return ['Commence par une seule chose : note ta nuit demain matin.', 'nuit', 'Mon sommeil'];
  if (w.nuits >= 3 && w.dormi < a - 20) return [`Couche-toi 20 minutes plus tôt cette semaine. Tu dors ${S.dureeDite(w.dormi)}, on conseille au moins ${a / 60} heures à ton âge.`, 'nuit', 'Mon sommeil'];
  if (w.sport === 0) return ['Bouge une fois cette semaine, même 5 minutes. C’est le premier pas qui compte.', 'seance', 'Choisir une séance'];
  if (w.eauNotes >= 3 && w.eauOk < 3) return ['Pose une bouteille d’eau près de toi dès le matin. Une gorgée à la fois.', 'eau', 'Mon eau'];
  if (w.sport >= 6) return ['Tu as bougé presque tous les jours. Garde un jour de repos : c’est là que le corps récupère.', 'etirer', 'M’étirer'];
  if (w.nuits < 3) return ['Note tes nuits quelques jours : ton bilan deviendra plus juste.', 'nuit', 'Mon sommeil'];
  if (w.fruitsNotes >= 3 && w.fruits / w.fruitsNotes < 4) return ['Ajoute un fruit au goûter cette semaine. Un seul, c’est déjà bien.', 'eau', 'Ma nutrition'];
  if (!w.etires) return ['Tout va bien. Pour changer, essaie 5 minutes d’étirements un soir.', 'etirer', 'M’étirer']; return ['Ta semaine est équilibrée. Continue comme ça, sans en faire plus.', '', ''];
}
