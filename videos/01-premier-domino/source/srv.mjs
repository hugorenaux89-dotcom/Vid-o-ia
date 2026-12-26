import http from 'http';import fs from 'fs';import{createRequire}from'module';
export async function open(js){const ty={js:'text/javascript',html:'text/html',json:'application/json'};
 const s=http.createServer((q,r)=>{const f=q.url.slice(1)||'index.html';if(f=='index.html'){r.setHeader('content-type','text/html; charset=utf-8');return r.end(`<body style="margin:0;background:#000"><script src="${js}"></script>`)}
  try{const b=fs.readFileSync(new URL('./'+f.split('?')[0],import.meta.url));r.setHeader('content-type',ty[f.split('.').pop()]||'application/octet-stream');r.end(b)}catch{r.statusCode=404;r.end()}});
 await new Promise(k=>s.listen(0,k));const{chromium}=createRequire(import.meta.url)('playwright');
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('console',m=>{if(m.type()=='error'||process.env.V)console.log('LOG',m.text().slice(0,900))});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto(`http://localhost:${s.address().port}/`);p.setDefaultTimeout(0);return{p,close:async()=>{await b.close();s.close()}}}
