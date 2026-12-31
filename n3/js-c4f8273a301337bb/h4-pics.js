/* the ready pictures of four mini-games in the new look: H4O(game,outfits,sun) orders them (behind the explanation screen), H4N(game,sun) hands them to the game, H4X forgets them. Without them, or without the kit (window.MK), the old drawing stays */
{let ST=null;const F={cats:{v:['bg','frame'],c:[]},match3:{v:['bg','frame','sign'],c:['fruit']},balloons:{v:['bg','wh'],c:['parts']},tower:{v:['bg','foot'],c:['parts']},ship:{v:['bg'],c:['parts','jokes']},draw:{v:['bg','rd','fr'],c:['parts']}},MKS={};
const load=u=>{const m=new Image();PIC.set(m,u);return m.decode().then(()=>m)};
/* the monkeys of a game: H4M.cats=(o,outfits,sharpness)=>[promises] */window.H4M=MKS;
window.H4O=(id,L,sun)=>{sun=!!sun;if(ST&&ST.id===id&&ST.sun===sun&&ST.ok)return ST.all;const o=ST={id,sun,ok:false,im:{},mk:{}},d='img/'+id+'/',f=F[id],D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1);
 return o.all=Promise.all([...f.v.map(n=>[n,d+(sun?'sun/':'day/')+n+'.webp']),...f.c.map(n=>[n,d+n+'.webp'])].map(([n,u])=>load(u).then(m=>{o.im[n]=m})).concat(MKS[id]&&window.MK&&L?MKS[id](o,L,D):[])).then(()=>{o.ok=true}).catch(e=>{o.bad=1;console.warn('new look:',e&&e.message)})};
window.H4N=(id,sun)=>{if(window.TRY&&TRY.old)return null;if(!ST||ST.id!==id||ST.sun!==!!sun)H4O(id,window.TRY&&TRY.L.length?TRY.L:null,sun);const t=performance.now();ST.all.then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST};
window.H4X=o=>{if(!o)return;o.ok=false;o.im={};o.mk={};if(ST===o)ST=null;window.MK&&MK.prepDrop&&MK.prepDrop()};
/* balloons: the shooter from behind, 11 directions from left to right */
const size=q=>((window.__SK||{})[(q||{}).kind]||{}).size||1;
MKS.balloons=(o,L)=>{const q={...L[0],gun:'shot'};for(const k of['hand','hand2','dyn'])delete q[k];const c=[];for(let i=0;i<11;i++){const a=(i/5-1)*1.35,e=.2+1.05*(1-Math.abs(a)/1.35);c.push(['idle',0,Math.PI-Math.asin(Math.max(-1,Math.min(1,Math.tan(a)*Math.tan(e)))),{el:e}])}
 return[MK.prepSheet(q,{K:36/Math.max(1,size(q)/1.1),box:[-3.1,-.3,3.1,6.2],pit:0,cols:6,cells:c}).then(v=>{o.mk.gun=v;o.mk.size=size(q)})]};
/* tower: the own head from the side (the ammunition) and, in the Sun version, the princess: standing, calling for help x 4, knocked over */
MKS.tower=(o,L)=>{const q={...L[0]},z=size(q),m=Math.min(1,z);for(const k of['hand','hand2','dyn'])delete q[k];
 const R=[MK.prepSheet(q,{K:27/m,box:[-1.9,.6,1.9,4.7].map(v=>v*m),pit:0,only:'head',cols:3,cells:[{},{teeth:.75,lid:1.25,brow:.14},{teeth:.5,lid:1.3,brow:.16}].map(f=>['idle',0,1.12,f])}).then(v=>{o.mk.head=v;o.mk.size=z})];
 if(o.sun)R.push(MK.prepSheet({col:{fur:'#7a4a24'},hat:'crown',shirt:'tower_gown',big:1,vol:1},{K:19,box:[-2.6,-.4,2.6,6.4],pit:0,cols:6,cells:[['idle',.3,-.25,{smile:.5}],...[0,.25,.5,.75].map(t=>['tower_help',t,-.25,{teeth:.6,brow:.1,lid:1.2}]),['tower_hurt',0,-.1,{teeth:.4,brow:.12,lid:.15}]]}).then(v=>{o.mk.pr=v}));return R};
/* ship: the own head behind the window, calm and frightened */
MKS.ship=(o,L,D=1.5)=>{const q={...L[0]},z=size(q),m=Math.min(1,z);for(const k of['hand','hand2','dyn'])delete q[k];return[MK.prepSheet(q,{K:22/m,box:[-1.9,.6,1.9,4.7].map(v=>v*m),pit:0,only:'head',cols:2,cells:[['idle',0,0,{smile:.4}],['idle',0,.1,{teeth:.6,lid:1.25,brow:.14}]]}).then(v=>{o.mk.head=v;o.mk.size=z}),/* the joke with the toilet, between two stages */MK.prepSheet({...q,hand:'ship_wc',hand2:'sw_grip'},{K:27*D,box:[-3.6,-.3,3.2,6.6],pit:0,cols:1,cells:[['ship_wc',0,.42,{smile:.35,lid:.8,brow:.08}]]}).then(v=>{o.mk.wc=v})]};
/* draw: the own monkey with a brush: nine directions, two of joy, one of a mistake */
MKS.draw=(o,L)=>{const q={...L[0],hand:'draw_brush'},z=size(q),c=[];for(const k of['hand2','dyn'])delete q[k];for(let i=0;i<9;i++)c.push(['draw_aim',i/8,0,{smile:.4,look:-.3}]);for(const t of[0,1])c.push(['draw_yes',t,0,{teeth:.8}]);c.push(['draw_no',0,0,{smile:-1,brow:.12}]);
 return[MK.prepSheet(q,{K:30/Math.max(1,z/1.08),box:[-3.9,-.3,3.3,6.9],pit:0,cols:6,cells:c}).then(v=>{o.mk.me=v;o.mk.size=z})]};
/* cats: the own head, once without eyes (the game paints the expression) and once frightened */
MKS.cats=(o,L)=>{const q={...L[0],eyes:null},z=((window.__SK||{})[(L[0]||{}).kind]||{}).size||1,B=[-1.85,.72,1.85,4.42].map(v=>v*Math.min(1,z));delete q.dyn;delete q.hand;delete q.hand2;if(q.neck&&((window.__KX||{}).ITEMS||[]).some(i=>i.id===q.neck&&i.face))q.neck=null;
 return[MK.prepSheet({...q,eyes:'cats_face'},{K:42/Math.min(1,z),box:B,pit:0,only:'head',cols:1,cells:[['idle',0,0,{smile:0,teeth:0,brow:0,lid:1,mis:[0,0,0,0]}]]}).then(v=>{o.mk.head=v.o.pic;o.mk.box=v.r.box}),MK.prepSheet({...L[0],dyn:0},{K:42/Math.min(1,z),box:B,pit:0,only:'head',cols:1,cells:[['idle',0,.12,{smile:0,teeth:.16,lid:1.15,brow:.09,mis:[0,0,0,0]}]]}).then(v=>{o.mk.bad=v.o.pic})]}}
