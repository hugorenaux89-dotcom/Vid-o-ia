// Les pages obligatoires : mentions légales, conditions de vente, crédits. Les blancs viennent de site.json ; tant qu'ils sont vides, la page le dit.
// Ces textes servent dans l'appli et dans les pages mentions.html et conditions.html.
/* global __INFOS */
const X = typeof __INFOS === 'object' ? __INFOS : { editeur: {}, hebergeur: {} }, b = t => t || '<em class="blanc-t">à remplir avant l’ouverture</em>';
export const texteMentions = (I = X) => [['Qui s’occupe de Ravigo', `Nom : ${b(I.editeur.nom)}<br>Adresse : ${b(I.editeur.adresse)}<br>E-mail : ${b(I.editeur.email)}<br>Téléphone : ${b(I.editeur.telephone)}<br>Numéro SIRET : ${b(I.editeur.siret)}`],
  ['Responsable de la publication', b(I.editeur.nom)],
  ['Où est posé le site', `${b(I.hebergeur.nom)}<br>${b(I.hebergeur.adresse)}<br>${b(I.hebergeur.site)}`],
  ['Santé', 'Ravigo donne des conseils simples de sport et de repas. Il ne remplace pas un coach, un diététicien ni un médecin. Arrête-toi si tu as mal.']];
export const texteConditions = (I = X) => [['Ce qu’on achète', 'Ravigo + est un abonnement. Il ouvre : la lecture des repas en photo (10 par jour au maximum, à partir de 18 ans), les menus de la semaine, le bilan du mois et les styles du personnage. Tout le reste de Ravigo est gratuit.'],
  ['Le prix', '2,99 € par mois, ou 19,99 € par an, taxes comprises. Le prix est affiché en entier avant de payer.'],
  ['Le paiement', 'Il se fait par carte, sur la page sûre du service de paiement. Ravigo ne voit pas le numéro de ta carte. L’abonnement continue tout seul, chaque mois ou chaque année, jusqu’à ce que tu l’arrêtes. Pour l’abonnement d’un an, un message te prévient avant le renouvellement.'],
  ['Avoir l’âge', 'Il faut avoir 18 ans pour payer. Avant 18 ans, c’est un parent qui achète.'],
  ['Arrêter', 'Dans l’appli : « Progrès », « Ravigo + », « Arrêter mon abonnement ». C’est gratuit et immédiat. Ravigo + reste ouvert jusqu’à la fin de la période déjà payée. Tes notes restent toujours.'],
  ['Changer d’avis', `Tu as 14 jours après l’achat pour changer d’avis, sans donner de raison. Écris à ${b(I.editeur.email)} avec ton code. Tu es remboursé en entier, sur la même carte, en 14 jours au plus.`],
  ['Si ça ne marche pas', `Écris à ${b(I.editeur.email)}. Le service doit marcher comme il est décrit ici : c’est la garantie légale de conformité. Sinon, il est réparé ou remboursé.`],
  ['Si on n’est pas d’accord', `Tu peux demander gratuitement l’aide du médiateur de la consommation : ${b(I.editeur.mediateur)}.<br>La loi française s’applique.`]];
export const CREDITS = [['Corps en 3D', 'MakeHuman (domaine public, CC0)'], ['Voix', 'Chatterbox, de Resemble AI (licence MIT). Timbre « gilles », appris sur LibriVox (domaine public)'], ['Photos', 'Unsplash (utilisation libre)'], ['Carte des courses', '© les contributeurs d’OpenStreetMap'], ['Police', 'Inter (licence OFL)'], ['Moteur 3D', 'three.js (licence MIT)'], ['Musiques et bruits', 'Fabriqués par Ravigo']];
export const enHtml = L => L.map(([t, x]) => `<section><h2>${t}</h2><p>${x}</p></section>`).join('');
// dans l'appli
let page = () => {}; export const surPage = f => { page = f; };
export const mentions = revenir => page('mentions', 'Mentions légales', enHtml(texteMentions()), revenir);
export const conditions = revenir => page('conditions', 'Conditions de vente', enHtml(texteConditions()), revenir);
export const credits = revenir => page('credits', 'Crédits', `<section class="carte">${CREDITS.map(([a, x]) => `<div class="ligne"><span>${a}<small>${x}</small></span></div>`).join('')}</section>`, revenir);
