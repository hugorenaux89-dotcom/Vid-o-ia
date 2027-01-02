// Le paquet de cartes : un vrai sachet métallisé en 3D (gonflé, plis, bords sertis), avec le personnage choisi et la flamme en relief.
import { WebGLRenderer, Scene, PerspectiveCamera, LinearSRGBColorSpace, SRGBColorSpace, Matrix4, PlaneGeometry, Mesh, MeshPhysicalMaterial, MeshBasicMaterial, CanvasTexture, PMREMGenerator, ACESFilmicToneMapping, Color, BoxGeometry, BackSide, SphereGeometry } from 'three';
import { chargerAthlete } from '../../src/corps.js'; import { tracerFlamme, ENCRE } from '../../src/marque.js'; import { POSES, preparer, donnerMatrice } from '../../src/poses.js';
donnerMatrice(Matrix4); await Promise.all(['900 90px Titre', '700 30px Texte'].map(f => document.fonts.load(f)));
const W = 1040, H = 1520, toile = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const flamme = tracerFlamme;
const ra = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); ra.outputColorSpace = LinearSRGBColorSpace; ra.setSize(1600, 1600); const corps = {};
async function perso(qui) { const A = corps[qui] ??= await chargerAthlete('/modele/', qui); preparer(A); const sc = new Scene(); sc.add(A.groupe); const cam = new PerspectiveCamera(2 * Math.atan(11.4 / 2 / 26) * 180 / Math.PI, 1, .1, 200); cam.position.set(0, 8.2, 26); cam.lookAt(0, 3.5, 0); A.matiere(0); A.u.teinte.value = 0; A.u.sol.value = -9; A.u.expo.value = .8; A.poser(POSES.pompes({ d: .04, force: { pectoraux: 1, triceps: 1, epaules: .25 } })); ra.render(sc, cam); const [c, x] = toile(1600, 1600); x.drawImage(ra.domElement, 0, 0); const D = x.getImageData(0, 0, 1600, 1600), d = D.data; for (let i = 3; i < d.length; i += 4) d[i] = Math.max(0, Math.min(255, (d[i] - 150) * 2.6)); x.putImageData(D, 0, 0); return c; }
// un studio : grandes boîtes à lumière, pour des reflets de sachet brillant
const r = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = SRGBColorSpace;
const st = new Scene(); { const b = (w, h, d, x, y, z, i, c = '#fff') => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(i) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); }; st.add(new Mesh(new SphereGeometry(40), new MeshBasicMaterial({ color: new Color('#a39a92'), side: BackSide }))); b(4, 22, .1, -16, 5, 5, 7); b(2.2, 22, .1, 15, 2, 8, 6); b(16, 4, .1, 0, 17, 8, 7); b(1.2, 20, .1, -6, 0, 18, 2.4); b(20, 5, .1, 0, -16, 6, 1.6, '#e9e4d6'); }
const env = new PMREMGenerator(r).fromScene(st, .015).texture;
let g = 5; const rnd = () => (g = g * 16807 % 2147483647) / 2147483647, B = Array.from({ length: 4096 }, rnd), sm = t => t * t * (3 - 2 * t), N = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), h = (p, q) => B[((q & 63) << 6) + (p & 63)]; return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
const SER = .062;   // hauteur des bords sertis
window.paquet = async (qui, { ry = 0, rx = 0, w = 1040, h = 1500 } = {}) => {
  const P = await perso(qui), [c, x] = toile(), [m, y] = toile(), [b, z] = toile();
  // l'image imprimée
  let G = x.createLinearGradient(0, 0, 0, H); G.addColorStop(0, '#d3f557'); G.addColorStop(.5, '#c4ec3c'); G.addColorStop(1, '#a9d326'); x.fillStyle = G; x.fillRect(0, 0, W, H);
  x.save(); G = x.createLinearGradient(0, H * .1, 0, H * .72); G.addColorStop(0, '#20231a'); G.addColorStop(1, '#14160f'); x.fillStyle = G; flamme(x, W / 2, H * .345, 400); x.fill(); x.restore();
  const p0 = [W * .5 - 500, H * .20, 1000, 1000]; x.save(); x.shadowColor = '#14160f80'; x.shadowBlur = 40; x.shadowOffsetY = 18; x.drawImage(P, ...p0); x.restore();
  x.textAlign = 'center'; x.fillStyle = ENCRE; x.font = '900 330px Titre'; x.fillText('RAVIGO', W / 2, H * .868, W * .84); x.font = '700 46px Texte'; x.fillText('3 cartes', W / 2, H * .905);
  // métal : brillant partout, l'encre du personnage et des lettres un peu plus mate (bleu : métal, vert : rugosité)
  y.fillStyle = 'rgb(0,82,150)'; y.fillRect(0, 0, W, H); const [t, q] = toile(); q.drawImage(P, ...p0); q.globalCompositeOperation = 'source-in'; q.fillStyle = 'rgb(0,120,30)'; q.fillRect(0, 0, W, H); y.drawImage(t, 0, 0); y.textAlign = 'center'; y.fillStyle = 'rgb(0,90,40)'; y.font = '900 330px Titre'; y.fillText('RAVIGO', W / 2, H * .868, W * .84);
  // relief : la flamme et les lettres en creux
  z.fillStyle = '#000'; z.fillRect(0, 0, W, H); z.filter = 'blur(5px)'; z.fillStyle = '#999'; flamme(z, W / 2, H * .345, 400); z.fill(); z.fillStyle = '#fff'; z.textAlign = 'center'; z.filter = 'blur(2px)'; z.font = '900 330px Titre'; z.fillText('RAVIGO', W / 2, H * .868, W * .84);
  // le bord en dents de scie
  const [al, a] = toile(); a.fillStyle = '#000'; a.fillRect(0, 0, W, H); a.fillStyle = '#fff'; a.beginPath(); const n = 40, d = W / n; for (let i = 0; i <= n; i++) { a.lineTo(i * d, 0 + 2); if (i < n) a.lineTo((i + .5) * d, 16); } for (let i = n; i >= 0; i--) { a.lineTo(i * d, H - 2); if (i > 0) a.lineTo((i - .5) * d, H - 16); } a.fill();
  const T = (k, s) => { const t = new CanvasTexture(k); t.anisotropy = 8; if (s) t.colorSpace = SRGBColorSpace; return t; };
  const geo = new PlaneGeometry(5.2, 7.6, 520, 760), o = geo.attributes.position; for (let i = 0; i < o.count; i++) { const u = o.getX(i) / 2.6, v = o.getY(i) / 3.8, V = Math.min(1, Math.abs(v) / (1 - SER * 2)), bo = 1 - Math.abs(v), serti = bo < SER * 2 ? 1 : 0, gonfle = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), .62) * Math.pow(Math.max(0, 1 - Math.pow(V, 3.4)), .7);
    const pli = Math.pow(V, 5) * (.5 + .5 * Math.sin(u * 21 + 3 * N(u * 3 + 9, v > 0 ? 1.5 : 7.5))) * .085 * (1 - serti) * (1 - Math.pow(Math.abs(u), 8)), froisse = (N(u * 3.2 + 20, v * 4.4 + 20) - .5) * .11 * (1 - serti) + Math.pow(Math.abs(u), 6) * (N(u + 3, v * 15 + 4) - .5) * .12 * (1 - serti);
    const raies = serti ? .022 * Math.sin(o.getY(i) * 62) : 0; o.setZ(i, gonfle * .78 + pli + froisse * gonfle + raies); if (!serti) o.setX(i, o.getX(i) * (1 - .022 * Math.pow(1 - V * V, .8))); }
  geo.computeVertexNormals(); const M = new Mesh(geo, new MeshPhysicalMaterial({ map: T(c, 1), metalnessMap: T(m), roughnessMap: T(m), metalness: 1, roughness: 1, bumpMap: T(b), bumpScale: 9, alphaMap: T(al), alphaTest: .5, envMap: env, envMapIntensity: 1.25, clearcoat: .35, clearcoatRoughness: .2, iridescence: .35, iridescenceIOR: 1.5 }));
  const sc = new Scene(); sc.add(M); M.rotation.set(rx, ry, 0); r.setSize(w, h); const cam = new PerspectiveCamera(20, w / h, .1, 100); cam.position.set(0, 0, 24.5); r.render(sc, cam); return r.domElement.toDataURL('image/png').split(',')[1]; };
window.ok = 1;
