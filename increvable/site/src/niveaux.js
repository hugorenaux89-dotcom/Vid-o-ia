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
// Des séances courtes et dures : la difficulté vient de la vitesse et des mouvements, pas du nombre.
// pompes = nombre pour l'épreuve ; tempo = secondes entre deux pompes au début ; tempoFin = à la fin ; ordre = suite répétée ; tenir = secondes de maintien
export const NIVEAUX = [
  { nom: 'Débutant',   pompes: 8,  tempo: 3.0, tempoFin: 2.4,  ordre: 'B',                   couleur: '#b5b0a8', genoux: true, phrase: 'Tout le monde commence ici.' },
  { nom: 'Motivé',     pompes: 10, tempo: 2.8, tempoFin: 2.1,  ordre: 'BBBbBh',              tenir: 2,   couleur: '#ff7a35', genoux: true, phrase: 'La première braise est allumée.' },
  { nom: 'Régulier',   pompes: 12, tempo: 2.6, tempoFin: 1.9,  ordre: 'BGDbBGDh',            tenir: 2,   couleur: '#cdbba9', phrase: 'Tu reviens. C’est ça, la force.' },
  { nom: 'Solide',     pompes: 14, tempo: 2.4, tempoFin: 1.7,  ordre: 'BGDLbGDBLh',          tenir: 2,   couleur: '#9accff', phrase: 'Plus rien ne te fait trembler.' },
  { nom: 'Costaud',    pompes: 16, tempo: 2.2, tempoFin: 1.5,  ordre: 'BGDSLbGDlSh',         tenir: 2.5, couleur: '#ff8a5c', phrase: 'Ça commence à se voir.' },
  { nom: 'Athlète',    pompes: 18, tempo: 2.0, tempoFin: 1.35, ordre: 'BGDCSbGDLCl',         tenir: 2.5, couleur: '#ffb052', phrase: 'Ton corps suit le rythme.' },
  { nom: 'Guerrier',   pompes: 20, tempo: 1.9, tempoFin: 1.2,  ordre: 'BGDCbSGDLClGDB',      tenir: 3,   couleur: '#ff4438', phrase: 'Tu ne recules plus.' },
  { nom: 'Machine',    pompes: 21, tempo: 1.8, tempoFin: 1.1,  ordre: 'CGDSbCGDLlCGDSb',     tenir: 3,   couleur: '#ff9a2e', phrase: 'Rien ne t’arrête.' },
  { nom: 'Titan',      pompes: 23, tempo: 1.7, tempoFin: 1.0,  ordre: 'CGDCbSGDCLlCGDSCb',   tenir: 3,   couleur: '#ff5320', phrase: 'Le sol tremble quand tu arrives.' },
  { nom: 'Increvable', pompes: 25, tempo: 1.6, tempoFin: .9,   ordre: 'CGDSCbGDCLClGDCSbCC', tenir: 3.5, couleur: '#ffbe4d', phrase: 'Le dernier. Le plus dur.' },
];
// part = part des pompes de l'épreuve ; lent = rythme ralenti
export const ENTRAINEMENTS = [{ part: .6, lent: 1.1 }, { part: .8, lent: 1.1 }, { part: 1, lent: 1.15 }];
export const lentDe = etape => ENTRAINEMENTS[etape]?.lent || 1;
export const DEPART_MAX = 5;                     // niveau le plus haut que le test peut conseiller
export const pompesDe = (niveau, etape) => etape < 3 ? Math.ceil(NIVEAUX[niveau - 1].pompes * ENTRAINEMENTS[etape].part) : NIVEAUX[niveau - 1].pompes;
export const mouvementsDe = n => [...new Set([...NIVEAUX[n - 1].ordre].map(c => CODES[c]))];
export const nouveauxDe = n => { const avant = new Set(); for (let i = 1; i < n; i++) mouvementsDe(i).forEach(m => avant.add(m)); return mouvementsDe(n).filter(m => !avant.has(m)); };
export const niveauConseille = max => { const i = NIVEAUX.findIndex(n => n.pompes > max); return Math.min(DEPART_MAX, i < 0 ? DEPART_MAX : i + 1); };
