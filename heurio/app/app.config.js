/** HEURIO_ESSAI=1 prépare la version d'essai à ouvrir par lien (voir essai/). Sans elle, rien ne change. */
module.exports = ({ config }) => process.env.HEURIO_ESSAI
  ? { ...config, plugins: config.plugins.map((p) => (p === 'expo-router' ? ['expo-router', { asyncRoutes: false }] : p)) }
  : config;
