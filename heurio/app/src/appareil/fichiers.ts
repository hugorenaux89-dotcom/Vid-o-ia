import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const TYPES = { json: ['application/json', 'public.json'], pdf: ['application/pdf', 'com.adobe.pdf'], csv: ['text/csv', 'public.comma-separated-values-text'] } as const;
export async function envoyerFichier(nom: string, contenu: string, type: keyof typeof TYPES = 'json'): Promise<void> {
  const f = new File(Paths.cache, nom);
  await f.write(contenu);
  await Sharing.shareAsync(f.uri, { mimeType: TYPES[type][0], UTI: TYPES[type][1], dialogTitle: type === 'json' ? 'Garder ma sauvegarde' : 'Envoyer mon relevé' });
}

/** null si la personne annule. */
export async function choisirFichier(): Promise<string | null> {
  const r = await File.pickFileAsync();
  return r.canceled ? null : r.result.text();
}
