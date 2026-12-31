"""Les photos de l'appli : python3 -I outils/photos.py dossier_des_originaux
Originaux : unsplash.com (licence Unsplash : gratuits, usage commercial permis, sans obligation de citer l'auteur).
Chaque ligne : nom, numéro de la photo, centre du cadrage (x, y de 0 à 1), part de la largeur gardée."""
import sys, os
from PIL import Image
L = '''pompes 1616803689943-5601631c7fec .50 .50 .80
squats 1596357395217-80de13130e92 .40 .56 .56
abdos 1571019613454-1cb2f99b2d8b .55 .55 .82
tractions 1597347316205-36f6c451902a .50 .42 .92
dips 1530822847156-5df684ec5ee1 .50 .40 .74
salle 1540497077202-7c8a3999166f .50 .50 .80
sports 1476480862126-209bfaa8edc8 .45 .45 .80
repas 1512621776951-a57141f2eefd .46 .50 .86
sante 1544367567-0f2fcb009e0b .60 .50 .80
defis 1461896836934-ffe607ba8211 .50 .50 .80
nuit 1522771739844-6a9f6d5f14af .52 .55 .84
eau 1548839140-29a749e1cf4d .50 .62 1
cuisine 1490645935967-10de6ba17061 .52 .48 .86
marche 1486218119243-13883505764c .56 .50 .80
etirer 1600881333168-2ef49b341f30 .50 .44 1
calme 1506126613408-eca07ce68773 .50 .50 1
natation 1530549387789-4c1017266635 .50 .55 .80
tennis 1554068865-24cecd4e34b8 .50 .48 .74
paris 1502602898657-3e91760cbb34 .62 .50 .80
carnet 1484480974693-6ca0a78fb36b .60 .50 .80'''
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'photo')
for l in L.splitlines():
    n, _, x, y, k = l.split(); x, y, k = map(float, (x, y, k)); i = Image.open(os.path.join(sys.argv[1], n + '.jpg')).convert('RGB'); W, H = i.size; r = 10 / 9
    w = min(W * k, H * r); h = w / r; a = min(max(0, W * x - w / 2), W - w); b = min(max(0, H * y - h / 2), H - h); c = i.crop((round(a), round(b), round(a + w), round(b + h)))
    c.resize((1000, 900), Image.LANCZOS).save(f'{D}/{n}.webp', quality=74, method=6); c.resize((330, 297), Image.LANCZOS).save(f'{D}/{n}-p.webp', quality=74, method=6)
