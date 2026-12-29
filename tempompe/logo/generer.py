"""Génère tous les fichiers du logo Tempompe (SVG). PNG : voir export.mjs"""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf'); GS=F.getGlyphSet(); CM=F.getBestCmap(); U=F['head'].unitsPerEm
DEFS='''<defs><linearGradient id="h" x1="0" y1="0" x2=".62" y2="1"><stop offset="0" stop-color="#FFC533"/><stop offset=".5" stop-color="#FF7318"/><stop offset="1" stop-color="#F0204F"/></linearGradient></defs>'''
FOND='<rect width="1024" height="1024" fill="url(#h)"/>'
def cap(x0,y0,r0,x1,y1,r1):
    d=math.hypot(x1-x0,y1-y0);a=math.atan2(y1-y0,x1-x0);b=math.acos((r0-r1)/d)
    p=lambda x,y,r,t:f'{x+r*math.cos(t):.1f} {y+r*math.sin(t):.1f}'
    return f'<path d="M{p(x0,y0,r0,a+b)}L{p(x1,y1,r1,a+b)}A{r1} {r1} 0 0 0 {p(x1,y1,r1,a-b)}L{p(x0,y0,r0,a-b)}A{r0} {r0} 0 1 0 {p(x0,y0,r0,a+b)}Z"/>'
def signe(c='#fff'):
    # épaules -> hanches -> chevilles, pied, bras, main, tête
    g=cap(676,432,94,440,556,68)+cap(440,556,70,170,694,36)+cap(168,694,34,150,744,26)
    g+=cap(684,440,72,694,590,48)+cap(694,590,48,692,722,36)+cap(692,732,32,762,740,24)
    return f'<g fill="{c}" transform="translate(6 -10)">{g}<circle cx="838" cy="338" r="72"/></g>'
def mot(x,y,t,c1,c2,suivi=-.028):
    s=t/U; o=''
    for i,ch in enumerate('Tempompe'):
        g=GS[CM[ord(ch)]]; p=SVGPathPen(GS,ntos=lambda v:f'{v:.1f}'); g.draw(TransformPen(p,(s,0,0,-s,x,y))); o+=f'<path d="{p.getCommands()}" fill="{c2 if i==4 else c1}"/>'; x+=g.width*s+suivi*t
    return o,x
svg=lambda w,h,c:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEFS}{c}</svg>'
ecr=lambda n,s:open(n+'.svg','w').write(s)
ecr('icone',svg(1024,1024,FOND+signe()))
ecr('signe-transparent',svg(1024,1024,signe('#fff')))
ecr('signe-noir',svg(1024,1024,signe('#111')))
for n,c1,fond in(('logo-fond-sombre','#fff',''),('logo-fond-clair','#1B0A45','')):
    m,xf=mot(620,430,400,c1,'#FF7318')
    ic='<clipPath id="r"><rect x="40" y="40" width="512" height="512" rx="116"/></clipPath><g clip-path="url(#r)"><g transform="translate(40 40) scale(.5)">'+FOND+signe()+'</g></g>'
    ecr(n,svg(int(xf+50),592,ic+m))
