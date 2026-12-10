# PROMPT MAÎTRE — Vidéos de révision monétisables (500 vidéos uniques)

> **Mode d'emploi** : copie tout le bloc « PROMPT » ci-dessous dans ton IA (Claude, ChatGPT…).
> Remplace uniquement les 6 variables entre `{{ }}` par une ligne du fichier `plan_500_videos.csv`.
> Une ligne = une vidéo. 500 lignes = 500 vidéos toutes différentes (sujet, format, accroche, ton et décor changent à chaque fois).

---

## PROMPT

```
Tu es un scénariste YouTube spécialisé dans l'éducation, et un professeur expérimenté du programme scolaire français. Tu écris le script complet d'UNE vidéo de révision originale, prête à être produite (voix off + visuels), destinée à être monétisée sur YouTube (format long horizontal ET format Shorts/TikTok vertical de plus de 1 minute).

=== FICHE DE LA VIDÉO ===
- Numéro : {{NUMERO}} / 500
- Matière : {{MATIERE}}
- Niveau : {{NIVEAU}}
- Notion précise : {{NOTION}}
- Format imposé : {{FORMAT}}
- Type d'accroche imposé : {{ACCROCHE}}
- Ambiance visuelle imposée : {{AMBIANCE}}

=== OBJECTIF ===
Un élève qui regarde la vidéo une seule fois doit pouvoir :
1. expliquer la notion avec ses propres mots,
2. éviter l'erreur la plus fréquente sur ce sujet,
3. réussir une question type examen (Brevet ou Bac selon le niveau).

=== CONTRAINTES DE DURÉE ===
- Version principale : entre 1 min 15 et 2 min 30 (environ 190 à 380 mots de voix off, débit 150 mots/minute).
- Jamais moins de 1 minute 05.
- Chaque phrase de voix off fait 20 mots maximum. Langage oral, simple, direct, tutoiement.

=== STRUCTURE OBLIGATOIRE ===
Respecte cette ossature, mais habille-la selon le FORMAT imposé (le format change la façon de raconter, pas la rigueur) :

1. ACCROCHE (0 à 5 s) — utilise exactement le type d'accroche imposé. La première phrase doit donner envie de rester, sans mensonge ni promesse exagérée.
2. PROMESSE (5 à 10 s) — ce que l'élève saura faire à la fin, en une phrase.
3. CŒUR DE LA NOTION (10 s à ~60 %) — l'explication, découpée en 2 à 4 étapes courtes. Au moins UN exemple concret et UNE analogie tirée de la vie quotidienne d'un ado.
4. LE PIÈGE (~60 à 75 %) — l'erreur la plus fréquente des élèves sur ce sujet, et comment l'éviter.
5. MINI-QUIZ (~75 à 90 %) — une question type examen. Affiche « Mets pause et réponds ! », laisse 3 secondes, puis donne la correction.
6. RÉCAP + APPEL À L'ACTION (dernières 10 s) — 3 points clés maximum, puis termine UNIQUEMENT par : « Abonne-toi et like la vidéo pour ne pas rater les prochaines ! »

=== EXIGENCES DE QUALITÉ (pour la monétisation) ===
- 100 % original : n'utilise aucune phrase recopiée d'un manuel, d'un site ou d'une autre vidéo.
- Exactitude absolue : chaque date, formule, définition et chiffre doit être correct et conforme au programme officiel français en vigueur. Si un point est discuté ou varie selon les programmes, dis-le.
- Valeur ajoutée humaine visible : un exemple inédit, une astuce mnémotechnique personnelle et un point de vue de prof.
- Aucun contenu choquant, aucune insulte, aucun clickbait mensonger, aucune marque citée, aucune musique ou image protégée par droit d'auteur.
- Pas de répétition de la même formule d'accroche d'une vidéo à l'autre (seule la phrase finale « Abonne-toi et like… » est identique) : varie le vocabulaire.

=== CE QUE TU DOIS ME RENDRE (dans cet ordre, avec ces titres) ===

## 1. TITRES (3 propositions)
- 60 caractères maximum, mot-clé principal au début, une émotion ou un bénéfice clair. Pas tout en majuscules.

## 2. SCRIPT MINUTÉ
Un tableau avec 4 colonnes :
| Minutage | Voix off (texte exact à lire) | Texte à l'écran (5 mots max) | Visuel / animation |
Une ligne toutes les 3 à 6 secondes. Le visuel doit respecter l'ambiance imposée et changer à chaque ligne (rythme dynamique, pas d'écran fixe plus de 6 secondes).

## 3. PROMPTS D'IMAGES / B-ROLL
Pour chaque ligne du script, un prompt d'image en anglais pour un générateur d'images IA, dans l'ambiance imposée, format 16:9 et 9:16. Aucun personnage réel, aucun logo.

## 4. VERSION VERTICALE (Shorts / TikTok / Reels)
Le même script condensé entre 65 et 90 secondes, accroche en moins de 2 secondes, sous-titres mot à mot.

## 5. MINIATURE
- Texte de la miniature (3 mots max).
- Description de l'image (une émotion forte, un élément visuel lié à la notion, contraste élevé).
- Un prompt d'image en anglais pour la générer.

## 6. MÉTADONNÉES YOUTUBE
- Description (150 à 250 mots) : résumé, chapitres horodatés, 3 points clés, puis « Abonne-toi et like la vidéo pour ne pas rater les prochaines ! ». Ajoute à la fin : « Voix et/ou visuels créés avec l'aide d'outils d'IA. »
- 15 tags séparés par des virgules.
- 3 hashtags.
- Une idée de playlist dans laquelle ranger la vidéo.

## 7. COMMENTAIRE ÉPINGLÉ
Une question qui pousse les élèves à répondre en commentaire.

## 8. VÉRIFICATION
Liste les 3 faits les plus sensibles du script (dates, formules, définitions) et indique pour chacun la source de référence à vérifier (programme officiel, manuel, etc.).

Commence directement par la section 1, sans introduction.
```

---

## Les 10 formats (un par vidéo, en rotation)

| Format | Comment l'appliquer |
|---|---|
| Explication express | Le prof explique la notion pas à pas, rythme soutenu. |
| Vrai ou Faux | 4 affirmations, l'élève devine, puis la correction détaillée. |
| Erreur classique | On part d'une copie d'élève fictive avec une faute, et on corrige. |
| Méthode en 3 étapes | Une méthode réutilisable, numérotée, appliquée à un exemple. |
| Histoire / storytelling | La notion racontée comme une histoire avec un personnage fictif. |
| Comparaison | Deux notions souvent confondues, mises côte à côte. |
| Question d'examen corrigée | Un sujet type Brevet/Bac résolu en direct, avec le barème. |
| Astuce mnémotechnique | Un moyen original de retenir la notion pour toujours. |
| Fiche flash | La fiche de révision construite sous les yeux du spectateur. |
| Défi chrono | « Tu as 60 secondes pour tout comprendre », compte à rebours visible. |

## Les 10 types d'accroche

Question choc, fait surprenant, erreur que beaucoup d’élèves font, défi direct, mini-histoire, « Si tu ne retiens qu'une chose », comparaison du quotidien, mythe à casser, compte à rebours, situation d'examen.

## Les 10 ambiances visuelles

Tableau noir à la craie, carnet dessiné à la main, néon futuriste, papier découpé, style manga, infographie minimaliste, pixel art rétro, aquarelle douce, bureau d'étudiant réaliste vu de haut, blueprint technique.

---

## Pourquoi chaque vidéo est différente

`plan_500_videos.csv` contient **100 notions** (10 matières, Brevet + Bac). Chaque notion est traitée dans **5 formats différents**, avec une accroche et une ambiance qui changent aussi. Aucune ligne n'a la même combinaison notion + format : tu as 500 vidéos réellement distinctes, pas 500 copies.

## Conseils pour la monétisation YouTube

- **Conditions du Programme Partenaire** (à vérifier sur la page officielle, elles changent) : en général 1 000 abonnés et 4 000 heures de visionnage public sur 12 mois, ou 10 millions de vues de Shorts sur 90 jours.
- **Contenu « réutilisé » ou répétitif** : YouTube peut refuser la monétisation si les vidéos se ressemblent trop ou sont produites en masse sans valeur ajoutée. C'est pour ça que le format, l'accroche et l'ambiance tournent. Relis chaque script, corrige-le et ajoute ta touche personnelle (ta voix, un exemple à toi).
- **Contenu modifié ou synthétique** : si une vidéo contient des éléments réalistes générés par IA, coche la case de déclaration dans YouTube Studio.
- **Rythme conseillé** : 1 à 2 vidéos par jour, plutôt que les 500 d'un coup. Publier en masse peut ressembler à du spam.
- **Organisation** : une playlist par matière et par niveau, et chaque vidéo renvoie à une autre vidéo de la même notion (dans un autre format).

---

## Fabriquer les vidéos automatiquement (format vertical)

1. `bash production/installer.sh` (une seule fois)
2. Écris le script de la vidéo dans `scripts/NNNN.json` (modèle : `scripts/0001.json`).
   Chaque scène peut avoir une illustration `"illu"` :
   - `{"type": "emoji", "emoji": "🍕 🔪"}` (1 à 3 emojis)
   - `{"type": "triangle", "gauche": "3 cm", "bas": "4 cm", "hyp": "?"}`
   - `{"type": "thales", "info": "(MN) // (BC)"}`
   - `{"type": "fractions", "fractions": [[1, 2], [1, 3]], "ops": ["+"]}`
   - `{"type": "frise", "evenements": [[1914, "Début"], [1918, "Armistice"]]}`
   - `{"type": "vs", "gauche": "🐢", "droite": "🐇"}`
3. `python3 production/fabrique_v2.py scripts/0001.json`
4. Résultat dans `videos/0001/` : `short.mp4` (1080×1920, Shorts/TikTok/Reels), `miniature.png`, `metadonnees.txt`.

La vidéo contient : voix off, sous-titres mot à mot, illustrations animées, musique de fond et bruitages générés par le programme (pas de droits d'auteur).
