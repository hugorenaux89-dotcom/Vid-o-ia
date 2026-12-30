// L'athlète 3D est lourd : il se charge à part, une fois l'écran d'ouverture parti. La page s'ouvre donc tout de suite et rien ne se fige.
let scene, libre; const ouvert = new Promise(r => { libre = r; }); export const pageOuverte = () => libre();
const charger = () => scene ??= ouvert.then(() => import('./scene.js')).catch(e => { scene = null; throw e; });
export const athlete3D = () => charger().then(s => s.athlete3D());
