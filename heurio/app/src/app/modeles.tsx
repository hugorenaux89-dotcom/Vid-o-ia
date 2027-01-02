import { useState } from 'react';
import { heure } from '../calcul/format';
import { MODELES_DEFAUT } from '../calcul/outils';
import { erreurHoraires } from '../calcul/planning';
import type { Modele } from '../calcul/types';
import { nouvelId, useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, ChampHeure, ChampPause, Ecran, Erreur, Lien, Texte } from '../ui/composants';

export default function Modeles() {
  const { d, ecrire } = useHeurio();
  const [m, setM] = useState<(Omit<Modele, 'debut' | 'fin'> & { debut: number | null; fin: number | null }) | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const garder = () => {
    if (!m) return;
    if (!m.nom.trim()) return setErreur('Donne un nom à ce modèle.');
    const { debut, fin } = m;
    if (debut === null || fin === null) return setErreur('Vérifie les heures.');
    const e = erreurHoraires({ debut, fin, pause: m.pause });
    if (e) return setErreur(e);
    // Au premier changement, les trois exemples deviennent de vrais modèles.
    const debuts = d.modeles.length ? [] : MODELES_DEFAUT;
    if (ecrire([...debuts, { ...m, nom: m.nom.trim(), debut, fin }].map((ligne) => ({ action: 'mettre' as const, table: 'modeles' as const, ligne })))) setM(null);
  };
  const supprimer = () => {
    if (!m) return;
    const autres = d.modeles.length ? [] : MODELES_DEFAUT.filter((x) => x.id !== m.id);
    if (ecrire([...autres.map((ligne) => ({ action: 'mettre' as const, table: 'modeles' as const, ligne })), { action: 'oter', table: 'modeles', id: m.id }])) setM(null);
  };
  const liste = d.modeles.length ? d.modeles : MODELES_DEFAUT;
  return (
    <Ecran>
      <Texte>Un modèle remplit les horaires en un geste, dans ton planning ou pour une journée.</Texte>
      {m ? (
        <Carte>
          <Champ nom="Nom du modèle" valeur={m.nom} onChange={(nom) => setM({ ...m, nom })} exemple="Matin" max={30} />
          <ChampHeure nom="Début" valeur={m.debut} onChange={(debut) => setM({ ...m, debut })} />
          <ChampHeure nom="Fin" valeur={m.fin} onChange={(fin) => setM({ ...m, fin })} />
          <ChampPause valeur={m.pause} onChange={(pause) => setM({ ...m, pause })} />
          <Erreur>{erreur}</Erreur>
          <Bouton titre="Enregistrer" onPress={garder} />
          <Bouton genre="contour" titre="Annuler" onPress={() => { setErreur(null); setM(null); }} />
          {liste.some((x) => x.id === m.id) ? <Bouton genre="danger" titre="Supprimer" onPress={supprimer} /> : null}
        </Carte>
      ) : (
        <>
          <Carte>{liste.map((x) => <Lien key={x.id} titre={x.nom} detail={`${heure(x.debut)} à ${heure(x.fin)}${x.pause ? `, pause ${x.pause} min` : ''}`} onPress={() => setM(x)} />)}</Carte>
          <Bouton titre="Ajouter un modèle" onPress={() => setM({ id: nouvelId(), nom: '', debut: 480, fin: 960, pause: 30 })} />
        </>
      )}
    </Ecran>
  );
}
