// Les couleurs de Ravigo : un papier clair, une encre presque noire, les boutons vert foncé, et une touche rouille pour ce qui compte. Les vraies couleurs viennent des photos. Mêmes valeurs dans style.css.
export const CLAIR = ['#f7f5f0', '#ffffff', '#e4e1d8', '#f7f5f0', '#24382c'], ENCRE = '#1c211d', VIF = '#b23a0a', DOUX = '#545b54';
// une couleur par chose suivie, la même partout
export const COULEUR = { sport: '#c2410c', eau: '#2f6a8a', repas: '#3f6b45', pas: '#8a6a2f', nuit: '#46568a', prot: '#24382c', gluc: '#8a6a2f', lip: '#c2410c' };
export const THEMES = Object.fromEntries('aube jour soir nuit defi seance course nutri sommeil forme cycle cartes'.split(' ').map(t => [t, CLAIR]));
const PAGES = { defi: 'defis defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel mois boss route contre court minuteur', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute sports choixsport carnet encarnet exocarnet choixexo choixseance finiseance plancourse guidee', nutri: 'nutri repas photorepas recette recettes profil courses menus vitamines scan produit', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions humeur etirer etirement etirfin maux hebdo bilanmois tension fiche mots', cycle: 'cycle', cartes: 'tout cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes', eti: 'forme', hum: 'forme', mal: 'forme', heb: 'forme', cal: 'forme', tou: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export function poserTheme(ecran) { document.documentElement.dataset.t = themeDe(ecran); document.querySelector('meta[name=theme-color]')?.setAttribute('content', CLAIR[0]); }
