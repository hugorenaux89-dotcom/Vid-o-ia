// Les ciels de l'appli : une ambiance par partie. s1 haut du ciel, s2 milieu, s3 horizon, fond de page, acc boutons et barres.
export const THEMES = {
  aube: ['#5b3fc4', '#c84f93', '#ffb884', '#45308a', '#ffc96b'], jour: ['#1f63d0', '#3f82ea', '#ffd9a0', '#1f4a9e', '#ffd166'], soir: ['#6a2fb5', '#d9466e', '#ffa64d', '#5a2a74', '#ffb964'], nuit: ['#2a3aa8', '#5b62dc', '#c9a2ff', '#2b3590', '#becaff'],
  defi: ['#b93227', '#e8602c', '#ffc657', '#7a2530', '#ffcb55'], seance: ['#b83a15', '#e8702a', '#ffd061', '#84361c', '#ffc24d'], course: ['#2459cc', '#4f70e0', '#ffa98a', '#1d4896', '#ffb394'], nutri: ['#8440d8', '#c653b2', '#ffb8c4', '#61308a', '#ffc2d6'],
  sommeil: ['#3341be', '#5c69de', '#c4b0ff', '#2c3a9a', '#bdc9ff'], forme: ['#086b54', '#1a9670', '#c4f5a8', '#0e5c52', '#8cf0c0'], cycle: ['#b8325f', '#e25c80', '#ffd3b4', '#7e2a5c', '#ffc4cf'], cartes: ['#6a35d0', '#b04ac8', '#ffb864', '#4e2a9a', '#ffd07a'],
};
const PAGES = { defi: 'defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute', nutri: 'nutri repas photorepas recette recettes profil courses', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions', cycle: 'cycle', cartes: 'cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export const PAYS = '<div class="pays" aria-hidden="true"><i class="astre"></i><i class="loin"></i></div>', DEVANT = '<div class="devant-p" aria-hidden="true"><i class="volcan"></i><i class="pres"></i></div>';
export function poserTheme(ecran, app) {
  const t = themeDe(ecran), H = document.documentElement; H.dataset.t = t; document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEMES[t][0]);
  if (ecran === 'seance') { app.querySelector('.seance')?.insertAdjacentHTML('afterbegin', PAYS + DEVANT); return; }
  const h = app.querySelector('.scene0,.ciel,.sommet'); if (h) { h.insertAdjacentHTML('afterbegin', PAYS); (h.querySelector('.derriere,.geant') || h.firstElementChild).insertAdjacentHTML('afterend', DEVANT); h.classList.add('avec-p'); return; }
  const p = app.querySelector('.page'); if (p) { p.insertAdjacentHTML('afterbegin', PAYS + DEVANT); p.classList.add(p.querySelector('.heros,.res .fond,.anneau') || p.classList.contains('res') ? 'grand-p' : 'simple-p'); }
}
