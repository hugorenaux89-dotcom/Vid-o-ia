import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import { choisirFichier, envoyerFichier } from '../../appareil/fichiers';
import { demanderAutorisation } from '../../appareil/rappel';
import { COTISATIONS_DEFAUT } from '../../calcul/bilan';
import { centiemes, JOURS, lireCentiemes, pourcent } from '../../calcul/format';
import { useHeurio } from '../../donnees/etat';
import { creerSauvegarde, donneesVides, lireSauvegarde } from '../../donnees/modele';
import { Bouton, Carte, Champ, ChampHeure, Ecran, Interrupteur, Lien, Puces, s, Texte } from '../../ui/composants';
import { ESSAI } from '../../ui/essai';
import { avertir, confirmer } from '../../ui/dialogue';
import { useTheme } from '../../ui/theme';

export default function Reglages() {
  const { d, jour, active, reglages: r, regler, remplacer } = useHeurio();
  const { c } = useTheme();
  const [retenue, setRetenue] = useState(() => centiemes(r.cotisations));
  const [impot, setImpot] = useState(() => (r.impot ? centiemes(r.impot) : ''));
  const [objectif, setObjectif] = useState(() => (r.objectif ? centiemes(r.objectif) : ''));
  const [refuse, setRefuse] = useState(false);
  const web = Platform.OS === 'web';

  const rappel = async (oui: boolean) => {
    if (oui && !(await demanderAutorisation().catch(() => false))) { setRefuse(true); return; }
    setRefuse(false);
    regler({ rappelActif: oui });
  };
  const sauver = async () => {
    try { await envoyerFichier(`heurio-${jour}.json`, creerSauvegarde({ ...d, reglages: [{ ...r, code: '', biometrie: false }] }, jour)); }
    catch { avertir('La sauvegarde n’a pas marché', 'Réessaie dans un instant.'); }
  };
  const restaurer = async () => {
    try {
      const t = await choisirFichier();
      if (t === null) return;
      const n = lireSauvegarde(t);
      if (!(await confirmer('Remplacer tes données ?', `La sauvegarde contient ${n.creneaux.length} créneau(x) et ${n.missions.length} mission(s). Elle remplacera tout ce qui est dans l’app.`, 'Remplacer'))) return;
      if (remplacer({ ...n, reglages: [{ ...n.reglages[0], code: r.code, biometrie: r.biometrie }] })) avertir('C’est restauré', 'Tes heures sont de retour.');
    } catch (e) {
      avertir('Impossible de restaurer', e instanceof Error ? e.message : 'Ce fichier ne peut pas être lu.');
    }
  };
  const effacer = async () => {
    if (await confirmer('Tout effacer ?', 'Tes missions et toutes tes heures seront supprimées. Sans sauvegarde, tu ne pourras pas les récupérer.', 'Tout effacer')) remplacer(donneesVides());
  };

  return (
    <Ecran haut>
      <Texte genre="titre">Réglages</Texte>
      <Carte>
        <Lien titre="Outils" detail="Simulateur, relevé PDF, primes, bilan de l’année…" onPress={() => router.push('/outils')} />
        {active ? <Lien titre="Mon planning" detail="Jours, horaires et date de fin" onPress={() => router.push('/planning')} /> : null}
        <Lien titre="Mes missions" detail="Taux horaire, primes, dates" onPress={() => router.push('/missions')} />
      </Carte>
      <Carte>
        {web ? <Texte>Le rappel quotidien marche seulement dans l’application installée.</Texte> : (
          <Interrupteur nom="Rappel quotidien" aide="Seulement les jours sans heures ni planning." valeur={r.rappelActif} onChange={rappel} />
        )}
        {refuse ? (
          <View style={{ gap: 10 }}>
            <Texte>Les notifications sont bloquées pour Heurio. Autorise-les dans les réglages du téléphone.</Texte>
            <Bouton genre="contour" titre="Ouvrir les réglages" onPress={() => Linking.openSettings()} />
          </View>
        ) : null}
        {r.rappelActif && !web ? (
          <>
            <ChampHeure nom="Heure du rappel" valeur={r.rappelHeure} onChange={(v) => { if (v !== null) regler({ rappelHeure: v }); }} />
            <Texte genre="fort">Jours du rappel</Texte>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {JOURS.map((j, i) => {
                const oui = r.rappelJours[i] === '1';
                return (
                  <Pressable key={j} accessibilityRole="checkbox" accessibilityLabel={j} accessibilityState={{ checked: oui }}
                    onPress={() => regler({ rappelJours: [...r.rappelJours].map((x, k) => (k === i ? (oui ? '0' : '1') : x)).join('') })}
                    style={{ flex: 1, minHeight: 48, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', borderColor: oui ? c.action : c.trait, backgroundColor: oui ? c.action : 'transparent' }}>
                    <Text style={[s.fort, { color: oui ? c.surAction : c.doux }]}>{j[0].toUpperCase()}</Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : null}
      </Carte>
      <Carte>
        <Texte genre="sous">Salaire net et objectif</Texte>
        <Champ nom="Cotisations retirées du brut" valeur={retenue} suffixe="%" clavier="decimal-pad" max={5}
          onChange={(t) => { setRetenue(t); const v = lireCentiemes(t); if (v !== null && v < 10_000) regler({ cotisations: v }); }}
          aide={`En général autour de ${pourcent(COTISATIONS_DEFAUT)}. C’est le net avant impôt : ta fiche de paie te donnera le chiffre exact.`} />
        <Champ nom="Impôt à la source" valeur={impot} suffixe="%" clavier="decimal-pad" max={5} exemple="0"
          onChange={(t) => { setImpot(t); const v = t.trim() ? lireCentiemes(t) : 0; if (v !== null && v < 10_000) regler({ impot: v }); }}
          aide="Ton taux est écrit sur ta fiche de paie et sur impots.gouv.fr." />
        <Champ nom="Objectif net du mois" valeur={objectif} suffixe="€" clavier="decimal-pad" max={8} exemple="Aucun"
          onChange={(t) => { setObjectif(t); const v = t.trim() ? lireCentiemes(t) : 0; if (v !== null) regler({ objectif: v }); }}
          aide="Ta progression s’affiche sur la page Aujourd’hui." />
      </Carte>
      <Carte>
        <Texte genre="sous">Apparence</Texte>
        <Puces nom="Apparence" valeur={r.theme} onChange={(theme) => regler({ theme })} choix={[['auto', 'Comme le téléphone'], ['clair', 'Clair'], ['sombre', 'Sombre']]} />
        <Puces nom="Couleur" valeur={r.couleur} onChange={(couleur) => regler({ couleur })} choix={[['vert', 'Vert'], ['bleu', 'Bleu'], ['violet', 'Violet'], ['bordeaux', 'Bordeaux']]} />
      </Carte>
      <Carte>
        <Texte genre="sous">Mes données</Texte>
        <Texte genre="doux">{ESSAI ? 'Version d’essai : tes heures sont enregistrées dans l’espace privé de cette page, sur ton compte Claude.' : 'Tes heures sont seulement sur ce téléphone. Garde une sauvegarde au cas où tu le perds ou le changes.'}</Texte>
        <Bouton titre="Sauvegarder mes données" onPress={sauver} />
        <Bouton genre="contour" titre="Restaurer une sauvegarde" onPress={restaurer} />
        <Bouton genre="danger" titre="Effacer toutes mes données" onPress={effacer} />
      </Carte>
      <Carte>
        <Lien titre="Code de l’app" detail={r.code ? 'Activé' : 'Désactivé'} onPress={() => router.push('/securite')} />
        <Lien titre="Confidentialité" detail="Ce que l’app fait de tes données" onPress={() => router.push('/confidentialite')} />
      </Carte>
    </Ecran>
  );
}
