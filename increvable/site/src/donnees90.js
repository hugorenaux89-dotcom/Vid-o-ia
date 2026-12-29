// Le défi 90 jours : règles, programmes, phrases et cartes. Que des données, aucun calcul de date.
import { DISCIPLINES, CLES, NIVEAUX } from './niveaux.js';
// ---------- règles ----------
// ic : nom du dessin ; auto : se coche toute seule ; note : demande une phrase ; but : nombre réglable
export const REGLES = {
  seance: { nom: 'Ma séance, ou mon repos prévu', court: 'Séance', ic: 'eclair', auto: 1 }, eau: { nom: 'L’eau d’abord', dit: 'Ta boisson principale', ic: 'goutte' }, fast: { nom: 'Pas de fast food', ic: 'burger' }, table: { nom: 'Pas de téléphone à table', ic: 'tel' },
  dehors: { nom: '20 minutes dehors', ic: 'soleil' }, bouger: { nom: 'Bouger', dit: 'Marche, vélo ou course', ic: 'route' }, pas: { nom: 'pas', ic: 'pied', but: 10000 }, sommeil: { nom: '7 à 9 heures de sommeil', ic: 'lune' }, merci: { nom: 'Une bonne chose de ma journée', dit: 'En une phrase', ic: 'plume', note: 1 },
  lire: { nom: 'Lire', ic: 'livre' }, etirer: { nom: 'Étirements', ic: 'etire' }, alcool: { nom: 'Pas d’alcool', ic: 'verre' }, tabac: { nom: 'Pas de tabac', ic: 'fumee' }, ranger: { nom: 'Ranger', ic: 'boite' }, cours: { nom: 'Travailler mes cours', ic: 'crayon' }, coucher: { nom: 'Me coucher à l’heure', ic: 'reveil' },
  reseaux: { nom: 'Limiter les réseaux', ic: 'sablier' }, mediter: { nom: 'Méditer', ic: 'calme' }, appeler: { nom: 'Appeler un proche', ic: 'voix' }, sucre: { nom: 'Boisson sans sucre', ic: 'goutte' }, cuisine: { nom: 'Préparer mon repas', ic: 'marmite' },
};
export const NEUF = ['seance', 'eau', 'fast', 'table', 'dehors', 'bouger', 'pas', 'sommeil', 'merci'];
export const COULEURS = ['#ffbe4d', '#ff7a35', '#ff5145', '#e9dccb', '#b7a48f', '#c98bff'], ICONES = ['eclair', 'coeur', 'livre', 'crayon', 'route', 'plume', 'marmite', 'soleil', 'calme', 'note', 'boite', 'reveil'];
// ---------- programmes ----------
// sport : jours de sport par semaine conseillés (0 = dimanche) ; ordre : disciplines qui tournent
export const PROGRAMMES = [
  { id: 'complet', nom: 'Increvable complet', duree: 90, dit: 'Les 9 règles, tous les jours', regles: NEUF, sport: [1, 2, 4, 6] },
  { id: 'premier', nom: 'Premier pas', duree: 30, dit: '3 règles, très facile', regles: ['seance', 'eau', 'dehors'], sport: [1, 4], ordre: ['squats', 'pompes', 'abdos'] },
  { id: 'sansmat', nom: 'Sans matériel', duree: 60, dit: 'Pompes, squats et abdos', regles: ['seance', 'eau', 'bouger', 'etirer', 'sommeil'], sport: [1, 2, 4, 6], ordre: ['pompes', 'squats', 'abdos'] },
  { id: 'tractions', nom: 'Spécial tractions', duree: 60, dit: 'Une séance sur deux à la barre', regles: ['seance', 'etirer', 'eau', 'sommeil'], sport: [1, 2, 4, 6], ordre: ['tractions', 'squats', 'tractions', 'abdos'], materiel: 'barre' },
  { id: 'abdos', nom: 'Abdos', duree: 30, dit: 'Une séance sur deux pour le ventre', regles: ['seance', 'eau', 'bouger', 'etirer'], sport: [1, 2, 4, 6], ordre: ['abdos', 'squats', 'abdos', 'pompes'] },
  { id: 'sommeil', nom: 'Bon sommeil', duree: 30, dit: 'Mieux dormir, sans forcer', regles: ['sommeil', 'coucher', 'reseaux', 'dehors', 'lire'], sport: [2, 5] },
  { id: 'etudiant', nom: 'Étudiant', duree: 60, dit: 'Les cours, le sport, le calme', regles: ['cours', 'seance', 'reseaux', 'dehors', 'sommeil'], sport: [1, 3, 6] },
  { id: 'retour', nom: 'Retour en forme', duree: 30, dit: 'Pour reprendre en douceur', regles: ['seance', 'bouger', 'etirer', 'eau', 'sommeil'], sport: [2, 4, 6], ordre: ['squats', 'abdos', 'pompes'] },
];
export const ETAPES90 = [7, 30, 60, 90];
// ---------- une phrase par jour ----------
export const PHRASES = `Une case. Rien de plus.|Le plus dur, c’est de lancer.|Personne ne le fera pour toi.|Petit effort, grande suite.|Tu n’attends plus. Tu commences.|La pierre ne bouge pas. Toi, si.|Aujourd’hui compte autant qu’hier.|Fais-le avant d’y penser.|La braise tient sous la cendre.|Une minute dure vaut mieux qu’une heure rêvée.
Reviens. C’est tout le secret.|Tu n’as pas à être prêt.|Le feu se nourrit chaque jour.|Moins de mots, une séance.|Tu te bats contre hier, pas contre les autres.|Même lent, tu avances.|Tiens encore un peu.|La fatigue passe. La case reste.|Ton corps apprend. Laisse-lui du temps.|Le repos fait partie du travail.
Rien d’extraordinaire. Juste régulier.|Un mois se gagne un jour à la fois.|Ne cherche pas l’envie. Commence.|L’acier se fait au feu.|Tu sais déjà quoi faire.|Fais simple. Fais-le bien.|Ce que tu répètes te construit.|La forme d’abord, le nombre ensuite.|Un jour raté n’efface rien.|Trente jours de braises. Souffle dessus.
Tu as déjà fait plus dur.|Descends. Remonte. Recommence.|Le bruit s’arrête quand tu commences.|Garde ta parole, même petite.|Tu tiens la barre, pas l’inverse.|Respire. Puis pousse.|La montagne se monte par le bas.|Un pas compte. Même aujourd’hui.|Sois fier du travail, pas du miroir.|La patience aussi est un muscle.
Ne brûle pas tout le premier jour.|Reste calme, reste dur.|Ta place est au milieu du feu.|C’est normal que ça tire.|Arrête si ça fait mal. Reviens demain.|Tu poses une pierre de plus.|La moitié, c’est déjà loin du départ.|Personne ne voit. Toi, tu sais.|Les jours gris comptent double.|Range ton excuse. Prends ta minute.
Le rythme te porte.|Encore là. C’est ça, la force.|Tu ne repars pas de zéro.|Fais la prochaine. Pas les cent prochaines.|La lave avance sans se presser.|Un bon sommeil vaut une bonne séance.|Tu deviens ce que tu refais.|Tremble, mais tiens.|Bois. Dors. Pousse.|Soixante jours. Écoute ton souffle.
Le doute parle fort. Bouge quand même.|Ton toi du premier jour serait fier.|Il reste moins que ce que tu as fait.|La fin se prépare maintenant.|Ne change rien. Continue.|Chaque case tient les autres.|Le mur monte.|Ralentis si tu veux. N’abandonne pas.|Le feu ne demande pas la permission.|Tu as le droit d’être fatigué.
Reste humble, reste chaud.|Tu fais partie de ceux qui finissent.|La dernière est souvent la meilleure.|Personne ne t’a rien donné.|Le métal prend sa forme.|Fais-en une habitude, pas un exploit.|Regarde ton mur. C’est toi.|Garde de la force pour demain.|L’or, c’est de la pierre qui a tenu.|Dix jours. Ne regarde pas en bas.
Presque. Alors encore.|Ton souffle, ton rythme, ta règle.|Tu ne négocies plus.|Le bout est là. Marche.|Rappelle-toi le premier jour.|Tu n’as plus rien à prouver. Finis.|Reste simple, reste droit.|Trois cases. Ta signature t’attend.|Demain, tu y es.|C’est aujourd’hui.`.split(/[|\n]/);
// ---------- cartes ----------
export const RARETES = [
  { nom: 'Pierre', coul: '#a9a39a', chance: 50, poudre: 2, prix: 4, niveau: 1 }, { nom: 'Acier', coul: '#9accff', chance: 26, poudre: 4, prix: 8, niveau: 4 }, { nom: 'Feu', coul: '#ff8a2e', chance: 14, poudre: 8, prix: 16, niveau: 8 },
  { nom: 'Lave', coul: '#ff5320', chance: 6, poudre: 16, prix: 32, niveau: 9 }, { nom: 'Or', coul: '#ffbe4d', chance: 3, poudre: 30, prix: 60, niveau: 10 }, { nom: 'Légende', coul: '#fff0c4', chance: 1, poudre: 50, prix: 100, niveau: 10 },
];
// d, c : mouvement montré ; q : moment du mouvement (0 à 1) ; n : matière ; az : angle
export const LEGENDES = [
  { nom: 'Le premier souffle', d: 'pompes', c: 'h', q: .5, n: 1, az: 24, dit: 'Tout part d’une seule pompe.' }, { nom: 'Le tonnerre', d: 'pompes', c: 'C', q: .6, n: 9, az: -22, dit: 'Les mains quittent le sol. Le sol s’en souvient.' }, { nom: 'La barre sacrée', d: 'tractions', c: 'L', q: .5, n: 10, az: 180, dit: 'Le menton passe. Rien d’autre ne compte.' },
  { nom: 'L’envol', d: 'squats', c: 'J', q: .64, n: 8, az: 16, dit: 'Plus tu descends, plus tu montes.' }, { nom: 'Le pont de lave', d: 'abdos', c: 'P', q: .5, n: 9, az: -26, dit: 'Une planche. Le monde peut passer dessus.' }, { nom: 'La forge', d: 'dips', c: 'b', q: .5, n: 9, az: 20, dit: 'C’est en bas que l’acier se plie.' },
  { nom: 'Le gardien', d: 'squats', c: 'b', q: .5, n: 7, az: -30, dit: 'Il ne bouge pas. Il t’attend.' }, { nom: 'Le vide', d: 'tractions', c: 'M', q: .5, n: 4, az: 150, dit: 'À mi-chemin, tout le monde veut lâcher.' }, { nom: 'La comète', d: 'abdos', c: 'C', q: .5, n: 10, az: 12, dit: 'Tendue comme un arc, brûlante comme une étoile.' }, { nom: 'L’Increvable', d: 'debout', c: '', q: 0, n: 10, az: 0, dit: 'Celui qui est revenu tous les jours.' },
];
export const CARTES = []; const ajout = c => { c.no = CARTES.length + 1; CARTES.push(c); };
for (const d of CLES) for (const [c, m] of Object.entries(DISCIPLINES[d].mouvements)) if (c !== '_') for (let r = 0; r < 5; r++) ajout({ id: `m-${d}-${c}-${r}`, genre: 'm', d, c, r, nom: m.nom.replace(' !', ''), sous: DISCIPLINES[d].nom, muscles: m.muscles, conseil: m.aide[r % 2], img: `cartes/${d}-${c.charCodeAt(0)}.webp` });
for (const d of CLES) for (let n = 1; n <= 10; n++) ajout({ id: `n-${d}-${n}`, genre: 'n', d, n, r: Math.floor((n - 1) / 2), nom: NIVEAUX[n - 1].nom, sous: `${DISCIPLINES[d].nom}, niveau ${n}`, muscles: DISCIPLINES[d].slogan, conseil: NIVEAUX[n - 1].phrase, img: `logos/${d}-${n}.webp` });
LEGENDES.forEach((l, i) => ajout({ id: `l-${i + 1}`, genre: 'l', d: 'legendes', i, r: 5, nom: l.nom, sous: 'Légende', muscles: l.d === 'debout' ? 'Tout le corps' : DISCIPLINES[l.d].mouvements[l.c].muscles, conseil: l.dit, img: `cartes/legende-${i + 1}.webp` }));
export const CARTE = Object.fromEntries(CARTES.map(c => [c.id, c]));
// ---------- vérification de ce qui est gardé dans le téléphone ----------
const dat = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) ? s : null, ent = (x, a, b) => Math.min(b, Math.max(a, Math.round(Number(x)) || 0)), mot = (s, n) => typeof s === 'string' ? s.slice(0, n) : '', cles = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.keys(o) : [];
export function grandPropre(o) {
  if (!o || typeof o !== 'object' || !dat(o.depart) || !/^[a-z0-9]{4,20}$/.test(o.id)) return null; const perso = (Array.isArray(o.perso) ? o.perso : []).filter(p => /^p[a-z0-9]{1,12}$/.test(p?.id)).slice(0, 24).map(p => ({ id: p.id, nom: mot(p.nom, 40) || 'Ma règle', ic: ICONES.includes(p.ic) ? p.ic : 'eclair', coul: COULEURS.includes(p.coul) ? p.coul : COULEURS[0], jours: (Array.isArray(p.jours) ? p.jours : []).filter(x => Number.isInteger(x) && x >= 0 && x < 7), ...(p.vieille ? { vieille: 1 } : {}) }));
  const connue = k => REGLES[k] || perso.some(p => p.id === k), g = { id: o.id, prog: PROGRAMMES.some(p => p.id === o.prog) ? o.prog : 'perso', nom: mot(o.nom, 40) || 'Mon défi', duree: [30, 60, 90].includes(o.duree) ? o.duree : 90, depart: o.depart, regles: [...new Set((Array.isArray(o.regles) ? o.regles : []).filter(connue))].slice(0, 24), perso, pas: ent(o.pas || 10000, 500, 50000), faits: {}, plein: {}, notes: {}, pauses: [], signature: [], etapes: {}, fini: dat(o.fini), vuFin: !!o.vuFin, sansFin: dat(o.sansFin), gelVu: ent(o.gelVu, 0, 9999), froidVu: ent(o.froidVu, 0, 9999), cree: dat(o.cree) || o.depart };
  if (!g.regles.length) g.regles = ['seance']; for (const j of cles(o.faits).filter(dat)) { const f = {}; for (const k of cles(o.faits[j])) if (connue(k) && o.faits[j][k]) f[k] = 1; g.faits[j] = f; } for (const j of cles(o.plein).filter(dat)) if (o.plein[j]) g.plein[j] = 1; for (const j of cles(o.notes).filter(dat)) g.notes[j] = mot(o.notes[j], 160);
  if (Array.isArray(o.pauses)) g.pauses = o.pauses.filter(p => Array.isArray(p) && dat(p[0]) && (p[1] === null || dat(p[1]) && p[1] >= p[0])).slice(-200).map(p => [p[0], p[1]]); if (Array.isArray(o.signature)) g.signature = o.signature.slice(0, 40).filter(Array.isArray).map(t => t.slice(0, 600).map(x => ent(x, 0, 1000))); for (const n of ETAPES90) if (dat(o.etapes?.[n])) g.etapes[n] = o.etapes[n]; return g;
}
export function cartesPropre(o) { const e = { a: {}, poudre: 0, paquets: 3, ouverts: 0, recus: {}, offert: 1 }; if (!o || typeof o !== 'object') return e; for (const k of cles(o.a)) if (CARTE[k]) { const n = ent(o.a[k], 0, 9999); if (n) e.a[k] = n; } e.poudre = ent(o.poudre, 0, 1e6); e.paquets = ent(o.paquets ?? 3, 0, 9999); e.ouverts = ent(o.ouverts, 0, 1e6); for (const k of cles(o.recus)) if (/^[a-z0-9-]{2,40}$/.test(k)) e.recus[k] = 1; return e; }
