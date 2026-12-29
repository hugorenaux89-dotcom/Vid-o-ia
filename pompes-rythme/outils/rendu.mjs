// node outils/rendu.mjs            -> sortie/video.mp4 + sortie/couverture.png
// node outils/rendu.mjs --depuis 40      -> ne recalcule que la suite, à partir de 40 s
// node outils/rendu.mjs --apercu 0.5 2 5   -> images fixes dans tmp/
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { spawnSync } from 'child_process'; import { fileURLToPath } from 'url';
import { chronologie, FPS } from '../src/temps.js'; import { creerSon, wav } from '../src/son.js';
const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), CONF = process.env.CONF || 'config.json', nom = CONF === 'config.json' ? '' : path.basename(CONF, '.json'), tmp = path.join(racine, 'tmp', nom), sortie = path.join(racine, 'sortie'), video = nom ? nom + '.mp4' : 'video.mp4', couv = nom ? nom + '.png' : 'couverture.png';
// CONF=niveaux/07-guerrier.json node outils/rendu.mjs   -> sortie/07-guerrier.mp4
let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const chromium = pw.chromium || pw.default.chromium;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { const f = path.normalize(path.join(racine, decodeURI(q.url.split('?')[0]))); if (!f.startsWith(racine) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1');
const page = async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error(e); process.exit(1); }); await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?c=${CONF}`); await p.waitForFunction('window.pret', null, { timeout: 120000 }); return [b, p]; };
const run = (...a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-y', ...a], { encoding: 'utf8', maxBuffer: 1e8 }); if (r.status) { console.error(r.stderr.slice(-2000)); process.exit(1); } return r.stderr; };
const ch = chronologie(JSON.parse(fs.readFileSync(path.join(racine, CONF)))); fs.mkdirSync(tmp, { recursive: true });
const arg = process.argv.slice(2);
if (arg[0] === '--apercu') { const [b, p] = await page(); for (const t of arg.slice(1).length ? arg.slice(1) : ['0.5', '2', '5', '9.7', '43.5']) { const d = Date.now(); fs.writeFileSync(path.join(tmp, `apercu-${t}.png`), Buffer.from(await p.evaluate(t => window.image(t, 'image/png'), +t), 'base64')); console.log(t, Date.now() - d, 'ms'); } await b.close(); srv.close(); process.exit(0); }
fs.mkdirSync(sortie, { recursive: true });
// son : normalisation à -14 LUFS en deux passes
fs.writeFileSync(path.join(tmp, 'brut.wav'), wav(creerSon(ch)));
const LN = 'loudnorm=I=-14:TP=-1.2:LRA=11', m = JSON.parse(run('-i', path.join(tmp, 'brut.wav'), '-af', LN + ':print_format=json', '-f', 'null', '-').match(/\{[^{}]*\}\s*$/)[0]);
run('-i', path.join(tmp, 'brut.wav'), '-af', `${LN}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,alimiter=limit=0.76:level=false:attack=2:release=40`, '-ar', '48000', path.join(tmp, 'son.wav'));
if (arg[0] === '--son') { srv.close(); process.exit(0); }
const dir = path.join(tmp, 'images'); const depuis = arg[0] === '--depuis' ? Math.round(+arg[1] * FPS) : 0; if (!depuis) fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const total = Math.round(ch.duree * FPS); let suiv = depuis, fait = 0; const t0 = Date.now();
await Promise.all(Array.from({ length: +(process.env.TACHES || 3) }, async () => { const [b, p] = await page(); while (suiv < total) { const i = suiv++; fs.writeFileSync(path.join(dir, String(i).padStart(5, '0') + '.jpg'), Buffer.from(await p.evaluate(t => window.image(t), i / FPS), 'base64')); if (++fait % 150 === 0) console.log(`${fait}/${total}  ${((Date.now() - t0) / 1000).toFixed(0)} s`); } await b.close(); }));
const [b, p] = await page(); fs.writeFileSync(path.join(sortie, couv), Buffer.from(await p.evaluate(() => window.image(2.45, 'image/png')), 'base64')); await b.close(); srv.close();
run('-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-i', path.join(tmp, 'son.wav'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', process.env.CRF || '21', '-maxrate', process.env.DEBIT || '12M', '-bufsize', '24M', '-g', '120', '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-aac_coder', 'fast', '-b:a', '320k', '-ar', '48000', '-t', String(ch.duree), '-movflags', '+faststart', path.join(sortie, video));
console.log('OK', path.join(sortie, video));
