// Le nom et le logo, à un seul endroit : deux feuilles (la nourriture) qui montent et dessinent une flamme (l'énergie)
export const NOM = 'Ravigo', VERT = '#24382c', PAPIER = '#f7f5f0', ROUILLE = '#c2410c';
// chaque forme : son point de départ, puis des courbes. Les mêmes chiffres servent au logo et aux images dessinées
const GRANDE = [57, 9, [61, 31, 82, 42, 79, 64, 77, 80, 65, 90, 50, 91, 52, 74, 60, 60, 57, 9]], PETITE = [42, 34, [44, 48, 47, 62, 44, 91, 29, 88, 20, 77, 21, 63, 22, 51, 34, 46, 42, 34]];
const enSvg = ([x, y, L]) => `M${x} ${y}C${L.join(' ')}Z`;
export const FEUILLE = enSvg(PETITE), FLAMME = enSvg(GRANDE) + FEUILLE;
// `arrondi` : 23 pour l'écran, 0 pour un carré plein (le téléphone arrondit lui-même) ; `echelle` : place prise par le dessin
export const logoSvg = (s = 34, { arrondi = 23, echelle = .74, fond = VERT, encre = PAPIER } = {}) => { const d = 50 - 50 * echelle; return `<svg class="logo-r" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="${arrondi}" fill="${fond}"/><path transform="translate(${d.toFixed(2)} ${d.toFixed(2)}) scale(${echelle})" d="${FLAMME}" fill="${encre}"/></svg>`; };
// la flamme seule, pour les jours tenus
export const flammeSvg = (s = 20, c = ROUILLE) => `<svg width="${s}" height="${s}" viewBox="14 6 72 88" aria-hidden="true"><path d="${FLAMME}" fill="${c}"/></svg>`;
// les mêmes formes pour les images dessinées (cartes, partages) : X, Y = milieu ; s = la moitié de la hauteur
const courbes = (x, X, Y, k, F) => { const p = (a, b) => [X + (a - 50) * k, Y + (b - 50) * k]; x.beginPath(); for (const [x0, y0, L] of F) { x.moveTo(...p(x0, y0)); for (let i = 0; i < L.length; i += 6) x.bezierCurveTo(...p(L[i], L[i + 1]), ...p(L[i + 2], L[i + 3]), ...p(L[i + 4], L[i + 5])); x.closePath(); } };
export const tracerFlamme = (x, X, Y, s) => courbes(x, X, Y, s * 2 / 82, [GRANDE, PETITE]);
export const tracerFeuille = (x, X, Y, s) => courbes(x, X, Y, s * 2 / 82, [PETITE]);
