// Séances sorties d'une montre : GPX, TCX et FIT. Le fichier est lu dans le téléphone, il ne part nulle part.
import { metres, dessin, coder } from './sante.js'; import * as M from './memoire.js'; import { sportMot, sportFit } from './sports.js';
const fin = x => Number.isFinite(x) ? x : null;
function gpx(t) { const R = []; for (const x of t.matchAll(/<(?:\w+:)?trkpt\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?trkpt>/g)) { const a = n => +new RegExp(`\\b${n}\\s*=\\s*["']([^"']+)`).exec(x[1])?.[1]; R.push({ lat: fin(a('lat')), lon: fin(a('lon')), t: fin(Date.parse(/<time>([^<]+)/.exec(x[2])?.[1]) / 1000), fc: fin(+/<(?:\w+:)?hr>\s*(\d+)/.exec(x[2])?.[1]) }); } return { P: R, sp: sportMot(/<type>([^<]*)/.exec(t)?.[1]) }; }
function tcx(t) { const v = (x, n) => fin(parseFloat(new RegExp(`<${n}>\\s*([-\\d.]+)`).exec(x)?.[1])); return { P: [...t.matchAll(/<Trackpoint>([\s\S]*?)<\/Trackpoint>/g)].map(([, x]) => ({ lat: v(x, 'LatitudeDegrees'), lon: v(x, 'LongitudeDegrees'), d: v(x, 'DistanceMeters'), t: fin(Date.parse(/<Time>([^<]+)/.exec(x)?.[1]) / 1000), fc: fin(+/<HeartRateBpm[^>]*>\s*<Value>\s*(\d+)/.exec(x)?.[1]) })), sp: sportMot(/<Activity\s+Sport="([^"]*)/.exec(t)?.[1]), ...tours(t) }; }
// TCX : le total de chaque tour. En piscine, la distance et le temps ne sont que là
function tours(t) { let s = 0, m = 0; for (const [, a, b] of t.matchAll(/<TotalTimeSeconds>\s*([\d.]+)\s*<\/TotalTimeSeconds>(?:\s*<DistanceMeters>\s*([\d.]+))?/g)) { s += +a || 0; m += +b || 0; } return { s, m, de: fin(Date.parse(/<Lap\s+StartTime="([^"]+)/.exec(t)?.[1] || /<Id>([^<]+)/.exec(t)?.[1]) / 1000) }; }
// FIT (Garmin, Coros, Wahoo, Suunto…) : on ne lit que les points (message 20) et le résumé (message 18)
function fit(buf) {
  const v = new DataView(buf), n0 = v.getUint8(0), fini = Math.min(buf.byteLength, n0 + v.getUint32(4, true)), D = {}, P = []; let i = n0, S = null, T = 0;
  const lire = (p, base, le, l) => { const b = base & 31; if (b === 0 || b === 2 || b === 10 || b === 13) { const x = v.getUint8(p); return x === 255 ? null : x; } if (b === 1) return v.getInt8(p); if (b === 3 && l >= 2) return v.getInt16(p, le); if ((b === 4 || b === 11) && l >= 2) { const x = v.getUint16(p, le); return x === 65535 ? null : x; } if (b === 5 && l >= 4) { const x = v.getInt32(p, le); return x === 0x7fffffff ? null : x; } if ((b === 6 || b === 12) && l >= 4) { const x = v.getUint32(p, le); return x === 0xffffffff ? null : x; } return null; };
  while (i < fini) {
    const h = v.getUint8(i++), court = h & 128, loc = court ? h >> 5 & 3 : h & 15;
    if (!court && h & 64) { const le = !v.getUint8(i + 1), g = v.getUint16(i + 2, le), n = v.getUint8(i + 4), C = []; i += 5; let t = 0; for (let k = 0; k < n; k++, i += 3) { C.push([v.getUint8(i), v.getUint8(i + 1), v.getUint8(i + 2)]); t += C.at(-1)[1]; } if (h & 32) { const m = v.getUint8(i++); for (let k = 0; k < m; k++, i += 3) t += v.getUint8(i + 1); } D[loc] = { g, C, t, le }; continue; }
    const d = D[loc]; if (!d) throw Error('fit'); if (i + d.t > fini) break; const o = {}; let p = i; for (const [n, l, b] of d.C) { if (d.g === 20 || d.g === 18) o[n] = lire(p, b, d.le, l); if (n === 253) o[253] = lire(p, b, d.le, l); p += l; } i += d.t;
    if (court && T) { const x = h & 31; T += (x - (T & 31) + 32) & 31; o[253] ??= T; } else if (o[253]) T = o[253];
    if (d.g === 20) P.push({ lat: o[0] == null ? null : o[0] * 180 / 2 ** 31, lon: o[1] == null ? null : o[1] * 180 / 2 ** 31, d: o[5] == null ? null : o[5] / 100, t: o[253] ? o[253] + 631065600 : null, fc: o[3] ?? null }); else if (d.g === 18) S = o;
  }
  return { P, sp: sportFit(S?.[5], S?.[6]), de: S?.[2] ? S[2] + 631065600 : null, m: S?.[9] ? S[9] / 100 : 0, s: S?.[8] ? S[8] / 1000 : 0, fc: S?.[16] || 0 };
}
export function lireSeance(buf) {
  const u = new Uint8Array(buf), estFit = u.length > 14 && String.fromCharCode(...u.slice(8, 12)) === '.FIT'; let R; if (estFit) R = fit(buf); else { const t = new TextDecoder().decode(buf); R = /<TrainingCenterDatabase/.test(t) ? tcx(t) : /<(?:\w+:)?gpx\b/i.test(t) ? gpx(t) : null; }
  const P = R?.P.filter(p => p.t) || []; if (P.length < 2 && !(R?.de && R.s)) return null; let m = 0, s = 0, av = null, fs = 0, nf = 0; const k = []; let sk = 0;
  for (const p of P) { if (p.fc >= 30 && p.fc <= 240) { fs += p.fc; nf++; } if (av) { const dt = p.t - av.t, l = p.d != null && av.d != null ? Math.max(0, p.d - av.d) : p.lat != null && av.lat != null ? metres(av, p) : 0; if (dt <= 0) continue; const T = dt > 60 && l < 30 ? 0 : dt; if (l / dt < 30) { while (m + l >= (k.length + 1) * 1000) { const x = Math.round(s + T * (((k.length + 1) * 1000 - m) / l) - sk); k.push(Math.max(1, x)); sk += x; } m += l; } s += T; } av = p; }
  const D = new Date((P[0]?.t || R.de) * 1000), z = n => String(n).padStart(2, '0'), ecart = R.m && m && Math.abs(R.m - m) / R.m > .05;
  return { j: `${D.getFullYear()}-${z(D.getMonth() + 1)}-${z(D.getDate())}`, h: `${z(D.getHours())}:${z(D.getMinutes())}`, sp: R.sp || (P.some(p => p.lat != null) || R.m || m ? 'course' : 'autre'), ...(R.sp ? {} : { doute: 1 }), m: Math.round(R.m || m), s: Math.round(R.s || s), k: ecart ? [] : k, t: dessin(P), g: M.etat.reglages.carte === false ? '' : coder(P), fc: Math.round(R.fc || (nf ? fs / nf : 0)), src: 'fichier' };
}
