// Contenu du jeu. Une carte par ligne : "type|texte".
// q question, d défi, c défi chrono 30 s, j je n'ai jamais, v vote, u duel, r règle (r|nombre de cartes|texte)
// k = action avec contact : l'autre joueur peut refuser sans perte de point.
// Un chiffre après le type règle la tension : 1 doux, 2 normal (par défaut), 3 osé. Ex. : "q3|..."
// {b} = prénom d'un autre joueur tiré au hasard.
const lignes = s => s.trim().split('\n').map(l => { const p = l.split('|'), t = p[0][0]; return t === 'r' ? { t, n: +p[1], x: p[2] } : { t, h: +p[0][1] || 2, x: p[1] } });
const CARTES = {
chill: lignes(`q|Quel joueur connais-tu le moins ? Pose-lui une question.
q|Quelle est la dernière chose qui t'a rendu fier ou fière ?
q|Quel conseil donnerais-tu à toi-même il y a cinq ans ?
q|Quelle est ta soirée parfaite, du début à la fin ?
q|Plutôt connaître la date de ta mort, ou sa cause ?
q|Qu'est-ce qui t'attire chez quelqu'un, en dehors du physique ?
q|Crois-tu au coup de foudre ?
q|Quelle ville te ferait déménager demain ?
q|Quel est ton plaisir coupable ?
q|Quelle qualité cherches-tu chez un ami ?
q|Quel joueur partirait avec toi en voyage sur un coup de tête ?
q|Quel sujet peux-tu défendre pendant des heures ?
q|As-tu déjà eu un coup de cœur dans un transport en commun ?
q|Quelle est la plus belle chose qu'on t'a dite ?
d|Mets la chanson que tu écoutes le plus en ce moment.
d|Montre la dernière photo qui t'a fait sourire.
d|Dis à {b} une qualité que tu n'as jamais dite.
d|Devine l'âge du premier baiser de {b}.
d|Propose une activité pour la prochaine sortie. Le groupe vote.
d|Raconte ta rencontre avec le joueur de ton choix.
d|Imite la façon de parler de {b} pendant 20 secondes.
d|Invente un faux souvenir avec {b}. Sois convaincant.
j|Je n'ai jamais eu un coup de cœur pour un inconnu.
j|Je n'ai jamais annulé une sortie pour rester dans mon lit.
v|Qui donne les meilleurs conseils ?
v|Qui se mariera en premier, ou se remariera ?
q|Quelle est ta plus grande peur un peu ridicule ?
q|Quel est ton plus beau souvenir de vacances ?
q|Quel métier rêvais-tu de faire à 8 ans ?
q|Quelle est la dernière chose qui t'a fait pleurer de rire ?
q|Quel joueur appellerais-tu en premier en cas de galère ?
q|Quelle odeur te rappelle ton enfance ?
q|Quel don aimerais-tu avoir en te réveillant demain ?
q|Quelle dispute pour rien te fait encore rire ?
q|Plutôt une semaine sans musique ou sans dessert ?
q|Quelle est la meilleure décision que tu as prise cette année ?
d|Fais deviner un film avec seulement trois mots.
d|Marche comme un mannequin jusqu'au bout de la pièce.
d|Porte un toast à {b}, avec ou sans verre.
d|Raconte un souvenir avec {b}.
d|Défends une opinion que tu détestes pendant 20 secondes.
d|Tiens en équilibre sur un pied jusqu'à la prochaine carte.
d|Présente le joueur de ton choix comme à la télé.
q|Quelle chanson connais-tu par cœur sans oser le dire ?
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
d|Fais deviner une célébrité sans dire un mot.
d|Raconte ta journée comme un fait divers à la télé.
d|Fais un compliment sincère à {b}.
d|Dessine {b} avec le doigt dans le vide. Les autres notent sur 10.
d|Chante le refrain de ton choix. Les autres doivent trouver le titre.
d|Parle avec l'accent de ton choix pendant 2 cartes.
d|Invente une pub pour l'objet le plus proche de toi.
c|Cite 5 raisons de ne pas sortir avec toi.
c|Cite 6 excuses pour quitter une soirée trop tôt.
c|Dis une qualité de chaque joueur.
c|Cite 5 choses à ne jamais dire à un premier rendez-vous.
c|Fais deviner 3 métiers en mimant.
j|Je n'ai jamais fait semblant d'avoir vu un film.
j|Je n'ai jamais raté un train ou un avion.
j|Je n'ai jamais parlé à un animal comme à un humain.
j|Je n'ai jamais mangé un plat tombé par terre.
j|Je n'ai jamais oublié l'anniversaire d'un proche.
j|Je n'ai jamais dit « j'arrive » en étant encore au lit.
v|Qui est le plus susceptible de se perdre avec un GPS ?
v|Qui est le plus susceptible de devenir célèbre ?
v|Qui est le plus susceptible de tout quitter pour partir vivre ailleurs ?
v|Qui est le plus susceptible d'adopter cinq chats ?
v|Qui est le plus susceptible d'arriver en retard à son mariage ?
v|Qui survivrait le plus longtemps sur une île déserte ?
u|Pierre, feuille, ciseaux en 3 manches.
u|Le premier qui rit a perdu. Regardez-vous dans les yeux.
u|Citez un cliché de drague chacun votre tour. Le premier qui bloque a perdu.
u|Qui retient sa note le plus longtemps ? Chantez « Aaaah ».
u|Citez une série chacun votre tour. Le premier qui bloque a perdu.`),
fun: lignes(`q|Quelle est la pire chose que tu as faite en soirée ?
q|Quel joueur appellerais-tu pour enterrer un problème, sans poser de questions ?
q|Quel est le message le plus gênant que tu as envoyé la nuit ?
q|Quelle célébrité te ferait tout quitter ?
q|Combien de temps mets-tu vraiment à te préparer ?
q|Quelle est ta pire phrase de drague ?
q|Quel joueur serait le pire colocataire ?
q|Quelle est la chose la plus chère que tu as perdue en soirée ?
q|Quelle loi as-tu enfreinte sans remords ?
q|Quel est ton pire date, en une phrase ?
q|Quel joueur ferait le meilleur faux partenaire devant ta famille ?
q|Quelle habitude étrange as-tu quand tu es seul chez toi ?
k|Danse un slow avec {b}, même sans musique.
k|Laisse {b} te recoiffer comme il veut.
k|Fais un câlin gênant et trop long à {b}.
k|Échange un vêtement ou un accessoire avec {b}.
k|Tiens la main de {b} jusqu'à ton prochain tour.
k|Fais un portrait de {b} en touchant son visage, les yeux fermés.
k|Porte {b} sur ton dos pendant 5 secondes, si tu peux.
d|Envoie « il faut qu'on parle » à un ami, puis attends sa réponse.
d|Laisse {b} écrire un message à la personne de ton choix. Tu valides l'envoi.
d|Mets ta pire chanson et danse dessus.
d|Fais ta meilleure entrée de boîte de nuit.
d|Montre ton pas de danse de 4 h du matin.
d|Prends un selfie très gênant avec tout le groupe.
d|Raconte une soirée dont tu ne te souviens qu'à moitié.
d|Joue le videur et refuse l'entrée à {b}.
d|Imite un joueur en train de draguer.
j|Je n'ai jamais quitté une soirée sans dire au revoir.
j|Je n'ai jamais dragué pour avoir quelque chose de gratuit.
v|Qui finit toujours la soirée le dernier ?
v|Qui embrasserait un inconnu par défi ?
v|Qui a les pires goûts musicaux ?
q|Quel est le pire cadeau que tu as offert ?
q|Quelle est ta danse secrète quand personne ne regarde ?
q|Quel objet volerais-tu chez {b} ?
q|Quelle est la chose la plus bête que tu as faite par paresse ?
q|Quel joueur tiendrait le moins longtemps dans un film d'horreur ?
q|Quelle phrase dis-tu beaucoup trop souvent ?
q|Si ta vie était un film, quel serait son titre ?
q|Quelle règle absurde ferais-tu voter si tu dirigeais le pays ?
q|Quel plat as-tu complètement raté ?
q|Quelle est ta pire chute ?
q|Quel emoji te résume le mieux ?
q|Quelle est la chose la plus étrange que tu as mangée ?
q|Avec quel joueur échangerais-tu ta vie pendant une journée ?
q|Quel est ton pire fou rire au mauvais moment ?
q|Quelle musique honteuse écoutes-tu en cachette ?
d|Parle comme un présentateur météo pendant 2 cartes.
d|Fais ton entrée dans la pièce comme une star sur un tapis rouge.
d|Commente ce que fait {b} comme un match de foot.
d|Danse sans musique jusqu'à la prochaine carte.
d|Imite {b} après une soirée trop longue.
d|Vends {b} aux enchères comme une œuvre d'art.
d|Fais un discours de victoire pour avoir ouvert une bouteille d'eau.
d|Joue une scène de rupture avec {b}.
d|Lis le texte d'une étiquette comme un poème d'amour.
d|Improvise le discours de mariage de {b}.
d|Mime ton retour de soirée à 5 h du matin.
d|Parle en chantant jusqu'à ton prochain tour.
d|Présente {b} comme le prochain président.
d|Laisse le groupe choisir ta prochaine photo de profil. Garde-la 1 heure.
q|Quel est ton talent le plus bizarre ? Montre-le.
q|Quelle est la pire coupe de cheveux que tu as portée ?
q|Quel genre de fêtard est {b} ?
q|Quelle est ta soirée la plus folle ?
q|Quel mensonge as-tu cru beaucoup trop longtemps ?
c|Fais rire {b} sans parler.
c|Fais deviner 3 films en mimant.
c|Dis 5 fois sans erreur : « Un chasseur sachant chasser sans son chien ».
c|Cite 5 mensonges qu'on dit à ses parents.
c|Cite 8 excuses pour ne pas aller travailler.
c|Cite 6 chansons qui passent toujours en fin de soirée.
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
u|Chacun se défend : pourquoi êtes-vous le meilleur coup de cœur de la soirée ?
u|Chacun raconte son pire lendemain de soirée. Le groupe choisit.
u|Dansez 20 secondes. Le groupe choisit.
u|Chacun raconte une blague. Le groupe choisit la meilleure.
u|Parlez sans dire « oui » ni « non ». Le premier qui craque a perdu.`),
dossiers: lignes(`q|Combien d'ex as-tu, vraiment ?
q|Combien de personnes as-tu embrassées dans ta vie ?
q|Qui ici aurait pu te plaire dans une autre vie ?
q|As-tu déjà été en couple avec deux personnes en même temps ?
q|Quel est le prénom de ton dernier crush ?
q|As-tu déjà dit « je t'aime » sans le penser ?
q|Quel joueur te juge le plus, selon toi ?
q|Quelle est la chose la plus illégale que tu as faite, sans gravité ?
q|As-tu déjà fouillé le téléphone de quelqu'un ?
q|Combien gagnes-tu ? Ou combien as-tu sur ton compte ? Choisis une réponse.
q|Quelle est ta plus grosse dépense stupide ?
q|Quel joueur n'inviterais-tu pas à ton mariage ?
q|Quel compliment as-tu fait sans le penser ce mois-ci ?
q|As-tu déjà gardé un cadeau d'un ex ? Lequel ?
q|Quelle rumeur sur toi était vraie ?
q|Qui as-tu ghosté, et pourquoi ?
q|Quelle soirée préfères-tu que personne ne raconte ?
q|Qu'as-tu déjà dit dans le dos de quelqu'un ici ?
q|Quel est ton plus gros red flag ?
q|Quel est le plus gros red flag de {b} ?
d|Montre le dernier profil que tu as visité.
d|Lis ton dernier message reçu d'un ex, ou raconte-le.
d|Montre la dernière photo que tu as prise de toi.
d|Dis à {b} une vérité que tu gardes depuis longtemps.
d|Classe les joueurs du plus au moins fiable.
d|Montre tes 5 dernières recherches, ou perds ton point.
d|Raconte une anecdote gênante sur {b}.
d|Dis quel joueur a le meilleur et le pire goût en amour.
d|Montre ta conversation épinglée tout en haut, juste le nom.
d|Appelle un proche et dis-lui qu'il te manque.
j|Je n'ai jamais ghosté quelqu'un.
j|Je n'ai jamais créé de faux compte pour espionner.
j|Je n'ai jamais eu un crush sur quelqu'un de déjà en couple.
j|Je n'ai jamais pleuré pour un ex en écoutant de la musique.
v|Qui a le plus gros red flag ?
v|Qui a le plus d'ex ?
v|Qui fouillerait dans ton téléphone ?
v|Qui tombe amoureux le plus vite ?
q|Quel joueur t'a déjà énervé sans le savoir ?
q|Quel est ton plus gros regret amoureux ?
q|Quelle excuse as-tu inventée pour éviter une soirée ?
q|Quelle est la chose la plus chère que tu as cassée sans le dire ?
d|Montre ta plus vieille photo de profil, ou décris-la.
d|Avoue une chose que personne ici ne sait.
d|Donne une note sur 10 à ta dernière relation et explique.
d|Rejoue ton pire moment de gêne.
d|Dis ce que tu as pensé de chaque joueur la première fois.
d|Dis le nom de la dernière personne que tu as cherchée sur les réseaux.
d|Laisse le groupe choisir une question. Tu dois y répondre.
d|Imite la dernière personne qui t'a énervé.
d|Fais des excuses à un joueur pour une vieille histoire.
d|Dis deux vérités et un mensonge. Le groupe devine.
q|Raconte ton pire rendez-vous.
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
hard: lignes(`q3|C'est quoi ton body count ?
q3|Ton body count est-il plus haut ou plus bas que celui de {b}, à ton avis ?
q3|Sur ton body count, combien en regrettes-tu ?
q1|À quand remonte la dernière fois ?
q|Quelle est ta position préférée ?
q|Plutôt dominer ou te laisser faire ?
q3|As-tu déjà fait un plan à trois ? Si non, tu dirais oui ?
q|Préliminaires : trop longs, trop courts ou jamais assez ?
q|Quelle est la chose la plus osée que tu as faite dans une voiture ?
q3|Quel joueur imagines-tu le plus doué au lit ?
q|As-tu déjà couché avec quelqu'un dont tu avais honte ?
q|As-tu déjà couché dès le premier soir ?
q|Qu'est-ce qui te coupe toute envie ?
q|Qu'est-ce qui t'excite et que tu n'avoues jamais ?
q3|As-tu déjà eu un rêve osé sur quelqu'un ici ?
q|Quel est le pire moment où quelqu'un t'a interrompu ?
q1|Plutôt sexe du matin ou du soir ?
q|Plutôt tendre ou sauvage ?
q|As-tu déjà utilisé un jouet intime ?
q|Quelle est la tenue la plus sexy que tu possèdes ?
q|As-tu déjà eu un ami avec avantages ?
q3|As-tu déjà trompé quelqu'un ?
q|Quelle note te donnes-tu au lit, sur 10 ?
q3|Quelle note donnerait ton ex à tes performances ?
q|Quel est ton record en une nuit ?
q|As-tu déjà filmé ou envoyé quelque chose que tu regrettes ?
q3|Si tu devais embrasser, épouser et éviter trois joueurs, qui et pourquoi ?
q|Quelle est ta plus grande différence d'âge avec un partenaire, entre adultes ?
q1|La taille, ça compte ? Réponds franchement.
q|As-tu déjà dit le mauvais prénom ?
q|Quel est le message le plus chaud que tu as reçu ?
q3|As-tu déjà fantasmé sur le ou la partenaire d'un ami ?
q|Combien de temps, en moyenne ? Sans mentir.
q|Quel endroit interdit te tente encore ?
q|As-tu déjà menti sur ton body count ?
k3|Lèche le pied de {b}.
k|Retire une chaussette de {b} avec les dents.
k|Mange un morceau de chocolat dans la main de {b}, sans les mains.
k|Danse collé à {b} pendant 20 secondes.
k1|Chuchote quelque chose d'osé à l'oreille de {b}.
k3|Embrasse {b} pendant 5 secondes.
k|Mordille l'oreille de {b}.
k|Laisse {b} te faire un suçon, ou un bisou dans le cou.
k1|Caresse les cheveux de {b} jusqu'au prochain tour.
k1|Regarde {b} dans les yeux, à 5 centimètres, pendant 15 secondes.
k3|Fais un lap dance de 20 secondes à {b}.
k|Embrasse la main de {b}, puis remonte jusqu'au coude.
k3|Fais un bisou sur le ventre de {b}.
k|Devine quelle partie du visage de {b} tu touches, les yeux fermés.
k|Laisse {b} t'enlever un accessoire ou un vêtement du haut.
k3|Lèche un peu de sucre ou de chantilly sur le bras de {b}.
k|Fais un bisou sur la cuisse de {b}, par-dessus les vêtements.
k1|Masse un pied de {b} pendant 20 secondes.
k|Échange ton haut avec {b}.
k|Laisse {b} te donner une petite fessée.
k3|Partage un glaçon avec {b}, de bouche à bouche.
k1|Fais un câlin de 15 secondes à {b}, sans parler.
k|Passe un doigt sur les lèvres de {b}, lentement.
k|Mime un slow très serré avec {b} jusqu'au prochain tour.
k3|Écris un mot avec ta langue sur la main de {b}. {b} doit deviner.
d|Imite ton visage au meilleur moment.
d|Simule un orgasme pendant 5 secondes.
d|Mime ta position préférée, en solo.
d3|Classe tous les joueurs du plus au moins sexy.
d|Montre comment tu embrasses, sur ta propre main.
d|Décris ta nuit idéale en trois étapes.
d1|Fais un clin d'œil à la personne qui te plaît le plus ici.
d|Enlève tes chaussettes de la façon la plus sexy possible.
j3|Je n'ai jamais fait de plan à trois.
j|Je n'ai jamais couché dès le premier soir.
j3|Je n'ai jamais trompé quelqu'un.
j|Je n'ai jamais utilisé de jouet intime.
j|Je n'ai jamais couché avec un ex après la rupture.
v|Qui a le plus gros body count ?
v|Qui a le body count le plus surprenant ?
v3|Qui est le plus doué au lit, selon vous ?
v|Qui est le plus susceptible de dire oui à un plan à trois ?
v|Qui embrasse le mieux, à votre avis ?
q1|Quel est ton plus gros râteau ?
q|Quelle est la chose la plus folle que tu as faite pour séduire ?
q|Quel joueur a le plus de charme, selon toi ?
q|As-tu déjà été tenté par l'infidélité ?
d|Chuchote le début d'une histoire torride. Coupe au meilleur moment.
k|Assieds-toi sur les genoux de {b} pendant 2 tours.
d|Fais une danse sensuelle pendant 15 secondes.
d|Chuchote à {b} ce que tu trouves le plus attirant chez cette personne.
d|Décris ton dernier rêve osé, sans donner de nom.
k|Fais un bisou dans le cou de {b}.
d|Fais une déclaration enflammée à {b}.
d|Donne trois adjectifs pour décrire ta façon d'embrasser.
d|Rejoue ton pire plan drague avec {b} dans le rôle de l'autre.
q3|Quel est l'endroit le plus fou où tu as fait l'amour ?
q|Qui ici embrasserais-tu ?
q3|Quel est ton plus grand fantasme, en une phrase ?
q1|Qu'est-ce qui te fait craquer tout de suite chez quelqu'un ?
q|Quel est ton pire souvenir au lit ?
q|Quelle est ta plus longue période sans faire l'amour ?
q|As-tu déjà eu un faible pour quelqu'un présent ce soir ?
q|Quelle est la chose la plus osée que tu as envoyée par message ?
q|Quel est ton meilleur coup d'un soir, ou pourquoi jamais ?
q|As-tu déjà pensé à quelqu'un d'autre au mauvais moment ?
q|Quelle zone de ton corps te fait frissonner ?
q|Lumière allumée ou éteinte ? Justifie.
q|Quelle est ta technique de drague la plus efficace ?
q|Quelqu'un t'a déjà surpris en pleine action ? Raconte.
q3|Avec quel joueur passerais-tu une nuit, si personne ne le savait ?
q|As-tu déjà embrassé deux personnes le même jour ?
d|Lis à voix haute ton dernier message envoyé.
k1|Masse les épaules de {b} pendant 20 secondes.
d|Drague {b} pendant 20 secondes, sans sourire.
d|Décris ton type idéal. Le groupe devine une célébrité.
d|Fais ton regard le plus séducteur à tout le groupe.
d|Invente la bio la plus osée pour le profil de rencontre de {b}.
d3|Enlève un vêtement de ton choix, ou avoue un fantasme.
d3|Désigne les deux joueurs qui iraient le mieux ensemble au lit.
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
couple: lignes(`q3|Quelle est la chose que tu aimerais que {b} te fasse plus souvent ?
q|Quel est ton endroit préféré à embrasser sur {b} ?
q3|Quelle position préfères-tu avec {b} ?
q|Dans quel endroit aimerais-tu faire l'amour avec {b} ?
q|À quel moment de la journée as-tu le plus envie de {b} ?
q3|Quel fantasme n'as-tu jamais avoué à {b} ?
q|Connais-tu le body count de {b} ? Et {b}, le tien ?
q|Quelle tenue de {b} te rend fou ou folle ?
q3|Qu'aimerais-tu essayer avec {b}, mais sans oser le dire ?
q|Quel geste de {b} te donne envie tout de suite ?
q|As-tu déjà pensé à {b} à un moment vraiment gênant ?
q1|Quel a été votre meilleur baiser ?
q|Plutôt {b} qui prend les commandes, ou toi ?
q|Quel message osé aimerais-tu recevoir de {b} ?
q1|Qu'est-ce qui t'a attiré chez {b} en premier, honnêtement ?
q3|Quelle a été votre fois la plus folle ?
k|Embrasse {b} à trois endroits différents.
k1|Danse un slow avec {b} pendant 30 secondes.
k|Mordille l'oreille de {b}.
k3|Enlève un vêtement à {b}, lentement.
k3|Lèche le pied de {b}.
k|Embrasse le cou de {b} pendant 10 secondes.
k1|Caresse le visage de {b} les yeux fermés.
k3|Fais un lap dance à {b}.
k|Embrasse {b} sans utiliser tes mains.
k3|Trace un chemin de baisers du cou à l'épaule de {b}.
k|Masse le dos de {b} pendant 30 secondes.
k|Frôle les lèvres de {b} sans l'embrasser, pendant 10 secondes.
k3|Bande les yeux de {b} et embrasse l'endroit de ton choix.
k|Fais goûter quelque chose à {b}, de bouche à bouche.
k1|Prends {b} dans tes bras jusqu'au prochain tour.
d|Décris à {b} votre prochaine nuit, sans rougir.
d|Envoie un message osé à {b}, maintenant.
j|Je n'ai jamais simulé avec toi.
j|Je n'ai jamais rêvé d'une autre personne en dormant à côté de toi.
j|Je n'ai jamais voulu rentrer plus tôt d'une soirée pour être seul avec toi.
u|Embrassez-vous. Le premier qui sourit a perdu.
u|Devinez le fantasme de l'autre. Le plus proche gagne.
q|Quelle a été ta toute première pensée en voyant {b} ?
q|Quel est ton moment préféré avec {b} ?
q|Quelle petite manie de {b} trouves-tu adorable ?
q|Quel message de {b} t'a le plus marqué ?
q|Où emmènerais-tu {b} demain, sans limite d'argent ?
q|Quelle chanson vous ressemble le plus ?
q|Qu'est-ce que tu n'as jamais osé demander à {b} ?
q|À quel moment as-tu su que {b} comptait pour toi ?
q|Quelle tenue de {b} préfères-tu ?
q|Quelle qualité de {b} aimerais-tu avoir ?
q|Comment imagines-tu votre vie dans dix ans ?
q|Quelle est votre nuit la plus mémorable ?
q|Qu'est-ce qui te rend un peu jaloux ou jalouse ?
q|Qu'est-ce que {b} fait qui t'excite sans le savoir ?
q|Quel geste simple te fait fondre ?
q|Qu'est-ce que {b} fait mieux que tout le monde ?
q|Quel rêve aimerais-tu réaliser à deux ?
q|Quand as-tu caché une petite bêtise à {b} ?
q|Quel fantasme aimerais-tu réaliser avec {b} ?
q|Quel défaut de {b} finit par te faire rire ?
d|Regarde {b} dans les yeux et dis trois choses que tu aimes.
k|Embrasse {b} comme au premier soir.
d|Rejoue votre première rencontre.
d|Écris un poème de deux lignes pour {b} et lis-le.
k1|Masse la nuque de {b} pendant 30 secondes.
d|Chante une chanson d'amour à {b}, même faux.
d|Chuchote à {b} ce que tu aimerais faire ce soir.
d|Dis à {b} ce que tu trouves irrésistible chez lui ou elle.
d|Promets une petite surprise à {b} pour cette semaine.
d|Fais ton plus beau regard amoureux pendant 10 secondes.
d|Imite {b} en train de râler.
d|Invente le titre et le résumé du film de votre histoire.
d|Montre ta photo préférée de {b}, ou décris-la.
d|Propose un rendez-vous original à moins de 10 euros.
c|Cite 5 choses que {b} adore.
c|Cite 4 endroits où vous êtes allés ensemble.
c|Fais deviner votre plus beau souvenir en mimant.
c|Trouve 5 mots doux différents.
c|Fais rire {b} sans parler.
c|Cite 4 plats que {b} aime.
j|Je n'ai jamais relu nos vieux messages.
j|Je n'ai jamais fait semblant de dormir.
j|Je n'ai jamais répété une conversation devant le miroir.
j|Je n'ai jamais oublié une date importante.
u|Citez chacun votre tour un souvenir à deux. Le premier qui bloque a perdu.
u|Regardez-vous dans les yeux. Le premier qui rit a perdu.
u|À 3, montrez qui a fait le premier pas. Le plus convaincant gagne.
u|Dites chacun un mot doux, à tour de rôle. Le premier qui bloque a perdu.`),
chaos: lignes(`r|5|Interdit de dire « oui ».
r|5|Interdit de dire un prénom.
r|4|Tout le monde chuchote.
r|5|On ne montre plus rien du doigt.
r|4|Celui qui rit doit une vérité au groupe.
r|5|Interdit de dire « non ».
r|4|On se vouvoie tous.
r|3|Interdit de se justifier.
r|5|Interdit de toucher son téléphone, sauf pour jouer.
r|4|Interdit de dire « c'est faux ».
r|3|Interdit de montrer ses dents en riant.
r|5|Interdit de croiser les bras ou les jambes.
r|4|Chaque réponse doit contenir un prénom.
r|5|Interdit de dire « je ».
r|3|On se parle comme lors d'un premier rendez-vous.
r|4|On parle de soi à la troisième personne.
r|5|Interdit de dire « quoi ».
r|4|On garde le contact visuel quand on parle.
r|4|Chaque phrase commence par « Franchement ».
r|5|Le mot « carte » est interdit.`)
};
const GAGES = `Réponds à une question du groupe, sans mentir.
Le joueur de ton choix te pose une question. Une seule.
Avoue ta dernière petite honte.
Dis ce que tu penses vraiment de la soirée.
Laisse le groupe lire le titre de tes 3 derniers onglets.
Fais un compliment sincère au joueur que tu connais le moins.
Donne ton téléphone à ton voisin. Il choisit une photo à commenter.
Parle de toi à la troisième personne jusqu'à ton prochain tour.
Sers à boire à tout le monde, de l'eau par exemple.
Raconte ton pire râteau.
Dis quel joueur te fait le plus d'effet ce soir, ou pourquoi aucun.
Porte un toast au gagnant actuel.`.split('\n');
