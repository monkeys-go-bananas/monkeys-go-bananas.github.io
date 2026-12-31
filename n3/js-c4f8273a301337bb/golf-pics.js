/* the pictures of the mini-golf in the new look: GFO orders them ahead (behind the explanation screen), GFN hands them to the game. L[0] = my own outfit: only my monkey stands on this course */
{const BOX=[-2.9,-.95,2.9,5.5],PN={day:['ground','st0','st1','st2','cr0','cr1','gold','bh','bv','sand','plate','cup','pole','flag','ball','bump','turt0','turt1','ramp','flipr'],sun:['blade0','blade1','hub','pr','pd','pu','loA','loB','loC']};let ST=null;
window.GFO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),W=Math.max(innerWidth,innerHeight),H=Math.min(innerWidth,innerHeight),S=Math.min(W/960,H/540),K=11.5*S*D*1.15,E=MK.EVIL,o=ST={sun,mk:{},im:{},W:[]};
 for(const n of[...PN.day,...(sun?PN.sun:[])]){const m=o.im[n]=new Image();PIC.set(m,'img/golf/'+(sun?'sun':'day')+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))}
 const RG={smile:0,teeth:.25,lid:.7,brow:.25},CR={smile:-.12,teeth:.05,lid:.25,brow:-.2},y=.3,R=[0,1,2,3,4,5,6,7];
 const a=[...[0,.25,.5,.75,1].map(t=>['golf_aim',t,y,E]),...[0,.2,.4,.6,.8,1].map(t=>['golf_swing',t,y,E]),...R.map(k=>['golf_walk',k/8,.85,E]),...[0,.4,1].map(t=>['golf_rage',t,y,RG])],b=[...[0,.5].map(t=>['golf_cry',t,y,CR]),...R.map(k=>['dance',k/8,.25,E])];
 for(const[k,q,cells,cols]of[['a',{...L[0],hand:'gf_club',hand2:''},a,6],['b',{...L[0],hand:'',hand2:''},b,5]])o.W.push(MK.prepSheet(q,{K,box:BOX,pit:.10,cols,cells}).then(v=>{o.mk[k]={im:v.o.pic,box:v.r.box||BOX,cols,rows:Math.ceil(cells.length/cols)}}));
 return Promise.all(o.W)};
window.GFN=sun=>{if(!ST||ST.sun!==sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST}}
