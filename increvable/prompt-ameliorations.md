# Prompt : améliorer le site INCREVABLE

Améliore le site INCREVABLE qui existe déjà dans `increvable/site/`. Ne repars pas de zéro. Lis d'abord `LISEZMOI.md`, `src/niveaux.js` et les images de `captures/`, puis fais tout ce qui suit, dans l'ordre des étapes. Ne t'arrête pas pour me poser des questions : si un détail manque, choisis le plus simple et dis-le-moi à la fin.

## 1. Ce qui ne doit pas changer

- Le nom INCREVABLE et la phrase « Tiens le tempo. Deviens increvable. »
- Les 10 niveaux, dans cet ordre : Débutant, Motivé, Régulier, Solide, Costaud, Athlète, Guerrier, Machine, Titan, Increvable.
- Le nombre de pompes de chaque épreuve : 5, 8, 12, 16, 20, 30, 40, 50, 70, 100.
- Les 9 mouvements : Bas, Tiens en haut, Tiens en bas, Gauche, Droite, Large, Serrée, Lente, Claque.
- Une vraie fin après le niveau 10. Pas de niveau 11.
- Les logos des niveaux : même athlète, même pose, mêmes matières.
- Le style : fond noir, or et orange, texte blanc, grosses lettres penchées, tutoiement.
- Le corps de l'athlète et surtout ses **bras** : naturels, bien droits aux coudes et aux poignets. Ne les déforme jamais.
- Pas de compte, pas de publicité, rien n'est envoyé sur internet.
- **La progression déjà gardée dans le téléphone.** Quelqu'un qui a commencé avant la mise à jour retrouve son niveau, ses logos et son total.
- Rien n'est copié d'une autre appli ou d'un compte Instagram : ni image, ni musique, ni voix.

## 2. Étape 1 : l'entraînement

### Le bouton « Démarrer »
- Sur la page d'un niveau, il est visible tout de suite, sans descendre, même sur un petit téléphone (320 x 568).
- Le logo devient plus petit si besoin. Le bouton reste collé en bas de l'écran, au-dessus du menu.
- Le bouton dit ce qui va se passer, par exemple : « Démarrer : 3 séries de 6 ».

### Des séries avec du repos
Aujourd'hui, un entraînement est une seule petite série. Remplace-le par plusieurs séries :

| Niveau | Entraînements (séries x pompes) | Épreuve |
|---|---|---|
| 1 Débutant | 3x2, 3x3, 3x4 | 5 |
| 2 Motivé | 3x4, 3x5, 3x6 | 8 |
| 3 Régulier | 3x6, 3x7, 3x9 | 12 |
| 4 Solide | 3x8, 3x10, 3x12 | 16 |
| 5 Costaud | 3x10, 3x12, 3x15 | 20 |
| 6 Athlète | 3x12, 3x16, 3x20 | 30 |
| 7 Guerrier | 3x16, 3x20, 3x24, 2x32 | 40 |
| 8 Machine | 4x16, 3x22, 3x27, 2x34, 2x40 | 50 |
| 9 Titan | 4x20, 4x24, 3x32, 3x38, 2x48, 2x56 | 70 |
| 10 Increvable | 4x25, 4x30, 3x38, 3x45, 3x50, 2x60, 2x70, 2x80 | 100 |

- Ces nombres sont un point de départ. Range-les dans `src/niveaux.js` pour qu'on puisse les changer facilement.
- Repos entre les séries : 45 secondes aux niveaux 1 à 3, 60 secondes aux niveaux 4 à 6, 90 secondes aux niveaux 7 et 8, 120 secondes aux niveaux 9 et 10.
- Écran de repos : gros décompte, « Respire », ce qui arrive ensuite, un bouton « + 15 s » et un bouton « Je suis prêt ».
- L'épreuve reste une seule série, sans repos.
- Le compteur montre la série et les pompes : « Série 2 sur 3 ».
- À la fin, on demande une seule fois combien de pompes ont été faites en tout. Le record compte la meilleure série, pas le total de la séance.
- Si quelqu'un avait déjà fini les 3 entraînements d'un niveau 7 à 10, son épreuve reste ouverte.

### L'échauffement guidé
- 2 minutes avant la séance : poignets, épaules, coudes, planche, puis 3 pompes lentes ou sur les genoux.
- Un dessin animé simple et un décompte pour chaque mouvement. Bouton « Passer » toujours visible.
- Proposé une seule fois par jour.

### Le mode plus lent
- Avant de démarrer, trois choix : « Lent » (25 % plus lent), « Normal », « Rapide » (10 % plus rapide).
- L'épreuve se passe en Normal ou en Rapide pour gagner le logo. En Lent, on s'entraîne et le logo n'est pas donné. Dis-le clairement avant de démarrer.
- Le choix est gardé pour la fois suivante.

### Les pompes sur les genoux
- Un choix « Sur les genoux », disponible du niveau 1 au niveau 6.
- Ces pompes comptent dans le total. Aux niveaux 1 et 2, elles suffisent pour gagner le logo. Du niveau 3 au niveau 6, l'épreuve se passe sur les pieds.
- Pas de pompes claquées sur les genoux.

### L'aide quand on rate
- Garde la phrase « Pas encore. Reviens plus fort. »
- Ajoute en dessous ce qu'il manquait, par exemple « Il t'a manqué 6 pompes », et un gros bouton « Séance pour y arriver ».
- Cette séance est calculée avec le nombre réussi : 4 séries à 60 % de ce nombre, avec du repos.
- Après deux échecs de suite sur la même épreuve, conseille un jour de repos.
- On ne perd jamais de niveau ni de logo.

### Le programme de la semaine
- Un petit bloc en haut du parcours : « Aujourd'hui : entraînement 2 » ou « Aujourd'hui : repos ».
- 3 jours d'entraînement par semaine, jamais deux épreuves à la suite sans un jour de repos.
- On peut choisir ses jours. On peut toujours s'entraîner un jour de repos si on veut.
- Un jour de repos prévu ne casse pas les jours d'affilée.
- Un bouton « Ajouter à mon calendrier » pour avoir les rappels, sans compte.

## 3. Étape 2 : le look de la séance

C'est l'écran le plus important. Quelqu'un qui le filme doit avoir une belle vidéo.

### L'athlète évolue comme les logos
Même corps, mais sa matière change à chaque niveau :
1. Débutant : pierre brute
2. Motivé : terre cuite avec des braises dans les fissures
3. Régulier : fer sombre
4. Solide : acier bleuté
5. Costaud : cuivre
6. Athlète : bronze doré
7. Guerrier : chrome avec lumière rouge
8. Machine : noir et or
9. Titan : roche noire et lave
10. Increvable : or pur

Reprends les matières déjà faites dans `logos-niveaux/source/`. Les muscles qui travaillent s'allument quand l'athlète descend. Il reste bien visible sur le fond à tous les niveaux.

### Une ambiance par niveau
- La couleur de fond, la piste, les lumières et les particules suivent la couleur du niveau.
- Exemples : poussière pour Débutant, braises pour Motivé, bleu froid pour Solide, rouge pour Guerrier, lave pour Titan, pluie d'or pour Increvable.
- Le texte reste blanc et facile à lire à 1 mètre.

### Un athlète plus grand
- Il remplit la largeur de l'écran, sans jamais couper les mains ni la tête, même quand il saute.
- Réduis le vide noir au-dessus de lui quand il est en bas.
- Ajoute un sol avec un léger reflet et une ombre sous les mains.

### Les effets
- Quand une barre touche la case : étincelles, lueur et petite onde au sol.
- Pompe claquée : éclair au moment du claquement, puis poussière et légère secousse quand les mains touchent le sol.
- Tenir en bas ou en haut : la barre se vide et la lumière monte peu à peu.
- Les 5 dernières pompes : l'image devient plus intense.
- La piste brille plus et les barres laissent une traînée.
- Si le téléphone a du mal, enlève d'abord les effets, jamais le rythme. Si le téléphone demande moins d'animations, enlève secousses et flashs.

### La voix
- Elle dit le mouvement juste avant qu'il arrive : « Gauche », « Droite », « Tiens », « Claque ».
- Elle encourage un peu, pas tout le temps : « Encore cinq », « Dernière », « Respire », « C'est fait ».
- Voix française, grave, calme et motivante. Pas la voix d'une personne connue. Les sons sont préparés à l'avance et marchent sans internet.
- La musique baisse un peu quand elle parle. La voix ne cache jamais l'impact du rythme.
- Un bouton dans les réglages pour la couper, avec son volume.

### Les musiques
- 3 ambiances faites pour le site, sans droits d'auteur : « Sombre », « Combat », « Électrique ».
- On peut les écouter avant de choisir. Elles suivent toutes le même rythme de pompes.

## 4. Étape 3 : le look des autres écrans

- **Ton point de départ, Tu as fait combien de pompes ?, Pas encore :** ils sont trop vides. Ajoute l'athlète en grand derrière. Il est prêt au départ, fier quand c'est réussi, fatigué mais pas ridicule quand c'est raté.
- **Le parcours :** transforme la liste en montagne qu'on grimpe. Débutant en bas dans la nuit, Increvable au sommet dans la lumière dorée. Un chemin relie les logos. Le niveau actuel brille. Les niveaux fermés restent sombres avec un cadenas. Quand on gagne, le chemin s'allume jusqu'au niveau suivant.
- **Les logos 1 à 5 :** en petit, ils sont trop sombres et se ressemblent. Éclaircis-les et renforce leur contour. On doit les reconnaître à 48 pixels. Garde les versions actuelles à côté.
- **Le profil :** une salle des trophées. Les logos gagnés sont grands, sur des socles éclairés. On touche un trophée pour le voir en grand avec sa date. Les logos pas encore gagnés sont des silhouettes.
- **Les passages entre les écrans :** un glissement court, moins de 0,3 seconde. Le logo touché dans le parcours grandit pour devenir celui de la page du niveau.
- **Les icônes du menu :** redessine-les dans le même style que l'appli. Celle de « Mouvements » montre clairement quelqu'un en position de pompe.
- **La page Mouvements :** ajoute un bouton « De face » / « De côté ». De côté, on voit le dos bien droit et jusqu'où descendre. Vérifie que les jambes et les pieds sont propres dans cette vue.

## 5. Étape 4 : la motivation

- **Graphique des progrès :** pompes par semaine et meilleure série, simple à lire sur un petit écran. Les anciennes séances n'ont pas été notées en détail : commence à partir de la mise à jour et n'invente aucun chiffre.
- **Petits badges :** 100, 500 et 1 000 pompes ; 3, 7 et 30 jours d'affilée ; première claquée ; premier échauffement complet ; épreuve réussie après un échec ; les 10 logos gagnés. Ils sont plus petits et plus simples que les logos des niveaux, pour ne pas leur voler la vedette.
- **Vidéo à partager :** après une épreuve réussie, une vidéo verticale de 8 à 10 secondes (1080 x 1920) avec l'athlète, les barres, le logo gagné, le nombre de pompes et le nom INCREVABLE. Faite dans le téléphone. Si le téléphone ne peut pas, propose l'image comme aujourd'hui.

## 6. Étape 5 : prêt à être lancé

- Prépare un dossier final à mettre chez un hébergeur, avec une explication pas à pas pour quelqu'un qui n'y connaît rien. Compare 2 ou 3 hébergeurs gratuits, avec leurs liens. **Ne crée aucun compte et ne mets rien en public sans mon accord.**
- Une fois en ligne, on doit pouvoir l'installer sur l'écran d'accueil et l'utiliser sans internet.
- Mets tous les textes au même endroit, pour pouvoir ajouter l'anglais plus tard.
- Écris une petite page « Confidentialité » simple et vraie : rien n'est envoyé, tout reste dans le téléphone.

## 7. Pas maintenant

Ne fais pas ces choses. Prépare seulement une courte note qui dit comment on pourrait les faire, ce que ça coûte et ce qui est difficile :
- la version en anglais ;
- la sauvegarde automatique avec un compte ;
- le comptage des pompes avec la caméra ;
- les défis entre amis et le classement.

## 8. Les règles à respecter

- L'appli reste **simple**. Un seul gros bouton principal par écran. Si une nouveauté complique un écran, range-la dans les réglages.
- Phrases courtes, mots faciles, aucun mot anglais inutile.
- Pause et Arrêter toujours visibles pendant la séance.
- Son, voix, barre et athlète parfaitement ensemble : moins de 20 millièmes de seconde d'écart entre eux dans les mesures.
- Animation fluide : vise 60 images par seconde, jamais sous 30 sur un téléphone moyen.
- Le site complet pèse moins de 12 Mo, et la première page s'affiche vite.
- Garde les conseils de sécurité avant la première séance. L'appli ne pousse jamais à continuer malgré une douleur.
- Le choix « Sans pompes claquées » marche partout.

## 9. Les vérifications

Fais-les toi-même après chaque étape et corrige jusqu'à ce que tout soit bon :
- jouer tout le parcours, du niveau 1 à la fin, avec les nouvelles séries ;
- reprendre une ancienne progression à plusieurs endroits : au début, au niveau 7 avec 3 entraînements faits, et parcours terminé ;
- rater une épreuve, suivre la séance d'aide, puis réussir ;
- mettre en pause pendant une série, pendant le repos et pendant l'échauffement ;
- fermer l'appli en pleine séance et revenir le lendemain ;
- tester sans internet, sans son, sans 3D et avec moins d'animations ;
- mesurer le rythme dans les 10 niveaux et aux 3 vitesses ;
- prendre une photo de chaque écran sur petit téléphone, iPhone et Android, puis **les regarder vraiment** : texte coupé, bras bizarres, mains coupées, écran vide, couleurs illisibles ;
- comparer la séance avant et après, côte à côte, pour les niveaux 1, 4, 7, 9 et 10.

Dis-moi honnêtement ce que tu n'as pas pu vérifier, surtout sur un vrai téléphone.

## 10. Ce que tu me donnes

1. Le lien du site mis à jour, le même qu'avant.
2. Une image avec les écrans avant et après.
3. Une courte vidéo de la séance aux niveaux 1, 7 et 10.
4. Une explication courte, en français simple : ce qui a changé, ce qui reste à faire, et les choix que tu as faits.

Enregistre ton travail après chaque étape, pour qu'on puisse revenir en arrière.
