"""Lot 109 : deuxième vague de 500 — séries générées (géographie, calcul, suites)."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
sys.argv = [sys.argv[0], "import"]
import gen_pays as g
from gen_calcul import calcul, suites
r = random.Random(5109)
u = [{} for _ in range(6)]
for k in range(33, 48): g.serie_drapeaux(k, r, u[0])
for k in range(31, 46): g.serie_capitales(k, r, u[1])
for k in range(29, 44): g.serie_capitales_qcm(k, r, u[2])
for k in range(17, 27): g.serie_continents(k, r, u[3])
for k in range(24, 39): g.serie_drapeaux_qcm(k, r, u[4])
for k in range(24, 39): g.serie_capitales_vf(k, r, u[5])
for k in range(45, 70): calcul(k, r)
for k in range(38, 63): suites(k, r)
