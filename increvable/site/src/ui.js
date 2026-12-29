// Outils communs à tous les écrans : affichage, menu, boîtes, compteur, athlète vivant.
import { NIVEAUX, DISCIPLINES } from './niveaux.js';
import * as M from './memoire.js';
import * as Son from './son.js';
import { athlete3D } from './scene.js';
import { calme } from './seance.js';
export const app = document.getElementById('app'), $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)], esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const ESSAI = new URLSearchParams(location.search).has('essai'), CADRE = (() => { try { return window.self !== window.top; } catch { return true; } })();
const svg = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const I = {
  cadenas: '<svg class="cadenas" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2efe9"/><stop offset=".5" stop-color="#9c958c"/><stop offset=".55" stop-color="#6b655e"/><stop offset="1" stop-color="#c9c2b8"/></linearGradient></defs><path fill="none" stroke="url(#mt)" stroke-width="2.4" d="M8 11V7.5a4 4 0 0 1 8 0V11"/><rect x="5" y="10.5" width="14" height="10.5" rx="2.4" fill="url(#mt)"/><circle cx="12" cy="15.2" r="1.5" fill="#1a1715"/><path d="M12 15.5v2.3" stroke="#1a1715" stroke-width="1.6"/></svg>',
  coche: svg('<path stroke-width="3.6" d="m4.5 12.5 5 5L19.5 7"/>', 'coche'), retour: svg('<path d="m15 5-7 7 7 7"/>'), plus: svg('<path d="m9 5 7 7-7 7"/>', 'fleche'),
  reglages: svg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'),
  seance: svg('<path class="p" d="M13 2 5 13.5h6L10 22l9-12.5h-6L13 2Z"/>'), parcours: svg('<path class="p" d="m2.5 20 6.8-12 4 6.4 2.4-3.4L21.500 20h-19Z"/><path d="M9.300 8V3.200l4 1.700-4 1.600"/>'),
  biblio: svg('<circle class="p" cx="19" cy="8.200" r="2.200"/><path d="M16.200 11 3 17.500M16.200 11l-.4 7M9.800 14.200 3 17.600V19M13.800 18.500h4"/>'), trophees: svg('<path class="p" d="M7 4h10v6a5 5 0 0 1-10 0V4Z"/><path d="M7 6H3.500c0 3 1.300 4.700 3.800 5M17 6h3.500c0 3-1.300 4.700-3.800 5M12 15v3.500M8 20.500h8"/>'),
};
export const pl = (n, s) => `${n.toLocaleString('fr-FR')} ${s}${n > 1 && !/s$/.test(s) ? 's' : ''}`, dateFr = (s, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(s + 'T12:00').toLocaleDateString('fr-FR', o), vib = p => { if (M.etat.reglages.vibration) try { navigator.vibrate?.(p); } catch {} };
export const logo = (d, n, petit = false) => `logos/${d}-${n}${petit ? '-p' : ''}.webp`, minus = d => DISCIPLINES[d].nom.toLowerCase(), vignette = (d, c) => `<i class="vig" style="background-image:url(vignettes/${d}-${c.charCodeAt(0)}.webp)"></i>`;
let menage = [], minuteurInfo; export const enQuittant = f => menage.push(f);
export function info(t) { const e = document.getElementById('info'); e.textContent = t; e.classList.add('vu'); clearTimeout(minuteurInfo); minuteurInfo = setTimeout(() => e.classList.remove('vu'), 4600); }
const typo = h => h.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (s|kg|h|min)\b/g, '$1\u00a0$2');
let menu = {}; export const poserMenu = m => { menu = m; };
export function montrer(nom, html, { onglet } = {}) {
  for (const f of menage) try { f(); } catch {} menage = []; app.innerHTML = typo(html + (onglet ? `<nav class="onglets" aria-label="Menu">${[['seance', 'Séance'], ['parcours', 'Parcours'], ['biblio', 'Bibliothèque'], ['trophees', 'Trophées']].map(([k, n]) => `<button data-o="${k}" ${k === onglet ? 'aria-current="page"' : ''}>${I[k]}${n}</button>`).join('')}</nav>` : '')); app.dataset.ecran = nom; scrollTo(0, 0);
  const p = app.firstElementChild; if (p?.classList.contains('page') && !calme()) p.classList.add('entre');
  $$('.onglets button').forEach(b => b.onclick = () => menu[b.dataset.o]()); $$('[data-regl]').forEach(b => b.onclick = () => menu.reglages()); $$('.puces.long').forEach(z => { const a = $('[aria-pressed=true]', z); if (a) z.scrollLeft = a.offsetLeft - z.clientWidth / 2 + a.clientWidth / 2; });
  const h = $('h1'); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
}
export const boutonReglages = '<button class="rond-b" data-regl aria-label="Réglages">' + I.reglages + '</button>', retour = t => `<button class="retour" id="r">${I.retour}${t}</button>`;
export function boite(html) { const d = document.getElementById('boite'); d.innerHTML = typo(html); d.querySelectorAll('[data-non]').forEach(b => b.onclick = () => d.close()); if (!d.open) d.showModal(); return d; }
export function compteur(val, max = 999, nom = 'répétitions') { return { html: `<div class="combien"><button type="button" data-d="-1" aria-label="Un de moins">−</button><input id="nb" type="number" inputmode="numeric" min="0" max="${max}" value="${val}" aria-label="Nombre de ${nom}"><button type="button" data-d="1" aria-label="Un de plus">+</button></div>`,
  lire: () => Math.min(max, Math.max(0, Math.round(+$('#nb').value) || 0)), brancher() { $$('[data-d]').forEach(b => { let r; const f = () => { $('#nb').value = Math.min(max, Math.max(0, (Math.round(+$('#nb').value) || 0) + +b.dataset.d)); }; b.onclick = f; b.onpointerdown = () => { r = setTimeout(() => { r = setInterval(f, 70); }, 450); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { clearTimeout(r); clearInterval(r); }; }); } }; }
// Met l'athlète dans une zone et le fait vivre. f(t) donne { P, ...options } ou null.
export async function vivre(zone, n, f, secours = '', { fps = 60, douce = false } = {}) {
  let vivant = true, prec = 0; enQuittant(() => { vivant = false; }); let A; try { A = await athlete3D(); } catch { if (vivant && secours) zone.innerHTML = secours; return null; }
  if (!vivant || !zone.isConnected) return null; zone.append(A.gl.domElement); A.niveau(n); A.calme = calme(); A.D.calme(!M.etat.reglages.effets); const t0 = performance.now() / 1000; let fait = 0;
  (function boucle() { if (!vivant) return; requestAnimationFrame(boucle); const t = performance.now() / 1000; if (document.hidden || t - prec < 1 / fps - .004) return; const r = zone.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; A.taille(zone.clientWidth, zone.clientHeight); if (douce && calme() && fait > 2 && A.vu === zone.clientWidth + 'x' + zone.clientHeight) return; const o = f(t - t0); if (!o) return; A.rendre(o.P, { ...o, dt: prec ? Math.min(.1, t - prec) : 0 }); A.vu = zone.clientWidth + 'x' + zone.clientHeight; prec = t; fait++; })();
  return A;
}
// L'athlète au repos dans le décor de sa discipline
export const souffle = d => t => { const s = Math.sin(t * 1.5), k = .5 + .5 * s, f = Object.values(DISCIPLINES[d].mouvements)[0].f; return { P: { disc: d, p: { d: d === 'pompes' ? .02 : d === 'tractions' ? 0 : .015 + .015 * k, souffle: s, ...(d === 'abdos' ? { pose: 'planche' } : {}), ...(d === 'dips' && M.etat.reglages.chaise && M.D(d).niveau <= DISCIPLINES.dips.chaise ? { chaise: 1 } : {}) }, force: f, eff: .15 + .12 * k }, expo: .95 + .06 * k }; };
export const anneauSvg = (f, c) => `<svg class="arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" stroke="#3a332d"/><circle cx="50" cy="50" r="44" stroke="${c}" stroke-dasharray="${(276.5 * f).toFixed(1)} 400" transform="rotate(-90 50 50)" ${f ? '' : 'opacity="0"'}/></svg>`;
export const coulNiv = d => NIVEAUX[Math.max(0, M.D(d).niveau - 1)].couleur;
app.addEventListener('click', e => { if (e.target.closest('button,.btn') && !e.target.closest('.seance')) Son.effet('metal', .1); });
