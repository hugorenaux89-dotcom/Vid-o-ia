/** Fenêtres dessinées dans la page : celles du navigateur sont parfois bloquées. */
function ouvrir(titre: string, message: string, oui: string, non?: string): Promise<boolean> {
  return new Promise((ok) => {
    const d = document.createElement('dialog');
    d.setAttribute('aria-label', titre);
    d.style.cssText = 'border:0;border-radius:20px;padding:22px;max-width:340px;background:#fff;color:#0F3D33;font:17px/1.45 system-ui,sans-serif';
    const ajouter = (balise: string, texte: string, css: string) => {
      const e = document.createElement(balise);
      e.textContent = texte;
      e.style.cssText = css;
      d.append(e);
      return e;
    };
    ajouter('h2', titre, 'margin:0 0 8px;font-size:20px');
    ajouter('p', message, 'margin:0 0 18px');
    const bouton = 'display:block;width:100%;min-height:50px;margin-top:8px;border-radius:14px;border:2px solid #0F3D33;font:700 17px system-ui,sans-serif;cursor:pointer;';
    let reponse = false;
    ajouter('button', oui, `${bouton}background:#0F3D33;color:#fff`).onclick = () => { reponse = true; d.close(); };
    if (non) ajouter('button', non, `${bouton}background:#fff;color:#0F3D33`).onclick = () => d.close();
    d.onclose = () => { d.remove(); ok(reponse); };
    document.body.append(d);
    d.showModal();
  });
}

export function avertir(titre: string, message = ''): void {
  void ouvrir(titre, message, 'OK');
}
export const confirmer = (titre: string, message: string, bouton: string): Promise<boolean> => ouvrir(titre, message, bouton, 'Annuler');
