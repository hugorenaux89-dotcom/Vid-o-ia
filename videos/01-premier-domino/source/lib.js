import * as THREE from 'three';
import opentype from 'opentype.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {THREE,RoundedBoxGeometry};
export const W=1080,H=1920,G=0x00E676,GOLD=0xFFD23F,BG=0x04120C;
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const eo=x=>1-Math.pow(1-cl(x),3),ei=x=>Math.pow(cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
export const back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const noise=(t,s=0)=>Math.sin(t*1.7+s*5.1)*.5+Math.sin(t*3.1+s*2.3+1)*.3+Math.sin(t*5.3+s*7.7+2)*.2;
export let R,env,font,CH;
const geos={};
const dec=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
export async function init(){
  R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);document.body.appendChild(R.domElement);
  R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.info.autoReset=true;
  const pm=new THREE.PMREMGenerator(R);env=pm.fromScene(new RoomEnvironment(),.04).texture;
  font=opentype.parse(await(await fetch('font.woff')).arrayBuffer());
  const ff=new FontFace('Mont','url(font.woff)');await ff.load();document.fonts.add(ff);
  CH=await(await fetch('chars.json')).json();
  for(const n in CH.parts){const p=CH.parts[n],g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(dec(p.p,Float32Array),3));g.setAttribute('normal',new THREE.BufferAttribute(dec(p.n,Float32Array),3));
    g.setAttribute('skinIndex',new THREE.BufferAttribute(dec(p.si,Uint16Array),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(dec(p.sw,Float32Array),4));
    g.setIndex(new THREE.BufferAttribute(dec(p.i,Uint32Array),1));
    const ao=dec(p.ao,Float32Array),c=new Float32Array(ao.length*3),q=g.attributes.position;
    for(let i=0;i<ao.length;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),ax=Math.abs(x);let a=Math.pow(ao[i],1.25),r=1,gg=1,b=1;
      if(n.startsWith('head')){r=1;gg=mix(.55,1,a);b=mix(.42,1,a);a=mix(.45,1,a);
        const by=n=='headB',lip=by?Math.max(0,1-Math.abs(Math.hypot(x,y-1.637)-.0085)/.007)*(z>.094?1:0):Math.max(0,1-Math.pow((y-1.639)/.0085,2)-Math.pow(x/.023,4))*(z>.075?1:0);
        gg*=1-.34*lip;b*=1-.26*lip;
        const st=ss(1.668,1.645,y)*ss(-.03,.02,z)*ss(1.585,1.605,y)*.26;r*=1-st;gg*=1-st*.85;b*=1-st*.7;
        const ck=Math.exp(-(Math.pow((ax-.045)/.018,2)+Math.pow((y-1.665)/.018,2)))*ss(.02,.05,z)*.12+Math.exp(-(x*x+Math.pow(y-1.67,2))/.00022)*ss(.09,.11,z)*.12;gg*=1-ck;b*=1-ck;
        const cap=ss(1.757,1.775,y+Math.max(0,(.045-z))*1.4);a*=1-.5*cap;}
      else if(n=='jeans'){const f=.92+.16*Math.exp(-Math.pow((y-.62)/.16,2))*ss(0,.05,z);r=gg=b=f;}
      c[i*3]=r*a;c[i*3+1]=gg*a;c[i*3+2]=b*a;}
    g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('rest',q);geos[n]=g;}
  for(const k in CH.J)CH.J[k]=V(...CH.J[k]);
  initPost();
}
// ---------- rig
const q0=()=>new THREE.Quaternion(),E=(e)=>q0().setFromEuler(new THREE.Euler(e[0]||0,e[1]||0,e[2]||0,'YXZ'));
function basis(d,p){const x=d.clone().normalize(),z=p.clone().addScaledVector(x,-p.dot(x)).normalize(),y=V().crossVectors(z,x);return q0().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))}
function ik(a,t,l1,l2,pole){let d=t.clone().sub(a),L=d.length(),m=(l1+l2)*.998;if(L>m){d.multiplyScalar(m/L);L=m}if(L<.12){L=.12;d.setLength(L)}
  const u=d.clone().normalize(),p=pole.clone().addScaledVector(u,-pole.dot(u));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();
  const c=cl((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),k=a.clone().addScaledVector(u,l1*c).addScaledVector(p,l1*Math.sqrt(1-c*c));return[k,a.clone().add(d),p]}
export function rimMat(col,o={}){const m=new THREE.MeshStandardMaterial({color:col,roughness:.45,metalness:0,emissive:col,emissiveIntensity:o.em??.10,vertexColors:true});
  m.onBeforeCompile=s=>{s.uniforms.rim={value:new THREE.Color(o.rim??0x7dffbe)};s.uniforms.ra={value:o.ra??.55};
    s.fragmentShader='uniform vec3 rim;uniform float ra;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.6);totalEmissiveRadiance+=rim*fr*ra;')};return m}
function cloth(col,o){const m=new THREE.MeshStandardMaterial({color:col,roughness:.88,vertexColors:true,envMapIntensity:.7,...o});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 rest;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rest;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vR;float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
   .replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=.86+.28*vn(vR*vec3(420.,160.,420.))*.6+.10*vn(vR*28.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n vec3 nn=vec3(vn(vR*34.)-.5,vn(vR*34.+9.)-.5,vn(vR*34.+17.)-.5);normal=normalize(normal+nn*.22);')};return m}
export function makeChar(kind,o={}){
  const g=new THREE.Group(),bones=CH.names.map(n=>{const b=new THREE.Bone();b.name=n;g.add(b);b.position.copy(CH.J[n]);return b}),B={};CH.names.forEach((n,i)=>B[n]=bones[i]);
  const inv=CH.names.map(n=>new THREE.Matrix4().makeTranslation(-CH.J[n].x,-CH.J[n].y,-CH.J[n].z)),sk=new THREE.Skeleton(bones,inv);
  const add=(n,m)=>{const s=new THREE.SkinnedMesh(geos[n],m);s.bind(sk,new THREE.Matrix4());s.frustumCulled=false;s.castShadow=s.receiveShadow=!!o.shadow;g.add(s);return s};
  const c={g,B,P:null};
  if(kind=='man'){const skin=new THREE.MeshPhysicalMaterial({color:0xe2a583,roughness:.52,vertexColors:true,sheen:.35,sheenColor:new THREE.Color(0xff8a60),sheenRoughness:.5,envMapIntensity:.75});
    c.hA=add('head',skin);c.hB=add('headB',skin);c.hB.visible=false;add('hands',skin);
    const hm=new THREE.MeshStandardMaterial({color:0x2a1a10,roughness:.55,vertexColors:true,envMapIntensity:.8});add('hair',hm);add('brows',hm);
    add('hoodie',cloth(0x00C765));add('strings',cloth(0xf4f4ee));add('jeans',cloth(0x27323c));add('shoes',cloth(0xf1f1ec,{roughness:.6}));add('soles',cloth(0x00C765,{roughness:.6}));
    c.eyes=[];for(const s of[1,-1]){const e=new THREE.Group();e.position.set(s*.031,1.700,.0745).sub(CH.J.head);
      const w=new THREE.Mesh(new THREE.SphereGeometry(.0136,24,16),new THREE.MeshStandardMaterial({color:0xe9e6e0,roughness:.15}));e.add(w);
      const disc=(r,z,col,ro)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.0139,32,12,0,7,0,Math.asin(r/.0139)),new THREE.MeshStandardMaterial({color:col,roughness:ro}));m.rotation.x=Math.PI/2;m.scale.setScalar(1+z);e.add(m)};
      disc(.0066,0,0x3a5a3c,.12);disc(.0031,.006,0x050505,.05);const gl=new THREE.Mesh(new THREE.SphereGeometry(.0011,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));gl.position.set(.003,.0035,.0136);e.add(gl);
      B.head.add(e);c.eyes.push(e)}
    c.blow=b=>{c.hA.visible=!b;c.hB.visible=!!b};c.look=(x,y)=>c.eyes.forEach(e=>e.rotation.set(-y,x,0));
  }else{const m=o.mat||rimMat(o.color??G,o);add('gBody',m);add('gHead',m);c.mat=m}
  const J=CH.J,off=(a,b)=>J[a].clone().sub(J[b]);
  const l1=off('elL','shL').length(),l2=off('wrL','elL').length(),m1=off('knL','hpL').length(),m2=off('anL','knL').length();
  c.pose=(P={})=>{
    const qh=E(P.hip||[0,0,0]),qs=qh.clone().multiply(E(P.spine||[0,0,0])),qc=qs.clone().multiply(E(P.chest||[0,0,0])),qn=qc.clone().multiply(E(P.neck||[0,0,0])),qd=qn.clone().multiply(E(P.head||[0,0,0]));
    const set=(n,p,q)=>{B[n].position.copy(p);B[n].quaternion.copy(q)};
    const ph=V(...(P.pel||[0,.965,0])),ps=ph.clone().add(off('spine','hips').applyQuaternion(qh)),pc=ps.clone().add(off('chest','spine').applyQuaternion(qs)),pn=pc.clone().add(off('neck','chest').applyQuaternion(qc)),pd=pn.clone().add(off('head','neck').applyQuaternion(qn));
    set('hips',ph,qh);set('spine',ps,qs);set('chest',pc,qc);set('neck',pn,qn);set('head',pd,qd);
    c.headPos=pd.clone().add(V(0,.12,.0).applyQuaternion(qd));c.qh=qd;
    for(const[n,s]of[['L',1],['R',-1]]){
      const h=P['h'+n]||{p:[s*.30,.90,.05]};let T=V(...h.p);if(h.sp=='chest')T.sub(J.chest).applyQuaternion(qc).add(pc);if(h.sp=='head')T.sub(J.head).applyQuaternion(qd).add(pd);
      const sh=V(0,(h.lift||0),0).add(off('sh'+n,'chest')).applyQuaternion(qc).add(pc);
      const pole=V(...(h.pole||[s*.5,-.35,-1])).applyQuaternion(h.sp?qc:q0());
      const[k,e,pp]=ik(sh,T,l1,l2,pole);const rd=off('elL','shL').normalize();rd.x*=s;
      const br=basis(rd,V(0,0,-1)).invert(),q1=basis(k.clone().sub(sh),pp).multiply(br),q2=basis(e.clone().sub(k),pp).multiply(br);
      set('sh'+n,sh,q1);set('el'+n,k,q2);set('wr'+n,e,q2.clone().multiply(E(h.r||[0,0,0])));if(h.q)B['wr'+n].quaternion.copy(E(h.q));
      const f=P['f'+n]||{p:[s*.105,.09,s*.02]};const hp=off('hp'+n,'hips').applyQuaternion(qh).add(ph),fq=E(f.r||[0,s*.18,0]);
      const kp=V(...(f.pole||[s*.12,.0,1]));const[k2,e2,p2]=ik(hp,V(...f.p),m1,m2,kp);
      const bl=basis(V(0,-1,0),V(0,0,1)).invert();
      set('hp'+n,hp,basis(k2.clone().sub(hp),p2).multiply(bl));set('kn'+n,k2,basis(e2.clone().sub(k2),p2).multiply(bl));set('an'+n,e2,fq);
    }return c};
  c.pose();return c}
// cycle: ph in turns; feet planted while in stance. stride = metres covered per full cycle
export function gait(ph,stride=1.3,run=0,lean=0){const P={};const duty=run?.36:.6;
  const foot=(p,s)=>{p=((p%1)+1)%1;const L=stride*duty;if(p<duty){const u=p/duty,z=L/2-L*u;const hl=u>.6?(u-.6)/.4:0;return{p:[s*.09,.09+hl*hl*.09,z],r:[hl*hl*.8-(u<.12?(.12-u)*2:0),s*.08,0]}}
    const u=(p-duty)/(1-duty),e=u*u*(3-2*u);return{p:[s*.09,.09+.09*(1-u)**2+Math.sin(Math.PI*u)*(run?.38:.13),mix(-L/2,L/2,e)-(run?.10*Math.sin(Math.PI*u):0)],r:[(run?1.3:.8)*(1-u)*(1-u*.3)-.25*u,s*.08,0]}};
  P.fL=foot(ph,1);P.fR=foot(ph+.5,-1);const a=Math.sin(ph*2*Math.PI+.6),b=Math.cos(ph*4*Math.PI);
  P.pel=[Math.cos(ph*2*Math.PI)*.012,(run?.89:.935)+b*(run?.03:.012),0];P.hip=[lean*.4,-a*.10,0];P.spine=[lean*.4,a*.08,0];P.chest=[lean*.3,a*.16,0];P.head=[-lean*.7,-a*.12,0];
  const am=run?.24:.17,y=run?1.17:.93;
  P.hL={sp:'chest',p:[.25-(run?.05*Math.max(0,-a):0),y+(run?.12:.03)*Math.abs(a),.06+(-a)*-am*-1*(1)],pole:[.4,-.6,-1]};P.hL.p[2]=.10-a*am*-1*-1;P.hR={sp:'chest',p:[-.25,y+(run?.12:.03)*Math.abs(a),.10+a*am],pole:[-.4,-.6,-1]};
  return P}
export const lerpP=(A,B,k)=>{const o={};const L=(a,b)=>a.map((v,i)=>mix(v,b[i]??0,k));for(const n of new Set([...Object.keys(A),...Object.keys(B)])){const a=A[n],b=B[n];if(!a){o[n]=b;continue}if(!b){o[n]=a;continue}
  if(Array.isArray(a))o[n]=L(a,b);else{o[n]={...b,p:L(a.p,b.p)};if(a.r||b.r)o[n].r=L(a.r||[0,0,0],b.r||[0,0,0]);if(a.pole&&b.pole)o[n].pole=L(a.pole,b.pole)}}return o};
// ---------- text
const tc={};
export function textGeo(s,size=1,depth=.22,bevel=.018){const k=s+size+depth+bevel;if(tc[k])return tc[k];const sp=new THREE.ShapePath();const p=font.getPath(s,0,0,size,{kerning:true,letterSpacing:-.02});
  for(const c of p.commands){if(c.type=='M')sp.moveTo(c.x,-c.y);else if(c.type=='L')sp.lineTo(c.x,-c.y);else if(c.type=='Q')sp.quadraticCurveTo(c.x1,-c.y1,c.x,-c.y);else if(c.type=='C')sp.bezierCurveTo(c.x1,-c.y1,c.x2,-c.y2,c.x,-c.y)}
  const g=new THREE.ExtrudeGeometry(sp.toShapes(false),{depth:depth*size,bevelEnabled:bevel>0,bevelThickness:bevel*size,bevelSize:bevel*size*.7,bevelSegments:2,curveSegments:8});g.center();return tc[k]=g}
export function text(s,size=1,col=0xffffff,o={}){const f=new THREE.MeshStandardMaterial({color:o.basic?0:col,emissive:col,emissiveIntensity:o.em??.85,roughness:.4}),sd=new THREE.MeshStandardMaterial({color:o.side??G,emissive:o.side??G,emissiveIntensity:o.sem??.35,roughness:.4});return new THREE.Mesh(textGeo(s,size,o.depth??.22,o.bevel??.018),[f,sd])}
// ---------- objects
export const glow=(c,i=1.6)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)});
export function edges(geo,c=GOLD,i=1.5){return new THREE.LineSegments(new THREE.EdgesGeometry(geo,30),new THREE.LineBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}))}
export function domino(h,o={}){ // origin = bottom centre ; thickness along x
  const w=h*.5,t=h*.2,g=new THREE.Group(),m=new THREE.Group();g.add(m);m.position.y=h/2;
  const neon=o.neon,body=new THREE.Mesh(new RoundedBoxGeometry(t,h,w,3,h*.018),new THREE.MeshPhysicalMaterial({color:neon?0x0a2a1c:0x101614,roughness:neon?.3:.24,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.1}));body.castShadow=body.receiveShadow=!neon;m.add(body);
  const gm=neon?glow(GOLD,1.35):new THREE.MeshStandardMaterial({color:0xffc72e,metalness:.55,roughness:.3,emissive:0xffb400,emissiveIntensity:.18});
  const pips=o.pips||[5,6],pt={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]};
  const cg=new THREE.CylinderGeometry(h*.045,h*.045,h*.012,28);
  for(const s of[1,-1]){const b=new THREE.Mesh(new THREE.BoxGeometry(h*.012,h*.016,w*.8),gm);b.position.x=s*(t/2);m.add(b);
    pips.forEach((n,i)=>pt[n].forEach(([a,c])=>{const p=new THREE.Mesh(cg,gm);p.rotation.z=Math.PI/2;p.position.set(s*(t/2),(i?1:-1)*h*.25+c*h*.135,a*w*.26);m.add(p)}))}
  if(neon){const e=edges(new THREE.BoxGeometry(t*1.01,h*1.003,w*1.01),o.edge??GOLD,o.ei??1.3);m.add(e)}
  g.h=h;g.body=body;g.tilt=a=>{m.position.set(t/2+(-t/2)*Math.cos(a)+(h/2)*Math.sin(a),(t/2)*Math.sin(a)+(h/2)*Math.cos(a),0);m.rotation.z=-a};return g}
// chain of dominoes along +x ; returns solve(angles free[])
export function chain(n,h0,r,o={}){const g=new THREE.Group(),L=[];let x=0;for(let i=0;i<n;i++){const h=h0*r**i,d=domino(h,{...o,pips:[1+(i*2)%6,1+(i*5+2)%6]});d.position.x=x;g.add(d);L.push({d,h,x,t:h*.2});x+=h*.1+h*.42+h*r*.1}
  const solve=(free)=>{const th=Array(n).fill(0);for(let i=n-1;i>=0;i--){let a=free[i];if(i<n-1){const c=L[i],e=L[i+1];const hit=a=>{const px=c.x+c.t/2+c.h*Math.sin(a),py=c.h*Math.cos(a);// next's back face, pivot at front-bottom
      const X=px-(e.x+e.t/2),Y=py,b=th[i+1];const lx=X*Math.cos(b)-Y*Math.sin(b);const ly=X*Math.sin(b)+Y*Math.cos(b);return ly<=e.h&&lx>-e.t};
      if(hit(a)){let lo=0,hi=a;for(let k=0;k<22;k++){const m=(lo+hi)/2;hit(m)?hi=m:lo=m}a=lo}}
      th[i]=Math.min(a,Math.PI/2);L[i].d.tilt(th[i])}return th};
  return{g,L,solve,len:x}}
export const fall=(t,T,dur)=>{if(t<T)return 0;const u=(t-T)/dur;return Math.PI/2*Math.min(1,.03*u+.97*u*u*u)};
export function particles(n,box,size,col,seed=1,op=.9){const r=rng(seed),p=new Float32Array(n*3),s=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=(r()-.5)*box[0];p[i*3+1]=r()*box[1];p[i*3+2]=(r()-.5)*box[2];s[i]=.4+r()*1.2}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('s',new THREE.BufferAttribute(s,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},c:{value:new THREE.Color(col)},z:{value:size},h:{value:box[1]},op:{value:op}},vertexShader:'attribute float s;uniform float t,z,h;varying float a;void main(){vec3 p=position;p.y=mod(p.y+t*.12*s,h);p.x+=sin(t*.6+s*20.)*.08;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(z*s*1900./-m.z,60.);a=smoothstep(0.,.3,p.y)*(.5+.5*sin(t*2.+s*40.));}',fragmentShader:'uniform vec3 c;uniform float op;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,0.,d)*a*op*1.6,1.);}'});
  const o=new THREE.Points(g,m);o.frustumCulled=false;o.userData.nr=1;return o}
// breath: streaks from a to b
export function breath(n=46,col=0xffffff,op=.55){const g=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:2,uniforms:{c:{value:new THREE.Color(col)},op:{value:op}},vertexShader:'attribute float al;varying vec2 u;varying float a;void main(){u=uv;a=al;mat4 m=instanceMatrix;gl_Position=projectionMatrix*modelViewMatrix*m*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float op;varying vec2 u;varying float a;void main(){float k=sin(u.x*3.1416)*pow(sin(u.y*3.1416),2.);gl_FragColor=vec4(c*k*op*a,1.);}'}),n);g.frustumCulled=false;const al=new THREE.InstancedBufferAttribute(new Float32Array(n),1);g.geometry.setAttribute('al',al);
  const r=rng(7),D=[...Array(n)].map(()=>[r(),r()*6.283,Math.sqrt(r()),.6+r()*.8]);
  g.up=(t,a,b,o={})=>{const d=b.clone().sub(a),L=d.length(),x=d.clone().normalize(),z=V(0,0,1),y=V().crossVectors(z,x).normalize();z.crossVectors(x,y);const s=o.spread??.12,w=o.w??.008,ln=o.len??.22;
    D.forEach(([p,an,ra,sp],i)=>{const u=(p+t*sp*(o.sp??2.2))%1,rr=ra*(o.r0??.008)+ra*s*u;const pos=a.clone().addScaledVector(x,u*L).addScaledVector(y,Math.cos(an+u*1.5)*rr).addScaledVector(z,Math.sin(an+u*1.5)*rr);
      const m=new THREE.Matrix4().makeBasis(x.clone().multiplyScalar(ln*L*(.4+u)),y.clone().multiplyScalar(w*(.4+u*1.4)),z);m.setPosition(pos);al.setX(i,(1-u)*ss(0,.08,u)*(o.a??1));g.setMatrixAt(i,m)});g.instanceMatrix.needsUpdate=true;al.needsUpdate=true};return g}
// shards explosion
export function shards(n,size,col,seed=3,mat){const r=rng(seed),g=new THREE.InstancedMesh(new THREE.TetrahedronGeometry(size),mat||new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.6,roughness:.4}),n);g.frustumCulled=false;
  const D=[...Array(n)].map(()=>({d:V(r()-.5,r()-.35,r()-.5).normalize().multiplyScalar(1.5+r()*4),p:V((r()-.5),(r()-.5),(r()-.5)),a:V(r(),r(),r()).normalize(),w:r()*14,s:.4+r()*1.2}));
  g.up=(t,box=[1,1,.2],k=1)=>{D.forEach((e,i)=>{const m=new THREE.Matrix4().compose(V(e.p.x*box[0],e.p.y*box[1],e.p.z*box[2]).addScaledVector(e.d,t*k).add(V(0,-3.2*t*t*k,0)),q0().setFromAxisAngle(e.a,e.w*t),V(1,1,1).multiplyScalar(t<=0?0:e.s*cl(1.4-t*.8)));g.setMatrixAt(i,m)});g.instanceMatrix.needsUpdate=true};g.up(0);return g}
export function ring(col=GOLD){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),new THREE.MeshBasicMaterial({color:col,transparent:true,side:2,blending:THREE.AdditiveBlending,depthWrite:false}));m.up=(u,s=2)=>{m.visible=u>0&&u<1;m.scale.setScalar(.05+eo(u)*s);m.material.opacity=(1-u)*1.2};return m}
// ---------- worlds
export function neon(sc,o={}){sc.background=new THREE.Color(o.bg??BG);sc.fog=new THREE.Fog(o.bg??BG,o.near??7,o.far??26);
  sc.add(new THREE.HemisphereLight(0xa8ffd0,0x04120c,.5));const k=new THREE.DirectionalLight(0xeafff2,1.35);k.position.set(2.5,5,4);sc.add(k);const b=new THREE.DirectionalLight(0xffd23f,1.0);b.position.set(-4,3,-4);sc.add(b);sc.environment=env;sc.environmentIntensity=.16;
  const f=floor(o);sc.add(f);const p=particles(o.np??130,[14,7,14],.014,o.pc??G,5);sc.add(p);const p2=particles(36,[12,7,12],.016,GOLD,9);sc.add(p2);
  // horizon glow
  const hz=new THREE.Mesh(new THREE.PlaneGeometry(160,110),new THREE.ShaderMaterial({fog:false,depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(G)},i:{value:o.hz??.20}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float i;void main(){float y=(u.y-.5)*110.;float a=exp(-abs(y)*.22)*smoothstep(-.2,3.5,y)*exp(-pow((u.x-.5)*5.3,2.));gl_FragColor=vec4(c*a*i,1.);}'}));
  hz.renderOrder=-5;sc.add(hz);
  return{f,up(t,cam){p.material.uniforms.t.value=p2.material.uniforms.t.value=t;f.material.uniforms.t.value=t;if(cam){const d=V();cam.getWorldDirection(d);d.y=0;d.normalize();hz.position.copy(cam.position).addScaledVector(d,34);hz.position.y=0;hz.rotation.y=Math.atan2(-d.x,-d.z)}}}}
let rrt;
function floor(o){rrt=rrt||new THREE.WebGLRenderTarget(W/3,H/3,{type:THREE.HalfFloatType});
  const m=new THREE.ShaderMaterial({uniforms:{r:{value:rrt.texture},c:{value:new THREE.Color(o.grid??G)},bg:{value:new THREE.Color(o.bg??BG)},t:{value:0},far:{value:o.far??26},g:{value:o.gs??1},ga:{value:o.ga??1},off:{value:new THREE.Vector2()},pulse:{value:V(0,0,-9)},pc:{value:new THREE.Color(GOLD)}},
   vertexShader:'varying vec3 w;varying vec4 s;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;s=projectionMatrix*viewMatrix*p;gl_Position=s;}',
   fragmentShader:`varying vec3 w;varying vec4 s;uniform sampler2D r;uniform vec3 c,bg,pulse,pc;uniform float t,far,g,ga;uniform vec2 off;
   float ln(vec2 p,float k){vec2 f=fwidth(p),q=abs(fract(p-.5)-.5);vec2 a=smoothstep(f*1.2+k,f*.2+k*.4,q)*clamp(1.2-f*2.,0.,1.);return max(a.x,a.y);}
   void main(){vec2 uv=s.xy/s.w*.5+.5;uv.x=1.-uv.x;float d=distance(w,cameraPosition);vec2 p=(w.xz+off)*g;
   vec3 rf=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)rf+=texture2D(r,uv+vec2(float(i),float(j))*.0028).rgb;rf/=9.;
   vec3 b=bg*.55+rf*.42;float l=ln(p,.012),h=ln(p,.10)*.16+ln(p,.05)*.12;b+=c*(l*.75+h)*ga*(.75+.25*sin(t*1.5-length(w.xz)*.8));
   float pr=length(w.xz-pulse.xy)-pulse.z;b+=pc*(l*1.6+.12)*exp(-pr*pr*3.)*step(0.,pulse.z);
   float f=smoothstep(far*.25,far*.95,d);gl_FragColor=vec4(mix(b,bg,f),1.);}`});
  const me=new THREE.Mesh(new THREE.PlaneGeometry(120,120),m);me.rotation.x=-Math.PI/2;me.userData.refl=1;return me}
let tileT,tileB;
function tiles(){if(tileT)return;const mk=(bump)=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),r=rng(4);x.fillStyle=bump?'#000':'#a9cfcb';x.fillRect(0,0,1024,1024);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=r();if(bump)x.fillStyle=`rgb(${225+v*30},${225+v*30},${225+v*30})`;else x.fillStyle=`hsl(${176+v*5},${60+v*8}%,${33+v*6}%)`;x.beginPath();x.roundRect(i*256+5,j*256+5,246,246,10);x.fill()}
   const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(!bump)t.colorSpace=THREE.SRGBColorSpace;return t};tileT=mk(0);tileB=mk(1)}
export function lab(sc,o={}){tiles();sc.background=new THREE.Color(0xbfeeea);sc.environment=env;sc.environmentIntensity=.42;
  const wm=(rx,ry,col,ro)=>{const a=tileT.clone(),b=tileB.clone();a.repeat.set(rx,ry);b.repeat.set(rx,ry);return new THREE.MeshStandardMaterial({map:a,bumpMap:b,bumpScale:1.2,color:col,roughness:ro})};
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(16,12),wm(6.67,5,0xffffff,.22));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(16,5.4),wm(6.67,2.25,0xffffff,.3));bw.position.set(0,2.7,-3);bw.receiveShadow=true;sc.add(bw);
  for(const s of[1,-1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(12,5.4),wm(5,2.25,0xffffff,.3));w.position.set(s*7,2.7,1);w.rotation.y=-s*Math.PI/2;w.receiveShadow=true;sc.add(w)}
  const wh=new THREE.MeshStandardMaterial({color:0xf5fbfa,roughness:.45}),dk=new THREE.MeshStandardMaterial({color:0x24413e,roughness:.4,metalness:.3});
  const add=(g,m,x,y,z)=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;sc.add(e);return e};
  // light panels, pipes, cabinets, glassware
  for(let i=-2;i<=2;i++){add(new RoundedBoxGeometry(1.5,.12,.1,2,.04),wh,i*2.4,4.35,-2.93);add(new THREE.BoxGeometry(1.36,.05,.03),glow(0xffffff,2.2),i*2.4,4.35,-2.87)}
  for(const y of[3.75,3.92]){const p=add(new THREE.CylinderGeometry(.045,.045,16,16),y>3.8?wh:new THREE.MeshStandardMaterial({color:0xffc72e,roughness:.35,metalness:.4}),0,y,-2.86);p.rotation.z=Math.PI/2}
  if(!o.bare){for(const[x,c]of[[-4.6,1],[4.9,1]]){add(new RoundedBoxGeometry(2.2,.9,.6,2,.03),wh,x,.45,-2.66);add(new THREE.BoxGeometry(2.26,.05,.66),dk,x,.925,-2.66);for(let i=-1;i<2;i++)add(new THREE.BoxGeometry(.26,.02,.02),dk,x+i*.7,.72,-2.35);
    const gl=new THREE.MeshPhysicalMaterial({color:0xd8fff4,roughness:.05,transparent:true,opacity:.38});const lq=[0x00E676,0xFFD23F,0x18c8bd];for(let i=0;i<3;i++){const X=x-.6+i*.55;add(new THREE.CylinderGeometry(.035,.12,.26,20),gl,X,1.08,-2.66);add(new THREE.CylinderGeometry(.085,.112,.1,20),new THREE.MeshStandardMaterial({color:lq[i],emissive:lq[i],emissiveIntensity:.3,roughness:.2}),X,1.01,-2.66)}}}
  sc.add(new THREE.HemisphereLight(0xf4ffff,0x4fa8a2,.62));const k=new THREE.DirectionalLight(0xfff3df,3.0);k.position.set(...(o.sun||[-3,6,4.5]));k.castShadow=true;k.shadow.mapSize.set(2048,2048);const S=o.sh??3.6;Object.assign(k.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:.5,far:16});k.target.position.set(...(o.tgt||[0,.8,0]));k.shadow.bias=-.0004;k.shadow.normalBias=.012*(S/3.6);k.shadow.radius=4;sc.add(k,k.target);
  return{sun:k,up(){}}}
export function clockFace(r=.45){const g=new THREE.Group(),wh=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.4}),d=new THREE.MeshStandardMaterial({color:0x12201c,roughness:.4});const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.06,48),wh);c.rotation.x=Math.PI/2;g.add(c);const rm=new THREE.Mesh(new THREE.TorusGeometry(r,.035,12,48),new THREE.MeshStandardMaterial({color:0xffc72e,roughness:.3,metalness:.5}));rm.position.z=.02;g.add(rm);
  for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.018,i%3?.05:.09,.01),d);const a=i*Math.PI/6;m.position.set(Math.sin(a)*r*.82,Math.cos(a)*r*.82,.036);m.rotation.z=-a;g.add(m)}
  const hand=(l,w)=>{const p=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(w,l,.012),d);m.position.y=l/2-.03;p.add(m);p.position.z=.045;g.add(p);return p};const h=hand(r*.5,.034),mi=hand(r*.78,.022);g.set=t=>{mi.rotation.z=-t*Math.PI*2;h.rotation.z=-t*Math.PI/6};return g}
// ---------- post
let rt,b1,b2,b3,b4,acc,qs,qc,qm,mB,mC,mA,sub,subT;
function initPost(){const T={type:THREE.HalfFloatType};rt=new THREE.WebGLRenderTarget(W,H,{...T,samples:4});acc=new THREE.WebGLRenderTarget(W,H,T);b1=new THREE.WebGLRenderTarget(W/4,H/4,T);b2=b1.clone();b3=new THREE.WebGLRenderTarget(W/12|0,H/12|0,T);b4=b3.clone();
  qs=new THREE.Scene();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  mB=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()},th:{value:0}},vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float th;vec3 f(vec2 p){vec3 c=min(texture2D(t,p).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));return th>0.?c*smoothstep(th,th+.5,l):c;}void main(){vec3 s=f(u)*.1964;s+=(f(u+d*1.41)+f(u-d*1.41))*.2969;s+=(f(u+d*3.29)+f(u-d*3.29))*.0945;s+=(f(u+d*5.18)+f(u-d*5.18))*.0104;gl_FragColor=vec4(s,1.);}'});
  mA=new THREE.ShaderMaterial({uniforms:{t:{value:null},k:{value:1}},vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*k,1.);}',blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true,depthTest:false,depthWrite:false});
  sub=document.createElement('canvas');sub.width=W;sub.height=H;subT=new THREE.CanvasTexture(sub);subT.colorSpace=THREE.NoColorSpace;subT.generateMipmaps=false;subT.minFilter=THREE.LinearFilter;subT.premultiplyAlpha=true;
  mC=new THREE.ShaderMaterial({uniforms:{t:{value:null},b:{value:b1.texture},w:{value:b3.texture},s:{value:subT},bi:{value:.6},dir:{value:new THREE.Vector2()},rad:{value:0},fl:{value:0},fc:{value:new THREE.Color(1,1,1)},ex:{value:1},vg:{value:.5},dk:{value:0},sd:{value:0},on:{value:1}},vertexShader:vs,fragmentShader:`varying vec2 u;uniform sampler2D t,b,w,s;uniform float bi,rad,fl,ex,vg,dk,sd,on;uniform vec2 dir;uniform vec3 fc;
  float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sd)*43758.5453);}
  vec3 S(vec2 p){p=clamp(p,.001,.999);return texture2D(t,p).rgb+(texture2D(b,p).rgb*.55+texture2D(w,p).rgb*.65)*bi;}
  vec3 tm(vec3 x){vec3 k=max(x-.72,0.);return min(x,.72)+.28*(1.-exp(-k/.28*.9));}
  void main(){vec3 c;if(length(dir)+abs(rad)>.0004){c=vec3(0.);float j=hs(u*900.)-.5;for(int i=0;i<16;i++){float k=(float(i)+j)/15.-.5;c+=S(u+dir*k+(u-vec2(.5))*rad*k);}c/=16.;}else c=S(u);
  c*=ex;float v=length((u-.5)*vec2(.9,1.05));c*=1.-vg*smoothstep(.28,.82,v);c=tm(c);c=mix(c,fc,fl);c*=1.-dk;
  c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hs(u*1777.)-.5)*.018;
  if(on>.5){vec4 q=texture2D(s,u);c=c*(1.-q.a)+q.rgb;}gl_FragColor=vec4(c,1.);}`});
}
const pass=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,qc)};
const mir=new THREE.PerspectiveCamera();
function one(sc,cam){let f=null;const hid=[];sc.traverse(o=>{if(o.userData.refl)f=o});
  if(f&&f.visible){f.visible=false;sc.traverse(o=>{if(o.userData.nr&&o.visible){hid.push(o);o.visible=false}});cam.updateMatrixWorld();mir.copy(cam,false);const p=V().setFromMatrixPosition(cam.matrixWorld),d=V(),up=V(0,1,0).applyQuaternion(cam.getWorldQuaternion(q0()));cam.getWorldDirection(d);
    p.y=-p.y;d.y=-d.y;up.y=-up.y;mir.position.copy(p);mir.up.copy(up);mir.lookAt(p.clone().add(d));mir.projectionMatrix.copy(cam.projectionMatrix);mir.projectionMatrixInverse.copy(cam.projectionMatrixInverse);mir.updateMatrixWorld();R.shadowMap.autoUpdate=false;R.setRenderTarget(rrt);R.clear();R.render(sc,mir);R.shadowMap.autoUpdate=true;f.visible=true;hid.forEach(o=>o.visible=true);}
  R.setRenderTarget(rt);R.clear();R.render(sc,cam)}
export function draw(list,fx,subtitle){ // list: [fn setting up & returning [scene,cam]] temporal samples
  let src=rt;if(list.length==1){const[s,c]=list[0]();one(s,c)}else{R.setRenderTarget(acc);R.setClearColor(0,1);R.clear();for(const f of list){const[s,c]=f();one(s,c);mA.uniforms.t.value=rt.texture;mA.uniforms.k.value=1/list.length;const ac=R.autoClear;R.autoClear=false;pass(mA,acc);R.autoClear=ac}src=acc}
  const u=mB.uniforms;u.t.value=src.texture;u.th.value=fx.th??.8;u.d.value.set(4/W,0);pass(mB,b2);u.th.value=0;u.t.value=b2.texture;u.d.value.set(0,4/H);pass(mB,b1);
  u.t.value=b1.texture;u.d.value.set(14/W,0);pass(mB,b4);u.t.value=b4.texture;u.d.value.set(0,14/H);pass(mB,b3);u.t.value=b3.texture;u.d.value.set(26/W,0);pass(mB,b4);u.t.value=b4.texture;u.d.value.set(0,26/H);pass(mB,b3);
  const c=mC.uniforms;c.t.value=src.texture;c.bi.value=fx.bloom??.6;c.dir.value.set(...(fx.dir||[0,0]));c.rad.value=fx.rad||0;c.fl.value=fx.flash||0;c.fc.value.set(fx.fc??0xffffff);c.ex.value=fx.ex??1;c.vg.value=fx.vg??.5;c.dk.value=fx.dark||0;c.sd.value=fx.seed||0;
  const x=sub.getContext('2d');x.clearRect(0,0,W,H);if(subtitle)subtitle(x);subT.needsUpdate=true;pass(mC,null)}
