// Affichage d'une séance : piste en perspective (canvas 2D) et athlète (WebGL). Qualité ajustée toute seule.
import { WebGLRenderer, Scene, PerspectiveCamera, LinearSRGBColorSpace, Color } from 'three';
import { chargerAthlete } from './athlete.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
let partage = null;   // un seul athlète et un seul contexte 3D pour toute l'application
export async function athlete3D() {
  return partage ??= (async () => {
    const gl = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    gl.outputColorSpace = LinearSRGBColorSpace; gl.domElement.className = 'corps'; gl.domElement.setAttribute('aria-hidden', 'true');
    const sc = new Scene(), cam = new PerspectiveCamera(32, 1, .1, 100), man = await chargerAthlete(); sc.add(man.groupe);
    const o = { gl, man, w: 0, h: 0, q: Math.min(2, window.devicePixelRatio || 1), lent: 0, vu: 0,
      taille(w, h) { if (w === o.w && h === o.h && o.qv === o.q) return; o.w = w; o.h = h; o.qv = o.q; gl.setPixelRatio(o.q); gl.setSize(w, h); const r = w / h, t = Math.tan(17.2 * Math.PI / 180); cam.aspect = r; cam.fov = 2 * Math.atan(Math.max(t, t * 1.17 / r)) * 180 / Math.PI; cam.position.set(0, 7, 20.2); cam.lookAt(0, 4.0, 0); cam.updateProjectionMatrix(); },
      couleur(c) { const k = new Color(c); man.u.lisere.value.set(.55 + .45 * k.r, .55 + .45 * k.g, .55 + .45 * k.b); },
      rendre(p, vivid = 1, dt = 0) { man.u.vivid.value = vivid; man.poser(p); gl.render(sc, cam);
        if (dt > 0 && dt < .5) { o.lent += ((dt > .024 ? 1 : 0) - o.lent) * .03; if (o.lent > .6 && o.q > .75) { o.q = Math.max(.75, o.q * .8); o.lent = 0; o.taille(o.w, o.h); } } } };
    return o;
  })().catch(e => { partage = null; throw e; });
}
export const COL = { '-1': [-1, -1 / 3], 0: [-1 / 3, 1 / 3], 1: [1 / 3, 1] };
export function creerPiste(cv, noms) {
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1;
  const ZF = 1.62, ZC = .115, VOYAGE = 3.0, VIT = (ZF - ZC) / VOYAGE;
  const pr = (u, z) => { const s = 1 / (1 + z); return [W / 2 + u * W * .47 * s, H * -.62 + H * 1.59 * s, s]; };
  const quad = (a, b, z0, z1) => { x.beginPath(); [[a, z0], [b, z0], [b, z1], [a, z1]].forEach(([u, z], i) => { const p = pr(u, z); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); }); x.closePath(); };
  return {
    taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    centre: () => pr(0, ZC),
    dessiner(sq, t, debut = 0) {
      x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
      quad(-1, 1, 0, ZF); let g = x.createLinearGradient(0, pr(0, 0)[1], 0, pr(0, ZF)[1]); g.addColorStop(0, 'rgba(255,170,70,.13)'); g.addColorStop(1, 'rgba(255,170,70,.02)'); x.fillStyle = g; x.fill();
      const lig = (u, a, w) => { const p = pr(u, 0), r = pr(u, ZF), k = x.createLinearGradient(0, p[1], 0, r[1]); k.addColorStop(0, `rgba(255,205,140,${a})`); k.addColorStop(1, `rgba(255,205,140,${a * .2})`); x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(r[0], r[1]); x.stroke(); };
      lig(-1.03, .8, 1.5); lig(1.03, .8, 1.5); lig(-1 / 3, .35, 1); lig(1 / 3, .35, 1);
      const pas = VIT * .6, off = (((t * VIT) % pas) + pas) % pas;
      for (let z = ZF - off; z > .27; z -= pas) { const p = pr(-1.03, z), r = pr(1.03, z); x.strokeStyle = `rgba(255,205,140,${.26 * sm(ZF, ZF * .55, z) * sm(.26, .38, z) + .02})`; x.lineWidth = 1; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(r[0], r[1]); x.stroke(); }
      const feu = { '-1': 0, 0: 0, 1: 0 };
      for (let i = debut; i < sq.ev.length; i++) { const r = sq.ev[i], k = t - r.t; if (k < 0) break; const f = r.maintien && t < r.tenue ? .75 + .2 * Math.sin(t * 14) : Math.pow(cl(1 - k / .28), 1.6); feu[r.lat] = Math.max(feu[r.lat], f);
        if (k < .42) { const z = .23 + (ZF - .23) * (1 - Math.pow(1 - k / .42, 1.6)); quad(-1.03, 1.03, z, z + .05 + z * .05); x.fillStyle = `rgba(255,190,100,${(1 - k / .42) * .5})`; x.fill(); } }
      for (const m of ['-1', '0', '1']) { const [a, b] = COL[m]; quad(a + .025, b - .025, .015, .225); x.fillStyle = `rgba(255,190,90,${.05 + feu[m] * .85})`; if (feu[m] > .02) { x.shadowColor = 'rgba(255,150,40,.9)'; x.shadowBlur = 30 * feu[m]; } x.fill(); x.shadowBlur = 0; x.strokeStyle = 'rgba(255,240,215,.95)'; x.lineWidth = 2; x.stroke(); }
      for (let i = sq.ev.length - 1; i >= debut; i--) { const r = sq.ev[i], k = r.t - t, long = r.maintien; if (k > VOYAGE || k + long < -.16) continue;
        const [a, b] = COL[r.lat], z = ZC + Math.max(0, k) * VIT, z1 = ZC + (k + long) * VIT, ap = sm(VOYAGE, VOYAGE - .5, k), C = r.special ? '255,178,62' : '255,255,255';
        x.globalAlpha = ap;
        if (long && z1 > z) { quad(a + .10, b - .10, z, Math.min(ZF, z1)); x.fillStyle = `rgba(${C},.38)`; x.fill(); }
        if (k >= 0) { quad(a + .07, b - .07, z - .042, z + .042); x.fillStyle = `rgb(${C})`; x.shadowColor = `rgba(${C},.7)`; x.shadowBlur = 12; x.fill(); x.shadowBlur = 0;
          const p = pr((a + b) / 2, z + .042), f = Math.max(10, W * .056 * p[2]); x.font = `800 ${f}px Inter,system-ui,sans-serif`; x.textAlign = 'center'; x.fillStyle = r.special ? '#ffd68a' : '#fff'; if (p[1] - W * .012 * p[2] > f) x.fillText(noms[r.mouv].nom, p[0], p[1] - W * .012 * p[2]); }
        else if (!long || k + long < 0) { const v = cl(-(k + long) / .16), m = (a + b) / 2, l = ((b - a) / 2 - .07) * (1 + v * .5); quad(m - l, m + l, ZC - .04 - v * .05, ZC + .04 + v * .1); x.fillStyle = `rgba(${C},${(1 - v) * .9})`; x.fill(); }
        x.globalAlpha = 1; }
    },
  };
}
