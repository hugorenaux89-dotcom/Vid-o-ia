// La porte d'entrée chez Netlify : /api/acheter, /api/retour, /api/code, /api/arreter, /api/reprendre, /api/photo.
// Les secrets viennent des réglages de Netlify (Environment variables), jamais du code. S'il en manque un, la porte reste fermée.
import { getStore } from '@netlify/blobs'; import { traiter } from '../noyau.mjs'; import { rangementNetlify } from '../rangements.mjs';
const E = process.env, dire = (statut, corps) => new Response(JSON.stringify(corps), { status: statut, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }); let ctx;
const preparer = async () => { const [{ paiementStripe }, { lecteurClaude }] = await Promise.all([import('../paiement-stripe.mjs'), import('../lecteur-claude.mjs')]);
  return { paiement: paiementStripe({ cle: E.STRIPE_SECRET_KEY, prix: { mois: E.PRIX_MOIS, an: E.PRIX_AN } }), lecteur: lecteurClaude({ modele: E.MODELE || undefined }), rangement: rangementNetlify(getStore('ravigo-plus')), cle: E.CLE_PRIVEE, adresse: E.ADRESSE, vente: E.VENTE === 'oui', budget: Number(E.BUDGET_JOUR) || 1, jour: () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }), noter: (q, e) => console.error('ravigo', q, e?.name, e?.message) }; };
export default async req => {
  if (req.method !== 'POST') return dire(405, { code: 'demande' }); if (['STRIPE_SECRET_KEY', 'ANTHROPIC_API_KEY', 'PRIX_MOIS', 'PRIX_AN', 'CLE_PRIVEE', 'ADRESSE'].some(k => !E[k])) return dire(503, { code: 'ferme' });
  const o = req.headers.get('origin'); if (o && o !== new URL(E.ADRESSE).origin) return dire(403, { code: 'origine' }); if (Number(req.headers.get('content-length')) > 2e6) return dire(413, { code: 'image_rejected' });
  let corps; try { corps = await req.json(); } catch { return dire(400, { code: 'demande' }); } const r = await traiter(new URL(req.url).pathname.split('/').pop(), corps, ctx ??= await preparer()); return dire(r.statut, r.corps);
};
export const config = { path: '/api/*' };
