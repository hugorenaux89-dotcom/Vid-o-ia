// Images à partager (1080 x 1920) et courte vidéo, dessinées dans le téléphone.
import { NIVEAUX, DISCIPLINES } from './niveaux.js';
import { athlete3D } from './athlete.js'; import { im } from './qui.js';
import * as Son from './son.js';
import { CLAIR, LUMIERE, ENCRE, DOUX } from './themes.js'; import { enAction } from './vues.js';
export const img = u => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = u; });
export const lettres = () => Promise.all([document.fonts.load('800 90px Inter'), document.fonts.load('800 50px Inter'), document.fonts.load('600 40px Inter')]).catch(() => {});
export function pinceau(x) { x.textAlign = 'center'; return (s, y, f, col, m = 900) => { x.font = f; const w = x.measureText(s).width; x.save(); x.translate(540, y); if (w > m) x.scale(m / w, m / w); if (col === 'or') { const q = x.createLinearGradient(0, -90, 0, 8); q.addColorStop(0, '#ff6a2e'); q.addColorStop(1, '#e03c00'); col = q; } x.fillStyle = col; x.fillText(s, 0, 0); x.restore(); }; }
// la même lumière que dans l'appli : pêche, verte ou bleue en haut, blanc chaud dessous
export function fond(x) { const g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, LUMIERE[document.documentElement.dataset.l] || LUMIERE.peche); g.addColorStop(.34, CLAIR[0]); g.addColorStop(1, CLAIR[0]); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); }
// le grand rond orange de l'appli, derrière le personnage
export function disque(x, y = 900, r = 440, alpha = 1) { x.save(); x.globalAlpha *= alpha; const g = x.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, '#ff5a1f'); g.addColorStop(1, '#ffb18c'); x.fillStyle = g; x.beginPath(); x.arc(540, y, r, 0, Math.PI * 2); x.fill(); x.restore(); }
// le personnage, posé sur l'image avec des bords fondus : aucun rectangle visible autour
let voile = null; export function perso(x, A, a, b, l, h) { const k = voile ??= document.createElement('canvas'), W = Math.round(l), H = Math.round(h); if (k.width !== W || k.height !== H) { k.width = W; k.height = H; } const z = k.getContext('2d'); z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, W, H); z.drawImage(A.gl.domElement, 0, 0, W, H); z.globalCompositeOperation = 'destination-in'; for (const [c, d] of [[W, 0], [0, H]]) { const g = z.createLinearGradient(0, 0, c, d); g.addColorStop(0, 'transparent'); g.addColorStop(.08, '#000'); g.addColorStop(.9, '#000'); g.addColorStop(1, 'transparent'); z.fillStyle = g; z.fillRect(0, 0, W, H); } x.drawImage(k, a, b, l, h); }
export const rond = (x, i, a, b, s, r = .2) => { x.save(); x.beginPath(); x.roundRect(a, b, s, s, s * r); x.clip(); x.drawImage(i, a, b, s, s); x.restore(); };
// o : { d, n, but, unite, diplome: { titre, prenom, lignes: [[valeur, mot]], debut, fin, logos: [[url, gagné]] } }
export async function carte({ d = 'pompes', n = 10, but = '', unite = '', diplome = null }) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), N = NIVEAUX[n - 1]; await lettres(); fond(x); const T = pinceau(x), L = await img(im(`logos/${d}-${n}.webp`));
  if (diplome) {
    T('DIPLÔME', 300, '800 46px Inter', DOUX); rond(x, L, 240, 350, 600); T(diplome.prenom || 'Parcours terminé', 1080, '800 104px Inter', ENCRE); T(diplome.titre, 1160, '800 50px Inter', 'or');
    const P = await Promise.all(diplome.logos.map(([u]) => img(u))), par = 10, t = P.length > 10 ? 68 : 80, pas = P.length > 10 ? 76 : 90; P.forEach((p, i) => { x.save(); x.globalAlpha = diplome.logos[i][1] ? 1 : .2; rond(x, p, 540 - pas * 5 + (pas - t) / 2 + (i % par) * pas, 1205 + Math.floor(i / par) * pas, t, .24); x.restore(); });
    const y = 1205 + Math.ceil(P.length / par) * pas, l = diplome.lignes; if (l.length <= 3) l.forEach(([a, b], i) => { x.save(); x.translate((i - (l.length - 1) / 2) * 300, 0); T(a, y + 110, '800 88px Inter', ENCRE, 270); T(b, y + 160, '600 36px Inter', ENCRE, 270); x.restore(); }); T(`Du ${diplome.debut} au ${diplome.fin}`, Math.min(1720, y + 230), '600 36px Inter', ENCRE); T('Ravigo', Math.min(1845, y + 360), '800 78px Inter', 'or');
  } else { rond(x, L, 160, 270, 760); T(String(but), 1300, '800 300px Inter', N.couleur, 860); T(`${unite === 's' ? 'secondes' : unite}, niveau ${n} sur 10`, 1390, '800 54px Inter', ENCRE); T(N.nom, 1520, '800 110px Inter', ENCRE); T('Ravigo', 1680, '800 92px Inter', 'or'); }
  return new Promise(ok => c.toBlob(b => ok(b), 'image/png'));
}
export const peutFilmer = () => !!window.MediaRecorder && !!HTMLCanvasElement.prototype.captureStream;
// Courte vidéo verticale : l'athlète, puis le logo. On garde l'écran ouvert pendant 5 secondes.
export async function film({ d, n, but, unite }, avance = () => {}) {
  await lettres(); const A = await athlete3D(), L = await img(im(`logos/${d}-${n}.webp`)), N = NIVEAUX[n - 1], c = document.createElement('canvas'); c.width = 720; c.height = 1280; const x = c.getContext('2d', { alpha: false }), T = pinceau(x), D = 5.2;
  const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); if (!type) throw Error('format'); const st = c.captureStream(30), so = Son.flux(); if (so) st.addTrack(so.piste); const R = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 6e6 }), B = []; R.ondataavailable = e => e.data.size && B.push(e.data); const fini = new Promise(r => { R.onstop = r; });
  const w0 = A.w, h0 = A.h, q0 = A.q; A.q = 1.5; A.taille(720, 480); A.niveau(n); const li = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }; R.start(); const t0 = performance.now(); let coup = false; Son.effet('montee', .4);
  await new Promise((ok, non) => { (function pas() { const t = (performance.now() - t0) / 1000; avance(Math.min(1, t / D)); try { x.setTransform(2 / 3, 0, 0, 2 / 3, 0, 0); fond(x); disque(x, 860, 430); const k = li((t - 2.1) / .35); if (!coup && t > 2.1) { coup = true; Son.effet('grave', 1.1); Son.accord(.15); A.impact(1.2); }
      const v = enAction(d)(t); A.rendre(v.P, { ...v, dt: .016 }); x.globalAlpha = 1 - .85 * k; perso(x, A, 0, 500, 1080, 720); x.globalAlpha = 1;
      if (k > 0) { x.save(); x.globalAlpha = k; const s = 720 * (1.25 - .25 * k); rond(x, L, 540 - s / 2, 640 - s / 2, s); x.restore(); } T(k > .5 ? N.nom : `Niveau ${n}`, 210, '800 120px Inter', ENCRE); T(DISCIPLINES[d].nom, 1210, '800 60px Inter', ENCRE); T(String(but), 1440, '800 270px Inter', N.couleur); T(unite === 's' ? 'secondes' : unite, 1510, '800 50px Inter', ENCRE); T('Ravigo', 1680, '800 92px Inter', 'or'); const f = t > 2.1 ? Math.max(0, .8 - (t - 2.1) * 2.4) : 0; if (f) { x.fillStyle = `rgba(255,255,255,${f})`; x.fillRect(0, 0, 1080, 1920); }
    } catch (e) { return non(e); } t < D ? requestAnimationFrame(pas) : ok(); })(); });
  R.stop(); await fini; so?.fin(); A.q = q0; A.taille(w0 || 300, h0 || 300); return new Blob(B, { type: type.split(';')[0] });
}
// enregistre une animation dessinée par image(x, t) dans un cadre de 1080 x 1920
export async function filmer({ duree, image, avance = () => {}, avant = () => {}, A }) {
  const c = document.createElement('canvas'); c.width = 720; c.height = 1280; const x = c.getContext('2d', { alpha: false }), type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); if (!type) throw Error('format'); const st = c.captureStream(30), so = Son.flux(); if (so) st.addTrack(so.piste); const R = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 6e6 }), B = []; R.ondataavailable = e => e.data.size && B.push(e.data); const fini = new Promise(r => { R.onstop = r; }), w0 = A?.w, h0 = A?.h; avant(A); R.start(); const t0 = performance.now();
  await new Promise((ok, non) => { (function pas() { const t = (performance.now() - t0) / 1000; avance(Math.min(1, t / duree)); try { x.setTransform(2 / 3, 0, 0, 2 / 3, 0, 0); image(x, Math.min(t, duree)); } catch (e) { return non(e); } t < duree ? requestAnimationFrame(pas) : ok(); })(); }); R.stop(); await fini; so?.fin(); A?.taille(w0 || 300, h0 || 300); return new Blob(B, { type: type.split(';')[0] });
}

// le bilan du mois : { titre, L: [[nombre, mot]] }
export async function afficheMois({ titre, L }) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); await lettres(); fond(x); const T = pinceau(x); T('Mon mois', 230, '800 60px Inter', DOUX); T(titre, 340, '800 104px Inter', ENCRE);
  const h = 250, y0 = 460 + (4 - L.length) * h / 2; L.forEach(([a, b], i) => { const y = y0 + i * (h + 30); x.save(); x.shadowColor = 'rgba(70,40,20,.12)'; x.shadowBlur = 50; x.shadowOffsetY = 16; x.fillStyle = '#fff'; x.beginPath(); x.roundRect(110, y, 860, h, 64); x.fill(); x.restore(); T(a, y + 142, '800 130px Inter', 'or'); T(b, y + 206, '600 44px Inter', ENCRE); });
  T('Ravigo', 1780, '800 92px Inter', 'or'); return new Promise(ok => c.toBlob(b => ok(b), 'image/png'));
}
