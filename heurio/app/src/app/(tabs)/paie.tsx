import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { centiemes, dateCourte, duree, euros, pourcent } from '../../calcul/format';
import { detailNet } from '../../calcul/bilan';
import { type LigneHeures, type Paie, type Supplement } from '../../calcul/paie';
import { ajouterMois, moisDe } from '../../calcul/temps';
import type { Mission } from '../../calcul/types';
import { useHeurio } from '../../donnees/etat';
import { Bouton, Carte, Ecran, EtiquetteSup, Lien, Puces, s, Texte } from '../../ui/composants';
import { useEntree } from '../../ui/entree';
import { BarresMois } from '../../ui/graphiques';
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

const SUPPLEMENTS: Record<Supplement, string> = { nuit: 'Majoration de nuit', dimanche: 'Majoration du dimanche', ferie: 'Majoration de jour férié' };

function Detail({ paie, mission, mois }: { paie: Paie; mission: Mission; mois?: string }) {
  const { reglages, d } = useHeurio();
  const { c } = useTheme();
  const fiche = d.fiches.some((f) => f.missionId === mission.id && f.mois === mois);
  const net = detailNet(paie, reglages);
  const plusieursTaux = new Set(paie.heures.map((l) => l.taux)).size > 1;
  return (
    <Carte>
      <View style={{ gap: 2 }}>
        <Texte genre="sous">{mission.nom}</Texte>
        <Texte style={{ fontSize: 38, lineHeight: 46, fontWeight: '800', letterSpacing: -1 }}>{euros(paie.totalBrut)}</Texte>
        <Texte genre="doux">brut estimé, pour {duree(paie.minutes)}</Texte>
        {paie.totalBrut ? (
          <View style={{ marginVertical: 8 }}>
            <Texte genre="sous">≈ {euros(net.net + net.frais)} net</Texte>
            <Texte genre="petit">avant impôt, avec {pourcent(reglages.cotisations)} de cotisations{paie.totalFrais ? ', frais remboursés compris' : ''}</Texte>
          </View>
        ) : null}
        {net.impot || net.acomptes ? (
          <View style={{ backgroundColor: c.fond, borderRadius: 14, padding: 12, gap: 4, marginBottom: 8 }}>
            {net.impot ? <View style={s.rang}><Texte genre="doux">Impôt à la source, {pourcent(reglages.impot)}</Texte><Texte genre="doux">− {euros(net.impot)}</Texte></View> : null}
            {net.acomptes ? <View style={s.rang}><Texte genre="doux">Acomptes déjà reçus</Texte><Texte genre="doux">− {euros(net.acomptes)}</Texte></View> : null}
            <View style={s.rang}><Texte genre="fort">{net.verse < 0 ? 'Trop reçu' : 'Reste à toucher'}</Texte><Texte genre="fort">≈ {euros(Math.abs(net.verse))}</Texte></View>
          </View>
        ) : null}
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
        {paie.supplements.map((l) => <Ligne key={`${l.type}-${l.taux}-${l.majoration}`} nom={SUPPLEMENTS[l.type]} montant={euros(l.montant)} calcul={`${duree(l.minutes)} × ${centiemes(l.taux)} € × ${pourcent(l.majoration)}`} />)}
        {paie.extras.filter((x) => x.type === 'prime').map((x) => <Ligne key={x.id} nom={x.libelle || 'Prime ponctuelle'} montant={euros(x.montant)} calcul={`Prime ajoutée le ${dateCourte(x.date)}`} />)}
        {paie.primes.map((l) => <Ligne key={`p${l.parJour}`} nom="Primes" montant={euros(l.montant)} calcul={`${l.jours} jour${l.jours > 1 ? 's' : ''} × ${euros(l.parJour)}`} />)}
        {paie.ifm.map((l) => <Ligne key="ifm" nom="Indemnité de fin de mission (IFM)" montant={euros(l.montant)} calcul={`${pourcent(l.pourcent)} de ${euros(l.base)} (heures et primes)`} />)}
        {paie.iccp.map((l) => <Ligne key="iccp" nom="Indemnité de congés payés (ICCP)" montant={euros(l.montant)} calcul={`${pourcent(l.pourcent)} de ${euros(l.base)} (heures, primes et IFM)`} />)}
        {paie.extras.filter((x) => x.type === 'frais').map((x) => <Ligne key={x.id} nom={`Frais : ${x.libelle || 'remboursement'}`} montant={euros(x.montant)} calcul={`Ajoutés le ${dateCourte(x.date)}, en plus du brut`} />)}
        {paie.frais.map((l) => <Ligne key={`f${l.parJour}`} nom="Frais remboursés, en plus du brut" montant={euros(l.montant)} calcul={`${l.jours} jour${l.jours > 1 ? 's' : ''} × ${euros(l.parJour)}`} />)}
      </View>
      {paie.ifm.length || paie.iccp.length ? <Texte genre="petit">L’IFM et l’ICCP sont en principe versées à la fin de la mission. Elles peuvent donc manquer sur ta fiche du mois.</Texte> : null}
      {mois ? <Bouton titre={fiche ? 'Revoir ma fiche de paie' : 'Vérifier ma fiche de paie'} onPress={() => router.push({ pathname: '/fiche', params: { missionId: mission.id, mois } })} /> : null}
    </Carte>
  );
}

export default function EcranPaie() {
  const { d, jour, active, paieDe } = useHeurio();
  const [vue, setVue] = useState<'mois' | 'mission'>('mois');
  const [mois, setMois] = useState(() => moisDe(jour));
  const tri = [...d.missions].sort((a, b) => b.debut.localeCompare(a.debut));
  const [choix, setChoix] = useState<string | null>(null);
  const mission = tri.find((m) => m.id === choix) ?? active ?? tri[0];
  const entree = useEntree();
  const dernier = mois > moisDe(jour) ? mois : moisDe(jour);
  const fin = mois < ajouterMois(dernier, -5) ? ajouterMois(mois, 5) : dernier;
  const histoire = Array.from({ length: 6 }, (_, i) => ajouterMois(fin, i - 5))
    .map((x) => ({ mois: x, brut: d.missions.reduce((t, m) => t + paieDe(m, x).totalBrut, 0) }));
  const affichees = (vue === 'mois' ? tri : [mission])
    .map((m) => ({ m, paie: paieDe(m, vue === 'mois' ? mois : undefined) }))
    .filter(({ paie }) => paie.minutes > 0 || paie.extras.length);

  return (
    <Ecran haut>
      <Texte genre="titre">Ma paie</Texte>
      <Puces nom="Période" valeur={vue} onChange={setVue} choix={[['mois', 'Par mois'], ['mission', 'Par mission']]} />
      {vue === 'mois' ? <ChoixMois mois={mois} onChange={setMois} />
        : tri.length > 1 ? <Puces nom="Mission" valeur={mission.id} onChange={setChoix} choix={tri.map((m) => [m.id, m.nom] as const)} /> : null}
      {affichees.length > 1 ? <Texte genre="sous">Total du mois : {euros(affichees.reduce((t, x) => t + x.paie.totalBrut, 0))}</Texte> : null}
      {affichees.map(({ m, paie }) => <Detail key={m.id} mission={m} paie={paie} mois={vue === 'mois' ? mois : undefined} />)}
      {affichees.length ? null : <Carte><Texte>Aucune heure notée {vue === 'mois' ? 'ce mois-ci' : 'pour cette mission'}. Dès que tu notes une journée, ta paie estimée s’affiche ici.</Texte></Carte>}
      {vue === 'mois' && histoire.filter((x) => x.brut).length > 1 ? (
        <Carte>
          <View style={{ gap: 2 }}>
            <Texte genre="sous">Mois par mois</Texte>
            <Texte genre="petit">Brut estimé. Touche un mois pour voir son détail.</Texte>
          </View>
          <BarresMois mois={histoire} choisi={mois} onChange={setMois} entree={entree} />
        </Carte>
      ) : null}
      <Carte>
        <Lien titre="Primes, frais et acomptes" detail="Ajouter une somme ponctuelle" onPress={() => router.push('/extras')} />
        <Lien titre="Relevé d’heures" detail="En PDF, pour ton agence" onPress={() => router.push('/releve')} />
      </Carte>
      <Texte genre="fort">Estimation, ne remplace pas ta fiche de paie.</Texte>
      {vue === 'mois' ? <Texte genre="petit">Quand une semaine est à cheval sur deux mois, ses heures sup sont comptées dans le mois où tombe le dimanche.</Texte> : null}
    </Ecran>
  );
}
