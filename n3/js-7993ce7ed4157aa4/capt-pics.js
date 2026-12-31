/* the pictures of the captain race in the new look: CPO orders them ahead (behind the explanation screen), CPN hands them to the game. L = the four outfits */
{const BOX=[-2.75,-1.05,2.75,5.5],BC=[-2.4,-1.05,4.2,5.5],PN=['tower','sky','wt','wav','far','post','wheel','sign','ball','gball','mark','ship','sail','pen','rk0','rk1','rk2','rk3','palm','isl','umb','hip','cas'];let ST=null;
window.CPO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),W=Math.max(innerWidth,innerHeight),H=Math.min(innerWidth,innerHeight),S=Math.min(H/440,W/700),K=17*S*D*1.08,E=MK.EVIL,o=ST={sun:!!sun,mk:[],im:{},W:[]};
 for(const n of sun?[...PN,'crate','mus','x0','x1']:PN){const m=o.im[n]=new Image();PIC.set(m,'img/capt/'+(sun?'sun':'day')+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))}
 const SC={smile:.1,teeth:.20,lid:1.12,brow:.09,mis:[0,0,0,0]},R=[0,1,2,3,4,5,6,7],y=.95;
 const cells=[...R.map(k=>['dance',k/8,.25,E]),...R.map(k=>['capt_run',k/8,y,E]),['capt_stand',0,y,E],['capt_stand',.5,y,E],['capt_air',0,y,E],['capt_air',1,y,E],['capt_hit',0,.8,SC],['capt_hit',.5,.8,SC],['capt_wheel',0,.12,E],['capt_wheel',.5,.12,E],['capt_wheel',1,.12,E]];
 L.forEach((q,i)=>{q={...q,hand:'',hand2:''};const m=o.mk[i]={i};
  o.W.push(MK.prepSheet(q,{K,box:BOX,pit:.05,cols:7,cells}).then(v=>{m.b={im:v.o.pic,box:v.r.box||BOX,cols:7,rows:4}}));
  o.W.push(MK.prepSheet(q,{K,box:BC,pit:.05,cols:2,cells:[['capt_sick',0,y,{...SC,smile:-.35}],['capt_sick',1,y,{...SC,smile:-.2,teeth:0}]]}).then(v=>{m.c={im:v.o.pic,box:v.r.box||BC,cols:2,rows:1}}))});
 return Promise.all(o.W)};
window.CPN=sun=>{if(!ST||ST.sun!==!!sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST}}
