import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { prevuLe } from '../calcul/planning';
import { ajouterJours, aujourdhui, jourSemaine } from '../calcul/temps';
import type { Donnees } from '../donnees/modele';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldPlaySound: false, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true }),
});

export async function demanderAutorisation(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('rappel', { name: 'Rappel quotidien', importance: Notifications.AndroidImportance.DEFAULT });
  }
  return (await Notifications.requestPermissionsAsync()).granted;
}

let file: Promise<void> = Promise.resolve();
let demande = 0;

/** Programme les 30 prochains jours, en sautant ceux déjà remplis ou prévus au planning. À rappeler à chaque changement. */
export function planifierRappels(d: Donnees): Promise<void> {
  const numero = ++demande;
  file = file.then(async () => {
    if (numero !== demande) return; // un changement plus récent suit
    await Notifications.cancelAllScheduledNotificationsAsync();
    const r = d.reglages[0];
    if (!r.rappelActif || !d.missions.some((m) => !m.fin) || !(await Notifications.getPermissionsAsync()).granted) return;
    const remplis = new Set([...d.creneaux.map((c) => c.date), ...d.jours.map((j) => j.id)]);
    for (let i = 0; i < 30 && numero === demande; i++) {
      const jour = ajouterJours(aujourdhui(), i);
      if (remplis.has(jour) || prevuLe(d, jour) || r.rappelJours[jourSemaine(jour)] !== '1') continue;
      const [a, m, j] = jour.split('-').map(Number);
      const date = new Date(a, m - 1, j, Math.floor(r.rappelHeure / 60), r.rappelHeure % 60);
      if (date.getTime() <= Date.now()) continue;
      await Notifications.scheduleNotificationAsync({
        content: { title: 'Tes heures du jour', body: 'Note-les maintenant, ça prend 10 secondes.' },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: 'rappel' },
      });
    }
  }).catch((e) => console.warn('Rappels non programmés', e));
  return file;
}
