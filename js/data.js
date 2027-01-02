// Toutes les données du site. Pour corriger une info, c'est ici.
// Faits de jeu : relevés dans des guides de fans (voir SOURCES), reformulés.

const PAGES = [
  ['accueil', 'Accueil', 'home'], ['debuter', 'Je débute', 'flag'], ['carte', 'Carte', 'map'],
  ['defis', 'Défis', 'trophy'], ['codes', 'Codes', 'pad'], ['braquages', 'Braquages', 'bag'],
  ['police', 'Police', 'star'], ['outils', 'Outils', 'tool'], ['jeux', 'Jeux', 'play'], ['profil', 'Profil', 'user'],
];

const SOURCES = [
  ['Carte officielle de Rockstar Games', 'https://www.rockstargames.com/VI/media/artwork-wallpapers'],
  ['All Things How, les 80 défis', 'https://allthings.how/gta-6-challenges-list/'],
  ['GTA Playbook, défis et trophées', 'https://gtaplaybook.com/gta6/trophies/'],
  ['GamesRadar, trophées', 'https://www.gamesradar.com/games/grand-theft-auto/gta-6-trophy-achievement-list/'],
  ['GTA Cheat Codes', 'https://gtacheat.codes/'],
  ['Beebom', 'https://beebom.com/gta-6-cheat-codes/'],
  ['GTA Side', 'https://gtaside.com/tips/gta6/cheat-codes/'],
  ['PC Guide', 'https://www.pcguide.com/news/gta-6-cheat-codes-list-for-playstation-5-xbox-series-xs-and-how-to-unlock-them/'],
  ['SVG', 'https://www.svg.com/2322908/gta-6-cheats-list-ps5-xbox-series-xs/'],
  ['GTA Playbook', 'https://gtaplaybook.com/gta6/robberies/'],
  ['Sixth Star', 'https://sixthstar.net/guides/gta-6-robberies/'],
  ['Push Square', 'https://www.pushsquare.com/guides/gta-6-wanted-level-and-heat-explained'],
  ['GTA Top', 'https://gta-top.com/en/gta-6/wanted-level'],
  ['LibertyCity', 'https://libertycity.net/guides/gta-6/10478-gta-6-beginners-guide-what-to-do-first.html'],
  ['MMO Culture', 'https://mmoculture.com/tips-guides/gta-6-beginners-guide/'],
];

// ---------- Débuter ----------
const STEPS = [
  ['histoire', 'Suis l’histoire en priorité', 'Les missions débloquent les zones, les activités et les menus. Fais-en quelques-unes avant de partir explorer.'],
  ['argent', 'Mets ton argent à l’abri', 'Le liquide que tu portes est perdu si tu meurs ou si tu es arrêté. Vide tes poches souvent.'],
  ['banque', 'Débloque ton compte en banque', 'La mission « Buck Me » ouvre ton compte et les dépôts aux distributeurs.'],
  ['peche', 'Essaie la pêche', 'C’est une activité calme du début de partie, idéale pour prendre les commandes en main.'],
  ['bateau', 'Conduis un bateau', 'Il est très utile autour des Keys et dans les marais de Grassrivers.'],
  ['explore', 'Explore avant Vice City', 'Rien ne presse : le début est fait pour découvrir les alentours.'],
  ['police', 'Sème une étoile de recherche', 'Entraîne-toi avec une seule étoile avant de tenter un gros coup.'],
  ['tenue', 'Prépare une tenue de rechange', 'Changer de vêtements aide à ne plus être reconnu par la police.'],
  ['sport', 'Entraîne les deux héros ensemble', 'D’après les guides, une séance à deux fait progresser les deux personnages.'],
  ['maison', 'Répare la maison de Jason', 'Cette activité peut être manquée, et elle améliore sa relation avec Lucia.'],
];
const TIPS = [
  ['Commence petit', 'Un vol en supérette rapporte peu, mais il t’apprend à fuir sans gros risque.'],
  ['Repère ta sortie', 'Avant d’agir, regarde où est ta voiture et par quelle route tu pars.'],
  ['Range ton arme', 'Une arme visible aide la police à te reconnaître.'],
  ['Joue à deux', 'Ton partenaire peut porter une partie du butin ou occuper la police.'],
  ['Ne garde pas une voiture brûlée', 'Si elle a été vue sur les lieux, repeins-la ou change-en.'],
  ['Fais une sauvegarde avant de tricher', 'Un code actif bloque les sauvegardes et les trophées.'],
];
const GLOSSARY = [
  ['Étoiles', 'Le niveau de recherche. Plus il y en a, plus la police envoie de renforts.'],
  ['Heat', 'La « chaleur » : ce que la police sait de toi, même après ta fuite.'],
  ['Focus', 'La concentration : une jauge qui t’aide pendant l’action.'],
  ['Receleur', 'La personne à qui tu revends les objets volés, contre une commission.'],
  ['Billets marqués', 'De l’argent de banque piégé. Il faut un équipement spécial pour le garder intact.'],
  ['Planque', 'Un lieu sûr où te reposer et ranger tes affaires.'],
  ['Pay ’n’ Spray', 'L’atelier qui repeint ta voiture pour qu’elle ne soit plus reconnue.'],
  ['Wasted / Busted', '« Mort » et « arrêté ». Dans les deux cas, tu perds le liquide que tu portes.'],
];
const FAQ = [
  ['Sur quelles consoles ?', 'PS5 et Xbox Series X|S.'],
  ['Faut-il avoir joué aux autres ?', 'Non. L’histoire et les personnages principaux sont nouveaux.'],
  ['Peut-on utiliser les codes tout de suite ?', 'Non. Il faut finir l’histoire principale, puis réussir le défi lié à chaque code.'],
  ['Existe-t-il un code d’invincibilité ?', 'Aucun des guides consultés n’en signale.'],
];

// ---------- Zones ----------
const ZONES = [
  { id: 'kalaga', name: 'Mount Kalaga', place: 'mount-kalaga-national-park', vibe: 'Le nord sauvage : forêts, reliefs et rivières.', tip: 'Prends un véhicule tout-terrain et garde de quoi te soigner.', color: '#7fb069' },
  { id: 'gellhorn', name: 'Port Gellhorn', place: 'port-gellhorn', vibe: 'Une côte un peu oubliée, avec ses motels et sa piste de course.', tip: 'Un bon endroit pour les courses et la conduite sur terre.', color: '#f2a65a' },
  { id: 'ambrosia', name: 'Ambrosia', place: 'ambrosia', vibe: 'Champs, usines et grandes routes au cœur de l’État.', tip: 'Peu de circulation : parfait pour rouler vite.', color: '#e9c46a' },
  { id: 'grassrivers', name: 'Grassrivers', place: 'grassrivers', vibe: 'De vastes marais où l’eau remplace les routes.', tip: 'Viens en bateau et méfie-toi des animaux.', color: '#4fb8a8' },
  { id: 'vice', name: 'Vice City', place: 'vice-city', vibe: 'La grande ville : plages, tours, néons et circulation dense.', tip: 'Beaucoup de cibles, mais aussi beaucoup de témoins et de caméras.', color: '#ff7f73' },
  { id: 'keys', name: 'Leonida Keys', place: 'key-lento', vibe: 'Un chapelet d’îles reliées par des ponts, ambiance vacances.', tip: 'Peu de routes pour fuir : pense au bateau.', color: '#f7c9a0' },
];
const CATS = [
  ['mission', 'Mission', 'flag', '#7b3fe4'], ['magasin', 'Magasin', 'bag', '#0f9d98'], ['planque', 'Planque', 'home', '#3d6be0'],
  ['vehicule', 'Véhicule', 'car', '#e2483f'], ['course', 'Course', 'timer', '#d97706'], ['animal', 'Animal', 'paw', '#4d8b31'],
  ['objet', 'Objet caché', 'gem', '#c2328a'], ['vue', 'Point de vue', 'eye', '#5b6478'],
];

// ---------- Défis : id, nom, niveau, minutes, type (t = tenir, l = limite), règle, échec, zone ----------
const LEVELS = [['Facile', 50], ['Moyen', 100], ['Difficile', 200], ['Absurde', 150]];
const CHALLENGES = [
  ['citoyen', 'Citoyen modèle', 0, 20, 't', 'Respecte tout le code de la route : feux, sens et priorités.', 'Un feu grillé ou un accident.', 'vice'],
  ['touriste', 'Touriste', 0, 90, 'l', 'Prends une photo dans chacune des six zones.', 'Il manque une zone.', ''],
  ['pieton', 'Le piéton', 0, 60, 't', 'Déplace-toi uniquement à pied ou à la nage.', 'Tu montes dans un véhicule.', ''],
  ['fidele', 'Un seul véhicule', 0, 120, 't', 'Choisis un véhicule et garde-le toute la soirée.', 'Il est détruit ou tu en prends un autre.', ''],
  ['peche', 'Pêche du jour', 0, 30, 'l', 'Attrape cinq poissons.', 'Le temps est écoulé.', 'keys'],
  ['soleil', 'Lève-tôt, couche-tard', 0, 60, 'l', 'Photographie un lever puis un coucher de soleil.', 'Tu dors entre les deux.', 'keys'],
  ['radio', 'Station imposée', 0, 45, 't', 'Garde la même station de radio dans tous tes véhicules.', 'Tu changes de station.', ''],
  ['desert', 'Carte postale vide', 0, 20, 'l', 'Prends cinq photos sans aucune personne visible.', 'Quelqu’un apparaît sur une photo.', 'kalaga'],
  ['couleur', 'Ton sur ton', 0, 15, 'l', 'Compose une tenue complète d’une seule couleur.', 'Une pièce est d’une autre couleur.', 'vice'],
  ['velo', 'Petite reine', 0, 25, 'l', 'Relie deux quartiers à vélo, sans jamais tomber.', 'Une chute.', 'vice'],
  ['voisin', 'Bon voisin', 0, 15, 't', 'Marche dans un quartier animé sans bousculer personne.', 'Tu touches un passant.', 'vice'],
  ['dimanche', 'Conducteur du dimanche', 0, 20, 't', 'Roule tranquillement, sans jamais doubler.', 'Tu doubles un véhicule.', 'ambrosia'],
  ['forme', 'Remise en forme', 0, 20, 'l', 'Termine trois entraînements à la suite.', 'Tu fais autre chose entre deux.', ''],
  ['plage', 'Les pieds dans le sable', 0, 10, 't', 'Longe la plage sans quitter le sable.', 'Tu marches sur le béton.', 'vice'],
  ['creneau', 'Créneau parfait', 0, 15, 'l', 'Gare cinq véhicules différents sans toucher quoi que ce soit.', 'Un seul contact.', 'vice'],

  ['rayure', 'Zéro rayure', 1, 30, 'l', 'Traverse la carte sans abîmer ta voiture.', 'La première rayure.', ''],
  ['taxi', 'Taxi privé', 1, 20, 't', 'Promène ton partenaire sans aucun choc.', 'Un choc ou un freinage brutal.', 'vice'],
  ['capitaine', 'Capitaine', 1, 45, 't', 'Voyage uniquement par bateau.', 'Tu prends un véhicule terrestre.', 'keys'],
  ['paparazzi', 'Paparazzi', 1, 45, 'l', 'Photographie dix animaux.', 'Un animal est blessé.', 'grassrivers'],
  ['motard', 'Motard prudent', 1, 15, 't', 'Roule à moto à bonne allure, sans tomber.', 'Une chute.', 'gellhorn'],
  ['retro', 'Vieille mécanique', 1, 40, 't', 'Ne conduis que des véhicules à l’allure ancienne.', 'Tu prends un modèle récent.', ''],
  ['sansgps', 'Sans GPS', 1, 30, 'l', 'Rejoins une autre zone sans ouvrir la carte.', 'Tu ouvres la carte.', ''],
  ['nuit', 'Oiseau de nuit', 1, 60, 't', 'Agis seulement la nuit. Le jour, reste caché.', 'Tu sors en plein jour.', 'vice'],
  ['cascades', 'Trois envols', 1, 30, 'l', 'Réussis trois cascades dans la même session.', 'Tu meurs avant la troisième.', ''],
  ['lynx', 'Œil de lynx', 1, 15, 'l', 'Gagne une médaille au stand de tir au premier essai.', 'Tu recommences l’épreuve.', ''],
  ['poches', 'Poches vides', 1, 30, 'l', 'Pars sans liquide et gagne 2 000 $.', 'Tu retires de l’argent.', ''],
  ['lourd', 'Poids lourd', 1, 25, 'l', 'Traverse la ville en camion sans quitter la chaussée.', 'Une roue sur le trottoir.', 'vice'],
  ['marais', 'Traversée des marais', 1, 20, 'l', 'Traverse Grassrivers uniquement par l’eau.', 'Tu touches une route.', 'grassrivers'],
  ['rando', 'Randonneur', 1, 40, 'l', 'Atteins un sommet de Mount Kalaga à pied.', 'Tu utilises un véhicule.', 'kalaga'],
  ['outsider', 'Outsider', 1, 30, 'l', 'Gagne une course avec un véhicule volontairement moyen.', 'Tu finis deuxième ou pire.', 'gellhorn'],
  ['collection', 'Collection assortie', 1, 45, 'l', 'Rassemble quatre voitures de la même couleur.', 'L’une d’elles est abîmée.', ''],
  ['relais', 'Relais', 1, 40, 'l', 'Change trois fois de type de véhicule pendant un seul trajet.', 'Tu réutilises un type.', ''],
  ['discret', 'Client discret', 1, 10, 'l', 'Réussis un vol en supérette sans tirer.', 'Un coup de feu.', ''],
  ['averse', 'Sous l’averse', 1, 20, 't', 'Conduis pendant la pluie sans dérapage.', 'Une perte de contrôle.', ''],
  ['cible', 'Atterrissage précis', 1, 20, 'l', 'Saute en parachute et pose-toi sur un toit choisi.', 'Tu touches le sol avant.', 'vice'],

  ['fantome', 'Fantôme', 2, 15, 'l', 'Sème trois étoiles sans tirer.', 'Un tir ou une arrestation.', 'vice'],
  ['pacifiste', 'Pacifiste', 2, 90, 't', 'Joue sans éliminer personne.', 'Une seule victime.', ''],
  ['trio', 'Série de trois', 2, 30, 'l', 'Vole trois magasins à la suite sans être arrêté.', 'Mort ou arrestation.', ''],
  ['semelles', 'Fuite à pied', 2, 15, 'l', 'Sème deux étoiles sans aucun véhicule.', 'Tu montes dans un véhicule.', 'vice'],
  ['tempete', 'Dans la tempête', 2, 5, 't', 'Survis cinq minutes avec quatre étoiles.', 'Mort ou arrestation.', ''],
  ['banque', 'Banque propre', 2, 30, 'l', 'Réussis une petite banque sans être blessé.', 'Tu perds de la santé.', 'vice'],
  ['unevie', 'Une seule vie', 2, 120, 't', 'Joue deux heures sans mourir ni être arrêté.', 'Mort ou arrestation.', ''],
  ['parfaite', 'Course parfaite', 2, 15, 'l', 'Gagne une course sans aucun contact.', 'Un choc ou une défaite.', 'gellhorn'],
  ['record', 'Contre toi-même', 2, 30, 'l', 'Refais un trajet et bats ton temps de 10 %.', 'Ton temps n’est pas battu.', ''],
  ['poings', 'Mains nues', 2, 60, 't', 'Règle tous les problèmes sans arme à feu.', 'Tu sors une arme à feu.', ''],
  ['silence', 'Repaire silencieux', 2, 30, 'l', 'Vide un repaire de gang sans déclencher l’alerte.', 'L’alerte est donnée.', ''],
  ['rase', 'Rase-mottes', 2, 10, 't', 'Vole très bas sans t’écraser.', 'Un crash.', 'keys'],
  ['or', 'Triplé en or', 2, 45, 'l', 'Gagne trois médailles d’or au stand de tir.', 'Le temps est écoulé.', ''],
  ['autonome', 'Autonome', 2, 120, 't', 'Joue deux heures sans rien acheter.', 'Un seul achat.', ''],
  ['chelem', 'Grand chelem', 2, 60, 'l', 'Un poisson, une course, un saut en parachute et un tir réussi.', 'Une épreuve manque.', ''],

  ['mode', 'Roi de la mode', 3, 15, 'l', 'Sème la police dans ta tenue la plus ridicule.', 'Tu te changes.', 'vice'],
  ['arriere', 'Marche arrière', 3, 10, 't', 'Conduis uniquement en marche arrière.', 'Tu passes la marche avant.', ''],
  ['klaxon', 'Klaxonneur officiel', 3, 15, 't', 'Klaxonne à chaque carrefour.', 'Tu en oublies un.', 'vice'],
  ['statue', 'Statue vivante', 3, 5, 't', 'Reste immobile au milieu d’un lieu bondé.', 'Tu bouges, même un peu.', 'vice'],
  ['filature', 'Filature inutile', 3, 10, 't', 'Suis une voiture au hasard, où qu’elle aille.', 'Tu la perds de vue.', ''],
  ['pizza', 'Pizza imaginaire', 3, 20, 'l', 'Fais semblant de livrer cinq maisons en petit véhicule.', 'La pizza imaginaire se renverse.', 'ambrosia'],
  ['muet', 'Film muet', 3, 20, 't', 'Coupe le son du jeu et continue normalement.', 'Tu remets le son.', ''],
  ['crabe', 'Démarche de crabe', 3, 10, 'l', 'Traverse une plage entière en pas de côté.', 'Tu marches tout droit.', 'vice'],
  ['garde', 'Garde du corps secret', 3, 10, 't', 'Protège un passant qui ne t’a rien demandé.', 'Il lui arrive quelque chose.', 'vice'],
  ['chaises', 'Chaises musicales', 3, 30, 't', 'Toutes les trois minutes, prends le premier véhicule venu.', 'Tu choisis au lieu de prendre le premier.', ''],
].map(([id, name, lvl, min, kind, rule, fail, zone]) => ({ id, name, lvl, min, kind, rule, fail, zone }));

const CHAOS = [
  'Interdiction d’ouvrir la carte', 'Première voiture trouvée, pas une autre', 'Marche arrière obligatoire', 'Aucune arme à feu',
  'Klaxon à chaque virage', 'Vue la plus proche obligatoire', 'Interdit de courir', 'Seulement des deux-roues',
  'Change de véhicule toutes les 3 minutes', 'Pas de radio', 'Radio au maximum', 'Interdit de rouler sur l’autoroute',
  'Tourne toujours à droite', 'Tenue choisie les yeux fermés', 'Saute avant d’entrer dans un véhicule', 'Interdit de freiner',
  'Seulement des petites rues', 'Respecte tous les feux rouges', 'Suis la première voiture rouge', 'Pas de soin',
  'Interdit de doubler', 'Seulement par l’eau si c’est possible', 'Une photo à chaque arrêt', 'Le partenaire décide de la direction',
  'Le plus gros véhicule possible', 'Le plus petit véhicule possible', 'Interdit de passer deux fois au même endroit',
  'Commente tout à voix haute', 'Immobile 10 secondes après chaque choc', 'Joue en silence complet',
];
const GEN_VEHICLES = ['à pied', 'à vélo', 'à moto', 'en bateau', 'en camion', 'en citadine', 'en voiture de sport', 'en taxi', 'en pick-up', 'avec le premier véhicule venu'];
const GEN_GOALS = ['fais le tour de la zone', 'prends trois belles photos', 'trouve un endroit que tu ne connais pas', 'rejoins la zone voisine', 'reste dix minutes sans incident', 'trouve le point le plus haut'];

// ---------- Codes : nom | flèches | défi | 1 = concordant sur plusieurs guides | remarque ----------
const V = '←↑→↓←', F = '↓↓↑→→↑←←';
const RAW = {
  'Joueur et monde': `250 000 $|↑→↓←↑←↓→|Finir l’histoire|1
Concentration illimitée|↓↑↑↓↑↓↑↓↑→|Finir l’histoire|1
Gilet pare-balles|↓↑←↑↑↑↑↑↓↓|100 entraînements|1
Ivre|↑←→↑↑←→↑←→|Dépenser 2 500 $ en alcool|1
Augmenter la chaleur (Heat)|←↓→↓↑↓↑|Semer 25 fois trois étoiles|1
Augmenter l’indice de recherche|←↓→↓↑→↑|Semer 50 fois trois étoiles|1
Aucun dégât de chute|↓↑↑↑↑↑↑↑↓|Survivre à 20 chutes d’environ 12 m
Parachute|→↑←↑→↑←↑→|50 sauts de plus de 90 m
Réparer le véhicule|→↓↓→↓→→↓|Gagner 10 courses
Nitro illimitée|→↓↓→↓→→←|50 cascades
Changer la météo|↓→↑↓→↑→|Finir l’histoire, ou révéler la carte|1|Les guides ne donnent pas tous le même défi.
Avancer l’heure|↓→↑↓→↑↑|Trouver 10 montres
Figer l’heure|↓→↑↓→↑←|Trouver 20 montres`,
  'Armes et combat': `Munitions au max|↓↑→↓←←↑↑↓←|25 médailles de bronze au tir|1
Munitions infinies|↓↑→↓←←↑↓↓↓|25 médailles d’argent au tir|1
Sans recharger|↓↑→↓←←↑↓↓↑|25 médailles d’or au tir|1
Coups qui projettent|↓↑←←→↓↓↑↓|Finir l’histoire|1
Ballons explosifs|↓↑←←→↓↓↑→|Toucher 20 ennemis à l’explosif|1
Voiture qui projette|↓↑←←→↓←↑↓|25 victimes en véhicule|1
Bouteilles explosives|↓↑←←→↓↓↑←|Lancer 100 Molotov
Fusil explosif|↓↑→↓←↓↑→↓←|Toucher 100 ennemis à l’explosif
Munitions incendiaires|↓↑→↓←↓↑→↓↓|Brûler 100 ennemis
Hauners H-AT|→↑←↑→↑←↑↑|Détruire 100 véhicules
Toutes les armes explosives|→↑←↑→↑←↑←|Lancer 100 grenades||Contesté : un guide signale une version qui finit par →, comme le Parachute.`,
  'Véhicules': `Maibatsu Boomazoom|${V}←↑←|5 défis Shopping|1
MTL Pumper (pompiers)|${V}→→↑|Le découvrir dans le menu Progrès|1
HVY Bulldozer|${V}→→↓|Le découvrir dans le menu Progrès|1
Ambulance|${V}→→→|La découvrir dans le menu Progrès
Taxi|${V}→→←|5 défis Sport
Brimstone Golfer|${V}→↑↓|Tous les défis Sport
Airboat 09|${V}↓↑→|5 défis Survie
Rhino (char)|${V}→←↑|Tous les défis Survie
Speeder 700 GT|${V}↓↑↑|5 défis Combat
Bravado Banshee|${V}→↑←|Tous les défis Combat||Un guide commence ce code par ↓ au lieu de ←.
Tuff BMX|${V}←↑→|5 défis Fitness
’65 Vapid Dominator|${V}→←→|Tous les défis Fitness
Sea Sparrow|${V}↑↑→|5 défis Exploration
Carbon RS|${V}←↑↑|Tous les défis Exploration
Lapwing Mallard|${V}↑↑↑|5 défis Véhicule
Progen Emerus|${V}→↑→|Tous les défis Véhicule
Maibatsu Sanchez|${V}←→↑|5 défis Criminel
Zombie Bobber|${V}←↑↓|Tous les défis Criminel
Truffade Thrax|${V}→↑↑|Tous les défis Shopping
Flamant gonflable|${V}↓↑↓|Détruire 50 flamants de contrebande
P-996 Lazer (avion)|${V}↑↑↓|Terminer tous les défis`,
  'Filtres d’image': `Cataclysm|${F}→→|Découvrir Martha’s Vamos|1
Dollhouse|${F}↓→|8 h avec ton partenaire|1
Faded Glory|${F}←→|50 magasins volés à deux|1
Videotape|${F}→↓|50 activités à deux||Un guide le fait finir par ←, comme Dark Mirror.
Dark Mirror|${F}→←|500 000 $ de véhicules vendus
Golden Hour|${F}↑↑|4 h main dans la main
Powdered Sugar|${F}↑→|Scanner tous les débris spatiaux||Contesté : une version finit par ↓, comme Pinhole.
Pinhole|${F}↑↓|25 opérations de gang à deux
Neon Jungle|${F}↑←|Découvrir 16 véhicules Girlypop||Un guide oublie une flèche dans ce code.
Yesteryear|${F}→↑|Découvrir le Ridgeway
Migraine|${F}↓↑|6 min avec six étoiles
Bubblegum|${F}↓↓|24 cartes Flamingos
Fast Forward|${F}↓←|50 méditations
Fisheye|${F}←↑|100 poissons
Pixel Art|${F}←↓|250 000 $ d’objets de collection vendus
Hellscape|${F}←←|Voler 100 véhicules de police`,
};
const CODES = Object.entries(RAW).flatMap(([cat, t]) => t.split('\n').map(l => {
  const [name, seq, unlock, ok, note] = l.split('|');
  return { id: name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase(), cat, name, seq, unlock, ok: !note, note: note || '' };
}));

// ---------- Braquages (lvl : classement du site, de 1 à 6) ----------
const ROBS = [
  { id: 'superette', name: 'Supérette ou station-service', lvl: 1, min: 500, max: 2000, nb: '91', ch: 'Dès le début (chapitre 1)', stars: 'Faible',
    why: 'Peu de sécurité et une sortie toujours proche.', tips: ['Cache ton visage avant d’entrer.', 'Prends l’argent de l’arrière-boutique avant la caisse.', 'Quitte la zone avant de t’arrêter.'] },
  { id: 'gages', name: 'Prêteur sur gages', lvl: 2, min: 500, max: 12000, nb: 'Environ 15', ch: 'Chapitre 2, après « Coffee Break »', stars: '2 étoiles si tu casses',
    why: 'Meilleur butin, mais casser une vitrine ou une porte attire vite la police.', tips: ['Cherche le coffre, pas seulement les vitrines.', 'Compare les receleurs avant de vendre.'], check: 'Le gain minimum varie de 500 à 1 000 $ selon les guides.' },
  { id: 'distributeur', name: 'Distributeur de billets', lvl: 2, min: 6300, max: 22500, nb: 'Non indiqué', ch: 'Chapitre 3', stars: '2 étoiles',
    why: 'Rapide, mais il faut le bon véhicule et une route dégagée.', tips: ['Viens avec un pick-up équipé d’un treuil.', 'Prépare un endroit calme pour finir le travail.'], check: 'Gains donnés par un seul guide.' },
  { id: 'bijouterie', name: 'Bijouterie', lvl: 3, min: 1000, max: 25000, nb: 'Environ 20', ch: 'Chapitre 3', stars: 'Non indiqué',
    why: 'Alarme, caméras et butin à revendre : il faut un peu de méthode.', tips: ['Décide avant d’entrer : discret ou rapide.', 'N’oublie pas le coffre du fond.', 'Tu peux en enchaîner plusieurs.'] },
  { id: 'prets', name: 'Boutique de prêt', lvl: 3, min: 2000, max: 25000, nb: '7', ch: 'Chapitre 3, après « Credit Check »', stars: '3 étoiles en force',
    why: 'Sécurité moyenne, plus élevée à Little Cuba.', tips: ['Garde une tenue de rechange dans le coffre.', 'La plupart rapportent entre 5 000 et 15 000 $.'] },
  { id: 'fourgon', name: 'Fourgon blindé', lvl: 4, min: 6300, max: 9720, nb: 'Variable, à Vice City', ch: 'Chapitre 2, après une mission annexe', stars: '2 à 3 étoiles',
    why: 'La cible bouge, est protégée, et tout se passe en pleine rue.', tips: ['Bloque sa route avant d’agir.', 'Repère d’abord une sortie sans embouteillage.'], check: 'Gains donnés par un seul guide.' },
  { id: 'gang', name: 'Repaire de gang', lvl: 4, min: 2800, max: 47200, nb: '39', ch: 'Dès le chapitre 1, puis au fil des rencontres', stars: 'Aucune si tu restes discret',
    why: 'Très variable : certains sont simples, d’autres très bien gardés.', tips: ['Entre discrètement.', 'Prends les objets de valeur en premier.', 'Ne traîne pas : des renforts arrivent.'], check: 'Les guides ne sont pas d’accord sur le moment où ils se débloquent.' },
  { id: 'petitebanque', name: 'Petite banque', lvl: 5, min: 5000, max: 45000, nb: '14', ch: 'Chapitre 3, après « Credit Check »', stars: 'Non indiqué',
    why: 'Billets marqués et caméras dont les images sont souvent hors d’atteinte.', tips: ['Emporte le brouilleur obtenu dans « Credit Check ».', 'Vide le tiroir-caisse et le coffre.', 'Pars vite.'] },
  { id: 'chambreforte', name: 'Chambre forte de grande banque', lvl: 6, min: 65000, max: 205000, nb: '8', ch: 'Fin du chapitre 4, mission facultative « That’s Where the Money Is »', stars: '4 étoiles dès l’entrée, peut-être 5',
    why: 'Le plus gros coup : grosse réponse policière et butin trop lourd pour une seule personne.', tips: ['Viens avec ton partenaire.', 'Attends le passage du fourgon : c’est là que le coffre s’ouvre.', 'Prévois une voiture avec beaucoup de place.', 'Décide de ta fuite avant d’entrer.'], check: 'Un guide parle de 4 étoiles, un autre va jusqu’à 5.' },
];
const ROB_LVL = ['', 'Très facile', 'Facile', 'Moyen', 'Difficile', 'Très difficile', 'Hyper difficile'];

// ---------- Police ----------
const STARS = [
  { name: 'Un avertissement', diff: 'Facile', who: 'Quelques agents et une ou deux voitures.', how: 'Quitte leur champ de vision, change de rue et attends caché.', avoid: 'Ne tire pas : tu ferais monter le niveau.' },
  { name: 'La poursuite commence', diff: 'Assez facile', who: 'Davantage de voitures et d’agents à tes trousses.', how: 'Prends des petites rues, puis change de véhicule hors de leur vue.', avoid: 'Évite les grands axes, où l’on te repère de loin.' },
  { name: 'La ville est en alerte', diff: 'Moyen', who: 'Armes plus lourdes, gilets, barrages et unités canines.', how: 'Change de voiture et de tenue, puis sors de la zone de recherche.', avoid: 'Ne fonce pas dans un barrage.', check: 'Le moment où l’hélicoptère arrive varie : 3 ou 4 étoiles selon les guides.' },
  { name: 'Les unités spéciales', diff: 'Difficile', who: 'Unités d’intervention, hélicoptères et blindés.', how: 'Cherche un lieu couvert : tunnel, parking ou bâtiment. Sépare-toi de ton partenaire.', avoid: 'Ne reste pas à découvert.' },
  { name: 'La chasse', diff: 'Très difficile', who: 'Unités très agressives et routes entièrement bloquées.', how: 'Oublie les routes : passe par l’eau, les bois ou les toits.', avoid: 'Ne garde pas le véhicule du braquage.' },
  { name: 'Tout l’État te cherche', diff: 'Presque impossible', who: 'La zone de recherche couvre toute la carte. Un guide signale aussi l’armée.', how: 'Survis le plus longtemps possible. Les méthodes habituelles ne suffisent plus.', avoid: 'Ne viens jamais ici avec beaucoup de liquide sur toi.', check: 'D’après les guides, seule la mort ou l’arrestation y met fin. Des joueurs signalent de rares exceptions.' },
];
const HEAT = [
  ['visage', 'Visage', 'user', 'Mets un masque, des lunettes ou un chapeau. Une nouvelle coupe marche aussi.'],
  ['tenue', 'Tenue', 'shirt', 'Change toute ta tenue. Retirer seulement un chapeau ne suffit pas.'],
  ['voiture', 'Véhicule', 'car', 'Repeins-le au Pay ’n’ Spray ou prends-en un autre.'],
  ['arme', 'Arme', 'target', 'Range-la. Les armes longues restent visibles : mets-les dans le coffre.'],
  ['duo', 'Partenaire', 'users', 'Séparez-vous le temps que la police vous oublie.'],
  ['camera', 'Caméra', 'camera', 'Détruis l’enregistrement sur place. S’il est stocké en ligne, tu ne peux pas l’effacer.'],
];
const STAR_STATES = [
  ['Creuses', 'Un crime est signalé, mais la police ne sait pas qui l’a commis.'],
  ['Grises', 'La police connaît une partie de ton signalement.'],
  ['Blanches', 'Tu es poursuivi.'],
  ['Clignotantes', 'La police t’a perdu de vue, mais te cherche encore.'],
  ['Rouges', 'Il reste de la chaleur : tu peux être reconnu.'],
];
