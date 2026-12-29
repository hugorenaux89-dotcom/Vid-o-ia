# python3 outils/controle.py 1-dur : vérifie que barre, corps et son tombent ensemble à chaque pompe.
import json,subprocess,sys,numpy as np,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); v=sys.argv[1]; V=f'sortie/{v}.mp4'
reps=json.loads(subprocess.run(['node','--input-type=module','-e',f"import fs from 'fs';import{{chronologie}}from'./src/temps.js';console.log(JSON.stringify(chronologie(JSON.parse(fs.readFileSync('niveaux/{v}.json')))))"],capture_output=True,text=True).stdout)
R=reps['reps']
print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration,size','-of','compact',V],capture_output=True,text=True).stdout.strip())
raw=subprocess.run(['ffmpeg','-v','error','-i',V,'-vf','crop=1080:1120:0:560,scale=270:280','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,280,270,3)
cells=np.stack([F[:,56:66,a:b].min(3).mean((1,2)) for a,b in((62,102),(116,154),(168,208))],1)
cy=[];cx=[]
for f in F:
    red=(f[...,0]>150)&(f[...,1]<60)&(f[...,2]<75); y,x=np.nonzero(red); cy.append(y.mean() if len(y) else 0); cx.append(x.mean() if len(x) else 0)
cy=np.array(cy);cx=np.array(cx)
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','48000','-af','lowpass=140','-f','f32le','-'],capture_output=True).stdout,np.float32)
bad=0
for r in R:
    T=r['t'];f=round(T*60);w=slice(f-5,f+6);c=cells[w].astype(float); j=int(np.argmax(np.diff(c.max(1))))+1+f-5; col=int(cells[f+1].argmax())-1
    bot=cy[f-20:f+3].max()-cy[f]
    s=a[int((T-.08)*48000):int((T+.08)*48000)];e=np.convolve(s**2,np.ones(240)/240,'same');on=np.argmax(e>.35*e.max())/48000-.08
    side=-1 if cx[f]<130 else 1 if cx[f]>140 else 0
    ok=abs(j-T*60)<=1.5 and col==r['col'] and side==r['lat'] and bot<1 and abs(on)<.02
    if r['maintien']: ok=ok and abs(cy[f]-cy[round(r['tenue']*60)-2])<1.5
    if r['mouv']=='claquee': ok=ok and cy[f+28]<cy[5]-3      # plus haut que bras tendus : il décolle
    bad+=not ok
    if not ok: print(r['n'],r['mouv'],f'{T:.2f}s case {col} image {j-T*60:+.1f} bas {bot:.1f} buste {side} son {on*1000:+.0f} ms')
L=subprocess.run(['ffmpeg','-hide_banner','-i',V,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr[-700:]
print(v,len(F),'images,',len(R),'pompes, anomalies :',bad,'|',[x.strip() for x in L.splitlines() if 'I:' in x or 'Peak:' in x])
