#!/bin/sh
# Prépare la version d'essai. Usage : sh essai/preparer.sh DOSSIER (doit être nouveau)
set -eu
cd "$(dirname "$0")/.."
mkdir "$1"
HEURIO_ESSAI=1 npx expo export:embed --platform web --dev false --minify true --entry-file essai/entree.tsx --bundle-output "$1/app.js" --assets-dest "$1"
# Tout tient dans une seule page : l'app et l'icône de retour y sont incluses.
python3 - "$1" <<'PY'
import base64, pathlib, re, sys
d = pathlib.Path(sys.argv[1])
js = (d / 'app.js').read_text()
chemin = 'assets/node_modules/expo-router/assets/react-navigation/elements/'
icone = next((d / chemin).glob('back-icon.*.png'))
js, n = re.subn(r'"/%sback-icon\.[0-9a-f]+\.png"' % re.escape(chemin), '"data:image/png;base64,%s"' % base64.b64encode(icone.read_bytes()).decode(), js)
assert n == 1, 'icône de retour introuvable'
js = re.sub(r'</(script)', r'<\\/\1', js, flags=re.I).replace('<!--', '<\\!--')
page = pathlib.Path('essai/index.html').read_text()
assert page.count('/*APP*/') == 1
(d / 'heurio.html').write_text(page.replace('/*APP*/', js))
PY
