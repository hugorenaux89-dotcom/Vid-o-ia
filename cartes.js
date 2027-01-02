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
k|Échange un accessoire avec {b}.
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
q|Qui ici as-tu trouvé attirant dès la première rencontre ?
q|As-tu déjà dragué quelqu'un de déjà pris, en le sachant ?
q|Quel ou quelle ex de {b} as-tu trouvé à ton goût ?
q|À qui as-tu envoyé un message ce soir en cachette ?
q|As-tu déjà recontacté un ou une ex par ennui ?
q|Quel joueur ferait le pire beau-frère ou la pire belle-sœur ?
d|Dis à qui tu écrirais à 3 h du matin, là, sans réfléchir.
d|Donne un indice sur ton crush actuel. Le groupe a droit à un essai.
j|Je n'ai jamais souri à quelqu'un juste pour énerver une autre personne.
v|Qui est le plus susceptible de tomber amoureux ce soir ?
q|Combien de personnes as-tu embrassées dans ta vie ?
q|Qui ici aurait pu te plaire dans une autre vie ?
q|As-tu déjà été en couple avec deux personnes en même temps ?
q|Quel est le prénom de ton dernier crush ?
q|As-tu déjà dit « je t'aime » sans le penser ?
q|Quel joueur te juge le plus, selon toi ?
q|Quelle est la chose la plus illégale que tu as faite, sans gravité ?
q|As-tu déjà fouillé le téléphone de quelqu'un ?
q|Combien gagnes-tu ? Ou combien as-tu sur ton compte ? Choisis une réponse.
q|Quel ou quelle ex reprendrais-tu si personne ne te jugeait ?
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
q|Qui ici a déjà plu à l'un ou l'une de tes ex ?
q|Quelle est la chose la plus chère que tu as cassée sans le dire ?
d|Montre ta plus vieille photo de profil, ou décris-la.
d|Avoue une chose que personne ici ne sait.
d|Donne une note sur 10 à ta dernière relation et explique.
d|Rejoue ton pire moment de gêne.
d|Dis ce que tu as pensé de chaque joueur la première fois.
d|Dis le nom de la dernière personne que tu as cherchée sur les réseaux.
d|Laisse le groupe choisir une question. Tu dois y répondre.
d|Imite ton ou ta dernière ex pendant 15 secondes.
d|Fais des excuses à un joueur pour une vieille histoire.
d|Dis deux vérités et un mensonge. Le groupe devine.
q|Raconte ton pire rendez-vous.
q|Quel est ton plus gros moment de honte en public ?
q|Quel est le dernier mensonge que tu as dit ?
q|Quelle est ta recherche Internet la plus bizarre ?
q|Quelle bêtise n'as-tu jamais avouée à tes parents ?
q|De qui ici as-tu déjà regardé le profil en secret ?
q|Quelle a été ta première impression de {b} ?
q|Avec qui ici ne laisserais-tu jamais ton ou ta partenaire en tête-à-tête ?
q|Quelle est la chose la plus folle que tu as faite par jalousie ?
q|Quel secret as-tu failli dire ce soir ?
q|À qui ici ne confierais-tu jamais ton téléphone ?
q|Quel défaut caches-tu au début d'une relation ?
q|Quelle est la raison la plus nulle de tes ruptures ?
q|Quelle chanson te rappelle un ex ?
q|Quel message regrettes-tu le plus d'avoir envoyé ?
q|Qu'est-ce que tu n'as jamais osé dire à {b} ?
d|Montre la 10e photo de ta galerie, ou raconte-la.
d|Montre le dernier cœur que tu as reçu, ou dis de qui il vient.
d|Classe tes ex du meilleur au pire, sans donner de nom.
d|Imite ta façon de draguer.
d|Lis la dernière note écrite dans ton téléphone.
d|Laisse {b} te poser une question. Réponds sans mentir.
d|Raconte ton crush le plus gênant.
c|Dis 5 choses que tu caches à ta famille.
c|Raconte ta pire honte avant la fin du chrono.
c|Dis 3 qualités et 1 défaut de {b}.
j|Je n'ai jamais lu les messages de quelqu'un en cachette.
j|Je n'ai jamais eu deux rendez-vous avec deux personnes la même semaine.
j|Je n'ai jamais envoyé un message à la mauvaise personne.
j|Je n'ai jamais stalké un ex.
j|Je n'ai jamais ignoré un appel en regardant le téléphone sonner.
j|Je n'ai jamais pleuré au travail ou en cours.
j|Je n'ai jamais répété un secret qu'on m'avait confié.
v|Qui garde le moins bien un secret ?
v|Qui est le plus susceptible de retourner avec son ex ?
v|Qui cache le plus gros dossier ?
v|Qui parle encore à son ex en cachette ?
v|Qui ment le mieux ?
u|Chacun raconte sa pire honte. Le groupe choisit la plus gênante.
u|Dites chacun une anecdote, vraie ou fausse. Le meilleur menteur gagne.`),
hard: lignes(`q3|Combien de partenaires as-tu eus dans ta vie ? Le chiffre exact.
q3|Si tu devais embrasser une seule personne ici, qui ? Pas de joker.
q3|Qui ici a déjà occupé tes pensées avant de dormir ?
q3|As-tu déjà menti à ton couple sur la personne avec qui tu passais la soirée ?
q3|Quel joueur aurait pu briser ton dernier couple ?
q3|Avec qui ici serais-tu en danger après minuit ?
q3|As-tu déjà embrassé quelqu'un sans connaître son prénom ?
q3|Combien de personnes vois-tu en même temps, en ce moment ? Sois franc ou franche.
q3|Quelle est ta plus grosse trahison en amour ?
q3|Quel message as-tu effacé pour que ton couple ne le voie pas ?
q3|As-tu déjà été la personne cachée dans l'histoire de quelqu'un ?
q3|Qui regrettes-tu de ne pas avoir embrassé ?
q3|Quel ou quelle ex pourrait encore te faire craquer en un message ?
q|As-tu déjà plu à l'ami ou l'amie de ton ou ta partenaire ?
q|Quelle est la chose la plus folle que tu as faite pour revoir quelqu'un ?
q|As-tu déjà embrassé quelqu'un pour gagner un pari ?
q|Quel regard ici as-tu déjà évité, et pourquoi ?
q3|{b} te propose un rendez-vous ce soir, personne ne le saura. Tu réponds quoi ?
q3|Note le charme de {b} sur 10, puis défends ta note.
k3|Embrasse {b} dans le cou, puis dis-lui un secret à l'oreille.
k3|Prends le visage de {b} dans tes mains et fais-lui croire que tu vas l'embrasser.
k3|Laisse {b} t'embrasser où il ou elle veut sur le visage.
k3|Danse derrière {b}, les mains sur ses épaules, pendant 20 secondes.
k|Tiens les deux mains de {b} et avoue-lui ce qui te plaît chez cette personne.
k|Remets une mèche de cheveux de {b} derrière son oreille, comme dans un film.
d3|Désigne le joueur avec qui tu passerais une soirée secrète.
d3|Montre du doigt la personne qui te fait le plus rougir, sans parler.
v3|Qui a déjà embrassé quelqu'un dont il ou elle ne parlera jamais ?
v3|Entre quels joueurs y a-t-il de la tension ? Montrez l'un des deux.
j3|Je n'ai jamais embrassé quelqu'un de déjà en couple.
j3|Je n'ai jamais effacé une conversation avant de rentrer chez moi.
q3|Ton nombre de conquêtes est-il plus haut ou plus bas que celui de {b}, à ton avis ?
q3|Sur toutes tes conquêtes, combien en regrettes-tu ?
q1|À quand remonte ton dernier baiser ?
q|Quel est le baiser que tu n'oublieras jamais ?
q3|As-tu déjà embrassé quelqu'un juste pour rendre une autre personne jalouse ?
q3|As-tu déjà eu deux crushs dans le même groupe d'amis ? Qui a gagné ?
q|Baiser au premier rendez-vous : toujours, jamais, ou ça dépend de qui ?
q|Quelle est la chose la plus osée que tu as faite pour impressionner quelqu'un ?
q3|Quel joueur embrasserait le mieux, à ton avis ?
q|As-tu déjà caché une relation par honte ? Avec qui ?
q|As-tu déjà embrassé quelqu'un moins d'une heure après l'avoir rencontré ?
q3|As-tu déjà quitté un rendez-vous pour en rejoindre un autre ?
q|Qu'est-ce qui te fait rougir et que tu n'avoues jamais ?
q3|As-tu déjà rêvé de quelqu'un ici ? Raconte.
q|Quelqu'un vous a déjà interrompus en plein baiser ? Raconte.
q3|Qui ici te ferait quitter ton couple, même une seconde ?
q|En amour, qu'est-ce que tu fais mieux que tous tes rivaux ?
q|As-tu déjà eu un rendez-vous secret ? Avec qui ?
q|Quelle tenue mets-tu quand tu veux que tout le monde te regarde ?
q|As-tu déjà eu une amitié devenue beaucoup trop ambiguë ?
q3|As-tu déjà trompé quelqu'un ?
q|Quelle note te donnes-tu quand tu embrasses, sur 10 ?
q3|Quelle note ton ex donnerait-il ou donnerait-elle à votre histoire ?
q3|Combien de temps tiendrais-tu en tête-à-tête avec {b} avant de craquer ?
q|As-tu déjà envoyé une déclaration que tu regrettes ?
q3|Si tu devais embrasser, épouser et éviter trois joueurs, qui et pourquoi ?
q|Quel est le plus gros mensonge que tu as dit à un ou une ex ?
q3|Qui ici est vraiment ton genre ? Un nom, pas une excuse.
q|As-tu déjà dit le mauvais prénom ?
q3|Si {b} voulait t'embrasser maintenant, tu répondrais quoi ?
q3|As-tu déjà eu un crush sur le ou la partenaire d'un ami ?
q|Quelle est ton histoire la plus courte ? En heures, s'il le faut.
q|Dans quel endroit insolite as-tu déjà embrassé quelqu'un ?
q|As-tu déjà menti sur ton nombre de partenaires ? Dans quel sens ?
k3|Sens le pied de {b} et donne une note sur 10, avec un commentaire.
k|Laisse {b} te murmurer ce qu'il ou elle pense vraiment de ton charme.
k3|Approche tes lèvres de celles de {b} et arrête-toi à 1 centimètre, pendant 10 secondes.
k|Danse collé à {b} pendant 20 secondes.
k1|Chuchote quelque chose de troublant à l'oreille de {b}.
k3|Embrasse {b} pendant 5 secondes.
k3|Dis à l'oreille de {b} ce que tu n'oserais jamais dire devant tout le monde.
k|Laisse {b} te faire une trace de rouge à lèvres, ou un bisou sur la joue.
k1|Caresse les cheveux de {b} jusqu'au prochain tour.
k1|Regarde {b} dans les yeux, à 5 centimètres, pendant 15 secondes.
k3|Séduis {b} pendant 20 secondes sans dire un mot. {b} te note sur 10.
k|Embrasse la main de {b}, puis remonte jusqu'au coude.
k3|Embrasse {b} au coin des lèvres.
k|Devine quelle partie du visage de {b} tu touches, les yeux fermés.
k3|Écris un secret dans la main de {b}, avec ton doigt. {b} le garde ou le répète.
k3|Nourris {b} comme dans un film romantique, sans casser le regard.
k3|Embrasse {b} comme dans la dernière scène d'un film.
k1|Masse la main de {b} pendant 20 secondes.
k3|{b} ferme les yeux. Fais-lui un bisou où tu veux sur le visage.
k3|Danse avec {b}, front contre front, pendant 30 secondes.
k3|Passe un glaçon sur la nuque de {b} pendant 5 secondes. Interdit de crier.
k|Serre {b} dans tes bras. Le premier qui lâche perd la face.
k|Passe la main dans les cheveux de {b}, lentement, sans rire.
k|Mime un slow très serré avec {b} jusqu'au prochain tour.
k3|Écris un mot avec ton doigt dans le dos de {b}. {b} doit deviner.
d3|Regarde chaque joueur dans les yeux, puis dis qui t'a fait le plus d'effet.
d3|Chuchote le prénom de ton dernier crush à {b}, qui réagit à voix haute.
d3|Dis quel joueur tu embrasserais ce soir, et lequel jamais.
d3|Classe tous les joueurs du plus au moins charmeur.
d|Montre comment tu embrasses, sur ta propre main.
d3|Dis à {b} ce qui se serait passé si vous vous étiez rencontrés seuls en soirée.
d1|Fais un clin d'œil à la personne qui te plaît le plus ici.
d3|Lis ton dernier échange avec ton crush, ou perds ton point.
j3|Je n'ai jamais aimé deux personnes en même temps.
j|Je n'ai jamais embrassé quelqu'un dès le premier soir.
j3|Je n'ai jamais trompé quelqu'un.
j3|Je n'ai jamais embrassé quelqu'un de cette pièce.
j|Je n'ai jamais embrassé un ex après la rupture.
v3|Qui a le plus gros tableau de chasse ?
v|Qui a le nombre de conquêtes le plus surprenant ?
v3|Quel regard fait le plus de dégâts ici ?
v3|Qui serait capable de voler le crush d'un ami ?
v|Qui embrasse le mieux, à votre avis ?
q1|Quel est ton plus gros râteau ?
q|Quelle est la chose la plus folle que tu as faite pour séduire ?
q|Quel joueur a le plus de charme, selon toi ?
q|As-tu déjà été tenté par l'infidélité ?
d|Chuchote le début d'une histoire d'amour interdite. Coupe au meilleur moment.
k3|Joue une scène de jalousie avec {b}, puis réconciliez-vous avec un baiser.
d3|Danse pendant 20 secondes en fixant {b}, sans jamais baisser les yeux.
d|Chuchote à {b} ce que tu trouves le plus attirant chez cette personne.
d3|Résume ta soirée la plus folle en trois mots. Le groupe a droit à une question.
k|Fais un bisou dans le cou de {b}.
d|Fais une déclaration enflammée à {b}.
d|Vends tes baisers comme à la télé, en trois arguments.
d|Rejoue ton pire plan drague avec {b} dans le rôle de l'autre.
q3|Quel est l'endroit le plus fou de tous tes rendez-vous ?
q|Qui ici embrasserais-tu ?
q3|Quel secret amoureux pourrait faire exploser un couple que tu connais ?
q3|Que devrait te dire {b} pour te faire craquer, là, tout de suite ?
q|Quel est ton pire souvenir de baiser ?
q3|Combien de personnes as-tu embrassées en une seule soirée, au maximum ?
q|As-tu déjà eu un faible pour quelqu'un présent ce soir ?
q|Quelle est la phrase de drague la plus osée que tu as envoyée par message ?
q3|Quelle soirée as-tu racontée à ton couple en oubliant un détail important ?
q3|As-tu déjà embrassé quelqu'un en pensant à une autre personne ?
q3|Quel joueur t'a déjà troublé, même cinq minutes ?
q3|As-tu déjà dit « je t'aime » en pensant à une autre personne ?
q|Quelle est ta technique de drague la plus efficace ?
q3|Qui est la dernière personne que tu as embrassée ? Un prénom.
q3|Avec quel joueur partirais-tu une semaine, si personne ne le savait ?
q|As-tu déjà embrassé deux personnes le même jour ?
d|Lis à voix haute ton dernier message envoyé.
k1|Masse les épaules de {b} pendant 20 secondes.
d|Drague {b} pendant 20 secondes, sans sourire.
d|Décris ton type idéal. Le groupe devine une célébrité.
d|Fais ton regard le plus séducteur à tout le groupe.
d3|Écris « tu me manques » à un ou une ex, ou perds ton point.
d3|Avoue un crush secret, ou laisse {b} te recoiffer.
d3|Désigne les deux joueurs qui iraient le mieux ensemble en couple.
c|Trouve 5 phrases de drague ridicules.
c|Cite 5 endroits où tu as déjà embrassé quelqu'un.
c|Fais deviner 3 scènes de films romantiques en mimant.
j|Je n'ai jamais fait semblant d'aimer un baiser.
j|Je n'ai jamais oublié de rappeler quelqu'un exprès.
j|Je n'ai jamais embrassé un ami ou une amie.
j3|Je n'ai jamais voulu embrasser quelqu'un dans cette pièce.
j|Je n'ai jamais oublié le prénom de la personne pendant un rendez-vous.
j3|Je n'ai jamais caché un baiser à la personne avec qui j'étais.
j|Je n'ai jamais eu de crush sur un ou une collègue.
v3|Qui a le plus de choses à cacher à son ou sa partenaire ?
v3|Qui a déjà craqué pour un autre joueur sans le dire ?
v|Qui est le plus susceptible d'écrire à son ex à 3 h du matin ?
v|Qui drague sans s'en rendre compte ?
u|Chacun sort sa meilleure phrase de drague. Le groupe choisit.
u|Rapprochez vos visages, lentement. Le premier qui recule a perdu.`),
couple: lignes(`q3|Quelle attention aimerais-tu recevoir de {b} plus souvent ?
q3|Quand as-tu été jaloux ou jalouse sans le dire à {b} ?
q3|Quel baiser de {b} voudrais-tu revivre ce soir ?
q3|As-tu déjà failli tout arrêter avec {b} ? Pourquoi es-tu resté ou restée ?
q3|Lequel de tes ex {b} devrait-il ou devrait-elle craindre le plus ?
q3|Que ferait {b} s'il ou elle voulait te faire craquer en dix secondes ?
q3|As-tu déjà menti à {b} pour éviter une dispute ? Sur quoi ?
q3|Quel ami ou quelle amie de {b} t'aurait plu dans une autre vie ?
q3|À quel moment as-tu failli embrasser {b} avant votre premier baiser ?
q|Quel regard de {b} te fait perdre tes mots ?
q|Quelle est la chose la plus folle que tu ferais pour reconquérir {b} ?
q|Qui a le plus dragué l'autre au début ? Donne une preuve.
q|Quel est le détail physique de {b} que tu regardes toujours en premier ?
k3|Embrasse {b} pendant 10 secondes, sans ouvrir les yeux.
k3|Approche-toi de {b} comme pour un baiser, puis recule. {b} a le droit de se venger.
k3|Danse collé à {b} pendant 30 secondes, front contre front.
k3|Chuchote à {b} une chose que tu n'as jamais dite à personne.
d3|Dis à {b} les trois moments où il ou elle t'a le plus fait craquer.
d3|Rejoue votre premier baiser avec {b}, avec tous les détails.
j3|Je n'ai jamais caché un message reçu d'un ou une ex.
u|Regardez-vous, bouches à 2 centimètres. Le premier qui embrasse l'autre a perdu.
q|Quel est ton endroit préféré à embrasser sur {b} ?
q3|Quel est le baiser de {b} que tu n'oublieras jamais ?
q|Dans quel endroit aimerais-tu embrasser {b} ?
q|À quel moment de la journée {b} te manque le plus ?
q3|Quel rêve à deux n'as-tu jamais avoué à {b} ?
q3|Connais-tu le nombre de partenaires de {b} ? Et {b}, le tien ?
q|Quel look de {b} te fait craquer ?
q3|Qu'aimerais-tu vivre avec {b}, sans oser le dire ?
q|Quel geste de {b} te fait craquer tout de suite ?
q|As-tu déjà parlé de {b} sans pouvoir t'arrêter ?
q1|Quel a été votre meilleur baiser ?
q|Plutôt {b} qui organise les rendez-vous, ou toi ?
q|Quel message aimerais-tu recevoir de {b} demain matin ?
q1|Qu'est-ce qui t'a attiré chez {b} en premier, honnêtement ?
q3|Quelle a été votre aventure la plus folle ?
k3|Embrasse {b} sur le front, puis la joue, puis la bouche.
k1|Danse un slow avec {b} pendant 30 secondes.
k|Chuchote ton plus beau souvenir à l'oreille de {b}.
k3|Passe un doigt le long de la nuque de {b}, très lentement.
k3|Ferme les yeux et laisse {b} t'embrasser quand il ou elle veut.
k3|Embrasse {b} comme si vous aviez dix secondes avant de vous quitter.
k1|Caresse le visage de {b} les yeux fermés.
k3|Invite {b} à danser comme au premier soir.
k|Embrasse {b} sans utiliser tes mains.
k3|Fais un bisou dans le cou de {b}, sans le ou la chatouiller.
k|Masse le dos de {b} pendant 30 secondes.
k|Nez contre nez avec {b} pendant 10 secondes. Le premier qui rit a perdu.
k3|Yeux fermés, {b} te fait un bisou surprise sur la joue ou la main.
k|Donne à manger à {b}, les yeux dans les yeux.
k1|Prends {b} dans tes bras jusqu'au prochain tour.
d|Décris à {b} votre prochain rendez-vous, sans rougir.
d|Envoie un message d'amour à {b}, maintenant.
j|Je n'ai jamais fait semblant d'aimer un de tes cadeaux.
j|Je n'ai jamais rêvé d'une autre personne en dormant à côté de toi.
j|Je n'ai jamais voulu rentrer plus tôt d'une soirée pour être seul avec toi.
u|Embrassez-vous. Le premier qui sourit a perdu.
u|Avouez chacun une jalousie secrète. La plus inattendue gagne.
q|Quelle a été ta toute première pensée en voyant {b} ?
q3|Qui de vous deux a le plus de secrets ? Donne un indice.
q3|Quel ou quelle ex de {b} te rend le plus jaloux ou jalouse ?
q3|Quel message de ton téléphone {b} n'aimerait pas lire ?
q|Où emmènerais-tu {b} ce soir, si personne ne vous attendait ?
q3|Si {b} embrassait quelqu'un d'autre une seule fois, tu pardonnerais ?
q|Qu'est-ce que tu n'as jamais osé demander à {b} ?
q|À quel moment as-tu su que {b} comptait pour toi ?
q|Quelle tenue de {b} préfères-tu ?
q3|Qu'est-ce que tu caches à {b} depuis trop longtemps ?
q3|Quelle personne autour de {b} te rend le plus jaloux ou jalouse ?
q|Quelle est votre soirée la plus mémorable ?
q|Qu'est-ce qui te rend un peu jaloux ou jalouse ?
q|Qu'est-ce que {b} fait qui te fait fondre sans le savoir ?
q3|As-tu déjà eu un crush depuis que tu connais {b} ?
q|Qu'est-ce que {b} fait mieux que tout le monde ?
q3|Quand as-tu eu le plus envie d'embrasser {b} sans pouvoir le faire ?
q|Quand as-tu caché une petite bêtise à {b} ?
q|Quelle folie aimerais-tu faire avec {b} ?
q|Quel défaut de {b} finit par te faire rire ?
d|Regarde {b} dans les yeux et dis trois choses que tu aimes.
k|Embrasse {b} comme au premier soir.
d|Rejoue votre première rencontre.
d|Écris un poème de deux lignes pour {b} et lis-le.
k1|Masse la nuque de {b} pendant 30 secondes.
d3|Drague {b} comme si vous veniez de vous croiser dans un bar.
d|Chuchote à {b} un projet pour votre prochain week-end.
d|Dis à {b} ce que tu trouves irrésistible chez lui ou elle.
d|Promets une petite surprise à {b} pour cette semaine.
d|Fais ton plus beau regard amoureux pendant 10 secondes.
d|Imite {b} en train de te séduire.
d|Invente le titre et le résumé du film de votre histoire.
d|Montre ta photo préférée de {b}, ou décris-la.
d3|Chuchote à {b} comment tu lui ferais la cour si vous ne vous connaissiez pas.
c|Cite 5 choses que {b} adore.
c|Cite 4 endroits où vous êtes allés ensemble.
c|Fais deviner votre plus beau souvenir en mimant.
c|Trouve 5 mots doux différents.
c|Fais rire {b} sans parler.
c|Cite 5 choses chez {b} qui te font craquer.
j3|Je n'ai jamais regardé ton téléphone en cachette.
j|Je n'ai jamais fait semblant de dormir.
j|Je n'ai jamais répété une conversation devant le miroir.
j3|Je n'ai jamais été jaloux ou jalouse d'un de tes amis.
u|Citez chacun votre tour un souvenir à deux. Le premier qui bloque a perdu.
u|Regardez-vous dans les yeux. Le premier qui rit a perdu.
u|À 3, montrez qui a fait le premier pas. Le plus convaincant gagne.
u|Dites chacun un mot doux, à tour de rôle. Le premier qui bloque a perdu.`),
chaos: lignes(`r|5|Interdit de dire « oui ».
r|5|Interdit de dire un prénom.
r|4|Tout le monde chuchote.
r|5|On ne montre plus rien du doigt.
r|4|Celui qui rit doit une vérité au groupe.
r|5|Interdit de dire « peut-être ».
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
