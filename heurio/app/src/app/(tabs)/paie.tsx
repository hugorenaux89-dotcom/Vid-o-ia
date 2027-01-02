import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { centiemes, duree, euros, pourcent } from '../../calcul/format';
import { calculerPaie, type LigneHeures, type Paie } from '../../calcul/paie';
import { moisDe } from '../../calcul/temps';
import type { Mission } from '../../calcul/types';
import { useHeurio } from '../../donnees/etat';
import { Bouton, Carte, Ecran, EtiquetteSup, Puces, s, Texte } from '../../ui/composants';
import { ChoixMois } from '../../ui/mois';
import { useTheme } from '../../ui/theme';

function Ligne({ nom, montant, calcul, badge }: { nom: string; montant: string; calcul: string; badge?: ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: ouvert }} aria-expanded={ouvert} accessibilityHint="Montre le calcul" onPress={() => setOuvert(!ouvert)}
      style={{ minHeight: 52, justifyContent: 'center', borderBottomWidth: 1, borderColor: c.trait, paddingVertical: 10, gap: 6 }}>
      <View style={s.rang}>
        <View style={{ flex: 1, gap: 4 }}><Texte>{nom}</Texte>{badge}</View>
        <Texte genre="fort">{montant}</Texte>
        <Text style={{ color: c.doux, fontSize: 18, width: 16, textAlign: 'center' }}>{ouvert ? '−' : '+'}</Text>
      </View>
      {ouvert ? <Texte genre="doux">{calcul}</Texte> : null}
    </Pressable>
  );
}

const calculHeures = (l: LigneHeures) =>
  `${duree(l.minutes)} × ${centiemes(l.taux)} € de l’heure${l.majoration ? `, plus ${pourcent(l.majoration)}` : ''} = ${euros(l.montant)}`;

function Detail({ paie, mission }: { paie: Paie; mission: Mission }) {
  const plusieursTaux = new Set(paie.heures.map((l) => l.taux)).size > 1;
  return (
    <Carte>
      <View style={{ gap: 2 }}>
        <Texte genre="sous">{mission.nom}</Texte>
        <Texte style={{ fontSize: 38, lineHeight: 46, fontWeight: '800', letterSpacing: -1 }}>{euros(paie.totalBrut)}</Texte>
        <Texte genre="doux">brut estimé, pour {duree(paie.minutes)}</Texte>
        {paie.minutesSup ? <EtiquetteSup minutes={paie.minutesSup} /> : null}
      </View>
      {paie.minutesSansTaux ? (
        <View style={{ gap: 10 }}>
          <Texte>{duree(paie.minutesSansTaux)} ne sont pas comptées : il manque ton taux horaire.</Texte>
          <Bouton titre="Ajouter mon taux horaire" onPress={() => router.push({ pathname: '/mission', params: { id: mission.id } })} />
        </View>
      ) : null}
      <View>
        {paie.heures.map((l) => (
          <Ligne key={`${l.palier}-${l.taux}-${l.majoration}`} nom={`${l.palier ? `Heures sup à +${pourcent(l.majoration)}` : 'Heures normales'}${plusieursTaux ? ` (${centiemes(l.taux)}\u00a0€/h)` : ''}`} montant={euros(l.montant)} calcul={calculHeures(l)}
            badge={l.palier ? <EtiquetteSup minutes={l.minutes} /> : undefined} />
        ))}
        {paie.primes.map((l) => <Ligne key={`p${l.parJour}`} nom="Primes" montant={euros(l.montant)} calcul={`${l.jours} jour${l.jours > 1 ? 's' : ''} × ${euros(l.parJour)}`} />)}
        {paie.ifm.map((l) => <Ligne key="ifm" nom="Indemnité de fin de mission (IFM)" montant={euros(l.montant)} calcul={`${pourcent(l.pourcent)} de ${euros(l.base)} (heures et primes)`} />)}
        {paie.iccp.map((l) => <Ligne key="iccp" nom="Indemnité de congés payés (ICCP)" montant={euros(l.montant)} calcul={`${pourcent(l.pourcent)} de ${euros(l.base)} (heures, primes et IFM)`} />)}
        {paie.frais.map((l) => <Ligne key={`f${l.parJour}`} nom="Frais remboursés, en plus du brut" montant={euros(l.montant)} calcul={`${l.jours} jour${l.jours > 1 ? 's' : ''} × ${euros(l.parJour)}`} />)}
      </View>
      {paie.ifm.length || paie.iccp.length ? <Texte genre="petit">L’IFM et l’ICCP sont en principe versées à la fin de la mission. Elles peuvent donc manquer sur ta fiche du mois.</Texte> : null}
    </Carte>
  );
}

export default function EcranPaie() {
  const { d, jour, active, conditionsDe } = useHeurio();
  const [vue, setVue] = useState<'mois' | 'mission'>('mois');
  const [mois, setMois] = useState(() => moisDe(jour));
  const tri = [...d.missions].sort((a, b) => b.debut.localeCompare(a.debut));
  const [choix, setChoix] = useState<string | null>(null);
  const mission = tri.find((m) => m.id === choix) ?? active ?? tri[0];
  const affichees = (vue === 'mois' ? tri : [mission])
    .map((m) => ({ m, paie: calculerPaie(m, conditionsDe(m.id), d.creneaux, vue === 'mois' ? mois : undefined) }))
    .filter(({ paie }) => paie.minutes > 0);

  return (
    <Ecran haut>
      <Texte genre="titre">Ma paie</Texte>
      <Puces nom="Période" valeur={vue} onChange={setVue} choix={[['mois', 'Par mois'], ['mission', 'Par mission']]} />
      {vue === 'mois' ? <ChoixMois mois={mois} onChange={setMois} />
        : tri.length > 1 ? <Puces nom="Mission" valeur={mission.id} onChange={setChoix} choix={tri.map((m) => [m.id, m.nom] as const)} /> : null}
      {affichees.length > 1 ? <Texte genre="sous">Total du mois : {euros(affichees.reduce((t, x) => t + x.paie.totalBrut, 0))}</Texte> : null}
      {affichees.map(({ m, paie }) => <Detail key={m.id} mission={m} paie={paie} />)}
      {affichees.length ? null : <Carte><Texte>Aucune heure notée {vue === 'mois' ? 'ce mois-ci' : 'pour cette mission'}. Dès que tu notes une journée, ta paie estimée s’affiche ici.</Texte></Carte>}
      <Texte genre="fort">Estimation brute, ne remplace pas ta fiche de paie.</Texte>
      {vue === 'mois' ? <Texte genre="petit">Quand une semaine est à cheval sur deux mois, ses heures sup sont comptées dans le mois où tombe le dimanche.</Texte> : null}
    </Ecran>
  );
}
