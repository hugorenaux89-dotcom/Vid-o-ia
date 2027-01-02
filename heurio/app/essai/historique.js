/**
 * Remplace l'historique d'Expo Router dans la version d'essai : l'adresse de la page ne change jamais,
 * le chemin de chaque écran est rangé dans l'entrée de l'historique. Le geste retour du téléphone marche.
 */
export function createBrowserHistoryAdapter() {
  let attendus = 0; // retours demandés par l'app elle-même
  let file = Promise.resolve();
  const entree = (id, path) => ({ id, path });
  const aller = (n) => n === 0 ? undefined : new Promise((ok) => {
    attendus++;
    const fini = () => {
      clearTimeout(t);
      removeEventListener('popstate', fini);
      attendus--;
      ok();
    };
    const t = setTimeout(fini, 150);
    addEventListener('popstate', fini);
    history.go(n);
  });
  return {
    apply(c) {
      file = file.then(() => {
        if (c.op === 'push') {
          const meme = history.state?.id === c.entryId;
          history[meme ? 'replaceState' : 'pushState'](entree(c.entryId, c.path), '');
        } else if (c.op === 'replace') history.replaceState(entree(c.entryId, c.path), '');
        else if (c.op === 'go') return aller(c.delta);
      }).catch((e) => console.warn(e));
    },
    listen(suite) {
      const retour = () => {
        // Une entrée sans identifiant ne vient pas de l'app : on l'ignore.
        if (!attendus && history.state?.id) suite({ id: history.state.id, path: history.state.path });
      };
      addEventListener('popstate', retour);
      return () => removeEventListener('popstate', retour);
    },
  };
}
