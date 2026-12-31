import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'),root='/home/user/Vid-o-ia/pompes-rythme';
const srv=http.createServer((q,s)=>{const f=path.join(root,decodeURI(q.url.split('?')[0]));if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('console',m=>m.text().includes('Driver')||console.log(m.text().slice(0,600)));p.on('pageerror',e=>console.log(e.message));
await p.goto(`http://localhost:${srv.address().port}/tmp/or.html`);await p.waitForFunction('window.ok',null,{timeout:60000});
for(const [n,a,o] of JSON.parse(process.argv[2]))fs.writeFileSync(`${n}.png`,Buffer.from(await p.evaluate(([a,o])=>window.go(a,o),[a,o]),'base64'));await b.close();srv.close();
