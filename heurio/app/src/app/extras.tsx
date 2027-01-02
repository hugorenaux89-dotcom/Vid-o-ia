import { useState } from 'react';
import { View } from 'react-native';
import { diviser } from '../calcul/paie';
import { centiemes, dateCourte, euros, lireCentiemes, lireDate } from '../calcul/format';
import type { TypeExtra } from '../calcul/types';
import { nouvelId, useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Erreur, Lien, Puces, Texte } from '../ui/composants';
import { ChampDate } from '../ui/date';
import { confirmer } from '../ui/dialogue';

const NOMS: Record<TypeExtra, string> = { prime: 'Prime', frais: 'Frais remboursés', acompte: 'Acompte' };
const AIDES = {
  prime: 'Montant brut. Il compte dans le calcul de l’IFM et des congés payés.',
  frais: 'Ajoutés au net, sans cotisations.',
  km: 'Le montant par kilomètre est celui que ton agence te rembourse.',
  acompte: 'Argent déjà reçu : il est retiré de ce qu’il te reste à toucher.',
};

export default function Extras() {
  const { d, jour, active, ecrire } = useHeurio();
  const [missionId, setMissionId] = useState((active ?? d.missions[0]).id);
  const [type, setType] = useState<keyof typeof AIDES>('prime');
  const [montant, setMontant] = useState('');
  const [km, setKm] = useState('');
  const [parKm, setParKm] = useState('');
  const [date, setDate] = useState(dateCourte(jour));
  const [libelle, setLibelle] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const k = lireCentiemes(km);
  const pk = lireCentiemes(parKm);
  const totalKm = k && pk ? diviser(k * pk, 100) : null;
  const ajouter = () => {
    const le = lireDate(date);
    const somme = type === 'km' ? totalKm : lireCentiemes(montant);
    if (!somme) return setErreur(type === 'km' ? 'Écris les kilomètres et le montant par kilomètre.' : 'Écris un montant comme 50 ou 12,50.');
    if (!le) return setErreur('Écris la date comme 15/06/2026.');
    setErreur(null);
    const nom = libelle.trim() || (type === 'km' ? `${centiemes(k!)} km × ${euros(pk!)}` : '');
    if (ecrire([{ action: 'mettre', table: 'extras', ligne: { id: nouvelId(), missionId, date: le, type: type === 'km' ? 'frais' : type, montant: somme, libelle: nom } }])) { setMontant(''); setKm(''); setLibelle(''); }
  };
  const liste = [...d.extras].sort((a, b) => b.date.localeCompare(a.date));
  const nomMission = (id: string) => (d.missions.length > 1 ? d.missions.find((m) => m.id === id)?.nom : '');
  return (
    <Ecran>
      <Carte>
        <Texte genre="sous">Ajouter</Texte>
        {d.missions.length > 1 ? <Puces nom="Mission" valeur={missionId} onChange={setMissionId} choix={d.missions.map((x) => [x.id, x.nom] as const)} /> : null}
        <Puces nom="Type" valeur={type} onChange={(t) => { setErreur(null); setType(t); }} choix={[['prime', 'Prime'], ['frais', 'Frais'], ['km', 'Kilomètres'], ['acompte', 'Acompte']]} />
        <Texte genre="petit">{AIDES[type]}</Texte>
        {type === 'km' ? (
          <>
            <Champ nom="Kilomètres" valeur={km} onChange={setKm} suffixe="km" clavier="decimal-pad" exemple="24" max={8} />
            <Champ nom="Montant par kilomètre" valeur={parKm} onChange={setParKm} suffixe="€ / km" clavier="decimal-pad" exemple="0,30" max={6} />
            {totalKm ? <Texte genre="fort">Total : {euros(totalKm)}</Texte> : null}
          </>
        ) : <Champ nom="Montant" valeur={montant} onChange={setMontant} suffixe="€" clavier="decimal-pad" exemple="50" max={9} />}
        <ChampDate nom="Date" valeur={date} onChange={setDate} />
        <Champ nom="Détail" valeur={libelle} onChange={setLibelle} exemple="Facultatif" max={60} />
        <Erreur>{erreur}</Erreur>
        <Bouton titre="Ajouter" onPress={ajouter} />
      </Carte>
      {liste.length ? (
        <Carte>
          <Texte genre="sous">Déjà ajoutés</Texte>
          <Texte genre="petit">Touche une ligne pour la supprimer.</Texte>
          <View>
            {liste.map((x) => (
              <Lien key={x.id} titre={`${NOMS[x.type]} : ${euros(x.montant)}`} detail={[dateCourte(x.date), x.libelle, nomMission(x.missionId)].filter(Boolean).join(' · ')}
                onPress={async () => { if (await confirmer('Supprimer cette ligne ?', `${NOMS[x.type]} de ${euros(x.montant)}, le ${dateCourte(x.date)}.`, 'Supprimer')) ecrire([{ action: 'oter', table: 'extras', id: x.id }]); }} />
            ))}
          </View>
        </Carte>
      ) : null}
    </Ecran>
  );
}
