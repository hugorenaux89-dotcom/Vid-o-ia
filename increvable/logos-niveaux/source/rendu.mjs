// node rendu.mjs <dossier des corps 1..10> <dossier de sortie> [niveaux]
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'),ici=path.dirname(fileURLToPath(import.meta.url)),[corps,out,l]=process.argv.slice(2);
const R=[['/corps/',corps],['/pr/',path.join(ici,'../../../pompes-rythme')],['/',ici]];
const srv=http.createServer((q,s)=>{const u=decodeURI(q.url),[k,d]=R.find(r=>u.startsWith(r[0])),f=path.join(d,u.slice(k.length));if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(0);
const N=(l||'1,2,3,4,5,6,7,8,9,10').split(',').map(Number),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all([0,1,2].map(async()=>{const p=await b.newPage();p.on('console',m=>/error/i.test(m.text())&&console.log(m.text().slice(0,900)));p.on('pageerror',e=>console.log(e.message));await p.goto(`http://localhost:${srv.address().port}/rendu.html`);await p.waitForFunction('window.ok');
while(N.length){const n=N.shift();fs.writeFileSync(path.join(out,`a${n}.png`),Buffer.from(await p.evaluate(([n,a,o])=>window.go(n,a,o),[n,{d:.14,lat:0,ecart:4.25},{fov:31.5,cam:[0,7,20.2],vis:[0,3.15,0]}]),'base64'));}}));
await b.close();srv.close();
