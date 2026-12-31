# INCREVABLE, le site

Pompes, tractions, squats, abdos, dips : 10 niveaux par discipline, 50 logos, un grand final. Et un défi sans fin (ou de 30 à 90 jours), avec règles, flamme et 270 cartes.

## Le mettre en ligne
Voir `../METTRE-EN-LIGNE.md` (Netlify et Android) et `../MODIFIER-MOI-MEME.md`. À la main : `npm install`, `npm run build`, puis dépose `dist/` chez un hébergeur en `https://`.

## Changer quelque chose
- `src/niveaux.js` : nombre de mouvements, rythme et contenu de chaque niveau.
- `src/plus.js` : échauffements, séances prêtes, défis, grand final.
- `src/poses.js` : les positions du corps. `src/scene.js` : caméras et piste. `src/decor.js` : barre, sol, effets.
- `src/seance.js` : l'écran de séance. `src/app.js` et `src/annexes.js` : les autres écrans.
- `src/donnees90.js` : règles, programmes, phrases, cartes et chances. `src/defi90.js` : le calcul des jours, de la flamme et des paquets.
- `src/repas.js` : onglet Repas (repère de calories, repas, photo lue par Claude via `sample`, recettes, courses, eau). `src/aliments.js` : ses données. Photo `nutri.webp` : Unsplash.
- `src/jour.js`, `src/cartes.js`, `src/fin90.js`, `src/photos.js`, `src/flamme.js` : les écrans du défi.
- `node outils/logos/images90.mjs` : refabrique les images des cases et des cartes.
- `src/son.js` : musiques et bruitages, fabriqués par le code. `public/voix.json` : la voix (`outils/voix-coach.py`, mots dans `outils/voix/mots.json`). Les bruits d'arrivée (« hop », « tic ») viennent de `arrivees()` dans `src/sequence.js` ; le son, la vibration et les essais lisent la même liste.
- Pub « Zéro pompe » : `node outils/pub/captures-app.mjs ecrans`, puis `jour`, `seance 0 124` et `piano 0 285`, `python3 outils/pub/voix-app.py tmp/pub2`, `PUB=app node outils/pub/pub.mjs film sortie.mp4`.
- `src/pas.js` : objectif de pas et pas notés à la main.
- `src/accueil.js` : « Ma journée » en barres, montrée dans « Ma santé ». L'application a 4 onglets : Accueil, Exercices, Repas, Moi (`PARTIES` dans `src/ui.js`). `src/decors.js` : le volcan et les grands nombres.
- `src/forme.js` : note du jour, sommeil, muscles, respirer, cycle. `src/sante.js` : ses calculs, et ceux des courses.
- `src/course.js` : course par GPS. `src/carte.js` : la carte (fond OpenStreetMap, adresse à changer en une ligne ; mention obligatoire). `src/montre.js` : pouls en Bluetooth. `src/fichiers.js` : fichiers GPX, TCX et FIT.
- `src/questions.js` : réponses. `src/phrase.js` : lit « 300 g de skyr et une banane ». `src/offre.js` : INCREVABLE +, pas ouvert (voir `../PAIEMENT.md`).
- `src/programme.js` : écrans du programme de 8 semaines. `src/plan.js` : ses règles. `src/mouvements.js` : ses exercices. Images : `node outils/logos/programme.mjs`.

## Vérifier
- `npm run essai` : joue les 50 niveaux et le grand final, puis teste pause, fermeture, hors ligne, rythme et mise en page. Une partie seule : `npm run essai -- pompes tractions squats abdos dips simple prog pas debut cas plus ligne maj rythme arrivee pages depart paquets photo fin repas pages90`.
- `npm run logique` : vérifie les 90 jours, la glace, la pause et les chances, sans navigateur.
- `node outils/film.mjs sortie.mp4 "X.programme(X.P.pretes()[3])"` : filme une séance avec son vrai son.

## À savoir
- La progression reste dans le téléphone. La carte demande des images à OpenStreetMap, qui voit le quartier affiché. La sauvegarde se fait dans Réglages.
- Les nombres et conseils doivent être relus par un coach diplômé avant une sortie publique.

## Crédits
Corps 3D : MakeHuman (CC0). Voix de l'appli : Chatterbox Multilingual de Resemble AI (licence MIT, usage commercial permis) ; timbre de « gilles », voix Piper apprise sur des enregistrements LibriVox (CC0), dans `outils/voix/reference.wav`. La vidéo `pub/pub-zero-pompe.mp4` garde une voix ElevenLabs, offre gratuite : usage non commercial, mention « Voix : elevenlabs.io » obligatoire. Police : Inter (OFL). Moteur 3D : three.js (MIT).
