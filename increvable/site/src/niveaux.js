// ─────────── TOUS LES RÉGLAGES DU JEU SONT ICI ───────────
// Les 10 niveaux ont le même nom et la même couleur dans toutes les disciplines.
export const NIVEAUX = [
  { nom: 'Débutant', couleur: '#7a7d86', phrase: 'Tout le monde commence ici.' },
  { nom: 'Motivé', couleur: '#d9622b', phrase: 'La première braise est allumée.' },
  { nom: 'Régulier', couleur: '#e0591f', phrase: 'Tu reviens. C’est ça, la force.' },
  { nom: 'Solide', couleur: '#e65216', phrase: 'Plus rien ne te fait trembler.' },
  { nom: 'Costaud', couleur: '#ec4b0f', phrase: 'Ça commence à se voir.' },
  { nom: 'Athlète', couleur: '#ee4409', phrase: 'Ton corps suit le rythme.' },
  { nom: 'Guerrier', couleur: '#e63d05', phrase: 'Tu ne recules plus.' },
  { nom: 'Machine', couleur: '#da3603', phrase: 'Rien ne t’arrête.' },
  { nom: 'Titan', couleur: '#cb2f00', phrase: 'Le sol tremble quand tu arrives.' },
  { nom: 'Inarrêtable', couleur: '#b82800', phrase: 'Le dernier. Le plus dur.' },
];
// Un mouvement :
//   nom : mot affiché ; dit : mot de la voix (si différent) ; muscles : texte ; f : force de chaque groupe de muscles, de 0 à 1
//   aide : deux conseils ; erreur : à éviter ; facile : version plus simple ; lat : piste (-1 gauche, 1 droite)
//   tenir : secondes de maintien ; pre : secondes pour arriver ; libre : ne compte pas dans le nombre ; fixe : secondes entre deux ; mini : secondes au minimum entre deux
//   genre : claque, saut, demi, negative, milieu, explosif, sol, genoux, temps ; p : réglages de la pose
const pec = { pectoraux: 1, triceps: 1 }, DOS = { dos: 1, biceps: .9, avantbras: .35 }, JAMBES = { cuisses: 1, fessiers: 1 };
const M = (nom, muscles, f, aide, erreur, o = {}) => ({ nom, muscles, f, aide, erreur, ...o });
export const DISCIPLINES = {
  pompes: { nom: 'Pompes', un: 'pompe', voies: 3, materiel: '', place: 'Pose ton téléphone au sol, devant ta tête.', slogan: 'Aucun matériel', fini: 'Inarrêtable aux pompes',
    securite: ['Échauffe tes poignets, tes coudes et tes épaules.', 'Pose ton téléphone au sol, juste devant ta tête, écran vers toi. Monte le son.'],
    mouvements: {
      B: M('Bas', 'Pectoraux, triceps, épaules', pec, ['Descends la poitrine près du sol, puis tends les bras.', 'Garde le corps bien droit, de la tête aux pieds.'], 'Fesses en l’air ou dos creux.', { id: 'bas' }),
      G: M('Gauche', 'Pectoral et triceps gauches', pec, ['Descends en portant ton poids vers le bras gauche.', 'Remonte au milieu.'], 'Tourner le bassin.', { id: 'gauche', lat: -1 }),
      D: M('Droite', 'Pectoral et triceps droits', pec, ['Descends en portant ton poids vers le bras droit.', 'Remonte au milieu.'], 'Tourner le bassin.', { id: 'droite', lat: 1 }),
      L: M('Large', 'Surtout les pectoraux', { pectoraux: 1, triceps: .35, epaules: .5 }, ['Écarte les mains plus que les épaules.', 'Descends lentement, poitrine ouverte.'], 'Coudes à la hauteur des oreilles.', { id: 'large', special: 1, p: { ecart: 1.22 } }),
      S: M('Serrée', 'Surtout les triceps', { triceps: 1, pectoraux: .5 }, ['Mets les mains sous la poitrine.', 'Garde les coudes près du corps.'], 'Écarter les coudes.', { id: 'serree', special: 1, p: { ecart: .56 } }),
      l: M('Lente', 'Pectoraux, triceps', pec, ['Descends en presque 3 secondes.', 'Remonte à vitesse normale.'], 'Tomber à la fin.', { id: 'lente', special: 1, pre: 2.6 }),
      b: M('Tiens en bas', 'Pectoraux, ventre', { pectoraux: 1, triceps: .9 }, ['Bloque juste au-dessus du sol.', 'Serre le ventre et respire.'], 'Poser le ventre.', { id: 'tenir', special: 1, tenir: 2 }),
      h: M('Tiens en haut', 'Épaules, ventre', { epaules: 1, triceps: .4, pectoraux: .25 }, ['Bras tendus, ventre serré.', 'Ne bouge plus. Ça ne compte pas comme une pompe.'], 'Laisser tomber le bassin.', { id: 'haut', special: 1, tenir: 2.5, libre: 1 }),
      C: M('Claque !', 'Pectoraux, triceps', pec, ['Pousse fort, décolle les mains et claque.', 'Atterris coudes souples.'], 'Atterrir bras raides.', { id: 'claquee', dit: 'Claque', special: 1, genre: 'claque', mini: 1.5, facile: 'B' }),
    },
    // but : nombre pour l'épreuve ; tempo → tempoFin : secondes entre deux mouvements ; ordre : suite répétée ; suite : liste exacte ; tenir : secondes de maintien
    niveaux: [
      { but: 8, tempo: 3.0, tempoFin: 2.4, ordre: 'B', aide: 'Tu peux poser les genoux au sol à ce niveau.' },
      { but: 10, tempo: 2.8, tempoFin: 2.1, ordre: 'BBBbBh', tenir: 2, aide: 'Tu peux poser les genoux au sol à ce niveau.' },
      { but: 12, tempo: 2.6, tempoFin: 1.9, ordre: 'BGDbBGDh', tenir: 2 }, { but: 14, tempo: 2.4, tempoFin: 1.7, ordre: 'BGDLbGDBLh', tenir: 2 },
      { but: 16, tempo: 2.2, tempoFin: 1.5, ordre: 'BGDSLbGDlSh', tenir: 2.5 }, { but: 18, tempo: 2.0, tempoFin: 1.35, ordre: 'BGDCSbGDLCl', tenir: 2.5 },
      { but: 20, tempo: 1.9, tempoFin: 1.2, ordre: 'BGDCbSGDLClGDB', tenir: 3 }, { but: 21, tempo: 1.8, tempoFin: 1.1, ordre: 'CGDSbCGDLlCGDSb', tenir: 3 },
      { but: 23, tempo: 1.7, tempoFin: 1.0, ordre: 'CGDCbSGDCLlCGDSCb', tenir: 3 }, { but: 25, tempo: 1.6, tempoFin: .9, ordre: 'CGDSCbGDCLClGDCSbCC', tenir: 3.5 },
    ], entrainements: [{ part: .6, lent: 1.1 }, { part: .8, lent: 1.1 }, { part: 1, lent: 1.15 }], eclairs: ['BCBCBCBBCBC', 'bhbhb'], test: 'Fais le plus de pompes possible, sans pause.' },

  tractions: { nom: 'Tractions', un: 'traction', voies: 1, materiel: 'barre', place: 'Pose ton téléphone à 2 ou 3 mètres.', slogan: 'Une barre', fini: 'Inarrêtable aux tractions',
    securite: ['Vérifie que ta barre tient ton poids. Ne saute pas dessus.', 'Garde de la place sous tes pieds.', 'Pose ton téléphone contre un mur, à 2 ou 3 mètres. La voix annonce tout.'],
    mouvements: {
      S: M('Suspendu', 'Avant-bras, dos', { avantbras: 1, dos: .6 }, ['Bras tendus, épaules actives.', 'Ne bouge plus et respire.'], 'Épaules collées aux oreilles.', { id: 'suspendu', special: 1, tenir: 10, genre: 'suspendu', libre: 1 }),
      N: M('Descente lente', 'Dos, biceps', DOS, ['Monte avec une chaise, menton au-dessus de la barre.', 'Descends en 4 secondes, sans te laisser tomber.'], 'Lâcher d’un coup à la fin.', { id: 'negative', special: 1, genre: 'negative' }),
      T: M('Traction', 'Dos, biceps', DOS, ['Paumes vers l’avant, monte le menton au-dessus de la barre.', 'Redescends jusqu’aux bras tendus.'], 'Balancer les jambes.', { id: 'traction', dit: 'Tire' }),
      P: M('Paumes vers toi', 'Biceps, dos', { biceps: 1, dos: .8, avantbras: .3 }, ['Paumes vers ton visage, mains à largeur d’épaules.', 'Tends bien les bras en bas.'], 'Ne pas tendre les bras en bas.', { id: 'paumes', dit: 'Paumes vers toi', p: { paumes: 1, ecart: .78 } }),
      L: M('Large', 'Haut du dos', { dos: 1, epaules: .5, biceps: .3 }, ['Mains plus larges que les épaules.', 'Monte la poitrine vers la barre.'], 'Tirer la barre derrière la nuque.', { id: 'tlarge', special: 1, p: { ecart: 1.45 } }),
      E: M('Serrée', 'Bas du dos large, biceps', { dos: 1, biceps: 1 }, ['Mains rapprochées.', 'Descends les coudes vers les côtes.'], 'Arrondir les épaules.', { id: 'tserree', special: 1, p: { ecart: .48 } }),
      H: M('Tiens en haut', 'Biceps, dos', DOS, ['Menton au-dessus de la barre, bloque.', 'Garde les coudes vers le bas.'], 'Poser le menton sur la barre.', { id: 'thaut', special: 1, tenir: 2 }),
      M: M('Tiens au milieu', 'Biceps, dos', { biceps: 1, dos: .7, avantbras: .5 }, ['Coudes à angle droit, bloque.', 'Serre tout le corps.'], 'Glisser petit à petit.', { id: 'milieu', special: 1, tenir: 2, libre: 1, cible: .52 }),
      G: M('Genoux levés', 'Ventre', { ventre: 1, cotes: .5, avantbras: .4 }, ['Suspendu, monte les genoux à la hanche.', 'Redescends lentement.'], 'Prendre de l’élan.', { id: 'genoux', special: 1, genre: 'genoux', libre: 1, fixe: 1.8 }),
      X: M('Explosive', 'Dos, biceps', DOS, ['Monte très vite, poitrine vers la barre.', 'Redescends sous contrôle.'], 'Se laisser tomber.', { id: 'texplosive', special: 1, genre: 'explosif', pre: .7, facile: 'T' }),
      _: M('Au sol', 'Repos', {}, ['Pose les pieds.', 'Change de prise.'], '', { id: 'sol', tenir: 6, libre: 1, genre: 'sol' }),
    },
    niveaux: [
      { but: 20, unite: 's', suite: 'S', tempo: 1, tempoFin: 1 }, { but: 4, suite: 'NNNN', tempo: 8, tempoFin: 8, aide: 'Il te faut une chaise solide sous la barre.' }, { but: 2, suite: 'TTS', tempo: 5, tempoFin: 5 }, { but: 4, suite: 'TTTT', tempo: 4.8, tempoFin: 4.8, aide: 'Paumes vers l’avant ou vers toi : comme tu préfères.' },
      { but: 5, suite: 'TTTTH', tempo: 4.6, tempoFin: 4.2, tenir: 2 }, { but: 6, suite: 'TTT_PPP', tempo: 4.4, tempoFin: 4.0 }, { but: 8, suite: 'TTTT_LLLLGGGG', tempo: 4.2, tempoFin: 3.8 }, { but: 10, suite: 'TTTTTM_EEEEEM', tempo: 4.0, tempoFin: 3.6, tenir: 2 },
      { but: 12, suite: 'XTTTTTXTTTTH', tempo: 3.8, tempoFin: 3.4, tenir: 3 }, { but: 15, suite: 'XTTTTXTTTTXTTTH', tempo: 3.6, tempoFin: 3.2, tenir: 4 },
    ], entrainements: [{ part: .6, lent: 1.1 }, { part: .8, lent: 1 }, { part: 1, lent: 1.1 }], eclairs: ['XXXXX', 'HMH'], elastique: 6, repos: 2, test: 'Fais le plus de tractions possible, sans lâcher la barre.' },

  squats: { nom: 'Squats', un: 'squat', voies: 3, materiel: '', place: 'Pose ton téléphone debout, à 2 mètres.', slogan: 'Aucun matériel', fini: 'Inarrêtable aux squats',
    securite: ['Échauffe tes chevilles, tes genoux et tes hanches.', 'Pour les squats sautés : atterris doucement, genoux dans l’axe des pieds.', 'Pose ton téléphone debout, à 2 mètres.'],
    mouvements: {
      S: M('Squat', 'Cuisses, fessiers', JAMBES, ['Envoie les fesses en arrière, comme pour t’asseoir.', 'Descends les cuisses à l’horizontale.'], 'Talons qui décollent.', { id: 'squat' }),
      b: M('Tiens en bas', 'Cuisses', { cuisses: 1, fessiers: .6 }, ['Bloque en bas, dos droit.', 'Pousse dans les talons.'], 'Mains appuyées sur les genoux.', { id: 'sbas', special: 1, tenir: 2 }),
      G: M('Fente gauche', 'Cuisse et fessier gauches', JAMBES, ['Grand pas devant avec la jambe gauche.', 'Descends le genou arrière près du sol.'], 'Genou avant qui rentre.', { id: 'fgauche', lat: -1, p: { fente: 1 }, genre: 'fente', mini: 2 }),
      D: M('Fente droite', 'Cuisse et fessier droits', JAMBES, ['Grand pas devant avec la jambe droite.', 'Descends le genou arrière près du sol.'], 'Genou avant qui rentre.', { id: 'fdroite', lat: 1, p: { fente: -1 }, genre: 'fente', mini: 2 }),
      L: M('Large', 'Intérieur des cuisses, fessiers', { adducteurs: 1, fessiers: 1, cuisses: .6 }, ['Pieds larges, pointes un peu dehors.', 'Pousse les genoux vers l’extérieur.'], 'Genoux qui rentrent.', { id: 'slarge', special: 1, p: { ecart: 1.65 } }),
      l: M('Lent', 'Cuisses', JAMBES, ['Descends en 3 secondes.', 'Remonte à vitesse normale.'], 'Tomber à la fin.', { id: 'slent', special: 1, pre: 2.6 }),
      d: M('Demi-remontée', 'Cuisses, fessiers', JAMBES, ['Descends, monte à moitié, redescends.', 'Puis remonte en entier.'], 'Aller trop vite.', { id: 'demi', special: 1, genre: 'demi' }),
      J: M('Saute !', 'Cuisses, mollets', { cuisses: 1, mollets: 1, fessiers: .8 }, ['Pousse fort et décolle.', 'Atterris doucement et redescends.'], 'Atterrir jambes raides.', { id: 'saute', dit: 'Saute', special: 1, genre: 'saut', mini: 1.35, facile: 'p' }),
      p: M('Pointe des pieds', 'Cuisses, mollets', { cuisses: 1, mollets: 1, fessiers: .8 }, ['Descends, puis remonte vite sur la pointe des pieds.', 'Sans aucun bruit.'], 'Basculer en avant.', { id: 'pointe', special: 1, genre: 'pointe', cache: 1 }),
    },
    niveaux: [
      { but: 10, suite: 'SSSSSSSSSS', tempo: 3.0, tempoFin: 2.6 }, { but: 12, suite: 'SSSbSSSbSSSb', tempo: 2.8, tempoFin: 2.4, tenir: 2 }, { but: 14, suite: 'SLSSbLSSLSbSLS', tempo: 2.7, tempoFin: 2.2, tenir: 2 }, { but: 16, suite: 'SGDLSbGDSLGDSbLS', tempo: 2.6, tempoFin: 2.1, tenir: 2 },
      { but: 18, suite: 'SGDlLSbGDSLlGDSbLS', tempo: 2.5, tempoFin: 2.0, tenir: 2 }, { but: 20, suite: 'SGDJLSbGDJlSLGDJSbLJ', tempo: 2.3, tempoFin: 1.8, tenir: 2 }, { but: 22, suite: 'SJGDdLSbJGDlSLJSGDSbJS', tempo: 2.1, tempoFin: 1.7, tenir: 2 },
      { but: 24, suite: 'SJGDdLSbGDJlSLGDSJSbLSSJ', tempo: 2.0, tempoFin: 1.5, tenir: 3 }, { but: 27, suite: 'JSGDdLSJbSSlSLJGDSSJbLSSSJJ', tempo: 1.8, tempoFin: 1.4, tenir: 3 }, { but: 30, suite: 'SGDLdSbSSlSLGDSSLSSGDbSSSJJJJJ', tempo: 1.7, tempoFin: 1.2, tenir: 3 },
    ], entrainements: [{ part: .6, lent: 1.1 }, { part: .8, lent: 1 }, { part: 1, lent: 1.05 }], eclairs: ['JSJSJSJSJSJ', 'bSbSb'], test: 'Fais le plus de squats possible, sans pause.' },

  abdos: { nom: 'Abdos', un: 'seconde', voies: 0, materiel: '', place: 'Pose ton téléphone au sol, sur le côté.', slogan: 'Aucun matériel', fini: 'Inarrêtable aux abdos',
    securite: ['Garde le bas du dos collé au sol, ou bien droit en planche.', 'Ne tire jamais sur ta nuque.', 'Pose ton téléphone au sol, sur le côté. La voix annonce tout.'],
    mouvements: {   // cycle : secondes pour un aller-retour (ou un côté)
      P: M('Planche', 'Ventre', { ventre: 1, cotes: .5, epaules: .3 }, ['Sur les avant-bras, corps bien droit.', 'Serre le ventre et les fesses.'], 'Dos creux.', { id: 'planche', genre: 'temps', pose: 'planche' }),
      g: M('Planche gauche', 'Côtés du ventre', { cotes: 1, ventre: .5, epaules: .3 }, ['Sur l’avant-bras gauche.', 'Garde les hanches hautes.'], 'Hanche qui tombe.', { id: 'pgauche', genre: 'temps', pose: 'cote', cote: 0 }),
      d: M('Planche droite', 'Côtés du ventre', { cotes: 1, ventre: .5, epaules: .3 }, ['Sur l’avant-bras droit.', 'Garde les hanches hautes.'], 'Hanche qui tombe.', { id: 'pdroite', genre: 'temps', pose: 'cote', cote: 1 }),
      R: M('Relevé', 'Haut du ventre', { ventre: 1, cotes: .3 }, ['Décolle les épaules du sol.', 'Souffle en montant.'], 'Tirer sur la nuque.', { id: 'releve', genre: 'temps', pose: 'releve', cycle: 2.3, dos: 1 }),
      J: M('Jambes levées', 'Bas du ventre', { ventre: 1, cotes: .3 }, ['Garde le bas du dos collé au sol.', 'Descends les jambes lentement.'], 'Dos qui se creuse.', { id: 'jambes', genre: 'temps', pose: 'jambes', cycle: 2.8, dos: 1 }),
      V: M('Genou-coude', 'Côtés du ventre', { cotes: 1, ventre: .8 }, ['Amène le coude vers le genou opposé.', 'Prends ton temps.'], 'Aller trop vite.', { id: 'velo', genre: 'temps', pose: 'velo', cycle: 1.25, alterne: 1, dos: 1 }),
      M: M('Grimpeur', 'Ventre, hanches', { ventre: 1, cotes: .5, epaules: .4 }, ['Position de pompe, un genou après l’autre vers la poitrine.', 'Garde les fesses basses.'], 'Fesses qui montent.', { id: 'grimpeur', genre: 'temps', pose: 'grimpeur', cycle: .62, alterne: 1 }),
      C: M('Tiens creux', 'Tout le ventre', { ventre: 1, cotes: .8, cuisses: .25 }, ['Colle le bas du dos au sol.', 'Décolle les bras et les jambes, et tiens.'], 'Creuser le dos.', { id: 'creux', genre: 'temps', pose: 'creux', dos: 1 }),
    },   // temps : [mouvement, secondes]
    niveaux: [
      { but: 20, temps: [['P', 20]] }, { but: 25, temps: [['R', 12], ['P', 13]] }, { but: 30, temps: [['P', 10], ['g', 10], ['d', 10]] }, { but: 35, temps: [['J', 10], ['P', 10], ['g', 8], ['d', 7]] }, { but: 40, temps: [['V', 10], ['J', 10], ['g', 10], ['d', 10]] },
      { but: 42, temps: [['V', 8], ['J', 8], ['M', 10], ['g', 8], ['d', 8]] }, { but: 45, temps: [['C', 8], ['V', 8], ['J', 8], ['M', 7], ['g', 7], ['d', 7]] }, { but: 48, temps: [['R', 6], ['V', 6], ['J', 6], ['C', 6], ['P', 6], ['g', 6], ['d', 6], ['M', 6]] },
      { but: 52, vite: .85, temps: [['J', 6], ['V', 6], ['C', 6], ['R', 6], ['M', 6], ['P', 5], ['g', 6], ['d', 6], ['M', 5]] }, { but: 55, vite: .8, temps: [['M', 5], ['P', 5], ['g', 5], ['d', 5], ['M', 5], ['R', 5], ['V', 5], ['J', 5], ['V', 5], ['C', 10]] },
    ], entrainements: [{ part: .6, lent: 1.1 }, { part: .8, lent: 1 }, { part: 1, lent: 1.15 }], eclairs: [[['M', 6], ['P', 5], ['M', 6]], [['C', 10], ['P', 10]]], test: 'Tiens la planche le plus longtemps possible.' },

  dips: { nom: 'Dips', un: 'dip', voies: 1, materiel: 'dips', place: 'Pose ton téléphone à 2 mètres.', slogan: 'Des barres ou une chaise', fini: 'Inarrêtable aux dips',
    securite: ['Prends un appui solide qui ne glisse pas. Une chaise doit être calée contre un mur.', 'Arrête si tu as mal à l’épaule.', 'Pose ton téléphone à 2 mètres. La voix annonce tout.'],
    mouvements: {
      D: M('Dip', 'Triceps, bas des pectoraux, épaules', { triceps: 1, pectoraux: .7, epaules: .4 }, ['Descends jusqu’aux coudes à angle droit.', 'Remonte bras tendus.'], 'Descendre trop bas.', { id: 'dip', dit: 'Descends' }),
      h: M('Tiens en haut', 'Triceps, épaules', { triceps: 1, epaules: .7 }, ['Bras tendus, épaules basses.', 'Ne bouge plus.'], 'Épaules aux oreilles.', { id: 'dhaut', special: 1, tenir: 2, libre: 1 }),
      b: M('Tiens en bas', 'Triceps, pectoraux', { triceps: 1, pectoraux: .9 }, ['Coudes à angle droit, bloque.', 'Garde les épaules basses.'], 'Se laisser pendre.', { id: 'dbas', special: 1, tenir: 2 }),
      l: M('Lent', 'Triceps, pectoraux', { triceps: 1, pectoraux: .8 }, ['Descends en presque 3 secondes.', 'Remonte à vitesse normale.'], 'Lâcher à la fin.', { id: 'dlent', special: 1, pre: 2.6 }),
      P: M('Penché', 'Surtout les pectoraux', { pectoraux: 1, triceps: .6 }, ['Penche le buste un peu en avant.', 'Garde le dos droit.'], 'Arrondir le dos.', { id: 'penche', special: 1, p: { pench: 1 } }),
      X: M('Explosif', 'Triceps, pectoraux', { triceps: 1, pectoraux: .8 }, ['Remonte le plus vite possible.', 'Ne lâche jamais les barres.'], 'Verrouiller les coudes d’un coup.', { id: 'dexplosif', special: 1, genre: 'explosif', post: .45, facile: 'D' }),
    },
    niveaux: [
      { but: 4, suite: 'DDDD', tempo: 3.6, tempoFin: 3.6 }, { but: 6, suite: 'DDDhDDDh', tempo: 3.4, tempoFin: 3.0, tenir: 2 }, { but: 8, suite: 'DDlDDhDlD', tempo: 3.2, tempoFin: 2.8, tenir: 2 }, { but: 9, suite: 'DbDlDhDDbD', tempo: 3.0, tempoFin: 2.7, tenir: 2 }, { but: 10, suite: 'DbDlDhDDbDl', tempo: 3.0, tempoFin: 2.5, tenir: 2 },
      { but: 12, suite: 'DPbDlPDhDPbDP', tempo: 2.8, tempoFin: 2.4, tenir: 2 }, { but: 14, suite: 'DXPbDlXDhPDbXDP', tempo: 2.7, tempoFin: 2.2, tenir: 2 }, { but: 16, suite: 'XDPbDlXPDhDXbPDDX', tempo: 2.5, tempoFin: 2.1, tenir: 3 }, { but: 18, suite: 'XDPbDXlPDhDbXPDDPDX', tempo: 2.4, tempoFin: 2.0, tenir: 3 }, { but: 20, suite: 'XDPDXDlPDXhPDXDDPDXDb', tempo: 2.2, tempoFin: 1.8, tenir: 4 },
    ], entrainements: [{ part: .6, lent: 1.1 }, { part: .8, lent: 1 }, { part: 1, lent: 1.12 }], eclairs: ['XDXDXDXD', 'bhbhb'], chaise: 5, test: 'Fais le plus de dips possible, sans pause.' },
};
export const CLES = Object.keys(DISCIPLINES);
// Échauffements : [mouvement, secondes]
const T = (nom, pose, cycle, aide, o = {}) => ({ nom, muscles: 'Échauffement', f: o.f || {}, aide: [aide, 'Va doucement, sans forcer.'], erreur: 'Aller trop vite.', genre: 'temps', pose, cycle, ...o });
export const ECHAUFFER = {
  c: T('Cercles des bras', 'cercles', 2.6, 'Fais de grands cercles avec les bras.', { d: 'debout', f: { epaules: .9 } }), e: T('Épaules haut et bas', 'epaules', 2, 'Monte les épaules, puis relâche.', { d: 'debout', f: { epaules: .7, dos: .7 } }), w: T('Poignets', 'poignets', 2, 'Tourne les poignets dans les deux sens.', { d: 'debout', f: { avantbras: 1 } }),
  k: T('Montées de genoux', 'genou', .8, 'Monte un genou après l’autre.', { d: 'debout', alterne: 1, f: { cuisses: .8 } }), t: T('Hanches', 'hanches', 2.4, 'Fais tourner les hanches.', { d: 'debout', f: { fessiers: .6 } }), v: T('Chevilles', 'chevilles', 1.6, 'Monte sur la pointe des pieds, puis redescends.', { d: 'debout', f: { mollets: 1 } }),
  P: T('Planche', 'planche', 0, 'Corps droit, ventre serré.', { d: 'abdos', f: { ventre: .8 } }), a: T('Dos rond, dos plat', 'chat', 3, 'À quatre pattes, arrondis le dos, puis remets-le plat.', { d: 'abdos', f: { dos: .6, ventre: .5 } }), o: T('Bassin', 'bassin', 2.4, 'Sur le dos, colle le bas du dos au sol, puis relâche.', { d: 'abdos', f: { ventre: .7 } }),
  B: T('Pompes lentes', '', 3, 'Descends lentement. Sur les genoux si tu veux.', { d: 'pompes', f: { pectoraux: .8, triceps: .8 } }), S: T('Squats lents', '', 2.5, 'Descends lentement.', { d: 'squats', f: { cuisses: .8, fessiers: .8 } }), s: T('Suspendu, pieds au sol', '', 0, 'Tiens la barre en gardant les pieds au sol.', { d: 'tractions', f: { avantbras: .7, dos: .5 }, p: { appui: 1 } }),
};
export const ECHAUFFEMENTS = { pompes: [['c', 15], ['w', 15], ['P', 15], ['B', 15]], dips: [['c', 15], ['w', 15], ['P', 15], ['B', 15]], tractions: [['c', 15], ['e', 15], ['s', 15], ['w', 15]], squats: [['v', 15], ['k', 15], ['t', 15], ['S', 15]], abdos: [['a', 20], ['o', 20], ['P', 20]] };
// Séances mélangées prêtes à jouer. niveau 0 = ton niveau
export const PRETES = [
  { nom: 'Tout en haut', dit: '8 pompes, 8 dips', blocs: [{ d: 'pompes', suite: 'BGDBLGDB', tempo: 2.1, tempoFin: 1.7 }, { d: 'dips', suite: 'DDDDDDDD', tempo: 2.5, tempoFin: 2.2 }] },
  { nom: 'Jambes en feu', dit: '10 squats, 6 fentes, 4 sautés', blocs: [{ d: 'squats', suite: 'SSSSSSSSSSGDGDGDJJJJ', tempo: 2.0, tempoFin: 1.7 }] },
  { nom: 'Sans matériel', dit: '8 pompes, 8 squats, 10 s de planche', blocs: [{ d: 'pompes', suite: 'BGDBLGDB', tempo: 1.9, tempoFin: 1.7 }, { d: 'squats', suite: 'SSLSSLSS', tempo: 2.0, tempoFin: 1.8 }, { d: 'abdos', temps: [['P', 10]] }] },
  { nom: 'Le retour', dit: '5 tractions, 8 pompes', blocs: [{ d: 'tractions', suite: 'TTTTT', tempo: 4.0, tempoFin: 3.8 }, { d: 'pompes', suite: 'BGDBLGDB', tempo: 1.9, tempoFin: 1.6 }] },
  { nom: 'Aucun bruit', dit: 'Aucun saut, parfait en appartement', blocs: [{ d: 'pompes', suite: 'lBlB', tempo: 3.0, tempoFin: 2.8 }, { d: 'squats', suite: 'lSlS', tempo: 3.0, tempoFin: 2.8 }, { d: 'abdos', temps: [['P', 10]] }] },
  { nom: 'Dernière minute', dit: 'Le plus dur de tes disciplines', blocs: null },
];
export const DEPART_MAX = 5;   // niveau le plus haut que le test peut conseiller
export const ETAPES = ['Apprendre', 'Vitesse', 'Répétition', 'Épreuve', 'Éclair explosif', 'Éclair maintien'];
export const unite = (d, n) => d === 'abdos' || (n && DISCIPLINES[d].niveaux[n - 1].unite === 's') ? 's' : DISCIPLINES[d].un;
export const compter = (d, n, nb) => { const u = unite(d, n), t = nb.toLocaleString('fr-FR'); return u === 's' ? `${t} s` : `${t} ${u}${nb > 1 ? 's' : ''}`; };
const codesDe = N => N.temps ? N.temps.map(x => x[0]) : [...(N.suite || N.ordre)];
export const mouvementsDe = (d, n) => [...new Set(codesDe(DISCIPLINES[d].niveaux[n - 1]))].filter(c => c !== '_');
export const nouveauxDe = (d, n) => { const avant = new Set(); for (let i = 1; i < n; i++) mouvementsDe(d, i).forEach(m => avant.add(m)); return mouvementsDe(d, n).filter(m => !avant.has(m)); };
export const premierNiveau = (d, c) => 1 + DISCIPLINES[d].niveaux.findIndex((_, i) => mouvementsDe(d, i + 1).includes(c));
export const prevuDe = (d, n, etape) => { const D = DISCIPLINES[d], N = D.niveaux[n - 1]; if (etape > 3) return null; return etape === 3 ? N.but : Math.max(1, Math.ceil(N.but * D.entrainements[etape].part - 1e-9)); };
export const lentDe = (d, etape) => DISCIPLINES[d].entrainements[etape]?.lent || 1;
// test de départ : le niveau dont l'épreuve est juste au-dessus de ce qu'on sait faire
export function niveauConseille(d, max) { const B = { pompes: [8, 10, 12, 14, 16], tractions: [0, 1, 2, 4, 5], squats: [10, 12, 14, 16, 18], abdos: [20, 25, 30, 35, 40], dips: [4, 6, 8, 9, 10] }[d]; if (d === 'tractions') return max >= 5 ? 5 : max >= 4 ? 4 : max >= 2 ? 3 : max >= 1 ? 2 : 1; const i = B.findIndex(b => b > max); return i < 0 ? DEPART_MAX : i + 1; }
