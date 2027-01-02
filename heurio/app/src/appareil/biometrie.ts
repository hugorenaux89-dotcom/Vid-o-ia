import * as Local from 'expo-local-authentication';

export const biometriePossible = async (): Promise<boolean> => (await Local.hasHardwareAsync()) && (await Local.isEnrolledAsync());
export const demanderBiometrie = async (): Promise<boolean> =>
  (await Local.authenticateAsync({ promptMessage: 'Ouvrir Heurio', cancelLabel: 'Utiliser mon code', disableDeviceFallback: true })).success;
