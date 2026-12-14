"""Lot 110 : suite de la deuxième vague de 500 — séries générées (géographie, calcul, suites)."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
sys.argv = [sys.argv[0], "import"]
import gen_pays as g
from gen_calcul import calcul, suites
r = random.Random(5110)
u = [{} for _ in range(6)]
for k in range(48, 78): g.serie_drapeaux(k, r, u[0])
for k in range(46, 76): g.serie_capitales(k, r, u[1])
for k in range(44, 74): g.serie_capitales_qcm(k, r, u[2])
for k in range(27, 42): g.serie_continents(k, r, u[3])
for k in range(39, 69): g.serie_drapeaux_qcm(k, r, u[4])
for k in range(39, 69): g.serie_capitales_vf(k, r, u[5])
for k in range(70, 110): calcul(k, r)
for k in range(63, 93): suites(k, r)
