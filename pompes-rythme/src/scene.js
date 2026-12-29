import * as THREE from 'three';
import { chargerMannequin } from './mannequin.js';
import { chronologie, posture, CLAC } from './temps.js';
const W = 1080, H = 1920, MP = 120, MH = 800 + MP, MY = 845 - MP, SOL = 1493;
const COUL = {
  bleu: ['#2F7FC8', '#12385F', '#05090F'], vert: ['#2F9A50', '#14451F', '#050D07'],
  rouge: ['#B8323A', '#4A1217', '#0D0506'], violet: ['#7A4BD0', '#2F1A5C', '#08050F'] };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const rebond = x => x >= 1 ? 1 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
const rgba = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
function alea(s) { return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

export async function creerScene(c) {
  const ch = chronologie(c), T = c.textes, [HALO, MOY, BORD] = Array.isArray(c.couleur) ? c.couleur : COUL[c.couleur] || COUL.bleu;
  const logo = c.logo ? await new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = c.logo; }) : null;
  await Promise.all([600, 700, 800, 900].map(w => document.fonts.load(`${w} 100px Inter`, 'Çàéù20')));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
  // --- 3D ---
  const gl = new THREE.WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setPixelRatio(1.5); gl.setSize(W, MH);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, W / 800, .1, 100); cam.position.set(0, 7.0, 20.2); cam.lookAt(0, 3.3, 0); cam.setViewOffset(W, 800, 0, -MP, W, MH);
  const man = await chargerMannequin(); sc.add(man.groupe);
  if (c.couleur === 'rouge') man.u.muscle.value.set(1, .36, .03);
  const hc = new THREE.Color(HALO); man.u.teinte.value.set(hc.r, hc.g, hc.b);
  const mc = document.createElement('canvas'); mc.width = W; mc.height = MH; const mx = mc.getContext('2d', { willReadFrequently: true });
  // --- textures : brume et grain ---
  const R = alea(7), brume = document.createElement('canvas'); brume.width = 2160; brume.height = 1100; const bx = brume.getContext('2d');
  for (let i = 0; i < 260; i++) { const px = R() * 2160, py = R() * 1100, rx = 120 + R() * 380, ry = 5 + R() * 20, cl_ = R() < .5;
    for (const o of [-2160, 0, 2160]) { bx.save(); bx.translate(px + o, py); bx.scale(rx, ry); const g = bx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, cl_ ? rgba(HALO, .16) : 'rgba(0,0,0,.20)'); g.addColorStop(1, cl_ ? rgba(HALO, 0) : 'rgba(0,0,0,0)'); bx.fillStyle = g; bx.fillRect(-1, -1, 2, 2); bx.restore(); } }
  const grain = document.createElement('canvas'); grain.width = grain.height = 512; const gx = grain.getContext('2d'), gd = gx.createImageData(512, 512);
  for (let i = 0; i < gd.data.length; i += 4) { const v = R() < .5 ? 0 : 255; gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = v; gd.data[i + 3] = R() * 15; } gx.putImageData(gd, 0, 0);

  // --- piste en perspective ---
  const YB = 832, YV = 446, DEMI = 335, ZF = 1.62, ZC = .115, VOYAGE = 2.6, VIT = (ZF - ZC) / VOYAGE;
  const pr = (u, z) => { const s = 1 / (1 + z); return [540 + u * DEMI * s, YV + (YB - YV) * s, s]; };
  const quad = (u0, u1, z0, z1) => { x.beginPath(); [[u0, z0], [u1, z0], [u1, z1], [u0, z1]].forEach(([u, z], i) => { const p = pr(u, z); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); }); x.closePath(); };
  const COL = { '-1': [-1, -1 / 3], 0: [-1 / 3, 1 / 3], 1: [1 / 3, 1] }, OR = '#FFE08A';
  const texte = (s, px, py, taille, { a = 1, al = 'center', gr = 800, sc: e = 1, sp = -.045, maxi = 940, ombre = 0 } = {}) => {
    if (a <= 0) return; x.save(); x.globalAlpha *= a; x.textAlign = al; x.textBaseline = 'alphabetic'; x.letterSpacing = (taille * sp) + 'px'; x.font = `${gr} ${taille}px Inter`;
    const w = x.measureText(s).width, k = Math.min(1, maxi / w) * e; x.translate(px, py); x.scale(k, k); if (al === 'center') x.translate(taille * sp / 2, 0);
    if (ombre) { x.shadowColor = `rgba(0,0,0,${ombre})`; x.shadowBlur = 40; } x.fillStyle = '#fff'; x.fillText(s, 0, 0); x.restore(); };

  function piste(t, alpha) {
    if (alpha <= 0) return; x.save(); x.globalAlpha = alpha; x.lineJoin = 'miter';
    // voile
    quad(-1, 1, 0, ZF); let g = x.createLinearGradient(0, YB, 0, pr(0, ZF)[1]); g.addColorStop(0, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(255,255,255,.02)'); x.fillStyle = g; x.fill();
    // lignes de fuite
    const lig = (u, a, w) => { const p = pr(u, 0), q = pr(u, ZF), gg = x.createLinearGradient(0, p[1], 0, q[1]); gg.addColorStop(0, `rgba(255,255,255,${a})`); gg.addColorStop(1, `rgba(255,255,255,${a * .25})`); x.strokeStyle = gg; x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); };
    lig(-1.03, .85, 2.5); lig(1.03, .85, 2.5); lig(-1 / 3, .38, 1.5); lig(1 / 3, .38, 1.5);
    // traverses qui défilent
    const pas = VIT * .6, off = (t * VIT) % pas;
    for (let z = ZF - off; z > .26; z -= pas) { const p = pr(-1.03, z), q = pr(1.03, z); x.strokeStyle = `rgba(255,255,255,${.34 * sm(ZF, ZF * .55, z) * sm(.26, .36, z) + .03})`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
    // cases cibles + onde
    const allume = { '-1': 0, 0: 0, 1: 0 };
    for (const r of ch.reps) { const k = t - r.t; if (k >= 0 && k < .28 + r.maintien) allume[r.col] = Math.max(k < r.maintien ? .62 : 0, Math.pow(1 - Math.max(0, k - (k < r.maintien ? 0 : r.maintien)) / .28, 1.6));
      if (k >= 0 && k < .42) { const z = mix(.23, ZF, 1 - Math.pow(1 - k / .42, 1.6)), a = (1 - k / .42) * .9; quad(-1.03, 1.03, z, z + .05 + z * .05); x.fillStyle = `rgba(255,255,255,${a * .55})`; x.fill(); } }
    for (const m in COL) { const [a, b] = COL[m]; quad(a + .025, b - .025, .015, .225); x.fillStyle = `rgba(255,255,255,${.05 + allume[m] * .85})`; if (allume[m] > 0) { x.shadowColor = 'rgba(255,255,255,.9)'; x.shadowBlur = 50 * allume[m]; } x.fill(); x.shadowBlur = 0; x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 3.5; x.stroke(); }
    // barres
    const barres = ch.reps.flatMap(r => r.gele ? [r, { mouv: 'haut', t: r.gele.t, maintien: r.gele.fin - r.gele.t, col: 0, special: true }] : [r]);
    for (let i = barres.length - 1; i >= 0; i--) { const r = barres[i], k = r.t - t, M = r.maintien; if (k > VOYAGE || k < -.16 - M) continue;
      const [a0, b0] = COL[r.col], m = (a0 + b0) / 2, l = (r.mouv === 'large' ? .86 : r.mouv === 'serree' ? .15 : (b0 - a0) / 2 - .07), a = m - l, b = m + l, coul = r.special ? OR : '#fff', e = .040;
      if (k >= 0 || k > -M) { const z = ZC + Math.max(0, k) * VIT, zf = Math.min(ZF, ZC + (k + M) * VIT), ap = sm(VOYAGE, VOYAGE - .45, k), flou = 5 * (1 - sm(VOYAGE, VOYAGE - 1.0, k));
        x.save(); x.globalAlpha = alpha * ap; if (flou > .4) x.filter = `blur(${flou.toFixed(1)}px)`;
        if (M) { quad(a + .03, b - .03, z, Math.max(z, zf)); x.fillStyle = 'rgba(255,224,138,.42)'; x.fill(); }
        quad(a, b, z - e, z + e); x.fillStyle = coul; x.shadowColor = 'rgba(255,255,255,.6)'; x.shadowBlur = 18; x.fill(); x.shadowBlur = 0;
        if (k >= 0) { const p = pr(m, z + e); texte(T[r.mouv], p[0], p[1] - 9 * p[2], 47 * p[2], { gr: 700, sp: -.03 }); } x.restore(); }
      else { const q = -(k + M) / .16, el = 1 + q * .5; quad(m - l * el, m + l * el, ZC - .04 - q * .05, ZC + .04 + q * .10); x.fillStyle = `rgba(255,255,255,${(1 - q) * .9})`; x.fill(); } }
    x.restore();
  }

  function dessiner(t) {
    const sort = 1 - sm(ch.duree - .44, ch.duree - .24, t), entre = sm(ch.duree - .24, ch.duree - .03, t);
    const n = c.nombre, FIN = ch.fin, D = ch.duree, boucle = sm(D - .40, D - .02, t), outro = sm(FIN - .05, FIN + .2, t) * (1 - boucle);
    const po = posture(ch, t), prog = cl((t - ch.reps[0].t) / (FIN - ch.reps[0].t)) * (1 - boucle);
    const last = [...ch.reps].reverse().find(r => t >= r.t), choc = last ? Math.exp(-(t - last.t) * 5) + (last.mouv === 'claquee' && t > last.t + CLAC ? 1.6 * Math.exp(-(t - last.t - CLAC) * 7) : 0) : 0;
    const acc = sm(ch.reps[ch.mi - 1].t, ch.reps[ch.mi - 1].t + .8, t) * (1 - outro) * (1 - boucle);
    // fond
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; x.fillStyle = BORD; x.fillRect(0, 0, W, H);
    const halo = (cx, cy, rx, ry, st) => { x.save(); x.translate(cx, cy); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); st.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); };
    const F = .84 + .16 * acc + .07 * choc;
    halo(540, 830, 1180, 900, [[0, rgba(MOY, 1)], [.45, rgba(MOY, .72)], [1, rgba(MOY, 0)]]);
    halo(540, 800, 880 + 80 * acc, 520 + 60 * acc, [[0, rgba(HALO, Math.min(1, F))], [.35, rgba(HALO, F * .62)], [.7, rgba(HALO, F * .16)], [1, rgba(HALO, 0)]]);
    const bo = (t / D * 2160) % 2160; x.globalAlpha = .55; x.drawImage(brume, -bo, 700); x.drawImage(brume, 2160 - bo, 700); x.globalAlpha = 1;
    let g = x.createLinearGradient(0, 1150, 0, 1700); g.addColorStop(0, rgba(BORD, 0)); g.addColorStop(1, rgba(BORD, .96)); x.fillStyle = g; x.fillRect(0, 1150, W, H - 1150);
    g = x.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, rgba(BORD, .92)); g.addColorStop(1, rgba(BORD, 0)); x.fillStyle = g; x.fillRect(0, 0, W, 520);

    piste(t, 1 - outro * .88);

    // mannequin
    man.u.vivid.value = .88 + .22 * prog; man.poser({ d: po.d, lat: po.lat, ecart: po.ecart, saut: po.saut, claque: po.claque, souffle: Math.sin(t / D * Math.PI * 2 * Math.round(D / 3)) * (1 - po.d) }); gl.render(sc, cam);
    mx.clearRect(0, 0, W, MH); mx.imageSmoothingQuality = 'high'; mx.drawImage(gl.domElement, 0, 0, W, MH);
    const zoom = t < 1 ? mix(.965, 1, sm(0, 1, t)) : mix(1, .965, boucle), by = SOL;
    x.save(); x.translate(540, by); x.scale(zoom, zoom); x.translate(-540, -by);
    halo(540 + po.lat * po.d * 90, by - 6, 620, 90, [[0, 'rgba(0,0,0,.62)'], [.6, 'rgba(0,0,0,.35)'], [1, 'rgba(0,0,0,0)']]);
    x.save(); x.globalAlpha = .13; x.translate(0, by * 2 - 8); x.scale(1, -1); x.filter = 'blur(5px)'; x.beginPath(); x.rect(0, by - 230, W, 230); x.clip(); x.drawImage(mc, 0, MY); x.restore();   // reflet
    g = x.createLinearGradient(0, by - 8, 0, by + 215); g.addColorStop(0, rgba(BORD, 0)); g.addColorStop(1, rgba(BORD, 1)); x.fillStyle = g; x.fillRect(-60, by - 8, W + 120, 240);
    x.globalCompositeOperation = 'lighter'; x.globalAlpha = .34 + .16 * po.d; x.filter = 'blur(20px)'; x.drawImage(mc, 0, MY); x.filter = 'none'; x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    x.drawImage(mc, 0, MY); x.restore();

    // en-tête
    const fait = t > D - 1 ? 0 : ch.reps.filter(r => t >= r.haut).length, hd = t < D - 1 ? 1 - outro : entre;
    texte(c.niveau || `${T.round} ${c.round}`, 66, 292, 60, { al: 'left', gr: 700, a: hd }); texte(`${T.sur} ${n}`, 66, 346, 42, { al: 'left', gr: 600, a: hd * .78, sp: -.03 });
    const dh = fait ? t - ch.reps[fait - 1].haut : 9, im = 1 + .16 * Math.exp(-dh * 9) * (dh < 1 ? 1 : 0);
    x.save(); x.translate(1012, 392); x.scale(im, im); texte(String(fait), 0, 0, 205, { al: 'right', gr: 800, a: hd }); x.restore();
    // titre, puis mouvement
    const r1 = ch.reps[0], ta = t < r1.descente ? 1 - sm(r1.descente - .18, r1.descente, t) : entre; texte(c.titre, 540, 522, 122, { a: ta });
    for (const r of ch.reps) { const fi = Math.max(r.t + Math.min(.62 * r.e, .95), r.maintien ? r.tenue + .1 : r.mouv === 'claquee' ? r.t + .85 : 0); if (t < r.descente || t > fi || r.gele && t > r.gele.t - .3) continue; const a = sm(r.descente, r.descente + .1, t) * (1 - sm(fi - .16, fi, t)), k = t - r.t;
      texte(T[r.mouv], 540, 516, 122, { a: a * mix(.72, 1, sm(-.12, 0, k)), sc: mix(.92, 1, sm(-.5, 0, k)) + (k >= 0 ? .13 * Math.exp(-k * 9) : 0) }); }
    for (const r of ch.reps) if (r.gele) { const a = sm(r.gele.t - .3, r.gele.t - .1, t) * (1 - sm(r.gele.fin, r.gele.fin + .15, t)); texte(T.haut, 540, 516, 122, { a }); texte(T.gele, 540, 578, 46, { gr: 700, a, sp: -.03 }); }
    // messages
    const msg = (s, a0, a1) => texte(s, 540, 578, 46, { gr: 700, a: sm(a0, a0 + .15, t) * (1 - sm(a1 - .15, a1, t)), sp: -.03 });
    const rm = ch.reps[ch.mi - 1]; if (n >= 10) { const d0 = rm.maintien ? rm.tenue + .05 : rm.descente, f0 = Math.min(ch.reps[ch.mi].haut, rm.gele ? rm.gele.t - .3 : 99, ch.reps[ch.mi].maintien ? ch.reps[ch.mi].t : 99); msg(T.accelere, d0, Math.min(f0, d0 + 1.6)); }
    if (n >= 10) for (const r of ch.reps.slice(-5)) { if (r.maintien && t >= r.t) continue; const re = n - r.n + 1; msg(re > 1 ? `${T.encore} ${re}` : T.derniere, r.descente, r.haut + .12); }
    for (const r of ch.reps) if (r.maintien && t >= r.t && t < r.tenue) texte(T.nebouge, 540, 578, 46, { gr: 700, sp: -.03 });
    // décompte
    for (let i = 0; i < 3; i++) { const k = t - (1 + i); if (k >= 0 && k < 1) texte(String(3 - i), 540, 832, 325, { gr: 900, sp: 0, a: sm(0, .06, k) * (1 - sm(.82, 1, k)), sc: rebond(cl(k / .32)) * mix(1, .93, sm(.8, 1, k)), ombre: .35 }); }
    // fin
    const ap = (d, f) => sm(FIN + d, FIN + d + .22, t) * sort;
    if (outro > 0) { const k = cl((t - FIN) / .35); x.save(); x.globalAlpha = 1; texte(`${n}/${n}`, 540, 505, 280, { gr: 900, a: ap(0), sc: rebond(k), sp: -.05 });
      texte(T.question, 540, 645, 90, { a: ap(.95) });
      if (logo) { const a = ap(.25), s = 210 * mix(.8, 1, a); x.save(); x.globalAlpha = a; x.beginPath(); x.roundRect(540 - s / 2, 185 - s / 2, s, s, s * .22); x.clip(); x.drawImage(logo, 540 - s / 2, 185 - s / 2, s, s); x.restore(); }
      const a = ap(1.85); if (a > 0) { x.globalAlpha = a; x.font = '700 50px Inter'; x.letterSpacing = '-1px'; const w = Math.min(920, x.measureText(c.phraseFin).width + 90), y0 = 712 + (1 - a) * 16; x.fillStyle = '#fff'; x.beginPath(); x.roundRect(540 - w / 2, y0, w, 96, 48); x.fill(); x.fillStyle = BORD; x.textAlign = 'center'; x.fillText(c.phraseFin, 540, y0 + 66); }
      x.restore(); if (c.marque) texte(c.marque, 540, 290, 58, { gr: 800, a: ap(1.85) }); }
    // grain
    const q = alea(Math.round(t * 60) + 11); q(); const ox = q() * 512 | 0, oy = q() * 512 | 0; for (let i = -1; i < 3; i++) for (let j = -1; j < 5; j++) x.drawImage(grain, i * 512 + ox, j * 512 + oy);
  }
  return { cv, dessiner, ch, man };
}
