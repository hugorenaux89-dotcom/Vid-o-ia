// Les pistes de la séance, dessinées à plat : les barres qui descendent, la ligne des abdos, les étapes du programme.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const COL3 = { '-1': [-1, -1 / 3], 0: [-1 / 3, 1 / 3], 1: [1 / 3, 1] };
export function creerPiste(cv, { voies = 3, couleur = '#cdf24a' } = {}) {
  const RGB = [1, 3, 5].map(i => parseInt(couleur.slice(i, i + 2), 16)).join(), CL = '20,22,15', COL = voies === 1 ? { 0: [-.62, .62] } : COL3, bord = voies === 1 ? .66 : 1.03;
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
      for (const m in COL) { const [a, b] = COL[m]; quad(a + .025, b - .025, .015, .225); x.fillStyle = `rgba(${RGB},${.42 + feu[m] * .58})`; if (feu[m] > .02) { x.shadowColor = `rgba(${RGB},.9)`; x.shadowBlur = 30 * feu[m]; } x.fill(); x.shadowBlur = 0; x.strokeStyle = '#14160f'; x.lineWidth = 2.5; x.stroke(); }
      for (let i = sq.ev.length - 1; i >= debut; i--) { const r = sq.ev[i], k = r.t - t, long = r.maintien; if (k > VOYAGE || k + long < -.16) continue;
        const [a, b] = COL[r.lat] || COL[0], z = ZC + Math.max(0, k) * VIT, z1 = ZC + (k + long) * VIT, ap = sm(VOYAGE, VOYAGE - .5, k), C = r.special ? '205,242,74' : '20,22,15';
        x.globalAlpha = ap;
        if (long && z1 > z) { quad(a + .10, b - .10, z, Math.min(ZF, z1)); x.fillStyle = `rgba(${C},${r.special ? .75 : .30})`; x.fill(); }
        if (k >= 0) { quad(a + .07, b - .07, z - .042, z + .042); x.fillStyle = `rgb(${C})`; x.shadowColor = `rgba(20,22,15,.25)`; x.shadowBlur = 8; x.fill(); x.shadowBlur = 0; if (r.special) { x.strokeStyle = '#14160f'; x.lineWidth = 2; x.stroke(); }
          const p = pr((a + b) / 2, z + .042), f = Math.max(10, W * .056 * p[2]); x.font = `700 ${f}px Texte,system-ui,sans-serif`; x.textAlign = 'center'; x.fillStyle = '#14160f'; if (p[1] - W * .012 * p[2] > f) x.fillText(r.M.nom, p[0], p[1] - W * .012 * p[2]); }
        else if (!long || k + long < 0) { const v = cl(-(k + long) / .16), m = (a + b) / 2, l = ((b - a) / 2 - .07) * (1 + v * .5); quad(m - l, m + l, ZC - .04 - v * .05, ZC + .04 + v * .1); x.fillStyle = `rgba(${C},${(1 - v) * .9})`; x.fill(); }
        x.globalAlpha = 1; }
    },
  };
}

// Ligne de temps pour les abdos : les mouvements défilent de droite à gauche
export function creerLigne(cv, { couleur = '#cdf24a' } = {}) {
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1; const X0 = .2, PX = .062;   // position du repère ; largeur d'une seconde
  return { taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    dessiner(sq, t, debut = 0) {
      x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); const y = H * .40, h = H * .40, px = s => W * (X0 + (s - t) * PX), f = Math.max(13, Math.min(H * .15, W * .05));
      for (let i = debut; i < sq.ev.length; i++) { const r = sq.ev[i], a = px(r.t), b = px(r.haut); if (b < -10 || a > W) continue; const act = t >= r.t && t < r.haut, L = Math.max(4, b - a - 5);
        x.beginPath(); x.roundRect(a, y, L, h, Math.min(14, L / 2)); x.fillStyle = act ? couleur : '#ffffff'; x.fill(); if (act) { x.strokeStyle = '#14160f'; x.lineWidth = 2.5; x.stroke(); }
        if (act) { x.save(); x.beginPath(); x.roundRect(a, y, L, h, 14); x.clip(); x.fillStyle = 'rgba(20,22,15,.14)'; x.fillRect(a, y, px(t) - a, h); x.restore(); }
        x.save(); x.beginPath(); x.rect(Math.max(a, 0), 0, W, H); x.clip(); x.font = `700 ${f}px Texte,system-ui,sans-serif`; x.textAlign = 'left'; x.fillStyle = '#14160f'; if (!act && L > 20) { x.fillText(r.M.nom, a + 2, y - f * .6); } x.restore();
        x.font = `700 ${f}px Texte,system-ui,sans-serif`; x.fillStyle = act ? '#14160f' : '#595e52'; x.textAlign = 'right'; if (L > f * 2.4 && b < W + 40) x.fillText(`${Math.round(r.maintien || 0)} s`, Math.min(b - 14, W - 8), y + h * .5 + f * .36); }
      const c = px(t); x.fillStyle = '#14160f'; x.shadowColor = 'rgba(255,255,255,.9)'; x.shadowBlur = 8; x.beginPath(); x.roundRect(c - 2, y - H * .08, 4, h + H * .16, 2); x.fill(); x.shadowBlur = 0; } };
}

// Programme : une barre par exercice, qui se remplit ; les repos sont les espaces
export function creerEtapes(cv, { couleur = '#cdf24a' } = {}) {
  const x = cv.getContext('2d'); let W = 0, H = 0, q = 1;
  return { taille(w, h) { const d = Math.min(2, window.devicePixelRatio || 1); if (w === W && h === H && d === q) return; W = w; H = h; q = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); },
    dessiner(sq, t) { x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); const L = sq.ev.filter(e => !e.place), P = [0, 1, 2].map(p => L.filter(e => (e.partie ?? 1) === p)).filter(p => p.length), esp = 14, m = 16, tot = L.reduce((s, e) => s + e.temps, 0), larg = W - m * 2 - esp * (P.length - 1) - 3 * (L.length - P.length), noms = ['Échauffement', 'Exercices', 'Retour au calme']; let a = m; const actif = L.find(e => t < e.haut) || L.at(-1);
      for (const p of P) { const a0 = a, ici = p.includes(actif); for (const e of p) { const l = Math.max(2, larg * e.temps / tot), f = Math.min(1, Math.max(0, (t - e.t) / e.temps)); x.fillStyle = e === actif ? 'rgba(20,22,15,.34)' : 'rgba(22,22,24,.12)'; x.beginPath(); x.roundRect(a, H * .5, l, 9, 4.5); x.fill(); if (f > 0) { x.fillStyle = '#14160f'; x.beginPath(); x.roundRect(a, H * .5, Math.max(4, l * f), 9, 4.5); x.fill(); } a += l + 3; }
        if (ici) { x.font = '700 14px Texte,system-ui,sans-serif'; x.fillStyle = '#14160f'; const n = P.length > 1 ? noms[p[0].partie] : '', w = x.measureText(n).width; x.textAlign = 'left'; x.fillText(n, Math.min(a0, W - m - w), H * .5 - 9); } a += esp - 3; }
      const reste = Math.max(0, sq.fin - .35 - Math.max(t, L[0].t)); x.font = '600 14px Texte,system-ui,sans-serif'; x.textAlign = 'right'; x.fillStyle = '#595e52'; x.fillText(`reste ${Math.floor(reste / 60)}:${String(Math.floor(reste % 60)).padStart(2, '0')}`, W - m, H * .5 + 28); x.textAlign = 'left'; const i = L.indexOf(actif); x.fillText(`${i + 1} sur ${L.length}`, m, H * .5 + 28); } };
}
