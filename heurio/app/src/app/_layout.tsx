import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FournisseurHeurio, useHeurio } from '../donnees/etat';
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
  return <FournisseurHeurio><Navigation /></FournisseurHeurio>;
}
