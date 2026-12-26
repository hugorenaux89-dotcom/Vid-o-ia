import{open}from'./srv.mjs';import fs from'fs';import{spawn}from'child_process';
const k=+process.argv[2],n=+process.argv[3],only=process.argv[4]?.split(',').map(Number);fs.mkdirSync('seg',{recursive:true});
const{p,close}=await open('main.b.js');await p.evaluate(()=>boot());const S=await p.evaluate(()=>shots());
for(let i=0;i<S.length;i++){if(only&&!only.includes(i))continue;const f=`seg/${String(i).padStart(3,'0')}.mp4`,lock=f+'.lock';if(!only){try{fs.writeFileSync(lock,'',{flag:'wx'})}catch{continue}}
 const a=Math.ceil(S[i][0]*60-1e-6),b=i==S.length-1?4140:Math.ceil(S[i+1][0]*60-1e-6);
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','13','-pix_fmt','yuv420p','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','1',f+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();for(let q=a;q<b;q++){const d=await p.evaluate(async q=>{frame(q);const B=await new Promise(r=>document.querySelector('canvas').toBlob(r,'image/jpeg',.95));const u=new Uint8Array(await B.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)},q);if(!ff.stdin.write(Buffer.from(d,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));fs.renameSync(f+'.tmp.mp4',f);console.log(i,S[i][0],b-a,((Date.now()-t0)/(b-a)).toFixed(0)+'ms/f')}
await close();
