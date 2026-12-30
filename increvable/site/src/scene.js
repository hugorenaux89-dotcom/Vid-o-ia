// La scène : un seul athlète, un seul contexte 3D pour toute l'appli, et la piste du rythme.
import { WebGLRenderer, Scene, PerspectiveCamera, LinearSRGBColorSpace, Color, Matrix4, Vector3 } from 'three';
import { chargerAthlete } from './corps.js';
import { POSES, preparer, donnerMatrice } from './poses.js';
import { THEMES } from './themes.js';
import { creerDecor } from './decor.js';
import { quiEst } from './qui.js';
import { vueDouce } from './poses-doux.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
// Caméras : az = angle autour de l'athlète (0 = de face), y = hauteur, vis = point regardé, l et h = place à montrer
const VUES = {
  pompes: { az: 0, d: 20.2, y: 7, vis: [0, 4, 0], l: 13.2, h: 12.6 }, tractions: { az: 158, d: 36, y: 13.5, vis: [0, 12.2, -.4], l: 13.2, h: 25 }, tractionsFace: { az: 22, d: 36, y: 13.5, vis: [0, 12.2, -.4], l: 13.2, h: 25 },
  squats: { az: 32, d: 36, y: 9.8, vis: [0, 9.6, 0], l: 13, h: 22.4 }, abdos: { az: 68, d: 30, y: 7.5, vis: [0, 3.4, -3.6], l: 18.4, h: 12.5 }, dips: { az: 36, d: 36, y: 14.5, vis: [0, 10.2, -.6], l: 14.5, h: 21.5 }, chaise: { az: 48, d: 34, y: 9, vis: [0, 5.2, 3.4], l: 17, h: 14 },
  debout: { az: 20, d: 34, y: 10, vis: [0, 9, 0], l: 13, h: 20 }, defaite: { az: 28, d: 34, y: 7, vis: [0, 4.6, 0], l: 13, h: 15 }, victoire: { az: 0, d: 34, y: 7, vis: [0, 10.4, 0], l: 14.5, h: 23 },
};
const COTE = { pompes: { az: 86, d: 34, y: 5, vis: [0, 3.6, -5], l: 20, h: 13 }, tractions: { az: 62, d: 36, y: 13.5, vis: [0, 12.2, -1], l: 15, h: 25 }, squats: { az: 90, d: 36, y: 8.6, vis: [0, 9.4, 1.2], l: 16.5, h: 22 }, abdos: { az: 90, d: 32, y: 4.5, vis: [0, 3.4, -3.8], l: 21, h: 12 }, dips: { az: 84, d: 36, y: 12.5, vis: [0, 10.2, -.6], l: 15, h: 21 }, chaise: { az: 88, d: 32, y: 6, vis: [0, 5.2, 2.6], l: 16, h: 13 } };
const LIEUX = { pompes: {}, tractions: { objets: ['barre'], haut: 24 }, squats: { sol: 2, haut: 18 }, abdos: { sol: 1, haut: 11 }, dips: { objets: ['barres'], haut: 20 }, debout: { haut: 18 } };
export const COTE_ABDOS = { cote: { vis: [0, 4.6, -4.2] } };
let partage = null;
const FICHIER = { homme: 'athlete', femme: 'femme' };
// un seul athlète pour toute l'appli ; il prend toujours le corps choisi
export async function athlete3D() { const o = await (partage ??= creer().catch(e => { partage = null; throw e; })); await o.changer(quiEst()); return o; }
function creer() {
  return (async () => {
    const gl = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    gl.outputColorSpace = LinearSRGBColorSpace; gl.domElement.className = 'corps'; gl.domElement.setAttribute('aria-hidden', 'true');
    donnerMatrice(Matrix4); const sc = new Scene(), cam = new PerspectiveCamera(32, 1, .1, 200), D = creerDecor(), corps = {}, attend = {}; let qui = quiEst(), A = corps[qui] = await chargerAthlete('modele/', FICHIER[qui]); preparer(A); sc.add(D.G, A.groupe);
    let vue = null, cle = '', lieu = '', horl = 0, imp = 9, impF = 1, sec = 0;
    const o = { gl, get A() { return A; }, D,
      // homme ou femme : le corps change, tout le reste reste en place
      async changer(q) { if (q === qui) return; if (!corps[q]) { const c = await (attend[q] ??= chargerAthlete('modele/', FICHIER[q]).finally(() => { delete attend[q]; })); corps[q] = c; } if (q === qui) return; sc.remove(A.groupe); qui = q; A = corps[q]; preparer(A); sc.add(A.groupe); o.niveau(o.n || 1, o.c); }, w: 0, h: 0, q: Math.min(2, window.devicePixelRatio || 1), lent: 0, calme: false,
      taille(w, h) { if (!w || !h || w === o.w && h === o.h && o.qv === o.q) return; o.w = w; o.h = h; o.qv = o.q; gl.setPixelRatio(o.q); gl.setSize(w, h); cle = ''; },
      niveau(n, c) { o.n = n; o.c = c; A.matiere(0); A.u.teinte.value = 0; D.niveau(n, c); const k = new Color().setStyle(c || D.coul.value.getStyle(), LinearSRGBColorSpace); D.coul.value.copy(k); { const c = new Color().setStyle(THEMES[document.documentElement.dataset.t]?.[2] || '#ffb884', LinearSRGBColorSpace); A.u.ciel.value.set(c.r, c.g, c.b); } A.u.lum.value.set(1, .97, .94); },
      impact(f = 1) { imp = 0; impF = f; if (f > 1.2 && !o.calme) sec = 1; },
      cadrer(v) { const t = performance.now(); if (!vue || cle === '' || o.sec !== v) { o.sec = v; vue = v; } const r = o.w / Math.max(1, o.h), ta = Math.max(v.h / 2 / v.d, v.l / 2 / v.d / r); cam.aspect = r; cam.fov = 2 * Math.atan(ta) * 180 / Math.PI; const a = v.az * Math.PI / 180; cam.position.set(v.vis[0] + Math.sin(a) * v.d, v.y, v.vis[2] + Math.cos(a) * v.d); cam.lookAt(...v.vis);
        D.halo.position.set(v.vis[0] - Math.sin(a) * 9, v.vis[1] + .6, v.vis[2] - Math.cos(a) * 9); D.halo.lookAt(cam.position); D.px.value = o.h * o.q / 800 / Math.tan(cam.fov * Math.PI / 360) * .3; cle = 'ok';
        if (sec > 0) { sec = Math.max(0, sec - .06); const s = sec * sec * .10; cam.position.x += Math.sin(horl * 90) * s * 2; cam.position.y += Math.cos(horl * 71) * s * 2; cam.lookAt(v.vis[0] + Math.sin(horl * 90) * s * 2, v.vis[1] + Math.cos(horl * 71) * s * 2, v.vis[2]); } cam.updateProjectionMatrix(); },
      // P : { disc, p, force, eff, fondu } ; vivid : intensité ; vueNom : face, cote ou une vue précise
      rendre(P, { vivid = 1, dt = 0, cote = false, vueNom = null, az = 0, expo = 1, zoom = 1, vue = null } = {}) {
        /* qualité adaptée avant de dessiner : jamais d'image noire */ if (dt > 0 && dt < .5) { o.lent += ((dt > .024 ? 1 : 0) - o.lent) * .03; if (o.lent > .6 && o.q > .75) { o.q = Math.max(.75, o.q * .8); o.lent = 0; o.taille(o.w, o.h); } }
        horl += dt || .016; imp += dt || .016; const d = P.disc, p = { ...P.p }, ch = d === 'dips' && p.chaise; if (d === 'pompes') p.vrai = cote || az ? 1 : 0;
        const base = VUES[vueNom] || (cote ? COTE[ch ? 'chaise' : d] : VUES[ch ? 'chaise' : d === 'debout' && VUES[p.pose] ? p.pose : d === 'tractions' && (p.genoux !== undefined && P.ev || p.face) ? 'tractionsFace' : d]) || VUES.debout; let v = vue || base; const DX = d === 'doux' ? vueDouce(p) : null; if (DX && !vue) v = cote ? { ...DX, az: 90 } : DX; if (d === 'abdos' && p.pose === 'cote') v = { ...base, vis: [0, 4.6, p.phase ? -4.4 : 4.9], h: 13.5, l: 21.5 }; if (d === 'abdos' && ['releve', 'jambes', 'velo', 'creux', 'bassin'].includes(p.pose)) v = { ...base, vis: [0, 3.6, p.pose === 'creux' ? .4 : p.pose === 'velo' || p.pose === 'jambes' ? 1 : -.5], l: p.pose === 'creux' ? 24.5 : p.pose === 'velo' || p.pose === 'jambes' ? 21 : 18 }; if (az) v = { ...v, az: v.az + az }; if (zoom !== 1) v = { ...v, l: v.l / zoom, h: v.h / zoom };
        const f = {}, k = vivid * (.52 + .55 * (P.eff || 0)); for (const g in P.force) f[g] = P.force[g] * k; const L = d + (DX ? DX.objets || '' : '') + (p.caisse !== undefined ? 'c' : '') + (ch ? 'h' : ''); if (L !== lieu) { lieu = L; const x = LIEUX[d] || {}; D.lieu({ ...x, haut: x.haut || 18, objets: DX ? DX.objets : ch ? ['chaise'] : p.caisse !== undefined ? ['barre', 'caisse'] : x.objets }); }
        A.poser(POSES[d]({ ...p, force: f })); A.u.temps.value = D.temps.value = horl; A.u.vivid.value = 1; A.u.expo.value = expo * (P.fondu ?? 1); A.u.sol.value = d === 'pompes' ? -.1 : -.5; A.groupe.visible = (P.fondu ?? 1) > .02; o.cadrer(v);
        const R = A.res; if (DX && p.pose === 'tirage') D.elastique(R.poignet.L, R.poignet.R); D.appuis([R.poignet.L, R.poignet.R, R.cheville?.L, R.cheville?.R, A.pt('spine05', new Vector3(0, 1.5, 0))]); const pieds = d === 'squats' || d === 'doux' || d === 'debout', a = pieds ? R.cheville : R.poignet; D.effets(imp, o.calme ? .3 : impF, a?.L, a?.R); gl.render(sc, cam);
         },
    };
    return o;
  })().catch(e => { partage = null; throw e; });
}
const COL3 = { '-1': [-1, -1 / 3], 0: [-1 / 3, 1 / 3], 1: [1 / 3, 1] };
export function creerPiste(cv, { voies = 3, couleur = '#ff5a1f' } = {}) {
  const K = new Color().setStyle(couleur, LinearSRGBColorSpace), RGB = [K.r, K.g, K.b].map(v => Math.round(v * 255)).join(), CL = '21,22,26', COL = voies === 1 ? { 0: [-.62, .62] } : COL3, bord = voies === 1 ? .66 : 1.03;
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1;
  const ZF = 1.62, ZC = .115, VOYAGE = 3.0, VIT = (ZF - ZC) / VOYAGE;
  const pr = (u, z) => { const s = 1 / (1 + z); return [W / 2 + u * W * .47 * s, H * -.62 + H * 1.59 * s, s]; };
  const quad = (a, b, z0, z1) => { x.beginPath(); [[a, z0], [b, z0], [b, z1], [a, z1]].forEach(([u, z], i) => { const p = pr(u, z); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); }); x.closePath(); };
  return {
    taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    centre: () => pr(0, ZC),
    dessiner(sq, t, debut = 0) {
      x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
      quad(-bord, bord, 0, ZF); let g = x.createLinearGradient(0, pr(0, 0)[1], 0, pr(0, ZF)[1]); g.addColorStop(0, 'rgba(255,255,255,.96)'); g.addColorStop(1, 'rgba(255,255,255,.55)'); x.fillStyle = g; x.fill();
      const lig = (u, a, w) => { const p = pr(u, 0), r = pr(u, ZF), k = x.createLinearGradient(0, p[1], 0, r[1]); k.addColorStop(0, `rgba(${CL},${a})`); k.addColorStop(1, `rgba(${CL},${a * .2})`); x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(r[0], r[1]); x.stroke(); };
      lig(-bord, .30, 1.5); lig(bord, .30, 1.5); if (voies === 3) { lig(-1 / 3, .16, 1); lig(1 / 3, .16, 1); }
      const pas = VIT * .6, off = (((t * VIT) % pas) + pas) % pas;
      for (let z = ZF - off; z > .27; z -= pas) { const p = pr(-bord, z), r = pr(bord, z); x.strokeStyle = `rgba(${CL},${.10 * sm(ZF, ZF * .55, z) * sm(.26, .38, z) + .01})`; x.lineWidth = 1; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(r[0], r[1]); x.stroke(); }
      const feu = { '-1': 0, 0: 0, 1: 0 };
      for (let i = debut; i < sq.ev.length; i++) { const r = sq.ev[i], k = t - r.t; if (k < 0) break; const f = r.maintien && t < r.tenue ? .75 + .2 * Math.sin(t * 14) : Math.pow(cl(1 - k / .28), 1.6); const v = COL[r.lat] ? r.lat : 0; feu[v] = Math.max(feu[v], f);
        if (k < .42) { const z = .23 + (ZF - .23) * (1 - Math.pow(1 - k / .42, 1.6)); quad(-bord, bord, z, z + .05 + z * .05); x.fillStyle = `rgba(${RGB},${(1 - k / .42) * .5})`; x.fill(); } }
      for (const m in COL) { const [a, b] = COL[m]; quad(a + .025, b - .025, .015, .225); x.fillStyle = `rgba(${RGB},${.10 + feu[m] * .85})`; if (feu[m] > .02) { x.shadowColor = `rgba(${RGB},.9)`; x.shadowBlur = 30 * feu[m]; } x.fill(); x.shadowBlur = 0; x.strokeStyle = `rgb(${RGB})`; x.lineWidth = 2.5; x.stroke(); }
      for (let i = sq.ev.length - 1; i >= debut; i--) { const r = sq.ev[i], k = r.t - t, long = r.maintien; if (k > VOYAGE || k + long < -.16) continue;
        const [a, b] = COL[r.lat] || COL[0], z = ZC + Math.max(0, k) * VIT, z1 = ZC + (k + long) * VIT, ap = sm(VOYAGE, VOYAGE - .5, k), C = r.special ? '255,90,31' : '21,22,26';
        x.globalAlpha = ap;
        if (long && z1 > z) { quad(a + .10, b - .10, z, Math.min(ZF, z1)); x.fillStyle = `rgba(${C},.38)`; x.fill(); }
        if (k >= 0) { quad(a + .07, b - .07, z - .042, z + .042); x.fillStyle = `rgb(${C})`; x.shadowColor = `rgba(${C},.35)`; x.shadowBlur = 8; x.fill(); x.shadowBlur = 0;
          const p = pr((a + b) / 2, z + .042), f = Math.max(10, W * .056 * p[2]); x.font = `800 ${f}px Inter,system-ui,sans-serif`; x.textAlign = 'center'; x.fillStyle = r.special ? '#c23a00' : '#15161a'; if (p[1] - W * .012 * p[2] > f) x.fillText(r.M.nom, p[0], p[1] - W * .012 * p[2]); }
        else if (!long || k + long < 0) { const v = cl(-(k + long) / .16), m = (a + b) / 2, l = ((b - a) / 2 - .07) * (1 + v * .5); quad(m - l, m + l, ZC - .04 - v * .05, ZC + .04 + v * .1); x.fillStyle = `rgba(${C},${(1 - v) * .9})`; x.fill(); }
        x.globalAlpha = 1; }
    },
  };
}

// Ligne de temps pour les abdos : les mouvements défilent de droite à gauche
export function creerLigne(cv, { couleur = '#ff5a1f' } = {}) {
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1; const X0 = .2, PX = .062;   // position du repère ; largeur d'une seconde
  return { taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    dessiner(sq, t, debut = 0) {
      x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); const y = H * .40, h = H * .40, px = s => W * (X0 + (s - t) * PX), f = Math.max(13, Math.min(H * .15, W * .05));
      for (let i = debut; i < sq.ev.length; i++) { const r = sq.ev[i], a = px(r.t), b = px(r.haut); if (b < -10 || a > W) continue; const act = t >= r.t && t < r.haut, L = Math.max(4, b - a - 5);
        x.beginPath(); x.roundRect(a, y, L, h, Math.min(14, L / 2)); x.fillStyle = act ? couleur : '#ffffff'; if (act) { x.shadowColor = couleur; x.shadowBlur = 14; } x.fill(); x.shadowBlur = 0;
        if (act) { x.save(); x.beginPath(); x.roundRect(a, y, L, h, 14); x.clip(); x.fillStyle = 'rgba(120,28,0,.42)'; x.fillRect(a, y, px(t) - a, h); x.restore(); }
        x.save(); x.beginPath(); x.rect(Math.max(a, 0), 0, W, H); x.clip(); x.font = `800 ${f}px Inter,system-ui,sans-serif`; x.textAlign = 'left'; x.fillStyle = '#15161a'; if (!act && L > 20) { x.fillText(r.M.nom, a + 2, y - f * .6); } x.restore();
        x.font = `800 ${f}px Inter,system-ui,sans-serif`; x.fillStyle = act ? '#fff' : '#5b5f69'; x.textAlign = 'right'; if (L > f * 2.4 && b < W + 40) x.fillText(`${Math.round(r.maintien || 0)} s`, Math.min(b - 14, W - 8), y + h * .5 + f * .36); }
      const c = px(t); x.fillStyle = '#15161a'; x.shadowColor = 'rgba(255,255,255,.9)'; x.shadowBlur = 8; x.beginPath(); x.roundRect(c - 2, y - H * .08, 4, h + H * .16, 2); x.fill(); x.shadowBlur = 0; } };
}

// Programme : une barre par exercice, qui se remplit ; les repos sont les espaces
export function creerEtapes(cv, { couleur = '#ff5a1f' } = {}) {
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1;
  return { taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    dessiner(sq, t) { x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); const L = sq.ev.filter(e => !e.place), P = [0, 1, 2].map(p => L.filter(e => (e.partie ?? 1) === p)).filter(p => p.length), esp = 14, m = 16, tot = L.reduce((s, e) => s + e.temps, 0), larg = W - m * 2 - esp * (P.length - 1) - 3 * (L.length - P.length), noms = ['Échauffement', 'Exercices', 'Retour au calme']; let a = m; const actif = L.find(e => t < e.haut) || L.at(-1);
      for (const p of P) { const a0 = a, ici = p.includes(actif); for (const e of p) { const l = Math.max(2, larg * e.temps / tot), f = Math.min(1, Math.max(0, (t - e.t) / e.temps)); x.fillStyle = e === actif ? 'rgba(255,90,31,.30)' : 'rgba(21,22,26,.12)'; x.beginPath(); x.roundRect(a, H * .5, l, 9, 4.5); x.fill(); if (f > 0) { x.fillStyle = couleur; x.beginPath(); x.roundRect(a, H * .5, Math.max(4, l * f), 9, 4.5); x.fill(); } a += l + 3; }
        if (ici) { x.font = '700 14px Inter,system-ui,sans-serif'; x.fillStyle = '#15161a'; const n = P.length > 1 ? noms[p[0].partie] : '', w = x.measureText(n).width; x.textAlign = 'left'; x.fillText(n, Math.min(a0, W - m - w), H * .5 - 9); } a += esp - 3; }
      const reste = Math.max(0, sq.fin - .35 - Math.max(t, L[0].t)); x.font = '600 14px Inter,system-ui,sans-serif'; x.textAlign = 'right'; x.fillStyle = '#5b5f69'; x.fillText(`reste ${Math.floor(reste / 60)}:${String(Math.floor(reste % 60)).padStart(2, '0')}`, W - m, H * .5 + 28); x.textAlign = 'left'; const i = L.indexOf(actif); x.fillText(`${i + 1} sur ${L.length}`, m, H * .5 + 28); } };
}
