const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
if (process.env.HEURIO_ESSAI) {
  // La page d'essai est dans un cadre qui ne permet pas de changer l'adresse : navigation adaptée.
  const suite = config.resolver.resolveRequest;
  config.resolver.resolveRequest = (ctx, nom, plateforme) => {
    if (nom.endsWith('/browserHistoryAdapter')) return { type: 'sourceFile', filePath: `${__dirname}/essai/historique.js` };
    const cible = nom === './useLinking' && ctx.originModulePath.includes('expo-router') ? './useLinking.native' : nom;
    return (suite ?? ctx.resolveRequest)(ctx, cible, plateforme);
  };
}
module.exports = config;
