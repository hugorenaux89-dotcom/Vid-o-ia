# Heurio

Application iPhone et Android pour les intérimaires : noter ses heures, voir ses heures sup et sa paie brute estimée.

## Lancer

```
npm install
npx expo start       # puis scanner le QR code avec l'app Expo Go
npx expo start --web # aperçu dans un navigateur
```

## Vérifier

```
npm test
npm run types
```

## Version d'essai par lien

`sh essai/preparer.sh DOSSIER` crée une page web autonome (navigation et enregistrement adaptés). Le dossier ne doit pas exister.

## Organisation

- `src/calcul` : calculs d'heures et de paie, sans interface.
- `src/donnees` : enregistrement (SQLite sur téléphone), sauvegarde et restauration.
- `src/appareil` : rappels et fichiers.
- `src/ui` et `src/app` : composants et écrans.

Les heures suivent le fuseau de la France métropolitaine, changements d'heure compris.
