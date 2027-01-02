export async function envoyerFichier(nom: string, contenu: string, type: 'json' | 'pdf' | 'csv' = 'json'): Promise<void> {
  const claude = (window as { claude?: { use(n: string): Promise<any> } }).claude;
  if (claude) {
    const d = await claude.use('downloads');
    if (!d) throw new Error('Téléchargement impossible ici');
    await d.save({ filename: nom, data: contenu });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([contenu], { type: type === 'csv' ? 'text/csv' : `application/${type}` }));
  a.download = nom;
  a.click();
}
export function choisirFichier(): Promise<string | null> {
  return new Promise((ok) => {
    const i = document.createElement('input');
    i.type = 'file';
    i.onchange = async () => ok((await i.files?.[0]?.text()) ?? null);
    i.oncancel = () => ok(null);
    i.click();
  });
}
