// node outils/logos/icones.mjs : toutes les icônes (téléphone, onglet, partage, Android), dessinées à partir de src/marque.js
import fs from 'fs'; import { lancer, R } from '../outil.mjs'; import { logoSvg, FLAMME, VERT, PAPIER } from '../../src/marque.js';
const b = await lancer(), p = await b.newPage(), A = R + '/../android/app/src/main/res/';
const prise = async (f, s, html, fond = true) => { await p.setViewportSize({ width: s, height: s }); await p.setContent(`<style>*{margin:0}svg{display:block}</style>${html}`); await p.screenshot({ path: f, omitBackground: !fond }); };
for (const s of [192, 512]) await prise(`${R}/public/icones/${s}.png`, s, logoSvg(s), false);
await prise(`${R}/public/icones/180.png`, 180, logoSvg(180, { arrondi: 0 })); await prise(`${R}/public/icones/512-masque.png`, 512, logoSvg(512, { arrondi: 0, echelle: .58 }));
await prise(`${R}/public/icones/32.png`, 32, logoSvg(32, { echelle: .86 }), false);
for (const [d, s] of [['xhdpi', 96], ['xxhdpi', 144], ['xxxhdpi', 192]]) await prise(`${A}mipmap-${d}/icone.png`, s, logoSvg(s), false);
await prise(`${A}drawable-nodpi/icone_devant.png`, 432, `<svg width="432" height="432" viewBox="0 0 100 100"><g transform="translate(26 26) scale(.48)"><path d="${FLAMME}" fill="${PAPIER}"/></g></svg>`, false);
await prise(`${R}/../logo/icone.png`, 1024, logoSvg(1024));
const police = fs.readFileSync(R + '/public/polices/instrument-serif.woff2').toString('base64'), partage = async (f, fond, encre) => { await p.setViewportSize({ width: 1600, height: 640 }); await p.setContent(`<style>@font-face{font-family:I;font-weight:400;src:url(data:font/woff2;base64,${police})}*{margin:0}body{background:${fond};height:640px;display:flex;gap:56px;align-items:center;justify-content:center;font:400 330px I;letter-spacing:-.03em;color:${encre}}</style>${logoSvg(300)}<span>Ravigo</span>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: f }); };
await partage(R + '/../logo/logo-fond-clair.png', PAPIER, '#1c211d'); await partage(R + '/../logo/logo-fond-sombre.png', VERT, PAPIER);
await b.close(); console.log('icônes faites'); process.exit(0);
