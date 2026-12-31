// Les couleurs de Ravigo : un fond blanc chaud, des cartes blanches, les boutons en orange. Une lumière douce en haut dit où on est : pêche (sport, défis), vert (repas), bleu (santé). Mêmes valeurs dans style.css.
export const CLAIR = ['#fbf9f8', '#ffffff', '#ffcdb4', '#fbf9f8', '#ff5a1f'], ENCRE = '#15161a', VIF = '#c23a00', DOUX = '#5f5a57';
// une couleur par chose suivie, la même partout
export const COULEUR = { sport: '#ff5a1f', eau: '#2f8fff', repas: '#23a559', pas: '#8a5cf6', nuit: '#5b7cfa', prot: '#ff5a1f', gluc: '#23a559', lip: '#f0a500' };
export const THEMES = Object.fromEntries('aube jour soir nuit defi seance course nutri sommeil forme cycle cartes'.split(' ').map(t => [t, CLAIR]));
const PAGES = { defi: 'defis defi defi90 depart choix90 contrat attente photos passe regles90 bilan90 fin90 semaine detail rappel mois boss route contre court minuteur', seance: 'seance seances parcours niveau conseil consigne combien resultat autres biblio duel duelfin test final finale fin gagne bravo exercice essai plan prog bilanp ressenti materiel question courseq quand nouveau bilan', course: 'course sortie enroute sports choixsport carnet encarnet exocarnet choixexo choixseance finiseance plancourse guidee', nutri: 'nutri repas photorepas recette recettes profil courses menus vitamines scan produit', sommeil: 'sommeil', forme: 'forme muscles respirer montre questions humeur etirer etirement etirfin maux hebdo bilanmois tension fiche mots', cycle: 'cycle', cartes: 'tout cartes paquet recu moi trophees offre reglages conf choisir' };
const DE = {}; for (const t in PAGES) for (const p of PAGES[t].split(' ')) DE[p] = t;
export const heureCiel = (h = new Date().getHours()) => h >= 5 && h < 10 ? 'aube' : h >= 10 && h < 17 ? 'jour' : h >= 17 && h < 21 ? 'soir' : 'nuit';
export const themeDe = ecran => DE[ecran] || heureCiel();
// la lumière en haut de la page
export const LUMIERE = { peche: '#ffdcc7', vert: '#cfeed6', bleu: '#d5e6ff' }, lumiereDe = t => t === 'nutri' ? 'vert' : ['sommeil', 'forme', 'cycle'].includes(t) ? 'bleu' : 'peche';
// la couleur des petites cartes : celle de la partie qu'elles ouvrent
const CARTES = { pq: 'cartes', nut: 'nutri', cou: 'course', som: 'sommeil', cyc: 'cycle', for: 'forme', mus: 'forme', sou: 'forme', mon: 'forme', que: 'forme', dep: 'defi', d90: 'defi', ph: 'defi', ra: 'defi', tr: 'cartes', rg: 'cartes', off: 'cartes', eti: 'forme', hum: 'forme', mal: 'forme', heb: 'forme', cal: 'forme', tou: 'cartes' };
export const themeCarte = id => CARTES[id] || 'seance';
export function poserTheme(ecran) { const t = themeDe(ecran), l = lumiereDe(t), H = document.documentElement; H.dataset.t = t; H.dataset.l = l; document.querySelector('meta[name=theme-color]')?.setAttribute('content', ecran === 'seance' ? CLAIR[0] : LUMIERE[l]); }
