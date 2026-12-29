import sys,os; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,'.')
from comp import icone
from PIL import Image,ImageDraw,ImageFont
import numpy as np
q=icone('athlete.png',anneau=(.475,.315)); ic=q.resize((1024,1024),Image.LANCZOS); ic.save('../icone.png'); q.save('../icone-2048.png')
def rond(s):
    k=Image.new('L',(s*4,s*4)); ImageDraw.Draw(k).rounded_rectangle((0,0,s*4,s*4),s*.9,fill=255); r=q.resize((s,s),Image.LANCZOS).convert('RGBA'); r.putalpha(k.resize((s,s),Image.LANCZOS)); return r
f=ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf',300)
def logo(clair):
    x0,y0,x1,y1=f.getbbox('INCREVABLE'); w,h=x1-x0,y1-y0; L=Image.new('RGBA',(512+90+w+60,592))
    r=rond(512); L.alpha_composite(r,(20,40)); m=Image.new('L',(w+20,h+10)); ImageDraw.Draw(m).text((-x0+6,-y0+4),'INCREVABLE',font=f,fill=255)
    t=np.linspace(0,1,m.height)[:,None]; P=[(0,(255,236,170)),(.45,(246,178,58)),(.55,(196,112,20)),(1,(255,196,86))] if not clair else [(0,(24,18,14)),(1,(24,18,14))]
    c=np.stack([np.interp(t,[p[0] for p in P],[p[1][k] for p in P]) for k in range(3)],-1); T=Image.fromarray(np.broadcast_to(c,(m.height,m.width,3)).astype('uint8')).convert('RGBA'); T.putalpha(m)
    L.alpha_composite(T,(512+80,296-m.height//2)); return L
A,B=logo(False),logo(True); A.save('../logo-fond-sombre.png'); B.save('../logo-fond-clair.png')
P=Image.new('RGB',(1500,1500),(22,21,24)); P.paste((0,0,0),(0,760,1500,1130)); P.paste((255,255,255),(0,1130,1500,1500))
x=130
for s in (600,180,120,60,40): r=rond(s); P.paste(r,(x,380-s//2),r); x+=s+44
for L,y in((A,945),(B,1315)): k=L.resize((1240,int(L.height*1240/L.width)),Image.LANCZOS); P.paste(k,(130,y-k.height//2),k)
P.save('../presentation.png')
