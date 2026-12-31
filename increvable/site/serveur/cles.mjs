// node serveur/cles.mjs : fabrique les deux clés. La publique va dans site.json, la privée SEULEMENT dans les réglages de Netlify (CLE_PRIVEE). Jamais sur GitHub.
import { webcrypto as C } from 'node:crypto'; const k = await C.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']), s = async (f, x) => Buffer.from(await C.subtle.exportKey(f, x)).toString('base64');
console.log(`Pour site.json, "cle" :\n${await s('spki', k.publicKey)}\n\nPour Netlify, CLE_PRIVEE (ne la montre à personne) :\n${await s('pkcs8', k.privateKey)}`);
