"""Crée index.html, carte.html, defis.html… à partir de outils/modele.html, plus le plan du site.

Usage : python3 outils/pages.py [adresse du site]
"""
import html, json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
URL = (sys.argv[1] if len(sys.argv) > 1 else 'https://hugorenaux89-dotcom.github.io/Vid-o-ia/').rstrip('/') + '/'
PAGES = {
    'index': ('accueil', 'GTA 6 : carte interactive, 80 défis et 61 codes de triche | Leonida Compagnon', 'Carte interactive de GTA 6 en français, avec itinéraires, les 80 défis officiels, les 55 trophées et les 61 codes de triche PS5 et Xbox. Gratuit, sans compte.'),
    'carte': ('carte', 'Carte GTA 6 interactive : Leonida, lieux et itinéraires', 'La vraie carte de Leonida, à explorer comme un GPS : recherche de lieux, itinéraires par la route, distances, marqueurs et 24 défis sur la carte.'),
    'defis': ('defis', 'Défis GTA 6 : les 80 défis officiels, 55 trophées et 124 défis en plus', 'Les 80 défis officiels de GTA 6 traduits en français, à cocher, avec les codes à gagner. Plus les 55 trophées et 124 défis avec chrono.'),
    'codes': ('codes', 'Codes de triche GTA 6 : les 61 codes PS5 et Xbox', 'Les 61 codes de triche de GTA 6 en grosses flèches, avec le défi qui débloque chacun. Argent, armes, véhicules, météo et filtres.'),
    'braquages': ('braquages', 'Braquages GTA 6 : gains et difficulté', 'Neuf types de braquages de GTA 6, du plus simple au plus risqué : gains, police et conseils.'),
    'police': ('police', 'Police GTA 6 : les six étoiles de recherche', 'Comprendre les six étoiles de GTA 6, la chaleur et comment semer la police.'),
    'debuter': ('debuter', 'Bien débuter dans GTA 6', 'Premiers pas, conseils et vocabulaire pour bien débuter dans GTA 6.'),
}
src = (R / 'outils/modele.html').read_text(encoding='utf8')
for f, (page, t, d) in PAGES.items():
    u = URL + ('' if f == 'index' else f + '.html'); e = html.escape
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'WebPage', 'name': t, 'description': d, 'url': u, 'inLanguage': 'fr'}, ensure_ascii=False)
    tete = f'''<title>{e(t)}</title>
<meta name="description" content="{e(d)}">
<link rel="canonical" href="{u}">
<link rel="icon" href="icone.svg" type="image/svg+xml">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#3a1766">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}partage.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ld}</script>'''
    (R / f'{f}.html').write_text(src.replace('<!--tete-->', tete).replace('data-page="accueil"', f'data-page="{page}"'), encoding='utf8')
(R / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{URL}{"" if f == "index" else f + ".html"}</loc></url>\n' for f in PAGES) + '</urlset>\n')
(R / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {URL}sitemap.xml\n')
