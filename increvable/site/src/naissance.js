// La date de naissance : trois roues, jour, mois et année. Elle sert à calculer l'âge, qui se met à jour tout seul. Elle reste dans ce téléphone.
import * as M from './memoire.js'; import { ageLe as ageA, reelle, estAnniversaire } from './age.js';
import { $, $$, IR, montrer, retour, vib } from './ui.js';
const E = () => M.etat, MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], deux = n => String(n).padStart(2, '0');
export const MIN = 10, MAX = 100, ageLe = (n, auj = M.jour()) => ageA(n, auj), anniversaire = (auj = M.jour()) => estAnniversaire(E().naissance, auj); export { reelle };
// '' si la date va, sinon une phrase gentille
export function souci(a, m, d, auj = M.jour()) {
  if (!reelle(a, m, d)) return m === 2 && d === 29 ? `En ${a}, il n’y a pas de 29 février.` : `Il n’y a pas de ${d} ${MOIS[m - 1]}. Vérifie le jour.`;
  const s = `${a}-${deux(m)}-${deux(d)}`; if (s > auj) return 'Cette date n’est pas encore arrivée. Vérifie l’année.'; const n = ageLe(s, auj);
  return n < MIN ? `Ravigo est fait pour les ${MIN} ans et plus. Reviens un peu plus tard.` : n > MAX ? 'Vérifie l’année.' : '';
}
export const ageConnu = (auj = M.jour()) => E().naissance ? ageLe(E().naissance, auj) : E().profil?.age ?? null;
// l'âge suit la date. À 18 ans, rien ne change tout seul : les options d'adulte sont seulement proposées
export function suivreAge(auj = M.jour()) { const P = E().profil; if (!E().naissance || !P) return; const a = ageLe(E().naissance, auj), n = P.age < 18 ? Math.min(17, a) : a; if (n !== P.age && n >= MIN && n <= MAX && (P.age < 18 || n >= 18)) { P.age = n; M.garder(); } }
export const propose18 = (auj = M.jour()) => !!E().naissance && E().profil?.age < 18 && ageLe(E().naissance, auj) >= 18;
// ---------- les trois roues ----------
const roue = (nom, L, i) => `<div class="roue" data-roue="${nom}" role="listbox" tabindex="0" aria-label="${nom}">${L.map((t, k) => `<button type="button" role="option" tabindex="-1" aria-selected="${k === i}">${t}</button>`).join('')}</div>`;
export function rouesHtml(date) {
  const A0 = new Date().getFullYear(), [a, m, d] = (date || `${A0 - 20}-06-15`).split('-').map(Number);
  return `<div class="roues"><i class="bande" aria-hidden="true"></i>${roue('Jour', Array.from({ length: 31 }, (_, i) => i + 1), d - 1)}${roue('Mois', MOIS, m - 1)}${roue('Année', Array.from({ length: MAX + 1 }, (_, i) => A0 - i), A0 - a)}</div><p class="er-n centre" role="alert" id="nais-er"></p><p class="note">${IR.cadenas}<span>Elle reste dans ton téléphone. Personne d’autre ne la voit.</span></p><button class="btn" id="nais-ok" ${date ? '' : 'disabled'}>Continuer</button>`;
}
export function brancherRoues(fin) {
  const H = 52, A0 = new Date().getFullYear(), R = $$('.roue'), V = R.map(r => $$('button', r).findIndex(b => b.getAttribute('aria-selected') === 'true')), ok = $('#nais-ok');
  const val = () => [A0 - V[2], V[1] + 1, V[0] + 1], dire = () => { const [a, m, d] = val(), e = souci(a, m, d); $('#nais-er').textContent = ok.disabled ? 'Fais tourner les roues.' : e || `Tu as ${ageLe(`${a}-${deux(m)}-${deux(d)}`)} ans.`; $('#nais-er').classList.toggle('bien', !e || ok.disabled); };
  R.forEach((r, k) => {
    const B = $$('button', r), choisir = i => { if (i === V[k]) return; B[V[k]].setAttribute('aria-selected', false); V[k] = i; B[i].setAttribute('aria-selected', true); vib(5); ok.disabled = false; dire(); }, aller = (i, doux = true) => { i = Math.min(B.length - 1, Math.max(0, i)); r.scrollTo({ top: i * H, behavior: doux ? 'smooth' : 'instant' }); choisir(i); };
    let pret = false; r.scrollTop = V[k] * H; requestAnimationFrame(() => { r.scrollTop = V[k] * H; requestAnimationFrame(() => { pret = true; }); });
    r.onscroll = () => { if (pret) choisir(Math.min(B.length - 1, Math.max(0, Math.round(r.scrollTop / H)))); }; B.forEach((b, i) => { b.onclick = () => aller(i); });
    r.onkeydown = e => { const p = { ArrowDown: 1, ArrowUp: -1, PageDown: 10, PageUp: -10 }[e.key]; if (p) { e.preventDefault(); aller(V[k] + p, false); } };
  });
  dire(); ok.onclick = () => { const [a, m, d] = val(), e = souci(a, m, d); if (e) { $('#nais-er').textContent = e; vib(30); return; } E().naissance = `${a}-${deux(m)}-${deux(d)}`; E().reglages.naisVu = true; suivreAge(); M.garder(); vib(25); fin(E().naissance); };
}
// la question seule, avant une page qui en a besoin
export function demanderNaissance({ raison, fin, revenir, nom = 'Retour', onglet }) {
  montrer('naissance', `<div class="page plein">${retour(nom)}<h1>Ta date de naissance ?</h1><p class="doux" style="margin:10px 0 18px">${raison}</p>${rouesHtml(E().naissance)}</div>`, onglet ? { onglet } : undefined);
  $('#r').onclick = revenir; brancherRoues(fin);
}
