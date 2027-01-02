import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { dateCourte, heure, JOURS, lireDate, majuscule } from '../calcul/format';
import { ecrireSemaines, erreurHoraires, lireSemaines, rangSemaine, type Horaires, type Planning, type SemaineType } from '../calcul/planning';
import { ajouterJours, ajouterMois, joursDuMois, lundiDe, type DateJour } from '../calcul/temps';
import { Bouton, Carte, ChampHeure, ChampPause, Lien, Puces, s, Texte } from './composants';
import { ChampDate } from './date';
import { ChoixModele } from './modeles';
import { useTheme } from './theme';

interface Saisie { debut: number | null; fin: number | null; pause: number }
type Fin = 'semaine' | 'mois' | 'trimestre' | 'date' | 'aucune';
interface EtatSemaine { base: Saisie; actifs: boolean[]; perso: (Saisie | null)[] }
export interface EtatPlanning { semaines: EtatSemaine[]; depuis: string; choix: Fin; date: string }

function etatSemaine(semaine: SemaineType, h: Horaires): EtatSemaine {
  const cle = (x: Horaires | null) => JSON.stringify(x);
  const travailles = semaine.filter((x): x is Horaires => !!x);
  const compte = (x: Horaires) => travailles.filter((y) => cle(y) === cle(x)).length;
  const base = [...travailles].sort((a, b) => compte(b) - compte(a))[0] ?? h;
  return { base, actifs: semaine.map(Boolean), perso: semaine.map((x) => (x && cle(x) !== cle(base) ? x : null)) };
}

export function etatPlanning(depuis: DateJour, h: Horaires, p?: Planning): EtatPlanning {
  const lues: SemaineType[] = (p && lireSemaines(p.semaine)) ?? [[h, h, h, h, h, null, null]];
  // La première semaine affichée est celle où le planning reprend.
  const rang = p ? rangSemaine(p.depuis, depuis, lues.length) : 0;
  return {
    semaines: [...lues.slice(rang), ...lues.slice(0, rang)].map((x) => etatSemaine(x, h)),
    depuis: dateCourte(depuis),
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
  const semaines: SemaineType[] = [];
  for (const [k, x] of e.semaines.entries()) {
    const ou = e.semaines.length > 1 ? `Semaine ${k + 1}, ` : '';
    const semaine: SemaineType = [];
    for (let i = 0; i < 7; i++) {
      if (!x.actifs[i]) { semaine.push(null); continue; }
      const { debut, fin, pause } = x.perso[i] ?? x.base;
      if (debut === null || fin === null) return `${ou || 'Horaires du '}${JOURS[i]} : vérifie les heures.`;
      const erreur = erreurHoraires({ debut, fin, pause });
      if (erreur) return `${ou || ''}${ou ? JOURS[i] : majuscule(JOURS[i])} : ${erreur.charAt(0).toLowerCase()}${erreur.slice(1)}`;
      semaine.push({ debut, fin, pause });
    }
    semaines.push(semaine);
  }
  const habitude = semaines.flat().find((x) => x);
  if (!habitude) return 'Choisis au moins un jour travaillé.';
  const depuis = lireDate(e.depuis);
  if (!depuis) return 'Écris le premier jour comme 15/06/2026.';
  const jusquau = dateDeFin(e, depuis);
  if (jusquau === undefined) return 'Écris le dernier jour comme 15/06/2026.';
  if (jusquau && jusquau < depuis) return 'Le dernier jour est avant le premier.';
  return { planning: { id: missionId, depuis, jusquau, rempli: ajouterJours(depuis, -1), semaine: ecrireSemaines(semaines) }, habitude };
}

export function EditeurPlanning({ e, onChange, jour }: { e: EtatPlanning; onChange: (e: EtatPlanning) => void; jour: DateJour }) {
  const { c } = useTheme();
  const [choisie, setChoisie] = useState(0);
  const k = Math.min(choisie, e.semaines.length - 1);
  const x = e.semaines[k];
  const maj = (y: Partial<EtatSemaine>) => onChange({ ...e, semaines: placer(e.semaines, k, { ...x, ...y }) });
  const rythme = (n: number) => onChange({ ...e, semaines: Array.from({ length: n }, (_, i) => e.semaines[i] ?? e.semaines[0]) });
  const [demande, setDetail] = useState(false);
  const detail = demande || x.perso.some(Boolean);
  const [ouvert, setOuvert] = useState<number | null>(null);
  const depuis = lireDate(e.depuis);
  const fin = depuis ? dateDeFin(e, depuis) : undefined;
  const placer = <T,>(l: T[], i: number, v: T) => l.map((x, k) => (k === i ? v : x));
  const texte = (h: Saisie) => (h.debut === null || h.fin === null ? 'À vérifier' : `${heure(h.debut)} à ${heure(h.fin)}${h.pause ? `, pause ${h.pause} min` : ''}`);
  return (
    <>
      <Carte>
        <Texte genre="sous">Tes jours de travail</Texte>
        <Puces nom="Rythme" valeur={e.semaines.length} onChange={rythme} choix={[[1, 'Toujours pareil'], [2, '2 semaines qui alternent'], [3, '3 semaines']]} />
        {e.semaines.length > 1 ? (
          <>
            <Puces nom="Semaine à régler" valeur={k} onChange={(n) => { setChoisie(n); setOuvert(null); }} choix={e.semaines.map((_, i) => [i, `Semaine ${i + 1}`] as const)} />
            {depuis ? <Texte genre="petit">Semaine {k + 1} : celle du {dateCourte(ajouterJours(lundiDe(depuis), 7 * k))}, puis toutes les {e.semaines.length} semaines.</Texte> : null}
          </>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {JOURS.map((j, i) => {
            const oui = x.actifs[i];
            return (
              <Pressable key={j} accessibilityRole="checkbox" accessibilityLabel={majuscule(j)} accessibilityState={{ checked: oui }} aria-checked={oui}
                onPress={() => maj({ actifs: placer(x.actifs, i, !oui) })}
                style={{ flex: 1, minHeight: 52, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', borderColor: oui ? c.action : c.trait, backgroundColor: oui ? c.action : 'transparent' }}>
                <Text maxFontSizeMultiplier={1.4} style={[s.fort, { color: oui ? c.surAction : c.doux }]}>{j[0].toUpperCase()}</Text>
              </Pressable>
            );
          })}
        </View>
        <ChoixModele onChoix={({ debut, fin: f, pause }) => maj({ base: { debut, fin: f, pause } })} />
        <ChampHeure nom="Début" valeur={x.base.debut} onChange={(debut) => maj({ base: { ...x.base, debut } })} />
        <ChampHeure nom="Fin" valeur={x.base.fin} onChange={(f) => maj({ base: { ...x.base, fin: f } })} />
        <ChampPause valeur={x.base.pause} onChange={(pause) => maj({ base: { ...x.base, pause } })} />
        {detail ? null : <Bouton genre="contour" titre="Un jour a d’autres horaires" onPress={() => setDetail(true)} />}
      </Carte>
      {detail ? (
        <Carte>
          <Texte genre="sous">Jour par jour</Texte>
          <Texte genre="doux">Touche un jour pour changer seulement ses horaires.</Texte>
          {JOURS.map((j, i) => {
            if (!x.actifs[i]) return null;
            const h = x.perso[i] ?? x.base;
            const changer = (y: Partial<Saisie>) => maj({ perso: placer(x.perso, i, { ...h, ...y }) });
            return (
              <View key={j} style={{ gap: 12 }}>
                <Lien titre={majuscule(j)} detail={texte(h)} onPress={() => setOuvert(ouvert === i ? null : i)} />
                {ouvert === i ? (
                  <>
                    <ChampHeure nom={`Début du ${j}`} valeur={h.debut} onChange={(debut) => changer({ debut })} />
                    <ChampHeure nom={`Fin du ${j}`} valeur={h.fin} onChange={(f) => changer({ fin: f })} />
                    <ChampPause valeur={h.pause} onChange={(pause) => changer({ pause })} />
                    {x.perso[i] ? <Bouton genre="contour" titre="Remettre comme les autres jours" onPress={() => maj({ perso: placer(x.perso, i, null) })} /> : null}
                  </>
                ) : null}
              </View>
            );
          })}
        </Carte>
      ) : null}
      <Carte>
        <Texte genre="sous">Jusqu’à quand ?</Texte>
        <ChampDate nom="À partir du" valeur={e.depuis} onChange={(y) => onChange({ ...e, depuis: y })}
          aide={depuis && depuis < jour ? 'Les jours déjà passés seront remplis aussi.' : undefined} />
        <Puces nom="Fin du planning" valeur={e.choix} onChange={(choix) => onChange({ ...e, choix })}
          choix={[['semaine', '1 semaine'], ['mois', '1 mois'], ['trimestre', '3 mois'], ['date', 'Une date'], ['aucune', 'Sans fin']]} />
        {e.choix === 'date' ? <ChampDate nom="Dernier jour" valeur={e.date} onChange={(date) => onChange({ ...e, date })} />
          : fin ? <Texte>Jusqu’au {dateCourte(fin)} inclus.</Texte> : e.choix === 'aucune' ? <Texte>Jusqu’à ce que tu l’arrêtes ou que ta mission finisse.</Texte> : null}
      </Carte>
    </>
  );
}
