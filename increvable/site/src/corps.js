// L'athlète 3D : un seul corps, 10 matières (une par niveau), des muscles qui s'allument par groupe,
// et un squelette que l'on commande par les mains, les pieds et le dos (voir poses.js).
import { Vector3, Quaternion, Matrix4, ShaderMaterial, DoubleSide, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, Group, BufferGeometry, BufferAttribute, Mesh } from 'three';
export const V = (x, y, z) => new Vector3(x, y, z), Q = Quaternion;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
export const ax = (x, y, z, d) => new Q().setFromAxisAngle(V(x, y, z).normalize(), d * Math.PI / 180);
export const GROUPES = { pectoraux: 1, triceps: 2, epaules: 3, biceps: 4, dos: 5, avantbras: 6, ventre: 7, cotes: 8, cuisses: 9, fessiers: 10, mollets: 11, ischios: 12, adducteurs: 13, tibia: 14 };
const NG = 15, HANCHE = [0, 0.0380, 0.4886];   // hanches de l'homme, vues du bassin
// ombre, metal, eclat : couleurs ; poli : reflets ; grain : rugosité ; braise, fissure, lignes : lumière intérieure ; muscle : lumière des muscles au travail
export const MATIERES = [
  { ombre: [.30, .28, .26], metal: [.46, .44, .41], eclat: [.6, .58, .55], poli: .12, grain: 1, muscle: [1.5, .78, .22] },
  { ombre: [.32, .15, .09], metal: [.66, .35, .21], eclat: [.8, .5, .34], poli: .2, grain: .55, braise: .5, muscle: [1.8, .62, .08] },
  { ombre: [.27, .115, .085], metal: [.80, .46, .36], eclat: [1, .84, .74], poli: .9, grain: .08, muscle: [1.95, .85, .22] },   // cuivre rosé, brillant
  { ombre: [.12, .16, .22], metal: [.46, .56, .68], eclat: [.9, .96, 1], poli: .85, grain: .1, muscle: [.45, 1.0, 1.75] },
  { ombre: [.34, .10, .045], metal: [.92, .38, .20], eclat: [1, .78, .6], poli: .95, grain: .05, muscle: [2.0, 1.05, .30] },
  { ombre: [.17, .085, .03], metal: [.58, .32, .12], eclat: [1, .78, .48], poli: 1, grain: 0, muscle: [2.0, 1.15, .28] },
  { ombre: [.15, .15, .17], metal: [.74, .75, .8], eclat: [1, 1, 1], poli: 1.1, grain: 0, bord: [1, .06, .04], muscle: [1.9, .13, .08] },
  { ombre: [.03, .033, .045], metal: [.24, .26, .31], eclat: [.78, .84, .95], poli: 1, grain: 0, lignes: [1, .48, .08], muscle: [1.9, .82, .12] },
  { ombre: [.03, .024, .026], metal: [.17, .14, .15], eclat: [.8, .62, .52], poli: 1.1, grain: 0, fissure: [1, .13, .01], muscle: [2.0, .42, .04] },
  { ombre: [.50, .21, .03], metal: [.95, .58, .15], eclat: [1, .92, .7], poli: 1.15, grain: 0, muscle: [2.3, 1.75, .75] },
];
// le personnage de l'appli : corps noir, lignes de lumière blanche, muscles rouges au travail. Le même à tous les niveaux.
export const MANNEQUIN = { ombre: [.03, .03, .034], metal: [.16, .16, .175], eclat: [.7, .72, .8], poli: .5, grain: 0, muscle: [1.9, .10, .07], tissu: [.05, .05, .056], lisere: [.05, .05, .056], trait: 1 };
const VS = `
attribute vec4 si; attribute vec4 sw; attribute vec4 det; attribute vec4 grp; attribute vec4 chev;
uniform mat4 os[NB]; uniform float echelle, phase; uniform float force[${NG}];
varying vec3 vN, vP, vR; varying vec4 vD; varying float vF, vC;
void main(){ vC = chev.w;
  mat4 m = os[int(si.x+.5)]*sw.x + os[int(si.y+.5)]*sw.y + os[int(si.z+.5)]*sw.z + os[int(si.w+.5)]*sw.w;
  vec3 q = position*echelle; vec4 w = m*vec4(q,1.); vP = w.xyz; vR = q; vN = mat3(m)*normal; vD = vec4(det.x, det.y*phase, det.zw);
  vF = force[int(grp.w*32767.+.5)];
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const FS = `
precision highp float;
varying vec3 vN, vP, vR; varying vec4 vD; varying float vF, vC;
uniform float femme, trait, teinte, vivid, avant, fondu, poli, grain, braise, expo, temps, sol; uniform vec3 tissu, lisere, muscle, ombre, metal, eclat, bord, lignes, fissure, lum,ciel;
float hash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
vec3 h3(vec3 p){ return vec3(hash(p),hash(p+17.3),hash(p+41.7)); }
float noise(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float voro(vec3 p){ vec3 b=floor(p),f=fract(p); float a=9.,c=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),d=g+h3(b+g)-f; float l=dot(d,d); if(l<a){c=a;a=l;}else if(l<c)c=l; } return sqrt(c)-sqrt(a); }
float bx(vec3 r, vec3 d, float a, float b){ float k=mix(.55,0.,clamp(poli,0.,1.)); return smoothstep(a-k,b,dot(r,normalize(d))); }
void main(){
  float av = mix(1., smoothstep(avant-6.2, avant-2.6, vP.z), fondu), avc = mix(1., smoothstep(avant-7.5, avant-1.2, vP.z), fondu);
  if(av<.004) discard;
  float dos_=gl_FrontFacing?1.:-1.;   // un pli de peau vu de l'intérieur (épaule en planche) : même matière, sans trou noir
  float red=vD.x, ph=vD.y, mu=vD.z, creux=vD.w;
  vec3 N=normalize(vN)*dos_, Vw=normalize(cameraPosition-vP);
  float nz=noise(vR*1.7);
  float fib=(.5+.5*sin(ph*5.2+nz*1.2))*.68+(.5+.5*sin(ph*12.3+nz*1.6))*.32;
  float e=clamp(red*vF*vivid,0.,1.15);
  // short : tissu sombre et mat
  float ax_=abs(vR.x), sh=smoothstep(2.10,2.04,vR.y)*smoothstep(-1.35,-1.27,vR.y-(ax_-1.)*.18)*step(ax_,3.4), ourlet=0., haut_=0.;
  if(femme>.5){   // short taille haute et brassière de sport
    float bas=-.62+(ax_-1.)*.16, ta=2.62, av_=step(0.,vR.z), q1=clamp(ax_/.74,0.,1.), q2=clamp((ax_-1.08)/.72,0.,1.);
    float s1=smoothstep(ta,ta-.03,vR.y)*smoothstep(bas,bas+.03,vR.y)*step(ax_,3.4);
    float enc=ax_<.74?mix(5.85,6.62,av_)+1.1*q1*q1*q1*q1:(ax_<1.08?9.:5.62+1.4*pow(1.-q2,2.));
    float s2=smoothstep(3.70,3.73,vR.y)*smoothstep(enc,enc-.03,vR.y)*step(ax_,2.2);
    ourlet=smoothstep(ta-.24,ta-.22,vR.y)*s1+smoothstep(4.0,3.98,vR.y)*s2; sh=max(s1,s2); haut_=s2;
  }
  float g1=.5; if(grain>.01) g1=noise(vR*9.)*.5+noise(vR*21.)*.3+noise(vR*47.)*.2;
  float cr=0.; if(fissure.r>0.){ vec3 q=vR*2.1+nz*.7; cr=1.-smoothstep(0.,.06,voro(q)); }
  mu*=1.-.9*sh; cr*=1.-sh;
  float gp=fwidth(ph), net=smoothstep(.55,.12,gp), A=mu*mix(.0075,.015,min(e,1.))*(1.-grain*.6)*net;
  float dh=A*(.5*cos(ph*5.2+nz*1.2)*5.2*.68+.5*cos(ph*12.3+nz*1.6)*12.3*.32*smoothstep(.2,.05,gp)); fib=mix(.5,fib,net);
  float h=g1*.075*grain*(1.-sh)-cr*.02;
  vec3 dx=dFdx(vP),dy=dFdy(vP),r1=cross(dy,N),r2=cross(N,dx); float dt=dot(dx,r1);
  vec3 B=normalize(abs(dt)*N-sign(dt)*((dFdx(h)+dh*dFdx(ph))*r1+(dFdy(h)+dh*dFdy(ph))*r2));
  vec3 R=reflect(-Vw,B); float nv=clamp(dot(B,Vw),0.,1.), nvs=clamp(dot(N,Vw),0.,1.), ao=mix(.20,1.,smoothstep(0.,.95,creux));
  // studio : tourne avec la caméra, pour que l'athlète soit toujours bien éclairé
  vec3 cz=normalize(vec3(cameraPosition.x,0.,cameraPosition.z)), cx=vec3(cz.z,0.,-cz.x);
  R=vec3(dot(R,cx),R.y,dot(R,cz)); vec3 D=vec3(dot(B,cx),B.y,dot(B,cz));
  float key=bx(R,vec3(-.55,.95,.45),.45,.95),k2=bx(R,vec3(.9,.45,.1),.60,.97),k3=bx(R,vec3(-1.,.0,-.1),.55,.95),top=bx(R,vec3(.1,1.,-.2),.35,.98),fr=bx(R,vec3(-.25,-.25,1.),.72,.99);
  float dif=max(dot(D,normalize(vec3(-.45,.85,.55))),0.),f2=max(dot(D,normalize(vec3(.8,.2,.4))),0.),fa=pow(max(dot(D,normalize(vec3(-.15,.1,1.))),0.),2.5);
  float rim=pow(1.-nvs,3.),sp=mix(.18,1.,clamp(poli,0.,1.))*(1.-.85*sh);
  sh=max(sh,vC); vec3 om=mix(ombre,tissu*.34,sh), me=mix(metal,tissu,sh);
  vec3 col=om*(.10+mix(1.25,.7,sp)*dif*dif+.18*f2+mix(.55,.42,sp)*fa)+me*sp*(key*.80+top*.33+k2*.45+k3*.36+fr*.26)+eclat*sp*(pow(key,4.)*.5+pow(k2,4.)*.22);
  col*=mix(1.,.55+.9*g1,grain*(1.-sh));
  col*=ao;
  col+=mix(metal,lum,.65)*rim*.62*(1.-.4*sh)*(1.-step(.01,bord.r))+bord*rim*1.2*(1.-.6*sh)+bord*(k2+k3)*.16*step(.01,bord.r);
  float sil=(1.-smoothstep(.05,.42,creux))*smoothstep(.0,.05,mu)*(1.-sh);
  col+=lignes*(sil*1.9+pow(1.-abs(fib*2.-1.),12.)*mu*.18)*(1.-sh);
  col+=(fissure*cr*1.15+vec3(.9,.42,.08)*pow(cr,6.)*step(.01,fissure.r)*.9+fissure*sil*.22)*(.85+.15*sin(temps*2.+vR.y));
  col+=vec3(1.,.33,.05)*braise*sil*(.5+.12*sin(temps*3.1+vR.x*2.))*(1.-sh);
  col=mix(col,lisere*(.35+.75*dif+.3*fa)*ao,clamp(ourlet,0.,1.));
  // muscles au travail : lumière qui vient de l'intérieur
  float rl=.34+.80*pow(max(dot(D,normalize(vec3(-.1,.3,1.))),0.),1.2);
  vec3 rc=muscle*mix(.42,1.0,pow(fib,1.2))*rl*mix(.45,1.,ao)+eclat*(key*.22+k2*.12)*pow(fib,2.);
  col=mix(col,rc,clamp(e*1.0,0.,.90)*mix(1.,.45,sh));
  // lumière du ciel de la page : un bord clair, et un peu de couleur dans les ombres
  col+=ciel*(rim*1.15*(.55+.45*max(N.y,0.))+.10*ao*(.5+.5*N.y))+me*.07*ao;
  // deux lumières de bord : l'or du soleil à droite, le violet du ciel à gauche
  float cd=smoothstep(.05,.75,D.x),cg=smoothstep(.05,.75,-D.x),ri=pow(1.-nvs,2.1)*mix(.55,1.,ao)*(1.-.35*sh);
  col+=(vec3(1.,.74,.34)*cd*1.05+vec3(.60,.36,1.)*cg*.95)*ri*teinte;
  // le mannequin : corps noir, fines lignes de lumière blanche sur les bords et entre les muscles, muscles rouges aux fibres visibles
  if(trait>.01){
    float fw=fwidth(nvs), bo=1.-nvs, fin=smoothstep(.42,.92,bo)*mix(1.,.12,smoothstep(.05,.32,fw)), fin2=pow(bo,1.5)*.20, vide_=(1.-smoothstep(.02,.34,creux))*smoothstep(0.,.06,mu)*(1.-sh);
    vec3 noir=vec3(.012,.012,.014)+vec3(.105,.106,.115)*(dif*.55+fa*.42+f2*.22)*ao+vec3(.5,.52,.56)*(pow(key,3.)*.10+pow(k2,3.)*.07)*(1.-.5*sh);
    noir=mix(noir,tissu*(.25+.9*dif+.35*fa+.2*f2)*mix(.6,1.,ao),max(sh-vC,0.)); noir=mix(noir,vec3(.012)+vec3(.09)*(dif+.6*key),vC);
    noir=mix(noir,lisere*(.4+.7*dif+.3*fa),clamp(ourlet,0.,1.));
    float ph1=.5+.5*sin(ph*5.2+nz*1.2), fi=pow(fib,1.3)*.75+.25;
    vec3 ro=muscle*mix(.30,1.,fi)*(.30+.85*pow(max(dot(D,normalize(vec3(-.1,.35,1.))),0.),1.1))*mix(.35,1.,ao)+vec3(1.,.55,.5)*pow(ph1,9.)*.26*net*(key*.6+fa*.6);
    float e2=smoothstep(.12,.85,e*smoothstep(.0,.30,mu)); col=mix(noir,ro,clamp(e2,0.,.97)*mix(1.,mix(.42,.30,haut_),sh));
    if(dos_>0.) col+=vec3(.93,.95,1.)*trait*(fin*.26+fin2+vide_*.09)*mix(1.,.6,sh*(1.-fin)); else col=vec3(.10,.10,.108)*(.5+dif*.6+fa*.5);
    if(vF*vivid>.05) col+=muscle*.10*smoothstep(0.,.5,red)*bo;
  }
  col*=expo*avc*mix(.62,1.,smoothstep(sol-.1,sol+1.6,vP.y));
  col=col*(1.+col*.10)/(1.+col*.42);
  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./1.42)),1.)*av;
}`;

// le fichier arrive en texte : on le relit par petits bouts, pour que l'écran ne se fige jamais
async function octets(b64) { const PAS = 1 << 19, n = b64.length, T = new Uint8Array(n / 4 * 3 - (b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0)); let k = 0; for (let i = 0; i < n; i += PAS) { const s = atob(b64.slice(i, i + PAS)); for (let j = 0; j < s.length; j++) T[k++] = s.charCodeAt(j); await new Promise(r => setTimeout(r)); } return T.buffer; }
export async function chargerAthlete(base = 'modele/', qui = 'athlete') {
  const lire = f => fetch(base + f).then(r => { if (!r.ok) throw Error('modèle'); return r.json(); });
  const [meta, buf] = await Promise.all([lire(qui + '.json'), lire(qui + '-texte.json').then(j => octets(j.b64))]);
  const nb = meta.os.length, id = {}; meta.os.forEach((o, i) => { id[o.nom] = i; o.t = V(...o.tete); o.q = V(...o.queue); });
  const mats = meta.os.map(() => new Matrix4()), v = x => ({ value: x }), z3 = () => v(V(0, 0, 0));
  const u = { os: v(mats), echelle: v(meta.echelle), phase: v(meta.phase), force: v(new Float32Array(NG)), teinte: v(1), femme: v(qui === 'femme' ? 1 : 0), trait: v(0), vivid: v(1), avant: v(2.2), fondu: v(0), expo: v(1), temps: v(0), sol: v(0), poli: v(1), grain: v(0), braise: v(0), muscle: z3(), tissu: z3(), lisere: z3(), ombre: z3(), metal: z3(), eclat: z3(), bord: z3(), lignes: z3(), fissure: z3(), lum: v(V(1, .7, .35)), ciel: v(V(1, .7, .6)) };
  const mat = new ShaderMaterial({ vertexShader: VS.replace('NB', nb), fragmentShader: FS, uniforms: u, premultipliedAlpha: true, transparent: true, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor });
  const groupe = new Group();
  for (const p of meta.parts) {
    const g = new BufferGeometry(), f = (k, T, norme) => new BufferAttribute(new T(buf, p[k], p.nv * 4), 4, norme), pos = f('p', Int16Array, true);
    g.setAttribute('position', pos); g.setAttribute('grp', pos); { const n = f('n', Int8Array, true); g.setAttribute('normal', n); g.setAttribute('chev', n); } g.setAttribute('det', f('a', Int16Array, true)); g.setAttribute('si', f('si', Uint8Array, false)); g.setAttribute('sw', f('sw', Uint8Array, true));
    g.setIndex(new BufferAttribute(new Uint16Array(buf, p.tri, p.nt * 3), 1)); const m = new Mesh(g, mat); m.frustumCulled = false; groupe.add(m);
  }
  function matiere(n) { const M = n ? MATIERES[n - 1] : MANNEQUIN, s = (k, a = [0, 0, 0]) => u[k].value.set(...a); u.poli.value = M.poli; u.grain.value = M.grain; u.braise.value = M.braise || 0; u.trait.value = M.trait || 0; s('tissu', M.tissu || [.10, .095, .09]); s('lisere', M.lisere || [.10, .095, .09]); for (const k of ['ombre', 'metal', 'eclat', 'bord', 'lignes', 'fissure', 'muscle']) s(k, M[k]); }
  // ---------- squelette ----------
  const T = n => meta.os[id[n]].t, rot = meta.os.map(() => new Q()), parent = n => meta.os[meta.os[id[n]].parent].nom;
  const pose = (n, R, tete) => { const i = id[n]; rot[i].copy(R); mats[i].makeRotationFromQuaternion(R).setPosition(tete.clone().sub(meta.os[i].t.clone().applyQuaternion(R))); };
  const pt = (n, p) => p.clone().applyMatrix4(mats[id[n]]);
  const suit = (n, dR = null) => { const pa = parent(n), R = rot[id[pa]].clone(); if (dR) R.premultiply(dR); pose(n, R, pt(pa, T(n))); };
  const base3 = (a, r) => { const x = a.clone().normalize(), y = r.clone().addScaledVector(x, -r.dot(x)).normalize(); return new Matrix4().makeBasis(x, y, x.clone().cross(y)); };
  const aligne = (a, r, A, Rr) => new Q().setFromRotationMatrix(base3(A, Rr).multiply(base3(a, r).transpose()));
  const min = (a, b) => new Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  const EP = V(...(meta.ep || [0, 6.1, .22])), TE = V(...(meta.tete || [0, 8.25, .66])), HA = V(...HANCHE).sub(V(...(meta.hanche || HANCHE)));
  const DOS = ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'], PART = [.22, .24, .24, .18, .12], COU = ['neck01', 'neck02', 'neck03', 'head'];
  const centreEpaules = () => pt('spine01', EP);
  function tronc(C, R, flex, tors, pli) {
    pose('root', R, C); DOS.forEach((n, i) => { const k = PART[i]; suit(n, (flex || tors || pli) ? (() => { const P = rot[id[parent(n)]]; return P.clone().multiply(ax(1, 0, 0, flex * k)).multiply(ax(0, 1, 0, tors * k)).multiply(ax(0, 0, 1, pli * k)).multiply(P.clone().invert()); })() : null); });
  }
  const DOIGTS = [[1, -62, -.14], [2, -15, -.06], [3, -2, -.05], [4, 11, -.06], [5, 30, -.10]];
  const res = {};
  // C : position du bassin, ou du centre des épaules si ancre = 'epaules'. R : rotation du bassin.
  function poser({ C, R = new Q(), ancre = 'bassin', flex = 0, tors = 0, pli = 0, tete = null, bras, jambes = null, force = {}, fondu = 0 }) {
    if (ancre === 'bassin') C = C.clone().add(HA.clone().applyQuaternion(R)); tronc(C, R, flex, tors, pli); if (ancre === 'epaules') { const d = C.clone().sub(centreEpaules()); tronc(C.clone().add(d), R, flex, tors, pli); }
    const Rs1 = rot[id.spine01], Rt = tete || Rs1; COU.forEach((n, i) => { const pa = parent(n); pose(n, Rs1.clone().slerp(Rt, [.3, .6, .85, 1][i]), pt(pa, T(n))); });
    for (const [s, sg] of [['L', 1], ['R', -1]]) { if (jambes) jambe(s, sg, jambes[s]); else for (const n of ['pelvis', 'upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02', 'foot']) suit(n + '.' + s); brasIK(s, sg, bras[s]); }
    const F = u.force.value; F.fill(0); for (const k in force) F[GROUPES[k]] = force[k]; u.fondu.value = fondu; return res;
  }
  // main : position du poignet (ou fonction) ; doigts, index : directions de la main ; coude : côté où plie le coude ; prise : 0 à plat, 1 serrée
  function brasIK(s, sg, { main, doigts, index, coude, prise = 0, eventail = 1, av = 0, monte = 0 }) {
    const Rx = rot[id.spine01], up = V(0, 1, 0).applyQuaternion(Rx), fw = V(0, 0, 1).applyQuaternion(Rx);
    suit('clavicle.' + s, new Q().setFromAxisAngle(fw, sg * monte * Math.PI / 180).multiply(new Q().setFromAxisAngle(up, -sg * av * Math.PI / 180))); suit('shoulder01.' + s);
    const S = T('upperarm01.' + s), E = T('lowerarm01.' + s), H = T('wrist.' + s), Sw = pt('shoulder01.' + s, S); if (typeof main === 'function') main = main(Sw, res);
    const l1 = S.distanceTo(E), l2 = E.distanceTo(H), D = main.clone().sub(Sw), L = D.length(), Lm = (l1 + l2) * .9985, Lc = cl(L, Math.abs(l1 - l2) + .25, Lm), u0 = D.normalize(); (res.ext ??= {})[s] = L / (l1 + l2); const Hw = Sw.clone().addScaledVector(u0, Lc);
    const a = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - a * a)), pole = coude.clone(); pole.addScaledVector(u0, -pole.dot(u0)).normalize();
    const Ew = Sw.clone().addScaledVector(u0, a).addScaledVector(pole, hh), A1 = Ew.clone().sub(Sw).normalize(), A2 = Hw.clone().sub(Ew).normalize(), fl = pole.clone().negate();
    const a1 = E.clone().sub(S), a2 = H.clone().sub(E), R1 = aligne(a1, a2, A1, fl), R2 = aligne(a2, a1.clone().negate(), A2, fl), Rs = rot[id['shoulder01.' + s]], sw1 = min(a1.clone().applyQuaternion(Rs), A1).multiply(Rs);
    pose('upperarm01.' + s, sw1.clone().slerp(R1, .5), Sw); pose('upperarm02.' + s, R1, pt('upperarm01.' + s, T('upperarm02.' + s)));
    const f0 = T('finger3-1.' + s).clone().sub(H), sd = T('finger2-1.' + s).clone().sub(T('finger5-1.' + s)), Rp = aligne(f0, sd, V(sg * .10, -.16, 1), V(-sg, 0, .12));
    const Rh = doigts ? aligne(f0, sd, doigts, index) : min(a2.clone().applyQuaternion(R2), A2).multiply(R2), dR = Rh.clone().multiply(Rp.clone().invert()), tw = min(a2.clone().applyQuaternion(Rh), A2).multiply(Rh);
    pose('lowerarm01.' + s, R2.clone().slerp(tw, .15), Ew); pose('lowerarm02.' + s, R2.clone().slerp(tw, .6), pt('lowerarm01.' + s, T('lowerarm02.' + s))); pose('wrist.' + s, Rh, Hw); (res.coude ??= {})[s] = Ew; (res.poignet ??= {})[s] = Hw;
    for (let i = 1; i < 5; i++) suit(`metacarpal${i}.${s}`);
    for (const [i, deg, py] of DOIGTS) { const g = (deg * eventail * (1 - .8 * prise) * sg + sg * 5) * Math.PI / 180;
      for (let j = 1; j < 4; j++) { const n = `finger${i}-${j}.${s}`, o = meta.os[id[n]]; let w = V(Math.sin(g), [py, py - .16, -.10][j - 1], Math.cos(g));
        if (prise) { const c = (i === 1 ? [35, 75, 120] : [62, 142, 205])[j - 1] * Math.PI / 180, q = i === 1 ? V(-sg * .75 * Math.cos(c * .6), -Math.sin(c) * .9, .55 * Math.cos(c)) : V(Math.sin(g) * .5, -Math.sin(c), Math.cos(c)); w.lerp(q, prise); }
        const want = w.applyQuaternion(dR), cur = o.q.clone().sub(o.t).applyQuaternion(Rh); pose(n, min(cur, want).multiply(Rh), pt(parent(n), o.t)); } }
  }
  // cheville : position ; genou : côté où plie le genou ; pied : rotation depuis « à plat, vers l'avant »
  function jambe(s, sg, { cheville, genou = V(0, 0, 1), pied = new Q() }) {
    suit('pelvis.' + s); const S = T('upperleg01.' + s), E = T('lowerleg01.' + s), H = T('foot.' + s), Sw = pt('pelvis.' + s, S); if (typeof cheville === 'function') cheville = cheville(Sw);
    const l1 = S.distanceTo(E), l2 = E.distanceTo(H), D = cheville.clone().sub(Sw), L = D.length(), Lc = cl(L, 1.2, (l1 + l2) * .9995), u0 = D.normalize(), Hw = Sw.clone().addScaledVector(u0, Lc); (res.jamb ??= {})[s] = L / (l1 + l2);
    const a = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - a * a)), pole = genou.clone(); pole.addScaledVector(u0, -pole.dot(u0)).normalize(); const Kw = Sw.clone().addScaledVector(u0, a).addScaledVector(pole, hh);
    const X = pole.clone().cross(u0).normalize(), A1 = Kw.clone().sub(Sw), A2 = Hw.clone().sub(Kw), R1 = aligne(E.clone().sub(S), V(1, 0, 0), A1, X), R2 = aligne(H.clone().sub(E), V(1, 0, 0), A2, X);
    pose('upperleg01.' + s, rot[id['pelvis.' + s]].clone().slerp(R1, .82), Sw); pose('upperleg02.' + s, R1, Kw.clone().sub(E.clone().sub(T('upperleg02.' + s)).applyQuaternion(R1)));
    pose('lowerleg01.' + s, R2, Kw); pose('lowerleg02.' + s, R2, pt('lowerleg01.' + s, T('lowerleg02.' + s))); pose('foot.' + s, pied, Hw); (res.genou ??= {})[s] = Kw; (res.cheville ??= {})[s] = Hw;
  }
  matiere(0); return { groupe, poser, u, matiere, pt, T, rot, id, res, tete: () => pt('head', TE), TE, femme: qui === 'femme', large: (meta.large || 2.29) / 2.29 };
}
