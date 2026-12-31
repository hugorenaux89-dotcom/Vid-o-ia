// La scène : un seul athlète, un seul contexte 3D pour toute l'appli, et la piste du rythme.
import { WebGLRenderer, Scene, PerspectiveCamera, LinearSRGBColorSpace, Color, Matrix4, Vector3 } from 'three';
import { chargerAthlete } from './corps.js';
import { POSES, preparer, donnerMatrice } from './poses.js';
import { THEMES } from './themes.js';
import { creerDecor } from './decor.js';
import { quiEst } from './qui.js'; import { style } from './abonnement.js';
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
      style(s) { o.st = s; A.matiere(s); cle = ''; },
      niveau(n, c) { o.n = n; o.c = c; o.st = style(); A.matiere(o.st); A.u.teinte.value = 0; D.niveau(n, c); const k = new Color().setStyle(c || D.coul.value.getStyle(), LinearSRGBColorSpace); D.coul.value.copy(k); { const c = new Color().setStyle(THEMES[document.documentElement.dataset.t]?.[2] || '#ffb884', LinearSRGBColorSpace); A.u.ciel.value.set(c.r, c.g, c.b); } A.u.lum.value.set(1, .97, .94); },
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
