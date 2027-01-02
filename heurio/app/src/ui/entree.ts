import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

const DUREE = 700;
/** Va de 0 à 1 à l'ouverture de l'écran, pour remplir l'anneau et les barres. Immédiat si le téléphone réduit les animations. */
export function useEntree(): number {
  const [t, setT] = useState(0);
  useEffect(() => {
    let image = 0;
    let debut: number | null = null;
    let fini = false;
    const finir = () => { fini = true; cancelAnimationFrame(image); setT(1); };
    const avancer = (x: number) => {
      if (fini) return;
      debut ??= x;
      const p = (x - debut) / DUREE;
      if (p >= 1) return finir();
      setT(1 - (1 - p) ** 3);
      image = requestAnimationFrame(avancer);
    };
    image = requestAnimationFrame(avancer);
    // Filet de sécurité : les vraies valeurs s'affichent même si les images sont suspendues.
    const secours = setTimeout(finir, DUREE + 300);
    AccessibilityInfo.isReduceMotionEnabled().then((r) => { if (r && !fini) finir(); }, () => {});
    return () => { fini = true; cancelAnimationFrame(image); clearTimeout(secours); };
  }, []);
  return t;
}
