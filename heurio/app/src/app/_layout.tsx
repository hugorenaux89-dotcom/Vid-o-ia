import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FournisseurHeurio, useHeurio } from '../donnees/etat';
import { Verrou } from '../ui/verrou';
import { useTheme } from '../ui/theme';

function Navigation() {
  const { d } = useHeurio();
  const { c, estSombre } = useTheme();
  const base = estSombre ? DarkTheme : DefaultTheme;
  const pret = d.missions.length > 0;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, background: c.fond, card: c.fond, text: c.texte, border: c.trait, primary: c.texte } }}>
      <StatusBar style={estSombre ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShadowVisible: false, headerBackTitle: 'Retour' }}>
        <Stack.Protected guard={pret}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Heurio' }} />
          <Stack.Screen name="jour/[date]" options={{ title: 'Journée' }} />
          <Stack.Screen name="creneau" options={{ title: 'Horaires' }} />
          <Stack.Screen name="missions" options={{ title: 'Mes missions' }} />
          <Stack.Screen name="mission" options={{ title: 'Mission' }} />
          <Stack.Screen name="planning" options={{ title: 'Mon planning' }} />
          <Stack.Screen name="fiche" options={{ title: 'Ma fiche de paie' }} />
          <Stack.Screen name="outils" options={{ title: 'Outils' }} />
          <Stack.Screen name="copier" options={{ title: 'Copier' }} />
          <Stack.Screen name="modeles" options={{ title: 'Modèles d’horaires' }} />
          <Stack.Screen name="simuler" options={{ title: 'Simulateur' }} />
          <Stack.Screen name="extras" options={{ title: 'Primes, frais, acomptes' }} />
          <Stack.Screen name="releve" options={{ title: 'Relevé d’heures' }} />
          <Stack.Screen name="annee" options={{ title: 'Bilan de l’année' }} />
          <Stack.Screen name="comparer" options={{ title: 'Mes missions comparées' }} />
          <Stack.Screen name="agences" options={{ title: 'Carnet d’agences' }} />
          <Stack.Screen name="securite" options={{ title: 'Code' }} />
          <Stack.Screen name="confidentialite" options={{ title: 'Confidentialité' }} />
        </Stack.Protected>
        <Stack.Protected guard={!pret}>
          <Stack.Screen name="accueil" options={{ headerShown: false, title: 'Bienvenue' }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

export default function Racine() {
  return <FournisseurHeurio><Verrou><Navigation /></Verrou></FournisseurHeurio>;
}
