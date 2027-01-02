import { Alert } from 'react-native';

export function avertir(titre: string, message = ''): void {
  Alert.alert(titre, message);
}

export function confirmer(titre: string, message: string, bouton: string): Promise<boolean> {
  return new Promise((ok) => {
    Alert.alert(titre, message, [
      { text: 'Annuler', style: 'cancel', onPress: () => ok(false) },
      { text: bouton, style: 'destructive', onPress: () => ok(true) },
    ], { cancelable: true, onDismiss: () => ok(false) });
  });
}
