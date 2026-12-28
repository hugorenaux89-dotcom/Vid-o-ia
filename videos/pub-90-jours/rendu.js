// node rendu.js <dossier images> [t1,t2,... pour un aperçu]
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const out=process.argv[2],only=process.argv[3]&&process.argv[3].split(',').map(x=>Math.round(x*30)),N=34*30,K=4;
const s=http.createServer((q,r)=>{const f=path.join(__dirname,path.normalize(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':{'.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2'}[path.extname(f)]||'text/plain'});r.end(b)})}).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch();
 try{await Promise.all([...Array(K)].map(async(_,w)=>{const p=await(await b.newContext({viewport:{width:1080,height:1920},timezoneId:'Europe/Paris'})).newPage();p.on('pageerror',e=>console.log('ERREUR',e.message));
  await p.goto(`http://127.0.0.1:${s.address().port}/film.html`);await p.evaluate(()=>init());
  const lst=only?only.filter((_,i)=>i%K==w):[...Array(N).keys()].filter(i=>Math.floor(i*K/N)==w);let c=0;
  for(const i of lst){await p.evaluate(([a,z])=>{for(;a<=z;a++)step(a/30);paint();const w=document.getElementById('f').contentWindow;return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},[c,i]);c=i+1;await p.screenshot({path:`${out}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:94})}}))}
 finally{await b.close();s.close()}});
