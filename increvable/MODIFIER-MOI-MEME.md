# Modifier Ravigo toi-même, sans payer

1. Ouvre le fichier sur GitHub, dans la branche `main`.
2. Touche le crayon.
3. Change **seulement** le texte ou le nombre.
4. Touche **Commit changes**. Si Netlify est relié, le site se met à jour en quelques minutes.

## Où sont les choses
| Je veux changer | Fichier | Exemple |
|---|---|---|
| Le nom ou la phrase d'un niveau | [niveaux.js](site/src/niveaux.js) | `phrase: 'Tu ne recules plus.'` |
| Le nombre de répétitions | [niveaux.js](site/src/niveaux.js) | `but: 8` devient `but: 10` |
| La vitesse | [niveaux.js](site/src/niveaux.js) | `tempo: 3.0` : secondes entre deux. Plus petit = plus rapide |
| La phrase du jour | [donnees90.js](site/src/donnees90.js) | après `PHRASES`, séparées par une barre droite |
| Les recettes et aliments | [aliments.js](site/src/aliments.js) | |
| Les couleurs des ronds | [themes.js](site/src/themes.js) | `COULEUR` : sport, eau, repas, nuit |
| Le défi de chaque mois | [defis.js](site/src/defis.js) | après `MOIS` : doux, normal, dur |
| Le nom et le logo | [marque.js](site/src/marque.js) | |
| Le nom et l'e-mail de la personne responsable | [site.json](site/site.json) | `editeur` |

## Trois règles
- Garde les `'`, les virgules et les accolades autour. Pour une apostrophe dans une phrase, utilise `’` et pas `'`.
- Change une seule chose à la fois.
- Ne mets jamais un mot de passe ou une clé dans ces fichiers : tout le monde peut les lire.

## Ça ne marche plus ?
- Erreur de code : le site garde l'ancienne version.
- Le site est en ligne mais bizarre : dans Netlify, **Deploys**, ouvre l'ancienne version, puis **Publish deploy**.

## Pour un changement plus dur
Colle le fichier dans Claude (offre gratuite) et écris : « Voici un fichier de mon appli. Change seulement ceci : … Redonne-moi le fichier entier. »
La voix ne change pas quand tu changes un texte : les mots parlés sont déjà enregistrés.
