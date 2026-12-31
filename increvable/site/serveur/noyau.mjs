// Le cœur du petit serveur de Ravigo + : il dit qui a payé, compte les photos et surveille la dépense. Il ne connaît ni Stripe ni Netlify : on les lui donne.
//   ctx.paiement   creer({ formule, retour }) → { adresse }, session(id) → { payee, abonnement }, abonnement(id) → { actif, formule, depuis, jusqua, arret }, arreter(id), reprendre(id)
//   ctx.lecteur    (image, etiquette) → { plats, cout }   cout : en dollars
//   ctx.rangement  lire(cle), ecrire(cle, valeur), ajouter(cle, n, max) → nouveau total, ou null si on dépasse le maximum
//   ctx.cle        clé privée ECDSA P-256 (pkcs8, base64) ; ctx.jour() → '2027-01-31' ; ctx.adresse : le site ; ctx.vente ; ctx.budget : dollars par jour
// Les photos ne sont jamais rangées. Ce qui est rangé : code → numéro d'abonnement, et des compteurs.
import { webcrypto as C } from 'node:crypto';
export const PAR_JOUR = 10, ESSAIS = 3, FORMULES = ['mois', 'an'];
export class Refus extends Error { constructor(code, statut = 400) { super(code); this.code = code; this.statut = statut; } }
const LETTRES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b64 = b => Buffer.from(b).toString('base64url');
// 12 signes : trop long pour être trouvé au hasard
export const codeNeuf = () => 'RAV-' + Array.from(C.getRandomValues(new Uint8Array(12)), x => LETTRES[x % 32]).join('').match(/.{4}/g).join('-');
const CODE = /^RAV(-[A-HJ-NP-Z2-9]{4}){3}$/, APPAREIL = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
export async function signer(corps, cle) {
  const k = await C.subtle.importKey('pkcs8', Buffer.from(cle, 'base64'), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']), c = b64(JSON.stringify(corps));
  return `${c}.${b64(await C.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, Buffer.from(c)))}`;
}
async function abonne(code, ctx) {
  if (typeof code !== 'string' || !CODE.test(code)) throw new Refus('code', 404); const x = await ctx.rangement.lire('code/' + code); if (!x) throw new Refus('code', 404);
  const A = await ctx.paiement.abonnement(x.abonnement); if (!A?.actif || A.jusqua < ctx.jour()) throw new Refus('plus_fini', 403); return { ...A, code, id: x.abonnement };
}
const rendre = async (A, ctx) => ({ code: A.code, jeton: await signer({ t: 'plus', code: A.code, formule: A.formule, depuis: A.depuis, jusqua: A.jusqua, arret: !!A.arret }, ctx.cle) });
// une vraie image, pas trop lourde : le téléphone l'a déjà réduite
function photo(s) { if (typeof s !== 'string' || s.length < 200 || s.length > 1.6e6 || !/^[A-Za-z0-9+/]+={0,2}$/.test(s)) throw new Refus('image_rejected'); const b = Buffer.from(s.slice(0, 24), 'base64'); if (b[0] === 0xff && b[1] === 0xd8) return { type: 'image/jpeg', b64: s }; if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return { type: 'image/webp', b64: s }; throw new Refus('image_rejected'); }
const ROUTES = {
  async acheter({ formule, retour }, ctx) {
    if (!ctx.vente) throw new Refus('ferme', 403); if (!FORMULES.includes(formule)) throw new Refus('formule'); let u; try { u = new URL(retour); } catch { throw new Refus('retour'); } if (u.origin !== new URL(ctx.adresse).origin) throw new Refus('retour');
    return { adresse: (await ctx.paiement.creer({ formule, retour: u.origin + u.pathname })).adresse };
  },
  // après le paiement : le code est créé une seule fois, même si la page est rechargée
  async retour({ session }, ctx) {
    if (typeof session !== 'string' || !/^[\w-]{6,200}$/.test(session)) throw new Refus('session'); const s = await ctx.paiement.session(session); if (!s?.payee || !s.abonnement) throw new Refus('refus', 402);
    const cle = 'abonnement/' + s.abonnement; let x = await ctx.rangement.lire(cle); if (!x) { x = { code: codeNeuf() }; await ctx.rangement.ecrire('code/' + x.code, { abonnement: s.abonnement }); await ctx.rangement.ecrire(cle, x); } return rendre(await abonne(x.code, ctx), ctx);
  },
  async code({ code }, ctx) { return rendre(await abonne(code, ctx), ctx); },
  async arreter({ code }, ctx) { const A = await abonne(code, ctx); await ctx.paiement.arreter(A.id); return rendre(await abonne(code, ctx), ctx); },
  async reprendre({ code }, ctx) { const A = await abonne(code, ctx); await ctx.paiement.reprendre(A.id); return rendre(await abonne(code, ctx), ctx); },
  async photo({ image, etiquette, code, appareil }, ctx) {
    const im = photo(image), j = ctx.jour(), R = ctx.rangement, plus = !!code; let cle, max; if (plus) { await abonne(code, ctx); cle = `photos/${j}/${code}`; max = PAR_JOUR; } else { if (typeof appareil !== 'string' || !APPAREIL.test(appareil)) throw new Refus('appareil'); cle = 'essais/' + appareil; max = ESSAIS; }
    // on réserve d'abord, on rend ensuite : deux photos envoyées en même temps ne passent pas la limite. La réserve vaut plus cher qu'une photo.
    const RES = 20000, caisse = 'depense/' + j, n = await R.ajouter(cle, 1, max); if (n === null) throw new Refus(plus ? 'jour_plein' : 'essais_finis', 429);
    if (await R.ajouter(caisse, RES, Math.round(ctx.budget * 1e6)) === null) { await R.ajouter(cle, -1); throw new Refus('trop_de_monde', 503); }
    let o; try { o = await ctx.lecteur(im, !!etiquette); } catch (e) { await Promise.all([R.ajouter(cle, -1), R.ajouter(caisse, Math.round((e.cout || 0) * 1e6) - RES)]); throw e instanceof Refus ? e : new Refus('lecture', 502); }
    await R.ajouter(caisse, Math.round(o.cout * 1e6) - RES); let reste = max - n; if (!o.plats.length) { await R.ajouter(cle, -1); reste++; } return { plats: o.plats, ...(plus ? { reste } : { essais: reste }) };
  },
};
export async function traiter(quoi, corps, ctx) {
  try { if (!Object.hasOwn(ROUTES, quoi)) throw new Refus('inconnu', 404); if (!corps || typeof corps !== 'object') throw new Refus('demande'); return { statut: 200, corps: await ROUTES[quoi](corps, ctx) }; }
  catch (e) { if (e instanceof Refus) return { statut: e.statut, corps: { code: e.code } }; ctx.noter?.(quoi, e); return { statut: 500, corps: { code: 'serveur' } }; }
}
