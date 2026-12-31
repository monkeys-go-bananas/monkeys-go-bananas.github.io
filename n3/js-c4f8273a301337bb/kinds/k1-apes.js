/* batch k1-apes: only this batch's thread writes here. Rules: ../../GUIDE.md . Kind = SK['id of the kind in the game']={...} */
import{T,put,G,geo,ITEM}from'../monkey.js';import{sph,ell,cap,box,tor,U,SUB,INT,OFF,SHELL,MIR,TR,chain,smin,cl}from'../sdf.js';import{SK,shade,lineOf,shadeSkin,lineSkin}from'../m16.js';
/* ---- shared by both kinds files ---- */
/* a hat hides the hair on top; a mask or a beard takes the place of a big nose or a beard */
export const hatOn=q=>!!(q.hat&&!(ITEM[q.hat]||{}).hair);
const NOSE=/^(nk_surgical|nk_ninja|nk_skull|nk_galband|sm_menpo|fs_mask|cl_nose|nin_mask|kt_mask)$/,BEARD=/beard|^nk_stache$|^bd_/;
export const masked=q=>NOSE.test(q.neck||'')||NOSE.test(q.eyes||''),bearded=q=>masked(q)||BEARD.test(q.neck||'');
/* takes away parts of the body that a kind doesn't have (ck, sk, bk = locks of fur on the chest, the shoulders, the back of the head) */
export const gone=(B,...ks)=>{const g=new Set(ks.map(k=>geo.get('m16'+k+'@'+(globalThis.HQ||1))));for(const b of[B.torso,B.head])for(const m of[...b.children])if(m.isMesh&&g.has(m.geometry))b.remove(m)};
/* another colour for the parts that hang directly on a bone */
export const tint=(n,c)=>{for(const m of n.children)if(m.isMesh&&m.M){m.M.uniforms.uC.value.set(c);m.M.uniforms.uS.value.set(shade(c));if(m.edge)m.edge.material.uniforms.uL.value.set(lineOf(c))}};
/* another colour for the face alone (hands and feet keep `skin`) */
export const face=(B,c)=>{const u=B.face.M.uniforms;u.uK.value.set(c);u.uKs.value.set(shadeSkin(c));u.uKl.value.set(lineSkin(c))};
/* a part that wears the same living face as the head: a long muzzle, bulging eyes */
export const live=(a,B)=>{const u=a.M.uniforms,f=B.face.M.uniforms;for(const k of['uE','uM','uF','uY','uQ'])u[k]=f[k];return a};
/* the tuft at the end of the tail in the kind's own colour; no ears where long fur covers them */
export const tuft=(B,c)=>B.tail.children.forEach(n=>{if(!n.isMesh)tint(n,c)}),noEars=B=>{for(const s of[-1,1])B['ear'+s].visible=false};
/* a part on the torso follows the build of the kind (bulk: [wide, deep]) */
export const onBody=(a,N)=>{const b=N.bulk||[1,1];for(const m of[a,a.edge])if(m){m.scale.x*=b[0];m.scale.z*=b[1]}return a};
/* shine for the whole fur */
export const shine=(B,v)=>B.root.traverse(m=>{if(m.M)m.M.uniforms.uG.value=v});
/* like U, but skips the locks that are far away: the same shape, built several times faster */
export const UL=(k,...F)=>{const n=F.length;return(x,y,z)=>{let d=F[0](x,y,z);for(let i=1;i<n;i++){const f=F[i],c=f.c;if(c){const X=x-c[0],Y=y-c[1],Z=z-c[2],r=c[3]+k+d;if(r<=0||X*X+Y*Y+Z*Z>=r*r)continue}d=smin(d,f(x,y,z),k)}return d}};
/* one bent lock from a to b, w thick; up = how much its middle is lifted outwards */
export const lk=(a,b,w,o=[0,.05,0])=>{const m=[0,1,2].map(i=>(a[i]+b[i])/2+o[i]),f=cap(a,m,w,w*.72),g=cap(m,b,w*.72,.014),l=(x,y,z)=>smin(f(x,y,z),g(x,y,z),.02),q=[...m,0];q[3]=Math.max(Math.hypot(a[0]-m[0],a[1]-m[1],a[2]-m[2])+w,Math.hypot(b[0]-m[0],b[1]-m[1],b[2]-m[2])+.014,w)+.01;l.c=q;return l};
/* locks round the head: n, from angle f to t (0 = the monkey's side, .25 = top, turns), radii, depths, w thick, dy = how much the tips hang */
export const ruff=({n,f=0,t=1,R0=.70,R1=1.05,z0=0,z1=-.12,w=.18,dy=.06,cy=0,j=.08,hat=0})=>{const o=[];for(let i=0;i<n;i++){const a=(f+(t-f)*(t-f>=1?i/n:i/(n-1)))*6.2832,s=Math.sin(a),c=Math.cos(a);if(hat&&s>.30)continue;const r=R1*(1+j*Math.sin(i*2.7+1));o.push(lk([c*R0,s*R0+cy,z0],[c*r,s*r+cy-dy,z1],w,[c*.05,s*.05,0]))}return o};
/* short fur that lies on the back of the head and hangs down, in rows; hat = without the top row. r = how far the tips stand off */
export const shag=(hat=0,r=.90,w=.155)=>{const o=[],S=(t,l,R)=>[Math.sin(t)*Math.cos(l)*R,.055+Math.sin(l)*R,-Math.cos(t)*Math.cos(l)*R-.02];for(const[la,n,T]of[[-.62,6,1.5],[-.22,7,1.75],[.20,7,1.75],[.62,6,1.6],[1.02,4,1.5]]){if(hat&&la>.1)continue;for(let i=0;i<n;i++){const t=(i/(n-1)*2-1)*T+.10*Math.sin(i*4.1+la*9);o.push(lk(S(t,la,.68),S(t*1.03,la-.60-.07*Math.sin(i*2.3),r),w,S(t,la-.3,.10).map((v,k)=>k===1?.02:v)))}}return o};
/* EXAMPLE by the graphics thread: colours + size of ears + one shape of its own (extra) */
SK.chimp={fur:'#4f3329',skin:'#f3c4a0',belly:'#e8b48e',iris:'#6b3a16',es:1.34,hair:'none',tail:0,own:1,extra(B,P,N,q){
 if(!bearded(q))P(B.head,'chimpB',UL(.04,...ruff({n:9,f:.56,t:.94,R0:.62,R1:.93,z0:.18,z1:.16,w:.13,dy:.02,cy:-.10})),[-1.05,-1.25,-.1,1.05,-.1,.45],.036,N.fur)}};
SK.gorilla={fur:'#4b4d63',skin:'#9d95a8',belly:'#8d8699',iris:'#c9641e',es:.68,hair:'crest',tail:0,arm:1.62,own:1,extra(B,P,N,q){
 /* a heavy brow, a wide nose, a big chest and a silver back */
 if(!q.eyes||(ITEM[q.eyes]||{}).see)P(B.head,'gorillaW',UL(.10,MIR(cap([.10,.285,.70],[.50,.36,.50],.095,.085)),cap([-.12,.29,.70],[.12,.29,.70],.08)),[-.75,.08,.3,.75,.55,.92],.034,N.fur);
 if(!masked(q))P(B.head,'gorillaN',UL(.05,MIR(ell([.105,-.235,.90],[.105,.085,.08])),ell([0,-.19,.90],[.08,.08,.08])),[-.3,-.4,.7,.3,-.02,1.08],.026,'#5d566a');
 if(!q.shirt){gone(B,'ck');onBody(P(B.torso,'gorillaP',MIR(ell([.225,.66,.36],[.225,.175,.15])),[-.58,.40,.1,.58,.94,.62],.030,N.belly),N);
  onBody(P(B.torso,'gorillaA',MIR(UL(.012,ell([.105,.40,.50],[.110,.075,.085]),ell([.105,.24,.525],[.110,.075,.085]),ell([.100,.09,.51],[.100,.070,.080]))),[-.30,-.05,.35,.30,.55,.68],.024,N.belly,{},{o:.018}),N)}
 if(!q.shirt&&!q.back)onBody(P(B.torso,'gorillaS',UL(.05,ell([0,.42,-.33],[.46,.36,.20]),MIR(lk([.22,.20,-.42],[.34,-.06,-.46],.12)),lk([0,.18,-.44],[0,-.10,-.50],.13)),[-.7,-.25,-.75,.7,.9,-.05],.040,'#80839b'),N)}};
SK.orangutan={fur:'#d8622a',skin:'#93705f',belly:'#a88577',iris:'#d9891a',brow:'#7e2f12',es:.62,hair:'none',tail:0,arm:1.18,own:1,extra(B,P,N,q){const h=hatOn(q);
 /* small ears, short shaggy orange hair; a heavy angry brow, a strong jaw */
 if(!q.eyes||(ITEM[q.eyes]||{}).see)P(B.head,'orangutanW'+(h?'h':''),UL(.07,MIR(h?cap([.08,.20,.745],[.50,.325,.52],.080,.066):UL(.05,cap([.08,.205,.745],[.50,.365,.52],.085,.075),cap([.14,.32,.70],[.49,.445,.47],.10,.07))),cap([-.09,h?.205:.24,.74],[.09,h?.205:.24,.74],h?.08:.095)),[-.75,.06,.3,.75,.62,.98],.034,'#7d5a4c');
 if(!masked(q))muzzle(B,P,N,'orangutanJ',[.47,.27,.27],[0,-.50,.60]);
 gone(B,'bk');
 P(B.head,'orangutanM'+(h?'h':''),UL(.035,...shag(h),...(h?[]:[lk([0,.66,.28],[.20,.86,.62],.14),lk([-.16,.68,.24],[-.30,.92,.46],.13),lk([.22,.68,.16],[.46,.98,.30],.13)])),[-1.45,-1.5,-1.25,1.45,h?.75:1.35,.80],.046,N.fur);
 if(!bearded(q))/* a short beard over a necklace, so that the necklace shows */P(B.head,'orangutanB'+(q.neck?'n':''),q.neck?UL(.04,lk([0,-.64,.48],[.02,-.78,.52],.13),MIR(lk([.20,-.62,.44],[.23,-.74,.47],.12))):UL(.04,lk([0,-.68,.50],[.02,-.98,.56],.15),MIR(lk([.20,-.66,.46],[.24,-.93,.50],.14))),[-.8,-1.25,.05,.8,-.35,.9],.036,N.fur);
 if(!q.shirt)for(const s of[-1,1])P(B['arm'+s],'orangutanA',UL(.03,lk([0,-.02,-.02],[s*.19,-.28,-.08],.16),lk([s*.02,-.10,.02],[s*.06,-.36,.14],.15)),[-.45,-.6,-.35,.45,.2,.4],.036,N.fur)}};
/* a long muzzle that carries the same nose and smile as the face */
export const muzzle=(B,P,N,key,r=[.40,.24,.40],at=[0,-.455,.80],c=N.skin)=>live(P(B.head,key,UL(.12,ell(at,r),cap([0,-.02,.66],[0,at[1]+.12,at[2]+r[2]*.55],.075,.15)),[-.62,-.85,.3,.62,.25,1.45],.030,N.fur,{p:1,k:c,i:N.iris,b:N.brow}),B);
SK.baboon={fur:'#877a50',skin:'#dcaea4',belly:'#dcaea4',iris:'#c9881f',es:.70,hair:'none',own:1,tuft:1,mane:0,extra(B,P,N,q){const h=hatOn(q);
 if(!masked(q)){muzzle(B,P,N,'baboonZ',[.37,.23,.29]);P(B.head,'baboonN',UL(.04,MIR(ell([.07,-.335,1.045],[.085,.07,.075])),ell([0,-.31,1.045],[.08,.07,.08])),[-.26,-.5,.86,.26,-.15,1.22],.024,'#4a3436',{g:.3})}
 P(B.head,'baboonM'+(h?'h':''),UL(.035,...ruff({n:4,f:-.12,t:.03,R0:.62,R1:.94,z0:.02,z1:-.08,w:.17,dy:.07,cy:-.08,hat:h}),...ruff({n:4,f:.47,t:.62,R0:.62,R1:.94,z0:.02,z1:-.08,w:.17,dy:.07,cy:-.08,hat:h})),[-1.45,-1.3,-.6,1.45,h?.7:.95,.35],.042,'#a5976a');tuft(B,'#6a5f3c');
 if(!q.back)P(B.hips,'baboonR',MIR(ell([.19,.10,-.47],[.19,.21,.17])),[-.5,-.2,-.75,.5,.42,-.2],.034,'#e8455a',{g:.35})}};
SK.mandrill={fur:'#6c7040',skin:'#4a86e0',belly:'#4a86e0',iris:'#e0901c',es:.70,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 if(!masked(q)){muzzle(B,P,N,'mandrillZ',[.40,.24,.29]);
  P(B.head,'mandrillN',UL(.06,cap([0,.10,.76],[0,-.25,.98],.058,.090),MIR(ell([.085,-.325,1.035],[.095,.075,.085])),ell([0,-.30,1.05],[.09,.08,.09])),[-.32,-.50,.5,.32,.28,1.4],.026,'#e8312f',{g:.2});
  P(B.head,'mandrillS',MIR(UL(.001,cap([.185,-.235,.86],[.235,-.36,1.04],.042,.056),cap([.285,-.265,.82],[.335,-.40,.94],.038,.048))),[-.5,-.52,.6,.5,.0,1.25],.022,'#a27cf5',{},{no:1})}
 if(!bearded(q))P(B.head,'mandrillB',UL(.035,...ruff({n:11,f:.53,t:.97,R0:.60,R1:.98,z0:.24,z1:.20,w:.17,dy:.0,cy:-.12})),[-1.25,-1.45,-.1,1.25,.05,.6],.038,'#f2b32e');
 P(B.head,'mandrillK'+(h?'h':''),UL(.04,...ruff({n:4,f:-.06,t:.08,R0:.62,R1:.92,z0:-.12,z1:-.28,w:.18,dy:.04,hat:h}),...ruff({n:4,f:.42,t:.56,R0:.62,R1:.92,z0:-.12,z1:-.28,w:.18,dy:.04,hat:h})),[-1.25,-.4,-.6,1.25,1.15,.2],.042,N.fur);
 if(!q.back)P(B.hips,'mandrillR',MIR(ell([.17,.10,-.48],[.17,.19,.15])),[-.45,-.2,-.75,.45,.40,-.2],.034,'#7c6cf0',{g:.3})}};
SK.gelada={fur:'#7d5635',skin:'#4d3b3a',belly:'#6a4a3c',iris:'#d08a2a',es:.45,hair:'none',own:1,tuft:1,extra(B,P,N,q){const h=hatOn(q);
 gone(B,'bk');P(B.head,'geladaM'+(h?'h':''),UL(.03,...ruff({n:17,R0:.66,R1:1.05,z0:-.02,z1:-.12,w:.17,dy:.08,hat:h}),...shag(h,1.0,.17)),[-1.5,-1.55,-1.30,1.5,h?.75:1.40,.35],.046,'#9c7548');tuft(B,'#9c7548');noEars(B);
 if(!q.shirt){const H=MIR(cap([.125,.085,0],[0,-.20,0],.135,.030));P(G(B.torso,0,.37,.565*N.bulk[1]),'geladaH',(x,y,z)=>{const d=H(x,y,0);return Math.max(d,Math.abs(z)-.07+Math.max(0,d+.08)*.5)*.8},[-.38,-.34,-.14,.38,.32,.14],.024,'#f0304a',{g:.5})}}};
SK.snowmac={fur:'#cfccd0',skin:'#ee6f62',belly:'#ee6f62',iris:'#8a5a22',es:.5,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 gone(B,'bk');P(B.head,'snowmacM'+(h?'h':''),UL(.05,...ruff({n:15,R0:.64,R1:.98,z0:.02,z1:-.06,w:.20,dy:.08,hat:h}),...shag(h,.93,.18)),[-1.45,-1.45,-1.30,1.45,h?.75:1.35,.40],.050,'#dcdae0');noEars(B);
 if(!bearded(q))P(B.head,'snowmacB',UL(.05,lk([0,-.70,.46],[0,-.98,.56],.15),MIR(UL(.05,lk([.24,-.66,.42],[.30,-.94,.48],.15),lk([.48,-.54,.28],[.62,-.82,.26],.15)))),[-.9,-1.15,.0,.9,-.3,.8],.036,'#dcdae0')}};
SK.golden={fur:'#e39508',skin:'#ffdf8c',belly:'#ffdf8c',iris:'#2f6fe0',es:1.0,own:1,tail:1,extra(B,P,N,q){
 /* polished gold instead of fur */
 shine(B,.72)}};
SK.goldsnub={fur:'#eda02a',skin:'#a9cdf5',belly:'#a9cdf5',iris:'#6b3a16',es:.5,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 gone(B,'bk');P(B.head,'goldsnubM'+(h?'h':''),UL(.04,...ruff({n:7,f:-.20,t:.08,R0:.64,R1:.99,z0:.06,z1:-.02,w:.19,dy:.12,hat:h}),...ruff({n:7,f:.42,t:.70,R0:.64,R1:.99,z0:.06,z1:-.02,w:.19,dy:.12,hat:h}),...shag(h,.91,.165)),[-1.45,-1.45,-1.30,1.45,h?.75:1.30,.40],.050,'#f3ad35');noEars(B);
 if(!h)P(B.head,'goldsnubT',UL(.03,lk([0,.62,.38],[.04,1.02,.52],.15),MIR(UL(.03,lk([.20,.62,.32],[.34,.98,.38],.14),lk([.38,.54,.20],[.62,.84,.20],.13)))),[-.85,.35,.0,.85,1.2,.75],.036,'#f07f1c');
 if(!masked(q))P(B.head,'goldsnubN',UL(.03,ell([0,-.19,.90],[.075,.060,.060])),[-.2,-.32,.78,.2,-.02,1.06],.026,'#c4deff',{s:'#86aee0'})}};
SK.howler={fur:'#c2491f',skin:'#4b3a3c',belly:'#4b3a3c',iris:'#c98a2a',es:.66,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 /* the big throat of the loudest monkey, under a beard */
 if(!bearded(q))P(B.head,'howlerB',UL(.04,ell([0,-.78,.30],[.46,.30,.36]),lk([0,-.74,.56],[0,-1.22,.66],.18),MIR(UL(.04,lk([.22,-.70,.52],[.26,-1.14,.60],.17),lk([.44,-.58,.38],[.54,-1.02,.42],.17),lk([.62,-.36,.20],[.84,-.76,.18],.17)))),[-1.1,-1.4,-.2,1.1,-.1,.95],.038,'#e0662c');
 if(!h)P(B.head,'howlerT',UL(.04,...[-2,-1,0,1,2].map(i=>lk([i*.17,.66-.04*Math.abs(i),.10],[i*.27,1.02-.09*Math.abs(i),.14-.05*Math.abs(i)],.15))),[-.85,.4,-.2,.85,1.2,.45],.036,N.fur)}};
