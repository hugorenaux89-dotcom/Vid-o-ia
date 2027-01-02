const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
if (process.env.HEURIO_ESSAI) {
  // La page d'essai est dans un cadre qui ne permet pas de changer l'adresse : navigation adaptée.
  const suite = config.resolver.resolveRequest;
  config.resolver.resolveRequest = (ctx, nom, plateforme) => {
    if (nom.endsWith('/browserHistoryAdapter')) return { type: 'sourceFile', filePath: `${__dirname}/essai/historique.js` };
    if (nom === './useLinking' && ctx.originModulePath.includes('expo-router')) return { type: 'sourceFile', filePath: `${__dirname}/essai/liens.js` };
    return (suite ?? ctx.resolveRequest)(ctx, nom, plateforme);
  };
}
module.exports = config;
