#!/bin/sh
# Prépare la version d'essai. Usage : sh essai/preparer.sh DOSSIER (doit être nouveau)
set -eu
cd "$(dirname "$0")/.."
mkdir "$1"
HEURIO_ESSAI=1 npx expo export:embed --platform web --dev false --minify true --entry-file essai/entree.tsx --bundle-output "$1/app.js" --assets-dest "$1"
cp essai/index.html "$1/"
# La page n'est pas servie à la racine : chemins relatifs. Seule l'icône de retour sert dans l'app.
sed -i 's#"/assets/node_modules#"assets/node_modules#g' "$1/app.js"
find "$1/assets" -type f ! -name 'back-icon*' -delete
