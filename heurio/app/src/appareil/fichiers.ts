import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export async function envoyerFichier(nom: string, contenu: string): Promise<void> {
  const f = new File(Paths.cache, nom);
  await f.write(contenu);
  await Sharing.shareAsync(f.uri, { mimeType: 'application/json', UTI: 'public.json', dialogTitle: 'Garder ma sauvegarde' });
}

/** null si la personne annule. */
export async function choisirFichier(): Promise<string | null> {
  const r = await File.pickFileAsync();
  return r.canceled ? null : r.result.text();
}
