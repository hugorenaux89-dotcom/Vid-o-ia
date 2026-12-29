// Une matière par niveau. ombre / metal / eclat : couleurs ; poli : netteté des reflets ; grain : rugosité ;
// fissure : lave ; lignes : lumière entre les muscles ; an : couleur de l'anneau
export const MATIERES = [
  { ombre: [.20, .19, .18], metal: [.40, .39, .37], eclat: [.55, .54, .52], poli: .10, grain: 1.0 },                       // pierre
  { ombre: [.26, .13, .08], metal: [.62, .33, .20], eclat: [.80, .50, .34], poli: .18, grain: .55, braise: .5 },           // argile
  { ombre: [.07, .075, .085], metal: [.27, .29, .33], eclat: [.62, .66, .72], poli: .72, grain: .22 },                       // fer
  { ombre: [.13, .16, .20], metal: [.55, .63, .72], eclat: [.95, .98, 1.0], poli: .85, grain: .10 },                       // acier
  { ombre: [.36, .10, .04], metal: [1.0, .42, .22], eclat: [1.0, .80, .64], poli: .95, grain: .05 },                       // cuivre
  { ombre: [.17, .085, .03], metal: [.56, .30, .11], eclat: [1.0, .76, .46], poli: 1.0, grain: .0 },                        // bronze
  { ombre: [.20, .20, .23], metal: [.90, .91, .96], eclat: [1.0, 1.0, 1.0], poli: 1.1, grain: .0, bord: [1.0, .06, .04] }, // argent + rouge
  { ombre: [.02, .022, .03], metal: [.20, .22, .27], eclat: [.75, .82, .95], poli: 1.0, grain: .0, lignes: [1.0, .48, .08] }, // titane noir
  { ombre: [.015, .012, .014], metal: [.12, .10, .11], eclat: [.80, .62, .52], poli: 1.1, grain: .0, fissure: [1.0, .13, .01] }, // obsidienne
  { ombre: [.62, .27, .04], metal: [1.0, .66, .20], eclat: [1.0, .93, .74], poli: 1.15, grain: .0 },                       // or
];
