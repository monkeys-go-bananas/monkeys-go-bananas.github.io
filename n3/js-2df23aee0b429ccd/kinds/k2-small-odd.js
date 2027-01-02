/* batch k2-small-odd: only this batch's thread writes here. Rules: ../../GUIDE.md . Kind = SK['id of the kind in the game']={...} */
import{T,put,G,ITEM}from'../monkey.js';import{sph,ell,cap,box,tor,U,SUB,INT,OFF,SHELL,MIR,TR,chain,smin,cl}from'../sdf.js';import{SK,HEADF,shadeSkin,lineSkin}from'../m16.js';
import{hatOn,masked,bearded,gone,onBody,tuft,noEars,tint,face,live,shine,lk,ruff,shag,UL}from'./k1-apes.js';
const sleeve=q=>(ITEM[q.shirt]||{}).sleeve,legs=q=>(ITEM[q.shirt]||{}).legs,openEyes=q=>!q.eyes||(ITEM[q.eyes]||{}).see;
/* bigger eyes: each on a bulge that wears the same living face, k times larger */
const bigEyes=(B,P,N,q,id,k)=>{if(!openEyes(q))return;for(const s of[-1,1]){const g=G(B.head,s*(.304+.03*k)*(1-k)+s*.02,.018*(k-1)+.02,-.60*(k-1)+.012+.07*(k-1));g.scale.set(k,k,k);const a=live(P(g,id+'E'+s,ell([s*.304,.0,.49],[.285,.300,.205]),[s*.304-.35,-.37,.22,s*.304+.35,.37,.78],.024,N.skin,{p:1,k:N.skin,i:N.iris,b:N.brow},{no:1}),B),Y=B.face.M.uniforms.uY.value.map(v=>v.clone());/* the brows and the mouth are drawn on the head alone */Y[1].z=-1;Y[2].w=5;a.M.uniforms.uY={value:Y}}};
/* one soft lock like a leaf: a root, m middle, b tip */
const leaf=(a,m,b,w)=>{const Q=t=>[0,1,2].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*m[i]+t*t*b[i]),p=[0,.30,.58,.82,1].map(Q),R=[.80,1,.80,.44,.09].map(v=>v*w),f=[0,1,2,3].map(i=>cap(p[i],p[i+1],R[i],R[i+1])),l=(x,y,z)=>{let d=f[0](x,y,z);for(let i=1;i<4;i++)d=smin(d,f[i](x,y,z),.03);return d},c=Q(.5);l.c=[...c,Math.max(...p.map((v,i)=>Math.hypot(v[0]-c[0],v[1]-c[1],v[2]-c[2])+R[i]))+.03];return l};
SK.liontail={fur:'#34323f',skin:'#cf8c60',iris:'#d08a1e',es:.6,hair:'none',tuft:1,own:1,extra(B,P,N,q){const h=hatOn(q);
 gone(B,'bk');noEars(B);const W='#eceef6';tuft(B,W);P(B.head,'liontailR'+(h?'h':''),UL(.05,ell([0,h?-.15:.02,h?-.31:-.34],[.90,h?.67:.88,h?.51:.52]),...ruff({n:17,R0:.72,R1:1.08,z0:-.06,z1:-.14,w:.165,dy:.05,cy:.02,hat:h}),...ruff({n:17,f:.03,t:1.03,R0:.72,R1:1.03,z0:-.38,z1:-.48,w:.165,dy:.05,cy:.02,hat:h})),[-1.4,-1.42,-1.0,1.4,h?.85:1.42,.40],.046,W);P(B.head,'liontailM'+(h?'h':''),UL(.04,...shag(h,1.17,.20)),[-1.6,-1.55,-1.25,1.6,h?.85:1.40,.45],.050,W);
 if(!bearded(q))P(B.head,'liontailC',MIR(UL(.03,lk([.60,-.10,.22],[.74,-.50,.30],.13),lk([.50,-.42,.28],[.56,-.80,.36],.12))),[-.95,-.95,.0,.95,.12,.6],.034,N.fur)
 /* the lion's tuft */
 const g=B.tail.children.find(n=>!n.isMesh);if(g){for(const m of[...g.children])g.remove(m);P(g,'liontailT',UL(.05,ell([0,-.10,0],[.155,.25,.155]),...[0,1,2,3,4].map(i=>{const a=i/5*6.2832+.3,x=Math.cos(a),z=Math.sin(a);return leaf([x*.05,.06,z*.05],[x*.25,-.22,z*.25],[x*.10+.05,-.50-.05*Math.sin(i*2),z*.10],.11)})),[-.5,-.80,-.5,.5,.32,.5],.028,W)}}};
SK.proboscis={fur:'#d9823f',skin:'#f8dfba',belly:'#f8dfba',iris:'#5a3a1a',es:.82,hair:'none',own:1,tail:1,extra(B,P,N,q){
 /* the nose */
 if(!masked(q)){const g=G(B.head,.02,-.12,.80);g.rotation.z=-.05;P(g,'proboscisN',UL(.10,chain([[0,.02,-.02],[0,-.02,.10],[0,-.10,.17],[0,-.19,.20]],t=>.080+.070*t),ell([0,-.225,.185],[.165,.16,.145])),[-.32,-.72,-.2,.32,.22,.62],.030,'#ee8f78',{g:.25,s:'#c96a58'})}
 if(!q.shirt)onBody(P(B.torso,'proboscisB',ell([0,.27,.30],[.44,.36,.36]),[-.6,-.2,-.1,.6,.72,.75],.040,N.belly,{s:shadeSkin(N.belly)}),N)}};
SK.gibbon={fur:'#46302a',skin:'#d9b9a2',belly:'#d9b9a2',iris:'#8a5a2a',es:.62,hair:'none',tail:0,own:1,extra(B,P,N,q){const h=hatOn(q);
 /* a white frame round the face and white gloves */
 P(B.head,'gibbonW'+(bearded(q)?'b':''),UL(.03,...(openEyes(q)?[MIR(chain([[.05,.40,.68],[.22,.475,.62],[.42,.46,.50],[.58,.33,.38]],t=>.075-.01*t))]:[]),MIR(UL(.03,lk([.64,.16,.30],[.80,-.06,.34],.12),lk([.65,-.08,.30],[.78,-.34,.36],.13),lk([.60,-.32,.32],[.68,-.60,.40],.13))),...(bearded(q)?[]:[MIR(lk([.44,-.60,.42],[.44,-.88,.50],.13)),lk([.16,-.70,.52],[.16,-.96,.58],.12),lk([-.16,-.70,.52],[-.16,-.96,.58],.12)])),[-1,-1.1,.05,1,.65,.85],.034,'#f6f1e8');
 if(!h)P(B.head,'gibbonT',UL(.05,...[-2,-1,0,1,2].map(i=>lk([i*.18,.60-.04*Math.abs(i),.04],[i*.30,1.0-.09*Math.abs(i),.0],.14))),[-.9,.35,-.35,.9,1.15,.3],.040,N.fur)}};
SK.douc={fur:'#9da0a8',skin:'#35333c',ear:'#f0a23a',belly:'#eceae6',iris:'#6b3a16',es:.5,hair:'none',own:1,tail:1,extra(B,P,N,q){
 /* golden face, white beard and forearms, dark red legs, black hands and feet, a white tail */
 face(B,'#f3a83c');tint(B.tail,'#f4f2ee');if(!legs(q))for(const s of[-1,1]){tint(B['leg'+s],'#a02a2c');tint(B['shin'+s],'#a02a2c')}
 if(!sleeve(q))for(const s of[-1,1])P(B['hand'+s],'doucA',UL(.03,cap([0,.20,0],[0,.02,0],.215,.235)),[-.34,-.3,-.34,.34,.48,.34],.034,'#f4f2ee');
 P(B.head,'doucW'+(bearded(q)?'b':''),UL(.035,MIR(UL(.035,lk([.66,.14,.14],[.96,.10,.12],.16),lk([.68,-.10,.16],[1.0,-.24,.16],.17),lk([.62,-.32,.20],[.88,-.58,.24],.17))),...(bearded(q)?[]:[MIR(lk([.44,-.56,.32],[.58,-.90,.40],.16)),MIR(lk([.18,-.68,.46],[.22,-1.02,.54],.15))])),[-1.15,-1.2,-.15,1.15,.40,.85],.038,'#f7f5f1');
 if(openEyes(q)&&!hatOn(q))P(B.head,'doucK',INT(.02,ell([0,.075,-.02],[.765,.775,.765]),(x,y,z)=>Math.abs(y-.53+.30*x*x)-.095*Math.min(1,z/.45)),[-.85,.05,-.05,.85,.75,.85],.034,'#4a4a54',{},{no:1})}};
SK.uakari={fur:'#c46a3a',skin:'#ea3b34',belly:'#ea3b34',iris:'#c9a13a',es:.5,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 gone(B,'bk');tint({children:[B.face]},N.skin);
 P(B.head,'uakariM'+(h?'h':''),UL(.03,ell([0,-.16,-.32],[.80,.62,.50]),...ruff({n:6,f:-.17,t:.045,R0:.66,R1:1.02,z0:.02,z1:-.04,w:.18,dy:.12,hat:h}),...ruff({n:6,f:.455,t:.67,R0:.66,R1:1.02,z0:.02,z1:-.04,w:.18,dy:.12,hat:h}),...ruff({n:12,f:.44,t:1.06,R0:.55,R1:.93,z0:-.40,z1:-.52,w:.19,dy:.13,hat:h}),...ruff({n:5,f:.60,t:.90,R0:.35,R1:.80,z0:-.55,z1:-.72,w:.19,dy:.14})),[-1.45,-1.55,-1.05,1.45,.75,.35],.046,N.fur);noEars(B)}};
SK.tamarin={fur:'#55515f',skin:'#4a4450',belly:'#77707f',iris:'#d9862a',es:.72,hair:'none',own:1,tail:1,extra(B,P,N,q){
 /* the emperor's moustache */
 if(!bearded(q)){const S=MIR(UL(.03,chain([[.05,-.285,.93],[.24,-.31,.90],[.46,-.42,.78],[.66,-.66,.66],[.78,-.98,.62],[.92,-1.14,.64]],t=>.095-.078*t*t),chain([[.10,-.31,.92],[.30,-.44,.86],[.46,-.70,.76],[.54,-1.02,.72]],t=>.085-.068*t)));P(B.head,'tamarinS',UL(.02,S,lk([0,-.68,.66],[.0,-1.0,.74],.10)),[-1.1,-1.3,.4,1.1,-.1,1.1],.030,'#fbfbff')}
 tint(B.tail,'#a85a32')}};
SK.marmoset={fur:'#9a8a78',skin:'#f0d6b4',belly:'#f0d6b4',iris:'#a86a1c',es:.55,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 /* white fans instead of ears, a white star on the forehead and a ringed tail */
 for(const s of[-1,1]){B['ear'+s].visible=false;const g=G(B.head,s*.70,.08,-.02);g.rotation.y=s*.35;P(g,'marmosetF'+(h?'h':'')+s,UL(.025,...[-2,-1,0,1,2,3].filter(i=>!h||i<2).map(i=>{const a=i*.40+.10;return lk([0,0,0],[s*Math.cos(a)*(.62-.02*i*i),Math.sin(a)*.62,-.10],.135,[0,.02,.03])})),s>0?[-.3,-.75,-.35,.85,.85,.3]:[-.85,-.75,-.35,.3,.85,.3],.034,'#ffffff')}
 if(!h&&openEyes(q))P(B.head,'marmosetS',UL(.03,lk([0,.44,.57],[0,.70,.40],.10,[0,.03,.03]),MIR(lk([.04,.46,.57],[.24,.66,.38],.08,[0,.03,.03]))),[-.42,.28,.3,.42,.85,.82],.026,'#ffffff');
 const D=[[.40,-.13],[.86,.0],[1.08,.42],[1.05,.88],[1.14,1.27]];P(B.tail,'marmosetR',UL(.001,...D.map(([x,y],i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(4,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l*.07,(b[1]-a[1])/l*.07];return cap([x-u[0],y-u[1],0],[x+u[0],y+u[1],0],.108+.007*i)})),[.1,-.4,-.25,1.4,1.5,.25],.032,'#4e443c')}};
SK.pygmy={fur:'#d19a48',skin:'#fbe3c2',belly:'#fbe3c2',iris:'#7a4a1a',es:.82,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 bigEyes(B,P,N,q,'pygmy',1.16);
 P(B.head,'pygmyM',UL(.05,MIR(UL(.05,lk([.64,-.10,.14],[.96,-.24,.10],.17),lk([.62,-.30,.18],[.90,-.56,.16],.17),lk([.48,-.52,.26],[.64,-.86,.28],.16)))),[-1.15,-1.05,-.2,1.15,.15,.6],.038,'#eab865');
 if(!h)P(B.head,'pygmyT',UL(.03,lk([0,.62,.32],[.02,1.04,.44],.14),MIR(UL(.03,lk([.18,.62,.26],[.30,1.0,.30],.13),lk([.36,.54,.14],[.58,.84,.14],.12)))),[-.8,.35,-.1,.8,1.2,.7],.036,'#eab865')}};
SK.tarsier={fur:'#a07a56',skin:'#f3cfa8',ear:'#f2a7a0',belly:'#f3dcc0',iris:'#f09a18',es:1.12,hair:'none',own:1,tuft:1,extra(B,P,N,q){bigEyes(B,P,N,q,'tarsier',1.44);tuft(B,'#6e5138')}};
SK.ayeaye={fur:'#4a4245',skin:'#c2ab92',ear:'#6a5a5e',belly:'#a8967f',iris:'#f5b818',es:1.42,hair:'none',own:1,tail:1,extra(B,P,N,q){const h=hatOn(q);
 bigEyes(B,P,N,q,'ayeaye',1.22);
 /* wild hair, and one very long thin finger */
 if(!h)P(B.head,'ayeayeT',UL(.03,...[-2,-1,0,1,2].map(i=>lk([i*.17,.62-.035*i*i,.06],[i*.29+.04*Math.sin(i*5),1.12-.06*i*i+.05*Math.sin(i*3),-.04+.08*Math.sin(i*2)],.15))),[-1.05,.15,-.25,1.05,1.3,.35],.036,'#6d6266');
 if(!q.gloves)for(const s of[-1,1])P(B['hand'+s].open,'ayeayeF'+s,chain([[s*.02,-.30,.05],[s*.03,-.42,.09],[s*.03,-.56,.04]],t=>.052-.030*t),[-.12,-.9,-.1,.12,-.18,.22],.022,'#8a7460')}};
SK.cyborg={fur:'#8f99a8',skin:'#aab4c2',ear:'#4a5160',belly:'#aab4c2',iris:'#ff2a22',brow:'#2a2f3a',es:.9,hair:'none',tail:0,own:1,extra(B,P,N,q){const h=hatOn(q),D='#3c4352',R='#ff3128',m=c=>({g:.75});
 gone(B,'ck','sk','bk');
 /* a smooth metal head instead of the furry one, straight cuffs */
 {const o=B.face,u=o.M.uniforms;B.head.remove(o,o.edge);B.face=P(B.head,'cyborgHd',HEADF,[-.86,-.86,-.86,.86,.95,.98],.032,N.fur,{p:1,k:N.skin,i:N.iris,b:N.brow,g:.7,Y:N.Y});B.face.M.uniforms.uE.value.copy(u.uE.value);B.face.M.uniforms.uQ.value.copy(u.uQ.value);/* one mouth only: the grille; the painted one shows when a beard or a moustache takes the grille's place */if(bearded(q))B.face.M.uniforms.uY.value[2].w=0}
 for(const s of[-1,1]){for(const n of[B['arm'+s],B['shin'+s]])for(const x of n.children)if(x.isMesh&&x.M){for(const e of[x.M,x.edge.material])if(e.uniforms.uP.value>3.5)e.uniforms.uE.value.y=0;}
  B['ear'+s].visible=false;const g=G(B.head,s*.76,-.02,-.10);g.rotation.z=-s*1.5708;P(g,'cyborgE',UL(.01,cap([0,-.05,0],[0,.14,0],.10),(x,y,z)=>Math.max(Math.hypot(x,z)-.30,Math.abs(y-.06)-.09)*.9-.02),[-.42,-.2,-.42,.42,.32,.42],.034,D,m());P(g,'cyborgF',tor([0,.175,0],.20,.042),[-.32,.08,-.32,.32,.27,.32],.026,R,{g:.6},{no:1})}
 const plain=!q.shirt;
 /* the grille over the mouth */
 if(!bearded(q)){const g=P(B.head,'cyborgG',box([0,-.44,.86],[.30,.135,.11],.06),[-.45,-.68,.65,.45,-.2,1.06],.030,D,m());const t=P(B.head,'cyborgT',UL(.001,...[-2,-1,0,1,2].map(i=>box([i*.105,-.44,.965],[.036,.085,.035],.02))),[-.34,-.6,.88,.34,-.28,1.06],.020,'#eef2f7',{g:.4},{no:1});B.lips3=[g,g.edge,t]}
 /* rivets and a seam on the skull, the antenna */
 if(!q.hat)P(B.head,'cyborgO',sph([0,1.42,0],.125),[-.2,1.22,-.2,.2,1.62,.2],.030,R,{g:.8});
 if(!h){if(!q.hat)P(B.head,'cyborgA',UL(.01,cap([0,.80,0],[0,1.36,0],.045),(x,y,z)=>Math.max(Math.hypot(x,z)-.16,Math.abs(y-.82)-.06)*.9-.02),[-.28,.68,-.28,.28,1.5,.28],.030,D,m());
  P(B.head,'cyborgV',UL(.001,...[-1,-.5,0,.5,1].map(i=>sph([Math.sin(i)*.70,.44,Math.cos(i)*.62],.040))),[-.75,.35,.2,.75,.55,.75],.022,D,m(),{no:1})}
 const Q=(_,...a)=>onBody(P(B.torso,...a),N);if(plain){Q('','cyborgP',UL(.02,box([0,.50,.44],[.27,.24,.10],.07)),[-.42,.15,.2,.42,.86,.66],.034,'#c3cad6',m());Q('','cyborgQ',TR(tor([0,0,0],.125,.034),[0,.50,.56],[1.5708,0,0]),[-.24,.26,.46,.24,.74,.66],.024,D,m(),{no:1});Q('','cyborgR',ell([0,.50,.55],[.10,.10,.075]),[-.18,.34,.42,.18,.66,.70],.024,R,{g:.8},{no:1});
  Q('','cyborgW',(x,y,z)=>{const r=Math.hypot(x/.655,(z-.01)/.565);return Math.max((r-1)*.5,Math.abs(y-.05)-.055)-.012},[-.78,-.08,-.70,.78,.20,.70],.036,D,m());
  if(!q.back)Q('','cyborgK',UL(.001,box([0,.50,-.42],[.24,.22,.10],.04)),[-.36,.18,-.64,.36,.82,-.2],.034,D,m()),Q('','cyborgL',UL(.001,...[-1,0,1].map(i=>box([0,.50+i*.12,-.525],[.16,.026,.02],.015))),[-.25,.3,-.62,.25,.7,-.45],.022,'#dfe5ee',{},{no:1})}
 if(!sleeve(q))for(const s of[-1,1])P(B['arm'+s],'cyborgJ',sph([0,.0,0],.215),[-.3,-.3,-.3,.3,.3,.3],.036,D,m());
 /* a tail of beads with a red lamp */
 {const g=G(B.hips,0,-.04,-.30);g.rotation.y=.42;B.tail=g;const p=[[.30,-.10],[.52,-.12],[.73,-.06],[.91,.09],[1.02,.29],[1.07,.51],[1.06,.73],[1.04,.95]];P(g,'cyborgU',UL(.012,cap([0,0,0],[.30,-.10,0],.07),...p.map(([x,y])=>sph([x,y,0],.115))),[-.2,-.35,-.2,1.3,1.15,.2],.034,D,m());P(g,'cyborgY',sph([1.06,1.16,0],.145),[.85,.95,-.22,1.28,1.38,.22],.032,R,{g:.8})}
 shine(B,.7)}};
/* eyes, mouth and character of each kind (user, 2026-12-30: a slightly different face for each, some scared, some serious). Rows as in FACE0 of m16.js. The orangutan's face was approved and stays; the kinds with bulging eyes (pygmy, tarsier, ayeaye) keep row 0 at 1,1,0,0 */
const FACES={
/* a joker */chimp:[[1.02,1.08,.004,0],[1,1,.95,-.05],[1.16,1.10,.01,1],[0,.02,1.25,0],[1,1,.3,.4]],
/* serious */gorilla:[[.84,.80,-.012,.10],[.84,1,1,.05],[.80,-.45,0,0],[.12,0,.5,.06],[0,0,1,1]],
/* naughty */baboon:[[.86,.92,-.030,.12],[.88,.95,1.1,.05],[.92,.9,0,3],[.05,0,1,0],[1.2,1.2,1,1]],
/* angry */mandrill:[[1.02,.86,.004,.26],[.92,.80,1.25,.13],[.95,-.45,.0,0],[.06,-.02,1.0,0],[0,0,2.2,1]],
/* tough */gelada:[[.94,.86,0,-.05],[.95,1,1.35,.05],[.95,.12,0,0],[.26,-.02,.5,.06],[1.3,1,1,.6]],
/* calm */snowmac:[[1,.90,0,-.10],[.98,1.05,.8,-.10],[.68,1.05,0,0],[.40,.01,1,.16],[.2,0,0,0]],
/* a show-off */golden:[[1.06,1.08,.006,.10],[1.10,.95,.9,.03],[1.06,1,0,4],[0,.02,1.1,0],[1,1.3,1,1]],
/* excited */goldsnub:[[1.04,1.12,.016,0],[1.14,1.12,.75,-.10],[.72,1.25,.02,1],[0,.05,1.4,0],[.2,.2,0,0]],
/* a shouter */howler:[[.90,.94,0,.05],[.88,.8,1.2,.10],[.90,.9,.04,1],[.08,.01,2.0,0],[.3,0,1.6,.8]],
/* sure of himself */liontail:[[1.04,.88,0,.20],[.96,.95,1.05,.02],[.84,1.1,0,0],[.16,0,.8,0],[1.2,1.4,1,1]],
/* bored */proboscis:[[.86,.88,-.022,-.16],[.92,1.05,.9,-.12],[1.10,.0,0,0],[.36,.01,1,.16],[.4,.2,0,0]],
/* surprised */gibbon:[[.92,1.14,0,0],[.92,.80,.75,-.08],[.40,-.35,-.01,1],[0,.055,1.25,0],[0,0,0,0]],
/* sly */douc:[[1.08,.84,.006,.24],[1.0,1.1,.65,-.03],[.62,1.1,0,0],[.14,.01,.9,.05],[1.6,1.6,1,1]],
/* crazy */uakari:[[.98,1.08,-.01,0],[.78,.55,1.05,.08],[1.12,.95,0,3],[0,.01,1.5,0],[1,1.8,.6,0]],
/* old and wise */tamarin:[[.94,.90,0,-.14],[.96,1,1.4,-.12],[.9,1,0,0],[.32,0,1,0],[.3,.4,0,0]],
/* worried */marmoset:[[1.02,1.10,.010,-.06],[1.06,.95,.7,-.20],[.52,-.55,0,0],[0,.05,1,.16],[0,0,0,0]],
/* sweet */pygmy:[[1,1,0,0],[1.14,1.18,.75,-.08],[.60,1.2,.0,1],[0,.12,1,0],[.2,.2,0,0]],
/* scared */tarsier:[[1,1,0,0],[.90,.50,.7,-.26],[.78,-.50,0,6],[0,.26,1,0],[0,0,0,0]],
/* a weirdo */ayeaye:[[1,1,0,0],[.92,.52,.9,.0],[1.10,.8,0,2],[0,.16,1.1,0],[1.6,1.6,.4,0]],
/* cold */cyborg:[[.98,.84,.0,.10],[1.05,.55,1,.06],[1,1,0,5],[.22,-.01,1,0],[0,0,1,1]]};
for(const[k,v]of Object.entries(FACES))SK[k].Y=v;
/* how far a long muzzle pushes a mouth that is a shape (poses/race-fun.js) */SK.baboon.mz=.30;SK.mandrill.mz=.30;
/* sizes of both batches (user, 2026-12-30: a little different, by kind). The whole monkey with all it wears is scaled from the feet; the proportions stay the same. The regular monkey = 1 */
/* build: bulk = [wide, deep] of the torso, arm = thickness of the arms */
const BUILD={gorilla:[1.27,1.12,2.0],orangutan:[1.29,1.42,1.25],proboscis:[1.12,1.24,1.05],snowmac:[1.12,1.14,1.08],cyborg:[1.06,1.04,1.05],mandrill:[1.07,1.03,1.20],gelada:[1.06,1.06,1.12],howler:[1.08,1.08,1.12],chimp:[1.0,1.0,1.14],baboon:[.96,.96,1.0],golden:[1.04,1.02,1.08],goldsnub:[1.02,1.04,1.0],uakari:[.98,1.0,.96],liontail:[1.0,1.0,1.04],douc:[.92,.92,.90],gibbon:[.90,.90,.84],tamarin:[.92,.92,.86],pygmy:[1.0,1.06,.92],marmoset:[.92,.94,.84],tarsier:[.92,.96,.80],ayeaye:[.86,.88,.76]};
for(const[k,[a,b,c]]of Object.entries(BUILD)){SK[k].bulk=[a,b];if(c)SK[k].arm=c}
const SIZE={gorilla:1.10,orangutan:1.18,cyborg:1.06,mandrill:1.05,proboscis:1.05,chimp:1.04,gelada:1.04,snowmac:1.04,howler:1.03,uakari:.98,douc:.96,gibbon:.96,ayeaye:.89,tamarin:.87,pygmy:.83,tarsier:.83,marmoset:.80};
for(const[k,v]of Object.entries(SIZE)){const f=SK[k].extra;SK[k].size=v;SK[k].extra=(B,...a)=>{f(B,...a);B.root.scale.setScalar(v)}}
