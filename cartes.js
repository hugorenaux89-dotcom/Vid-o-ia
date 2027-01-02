// Contenu du jeu. Une carte par ligne : "type|texte".
// q question, d défi, c défi chrono 30 s, j je n'ai jamais, v vote, u duel, r règle (r|nombre de cartes|texte)
// {b} = prénom d'un autre joueur tiré au hasard.
const lignes = s => s.trim().split('\n').map(l => { const p = l.split('|'); return p[0] === 'r' ? { t: 'r', n: +p[1], x: p[2] } : { t: p[0], x: p[1] } });
const CARTES = {
chill: lignes(`q|Quelle chanson connais-tu par cœur sans oser le dire ?
q|Quel plat pourrais-tu manger tous les jours ?
q|Quel est ton pire achat de ces derniers mois ?
q|Si tu pouvais vivre dans une série, laquelle et pourquoi ?
q|Quelle est la chose la plus inutile que tu sais très bien faire ?
q|Quel était ton surnom quand tu étais enfant ?
q|Quel film tout le monde adore, sauf toi ?
q|Tu gagnes un million ce soir. Quel est ton premier achat ?
q|Quelle habitude de {b} te fait sourire ?
q|Quel objet sauverais-tu en premier dans ta chambre ?
d|Imite un joueur. Les autres doivent deviner qui.
d|Fais deviner un animal sans faire de bruit.
d|Raconte ta journée comme un conte pour enfants.
d|Fais un compliment sincère à {b}.
d|Dessine {b} avec le doigt dans le vide. Les autres notent sur 10.
d|Chante le refrain de ton choix. Les autres doivent trouver le titre.
d|Parle avec l'accent de ton choix pendant 2 cartes.
d|Invente une pub pour l'objet le plus proche de toi.
c|Cite 8 fromages.
c|Cite 7 pays qui commencent par la même lettre.
c|Cite 10 prénoms qui commencent par M.
c|Cite 6 choses qu'on trouve dans une trousse de toilette.
c|Fais deviner 3 métiers en mimant.
j|Je n'ai jamais fait semblant d'avoir vu un film.
j|Je n'ai jamais raté un train ou un avion.
j|Je n'ai jamais parlé à un animal comme à un humain.
j|Je n'ai jamais mangé un plat tombé par terre.
j|Je n'ai jamais oublié l'anniversaire d'un proche.
j|Je n'ai jamais dit « j'arrive » en étant encore au lit.
v|Qui est le plus susceptible de se perdre avec un GPS ?
v|Qui est le plus susceptible de devenir célèbre ?
v|Qui est le plus susceptible de pleurer devant un dessin animé ?
v|Qui est le plus susceptible d'adopter cinq chats ?
v|Qui est le plus susceptible d'arriver en retard à son mariage ?
v|Qui survivrait le plus longtemps sur une île déserte ?
u|Pierre, feuille, ciseaux en 3 manches.
u|Le premier qui rit a perdu. Regardez-vous dans les yeux.
u|Citez une marque de voiture chacun votre tour. Le premier qui bloque a perdu.
u|Qui retient sa note le plus longtemps ? Chantez « Aaaah ».
u|Citez un légume chacun votre tour. Le premier qui bloque a perdu.`),
fun: lignes(`d|Parle comme un présentateur météo pendant 2 cartes.
d|Fais ton entrée dans la pièce comme une star sur un tapis rouge.
d|Commente ce que fait {b} comme un match de foot.
d|Danse sans musique jusqu'à la prochaine carte.
d|Imite un bébé qui goûte un citron.
d|Vends {b} aux enchères comme une œuvre d'art.
d|Fais un discours de victoire pour avoir ouvert une bouteille d'eau.
d|Joue une scène de rupture avec une chaise.
d|Lis le texte d'une étiquette comme un poème d'amour.
d|Invente un cri de guerre et fais-le répéter au groupe.
d|Mime ton réveil un lundi matin.
d|Parle en chantant jusqu'à ton prochain tour.
d|Présente {b} comme le prochain président.
d|Fais la statue jusqu'à la prochaine carte.
q|Quel est ton talent le plus bizarre ? Montre-le.
q|Quelle est la pire coupe de cheveux que tu as portée ?
q|Si {b} était un animal, ce serait lequel ?
q|Quel serait ton nom de super-héros, et ton pouvoir ridicule ?
q|Quel mensonge as-tu cru beaucoup trop longtemps ?
c|Fais rire {b} sans parler.
c|Fais deviner 3 films en mimant.
c|Dis 5 fois sans erreur : « Un chasseur sachant chasser sans son chien ».
c|Trouve 6 objets rouges autour de toi.
c|Cite 8 excuses pour ne pas aller travailler.
c|Récite l'alphabet à l'envers, aussi loin que possible.
j|Je n'ai jamais salué quelqu'un qui saluait une autre personne.
j|Je n'ai jamais poussé une porte marquée « Tirez ».
j|Je n'ai jamais fait un concert sous la douche.
j|Je n'ai jamais cherché mon téléphone en l'ayant à la main.
j|Je n'ai jamais glissé devant tout le monde.
v|Qui ferait le pire espion ?
v|Qui est le plus susceptible de parler en dormant ?
v|Qui tiendrait le moins longtemps sans téléphone ?
v|Qui est le plus susceptible de rire au mauvais moment ?
v|Qui ferait le meilleur méchant de film ?
u|Bataille de grimaces. Le groupe choisit la meilleure.
u|Concours de la meilleure imitation de poule.
u|Dansez 20 secondes. Le groupe choisit.
u|Chacun raconte une blague. Le groupe choisit la meilleure.
u|Parlez sans dire « oui » ni « non ». Le premier qui craque a perdu.`),
dossiers: lignes(`q|Raconte ton pire rendez-vous.
q|Quel est ton plus gros moment de honte en public ?
q|Quel est le dernier mensonge que tu as dit ?
q|Quelle est ta recherche Internet la plus bizarre ?
q|Quelle bêtise n'as-tu jamais avouée à tes parents ?
q|De qui ici as-tu déjà regardé le profil en secret ?
q|Quelle a été ta première impression de {b} ?
q|Quel cadeau as-tu fait semblant d'aimer ?
q|Quelle est la chose la plus folle que tu as faite par jalousie ?
q|Quel secret as-tu failli dire ce soir ?
q|À qui ici ne confierais-tu jamais ton téléphone ?
q|Quel défaut caches-tu au début d'une relation ?
q|Quelle est la raison la plus nulle de tes ruptures ?
q|Quelle chanson te rappelle un ex ?
q|Quel message regrettes-tu le plus d'avoir envoyé ?
q|Qu'est-ce que tu n'as jamais osé dire à {b} ?
d|Montre la 10e photo de ta galerie, ou raconte-la.
d|Annonce ton temps d'écran d'aujourd'hui.
d|Montre tes 3 derniers emojis et explique-les.
d|Imite ta façon de draguer.
d|Lis la dernière note écrite dans ton téléphone.
d|Laisse {b} te poser une question. Réponds sans mentir.
d|Raconte ton crush d'école le plus gênant.
c|Dis 5 choses que tu caches à ta famille.
c|Raconte ta pire honte avant la fin du chrono.
c|Dis 3 qualités et 1 défaut de {b}.
j|Je n'ai jamais lu les messages de quelqu'un en cachette.
j|Je n'ai jamais fait semblant d'être malade pour annuler.
j|Je n'ai jamais envoyé un message à la mauvaise personne.
j|Je n'ai jamais stalké un ex.
j|Je n'ai jamais ignoré un appel en regardant le téléphone sonner.
j|Je n'ai jamais pleuré au travail ou en cours.
j|Je n'ai jamais répété un secret qu'on m'avait confié.
v|Qui garde le moins bien un secret ?
v|Qui est le plus susceptible de retourner avec son ex ?
v|Qui cache le plus gros dossier ?
v|Qui met le plus de temps à répondre aux messages ?
v|Qui ment le mieux ?
u|Chacun raconte sa pire honte. Le groupe choisit la plus gênante.
u|Dites chacun une anecdote, vraie ou fausse. Le meilleur menteur gagne.`),
hard: lignes(`q|Quel est l'endroit le plus fou où tu as fait l'amour ?
q|Qui ici embrasserais-tu ?
q|Quel est ton plus grand fantasme, en une phrase ?
q|Qu'est-ce qui te fait craquer tout de suite chez quelqu'un ?
q|Quel est ton pire souvenir au lit ?
q|Quelle est ta plus longue période sans faire l'amour ?
q|As-tu déjà eu un faible pour quelqu'un présent ce soir ?
q|Quelle est la chose la plus osée que tu as envoyée par message ?
q|Quel est ton meilleur coup d'un soir, ou pourquoi jamais ?
q|As-tu déjà pensé à quelqu'un d'autre au mauvais moment ?
q|Quelle partie de ton corps préfères-tu ?
q|Lumière allumée ou éteinte ? Justifie.
q|Quelle est ta technique de drague la plus efficace ?
q|Quelqu'un t'a déjà surpris en pleine action ? Raconte.
q|Quel métier trouves-tu le plus sexy ?
q|As-tu déjà embrassé deux personnes le même jour ?
d|Lis à voix haute ton dernier message envoyé.
d|Fais ta meilleure voix sexy pour commander une pizza.
d|Drague une chaise comme si ta vie en dépendait.
d|Décris ton type idéal. Le groupe devine une célébrité.
d|Fais ton regard le plus séducteur à tout le groupe.
d|Invente la bio la plus osée pour le profil de rencontre de {b}.
d|Lis une recette de cuisine avec une voix torride.
d|Classe ces trois choses : désir, humour, argent. Explique.
c|Trouve 5 phrases de drague ridicules.
c|Cite 6 endroits où faire l'amour serait une mauvaise idée.
c|Fais deviner 3 scènes de films romantiques en mimant.
j|Je n'ai jamais simulé.
j|Je n'ai jamais eu de coup d'un soir.
j|Je n'ai jamais embrassé un ami ou une amie.
j|Je n'ai jamais envoyé une photo osée.
j|Je n'ai jamais oublié le prénom de la personne au réveil.
j|Je n'ai jamais fait l'amour en dehors d'une chambre.
j|Je n'ai jamais couché avec un ou une collègue.
v|Qui a la vie amoureuse la plus mouvementée ?
v|Qui cache le mieux son côté coquin ?
v|Qui est le plus susceptible d'écrire à son ex à 3 h du matin ?
v|Qui drague sans s'en rendre compte ?
u|Chacun sort sa meilleure phrase de drague. Le groupe choisit.
u|Regardez-vous dans les yeux sans sourire. Le premier qui craque a perdu.`),
chaos: lignes(`r|5|Interdit de dire « oui ».
r|5|Interdit de dire un prénom.
r|4|Tout le monde chuchote.
r|5|On ne montre plus rien du doigt.
r|4|Chaque phrase se termine par « mon capitaine ».
r|5|Interdit de dire « non ».
r|4|On se vouvoie tous.
r|3|Tout le monde parle au futur.
r|5|Interdit de toucher son téléphone, sauf pour jouer.
r|4|Avant de parler, on lève la main.
r|3|Interdit de montrer ses dents en riant.
r|5|Interdit de croiser les bras ou les jambes.
r|4|On applaudit après chaque réponse.
r|5|Interdit de dire « je ».
r|3|Tout le monde parle comme un robot.
r|4|On parle de soi à la troisième personne.
r|5|Interdit de dire « quoi ».
r|3|Tout le monde garde une main sur sa propre tête.
r|4|Chaque phrase commence par « Franchement ».
r|5|Le mot « carte » est interdit.`)
};
const GAGES = `Fais le bruit de la poule.
Applaudis-toi pendant 10 secondes.
Dis « je suis une patate » avec sérieux.
Fais 5 sauts sur place.
Parle en rimes jusqu'à la prochaine carte.
Fais ta pire grimace et tiens 5 secondes.
Fais le tour de la pièce comme un crabe.
Chante « Joyeux anniversaire » à un objet.
Fais un compliment à chaque joueur.
Imite une alarme de voiture.
Fais la révérence à tout le monde.
Raconte une blague. Si personne ne rit, raconte-en une autre.`.split('\n');
