// Les couleurs de Ravigo : un fond clair, une encre presque noire, et une seule couleur vive, le citron vert. Le reste vient des photos. Mêmes valeurs dans style.css.
export const VIVE = '#cdf24a', CLAIR = ['#f1f2ec', '#ffffff', '#dfe1d8', '#f1f2ec', '#14160f'], ENCRE = '#14160f', VIF = '#14160f', DOUX = '#595e52';
// tout ce qui se remplit se remplit de la même couleur
export const COULEUR = { sport: VIVE, eau: VIVE, repas: VIVE, pas: VIVE, nuit: VIVE, prot: VIVE, gluc: VIVE, lip: VIVE };
export const THEMES = Object.fromEntries('aube jour soir nuit defi seance course nutri sommeil forme cycle cartes'.split(' ').map(t => [t, CLAIR]));
const PAGES = { defi: 'defis defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel mois boss route contre court minuteur', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute sports choixsport carnet encarnet exocarnet choixexo choixseance finiseance plancourse guidee', nutri: 'nutri repas photorepas recette recettes profil courses menus vitamines scan produit', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions humeur etirer etirement etirfin maux hebdo bilanmois tension fiche mots', cycle: 'cycle', cartes: 'tout cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes', eti: 'forme', hum: 'forme', mal: 'forme', heb: 'forme', cal: 'forme', tou: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export function poserTheme(ecran) { document.documentElement.dataset.t = themeDe(ecran); document.querySelector('meta[name=theme-color]')?.setAttribute('content', CLAIR[0]); }
