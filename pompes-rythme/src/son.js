// Musique et effets entièrement synthétisés, calés sur la même chronologie que l'image.
import { CLAC } from './temps.js';
export const SR = 48000;
export function creerSon(ch) {
  const N = Math.round(ch.duree * SR), mus = [new Float32Array(N), new Float32Array(N)], fx = [new Float32Array(N), new Float32Array(N)];
  let s = 12345; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
  const TAU = Math.PI * 2, f = m => 440 * 2 ** ((m - 69) / 12);
  const note = (bus, t0, d, g, pan, fn) => { const i0 = Math.round(t0 * SR), n = Math.round(d * SR), l = g * Math.cos((pan + 1) * Math.PI / 4) * 1.414, r = g * Math.sin((pan + 1) * Math.PI / 4) * 1.414;
    for (let i = 0; i < n; i++) { const j = i0 + i; if (j < 0 || j >= N) continue; const v = fn(i / SR, i / n) * Math.min(1, (n - i) / 200); bus[0][j] += v * l; bus[1][j] += v * r; } };
  const kick = (t, g, bus = mus, lon = .28) => { let p = 0; note(bus, t, lon, g, 0, x => { p += TAU * (46 + 135 * Math.exp(-x * 34)) / SR; return Math.sin(p) * Math.exp(-x * 11) + Math.exp(-x * 420) * .35; }); };
  const hat = (t, g, d = .05, pan = .25) => { let a = 0, b = 0; note(mus, t, d, g, pan, x => { const w = rnd(); const h = w - a; a = w; const o = h - b * .4; b = h; return o * .5 * Math.exp(-x * (3.2 / d)); }); };
  const clap = (t, g, bus = mus) => { let a = 0, b = 0; note(bus, t, .2, g, 0, x => { const w = rnd(); a += .38 * (w - a); b += .09 * (a - b); const e = x < .024 ? Math.exp(-(x % .012) * 220) : Math.exp(-(x - .024) * 24); return (a - b) * e * 1.5; }); };
  const basse = (t, d, m, g, co) => { let p = 0, q = 0, y1 = 0, y2 = 0; const w = f(m); note(mus, t, d, g, 0, (x, k) => { p = (p + w / SR) % 1; q = (q + w * 1.006 / SR) % 1; const saw = (p * 2 - 1 + q * 2 - 1) * .5, c = Math.min(.4, (co * (.35 + .65 * Math.exp(-x * 9))) * TAU / SR); y1 += c * (saw - y1); y2 += c * (y1 - y2); return (y2 * 1.1 + Math.sin(p * TAU) * .5) * Math.min(1, x * 300) * (1 - k * k); }); };
  const pluck = (t, m, g, pan, d = .32) => { const w = f(m); note(mus, t, d, g, pan, x => (Math.sin(TAU * w * x + 1.6 * Math.exp(-x * 18) * Math.sin(TAU * w * 2 * x))) * Math.exp(-x * 11) * Math.min(1, x * 500)); };
  const nappe = (t, d, ms, g) => { ms.forEach((m, i) => { const w = f(m), ph = [0, .3, .6]; let y = 0; note(mus, t, d, g / ms.length, (i / (ms.length - 1 || 1)) * 1.2 - .6, (x, k) => { let v = 0; for (let j = 0; j < 3; j++) { ph[j] = (ph[j] + w * (1 + (j - 1) * .005) / SR) % 1; v += ph[j] * 2 - 1; } y += .075 * (v / 3 - y); return y * Math.min(1, x / .06) * Math.min(1, (1 - k) * 8); }); }); };
  const montee = (t0, t1, g) => { let a = 0, b = 0, p = 0; const d = t1 - t0; note(mus, t0, d, g, 0, (x, k) => { const w = rnd(), c = .02 + .5 * k * k; a += c * (w - a); b += c * .25 * (a - b); p += TAU * (180 + 900 * k * k) / SR; return ((a - b) * 1.1 + Math.sin(p) * .14) * k * k; }); };

  // accords : la mineur sombre — Am, F, Dm, E
  const AC = [[45, [57, 60, 64]], [41, [57, 60, 65]], [38, [57, 62, 65]], [40, [56, 59, 64]]], n = ch.reps.length, p1 = ch.reps[0].t;
  nappe(0, p1, [45, 57, 60, 64], .26);
  for (let i = 0; i < 8; i++) if (i / 2 >= 0) pluck(i * .5, [69, 76, 72, 76][i % 4], .07, i % 2 ? .4 : -.4);
  montee(p1 - 2.2, p1, .30);
  ch.reps.forEach((r, i) => { const fin = i === n - 1 ? ch.fin : r.t + r.apres, L = i === n - 1 ? .85 : r.apres, b = r.e / 4, pr = i / (n - 1), [ba, ac] = AC[Math.floor(i / 2) % 4], nb = i === n - 1 ? 2 : r.beats;
    nappe(r.t, L, ac, .20 + .10 * pr);
    for (let k = 0; k < nb; k++) { const t = r.t + k * b; if (k) kick(t, .50); if (k % 2) clap(t, .26 + .12 * pr); hat(t + b / 2, .20 + .08 * pr, .06);
      if (i >= 4) { hat(t + b / 4, .09, .03, -.3); hat(t + 3 * b / 4, .11, .03, -.3); }
      for (let h = 0; h < 2; h++) basse(t + h * b / 2, b * .46, ba + (k % 4 === 3 && h ? 12 : 0) - (ba > 43 ? 12 : 0) + 0, .42, 500 + 1500 * pr);
      const pas = i >= ch.mi - 1 ? 4 : 2; for (let h = 0; h < pas; h++) pluck(t + h * b / pas, ac[(k * pas + h) % 3] + 12 + ((k + h) % 4 === 3 ? 12 : 0), .06 + .07 * pr, h % 2 ? .45 : -.45, .25); }
  });
  const a10 = ch.reps[ch.mi - 1]; if (n >= 10) montee(a10.t - a10.avant * .95, a10.t, .38);
  // effet de pompe : la musique s'efface un instant à chaque impact
  for (const r of ch.reps) { const i0 = Math.round(r.t * SR); for (let i = 0; i < SR * .3; i++) { const j = i0 + i; if (j < N) { const d = 1 - .62 * Math.exp(-i / SR * 13); mus[0][j] *= d; mus[1][j] *= d; } } }
  // --- effets ---
  const bip = (t, m, d, g) => note(fx, t, d, g, 0, (x, k) => (Math.sin(TAU * f(m) * x) + .3 * Math.sin(TAU * f(m) * 2 * x)) * Math.min(1, x * 400) * Math.exp(-x * 5) * (1 - k * k));
  bip(1, 76, .2, .36); bip(2, 76, .2, .36); bip(3, 76, .2, .36); bip(4, 88, .42, .38);
  for (const r of ch.reps) { const pan = r.mouv === 'gauche' ? -.6 : r.mouv === 'droite' ? .6 : 0; kick(r.t, 1.05, fx, .42);
    let a = 0; note(fx, r.t, .16, .62, pan, x => { a += .30 * (rnd() - a); return a * Math.exp(-x * 34); });
    const m = r.mouv === 'bas' ? 57 : r.mouv === 'gauche' ? 64 : 67; note(fx, r.t, .22, .30, pan, x => (Math.sin(TAU * f(m) * x) + .5 * Math.sin(TAU * f(m) * 2.01 * x)) * Math.exp(-x * 19));
    if (r.mouv === 'claquee') { clap(r.t + CLAC, 1.15, fx); kick(r.t + .64, .7, fx, .3); }
    if (r.maintien) note(fx, r.t, r.maintien + .1, .13, 0, (x, k) => Math.sin(TAU * (110 + 110 * k) * x) * Math.min(1, x * 20) * (.4 + .6 * k));
    note(fx, r.haut, .05, .09, .3, x => Math.sin(TAU * 1900 * x) * Math.exp(-x * 90)); }
  // victoire
  kick(ch.fin, .9, fx, .4); [69, 73, 76, 81, 85, 88].forEach((m, i) => note(fx, ch.fin + i * .085, 1.3, .17, (i % 2 ? .35 : -.35), x => (Math.sin(TAU * f(m) * x) + .35 * Math.sin(TAU * f(m) * 2 * x)) * Math.exp(-x * 3.4) * Math.min(1, x * 300)));
  nappe(ch.fin, ch.duree - ch.fin, [45, 57, 61, 64, 69], .30);
  // mixage + réverbération courte
  const out = [0, 1].map(c => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = mus[c][i] * .8 + fx[c][i]; return o; });
  [0, 1].forEach(c => { const o = out[c], w = new Float32Array(N); for (const [d, g] of [[.0297 + c * .0031, .72], [.0371 + c * .0023, .70], [.0453 + c * .0017, .67]]) { const k = Math.round(d * SR), b = new Float32Array(N); let lp = 0; for (let i = 0; i < N; i++) { const fb = i >= k ? b[i - k] : 0; lp += .4 * (fb - lp); b[i] = (mus[c][i] + fx[c][i] * .35) * .12 + lp * g; w[i] += b[i]; } } for (let i = 0; i < N; i++) o[i] += w[i] * .45; });
  for (const o of out) for (let i = 0; i < N; i++) o[i] = Math.tanh(o[i] * 1.15) * .9 * Math.min(1, i / 240) * Math.min(1, (N - i) / (SR * .35));
  return out;
}
export function wav([l, r]) { const n = l.length, b = Buffer.alloc(44 + n * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.max(-1, Math.min(1, l[i])) * 32767 | 0, 44 + i * 4); b.writeInt16LE(Math.max(-1, Math.min(1, r[i])) * 32767 | 0, 46 + i * 4); } return b; }
