// Lit un code-barres dans une image, dans le téléphone. Sert quand le navigateur ne sait pas le faire (iPhone). Chargé seulement quand on scanne.
import MultiFormatUPCEANReader from '@zxing/library/esm/core/oned/MultiFormatUPCEANReader.js';
import BinaryBitmap from '@zxing/library/esm/core/BinaryBitmap.js';
import HybridBinarizer from '@zxing/library/esm/core/common/HybridBinarizer.js';
import RGBLuminanceSource from '@zxing/library/esm/core/RGBLuminanceSource.js';
import DecodeHintType from '@zxing/library/esm/core/DecodeHintType.js';
const lecteur = new MultiFormatUPCEANReader(null), AIDE = new Map([[DecodeHintType.TRY_HARDER, true]]);
// `im` : { data, width, height } d'un canvas. Rend le numéro, ou null
export function lireImage({ data, width: w, height: h }) {
  const G = new Uint8ClampedArray(w * h); for (let i = 0; i < G.length; i++) G[i] = (data[4 * i] * 77 + data[4 * i + 1] * 150 + data[4 * i + 2] * 29) >> 8;
  const essai = (L, a, b) => { try { return lecteur.decode(new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(L, a, b))), AIDE).getText(); } catch { return null; } };
  const r = essai(G, w, h); if (r) return r; const T = new Uint8ClampedArray(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) T[x * h + (h - 1 - y)] = G[y * w + x]; return essai(T, h, w);   // le paquet est peut-être tourné
}
