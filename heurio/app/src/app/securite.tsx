import { useEffect, useState } from 'react';
import { biometriePossible } from '../appareil/biometrie';
import { useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Erreur, Interrupteur, Texte } from '../ui/composants';

export default function Securite() {
  const { reglages, regler } = useHeurio();
  const [code, setCode] = useState('');
  const [encore, setEncore] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const [possible, setPossible] = useState(false);
  useEffect(() => { biometriePossible().then(setPossible, () => {}); }, []);
  const garder = () => {
    if (!/^\d{4}$/.test(code)) return setErreur('Le code doit avoir 4 chiffres.');
    if (code !== encore) return setErreur('Les deux codes sont différents.');
    setErreur(null);
    if (regler({ code })) { setCode(''); setEncore(''); }
  };
  return (
    <Ecran>
      <Carte>
        <Texte genre="sous">{reglages.code ? 'Code activé ✓' : 'Protéger l’app avec un code'}</Texte>
        <Texte>Le code est demandé à chaque ouverture. Il évite qu’une personne qui prend ton téléphone voie tes heures et ta paie.</Texte>
        <Texte genre="fort">Retiens-le bien : si tu l’oublies, il faudra tout effacer.</Texte>
        <Champ nom={reglages.code ? 'Nouveau code' : 'Code à 4 chiffres'} valeur={code} onChange={setCode} clavier="number-pad" max={4} exemple="••••" secret />
        <Champ nom="Le même code, encore une fois" valeur={encore} onChange={setEncore} clavier="number-pad" max={4} exemple="••••" secret />
        <Erreur>{erreur}</Erreur>
        <Bouton titre={reglages.code ? 'Changer le code' : 'Activer le code'} onPress={garder} />
        {reglages.code && possible ? <Interrupteur nom="Visage ou empreinte" aide="Pour ouvrir sans taper le code." valeur={reglages.biometrie} onChange={(biometrie) => regler({ biometrie })} /> : null}
        {reglages.code ? <Bouton genre="danger" titre="Retirer le code" onPress={() => regler({ code: '', biometrie: false })} /> : null}
      </Carte>
    </Ecran>
  );
}
