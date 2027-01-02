import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { dateCourte, heure, JOURS, lireDate, majuscule } from '../calcul/format';
import { ecrireSemaine, erreurHoraires, lireSemaine, type Horaires, type Planning, type SemaineType } from '../calcul/planning';
import { ajouterJours, ajouterMois, joursDuMois, type DateJour } from '../calcul/temps';
import { Bouton, Carte, Champ, ChampHeure, ChampPause, Lien, Puces, s, Texte } from './composants';
import { useTheme } from './theme';

interface Saisie { debut: number | null; fin: number | null; pause: number }
type Fin = 'semaine' | 'mois' | 'trimestre' | 'date' | 'aucune';
export interface EtatPlanning { base: Saisie; actifs: boolean[]; perso: (Saisie | null)[]; depuis: string; choix: Fin; date: string }

export function etatPlanning(depuis: DateJour, h: Horaires, p?: Planning): EtatPlanning {
  const semaine: SemaineType = (p && lireSemaine(p.semaine)) ?? [h, h, h, h, h, null, null];
  const cle = (x: Horaires | null) => JSON.stringify(x);
  const travailles = semaine.filter((x): x is Horaires => !!x);
  const compte = (x: Horaires) => travailles.filter((y) => cle(y) === cle(x)).length;
  const base = [...travailles].sort((a, b) => compte(b) - compte(a))[0] ?? h;
  return {
    base, depuis: dateCourte(depuis),
    actifs: semaine.map(Boolean),
    perso: semaine.map((x) => (x && cle(x) !== cle(base) ? x : null)),
    choix: p && !p.jusquau ? 'aucune' : p ? 'date' : 'mois',
    date: p?.jusquau ? dateCourte(p.jusquau) : '',
  };
}

function dansMois(d: DateJour, n: number): DateJour {
  const m = ajouterMois(d.slice(0, 7), n);
  const jour = Math.min(Number(d.slice(8)), joursDuMois(m));
  return ajouterJours(`${m}-${String(jour).padStart(2, '0')}`, -1);
}
function dateDeFin(e: EtatPlanning, depuis: DateJour): DateJour | null | undefined {
  switch (e.choix) {
    case 'semaine': return ajouterJours(depuis, 6);
    case 'mois': return dansMois(depuis, 1);
    case 'trimestre': return dansMois(depuis, 3);
    case 'aucune': return null;
    default: return lireDate(e.date) ?? undefined;
  }
}

/** Transforme la saisie en planning, ou renvoie un message. */
export function planningDepuis(e: EtatPlanning, missionId: string): { planning: Planning; habitude: Horaires } | string {
  const semaine: SemaineType = [];
  for (let i = 0; i < 7; i++) {
    if (!e.actifs[i]) { semaine.push(null); continue; }
    const { debut, fin, pause } = e.perso[i] ?? e.base;
    if (debut === null || fin === null) return `Vérifie les horaires du ${JOURS[i]}.`;
    const erreur = erreurHoraires({ debut, fin, pause });
    if (erreur) return `${majuscule(JOURS[i])} : ${erreur.charAt(0).toLowerCase()}${erreur.slice(1)}`;
    semaine.push({ debut, fin, pause });
  }
  const habitude = semaine.find((x) => x);
  if (!habitude) return 'Choisis au moins un jour travaillé.';
  const depuis = lireDate(e.depuis);
  if (!depuis) return 'Écris le premier jour comme 15/06/2026.';
  const jusquau = dateDeFin(e, depuis);
  if (jusquau === undefined) return 'Écris le dernier jour comme 15/06/2026.';
  if (jusquau && jusquau < depuis) return 'Le dernier jour est avant le premier.';
  return { planning: { id: missionId, depuis, jusquau, rempli: ajouterJours(depuis, -1), semaine: ecrireSemaine(semaine) }, habitude };
}

export function EditeurPlanning({ e, onChange, jour }: { e: EtatPlanning; onChange: (e: EtatPlanning) => void; jour: DateJour }) {
  const { c } = useTheme();
  const [detail, setDetail] = useState(() => e.perso.some(Boolean));
  const [ouvert, setOuvert] = useState<number | null>(null);
  const depuis = lireDate(e.depuis);
  const fin = depuis ? dateDeFin(e, depuis) : undefined;
  const placer = <T,>(l: T[], i: number, v: T) => l.map((x, k) => (k === i ? v : x));
  const texte = (h: Saisie) => (h.debut === null || h.fin === null ? 'À vérifier' : `${heure(h.debut)} à ${heure(h.fin)}${h.pause ? `, pause ${h.pause} min` : ''}`);
  return (
    <>
      <Carte>
        <Texte genre="sous">Tes jours de travail</Texte>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {JOURS.map((j, i) => {
            const oui = e.actifs[i];
            return (
              <Pressable key={j} accessibilityRole="checkbox" accessibilityLabel={majuscule(j)} accessibilityState={{ checked: oui }} aria-checked={oui}
                onPress={() => onChange({ ...e, actifs: placer(e.actifs, i, !oui) })}
                style={{ flex: 1, minHeight: 52, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', borderColor: oui ? c.action : c.trait, backgroundColor: oui ? c.action : 'transparent' }}>
                <Text maxFontSizeMultiplier={1.4} style={[s.fort, { color: oui ? c.surAction : c.doux }]}>{j[0].toUpperCase()}</Text>
              </Pressable>
            );
          })}
        </View>
        <ChampHeure nom="Début" valeur={e.base.debut} onChange={(debut) => onChange({ ...e, base: { ...e.base, debut } })} />
        <ChampHeure nom="Fin" valeur={e.base.fin} onChange={(f) => onChange({ ...e, base: { ...e.base, fin: f } })} />
        <ChampPause valeur={e.base.pause} onChange={(pause) => onChange({ ...e, base: { ...e.base, pause } })} />
        {detail ? null : <Bouton genre="contour" titre="Un jour a d’autres horaires" onPress={() => setDetail(true)} />}
      </Carte>
      {detail ? (
        <Carte>
          <Texte genre="sous">Jour par jour</Texte>
          <Texte genre="doux">Touche un jour pour changer seulement ses horaires.</Texte>
          {JOURS.map((j, i) => {
            if (!e.actifs[i]) return null;
            const h = e.perso[i] ?? e.base;
            const changer = (x: Partial<Saisie>) => onChange({ ...e, perso: placer(e.perso, i, { ...h, ...x }) });
            return (
              <View key={j} style={{ gap: 12 }}>
                <Lien titre={majuscule(j)} detail={texte(h)} onPress={() => setOuvert(ouvert === i ? null : i)} />
                {ouvert === i ? (
                  <>
                    <ChampHeure nom={`Début du ${j}`} valeur={h.debut} onChange={(debut) => changer({ debut })} />
                    <ChampHeure nom={`Fin du ${j}`} valeur={h.fin} onChange={(f) => changer({ fin: f })} />
                    <ChampPause valeur={h.pause} onChange={(pause) => changer({ pause })} />
                    {e.perso[i] ? <Bouton genre="contour" titre="Remettre comme les autres jours" onPress={() => onChange({ ...e, perso: placer(e.perso, i, null) })} /> : null}
                  </>
                ) : null}
              </View>
            );
          })}
        </Carte>
      ) : null}
      <Carte>
        <Texte genre="sous">Jusqu’à quand ?</Texte>
        <Champ nom="À partir du" valeur={e.depuis} onChange={(x) => onChange({ ...e, depuis: x })} clavier="numbers-and-punctuation" max={10} exemple="JJ/MM/AAAA"
          aide={depuis && depuis < jour ? 'Les jours déjà passés seront remplis aussi.' : undefined} />
        <Puces nom="Fin du planning" valeur={e.choix} onChange={(choix) => onChange({ ...e, choix })}
          choix={[['semaine', '1 semaine'], ['mois', '1 mois'], ['trimestre', '3 mois'], ['date', 'Une date'], ['aucune', 'Sans fin']]} />
        {e.choix === 'date' ? <Champ nom="Dernier jour" valeur={e.date} onChange={(date) => onChange({ ...e, date })} clavier="numbers-and-punctuation" max={10} exemple="JJ/MM/AAAA" />
          : fin ? <Texte>Jusqu’au {dateCourte(fin)} inclus.</Texte> : e.choix === 'aucune' ? <Texte>Jusqu’à ce que tu l’arrêtes ou que ta mission finisse.</Texte> : null}
      </Carte>
    </>
  );
}
