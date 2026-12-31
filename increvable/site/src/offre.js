// « Ravigo + » : la page, le paiement (faux tant qu'on est en mode test), l'arrêt en deux touches et le code pour un autre téléphone.
// Tout ce qui était gratuit le reste. Moins de 18 ans : aucun bouton pour payer. Voir PAIEMENT.md.
import * as M from './memoire.js';
import * as Plus from './abonnement.js';
import { ageConnu, demanderNaissance } from './naissance.js';
import { eclats } from './vie.js';
import { $, $$, IR, boite, dateFr, esc, heros, info, montrer, rangIc, retour, vib, bruit } from './ui.js';
import { bilanMois, menus, styles } from './plusfonctions.js';
import { conditions } from './legal.js';
const E = () => M.etat, NB = ' ';
// [ce que c'est, gratuit, Ravigo +]
const TABLE = [['Les 5 exercices, 50 niveaux', 1, 1], ['Défis, flamme, logos, cartes', 1, 1], ['Eau, repas, sommeil, course', 1, 1], ['Les calories avec une photo', '3 essais', '10 par jour'], ['Les menus de la semaine', 0, 1], ['Le bilan du mois', 0, 1], ['Les styles du personnage', 0, 1]];
const BIENTOT = [['Ma montre toute seule', 'Sommeil et pas, sans rien recopier'], ['Sauvegarde en ligne', 'Changer de téléphone sans rien perdre']];
const coche = x => x === 1 ? `<i class="oui" role="img" aria-label="Oui">${IR.ok}</i>` : x === 0 ? '<i class="non" role="img" aria-label="Non">–</i>' : `<em>${x}</em>`;
const tableHtml = () => `<div class="carte lp" role="table" aria-label="Gratuit et Ravigo +"><div role="row"><span role="columnheader"><span class="cache">Fonction</span></span><b role="columnheader">Gratuit</b><b role="columnheader" class="pl">+</b></div>${TABLE.map(([t, a, b]) => `<div role="row"><span role="cell">${t}</span><span role="cell">${coche(a)}</span><span role="cell" class="pl">${coche(b)}</span></div>`).join('')}</div>`;
const bientot = `<section><h2>Bientôt</h2><div class="carte">${BIENTOT.map(([a, b]) => `<div class="ligne"><span>${a}<small>${b}</small></span><em>Bientôt</em></div>`).join('')}</div></section>`;
const android = () => { try { if (/^android-app:/.test(document.referrer) || /[?&]appli=android/.test(location.search)) sessionStorage.setItem('ra', '1'); return sessionStorage.getItem('ra') === '1'; } catch { return false; } };
const teteHtml = (h, p) => `<section class="hero haut-h h-squats offre-h"><img class="affiche" src="${heros('squats')}" width="1080" height="720" alt=""><i class="voile"></i><div class="txt"><h1>${h}</h1><p>${p}</p></div></section>`;
let formule = 'an';
export function offre(revenir) {
  if (Plus.actif()) return monPlus(revenir); const age = ageConnu();
  if (!E().naissance) return demanderNaissance({ raison: 'Elle sert à savoir si tu peux payer tout seul, ou s’il faut un parent.', revenir, fin: () => offre(revenir), onglet: 'moi' });
  const enfant = age < 18, F = Plus.FORMULES, peut = !enfant && !android() && (Plus.TEST ? !Plus.PUBLIC : Plus.VENTE);
  montrer('offre', `<div class="page">${retour('Retour')}${teteHtml(`Ravigo${NB}+`, 'Tout ce qui est gratuit le reste.')}
  ${tableHtml()}
  <div class="prix" role="group" aria-label="Le prix">${Object.entries(F).map(([k, f]) => `<button class="pp" data-f="${k}" aria-pressed="${k === formule}" ${enfant ? 'disabled' : ''}><small>${f.nom}</small><b>${f.dit}</b><span>${f.eco || 'Sans engagement'}</span></button>`).join('')}</div>
  ${enfant ? `<section class="carte mot-c centre" id="parent"><b class="titre">Montre cette page à un parent</b><p class="doux">Avant 18 ans, c’est un parent qui décide et qui paie. Tout le reste est à toi, gratuitement.</p></section>`
    : peut ? `<button class="btn" id="payer">Continuer</button>` : `<button class="btn" id="payer" disabled>Bientôt</button><p class="doux centre petit-p">Aucun paiement n’est possible pour l’instant.</p>`}
  ${!enfant && Plus.essais() ? `<button class="btn second" id="essai">Essayer ${Plus.essais()} photo${Plus.essais() > 1 ? 's' : ''} gratuite${Plus.essais() > 1 ? 's' : ''}</button>` : ''}
  <p class="doux centre petit-p">Tu arrêtes quand tu veux, en deux touches.</p>
  ${Plus.TEST && !Plus.PUBLIC ? `<p class="note" id="mode-test">${IR.loupe}<span>Mode test : tout est faux ici, aucun argent n’est pris.</span></p>` : ''}
  ${bientot}
  <section><h2>Nos règles</h2><ul class="court-r"><li>Le prix est affiché en entier avant de payer.</li><li>Les niveaux, les logos, les cartes et la flamme ne s’achètent jamais.</li><li>Si tu arrêtes, tu gardes toutes tes notes.</li><li>Tu as 14 jours pour changer d’avis.</li></ul></section>
  <div class="pile" style="margin-top:20px"><button class="btn lien" id="code">J’ai déjà Ravigo +</button><button class="btn lien" id="cgv">Conditions de vente</button></div></div>`, { onglet: 'moi' });
  const ici = () => offre(revenir); $('#r').onclick = () => revenir(); $$('[data-f]').forEach(b => b.onclick = () => { formule = b.dataset.f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); vib(10); });
  if (peut) $('#payer').onclick = () => payer(ici, revenir); if ($('#essai')) $('#essai').onclick = () => ouvrirRepas(); $('#code').onclick = () => retrouver(ici); $('#cgv').onclick = () => conditions(ici);
}
let ouvrirRepas = () => {}; export const surRepas = f => { ouvrirRepas = f; };
// ---------- avant de payer : le prix en entier, ce qu'on achète, le droit de changer d'avis ----------
function payer(ici, revenir) {
  const f = Plus.FORMULES[formule], fin = dateFr(M.ajout(M.jour(), 14));
  montrer('payer', `<div class="page plein">${retour('Retour')}<h1>Ton achat</h1><section class="carte" style="margin-top:16px"><p class="paire"><span>Ravigo +, ${f.nom.toLowerCase()}</span><b>${f.dit}</b></p><p class="paire"><span>À payer aujourd’hui</span><b>${f.dit}</b></p></section>
  <ul class="court-r"><li>Ensuite, ${f.total}, jusqu’à ce que tu arrêtes.</li><li>Tu arrêtes quand tu veux dans « Ravigo + ».</li><li>Tu as 14 jours, jusqu’au ${fin}, pour changer d’avis et être remboursé.</li></ul>
  <label class="ligne" style="margin-top:18px"><span>J’ai lu les conditions de vente</span><input class="inter" type="checkbox" role="switch" id="lu"></label><button class="btn lien" id="cgv">Lire les conditions</button>
  <div class="pile pousse" style="padding-top:20px"><button class="btn" id="ok" disabled>Payer ${f.dit}</button>${Plus.TEST ? '<button class="btn second" id="non">Essayer un paiement refusé</button><p class="doux centre petit-p">Mode test : aucun argent n’est pris.</p>' : '<p class="doux centre petit-p">Le paiement se fait sur une page sûre. Ravigo ne voit jamais ta carte.</p>'}</div></div>`);
  $('#r').onclick = ici; $('#lu').onchange = e => { $('#ok').disabled = !e.target.checked; }; $('#cgv').onclick = () => conditions(() => payer(ici, revenir));
  const rate = e => { info(MESS[e?.code] || MESS.serveur); if ($('#ok')) $('#ok').disabled = !$('#lu').checked; };
  $('#ok').onclick = async () => { $('#ok').disabled = true; try { if (Plus.TEST) { await Plus.fauxPaiement(formule); merci(revenir); } else await Plus.acheter(formule); } catch (e) { rate(e); } };
  if ($('#non')) $('#non').onclick = () => Plus.fauxPaiement(formule, true).catch(rate);
}
const MESS = { refus: 'Le paiement est refusé. Rien n’a été pris. Essaie une autre carte.', internet: 'Pas d’internet. Réessaie plus tard.', code: 'Ce code n’est pas bon. Vérifie chaque lettre.', plus_fini: 'Ce Ravigo + est terminé.', ferme: 'Le paiement n’est pas encore ouvert.', trop: 'Trop d’essais. Attends quelques minutes.', serveur: 'Ça n’a pas marché. Réessaie plus tard.' };
export function merci(revenir) {
  const x = Plus.etat(); bruit('montee', .4); vib([30, 40, 90]);
  montrer('merci', `<div class="page plein centre"><div class="grand-ok" style="margin-top:8vh">${IR.ok}</div><h1>Merci !</h1><p style="margin-top:8px">Ravigo + est ouvert.</p><section class="carte" style="margin-top:22px"><p class="doux">Ton code, pour un autre téléphone</p><p class="code-p" id="co">${esc(x?.code || '')}</p><button class="btn second" id="cop">Copier</button></section><p class="doux petit-p">Note-le quelque part. Tu le retrouves aussi dans « Ravigo + ».</p><div class="pile pousse"><button class="btn" id="ok">Continuer</button></div></div>`);
  setTimeout(() => $('#co') && eclats(54, document.body, .3), 200); $('#cop').onclick = () => copier(x.code); $('#ok').onclick = () => monPlus(revenir);
}
const copier = async t => { try { await navigator.clipboard.writeText(t); info('Code copié.'); } catch { info('Appuie longtemps sur le code pour le copier.'); } };
// ---------- Ravigo + est ouvert : les fonctions, puis l'abonnement ----------
export function monPlus(revenir) {
  const x = Plus.etat(); if (!x) return offre(revenir); const ici = () => monPlus(revenir), f = Plus.FORMULES[x.formule] || Plus.FORMULES.mois, d = dateFr(x.jusqua);
  montrer('offre', `<div class="page">${retour('Retour')}${teteHtml(`Ravigo${NB}+`, 'C’est ouvert. Merci !')}
  <div class="rangs">${rangIc('p-ph', 'photo', 'Mon repas en photo', `Encore ${Plus.resteJour()} aujourd’hui`)}${rangIc('p-me', 'feuille', 'Mes menus de la semaine', '7 jours et la liste de courses')}${rangIc('p-bi', 'graphe', 'Mon bilan du mois', 'Une page à partager')}${rangIc('p-st', 'eclair', 'Le style du personnage', 'Choisis une matière')}</div>
  <section class="carte abo" style="margin-top:22px"><h2>Mon abonnement</h2><p class="paire"><span>${f.nom}</span><b>${f.dit}</b></p><p class="paire"><span>${x.arret ? 'Arrêté. Ouvert jusqu’au' : 'Prochain paiement'}</span><b>${d}</b></p><p class="paire"><span>Mon code</span><b class="code-s">${esc(x.code || '')}</b></p>${x.arret ? '<button class="btn" id="rep">Reprendre</button>' : '<button class="btn second" id="arr">Arrêter mon abonnement</button>'}<button class="btn lien" id="cop">Copier mon code</button>${Plus.TEST ? '<p class="doux centre petit-p">Mode test : aucun argent n’est pris.</p>' : ''}</section>${bientot}<button class="btn lien" id="cgv" style="margin-top:12px">Conditions de vente</button></div>`, { onglet: 'moi' });
  $('#r').onclick = () => revenir(); $('#p-ph').onclick = () => ouvrirRepas(); $('#p-me').onclick = () => menus(ici); $('#p-bi').onclick = () => bilanMois(ici); $('#p-st').onclick = () => styles(ici); $('#cop').onclick = () => copier(x.code); $('#cgv').onclick = () => conditions(ici);
  if ($('#arr')) $('#arr').onclick = () => { const b = boite(`<div class="pile"><h2>Arrêter Ravigo + ?</h2><p>Tu ne paieras plus. Ravigo + reste ouvert jusqu’au ${d}. Tes notes, tes niveaux et tes cartes restent.</p><button class="btn" id="oui">Oui, arrêter</button><button class="btn lien" data-non>Non, je le garde</button></div>`); b.querySelector('#oui').onclick = async e => { e.target.disabled = true; try { await Plus.arreter(); b.close(); ici(); info('C’est arrêté. Tu ne paieras plus.'); } catch (x) { e.target.disabled = false; info(MESS[x?.code] || MESS.serveur); } }; };
  if ($('#rep')) $('#rep').onclick = async () => { try { await Plus.reprendre(); ici(); info('Ravigo + continue.'); } catch (x) { info(MESS[x?.code] || MESS.serveur); } };
}
function retrouver(ici) {
  const b = boite('<div class="pile"><h2>J’ai déjà Ravigo +</h2><p class="doux">Écris le code reçu après ton achat.</p><input class="champ" id="co" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="24" aria-label="Mon code"><p class="er-n" role="alert"></p><button class="btn" id="ok">Ouvrir</button><button class="btn lien" data-non>Annuler</button></div>');
  b.querySelector('#ok').onclick = async () => { try { await Plus.restaurer(b.querySelector('#co').value); if (!Plus.actif()) throw { code: 'plus_fini' }; b.close(); ici(); info('Ravigo + est ouvert sur ce téléphone.'); } catch (x) { b.querySelector('.er-n').textContent = MESS[x?.code] || MESS.serveur; } };
}
// retour de la page de paiement : ?paiement=…
export async function auRetour(revenir) { const q = new URLSearchParams(location.search), s = q.get('paiement'); if (!s || Plus.TEST) return false; history.replaceState(null, '', location.pathname); if (s === 'non') { offre(revenir); info('Paiement annulé. Rien n’a été pris.'); return true; } try { await Plus.retourPaiement(s); if (Plus.actif()) { merci(revenir); return true; } } catch (e) { info(MESS[e?.code] || MESS.serveur); } return false; }
