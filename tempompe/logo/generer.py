"""Génère tous les fichiers du logo Tempompe (SVG). PNG : voir export.mjs"""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf'); GS=F.getGlyphSet(); CM=F.getBestCmap(); U=F['head'].unitsPerEm
DEFS='''<defs><linearGradient id="h" x1="0" y1="0" x2=".62" y2="1"><stop offset="0" stop-color="#FFC533"/><stop offset=".5" stop-color="#FF7318"/><stop offset="1" stop-color="#F0204F"/></linearGradient></defs>'''
FOND='<rect width="1024" height="1024" fill="url(#h)"/>'
CORPS='M400 372L624 372L782 422L904 574L860 800L906 848L712 848L736 786L772 604L706 552L652 658L512 744L372 658L318 552L252 604L288 786L312 848L118 848L164 800L120 574L242 422Z'
TETE='M512 160C572 160 604 200 600 258C596 312 562 350 512 350C462 350 428 312 424 258C420 200 452 160 512 160Z'
ECLAIR='M580 402L416 580H500L452 712L616 522H532Z'
def signe(corps='#fff',eclair='#1B0A48'):
    if eclair is None:   # éclair évidé
        return f'<mask id="m"><rect width="1024" height="1024" fill="#fff"/><path d="{ECLAIR}" fill="#000"/></mask><g mask="url(#m)" fill="{corps}" stroke="{corps}" stroke-width="18" stroke-linejoin="round"><path d="{CORPS}"/></g><path d="{TETE}" fill="{corps}"/>'
    return f'<path d="{CORPS}" fill="{corps}" stroke="{corps}" stroke-width="18" stroke-linejoin="round"/><path d="{TETE}" fill="{corps}"/><path d="{ECLAIR}" fill="{eclair}" stroke="{eclair}" stroke-width="8" stroke-linejoin="round"/>'
def mot(x,y,t,c1,c2,suivi=-.028):
    s=t/U; o=''
    for i,ch in enumerate('Tempompe'):
        g=GS[CM[ord(ch)]]; p=SVGPathPen(GS,ntos=lambda v:f'{v:.1f}'); g.draw(TransformPen(p,(s,0,0,-s,x,y))); o+=f'<path d="{p.getCommands()}" fill="{c2 if i==4 else c1}"/>'; x+=g.width*s+suivi*t
    return o,x
svg=lambda w,h,c:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEFS}{c}</svg>'
ecr=lambda n,s:open(n+'.svg','w').write(s)
ecr('icone',svg(1024,1024,FOND+signe()))
ecr('signe-transparent',svg(1024,1024,signe('#fff',None)))
ecr('signe-noir',svg(1024,1024,signe('#111',None)))
for n,c1,fond in(('logo-fond-sombre','#fff',''),('logo-fond-clair','#1B0A45','')):
    m,xf=mot(620,430,400,c1,'#FF7318')
    ic='<clipPath id="r"><rect x="40" y="40" width="512" height="512" rx="116"/></clipPath><g clip-path="url(#r)"><g transform="translate(40 40) scale(.5)">'+FOND+signe()+'</g></g>'
    ecr(n,svg(int(xf+50),592,ic+m))
