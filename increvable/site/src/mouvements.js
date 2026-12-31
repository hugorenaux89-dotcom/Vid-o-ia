// Tous les exercices du programme, du plus facile au plus dur, et pour qui ils sont interdits.
// g : famille ; non : gênes qui l'excluent (g genoux, d dos, e épaules, p poignets, s essoufflement) ; mat : matériel ; sait : ce qu'il faut déjà savoir faire
const X = (nom, g, d, pose, cycle, muscles, f, aide, erreur, o = {}) => ({ nom, g, d, pose, cycle, muscles, f, aide, erreur, genre: 'temps', ...o });
const PO = { pectoraux: 1, triceps: .8, epaules: .5 }, CU = { cuisses: 1, fessiers: .8 }, DO = { dos: 1, biceps: .7, avantbras: .4 }, VE = { ventre: 1, cotes: .5 }, SO = { cuisses: .7, mollets: .5, ventre: .4 };
export const DOUX = {
  // pompes
  pmur: X('Pompes au mur', 'pousse', 'doux', 'pmur', 3, 'Pectoraux, triceps', PO, 'Corps droit, approche la poitrine du mur, puis repousse.', 'Fesses en arrière.', { non: 'p', mat: 'mur' }),
  ptable: X('Pompes sur une table', 'pousse', 'doux', 'ptable', 3, 'Pectoraux, triceps', PO, 'Mains sur une table qui ne bouge pas. Descends la poitrine vers le bord.', 'Une table légère ou qui glisse.', { non: 'p', mat: 'table' }),
  pgenoux: X('Pompes à genoux', 'pousse', 'doux', 'pgenoux', 3, 'Pectoraux, triceps', PO, 'Genoux au sol, corps droit des genoux aux épaules.', 'Creuser le dos.', { non: 'pg' }),
  plente: X('Descente lente', 'pousse', 'pompes', '', 5, 'Pectoraux, triceps', PO, 'Descends en 3 secondes, pose les genoux, puis remonte.', 'Se laisser tomber.', { non: 'p', neg: 1, sait: ['pompes', 1] }),
  pompe: X('Pompes', 'pousse', 'pompes', '', 2.8, 'Pectoraux, triceps', PO, 'Corps droit comme une planche. Poitrine près du sol.', 'Fesses en l’air.', { non: 'p', sait: ['pompes', 1] }),
  // jambes
  schaise: X('Assis, debout', 'bas', 'doux', 'chaise', 3.4, 'Cuisses, fesses', CU, 'Touche la chaise sans t’écrouler, puis relève-toi.', 'Se laisser tomber sur la chaise.', { mat: 'chaise' }),
  sappui: X('Squats avec appui', 'bas', 'doux', 'appui', 3.2, 'Cuisses, fesses', CU, 'Tiens le dossier d’une chaise lourde. Fesses en arrière.', 'Tirer sur la chaise.', { non: 'g', mat: 'chaise' }),
  spetit: X('Petits squats', 'bas', 'squats', '', 2.8, 'Cuisses, fesses', CU, 'Descends à moitié seulement. Talons au sol.', 'Genoux qui rentrent.', { amp: .48 }),
  squat: X('Squats', 'bas', 'squats', '', 2.8, 'Cuisses, fesses', CU, 'Fesses en arrière, talons au sol, dos droit.', 'Genoux qui rentrent.', { non: 'g', sait: ['squats', 1] }),
  slent: X('Squats lents', 'bas', 'squats', '', 5, 'Cuisses, fesses', CU, 'Descends en 3 secondes, puis remonte.', 'Aller trop vite.', { non: 'g', neg: 1, sait: ['squats', 1] }),
  fente: X('Fentes', 'bas', 'squats', '', 3, 'Cuisses, fesses', CU, 'Un grand pas, descends droit. Change de jambe.', 'Genou qui part sur le côté.', { non: 'g', fente: 1, amp: .85, sait: ['squats', 2] }),
  pont: X('Pont', 'bas', 'doux', 'pont', 3, 'Fesses, dos', { fessiers: 1, dos: .5, cuisses: .4 }, 'Sur le dos, monte les fesses et serre-les en haut.', 'Pousser avec la nuque.', { sol: 1 }),
  pointe: X('Pointe des pieds', 'bas', 'debout', 'chevilles', 1.8, 'Mollets', { mollets: 1 }, 'Monte sur la pointe des pieds, redescends doucement.', 'Rebondir.', { leger: 1 }),
  // tirer
  telast: X('Tirage élastique', 'tire', 'doux', 'tirage', 2.8, 'Dos, biceps', DO, 'Accroche bien l’élastique. Tire les coudes en arrière.', 'Un élastique mal accroché.', { mat: 'elastique' }),
  tsuspendu: X('Suspendu', 'tire', 'tractions', '', 0, 'Dos, prise des mains', { avantbras: 1, dos: .6 }, 'Tiens la barre, bras tendus. Pose les pieds dès que tu veux.', 'Lâcher d’un coup.', { non: 'e', mat: 'barre', max: 25 }),
  tlente: X('Descente lente à la barre', 'tire', 'tractions', '', 7, 'Dos, biceps', DO, 'Monte avec une chaise, puis descends en 4 secondes.', 'Se laisser tomber.', { non: 'e', mat: 'barre', neg: 1, amp: 1, max: 30, dit: 'Descente lente', sait: ['tractions', 0] }),
  traction: X('Tractions', 'tire', 'tractions', '', 4.2, 'Dos, biceps', DO, 'Tire les coudes vers le bas, menton au-dessus de la barre.', 'Se balancer.', { non: 'e', mat: 'barre', amp: 1, max: 30, sait: ['tractions', 1] }),
  // ventre
  gmur: X('Planche au mur', 'gainage', 'doux', 'gmur', 0, 'Ventre', VE, 'Avant-bras sur le mur, corps droit, ventre serré.', 'Dos creusé.', { mat: 'mur' }),
  ggenoux: X('Planche à genoux', 'gainage', 'doux', 'ggenoux', 0, 'Ventre', VE, 'Avant-bras et genoux au sol, corps droit.', 'Fesses en l’air.', { non: 'g', sol: 1 }),
  planche: X('Planche', 'gainage', 'abdos', 'planche', 0, 'Ventre', VE, 'Avant-bras au sol, corps droit, ventre serré.', 'Dos creusé.', { non: 'd', sol: 1, sait: ['gainage', 1] }),
  releve: X('Relevé', 'gainage', 'abdos', 'releve', 2.6, 'Haut du ventre', VE, 'Décolle les épaules du sol. Souffle en montant.', 'Tirer sur la nuque.', { non: 'd', sol: 1, sait: ['gainage', 2] }),
  jambes: X('Jambes levées', 'gainage', 'abdos', 'jambes', 3.2, 'Bas du ventre', VE, 'Bas du dos collé au sol. Descends lentement.', 'Dos qui se creuse.', { non: 'd', sol: 1, sait: ['gainage', 2] }),
  oiseau: X('Bras et jambe opposés', 'gainage', 'doux', 'oiseau', 3.4, 'Dos, ventre', { dos: .8, ventre: .7, fessiers: .6 }, 'À quatre pattes, tends un bras et la jambe opposée.', 'Se tordre.', { non: 'pg', sol: 1, alt: 1, leger: 1 }),
  // dips
  dpres: X('Dips, pieds près', 'dips', 'dips', '', 3, 'Triceps', { triceps: 1, pectoraux: .5 }, 'Chaise calée contre un mur. Plie un peu les coudes.', 'Une chaise qui glisse.', { non: 'ep', mat: 'chaise', amp: .55, p: { chaise: 1, pres: 1 }, sait: ['pompes', 1] }),
  dloin: X('Dips, pieds loin', 'dips', 'dips', '', 3, 'Triceps', { triceps: 1, pectoraux: .5 }, 'Chaise calée contre un mur. Jambes tendues.', 'Descendre trop bas.', { non: 'ep', mat: 'chaise', amp: .85, p: { chaise: 1 }, sait: ['pompes', 1] }),
  dbarres: X('Dips', 'dips', 'dips', '', 3, 'Triceps, pectoraux', { triceps: 1, pectoraux: .7 }, 'Descends jusqu’aux coudes à angle droit.', 'Descendre trop bas.', { non: 'ep', mat: 'barres', amp: .95, dit: 'Descends', sait: ['pompes', 2] }),
  // souffle, debout
  marche: X('Marche sur place', 'souffle', 'doux', 'marche', .75, 'Tout le corps, souffle', SO, 'Marche sur place en balançant les bras.', 'Retenir son souffle.', { alt: 1, p: { amp: .4 }, leger: 1 }),
  genoux: X('Montées de genoux', 'souffle', 'doux', 'marche', 1.05, 'Cuisses, ventre, souffle', SO, 'Monte les genoux un par un, sans sauter.', 'Se pencher en arrière.', { alt: 1, p: { amp: 1 } }),
  talons: X('Talons-fesses', 'souffle', 'doux', 'talons', .95, 'Arrière des cuisses, souffle', { cuisses: .7, fessiers: .6, mollets: .4 }, 'Ramène un talon vers les fesses, puis l’autre.', 'Se pencher en avant.', { non: 'g', alt: 1 }),
  cote: X('Pas de côté', 'souffle', 'doux', 'cote', 1.3, 'Cuisses, souffle', SO, 'Un pas de côté, reviens, puis de l’autre côté.', 'Croiser les pieds.', { alt: 1 }),
  boxe: X('Boxe', 'souffle', 'doux', 'boxe', .8, 'Épaules, bras, souffle', { epaules: .9, triceps: .6, cotes: .6 }, 'Un poing après l’autre, à hauteur d’épaule.', 'Tendre le coude d’un coup.', { alt: 1 }),
  ecart: X('Sauts écartés', 'souffle', 'doux', 'ecart', 1.2, 'Tout le corps, souffle', { ...SO, epaules: .7 }, 'Saute en écartant bras et jambes. Atterris doucement.', 'Atterrir jambes raides.', { non: 'ges', saut: 1 }),
  grimpeur: X('Grimpeur', 'souffle', 'abdos', 'grimpeur', 1.1, 'Ventre, souffle', VE, 'En position de pompe, un genou après l’autre.', 'Fesses qui montent.', { non: 'gpds', sait: ['gainage', 2], sol: 1 }),
  // assis
  amarche: X('Marche assise', 'souffle', 'doux', 'agenou', .8, 'Cuisses, souffle', SO, 'Assis bien droit, lève un pied après l’autre.', 'S’avachir sur le dossier.', { assis: 1, alt: 1, p: { amp: .45 }, leger: 1 }),
  agenou: X('Genoux levés, assis', 'bas', 'doux', 'agenou', 1.7, 'Cuisses, ventre', { cuisses: .9, ventre: .6 }, 'Lève un genou, repose, puis l’autre.', 'Se pencher en arrière.', { assis: 1, alt: 1 }),
  ajambe: X('Jambe tendue, assis', 'bas', 'doux', 'ajambe', 2.6, 'Cuisses', { cuisses: 1 }, 'Tends une jambe, tiens un instant, puis l’autre.', 'Aller trop vite.', { assis: 1, alt: 1 }),
  atalons: X('Talons levés, assis', 'bas', 'doux', 'atalons', 1.8, 'Mollets', { mollets: 1 }, 'Lève les deux talons, puis repose-les.', 'Rebondir.', { assis: 1, alt: 1, leger: 1 }),
  aboxe: X('Boxe assise', 'souffle', 'doux', 'boxe', .85, 'Épaules, bras, souffle', { epaules: .9, triceps: .6, cotes: .6 }, 'Un poing après l’autre, dos droit.', 'Tendre le coude d’un coup.', { assis: 1, alt: 1, p: { siege: 1 } }),
  apresse: X('Bras vers le haut, assis', 'pousse', 'doux', 'presse', 2.8, 'Épaules, triceps', { epaules: 1, triceps: .6 }, 'Pousse les mains vers le plafond, puis redescends.', 'Creuser le dos.', { assis: 1, non: 'e', p: { siege: 1 } }),
  aouvre: X('Bras ouverts, assis', 'mob', 'doux', 'ouvre', 3.6, 'Poitrine, dos', { pectoraux: .6, dos: .6 }, 'Ouvre grand les bras, puis ramène-les devant toi.', 'Forcer en arrière.', { assis: 1, p: { siege: 1 }, leger: 1 }),
  aepaules: X('Épaules haut et bas, assis', 'mob', 'doux', 'hausse', 2.4, 'Épaules, nuque', { epaules: .6, dos: .5 }, 'Monte les épaules, puis relâche.', 'Aller trop vite.', { assis: 1, p: { siege: 1 }, leger: 1, dit: 'Épaules haut et bas' }),
  // mobilité
  cercles: X('Cercles des bras', 'mob', 'debout', 'cercles', 2.6, 'Épaules', { epaules: .8 }, 'Fais de grands cercles avec les bras.', 'Aller trop vite.', { non: 'e', leger: 1 }),
  epaules: X('Épaules haut et bas', 'mob', 'debout', 'epaules', 2, 'Épaules, nuque', { epaules: .6, dos: .5 }, 'Monte les épaules, puis relâche.', 'Aller trop vite.', { leger: 1 }),
  hanches: X('Hanches', 'mob', 'debout', 'hanches', 2.6, 'Hanches', { fessiers: .6 }, 'Fais tourner les hanches, doucement.', 'Aller trop vite.', { leger: 1 }),
  chat: X('Dos rond, dos plat', 'mob', 'abdos', 'chat', 3.4, 'Dos', { dos: .7, ventre: .5 }, 'À quatre pattes, arrondis le dos, puis remets-le plat.', 'Forcer.', { non: 'pg', sol: 1, leger: 1 }),
  ouvre: X('Ouvre la poitrine', 'mob', 'doux', 'ouvre', 3.6, 'Poitrine, dos', { pectoraux: .6, dos: .6 }, 'Ouvre grand les bras, puis ramène-les devant toi.', 'Forcer en arrière.', { leger: 1 }),
  presse: X('Bras vers le haut', 'mob', 'doux', 'presse', 3, 'Épaules', { epaules: .9 }, 'Monte les mains vers le plafond, puis redescends.', 'Creuser le dos.', { non: 'e', leger: 1 }),
  // étirements
  ecuisse: X('Étire les cuisses', 'etire', 'doux', 'ecuisse', 10, 'Cuisses', { cuisses: .7 }, 'Une main au mur, l’autre tient le pied. Change de jambe.', 'Tirer fort sur le pied.', { non: 'g', tient: 1 }),
  emollet: X('Étire les mollets', 'etire', 'doux', 'emollet', 10, 'Mollets', { mollets: .8 }, 'Mains au mur, une jambe tendue derrière, talon au sol.', 'Décoller le talon.', { non: 'p', tient: 1 }),
  edos: X('Étire le dos', 'etire', 'doux', 'edos', 6, 'Dos', { dos: .7 }, 'À genoux, fesses vers les talons, bras loin devant.', 'Forcer.', { non: 'g', sol: 1 }),
  eepaule: X('Étire les épaules', 'etire', 'doux', 'eepaule', 10, 'Épaules', { epaules: .7 }, 'Ramène un bras tendu devant toi avec l’autre. Change de bras.', 'Monter l’épaule.', { non: 'e', tient: 1 }),
  epoitrine: X('Étire la poitrine', 'etire', 'doux', 'epoitrine', 8, 'Poitrine', { pectoraux: .7 }, 'Mains derrière le dos, ouvre la poitrine et respire.', 'Creuser le bas du dos.', { non: 'e', tient: 1, seul: 1 }),
  aedos: X('Étire le dos, assis', 'etire', 'doux', 'edos', 7, 'Dos', { dos: .7 }, 'Penche-toi doucement, les mains vers les pieds.', 'Descendre d’un coup.', { assis: 1, p: { siege: 1 }, dit: 'Étire le dos' }),
  aeepaule: X('Étire les épaules, assis', 'etire', 'doux', 'eepaule', 10, 'Épaules', { epaules: .7 }, 'Ramène un bras tendu devant toi avec l’autre. Change de bras.', 'Monter l’épaule.', { assis: 1, non: 'e', tient: 1, p: { siege: 1 }, dit: 'Étire les épaules' }),
  ajambee: X('Étire la jambe, assis', 'etire', 'doux', 'ajambe', 10, 'Arrière de la jambe', { mollets: .7, cuisses: .3 }, 'Une jambe tendue, pointe de pied vers toi. Change de jambe.', 'Arrondir le dos.', { assis: 1, tient: 1, alt: 1, dit: 'Étire la jambe' }),
};
for (const k in DOUX) { const M = DOUX[k]; M.id = k; M.non ??= ''; M.aide = [M.aide, M.g === 'etire' ? 'Respire lentement. Ça tire un peu, jamais mal.' : 'Va à ton rythme.']; }
// les échelles, du plus facile au plus dur
export const ECHELLES = { pompes: ['pmur', 'ptable', 'pgenoux', 'plente', 'pompe'], squats: ['schaise', 'sappui', 'spetit', 'squat', 'slent'], tractions: ['telast', 'tsuspendu', 'tlente', 'traction'], gainage: ['gmur', 'ggenoux', 'planche'], dips: ['dpres', 'dloin', 'dbarres'] };
export const echelleDe = id => Object.keys(ECHELLES).find(e => ECHELLES[e].includes(id));
// vers quoi aller quand un exercice hors échelle est trop dur
const PLUSDOUX = { fente: 'spetit', releve: 'gmur', jambes: 'releve', oiseau: 'chat', ecart: 'cote', grimpeur: 'genoux', genoux: 'marche', talons: 'marche', cote: 'marche', boxe: 'marche', pont: 'atalons', aboxe: 'amarche', agenou: 'amarche', ajambe: 'atalons', apresse: 'aouvre', presse: 'ouvre', pointe: 'epaules', schaise: 'pointe', pmur: 'ouvre', telast: 'ouvre', gmur: 'epaules', dpres: 'pmur' };
// la version plus facile, permise pour cette personne ; null s'il n'y en a pas
export function plusDoux(id, permis = () => true) { const vu = new Set([id]); let k = id; for (let n = 0; n < 9; n++) { const e = echelleDe(k), i = e ? ECHELLES[e].indexOf(k) : 0; k = e && i > 0 ? ECHELLES[e][i - 1] : PLUSDOUX[k]; if (!k || vu.has(k)) return null; vu.add(k); if (permis(k)) return k; } return null; }
