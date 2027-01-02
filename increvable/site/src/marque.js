// Le nom et le logo, à un seul endroit : un « R » qui avance, avec une flamme à la place du trou de la lettre
export const NOM = 'Ravigo', VIF = '#cdf24a', ENCRE = '#14160f', PAPIER = '#f1f2ec';
// la flamme : son point de départ, puis des courbes. Les mêmes chiffres servent au logo et aux images dessinées
const TROU = [52, 26, [54.3, 34, 63.5, 36.3, 63.5, 45.5, 63.5, 53, 58.3, 57, 52, 57, 45.6, 57, 41, 53, 41, 46.6, 41, 42, 43.9, 39.1, 45.6, 36.3, 46.8, 38.6, 47.9, 39.7, 49.1, 40.3, 48.5, 35.1, 49.7, 30, 52, 26]];
const LETTRE = 'M20 13H53C73 13 86 24.500 86 42C86 54 79 62.500 68 66L87 88H61.500L45 68V88H20Z', enSvg = ([x, y, L], s = 1, a = 0, b = 0) => `M${+(x * s + a).toFixed(2)} ${+(y * s + b).toFixed(2)}C${L.map((v, i) => +(v * s + (i % 2 ? b : a)).toFixed(2)).join(' ')}Z`;
export const LOGO = LETTRE + enSvg(TROU), FLAMME = enSvg(TROU, 2.58, -84.7, -57.1);   // la flamme seule remplit un carré de 100
// `arrondi` : 23 pour l'écran, 0 pour un carré plein (le téléphone arrondit lui-même) ; `echelle` : place prise par le dessin
export const logoSvg = (s = 34, { arrondi = 23, echelle = .78, fond = VIF, encre = ENCRE } = {}) => `<svg class="logo-r" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true">${fond ? `<rect width="100" height="100" rx="${arrondi}" fill="${fond}"/>` : ''}<path transform="translate(50 50) scale(${echelle}) skewX(-9) translate(-53 -50.500)" d="${LOGO}" fill="${encre}" fill-rule="evenodd"/></svg>`;
// la flamme seule, pour les jours tenus
export const flammeSvg = (s = 20, c = 'currentColor') => `<svg class="fl-r" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${FLAMME}" fill="${c}"/></svg>`;
// la même flamme pour les images dessinées (cartes, partages) : X, Y = milieu ; s = la moitié de la hauteur
export const tracerFlamme = (x, X, Y, s) => { const k = s / 15.5, p = (a, b) => [X + (a - 52) * k, Y + (b - 41.5) * k], [x0, y0, L] = TROU; x.beginPath(); x.moveTo(...p(x0, y0)); for (let i = 0; i < L.length; i += 6) x.bezierCurveTo(...p(L[i], L[i + 1]), ...p(L[i + 2], L[i + 3]), ...p(L[i + 4], L[i + 5])); x.closePath(); };
// le « R » dessiné dans une image, avec la même pente
export const tracerR = (x, X, Y, s, coul = ENCRE) => { x.save(); x.translate(X, Y); x.scale(s / 37.5, s / 37.5); x.transform(1, 0, -.158, 1, 0, 0); x.translate(-53, -50.5); x.fillStyle = coul; x.fill(new Path2D(LOGO), 'evenodd'); x.restore(); };
