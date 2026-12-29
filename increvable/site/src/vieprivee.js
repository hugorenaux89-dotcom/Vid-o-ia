// Le texte « Confidentialité ». Il sert dans l'appli et dans la page confidentialite.html, demandée par le Play Store.
export const viePrivee = dansClaude => [
  'INCREVABLE n’a pas de compte, pas de publicité et pas de mesure d’audience.',
  'Tes niveaux, ton défi, tes règles, ta signature, tes repas, ton eau, tes pas, tes réponses (âge, taille, poids, gênes, santé), ton programme et ton prénom restent dans ce téléphone. ' + (dansClaude ? 'L’application n’envoie rien, sauf la photo d’un repas quand tu demandes à la lire.' : 'L’application ne les envoie à personne.'),
  ...(dansClaude ? ['La photo d’un repas part chez Claude, qui estime les portions. Elle utilise ton compte Claude. INCREVABLE ne la garde pas : seuls les aliments sont notés dans ton téléphone.'] : []),
  'Tes deux photos restent aussi dans ce téléphone. Le lieu et la date cachés dans l’image sont enlevés. Tu peux les supprimer quand tu veux.',
  'Quand tu partages une image ou un défi, c’est toi qui choisis à qui tu l’envoies. Un défi contient seulement les mouvements, leur ordre et la vitesse.',
  'Si tu effaces les données de ton navigateur, ta progression disparaît. Fais une sauvegarde dans les réglages.',
  'Le site est posé chez un hébergeur. Comme pour tout site, l’hébergeur peut garder des journaux techniques, par exemple l’adresse IP de ta connexion.'];
export const pasMedecin = 'INCREVABLE ne remplace pas un coach, un diététicien ni un médecin.';
