// Calcul d'itinéraire sur la grille tirée de la carte (1 case = 4 px ≈ 10,7 m).
// Terrain : 0 terre, 1 eau, 2 route, 3 voie rapide, 4 caché par un nom.
// Les vitesses (km/h) sont des estimations, pas des mesures faites dans le jeu.
const VITESSES = { car: [9, .6, 62, 105, 24], bike: [8, .6, 24, 24, 12], foot: [9, 3, 10, 9, 9], boat: [1, 62, 1, 1, 20] };
const CASE_M = 4 * 1609.344 / 600;
function trajet(grid, w, h, a, b, mode) {
  const N = w * h, V = VITESSES[mode], cost = V.map(v => CASE_M / (v / 3.6)), minC = Math.min(...cost);
  const idx = p => Math.min(h - 1, Math.max(0, Math.round(p.y / 4))) * w + Math.min(w - 1, Math.max(0, Math.round(p.x / 4)));
  const s = idx(a), t = idx(b), tx = t % w, ty = t / w | 0, g = new Float32Array(N).fill(Infinity), from = new Int8Array(N).fill(-1);
  const DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1], D = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2];
  const est = i => { const dx = Math.abs(i % w - tx), dy = Math.abs((i / w | 0) - ty); return (Math.max(dx, dy) + .41421 * Math.min(dx, dy)) * minC; };
  const hi = [], hk = []; // tas binaire
  const push = (i, k) => { let n = hi.length; while (n) { const p = n - 1 >> 1; if (hk[p] <= k) break; hi[n] = hi[p]; hk[n] = hk[p]; n = p; } hi[n] = i; hk[n] = k; };
  const pop = () => { const top = hi[0], i = hi.pop(), k = hk.pop(), L = hi.length; if (L) { let n = 0; for (;;) { let c = 2 * n + 1; if (c >= L) break; if (c + 1 < L && hk[c + 1] < hk[c]) c++; if (hk[c] >= k) break; hi[n] = hi[c]; hk[n] = hk[c]; n = c; } hi[n] = i; hk[n] = k; } return top; };
  const shut = new Uint8Array(N); g[s] = 0; push(s, est(s));
  while (hi.length) {
    const i = pop(); if (i === t) break; if (shut[i]) continue; shut[i] = 1;
    const x = i % w, y = i / w | 0;
    for (let d = 0; d < 8; d++) {
      const nx = x + DX[d], ny = y + DY[d]; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const j = ny * w + nx, c = g[i] + D[d] * (cost[grid[i]] + cost[grid[j]]) / 2;
      if (c < g[j]) { g[j] = c; from[j] = d; push(j, c + est(j)); }
    }
  }
  const path = []; const sur = [0, 0, 0, 0, 0];
  for (let i = t; ;) { path.push([i % w * 4, (i / w | 0) * 4]); if (i === s) break; sur[grid[i]] += D[from[i]] * CASE_M; i -= DY[from[i]] * w + DX[from[i]]; }
  path.reverse();
  const pts = path.map((_, i) => { const a = Math.max(0, i - 3), b = Math.min(path.length - 1, i + 3); let x = 0, y = 0; for (let k = a; k <= b; k++) { x += path[k][0]; y += path[k][1]; } return [x / (b - a + 1), y / (b - a + 1)]; });
  pts[0] = [a.x, a.y]; pts.push([b.x, b.y]);
  let m = 0; for (let i = 1; i < pts.length; i++) m += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * CASE_M / 4;
  return { pts: pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1), m, s: g[t], eau: sur[1], terre: sur[0] };
}
if (typeof self !== 'undefined' && typeof window === 'undefined') {
  let G;
  self.onmessage = ({ data: q }) => {
    if (q.grid) { G = q; return; }
    try { postMessage({ n: q.n, legs: q.stops.slice(1).map((b, i) => trajet(G.grid, G.w, G.h, q.stops[i], b, q.mode)) }); } catch (e) { postMessage({ n: q.n, err: String(e) }); }
  };
}
