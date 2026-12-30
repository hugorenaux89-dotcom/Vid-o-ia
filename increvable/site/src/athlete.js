// L'athlète 3D est lourd : il se charge à part, après la page. La page s'ouvre donc tout de suite.
let scene; const charger = () => scene ??= import('./scene.js').catch(e => { scene = null; throw e; });
export const athlete3D = () => charger().then(s => s.athlete3D());
