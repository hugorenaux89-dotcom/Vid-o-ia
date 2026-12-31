import { PLUS, MICRO } from './vitamines.js';
// Aliments, idées et recettes. Ordres de grandeur pour une portion.
export const CATS = ['Protéines', 'Féculents', 'Légumes', 'Fruits', 'Laitiers', 'Bons gras', 'Autres'];
// nom, portion, calories, protéines, catégorie, glucides, lipides, fibres, sucres
export const ALIMENTS = [['Poulet grillé', '150 g', 250, 46, 0, 0, 6, 0, 0], ['Œufs', '2 œufs', 156, 12, 0, 1, 11, 0, 1], ['Saumon', '150 g', 310, 30, 0, 0, 20, 0, 0], ['Steak haché 5 %', '125 g', 180, 26, 0, 0, 8, 0, 0], ['Thon en boîte', '1 boîte', 110, 25, 0, 0, 1, 0, 0], ['Dinde', '100 g', 110, 22, 0, 2, 2, 0, 0], ['Tofu', '150 g', 120, 13, 0, 3, 7, 2, 1],
  ['Riz cuit', '200 g', 260, 5, 1, 57, 1, 1, 0], ['Pâtes cuites', '200 g', 310, 11, 1, 62, 2, 3, 2], ['Pommes de terre', '250 g', 190, 5, 1, 42, 0, 5, 2], ['Pain complet', '2 tranches', 160, 7, 1, 28, 2, 4, 3], ['Flocons d’avoine', '60 g', 225, 8, 1, 38, 4, 5, 1], ['Lentilles cuites', '200 g', 230, 18, 1, 40, 1, 16, 3],
  ['Brocoli', '200 g', 70, 6, 2, 10, 1, 4, 5], ['Carottes', '150 g', 60, 1, 2, 13, 0, 4, 9], ['Salade verte', '100 g', 20, 1, 2, 3, 0, 2, 1], ['Tomates', '150 g', 27, 1, 2, 5, 0, 2, 4], ['Concombre', '150 g', 20, 1, 2, 4, 0, 1, 3], ['Maïs', '100 g', 85, 3, 2, 17, 1, 3, 3],
  ['Banane', '1 fruit', 105, 1, 3, 27, 0, 3, 14], ['Pomme', '1 fruit', 80, 0, 3, 21, 0, 4, 16], ['Fraises', '150 g', 48, 1, 3, 11, 0, 3, 10], ['Orange', '1 fruit', 62, 1, 3, 15, 0, 3, 11], ['Myrtilles', '100 g', 57, 1, 3, 14, 0, 3, 10],
  ['Lait demi-écrémé', '250 ml', 115, 8, 4, 12, 4, 0, 12], ['Yaourt grec', '150 g', 90, 15, 4, 6, 0, 0, 5], ['Fromage blanc', '200 g', 90, 15, 4, 8, 0, 0, 8], ['Emmental', '30 g', 115, 8, 4, 0, 9, 0, 0],
  ['Avocat', '½ fruit', 160, 2, 5, 8, 15, 7, 1], ['Amandes', '30 g', 175, 6, 5, 6, 15, 4, 1], ['Beurre de cacahuète', '20 g', 125, 5, 5, 3, 10, 2, 2], ['Huile d’olive', '1 cuillère à soupe', 120, 0, 5, 0, 14, 0, 0], ['Chocolat noir', '20 g', 115, 2, 6, 9, 8, 2, 6], ['Barre protéinée', '1 barre', 200, 20, 6, 20, 7, 3, 8],
  // ajoutés pour les repas écrits en phrases. Toujours à la fin : les recettes et les courses utilisent les numéros
  ['Skyr', '150 g', 95, 16, 4, 6, 0, 0, 6],
  ['Yaourt nature', '1 pot', 75, 5, 4, 6, 3, 0, 6],
  ['Pain', '60 g', 165, 5, 1, 34, 1, 2, 2],
  ['Croissant', '1 croissant', 225, 4, 1, 25, 12, 1, 5],
  ['Pain au chocolat', '1 pièce', 275, 5, 1, 30, 15, 2, 10],
  ['Céréales', '40 g', 150, 3, 1, 33, 1, 2, 10],
  ['Semoule cuite', '200 g', 225, 8, 1, 46, 1, 3, 0],
  ['Quinoa cuit', '200 g', 240, 9, 1, 42, 4, 5, 2],
  ['Patate douce', '200 g', 170, 3, 1, 40, 0, 6, 12],
  ['Frites', '150 g', 450, 5, 1, 55, 22, 5, 1],
  ['Pizza', '1 pizza', 900, 38, 6, 110, 33, 7, 10],
  ['Burger', '1 burger', 550, 28, 6, 45, 28, 3, 8],
  ['Kebab', '1 kebab', 800, 40, 6, 75, 37, 6, 8],
  ['Sandwich jambon-beurre', '1 sandwich', 500, 20, 6, 60, 19, 3, 4],
  ['Quiche', '1 part', 400, 14, 6, 28, 26, 2, 3],
  ['Soupe de légumes', '1 bol', 120, 4, 2, 16, 4, 4, 6],
  ['Jambon', '2 tranches', 95, 17, 0, 1, 3, 0, 1],
  ['Cabillaud', '150 g', 120, 27, 0, 0, 1, 0, 0],
  ['Crevettes', '100 g', 95, 21, 0, 0, 1, 0, 0],
  ['Pois chiches cuits', '150 g', 220, 12, 1, 33, 4, 10, 2],
  ['Haricots rouges cuits', '150 g', 180, 12, 1, 30, 1, 10, 1],
  ['Haricots verts', '200 g', 60, 4, 2, 9, 0, 7, 4],
  ['Courgettes', '200 g', 35, 2, 2, 4, 0, 2, 4],
  ['Épinards', '200 g', 50, 6, 2, 3, 1, 5, 1],
  ['Petits pois', '150 g', 115, 8, 2, 16, 1, 8, 5],
  ['Champignons', '150 g', 35, 4, 2, 3, 0, 2, 2],
  ['Poivron', '1 poivron', 40, 1, 2, 7, 0, 3, 6],
  ['Ratatouille', '200 g', 110, 2, 2, 12, 6, 4, 8],
  ['Kiwi', '1 fruit', 45, 1, 3, 10, 0, 2, 7],
  ['Poire', '1 fruit', 95, 1, 3, 24, 0, 5, 17],
  ['Raisin', '150 g', 105, 1, 3, 26, 0, 2, 24],
  ['Clémentine', '1 fruit', 35, 1, 3, 8, 0, 1, 7],
  ['Mangue', '150 g', 90, 1, 3, 22, 0, 2, 20],
  ['Compote', '1 pot', 70, 0, 3, 16, 0, 2, 14],
  ['Mozzarella', '60 g', 165, 11, 4, 1, 13, 0, 1],
  ['Camembert', '30 g', 85, 6, 4, 0, 7, 0, 0],
  ['Beurre', '10 g', 75, 0, 5, 0, 8, 0, 0],
  ['Noix', '30 g', 205, 5, 5, 2, 20, 2, 1],
  ['Miel', '20 g', 65, 0, 6, 16, 0, 0, 16],
  ['Confiture', '20 g', 50, 0, 6, 12, 0, 0, 12],
  ['Biscuits', '4 biscuits', 190, 3, 6, 27, 8, 1, 12],
  ['Glace', '2 boules', 200, 3, 6, 24, 10, 1, 22],
  ['Soda', '330 ml', 140, 0, 6, 35, 0, 0, 35],
  ['Jus d’orange', '200 ml', 90, 1, 3, 20, 0, 0, 18],
  ['Café', '1 tasse', 2, 0, 6, 0, 0, 0, 0],
  ['Thé', '1 tasse', 1, 0, 6, 0, 0, 0, 0],
  ['Protéine en poudre', '30 g', 115, 24, 6, 2, 1, 0, 2],
  ['Boisson au soja', '250 ml', 100, 8, 4, 6, 5, 2, 5],
  ['Crêpe', '1 crêpe', 110, 4, 6, 15, 4, 1, 3],
  ['Chips', '30 g', 160, 2, 6, 16, 10, 1, 0],
  ['Sushis', '6 pièces', 270, 11, 6, 45, 5, 2, 6], ...PLUS].map(([n, q, k, p, cat, c, l, fi, su, g], i) => ({ i, n, q, k, p, cat, c, l, fi, su, g }));
export const NUTRI = ['k', 'p', 'c', 'l', 'fi', 'su'], valeurs = L => Object.fromEntries(NUTRI.map(q => [q, Math.round(L.reduce((s, [a, n]) => s + a[q] * n, 0))]));
// idées toutes prêtes : nom, aliments, moments où elles sont proposées en premier
export const IDEES = [['Œufs, pain, orange', ['Œufs', 'Pain complet', 'Orange'], [0]], ['Avoine, banane, yaourt', ['Flocons d’avoine', 'Banane', 'Yaourt grec'], [0, 3]], ['Tartines cacahuète et banane', ['Pain complet', 'Beurre de cacahuète', 'Banane'], [0, 3]], ['Poulet, riz, brocoli', ['Poulet grillé', 'Riz cuit', 'Brocoli'], [1, 2]], ['Saumon et pommes de terre', ['Saumon', 'Pommes de terre', 'Salade verte'], [1, 2]], ['Thon et pâtes', ['Thon en boîte', 'Pâtes cuites', 'Tomates'], [1, 2]], ['Lentilles, œufs, carottes', ['Lentilles cuites', 'Œufs', 'Carottes'], [1, 2]], ['Tofu, riz, légumes', ['Tofu', 'Riz cuit', 'Carottes'], [1, 2]], ['Fromage blanc et fraises', ['Fromage blanc', 'Fraises', 'Amandes'], [3, 0]], ['Pomme et amandes', ['Pomme', 'Amandes'], [3]]].map(([n, L, m]) => { const A = L.map(x => ALIMENTS.find(a => a.n === x)); return { n, dit: L.join(', '), m, ...valeurs(A.map(a => [a, 1])) }; });
// recettes : nom, minutes, petit budget, moments, [aliment, nombre de portions], étapes
const RC = [
  ['Bol poulet, riz et brocoli', 25, 1, [1, 2], [[0, 1], [7, 1], [13, 1], [31, .5]], ['Cuis le riz.', 'Coupe le poulet et fais-le dorer 8 minutes dans l’huile. Il doit être cuit à cœur.', 'Cuis le brocoli 5 minutes à la vapeur.', 'Mélange, sale et poivre.']],
  ['Omelette aux tomates et pain complet', 10, 1, [0, 2], [[1, 1.5], [16, 1], [10, 1], [31, .5]], ['Coupe les tomates et fais-les revenir 2 minutes dans l’huile.', 'Bats les œufs et verse-les dans la poêle.', 'Cuis 3 à 4 minutes. Sers avec le pain.']],
  ['Saumon et pommes de terre', 30, 0, [1, 2], [[2, 1], [9, 1], [15, 1]], ['Cuis les pommes de terre 20 minutes à l’eau.', 'Cuis le saumon 4 minutes côté peau, puis 2 minutes de l’autre.', 'Sers avec la salade.']],
  ['Dahl de lentilles et riz', 25, 1, [1, 2], [[12, 1.25], [7, .75], [14, .5], [31, .5]], ['Coupe les carottes en dés et fais-les revenir dans l’huile.', 'Ajoute les lentilles cuites, un peu d’eau et du curry.', 'Laisse mijoter 10 minutes. Sers avec le riz.']],
  ['Pâtes au thon et tomates', 15, 1, [1, 2], [[8, 1], [4, 1], [16, 1], [31, .5]], ['Cuis les pâtes.', 'Écrase les tomates 5 minutes à la poêle avec l’huile.', 'Ajoute le thon égoutté, puis les pâtes.']],
  ['Tofu sauté, riz et carottes', 20, 1, [1, 2], [[6, 1], [7, 1], [14, 1], [31, .5]], ['Égoutte le tofu et coupe-le en cubes.', 'Fais-le dorer 8 minutes dans l’huile.', 'Ajoute les carottes râpées 3 minutes. Sers sur le riz.']],
  ['Steak, pommes de terre et salade', 25, 0, [1, 2], [[3, 1], [9, 1], [15, 1], [31, .5]], ['Cuis les pommes de terre 20 minutes à l’eau.', 'Cuis le steak haché à cœur.', 'Assaisonne la salade avec l’huile.']],
  ['Bol d’avoine, banane et amandes', 8, 1, [0], [[11, 1], [24, 1], [19, 1], [29, .5]], ['Chauffe les flocons avec le lait 5 minutes en remuant.', 'Ajoute la banane en rondelles et les amandes.']],
  ['Fromage blanc aux fraises', 3, 1, [0, 3], [[26, 1.25], [21, 1], [29, .5]], ['Verse le fromage blanc dans un bol.', 'Ajoute les fraises coupées et les amandes.']],
  ['Toast avocat et œufs', 10, 0, [0, 3], [[10, 1], [28, 1], [1, 1]], ['Cuis les œufs 9 minutes à l’eau.', 'Écrase l’avocat sur le pain grillé.', 'Ajoute les œufs en tranches.']],
  ['Salade de lentilles, œufs et concombre', 12, 1, [1, 2], [[12, 1], [1, 1], [17, 1], [31, 1]], ['Cuis les œufs 9 minutes à l’eau.', 'Mélange les lentilles et le concombre coupé.', 'Ajoute l’huile et les œufs.']],
  ['Dinde, maïs et avocat', 15, 0, [1, 2], [[5, 1.5], [18, 1], [28, 1], [15, 1]], ['Cuis la dinde à la poêle, à cœur.', 'Mélange avec le maïs, l’avocat et la salade.']],
  ['Pommes de terre, tofu et brocoli', 25, 1, [1, 2], [[9, 1.25], [6, 1], [13, 1], [31, .5]], ['Cuis les pommes de terre 20 minutes à l’eau.', 'Fais dorer le tofu 8 minutes dans l’huile.', 'Ajoute le brocoli cuit à la vapeur.']],
  ['Pomme et beurre de cacahuète', 2, 1, [3], [[20, 1], [30, 1]], ['Coupe la pomme en quartiers.', 'Trempe-les dans le beurre de cacahuète.']]];
const VIANDE = [0, 2, 3, 4, 5], LAIT = [24, 25, 26, 27, 32], GLUTEN = [8, 10, 11];
export const RECETTES = RC.map(([n, min, eco, m, ing, et]) => { const a = L => ing.some(([x]) => L.includes(x)); return { n, min, m, ing, et, f: { v: !a(VIANDE), p: true, l: !a(LAIT), g: !a(GLUTEN), b: !!eco, r: min <= 15 }, ...valeurs(ing.map(([x, q]) => [ALIMENTS[x], q])) }; });
export const FILTRES = [['v', 'Végétarien'], ['p', 'Sans porc'], ['l', 'Sans lactose'], ['g', 'Sans gluten'], ['b', 'Petit budget'], ['r', 'Rapide']];
export const quantite = (a, q) => { const [, x, u] = /^(½|\d+)\s*(.*)$/.exec(a.q), n = (x === '½' ? .5 : +x) * q; return `${n === .5 ? '½' : n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} ${n >= 2 && !/^(g|ml)$/.test(u) ? u.replace(/^(\S*[^s\s])(?=\s|$)/, '$1s') : u}`; };
// ---------- vitamines et minéraux ----------
// nom, unité, repère par jour d'un adulte (règlement européen 1169/2011, annexe XIII : les mêmes que sur les étiquettes), à quoi ça sert
export const VITAMINES = [['Fer', 'mg', 14, 'Il aide le sang à porter l’oxygène.'], ['Calcium', 'mg', 800, 'Il construit les os et les dents.'], ['Magnésium', 'mg', 375, 'Il aide les muscles et les nerfs.'], ['Potassium', 'mg', 2000, 'Il aide les muscles et le cœur.'], ['Zinc', 'mg', 10, 'Il aide la peau et les défenses du corps.'], ['Vitamine C', 'mg', 80, 'Elle aide les défenses du corps et à prendre le fer des plantes.'], ['Vitamine D', 'µg', 5, 'Elle aide à garder le calcium. Le soleil en donne aussi.'], ['Vitamine B12', 'µg', 2.5, 'Elle aide le sang et les nerfs. Elle vient surtout des produits animaux.']];
export const microDe = (i, g) => MICRO[i] ? MICRO[i].map(v => v * g / 100) : null;
// ce qu'apportent des repas notés : le total de chaque vitamine, et le nombre d'éléments comptés
export function apports(L) { const T = VITAMINES.map(() => 0); let n = 0; for (const m of L) { let ok = false; for (const [i, g] of m.a || []) { const v = microDe(i, g); if (v) { ok = true; v.forEach((x, k) => { T[k] += x; }); } } if (ok) n++; } return { T, n }; }
