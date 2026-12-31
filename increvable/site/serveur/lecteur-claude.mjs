// Claude regarde la photo et dit ce qu'il y a dans l'assiette. La photo n'est rangée nulle part ici : elle part, la réponse revient, c'est tout.
import Anthropic from '@anthropic-ai/sdk'; import { jsonSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/json-schema'; import { DEMANDE, DEMANDE_E } from '../src/demandes.js'; import { Refus } from './noyau.mjs';
const N = { type: 'number' }, FORME = { type: 'object', additionalProperties: false, required: ['plats'], properties: { plats: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['nom', 'g', 'kcal', 'p', 'c', 'l', 'x', 'y'], properties: { nom: { type: 'string' }, g: N, kcal: N, p: N, c: N, l: N, x: N, y: N } } } } };
// dollars pour un million de jetons (entrée, sortie). À vérifier sur la page des prix d'Anthropic avant l'ouverture.
export const PRIX = { 'claude-haiku-5-5': [.1, .5], 'claude-sonnet-5-6': [2, 10], 'claude-opus-5-6': [4, 20] };
export const coutDe = (modele, u) => { const [a, b] = PRIX[modele] || PRIX['claude-opus-5-6']; return ((u?.input_tokens || 0) * a + (u?.output_tokens || 0) * b) / 1e6; };
export function lecteurClaude({ modele = 'claude-haiku-5-5', effort = 'medium', client = new Anthropic({ timeout: 24000, maxRetries: 1 }) } = {}) {
  return async (im, etiquette) => {
    let r; try { r = await client.messages.parse({ model: modele, max_tokens: 6000, output_config: { effort, format: jsonSchemaOutputFormat(FORME) }, messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: im.type, data: im.b64 } }, { type: 'text', text: etiquette ? DEMANDE_E : DEMANDE }] }] }); }
    catch (e) { if (e instanceof Anthropic.RateLimitError) throw new Refus('rate_limited', 429); if (e instanceof Anthropic.BadRequestError) throw new Refus('image_rejected'); throw e; }
    const cout = coutDe(modele, r.usage); if (r.stop_reason !== 'end_turn' || !r.parsed_output) throw Object.assign(new Refus(r.stop_reason === 'refusal' ? 'refused' : 'lecture', 502), { cout });
    return { plats: r.parsed_output.plats.slice(0, 12), cout, jetons: r.usage };
  };
}
