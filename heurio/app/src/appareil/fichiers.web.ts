export async function envoyerFichier(nom: string, contenu: string): Promise<void> {
  const claude = (window as { claude?: { use(n: string): Promise<any> } }).claude;
  if (claude) {
    const d = await claude.use('downloads');
    if (!d) throw new Error('Téléchargement impossible ici');
    await d.save({ filename: nom, data: contenu });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([contenu], { type: 'application/json' }));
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
