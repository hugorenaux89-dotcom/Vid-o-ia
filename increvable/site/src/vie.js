// De la vie : les chiffres montent, les blocs arrivent l'un après l'autre, et les grands moments prennent tout l'écran.
import { calme } from './seance.js';
const $ = s => document.querySelector(s); let avantPage = '', valeurs = {};
const lireN = t => { const x = t.replace(/[\s\u00a0\u202f]/g, ''); return /^\d+(,\d+)?$/.test(x) ? +x.replace(',', '.') : null; };
// le grand chiffre monte jusqu'à sa valeur ; sur la même page, il repart de l'ancienne
function monter(nom) {
  const e = $('#app .scene0 .derriere, #app .ciel .geant b'); if (!e) return; const fin = e.textContent, v = lireN(fin), cle = nom + (e.nextElementSibling?.textContent || ''), de = cle in valeurs && avantPage === nom ? valeurs[cle] : 0; if (v === null) return; valeurs[cle] = v; if (v === de || calme()) return;
  const dec = (fin.split(',')[1] || '').length, t0 = performance.now(), D = 650; e.setAttribute('aria-label', fin); const ecrire = k => { e.textContent = k >= 1 ? fin : (de + (v - de) * (1 - (1 - k) ** 3)).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }; ecrire(0);
  (function pas() { if (!e.isConnected) return; const k = (performance.now() - t0) / D; ecrire(k); if (k < 1) requestAnimationFrame(pas); })();
}
export function animer(nom) {
  const p = $('#app>.page'); if (p && !calme() && avantPage !== nom) { p.classList.add('entre'); let i = 0; for (const e of p.children) if (!e.matches('.pays,.devant-p,.scene0,.ciel,.fixe,.montagne,.colle,.vie,.eclair,.nuit,.noir')) e.style.setProperty('--n', Math.min(i++, 7)); }
  monter(nom); avantPage = nom;
}
// pluie d'éclats dorés, 2 secondes
export function eclats(n = 60, z = document.body, haut = .42) {
  if (calme()) return; const c = document.createElement('canvas'), W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d'), t0 = performance.now(), C = ['#24382c', '#c2410c', '#d8b15a', '#a9b5a7', '#1c211d']; c.className = 'eclats'; c.setAttribute('aria-hidden', 'true'); z.append(c);
  const P = Array.from({ length: n }, (_, i) => { const a = Math.random() * 6.283, v = (.35 + Math.random()) * Math.min(W, 520) * 1.15; return { x: Math.cos(a) * v, y: Math.sin(a) * v - 190, r: 3 + Math.random() * 6, s: Math.random() * 6, w: 3 + Math.random() * 7, c: C[i % 5], d: 1.1 + Math.random() * .9 }; });
  (function pas() { const t = (performance.now() - t0) / 1000; if (t > 2 || !c.isConnected) return c.remove(); x.clearRect(0, 0, W, H); for (const p of P) { const k = t / p.d; if (k >= 1) continue; const f = (1 - Math.exp(-2.6 * t)) / 2.6; x.save(); x.globalAlpha = 1 - k * k; x.translate(W / 2 + p.x * f, H * haut + p.y * f + 260 * t * t); x.rotate(p.s + p.w * t); x.scale(1, Math.cos(p.w * t * 1.3)); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); } requestAnimationFrame(pas); })();
}
// un moment en plein écran : rayons, objet qui arrive en grand, une phrase. Part tout seul, ou d'un toucher
export const moment = ({ objet, titre, texte = '', force = 1, duree = 2400 }) => new Promise(ok => {
  const d = document.createElement('div'); d.className = 'moment f' + force; d.setAttribute('role', 'status'); d.innerHTML = `<i class="rayons"></i><div class="objet">${objet}</div><b class="titre">${titre}</b><p>${texte}</p><small>Touche pour continuer</small>`; document.body.append(d); if (!calme()) setTimeout(() => d.isConnected && eclats([0, 46, 80, 120][force], d, .40), 260);
  let fini = false; const fin = () => { if (fini) return; fini = true; clearTimeout(m); d.classList.add('part'); setTimeout(() => d.remove(), calme() ? 0 : 260); ok(); }, m = setTimeout(fin, calme() ? 1200 : duree); d.onclick = fin;
});
