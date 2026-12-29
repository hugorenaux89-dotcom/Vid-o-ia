"""Génère tous les fichiers du logo Tempompe (SVG). PNG : voir export.mjs"""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'); GS=F.getGlyphSet(); CM=F.getBestCmap(); U=F['head'].unitsPerEm
DEFS='''<defs>
<radialGradient id="f" cx=".5" cy=".36" r=".78"><stop offset="0" stop-color="#7B3FF2"/><stop offset=".5" stop-color="#4519A8"/><stop offset="1" stop-color="#160638"/></radialGradient>
<linearGradient id="o" gradientUnits="userSpaceOnUse" x1="200" y1="180" x2="820" y2="850"><stop offset="0" stop-color="#FFD45C"/><stop offset="1" stop-color="#FF8A1F"/></linearGradient></defs>'''
def arc(r,a0,a1,cx=512,cy=512):
    p=lambda a:(cx+r*math.sin(math.radians(a)),cy-r*math.cos(math.radians(a)))
    (x0,y0),(x1,y1)=p(a0),p(a1); return f'M{x0:.1f} {y0:.1f}A{r} {r} 0 {int(a1-a0>180)} 1 {x1:.1f} {y1:.1f}'
def signe(blanc='#fff',or_='url(#o)',piste='rgba(255,255,255,.16)'):
    return f'''<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="512" cy="512" r="356" stroke="{piste}" stroke-width="52"/>
<path d="{arc(356,0,285)}" stroke="{or_}" stroke-width="52"/>
<path d="M318 676L300 556Q296 526 322 508L408 450L616 450L702 508Q728 526 724 556L706 676" stroke="{blanc}" stroke-width="80"/></g>
<path d="M410 516H614C614 594 576 642 512 664C448 642 410 594 410 516Z" fill="{or_}"/>
<circle cx="512" cy="312" r="74" fill="{blanc}"/>'''
def mot(x,y,t,c1,c2,suivi=-.028):
    s=t/U; o=''
    for i,ch in enumerate('Tempompe'):
        g=GS[CM[ord(ch)]]; p=SVGPathPen(GS,ntos=lambda v:f'{v:.1f}'); g.draw(TransformPen(p,(s,0,0,-s,x,y))); o+=f'<path d="{p.getCommands()}" fill="{c2 if i==4 else c1}"/>'; x+=g.width*s+suivi*t
    return o,x
svg=lambda w,h,c:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEFS}{c}</svg>'
ecr=lambda n,s:open(n+'.svg','w').write(s)
ecr('icone',svg(1024,1024,'<rect width="1024" height="1024" fill="url(#f)"/>'+signe()))
ecr('signe-transparent',svg(1024,1024,signe('#fff','url(#o)')))
ecr('signe-noir',svg(1024,1024,signe('#111','#111','rgba(17,17,17,.18)')))
for n,c1,fond in(('logo-fond-sombre','#fff',''),('logo-fond-clair','#1B0A45','')):
    m,xf=mot(620,430,400,c1,'#FF9A2B' if c1=='#fff' else '#F07C00')
    ic='<clipPath id="r"><rect x="40" y="40" width="512" height="512" rx="116"/></clipPath><g clip-path="url(#r)"><g transform="translate(40 40) scale(.5)"><rect width="1024" height="1024" fill="url(#f)"/>'+signe()+'</g></g>'
    ecr(n,svg(int(xf+50),592,ic+m))
