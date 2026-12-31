// Le personnage en action, vu de près : une vue par exercice, la même pour l'image fixe et pour la 3D (h : hauteur montrée ; la largeur suit l'écran)
export const HEROS = {
  pompes: { p: { d: .06 }, force: { pectoraux: 1, triceps: 1, epaules: .3 }, vue: { az: 0, d: 34, y: 3.9, vis: [0, 3.1, 0], h: 10.8 } },
  tractions: { p: { d: .97 }, force: { dos: 1, biceps: 1, avantbras: .5 }, vue: { az: 168, d: 34, y: 17.6, vis: [0, 17.1, 0], h: 14 } },
  squats: { p: { d: .96 }, force: { cuisses: 1, fessiers: 1 }, vue: { az: 38, d: 34, y: 6.6, vis: [-.7, 4.9, 1], h: 15 } },
  abdos: { p: { pose: 'planche' }, force: { ventre: 1, cotes: .7, epaules: .3 }, vue: { az: 62, d: 34, y: 6, vis: [-.3, 1.3, -3.1], h: 12.4 } },
  dips: { p: { d: .85 }, force: { triceps: 1, pectoraux: .9, epaules: .3 }, vue: { az: 30, d: 34, y: 12.8, vis: [0, 10, .2], h: 13.6 } },
};
// le mouvement, lent, en boucle : jamais debout sans rien faire. À t = 0, la pose est celle de l'image fixe
const RY = { pompes: [.06, .92, 4.6], tractions: [.97, .45, 5.2], squats: [.96, .87, 4], abdos: [0, 0, 5], dips: [.85, .12, 4.8] };
export const enAction = (d, calme = false) => t => { const H = HEROS[d], [a, b, T] = RY[d], u = calme ? 0 : .5 - .5 * Math.cos(Math.PI * 2 * Math.max(0, t - .6) / T), k = t < .6 ? 0 : u, s = Math.sin(t * 1.5); return { P: { disc: d, p: { ...H.p, ...(d === 'abdos' ? { souffle: calme ? 0 : s } : { d: a + (b - a) * k }) }, force: H.force, eff: 1 - .3 * k }, vue: { ...H.vue, l: .1 }, expo: 1.15 }; };
