// node render.js <dossier> [debut fin]   ou   node render.js <dossier> apercu   (serveur web à la racine du dépôt, port 8123)
const {chromium}=require('playwright'),fs=require('fs');const[,,D,a,z]=process.argv,IPS=30;(async()=>{fs.mkdirSync(D,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:a==='apercu'?1:3});p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
await p.goto('http://localhost:8123/pub/tiktok.html');await p.waitForFunction('pret');
const l=a==='apercu'?z.split(',').map(x=>Math.round(x*IPS)):Array.from({length:z-a},(_,i)=>+a+i);
for(const f of l){await p.evaluate(t=>seek(t),f/IPS);await p.screenshot({path:`${D}/${String(f).padStart(4,0)}.jpg`,type:'jpeg',quality:94})}await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
