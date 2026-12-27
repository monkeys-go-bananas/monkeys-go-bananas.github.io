/* mini-game "drill" (קרב מקדחים, user 2026-12-16). Own file per the split rule. Shared core names come from window.__KX.
   User spec: side view 2D arena, floors bottom->top 1,2,3,2,1 platforms, long map. 0 damage: hits only knock back, ring-out = kill.
   Gun game: each ring-out moves the shooter to the next weapon; ring-out with the last weapon wins (5 normal, 8 sun).
   Respawn keeps the weapon, falls from above to the bottom floor (steer, no shooting), 0.5 s shield after landing.
   Pickups: speed banana, shield 5 s. Sun: 3 maps (gravity flip, portals, ice), 8 weapons, bigger map.
   Controls (user): left joystick moves like tag, right joystick = weapon. Numbers, looks of details and bots are mine. */
(()=>{const __K=window.__KX;const {state,SFX,FX,sec,PLAYERS,shade,shuffle,pinfo}=__K;const rotImg=window.MINI?MINI.rot:window.rotImg;/* small monkeys are simple (games/mini.js) */
window.__GP['drill']=function(c){
 const A=c.arena,SUN=!!c.sun,rnd=(a,b)=>a+Math.random()*(b-a),PI=Math.PI;
 /* LIVE (user 2026-12-16: in a party everyone must play the SAME game). Each phone runs its own monkey, the host runs the bots and the pickups.
    Whoever owns the monkey that gets hit decides the hit, and whoever owns the monkey that falls off tells everyone who gets the credit. */
 const LV=c.room&&c.room.msg?c.room:null,gs=i=>LV?LV.seat(i):i,own=e=>!LV||e.pi===0||(!LV.real(e.pi)&&LV.host),netP=e=>!!LV&&!own(e);
 let SR=Math.random;if(LV){let a=((((__K.M&&__K.M.room&&__K.M.room.seed)||777)^(((__K.M&&__K.M.k)||0)+5)*2654435761))>>>0;SR=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
 const srnd=(a,b)=>a+SR()*(b-a);
 /* ---------- weapons (order = gun game levels) ---------- */
 const WP={
  pst:{nm:'אקדח בננה',mag:3,rl:1.2,gap:.28,sp:950,rng:430,kb:400/* user 2026-12-20: a bit farther (was 330) */,pel:1,spr:0,pref:240},
  shot:{nm:'שוטגאן קליפות',mag:2,rl:1.5,gap:.42,sp:820,rng:200,kb:165,pel:6,spr:.34,pref:90},
  snp:{nm:'סנייפר בננה',mag:1,rl:1.7,gap:.2,sp:2300,rng:2600,kb:1050,pel:1,spr:0,pref:480},
  boom:{nm:'בומרנג זהב',mag:1,rl:0,gap:.2,sp:780,rng:0,kb:560,pel:1,spr:0,pref:230},
  lnch:{nm:'משגר בננות',mag:1,rl:1.4,gap:.2,sp:720,rng:0,kb:820,pel:1,spr:0,pref:300,arc:.85,splash:100},
  clus:{nm:'רובה אשכולות',mag:24,rl:1.6,gap:.085,sp:1100,rng:650,kb:100,pel:1,spr:.06,pref:300,auto:1},
  sling:{nm:'רוגטקת בננה',mag:1,rl:.45,gap:.1,sp:450,rng:0,kb:170,pel:1,spr:0,pref:300,chg:1},
  mall:{nm:'פטיש צפצוף ענק',mag:1,rl:0,gap:.95,sp:0,rng:0,kb:1150,pel:1,spr:0,pref:28,mel:1}};
 const ORD=SUN?['pst','shot','snp','boom','lnch','clus','sling','mall']:['pst','shot','snp','boom','lnch'],NW=ORD.length;
 /* ---------- map ---------- */
 const MAPS=SUN?[{k:'grav',nm:'מפת הגרביטציה'},{k:'port',nm:'מפת הפורטלים'},{k:'ice',nm:'מפת הקרח'}]:[{k:'jungle',nm:'קניון הג׳ונגל'}];
 const MP=MAPS[window.__drillMap!=null?window.__drillMap:Math.floor(SR()*MAPS.length)],MK=MP.k;
 const WW=SUN?2100:1600,FH=SUN?128:120,NF=5,KOX=SUN?330:280,TOPK=1250,LIM=SUN?210:150;
 const LAY=SUN?[[[300,1800]],[[250,900],[1200,1850]],[[320,700],[860,1240],[1400,1780]],[[380,1000],[1100,1720]],[[620,1480]]]
  :[[[250,1350]],[[200,700],[900,1400]],[[280,560],[680,920],[1040,1320]],[[330,780],[820,1270]],[[450,1150]]];
 const F=LAY.map((r,i)=>r.map(([a,b])=>({x0:a,x1:b,lv:i})));
 const pads=SUN?[{lv:0,x:420},{lv:0,x:1680},{lv:2,x:1050}]:[{lv:0,x:330},{lv:0,x:1270},{lv:2,x:800}];pads.forEach((p,i)=>{p.b=0;p.c=['#c86bff','#3ac8ff','#3ad86b'][i%3]});
 const ladders=SUN?[[0,560],[1,1700],[2,520],[2,1600],[3,900],[3,1300]]:[[0,440],[1,1150],[2,420],[2,1200],[3,600],[3,1000]];
 const portals=MK==='port'?[{a:{x:WW*.3,h:FH*3.55},b:{x:WW*.7,h:FH*3.55},c:['#3a9bff','#ff8a1f']}]:[];/* user 2026-12-16: only 2 portals (one pair) */
 /* gravity map: low / heavy, changes every 15-20 s with a 3 s warning (user) */
 const GRV=[{nm:'כבידה רגילה 🌍',g:1,sky:['#7fd0ff','#d9f6ff'],hill:'#8fd19a'},{nm:'כבידה נמוכה 🌙',g:.45,sky:['#05060f','#2a2d40'],hill:'#8a8d99'},{nm:'כבידה כבדה ☀️',g:1.65,sky:['#ff8a1f','#ffe07a'],hill:'#d2541f'}];
 let gi=0,gNext=MK==='grav'?srnd(15,20):1e9,gWarn=0,gBan=0;const gm=()=>MK==='grav'?GRV[gi].g:1;
 const ICE=MK==='ice';
 const KBM=window.__drillKB||1.5,G0=1900,JV=800,MAXV=300,PADV=Math.sqrt(2*G0*(2.7*FH));
 A.style.background='#1d3b2a';A.style.direction='ltr';
 A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
 const PH=matchMedia('(pointer:coarse)').matches;const cv=A.firstChild,X0=cv.getContext('2d'),dpr=Math.min(window.LITE?1.25:(PH&&window.__drillDpr)||1.75,devicePixelRatio||1);let x=X0,SG=null;const FPS=window.__drillFps!=null?window.__drillFps:PH?30:0;/* user 2026-12-16: 30 frames a second on phones to save battery */const GLOW=!window.LITE&&!window.__drillNoGlow;let lastD=0;let W=0,H=0,S=1,VWW=0,VWH=0;
 const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);/* fix 2026-12-16: same rounding as the resize check, or the canvas was rebuilt every frame (battery + stutter) */x.setTransform(dpr,0,0,dpr,0,0);S=(Math.min(W/(SUN?1300:1120),H/(SUN?640:600))||1)*(window.__drillZoom||1)*(PH?1.38:1.2);VWW=W/S;VWH=H/S};fit();
  const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
 const segAt=(lv,px,pad=6)=>{const row=F[lv];if(!row)return null;for(const q of row)if(px>=q.x0-pad&&px<=q.x1+pad)return q;return null};
 const lvOf=e=>Math.max(0,Math.min(NF-1,Math.round(e.h/FH)));
 /* ---------- players ---------- */
 const CL=c.cols||PLAYERS.map(q=>q.color),NAMES=PLAYERS.map(q=>q.name);
 const START=[[F[0][0].x0+150,0,1],[F[0][0].x1-150,0,-1],[F[1][0].x0+90,FH,1],[F[1][1].x1-90,FH,-1]];
 const P=[0,1,2,3].map(i=>({eq:(typeof pinfo==='function'?pinfo(i).eq:null)||{},pi:i,x:START[gs(i)&3][0],h:START[gs(i)&3][1],vx:0,vh:0,on:null,face:START[gs(i)&3][2],col:CL[i],jh:false,
  lv:0,k:0,ammo:0,rl:0,cd:0,aim:START[gs(i)&3][2]>0?0:PI,chg:0,hold:false,sp:0,sh:0,spawnSh:0,kb:0,dead:0,fall:false,last:null,pc:0,swing:0,boom:null,ai:{t:0,gl:0,gx:0,ft:rnd(.4,1)},sq:0}));
 P.forEach(e=>{e.on=segAt(lvOf(e),e.x);e.ammo=WP[ORD[0]].mag});
 const W_=e=>WP[ORD[Math.min(NW-1,e.lv)]],WK=e=>ORD[Math.min(NW-1,e.lv)];
 let phase='cd',pt=0,T=0,left=LIM,ended=false,winner=null,last=performance.now(),camX=0,camH=0,keys={},btn={l:0,r:0,j:0,d:0},shots=[],fx=[],pick=[],pickT=3;
 window.__drill={P,F,shots,get pick(){return pick},get win(){return winner?gs(winner.pi):null},get ended(){return ended},LV:!!LV,gs,get gi(){return gi},get phase(){return phase},MK,FH,setG:(g,w)=>{gi=g;gNext=w?3.5:20},fire:(i,a,ch)=>{P[i].cd=0;P[i].rl=0;P[i].ammo=9;P[i].aim=a;return fire(P[i],a,ch)}};
 /* ---------- input ---------- */
 let mouse={x:0,y:0,on:false},fireHeld=false,fireRel=false,aimSt=null;
 const kd=e=>{if(!c.alive()){off();return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS'].includes(e.code)){e.preventDefault();if(e.code==='Space'&&!keys.Space)fireHeld=true;keys[e.code]=true}};
 const ku=e=>{keys[e.code]=false;if(e.code==='Space'){if(fireHeld)fireRel=true;fireHeld=false}};
 const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};addEventListener('keydown',kd);addEventListener('keyup',ku);
 if(!PH){cv.addEventListener('pointermove',e=>{const r=A.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.on=true});
  cv.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();const r=A.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.on=true;fireHeld=true});
  addEventListener('pointerup',e=>{if(fireHeld){fireRel=true;fireHeld=false}});cv.addEventListener('contextmenu',e=>e.preventDefault())}
 /* phone (user): left half = movement stick like tag (drag left/right run, up jump, down drop); right half = weapon stick (drag to aim, release fires; held = auto fire / slingshot pull) */
 if(PH){const JR=46;const mk=(l)=>{const b=document.createElement('div'),kn=document.createElement('div');b.style.cssText='position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:#ffffff26;border:2px solid #ffffff70;pointer-events:none;z-index:5';
   kn.style.cssText='position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:'+(l?'#ffffffcc':'#ffd23fdd');b.appendChild(kn);A.appendChild(b);return{b,kn}};
  const L=mk(1),R=mk(0);let LS=null,RS=null;
  const homeL=()=>{L.b.style.left='84px';L.b.style.top=(A.clientHeight-84)+'px';L.b.style.opacity='.55';L.kn.style.transform='';btn.l=btn.r=btn.j=btn.d=0};
  const homeR=()=>{R.b.style.left=(A.clientWidth-84)+'px';R.b.style.top=(A.clientHeight-84)+'px';R.b.style.opacity='.55';R.kn.style.transform=''};homeL();homeR();
  A.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;e.preventDefault();const r=A.getBoundingClientRect(),px=e.clientX-r.left,py=Math.max(70,e.clientY-r.top);try{A.setPointerCapture(e.pointerId)}catch(_){}
   if(px<A.clientWidth/2){if(LS)return;LS={id:e.pointerId,ox:px,oy:py,dx:0,dy:0};L.b.style.left=px+'px';L.b.style.top=py+'px';L.b.style.opacity='1'}
   else{if(RS)return;RS={id:e.pointerId,ox:px,oy:py,dx:0,dy:0,mv:0};R.b.style.left=px+'px';R.b.style.top=py+'px';R.b.style.opacity='1';fireHeld=true;aimSt=RS}});
  A.addEventListener('pointermove',e=>{const r=A.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
   for(const [S_,J] of [[LS,L],[RS,R]]){if(!S_||S_.id!==e.pointerId)continue;let dx=px-S_.ox,dy=py-S_.oy;const ln=Math.hypot(dx,dy);if(ln>JR){dx*=JR/ln;dy*=JR/ln;S_.ox=px-dx;S_.oy=py-dy;J.b.style.left=S_.ox+'px';J.b.style.top=S_.oy+'px'}
    S_.dx=dx/JR;S_.dy=dy/JR;J.kn.style.transform=`translate(${dx}px,${dy}px)`;if(S_===LS){btn.r=S_.dx>.35?1:0;btn.l=S_.dx<-.35?1:0;btn.j=S_.dy<-.5?1:0;btn.d=S_.dy>.55?1:0}else if(Math.hypot(S_.dx,S_.dy)>.3)S_.mv=1}});
  const up=e=>{if(LS&&LS.id===e.pointerId){LS=null;homeL()}if(RS&&RS.id===e.pointerId){RS=null;homeR();if(fireHeld){fireRel=true;fireHeld=false}}};
  A.addEventListener('pointerup',up);A.addEventListener('pointercancel',up);A.addEventListener('lostpointercapture',up)}
 const myInput=()=>({l:keys.ArrowLeft||keys.KeyA||btn.l,r:keys.ArrowRight||keys.KeyD||btn.r,j:keys.ArrowUp||keys.KeyW||btn.j,d:keys.ArrowDown||keys.KeyS||btn.d});
 const handH=e=>e.h+26;
 const myAim=e=>{if(PH){if(aimSt&&Math.hypot(aimSt.dx,aimSt.dy)>.3)return Math.atan2(-aimSt.dy,aimSt.dx);return e.face>0?0:PI}
  if(!mouse.on)return e.face>0?0:PI;const wx=mouse.x/S+camX,wh=camH+(H-mouse.y)/S;return Math.atan2(wh-handH(e),wx-e.x)};
 /* ---------- shooting ---------- */
 const canShoot=e=>!e.dead&&!e.fall&&phase==='play';
 /* boomerang flight step, shared by the real throw and the aim line: curves upward in a loop (sd = side), then homes back to the thrower */
 const boomStep=(b,hx,hh,dt)=>{b.t+=dt;const tx=hx-b.x,th=hh-b.h,d=Math.hypot(tx,th)||1,v=Math.max(500,Math.hypot(b.vx,b.vh));let q=Math.atan2(b.vh,b.vx);
  q+=b.sd*1.5*dt;if(b.t>.38){let df=Math.atan2(th,tx)-q;df=Math.atan2(Math.sin(df),Math.cos(df));q+=Math.max(-4.6*dt,Math.min(4.6*dt,df))}
  b.vx=Math.cos(q)*v;b.vh=Math.sin(q)*v;b.x+=b.vx*dt;b.h+=b.vh*dt;return{d,tx,th}};
 const boomSd=(e,a)=>Math.abs(Math.cos(a))<.05?(e.face||1):Math.cos(a)>=0?1:-1;
 /* banana launcher clock aim (user 2026-12-16): the stick works like clock hands. From straight up toward the aimed side:
    first quarter = lands 2 floors up, second = 1 up, third = same floor, last (pointing down) = 1 floor down.
    Inside each quarter, closer to sideways = farther along the floor. The shot always flies in a high arc. */
 const LQ=PI/4,LD0=80,LD1=330;
 const lnchT=(e,a)=>{let sd=Math.cos(a)>=0?1:-1;if(Math.abs(Math.cos(a))<.03)sd=e.face||1;const c=PI/2-Math.atan2(Math.sin(a),Math.abs(Math.cos(a)));
  const b=Math.min(3,Math.floor(c/LQ)),f=Math.min(1,c/LQ-b),L0=Math.max(0,Math.min(NF-1,Math.round(e.h/FH))),L=Math.max(0,Math.min(NF-1,L0+[2,1,0,-1][b]));
  const d=LD0+(b<2?f:1-f)*LD1;let tx=e.x+sd*d;/* aim help (mine): land on the closest plank of that floor, not in a gap */if(!segAt(L,tx,0)){let bx=tx,bd=1e9;for(const q of F[L]||[]){const cx=Math.max(q.x0+18,Math.min(q.x1-18,tx)),dd=Math.abs(cx-tx);if(dd<bd){bd=dd;bx=cx}}tx=bx}return{L,tx,th:L*FH,sd:tx>=e.x?1:-1}};
 const lnchV=(e,a)=>{const t=lnchT(e,a),g=G0*gm()*WP.lnch.arc,hx=e.x+t.sd*20,hh=handH(e),Hm=Math.max(hh,t.th)+(t.th>e.h+1?95:58),vh=Math.sqrt(2*g*(Hm-hh)),tt=vh/g+Math.sqrt(2*(Hm-t.th)/g);
  return{x:hx,h:hh,vx:(t.tx-hx)/tt,vh,L:t.L}};
 const lnchAimFor=(e,tg)=>{const dx=tg.x-e.x,sd=dx>=0?1:-1,dL=Math.max(-1,Math.min(2,Math.round(tg.h/FH)-Math.round(e.h/FH))),b=[3,2,1,0][dL+1];
  let q=Math.max(0,Math.min(1,(Math.abs(dx)-LD0)/LD1));const f=b<2?q:1-q,c=(b+Math.max(.02,Math.min(.98,f)))*LQ;return Math.atan2(Math.cos(c),sd*Math.sin(c))};
 /* spray pickup (user 2026-12-16): 7 s of very fast fire with no reload. Gaps are mine: pistol = spray, shotgun close to spray,
    sniper about a normal shotgun, boomerangs fly together, launcher many at once, cluster nonstop, slingshot loads fast, mallet fast swings */
 const RFG={pst:.07,shot:.15,snp:.35,boom:.22,lnch:.2,clus:.06,sling:.15,mall:.3},BX=[];
 const rfEnd=(e,k,w)=>{if(e.rf>0){e.cd=RFG[k];return true}return false};
 /* the mallet's swing (user 2026-12-22: hit exactly when and where the picture shows): 0-12% pull back, 12-32% slam, then hold and return. ext = how far the arm reaches out */
 const malPose=e=>{const u=e.swing>0?1-e.swing/(e.sd||.34):-1,q=(a,b)=>{const v=Math.max(0,Math.min(1,(u-a)/(b-a)));return v*v*(3-2*v)};if(u<0)return{r:-1.2,ext:10,z:1.2,u,f:e.face};
  const up=q(0,.12),dn=q(.12,.32),bk=q(.6,1);return{r:-1.2-.4*up+2.35*dn-1.95*bk,ext:10+22*dn*(1-bk),z:1.2+.22*dn*(1-bk),u,f:e.sf||e.face,dn,bk}};
 const malStep=e=>{if(!e.sHit||e.sEnd)return;const u=e.swing>0?1-e.swing/e.sd:1;if(u<.22)return;if(!e.dead&&!e.fall&&!ended)for(const t of P){if(t===e||t.dead||t.fall||e.sHit.has(t))continue;const dx=t.x-e.x;if(Math.abs(t.h-e.h)<52&&dx*e.sf>-8&&Math.abs(dx)<70){e.sHit.add(t);knock(t,e,e.sf*.86,.5,WP.mall.kb,'SQUEAK!');SFX.pop&&SFX.pop();if(SFX.honk)SFX.honk()}}
  if(u>=.45)e.sEnd=true};
 /* the sniper's light trail stays a moment, also when the target is close */
 let trc=[];
 const fire0=(e,a,ch)=>{const k=WK(e),w=WP[k];if(!canShoot(e)||e.cd>0||e.rl>0)return false;
  if(k==='boom'){if(e.boom&&!(e.rf>0))return false;const hx=e.x+Math.cos(a)*18,hh=handH(e)+Math.sin(a)*18;const nb={x:hx,h:hh,vx:Math.cos(a)*w.sp,vh:Math.sin(a)*w.sp,t:0,sd:boomSd(e,a),leg:0,hit:new Set(),o:e,spin:0};if(e.boom)BX.push(nb);else e.boom=nb;SFX.whoosh&&SFX.whoosh();if(!rfEnd(e,k,w))e.cd=w.gap;return true}
  if(k==='mall'){e.sd=e.rf>0?.24:.34;e.swing=Math.max(.02,e.sd-(e.nd||0));e.sf=e.face=Math.cos(a)<0?-1:1;e.sHit=new Set();e.sEnd=false;e.swAt=T;if(!rfEnd(e,k,w))e.cd=w.gap;if(e.pi===0||Math.abs(e.x-P[0].x)<700)SFX.whoosh&&SFX.whoosh();return true}
  if(k==='lnch'){const v=lnchV(e,a);shots.push({k,x:v.x,h:v.h,vx:v.vx,vh:v.vh,g:w.arc,kb:w.kb,o:e,d:0,rng:4000,pc:0,life:4,tl:v.L});if(!rfEnd(e,k,w)){e.ammo--;e.cd=w.gap;if(e.ammo<=0){e.rl=w.rl;e.ammo=0}}
   e.vx-=Math.sign(v.vx)*90;if(e.pi===0||Math.abs(e.x-P[0].x)<700)gunS(k);return true}
  const hx=e.x+Math.cos(a)*30,hh=handH(e)+Math.sin(a)*30;let sp=w.sp,g=0,kb=w.kb;
  if(k==='lnch')g=w.arc;
  if(k==='sling'){const q=Math.min(1,ch||0);sp=450+950*q;g=.95-.9*q;kb=170+760*q}
  for(let n=0;n<w.pel;n++){const aa=a+(w.pel>1?(n/(w.pel-1)-.5)*w.spr*2+rnd(-.04,.04):rnd(-w.spr,w.spr));shots.push({k,x:hx,h:hh,vx:Math.cos(aa)*sp*rnd(.94,1.06),vh:Math.sin(aa)*sp,g,kb,o:e,d:0,rng:w.rng||4000,pc:0,life:4});if(k==='snp'){const q=shots[shots.length-1];q.vx=Math.cos(a)*sp;q.vh=Math.sin(a)*sp;q.tr={x:hx,h:hh,x1:hx,h1:hh,l:.28};q.x0=e.x;q.h0=handH(e);trc.push(q.tr)}}
  if(!rfEnd(e,k,w)){e.ammo--;e.cd=w.gap;if(e.ammo<=0){e.rl=w.rl;e.ammo=0}}
  e.vx-=Math.cos(a)*(e.rf>0?.35:1)*(k==='snp'?140:k==='shot'?110:k==='lnch'?90:20);/* recoil (mine) */
  if(e.pi===0||Math.abs(e.x-P[0].x)<700)gunS(k);
  fx.push({flash:1,x:hx,h:hh,a,life:.08});return true};
 /* the same random spread on every phone */const seeded=(sd,fn)=>{const m0=Math.random;let q=sd>>>0;Math.random=()=>{q=q+0x6D2B79F5|0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=m0}};
 const fire=(e,a,ch)=>{const sd=Math.floor(Math.random()*1e9),x0=e.x,h0=e.h,rf0=e.rf>0?1:0,lv0=e.lv,ok=LV&&own(e)?seeded(sd,()=>fire0(e,a,ch)):fire0(e,a,ch);if(ok&&LV&&own(e))LV.msg('f',{sd,s:gs(e.pi),a:+a.toFixed(3),ch:ch?+(+ch).toFixed(2):0,x:Math.round(x0),h:Math.round(h0),lv:lv0,rf:rf0});return ok};
 const fireNet=(d,ago)=>{const e=P[LV.loc(d.s)];if(!e||own(e))return;const px=e.x,ph0=e.h,pv=e.vx,b0=e.boom,nb=BX.length,old=shots.splice(0);e.nd=Math.min(.2,ago);e.x=d.x;e.h=d.h;e.lv=d.lv|0;const sv=[e.cd,e.rl,e.ammo,e.dead,e.fall,e.rf];e.cd=0;e.rl=0;e.ammo=9;e.dead=0;e.fall=false;e.rf=d.rf?Math.max(e.rf||0,.2):0;const ph=phase;phase='play';try{seeded(d.sd|0,()=>fire0(e,d.a,d.ch));/* user 2026-12-22: it was fired a moment ago, bring it to the present */for(let q=Math.min(20,Math.round(ago*60));q>0;q--){flyShots(1/60);if(e.boom&&e.boom!==b0&&bStep(e,e.boom,1/60))e.boom=null;for(let i=BX.length-1;i>=nb;i--)if(bStep(BX[i].o,BX[i],1/60))BX.splice(i,1)}}finally{shots.unshift(...old);e.nd=null;e.x=px;e.h=ph0;e.vx=pv;phase=ph;e.dead=sv[3];e.fall=sv[4];e.ammo=sv[2]}};
 const gunS=k=>{try{const ac=window.__AC||(window.__AC=new (window.AudioContext||window.webkitAudioContext)());if(state.muted||state.sfxOff)return;const t0=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
   const f={pst:520,shot:180,snp:900,lnch:140,clus:640,sling:300,boom:400,mall:700}[k]||400,d={pst:.09,shot:.22,snp:.18,lnch:.3,clus:.05,sling:.12}[k]||.1;
   o.type=k==='shot'||k==='lnch'?'sawtooth':'square';o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(f*.35,t0+d);g.gain.setValueAtTime(.07,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g).connect(ac.destination);o.start(t0);o.stop(t0+d+.02)}catch(_){}};
 const immune=t=>t.dead>0||t.fall||t.sh>0||t.spawnSh>0;
 const knock=(t,by,dx,dy,kb,word)=>{if(LV&&!own(t)){for(let i=0;i<4;i++)fx.push({x:t.x,h:t.h+28,vx:rnd(-120,120),vh:rnd(-40,150),life:.3,c:'#ffd23f'});return}if(immune(t)){if(t.sh>0||t.spawnSh>0)fx.push({ring:1,x:t.x,h:t.h+28,life:.3});return}
  const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const m=KBM/Math.sqrt(gm());t.vx+=dx*kb*m;t.vh=Math.max(t.vh,0)+Math.max(dy*kb,kb*.32)*m;t.on=null;t.kb=Math.min(1.1,.35+kb/1400);t.last={by,t:T};if(kb>420)window.SHM&&SHM('drill',t.pi,0.08,()=>!t.dead&&[SX(t.x),SY(t.h+38),105*S,t.face,24],SG);
  if(word||Math.random()<.35)fx.push({txt:word||(kb>600?'BOOM!':'POW!'),x:t.x,h:t.h+64,vx:0,vh:50,life:.8});
  for(let i=0;i<8;i++)fx.push({x:t.x,h:t.h+28,vx:rnd(-160,160),vh:rnd(-60,200),life:.35,c:'#ffd23f'});
  if(t.pi===0||by.pi===0){FX.shake&&FX.shake(Math.min(.3,kb/3000));SFX.hit?SFX.hit():SFX.click&&SFX.click()}};
 const boom=(px,ph,by,kb,R)=>{for(const t of P){if(t.dead)continue;const dx=t.x-px,dh=(t.h+24)-ph,d=Math.hypot(dx,dh);if(d<R+14)knock(t,by,dx||rnd(-1,1),dh+20,kb*(1-.45*Math.min(1,d/R)),'BOOM!')}
  fx.push({exp:1,x:px,h:ph,r:R,life:.4});SFX.boom&&SFX.boom()};
 const hitBox=(s,t)=>Math.abs(s.x-t.x)<15&&s.h>t.h-2&&s.h<t.h+52;
 const portalPass=(o,dt)=>{if(!portals.length)return;o.pc=Math.max(0,(o.pc||0)-dt);if(o.pc>0)return;const oy=o.hh!=null?o.hh:o.h+24;
  for(const p of portals)for(const [a,b] of [[p.a,p.b],[p.b,p.a]])if(Math.abs(o.x-a.x)<20&&Math.abs(oy-a.h)<38){o.x=b.x+Math.sign(o.vx||1)*4;const nh=b.h-(oy-o.h);o.h=o.hh!=null?b.h:nh;if(o.on!==undefined)o.on=null;o.pc=.5;fx.push({ring:1,x:b.x,h:b.h,life:.3,c:p.c[0]});if(o.pi===0)SFX.whoosh&&SFX.whoosh();return}};
 const snpHit=(s,ox,oh)=>{const dx=s.x-ox,dh=s.h-oh;let b=null,bq=2;for(const t of P){if(t===s.o||t.dead||t.fall)continue;let a0=0,a1=1;for(const [p,d,lo,hi] of [[ox,dx,t.x-15,t.x+15],[oh,dh,t.h-2,t.h+52]]){if(Math.abs(d)<1e-6){if(p<lo||p>hi)a1=-1}else{let u=(lo-p)/d,v=(hi-p)/d;if(u>v)[u,v]=[v,u];a0=Math.max(a0,u);a1=Math.min(a1,v)}}if(a0<=a1&&a0<bq){bq=a0;b=t}}
  if(!b)return false;s.x=ox+dx*bq;s.h=oh+dh*bq;if(s.tr){s.tr.x1=s.x;s.tr.h1=s.h;s.tr.l=.28}knock(b,s.o,s.vx,s.vh*.4,s.kb);s.life=0;return true};
 const flyShots=dt=>{for(const s of shots){const ox=s.x,oh=s.h;s.vh-=G0*gm()*s.g*dt;s.x+=s.vx*dt;s.h+=s.vh*dt;s.d+=Math.hypot(s.x-ox,s.h-oh);s.life-=dt;if(s.k==='snp'){if(snpHit(s,s.x0!=null?s.x0:ox,s.h0!=null?s.h0:oh))continue;s.x0=null;s.h0=null;const x9=s.x;portalPass(s,dt);if(s.x!==x9){s.tr={x:s.x,h:s.h,x1:s.x,h1:s.h,l:.28};trc.push(s.tr)}else if(s.tr){s.tr.x1=s.x;s.tr.h1=s.h;s.tr.l=.28}}else portalPass(s,dt);
   if(s.k==='lnch'){let hitP=false;if(s.vh<0){const L=Math.floor(oh/FH+1e-6);if(L>=0&&L<NF&&!(s.tl!=null&&L>s.tl)&&L*FH<=oh&&L*FH>s.h&&segAt(L,s.x,0))hitP=true}
    for(const t of P)if(t!==s.o&&!t.dead&&!t.fall&&hitBox(s,t))hitP=true;if(hitP){boom(s.x,s.h,s.o,s.kb,WP.lnch.splash);s.life=0;continue}}
   else for(const t of P){if(t===s.o||t.dead||t.fall)continue;if(hitBox(s,t)){knock(t,s.o,s.vx,s.vh*.4,s.kb);s.life=0;break}}
   if(s.d>s.rng||s.x<-900||s.x>WW+900||s.h<-500||s.h>TOPK+400)s.life=0}
  for(let i=shots.length-1;i>=0;i--)if(shots[i].life<=0)shots.splice(i,1)};
 const stepShots=dt=>{flyShots(dt);
  /* boomerangs: fly out, curve back to the thrower; out = push along its path, back = pull toward the thrower (user) */
  for(let i=BX.length-1;i>=0;i--){const b=BX[i];if(bStep(b.o,b,dt))BX.splice(i,1)}
  for(const e of P){const b=e.boom;if(b&&bStep(e,b,dt))e.boom=null}};
 const bStep=(e,b,dt)=>{{b.spin+=dt*22;const {d,tx,th}=boomStep(b,e.x,handH(e),dt);
   const leg=(b.vx*tx+b.vh*th)>0?1:0;if(leg!==b.leg){b.leg=leg;b.hit=new Set()}portalPass(b,dt);
   for(const t of P){if(t===e||t.dead||t.fall||b.hit.has(t))continue;if(Math.abs(b.x-t.x)<22&&b.h>t.h-6&&b.h<t.h+56){b.hit.add(t);if(!b.leg)knock(t,e,b.vx,b.vh*.3+80,WP.boom.kb);else knock(t,e,e.x-t.x,60,WP.boom.kb)}}
   return (b.t>.4&&d<26)||b.t>3.2||e.dead>0}};
 /* ---------- pickups (user): speed banana, shield 5 s ---------- */
 let pkN=0;const spawnPick=()=>{if(LV&&!LV.host)return;const L=Math.floor(Math.random()*NF),q=F[L][Math.floor(Math.random()*F[L].length)],px=rnd(q.x0+30,q.x1-30);if(pick.some(p=>Math.abs(p.x-px)<80&&p.lv===L))return;const np={id:++pkN,lv:L,x:px,k:['sp','sh','rf'][Math.floor(Math.random()*3)],t:0};pick.push(np);if(LV)LV.msg('pk',{id:np.id,lv:L,x:Math.round(px),k:np.k})};
 /* ---------- bots ---------- */
 const nearUnder=(L,px,tx)=>{const row=F[L+1];if(!row)return null;let best=null,bd=1e9;for(const q of row){let a=q.x0+40,b=q.x1-40;if(b<a)a=b=(q.x0+q.x1)/2;const cx=Math.max(a,Math.min(b,px)),d=Math.abs(cx-px)+Math.abs(cx-tx)*.25;if(d<bd){bd=d;best=cx}}return best};
 const safeX=(L,px)=>{const q=segAt(L,px,0)||F[L].reduce((m,q)=>Math.min(Math.abs(q.x0-px),Math.abs(q.x1-px))<Math.min(Math.abs(m.x0-px),Math.abs(m.x1-px))?q:m);return Math.max(q.x0+30,Math.min(q.x1-30,px))};
 const nav=(e,gL,gX)=>{const L=lvOf(e),o={l:0,r:0,j:0,d:0},mv=tx=>{if(tx>e.x+10)o.r=1;else if(tx<e.x-10)o.l=1};
  if(!e.on){/* recover: steer back over the closest plank below */let tx=gX;let below=null;for(let i=Math.min(NF-1,Math.floor(e.h/FH));i>=0;i--){if(segAt(i,e.x,0)){below=i;break}}
   if(below==null){const q=F[0][0];tx=Math.max(q.x0+60,Math.min(q.x1-60,e.x));for(let i=NF-1;i>=0;i--)if(i*FH<e.h-10){let bq=null,bd=1e9;for(const q2 of F[i]){const d=e.x<q2.x0?q2.x0-e.x:e.x>q2.x1?e.x-q2.x1:0;if(d<bd){bd=d;bq=q2}}if(bd<260){tx=Math.max(bq.x0+40,Math.min(bq.x1-40,e.x));break}}}
   else if(e.ai.ax!=null)tx=e.ai.ax;else{const bq=segAt(below,e.x,0);tx=Math.max(bq.x0+40,Math.min(bq.x1-40,tx))}/* fix (user): never steer off the plank below */mv(tx);return o}
  e.ai.ax=null;const q=e.on;
  if(gL>L){const pd=gL-L>=2?pads.find(p=>p.lv===L&&Math.abs(p.x-e.x)<300):null;if(pd){if(Math.abs(pd.x-e.x)<14){if(Math.abs(e.vx)<140){o.j=1;e.ai.ax=pd.x}}else mv(pd.x);return o}
   const ux=nearUnder(L,e.x,gX);if(ux==null){mv(gX)}else if(Math.abs(ux-e.x)<16){if(Math.abs(e.vx)<140){o.j=1;e.ai.ax=ux}}else mv(ux);return o}
  if(gL<L&&L>0){/* fix (user: the left bot fell off at the start): drop only where a plank waits below */const bq=segAt(L-1,e.x,-40);if(bq){o.d=1;return o}
   let bx=null,bd=1e9;for(const q2 of F[L-1]){const cx=Math.max(q2.x0+50,Math.min(q2.x1-50,e.x)),d=Math.abs(cx-e.x);if(d<bd&&cx>=q.x0+10&&cx<=q.x1-10){bd=d;bx=cx}}if(bx!=null){mv(bx);return o}}
  mv(Math.max(q.x0+34,Math.min(q.x1-34,gX)));return o};
 const botThink=(e,dt)=>{const a=e.ai;a.t-=dt;const w=W_(e),k=WK(e);
  let tg=null,bd=1e9;for(const t of P){if(t===e||t.dead||t.fall)continue;const d=Math.abs(t.x-e.x)+Math.abs(t.h-e.h)*1.3+(t.sh>0?400:0);if(d<bd){bd=d;tg=t}}
  if(a.t<=0){a.t=rnd(.25,.5);if(tg){a.gl=lvOf(tg);const side=e.x<tg.x?-1:1;a.gx=tg.x+side*w.pref*rnd(.7,1.1)}else{a.gl=1;a.gx=WW/2}
   const pk=pick.find(p=>Math.abs(p.lv-lvOf(e))<=1&&Math.abs(p.x-e.x)<260);if(pk&&Math.random()<.5){a.gl=pk.lv;a.gx=pk.x}
   if(e.on){const q=e.on;a.gx=Math.max(q.x0+34,Math.min(q.x1-34,a.gx))}}
  const o=e.dead||e.fall?{l:0,r:0,j:0,d:0}:nav(e,a.gl,a.gx);
  if(e.fall){const q=F[0][0];if(e.x<q.x0+80)o.r=1;else if(e.x>q.x1-80)o.l=1}
  if(tg&&canShoot(e)){const dx=tg.x-e.x,dh=(tg.h+24)-handH(e),d=Math.hypot(dx,dh);let aim=Math.atan2(dh,dx);
   if(k==='lnch')aim=lnchAimFor(e,tg);else if(k==='sling'){const v=900,g=G0*gm()*.3,tt=d/v;aim=Math.atan2(dh+.5*g*tt*tt,dx)}
   e.aim=aim+rnd(-.22,.22);/* user: bots a bit weaker (was .08, then .16; 2026-12-20 .22) */e.face=dx>0?1:-1;a.ft-=dt;
   const inR=k==='mall'?Math.abs(dx)<62&&Math.abs(dh)<44:k==='shot'?d<190:k==='pst'?d<420:k==='clus'?d<600:d<900;
   if(inR&&a.ft<=0){if(fire(e,e.aim,k==='sling'?rnd(.4,1):0))a.ft=e.rf>0?RFG[k]:k==='clus'?.12:rnd(.75,1.5)/* user 2026-12-20: bots a bit weaker, slower fire (was .55-1.2, clus .09) */}}
  return o};
 /* ---------- physics ---------- */
 const ringOut=(e,net,byN)=>{if(e.dead&&!net)return;e.dead=3;/* user: 3 s before coming back */e.boom=null;e.swing=0;e.sHit=null;e.rf=0;for(let i=BX.length-1;i>=0;i--)if(BX[i].o===e)BX.splice(i,1);const by=net?byN:e.last&&T-e.last.t<7&&e.last.by!==e?e.last.by:null;if(e.pi===0){window.SHB&&SHB();}if(!net&&LV)LV.msg('ko',{v:gs(e.pi),by:by?gs(by.pi):-1});
  fx.push({txt:by?(by.pi===0?'העפת!':NAMES[by.pi]+' העיף'):'נפל!',x:Math.max(80,Math.min(WW-80,e.x)),h:Math.max(60,Math.min(FH*4,e.h)),vx:0,vh:30,life:1.3,big:1});
  if(e.pi===0||(by&&by.pi===0))SFX.boom&&SFX.boom();
  if(by&&!by.dead&&!ended&&!window.__drillNoWin){by.k++;if(by.lv>=NW-1){winner=by;finish();return}by.lv++;const w=W_(by);by.ammo=w.mag;by.rl=0;by.cd=.3;by.boom=null;for(let i=BX.length-1;i>=0;i--)if(BX[i].o===by)BX.splice(i,1);
   if(by.pi===0){SFX.coin&&SFX.coin();fx.push({txt:'⬆ '+w.nm,x:by.x,h:by.h+90,vx:0,vh:30,life:1.6,big:1})}}};
 const respawn=e=>{const q=F[0][0];e.fall=true;e.dead=0;e.x=rnd(q.x0+90,q.x1-90);e.h=FH*NF+120;e.vx=0;e.vh=-200;e.on=null;e.kb=0;e.last=null;const w=W_(e);e.ammo=w.mag;e.rl=0};
 const step=(e,k,dt)=>{if(e.dead>0){e.dead-=dt;if(e.dead<=0)respawn(e);return}
  const ground=e.on!==null,g=G0*gm(),mx=MAXV*(e.sp>0?1.4:1),acc=ground?(ICE?520:1800):(e.kb>0?120:900);
  if(k.l){if(e.vx>-mx)e.vx=Math.max(-mx,e.vx-acc*dt);if(!PH||e.pi||!aimSt)e.face=-1}if(k.r){if(e.vx<mx)e.vx=Math.min(mx,e.vx+acc*dt);if(!PH||e.pi||!aimSt)e.face=1}
  /* ice (user): low friction; pressing the other way brakes with snow spray; a jump cancels the slide */
  const fr=ground?(ICE?(k.l&&e.vx>0||k.r&&e.vx<0?900:110):(e.kb>0?700:1700)):(e.fall?600:120);
  if(ground&&ICE&&((k.l&&e.vx>40)||(k.r&&e.vx<-40))&&Math.random()<.6)fx.push({x:e.x,h:e.h+2,vx:-e.vx*.3+rnd(-40,40),vh:rnd(40,120),life:.35,c:'#ffffff'});
  if(!(k.l||k.r)||Math.abs(e.vx)>mx){const f=fr*dt,lim=(k.l||k.r)?mx:0;const ex=Math.abs(e.vx)-lim;if(ex>0)e.vx-=Math.sign(e.vx)*Math.min(ex,f)}
  if(e.fall){e.vx=Math.max(-mx,Math.min(mx,e.vx))}
  if(k.j&&ground&&!e.fall&&(!e.jh||e.pi!==0||PH)){e.vh=JV*Math.sqrt(gm());e.on=null;e.jh=true;if(ICE&&Math.abs(e.vx)>mx)e.vx=Math.sign(e.vx)*mx;if(e.pi===0)SFX.hop&&SFX.hop(.5)}
  if(!k.j)e.jh=false;
  if(k.d&&e.on&&e.on.lv>0){e.on=null;e.vh=-60;e.h-=2}
  e.x+=e.vx*dt;
  if(e.on){const q=e.on;if(e.x<q.x0-6||e.x>q.x1+6){e.on=null;e.vh=Math.min(e.vh,0)}}
  if(e.on){const pd=pads.find(p=>p.lv===e.on.lv&&Math.abs(p.x-e.x)<20);if(pd&&!e.kb){e.on=null;e.vh=PADV*Math.sqrt(gm());pd.b=.3;if(e.pi===0)SFX.hop&&SFX.hop(1)}}
  if(!e.on){const h0=e.h;e.vh-=g*dt;e.h+=e.vh*dt;e.vx*=1-Math.min(.5,(e.fall?0:.12)*dt);
   if(e.vh<=0){for(let i=Math.min(NF-1,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=e.h-1;i--){if(i*FH>h0+.01||i*FH<e.h)continue;if(e.fall&&i>0)continue;const q=segAt(i,e.x);if(!q)continue;
     e.h=i*FH;e.vh=0;e.on=q;e.sq=.15;if(e.fall){e.fall=false;e.spawnSh=.5}if(e.kb>0)e.kb=Math.min(e.kb,.25);if(e.pi===0)SFX.click&&SFX.click();break}}}
  e.kb=Math.max(0,e.kb-dt);e.sp=Math.max(0,e.sp-dt);e.sh=Math.max(0,e.sh-dt);e.rf=Math.max(0,(e.rf||0)-dt);if(e.on)e.spawnSh=Math.max(0,e.spawnSh-dt);e.sq=Math.max(0,e.sq-dt);
  e.cd=Math.max(0,e.cd-dt);e.swing=Math.max(0,e.swing-dt);if(e.swing>0)e.face=e.sf;if(e.rl>0){e.rl-=dt;if(e.rl<=0){e.rl=0;e.ammo=W_(e).mag;if(e.pi===0)SFX.click&&SFX.click()}}
  portalPass(e,dt);
  for(const p of pick)if(p.t>=0&&!e.fall&&p.lv*FH<=e.h+30&&Math.abs(p.lv*FH-e.h)<40&&Math.abs(p.x-e.x)<24){p.t=-1;if(LV)LV.msg('pt',{id:p.id});if(p.k==='rf'){e.rf=7;e.rl=0;e.ammo=W_(e).mag;if(e.pi===0)fx.push({txt:'🔥 ריסוס!',x:e.x,h:e.h+80,vx:0,vh:30,life:1.1})}else if(p.k==='sp'){e.sp=5;if(e.pi===0)fx.push({txt:'⚡ מהירות!',x:e.x,h:e.h+80,vx:0,vh:30,life:1.1})}else{e.sh=5;if(e.pi===0)fx.push({txt:'🛡️ מגן!',x:e.x,h:e.h+80,vx:0,vh:30,life:1.1})}SFX.pop&&SFX.pop()}
  if(e.x<-KOX||e.x>WW+KOX||e.h<-300||e.h>TOPK)ringOut(e)};
 /* ---------- drawing ---------- */
 const SX=v=>(v-camX)*S,SY=h=>H-(h-camH)*S;
 const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
 /* weapon pictures v2 (user 2026-12-16: look closer to the weapons ref image): wood grain, metal shine, bananas, outlines. Drawn pointing right, about 46 units long, hand at 0,0 */
const wPaint=(x,k,u)=>{const OL='#2a170a';x.save();x.scale(u,u);x.lineJoin='round';x.lineCap='round';x.lineWidth=1.3;x.strokeStyle=OL;
  const LG=(x0,y0,x1,y1,...c)=>{const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>g.addColorStop(i/(c.length-1),v));return g};
  const P=(f,pts,close=true)=>{x.beginPath();pts.forEach((p,i)=>p.length>2?x.quadraticCurveTo(p[0],p[1],p[2],p[3]):x[i?'lineTo':'moveTo'](p[0],p[1]));if(close)x.closePath();if(f){x.fillStyle=f;x.fill()}x.stroke()};
  const RR=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill();x.stroke()};
  const grain=(pts)=>{x.save();x.strokeStyle='#5a300f88';x.lineWidth=.6;x.beginPath();for(const [a,b,c,d] of pts){x.moveTo(a,b);x.lineTo(c,d)}x.stroke();x.restore()};
  const shine=(a,b,c,d,w=.9)=>{x.save();x.strokeStyle='#ffffffb0';x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.restore()};
  const WOOD=(y0,y1)=>LG(0,y0,0,y1,'#c88a4a','#9a5a26','#6e3a14'),MET=(y0,y1)=>LG(0,y0,0,y1,'#d6dde8','#8a94a6','#4a5262'),DARK=(y0,y1)=>LG(0,y0,0,y1,'#6a7080','#3a3e4a','#22252e');
  const banana=(cx,cy,L,th,rot,tone)=>{x.save();x.translate(cx,cy);x.rotate(rot);const g=tone==='gold'?LG(0,-th,0,th*1.6,'#fff2a0','#ffd23f','#d89a10'):tone==='red'?LG(0,-th,0,th*1.4,'#ff8a6a','#e8302a','#a01810'):LG(0,-th,0,th*1.5,'#fff3a0','#ffd23f','#e0a618');
   P(g,[[-L/2,0],[0,th*1.9,L/2,-th*.5],[0,-th*.5,-L/2,0]]);x.fillStyle='#5a3a10';x.beginPath();x.ellipse(L/2,-th*.5,1.4,1,0,0,7);x.fill();x.beginPath();x.ellipse(-L/2,0,1.2,.9,0,0,7);x.fill();
   x.save();x.strokeStyle='#fff8d0cc';x.lineWidth=.8;x.beginPath();x.moveTo(-L/2+3,-th*.05);x.quadraticCurveTo(0,-th*.2,L/2-4,-th*.55);x.stroke();x.restore();x.restore()};
  if(k==='pst'){/* banana pistol: silver frame, wooden grip, a banana as the barrel */
   P(WOOD(0,13),[[-7,1],[-1,1],[-3,13],[-11,12.5],[-9,3]]);grain([[-8,4,-5,11],[-5,3,-3,10]]);x.fillStyle='#c9a040';x.beginPath();x.arc(-6,6,1,0,7);x.fill();
   P(MET(-3,3),[[-9,-3],[6,-3],[6,2.5],[-9,2.5]]);shine(-7,-2,4,-2);x.beginPath();x.arc(-1,5,3.2,0,PI);x.stroke();x.lineWidth=1;x.beginPath();x.moveTo(-1,2.5);x.lineTo(0,5.5);x.stroke();x.lineWidth=1.3;
   RR(-10,-5,4,3,1,MET(-5,-2));banana(15,-3.5,26,6,-.1)}
  else if(k==='shot'){/* double-barrel peel shotgun: curved wooden stock, brass receiver, two dark barrels, banana peel at the muzzle */
   P(WOOD(-2,10),[[-24,1],[-8,-2],[-4,4],[-22,10],[-26,7]]);grain([[-22,3,-10,1],[-21,6,-8,4]]);
   P(LG(0,-5,0,5,'#ffe08a','#c9962a','#8a5a10'),[[-8,-4],[1,-5],[1,5],[-6,5],[-4,4]]);x.fillStyle='#8a5a10';x.beginPath();x.arc(-3,0,1.1,0,7);x.fill();
   P(OL,[[-3,5],[-1,8],[2,8],[1,5]],false);
   RR(1,-5.5,27,4.6,2,DARK(-5.5,-1));RR(1,-1,27,4.6,2,DARK(-1,3.6));shine(3,-4.4,26,-4.4,.7);shine(3,0,26,0,.7);
   for(const bx of[9,19]){RR(bx,-6,2.4,10,1,LG(0,-6,0,4,'#ffe08a','#b8861a'))}
   x.fillStyle='#14161c';x.beginPath();x.arc(28,-3.2,1.5,0,7);x.arc(28,1.3,1.5,0,7);x.fill();
   for(const [a,s] of[[-.9,1],[.9,1],[0,.8]]){x.save();x.translate(28,-1);x.rotate(a);P(LG(0,0,9,0,'#ffe680','#f0c030'),[[0,-1.6],[6*s,-3.5,10*s,-1],[6*s,1,0,1.6]]);x.restore()}}
  else if(k==='snp'){/* banana-bolt sniper: wooden stock, long dark barrel, scope, vine wrap */
   P(WOOD(-2,9),[[-26,0],[-6,-2.5],[-3,4],[-12,4],[-18,9],[-26,7]]);grain([[-24,3,-8,1],[-22,6,-14,5]]);
   RR(-6,-3.5,14,6,1.5,DARK(-3.5,2.5));RR(8,-2.6,30,3.4,1.2,DARK(-2.6,.8));shine(9,-2,36,-2,.6);RR(36,-3.6,5,5.4,1,DARK(-3.6,1.8));
   RR(-3,-10,18,4.6,2,DARK(-10,-5.4));RR(-5,-10.6,4,5.8,1.5,DARK(-10.6,-4.8));RR(14,-10.8,4,6.2,1.5,DARK(-10.8,-4.6));x.fillStyle=LG(18,-10,18,-5,'#c8f0ff','#3ab0f0');x.beginPath();x.ellipse(18,-7.7,1.2,2.6,0,0,7);x.fill();
   x.strokeStyle=OL;x.beginPath();x.moveTo(3,-5.4);x.lineTo(3,-3.5);x.moveTo(9,-5.4);x.lineTo(9,-3.5);x.stroke();
   x.save();x.strokeStyle='#3f8a2a';x.lineWidth=1.6;x.beginPath();for(let i=0;i<4;i++){x.moveTo(11+i*3,-3);x.lineTo(13+i*3,1)}x.stroke();x.fillStyle='#4caf3a';x.beginPath();x.ellipse(23,2.6,2.6,1.2,.5,0,7);x.fill();x.restore();
   x.beginPath();x.moveTo(1,2.5);x.lineTo(3,6);x.stroke();RR(4,-5.4,3,2,.8,MET(-5.4,-3.4))}
  else if(k==='boom'){/* golden boomerang banana with an engraved pattern */
   x.save();if(GLOW){x.shadowColor='#ffe066';x.shadowBlur=6}P(LG(0,-8,0,10,'#fff6b0','#ffd23f','#e0a010','#a86a00'),[[-18,-5],[0,15,18,-7],[2,-2,-18,-5]]);x.restore();
   x.save();x.strokeStyle='#a86a00';x.lineWidth=.8;x.beginPath();for(let i=-11;i<12;i+=5.5){const yy=2.6-Math.abs(i)*.18;x.moveTo(i-2,yy-1.6);x.lineTo(i,yy+1.6);x.lineTo(i+2,yy-1.6)}x.stroke();x.beginPath();x.moveTo(-15,-2.2);x.quadraticCurveTo(0,8,15,-4.2);x.stroke();x.restore();
   shine(-12,-3.4,-4,.6,1);x.fillStyle='#7a4a10';x.beginPath();x.ellipse(18,-7,1.6,1.2,0,0,7);x.ellipse(-18,-5,1.4,1,0,0,7);x.fill();
   x.fillStyle='#fffbe0';for(const [sx,sy,r] of[[10,-9,2],[-8,-8,1.4]]){x.beginPath();x.moveTo(sx,sy-r*2);x.lineTo(sx+r*.4,sy-r*.4);x.lineTo(sx+r*2,sy);x.lineTo(sx+r*.4,sy+r*.4);x.lineTo(sx,sy+r*2);x.lineTo(sx-r*.4,sy+r*.4);x.lineTo(sx-r*2,sy);x.lineTo(sx-r*.4,sy-r*.4);x.closePath();x.fill()}}
  else if(k==='lnch'){/* banana launcher: bamboo tube with green bands and rope, red banana warhead */
   RR(-20,-5.5,32,11,4,LG(0,-5.5,0,5.5,'#f0e08a','#c8b04a','#8a7a2a'));shine(-18,-3.6,10,-3.6,1);
   for(const bx of[-17,-6,6]){RR(bx,-6.2,3.4,12.4,1.2,LG(0,-6,0,6,'#8ad05a','#3f8a2a'))}
   x.save();x.strokeStyle='#c8a060';x.lineWidth=1.1;x.beginPath();for(let i=0;i<4;i++){x.moveTo(-12+i*1.8,-5.4);x.lineTo(-10.5+i*1.8,5.4)}x.stroke();x.restore();
   RR(-23,-6.5,4,13,1.5,LG(0,-6,0,6,'#8ad05a','#3f8a2a'));RR(-5,-9.5,8,4,1.2,DARK(-9.5,-5.5));
   P(WOOD(5,13),[[-4,5],[1,5],[0,13],[-5,13]]);P(WOOD(5,10),[[-14,5],[-10,5],[-11,10],[-15,10]]);
   banana(18,0,14,4.5,0,'red');P(LG(0,-5,0,5,'#ff8a6a','#e8302a','#a01810'),[[12,-5.2],[22,-5.2,27,0],[22,5.2,12,5.2]]);shine(14,-3.6,21,-3.2,1);x.fillStyle='#3f8a2a';x.beginPath();x.ellipse(12,0,1.6,5.4,0,0,7);x.fill();x.stroke()}
  else if(k==='clus'){/* banana cluster rifle: wooden stock and grip, metal body, green drum with bananas */
   P(WOOD(-2,9),[[-24,0],[-9,-2],[-9,4],[-22,9],[-25,6]]);grain([[-22,3,-11,1]]);
   RR(-9,-4,22,7.5,1.5,MET(-4,3.5));shine(-7,-3,11,-3,.7);RR(4,-3,10,5,1.5,WOOD(-3,2));grain([[5,-1,13,-1]]);
   RR(13,-2.4,13,3,1,DARK(-2.4,.6));RR(25,-3.4,3.5,5,1,DARK(-3.4,1.6));RR(22,-6.5,1.6,4,.5,DARK(-6.5,-2.5));RR(-4,-6.4,5,2.6,1,DARK(-6.4,-3.8));
   P(WOOD(3,11),[[-7,3],[-3,3],[-5,11],[-9,10.5]]);
   x.fillStyle=LG(0,2,0,16,'#8ad05a','#3f8a2a','#2a6a1a');x.beginPath();x.arc(3,9,7,0,7);x.fill();x.stroke();x.fillStyle='#2a5a1a';x.beginPath();x.arc(3,9,2,0,7);x.fill();
   for(let i=0;i<6;i++){const a=i*PI/3;x.save();x.translate(3+Math.cos(a)*4.6,9+Math.sin(a)*4.6);x.rotate(a+1.6);x.fillStyle='#ffd23f';x.beginPath();x.ellipse(0,0,2.2,1,0,0,7);x.fill();x.restore()}}
  else if(k==='sling'){/* slingshot: wooden Y with vine wrap, red band, banana in the pouch */
   x.save();x.lineWidth=5.6;x.strokeStyle=OL;x.beginPath();x.moveTo(-13,1);x.lineTo(0,0);x.quadraticCurveTo(6,-2,9,-10);x.moveTo(0,0);x.quadraticCurveTo(6,2,9,10);x.stroke();
   x.lineWidth=3.6;x.strokeStyle=LG(-6,-10,8,10,'#c88a4a','#8a5226');x.beginPath();x.moveTo(-13,1);x.lineTo(0,0);x.quadraticCurveTo(6,-2,9,-10);x.moveTo(0,0);x.quadraticCurveTo(6,2,9,10);x.stroke();
   x.strokeStyle='#5a300f99';x.lineWidth=.6;x.beginPath();x.moveTo(-11,.4);x.lineTo(-6,.6);x.moveTo(5,-5);x.lineTo(7,-8);x.stroke();
   x.strokeStyle='#3f8a2a';x.lineWidth=1.4;x.beginPath();for(let i=0;i<3;i++){x.moveTo(-9+i*2.2,-2);x.lineTo(-8+i*2.2,2.4)}x.stroke();x.fillStyle='#4caf3a';x.beginPath();x.ellipse(-4,-3.4,2.4,1.1,-.4,0,7);x.fill();
   x.strokeStyle='#c0302a';x.lineWidth=1.5;x.beginPath();x.moveTo(9,-10);x.lineTo(3,0);x.lineTo(9,10);x.stroke();x.restore();
   banana(6,0,13,3.4,1.5);RR(1.5,-2.4,3.4,4.8,1.3,LG(0,-2,0,2,'#8a5a30','#5a3010'))}
  else if(k==='mall'){/* giant squeaky mallet: wooden handle with red caps, huge banana head, red squeaker */
   RR(-16,-1.8,30,3.6,1.5,WOOD(-1.8,1.8));grain([[-13,0,10,0]]);x.fillStyle=LG(0,-3,0,3,'#ff6a5a','#c01a10');x.beginPath();x.arc(-17,0,3.2,0,7);x.fill();x.stroke();
   x.save();x.translate(16,0);x.rotate(1.72);banana(0,-1,32,9,0);x.restore();RR(12,-3,6,6,1.5,LG(0,-3,0,3,'#ff6a5a','#c01a10'));
   x.fillStyle=LG(0,-12,0,-6,'#ff8a7a','#d01a10');x.beginPath();x.ellipse(21,-7,2.6,1.8,.3,0,7);x.fill();x.stroke();shine(19.8,-7.8,21.8,-8.2,.7)}
  x.restore()};

 /* user 2026-12-16: no extra phone load: each weapon is painted once into a small picture, then only copied each frame */
 const WC={},WR=4;const wDraw=(k,u)=>{let c2=WC[k];if(!c2){c2=document.createElement('canvas');c2.width=84*WR;c2.height=40*WR;const g=c2.getContext('2d');g.translate(32*WR,18*WR);wPaint(g,k,WR);WC[k]=c2}x.drawImage(c2,-32*u,-18*u,84*u,40*u)};
 window.__drillWC=k=>{wDraw(k,0);return WC[k].toDataURL()};
 const plankP=(bx,by,bw,sd,ice)=>{const th=14*S;x.save();x.lineJoin='round';x.strokeStyle=ice?'#3a7ab0':'#3a2210';x.lineWidth=1.6*S;
  /* rope rail: posts + sagging rope (ref) */
  const np=Math.max(2,Math.round(bw/(70*S)));const pX=j=>bx+6*S+(bw-12*S)*j/np;x.fillStyle=ice?'#cfe9fa':'#8a5a2a';for(let j=0;j<=np;j++){x.beginPath();x.roundRect(pX(j)-2.5*S,by-22*S,5*S,23*S,2*S);x.fill();x.stroke()}
  x.strokeStyle=ice?'#9ac8e8':'#b08850';x.lineWidth=2*S;x.beginPath();for(let j=0;j<np;j++){x.moveTo(pX(j),by-19*S);x.quadraticCurveTo((pX(j)+pX(j+1))/2,by-12*S,pX(j+1),by-19*S)}x.stroke();
  /* logs under the ends */
  x.strokeStyle=ice?'#3a7ab0':'#3a2210';x.lineWidth=1.6*S;for(const ex of[bx-4*S,bx+bw-14*S]){x.fillStyle=ice?'#a8d8f0':'#7a4a24';x.beginPath();x.roundRect(ex,by+th-2*S,18*S,9*S,4*S);x.fill();x.stroke();x.fillStyle=ice?'#e0f4ff':'#c99258';x.beginPath();x.ellipse(ex+(ex<bx?2:16)*S,by+th+2.5*S,3*S,4*S,0,0,7);x.fill()}
  /* planks */
  if(ice){const g=x.createLinearGradient(0,by,0,by+th);g.addColorStop(0,'#f4fcff');g.addColorStop(1,'#8fcff0');x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,th,4*S);x.fill();x.stroke();
   x.fillStyle='#ffffffcc';x.fillRect(bx+6*S,by+2*S,Math.max(0,bw-12*S),2.5*S);x.strokeStyle='#ffffffaa';x.lineWidth=1.3*S;x.beginPath();for(let k2=20*S;k2<bw-10*S;k2+=45*S){x.moveTo(bx+k2,by+5*S);x.lineTo(bx+k2+8*S,by+10*S)}x.stroke();
   x.fillStyle='#bfe6fa';x.strokeStyle='#4a8ab8';x.lineWidth=1.4*S;let i=0;for(let k2=8*S;k2<bw-6*S;k2+=14*S,i++){const L=(6+hs(sd+i)*14)*S;x.beginPath();x.moveTo(bx+k2-4*S,by+th);x.lineTo(bx+k2,by+th+L);x.lineTo(bx+k2+4*S,by+th);x.closePath();x.fill();x.stroke()}}
  else{const n=Math.max(2,Math.round(bw/(26*S))),pw=bw/n;for(let j=0;j<n;j++){x.fillStyle=hs(sd+j)<.5?'#b07a44':'#a06a38';x.beginPath();x.roundRect(bx+j*pw,by,pw-1*S,th,2*S);x.fill();x.stroke();x.strokeStyle='#8a5a2a';x.lineWidth=1*S;x.beginPath();x.moveTo(bx+j*pw+4*S,by+4*S);x.lineTo(bx+j*pw+pw-6*S,by+4*S);x.stroke();x.strokeStyle='#3a2210';x.lineWidth=1.6*S}
   /* hanging vines */
   x.strokeStyle='#3f8a2a';x.lineWidth=2.2*S;x.beginPath();for(let k2=30*S;k2<bw-30*S;k2+=110*S){const L=(20+hs(sd+k2)*30)*S;x.moveTo(bx+k2,by+th);x.bezierCurveTo(bx+k2+20*S,by+th+L,bx+k2+50*S,by+th+L,bx+k2+80*S,by+th)}x.stroke();
   x.fillStyle='#4caf3a';for(let k2=30*S;k2<bw-30*S;k2+=110*S){for(const f of[.3,.6]){x.beginPath();x.ellipse(bx+k2+80*f*S,by+th+(16+hs(sd+k2)*20)*S*f*1.6,4*S,2.2*S,.6,0,7);x.fill()}}}
  x.restore()};
 const stoneP=(bx,by,bw,ice)=>{x.save();x.strokeStyle=ice?'#3a7ab0':'#4a4038';x.lineWidth=1.8*S;
  const np=Math.max(2,Math.round(bw/(70*S)));const pX=j=>bx+6*S+(bw-12*S)*j/np;x.fillStyle=ice?'#cfe9fa':'#8a5a2a';for(let j=0;j<=np;j++){x.beginPath();x.roundRect(pX(j)-3*S,by-24*S,6*S,25*S,2*S);x.fill();x.stroke()}
  x.strokeStyle=ice?'#9ac8e8':'#b08850';x.lineWidth=2.2*S;x.beginPath();for(let j=0;j<np;j++){x.moveTo(pX(j),by-20*S);x.quadraticCurveTo((pX(j)+pX(j+1))/2,by-12*S,pX(j+1),by-20*S)}x.stroke();x.strokeStyle=ice?'#3a7ab0':'#4a4038';x.lineWidth=1.8*S;
  const bh=34*S,n=Math.round(bw/(46*S)),w=bw/n;for(let r=0;r<2;r++)for(let j=0;j<n+(r?1:0);j++){const a=bx+j*w-(r?w/2:0),xa=Math.max(bx,a),xb=Math.min(bx+bw,a+w);if(xb-xa<4)continue;x.fillStyle=ice?(hs(j+r*9)<.5?'#dff2fc':'#c8e6f6'):(hs(j+r*9)<.5?'#c8b89a':'#b8a888');x.beginPath();x.roundRect(xa,by+r*bh/2,xb-xa-1*S,bh/2-1*S,3*S);x.fill();x.stroke()}
  x.fillStyle=ice?'#9ac0dc':'#8a7a64';x.beginPath();x.moveTo(bx+30*S,by+bh);x.lineTo(bx+60*S,by+bh+60*S);x.lineTo(bx+bw-60*S,by+bh+60*S);x.lineTo(bx+bw-30*S,by+bh);x.closePath();x.globalAlpha=.55;x.fill();x.globalAlpha=1;x.restore()};
 const snowP=(bx,by,bw,sd)=>{x.save();x.lineJoin='round';x.strokeStyle='#4a8ab8';x.lineWidth=2*S;x.fillStyle='#bfe6fa';let i=0;for(let k=6*S;k<bw-4*S;k+=13*S,i++){const L=(8+hs(sd+i)*16)*S;x.beginPath();x.moveTo(bx+k-4*S,by+14*S);x.lineTo(bx+k,by+14*S+L);x.lineTo(bx+k+4*S,by+14*S);x.closePath();x.fill();x.stroke()}
  const g=x.createLinearGradient(0,by,0,by+17*S);g.addColorStop(0,'#f4fcff');g.addColorStop(1,'#8fcff0');x.fillStyle=g;x.beginPath();x.roundRect(bx-2*S,by-1*S,bw+4*S,17*S,7*S);x.fill();x.stroke();
  x.fillStyle='#ffffff';x.beginPath();for(let k=0;k<bw;k+=24*S){x.ellipse(bx+k+12*S,by,13*S,5*S,0,PI,0)}x.fill();
  x.fillStyle='#ffffffcc';x.fillRect(bx+6*S,by+3.5*S,Math.max(0,bw-12*S),2.5*S);x.restore()};
 const snowman=(sx,sy,k)=>{x.save();x.strokeStyle='#5a7ca8';x.lineWidth=1.6*S;const ball=(cy,r)=>{x.fillStyle='#fff';x.beginPath();x.arc(sx,cy,r,0,7);x.fill();x.stroke()};ball(sy-12*S*k,12*S*k);ball(sy-31*S*k,9*S*k);ball(sy-45*S*k,7*S*k);
  x.fillStyle='#1d2340';x.beginPath();x.arc(sx-2.5*S*k,sy-47*S*k,1.2*S*k,0,7);x.arc(sx+2.5*S*k,sy-47*S*k,1.2*S*k,0,7);x.fill();x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(sx,sy-45*S*k);x.lineTo(sx+9*S*k,sy-43.5*S*k);x.lineTo(sx,sy-42*S*k);x.fill();x.restore()};
 const bg=()=>{const GV=MK==='grav'?GRV[gi]:null;let sky=GV?GV.sky:ICE?['#9fd8f0','#eaf8ff']:MK==='port'?['#3a2a6a','#c88ad8']:['#8fd8e8','#e8f8f0'];
  if(CM===0||CM===3){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);x.fillStyle=g;x.fillRect(0,0,W,H)}
  if(CM!==1&&CM!==2){if(GV&&gi===1){x.fillStyle='#fff';for(let k=0;k<50;k++){const sx=((k*137-camX*.1*S)%W+W)%W,sy=(k*71)%(H*.7);x.globalAlpha=.4+.4*Math.sin(T*2+k);x.fillRect(sx,sy,2,2)}x.globalAlpha=1;x.fillStyle='#3f8ae0';x.beginPath();x.arc(W*.85,H*.14,22*S,0,7);x.fill();x.fillStyle='#4cc96b';x.beginPath();x.arc(W*.85-6*S,H*.14-4*S,9*S,0,7);x.fill()}
  if(GV&&gi===2){x.fillStyle='#fff6b0';x.beginPath();x.arc(W*.85,H*.18,60*S,0,7);x.fill()}
  if(MK==='port'){x.fillStyle='#fff';for(let k=0;k<30;k++){x.globalAlpha=.3+.3*Math.sin(T*2+k);x.fillRect(((k*157-camX*.1*S)%W+W)%W,(k*53)%(H*.5),2,2)}x.globalAlpha=1}}
  /* far canyon cliffs + waterfalls (ref), parallax */
  const pf=.35,cliff=GV?GV.hill:ICE?'#b8d8ea':MK==='port'?'#6a4a8a':'#b89a6a',cliff2=GV?shade(GV.hill,.8):ICE?'#9cc4dc':MK==='port'?'#4a3468':'#9a7a50';
  if(CM===3)x.drawImage(FCv,-camX*pf*S-460*S,camH*pf*S,FCW,FCH);
  if(CM!==1)for(let k=-1;k<9;k++){const cx=(k*420-camX*pf)*S,top=H-(330+((k*73)%140)-camH*pf)*S;if(CM!==3){x.fillStyle=k%2?cliff:cliff2;x.beginPath();x.moveTo(cx-40*S,H+FB);x.lineTo(cx-20*S,top+40*S);x.lineTo(cx+30*S,top);x.lineTo(cx+180*S,top+20*S);x.lineTo(cx+230*S,top+70*S);x.lineTo(cx+260*S,H+FB);x.fill();
   x.fillStyle=GV?shade(GV.hill,1.15):ICE?'#f4fbff':MK==='port'?'#8a6aaa':'#6ab84a';x.beginPath();x.ellipse(cx+100*S,top+8*S,110*S,16*S,0,0,7);x.fill()}
   if(k%3===1){const wx=cx+120*S;if(CM!==3){const g=x.createLinearGradient(0,top,0,H);g.addColorStop(0,ICE?'#e8f8ff':'#d8f4ff');g.addColorStop(1,ICE?'#a8d8f0':'#9adcf0');x.fillStyle=g;x.fillRect(wx,top+20*S,26*S,H+FB)}if(CM===2)continue;x.strokeStyle='#ffffffaa';x.lineWidth=2*S;x.beginPath();for(let j=0;j<4;j++){const yy=top+20*S+((T*120*S+j*60*S)%(H));x.moveTo(wx+4*S,yy);x.lineTo(wx+4*S,yy+20*S);x.moveTo(wx+18*S,yy+30*S);x.lineTo(wx+18*S,yy+46*S)}x.stroke()}}
  if(CM===3){x.drawImage(WCv,SX(WX0),SY(WH1),WCW,WCH);return}if(CM===2)return;
  /* side jungle: big trees + temple ruins outside the play area (decoration) */
  const tree=(tx,base)=>{x.fillStyle=ICE?'#8a7a6a':MK==='port'?'#4a2a4a':'#6a4020';x.fillRect(tx-14*S,base-380*S,28*S,380*S);x.fillStyle=ICE?'#e8f6ff':GV&&gi===1?'#5a6a5a':MK==='port'?'#5a3a7a':'#3f9a3a';for(const [dx,dy,r] of[[-50,-380,70],[40,-400,80],[0,-450,70],[-90,-330,50],[90,-340,55]]){x.beginPath();x.arc(tx+dx*S,base+dy*S,r*S,0,7);x.fill()}};
  const ruin=(rx,base)=>{x.fillStyle=ICE?'#d0dde6':'#b8b09a';x.strokeStyle='#5a5448';x.lineWidth=1.6*S;x.fillRect(rx-60*S,base-90*S,120*S,90*S);x.strokeRect(rx-60*S,base-90*S,120*S,90*S);x.fillStyle='#4a4038';x.fillRect(rx-20*S,base-60*S,40*S,60*S);x.fillStyle=ICE?'#e8f0f6':'#c8c0a8';x.fillRect(rx-70*S,base-104*S,140*S,16*S);x.strokeRect(rx-70*S,base-104*S,140*S,16*S)};
  const gy=SY(FH*2.2);tree(SX(-200),gy+200*S);tree(SX(WW+200),gy+200*S);ruin(SX(-90),SY(FH*3.05));ruin(SX(WW+90),SY(FH*3.05));
  /* side cliffs with grass (ref) */
  for(const [cx,d] of[[-120,1],[WW+120,-1]]){x.fillStyle=ICE?'#a8c8dc':MK==='port'?'#5a3a6a':'#9a6a3a';x.beginPath();x.moveTo(SX(cx-200*d),H);x.lineTo(SX(cx-200*d),SY(FH*3));x.lineTo(SX(cx+40*d),SY(FH*3));x.lineTo(SX(cx+10*d),SY(FH*1.6));x.lineTo(SX(cx+40*d),SY(-200));x.lineTo(SX(cx+40*d),H);x.fill();
   x.fillStyle=ICE?'#f4fbff':MK==='port'?'#8a6aaa':'#6ab84a';x.fillRect(Math.min(SX(cx-200*d),SX(cx+40*d)),SY(FH*3)-4*S,Math.abs(240*S),10*S)}
  /* abyss mist under the map */
  const mg=x.createLinearGradient(0,SY(-60),0,SY(-300));mg.addColorStop(0,'rgba(255,255,255,0)');mg.addColorStop(1,ICE?'rgba(230,245,255,.75)':'rgba(220,245,255,.6)');x.fillStyle=mg;x.fillRect(0,SY(-60),W,H)};
 /* phone battery (user 2026-12-16): the map that never moves (platforms, ladders, side cliffs, mist) and the far cliffs
    are painted once into two pictures and only copied each frame. Rebuilt when the screen size or the gravity look changes. */
 let CM=0,FB=0,CK='',FCv=null,WCv=null,FCW=0,FCH=0,WCW=0,WCH=0;addEventListener('picslost',function f(){if(!c.alive())return removeEventListener('picslost',f);CK=''});const WX0=-KOX-320,WH1=FH*NF+300,WH0=-360;
 const mkCv=(w,h)=>{const c2=document.createElement('canvas');c2.width=Math.max(1,Math.ceil(w));c2.height=Math.max(1,Math.ceil(h));return c2};
 const cacheUp=()=>{if(window.__drillNoCache){CM=0;return}const key=MK+gi+'|'+W+'x'+H+'@'+S;if(key===CK){CM=3;return}CK=key;const sv=[camX,camH,W,H];
  WCW=(WW+KOX+320-WX0)*S;WCH=(WH1-WH0)*S;const mt=SG&&SG.ok?SG.maxT():1e5,wcd=Math.min(dpr,Math.sqrt(12e6/(WCW*WCH)),mt/WCW,mt/WCH);WCv=mkCv(WCW*wcd,WCH*wcd);x=WCv.getContext('2d');x.setTransform(wcd,0,0,wcd,0,0);
  camX=WX0;camH=WH0;W=WCW;H=WCH;CM=1;bg();platD();[camX,camH,W,H]=sv;
  FCW=4200*S;FCH=H+150*S;const fcd=Math.min(dpr,Math.sqrt(8e6/(FCW*FCH)),mt/FCW);FCv=mkCv(FCW*fcd,FCH*fcd);x=FCv.getContext('2d');x.setTransform(fcd,0,0,fcd,460*S*fcd,0);
  camX=0;camH=0;CM=2;FB=150*S;bg();FB=0;[camX,camH,W,H]=sv;x=X0;CM=3};
 const platD=()=>{
  /* decorative ladders (ref) */
  if(MK!=='grav')for(const [L,lx] of ladders){const y0=SY(L*FH),y1=SY((L+1)*FH);x.strokeStyle=ICE?'#6a9ac0':'#6a4020';x.lineWidth=3*S;x.beginPath();x.moveTo(SX(lx-9),y0);x.lineTo(SX(lx-9),y1);x.moveTo(SX(lx+9),y0);x.lineTo(SX(lx+9),y1);x.stroke();x.lineWidth=2.2*S;x.beginPath();for(let yy=y1+10*S;yy<y0;yy+=14*S){x.moveTo(SX(lx-9),yy);x.lineTo(SX(lx+9),yy)}x.stroke()}
  for(let i=0;i<NF;i++)for(const q of F[i]){const bx=SX(q.x0),by=SY(i*FH),bw=(q.x1-q.x0)*S;if(bx>W+40||bx+bw<-40)continue;if(MK==='grav'){snowP(bx,by,bw,q.x0);if(i===0)for(const f of[.06,.94])snowman(bx+bw*f,by,1.1)}else if(i===0)stoneP(bx,by,bw,ICE);else if(ICE)plankP(bx,by,bw,q.x0,true);else plankP(bx,by,bw,q.x0)}};
 const pickD=k=>{
   if(k==='rf'){/* spray: orange drum magazine with bullets */x.fillStyle='#ff7a1a';x.strokeStyle='#7a2a00';x.lineWidth=1.6*S;x.beginPath();x.roundRect(-8*S,-11*S,16*S,22*S,4*S);x.fill();x.stroke();x.fillStyle='#ffe066';for(let i=0;i<3;i++){x.beginPath();x.roundRect(-5*S+i*3.6*S,-16*S,3*S,7*S,1.5*S);x.fill();x.stroke()}x.fillStyle='#fff';x.font=`800 ${9*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillText('x7',0,5*S)}
   else if(k==='sp'){x.fillStyle='#ffd23f';x.strokeStyle='#a87a10';x.lineWidth=1.2*S;x.beginPath();x.moveTo(-10*S,-3*S);x.quadraticCurveTo(0,11*S,11*S,-4*S);x.quadraticCurveTo(0,4*S,-10*S,-3*S);x.fill();x.stroke();x.shadowBlur=0;x.font=`${10*S}px system-ui`;x.textAlign='center';x.fillText('⚡',0,-8*S)}
   else{x.fillStyle='#8fe0ff';x.strokeStyle='#2a6a9a';x.lineWidth=1.6*S;x.beginPath();x.moveTo(0,-12*S);x.lineTo(10*S,-7*S);x.lineTo(9*S,4*S);x.quadraticCurveTo(5*S,10*S,0,13*S);x.quadraticCurveTo(-5*S,10*S,-9*S,4*S);x.lineTo(-10*S,-7*S);x.closePath();x.fill();x.stroke();x.fillStyle='#ffffffaa';x.fillRect(-2*S,-7*S,4*S,14*S)}};
 /* ---------- the same arena drawn by the graphics card (games/gfx.js); aim lines, weapon box, small map and texts stay on the 2D canvas ---------- */
 if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx)});if(SG)SG.me=()=>!P[0].dead&&[SX(P[0].x),SY(P[0].h+38),108*S,P[0].face,24];
 const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;try{fn()}finally{x=sv}},ttl);
 /* shading painted once onto the map picture: light from the top left, soft shadow under every floor */
 const worldGL=()=>{const c2=GFX.cvs(WCv.width,WCv.height),g=c2.getContext('2d'),k=c2.width/(WCW/S),X=v=>v-WX0,Y=h=>WH1-h;g.setTransform(k,0,0,k,0,0);
  g.save();g.shadowColor='#0a140ea0';g.shadowBlur=11*k;g.shadowOffsetX=5*k;g.shadowOffsetY=12*k;g.drawImage(WCv,0,0,WCW/S,WCH/S);g.restore();
  g.globalCompositeOperation='source-atop';for(let i=0;i<NF;i++)for(const q of F[i]){const th=i===0&&MK!=='grav'?34:MK==='grav'?17:14,y=Y(i*FH),w=q.x1-q.x0,a=g.createLinearGradient(0,y,0,y+th);a.addColorStop(0,'#fff6d060');a.addColorStop(.3,'#fff6d000');a.addColorStop(.55,'#10081800');a.addColorStop(1,'#10081878');g.fillStyle=a;g.fillRect(X(q.x0)-3,y,w+6,th);g.fillStyle=MK==='grav'||ICE?'#ffffffd0':'#ffe9b0b0';g.fillRect(X(q.x0)+2,y,w-4,1.6)}
  for(const [a,b] of[[-330,-70],[WW+330,WW+70]]){const q=g.createLinearGradient(X(a),0,X(b),0);q.addColorStop(0,'#0a081000');q.addColorStop(1,'#0a081066');g.fillStyle=q;g.fillRect(X(Math.min(a,b)),Y(FH*3),260,FH*3+400)}
  /* grass on the jungle floors */
  if(MK==='jungle'){g.globalCompositeOperation='source-over';g.lineCap='round';for(let i=0;i<NF;i++)for(const q of F[i])for(let v=q.x0+3;v<q.x1-3;v+=4+hs(v)*7){const h=3+hs(v+i)*6;g.strokeStyle=hs(v*3)<.5?'#58b244':'#83d25c';g.lineWidth=1.7;g.beginPath();g.moveTo(X(v),Y(i*FH)+1.5);g.quadraticCurveTo(X(v),Y(i*FH)-h*.6,X(v)+(hs(v*7)-.5)*7,Y(i*FH)-h);g.stroke()}}
  return c2};
 /* rock layers and soft edges on the far cliffs */
 const farGL=()=>{const c2=GFX.cvs(FCv.width,FCv.height),g=c2.getContext('2d'),w=c2.width,h=c2.height,u=h/FCH*S;g.drawImage(FCv,0,0);g.globalCompositeOperation='source-atop';for(let i=0;i<46;i++){const y=h*(i+hs(i))/46;g.strokeStyle=i%2?'#00000012':'#ffffff16';g.lineWidth=(3+hs(i+5)*9)*u;g.beginPath();for(let v=0;v<=w;v+=50*u)g.lineTo(v,y+Math.sin(v/u*.013+i)*9*u+(hs(v+i)-.5)*7*u);g.stroke()}const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#ffffff20');a.addColorStop(.5,'#ffffff00');a.addColorStop(1,'#00000030');g.fillStyle=a;g.fillRect(0,0,w,h);return c2};
 const TH={jungle:{a:0x5cc0ea,b:0xf4f8dc,g:0xfff0a8,amb:[.485,.48,.47],far:0xe6f0ee},port:{a:0x24124e,b:0xb070cc,g:0xff9ae8,amb:[.40,.37,.47],far:0xb8a0dc},ice:{a:0x4aa4dc,b:0xeefaff,g:0xffffff,amb:[.48,.50,.53],far:0xe4f2ff},g0:{a:0x58b4ee,b:0xe2f8ff,g:0xfff4c0,amb:[.49,.49,.50],far:0xe8f2f4},g1:{a:0x03040c,b:0x2a2d4c,g:0x7fb8ff,amb:[.36,.38,.47],far:0x9aa0c0},g2:{a:0xd84a14,b:0xffd878,g:0xffe080,amb:[.52,.43,.37],far:0xffc8a0}};
 let gk='',gA=null,camPX=0;
 const pickPic=k=>bake('pk'+k,40,46,20,25,S*SG.D*1.4,()=>{x.lineJoin='round';const u=S;S=1;try{x.save();pickD(k);x.restore()}finally{S=u}});
 const gDraw=dt0=>SG.run(W,H,dt=>{const G=SG,D=TH[MK==='grav'?'g'+gi:MK],key=CK+'|'+S,tt=G.t;if(!gA)gA=D.amb.slice();for(let i=0;i<3;i++)gA[i]+=(D.amb[i]-gA[i])*Math.min(1,dt*2);G.amb=gA;
  const far=G.big('far',key,farGL),wt=G.big('world',key,worldGL),pf=.35,lite=MK==='jungle'||ICE||MK==='grav'&&!gi,GA=lite?.55:.85;
  /* sky */
  G.grad(0,0,W,H,D.a,D.b);const sx=W*.84,sy=H*.2;
  if(MK==='grav'&&gi===1||MK==='port')for(let k=0;k<60;k++){const u=((k*137-camX*.1*S)%W+W)%W,v=(k*71)%(H*.75),z=1+hs(k)*2.2;G.spr('disc',u,v,z,z,0,0xffffff,.35+.5*Math.abs(Math.sin(tt*1.6+k)))}
  if(MK==='grav'&&gi===1){G.spr('glow',sx,sy,210,210,0,0x4a90ff,.7,1);G.put(bake('earth',80,80,40,40,G.D,()=>{const q=x.createRadialGradient(-12,-12,4,0,0,36);q.addColorStop(0,'#7ec8ff');q.addColorStop(.7,'#2f78d8');q.addColorStop(1,'#0c2a66');x.fillStyle=q;x.beginPath();x.arc(0,0,36,0,7);x.fill();x.clip();x.fillStyle='#4cc06bd0';for(const [a,b,c2,d] of[[-14,-8,15,10],[12,10,12,16],[6,-24,12,6],[-18,20,9,6]]){x.beginPath();x.ellipse(a,b,c2,d,.4,0,7);x.fill()}x.fillStyle='#ffffff90';for(const [a,b,c2] of[[-4,-14,18],[8,4,16],[-10,12,14]]){x.beginPath();x.ellipse(a,b,c2,2.4,.2,0,7);x.fill()}}),sx,sy)}
  else if(MK==='port'){G.spr('glow',sx,sy,300,300,0,0xff8ae8,.6,1);G.spr('disc',sx,sy,58,58,0,0xffe0fa,1);G.spr('soft',sx-10,sy-6,34,30,0,0xe0a8e0,.4)}
  else{const big=MK==='grav'&&gi===2;G.spr('glow',sx,sy,big?640:380,big?640:380,0,D.g,lite?.45:.6,1);G.spr('disc',sx,sy,big?120:54,big?120:54,0,0xfffbe0,1);for(let i=0;i<5;i++){const a=1.75+i*.24+.03*Math.sin(tt*.3+i),L=H*1.6,c0=Math.cos(a),s0=Math.sin(a),w=30+12*(i%2);G.quad(G.C.ray,sx-s0*6,sy+c0*6,sx+s0*6,sy-c0*6,sx+c0*L+s0*w*2,sy+s0*L-c0*w*2,sx+c0*L-s0*w*2,sy+s0*L+c0*w*2,D.g,(lite?.2:.34)*(.7+.3*Math.sin(tt*.6+i*2)),1)}}
  if(!(MK==='grav'&&gi===1))for(let i=0;i<6;i++){const z=.5+.5*hs(i),w=(190+150*hs(i+9))*z,n=W+w*2,u=((hs(i+20)*n+tt*7*z-camX*.1*z*S)%n+n)%n-w;G.spr('cloud',u,H*(.06+hs(i+3)*.34)+camH*.06*S,w,w*.4,0,MK==='port'?0xd8a8f0:gi===2?0xffd8a0:0xffffff,MK==='port'?.35:.7)}
  /* far cliffs, falling water, mist */
  G.picture(far,-camX*pf*S-460*S,camH*pf*S,FCW,FCH,.9,1,D.far);
  for(let k=1;k<9;k+=3){const wx=(k*420-camX*pf+133)*S,top=H-(310+((k*73)%140)-camH*pf)*S;if(wx<-60||wx>W+60)continue;for(let j=0;j<11;j++){const u=(tt*(.5+.12*(j%3))+j*.21)%1;G.spr('streak',wx+(hs(j+k)-.5)*20*S,top+u*(H-top+40),70*S,5*S,PI/2,0xffffff,.65*Math.min(1,u*8),1)}for(let j=0;j<4;j++)G.spr('puff',wx+Math.sin(tt+j*2)*22*S,H-20*S-j*16*S,(110+24*Math.sin(tt*1.7+j))*S,70*S,j+tt*.2,0xffffff,.3)}
  G.grad(0,H*.45,W,H*.55,D.b,D.b,0);{const q=G.C.ray;G.quad({u:q.u,v:q.V,U:q.U,V:q.v},-W*.3,H*.35,W*1.3,H*.35,W*1.3,H,-W*.3,H,D.b,.5)}
  G.world(S,-camX*S,H+camH*S);G.picture(wt,WX0,-WH1,WCW/S,WCH/S,1);
  const vx0=camX-60,vx1=camX+VWW+60,vis=(a,h)=>a>vx0&&a<vx1&&h>camH-80&&h<camH+VWH+80;
  /* weather of each map */
  if(!G.calm()&&Math.random()<dt*(ICE||MK==='grav'?14:5)){const a=camX+Math.random()*VWW*1.1,top=-(camH+VWH+20);if(ICE)G.add({k:Math.random()<.4?'flake':'disc',x:a,y:top,vx:rnd(-40,-5),vy:rnd(50,110),s:rnd(3,9),d:rnd(4,6),c:0xffffff,a:.85,vr:rnd(-1,1),l:1});
   else if(MK==='jungle')G.add({k:'leaf',x:a,y:top,vx:rnd(-50,-10),vy:rnd(40,75),s:rnd(8,13),d:7,c:[0x6cc04a,0x9ad05a,0xe0b04a][Math.floor(Math.random()*3)],a:.9,r:Math.random()*6,vr:rnd(-2,2),l:1});
   else if(MK==='port')G.add({k:'glow',x:a,y:-(camH+Math.random()*VWH),vx:rnd(-12,12),vy:rnd(-22,-4),s:rnd(8,18),d:rnd(2,4),c:Math.random()<.5?0xff8af0:0x8ac0ff,a:.7,add:1,fade:1,l:1});
   else if(gi===2)G.add({k:'glow',x:a,y:-camH+10,vx:rnd(-20,20),vy:rnd(-150,-70),s:rnd(6,13),d:rnd(2,3.5),c:0xffa030,a:.9,add:1,fade:1,l:1});else if(gi===1)G.add({k:'disc',x:a,y:-(camH+Math.random()*VWH),vx:rnd(-5,5),vy:rnd(-14,-3),s:rnd(2,4),d:rnd(3,5),c:0xc8d4ff,a:.5,fade:1,l:1});else G.add({k:'flake',x:a,y:top,vx:rnd(-20,5),vy:rnd(40,70),s:rnd(4,8),d:7,c:0xffffff,a:.8,vr:rnd(-1,1),l:1})}
  G.parts(1);
  for(const p of pads){const px=p.x,py=-p.lv*FH,cc=G.hx(p.c);p.b=Math.max(0,p.b-dt0);if(p.b>.25&&!p._f){p._f=1;G.ring(px,py-10,44,cc,.35);G.sparks(px,py-8,14,cc,330,-PI/2,.5)}if(p.b<=0)p._f=0;if(!vis(px,-py))continue;const ex=p.b>0?7:0;G.light(px,py-14,120,cc,.6);G.spr('glow',px,py-6,100,60,0,cc,.7,1);
   G.quad({u:G.C.ray.u,v:G.C.ray.V,U:G.C.ray.U,V:G.C.ray.v},px-20,py-74,px+20,py-74,px+15,py-2,px-15,py-2,cc,.9,1);for(let k=0;k<3;k++){const u=(tt*.9+k/3)%1;G.spr('thin',px,py-6-u*58,36*(1-u*.3),11*(1-u*.3),0,cc,(1-u)*.9,1)}
   G.put(bake('pad'+p.c,48,26,24,18,S*G.D*1.4,()=>{x.fillStyle='#23262e';x.beginPath();x.ellipse(0,1,21,6.5,0,0,7);x.fill();const q=x.createLinearGradient(0,-8,0,4);q.addColorStop(0,'#8a92a4');q.addColorStop(1,'#343842');x.fillStyle=q;x.beginPath();x.ellipse(0,-2,20,6,0,0,7);x.fill();x.fillStyle=p.c;x.beginPath();x.ellipse(0,-5,16,4.6,0,0,7);x.fill();x.fillStyle='#ffffff90';x.beginPath();x.ellipse(-3,-6.4,9,1.6,0,0,7);x.fill()}),px,py-ex,1,1+ex*.05,0,1,.4)}
  for(const pr of portals)for(const [q,col] of[[pr.a,pr.c[0]],[pr.b,pr.c[1]]]){const px=q.x,py=-q.h,cc=G.hx(col),pu=1+.05*Math.sin(tt*4);if(!vis(px,q.h))continue;G.light(px,py,190,cc,.9);G.spr('glow',px,py,130*pu,190*pu,0,cc,.9,1);G.spr('disc',px,py,38,74,0,0x0a0420,.9);
   const c0=G.C.spiral;for(const [z,sp,al] of[[1,2.6,1],[.72,-3.4,.8]]){const a=tt*sp,ca=Math.cos(a),sa=Math.sin(a),w=20*z,h=38*z,P4=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[px+(u*ca-v*sa)*w,py+(u*sa+v*ca)*h]);G.quad(c0,...P4[0],...P4[1],...P4[2],...P4[3],z===1?cc:0xffffff,al,1)}G.spr('thin',px,py,42*pu,80*pu,0,cc,1,1);G.spr('thin',px,py,39*pu,76*pu,0,0xffffff,.7);
   if(Math.random()<dt*18){const a=Math.random()*6.28;G.add({k:'glow',x:px+Math.cos(a)*46,y:py+Math.sin(a)*66,vx:-Math.cos(a)*70,vy:-Math.sin(a)*100,s:12,s1:4,d:.55,c:cc,a:1,add:1})}}
  for(const p of pick){if(p.t<0||!vis(p.x,p.lv*FH))continue;const px=p.x,py=-p.lv*FH-22-Math.sin(T*4+p.x)*3,cc={rf:0xff8a2a,sp:0xffe04a,sh:0x6ad4ff}[p.k],u=(tt*.8+p.x*.01)%1;G.light(px,py,100,cc,lite?.25:.55);G.spr('soft',px,-p.lv*FH,30,8,0,0x100a08,.45);G.spr('ring',px,-p.lv*FH-1,20+u*40,(20+u*40)*.3,0,cc,(1-u)*.9,1);G.spr('glow',px,py,84,84,0,cc,GA,1);const z=1.15+.06*Math.sin(tt*5);G.put(pickPic(p.k),px,py,z,z,Math.sin(tt*2+p.x)*.12)}
  /* monkeys */
  for(const e of P){if(e.dead>0){if(!e._dd){e._dd=1;const bx=Math.max(camX+30,Math.min(camX+VWW-30,e.x)),by=-Math.max(camH+20,Math.min(camH+VWH-20,e.h));G.boom(bx,by,52,{g:500,sh:e.pi===0||(e.last&&e.last.by.pi===0)?.7:.25,nosmoke:1});G.bits(bx,by,14,['star','ban'],0xffffff,420,500,{s:15})}continue}e._dd=0;const px=e.x,py=-e.h;if(!vis(px,e.h))continue;
   let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH+.01));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const k=Math.max(.2,1-(e.h-fl*FH)/260);G.spr('soft',px,-fl*FH+1,42*k,11*k,0,0x0c0808,.62*k)}
   if(e._on===null&&e.on)G.puffs(px,py,6,MK==='jungle'?0xd8c090:0xf4f8ff,12);if(e._on&&!e.on&&e.vh>200)G.puffs(px,py,4,0xf0ead8,10);e._on=e.on;
   if(e.on&&Math.abs(e.vx)>140){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.12;G.puffs(px-Math.sign(e.vx)*10,py,1,MK==='jungle'?0xd8c090:0xffffff,9,{a:.4});if(ICE)G.sparks(px-Math.sign(e.vx)*8,py,2,0xc8f0ff,140,e.vx>0?PI+.5:-.5,.3,2)}}
   if(e.kb>0&&!e.on){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.03;G.add({k:'puff',x:px,y:py-24,s:18,s1:40,d:.45,c:0xffffff,a:.5,r:Math.random()*6})}}
   if(e.fall)for(const d of[-9,0,9])G.spr('streak',px+d,py-100-Math.abs(d)*2,74,6,PI/2,0xffffff,.8,1);
   if(e.rf>0){G.light(px,py-28,110,0xff8020,.6);G.spr('glow',px,py-28,120,120,0,0xff6a10,.6+.2*Math.sin(T*18),1);if(Math.random()<dt*26)G.add({k:'fire',ramp:1,x:px+rnd(-16,16),y:py-rnd(0,40),vy:-70,s:13,s1:4,d:.35,a:.8,r:Math.random()*6})}
   if(e.sp>0)for(let k=0;k<4;k++)G.spr('streak',px-e.face*(28+k*4),py-8-k*11,44,5,e.face>0?0:PI,0xffe066,.85,1);
   const mvA=e.on?Math.min(1,Math.abs(e.vx)/120):0,WQ=e.on?Math.round(Math.sin(T*14)*mvA*2)*12:(e.vh>0?24:12),RI=window.rotImg&&(rotImg(e.eq,null,e.face>0?90:270,0,1,WQ,1)||rotImg(e.eq,null,e.face>0?90:270,0,1,0,1)),PK=PKS[e.eq.kind]||1,K=.38*PK,m=G.monkey(RI,e.pi,K*S),sq=1-e.sq*1.5,bob=-Math.abs(Math.sin(T*14))*mvA*3,hitF=e.kb>.3?.35:0;
   if(e.pi===0)G.light(px,py-28,120,0xfff0d0,.18);
   G.xf=e.pi===0&&window.DNC?DNCT(px,py,62):null;
   if(m)G.put(m,px,py+bob+2,K*(2-sq),K*sq,e.kb>0?-e.face*Math.min(.5,e.kb):e.vx*.0003,1,.75,hitF);else G.spr('disc',px,py-24,20,44,0,G.hx(e.col),1);
   if(!e.fall){const k=WK(e),a=e.pi===0?myAim(e):e.aim,fa=Math.cos(a)<0?-1:1,hx0=px+fa*4,hy=py-28*PK;if(!(k==='boom'&&e.boom)){const c0=bake('wp'+k,84,40,32,18,S*G.D*1.3,()=>x.drawImage((wDraw(k,0),WC[k]),-32,-18,84,40)),u=PK*.9*(k==='mall'?1.2:1);
     if(k==='mall'){const p=malPose(e),f=p.f,z=PK*.9*p.z,ra=f>0?p.r:PI-p.r;if(p.dn>0&&p.bk<=0)for(let j=0;j<7;j++){const w=-1.6+(p.r+1.6)*j/6,wa=f>0?w:PI-w;G.spr('streak',hx0+Math.cos(wa)*(p.ext+26),hy+Math.sin(wa)*(p.ext+26),34,20,wa+f*PI/2,0xffffff,.12+.1*j,1)}G.put(c0,hx0+Math.cos(ra)*p.ext,hy+Math.sin(ra)*p.ext,z,z*f,ra,1,.6)}
     else{if(k!==e._k||(e.cd||0)>(e._cd||0)+.03)e._rc=1;e._k=k;e._cd=e.cd;e._rc=Math.max(0,(e._rc||0)-dt*7);const rc=e._rc*6;G.put(c0,hx0-Math.cos(a)*rc,hy+Math.sin(a)*rc,u,u*fa,-a,1,.6)}}}
   G.xf=null;
   if(e.sh>0||e.spawnSh>0){const bl=e.sh>1.2||Math.sin(T*20)>0?1:.45;G.light(px,py-28,100,0x4ab0ff,.4);G.spr('bub',px,py-28,86,86,tt*.4,0x5ab8ff,.95*bl);G.spr('bub',px,py-28,86,86,-tt*.25,0x3070ff,.6*bl,1);G.spr('soft',px-13,py-48,24,13,-.6,0xffffff,.6*bl,1)}
   if(e.pi===0){const by=py-84-Math.sin(T*6)*2,cc=G.hx(e.col);G.quad(G.C.px,px-10,by-2,px+10,by-2,px,by+12,px,by+12,0xffffff,1);G.quad(G.C.px,px-7,by-.4,px+7,by-.4,px,by+9,px,by+9,cc,1)}
   G.label((NAMES[e.pi]||'')+' · '+(e.lv+1),px,py-(e.pi===0?97:78),12,e.col,3)}
  /* shots */
  {const TC={pst:0xffd21a,shot:0xff7a1a,snp:0x33d6ff,lnch:0xff4a2a,clus:0xff3df2,sling:0x9dff2e};for(const q of trc){const dx=q.x1-q.x,dy=q.h-q.h1,L=Math.hypot(dx,dy);if(L<2)continue;const k=Math.min(1,q.l/.28),a=Math.atan2(dy,dx),mx=q.x+dx/2,my=-q.h+dy/2;G.quad(G.C.px,...[[-L/2,-1.6*k],[L/2,-1.6*k],[L/2,1.6*k],[-L/2,1.6*k]].flatMap(([u,v])=>[mx+u*Math.cos(a)-v*Math.sin(a),my+u*Math.sin(a)+v*Math.cos(a)]),0xffffff,k);G.spr('streak',mx,my,L*1.05,22*k,a,0x33d6ff,.9*k,1);G.spr('glow',q.x1,-q.h1,54*k,54*k,0,0x7fe6ff,k,1)}
   for(const s of shots){const c=TC[s.k]||0xffe600,v=Math.hypot(s.vx,s.vh)||1,a=Math.atan2(-s.vh,s.vx),ux=s.vx/v,uy=-s.vh/v,px=s.x,py=-s.h,sn=s.k==='snp',L=Math.min((s.d||0)+8,sn?200:s.k==='shot'?32:62),w=s.k==='shot'?9:13;G.light(px,py,sn?110:s.k==='shot'?48:80,c,lite?.22:.5);
    G.spr('streak',px-ux*L/2,py-uy*L/2,L,w*1.5,a,c,.95,1);G.spr('streak',px-ux*L*.3,py-uy*L*.3,L*.6,w*.6,a,0xffffff,.95,1);G.spr('glow',px,py,sn?60:s.k==='shot'?28:46,sn?60:s.k==='shot'?28:46,0,c,GA,1);
    if(s.k==='lnch'){s._e=(s._e||0)+dt;while(s._e>.022){s._e-=.022;G.add({k:'fire',ramp:1,x:px-ux*15,y:py-uy*15,vx:-ux*40,vy:-uy*40,s:15,s1:5,d:.18,a:.9,r:Math.random()*6});G.add({k:'puff',x:px-ux*16,y:py-uy*16,vx:rnd(-9,9),vy:rnd(-14,2),s:11,s1:34,d:rnd(.5,.9),c:0xd8d0c8,a:.45,lit:.6,r:Math.random()*6})}
     G.put(bake('rkt',46,20,24,10,S*G.D*1.4,()=>{x.lineJoin='round';x.strokeStyle='#4a120a';x.lineWidth=1.8;x.fillStyle='#8a1a10';x.beginPath();x.moveTo(-18,-8);x.lineTo(-8,-4);x.lineTo(-8,4);x.lineTo(-18,8);x.closePath();x.stroke();x.fill();const q=x.createLinearGradient(0,-6,0,6);q.addColorStop(0,'#ff8a6a');q.addColorStop(.5,'#e8402a');q.addColorStop(1,'#8a1a10');x.fillStyle=q;x.beginPath();x.moveTo(-15,-5);x.lineTo(6,-6);x.quadraticCurveTo(17,-3,19,0);x.quadraticCurveTo(17,3,6,6);x.lineTo(-15,5);x.closePath();x.stroke();x.fill();x.fillStyle='#fff3b0';x.fillRect(-4,-5.4,4,10.8)}),px,py,1,1,a)}
    else if(sn)G.spr('disc',px,py,16,6,a,0xf0fcff,1);else if(s.k==='shot')G.spr('disc',px,py,7,4.4,a,0xfff0b0,1);else G.spr('ban',px,py,s.k==='sling'?22:s.k==='clus'?14:18,s.k==='sling'?17:s.k==='clus'?10.5:13.5,s.k==='sling'?tt*14:a,0xffffff,1)}}
  for(const b of[...P.map(e=>e.boom),...BX]){if(!b)continue;const px=b.x,py=-b.h;G.light(px,py,110,0xffd040,lite?.25:.6);G.spr('glow',px,py,92,92,0,0xffc020,GA,1);b._e=(b._e||0)+dt;if(b._e>.02){b._e=0;G.add({k:'glow',x:px,y:py,s:32,s1:8,d:.35,c:0xffb820,a:.7,add:1})}G.put(bake('wpboom',84,40,32,18,S*G.D*1.3,()=>x.drawImage((wDraw('boom',0),WC.boom),-32,-18,84,40)),px,py,1.1,1.1,b.spin);G.spr('ring',px,py,54,54,0,0xfff0b0,.5,1)}
  /* new effects of this frame become particles */
  for(const f of fx){const px=f.x,py=-f.h;if(f.flash){G.flash(px,py,170,0xffc060,.8,.1);G.add({k:'flash',x:px+Math.cos(f.a)*12,y:py-Math.sin(f.a)*12,s:56,ar:.75,r:-f.a,d:.07,c:0xffe08a,a:1,add:1});G.add({k:'glow',x:px,y:py,s:70,s1:40,d:.09,c:0xfff0c0,a:1,add:1});G.puffs(px,py,2,0xf0e8d8,9,{vx:Math.cos(f.a)*50,vy:-Math.sin(f.a)*50,a:.35})}
   else if(f.exp)G.boom(px,py,f.r*.8,{g:500,sh:.6});else if(f.ring)G.ring(px,py,f.c?46:40,G.hx(f.c||'#8fe0ff'),.35);
   else if(f.txt)G.text(px,py,f.txt,f.txt==='SQUEAK!'?'#ff5d8a':'#ffd23f',f.txt==='BOOM!'?24:19,.95);
   else G.add({k:Math.random()<.35?'star':'chunk',x:px,y:py,vx:f.vx*1.5,vy:-f.vh*1.4,g:600,dr:.5,s:rnd(6,11),d:rnd(.35,.6),c:0xffffff,a:1,r:Math.random()*6,vr:rnd(-10,10)})}fx.length=0;
  G.parts();G.texts()});
 let hudN=0;const draw=dt=>{cacheUp();const G2=!!(SG&&SG.ok&&CM===3&&gDraw(dt));if(G2){/* texts and boxes change slowly: 10 times a second, every frame only while aiming */const am=PH?!!(aimSt&&Math.hypot(aimSt.dx,aimSt.dy)>.3)||fireHeld:mouse.on;if(!am&&phase==='play'&&!gWarn&&!(P[0].dead>0)&&hudN++%3)return;x.clearRect(0,0,W,H)}
  if(!G2){bg();if(CM!==3)platD();
  for(const p of pads){const px=SX(p.x),py=SY(p.lv*FH),ex=p.b>0?6:0;p.b=Math.max(0,p.b-dt);x.save();if(GLOW){x.shadowColor=p.c;x.shadowBlur=14}x.fillStyle='#3a3e48';x.beginPath();x.ellipse(px,py-2*S,20*S,6*S,0,0,7);x.fill();x.fillStyle=p.c;x.beginPath();x.ellipse(px,py-(5+ex)*S,16*S,4.5*S,0,0,7);x.fill();x.shadowBlur=0;
   x.globalAlpha=.35+.2*Math.sin(T*5+p.x);const g=x.createLinearGradient(0,py-40*S,0,py);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,p.c);x.fillStyle=g;x.fillRect(px-14*S,py-40*S,28*S,36*S);x.restore()}
  for(const pr of portals)for(const [pt_,col] of[[pr.a,pr.c[0]],[pr.b,pr.c[1]]]){const px=SX(pt_.x),py=SY(pt_.h);x.save();x.translate(px,py);if(GLOW){x.shadowColor=col;x.shadowBlur=18}x.strokeStyle=col;x.lineWidth=5*S;x.beginPath();x.ellipse(0,0,18*S,36*S,0,0,7);x.stroke();x.shadowBlur=0;x.fillStyle=col+'55';x.fill();
   x.strokeStyle='#ffffffaa';x.lineWidth=2*S;x.beginPath();x.ellipse(0,0,10*S,26*S,T*3%7,0,4);x.stroke();x.restore()}
  for(const p of pick){const px=SX(p.x),py=SY(p.lv*FH)-(20+Math.sin(T*4+p.x)*3)*S;x.save();x.translate(px,py);if(GLOW){x.shadowColor=p.k==='sp'?'#ffe066':'#8fe0ff';x.shadowBlur=12}
   pickD(p.k);x.restore()}
  /* monkeys */
  for(const e of P){if(e.dead>0)continue;const px=SX(e.x),py=SY(e.h);if(px<-80||px>W+80||py<-120||py>H+80)continue;
   if(e.fall){x.strokeStyle='#ffffff88';x.lineWidth=2*S;x.beginPath();x.moveTo(px-8*S,py-70*S);x.lineTo(px-8*S,py-110*S);x.moveTo(px+8*S,py-70*S);x.lineTo(px+8*S,py-120*S);x.stroke()}
   if(!e.on&&!e.fall){let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const gap=e.h-fl*FH,k=Math.max(.25,1-gap/260);x.fillStyle=`rgba(0,0,0,${.28*k})`;x.beginPath();x.ellipse(px,SY(fl*FH),16*S*k,4*S*k,0,0,7);x.fill()}}
   if(e.rf>0){x.save();x.globalAlpha=.55+.25*Math.sin(T*18);x.strokeStyle='#ff7a1a';x.lineWidth=3*S;x.setLineDash([5*S,5*S]);x.lineDashOffset=-T*40*S;x.beginPath();x.arc(px,py-28*S,38*S,0,7);x.stroke();x.restore()}
   if(e.sp>0){x.strokeStyle='#ffe066';x.lineWidth=2*S;x.beginPath();for(let k=0;k<3;k++){x.moveTo(px-e.face*(16+k*6)*S,py-(14+k*10)*S);x.lineTo(px-e.face*(30+k*6)*S,py-(14+k*10)*S)}x.stroke()}
   const mvA=e.on?Math.min(1,Math.abs(e.vx)/120):0,WQ=e.on?Math.round(Math.sin(T*14)*mvA*2)*12:(e.vh>0?24:12),RI=window.rotImg&&(rotImg(e.eq,null,e.face>0?90:270,0,1,WQ,1)||rotImg(e.eq,null,e.face>0?90:270,0,1,0,1));
   const PK=PKS[e.eq.kind]||1,K=.38*S*PK;
   if(RI){const sq=1-e.sq*1.5,bob=-Math.abs(Math.sin(T*14))*mvA*3*S;x.save();x.translate(px,py);if(e.pi===0&&window.DNC)DNCX(x,62*S);if(e.kb>0)x.rotate(-e.face*Math.min(.5,e.kb));x.scale(2-sq,sq);x.drawImage(RI,-52*K,-162*K+bob+2*S,104*K,162*K);x.restore()}
   else{x.fillStyle=e.col;x.beginPath();x.ellipse(px,py-24*S,10*S,22*S,0,0,7);x.fill()}
   /* weapon in hand */
   if(!e.fall){const k=WK(e),a=e.pi===0?myAim(e):e.aim,fa=Math.cos(a)<0?-1:1;x.save();if(e.pi===0&&window.DNC)DNCP(x,px,py,62*S);x.translate(px+fa*4*S,py-28*S*PK);
    const mp=k==='mall'?malPose(e):null;if(mp){x.scale(mp.f,1);if(mp.dn>0&&mp.bk<=0){x.strokeStyle='#ffffff99';x.lineWidth=7*S;x.lineCap='round';x.beginPath();x.arc(0,0,(mp.ext+30)*S,-1.5,mp.r);x.stroke()}x.rotate(mp.r);x.translate(mp.ext*S,0)}
    else{x.rotate(fa<0?a-PI:a);x.scale(fa,1);if(k==='boom'&&e.boom){x.restore();continue}}
    wDraw(k,S*PK*.9*(mp?mp.z:1));x.restore()}
   if(e.sh>0||e.spawnSh>0){x.strokeStyle=Math.sin(T*20)>0||e.sh>1.2?'#8fe0ff':'#ffffff';x.lineWidth=3*S;x.globalAlpha=.75;x.beginPath();x.arc(px,py-28*S,34*S,0,7);x.stroke();x.globalAlpha=1}
   if(e.pi===0){const by=py-(76+Math.sin(T*6)*2)*S;x.fillStyle=e.col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*S);x.lineTo(px-7*S,by);x.lineTo(px+7*S,by);x.closePath();x.fill();x.stroke()}
   x.font=`700 ${11*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#0b0826';const lb=(NAMES[e.pi]||'')+' · '+(e.lv+1),ly=py-(e.pi===0?90:74)*S;x.fillStyle=e.col;x.strokeText(lb,px,ly);x.fillText(lb,px,ly)}
  }
  /* aim line (user 2026-12-16): sniper, pistol and slingshot show the shot path; the launcher shows its whole arc and where it lands. Phone: while the right stick is held. Computer: always */
  {const me=P[0],k=WK(me),aimOn=PH?!!(aimSt&&Math.hypot(aimSt.dx,aimSt.dy)>.3):mouse.on;
   if(aimOn&&canShoot(me)&&(k==='snp'||k==='pst'||k==='sling'||k==='lnch')){const a=me.aim,w=WP[k];let px=me.x+Math.cos(a)*30,ph=handH(me)+Math.sin(a)*30;
    let sp=w.sp,g=0;if(k==='lnch')g=w.arc;if(k==='sling'){const q=Math.max(.15,Math.min(1,me.chg));sp=450+950*q;g=.95-.9*q}
    let vx=Math.cos(a)*sp,vh=Math.sin(a)*sp,d=0,tl=null;if(k==='lnch'){const v=lnchV(me,a);px=v.x;ph=v.h;vx=v.vx;vh=v.vh;tl=v.L}const rng=k==='snp'?1400:k==='pst'?w.rng:2000,pts=[[px,ph]];let land=null;
    for(let i=0;i<260;i++){const dt2=.012,ox=px,oh=ph;vh-=G0*gm()*g*dt2;px+=vx*dt2;ph+=vh*dt2;d+=Math.hypot(px-ox,ph-oh);pts.push([px,ph]);
     if(k==='lnch'&&vh<0){const L=Math.floor(oh/FH+1e-6);if(L>=0&&L<NF&&!(tl!=null&&L>tl)&&L*FH<=oh&&L*FH>ph&&segAt(L,px,0)){land=[px,L*FH];break}}
     if(d>rng||ph<-400||px<-KOX-200||px>WW+KOX+200)break}
    x.save();x.lineCap='round';if(me.rl>.08)x.globalAlpha=.3;x.strokeStyle=k==='snp'?'#ff5d5dcc':'#ffffffcc';x.lineWidth=(k==='snp'?2:2.5)*S;x.setLineDash(k==='lnch'||k==='sling'?[2*S,7*S]:[8*S,6*S]);x.beginPath();pts.forEach(([a2,b2],i)=>x[i?'lineTo':'moveTo'](SX(a2),SY(b2)));x.stroke();x.setLineDash([]);
    if(land){x.strokeStyle='#ff5d5d';x.fillStyle='#ff5d5d33';x.lineWidth=2*S;x.beginPath();x.ellipse(SX(land[0]),SY(land[1]),WP.lnch.splash*S,WP.lnch.splash*.3*S,0,0,7);x.fill();x.stroke();x.beginPath();x.arc(SX(land[0]),SY(land[1]),4*S,0,7);x.fillStyle='#ff5d5d';x.fill()}
    else if(k==='snp'&&pts.length){const [a2,b2]=pts[pts.length-1];x.fillStyle='#ff5d5d';x.beginPath();x.arc(SX(a2),SY(b2),3*S,0,7);x.fill()}
    x.restore()}
   /* shotgun range (user): a fan showing the spread and how far the pellets reach, before shooting */
   if(aimOn&&canShoot(me)&&k==='shot'){const a=me.aim,w=WP.shot,cx=SX(me.x+Math.cos(a)*30),cy=SY(handH(me)+Math.sin(a)*30),R=w.rng*S,a0=-a-w.spr,a1=-a+w.spr;x.save();
    x.fillStyle='rgba(255,122,26,.2)';x.strokeStyle='#ff9a3acc';x.lineWidth=2*S;x.setLineDash([6*S,5*S]);x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a1);x.closePath();x.fill();x.stroke();
    x.setLineDash([]);x.strokeStyle='#ffffff88';x.lineWidth=1.5*S;x.beginPath();x.arc(cx,cy,R*.5,a0,a1);x.stroke();x.restore()}
   /* boomerang aim line (user): the whole curved path out and back, same physics as the real throw */
   if(aimOn&&canShoot(me)&&k==='boom'&&!me.boom){const a=me.aim,hx0=me.x,hh0=handH(me);const sb={x:hx0+Math.cos(a)*18,h:hh0+Math.sin(a)*18,vx:Math.cos(a)*WP.boom.sp,vh:Math.sin(a)*WP.boom.sp,t:0,sd:boomSd(me,a)};const pts=[[sb.x,sb.h]];
    for(let i=0;i<270;i++){const {d}=boomStep(sb,hx0,hh0,.012);pts.push([sb.x,sb.h]);if(sb.t>.4&&d<26)break}
    x.save();x.lineCap='round';x.strokeStyle='#ffd23fdd';x.lineWidth=2.5*S;x.setLineDash([6*S,6*S]);x.beginPath();pts.forEach(([a2,b2],i)=>x[i?'lineTo':'moveTo'](SX(a2),SY(b2)));x.stroke();x.setLineDash([]);
    let far=0,fd=0;pts.forEach(([a2,b2],i)=>{const dd=Math.hypot(a2-hx0,b2-hh0);if(dd>fd){fd=dd;far=i}});const fp=pts[far],fq=pts[Math.min(pts.length-1,far+3)];
    x.translate(SX(fp[0]),SY(fp[1]));x.rotate(Math.atan2(SY(fq[1])-SY(fp[1]),SX(fq[0])-SX(fp[0])));x.fillStyle='#ffd23f';x.strokeStyle='#7a5a08';x.lineWidth=1.2*S;x.beginPath();x.moveTo(7*S,0);x.lineTo(-5*S,-5*S);x.lineTo(-5*S,5*S);x.closePath();x.fill();x.stroke();x.restore()}}
  /* slingshot pull meter */
  {const me=P[0];if(WK(me)==='sling'&&fireHeld&&canShoot(me)){const px=SX(me.x),py=SY(me.h)-100*S;x.fillStyle='#0008';x.fillRect(px-22*S,py,44*S,6*S);x.fillStyle='#ffd23f';x.fillRect(px-22*S,py,44*S*Math.min(1,me.chg),6*S)}}
  if(!G2){/* shots */
  /* shot trails (user: make shots easy to notice): a bright coloured streak + white core behind each shot, no blur so phones stay light */
  {const TC={pst:'#ffe600',shot:'#ff6a00',snp:'#33d6ff',lnch:'#ff2e2e',clus:'#ff3df2',sling:'#9dff2e'};x.save();x.lineCap='round';
   for(const q of trc){x.globalAlpha=Math.min(1,q.l/.28);for(const [cl,w] of [['#33d6ff88',9],['#ffffff',3]]){x.strokeStyle=cl;x.lineWidth=w*S*Math.min(1,q.l/.2);x.beginPath();x.moveTo(SX(q.x),SY(q.h));x.lineTo(SX(q.x1),SY(q.h1));x.stroke()}x.globalAlpha=1}
   for(const s of shots){const c=TC[s.k]||'#ffe600',v=Math.hypot(s.vx,s.vh)||1,L=(s.k==='snp'?70:s.k==='shot'?18:34)*S,px=SX(s.x),py=SY(s.h),ex=px-s.vx/v*L,ey=py+s.vh/v*L;
    x.globalAlpha=.55;x.strokeStyle=c;x.lineWidth=(s.k==='shot'?6:9)*S;x.beginPath();x.moveTo(ex,ey);x.lineTo(px,py);x.stroke();
    x.globalAlpha=.95;x.strokeStyle='#fff';x.lineWidth=(s.k==='shot'?2:3)*S;x.beginPath();x.moveTo(ex+(px-ex)*.35,ey+(py-ey)*.35);x.lineTo(px,py);x.stroke();
    x.globalAlpha=.5;x.fillStyle=c;x.beginPath();x.arc(px,py,(s.k==='shot'?6:s.k==='lnch'?13:10)*S,0,7);x.fill()}
   x.restore()}
  for(const s of shots){const px=SX(s.x),py=SY(s.h);x.save();x.translate(px,py);x.rotate(Math.atan2(-s.vh,s.vx));
   if(s.k==='snp'){x.strokeStyle='#bff4ff';x.lineWidth=3*S;x.beginPath();x.moveTo(-40*S,0);x.lineTo(8*S,0);x.stroke();x.fillStyle='#4ac8ff';x.beginPath();x.moveTo(12*S,0);x.lineTo(2*S,-4*S);x.lineTo(2*S,4*S);x.fill()}
   else if(s.k==='lnch'){x.fillStyle='#e8402a';x.strokeStyle='#5a1a10';x.lineWidth=1.2*S;x.beginPath();x.ellipse(0,0,10*S,4.5*S,0,0,7);x.fill();x.stroke();x.fillStyle='#ffb02e';x.beginPath();x.moveTo(-10*S,0);x.lineTo(-18*S-Math.random()*6*S,-3*S);x.lineTo(-18*S-Math.random()*6*S,3*S);x.fill()}
   else if(s.k==='shot'){x.fillStyle=Math.random()<.5?'#ffe066':'#ff9a3a';x.beginPath();x.ellipse(0,0,5*S,2.4*S,0,0,7);x.fill()}
   else{x.fillStyle='#ffd23f';x.strokeStyle='#a87a10';x.lineWidth=1*S;const L=s.k==='clus'?6:s.k==='sling'?10:8;x.beginPath();x.moveTo(-L*S,0);x.quadraticCurveTo(0,L*.5*S,L*S,-1*S);x.quadraticCurveTo(0,1*S,-L*S,0);x.fill();x.stroke()}x.restore()}
  for(const b of [...P.map(e=>e.boom),...BX]){if(!b)continue;x.save();x.translate(SX(b.x),SY(b.h));x.rotate(b.spin);if(GLOW){x.shadowColor='#ffe066';x.shadowBlur=10}wDraw('boom',S);x.restore()}
  /* effects */
  for(const f of fx){f.life-=dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*3));
   if(f.flash){x.fillStyle='#fff6a0';x.beginPath();x.arc(SX(f.x),SY(f.h),8*S,0,7);x.fill()}
   else if(f.exp){const k=1-f.life/.4;x.fillStyle='#ffb02e';x.globalAlpha=Math.max(0,f.life*2);x.beginPath();x.arc(SX(f.x),SY(f.h),f.r*S*(.4+k*.8),0,7);x.fill();x.fillStyle='#ffe066';x.beginPath();x.arc(SX(f.x),SY(f.h),f.r*S*(.2+k*.5),0,7);x.fill()}
   else if(f.ring){x.strokeStyle=f.c||'#8fe0ff';x.lineWidth=3*S;x.beginPath();x.arc(SX(f.x),SY(f.h),(40-f.life*60)*S,0,7);x.stroke()}
   else if(f.txt){f.h+=f.vh*dt;x.fillStyle=f.txt==='SQUEAK!'?'#ff5d8a':'#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=4;x.font=`900 ${(f.big?22:18)*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.strokeText(f.txt,SX(f.x),SY(f.h));x.fillText(f.txt,SX(f.x),SY(f.h))}
   else{f.x+=f.vx*dt;f.h+=f.vh*dt;f.vh-=600*dt;x.fillStyle=f.c||'#fff';x.beginPath();x.arc(SX(f.x),SY(f.h),2.6*S,0,7);x.fill()}x.globalAlpha=1}
  fx=fx.filter(f=>f.life>0)}
  /* my weapon HUD (bottom centre on phone, top centre on computer): icon, name, level, ammo / reload */
  {const me=P[0],w=W_(me),k=WK(me),bw=PH?210:Math.min(300,W*.42),bx=W/2-bw/2,by=H-(PH?46:56);x.save();x.fillStyle='#1a1548cc';x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.roundRect(bx,by,bw,PH?40:48,12);x.fill();x.stroke();
   x.save();x.translate(bx+34,by+26);wDraw(k,1.05);x.restore();x.fillStyle='#fff';x.font='700 14px GalG,GalSans,sans-serif';x.textAlign='right';x.direction='rtl';x.fillText(w.nm,bx+bw-10,by+20);
   x.fillStyle='#ffd23f';x.font='700 12px GalG,GalSans,sans-serif';x.fillText(`נשק ${me.lv+1}/${NW}`,bx+bw-10,by+38);x.direction='ltr';
   if(me.rf>0){x.fillStyle='#ff7a1a';x.font='800 12px GalG,GalSans,sans-serif';x.textAlign='left';x.fillText('🔥 ריסוס '+Math.ceil(me.rf),bx+70,by+38)}
   else if(me.rl>0){x.fillStyle='#ffffff33';x.fillRect(bx+70,by+30,bw-170,7);x.fillStyle='#ffd23f';x.fillRect(bx+70,by+30,(bw-170)*(1-me.rl/w.rl),7)}
   else if(k!=='boom'&&k!=='mall'){const n=Math.min(12,w.mag);for(let i=0;i<n;i++){x.fillStyle=i<Math.ceil(me.ammo*n/w.mag)?'#ffd23f':'#ffffff33';x.beginPath();x.arc(bx+76+i*9,by+34,3.2,0,7);x.fill()}}
   x.restore()}
  /* gravity banner + warning (user: 3 s warning) */
  if(MK==='grav'){x.save();x.textAlign='center';x.lineWidth=5;x.strokeStyle='#1d2340';const warn=gWarn>0;x.font=`700 ${warn||gBan>0?24:14}px GalG,GalSans,sans-serif`;x.fillStyle=warn?(Math.sin(T*12)>0?'#ff5d5d':'#ffd23f'):gBan>0?'#ffd23f':'#fff';
   const tx=warn?`⚠ ${GRV[nextG].nm} בעוד ${Math.ceil(gWarn)}`:GRV[gi].nm,yy=warn||gBan>0?H*.24:(PH?22:72);x.strokeText(tx,W/2,yy);x.fillText(tx,W/2,yy);x.restore()}
  /* my respawn countdown (3 s) */
  {const me=P[0];if(me.dead>0&&!ended){const n=Math.ceil(me.dead);x.save();x.textAlign='center';x.font=`800 ${26*Math.max(.8,S)}px GalG,GalSans,sans-serif`;x.lineWidth=5;x.strokeStyle='#0b0826';x.fillStyle='#fff';const t='חוזרים בעוד '+n;x.strokeText(t,W/2,H*.42);x.fillText(t,W/2,H*.42);x.restore()}}
  /* minimap */
  {const mw=Math.min(130,W*.17),mh=mw*.42,mx=10,my=Math.min(70,H*.16),sx=mw/(WW+2*KOX),sy=mh/(FH*NF+120);x.save();x.fillStyle='#0b0826aa';x.beginPath();x.roundRect(mx-4,my-4,mw+8,mh+8,6);x.fill();x.strokeStyle='#ffffff77';x.lineWidth=1.5;
   const MX=v=>mx+(v+KOX)*sx,MY=h=>my+mh-(h+40)*sy;for(let i=0;i<NF;i++)for(const q of F[i]){x.beginPath();x.moveTo(MX(q.x0),MY(i*FH));x.lineTo(MX(q.x1),MY(i*FH));x.stroke()}
   for(const e of P){if(e.dead>0)continue;x.fillStyle=e.col;x.beginPath();x.arc(MX(Math.max(-KOX,Math.min(WW+KOX,e.x))),MY(Math.max(-40,Math.min(FH*NF+80,e.h+20))),e.pi===0?4:3,0,7);x.fill();if(e.pi===0){x.strokeStyle='#fff';x.stroke()}}x.restore()}
  if(phase==='cd'){x.fillStyle='#0b0826aa';x.fillRect(0,H*.3,W,H*.3);x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#0b0826';x.lineWidth=5;x.font=`700 ${Math.min(46,H*.1)}px GalG,GalSans,sans-serif`;const n=MP.nm;x.strokeText(n,W/2,H*.43);x.fillText(n,W/2,H*.43);
   x.font=`700 ${Math.min(20,H*.05)}px GalG,GalSans,sans-serif`;x.fillStyle='#ffd23f';const s2='העיפו את כולם מהמפה! כל העפה = הנשק הבא';x.strokeText(s2,W/2,H*.53);x.fillText(s2,W/2,H*.53)}
  if(phase==='done'&&winner&&!window.DNC){x.fillStyle='#0b0826aa';x.fillRect(0,H*.32,W,H*.2);x.textAlign='center';x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=5;x.font=`700 ${Math.min(40,H*.09)}px GalG,GalSans,sans-serif`;const t2=winner.pi===0?'ניצחת! 🏆':`${NAMES[winner.pi]} ניצח!`;x.strokeText(t2,W/2,H*.44);x.fillText(t2,W/2,H*.44)}};
 let nextG=1;
 const liveCards=()=>{if(!c.live)return;for(const e of P){const k=WK(e);c.live(`<span class="shl">נשק ${e.lv+1}/${NW}</span><span class="shk">💥 ${e.k}</span>`,e.pi)}};
 /* after the end: everyone in the air comes down; beside the floors = a hop to the nearest one (game-src/dancefloor) */
 const gAt=(X,h)=>{for(let i=Math.min(NF-1,Math.floor((h+2)/FH));i>=0;i--)if(segAt(i,X))return i*FH;return null},gNear=(X,h)=>{let b=null,m=1e9;for(const r of F)for(const q of r){const e=Math.max(q.x0+30,Math.min(q.x1-30,X)),D=Math.abs(e-X)+Math.abs(q.lv*FH-h)*.6;if(D<m){m=D;b=[e,q.lv*FH]}}return b},
  land=dt=>{for(const e of P){if(e.dead>0){if(e.pi)continue;respawn(e)}e.sq=Math.max(0,e.sq-dt);if(e.on){dnEdge(e,dt,gAt);continue}if(dnLand(e,dt,gAt,gNear,G0*gm())){e.h=Math.round(e.h/FH)*FH;e.vh=0;e.kb=0;e.fall=false;e.on=segAt(Math.round(e.h/FH),e.x);e.sq=.15}else e.vh=-60}};
 const finish=()=>{if(ended)return;ended=true;phase='done';c.stop();
  const res=e=>({lv:e.lv+(e===winner?1:0),k:e.k,w:e===winner?1:0});
  try{if(__K.M&&(!LV||LV.host)){const M=__K.M;M.pre=M.pre||[];for(let i=1;i<4;i++)if(!LV||!LV.real(i))M.pre[i]=res(P[i])}}catch(_){}
  liveCards();if(winner){FX.confetti&&FX.confetti(SX(winner.x),SY(winner.h)-40,{n:40});if(winner.pi===0)SFX.win&&SFX.win()}
  const me=res(P[0]);if(winner)c.won=winner.pi===0;c.info(winner?(winner.pi===0?'ניצחת עם הנשק האחרון!':`${NAMES[winner.pi]} ניצח · הגעת לנשק ${P[0].lv+1}/${NW}`):`הזמן נגמר · הגעת לנשק ${P[0].lv+1}/${NW}`);
  c.after(1800,()=>{off();c.done(me)})};
 let lcT=0;
 const netSt=e=>({x:Math.round(e.x),h:Math.round(e.h),vx:Math.round(e.vx),vh:Math.round(e.vh),f:e.face,a:+e.aim.toFixed(2),o:e.on?1:0,d:e.dead>0?1:0,fl:e.fall?1:0,lv:e.lv,k:e.k,sp:+e.sp.toFixed(1),sh:+e.sh.toFixed(1),rf:+(e.rf||0).toFixed(1),ss:+e.spawnSh.toFixed(2),sw:+e.swing.toFixed(2),c:+(e.chg||0).toFixed(2)});
 let netT=0,netC='',netQ=0;const netSend=nq=>{if(!LV)return;const o=netSt(P[0]);if(LV.host){o.B={};for(let i=1;i<4;i++)if(!LV.real(i))o.B[gs(i)]=netSt(P[i])}LV.pos(o,nq)};
 const netApply=(e,dt)=>{const g=LV.now(e.pi);if(!g||g.age>5000)return;/* shown where it is now: last state + its real age, same gravity and floors */
  let tx=g.x,th=g.h,vh=g.vh||0,on=g.o;if(!g.d){let q=Math.min(.25,g.ago);while(q>0){const d=Math.min(.02,q);q-=d;tx+=(g.vx||0)*d;if(on){const L=lvOf({h:th});if(!segAt(L,tx,6)){on=0;vh=0}}else{const h0=th;vh-=G0*gm()*d;th+=vh*d;if(vh<=0){const i=Math.floor(h0/FH+1e-6);if(i>=0&&i<NF&&i*FH>=th&&!(g.fl&&i>0)&&segAt(i,tx)){th=i*FH;vh=0;on=1}}}}}
  if(Math.hypot(tx-e.x,th-e.h)>170){e.x=tx;e.h=th}else{e.x+=(g.vx||0)*dt;e.x+=(tx-e.x)*(1-Math.exp(-14*dt));e.h+=vh*dt;e.h+=(th-e.h)*(1-Math.exp(-20*dt));if(on&&Math.abs(e.h-th)<3)e.h=th}g.o=on;e.vx=g.vx||0;e.vh=vh;e.face=g.f||1;if(g.a!=null)e.aim=g.a;e.lv=Math.max(e.lv,g.lv|0);e.k=Math.max(e.k,g.k|0);e.sp=g.sp||0;e.sh=g.sh||0;e.rf=g.rf||0;e.spawnSh=g.ss||0;if(!(e.swing>0)&&T-(e.swAt||-9)>.7&&g.sw>0){e.swing=g.sw;e.sd=.34;e.sf=e.face;e.sHit=null;e.swAt=T}e.chg=g.c||0;
  e.fall=!!g.fl;if(g.d){if(!(e.dead>0))e.dead=.5}else e.dead=0;e.on=g.o?(segAt(lvOf(e),e.x,16)||null):null};
 if(LV)LV.onMsg((j,ty,d,ago)=>{if(!d||ended)return;
  if(ty==='f')fireNet(d,Math.min(.35,ago||0));
  else if(ty==='ko'){const e=P[LV.loc(d.v)];if(!e||own(e))return;const by=d.by>=0?P[LV.loc(d.by)]:null;ringOut(e,true,by)}
  else if(ty==='pk'){if(!pick.some(p=>p.id===d.id))pick.push({id:d.id,lv:d.lv,x:d.x,k:d.k,t:0})}
  else if(ty==='pt'){for(const p of pick)if(p.id===d.id)p.t=-1}});
 c.und&&c.und(()=>{const u=[],a=(x,y,r)=>u.push([x,y,r]);for(const e of P)if(!(e.dead>0))a(SX(e.x),SY(e.h+28),30*S);for(const q of pick)if(q.t>=0)a(SX(q.x),SY(q.lv*FH+22),18*S);for(const q of shots)a(SX(q.x),SY(q.h),6*S);return u});const frame=now=>{if(!c.alive()){off();if(SG)SG.free();return}if(FPS&&now-lastD<1000/FPS-3){requestAnimationFrame(frame);return}lastD=now;const dr=Math.min(LV?.2:.05,(now-last)/1000),NS=Math.max(1,Math.ceil(dr/.026)),dt=dr/NS;last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
  if(!ended){pt+=dr;if(phase==='cd'&&pt>=1.6){phase='play';pt=0;SFX.go&&SFX.go()}
   for(let sub=0;sub<(window.__drillFast||1)*NS&&phase==='play';sub++){T+=dt;left=LIM-c.clk(dt);
    if(MK==='grav'){gNext-=dt;if(gNext<=3&&gWarn<=0&&gNext>0){nextG=gi===1?2:gi===2?1:(SR()<.5?1:2);gWarn=gNext}if(gWarn>0)gWarn=Math.max(0,gNext);if(gNext<=0){gi=nextG;gNext=srnd(15,20);gWarn=0;gBan=2;SFX.whoosh&&SFX.whoosh()}gBan=Math.max(0,gBan-dt)}
    const me=P[0];me.aim=myAim(me);if(canShoot(me)){const k=WK(me);if(!PH&&mouse.on)me.face=Math.cos(me.aim)<0?-1:1;else if(PH&&aimSt&&Math.hypot(aimSt.dx,aimSt.dy)>.3)me.face=Math.cos(me.aim)<0?-1:1;
     if(window.__drillAuto){}else if(k==='sling'){if(fireHeld)me.chg=Math.min(1,me.chg+dt*(me.rf>0?4:1));if(fireRel||(me.rf>0&&fireHeld&&me.chg>=1&&me.cd<=0)){if(fire(me,me.aim,me.chg))me.chg=0;else if(fireRel)me.chg=0}}
     else if(me.rf>0){if(fireHeld)fire(me,me.aim)}
     else if(WP[k].auto){if(fireHeld)fire(me,me.aim)}else{me.ht=fireHeld?(me.ht||0)+dt:0;const tl=aimSt&&Math.hypot(aimSt.dx,aimSt.dy)>.3;
      if(PH?(k==='mall'?!me.hold&&(fireRel||fireHeld&&(tl||me.ht>.12)):fireRel):fireHeld&&!me.hold){me.hold=true;me.bq=.5;me.ba=me.aim;me.bk=k}
      if(me.bq>0&&me.bk===k){me.bq-=dt;if(fire(me,PH?me.ba:me.aim))me.bq=0}}}else me.bq=0;
    if(!fireHeld)me.hold=false;fireRel=false;
    for(const e of P){if(netP(e)){netApply(e,dt);e.swing=Math.max(0,e.swing-dt);continue}const k=window.__drillHold?{l:0,r:0,j:0,d:0}:e.pi===0&&!window.__drillAuto?myInput():botThink(e,dt);step(e,k,dt);if(ended)break}
    if(ended)break;for(const e of P)malStep(e);if(ended)break;stepShots(dt);for(const q of trc)q.l-=dt;trc=trc.filter(q=>q.l>0);
    pickT-=dt;for(const p of pick)p.t+=dt;pick=pick.filter(p=>p.t>=0&&p.t<14);if(pickT<=0){pickT=rnd(6,9);if(pick.length<3)spawnPick()}
    lcT-=dt;if(lcT<=0){lcT=.3;liveCards()}if(LV){netT-=dt;{let ch='';for(const e of P)if(own(e))ch+=(e.on?1:0)+(e.vh>0?'u':'d')+Math.sign(Math.round(e.vx/60))+(e.dead>0?'x':'');if(ch!==netC){netC=ch;netQ=1}}if(netT<=0||netQ&&netT<.05){netT=.09;netSend(netQ);netQ=0}}c.left&&c.left(Math.max(0,left));
    c.info(`${MP.nm} · ${W_(P[0]).nm} (${P[0].lv+1}/${NW})`);
    if(left<=0||c.over()){finish();break}}}
  if(ended)land(dr);
  /* camera follows me (while dead: last spot) */
  const me=P[0];if(!(me.dead>0)){const tx=Math.max(-KOX,Math.min(WW+KOX-VWW,me.x-VWW/2)),th=Math.max(-120,Math.min(FH*NF+160-VWH,me.h-VWH*.42));camX+=(tx-camX)*Math.min(1,dr*5);camH+=(th-camH)*Math.min(1,dr*4)}
  draw(dr);requestAnimationFrame(frame)};
 pickT=2;spawnPick();
 {const me=P[0];camX=Math.max(-KOX,Math.min(WW+KOX-VWW,me.x-VWW/2));camH=Math.max(-120,Math.min(FH*NF+160-VWH,me.h-VWH*.42))}
 liveCards();requestAnimationFrame(frame)};
})();
