import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';
import { planifierRappels } from '../appareil/rappel';
import { aujourdhui, type DateJour } from '../calcul/temps';
import type { Conditions, Creneau, Mission } from '../calcul/types';
import { calculerPaie, erreurCreneau, type Paie } from '../calcul/paie';
import { aRemplir } from '../calcul/planning';
import { avertir } from '../ui/dialogue';
import { ouvrirDepot } from './depot';
import { appliquer, type Depot, type Donnees, type Operation, type Reglages } from './modele';

interface Heurio {
  d: Donnees;
  reglages: Reglages;
  /** Mission en cours, s'il y en a une. */
  active: Mission | undefined;
  /** Toutes les missions sans date de fin. */
  actives: Mission[];
  /** Paie d'une mission sur un mois, une semaine ou en entier. `plus` ajoute des heures prévues ou simulées. */
  paieDe(m: Mission, periode?: string, plus?: Creneau[]): Paie;
  jour: DateJour;
  conditionsDe(missionId: string): Conditions[];
  /** Renvoie true si c'est enregistré. */
  ecrire(ops: Operation[]): boolean;
  remplacer(d: Donnees): boolean;
  regler(r: Partial<Reglages>): boolean;
  /** Enregistre un créneau ; renvoie un message si c'est impossible. */
  noter(c: Creneau): string | null;
}

const Contexte = createContext<Heurio | null>(null);
export const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function FournisseurHeurio({ children }: { children: ReactNode }) {
  const [depot] = useState<Depot>(ouvrirDepot);
  const [d, setD] = useState<Donnees>(() => depot.charger());
  const [jour, setJour] = useState(() => aujourdhui());
  const ref = useRef(d);

  const garder = useCallback((action: () => void, suite: () => Donnees) => {
    try {
      action();
    } catch (e) {
      console.warn(e);
      avertir('Ce n’est pas enregistré', 'Le téléphone n’a pas pu écrire les données. Vérifie qu’il reste de la place, puis réessaie.');
      return false;
    }
    ref.current = suite();
    setD(ref.current);
    return true;
  }, []);

  const enPanne = useRef(false);
  /** Ajoute les journées du planning qui sont terminées. */
  const remplir = useCallback(() => {
    if (enPanne.current) return;
    const { creneaux, plannings } = aRemplir(ref.current, aujourdhui(), Math.floor(Date.now() / 60_000), nouvelId);
    if (!creneaux.length && !plannings.length) return;
    const ops: Operation[] = [
      ...creneaux.map((ligne): Operation => ({ action: 'mettre', table: 'creneaux', ligne })),
      ...plannings.map((ligne): Operation => ({ action: 'mettre', table: 'plannings', ligne })),
    ];
    // Après un échec, on attend la prochaine ouverture pour ne pas répéter le message.
    enPanne.current = !garder(() => depot.ecrire(ops), () => appliquer(ref.current, ops));
  }, [depot, garder]);

  useEffect(() => { remplir(); }, [d, jour, remplir]);
  useEffect(() => { planifierRappels(d); }, [d, jour]);
  useEffect(() => {
    const maj = () => { setJour(aujourdhui()); remplir(); };
    const t = setInterval(maj, 30_000);
    const s = AppState.addEventListener('change', (e) => {
      if (e !== 'active') return;
      maj();
      planifierRappels(ref.current);
    });
    return () => { clearInterval(t); s.remove(); };
  }, [remplir]);

  const valeur = useMemo<Heurio>(() => {
    const ecrire = (ops: Operation[]) => garder(() => depot.ecrire(ops), () => appliquer(ref.current, ops));
    const actives = d.missions.filter((m) => !m.fin);
    return {
      d, jour, ecrire, actives,
      paieDe: (m, periode, plus = []) => calculerPaie(m, d.conditions, [...d.creneaux, ...plus], periode, d.extras),
      reglages: d.reglages[0],
      active: actives.find((m) => m.id === d.reglages[0].mission) ?? actives[0],
      conditionsDe: (id) => d.conditions.filter((c) => c.missionId === id),
      remplacer: (n) => garder(() => depot.remplacer(n), () => n),
      regler: (r) => ecrire([{ action: 'mettre', table: 'reglages', ligne: { ...ref.current.reglages[0], ...r } }]),
      noter: (c) => {
        const erreur = erreurCreneau(c, ref.current.creneaux);
        if (erreur) return erreur;
        const ok = ecrire([{ action: 'mettre', table: 'creneaux', ligne: c }, { action: 'oter', table: 'jours', id: c.date }]);
        return ok ? null : 'Ce n’est pas enregistré. Réessaie.';
      },
    };
  }, [d, jour, depot, garder]);
  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

export function useHeurio(): Heurio {
  const v = useContext(Contexte);
  if (!v) throw new Error('FournisseurHeurio manquant');
  return v;
}
