"""Lot 108 : deuxième vague de 500 — séries générées (géographie, calcul, suites)."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
sys.argv = [sys.argv[0], "import"]  # n'exécute pas les blocs __main__ de gen_pays
import gen_pays as g
from gen_calcul import calcul, suites

r = random.Random(5000)
u = [{} for _ in range(6)]
for k in range(13, 33): g.serie_drapeaux(k, r, u[0])
for k in range(11, 31): g.serie_capitales(k, r, u[1])
for k in range(9, 29): g.serie_capitales_qcm(k, r, u[2])
for k in range(7, 17): g.serie_continents(k, r, u[3])
for k in range(9, 24): g.serie_drapeaux_qcm(k, r, u[4])
for k in range(9, 24): g.serie_capitales_vf(k, r, u[5])
for k in range(25, 45): calcul(k, r)
for k in range(18, 38): suites(k, r)
print("ok")
