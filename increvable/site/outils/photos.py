"""Les photos de l'appli : python3 -I outils/photos.py dossier_des_originaux
Originaux : unsplash.com (licence Unsplash : gratuits, usage commercial permis, sans obligation de citer l'auteur).
Chaque ligne : nom, numéro de la photo, centre du cadrage (x, y de 0 à 1), part de la hauteur gardée. Affiches en hauteur (4 sur 5)."""
import sys, os
from PIL import Image
L = '''pompes 1616803689943-5601631c7fec .56 .52 1
squats 1596357395217-80de13130e92 .41 .56 .86
abdos 1571019613454-1cb2f99b2d8b .62 .52 .96
tractions 1597347316205-36f6c451902a .50 .50 1
dips 1530822847156-5df684ec5ee1 .50 .50 1
salle 1534438327276-14e5300c3a48 .36 .50 1
sports 1483721310020-03333e577078 .68 .50 1
repas 1546069901-ba9599a7e63c .50 .50 1
sante 1544367567-0f2fcb009e0b .62 .50 .92
defis 1461896836934-ffe607ba8211 .56 .50 1
nuit 1522771739844-6a9f6d5f14af .58 .55 .96
cuisine 1493770348161-369560ae357d .36 .50 1
marche 1486218119243-13883505764c .58 .50 .92
etirer 1600881333168-2ef49b341f30 .50 .46 .84
calme 1508672019048-805c876b67e2 .47 .52 1
natation 1530549387789-4c1017266635 .50 .50 .96
tennis 1554068865-24cecd4e34b8 .50 .50 .86
paris 1502602898657-3e91760cbb34 .56 .50 1
carnet 1484480974693-6ca0a78fb36b .62 .50 1
course 1530143311094-34d807799e8f .66 .46 .84
reveil 1495364141860-b0d03eccd065 .36 .55 1
salade 1540420773420-3366772f4999 .50 .42 .78'''
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'photo')
for l in L.splitlines():
    n, _, x, y, k = l.split(); x, y, k = map(float, (x, y, k)); i = Image.open(os.path.join(sys.argv[1], n + '.jpg')).convert('RGB'); W, H = i.size; r = 4 / 5
    h = min(H * k, W / r); w = h * r; a = min(max(0, W * x - w / 2), W - w); b = min(max(0, H * y - h / 2), H - h); c = i.crop((round(a), round(b), round(a + w), round(b + h)))
    c.resize((960, 1200), Image.LANCZOS).save(f'{D}/{n}.webp', quality=72, method=6); c.resize((400, 500), Image.LANCZOS).save(f'{D}/{n}-p.webp', quality=72, method=6)
