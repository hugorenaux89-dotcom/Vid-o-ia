// Le texte « Confidentialité ». Il sert dans l'appli et dans la page confidentialite.html, demandée par le Play Store.
export const viePrivee = (dansClaude, serveur = false, produits = false) => [
  'Ravigo n’a pas de compte, pas de publicité et pas de mesure d’audience.',
  'Tes niveaux, ton défi, tes règles, ta signature, tes repas, ton eau, tes pas, tes nuits, tes séances de sport, ton carnet de salle, ton cycle, ta tension, ta fiche santé (rendez-vous, vaccins, groupe sanguin, qui prévenir), tes phrases, ton pouls, tes réponses (date de naissance, taille, poids, gênes, santé), ton programme et ton prénom restent dans ce téléphone. ' + (dansClaude ? 'L’application n’envoie rien, sauf la photo d’un repas quand tu demandes à la lire, et une question libre quand tu la poses.' : 'L’application ne les envoie à personne.'),
  ...(serveur ? ['La photo d’un repas part seulement quand tu demandes à la lire. Elle est d’abord réduite, et le lieu est enlevé. Notre petit serveur la passe à Claude, une intelligence artificielle d’Anthropic, qui estime les portions. Notre serveur l’oublie tout de suite. Pour compter tes photos du jour, il garde un numéro au hasard, pas ton nom.', 'Si tu prends Ravigo +, le paiement se fait chez Stripe. Stripe garde ton adresse e-mail et ta carte. Notre serveur connaît seulement ton code et la date de fin.'] : []),
  ...(produits ? ['Quand tu scannes un produit, le code est lu dans ton téléphone. Seul son numéro part vers Open Food Facts, une base libre. Ce service voit ton adresse internet, pas ton nom ni tes repas.'] : []),
  'Tes photos de repas restent dans ce téléphone pendant 90 jours, puis elles s’effacent toutes seules.',
  ...(dansClaude ? ['La photo d’un repas part chez Claude, qui estime les portions. Elle utilise ton compte Claude. Ravigo ne l’envoie nulle part ailleurs.'] : []),
  'Pendant une course, ta position sert à mesurer la distance. Le trajet exact est gardé seulement dans ton téléphone, et dans la sauvegarde que tu exportes. Tu peux l’effacer, ou couper la carte dans les réglages.',
  'Pour montrer les rues, ton téléphone demande des images à OpenStreetMap. Ce service voit donc ton adresse internet et le quartier affiché, pas ton nom ni ta course.',
  'Un fichier de montre est lu dans ton téléphone. Le pouls reçu par Bluetooth s’affiche ; seule la moyenne d’une course est gardée.',
  'Tes deux photos du défi restent toujours dans ce téléphone. Le lieu et la date cachés dans l’image sont enlevés. Tu peux les supprimer quand tu veux.',
  'Quand tu partages une image ou un défi, c’est toi qui choisis à qui tu l’envoies. Un défi contient seulement les mouvements, leur ordre et la vitesse.',
  'Si tu effaces les données de ton navigateur, ta progression disparaît. Fais une sauvegarde dans les réglages.',
  'Le site est posé chez un hébergeur. Comme pour tout site, l’hébergeur peut garder des journaux techniques, par exemple l’adresse IP de ta connexion.'];
export const pasMedecin = 'Ravigo ne remplace pas un coach, un diététicien ni un médecin.';
