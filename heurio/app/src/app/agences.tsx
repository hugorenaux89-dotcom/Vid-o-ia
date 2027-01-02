import { useState } from 'react';
import { Linking } from 'react-native';
import type { Agence } from '../calcul/types';
import { nouvelId, useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Erreur, Texte } from '../ui/composants';
import { avertir } from '../ui/dialogue';

export default function Agences() {
  const { d, ecrire } = useHeurio();
  const [a, setA] = useState<Agence | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const ouvrir = (url: string, valeur: string) => Linking.openURL(url).catch(() => avertir('Impossible d’ouvrir', valeur));
  const garder = () => {
    if (!a) return;
    if (!a.nom.trim()) return setErreur('Donne le nom de l’agence.');
    if (ecrire([{ action: 'mettre', table: 'agences', ligne: { ...a, nom: a.nom.trim(), contact: a.contact.trim(), telephone: a.telephone.trim(), email: a.email.trim() } }])) setA(null);
  };
  if (a) {
    return (
      <Ecran>
        <Carte>
          <Champ nom="Nom de l’agence" valeur={a.nom} onChange={(nom) => { setErreur(null); setA({ ...a, nom }); }} />
          <Champ nom="Ton contact" valeur={a.contact} onChange={(contact) => setA({ ...a, contact })} exemple="Facultatif" />
          <Champ nom="Téléphone" valeur={a.telephone} onChange={(telephone) => setA({ ...a, telephone })} clavier="phone-pad" exemple="Facultatif" max={20} />
          <Champ nom="E-mail" valeur={a.email} onChange={(email) => setA({ ...a, email })} clavier="email-address" exemple="Facultatif" />
          <Erreur>{erreur}</Erreur>
          <Bouton titre="Enregistrer" onPress={garder} />
          <Bouton genre="contour" titre="Annuler" onPress={() => { setErreur(null); setA(null); }} />
          {d.agences.some((x) => x.id === a.id) ? <Bouton genre="danger" titre="Supprimer" onPress={() => { if (ecrire([{ action: 'oter', table: 'agences', id: a.id }])) setA(null); }} /> : null}
        </Carte>
      </Ecran>
    );
  }
  return (
    <Ecran>
      {d.agences.length ? null : <Texte>Garde ici les numéros de tes agences pour les appeler en un geste.</Texte>}
      {[...d.agences].sort((x, y) => x.nom.localeCompare(y.nom)).map((x) => (
        <Carte key={x.id}>
          <Texte genre="sous">{x.nom}</Texte>
          {x.contact ? <Texte>{x.contact}</Texte> : null}
          {x.telephone ? <Bouton titre={`Appeler le ${x.telephone}`} onPress={() => ouvrir(`tel:${x.telephone.replace(/[^+\d]/g, '')}`, x.telephone)} /> : null}
          {x.email ? <Bouton genre="contour" titre={x.email} onPress={() => ouvrir(`mailto:${encodeURIComponent(x.email)}`, x.email)} /> : null}
          <Bouton genre="contour" titre={`Modifier ${x.nom}`} onPress={() => setA(x)} />
        </Carte>
      ))}
      <Bouton titre="Ajouter une agence" onPress={() => setA({ id: nouvelId(), nom: '', contact: '', telephone: '', email: '' })} />
    </Ecran>
  );
}
