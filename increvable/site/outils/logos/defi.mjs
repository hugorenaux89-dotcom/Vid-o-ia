// node outils/logos/defi.mjs : les cases du mur, le dos des cartes et le papier du contrat (aucun personnage dessus)
import fs from 'fs'; import { lancer, R } from '../outil.mjs'; import { FLAMME, FEUILLE } from '../../src/marque.js';
const b = await lancer(), p = await b.newPage();
const I = await p.evaluate(([tf, tl]) => {
  const T = 300, toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  // la flamme et la feuille du logo (src/marque.js) : X, Y = milieu, s = moitié de la hauteur
  const forme = d => (x, X, Y, s) => { const k = s * 2 / 82; x.beginPath(); const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([k, 0, 0, k, X - 50 * k, Y - 50 * k])); x._p = p; }, flamme = forme(tf), feuille = forme(tl), plein = x => x.fill(x._p), trait = x => x.stroke(x._p);
  const [k, x] = toile(T * 7, T * 3), M = 14, L = T - M * 2, G = (a, b, y) => { const g = x.createLinearGradient(0, y, 0, y + T); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const carre = (X, Y, f, ombre) => { x.save(); if (ombre) { x.shadowColor = ombre; x.shadowBlur = 14; x.shadowOffsetY = 6; } x.fillStyle = f; x.beginPath(); x.roundRect(X + M, Y + M, L, L, 66); x.fill(); x.restore(); };
  const reflet = (X, Y, v, a) => { x.save(); x.beginPath(); x.roundRect(X + M, Y + M, L, L, 66); x.clip(); const g = x.createLinearGradient(X, Y, X + T, Y + T); g.addColorStop(.18 + v * .10, 'rgba(255,255,255,0)'); g.addColorStop(.34 + v * .10, `rgba(255,255,255,${a})`); g.addColorStop(.40 + v * .10, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(X, Y, T, T); x.restore(); };
  for (let v = 0; v < 3; v++) { const Y = v * T; let X = 0;
    carre(X, Y, '#ffffff'); x.strokeStyle = 'rgba(28,33,29,.10)'; x.lineWidth = 5; x.beginPath(); x.roundRect(X + M + 2, Y + M + 2, L - 4, L - 4, 64); x.stroke();                                    // à venir
    X += T; x.strokeStyle = 'rgba(28,33,29,.26)'; x.lineWidth = 8; x.setLineDash([22, 20]); x.lineCap = 'round'; x.beginPath(); x.roundRect(X + M + 6, Y + M + 6, L - 12, L - 12, 60); x.stroke(); x.setLineDash([]);   // manquée
    X += T; carre(X, Y, G('#f1ede4', '#e4dfd2', Y)); x.strokeStyle = '#c2410c'; x.lineWidth = 13; x.lineJoin = 'round'; flamme(x, X + T / 2, Y + T / 2 + 2, 78); trait(x);                                   // commencée
    X += T; carre(X, Y, G('#c9511d', '#ad390a', Y)); x.fillStyle = '#f7f5f0'; flamme(x, X + T / 2, Y + T / 2 + 2, 88); plein(x);    // pleine
    X += T; carre(X, Y, G('#d9b45e', '#b48a2f', Y)); reflet(X, Y, v, .28); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 7; x.beginPath(); x.roundRect(X + M + 14, Y + M + 14, L - 28, L - 28, 52); x.stroke(); x.fillStyle = '#fff'; x.shadowColor = 'rgba(110,70,0,.3)'; x.shadowBlur = 10; flamme(x, X + T / 2, Y + T / 2 + 2, 84); plein(x); x.shadowBlur = 0; x.shadowColor = 'transparent';    // or
    X += T; carre(X, Y, '#e6e3da'); x.fillStyle = '#8b8e82'; x.beginPath(); const c = X + T / 2, d = Y + T / 2; x.arc(c, d, 58, .35, Math.PI * 2 - 1.15); x.quadraticCurveTo(c - 22, d - 12, c + 54.5, d + 20); x.fill();                                                    // repos
    X += T; carre(X, Y, G('#dfe7ed', '#bccbd7', Y)); reflet(X, Y, v, .5); x.strokeStyle = '#466a86'; x.lineWidth = 11; for (let i = 0; i < 3; i++) { x.save(); x.translate(X + T / 2, Y + T / 2); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, -72); x.lineTo(0, 72); for (const s of [-1, 1]) { x.moveTo(-20, s * 58); x.lineTo(0, s * 40); x.lineTo(20, s * 58); } x.stroke(); x.restore(); } }   // gelée
  const [c2, z] = toile(1050, 450); z.imageSmoothingQuality = 'high'; z.drawImage(k, 0, 0, 1050, 450);
  // le dos des cartes
  const W = 840, H = 1120, [dk, y] = toile(W, H); let g = y.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2f4a3a'); g.addColorStop(.5, '#24382c'); g.addColorStop(1, '#18281f'); y.fillStyle = g; y.fillRect(0, 0, W, H); y.save(); y.translate(W / 2, H / 2); for (let i = 0; i < 24; i++) { y.rotate(Math.PI / 12); y.fillStyle = 'rgba(255,255,255,.03)'; y.beginPath(); y.moveTo(0, 0); y.lineTo(1000, -66); y.lineTo(1000, 66); y.fill(); } y.restore();
  y.strokeStyle = 'rgba(216,177,90,.9)'; y.lineWidth = 5; y.beginPath(); y.roundRect(44, 44, W - 88, H - 88, 46); y.stroke(); y.lineWidth = 3; y.strokeStyle = 'rgba(216,177,90,.4)'; y.beginPath(); y.roundRect(62, 62, W - 124, H - 124, 34); y.stroke(); y.shadowColor = 'rgba(0,0,0,.35)'; y.shadowBlur = 40; y.shadowOffsetY = 14; y.fillStyle = '#f7f5f0'; flamme(y, W / 2, H / 2, 210); plein(y);
  const [d2, w] = toile(420, 560); w.imageSmoothingQuality = 'high'; w.drawImage(dk, 0, 0, 420, 560);
  // le papier du contrat et du diplôme
  const [pk, u] = toile(640, 800); g = u.createLinearGradient(0, 0, 640, 800); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#f1ede4'); u.fillStyle = g; u.fillRect(0, 0, 640, 800); u.fillStyle = 'rgba(36,56,44,.05)'; flamme(u, 320, 420, 270); plein(u);
  return [['cases', c2, .92], ['dos', d2, .9], ['papier', pk, .9]].map(([n, c, q]) => [n, c.toDataURL('image/webp', q).split(',')[1]]);
}, [FLAMME, FEUILLE]);
for (const [n, d] of I) fs.writeFileSync(`${R}/public/defi/${n}.webp`, Buffer.from(d, 'base64')); await b.close(); process.exit(0);
