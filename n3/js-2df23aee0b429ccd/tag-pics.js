/* the pictures of the monkey tag in the new look: TGO orders them ahead (behind the explanation screen), TGN hands them to the game. L = the four outfits */
{const BOX=[-2.75,-1.05,2.75,5.5],PN={day:['far','mid','m0','m1','m2','el','er','base','spring','top','glue','pepper','wall','gnd0','gnd1','hang0','hang1','3m0','3m1','3m2','3el','3er','3t0','3t1','3sd','3gnd0','3gt0','3gnd1','3gt1','3base','3top','3glue'],sun:['lift','gem','3lift','3gem']};let ST=null;
window.TGO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),W=Math.max(innerWidth,innerHeight),H=Math.min(innerWidth,innerHeight),S=Math.min(W/600,H/340),K=15*S*D*1.12,E=MK.EVIL,o=ST={sun,mk:[],im:{},W:[]};
 for(const n of[...PN.day,...(sun?PN.sun:[])]){const m=o.im[n]=new Image();PIC.set(m,'img/tag/'+(sun?'sun':'day')+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))}
 const SC={smile:.1,teeth:.20,lid:1.12,brow:.09,mis:[0,0,0,0]},DZ={lid:.55,smile:.1,teeth:.1,brow:.05},R=[0,1,2,3,4,5,6,7],y=1.0;
 const ch=[...R.map(k=>['tag_chase',k/8,y,E]),...[0,.5,1].map(t=>['tag_leap',t,y,E]),['tag_wait',.2,.75,E],['tag_dizzy',.1,.7,DZ],['tag_dizzy',.6,.7,DZ],...R.map(k=>['dance',k/8,.25,E])],
  ru=[...R.map(k=>['tag_flee',k/8,y,SC]),...[0,.5,1].map(t=>['tag_fly',t,y,SC]),['tag_wait',.2,.7,SC],['tag_dizzy',.1,.6,DZ],['tag_dizzy',.6,.6,DZ],...[0,.25,.5,.75].map(t=>['tag_fat',t,y,{...SC,teeth:.05}])];
 /* the first sheet of everybody comes first */
 L.forEach((q,i)=>{o.mk[i]={i}});for(const[k,cells,cols]of[['ch',ch,6],['ru',ru,6]])L.forEach((q,i)=>{const m=o.mk[i];o.W.push(MK.prepSheet(q,{K,box:BOX,pit:window.V3===0?.05:.30,cols,cells}).then(v=>{m[k]={im:v.o.pic,box:v.r.box||BOX,cols,rows:Math.ceil(cells.length/cols)}}))});
 return Promise.all(o.W)};
window.TGN=sun=>{if(!ST||ST.sun!==sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST}}
