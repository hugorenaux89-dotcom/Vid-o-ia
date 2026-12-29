// ─────────── TOUS LES RÉGLAGES DU JEU SONT ICI ───────────
// Mouvements. ecart = écartement des mains ; tenir = secondes de maintien ; descente = secondes pour descendre.
export const MOUVEMENTS = {
  bas:     { nom: 'Bas',           case: 0,  aide: 'Une pompe normale. Descends la poitrine près du sol, corps bien droit.' },
  haut:    { nom: 'Tiens en haut', case: 0,  aide: 'Bras tendus, ventre serré : ne bouge plus. Ça ne compte pas comme une pompe.', tenir: 2.5, special: true, sansPompe: true },
  tenir:   { nom: 'Tiens en bas',  case: 0,  aide: 'Descends et reste en bas, sans toucher le sol, jusqu’à la fin du décompte.', tenir: 2, special: true },
  gauche:  { nom: 'Gauche',        case: -1, aide: 'Descends en portant ton poids vers le bras gauche.' },
  droite:  { nom: 'Droite',        case: 1,  aide: 'Descends en portant ton poids vers le bras droit.' },
  large:   { nom: 'Large',         case: 0,  aide: 'Écarte les mains plus que les épaules. Ça travaille surtout les pectoraux.', ecart: 1.22, special: true },
  serree:  { nom: 'Serrée',        case: 0,  aide: 'Rapproche les mains sous la poitrine. Ça travaille surtout l’arrière des bras.', ecart: .56, special: true },
  lente:   { nom: 'Lente',         case: 0,  aide: 'Descends très lentement, puis remonte normalement.', descente: 2.6, special: true },
  claquee: { nom: 'Claque !',      case: 0,  aide: 'Remonte assez fort pour décoller les mains et claquer. Trop dur ? Fais une pompe normale.', special: true },
};
// Raccourcis : B bas, G gauche, D droite, L large, S serrée, l lente, b tiens en bas, h tiens en haut, C claquée
export const CODES = { B: 'bas', G: 'gauche', D: 'droite', L: 'large', S: 'serree', l: 'lente', b: 'tenir', h: 'haut', C: 'claquee' };
// pompes = nombre pour l'épreuve ; tempo = secondes entre deux pompes ; ordre = suite répétée ; tenir = secondes de maintien
export const NIVEAUX = [
  { nom: 'Débutant',   pompes: 5,   tempo: 4.0, ordre: 'B',                                    couleur: '#b5b0a8', genoux: true, phrase: 'Tout le monde commence ici.' },
  { nom: 'Motivé',     pompes: 8,   tempo: 3.8, ordre: 'BBBBh',          tenir: 2,              couleur: '#ff7a35', genoux: true, phrase: 'La première braise est allumée.' },
  { nom: 'Régulier',   pompes: 12,  tempo: 3.5, ordre: 'BBBbBBBh',       tenir: 2,              couleur: '#cdbba9', phrase: 'Tu reviens. C’est ça, la force.' },
  { nom: 'Solide',     pompes: 16,  tempo: 3.2, ordre: 'BGDBbGDh',       tenir: 2,              couleur: '#9accff', phrase: 'Plus rien ne te fait trembler.' },
  { nom: 'Costaud',    pompes: 20,  tempo: 3.0, ordre: 'BGDLBbGDLh',     tenir: 2.5,            couleur: '#ff8a5c', phrase: 'Ça commence à se voir.' },
  { nom: 'Athlète',    pompes: 30,  tempo: 2.8, ordre: 'BGDSBLbGDSh',    tenir: 2.5, accelere: { apres: .5, tempo: 2.4 }, couleur: '#ffb052', phrase: 'Ton corps suit le rythme.' },
  { nom: 'Guerrier',   pompes: 40,  tempo: 2.6, ordre: 'BGDSlBLbCGDSh',  tenir: 3,              couleur: '#ff4438', phrase: 'Tu ne recules plus.' },
  { nom: 'Machine',    pompes: 50,  tempo: 2.4, ordre: 'BGDCSbLGDlCBh',  tenir: 3,   varie: true, couleur: '#ff9a2e', phrase: 'Rien ne t’arrête.' },
  { nom: 'Titan',      pompes: 70,  tempo: 2.2, ordre: 'BCGDSbLCGDlSCbBh', tenir: 3.5, varie: true, couleur: '#ff5320', phrase: 'Le sol tremble quand tu arrives.' },
  { nom: 'Increvable', pompes: 100, tempo: 2.0, ordre: 'BGDCSLbGDCBlSCGDbCBLh', tenir: 4, accelere: { apres: .8, tempo: 1.7 }, couleur: '#ffbe4d', phrase: 'Le dernier. Le plus dur.' },
];
export const ENTRAINEMENTS = [.50, .70, .85];   // part de l'épreuve pour chaque entraînement
export const DEPART_MAX = 5;                     // niveau le plus haut que le test peut conseiller
export const pompesDe = (niveau, etape) => etape < 3 ? Math.ceil(NIVEAUX[niveau - 1].pompes * ENTRAINEMENTS[etape]) : NIVEAUX[niveau - 1].pompes;
export const mouvementsDe = n => [...new Set([...NIVEAUX[n - 1].ordre].map(c => CODES[c]))];
export const nouveauxDe = n => { const avant = new Set(); for (let i = 1; i < n; i++) mouvementsDe(i).forEach(m => avant.add(m)); return mouvementsDe(n).filter(m => !avant.has(m)); };
export const niveauConseille = max => { const i = NIVEAUX.findIndex(n => n.pompes > max); return Math.min(DEPART_MAX, i < 0 ? DEPART_MAX : i + 1); };
