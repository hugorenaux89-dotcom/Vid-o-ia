// 40 défis maison en plus, puis les défis liés à un trajet sur la carte.
CHALLENGES.push(...[
  ['bus', 'Chauffeur de bus', 0, 20, 't', 'Conduis un gros véhicule et marque un arrêt tous les trois carrefours.', 'Tu oublies un arrêt.', 'vice'],
  ['echassier', 'Ornithologue', 0, 30, 'l', 'Observe cinq oiseaux différents.', 'L’un d’eux s’envole par ta faute.', 'grassrivers'],
  ['brunch', 'Tournée des bars', 0, 25, 'l', 'Entre dans trois bars ou restaurants différents à pied.', 'Tu prends un véhicule.', 'vice'],
  ['reflet', 'Photographe d’eau', 0, 15, 'l', 'Photographie un reflet dans l’eau dans trois lieux différents.', 'Une photo floue.', 'keys'],
  ['ferme', 'Vie à la ferme', 0, 20, 't', 'Passe vingt minutes dans les champs, sans toucher à une route.', 'Tu roules sur le bitume.', 'ambrosia'],
  ['train', 'Passager', 0, 20, 'l', 'Voyage en train du départ jusqu’à un autre comté.', 'Tu sautes en route.', ''],
  ['garde-robe', 'Défilé', 0, 15, 'l', 'Essaie cinq tenues et photographie-les toutes.', 'Deux tenues se ressemblent.', 'vice'],
  ['golfeur', 'Swing tranquille', 0, 30, 'l', 'Joue quelques trous de golf sans perdre une balle dans l’eau.', 'Plouf.', ''],
  ['camping', 'Nuit en forêt', 0, 15, 't', 'Passe une nuit entière du jeu dans la forêt.', 'Tu rentres en ville.', 'kalaga'],
  ['plaque', 'Même marque', 0, 20, 'l', 'Trouve et photographie cinq véhicules de la même marque.', 'Deux marques différentes.', ''],

  ['cascadeur-moto', 'Cascadeur', 1, 20, 'l', 'Enchaîne trois sauts à moto sans tomber.', 'Une chute.', 'gellhorn'],
  ['dernier-metro', 'Le dernier train', 1, 15, 'l', 'Rattrape un train en marche et monte dessus.', 'Le train t’échappe.', ''],
  ['drift', 'Glisse contrôlée', 1, 15, 'l', 'Prends dix virages en dérapage sans rien toucher.', 'Un contact.', 'vice'],
  ['alligator', 'Voisins à écailles', 1, 15, 't', 'Reste près d’un alligator sans le blesser ni être mordu.', 'Une morsure.', 'grassrivers'],
  ['remorque', 'Dépanneur', 1, 25, 'l', 'Remorque une voiture jusqu’à un garage sans la décrocher.', 'La voiture se décroche.', ''],
  ['heliport', 'Pilote urbain', 1, 20, 'l', 'Pose un hélicoptère sur trois toits différents.', 'Une pale touche un mur.', 'vice'],
  ['zigzag', 'Entre les îles', 1, 20, 'l', 'Passe en bateau sous cinq ponts sans ralentir.', 'Tu touches un pilier.', 'keys'],
  ['boueux', 'Couvert de boue', 1, 15, 'l', 'Salis entièrement ta voiture, puis fais-la laver.', 'Elle est détruite avant.', 'ambrosia'],
  ['echange', 'Troc', 1, 40, 'l', 'Pars avec la pire voiture et finis avec la plus belle, en changeant cinq fois.', 'Une étoile en route.', ''],
  ['sprint', 'Sprint des feux', 1, 10, 'l', 'Traverse tout un quartier sans jamais t’arrêter ni griller un feu.', 'Un arrêt ou un feu grillé.', 'vice'],
  ['plongeur', 'Apnée', 1, 15, 'l', 'Trouve un objet au fond de l’eau et remonte avec.', 'Tu te noies.', 'keys'],
  ['billard', 'Rentrée gagnante', 1, 20, 'l', 'Gagne une partie de billard sans rater deux coups de suite.', 'Deux ratés de suite.', ''],

  ['cinq-etoiles', 'Hôtel cinq étoiles', 2, 10, 'l', 'Atteins cinq étoiles, puis sème tout le monde.', 'Mort ou arrestation.', 'vice'],
  ['bijoux', 'Gants blancs', 2, 30, 'l', 'Cambriole une bijouterie sans être repéré.', 'L’alarme sonne.', 'vice'],
  ['couteau', 'Vol en lame', 2, 15, 'l', 'Passe entre deux immeubles avec l’avion sur la tranche.', 'Tu t’écrases.', 'vice'],
  ['convoi', 'Le fourgon', 2, 30, 'l', 'Braque un fourgon blindé sans perdre ta voiture de départ.', 'Ta voiture est détruite.', ''],
  ['un-chargeur', 'Un seul chargeur', 2, 20, 'l', 'Termine une fusillade sans jamais recharger.', 'Tu recharges.', ''],
  ['taxi-police', 'Taxi de police', 2, 10, 't', 'Roule dix minutes dans une voiture de police volée.', 'Tu en sors.', 'vice'],
  ['invisible', 'Journée invisible', 2, 60, 't', 'Joue une heure sans jamais avoir d’étoile.', 'Une étoile.', ''],
  ['duo', 'Inséparables', 2, 60, 't', 'Garde ton partenaire avec toi pendant une heure, en vie et content.', 'Vous vous séparez.', ''],
  ['sans-vue', 'Première personne', 2, 45, 't', 'Joue uniquement en vue à la première personne.', 'Tu changes de vue.', ''],
  ['pauvre', 'De zéro à 10 000 $', 2, 45, 'l', 'Pars les poches vides et gagne 10 000 $ sans braquer de banque.', 'Mort ou arrestation.', ''],

  ['canard', 'Le petit train', 3, 15, 't', 'Suis un camion en restant toujours à la même distance.', 'Tu le doubles ou tu le perds.', ''],
  ['danse', 'Dernier sur la piste', 3, 10, 't', 'Reste en boîte de nuit et ne quitte jamais la piste.', 'Tu sors de la piste.', 'vice'],
  ['guide', 'Guide touristique', 3, 20, 'l', 'Fais visiter cinq lieux à ton partenaire en commentant à voix haute.', 'Un silence de plus de dix secondes.', 'vice'],
  ['miroir', 'Jumeaux', 3, 20, 'l', 'Trouve un passant habillé presque comme toi et suis-le.', 'Il s’enfuit.', 'vice'],
  ['brouette', 'Livraison fragile', 3, 15, 'l', 'Transporte une voiture sur un camion à plateau sans qu’elle tombe.', 'Elle tombe.', ''],
  ['poli', 'Trop poli', 3, 15, 't', 'Laisse passer absolument tout le monde, même quand tu as la priorité.', 'Tu forces le passage.', 'vice'],
  ['golf-rue', 'Mini-voiture, maxi-route', 3, 20, 'l', 'Traverse une ville en voiturette de golf.', 'Tu changes de véhicule.', ''],
  ['drame', 'Scène de film', 3, 10, 'l', 'Saute de ta voiture juste avant qu’elle tombe à l’eau, puis marche sans te retourner.', 'Tu te retournes.', 'keys'],
].map(([id, name, lvl, min, kind, rule, fail, zone]) => ({ id, name, lvl, min, kind, rule, fail, zone })));
const SITE_N = CHALLENGES.length; // défis maison, sans les trajets
CHALLENGES.push(...TRAJETS.map(([id, name, lvl, mode, stops, rule, fail]) => ({ id: 'map-' + id, name, lvl, min: TRAJET_MIN[id], kind: 'l', rule, fail, zone: '', trip: { mode, stops } })));
const TRIPS = CHALLENGES.filter(c => c.trip), TOTAL = CHALLENGES.length;
