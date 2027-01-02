// node outils/logos/defi.mjs : les cases du mur, le dos des cartes, le papier du contrat et le sceau (aucun personnage dessus)
import fs from 'fs'; import { lancer, R } from '../outil.mjs'; import { FLAMME, LOGO } from '../../src/marque.js';
const b = await lancer(), p = await b.newPage(), f64 = f => fs.readFileSync(`${R}/public/polices/${f}.woff2`).toString('base64');
await p.setContent(`<style>@font-face{font-family:Titre;font-weight:900;src:url(data:font/woff2;base64,${f64('titre')})}</style>`);
const I = await p.evaluate(async ([tf, tr]) => {
  await document.fonts.load('900 40px Titre'); const VIF = '#cdf24a', ENCRE = '#14160f', T = 300, toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  // la flamme du logo : X, Y = milieu, s = moitié de la hauteur
  const flamme = (x, X, Y, s, f, l = 0) => { const k = s * 2 / 82, p = new Path2D(); p.addPath(new Path2D(tf), new DOMMatrix([k, 0, 0, k, X - 50 * k, Y - 50 * k])); if (l) { x.strokeStyle = f; x.lineWidth = l; x.lineJoin = 'round'; x.stroke(p); } else { x.fillStyle = f; x.fill(p); } };
  const lettre = (x, X, Y, s, f) => { const k = s / 37.5, p = new Path2D(); p.addPath(new Path2D(tr), new DOMMatrix([k, 0, 0, k, X, Y]).multiply(new DOMMatrix([1, 0, -.158, 1, 0, 0])).multiply(new DOMMatrix([1, 0, 0, 1, -53, -50.5]))); x.fillStyle = f; x.fill(p, 'evenodd'); };
  const [k, x] = toile(T * 7, T * 3), M = 14, L = T - M * 2, boite = (X, Y, f, d = 0) => { x.beginPath(); x.roundRect(X + M + d, Y + M + d, L - d * 2, L - d * 2, 84 - d); if (f) { x.fillStyle = f; x.fill(); } };
  for (let v = 0; v < 3; v++) { const Y = v * T; let X = 0; const C = () => X + T / 2, D = Y + T / 2;
    boite(X, Y, '#ffffff');                                                                                                   // à venir
    X += T; boite(X, Y, null, 6); x.strokeStyle = 'rgba(20,22,15,.34)'; x.lineWidth = 9; x.setLineDash([22, 20]); x.lineCap = 'round'; x.stroke(); x.setLineDash([]);   // manquée
    X += T; boite(X, Y, '#e4f8a0'); flamme(x, C(), D, 76, ENCRE, 13);                                                             // commencée
    X += T; boite(X, Y, VIF); flamme(x, C(), D, 86, ENCRE);                                                                     // pleine
    X += T; boite(X, Y, '#f2c64e'); x.save(); boite(X, Y); x.clip(); x.translate(C(), D); for (let i = 0; i < 12; i++) { x.rotate(Math.PI / 6); x.fillStyle = 'rgba(255,255,255,.34)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(300, -40); x.lineTo(300, 40); x.fill(); } x.restore(); flamme(x, C(), D, 86, ENCRE);   // or
    X += T; boite(X, Y, '#dfe2d7'); x.fillStyle = '#6d7263'; x.beginPath(); x.arc(C(), D, 58, .35, Math.PI * 2 - 1.15); x.quadraticCurveTo(C() - 22, D - 12, C() + 54.5, D + 20); x.fill();   // repos
    X += T; boite(X, Y, '#c9dfee'); x.strokeStyle = '#2f5f82'; x.lineWidth = 12; x.lineCap = x.lineJoin = 'round'; for (let i = 0; i < 3; i++) { x.save(); x.translate(C(), D); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, -72); x.lineTo(0, 72); for (const s of [-1, 1]) { x.moveTo(-20, s * 58); x.lineTo(0, s * 40); x.lineTo(20, s * 58); } x.stroke(); x.restore(); } }   // gelée
  const reduire = (c, w, h) => { const [d, z] = toile(w, h); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, w, h); return d; };
  // le dos des cartes : le citron, des bandes penchées comme la lettre, le logo à l'encre
  const W = 840, H = 1120, [dk, y] = toile(W, H); y.fillStyle = VIF; y.fillRect(0, 0, W, H); y.save(); y.transform(1, 0, -.158, 1, 90, 0); y.fillStyle = 'rgba(255,255,255,.26)'; for (let i = -1; i < 9; i++) y.fillRect(i * 120, 0, 58, H); y.restore(); y.strokeStyle = ENCRE; y.lineWidth = 12; y.beginPath(); y.roundRect(42, 42, W - 84, H - 84, 54); y.stroke(); y.fillStyle = VIF; y.beginPath(); y.arc(W / 2, H / 2, 236, 0, 7); y.fill(); lettre(y, W / 2, H / 2, 150, ENCRE);
  // le papier du contrat et du diplôme
  const [pk, u] = toile(640, 800); u.fillStyle = '#ffffff'; u.fillRect(0, 0, 640, 800); flamme(u, 320, 410, 290, '#f3f5ec');
  // le sceau : un tampon citron à bord festonné, le texte en rond
  const S = 840, [sk, z] = toile(S, S); z.translate(S / 2, S / 2); z.fillStyle = VIF; z.beginPath(); for (let i = 0; i <= 720; i++) { const a = i / 720 * Math.PI * 2, r = 392 + 14 * Math.cos(a * 28); z.lineTo(Math.cos(a) * r, Math.sin(a) * r); } z.fill(); z.strokeStyle = ENCRE; z.lineWidth = 10; z.beginPath(); z.arc(0, 0, 246, 0, 7); z.stroke(); flamme(z, 0, 0, 150, ENCRE);
  { const t = 'RAVIGO • JE TIENS PAROLE • '; z.fillStyle = ENCRE; z.font = '900 74px Titre'; z.textAlign = 'center'; [...t].forEach((l, i) => { z.save(); z.rotate((i + .5) / t.length * Math.PI * 2); z.fillText(l, 0, -284); z.restore(); }); }
  return [['cases', reduire(k, 1050, 450), .92], ['dos', reduire(dk, 420, 560), .9], ['papier', pk, .9], ['sceau', reduire(sk, 420, 420), .92]].map(([n, c, q]) => [n, c.toDataURL('image/webp', q).split(',')[1]]);
}, [FLAMME, LOGO]);
for (const [n, d] of I) fs.writeFileSync(`${R}/public/defi/${n}.webp`, Buffer.from(d, 'base64')); await b.close(); process.exit(0);
