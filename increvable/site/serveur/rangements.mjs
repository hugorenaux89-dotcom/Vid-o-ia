// Où le serveur range ses petits papiers. Deux versions : dans la mémoire (essais) et chez Netlify (Blobs).
const total = (a, n, max) => { const b = Math.max(0, (a || 0) + n); return max !== undefined && b > max ? null : b; };
export function rangementMemoire(D = new Map()) { return { D, async lire(k) { return D.get(k) ?? null; }, async ecrire(k, v) { D.set(k, v); }, async ajouter(k, n, max) { const b = total(D.get(k), n, max); if (b !== null) D.set(k, b); return b; } }; }
// chez Netlify : on n'écrit que si personne n'a écrit entre-temps, sinon on relit et on recommence
export function rangementNetlify(coin) {
  return { async lire(k) { return coin.get(k, { type: 'json', consistency: 'strong' }); }, async ecrire(k, v) { await coin.setJSON(k, v); },
    async ajouter(k, n, max) { for (let i = 0; i < 12; i++) { const x = await coin.getWithMetadata(k, { type: 'json', consistency: 'strong' }), b = total(x?.data, n, max); if (b === null) return null; const r = await coin.setJSON(k, b, x ? { onlyIfMatch: x.etag } : { onlyIfNew: true }); if (r.modified) return b; await new Promise(ok => setTimeout(ok, 20 + Math.random() * 60 * (i + 1))); } throw Error('rangement occupé'); } };
}
