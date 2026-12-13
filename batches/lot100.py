"""Lot 100 : nouvelles séries de calcul mental et de suites logiques (graine différente)."""
import sys, os, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_calcul import calcul, suites

r = random.Random(2026)
for k in (16, 17): calcul(k, r)
for k in (9, 10): suites(k, r)
print("ok")
