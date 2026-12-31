// L'âge et l'anniversaire, calculés à partir de la date de naissance (« 1998-04-12 »). Rien d'autre ici : pas d'écran, pas de mémoire.
export const reelle = (a, m, d) => { const x = new Date(a, m - 1, d); return x.getFullYear() === a && x.getMonth() === m - 1 && x.getDate() === d; };
const N = s => s.split('-').map(Number);
export function ageLe(nais, auj) { const [a, m, d] = N(nais), [A, X, D] = N(auj); return A - a - (X < m || X === m && D < d ? 1 : 0); }
// né le 29 février : l'anniversaire tombe le 1er mars les années sans 29 février
export function estAnniversaire(nais, auj) { if (!nais) return false; const [, m, d] = N(nais), [A, X, D] = N(auj), [x, y] = m === 2 && d === 29 && !reelle(A, 2, 29) ? [3, 1] : [m, d]; return X === x && D === y && ageLe(nais, auj) > 0; }
