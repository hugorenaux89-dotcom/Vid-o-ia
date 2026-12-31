# Ravigo, le site

Pompes, tractions, squats, abdos, dips : 10 niveaux par discipline, 50 logos, un grand final. Une page Défis, l'eau, les repas, le sommeil, et 270 cartes.

L'appli s'appelait INCREVABLE. Les clés de mémoire `increvable-1`, `increvable-plus` et `increvable-photos` gardent ce nom : les changer effacerait la progression de tout le monde.

## Le mettre en ligne
Voir `../METTRE-EN-LIGNE.md` (Netlify et Android) et `../MODIFIER-MOI-MEME.md`. À la main : `npm install`, `npm run build`, puis dépose `dist/` chez un hébergeur en `https://`.

## Changer quelque chose
- `src/niveaux.js` : nombre de mouvements, rythme et contenu de chaque niveau.
- `src/plus.js` : échauffements, séances prêtes, défis, grand final.
- `src/poses.js` : les positions du corps. `src/scene.js` : caméras et piste. `src/decor.js` : barre, sol, effets.
- `src/seance.js` : l'écran de séance. `src/app.js` et `src/annexes.js` : les autres écrans.
- `src/donnees90.js` : règles, programmes, phrases, cartes et chances. `src/defi90.js` : le calcul des jours, de la flamme et des paquets.
- `src/repas.js` : onglet Repas (repère de calories, repas, photo lue par Claude via `sample` ; sans lecteur, la personne écrit ce qu'il y a dessus et le téléphone calcule ; jamais de calories avant 18 ans, recettes, courses, eau). `src/aliments.js` : ses données. Photos `nutri.webp` et `ciel/v-*.webp` : Unsplash.
- `src/jour.js`, `src/cartes.js`, `src/fin90.js`, `src/photos.js`, `src/flamme.js` : les écrans du défi.
- `node outils/logos/images90.mjs` : refabrique les images des cases et des cartes.
- `src/son.js` : musiques et bruitages, fabriqués par le code. `public/voix.json` : la voix (`outils/voix-coach.py`, mots dans `outils/voix/mots.json`). Les bruits d'arrivée (« hop », « tic ») viennent de `arrivees()` dans `src/sequence.js` ; le son, la vibration et les essais lisent la même liste.
- Pub « Zéro pompe » : `node outils/pub/captures-app.mjs ecrans`, puis `jour`, `seance 0 124` et `piano 0 285`, `python3 outils/pub/voix-app.py tmp/pub2`, `PUB=app node outils/pub/pub.mjs film sortie.mp4`.
- `src/pas.js` : objectif de pas et pas notés à la main. 5 jours tenus dans la semaine donnent un paquet de cartes.
- `src/carnet.js` : le carnet de salle (séries, kilos, repos, records). `src/muscu.js` : ses exercices et ses séances toutes prêtes.
- `src/ajouter.js` : le bouton « + » de l'accueil.
- `src/plancourse.js` : courir 5 km puis 10 km, 8 semaines, sorties guidées.
- `src/tension.js` : la tension recopiée d'un tensiomètre. Repère montré aux adultes seulement : 135/85 en moyenne à la maison (Assurance maladie, Société française d'hypertension artérielle).
- `src/fiche.js` : médicaments, rendez-vous, vaccins, allergies, qui prévenir. `src/ics.js` : les rappels pour le calendrier du téléphone. Rien ne quitte le téléphone.
- `src/mots.js` : le mot du jour et les trois bonnes choses.
- `src/vitamines.js` : huit vitamines et minéraux par aliment, calculés par `outils/aliments.py` depuis la table USDA SR Legacy (domaine public).
- `src/scan.js` et `src/lirecode.js` : scanner un produit. Éteint par défaut : `"produits": false` dans `site.json`. Allumé, le téléphone envoie le numéro du produit à Open Food Facts (gratuit, sans compte), et rien d'autre. Leur licence ODbL demande de les citer : la fiche du produit le fait.
- `src/accueil.js` : « Ma journée » en barres, montrée dans « Ma santé ». L'application a 6 onglets : Accueil, Sport, Défis, Repas, Santé, Moi (`PARTIES` dans `src/ui.js`). `src/decors.js` : le volcan et les grands nombres.
- `src/forme.js` : note du jour, sommeil, muscles, respirer, cycle. `src/sante.js` : ses calculs, et ceux des courses.
- `src/course.js` : course par GPS. `src/carte.js` : la carte (fond OpenStreetMap, adresse à changer en une ligne ; mention obligatoire). `src/montre.js` : pouls en Bluetooth. `src/fichiers.js` : fichiers GPX, TCX et FIT.
- `src/questions.js` : réponses. `src/phrase.js` : lit « 300 g de skyr et une banane ». `src/offre.js` : la page Ravigo +. `src/abonnement.js` : qui l'a, jusqu'à quand, les photos restantes. `src/plusfonctions.js` : menus, bilan du mois, style. Voir `../PAIEMENT.md`.
- `src/defis.js` : les calculs des défis (mois, boss, France, toi contre toi, défis courts). `src/pagedefis.js` : leurs écrans.
- `src/naissance.js` et `src/age.js` : la date de naissance et l'âge. `src/legal.js` et `src/vieprivee.js` : mentions, conditions, confidentialité.
- `src/marque.js` : le nom, la flamme et la feuille. `src/vues.js` : les images du personnage en action.
- `site.json` : public ou non, serveur, vente, nom de la personne responsable. Aucun secret dedans.
- `serveur/` : le petit serveur de Ravigo +. `noyau.mjs` décide, `netlify/api.mjs` est la porte d'entrée.
- `npm run partage` : refait l'image du lien partagé.
- `src/programme.js` : écrans du programme de 8 semaines. `src/plan.js` : ses règles. `src/mouvements.js` : ses exercices. Images : `node outils/logos/programme.mjs`.

## Vérifier
- `npm run essai` : joue les 50 niveaux et le grand final, puis teste pause, fermeture, hors ligne, rythme et mise en page. Une partie seule : `npm run essai -- calories salle fiche vitam scan plan5 vues20 pompes tractions squats abdos dips simple prog pas debut cas plus ligne maj rythme arrivee pages depart paquets photo fin repas pages90 defisr nais abo`.
- `npm run logique` : vérifie les 90 jours, la glace, la pause et les chances, sans navigateur.
- `node outils/film.mjs sortie.mp4 "X.programme(X.P.pretes()[3])"` : filme une séance avec son vrai son.

- `npm run serveur` : vérifie le petit serveur. `npm run essai-plus` : joue l'achat, l'arrêt, le changement de téléphone et la triche dans un vrai navigateur, avec de faux paiements.
- `npm run contraste` : mesure les textes blancs posés sur les images.

## À savoir
- La progression reste dans le téléphone. La carte demande des images à OpenStreetMap, qui voit le quartier affiché. La sauvegarde se fait dans Réglages.
- Les nombres et conseils doivent être relus par un coach diplômé avant une sortie publique.

## Crédits
Corps 3D : MakeHuman (CC0). Voix de l'appli : Chatterbox Multilingual de Resemble AI (licence MIT, usage commercial permis) ; timbre de « gilles », voix Piper apprise sur des enregistrements LibriVox (CC0), dans `outils/voix/reference.wav`. La vidéo `pub/pub-zero-pompe.mp4` garde une voix ElevenLabs, offre gratuite : usage non commercial, mention « Voix : elevenlabs.io » obligatoire. Police : Inter (OFL). Moteur 3D : three.js (MIT).
