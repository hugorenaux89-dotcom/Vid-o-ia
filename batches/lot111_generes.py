"""Lot 111 : troisième vague — séries générées (géographie, calcul, suites)."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
sys.argv = [sys.argv[0], "import"]
import gen_pays as g
from gen_calcul import calcul, suites
r = random.Random(5111)
u = [{} for _ in range(6)]
for k in range(78, 108): g.serie_drapeaux(k, r, u[0])
for k in range(76, 106): g.serie_capitales(k, r, u[1])
for k in range(74, 104): g.serie_capitales_qcm(k, r, u[2])
for k in range(42, 57): g.serie_continents(k, r, u[3])
for k in range(69, 99): g.serie_drapeaux_qcm(k, r, u[4])
for k in range(69, 99): g.serie_capitales_vf(k, r, u[5])
for k in range(110, 150): calcul(k, r)
for k in range(93, 123): suites(k, r)
