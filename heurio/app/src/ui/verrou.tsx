import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { demanderBiometrie } from '../appareil/biometrie';
import { useHeurio } from '../donnees/etat';
import { donneesVides } from '../donnees/modele';
import { Bouton, Champ, Ecran, Erreur, Texte } from './composants';
import { confirmer } from './dialogue';
import { useTheme } from './theme';

/** Cache l'app tant que le code n'est pas donné, à l'ouverture et à chaque retour. */
export function Verrou({ children }: { children: ReactNode }) {
  const { reglages, remplacer } = useHeurio();
  const { c } = useTheme();
  const [ferme, setFerme] = useState(() => !!reglages.code);
  const [saisie, setSaisie] = useState('');
  const [essais, setEssais] = useState(0);
  const [attente, setAttente] = useState(false);
  const demande = useRef(false);
  const protege = !!reglages.code;
  const verrouille = ferme && protege;

  const visage = useCallback(async () => {
    if (demande.current) return;
    demande.current = true;
    if (await demanderBiometrie().catch(() => false)) setFerme(false);
    demande.current = false;
  }, []);
  useEffect(() => { if (verrouille && reglages.biometrie) visage(); }, [verrouille, reglages.biometrie, visage]);
  useEffect(() => {
    const a = AppState.addEventListener('change', (e) => { if (e === 'background' && protege) { setSaisie(''); setFerme(true); } });
    return () => a.remove();
  }, [protege]);
  useEffect(() => {
    if (!attente) return;
    const t = setTimeout(() => { setAttente(false); setEssais(0); }, 30_000);
    return () => clearTimeout(t);
  }, [attente]);

  const taper = (t: string) => {
    const code = t.replace(/\D/g, '').slice(0, 4);
    setSaisie(code);
    if (code.length < 4 || attente) return;
    setSaisie('');
    if (code === reglages.code) { setEssais(0); setFerme(false); return; }
    setEssais(essais + 1);
    if (essais + 1 >= 5) setAttente(true);
  };
  const oublie = async () => {
    if (await confirmer('Code oublié ?', 'Pour protéger tes heures, la seule solution est de tout effacer et de recommencer.', 'Tout effacer')) remplacer(donneesVides());
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, display: verrouille ? 'none' : 'flex' }}>{children}</View>
      {verrouille ? (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: c.fond }]}>
          <Ecran haut>
            <Texte genre="titre">Heurio est verrouillée</Texte>
            <Champ nom="Ton code à 4 chiffres" valeur={saisie} onChange={taper} clavier="number-pad" max={4} exemple="••••" secret />
            <Erreur>{attente ? 'Trop d’essais. Attends 30 secondes.' : essais ? 'Ce n’est pas le bon code.' : null}</Erreur>
            {reglages.biometrie ? <Bouton titre="Utiliser mon visage ou mon empreinte" onPress={visage} /> : null}
            <Bouton genre="contour" titre="Code oublié" onPress={oublie} />
          </Ecran>
        </View>
      ) : null}
    </View>
  );
}
