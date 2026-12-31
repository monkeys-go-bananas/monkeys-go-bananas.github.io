/* the pictures of the trading room: the hall, table, chairs and plants (img/troom, drawn by kit/w/props/troom.js) and the two monkeys in the new look.
   TRP.open(outfit of a, outfit of b, pixels of one room unit) gives T: T.ok = the hall is here, T.m[r] = {st,sit,wk,po} as they arrive. games/troom.js draws with them and keeps the old drawing for what is missing */
import'./prep.js';import{ITEM}from'./monkey.js';
const BX={"hall":[-8.1317,-9.9959,11.6673,2.9244],"plant":[-1,-0.45,1,1.75],"table":[-3.2,-1.7,3.2,2.5],"seat":[-0.95,-0.75,0.95,1.75],"backa":[-0.95,-0.75,0.95,1.75],"backb":[-0.95,-0.75,0.95,1.75]},IM={};let got=null,nth=0;
const load=()=>got||(got=Promise.all(Object.keys(BX).filter(k=>!IM[k]).map(async k=>{const m=new Image();PIC.set(m,'img/troom/'+k+'.webp?v=fc22b9a5');await m.decode();IM[k]=m})).catch(e=>{got=null;throw e}));
const D=Array.from({length:8},(_,i)=>i*Math.PI/4),N=6,BOX=[-2.5,-1.5,2.5,5.6],PIT=.42;
window.TRP={BX,IM,open(ea,eb,px){nth++;const T={ok:0,m:{a:{},b:{}},S:.52,N,BX,IM,/* the hall is asked for again only if the window's size changes */free(){IM.hall=null;got=null},need(){if(!T.w)T.w=load().then(()=>{T.w=0},()=>{T.w=0})},close(){T.off=1;IM.hall=null;got=null;for(const m of Object.values(T.m))for(const h of Object.values(m))h.im.close&&h.im.close();T.m={a:{},b:{}};T.ok=0}};load().then(()=>{T.ok=1},()=>{});const K=Math.max(24,Math.min(52,px*T.S*1.05)),h0=globalThis.HQ;globalThis.HQ=2;
 const Q=[['a',ea],['b',eb]].map(([r,e])=>{const q=FULL.dress(e);for(const s of['hand','hand2'])if(e&&e[s]&&ITEM[e[s]])q[s]=e[s];delete q.dyn;return[r,q]}),put=(r,k,q,o)=>MK.prepSheet(q,{...o,nth:nth}).then(v=>{if(T.off){v.o.pic.close&&v.o.pic.close();return}T.m[r][k]={im:v.o.pic,box:v.r.box||o.box,cols:o.cols,rows:Math.ceil(o.cells.length/o.cols)}},e=>console.warn('room',e));
 /* first one picture of each monkey, for the frames on the wall and to stand there while the others are made */
 for(const[r,q]of Q)put(r,'po',q,{K,box:[-2.3,-.35,2.3,5.5],pit:.06,cols:1,cells:[['idle',0,r==='a'?-.22:.22,{still:1,smile:.8,teeth:.2}]]});
 for(const[r,q]of Q)put(r,'st',q,{K,box:BOX,pit:PIT,cols:4,cells:D.map(y=>['idle',0,y,{still:1,smile:.6}])});
 for(const[r,q]of Q){put(r,'sit',q,{K,box:BOX,pit:PIT,cols:1,cells:[['tr_sit',0,r==='a'?-Math.PI*.75:Math.PI/4,{smile:.6}]]})}
 for(const[r,q]of Q)put(r,'wk',q,{K,box:BOX,pit:PIT,cols:8,cells:D.flatMap(y=>Array.from({length:N},(_,i)=>['tr_walk',i/N,y,{smile:.4}]))});
 globalThis.HQ=h0;return T},
/* cell i of a sheet with the monkey's feet at x,y; s = pixels of one unit */
cell(c,h,i,x,y,s,sy=1){const w=h.im.width/h.cols,g=h.im.height/h.rows,B=h.box,W=(B[2]-B[0])*s,H=(B[3]-B[1])*s;c.drawImage(h.im,i%h.cols*w,(i/h.cols|0)*g,w,g,x+B[0]*s,y-B[3]*s*sy,W,H*sy)},
/* a thing of the room; A = pixels of one room unit */
thing(c,k,x,y,A){const b=BX[k],s=A*Math.SQRT2;c.drawImage(IM[k],x+b[0]*s,y-b[3]*s,(b[2]-b[0])*s,(b[3]-b[1])*s)}};
