// Le décor : sol éclairé, barre, barres parallèles, tapis, plateforme, particules, étincelles, rayons.
import { Group, Mesh, Points, BufferGeometry, BufferAttribute, CylinderGeometry, BoxGeometry, PlaneGeometry, ShaderMaterial, AdditiveBlending, Vector3, Color, NormalBlending } from 'three';
import { BARRE, BARRES, CAISSE } from './poses.js';
import { NIVEAUX } from './niveaux.js';
const u = v => ({ value: v }), V = (...a) => new Vector3(...a);
const VS = 'varying vec3 vP,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}';
// genre de l'air : 0 poussière, 1 braises, 2 limaille, 3 brume, 4 étincelles rares, 5 poussière d'or, 6 fumée, 7 lignes, 8 cendres, 9 pluie d'or
const AIR = [ { n: 60, t: 5, a: .30, vy: .10 }, { n: 70, t: 6, a: .9, vy: .9 }, { n: 80, t: 4, a: .5, vy: .22 }, { n: 26, t: 170, a: .075, vy: .06, doux: 1 }, { n: 26, t: 6, a: .9, vy: -1.6 }, { n: 90, t: 5, a: .65, vy: .16 }, { n: 26, t: 190, a: .10, vy: .10, doux: 1, bas: 1 }, { n: 34, t: 60, a: .5, vy: 1.5, ligne: 1 }, { n: 120, t: 7, a: .9, vy: 1.5 }, { n: 130, t: 7, a: .95, vy: -1.9 } ];
export function creerDecor() {
  const G = new Group(), coul = u(new Color('#ffb052')), temps = u(0), px = u(1);
  // --- sol ---
  const sol = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: coul, onde: u(9), force: u(1), appuis: u([V(), V(), V(), V(), V()]), genre: u(0), nuit: u(1) }, vertexShader: VS, fragmentShader: `precision highp float;varying vec3 vP,vN;uniform vec3 c,appuis[5];uniform float onde,force,genre,nuit;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 p=vP.xz;float r=length(p*vec2(1.,.9)),l=exp(-r*r/70.);float g=.72+.28*n(p*3.)+.10*n(p*17.);vec3 k=mix(vec3(.5),c,.7);float a=l*.30*g;
  if(genre>.5&&genre<1.5){vec2 q=abs(p-vec2(0.,-3.6))-vec2(3.6,10.4);float d=max(q.x,q.y);float m=smoothstep(.04,-.04,d);a=mix(a,.13+l*.18,m);a+=smoothstep(.12,.0,abs(d))*.35*l;}
  if(genre>1.5){float d=length(p)-6.4;a=mix(a,.10+l*.42*g,smoothstep(.05,-.05,d));a+=smoothstep(.10,.0,abs(d))*.75;a+=smoothstep(.05,.0,abs(d+.5))*.25;}
  float o=0.;for(int i=0;i<5;i++){float d=length(p-appuis[i].xz);o=max(o,exp(-d*d/(.7+appuis[i].y*1.1))*exp(-appuis[i].y*.16));}
  float w=0.;if(onde<1.){float R=1.5+onde*11.;w=smoothstep(1.3,0.,abs(r-R))*pow(1.-onde,1.8);}
  vec3 col=k*a*nuit+k*w*force;float al=max(o*.85,0.);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.8)),clamp(max(al,max(a,w)),0.,1.)*smoothstep(17.,9.,r));}` });
  const S = new Mesh(new PlaneGeometry(40, 40), sol); S.rotation.x = -Math.PI / 2; S.renderOrder = -3; G.add(S);
  // --- métal du matériel ---
  const metal = new ShaderMaterial({ uniforms: { c: coul, mat: u(0) }, vertexShader: VS, fragmentShader: `precision highp float;varying vec3 vP,vN;uniform vec3 c;uniform float mat;void main(){vec3 N=normalize(vN),W=normalize(cameraPosition-vP),cz=normalize(vec3(cameraPosition.x,0.,cameraPosition.z)),cx=vec3(cz.z,0.,-cz.x);vec3 R=reflect(-W,N);R=vec3(dot(R,cx),R.y,dot(R,cz));float s=smoothstep(.55,.98,dot(R,normalize(vec3(-.4,.9,.5)))),r=pow(1.-max(dot(N,W),0.),3.);vec3 k=vec3(.055,.055,.062)+vec3(.62,.62,.66)*s*mix(1.,.25,mat)+mix(vec3(1.),c,.7)*r*.55+vec3(.05)*max(N.y,0.);k*=smoothstep(-1.,5.,vP.y)*.75+.25;gl_FragColor=vec4(pow(k,vec3(.75)),1.);}` });
  const bois = metal.clone(); bois.uniforms.c = coul; bois.uniforms.mat = u(1);
  const cyl = (r, L, m = metal) => new Mesh(new CylinderGeometry(r, r, L, 20), m), M = {};
  { const g = M.barre = new Group(), b = cyl(.17, 15); b.rotation.z = Math.PI / 2; b.position.y = BARRE; g.add(b); for (const s of [-1, 1]) { const p = new Mesh(new BoxGeometry(.75, 23.5, .75), bois); p.position.set(s * 7.4, 11.75, 0); g.add(p); const q = new Mesh(new BoxGeometry(.5, .5, 7), bois); q.position.set(s * 7.4, .25, 0); g.add(q); } const t = new Mesh(new BoxGeometry(15.5, .75, .75), bois); t.position.y = 23.4; g.add(t); }
  { const g = M.barres = new Group(); for (const s of [-1, 1]) { const b = cyl(.19, 11); b.rotation.x = Math.PI / 2; b.position.set(s * BARRES.x, BARRES.y, 0); g.add(b); for (const z of [-4.9, 4.9]) { const p = cyl(.16, BARRES.y, bois); p.position.set(s * BARRES.x, BARRES.y / 2, z); g.add(p); } const q = cyl(.16, 11, bois); q.rotation.x = Math.PI / 2; q.position.set(s * BARRES.x, .16, 0); g.add(q); } }
  const caisse = (w, h, d, z) => { const g = new Group(), b = new Mesh(new BoxGeometry(w, h, d), bois); b.position.set(0, h / 2, z); g.add(b); return g; };
  M.caisse = caisse(4.6, CAISSE.traction, 3, 2.0); M.chaise = caisse(7.4, CAISSE.dips, 3.4, -1.45); for (const k in M) { M[k].visible = false; G.add(M[k]); }
  // --- air ---
  const N = 130, al = new Float32Array(N * 4), pos = new Float32Array(N * 3); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < N * 4; i++) al[i] = rnd(); for (let i = 0; i < N; i++) pos[i * 3] = i;
  const ga = new BufferGeometry(); ga.setAttribute('position', new BufferAttribute(pos, 3)); ga.setAttribute('al', new BufferAttribute(al, 4));
  const air = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { c: coul, temps, px, t: u(5), a: u(.5), vy: u(.2), doux: u(0), ligne: u(0), bas: u(0), haut: u(20) }, vertexShader: `attribute vec4 al;uniform float temps,px,t,vy,bas,haut,ligne;varying float f,k;void main(){float H=mix(haut,5.,bas),v=vy*(.5+al.w);float y=mod(al.y*H+temps*v,H);vec3 p=vec3((al.x-.5)*20.+sin(temps*.5*(.4+al.w)+al.z*40.)*.8,y,(al.z-.5)*16.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=t*px*(.5+al.w)*30./-m.z;f=smoothstep(0.,.15,y/H)*smoothstep(1.,.75,y/H)*(.45+.55*sin(temps*(1.+al.x*3.)+al.w*30.));k=al.x;}`, fragmentShader: `precision highp float;uniform vec3 c;uniform float a,doux,ligne;varying float f,k;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),i=mix(pow(max(1.-r,0.),2.2),pow(max(1.-r,0.),1.5),doux);if(ligne>.5)i=smoothstep(.05,.0,abs(p.x))*pow(1.-abs(p.y),1.5);gl_FragColor=vec4(mix(c,vec3(1.,.95,.85),.35*k*(1.-doux)),i*a*max(f,0.));}` });
  const P = new Points(ga, air); P.frustumCulled = false; P.renderOrder = 2; G.add(P);
  // --- étincelles d'impact ---
  const E = 48, ge = new BufferGeometry(), ae = new Float32Array(E * 4), pe = new Float32Array(E * 3); for (let i = 0; i < E * 4; i++) ae[i] = rnd(); for (let i = 0; i < E; i++) pe[i * 3] = i; ge.setAttribute('position', new BufferAttribute(pe, 3)); ge.setAttribute('al', new BufferAttribute(ae, 4));
  const et = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { c: coul, age: u(9), px, o1: u(V()), o2: u(V()), force: u(1) }, vertexShader: `attribute vec4 al;uniform float age,px,force;uniform vec3 o1,o2;varying float f;void main(){vec3 o=mod(position.x,2.)<.5?o1:o2;float T=.35+al.w*.55,x=age/T,b=al.x*6.283;vec3 d=vec3(cos(b),.6+al.y*1.5,sin(b))*(2.5+al.z*5.)*force;vec3 p=o+d*age-vec3(0.,9.,0.)*age*age;p.y=max(p.y,.05);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=x<1.?px*(3.+al.w*6.)*30./-m.z:0.;f=max(0.,1.-x)*step(position.x,23.5*force);}`, fragmentShader: `precision highp float;uniform vec3 c;varying float f;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(mix(c,vec3(1.,.95,.8),.6),pow(max(1.-r,0.),1.6)*f*1.6);}` });
  const PE = new Points(ge, et); PE.frustumCulled = false; PE.renderOrder = 3; G.add(PE);
  // --- lumière derrière l'athlète ---
  const halo = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: coul, temps, rayons: u(0), f: u(.5) }, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `precision highp float;varying vec2 q;uniform vec3 c;uniform float temps,rayons,f;void main(){float r=length(q),a=atan(q.y,q.x);float g=pow(max(1.-r,0.),2.2);float y=.5+.5*sin(a*9.+temps*.12)*sin(a*14.-temps*.09+1.);g*=mix(1.,.35+1.1*y*y,rayons*smoothstep(.05,.45,r));gl_FragColor=vec4(mix(c,vec3(1.,.9,.7),g*.25),g*f);}` });
  const HA = new Mesh(new PlaneGeometry(46, 46), halo); HA.renderOrder = -4; G.add(HA);
  let nv = 1;
  return { G, M, temps, px, coul,
    niveau(n, c) { nv = n; const A = AIR[n - 1]; coul.value.set(c || NIVEAUX[n - 1].couleur); const q = air.uniforms; q.t.value = A.t; q.a.value = A.a; q.vy.value = A.vy; q.doux.value = A.doux || 0; q.ligne.value = A.ligne || 0; q.bas.value = A.bas || 0; ga.setDrawRange(0, A.n); halo.uniforms.rayons.value = n === 10 ? 1 : 0; halo.uniforms.f.value = [.16, .24, .20, .30, .30, .36, .36, .30, .34, .5][n - 1]; sol.uniforms.nuit.value = [.7, .9, .7, 1, 1, 1.1, 1, 1, 1.35, 1.4][n - 1]; },
    lieu(l) { for (const k in M) M[k].visible = false; for (const k of l.objets || []) M[k].visible = true; sol.uniforms.genre.value = l.sol || 0; air.uniforms.haut.value = l.haut || 14; },
    calme(v) { P.visible = !v; }, halo: HA, forceHalo: v => { halo.uniforms.f.value = v; },
    appuis(l) { l.forEach((p, i) => p && sol.uniforms.appuis.value[i].copy(p)); },
    effets(age, force, a, b) { sol.uniforms.onde.value = age / .45; sol.uniforms.force.value = .55 * force; et.uniforms.age.value = age; et.uniforms.force.value = force; if (a) et.uniforms.o1.value.copy(a); if (b) et.uniforms.o2.value.copy(b); } };
}
