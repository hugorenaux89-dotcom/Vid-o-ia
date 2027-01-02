import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { lireCentiemes } from '../calcul/format';
import { CONDITIONS_DEFAUT } from '../calcul/types';
import { lundiDe } from '../calcul/temps';
import { nouvelId, useHeurio } from '../donnees/etat';
import { EditeurPlanning, etatPlanning, planningDepuis } from '../ui/planning';
import { Bouton, Champ, Ecran, Erreur, Texte } from '../ui/composants';
import { Presentation } from '../ui/presentation';
import { ESSAI } from '../ui/essai';
import { SUP, useTheme } from '../ui/theme';

export default function Accueil() {
  const { ecrire, jour } = useHeurio();
  const { c } = useTheme();
  const [page, setPage] = useState<number | null>(0);
  const [etape, setEtape] = useState(0);
  const [nom, setNom] = useState('');
  const [taux, setTaux] = useState('');
  const [e, setE] = useState(() => etatPlanning(lundiDe(jour), { debut: 480, fin: 960, pause: 30 }));
  const [erreur, setErreur] = useState<string | null>(null);

  const suite = () => {
    const centimes = lireCentiemes(taux);
    if (etape === 0 && !nom.trim()) return setErreur('Donne un nom à ta mission.');
    if (etape === 1 && taux.trim() && !centimes) return setErreur('Écris ton taux comme 12,50.');
    if (etape === 2) {
      const id = nouvelId();
      const r = planningDepuis(e, id);
      if (typeof r === 'string') return setErreur(r);
      const { depuis } = r.planning;
      ecrire([
        { action: 'mettre', table: 'missions', ligne: { id, nom: nom.trim(), agence: '', debut: depuis, fin: null, habitDebut: r.habitude.debut, habitFin: r.habitude.fin, habitPause: r.habitude.pause, pausePayee: false, ifmDue: true } },
        { action: 'mettre', table: 'conditions', ligne: { ...CONDITIONS_DEFAUT, id: nouvelId(), missionId: id, depuis, taux: centimes } },
        { action: 'mettre', table: 'plannings', ligne: r.planning },
      ]);
      return;
    }
    setErreur(null);
    setEtape(etape + 1);
  };

  return (
    <Ecran haut>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Svg width={56} height={56} viewBox="180 180 664 664" fill="none">
          <Circle cx={512} cy={512} r={290} stroke={c.texte} strokeWidth={84} strokeLinecap="round" strokeDasharray="1144 1822" transform="rotate(22 512 512)" />
          <Circle cx={512} cy={512} r={290} stroke={SUP} strokeWidth={84} strokeLinecap="round" strokeDasharray="415 1822" transform="rotate(-86 512 512)" />
          <Path d="M404 508l86 88 150-172" stroke={c.texte} strokeWidth={72} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
        <Texte genre="titre">Heurio</Texte>
      </View>
      {page !== null ? <Presentation page={page} onChange={setPage} onFini={() => setPage(null)} /> : <>
      {etape === 0 ? (
        <>
          <Texte genre="titre">Note tes heures. Vérifie ta paie.</Texte>
          <Texte>Trois questions, et c’est bon. Pas de compte à créer.</Texte>
          {ESSAI ? <Texte genre="petit">Version d’essai : tes heures et ton taux sont enregistrés dans l’espace privé de cette page, sur ton compte Claude.</Texte> : null}
          <Champ nom="Où travailles-tu en ce moment ?" valeur={nom} onChange={setNom} exemple="Entrepôt, usine, chantier…" />
        </>
      ) : etape === 1 ? (
        <>
          <Texte genre="titre">Ton taux horaire brut</Texte>
          <Champ nom="Taux horaire brut" valeur={taux} onChange={setTaux} suffixe="€ / h" clavier="decimal-pad" exemple="12,50" max={9} aide="Il est écrit sur ton contrat de mission. Tu peux l’ajouter plus tard." />
        </>
      ) : (
        <>
          <Texte genre="titre">Ton planning de la semaine</Texte>
          <Texte>Remplis-le une seule fois. Heurio notera tes journées à ta place, et tu changeras seulement les jours différents.</Texte>
          <EditeurPlanning e={e} onChange={(x) => { setErreur(null); setE(x); }} jour={jour} />
        </>
      )}
      <Erreur>{erreur}</Erreur>
      <Bouton titre={etape === 2 ? 'C’est parti' : etape === 1 && !taux.trim() ? 'Plus tard' : 'Continuer'} onPress={suite} />
      {etape ? <Bouton genre="contour" titre="Retour" onPress={() => { setErreur(null); setEtape(etape - 1); }} /> : null}
      <Texte genre="petit" style={{ textAlign: 'center' }}>Étape {etape + 1} sur 3</Texte>
      </>}
    </Ecran>
  );
}
