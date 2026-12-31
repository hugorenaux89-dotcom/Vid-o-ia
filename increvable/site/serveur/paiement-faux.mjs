// Un faux service de paiement : aucun argent. Il sert aux vérifications et à l'essai sur l'ordinateur.
const plus = (j, f) => { const d = new Date(j + 'T12:00:00Z'); f === 'an' ? d.setUTCFullYear(d.getUTCFullYear() + 1) : d.setUTCMonth(d.getUTCMonth() + 1); return d.toISOString().slice(0, 10); };
export function fauxPaiement(jour) {
  const S = {}, A = {}; let n = 0;
  return { S, A,
    async creer({ formule, retour }) { const id = 'fausse_session_' + ++n; S[id] = { formule, payee: false }; return { adresse: `${retour}?paiement=${id}`, id }; },
    payer(id) { S[id].payee = true; const a = S[id].abonnement = 'faux_abo_' + n; A[a] = { actif: true, formule: S[id].formule, depuis: jour(), jusqua: plus(jour(), S[id].formule), arret: false }; return a; },
    async session(id) { return S[id] || null; },
    // le jour venu, un abonnement non arrêté est renouvelé, un abonnement arrêté se ferme
    async abonnement(id) { const a = A[id]; if (!a) return null; while (a.actif && a.jusqua < jour()) { if (a.arret || a.refuse) a.actif = false; else a.jusqua = plus(a.jusqua, a.formule); } return { ...a }; },
    async arreter(id) { A[id].arret = true; }, async reprendre(id) { A[id].arret = false; },
  };
}
