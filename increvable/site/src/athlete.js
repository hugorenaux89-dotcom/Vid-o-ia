// Athlète 3D : même squelette que les vidéos, modèle allégé, muscles dorés, et mouvements variés (claquée, large, serrée...).
import { Vector3, Quaternion, Matrix4, ShaderMaterial, DoubleSide, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, Group, BufferGeometry, BufferAttribute, Mesh } from 'three';
const THREE = { Vector3, Quaternion, Matrix4, ShaderMaterial, DoubleSide, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, Group, BufferGeometry, BufferAttribute, Mesh };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const Q = THREE.Quaternion, M4 = THREE.Matrix4;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;

const VS = `
attribute vec4 si; attribute vec4 sw; attribute vec4 det;
uniform mat4 os[NB]; uniform float echelle, phase;
varying vec3 vN, vP, vR; varying vec4 vD;
void main(){
  mat4 m = os[int(si.x+.5)]*sw.x + os[int(si.y+.5)]*sw.y + os[int(si.z+.5)]*sw.z + os[int(si.w+.5)]*sw.w;
  vec3 q = position*echelle; vec4 w = m*vec4(q,1.); vP = w.xyz; vR = q; vN = mat3(m)*normal; vD = vec4(det.x, det.y*phase, det.zw);
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const FS = `
precision highp float;
varying vec3 vN, vP, vR; varying vec4 vD;
uniform float effort, vivid, avant, estTete; uniform vec3 muscle, teinte, lisere;
float hash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float noise(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float boite(vec3 r, vec3 d, float a, float b){ return smoothstep(a,b,dot(r,normalize(d))); }
void main(){
  float red=vD.x, ph=vD.y, m=vD.z, creux=vD.w;
  float nz = noise(vR*1.7)*1.6 + noise(vR*6.)*.35;
  float p = ph*5.2 + nz*.55;
  float fib = (.5+.5*sin(p))*.62 + (.5+.5*sin(p*2.37+nz*1.5))*.38;
  float h = fib*m*mix(.006,.017,red);
  if(!gl_FrontFacing){ gl_FragColor=vec4(vec3(.24,.25,.26)*smoothstep(avant-7.5,avant-1.2,vP.z),smoothstep(avant-8.5,avant-3.8,vP.z)); return; }
  vec3 N = normalize(vN), Vw = normalize(cameraPosition-vP);
  vec3 dx=dFdx(vP), dy=dFdy(vP); vec3 r1=cross(dy,N), r2=cross(N,dx); float det_=dot(dx,r1);
  vec3 g = sign(det_)*(dFdx(h)*r1+dFdy(h)*r2);
  vec3 Nb = normalize(abs(det_)*N - g);
  float nv = clamp(dot(Nb,Vw),0.,1.), nvs = clamp(dot(N,Vw),0.,1.);
  vec3 R = reflect(-Vw,Nb);
  float ao = mix(.30,1.,smoothstep(0.,.9,creux));
  // studio : grande boîte au-dessus, deux latérales, remplissage face
  float spec = boite(R,vec3(0.,1.,.35),.55,.98)*.42 + boite(R,vec3(-1.,.35,.15),.62,.97)*.55 + boite(R,vec3(1.,.35,.15),.62,.97)*.55
             + boite(R,vec3(-.35,.25,1.),.90,.995)*.09 + boite(R,vec3(.35,.25,1.),.90,.995)*.09;
  float dif = .5+.5*Nb.y; dif = dif*dif*.075 + max(dot(Nb,normalize(vec3(0.,.5,1.))),0.)*.055;
  vec3 col = vec3(dif)*.8*mix(.9,1.08,fib*m+(1.-m)*.5) + spec*vec3(.80,.86,.92)*.55*mix(1.,.85+.25*fib,m);
  col *= ao; col += teinte*.05*(1.-nvs);
  // muscles sollicités
  float e = red*(.62+.55*effort)*vivid;
  float rl = .26+.84*pow(max(dot(Nb,normalize(vec3(0.,.30,1.))),0.),1.3);
  vec3 rc = muscle*mix(.50,1.02,pow(fib,1.2))*rl*ao*1.25;
  rc += vec3(1.,.86,.55)*pow(fib,5.)*spec*.55 + vec3(1.,.62,.20)*pow(fib,6.)*effort*.16;
  col = mix(col, rc + spec*.12, clamp(e*1.05,0.,.90));
  // liseré lumineux
  float rim = pow(1.-nvs,2.4)*1.45;
  col += lisere*rim*mix(1.0,.75,red)*mix(.55,1.,ao);
  col = col/(1.+col*.22);
  float fond = smoothstep(avant-7.5, avant-1.2, vP.z);
  float a = smoothstep(avant-8.5, avant-3.8, vP.z);
  col *= fond*mix(.72,1.,smoothstep(-.1,1.0,vP.y));
  gl_FragColor = vec4(pow(clamp(col,0.,1.),vec3(1./1.3))*a, a);
}`;

export async function chargerAthlete(base = 'modele/') {
  const [meta, buf] = await Promise.all([fetch(base + 'athlete.json').then(r => { if (!r.ok) throw Error('modèle'); return r.json(); }), fetch(base + 'athlete-texte.json').then(r => { if (!r.ok) throw Error('modèle'); return r.json(); }).then(j => Uint8Array.from(atob(j.b64), c => c.charCodeAt(0)).buffer)]);
  const nb = meta.os.length, id = {}; meta.os.forEach((o, i) => { id[o.nom] = i; o.t = V(...o.tete); o.q = V(...o.queue); });
  const mats = meta.os.map(() => new M4()), v = x => ({ value: x });
  const u = { os: v(mats), echelle: v(meta.echelle), phase: v(meta.phase), effort: v(0), vivid: v(1), avant: v(3), muscle: v(V(1.7, .70, .07)), teinte: v(V(.8, .4, .1)), lisere: v(V(1, .88, .70)), estTete: v(0) };
  const mat = new THREE.ShaderMaterial({ vertexShader: VS.replace('NB', nb), fragmentShader: FS, uniforms: u, premultipliedAlpha: true, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  const groupe = new THREE.Group();
  for (const p of meta.parts) {
    const g = new THREE.BufferGeometry(), f = (nom, k, T, norme) => g.setAttribute(nom, new THREE.BufferAttribute(new T(buf, p[k], p.nv * 4), 4, norme));
    f('position', 'p', Int16Array, true); f('normal', 'n', Int8Array, true); f('det', 'a', Int16Array, true); f('si', 'si', Uint8Array, false); f('sw', 'sw', Uint8Array, true);
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, p.tri, p.nt * 3), 1));
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; groupe.add(m);
  }
  // --- outils de squelette ---
  const T = n => meta.os[id[n]].t, rot = meta.os.map(() => new Q());
  const pose = (n, R, tete) => { const i = id[n]; rot[i].copy(R); const h = meta.os[i].t;
    mats[i].makeRotationFromQuaternion(R).setPosition(tete.clone().sub(h.clone().applyQuaternion(R))); };
  const pt = (n, p) => p.clone().applyMatrix4(mats[id[n]]);
  const suit = (n, dR = null) => { const pa = meta.os[meta.os[id[n]].parent].nom, R = rot[id[pa]].clone(); if (dR) R.premultiply(dR); pose(n, R, pt(pa, T(n))); };
  const base3 = (a, r) => { const x = a.clone().normalize(), y = r.clone().addScaledVector(x, -r.dot(x)).normalize(), z = x.clone().cross(y); return new M4().makeBasis(x, y, z); };
  const aligne = (a, r, A, Rr) => new Q().setFromRotationMatrix(base3(A, Rr).multiply(base3(a, r).transpose()));
  const min = (a, b) => new Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  const ax = (x, y, z, d) => new Q().setFromAxisAngle(V(x, y, z).normalize(), d * Math.PI / 180);

  // état : d = profondeur (0 haut, 1 bas), lat = décalage (-1 gauche écran, +1 droite), souffle
  const REG = { main: 4.5, poignet: .46 };
  let HAUT = 5.45;
  function poser({ d, lat, souffle = 0, ecart = 1, saut = 0, claque = 0 }) {   // ecart : 1 normal, <1 serrée, >1 large ; saut : hauteur du décollage ; claque : 1 = mains jointes
    const pitch = mix(60, 72, d);            // inclinaison du buste vers l'avant
    const ec = REG.main * ecart, hautE = HAUT - Math.max(0, ecart - 1) * 2.6 + Math.max(0, 1 - ecart) * .35;
    const hy = mix(hautE, 1.75, d) + souffle * .05 + saut, x = lat * 1.45 * d;
    const c = V(0, 6.1, .22);                            // centre des épaules
    const R = ax(0, 0, 1, -lat * d * 5).multiply(ax(0, 1, 0, lat * d * 3)).multiply(ax(1, 0, 0, pitch));
    const C = V(x, hy, .1);
    pose('root', R, C.clone().add(T('root').clone().sub(c).applyQuaternion(R)));
    const lx = V(1, 0, 0).applyQuaternion(R);
    for (const n of ['spine05', 'spine04', 'spine03', 'spine02', 'spine01']) suit(n);
    // tête : regard vers l'avant et le sol
    const Rt = ax(0, 0, 1, -lat * d * 2).multiply(ax(1, 0, 0, mix(28, 40, d)));
    ['neck01', 'neck02', 'neck03', 'head'].forEach((n, i) => { const k = [.3, .6, .85, 1][i]; const pa = meta.os[meta.os[id[n]].parent].nom; pose(n, rot[id.spine01].clone().slerp(Rt, k), pt(pa, T(n))); });
    for (const [s, sg] of [['L', 1], ['R', -1]]) {
      // ceinture scapulaire
      const av = mix(16, -6, d), Rc = new Q().setFromAxisAngle(V(0, 1, 0).applyQuaternion(R), -sg * av * Math.PI / 180);
      suit('clavicle.' + s, Rc); suit('shoulder01.' + s);
      const S = T('upperarm01.' + s), E = T('lowerarm01.' + s), H = T('wrist.' + s);
      const Sw = pt('shoulder01.' + s, S), Hw = V(mix(sg * ec, sg * .22 + x, claque), mix(REG.poignet + saut * .9, hy - 2.35, claque), mix(.55, 1.5, claque));
      const l1 = S.distanceTo(E), l2 = E.distanceTo(H), D = Hw.clone().sub(Sw); let L = D.length(); const Lm = (l1 + l2) * .9985;
      (poser.ext ??= {})[s] = L / (l1 + l2);
      const Lc = Math.min(L, Lm), u0 = D.clone().normalize(), a = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - a * a));
      const kp = clamp(d * 1.6), pole = V(sg * mix(.75, 1., kp), mix(.3, .55, kp), -.75);   // bras tendus : le coude plie vers l'arrière, jamais sur le côté pole.addScaledVector(u0, -pole.dot(u0)).normalize();
      const Ew = Sw.clone().addScaledVector(u0, a).addScaledVector(pole, hh);
      const A1 = Ew.clone().sub(Sw).normalize(), A2 = Hw.clone().sub(Ew).normalize(), fl = pole.clone().negate();
      const a1 = E.clone().sub(S), a2 = H.clone().sub(E), rf = a2.clone();
      const R1 = aligne(a1, rf, A1, fl), R2 = aligne(a2, a1.clone().negate(), A2, fl);
      const Rs = rot[id['shoulder01.' + s]], sw1 = min(a1.clone().applyQuaternion(Rs), A1).multiply(Rs);
      pose('upperarm01.' + s, sw1.clone().slerp(R1, .5), Sw);
      pose('upperarm02.' + s, R1, pt('upperarm01.' + s, T('upperarm02.' + s)));
      // main à plat, doigts vers la caméra
      const f0 = T('finger3-1.' + s).clone().sub(H), sd = T('finger2-1.' + s).clone().sub(T('finger5-1.' + s));
      const Rp = aligne(f0, sd, V(sg * .10, -.16, 1), V(-sg, .0, .12)), Rh = claque > .001 ? aligne(f0, sd, V(mix(sg * .10, 0, claque), mix(-.16, .25, claque), 1), V(-sg * (1 - claque), claque, .12)) : Rp, dR = Rh.clone().multiply(Rp.clone().invert());
      const tw = min(a2.clone().applyQuaternion(Rh), A2).multiply(Rh);
      pose('lowerarm01.' + s, R2.clone().slerp(tw, .15), Ew);
      pose('lowerarm02.' + s, R2.clone().slerp(tw, .6), pt('lowerarm01.' + s, T('lowerarm02.' + s)));
      pose('wrist.' + s, Rh, Hw);
      for (let i = 1; i < 5; i++) suit(`metacarpal${i}.${s}`);
      [[1, -62, -.14], [2, -15, -.06], [3, -2, -.05], [4, 11, -.06], [5, 30, -.10]].forEach(([i, deg, py]) => {
        const g = (deg * mix(1, .35, claque) * sg + sg * 5) * Math.PI / 180;
        for (let j = 1; j < 4; j++) { const n = `finger${i}-${j}.${s}`, o = meta.os[id[n]], pa = meta.os[o.parent].nom;
          const want = V(Math.sin(g), [py, py - .16, -.10][j - 1], Math.cos(g)).applyQuaternion(dR), cur = o.q.clone().sub(o.t).applyQuaternion(Rh);
          pose(n, min(cur, want).multiply(Rh), pt(pa, o.t)); }
      });
      for (const n of ['pelvis', 'upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02', 'foot']) suit(n + '.' + s);
    }
    u.avant.value = 2.2; u.effort.value = clamp(d);
  }
  // hauteur de départ réglée pour que les bras soient tendus
  for (let i = 0; i < 30; i++) { poser({ d: 0, lat: 0 }); HAUT += clamp(.993 - poser.ext.L, -.05, .05) * 4; }
  return { groupe, poser, u };
}
