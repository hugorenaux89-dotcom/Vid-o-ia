import * as L from './lib.js';import{SH}from'./shots.js';const{THREE,cl}=L;let WD,CH=[];
export const END=69;
const HOT=[[7,9],[34,34],[41,41],[50,50],[55,56],[67,67]];
window.boot=async()=>{await L.init();WD=await(await fetch('words.json')).json();const hot=await(await fetch('hot.json')).json();
 // chunks
 WD.forEach((w,i)=>w.h=hot.includes(i));{let i=0;for(const n of await(await fetch('chunks.json')).json()){CH.push(WD.slice(i,i+n));i+=n}}
 CH=CH.map((c,i)=>({w:c,a:c[0].s,b:0}));CH.forEach((c,i)=>{const e=c.w.at(-1).e;c.b=CH[i+1]?Math.min(CH[i+1].a,e+.45):e+1.2});
 return CH.map(c=>c.a.toFixed(2)+' '+c.w.map(x=>x.h?`[${x.w}]`:x.w).join(' ')).join('\n')};
let cs=null;function get(s){if(cs&&cs.s===s)return cs;if(cs){cs.sc.traverse(o=>{if(o.isInstancedMesh||o.isLight&&o.dispose)o.dispose?.();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());if(o.isSkinnedMesh)o.skeleton.dispose()})}
 const sc=new THREE.Scene(),c=new THREE.PerspectiveCamera(38,L.W/L.H,s.near||.05,s.far||80);c.setViewOffset(L.W,L.H,L.W*.025,L.H*.065,L.W,L.H);return cs={s,sc,c,up:s.build(sc,c)}}
function subs(x,t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const u=cl((t-c.a+.03)/.1),sz=78;x.font=`${sz}px Mont`;x.textBaseline='alphabetic';x.lineJoin='round';
 const W=c.w.map(w=>({t:w.h?w.w.toUpperCase():w.w,h:w.h,on:t>=w.s-.04}));const sp=x.measureText(' ').width;const lines=[[]];let lw=0;W.forEach(w=>{w.wd=x.measureText(w.t).width;if(lw+w.wd>930&&lines.at(-1).length){lines.push([]);lw=0}lines.at(-1).push(w);lw+=w.wd+sp});
 x.save();x.translate(505,1300);const s=.82+.18*(1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2));const mx=Math.max(...lines.map(l=>l.reduce((a,w)=>a+w.wd+sp,-sp)));const fit=Math.min(1,810/mx);x.scale(s*fit,s*fit);
 lines.forEach((l,i)=>{const tw=l.reduce((a,w)=>a+w.wd+sp,-sp);let px=-tw/2;const y=(i-(lines.length-1)/2)*92+28;l.forEach(w=>{x.globalAlpha=1;x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=16;x.shadowOffsetY=5;x.strokeStyle='#000';x.lineWidth=17;x.strokeText(w.t,px,y);x.shadowColor='transparent';x.fillStyle=w.h?'#FFD23F':'#fff';x.fillText(w.t,px,y);px+=w.wd+sp})});x.restore()}
window.frame=(n,o={})=>{const t=n/60,i=Math.max(0,SH.findIndex(s=>t<s.b-1e-6)),s=SH[i]||SH.at(-1),st=get(s);let fx={};const m=o.fast?1:s.mb||1;const lst=[...Array(m)].map((_,j)=>()=>{const T=t+(m>1?(j/m-.25)*.6/60:0);const l=Math.max(0,T-s.a);fx=st.up(T,l,cl(l/(s.b-s.a)))||{};st.c.updateMatrixWorld();return[st.sc,st.c]});
 const l=t-s.a,r=s.b-t,nx=SH[i+1];const f=fx;const P={};const lab=!!st.sc.environmentIntensity&&st.sc.background.r>.3;
 // pre-evaluated fx need update first
 const first=lst[0]();const F=fx;let dir=[0,0],rad=F.rad||0,fl=F.flash||0;
 const w=(tr,u,sg)=>{const q=u*u;if(tr=='whip')dir=[.30*q*sg,0];if(tr=='zoom')rad+=.55*q*(sg>0?1:1);if(tr=='flash'){rad+=.25*q}};
 if(l<.10&&t>.05)w(s.tr,1-l/.10,1);if(nx&&r<.085)w(nx.tr,1-r/.085,1);if(s.tr=='flash'&&l<.12&&t>.05)fl=Math.max(fl,.85*(1-l/.12)**1.5);
 L.draw(lst,{bloom:lab?.16:.55,th:lab?1.1:.75,vg:lab?.38:.5,ex:lab?1.1:1.12,...F,dir,rad,flash:fl,fc:0xf2fff8,seed:n%97},s.nosub||o.nosub?null:x=>subs(x,t))};
window.shots=()=>SH.map(s=>[s.a,s.b,s.tr,!!s.nosub]);
