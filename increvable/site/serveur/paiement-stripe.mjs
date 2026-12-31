// Le vrai paiement, avec Stripe. Le numéro de carte ne passe jamais par Ravigo : la personne paie sur la page de Stripe.
import Stripe from 'stripe';
const jour = s => new Date(s * 1000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
export function paiementStripe({ cle, prix }) {
  const S = new Stripe(cle, { maxNetworkRetries: 2, timeout: 12000 });
  return {
    async creer({ formule, retour }) { const s = await S.checkout.sessions.create({ mode: 'subscription', locale: 'fr', line_items: [{ price: prix[formule], quantity: 1 }], success_url: `${retour}?paiement={CHECKOUT_SESSION_ID}`, cancel_url: `${retour}?paiement=non`, metadata: { formule } }); return { adresse: s.url }; },
    async session(id) { const s = await S.checkout.sessions.retrieve(id); return { payee: s.status === 'complete' && s.payment_status === 'paid', abonnement: typeof s.subscription === 'string' ? s.subscription : s.subscription?.id }; },
    async abonnement(id) { const a = await S.subscriptions.retrieve(id), l = a.items.data[0]; return { actif: ['active', 'trialing'].includes(a.status), formule: l.price.id === prix.an ? 'an' : 'mois', depuis: jour(a.start_date), jusqua: jour(l.current_period_end), arret: a.cancel_at_period_end || !!a.cancel_at }; },
    async arreter(id) { await S.subscriptions.update(id, { cancel_at_period_end: true }); }, async reprendre(id) { await S.subscriptions.update(id, { cancel_at_period_end: false }); },
  };
}
