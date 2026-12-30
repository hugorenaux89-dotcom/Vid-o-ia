// La carte des courses. Le fond vient d'OpenStreetMap (gratuit, mention obligatoire, pas de téléchargement en masse).
// Pour changer de fond un jour : une seule ligne ici, et la phrase de vieprivee.js.
import * as M from './memoire.js'; import { decoder } from './sante.js';
export const FOND = (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const T = 256, monde = ([la, lo]) => { const s = Math.sin(Math.max(-85, Math.min(85, la)) * Math.PI / 180); return [lo / 360 + .5, .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)]; };
export const carteHtml = (id, cl = '') => `<div class="carte-t ${cl}" id="${id}" role="img" aria-label="Carte du trajet"><div class="tuiles"></div><svg class="trace-c" aria-hidden="true"></svg><p class="sans-c" hidden>Le fond de carte ne s’affiche pas ici. Ton trajet, lui, est exact.</p><div class="zoom"><button data-zo="1" aria-label="Zoomer">+</button><button data-zo="-1" aria-label="Dézoomer">−</button><button data-ce aria-label="Tout voir"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div><a class="mention" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© contributeurs OpenStreetMap</a></div>`;
// `segs` : morceaux de trajet [[lat, lon], …]. `direct` : la carte suit la personne tant qu'elle n'a pas bougé la carte
export function poserCarte(el, segs, { direct = false } = {}) {
  const zt = el.querySelector('.tuiles'), sv = el.querySelector('svg'), I = new Map(), D = new Map(); let W = segs.map(s => s.map(monde)), c = [.5, .5], z = 16, main = false, vues = 0, ratees = 0, dem = 0, pince = null; const fond = M.etat.reglages.carte !== false;
  const taille = () => [el.clientWidth || 300, el.clientHeight || 300];
  function cadrer() { const L = W.flat(); if (!L.length) return; const X = L.map(p => p[0]), Y = L.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), d = Math.min(...Y), e = Math.max(...Y), [w, h] = taille(); c = [(a + b) / 2, (d + e) / 2]; z = Math.max(2, Math.min(17, Math.log2(Math.min((w - 70) / Math.max(1e-9, b - a), (h - 80) / Math.max(1e-9, e - d)) / T))); }
  const voir = () => { if (!dem) dem = requestAnimationFrame(() => { dem = 0; if (el.isConnected) dessiner(); }); };
  function dessiner() {
    const [w, h] = taille(), S = T * 2 ** z, px = p => [(p[0] - c[0]) * S + w / 2, (p[1] - c[1]) * S + h / 2];
    if (fond && W.flat().length) { const k = Math.max(2, Math.min(19, Math.round(z))), n = 2 ** k, t = S / n, x0 = Math.floor((c[0] * S - w / 2) / t), x1 = Math.floor((c[0] * S + w / 2) / t), y0 = Math.max(0, Math.floor((c[1] * S - h / 2) / t)), y1 = Math.min(n - 1, Math.floor((c[1] * S + h / 2) / t)), garde = new Set();
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const cle = `${k}/${x}/${y}`; garde.add(cle); let i = I.get(cle); if (!i) { i = new Image(T, T); i.alt = ''; i.referrerPolicy = 'strict-origin'; i.draggable = false; i.onload = () => { vues++; i.classList.add('vu'); el.querySelector('.sans-c').hidden = true; }; i.onerror = () => { ratees++; i.remove(); if (!vues) el.querySelector('.sans-c').hidden = false; }; i.src = FOND(k, (x % n + n) % n, y); I.set(cle, i); zt.append(i); } i.style.transform = `translate(${(x * t - c[0] * S + w / 2).toFixed(1)}px,${(y * t - c[1] * S + h / 2).toFixed(1)}px) scale(${((t + .6) / T).toFixed(4)})`; }
      for (const [q, i] of I) if (!garde.has(q)) { i.remove(); I.delete(q); } }
    const L = W.filter(s => s.length).map(s => s.map(p => px(p).map(v => v.toFixed(1)).join()).join(' ')); sv.setAttribute('viewBox', `0 0 ${w} ${h}`); const un = W.flat()[0], fin = W.flat().at(-1), rond = (p, cl, r) => { const [x, y] = px(p); return `<circle class="${cl}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`; };
    sv.innerHTML = L.map(p => `<polyline class="bord" points="${p}"/>`).join('') + L.map(p => `<polyline points="${p}"/>`).join('') + (un ? rond(un, 'dep', 7) + (direct ? rond(fin, 'halo', 17) : '') + rond(fin, 'arr', 8) : '');
  }
  function zoomer(d, x, y) { const [w, h] = taille(), a = T * 2 ** z; x ??= w / 2; y ??= h / 2; z = Math.max(2, Math.min(19, z + d)); const b = T * 2 ** z; c = [c[0] + (x - w / 2) * (1 / a - 1 / b), c[1] + (y - h / 2) * (1 / a - 1 / b)]; voir(); }
  el.querySelectorAll('[data-zo]').forEach(b => b.onclick = () => zoomer(+b.dataset.zo)); el.querySelector('[data-ce]').onclick = () => { main = false; cadrer(); if (direct) z = Math.min(z, 17); voir(); };
  const loc = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, ecart = () => { const [a, b] = [...D.values()]; return { l: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
  el.onpointerdown = e => { if (e.target.closest('button,a')) return; try { el.setPointerCapture(e.pointerId); } catch {} D.set(e.pointerId, loc(e)); pince = D.size === 2 ? ecart() : null; };
  el.onpointermove = e => { const p = D.get(e.pointerId); if (!p) return; const q = loc(e), S = T * 2 ** z; D.set(e.pointerId, q); main = true; if (D.size === 1) c = [c[0] - (q[0] - p[0]) / S, c[1] - (q[1] - p[1]) / S]; else if (D.size === 2 && pince) { const n = ecart(); c = [c[0] - (n.x - pince.x) / S, c[1] - (n.y - pince.y) / S]; if (pince.l > 10) zoomer(Math.log2(n.l / pince.l), n.x, n.y); pince = n; } voir(); };
  el.onpointerup = el.onpointercancel = e => { D.delete(e.pointerId); pince = null; };
  el.onwheel = e => { e.preventDefault(); main = true; const [x, y] = loc(e); zoomer(-e.deltaY / 400, x, y); };
  if (window.ResizeObserver) new ResizeObserver(() => { if (!main && !direct) cadrer(); voir(); }).observe(el);
  cadrer(); if (direct) z = 17; voir();
  return { maj(s) { const vide = !W.flat().length; W = s.map(x => x.map(monde)); if (vide) { cadrer(); z = 17; } const f = W.flat().at(-1); if (f && !main) c = f; voir(); } };
}
export const segments = s => s.g ? decoder(s.g) : [];
