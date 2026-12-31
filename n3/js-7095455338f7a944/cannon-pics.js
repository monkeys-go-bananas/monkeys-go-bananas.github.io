/* the pictures of the monkey cannon in the new look: CNO orders them ahead (behind the explanation screen), CNN hands them to the game. L[0] = my own outfit; the outfits of live friends (CNO.friends) get only the flying sheet */
{const BOX=[-3.1,-1.15,3.1,5.7],PN={day:['sky','far','wv0','wv1','wv2','rock','tree','carr','barrel','isl0','isl1','cl0','cl1','tw','tg','bl0','bl1','bl2','bl3','rb','rf','bird','wing','can','gli','buoy','pole','cloth','raft'],sun:['space','tp','bl4','anv','ast','jet']};let ST=null;
window.CNO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),K=16.5*1.4*D*1.1,E=MK.EVIL,o=ST={sun,mk:{},im:{},W:[]};
 for(const n of[...PN.day,...(sun?PN.sun:[])]){const m=o.im[n]=new Image();PIC.set(m,'img/cannon/'+(sun?'sun':'day')+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))}
 const BU={smile:-.05,teeth:.36,lid:.45,brow:.05},FA={smile:-.10,teeth:.05,lid:1.15,brow:.08,mis:[0,0,0,0]},BA={smile:.35,teeth:.06,lid:1.15,brow:.08,mis:[0,0,0,0]},SC={smile:.1,teeth:.20,lid:1.12,brow:.09,mis:[0,0,0,0]},R=[0,1,2,3,4,5,6,7];
 const b=[...R.map(k=>['cannon_walk',k/8,.85,E]),['cannon_dive',0,.8,E],['cannon_dive',1,.8,E],['cannon_peek',0,.35,E],['cannon_peek',.5,.1,E],['cannon_peek',1,.35,SC],...R.map(k=>['dance',k/8,.25,E])],a=[...[0,.25,.5,.75].map(t=>['cannon_fly',t,.75,E]),...[0,.5].map(t=>['cannon_burp',t,.7,BU]),...[.4,.7,1].map(t=>['cannon_fat',t,.6,FA]),...[.35,.7,1].map(t=>['cannon_ball',t,.45,BA])];
 const F=[[0,'b',b,7],[0,'a',a,6]];(CNO.friends||[]).forEach(i=>L[i]&&F.push([i,'a',a,6]));
 for(const[i,k,cells,cols]of F)o.W.push(MK.prepSheet({...L[i],hand:'',hand2:''},{K:i?K*.8:K,box:BOX,pit:.06,cols,cells}).then(v=>{(o.mk[i]=o.mk[i]||{})[k]={im:v.o.pic,box:v.r.box||BOX,cols,rows:Math.ceil(cells.length/cols)}}));
 return Promise.all(o.W)};
window.CNN=sun=>{if(!ST||ST.sun!==sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST}}
