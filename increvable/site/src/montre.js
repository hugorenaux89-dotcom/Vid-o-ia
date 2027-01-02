// Ma montre. Ce qui marche vraiment depuis un site : le cœur en direct par Bluetooth, et les fichiers de séance. Le reste est écrit « Bientôt ».
import * as M from './memoire.js';
import * as S from './sante.js';
import { $, CADRE, I, info, montrer, retour, bruit, esc, dateFr, enQuittant } from './ui.js';
import { ciel, animerCiel } from './decors.js';
import { lireSeance } from './fichiers.js'; import { sortie } from './course.js';
// ---------- le cœur en direct : service Bluetooth standard « Heart Rate » (0x180D) ----------
export const coeur = { bpm: 0, nom: '', le: 0, L: new Set(), somme: 0, nb: 0 };
export const direct = () => coeur.bpm && Date.now() - coeur.le < 8000 ? coeur.bpm : 0;
export const lireBpm = v => v.getUint8(0) & 1 ? v.getUint16(1, true) : v.getUint8(1);
const dire = () => coeur.L.forEach(f => f(direct()));
export const suivre = f => { coeur.L.add(f); f(direct()); enQuittant(() => coeur.L.delete(f)); };
setInterval(() => { if (coeur.L.size) dire(); }, 3000);
let app = null;
export async function relier() {
  const d = await navigator.bluetooth.requestDevice({ filters: [{ services: ['heart_rate'] }] }); app = d;
  const ouvrir = async () => { const s = await d.gatt.connect(), c = await (await s.getPrimaryService('heart_rate')).getCharacteristic('heart_rate_measurement'); c.addEventListener('characteristicvaluechanged', e => { const b = lireBpm(e.target.value); if (b < 25 || b > 240) return; coeur.bpm = b; coeur.le = Date.now(); dire(); }); await c.startNotifications(); coeur.nom = d.name || 'Ma montre'; };
  d.addEventListener('gattserverdisconnected', () => { coeur.bpm = 0; dire(); if (app === d) setTimeout(() => { if (app === d) ouvrir().catch(() => { info('Le cœur ne répond plus. Rapproche ta montre.'); }); }, 1500); }); await ouvrir();
}
export function delier() { const d = app; app = null; coeur.bpm = 0; coeur.nom = ''; try { d?.gatt.disconnect(); } catch {} dire(); }
export const pouls = '<span class="pouls" id="pls" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21C5 15.500 2.500 12 2.500 8.200A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.200C21.500 12 19 15.500 12 21Z"/></svg><b></b></span>';
export const brancherPouls = () => suivre(b => { const e = $('#pls'); if (!e) return; e.hidden = !b; $('b', e).textContent = b || ''; });
// ---------- lire un fichier ----------
// `sp` : le sport de la page où on est, si le fichier ne dit pas le sien
export async function importer(f, fin, sp) {
  if (!f) return; if (f.size > 3e7) return info('Ce fichier est trop gros.'); let s; try { s = lireSeance(await f.arrayBuffer()); } catch { s = null; }
  if (!s) return info(/\.zip$/i.test(f.name) ? 'C’est un dossier compressé. Ouvre-le d’abord, puis choisis le fichier dedans.' : 'Je ne reconnais pas ce fichier. Il faut un fichier FIT, GPX ou TCX.'); if (s.doute && sp) s.sp = sp; const r = S.ajouterSortie(s); if (!r) return info('Il n’y a pas de séance à garder dans ce fichier.'); if (r === 'double') return info('Cette séance est déjà notée.'); M.garder(); bruit('metal', .5); info(s.doute ? 'Ta montre ne dit pas le sport. Vérifie en bas de la page.' : `${S.nomSport(r.sp)}, ${dateFr(r.j, { day: 'numeric', month: 'long' })} : ${S.dite(S.mesure(r))}.`); fin(r);
}
export function montre(revenir) {
  const sait = !!navigator.bluetooth?.requestDevice, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, b = direct();
  const non = CADRE ? 'Pas possible quand Ravigo est ouvert dans Claude. Ça marchera sur son propre site, avec Chrome sur Android.' : ios ? 'L’iPhone ne laisse pas les sites parler à une montre. Il faudra une vraie application : Bientôt.' : 'Ce navigateur ne sait pas le faire. Essaie avec Chrome sur Android ou sur ordinateur.';
  montrer('montre', `<div class="page">${ciel('montre', b || '♥', b ? 'Ton cœur, en direct' : 'Ma montre', b ? esc(coeur.nom) : 'Trois façons de l’utiliser. Choisis la tienne.', { unite: b ? 'bpm' : '', haut: retour('Retour') })}
  <section class="bloc"><h2>1. Mon cœur en direct</h2><p class="doux">Une ceinture cardio, ou une montre qui « diffuse la fréquence cardiaque » : beaucoup de Garmin, Polar et Coros récentes. Active d’abord ce réglage sur la montre.</p>${sait && !CADRE ? `<button class="btn ${coeur.nom ? 'second' : ''}" id="bt" style="margin-top:14px">${coeur.nom ? 'Déconnecter' : 'Connecter'}</button>` : `<p class="carte mess" id="btnon">${non}</p>`}<p class="doux petit-t" style="margin-top:12px">Ton pouls s’affiche ensuite pendant tes séances et tes courses. L’Apple Watch et les montres Samsung ne le diffusent pas toutes seules.</p></section>
  <section class="bloc"><h2>2. Une séance de ma montre</h2><p class="doux">Marche avec toute montre dont l’appli sait exporter une séance en FIT, GPX ou TCX : Garmin, Polar, Coros, Suunto, Amazfit et d’autres. Course, natation, tennis, foot… : le sport, le temps, la distance et le pouls arrivent ici.</p><label class="btn" for="fi" style="margin-top:14px">Choisir le fichier</label><input type="file" id="fi" hidden><p class="doux petit-t" style="margin-top:12px">Le fichier est lu dans ton téléphone. Il n’est envoyé nulle part.</p></section>
  <section class="bloc"><h2>3. Toutes les autres montres</h2><p class="doux">Recopie tes pas, ta nuit, ta tension ou ta séance. Ça prend 10 secondes et ça marche avec n’importe quelle montre.</p></section>
  <section class="bloc"><div class="tete-r"><h2>Automatique</h2><span>Bientôt</span></div><p class="doux">Sommeil, pas, pouls, tension et sport qui arrivent tout seuls : un site n’en a pas le droit. Il faut l’application Android, avec Santé Connect, puis l’application iPhone, avec Santé d’Apple. Pour la tension, il faut une montre qui sait la mesurer : il y en a peu.</p></section></div>`, { onglet: 'jour' });
  animerCiel(); $('#r').onclick = () => revenir(); $('#fi').onchange = e => { const f = e.target.files[0]; e.target.value = ''; importer(f, s => sortie(s, true, revenir)); };
  if ($('#bt')) $('#bt').onclick = async e => { if (coeur.nom) { delier(); return montre(revenir); } const x = e.currentTarget; x.disabled = true; x.textContent = 'Je cherche…'; try { await relier(); bruit('metal', .5); info(`${coeur.nom} : connecté.`); } catch (er) { info(er?.name === 'NotFoundError' ? 'Aucun appareil choisi.' : 'La connexion n’a pas marché. Vérifie que la montre diffuse ton pouls, puis réessaie.'); } if (x.isConnected) montre(revenir); };
  suivre(v => { const g = $('.geant b'); if (g && v && $('.geant span')) g.textContent = v; else if (g && v) montre(revenir); });
}
