import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../../ui/theme';

const DESSINS = {
  index: 'M12 3a9 9 0 1 0 9 9M8 12l3 3 6-7',
  calendrier: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4',
  paie: 'M17 6.5A7 7 0 1 0 17 17.5M3.5 10.5h9M3.5 13.5h9',
  reglages: 'M4 7h9M17 7h3M15 5v4M4 12h3M11 12h9M9 10v4M4 17h9M17 17h3M15 15v4',
};
const icone = (d: string) => function Icone({ color }: { color: ColorValue }) {
  return <Svg width={26} height={26} viewBox="0 0 24 24"><Path d={d} stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg>;
};

export default function Onglets() {
  const { c } = useTheme();
  const { bottom: bas } = useSafeAreaInsets();
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.texte, tabBarInactiveTintColor: c.doux, tabBarStyle: { backgroundColor: c.carte, borderTopColor: c.trait, height: 60 + bas }, tabBarLabelStyle: { fontSize: 12, lineHeight: 16, fontWeight: '600' } }}>
      <Tabs.Screen name="index" options={{ title: 'Aujourd’hui', tabBarIcon: icone(DESSINS.index) }} />
      <Tabs.Screen name="calendrier" options={{ title: 'Calendrier', tabBarIcon: icone(DESSINS.calendrier) }} />
      <Tabs.Screen name="paie" options={{ title: 'Paie', tabBarIcon: icone(DESSINS.paie) }} />
      <Tabs.Screen name="reglages" options={{ title: 'Réglages', tabBarIcon: icone(DESSINS.reglages) }} />
    </Tabs>
  );
}
