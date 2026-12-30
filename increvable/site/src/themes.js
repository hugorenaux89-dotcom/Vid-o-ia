// Une seule couleur pour toute l'appli : le violet du logo. s1 haut du ciel, s2 milieu, s3 horizon, fond de page, acc boutons et barres.
export const VIOLET = ['#5a2cc2', '#8248d6', '#e6bcff', '#43249a', '#ffcf6b'];
// les noms restent : ils servent à la lune et aux étoiles de la nuit
export const THEMES = Object.fromEntries('aube jour soir nuit defi seance course nutri sommeil forme cycle cartes'.split(' ').map(t => [t, VIOLET]));
const PAGES = { defi: 'defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute', nutri: 'nutri repas photorepas recette recettes profil courses', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions', cycle: 'cycle', cartes: 'cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export const PAYS = '<div class="pays" aria-hidden="true"><i class="astre"></i><i class="loin"></i><i class="brume"></i></div>', DEVANT = '<div class="devant-p" aria-hidden="true"><i class="volcan"></i><i class="pres"></i></div>';
export function poserTheme(ecran, app) {
  const t = themeDe(ecran), H = document.documentElement; H.dataset.t = t; document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEMES[t][0]);
  if (ecran === 'seance') { app.querySelector('.seance')?.insertAdjacentHTML('afterbegin', PAYS + DEVANT); return; }
  const h = app.querySelector('.scene0,.ciel,.sommet'); if (h) { h.insertAdjacentHTML('afterbegin', PAYS); (h.querySelector('.derriere,.geant') || h.firstElementChild).insertAdjacentHTML('afterend', DEVANT); h.classList.add('avec-p'); return; }
  const p = app.querySelector('.page'); if (p) { p.insertAdjacentHTML('afterbegin', PAYS + DEVANT); p.classList.add(p.querySelector('.heros,.res .fond,.anneau') || p.classList.contains('res') ? 'grand-p' : 'simple-p'); }
}
