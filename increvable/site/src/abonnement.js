// « Ravigo + » : qui l'a, jusqu'à quand, et les photos qu'il reste. Deux modes :
//  - ESSAI (SERVEUR vide) : aucun argent. Un faux paiement, gardé dans ce téléphone, sert à montrer comment ça marche.
//  - VRAI (SERVEUR rempli à la construction) : c'est le petit serveur qui dit qui a payé. Il signe un jeton ; ici on vérifie la signature. Changer la mémoire du téléphone ne sert à rien.
// VENTE reste à false tant que le vrai paiement n'est pas voulu : le bouton d'achat reste éteint.
/* global __SERVEUR, __CLE, __VENTE, __PUBLIC */
export const SERVEUR = typeof __SERVEUR === 'string' ? __SERVEUR : '', CLE = typeof __CLE === 'string' ? __CLE : '', VENTE = typeof __VENTE === 'boolean' && __VENTE, TEST = !SERVEUR, PUBLIC = typeof __PUBLIC === 'boolean' && __PUBLIC;   // PUBLIC sans serveur : pas de faux paiement non plus, la page dit « Bientôt »
export const FORMULES = { mois: { nom: 'Par mois', prix: 2.99, dit: '2,99 €', par: 'par mois', total: '2,99 € chaque mois' }, an: { nom: 'Par an', prix: 19.99, dit: '19,99 €', par: 'par an', total: '19,99 € chaque année', eco: 'Soit 1,67 € par mois' } };
export const PAR_JOUR = 10, ESSAIS = 3;
const COIN = 'increvable-plus', jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const lire = () => { try { const o = JSON.parse(localStorage.getItem(COIN) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } };
let S = lire(), droits = null; const garder = () => { try { localStorage.setItem(COIN, JSON.stringify(S)); } catch {} };
// ---------- le jeton du serveur : corps.signature, signé en ECDSA P-256. Il dit : code, formule, jusqu'au, arrêté ou non ----------
const oct = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export async function verifier(jeton, cle = CLE) { try { const [c, s] = String(jeton).split('.'), k = await crypto.subtle.importKey('spki', oct(cle), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, oct(s), new TextEncoder().encode(c))) return null; const o = JSON.parse(new TextDecoder().decode(oct(c))); return o.t === 'plus' && o.jusqua >= jour() ? o : null; } catch { return null; } }
// au démarrage : on relit ce qui est gardé, puis on demande au serveur si c'est toujours vrai (sans internet, le jeton gardé suffit jusqu'à sa date)
export async function demarrer() { if (TEST) { droits = PUBLIC ? null : S.faux && S.faux.jusqua >= jour() ? S.faux : null; return droits; } droits = S.jeton ? await verifier(S.jeton) : null; if (S.code && navigator.onLine !== false) restaurer(S.code).catch(() => {}); return droits; }
export const actif = () => !!droits && droits.jusqua >= jour(), etat = () => actif() ? { ...droits, code: droits.code || S.code } : null, dernier = () => S.faux || (S.code ? { code: S.code } : null);
const appeler = async (quoi, corps, signal) => { let r; try { r = await fetch(`${SERVEUR}/api/${quoi}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corps), signal }); } catch (e) { if (e.name === 'AbortError') throw e; throw Object.assign(Error('internet'), { code: 'internet' }); } const o = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(Error(o.code || 'serveur'), { code: o.code || 'serveur' }); return o; };
const poser = async o => { if (o.code) S.code = o.code; S.jeton = o.jeton || ''; garder(); droits = S.jeton ? await verifier(S.jeton) : null; return etat(); };
// ---------- acheter, arrêter, retrouver ----------
const plusTard = f => { const d = new Date(); if (f === 'an') d.setFullYear(d.getFullYear() + 1); else d.setMonth(d.getMonth() + 1); return jour(d); };
const codeNeuf = () => 'ESSAI-' + Array.from({ length: 8 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('').replace(/(.{4})/, '$1-');
export async function fauxPaiement(formule, refuse = false) { if (!TEST || PUBLIC) throw Error('interdit'); if (refuse) throw Object.assign(Error('refus'), { code: 'refus' }); S.faux = { t: 'plus', faux: true, formule, depuis: jour(), jusqua: plusTard(formule), arret: false, code: S.faux?.code || codeNeuf() }; garder(); return demarrer(); }
export async function acheter(formule) { if (TEST || !VENTE) throw Object.assign(Error('ferme'), { code: 'ferme' }); const o = await appeler('acheter', { formule, retour: location.origin + location.pathname }); location.href = o.adresse; }
export async function retourPaiement(session) { return poser(await appeler('retour', { session })); }
export async function arreter() { if (TEST) { if (S.faux) { S.faux.arret = true; garder(); } return demarrer(); } return poser(await appeler('arreter', { code: S.code })); }
export async function reprendre() { if (TEST && S.faux) { S.faux.arret = false; garder(); return demarrer(); } return poser(await appeler('reprendre', { code: S.code })); }
export async function restaurer(code) { code = String(code).trim().toUpperCase(); if (TEST) { if (S.faux && S.faux.code === code) return demarrer(); throw Object.assign(Error('code'), { code: 'code' }); } try { return await poser(await appeler('code', { code })); } catch (e) { if (['code', 'plus_fini'].includes(e.code) && code === S.code) { S.jeton = ''; garder(); droits = null; } throw e; } }
// ---------- les photos : 3 essais gratuits, puis 10 par jour avec Ravigo + ----------
const duJour = () => S.photos?.j === jour() ? S.photos.n : 0;
export const essais = () => Math.max(0, ESSAIS - (S.essais || 0)), resteJour = () => { const n = Math.max(0, PAR_JOUR - duJour()); return `${n} photo${n > 1 ? 's' : ''}`; }, droitPhoto = () => actif() ? duJour() < PAR_JOUR : essais() > 0;
const compter = () => { S.photos = { j: jour(), n: duJour() + 1 }; if (!actif()) S.essais = (S.essais || 0) + 1; garder(); };
// qui lit la photo : le serveur du site ; sinon Claude, quand la page est ouverte dans Claude
let lect = null; const claude = () => lect ??= (async () => { try { const s = window.claude?.use ? await window.claude.use('sample') : null; if (!s) return null; const l = await s.limits().catch(() => null); return !l || l.images ? s : null; } catch { return null; } })().then(s => { if (!s) lect = null; return s; });
export const lecteur = async () => SERVEUR ? { serveur: true } : claude();
const enTexte = b => new Promise((ok, non) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = non; r.readAsDataURL(b); });
export async function lirePlats(image, { etiquette, demande, signal }) {
  if (!droitPhoto()) throw Object.assign(Error('essais'), { code: actif() ? 'jour_plein' : 'essais_finis' });
  if (SERVEUR) { S.appareil ||= crypto.randomUUID(); garder(); const o = await appeler('photo', { image: await enTexte(image), etiquette: !!etiquette, code: actif() ? S.code : '', appareil: S.appareil }, signal); compter(); if (Number.isInteger(o.essais)) { S.essais = ESSAIS - o.essais; garder(); } return o; }
  const s = await claude(); if (!s) throw Object.assign(Error('lecteur'), { code: 'sans_lecteur' }); const o = await s.json(demande, { images: [image], signal }); if (o?.plats?.length) compter(); return o;
}
// ---------- le style du personnage : une matière. Rangé ici pour que l'arrêt de Ravigo + remette le style de base sans rien effacer ----------
export const style = () => actif() ? S.style || 0 : 0, choisirStyle = n => { S.style = n; garder(); };
