// Images à partager (1080 x 1920) dessinées dans le téléphone.
import { NIVEAUX } from './niveaux.js';
const img = u => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = u; });
export async function carte({ n, total, prenom = '', diplome = null }) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), N = NIVEAUX[n - 1]; await Promise.all([document.fonts.load('italic 900 90px Inter'), document.fonts.load('800 50px Inter'), document.fonts.load('600 40px Inter')]).catch(() => {});
  x.fillStyle = '#050506'; x.fillRect(0, 0, 1080, 1920); let g = x.createRadialGradient(540, 760, 40, 540, 760, 1000); g.addColorStop(0, N.couleur + '66'); g.addColorStop(1, '#05050600'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); x.textAlign = 'center';
  const T = (s, y, f, col, m = 960) => { x.font = f; const w = x.measureText(s).width; x.save(); x.translate(540, y); if (w > m) x.scale(m / w, m / w); if (col === 'or') { const q = x.createLinearGradient(0, -90, 0, 8); q.addColorStop(0, '#ffe9ab'); q.addColorStop(.5, '#f8b53d'); q.addColorStop(.6, '#c97716'); q.addColorStop(1, '#ffc75c'); col = q; } x.fillStyle = col; x.fillText(s, 0, 0); x.restore(); };
  T('INCREVABLE', 210, 'italic 900 112px Inter', 'or'); const L = await img(`logos/${n}.webp`), s = diplome ? 760 : 900, y0 = diplome ? 260 : 300;
  x.save(); x.beginPath(); x.roundRect(540 - s / 2, y0, s, s, s * .2); x.clip(); x.drawImage(L, 540 - s / 2, y0, s, s); x.restore();
  if (diplome) {
    T('DIPLÔME', 1120, '800 46px Inter', '#d9cdbf'); T(prenom || 'Parcours terminé', 1230, 'italic 900 104px Inter', '#fff'); T('est officiellement INCREVABLE', 1306, '800 48px Inter', '#ffbe4d');
    const P = await Promise.all(NIVEAUX.map((_, i) => img(`logos/${i + 1}-p.webp`))); P.forEach((p, i) => { x.save(); x.globalAlpha = diplome.gagnes[i + 1] ? 1 : .22; x.beginPath(); x.roundRect(75 + i * 94, 1370, 84, 84, 20); x.clip(); x.drawImage(p, 75 + i * 94, 1370, 84, 84); x.restore(); });
    [[total.toLocaleString('fr-FR'), 'pompes'], [String(diplome.jours), diplome.jours > 1 ? 'jours' : 'jour']].forEach(([a, b], i) => { x.save(); x.translate(i ? 270 : -270, 0); T(a, 1610, 'italic 900 110px Inter', '#fff', 480); T(b, 1670, '600 42px Inter', '#b9b1a8'); x.restore(); });
    T(`Du ${diplome.debut} au ${diplome.fin}`, 1780, '600 40px Inter', '#b9b1a8');
  } else { T(`NIVEAU ${n} SUR 10`, 1330, '800 48px Inter', '#d9cdbf'); T(N.nom.toUpperCase(), 1460, 'italic 900 150px Inter', N.couleur); T(`${total.toLocaleString('fr-FR')} pompes au total`, 1560, '800 54px Inter', '#fff'); T('Tiens le tempo. Deviens increvable.', 1740, '600 44px Inter', '#b9b1a8'); }
  return new Promise(ok => c.toBlob(b => ok(b), 'image/png'));
}
