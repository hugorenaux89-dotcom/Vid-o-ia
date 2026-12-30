// Une ambiance par partie. s1 haut du ciel, s2 milieu, s3 horizon, fond de page, acc boutons et barres. Mêmes valeurs dans style.css.
export const THEMES = {
  aube: ['#3d3a9c', '#9d6bc9', '#ffc7b0', '#33297a', '#c3aeff'],
  jour: ['#4a3fae', '#8f7ee0', '#ffd8c8', '#352f85', '#c3b4ff'],
  soir: ['#4a2f96', '#a35bb8', '#ffb9a0', '#3b2678', '#c9b0ff'],
  nuit: ['#232a7c', '#4b55c4', '#b9b4ff', '#242869', '#bdb0ff'],
  defi: ['#1f4f96', '#3c7cc2', '#d3ecff', '#1d4380', '#ffd07a'],
  seance: ['#8a4028', '#cd5a30', '#ffcf7a', '#573022', '#ffb95c'],
  course: ['#7c3448', '#c95236', '#ffd07a', '#573024', '#ffb95c'],
  nutri: ['#6d2f68', '#b85c84', '#ffd0b8', '#5b2a55', '#ffb5c9'],
  sommeil: ['#1c2b86', '#3f56c8', '#a6b6ff', '#1d2970', '#a9b9ff'],
  forme: ['#0c5a54', '#18846a', '#b4f3cb', '#124f4b', '#7fecb4'],
  cycle: ['#7c2c70', '#de6c9c', '#ffcad8', '#602658', '#ffabc9'],
  cartes: ['#4b2ba6', '#9166dc', '#ffd3b8', '#3d2888', '#ffd07a'],
};
const PAGES = { defi: 'defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute', nutri: 'nutri repas photorepas recette recettes profil courses', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions humeur etirer etirement etirfin maux hebdo', cycle: 'cycle', cartes: 'tout cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes', eti: 'forme', hum: 'forme', mal: 'forme', heb: 'forme', cal: 'forme', tou: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export const PAYS = '<div class="pays" aria-hidden="true"><i class="photo"></i></div>';
// la photo de chaque partie (mêmes choix dans style.css) ; Unsplash, licence gratuite
export const photoDe = t => ({ seance: 'halteres', nutri: 'legumes', sommeil: 'etoiles', course: 'route' })[t] || 'salle';
export function poserTheme(ecran, app) {
  const t = themeDe(ecran), H = document.documentElement; H.dataset.t = t; document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEMES[t][0]);
  if (ecran === 'seance') { app.querySelector('.seance')?.insertAdjacentHTML('afterbegin', PAYS); return; }
  const h = app.querySelector('.scene0,.ciel,.sommet'); if (h) { h.insertAdjacentHTML('afterbegin', PAYS); h.classList.add('avec-p'); return; }
  const p = app.querySelector('.page'); if (p) { p.insertAdjacentHTML('afterbegin', PAYS); p.classList.add(p.querySelector('.heros,.res .fond,.anneau') || p.classList.contains('res') ? 'grand-p' : 'simple-p'); }
}
