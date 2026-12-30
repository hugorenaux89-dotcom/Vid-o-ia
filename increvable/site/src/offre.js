// « INCREVABLE + » : la page de l'offre payante. Le paiement n'est PAS branché : rien ne se vend, rien n'est bloqué.
// Pour l'ouvrir un jour : choisir le prix, créer les comptes de paiement (voir PAIEMENT.md), puis passer OUVERT à true et écrire acheter().
import { $, I, montrer, retour, vivre, souffle } from './ui.js';
export const OUVERT = false, PRIX = null;
export const PLUS = [['Ma montre toute seule', 'Sommeil, pas, pouls et sport sans rien recopier'], ['Sauvegarde en ligne', 'Change de téléphone sans rien perdre'], ['Bilan du mois', 'Tes progrès sur une page, à partager'], ['Athlètes en plus', 'De nouvelles matières pour ton athlète 3D']];
export const GRATUIT = ['Les 5 disciplines et les 50 niveaux', 'Le défi sans fin et les cartes', 'Le programme, bloc après bloc', 'Nutrition, sommeil, course et muscles'];
export function offre(revenir) {
  montrer('offre', `<div class="page maison" style="--c:#ffd27a"><div class="scene0 sf"><b class="derriere" aria-hidden="true">+</b><div class="vie" id="z"></div><div class="barre0">${retour('Retour')}</div><div class="bas0"><h1 class="or">INCREVABLE +</h1><p>Pas encore ouvert. Aujourd’hui, tout est gratuit.</p></div></div>
  <section class="bloc or-b"><div class="tete-r"><h2>Ce qu’il y aura en plus</h2><span>Bientôt</span></div><ul class="liste-o">${PLUS.map(([a, b]) => `<li>${I.coche}<span><b>${a}</b><small>${b}</small></span></li>`).join('')}</ul></section>
  <section class="bloc"><h2>Ce qui reste gratuit</h2><ul class="liste-o">${GRATUIT.map(a => `<li>${I.coche}<span><b>${a}</b></span></li>`).join('')}</ul></section>
  <section class="bloc"><h2>Nos règles</h2><ul class="regles" style="margin:0"><li>Le prix est affiché avant de payer, en entier.</li><li>On arrête quand on veut, en deux touches.</li><li>Les logos, les cartes et la flamme ne s’achètent jamais.</li><li>Moins de 18 ans : avec l’accord d’un parent.</li></ul></section>
  <button class="btn" disabled style="margin-top:20px">Bientôt</button><p class="doux petit-t centre" style="margin-top:10px">Aucun paiement n’est possible pour l’instant.</p></div>`, { onglet: 'moi' });
  $('#r').onclick = () => revenir(); vivre($('#z'), 10, souffle('squats'), '', { fps: 40, douce: true });
}
