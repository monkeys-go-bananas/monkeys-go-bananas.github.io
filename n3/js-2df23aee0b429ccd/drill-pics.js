/* the pictures of the drill knockout in the new look: DRO orders them ahead (behind the explanation screen), DRN hands them to the game. L = the four outfits */
{const BOX=[-2.75,-1.05,2.75,5.5],AB=[-1,-.4,2.2,2.6],TILE=['far','deep','hw0','hw1','p0','p1','pe','g0','g1','ge','sidew'],
 ALL=['padb','padt','ring','ban','psp','psh','prf','rkt','w_pst','w_shot','w_snp','w_boom','w_lnch','w_clus','w_sling','w_mall'],V3N={"jungle":["3p0","3g0","3p1","3g1","3pe","3ge","3pt","3gt","3ps","3gs","3rl","3mv","3log"],"port":["3p0","3g0","3p1","3g1","3pe","3ge","3pt","3gt","3ps","3gs","3rl","3mv"],"ice":["3p0","3g0","3p1","3g1","3pe","3ge","3pt","3gt","3ps","3gs","3rl","3mv","3sl0","3sl1","3sl2"],"grav":["3p0","3g0","3p1","3g1","3pe","3ge","3pt","3gt","3ps","3gs","3rl","3rk"]},MAPS={jungle:['sky','mv','log','vin'],port:['sky','mv'],ice:['sky','mv','sl0','sl1','sl2'],grav:['sky0','rk']};let ST=null;
window.DRO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),W=Math.max(innerWidth,innerHeight),H=Math.min(innerWidth,innerHeight),S=Math.min(W/(sun?1300:1120),H/(sun?640:600))*1.38,K=17*S*D*1.08,E=MK.EVIL,o=ST={sun,mk:[],im:{all:{}},W:[]};
 const ld=(s,n)=>{const m=(o.im[s]=o.im[s]||{})[n]=new Image();PIC.set(m,'img/drill/'+s+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))};
 for(const n of ALL)ld('all',n);for(const s of sun?['grav','port','ice']:['jungle'])for(const n of[...TILE,...MAPS[s],...V3N[s]])ld(s,n);
 const SC={smile:.1,teeth:.20,lid:1.12,brow:.09,mis:[0,0,0,0]},R=[0,1,2,3,4,5,6,7],y=.95;
 /* the dance and the fall need the arms and come first: the others hide them */
 const cells=[...R.map(k=>['dance',k/8,.25,E]),['drill_fall',0,.7,SC],['drill_fall',.5,.7,SC],...R.map(k=>['drill_run',k/8,y,E]),['drill_stand',0,y,E],['drill_stand',.5,y,E],['drill_air',0,y,E],['drill_air',1,y,E],['drill_hit',0,.8,SC],['drill_hit',.5,.8,SC]];
 L.forEach((q,i)=>{q={...q,hand:'',hand2:''};const m=o.mk[i]={i};
  o.W.push(MK.prepSheet(q,{K,box:BOX,pit:window.V3===0?.05:.30,cols:6,cells}).then(v=>{m.b={im:v.o.pic,box:v.r.box||BOX,cols:6,rows:4,sh:v.r.pts}}));
  o.W.push(MK.prepSheet(q,{K,box:AB,pit:0,cols:2,cells:[['drill_near',0,Math.PI/2],['drill_far',0,Math.PI/2]]}).then(v=>{m.a={im:v.o.pic,box:v.r.box||AB,cols:2,rows:1,sh:v.r.pts}}))});
 return Promise.all(o.W)};
window.DRN=sun=>{if(!ST||ST.sun!==sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST}}
