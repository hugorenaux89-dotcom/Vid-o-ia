import { dateCourte, duree, heure, JOURS } from './format';
import { dateFin, dureeTravaillee } from './paie';
import { jourSemaine, lundiDe } from './temps';
import type { Creneau, Mission } from './types';

const SPECIAUX: Record<string, number> = { '€': 0x80, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '–': 0x96, '—': 0x97, 'Œ': 0x8c, 'œ': 0x9c };
/** Texte d'un PDF, entièrement en ASCII : les accents deviennent des codes, donc une lettre vaut toujours un octet. */
function texte(t: string): string {
  return [...t.replace(/[\u00a0\u202f]/g, ' ')].map((x) => {
    const n = SPECIAUX[x] ?? x.codePointAt(0)!;
    if (x === '(' || x === ')' || x === '\\') return `\\${x}`;
    if (n >= 32 && n < 127) return x;
    return n < 256 && n > 127 ? `\\${n.toString(8)}` : '?';
  }).join('');
}

interface Ligne { cases: [x: number, texte: string][]; gras?: boolean; taille?: number; trait?: boolean }
export function creerPdf(lignes: Ligne[]): string {
  const pages: string[] = [];
  let y = 0;
  for (const l of lignes) {
    const taille = l.taille ?? 10;
    const pas = taille * 1.75;
    if (!pages.length || y - pas < 50) { pages.push(''); y = 800; }
    y -= pas;
    pages[pages.length - 1] += l.cases.map(([x, t]) => `BT /F${l.gras ? 2 : 1} ${taille} Tf ${x} ${y.toFixed(1)} Td (${texte(t)}) Tj ET\n`).join('')
      + (l.trait ? `0.75 G 50 ${(y - 5).toFixed(1)} m 545 ${(y - 5).toFixed(1)} l S\n` : '');
  }
  const objets = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    ...pages.flatMap((p, i) => [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`,
      `<< /Length ${p.length} >>\nstream\n${p}endstream`,
    ]),
  ];
  let r = '%PDF-1.4\n';
  const places = objets.map((o, i) => {
    const place = r.length;
    r += `${i + 1} 0 obj\n${o}\nendobj\n`;
    return place;
  });
  const fin = r.length;
  return `${r}xref\n0 ${objets.length + 1}\n0000000000 65535 f \n${places.map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objets.length + 1} /Root 1 0 R >>\nstartxref\n${fin}\n%%EOF\n`;
}

export interface Releve { nom: string; mission: Mission; periode: string; creneaux: Creneau[]; minutesSup: number }
const trier = (l: Creneau[]) => [...l].sort((a, b) => a.date.localeCompare(b.date) || a.debut - b.debut);
const jourCourt = (d: string) => `${JOURS[jourSemaine(d)].slice(0, 3)}. ${dateCourte(d)}`;
const fin = (c: Creneau) => `${heure(c.fin)}${dateFin(c) === c.date ? '' : ' (lendemain)'}`;

export function relevePdf(r: Releve): string {
  const l: Ligne[] = [
    { cases: [[50, 'Relevé d’heures']], gras: true, taille: 20 },
    { cases: [[50, r.periode]], taille: 13 },
    ...(r.nom ? [{ cases: [[50, `Nom : ${r.nom}`]] } as Ligne] : []),
    { cases: [[50, `Mission : ${r.mission.nom}${r.mission.agence ? `, agence ${r.mission.agence}` : ''}`]] },
    { cases: [[50, '']] },
    { cases: [[50, 'Jour'], [170, 'Début'], [240, 'Fin'], [360, 'Pause'], [450, 'Travail']], gras: true, trait: true },
  ];
  const tri = trier(r.creneaux);
  let semaine = 0;
  let total = 0;
  tri.forEach((c, i) => {
    const m = dureeTravaillee(c, r.mission.pausePayee);
    semaine += m;
    total += m;
    l.push({ cases: [[50, jourCourt(c.date)], [170, heure(c.debut)], [240, fin(c)], [360, c.pause ? `${c.pause} min` : '-'], [450, duree(m)]] });
    if (!tri[i + 1] || lundiDe(tri[i + 1].date) !== lundiDe(c.date)) {
      l.push({ cases: [[240, `Semaine du ${dateCourte(lundiDe(c.date))}`], [450, duree(semaine)]], gras: true, trait: true });
      semaine = 0;
    }
  });
  l.push({ cases: [[50, '']] }, { cases: [[50, `Total : ${duree(total)}`]], gras: true, taille: 14 });
  if (r.minutesSup) l.push({ cases: [[50, `dont ${duree(r.minutesSup)} d’heures supplémentaires estimées`]] });
  l.push({ cases: [[50, '']] }, { cases: [[50, 'Signature du salarié :'], [310, 'Signature de l’entreprise :']] });
  l.push({ cases: [[50, '']], taille: 30 }, { cases: [[50, 'Heures notées par le salarié avec Heurio.']], taille: 8 });
  return creerPdf(l);
}

const decimal = (min: number) => (Math.round((min * 100) / 60) / 100).toFixed(2).replace('.', ',');
/** Tableau pour Excel en français : points-virgules, virgules décimales. */
export function releveCsv(r: Releve): string {
  const c = (t: string) => `"${(/^[=+\-@\t\r]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`;
  const lignes = trier(r.creneaux).map((x) => [dateCourte(x.date), JOURS[jourSemaine(x.date)], c(r.mission.nom), c(r.mission.agence), heure(x.debut), heure(x.fin), String(x.pause), decimal(dureeTravaillee(x, r.mission.pausePayee))]);
  return `\ufeff${[['Date', 'Jour', 'Mission', 'Agence', 'Début', 'Fin', 'Pause (min)', 'Heures'], ...lignes].map((l) => l.join(';')).join('\r\n')}\r\n`;
}
