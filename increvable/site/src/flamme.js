// La flamme et la glace, dessinées dans le téléphone : des courbes lisses, nettes à toutes les tailles. Aucune image, aucune 3D : marche partout.
import { calme } from './seance.js';
let g = 11; const rnd = () => (g = (g * 16807) % 2147483647) / 2147483647, B = new Float32Array(65536).map(rnd), cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, li = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const br = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), a = (j & 255) << 8, c = (j + 1 & 255) << 8, k = i & 255, l = i + 1 & 255; return (B[a + k] * (1 - s) + B[a + l] * s) * (1 - t) + (B[c + k] * (1 - s) + B[c + l] * s) * t; };
const bruit = (x, y) => .56 * br(x, y) + .29 * br(x * 2.1 + 7, y * 2.1 + 3) + .15 * br(x * 4.3 + 1, y * 4.3 + 9);
// couleurs : la flamme passe du rouge braise à l'or blanc en grandissant
const TEINTES = [[[150, 20, 4], [255, 74, 12], [255, 150, 40]], [[190, 34, 4], [255, 112, 18], [255, 208, 92]], [[220, 70, 6], [255, 162, 34], [255, 240, 170]], [[236, 120, 16], [255, 205, 84], [255, 255, 240]]];
const mel = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], teinte = s => { const x = cl((s - 1) / 12) * 3, i = Math.min(2, Math.floor(x)); return [0, 1, 2].map(k => mel(TEINTES[i][k], TEINTES[i + 1][k], x - i)); };
const C = document.createElement('canvas'), X = C.getContext('2d', { willReadFrequently: true });
function points(w, h, f) { if (C.width !== w || C.height !== h) { C.width = w; C.height = h; } const D = X.createImageData(w, h), d = D.data; for (let j = 0, q = 0; j < h; j++) for (let i = 0; i < w; i++, q += 4) { const o = f(i / w, 1 - j / h); if (o) { d[q] = o[0]; d[q + 1] = o[1]; d[q + 2] = o[2]; d[q + 3] = o[3]; } } X.putImageData(D, 0, 0); return C; }
const O = [0, 0, 0, 0];
// Une langue de feu : une goutte lisse dont la pointe ondule. (cx, y) le pied, r la demi-largeur, h la hauteur, dx le balancement de la pointe
function langue(x, cx, y, r, h, dx, coude = 0) {
  const t = y - h, X0 = cx + dx; x.beginPath(); x.moveTo(X0, t); x.bezierCurveTo(X0 + r * .10 + coude, t + h * .26, cx + r * 1.12, y - h * .56, cx + r, y - h * .27); x.bezierCurveTo(cx + r * .93, y - h * .07, cx + r * .52, y, cx, y);
  x.bezierCurveTo(cx - r * .52, y, cx - r * .93, y - h * .07, cx - r, y - h * .27); x.bezierCurveTo(cx - r * 1.10, y - h * .50, cx - r * .30 + coude, t + h * .34, X0, t); x.closePath();
}
const rgb = (c, a = 1) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`, GLACE = [[70, 130, 190], [120, 185, 230], [214, 240, 255]];
// dessine la flamme dans x, dans le cadre donné ; taille 0 à 13 (0 : une petite veilleuse à rallumer)
export function dessinFlamme(x, a, b, w, h, taille, t, gel = 0) {
  if (gel) t = 1.3; const n = Math.max(0, Math.min(13, taille)), k = Math.sqrt(n / 13), T0 = teinte(Math.max(1, n)), T = gel ? T0.map((c, i) => mel(c, GLACE[i], gel * .78)) : T0, H = h * (n ? .50 + .40 * k : .34), R = Math.min(w * (n ? .25 + .13 * k : .16), H * .37) * (gel ? .72 : 1), cx = a + w / 2, y = b + h * .95, v = gel ? 0 : 1, o = n || gel ? 1 : .62;
  const s = (f, p) => v * Math.sin(t * f + p), bat = 1 + .035 * s(5.1, 0) + .02 * s(8.3, 2), HH = H * bat * (gel ? .86 : 1); x.save(); x.globalAlpha = o;
  if (!gel) { const G = x.createRadialGradient(cx, y - HH * .42, 0, cx, y - HH * .42, Math.min(w * .5, h * .5)); G.addColorStop(0, rgb(T[1], .30 + .22 * k + .05 * s(4, 1))); G.addColorStop(.55, rgb(T[0], .10 + .08 * k)); G.addColorStop(1, rgb(T[0], 0)); x.fillStyle = G; x.fillRect(a, b, w, h); }
  // le lit de lumière sous la flamme
  { x.save(); x.translate(cx, y); x.scale(1, .16); const G = x.createRadialGradient(0, 0, 0, 0, 0, R * 1.5); G.addColorStop(0, rgb(T[2], .55)); G.addColorStop(.5, rgb(T[1], .28)); G.addColorStop(1, rgb(T[1], 0)); x.fillStyle = G; x.beginPath(); x.arc(0, 0, R * 1.5, 0, 7); x.fill(); x.restore(); }
  // trois peaux, de la plus sombre à la plus claire ; chacune a sa langue du milieu et, dès que la flamme est installée, deux langues de côté
  const cote = n < 2 ? 0 : Math.min(1, .55 + n / 20), PEAUX = [[1, 1, T[0], T[1], .0], [.74, .73, T[1], mel(T[1], T[2], .65), .9], [.45, .47, mel(T[1], T[2], .75), T[2].map(c => Math.min(255, c + 24)), 1.9]];
  PEAUX.forEach(([pr, ph, bas, haut, dec], i) => {
    const r = R * pr, hh = HH * ph, dx = (R * .30 * s(2.3, -dec) + R * .12 * s(4.7, -dec * 1.6)) * (.6 + .4 * ph) + R * .10 * ph, co = R * .16 * s(3.1, -dec), y0 = y - R * .06 * i, G = x.createLinearGradient(0, y0, 0, y0 - hh); G.addColorStop(0, rgb(i ? haut : mel(bas, haut, .55))); G.addColorStop(i ? .5 : .38, rgb(mel(haut, bas, i ? .35 : .45))); G.addColorStop(1, rgb(bas)); x.fillStyle = G;
    if (i === 0) { x.shadowColor = rgb(T[1], gel ? 0 : .75); x.shadowBlur = R * .45; } else x.shadowBlur = 0;
    if (cote && i < 2) for (const g of [-1, 1]) { const q = .60 + .10 * s(3.7, g * 2 + i), hc = HH * ph * cote * (g < 0 ? .66 : .56) * (1 + .10 * s(4.3, g + 3)); langue(x, cx + g * r * .50, y0 - R * .02, r * q, hc, g * r * (.34 + .16 * s(2.9, g * 1.7 - dec)), g * r * .08); x.fill(); }
    langue(x, cx, y0, r, hh, dx, co); x.fill();
  });
  // le cœur, et un reflet doux sur le bord
  x.shadowBlur = 0; { const c = [cx + R * .03 * s(3, 0), y - HH * .17], q = R * .42, G = x.createRadialGradient(...c, 0, ...c, q); G.addColorStop(0, rgb([255, 255, 246], n ? .95 : .6)); G.addColorStop(1, rgb([255, 255, 246], 0)); x.fillStyle = G; x.beginPath(); x.arc(...c, q, 0, 7); x.fill(); }
  // les étincelles montent ; plus la flamme est grande, plus il y en a
  if (v && n && w > 40) { x.globalCompositeOperation = 'lighter'; const nb = 3 + Math.round(n * .9); for (let i = 0; i < nb; i++) { const p = (t * (.22 + .20 * B[i * 3 + 1]) + B[i * 7 + 2]) % 1, X1 = cx + (B[i * 5 + 3] - .5) * R * 2.3 + Math.sin(t * 2 + i * 2) * R * .16, Y1 = y - HH * .35 - p * (HH * .75), q = Math.max(.5, w * (.006 + .012 * B[i * 11])) * (1 - p * .6), al = Math.sin(Math.PI * p) * .9; if (Y1 < b + 2) continue; x.fillStyle = rgb(T[2], al); x.beginPath(); x.arc(X1, Y1, q, 0, 7); x.fill(); x.fillStyle = rgb(T[1], al * .3); x.beginPath(); x.arc(X1, Y1, q * 2.6, 0, 7); x.fill(); } }
  x.restore(); if (gel) glace(x, a, b, w, h, gel);
}
// cristal de glace : grandes facettes, arêtes claires, éclats au sol. k de 0 à 1 : il monte et craque
const FORME = [[.50, .02], [.66, .13], [.74, .34], [.86, .56], [.80, .84], [.62, .985], [.36, .985], [.19, .82], [.15, .55], [.28, .36], [.33, .15]], NOEUDS = [[.47, .30], [.58, .52], [.40, .62], [.55, .80]];
function glace(x, a, b, w, h, k) {
  const P = p => [a + p[0] * w, b + p[1] * h], n = FORME.length, pres = p => NOEUDS.reduce((m, q, i) => { const d = Math.hypot(p[0] - q[0], (p[1] - q[1]) * 1.4); return d < m[0] ? [d, i] : m; }, [9, 0])[1]; x.save(); if (k < 1) { x.beginPath(); const y = b + h * (1 - k * 1.05); x.moveTo(a, b + h * 1.02); for (let i = 0; i <= 12; i++) x.lineTo(a + w * i / 12, y + (B[i * 7] - .5) * h * .14); x.lineTo(a + w, b + h * 1.02); x.clip(); }
  const face = (L, i) => { const [p, q] = [L[0], L[1]].map(P); x.beginPath(); L.forEach((v, j) => { const [c, d] = P(v); j ? x.lineTo(c, d) : x.moveTo(c, d); }); x.closePath(); const G = x.createLinearGradient(...p, ...P(L[2])), o = .16 + .34 * B[i * 13 + 5]; G.addColorStop(0, `rgba(214,240,255,${o + .16})`); G.addColorStop(1, `rgba(90,165,225,${o * .7})`); x.fillStyle = G; x.fill(); x.strokeStyle = 'rgba(235,249,255,.62)'; x.lineWidth = Math.max(.6, w * .006); x.stroke(); };
  for (let i = 0; i < n; i++) { const p = FORME[i], q = FORME[(i + 1) % n], c = pres(p), d = pres(q); face([p, q, NOEUDS[c]], i); if (c !== d) face([q, NOEUDS[c], NOEUDS[d]], i + 20); } face([NOEUDS[0], NOEUDS[1], NOEUDS[2]], 40); face([NOEUDS[1], NOEUDS[2], NOEUDS[3]], 41);
  x.beginPath(); FORME.forEach((v, i) => { const [c, d] = P(v); i ? x.lineTo(c, d) : x.moveTo(c, d); }); x.closePath(); x.strokeStyle = 'rgba(244,252,255,.95)'; x.lineWidth = Math.max(1, w * .013); x.lineJoin = 'round'; x.shadowColor = '#8fd0ff'; x.shadowBlur = w * .07; x.stroke(); x.shadowBlur = 0; x.lineWidth = Math.max(.6, w * .007); x.strokeStyle = 'rgba(255,255,255,.85)'; for (const [p, q, r] of [[[.30, .44], [.38, .50], [.36, .58]], [[.68, .30], [.63, .40], [.70, .46]], [[.46, .88], [.52, .82], [.50, .72]]]) { x.beginPath(); x.moveTo(...P(p)); x.lineTo(...P(q)); x.lineTo(...P(r)); x.stroke(); }
  for (const [p, s] of [[[.36, .22], .05], [[.70, .60], .035], [[.27, .70], .03]]) { const [c, d] = P(p), l = s * w; x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(c, d - l * 1.7); x.lineTo(c + l * .22, d); x.lineTo(c, d + l * 1.7); x.lineTo(c - l * .22, d); x.closePath(); x.fill(); x.beginPath(); x.moveTo(c - l, d); x.lineTo(c, d + l * .2); x.lineTo(c + l, d); x.lineTo(c, d - l * .2); x.closePath(); x.fill(); } x.restore();
}
// flamme vivante dans une zone ; geler : la glace se forme sous les yeux
export function poserFlamme(zone, { taille = 0, froide = false, geler = false } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), q = Math.min(2, devicePixelRatio || 1); c.className = 'flamme-c'; c.setAttribute('aria-hidden', 'true'); zone.replaceChildren(c); const t0 = performance.now() / 1000; let prec = -1, w = 0, h = 0;
  (function boucle() { if (!c.isConnected && prec >= 0) return; const t = performance.now() / 1000 - t0; if (!document.hidden && t - prec > .04) { prec = t; const l = zone.clientWidth, m = zone.clientHeight; if (l && m) { if (l !== w || m !== h) { w = l; h = m; c.width = l * q; c.height = m * q; } x.clearRect(0, 0, c.width, c.height); const k = !froide ? 0 : geler && !calme() ? cl((t - .5) / .9) : 1; dessinFlamme(x, 0, 0, c.width, c.height, taille, calme() ? 1.3 : t, k); if ((calme() || k === 1) && t > .4) return; } } requestAnimationFrame(boucle); })(); return c;
}
// l'écran s'embrase une seconde
export function embraser(duree = 1.1) {
  if (calme()) return; const c = document.createElement('canvas'); c.className = 'embrase'; c.width = 270; c.height = 480; c.setAttribute('aria-hidden', 'true'); document.body.append(c); const x = c.getContext('2d'), t0 = performance.now(), T = teinte(9);
  (function pas() { const t = (performance.now() - t0) / 1000 / duree; if (t >= 1) return c.remove(); const H = 1.25 * Math.sin(Math.PI * Math.pow(t, .7)) + .02, s = t * duree; const i = points(60, 104, (u, v) => { const n = bruit(u * 5 + 3, v * 3.2 - s * 4.4), m = bruit(u * 11, v * 6 - s * 7), q = 1 - v / H + (n - .5) * 1.15 + (m - .5) * .5; if (q <= 0) return null; const e = cl(q * 1.1), r = e < .5 ? mel(T[0], T[1], e * 2) : mel(T[1], T[2], e * 2 - 1); O[0] = r[0]; O[1] = r[1]; O[2] = r[2]; O[3] = li(0, .4, q) * 235; return O; }); x.clearRect(0, 0, 270, 480); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 270, 480); requestAnimationFrame(pas); })();
}
