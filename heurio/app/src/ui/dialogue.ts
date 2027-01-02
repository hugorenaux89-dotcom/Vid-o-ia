import { Alert, Platform } from 'react-native';

export function avertir(titre: string, message = ''): void {
  if (Platform.OS === 'web') window.alert(`${titre}\n${message}`);
  else Alert.alert(titre, message);
}

export function confirmer(titre: string, message: string, bouton: string): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(`${titre}\n${message}`));
  return new Promise((ok) => {
    Alert.alert(titre, message, [
      { text: 'Annuler', style: 'cancel', onPress: () => ok(false) },
      { text: bouton, style: 'destructive', onPress: () => ok(true) },
    ], { cancelable: true, onDismiss: () => ok(false) });
  });
}
