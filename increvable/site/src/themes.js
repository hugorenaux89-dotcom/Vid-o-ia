// Une seule ambiance pour toute l'appli : fond clair, cartes blanches, un seul orange. s1 haut, s2 cartes, s3 reflet, fond de page, acc boutons et barres. Mêmes valeurs dans style.css.
// Chaque partie garde son nom : il choisit sa photo, son dessin et son grand titre, plus sa couleur.
export const CLAIR = ['#f4f4f6', '#ffffff', '#ffb894', '#f4f4f6', '#ff5a1f'], ENCRE = '#15161a', VIF = '#c23a00', DOUX = '#5b5f69';
export const THEMES = Object.fromEntries('aube jour soir nuit defi seance course nutri sommeil forme cycle cartes'.split(' ').map(t => [t, CLAIR]));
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
