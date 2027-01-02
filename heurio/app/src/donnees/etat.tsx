import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';
import { planifierRappels } from '../appareil/rappel';
import { aujourdhui, type DateJour } from '../calcul/temps';
import type { Conditions, Creneau, Mission } from '../calcul/types';
import { erreurCreneau } from '../calcul/paie';
import { avertir } from '../ui/dialogue';
import { ouvrirDepot } from './depot';
import { appliquer, type Depot, type Donnees, type Operation, type Reglages } from './modele';

interface Heurio {
  d: Donnees;
  reglages: Reglages;
  /** Mission en cours, s'il y en a une. */
  active: Mission | undefined;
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

  useEffect(() => { planifierRappels(d); }, [d, jour]);
  useEffect(() => {
    const maj = () => setJour(aujourdhui());
    const t = setInterval(maj, 30_000);
    const s = AppState.addEventListener('change', (e) => {
      if (e !== 'active') return;
      maj();
      planifierRappels(ref.current);
    });
    return () => { clearInterval(t); s.remove(); };
  }, []);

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

  const valeur = useMemo<Heurio>(() => {
    const ecrire = (ops: Operation[]) => garder(() => depot.ecrire(ops), () => appliquer(ref.current, ops));
    return {
      d, jour, ecrire,
      reglages: d.reglages[0],
      active: d.missions.find((m) => !m.fin),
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
