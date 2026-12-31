// Le nom et le logo, à un seul endroit : la flamme (l'énergie) et la feuille (la nourriture)
export const NOM = 'Ravigo';
export const FLAMME = 'M52 10c4 14 27 24 27 48 0 18-13 31-29 31S21 76 21 59c0-12 7-19 11-28 4 3 7 6 8 11 6-8 12-18 12-32z', FEUILLE = 'M50 82c-11-4-15-16-9-27 11 1 19 9 18 20-1 3-4 6-9 7z', NERVURE = 'M43 60c5 6 8 13 8 21';
let n = 0;
// `arrondi` : 24 pour l'écran, 0 pour un carré plein (le téléphone arrondit lui-même) ; `echelle` : place prise par la flamme
export const logoSvg = (s = 34, { arrondi = 24, echelle = .83, blanc = '#fff' } = {}) => { const id = 'lg' + n++, d = 50 - 50 * echelle; return `<svg class="logo-r" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff4a12"/></linearGradient></defs><rect width="100" height="100" rx="${arrondi}" fill="url(#${id})"/><g transform="translate(${d.toFixed(2)} ${(d - .5).toFixed(2)}) scale(${echelle})"><path d="${FLAMME}" fill="${blanc}"/><path d="${FEUILLE}" fill="url(#${id})"/><path d="${NERVURE}" stroke="${blanc}" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`; };
// la flamme seule, pour les jours tenus
export const flammeSvg = (s = 20, c = '#ff5a1f') => `<svg width="${s}" height="${s}" viewBox="14 6 72 86" aria-hidden="true"><path d="${FLAMME}" fill="${c}"/></svg>`;
// les mêmes formes pour les images dessinées (cartes, partages) : X, Y = milieu ; s = la moitié de la hauteur, à peu près
const courbe = (x, X, Y, k, x0, y0, L) => { const p = (a, b) => [X + (a - 50) * k, Y + (b - 49.5) * k]; x.beginPath(); x.moveTo(...p(x0, y0)); for (let i = 0; i < L.length; i += 6) x.bezierCurveTo(...p(L[i], L[i + 1]), ...p(L[i + 2], L[i + 3]), ...p(L[i + 4], L[i + 5])); x.closePath(); };
export const tracerFlamme = (x, X, Y, s) => courbe(x, X, Y, s * 1.95 / 79, 52, 10, [56, 24, 79, 34, 79, 58, 79, 76, 66, 89, 50, 89, 34, 89, 21, 76, 21, 59, 21, 47, 28, 40, 32, 31, 36, 34, 39, 37, 40, 42, 46, 34, 52, 24, 52, 10]);
export const tracerFeuille = (x, X, Y, s) => courbe(x, X, Y, s * 1.95 / 79, 50, 82, [39, 78, 35, 66, 41, 55, 52, 56, 60, 64, 59, 75, 58, 78, 55, 81, 50, 82]);
