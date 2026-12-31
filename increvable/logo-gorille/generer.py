"""Logo Increvable : génère les SVG. PNG : node export.mjs"""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf'); GS=F.getGlyphSet(); CM=F.getBestCmap(); U=F['head'].unitsPerEm
DEFS='''<defs><linearGradient id="h" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FFD03A"/><stop offset=".5" stop-color="#FF7A18"/><stop offset="1" stop-color="#F0204F"/></linearGradient>
<linearGradient id="k" gradientUnits="userSpaceOnUse" x1="512" y1="120" x2="512" y2="900"><stop offset="0" stop-color="#3B2183"/><stop offset="1" stop-color="#170838"/></linearGradient>
<linearGradient id="b" gradientUnits="userSpaceOnUse" x1="512" y1="400" x2="512" y2="910"><stop offset="0" stop-color="#2A1465"/><stop offset="1" stop-color="#12052E"/></linearGradient>
<linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB01F"/><stop offset="1" stop-color="#F5304A"/></linearGradient></defs>'''
def rayons():
    o=''
    for i in range(16):
        a=math.radians(i*22.5+4);b=math.radians(i*22.5+15.25);p=lambda t:f'{512+1100*math.cos(t):.0f} {470+1100*math.sin(t):.0f}'
        o+=f'<path d="M512 470L{p(a)}L{p(b)}Z" fill="#fff" opacity=".11"/>'
    return o
FOND='<rect width="1024" height="1024" fill="url(#h)"/>'+rayons()
def signe():
    M=lambda s:s+f'<g transform="matrix(-1 0 0 1 1024 0)">{s}</g>'
    corps=M('<path d="M506 392H610C770 372 908 452 938 598C954 684 930 742 924 800V850Q924 908 866 908H748Q690 908 692 850L698 792C704 744 700 700 680 652C656 730 596 776 512 776H506Z" fill="url(#b)"/>')
    corps+=M('<path d="M716 440C814 446 884 506 896 596C850 538 790 506 700 500Q690 456 716 440Z" fill="#6A45D6"/>'       # épaule
             '<path d="M530 632H652C648 694 598 734 530 738Z" fill="#6A45D6"/>'                                             # pectoral
             '<path d="M748 852V884M802 852V884M856 852V884" stroke="#6A45D6" stroke-width="16" stroke-linecap="round"/>'  # doigts
             '<path d="M878 660C882 712 872 752 868 790" stroke="#6A45D6" stroke-width="22" stroke-linecap="round" fill="none"/>')
    tete=M('<ellipse cx="704" cy="372" rx="46" ry="54" fill="#170838"/><ellipse cx="706" cy="374" rx="24" ry="31" fill="#FFC79A"/>')
    tete+=M('<path d="M506 104C628 100 700 178 702 290C726 330 728 400 706 448C684 540 612 606 512 606H506Z" fill="url(#k)"/>')
    tete+=M('<path d="M506 322C570 292 662 296 668 368C670 408 646 428 650 466C654 536 596 574 512 574H506Z" fill="#FFC79A"/>')
    # bandeau + éclair
    tete+=M('<path d="M506 196H670C690 222 699 250 702 284C640 268 580 262 512 262H506Z" fill="#fff"/>')
    tete+='<path d="M536 176L470 238H508L490 288L556 222H518Z" fill="#F5304A" stroke="#fff" stroke-width="16" stroke-linejoin="round" paint-order="stroke"/>'
    # regard
    tete+=M('<path d="M540 372L650 344C654 392 630 414 596 414C562 414 542 398 540 372Z" fill="#fff"/><circle cx="590" cy="386" r="20" fill="#170838"/><circle cx="597" cy="379" r="6.5" fill="#fff"/>'
            '<path d="M526 372C566 352 616 336 664 328" stroke="#170838" stroke-width="34" stroke-linecap="round" fill="none"/>'
            '<ellipse cx="540" cy="458" rx="17" ry="11" transform="rotate(-24 540 458)" fill="#A34A3C"/>')
    # sourire déterminé
    tete+='<path d="M418 500Q512 520 606 494Q590 552 512 552Q436 552 418 500Z" fill="#170838"/><path d="M438 507Q512 520 588 502L580 520Q512 534 446 522Z" fill="#fff"/>'
    return corps+tete
def une_couleur(c):
    M=lambda s:s+f'<g transform="matrix(-1 0 0 1 1024 0)">{s}</g>'
    s=signe(); import re
    noir={'#F5304A','url(#b)','url(#k)','#170838'}
    def f(m): v=m.group(2); return f'{m.group(1)}="{"none" if v=="none" else ("#fff" if v in noir else "#000")}"'
    s=re.sub(r'(fill|stroke)="([^"]+)"',f,s)
    return f'<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="#000"/>{s}</mask><rect width="1024" height="1024" fill="{c}" mask="url(#m)"/>'
def mot(x,y,t,c1,c2,suivi=-.03):
    s=t/U;o=''
    for i,ch in enumerate('Increvable'):
        g=GS[CM[ord(ch)]];p=SVGPathPen(GS,ntos=lambda v:f'{v:.1f}');g.draw(TransformPen(p,(s,0,0,-s,x,y)));o+=f'<path d="{p.getCommands()}" fill="{c1}"/>';x+=g.width*s+suivi*t
    return o,x
svg=lambda w,h,c:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEFS}{c}</svg>'
ecr=lambda n,s:open(n+'.svg','w').write(s)
ecr('icone',svg(1024,1024,FOND+signe()));ecr('signe-transparent',svg(1024,1024,signe()));ecr('signe-noir',svg(1024,1024,une_couleur('#111')))
for n,c in(('logo-fond-sombre','#fff'),('logo-fond-clair','#1B0A48')):
    m,xf=mot(610,425,360,c,None)
    ecr(n,svg(int(xf+50),592,'<clipPath id="r"><rect x="40" y="40" width="512" height="512" rx="116"/></clipPath><g clip-path="url(#r)"><g transform="translate(40 40) scale(.5)">'+FOND+signe()+'</g></g>'+m))
