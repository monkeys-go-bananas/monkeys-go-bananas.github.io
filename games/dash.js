/* mini-game "dash": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {state,SFX,FX,realM,save,sec,PLAYERS,pinfo,shade,mhead}=__K;
window.__GP['dash']=function(c){
    /* "מרוץ הקופים" (user 2026-12-12): auto-runner race, side view, camera follows. 4 monkeys start left after a 3 s countdown and run right by themselves; up = jump, down = crouch / fast drop / through thin planks.
       Traps send you a few steps back and you go on after 1 s. Normal: 3 easier maps (~50 s, few obstacles, only banana pickups). Sun: 5 maps (~2 min): ? boxes (banana boost, shield, trap to drop),
       dragon map (warned fireballs), gravity map (moon/earth/sun), dark map (light circle + lightning). One map per match at random. Layouts, names, numbers and looks are mine unless noted. */
    const A=c.arena,SUN=!!c.sun,WH=600,GY=440,G=1500,JV=560,RUN=SUN?300:270,LEN=SUN?36000:13500,LIMIT=SUN?240:120,HW=11,BACK=230;
    const THEMES=SUN?[{nm:'מערת הדרקון',k:'dragon',sky:['#2a0f2e','#8a3a2a'],hill:'#4a1f30',gr:'#3a2420',top:'#b85a2a',pit:'#ff4a10'},{nm:'מפת הגרביטציה',k:'grav',sky:['#7fd0ff','#d9f6ff'],hill:'#8fd19a',gr:'#b8b0c8',top:'#eef2ff',pit:'#101020'},{nm:'יער החושך',k:'dark',sky:['#1e2550','#4a5090'],hill:'#2e3a6a',gr:'#4a3a58',top:'#6a8af0',pit:'#05060f'},{nm:'מפת הרוח',k:'wind',sky:['#9ec8e8','#e8f2fa'],hill:'#a8c8b0',gr:'#6b5a4a',top:'#7ab86a',pit:'#2a2a3a'},{nm:'הפלטפורמות הנעלמות',k:'van',sky:['#3a2a6a','#c89ae8'],hill:'#6a4a9a',gr:'#4a3a5a',top:'#e07aff',pit:'#120a20'}]
     :[{nm:'ג׳ונגל הבננות',sky:['#7fd0ff','#d9f6ff'],hill:'#8fd19a',gr:'#6b4a2a',top:'#4cc96b',pit:'#2a1a10'},{nm:'הקניון הכתום',sky:['#ffb36b','#ffe2b8'],hill:'#e08a4f',gr:'#a0522d',top:'#d9844a',pit:'#3a1a0a'},{nm:'חוף הקוקוס',sky:['#5ec8f2','#fff3c4'],hill:'#7fd6c8',gr:'#c9a06a',top:'#f2d48a',pit:'#1d6f9a'}];
    const STY={'ג׳ונגל הבננות':'jungle','הקניון הכתום':'canyon','חוף הקוקוס':'beach','מערת הדרקון':'castle','מפת הגרביטציה':'space','יער החושך':'dark','מפת הרוח':'meadow','הפלטפורמות הנעלמות':'crystal'},SLC={jungle:'#6fcf3a',canyon:'#e0a050',beach:'#4cc9f0',castle:'#c0c0c8',space:'#9ad0ff',dark:'#5a7ae0',meadow:'#ffd23f',crystal:'#e07aff'};
    const MI=window.__dashMI!=null?window.__dashMI:Math.floor(Math.random()*THEMES.length),TH=THEMES[MI],KD=TH.k||'',ST=STY[TH.nm]||'jungle',HARD=SUN&&KD!=='grav'&&KD!=='wind';
    /* level builder: seeded so every player gets the same map */
    let sd=(SUN?101:11)+MI*7919;const R=()=>{sd=(sd+0x6D2B79F5)|0;let q=Math.imul(sd^(sd>>>15),1|sd);q=(q+Math.imul(q^(q>>>7),61|q))^q;return((q^(q>>>14))>>>0)/4294967296},rr=(a,b)=>a+(b-a)*R();
    const segs=[],blocks=[],plats=[],spk=[],pads=[],saws=[],boxes=[],traps=[],fbs=[],gears=[],belts=[],muds=[],props=[],signs=[];let cx=0,gy=GY;
    const flat=L=>{segs.push({x0:cx,x1:cx+L,y0:gy,y1:gy});cx+=L};
    const ramp=(L,dy)=>{segs.push({x0:cx,x1:cx+L,y0:gy,y1:gy+dy});cx+=L;gy+=dy};
    const CH={
     f:()=>flat(rr(SUN?140:180,SUN?260:340)),
     /* path split (user): jump at the right moment = upper road (short parkour, boost pad, faster but harder; falling just puts you on the lower road);
        no jump = you hit the wall and drop; a well-timed DOWN on the hatch = you slide down a slide fast; the lower road has mud and obstacles, and a green pad takes you back up */
     F:()=>{if(gy>430)ramp(150,430-gy);flat(140);const a=cx,x0=a+250,uy=gy-70,ly=gy+80,L=rr(1100,1500);
      segs.push({x0:a,x1:a+100,y0:gy,y1:gy});signs.push({x:a+30,y:gy});plats.push({x0:a+100,x1:a+160,y:gy,hatch:1});segs.push({x0:a+100,x1:a+400,y0:gy+12,y1:ly,slide:1});segs.push({x0:a+400,x1:x0+L,y0:ly,y1:ly});
      blocks.push({x0,x1:x0+24,top:uy,bot:uy+30,wall:1});
      const g1=x0+L*rr(.3,.38),g2=x0+L*rr(.6,.68);plats.push({x0,x1:g1,y:uy,up:1},{x0:g1+95,x1:g2,y:uy-rr(0,30),up:1},{x0:g2+95,x1:x0+L,y:uy,up:1});pads.push({x:x0+90,y:uy,k:'fw'});if(SUN)saws.push({x:(g1+g2)/2+50,y0:uy-120,a:40,ph:R()*6,r:20});
      muds.push({x0:a+520,x1:a+760,y:ly},{x0:x0+L*.55,x1:x0+L*.55+220,y:ly});spk.push({x0:x0+L*.4,x1:x0+L*.4+30,y:ly});{const bx=x0+L*.75;blocks.push({x0:bx,x1:bx+40,top:ly-50,bot:ly+1})}
      pads.push({x:x0+L-200,y:ly,k:'up'});blocks.push({x0:x0+L,x1:x0+L+40,top:gy,bot:ly+1});cx=x0+L;flat(260)},
     /* giant gears (user idea): turning clockwise, the top carries you toward the finish */
     G:()=>{flat(120);const r1=rr(130,160),g1={x:cx+r1*.75+70,y:gy+r1-60,r:r1,sp:R()*6};gears.push(g1);let e=g1.x+g1.r*.75;
      if(R()<.65){const r2=rr(120,150),g2={x:e+105+r2*.75,y:gy+r2-rr(60,95),r:r2,sp:R()*6};gears.push(g2);e=g2.x+g2.r*.75}cx=e+110;flat(220)},
     /* conveyor belts: forward = faster, backward = slower (jump over it) */
     k:()=>{flat(100);const d=R()<.5?1:-1,L=rr(260,420);belts.push({x0:cx,x1:cx+L,y:gy,d});flat(L+120)},
     r:()=>{let dy=(R()<.5?-1:1)*rr(50,110);if(gy+dy<300||gy+dy>500)dy=-dy;flat(100);ramp(Math.abs(dy)*2.4,dy);flat(120)},
     g:()=>{flat(150);cx+=rr(90,HARD?165:125);gy=Math.max(320,Math.min(500,gy+rr(-30,45)));flat(170)},
     b:()=>{flat(60);const w=rr(30,60),h=rr(40,HARD?85:62),x0=cx+60;flat(w+230);blocks.push({x0,x1:x0+w,top:gy-h,bot:gy+1})},
     s:()=>{flat(130);const n=1+Math.floor(R()*(HARD?3:2)),x0=cx+20;flat(30*n+200);spk.push({x0,x1:x0+30*n,y:gy})},
     u:()=>{flat(180);pads.push({x:cx-70,y:gy,k:'up'});const L=rr(220,320);plats.push({x0:cx+50,x1:cx+50+L,y:gy-190});cx+=L+90;flat(220)},
     w:()=>{flat(200);pads.push({x:cx-90,y:gy,k:'fw'});cx+=rr(240,KD==='grav'?260:SUN?320:280);flat(220)},
     p:()=>{flat(140);pads.push({x:cx-60,y:gy,k:'up'});const x0=cx,L=rr(650,900),uy=gy-170;plats.push({x0:x0+40,x1:x0+L,y:uy});flat(L+200);
      /* path split: lower road has spikes and blocks; upper road is faster, but a purple pad on it throws you down (and in the sun a saw) */
      for(let k=x0+160;k<x0+L-80;k+=rr(190,260)){if(R()<.6)spk.push({x0:k,x1:k+30*(1+Math.floor(R()*2)),y:gy});else{const h=rr(40,62);blocks.push({x0:k,x1:k+40,top:gy-h,bot:gy+1})}}
      /* user 2026-12-14: the pad that threw you down was removed */if(SUN)saws.push({x:x0+L*.8,y0:uy-20,a:70,ph:R()*6,r:22})},
     t:()=>{flat(80);for(let k=1;k<=3;k++){const x0=cx+60*(k-1);blocks.push({x0,x1:x0+60,top:gy-(KD==='grav'?30:38)*k,bot:gy+1,st:k})}flat(380)},
     x:()=>{flat(150);saws.push({x:cx+110,y0:gy-90,a:70,ph:R()*6,r:26});flat(320)},
     c:()=>{flat(150);cx+=rr(90,115);flat(150);const x0=cx;flat(260);spk.push({x0,x1:x0+60,y:gy})},
     v:()=>{flat(150);const n=3+Math.floor(R()*3);for(let k=0;k<n;k++){plats.push({x0:cx,x1:cx+160,y:k?gy-rr(0,40):gy,van:-k*220/RUN+R()*.25});cx+=220}flat(200)},
     d:()=>{flat(120);ramp(180,-80);plats.push({x0:cx,x1:cx+480,y:gy});cx+=480;gy+=80;flat(240)}};
    /* user: normal = not too many obstacles */
    const POOL=KD==='van'?'fgbsuwpvvvvvxFGk':SUN?'frggbbssuwwpptxxccdFFGGkk':'ffrrggbbssuwpptFGk';
    flat(420);let lastK='';while(cx<LEN-700){let k;do k=POOL[Math.floor(R()*POOL.length)];while(k===lastK);lastK=k;CH[k]()}
    while(cx<LEN+400)flat(200);const FIN=LEN,START=120;
    const VP=4.4,vm=q=>(((t+q.van)%VP)+VP)%VP,vOn=q=>q.van==null||vm(q)<3.6,vBl=q=>q.van!=null&&vm(q)>=2.8&&vm(q)<3.6;
    const PRS={'ג׳ונגל הבננות':['mtree','bant','bush','mtree','flower'],'הקניון הכתום':['cactus','rock','cactus'],'חוף הקוקוס':['palm','flower','rock'],'מערת הדרקון':['tower','castle','banner','tower','banner','rock'],'מפת הגרביטציה':['rock','flag','crystal'],'יער החושך':['mush','mush','tree'],'מפת הרוח':['mill','flower','bush'],'הפלטפורמות הנעלמות':['crystal','mush']}[TH.nm]||['tree'];
    for(const sg of segs){if(sg.slide||sg.y0!==sg.y1)continue;for(let X=sg.x0+60;X<sg.x1-40;X+=rr(150,320))props.push({x:X,y:sg.y0,k:PRS[Math.floor(R()*PRS.length)],h:rr(.8,1.25),c:Math.floor(R()*5)})}
    /* dark map torches (user): every so often, so some stretches stay dark */
    const TCH=[];
    const CLD=Array.from({length:9},(_,i)=>({x:i*260+rr(0,120),y:rr(30,170),s:rr(.7,1.3)}));
    const segY=X=>{for(const s of segs)if(X>=s.x0&&X<=s.x1)return s.y0+(s.y1-s.y0)*(X-s.x0)/(s.x1-s.x0);return null};
    const danger=X=>spk.some(s=>X>s.x0-70&&X<s.x1+40)||saws.some(s=>Math.abs(X-s.x)<90)||pads.some(d=>Math.abs(X-d.x)<60)||blocks.some(b=>X>b.x0-40&&X<b.x1+40);
    /* pickups (user): normal = only bananas; sun = ? boxes with banana / shield / trap */
    for(let X=900;X<FIN-500;X+=SUN?rr(700,1100):rr(1400,2200)){const y=segY(X);if(y!=null&&!danger(X)&&segY(X-40)===y&&segY(X+40)===y)boxes.push({x:X,y:y-38,k:SUN?'?':'ban'})}
    if(KD==='dark')for(let X0=700;X0<FIN-300;X0+=rr(1300,2000))for(let X=X0,k=0;k<8;k++,X+=120){const y=segY(X);if(y!=null&&segY(X-30)===y&&segY(X+30)===y&&!danger(X)){TCH.push({x:X,y});break}}
    /* speed (coordinator: keep it light): every list sorted by x; each frame only the pieces near the screen / the monkey are looked at */
    const K0=o=>o.x0!=null?o.x0:o.x-(o.r||40),K1=o=>o.x1!=null?o.x1:o.x+(o.r||40);
    for(const k of ['segs','blocks','plats','gears','pads','boxes','spk','saws','belts','muds','props','signs']){const L={segs,blocks,plats,gears,pads,boxes,spk,saws,belts,muds,props,signs}[k];L.sort((a,b)=>K0(a)-K0(b));L.mw=L.reduce((m,o)=>Math.max(m,K1(o)-K0(o)),0)}
    for(const sg of segs)sg.wl=!segs.some(o=>o!==sg&&Math.abs(o.x1-sg.x0)<1&&Math.abs(o.y1-sg.y0)<4);
    const cut=(L,a,b)=>{let lo=0,hi=L.length;const q=a-L.mw-200;while(lo<hi){const m=(lo+hi)>>1;if(K0(L[m])<q)lo=m+1;else hi=m}const o=[];for(let i=lo;i<L.length&&K0(L[i])<=b;i++)if(K1(L[i])>=a)o.push(L[i]);return o};
    const win=(a,b)=>({segs:cut(segs,a,b),blocks:cut(blocks,a,b),plats:cut(plats,a,b),gears:cut(gears,a,b),pads:cut(pads,a,b),boxes:cut(boxes,a,b),spk:cut(spk,a,b),saws:cut(saws,a,b),belts:cut(belts,a,b),muds:cut(muds,a,b),props:cut(props,a,b),signs:cut(signs,a,b)});let V=null,N=null;
    A.style.background=TH.sky[1];A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.25:1.5,devicePixelRatio||1);let W=0,H=0,S=1,VW=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);S=H/WH;VW=W/S};fit();
    const p={x:START,y:GY,vx:RUN,vy:0,gr:true,bt:0,fart:0,sh:0,it:null,drop:0,out:0,coy:0,run:0,knock:0,cr:0};let held=false,dh=false,jb=0,t=0,intro=0,ended=false,last=performance.now(),camX=0,best=START,hist=[],histT=0,dust=0;const IN=6;
    /* dragon health is personal per player (user): saved in state.drHP, 5 hits (mine), 1 hit per dragon map finish in regular matches */
    let drHit=0,drKO=0,hpT=state.drHP==null?6:Math.min(6,state.drHP+(state.drMx6?0:1)),hpD=hpT;
    /* gravity map (user): moon / earth / sun gravity, changes every few seconds, shown on screen; jumps higher on the moon, lower on the sun */
    const GRV=[{nm:'גרביטציית כדור הארץ 🌍',g:1,sky:['#7fd0ff','#d9f6ff'],hill:'#8fd19a'},{nm:'גרביטציית ירח 🌙',g:.45,sky:['#05060f','#2a2d40'],hill:'#8a8d99'},{nm:'גרביטציית שמש ☀️',g:1.6,sky:['#ff8a1f','#ffe07a'],hill:'#d2541f'}];let gi=0,gT=8,gBan=0;
    /* dragon map (user): a dragon at the end of the map fires a fireball along one height across the screen, 1 s warning first */
    let drT=4,drW=null;
    /* the dragon at the finish line (user): faces the runners, flaps its wings, flashes white/red when hit */
    /* the dragon at the finish (user ref image): a red serpent dragon coiled around a stone tower, cream belly, yellow/black back spikes, red wings with black bones, cream horns; flashes white/red when hit */
    /* user 2026-12-14: the body coils AROUND the tower: a helix, back half drawn behind the tower, front half in front */
    const SPL=[],SPZ=[];{const R0=58,P0=85,TE=4*Math.PI+1;for(const q of[[104,-4],[84,-9]]){SPL.push(q);SPZ.push(.3)}
     for(let a=0;a<=TE;a+=Math.PI/18){SPL.push([R0*Math.cos(a),-16-a/(2*Math.PI)*P0+Math.sin(a)*9]);SPZ.push(Math.sin(a))}
     for(const q of[[26,-222],[14,-246],[2,-264]]){SPL.push(q);SPZ.push(1)}}
    const drg=(k,hit,op)=>{const fl=hit>0?(Math.floor(hit*12)%2?'#ffffff':'#ff2d2d'):null,F=c=>fl||c,u=v=>v*k,wf=Math.sin(t*3+intro*3)*8,n=SPL.length,wd=i=>{const f=i/(n-1);return f<.1?6+f/.1*13:f<.9?19:19-(f-.9)/.1*3},vis=i=>(SPZ[i]+SPZ[i+1])/2>=-.05;x.lineJoin='round';x.lineCap='round';
     x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,0,u(80),u(8),0,0,7);x.fill();
     /* wings behind everything */
     const wing=(sx,sy,dir,c1)=>{x.save();x.translate(u(sx),u(sy));x.scale(dir,1);const tip=[-92,-70-wf],b1=[-104,-6],b2=[-70,10],b3=[-36,8];x.fillStyle=F(c1);x.beginPath();x.moveTo(0,0);x.lineTo(u(tip[0]),u(tip[1]));x.quadraticCurveTo(u(-104),u(-36),u(b1[0]),u(b1[1]));x.quadraticCurveTo(u(-86),u(-8),u(b2[0]),u(b2[1]));x.quadraticCurveTo(u(-54),u(-2),u(b3[0]),u(b3[1]));x.quadraticCurveTo(u(-20),u(4),0,u(14));x.closePath();x.fill();
      x.strokeStyle=F('#1a0606');x.lineWidth=u(4);x.beginPath();x.moveTo(0,0);x.lineTo(u(-50),u(-50-wf*.5));x.lineTo(u(tip[0]),u(tip[1]));x.stroke();x.lineWidth=u(2.4);x.beginPath();for(const b of[b1,b2,b3]){x.moveTo(u(-50),u(-50-wf*.5));x.lineTo(u(b[0]),u(b[1]))}x.stroke();
      x.fillStyle=F('#f2e6c2');for(const b of[tip,b1,b2,b3]){x.beginPath();x.moveTo(u(b[0]),u(b[1]-3));x.lineTo(u(b[0]-5),u(b[1]+8));x.lineTo(u(b[0]+3),u(b[1]+2));x.fill()}x.beginPath();x.moveTo(u(-50),u(-52-wf*.5));x.lineTo(u(-44),u(-66-wf*.5));x.lineTo(u(-42),u(-50-wf*.5));x.fill();x.restore()};
     wing(24,-212,1,'#c8241c');wing(54,-212,-1,'#e0302a');
     /* serpent body: dark outline, red tube; front half also gets the cream belly, scale marks and back spikes */
     const body=fr=>{for(let i=0;i<n-1;i++)if(vis(i)===fr){x.strokeStyle=F(fr?'#3a0806':'#2a0404');x.lineWidth=u(wd(i)+5);x.beginPath();x.moveTo(u(SPL[i][0]),u(SPL[i][1]));x.lineTo(u(SPL[i+1][0]),u(SPL[i+1][1]));x.stroke()}
      for(let i=0;i<n-1;i++)if(vis(i)===fr){x.strokeStyle=F(fr?'#e0302a':'#c42620');x.lineWidth=u(wd(i));x.beginPath();x.moveTo(u(SPL[i][0]),u(SPL[i][1]));x.lineTo(u(SPL[i+1][0]),u(SPL[i+1][1]));x.stroke()}
      if(fr)for(let i=0;i<n-1;i++){if(!vis(i))continue;const a=SPL[i],b=SPL[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,s=ny>0?1:-1,o=wd(i)*.28*s;x.strokeStyle=F('#f6c98a');x.lineWidth=u(wd(i)*.38);x.beginPath();x.moveTo(u(a[0]+nx*o),u(a[1]+ny*o));x.lineTo(u(b[0]+nx*o),u(b[1]+ny*o));x.stroke();
       if(!fl&&i%3===0){x.strokeStyle='#d8a070';x.lineWidth=u(1.2);x.beginPath();x.moveTo(u(a[0]+nx*(o-wd(i)*.17)),u(a[1]+ny*(o-wd(i)*.17)));x.lineTo(u(a[0]+nx*(o+wd(i)*.17)),u(a[1]+ny*(o+wd(i)*.17)));x.stroke()}
       if(i%4===1&&i<n-4){const sx2=a[0]-nx*s*(wd(i)/2+1),sy2=a[1]-ny*s*(wd(i)/2+1),h=wd(i)*.55+3;x.fillStyle=F(Math.floor(i/4)%2?'#ffb020':'#1a0606');x.beginPath();x.moveTo(u(sx2-dx/L*4),u(sy2-dy/L*4));x.lineTo(u(sx2-nx*s*h+dx/L*2),u(sy2-ny*s*h+dy/L*2));x.lineTo(u(sx2+dx/L*5),u(sy2+dy/L*5));x.closePath();x.fill()}}};
     body(false);
     /* the tower */
     x.save();x.scale(1.5,1.08);towerD(k,'#c42a20');x.restore();
     body(true);
     /* tail tip */
     {const a=SPL[1],b=SPL[0],ang=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.translate(u(b[0]),u(b[1]));x.rotate(ang);x.fillStyle=F('#ffb020');x.strokeStyle=F('#3a0806');x.lineWidth=u(2);x.beginPath();x.moveTo(u(-2),u(-9));x.lineTo(u(22),0);x.lineTo(u(-2),u(9));x.lineTo(u(5),0);x.closePath();x.fill();x.stroke();x.restore()}
     /* claws: one on the tower top, one on its side */
     const claw=(cx,cy,r)=>{x.fillStyle=F('#e0302a');x.strokeStyle=F('#3a0806');x.lineWidth=u(2);x.beginPath();x.ellipse(u(cx),u(cy),u(9),u(6),r,0,7);x.fill();x.stroke();x.fillStyle=F('#f2e6c2');for(let q=-1;q<=1;q++){x.beginPath();x.moveTo(u(cx+q*5-2),u(cy+3));x.lineTo(u(cx+q*5),u(cy+11));x.lineTo(u(cx+q*5+2),u(cy+3));x.fill()}};
     claw(4,-212,0);
     /* head (faces left, toward the runners) */
     x.save();x.translate(u(-6),u(-268));
     x.fillStyle=F('#f2e6c2');x.strokeStyle=F('#3a0806');x.lineWidth=u(1.6);x.beginPath();x.moveTo(u(8),u(-12));x.quadraticCurveTo(u(18),u(-40),u(36),u(-52));x.quadraticCurveTo(u(24),u(-34),u(20),u(-8));x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(u(-2),u(-14));x.quadraticCurveTo(u(2),u(-44),u(16),u(-58));x.quadraticCurveTo(u(10),u(-38),u(10),u(-10));x.closePath();x.fill();x.stroke();
     x.fillStyle=F('#ffb020');for(let q=0;q<3;q++){x.beginPath();x.moveTo(u(22+q*6),u(-4+q*8));x.lineTo(u(36+q*6),u(-8+q*8));x.lineTo(u(26+q*6),u(4+q*8));x.fill()}
     if(op>0){x.fillStyle=fl||'#7a0a0a';x.beginPath();x.moveTo(u(-4),u(2));x.lineTo(u(-48),u(0));x.lineTo(u(-44),u(10+op*16));x.closePath();x.fill();if(!fl){x.fillStyle='#ff7a1f';x.beginPath();x.arc(u(-30),u(6+op*6),u(4+op*3),0,7);x.fill()}}
     x.save();x.translate(u(-2),u(6));x.rotate(-op*.5);x.fillStyle=F('#c8241c');x.strokeStyle=F('#3a0806');x.lineWidth=u(2);x.beginPath();x.moveTo(u(4),u(-2));x.lineTo(u(-44),u(0));x.quadraticCurveTo(u(-48),u(9),u(-38),u(10));x.lineTo(u(8),u(10));x.closePath();x.fill();x.stroke();x.fillStyle=F('#fff');for(let q=0;q<4;q++){x.beginPath();x.moveTo(u(-40+q*9),u(0));x.lineTo(u(-36+q*9),u(-7));x.lineTo(u(-32+q*9),u(0));x.fill()}x.restore();
     x.fillStyle=F('#e0302a');x.strokeStyle=F('#3a0806');x.lineWidth=u(2);x.beginPath();x.moveTo(u(22),u(10));x.quadraticCurveTo(u(26),u(-20),u(0),u(-22));x.quadraticCurveTo(u(-30),u(-22),u(-50),u(-12));x.quadraticCurveTo(u(-58),u(-6),u(-54),u(2));x.lineTo(u(-4),u(6));x.quadraticCurveTo(u(10),u(14),u(22),u(10));x.closePath();x.fill();x.stroke();
     x.fillStyle=F('#fff');for(let q=0;q<4;q++){x.beginPath();x.moveTo(u(-50+q*10),u(2));x.lineTo(u(-46+q*10),u(10));x.lineTo(u(-42+q*10),u(2));x.fill()}
     x.fillStyle=F('#7a0a0a');x.beginPath();x.ellipse(u(-48),u(-10),u(2.6),u(1.8),-.3,0,7);x.fill();
     if(!fl){x.shadowColor='#ffd23f';x.shadowBlur=u(8)}x.fillStyle=F('#ffd23f');x.beginPath();x.ellipse(u(-14),u(-10),u(6.5),u(5),0,0,7);x.fill();x.shadowBlur=0;x.fillStyle=F('#000');x.beginPath();x.ellipse(u(-15),u(-10),u(1.4),u(4),0,0,7);x.fill();
     x.strokeStyle=F('#3a0806');x.lineWidth=u(3);x.beginPath();x.moveTo(u(-24),u(-19));x.lineTo(u(-4),u(-15));x.stroke();
     x.restore()};
    const hpB=(bx,by,w)=>{const mx=6,v=Math.max(0,hpD),sw=(w-(mx-1)*3)/mx;x.save();x.fillStyle='#1d2340';x.fillRect(bx-w/2-3,by-3,w+6,16);for(let i=0;i<mx;i++){const sx=bx-w/2+i*(sw+3);x.fillStyle='#4a1020';x.fillRect(sx,by,sw,10);const f=Math.max(0,Math.min(1,v-i));if(f>0){x.fillStyle=drHit>0&&Math.floor(drHit*12)%2?'#fff':'#ff3b3b';x.fillRect(sx,by,sw*f,10)}}
     x.font='700 14px Fredoka,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=4;x.strokeStyle='#1d2340';x.fillStyle='#fff';const tx=drKO&&drHit<=0?'הדרקון הובס!':Math.round(v)+'/'+mx;x.strokeText(tx,bx+9,by-7);x.fillText(tx,bx+9,by-7);if(!(drKO&&drHit<=0)){/* user: the dragon icon is red too */const ix=bx-x.measureText(tx).width/2-4,iy=by-12;x.fillStyle='#f2e6c2';x.beginPath();x.moveTo(ix+1,iy-4);x.lineTo(ix+6,iy-12);x.lineTo(ix+4,iy-3);x.fill();x.fillStyle='#e0302a';x.strokeStyle='#3a0806';x.lineWidth=1.5;x.beginPath();x.moveTo(ix+6,iy+5);x.quadraticCurveTo(ix+7,iy-6,ix-1,iy-6);x.lineTo(ix-9,iy-3);x.lineTo(ix-9,iy+2);x.closePath();x.fill();x.stroke();x.fillStyle='#ffd23f';x.beginPath();x.arc(ix-2,iy-2,1.6,0,7);x.fill()}x.restore()};

    /* dark map: light circle around the monkey; lightning lights everything for a moment */
    let ltT=2,lt=0;const DK=document.createElement('canvas'),dk=DK.getContext('2d');
    /* wind schedule is seeded, so every player has the same wind at the same moment */
    const WS=[];if(KD==='wind'){let tt=4;while(tt<LIMIT+10){const d=R()<.5?-1:1,L=rr(5,9);WS.push({a:tt,d,b:tt+1+L});tt+=1+L+rr(1.5,3)}}
    /* gravity schedule (user 2026-12-15): fixed in advance like the wind, so it changes at the same moment for every player and bot */const GSC=[];if(KD==='grav'){let tt=8,g0=0;while(tt<LIMIT+10){g0=(g0+1+Math.floor(R()*2))%3;GSC.push({a:tt,g:g0});tt+=rr(7,10)}}
    const wind=()=>{for(const w of WS){if(t>=w.a&&t<w.a+1)return{d:w.d,arrow:1};if(t>=w.a+1&&t<w.b)return{d:w.d,arrow:0}}return null};const WL=Array.from({length:26},(_,i)=>({x:Math.random(),y:Math.random(),l:.5+Math.random()}));
    let btT=8;
    const fxP=(wx,wy)=>[(wx-camX)*S,wy*S];
    const jump=()=>{if(ended||intro<IN||p.out>0)return;jb=.15};
    const down=()=>{if(ended||intro<IN||p.out>0)return;p.cr=.3;if(p.gr&&p.on==='plat'){p.drop=.25;p.gr=false;p.vy=200}else if(!p.gr)p.vy=Math.max(p.vy,950)};
    const useIt=()=>{if(ended||intro<IN||p.out>0||p.it!=='trap')return;const y=p.gr?p.y:segY(p.x);if(y==null)return;const id=LV?LV.seat(0)*1000+(++trN):0;traps.push({x:p.x-24,y,own:true,hit:{},id});if(LV)LV.msg('tp',{id,x:Math.round(p.x-24),y:Math.round(y),b:LV.seat(0)});p.it=null;SFX.click()};
    const PC=matchMedia('(pointer:coarse)').matches;let jp=null,dp=null;
    const IB=()=>[W-54,H-140];
    const SW={};cv.onpointerdown=e=>{e.preventDefault();const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,[bx,by]=IB();
     if(p.it&&Math.hypot(px-bx,py-by)<40){useIt();return}SW[e.pointerId]={y:e.clientY,d:0,t:performance.now()}};
    cv.onpointermove=e=>{const g=SW[e.pointerId];if(!g)return;const dy=e.clientY-g.y;if(g.d===0&&dy<-24){g.d=-1;held=true;jump()}else if(g.d===0&&dy>24){g.d=1;dh=true;down()}};
    cv.onpointerup=cv.onpointercancel=e=>{const g=SW[e.pointerId];if(!g)return;delete SW[e.pointerId];if(g.d===0&&performance.now()-g.t<300)jump();if(g.d<0)held=false;if(g.d>0)dh=false};
    const kd=e=>{if(!c.alive()){off();return}const k=e.code;if(k==='ArrowUp'||k==='KeyW'||k==='Space'){e.preventDefault();if(!e.repeat){held=true;jump()}}else if(k==='ArrowDown'||k==='KeyS'){e.preventDefault();dh=true;if(!e.repeat)down()}else if(k==='KeyE'||k==='Enter'){e.preventDefault();if(!e.repeat)useIt()}};
    const ku=e=>{const k=e.code;if(k==='ArrowUp'||k==='KeyW'||k==='Space')held=false;if(k==='ArrowDown'||k==='KeyS')dh=false};const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
    addEventListener('keydown',kd);addEventListener('keyup',ku);
    const knock=(why,pit)=>{if(p.out>0||ended)return;if(p.sh>0&&!pit)return;const[fx,fy]=fxP(p.x,Math.min(p.y,WH)-22);FX.burst(fx,fy,{n:18,c:['#fff','#ffd23f','#ff5a3a'],sp:220});FX.shake(.35);SFX.boom();p.knock++;if(window.__dash)(window.__dash.kl=window.__dash.kl||[]).push(Math.round(p.x)+why);
     let sp=null;for(let i=hist.length-1;i>=0;i--)if(hist[i].x<=p.x-BACK){sp=hist[i];break}if(!sp)sp={x:START,y:GY};p.x=sp.x;p.y=sp.y;p.vy=0;p.gr=true;p.drop=0;p.bt=0;p.fart=0;p.out=1;p.why=why;hist=hist.filter(h=>h.x<=sp.x)};
    const gm=()=>KD==='grav'?GRV[gi].g:1;
    const step=dt=>{if(p.out>0){p.out-=dt;return}const g=gm();
     p.bt=Math.max(0,p.bt-dt);p.fart=Math.max(0,p.fart-dt);p.sh=Math.max(0,p.sh-dt);p.drop=Math.max(0,p.drop-dt);p.cr=Math.max(0,p.cr-dt);jb=Math.max(0,jb-dt);p.coy=p.gr?.1:Math.max(0,p.coy-dt);
     p.sl=Math.max(0,(p.sl||0)-dt);p.vx=RUN+280*Math.min(1,p.bt/.8)+(p.fart>0?170:0)+230*Math.min(1,p.sl/.4);p.gc=Math.max(0,(p.gc||0)-dt);if(p.gr&&p.on==='gear')p.gc=.7;if(p.gc>0&&!(p.gr&&p.on!=='gear'))p.vx+=150;if(p.gr&&p.on==='g'){for(const b of N.belts)if(p.x>b.x0&&p.x<b.x1&&Math.abs(p.y-b.y)<3)p.vx+=b.d*140;for(const m of N.muds)if(p.x>m.x0&&p.x<m.x1&&Math.abs(p.y-m.y)<3)p.vx*=.55}{const w=KD==='wind'&&wind();if(w&&!w.arrow)p.vx+=w.d*110}
     if((jb>0||held)&&(p.gr||p.coy>0)&&p.vy>=0){p.vy=-JV*Math.pow(g,.3);p.gr=false;p.coy=0;jb=0;SFX.jump&&SFX.jump()}
     p.vy=Math.min(1100,p.vy+G*g*dt);const ox=p.x,oy=p.y,ph=(dh&&p.gr)?28:44;let nx=p.x+p.vx*dt;
     for(const b of N.blocks)if(nx+HW>b.x0&&ox+HW<=b.x0+.5&&p.y>b.top+1&&p.y-ph<b.bot)nx=Math.min(nx,b.x0-HW);
     /* walls are solid everywhere (user): the side of any higher ground stops you */
     for(const sg of N.segs)if(sg.wl&&nx+HW>sg.x0&&ox+HW<=sg.x0+.5&&p.y>sg.y0+3)nx=Math.min(nx,sg.x0-HW);
     p.x=nx;p.y+=p.vy*dt;
     if(p.vy<0)for(const b of N.blocks)if(p.x+HW>b.x0&&p.x-HW<b.x1&&oy-ph>=b.bot-1&&p.y-ph<b.bot){p.y=b.bot+ph;p.vy=0}
     const tol=p.gr?22:1;let fl=Infinity,on=null,osg=null,oq=null;
     for(const s of N.segs)if(p.x>=s.x0&&p.x<=s.x1){const y=s.y0+(s.y1-s.y0)*(p.x-s.x0)/(s.x1-s.x0);if(y>=oy-tol&&y<fl){fl=y;on='g';osg=s}}
     for(const gr of N.gears){const dx=p.x-gr.x;if(Math.abs(dx)<gr.r*.95){const y=gr.y-Math.sqrt(gr.r*gr.r-dx*dx);if(y>=oy-tol&&y<fl){fl=y;on='gear';osg=null}}}
     if(p.drop<=0)for(const q of N.plats)if(vOn(q)&&p.x>=q.x0&&p.x<=q.x1&&q.y>=oy-1&&q.y<fl){fl=q.y;on='plat';oq=q}
     for(const b of N.blocks)if(p.x+HW>b.x0&&p.x-HW<b.x1&&b.top>=oy-tol&&b.top<fl){fl=b.top;on='b'}
     if(fl<Infinity&&p.vy>=0&&p.y>=fl-(p.gr?22:0)){if(!p.gr&&p.vy>500){const[fx,fy]=fxP(p.x,fl);FX.burst(fx,fy,{n:6,c:['#fff8','#ddd8'],sp:90,g:300,s:3})}p.y=fl;p.vy=0;p.gr=true;p.on=on;p.oq=oq;if(osg&&osg.slide)p.sl=.8}else{p.gr=false}
     if(p.gr){p.run+=dt;histT-=dt;if(histT<=0&&!danger(p.x)&&!pads.some(d=>d.k!=='dn'&&p.x>d.x-60&&p.x<d.x+520)&&(p.on==='g'&&!(osg&&osg.slide)||p.on==='plat'&&oq&&oq.van==null&&!oq.hatch)){histT=.12;hist.push({x:p.x,y:p.y});if(hist.length>200)hist.shift()}
      for(const d of N.pads)if(Math.abs(p.x-d.x)<26&&Math.abs(p.y-d.y)<3){const[fx,fy]=fxP(d.x,d.y);
       if(d.k==='up'){p.vy=-900*Math.sqrt(g);p.gr=false;SFX.hop&&SFX.hop(1);FX.ring(fx,fy,{r:40,c:'#22e06b'})}
       else if(d.k==='fw'){if(p.bt<.7){p.bt=1.3;SFX.whoosh&&SFX.whoosh();FX.ring(fx,fy,{r:40,c:'#ff9a1f'})}}
       else{p.drop=.35;p.vy=700;p.gr=false;SFX.hop&&SFX.hop(.5);FX.ring(fx,fy,{r:40,c:'#b45cff'})}}}
     for(const b of N.boxes)if(!b.got&&Math.abs(p.x-b.x)<24&&Math.abs(p.y-ph/2-b.y)<ph/2+16){b.got=1;const[fx,fy]=fxP(b.x,b.y);FX.burst(fx,fy,{n:12,c:['#ffd23f','#fff'],sp:160});SFX.click();
      const k=b.k==='ban'?'ban':['ban','sh','trap'][Math.floor(Math.random()*3)];
      if(k==='ban'){p.fart=2.5;FX.text&&FX.text(fx,fy-30,'בוסט!',{c:'#b9ff7a',sz:22})}else if(k==='sh'){p.sh=6;FX.text&&FX.text(fx,fy-30,'מגן!',{c:'#8fe0ff',sz:22})}else{p.it='trap';FX.text&&FX.text(fx,fy-30,'מלכודת!',{c:'#ff9a9a',sz:22})}}
     for(const s of N.spk)if(p.x+HW*.6>s.x0&&p.x-HW*.6<s.x1&&p.y>s.y-16&&p.y<=s.y+2){knock('קוצים!');if(p.out>0)return}
     for(const s of N.saws){const sy=s.y0+Math.sin(t*2.2+s.ph)*s.a;if(Math.hypot(p.x-s.x,p.y-22-sy)<s.r+13){knock('מסור!');if(p.out>0)return}}
     for(const tr of traps)if(!tr.own&&!tr.used&&Math.abs(p.x-tr.x)<34&&p.y>tr.y-12&&p.y<=tr.y+2){tr.used=t;if(LV&&tr.id)LV.msg('tu',{id:tr.id});knock(tr.nm?'המלכודת של '+tr.nm+'!':'מלכודת!');if(p.out>0)return}
     for(const f of fbs)if(!f.done&&Math.abs(f.x-p.x)<16+HW&&f.y+14>p.y-ph&&f.y-14<p.y){f.done=1;knock('כדור אש!');if(p.out>0)return}
     if(p.y>WH+60){knock('נפלת לבור!',1);return}
     best=Math.max(best,p.x);if(p.x>=FIN)finish(true)};
    /* new runner achievements get a party: confetti + a short fanfare on top of the usual banner */
    const ua=id=>{if(!window.unlockAch)return;const had=!!(state.ach&&state.ach[id]);unlockAch(id);if(!had&&state.ach&&state.ach[id]){FX.confetti(W/2,H*.25,{n:70});[523,659,784,1047].forEach((f,i)=>setTimeout(()=>SFX.pluck&&SFX.pluck(f,.45),i*120))}};
    const finish=fin=>{if(ended)return;ended=true;c.stop();const d=Math.round(Math.min(100,(best-START)/(FIN-START)*100));
     if(fin){/* achievements (user 2026-12-12): finish every map, kept across games, regular matches only */if(!__K.M||realM()){const gk=SUN?'s':'n';state.dashC=state.dashC||{n:[],s:[]};const GL=state.dashC[gk]=state.dashC[gk]||[];if(!GL.includes(TH.nm)){GL.push(TH.nm);save()}/* user 2026-12-14: 1st place on every map (kept across games), and no-knock runs on the vanishing, dragon and jungle maps */if(!RIVS.some(r=>(r.rx!=null?r.rx:r.x)>=FIN-1)){state.dashF=state.dashF||{n:[],s:[]};const FL=state.dashF[gk]=state.dashF[gk]||[];if(!FL.includes(TH.nm)){FL.push(TH.nm);save()}if(FL.length>=THEMES.length)ua(SUN?'dash_sun_first_all':'dash_first_all')}if(!p.knock){if(KD==='van')ua('dash_van_clean');if(KD==='dragon')ua('dash_dragon_clean');if(TH.nm==='ג׳ונגל הבננות')ua('dash_jungle_clean')}
      if(KD==='dragon'){drHit=1;SFX.boom&&SFX.boom();if(!state.drMx6){state.drMx6=1;if(state.drHP!=null)state.drHP=Math.min(6,state.drHP+1)}const h=(state.drHP==null?6:state.drHP)-1;hpT=Math.max(0,h);if(h<=0){state.drHP=6;drKO=1;state.drKO=(state.drKO||0)+1;if(!state.owned.includes('dr_wings')){state.owned.push('dr_wings');window.achToast&&achToast({head:'🔥 הדרקון הובס!',name:'כנפי הדרקון',desc:'פריט מיוחד חדש בארון'})}}else state.drHP=h;save()}}const[fx,fy]=fxP(p.x,p.y-30);FX.confetti(fx,fy,{n:34});SFX.monkey&&SFX.monkey();c.info(`הגעת לקו הסיום! ${sec(t)}`)}else c.info(`הזמן נגמר · ${d}% מהדרך`);
     c.after(drKO?2600:1500,()=>{off();c.done(fin?{fin:true,time:t,d:100}:{fin:false,d})})};
    /* LEVEL 3 (user 2026-12-15): in a room the traps are shared live: a trap I drop is on every phone, whoever steps on it is knocked back and the owner is told; the host decides when a bot steps on a trap. Choices mine. */
    const LV=c.room||null;let trN=0,tmT=0,tmS='';
    const trapMsg=nm=>{tmS=`🪤 ${nm} נפל במלכודת שלך!`;tmT=2.2;SFX.pop&&SFX.pop()};
    if(LV)LV.onMsg((j,ty,d)=>{if(!d)return;
     if(ty==='tp'){const bl=d.b!=null?LV.loc(d.b):j;if(bl>0&&!traps.some(q=>q.id===d.id))traps.push({x:+d.x,y:+d.y,own:false,hit:{},id:d.id,by:bl,nm:RIVS[bl-1]?RIVS[bl-1].nm:''})}
     else if(ty==='tu'||ty==='bh'){const tr=traps.find(q=>q.id===d.id);if(ty==='bh'){const bi=LV.loc(d.b);if(RIVS[bi-1]&&!LV.host)RIVS[bi-1].del+=1}if(tr&&!tr.used){tr.used=t||.01;if(tr.own)trapMsg(ty==='bh'?(RIVS[LV.loc(d.b)-1]||{}).nm||'':(RIVS[j-1]||{}).nm||'')}}});
    const RIVS=[1,2,3].map(i=>{const b=(c.bots||[])[i]||{fin:true,time:LEN/RUN*1.3};return{time:b.fin?b.time:LIMIT*1.2,col:(c.cols||[])[i]||'#888',nm:PLAYERS[i].name,eq:pinfo(i).eq,del:0,x:START}});
    const pathY=X=>{for(const g of gears)if(Math.abs(X-g.x)<g.r*.95)return g.y-Math.sqrt(g.r*g.r-(X-g.x)**2);for(const b of blocks)if(X>b.x0-6&&X<b.x1+6)return b.top;const y=segY(X);if(y!=null)return y;for(const q of plats)if(X>=q.x0&&X<=q.x1)return q.y;
     let a=null,b=null;for(const s of segs){if(s.x1<X&&(!a||s.x1>a.x1))a=s;if(s.x0>X&&(!b||s.x0<b.x0))b=s}if(!a||!b)return GY;const u=(X-a.x1)/(b.x0-a.x1),h=Math.min(120,(b.x0-a.x1)*.45)/Math.sqrt(gm());/* bots jump higher on the moon, lower on the sun (user 2026-12-15) */return a.y1+(b.y0-a.y1)*u-4*h*u*(1-u)};
    /* events of the sun maps */
    const world=dt=>{if(KD==='grav'){let ng=0;for(const q of GSC)if(t>=q.a)ng=q.g;if(ng!==gi){gi=ng;gBan=2.2;SFX.whoosh&&SFX.whoosh()}gBan=Math.max(0,gBan-dt)}
     if(KD==='dark'){ltT-=dt;if(ltT<=0){lt=.4;ltT=rr(1.6,3.2);SFX.boom()}lt=Math.max(0,lt-dt)}
     if(KD==='dragon'){if(!drW){drT-=dt;if(drT<=0){const gy0=p.gr?p.y:(segY(p.x)||GY);drW={y:gy0-(Math.random()<.5?14:50),t:1};SFX.click()}}else{drW.t-=dt;if(drW.t<=0){fbs.push({x:Math.min(camX+VW+30,FIN+90),y:drW.y});drW=null;drT=rr(3.2,5);SFX.whoosh&&SFX.whoosh()}}
      for(const f of fbs)f.x-=720*dt;for(let i=fbs.length-1;i>=0;i--)if(fbs[i].x<camX-120)fbs.splice(i,1)}
     /* rivals ahead of you drop traps in the sun (mine) */
     if(SUN&&(!LV||LV.host)){btT-=dt;if(btT<=0){btT=rr(9,16);const R2=RIVS.find((r,i)=>!(LV&&LV.real(i+1))&&r.x>p.x+400&&r.x<p.x+2200);if(R2){const y=segY(R2.x);if(y!=null&&!danger(R2.x)){const bi=RIVS.indexOf(R2)+1,id=LV?LV.seat(bi)*1000+(++trN):0;traps.push({x:R2.x,y,own:false,hit:{},id,by:bi,nm:R2.nm});if(LV)LV.msg('tp',{id,x:Math.round(R2.x),y:Math.round(y),b:LV.seat(bi)})}}}}};
    const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
    /* user: the monkey looks like the player monkey, faces right, crouches on down, stretches when jumping */
    const drawM=(eq,wx,wy,ph,st,al,nm,col,ei)=>{const sx=(wx-camX)*S,sy=wy*S;if(sx<-80||sx>W+80)return;x.save();x.globalAlpha=al;x.translate(sx,sy);
     const air=st==='up'||st==='fall',WQ=air?24:Math.round(Math.sin(ph*14)*2)*12,RI=window.rotImg&&(rotImg(eq||{},null,90,0,1,WQ)||rotImg(eq||{},null,90,0,1)),K=.42*S*(PKS[(eq||{}).kind]||1);
     const kx=st==='cr'?1.12:st==='up'?.9:1,ky=st==='cr'?.68:st==='up'?1.14:1;x.save();x.scale(kx,ky);if(st==='run'||!st)x.rotate(.08);
     if(RI)x.drawImage(RI,-52*K,-162*K-(air?0:Math.abs(Math.sin(ph*14))*3*S),104*K,162*K);else{x.fillStyle=col||'#7a4a24';x.beginPath();x.ellipse(0,-22*S,10*S,16*S,0,0,7);x.fill();x.beginPath();x.arc(0,-46*S,10*S,0,7);x.fill()}x.restore();
     {const[ax,ay]=FX.cv(cv,sx*dpr,(sy-70*S)*dpr);EMP[ei]={x:ax,y:ay,t:performance.now()}}
     if(nm){x.globalAlpha=Math.min(1,al+.2);x.font=`700 ${Math.round(11*S+3)}px Fredoka,sans-serif`;x.textAlign='center';x.fillStyle=col;x.strokeStyle='#1d2340';x.lineWidth=3;x.strokeText(nm,0,-72*S);x.fillText(nm,0,-72*S)}x.restore()};
    const propD=(pr,sx,sy)=>{const k=pr.h*S,C=['#ff6b9a','#ffd23f','#7ae582','#4cc9f0','#b892ff'][pr.c];x.save();x.translate(sx,sy+2*S);
     if(pr.k==='mtree'){x.fillStyle='#7a4a24';x.fillRect(-5*k,-70*k,10*k,70*k);x.fillStyle='#3fae4a';x.beginPath();x.arc(0,-82*k,30*k,0,7);x.arc(-22*k,-66*k,20*k,0,7);x.arc(22*k,-66*k,20*k,0,7);x.fill();x.fillStyle='#8a5a30';x.beginPath();x.arc(14*k,-62*k,7*k,0,7);x.fill();x.fillStyle='#e8b98a';x.beginPath();x.arc(15*k,-61*k,4*k,0,7);x.fill();x.strokeStyle='#8a5a30';x.lineWidth=3*k;x.beginPath();x.moveTo(19*k,-62*k);x.lineTo(27*k,-74*k+Math.sin(t*8+pr.x)*4*k);x.stroke()}
     else if(pr.k==='tree'||pr.k==='bant'){x.fillStyle='#7a4a24';x.fillRect(-5*k,-70*k,10*k,70*k);x.fillStyle=pr.k==='bant'?'#3fa457':KD==='dark'?'#2a3a6a':'#4cc96b';x.beginPath();x.arc(0,-82*k,30*k,0,7);x.arc(-22*k,-66*k,20*k,0,7);x.arc(22*k,-66*k,20*k,0,7);x.fill();if(pr.k==='bant'){x.fillStyle='#ffd23f';for(const[a,b]of[[-12,-60],[10,-64],[0,-74]]){x.beginPath();x.ellipse(a*k,b*k,4*k,9*k,.4,0,7);x.fill()}}else{x.fillStyle=C;for(const[a,b]of[[-14,-88],[12,-80],[-4,-70]]){x.beginPath();x.arc(a*k,b*k,4*k,0,7);x.fill()}}}
     else if(pr.k==='palm'){x.strokeStyle='#a0703a';x.lineWidth=8*k;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(10*k,-50*k,4*k,-96*k);x.stroke();x.fillStyle='#3fae5a';for(let i=0;i<5;i++){x.save();x.translate(4*k,-96*k);x.rotate(-2.6+i*.75);x.beginPath();x.ellipse(26*k,0,28*k,7*k,0,0,7);x.fill();x.restore()}x.fillStyle='#7a4a24';x.beginPath();x.arc(0,-90*k,5*k,0,7);x.arc(8*k,-90*k,5*k,0,7);x.fill()}
     else if(pr.k==='cactus'){x.fillStyle='#4caf50';x.beginPath();x.roundRect(-8*k,-70*k,16*k,70*k,8*k);x.roundRect(-26*k,-52*k,12*k,26*k,6*k);x.roundRect(14*k,-60*k,12*k,22*k,6*k);x.fill();x.fillRect(-20*k,-32*k,14*k,8*k);x.fillRect(6*k,-42*k,14*k,8*k);x.fillStyle=C;x.beginPath();x.arc(0,-72*k,5*k,0,7);x.fill()}
     else if(pr.k==='rock'){x.fillStyle=shade(TH.gr,1.25);x.beginPath();x.ellipse(0,-10*k,26*k,16*k,0,Math.PI,0);x.fill();x.fillStyle='#ffffff33';x.beginPath();x.ellipse(-8*k,-18*k,8*k,4*k,0,0,7);x.fill()}
     else if(pr.k==='flower'||pr.k==='bush'){if(pr.k==='bush'){x.fillStyle='#3fa457';x.beginPath();x.arc(-14*k,-12*k,14*k,0,7);x.arc(6*k,-16*k,17*k,0,7);x.arc(22*k,-10*k,12*k,0,7);x.fill()}x.strokeStyle='#3fa457';x.lineWidth=3*k;for(const a of[-10,4,16]){x.beginPath();x.moveTo(a*k,0);x.lineTo(a*k,-26*k);x.stroke();x.fillStyle=C;x.beginPath();for(let i=0;i<5;i++){const q=i/5*Math.PI*2;x.arc(a*k+Math.cos(q)*5*k,-28*k+Math.sin(q)*5*k,4*k,0,7)}x.fill();x.fillStyle='#fff6b0';x.beginPath();x.arc(a*k,-28*k,3*k,0,7);x.fill()}}
     else if(pr.k==='crystal'){const cc=KD==='dragon'?'#ff7a3a':KD==='van'?'#e07aff':'#7ad8ff';x.fillStyle=cc;x.globalAlpha=.85;for(const[a,hh,w]of[[-12,44,10],[4,64,13],[18,36,9]]){x.beginPath();x.moveTo((a-w)*k,0);x.lineTo(a*k,-hh*k);x.lineTo((a+w)*k,0);x.fill()}x.globalAlpha=.5;x.fillStyle='#fff';x.beginPath();x.moveTo(4*k,-60*k);x.lineTo(8*k,-20*k);x.lineTo(1*k,-20*k);x.fill()}
     else if(pr.k==='mush'){x.fillStyle='#e8e0d0';x.fillRect(-5*k,-30*k,10*k,30*k);x.fillStyle=C;x.shadowColor=C;x.shadowBlur=KD==='dark'?16:0;x.beginPath();x.ellipse(0,-30*k,22*k,14*k,0,Math.PI,0);x.fill();x.shadowBlur=0;x.fillStyle='#fff';for(const a of[-10,6]){x.beginPath();x.arc(a*k,-36*k,3*k,0,7);x.fill()}}
     else if(pr.k==='mill'){x.fillStyle='#f2efe8';x.beginPath();x.moveTo(-12*k,0);x.lineTo(-7*k,-80*k);x.lineTo(7*k,-80*k);x.lineTo(12*k,0);x.fill();x.save();x.translate(0,-80*k);x.rotate(t*3);x.fillStyle=C;for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.fillRect(0,-4*k,40*k,8*k)}x.restore();x.fillStyle='#5a6070';x.beginPath();x.arc(0,-80*k,4*k,0,7);x.fill()}
     else if(pr.k==='tower')towerD(k,C);
     else if(pr.k==='castle'){x.globalAlpha=.9;x.fillStyle='#8a8090';x.fillRect(-40*k,-70*k,80*k,70*k);x.fillRect(-52*k,-110*k,26*k,110*k);x.fillRect(26*k,-110*k,26*k,110*k);for(const a of[-52,26])for(let i=0;i<3;i++)x.fillRect((a+i*9)*k,-118*k,6*k,8*k);x.fillStyle='#3a2a40';x.beginPath();x.moveTo(-12*k,0);x.lineTo(-12*k,-30*k);x.arc(0,-30*k,12*k,Math.PI,0);x.lineTo(12*k,0);x.fill();x.fillRect(-42*k,-90*k,6*k,10*k);x.fillRect(36*k,-90*k,6*k,10*k);
      for(const a of[-39,39]){x.fillStyle='#ccc';x.fillRect((a-1)*k,-140*k,2*k,22*k);x.fillStyle=C;x.beginPath();x.moveTo((a+1)*k,-140*k);x.lineTo((a+20)*k,-134*k+Math.sin(t*5+a)*2*k);x.lineTo((a+1)*k,-128*k);x.fill()}}
     else if(pr.k==='banner'){x.fillStyle='#6a5a48';x.fillRect(-2*k,-80*k,4*k,80*k);x.fillStyle=C;x.beginPath();x.moveTo(2*k,-80*k);x.lineTo(34*k,-74*k+Math.sin(t*5+pr.x)*3*k);x.lineTo(2*k,-60*k);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(-0,-84*k,4*k,0,7);x.fill()}
     else if(pr.k==='flag'){x.fillStyle='#ccc';x.fillRect(-1.5*k,-70*k,3*k,70*k);x.fillStyle=C;x.beginPath();x.moveTo(1.5*k,-70*k);x.lineTo(30*k,-62*k+Math.sin(t*4)*2*k);x.lineTo(1.5*k,-54*k);x.fill()}
     x.restore()};
    /* stone ledge (user ref): top row of big rounded bricks, a narrower lower row, dark outline, light top edge, small cracks */
    const stoneL=(ox,L,oy)=>{const n=Math.max(1,Math.round(L/38)),bw=L/n;x.save();x.lineJoin='round';x.lineWidth=2.4*S;x.strokeStyle='#4e4840';
     const m=Math.max(1,n-1),bw2=(L-16)/m;for(let i=0;i<m;i++){const bx=ox+(8+i*bw2)*S;x.fillStyle='#8f897e';x.beginPath();x.roundRect(bx+1*S,oy+12*S,bw2*S-2*S,9*S,3*S);x.fill();x.stroke()}
     for(let i=0;i<n;i++){const bx=ox+i*bw*S,h=(i*7)%3;x.fillStyle=h===1?'#aca69a':'#a29c90';x.beginPath();x.roundRect(bx+1*S,oy-2*S,bw*S-2*S,15*S,4*S);x.fill();x.stroke();
      x.fillStyle='#c9c3b6';x.beginPath();x.roundRect(bx+3.5*S,oy,bw*S-7*S,3.5*S,2*S);x.fill();x.strokeStyle='#6e675d';x.lineWidth=1.1*S;x.beginPath();if(i%3===0){x.moveTo(bx+bw*.3*S,oy+5*S);x.lineTo(bx+bw*.42*S,oy+8*S);x.lineTo(bx+bw*.38*S,oy+11*S)}else if(i%3===1){x.moveTo(bx+bw*.65*S,oy+6*S);x.lineTo(bx+bw*.75*S,oy+7*S)}x.stroke();x.fillStyle='#7d776c';x.beginPath();x.arc(bx+bw*.75*S,oy+9*S,1.1*S,0,7);x.fill();x.lineWidth=2.4*S;x.strokeStyle='#4e4840'}
     x.restore()};
    /* themed blocks (in place of the star boxes) and platforms per map (user ref images 2026-12-14, drawn in code; sizes stretched to fit) */
    const hs=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
    const PAL={canyon:['#ee9a62','#d4783f','#a8542a','#5e2810','#f8b884','#c46a36'],beach:['#cfc9bd','#aea89b','#86807a','#4a453f','#e2ddd2','#a29c90'],meadow:['#a89a86','#8e8270','#665c4e','#3a332a','#bcae98','#837766'],moss:['#a4a690','#8a8c76','#66684f','#3a3c2c','#b8baa2','#7e806a']};
    /* layered rock: rows of flat stones, the top row lighter with a bevel */
    const slabsRaw=(x,bx,by,bw,bh,P,sd)=>{x.save();x.lineJoin='round';x.fillStyle=P[2];x.strokeStyle=P[3];x.lineWidth=2*S;x.beginPath();x.roundRect(bx,by+2*S,bw,bh-2*S,3*S);x.fill();x.stroke();
     const nr=Math.max(1,Math.round(bh/(15*S))),rh=bh/nr;
     for(let r=0;r<nr;r++){const yy=by+r*rh,top=r===0,cw=(top?30:24)*S,o=top?3*S:0,xe=bx+bw+o;let xx=bx-o-(r%2?cw*.45:0),j=0;
      while(xx<xe){const w=cw*(.75+hs(sd+r*13+j)*.6),a=Math.max(xx,bx-o),e=Math.min(xx+w,xe);if(e-a>3*S){const jt=hs(sd+r*7+j*3)*2.5*S;x.fillStyle=top?P[0]:(hs(sd+j+r)<.5?P[1]:P[5]);x.beginPath();x.moveTo(a+1*S,yy+jt);x.lineTo(e-1*S,yy+2.5*S-jt);x.lineTo(e-2*S,yy+rh-1*S);x.lineTo(a+2*S,yy+rh-1*S);x.closePath();x.fill();x.stroke();
        if(top){x.fillStyle=P[4];x.fillRect(a+3*S,yy+3*S,Math.max(0,e-a-6*S),2.5*S)}else if(hs(sd+j*5+r)<.4){x.beginPath();x.moveTo(a+(e-a)*.3,yy+rh*.45);x.lineTo(a+(e-a)*.6,yy+rh*.55);x.stroke()}}xx+=w;j++}}
     x.restore()};
    /* picture cache (user 2026-12-15: the wind map stuttered on a phone): a slab or grass top is drawn once at this zoom, then copied every frame */
    const PCH=new Map();let pchS=0;
    const cached=(key,w,h,pad,draw)=>{if(pchS!==S*dpr){PCH.clear();pchS=S*dpr}let c2=PCH.get(key);if(!c2){if(PCH.size>260)PCH.clear();c2=document.createElement('canvas');c2.width=Math.max(1,Math.ceil((w+pad*2)*dpr));c2.height=Math.max(1,Math.ceil((h+pad*2)*dpr));const g=c2.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);draw(g,pad);PCH.set(key,c2)}return c2};
    const slabs=(bx,by,bw,bh,P,sd)=>{if(bw>2600||bh>1200){slabsRaw(x,bx,by,bw,bh,P,sd);return}const pd=8*S,c2=cached('s'+bw.toFixed(1)+'_'+bh.toFixed(1)+'_'+sd+'_'+P.join(''),bw,bh,pd,(g,o)=>slabsRaw(g,o,o,bw,bh,P,sd));x.drawImage(c2,bx-pd,by-pd,c2.width/dpr,c2.height/dpr)};
    const grassT=(bx,by,bw)=>{if(bw>2600){grassTRaw(x,bx,by,bw);return}const pd=16*S,c2=cached('g'+bw.toFixed(1),bw,0,pd,(g,o)=>grassTRaw(g,o,o,bw));x.drawImage(c2,bx-pd,by-pd,c2.width/dpr,c2.height/dpr)};
    /* grass top with blades hanging over the edge (wind map) */
    const grassTRaw=(x,bx,by,bw)=>{x.save();x.lineJoin='round';x.fillStyle='#4caf3a';x.strokeStyle='#2f7a24';x.lineWidth=1.6*S;x.beginPath();x.moveTo(bx-4*S,by-2*S);let i=0;for(let k=0;k<=bw+8*S;k+=6*S,i++)x.lineTo(bx-4*S+k,by+(i%2?10:5)*S+(i%3)*S);x.lineTo(bx+bw+4*S,by-2*S);x.quadraticCurveTo(bx+bw/2,by-5*S,bx-4*S,by-2*S);x.closePath();x.fill();x.stroke();
     x.fillStyle='#7ad04e';x.fillRect(bx,by-2*S,bw,2.5*S);x.strokeStyle='#3f9a30';x.lineWidth=1.6*S;x.beginPath();for(let k=6*S;k<bw-4*S;k+=17*S){x.moveTo(bx+k,by-2*S);x.lineTo(bx+k-2*S,by-8*S);x.moveTo(bx+k+2*S,by-2*S);x.lineTo(bx+k+3*S,by-9*S);x.moveTo(bx+k+4*S,by-2*S);x.lineTo(bx+k+7*S,by-6*S)}x.stroke();x.restore()};
    const palmT=(px,py,k,d)=>{x.save();x.translate(px,py);x.scale(d*k*S,k*S);x.fillStyle='#3fae4a';x.strokeStyle='#1f6a2a';x.lineWidth=1.5;for(const a of[-1.9,-1.2,-.5,.2]){x.save();x.rotate(a);x.beginPath();x.ellipse(14,0,15,4,0,0,7);x.fill();x.stroke();x.restore()}x.restore()};
    /* jungle blocks: logs tied with rope under a plank top */
    const logs=(bx,by,bw,bh,b)=>{x.save();x.lineJoin='round';x.strokeStyle='#4a2a12';x.lineWidth=2*S;x.fillStyle='#6a4020';x.fillRect(bx,by,bw,bh);const ph=Math.min(9*S,bh*.3),lh=11*S;
     for(let yy=by+ph,r=0;yy<by+bh-2*S;yy+=lh,r++){const hh=Math.min(lh,by+bh-yy);x.fillStyle='#8f5e30';x.beginPath();x.roundRect(bx+1*S,yy+.5*S,bw-2*S,hh-1*S,hh/2);x.fill();x.stroke();x.strokeStyle='#b07a44';x.lineWidth=1.4*S;x.beginPath();x.moveTo(bx+5*S,yy+3*S);x.lineTo(bx+bw-5*S,yy+3*S);x.stroke();x.strokeStyle='#4a2a12';x.lineWidth=2*S;const jx=bx+bw*(.35+hs(b.x0+r)*.3);x.beginPath();x.moveTo(jx,yy+1*S);x.lineTo(jx,yy+hh-1*S);x.stroke()}
     const n=Math.max(2,Math.round(bw/(13*S))),pw=(bw+4*S)/n;for(let i=0;i<n;i++){x.fillStyle=i%2?'#c99258':'#d6a066';x.beginPath();x.roundRect(bx-2*S+i*pw,by-1*S,pw-1*S,ph+1*S,1.5*S);x.fill();x.stroke()}
     x.strokeStyle='#d8b070';x.lineWidth=2.2*S;x.beginPath();for(const f of bw>40*S?[.16,.84]:[.5]){const rx=bx+bw*f;for(let yy=by;yy<by+bh-4*S;yy+=7*S){x.moveTo(rx-3*S,yy);x.lineTo(rx+3*S,yy+7*S);x.moveTo(rx+3*S,yy);x.lineTo(rx-3*S,yy+7*S)}}x.stroke();
     if(b.st===3||(!b.st&&hs(b.x0)<.4))palmT(bx+bw-4*S,by+2*S,.9,1);if(b.st===1)palmT(bx+3*S,by+4*S,.8,-1);x.restore()};
    /* dark map blocks: stacked pumpkins */
    const pump=(bx,by,bw,bh,b)=>{x.save();x.lineJoin='round';const n=Math.max(1,Math.round(bh/(34*S))),rh=bh/n,m=Math.max(3,Math.round(bw/(15*S))),ord=[...Array(m).keys()].sort((a,c)=>Math.abs(c-(m-1)/2)-Math.abs(a-(m-1)/2));x.lineWidth=2*S;
     for(let r=n-1;r>=0;r--){const yy=by+r*rh,cy=yy+rh/2;for(const i of ord){const cx2=bx+bw*(i+.5)/m,rx=bw/m*.78,ry=rh*.5;x.fillStyle=i%2?'#f08a2a':'#e87a1c';x.strokeStyle='#8a3608';x.beginPath();x.ellipse(cx2,cy,rx,ry,0,0,7);x.fill();x.stroke();x.fillStyle='#ffc98a99';x.beginPath();x.ellipse(cx2-rx*.3,cy-ry*.45,rx*.22,ry*.13,-.3,0,7);x.fill()}
      x.fillStyle='#f6a24a';x.beginPath();x.ellipse(bx+bw/2,yy+2.5*S,bw*.36,2.4*S,0,0,7);x.fill();
      if(hs(b.x0+r*3)<.55){const lx=bx+bw*(.2+hs(r+b.x0*3)*.6),ly=yy+rh*.4;x.fillStyle='#4a9a3a';x.strokeStyle='#245a1a';x.lineWidth=1.5*S;x.beginPath();x.ellipse(lx,ly,6*S,4*S,-.5,0,7);x.fill();x.stroke();x.strokeStyle='#5aaa3a';x.beginPath();x.arc(lx+8*S,ly-1*S,3*S,Math.PI,Math.PI*2.6);x.stroke();x.lineWidth=2*S}}
     if(n===1||hs(b.x0)<.4){x.strokeStyle='#3a6a1a';x.lineWidth=3*S;x.lineCap='round';x.beginPath();x.moveTo(bx+bw*.3,by+2*S);x.quadraticCurveTo(bx+bw*.3-2*S,by-6*S,bx+bw*.3+5*S,by-8*S);x.stroke()}x.restore()};
    /* gravity map blocks: snowball / two balls / full snowman (by height) */
    const snow=(bx,by,bw,bh)=>{x.save();x.lineJoin='round';const c=bh<48*S?1:bh<78*S?2:3,cx2=bx+bw/2;
     const ball=(cy,rx,ry)=>{const g=x.createLinearGradient(0,cy-ry,0,cy+ry);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#c4d8ee');x.fillStyle=g;x.strokeStyle='#5a7ca8';x.lineWidth=2*S;x.beginPath();x.ellipse(cx2,cy,rx,ry,0,0,7);x.fill();x.stroke();x.fillStyle='#ffffffaa';x.beginPath();x.ellipse(cx2-rx*.35,cy-ry*.4,rx*.25,ry*.15,-.3,0,7);x.fill()};
     const arm=(ax,ay,d)=>{x.strokeStyle='#6a4a2a';x.lineWidth=2.4*S;x.lineCap='round';x.beginPath();x.moveTo(ax,ay);x.lineTo(ax+d*15*S,ay-9*S);x.moveTo(ax+d*9*S,ay-5.5*S);x.lineTo(ax+d*11*S,ay-13*S);x.moveTo(ax+d*12*S,ay-7*S);x.lineTo(ax+d*19*S,ay-7*S);x.stroke()};
     const btn=yy=>{x.fillStyle='#1d2340';x.beginPath();x.arc(cx2,yy,2*S,0,7);x.fill()};
     if(c===1)ball(by+bh/2,bw/2,bh/2);
     else if(c===2){const h1=bh*.58,h2=bh*.48;arm(cx2-bw*.36,by+h2*.5,-1);arm(cx2+bw*.36,by+h2*.5,1);ball(by+bh-h1/2,bw/2,h1/2);ball(by+h2/2,bw*.42,h2/2);for(let k=0;k<3;k++)btn(by+h2*(.28+k*.22))}
     else{const h1=bh*.4,h2=bh*.36,h3=bh*.32;arm(cx2-bw*.34,by+h3+h2*.35,-1);arm(cx2+bw*.34,by+h3+h2*.35,1);ball(by+bh-h1/2,bw/2,h1/2);ball(by+h3+h2/2,bw*.42,h2/2+2*S);ball(by+h3/2,bw*.34,h3/2);for(let k=0;k<3;k++)btn(by+h3+h2*(.3+k*.22));
      x.fillStyle='#1d2340';for(const ex of[-.42,.22]){x.beginPath();x.arc(cx2+bw*.34*ex,by+h3*.38,2*S,0,7);x.fill()}x.fillStyle='#ff8a2a';x.strokeStyle='#a04a10';x.lineWidth=1*S;x.beginPath();x.moveTo(cx2-bw*.06,by+h3*.48);x.lineTo(cx2-bw*.06-13*S,by+h3*.58);x.lineTo(cx2-bw*.06,by+h3*.68);x.closePath();x.fill();x.stroke();x.fillStyle='#1d2340';for(let k=0;k<5;k++){x.beginPath();x.arc(cx2-bw*.14+k*bw*.06,by+h3*.8+Math.sin(k/4*Math.PI)*1.5*S,1.1*S,0,7);x.fill()}}
     x.fillStyle='#eef6ff';x.beginPath();x.ellipse(cx2,by+bh,bw*.6,4*S,0,Math.PI,0);x.fill();x.restore()};
    /* vanishing map: faceted gems in pink / purple / teal */
    const GC=[['#ff7ac8','#c03a8a'],['#b088ff','#6a3ac0'],['#5ae8dc','#1f9a9a']];
    const gem=(gx,gy,gw,gh,ci,sp)=>{const C=GC[ci],c=Math.min(gw,gh)*.28;x.fillStyle=C[0];x.beginPath();x.moveTo(gx+c,gy);x.lineTo(gx+gw-c,gy);x.lineTo(gx+gw,gy+c);x.lineTo(gx+gw,gy+gh-c);x.lineTo(gx+gw-c,gy+gh);x.lineTo(gx+c,gy+gh);x.lineTo(gx,gy+gh-c);x.lineTo(gx,gy+c);x.closePath();x.fill();x.stroke();
     x.fillStyle=C[1];x.globalAlpha=.5;x.beginPath();x.moveTo(gx+gw*.5,gy+gh);x.lineTo(gx+gw-c,gy+gh);x.lineTo(gx+gw,gy+gh-c);x.lineTo(gx+gw,gy+gh*.5);x.closePath();x.fill();x.globalAlpha=1;
     x.fillStyle='#ffffffa0';x.beginPath();x.moveTo(gx+c,gy+2*S);x.lineTo(gx+gw*.55,gy+2*S);x.lineTo(gx+c*.5,gy+gh*.55);x.closePath();x.fill();
     if(sp){x.globalAlpha=.5+.5*Math.sin(t*4+sp);x.fillStyle='#fff';const qx=gx+gw*.7,qy=gy+gh*.38,r=3.2*S;x.beginPath();x.moveTo(qx,qy-r);x.lineTo(qx+r*.3,qy-r*.3);x.lineTo(qx+r,qy);x.lineTo(qx+r*.3,qy+r*.3);x.lineTo(qx,qy+r);x.lineTo(qx-r*.3,qy+r*.3);x.lineTo(qx-r,qy);x.lineTo(qx-r*.3,qy-r*.3);x.fill();x.globalAlpha=1}};
    const shard=(px,py,h,ci)=>{x.fillStyle=GC[ci][0];x.beginPath();x.moveTo(px-3.5*S,py);x.lineTo(px,py-h);x.lineTo(px+3.5*S,py);x.closePath();x.fill();x.stroke()};
    const gems=(bx,by,bw,bh,sd,down)=>{x.save();x.lineJoin='round';x.strokeStyle='#3a1f66';x.lineWidth=1.8*S;if(!window.LITE){x.shadowColor='#c08aff';x.shadowBlur=10}x.fillStyle='#5a3a96';x.fillRect(bx,by+2*S,bw,bh-2*S);x.shadowBlur=0;
     const nr=Math.max(1,Math.round(bh/(14*S))),rh=bh/nr;for(let r=0;r<nr;r++){const yy=by+r*rh;let xx=bx-(r%2?9*S:0),j=0;while(xx<bx+bw){const w=(20+hs(sd+r*11+j)*10)*S,a=Math.max(xx,bx),e=Math.min(xx+w,bx+bw);if(e-a>5*S)gem(a,yy,e-a,rh,Math.floor(hs(sd+r*5+j*3)*3),hs(sd+j*7+r)<.2?j+r*3+1:0);xx+=w;j++}}
     if(down){for(const[ox,h,ci]of[[4,12,1],[11,8,2],[-4,9,0]]){shard(bx+ox*S,by+bh,-h*S,ci);shard(bx+bw-ox*S,by+bh,-h*S,(ci+1)%3)}}else if(bh>30*S){shard(bx-2*S,by+bh,10*S,1);shard(bx+4*S,by+bh,7*S,2);shard(bx+bw+2*S,by+bh,9*S,0)}x.restore()};
    /* coconut map platform: planks tied with rope on a log, straw fringe, coconuts, palm leaves */
    const woodP=(bx,by,bw,sd)=>{x.save();x.lineJoin='round';x.strokeStyle='#4a2a12';x.lineWidth=2*S;palmT(bx-2*S,by+4*S,.8,-1);palmT(bx+bw+2*S,by+4*S,.8,1);
     x.fillStyle='#d8b860';x.beginPath();x.moveTo(bx,by+16*S);let i=0;for(let k=0;k<=bw;k+=7*S,i++)x.lineTo(bx+k,by+(i%2?27:20)*S+hs(sd+i)*3*S);x.lineTo(bx+bw,by+16*S);x.closePath();x.fill();
     for(let k=24*S;k<bw-10*S;k+=90*S){const cx2=bx+k+hs(sd+k)*20*S;x.fillStyle='#7a4a24';x.beginPath();x.arc(cx2,by+25*S,5.5*S,0,7);x.arc(cx2+9*S,by+23*S,5*S,0,7);x.fill();x.fillStyle='#7ac04a';x.beginPath();x.arc(cx2-8*S,by+22*S,5*S,0,7);x.fill()}
     x.fillStyle='#8f5e30';x.beginPath();x.roundRect(bx,by+7*S,bw,11*S,5*S);x.fill();x.stroke();x.strokeStyle='#b07a44';x.lineWidth=1.4*S;x.beginPath();x.moveTo(bx+5*S,by+10*S);x.lineTo(bx+bw-5*S,by+10*S);x.stroke();
     const n=Math.max(2,Math.round(bw/(15*S))),pw=bw/n;x.strokeStyle='#4a2a12';x.lineWidth=2*S;for(let j=0;j<n;j++){x.fillStyle=j%2?'#c99258':'#d6a066';x.beginPath();x.roundRect(bx+j*pw,by-1*S,pw-1*S,9*S,1.5*S);x.fill();x.stroke()}
     x.strokeStyle='#e0c080';x.lineWidth=2.2*S;x.beginPath();for(let k=12*S;k<bw;k+=Math.max(60*S,bw/4)){x.moveTo(bx+k-3*S,by-1*S);x.lineTo(bx+k+3*S,by+17*S);x.moveTo(bx+k+3*S,by-1*S);x.lineTo(bx+k-3*S,by+17*S)}x.stroke();x.restore()};
    /* jungle platform: mossy stones, roots across, vines hanging */
    const mossP=(bx,by,bw,sd)=>{const th=26*S;slabs(bx,by,bw,th,PAL.moss,sd);x.save();x.lineCap='round';
     x.strokeStyle='#7a4a24';x.lineWidth=3.2*S;x.beginPath();for(let k=20*S;k<bw-50*S;k+=70*S){const o=hs(sd+k)*20*S;x.moveTo(bx+k+o,by+1*S);x.bezierCurveTo(bx+k+o+12*S,by+12*S,bx+k+o+28*S,by+8*S,bx+k+o+44*S,by+th)}x.stroke();
     x.fillStyle='#6ab83a';for(let k=0;k<bw-6*S;k+=22*S){const w=(10+hs(sd+k)*14)*S;x.beginPath();x.ellipse(bx+k+w/2,by+1*S,w/2,3*S,0,0,7);x.fill();if(hs(sd+k*3)<.4){x.beginPath();x.ellipse(bx+k+w*.6,by+6*S,4*S,5*S,0,0,7);x.fill()}}
     x.strokeStyle='#4caf3a';x.lineWidth=2*S;x.beginPath();for(let k=30*S;k<bw-24*S;k+=55*S){const L=(10+hs(sd+k*5)*14)*S;x.moveTo(bx+k,by+th-2*S);x.quadraticCurveTo(bx+k+12*S,by+th+L,bx+k+24*S,by+th-2*S)}x.stroke();
     x.fillStyle='#2f8a4a';for(const[ex,d]of[[bx+2*S,-1],[bx+bw-2*S,1]])for(const a of[.5,1.1,1.7]){x.save();x.translate(ex,by+th-4*S);x.rotate(d>0?a-.3:Math.PI-a+.3);x.beginPath();x.ellipse(10*S,0,11*S,3.5*S,0,0,7);x.fill();x.restore()}x.restore()};
    /* gravity map raised platform: ice slab with icicles */
    const iceP=(bx,by,bw,sd)=>{x.save();x.lineJoin='round';x.strokeStyle='#4a8ab8';x.lineWidth=2*S;x.fillStyle='#bfe6fa';let i=0;for(let k=6*S;k<bw-4*S;k+=13*S,i++){const L=(8+hs(sd+i)*16)*S;x.beginPath();x.moveTo(bx+k-4*S,by+12*S);x.lineTo(bx+k,by+12*S+L);x.lineTo(bx+k+4*S,by+12*S);x.closePath();x.fill();x.stroke()}
     const g=x.createLinearGradient(0,by,0,by+15*S);g.addColorStop(0,'#f4fcff');g.addColorStop(1,'#8fcff0');x.fillStyle=g;x.beginPath();x.roundRect(bx-2*S,by-1*S,bw+4*S,15*S,6*S);x.fill();x.stroke();
     x.fillStyle='#ffffffcc';x.fillRect(bx+6*S,by+1.5*S,Math.max(0,bw-12*S),2.5*S);x.strokeStyle='#ffffffaa';x.lineWidth=1.4*S;x.beginPath();for(let k=20*S;k<bw-10*S;k+=45*S){x.moveTo(bx+k,by+5*S);x.lineTo(bx+k+8*S,by+10*S)}x.stroke();x.restore()};
    const blkD=(bx,by,bw,bh,b)=>{const sd=Math.round(b.x0);
     if(ST==='canyon'||ST==='beach')slabs(bx,by,bw,bh,PAL[ST],sd);else if(ST==='meadow'){slabs(bx,by+4*S,bw,bh-4*S,PAL.meadow,sd);grassT(bx,by+3*S,bw)}
     else if(ST==='jungle')logs(bx,by,bw,bh,b);else if(ST==='dark')pump(bx,by,bw,bh,b);else if(ST==='space')snow(bx,by,bw,bh);else if(ST==='crystal')gems(bx,by,bw,bh,sd);else return false;return true};
    const platD=q=>{const bx=(q.x0-camX)*S,bw=(q.x1-q.x0)*S,by=q.y*S,sd=Math.round(q.x0);
     if(ST==='canyon'){slabs(bx,by,bw,26*S,PAL.canyon,sd)}else if(ST==='beach')woodP(bx,by,bw,sd);else if(ST==='meadow'){slabs(bx,by+3*S,bw,30*S,PAL.meadow,sd);grassT(bx,by+2*S,bw)}
     else if(ST==='jungle')mossP(bx,by,bw,sd);else if(ST==='space')iceP(bx,by,bw,sd);else if(ST==='crystal')gems(bx,by,bw,24*S,sd,1);else return false;return true};
    /* dark map wall torch */
    const torchD=(sx,sy)=>{const fl=1+Math.sin(t*21+sx)*.06+Math.sin(t*8)*.05;x.save();x.translate(sx,sy);x.fillStyle='#5a3a1a';x.strokeStyle='#2a1a0a';x.lineWidth=1.5*S;x.beginPath();x.rect(-3*S,-56*S,6*S,56*S);x.fill();x.stroke();x.fillStyle='#4a4a56';x.beginPath();x.moveTo(-8*S,-62*S);x.lineTo(8*S,-62*S);x.lineTo(5*S,-54*S);x.lineTo(-5*S,-54*S);x.closePath();x.fill();x.stroke();
     const g=x.createRadialGradient(0,-70*S,2*S,0,-70*S,40*S);g.addColorStop(0,'rgba(255,190,80,.55)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(-40*S,-110*S,80*S,80*S);
     x.fillStyle='#ff8a1f';x.beginPath();x.moveTo(-7*S,-62*S);x.quadraticCurveTo(-7*S,-76*S*fl,0,-86*S*fl);x.quadraticCurveTo(7*S,-76*S*fl,7*S,-62*S);x.fill();x.fillStyle='#ffe07a';x.beginPath();x.ellipse(0,-68*S,3.5*S,7*S*fl,0,0,7);x.fill();x.restore()};
    /* tower (user ref): grey brick tower, wide crenellated top, arched windows, wooden door */
    const towerD=(k,C)=>{x.lineJoin='round';x.strokeStyle='#4a4640';x.lineWidth=3*k;x.fillStyle='#9a948a';x.beginPath();x.moveTo(-30*k,0);x.lineTo(-27*k,-150*k);x.lineTo(27*k,-150*k);x.lineTo(30*k,0);x.closePath();x.fill();x.stroke();
     x.save();x.clip();x.strokeStyle='#00000030';x.lineWidth=1.4*k;for(let r=0,yy=-150;yy<0;yy+=12,r++){x.beginPath();x.moveTo(-32*k,yy*k);x.lineTo(32*k,yy*k);x.stroke();for(let xx=(r%2?-24:-32);xx<32;xx+=16){x.beginPath();x.moveTo(xx*k,yy*k);x.lineTo(xx*k,(yy+12)*k);x.stroke()}}x.fillStyle='#ffffff14';x.fillRect(-30*k,-150*k,14*k,150*k);x.fillStyle='#00000018';x.fillRect(16*k,-150*k,16*k,150*k);x.restore();
     x.fillStyle='#a8a296';x.strokeStyle='#4a4640';x.lineWidth=3*k;x.beginPath();x.moveTo(-36*k,-150*k);x.lineTo(-38*k,-172*k);x.lineTo(38*k,-172*k);x.lineTo(36*k,-150*k);x.closePath();x.fill();x.stroke();
     for(let m=0;m<5;m++){x.beginPath();x.roundRect((-38+m*16.4)*k,-186*k,11*k,15*k,2*k);x.fill();x.stroke()}
     const win=(wx,wy)=>{x.fillStyle='#2a1a30';x.beginPath();x.moveTo(wx-5*k,wy+8*k);x.lineTo(wx-5*k,wy);x.arc(wx,wy,5*k,Math.PI,0);x.lineTo(wx+5*k,wy+8*k);x.closePath();x.fill();x.stroke();x.fillStyle='#a8a296';x.fillRect(wx-7*k,wy+8*k,14*k,3*k)};x.lineWidth=2*k;win(-8*k,-120*k);win(9*k,-75*k);
     x.fillStyle='#c4beb2';x.beginPath();x.moveTo(-14*k,0);x.lineTo(-14*k,-26*k);x.arc(0,-26*k,14*k,Math.PI,0);x.lineTo(14*k,0);x.fill();x.stroke();x.fillStyle='#8a5a2b';x.beginPath();x.moveTo(-10*k,0);x.lineTo(-10*k,-26*k);x.arc(0,-26*k,10*k,Math.PI,0);x.lineTo(10*k,0);x.fill();x.strokeStyle='#5a3a1a';x.lineWidth=1.2*k;for(const xx of[-4,2])x.beginPath(),x.moveTo(xx*k,-34*k),x.lineTo(xx*k,0),x.stroke();x.fillStyle='#3a2a1a';x.beginPath();x.arc(5*k,-14*k,1.6*k,0,7);x.fill();
     x.fillStyle='#ccc';x.fillRect(-1*k,-212*k,2*k,28*k);x.fillStyle=C;x.beginPath();x.moveTo(1*k,-212*k);x.lineTo(24*k,-205*k+Math.sin(t*5)*2*k);x.lineTo(1*k,-198*k);x.fill()};
    const trapD=(sx,sy,own,u)=>{/* user: a wide plate with the spikes hidden in the ground; stepping on it shoots them up, then it is gone */x.save();x.translate(sx,sy);if(u){x.fillStyle='#e8e8ee';x.strokeStyle='#5a6070';x.lineWidth=1.2*S;for(let k=-30;k<=30;k+=7.5){x.beginPath();x.moveTo((k-3.5)*S,0);x.lineTo(k*S,-22*S*u);x.lineTo((k+3.5)*S,0);x.fill();x.stroke()}}x.fillStyle=own?'#4a4a56':'#7a2a30';x.beginPath();x.roundRect(-34*S,-3*S,68*S,5*S,2*S);x.fill();x.fillStyle=own?'#8a8a96':'#ff5a5a';for(let k=-28;k<=28;k+=8){x.beginPath();x.arc(k*S,-1*S,1.4*S,0,7);x.fill()}x.restore()};
    const frame=now=>{if(!c.alive()){off();return}V=win(camX-120,camX+VW+120);N=win(p.x-500,p.x+700);const dt=Math.min(.033,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
     drHit=Math.max(0,drHit-dt);hpD+=(hpT-hpD)*Math.min(1,dt*5);
     if(intro<IN){const n0=Math.ceil(IN-intro);intro+=dt;const n1=Math.ceil(IN-intro);if(n1!==n0&&n1<3)SFX.click();c.info(TH.nm);if(intro>=IN){SFX.hop&&SFX.hop(1)}}
     else if(!ended){t+=dt;RIVS.forEach((R2,i)=>{if(KD==='wind'){const w=wind();R2.wo=(R2.wo||0)+((w&&!w.arrow?w.d*110:0)-(R2.wo||0)*.12)*dt}R2.x=Math.min(FIN+40,Math.max(START,START+(FIN-START)*Math.min(1,Math.max(0,t-R2.del)/R2.time)+(R2.wo||0)*(1-Math.min(1,Math.max(0,t-R2.del)/R2.time))));if(LV&&LV.real(i+1))return;if(LV&&!LV.host)return;for(const tr of traps)if((LV?tr.by!==i+1:tr.own)&&!tr.used&&Math.abs(R2.x-tr.x)<34){tr.used=t;R2.del+=1;if(LV)LV.msg('bh',{b:LV.seat(i+1),id:tr.id});if(tr.own)trapMsg(R2.nm)}});world(dt);for(let k=0;k<3;k++){if(!ended)step(dt/3)}if(!ended){c.left(LIMIT-t);if(t>=LIMIT)finish(false)}
      if(!ended)c.info(p.out>0?`${p.why} חוזרים אחורה…`:`${Math.round(Math.min(100,(best-START)/(FIN-START)*100))}% מהדרך · ${sec(t)}`);if(c.room)c.room.pos({x:Math.round(p.x),y:Math.round(p.y),s:!p.gr?(p.vy<0?'up':'fall'):(dh||p.cr>0)?'cr':'run',o:p.out>0?1:0})}
     /* intro camera (user): starts at the finish line, then pans back to the start before the countdown */
     {const tg=Math.max(0,Math.min(FIN+340-VW,p.x-VW*.3));if(intro<IN){const cf=Math.max(0,FIN+340-VW),a=intro<1?0:Math.min(1,(intro-1)/2),e=a*a*(3-2*a);camX=cf+(tg-cf)*e}else camX+=(tg-camX)*Math.min(1,dt*6)}
     const X=v=>(v-camX)*S,Y=v=>v*S,GV=KD==='grav'?GRV[gi]:null,sky=GV?GV.sky:TH.sky,hill=GV?GV.hill:TH.hill;
     {const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);x.fillStyle=g;x.fillRect(0,0,W,H)}
     if(KD==='dark'||(GV&&gi===1)){x.fillStyle='#fff';for(let k=0;k<40;k++){const sx=((k*137-camX*.1)%W+W)%W,sy=(k*71)%(H*.5);x.globalAlpha=.4+.4*Math.sin(t*2+k);x.fillRect(sx,sy,2,2)}x.globalAlpha=1}
     if(GV&&gi===1){x.fillStyle='#3f8ae0';x.beginPath();x.arc(W*.82,H*.16,22*S,0,7);x.fill();x.fillStyle='#4cc96b';x.beginPath();x.arc(W*.82-6*S,H*.16-4*S,9*S,0,7);x.fill()}
     if(GV&&gi===2){x.fillStyle='#fff6b0';x.beginPath();x.arc(W*.82,H*.2,60*S,0,7);x.fill()}
     if(ST==='castle'){{const lg=x.createLinearGradient(0,Y(220),0,Y(330));lg.addColorStop(0,'rgba(255,90,40,0)');lg.addColorStop(1,'rgba(255,90,40,.35)');x.fillStyle=lg;x.fillRect(0,Y(220),W,Y(110))}
      x.fillStyle='#4a2a48';x.beginPath();x.moveTo(0,H);for(let i=0;i<=16;i++){const wx=i*W/16,o=(wx/S+camX*.08)/150;x.lineTo(wx,Y(215+Math.abs(Math.sin(o*1.3))*55+Math.sin(o*.4)*20))}x.lineTo(W,H);x.fill();
      const SP=520,o0=camX*.22,i0=Math.floor(o0/SP)-1;for(let i=i0;i<i0+Math.ceil(W/S/SP)+3;i++){const bx=(i*SP-o0)*S,hh=70+((i*37)%5)*16,tw=(28+((i*13)%3)*8)*S,by=Y(300);x.fillStyle='#2e1a36';
       x.fillRect(bx,by-hh*S,tw,hh*S+H);for(let m=0;m<4;m++)x.fillRect(bx-4*S+m*(tw+8*S)/3.6,by-hh*S-8*S,6*S,8*S);x.fillRect(bx-4*S,by-hh*S,tw+8*S,5*S);
       if(i%2){x.fillRect(bx+tw,by-hh*.55*S,90*S,hh*.55*S+H);for(let m=0;m<6;m++)x.fillRect(bx+tw+4*S+m*15*S,by-hh*.55*S-6*S,8*S,6*S)}
       if(!window.LITE){x.fillStyle='#ffb84a';x.globalAlpha=.55+.25*Math.sin(t*2+i);x.beginPath();x.arc(bx+tw/2,by-hh*.7*S,3*S,Math.PI,0);x.lineTo(bx+tw/2+3*S,by-hh*.7*S+6*S);x.lineTo(bx+tw/2-3*S,by-hh*.7*S+6*S);x.fill();if(i%3===0){x.fillRect(bx+tw*.3,by-hh*.35*S,4*S,6*S)}x.globalAlpha=1}}}
     if(ST==='canyon'){x.fillStyle='#c8703a';x.beginPath();x.moveTo(0,H);for(let i=0;i<=12;i++){const wx=i*W/12,o=((wx/S+camX*.1)/240)|0;x.lineTo(wx,Y(250+((o*53)%70)))}x.lineTo(W,H);x.fill();x.fillStyle='#e0904a66';for(let yy=270;yy<360;yy+=22)x.fillRect(0,Y(yy),W,5*S);
      if(!window.LITE){x.strokeStyle='#3a2a20';x.lineWidth=2.5*S;for(let e=0;e<2;e++){const ex=W*(.3+.4*e)+Math.cos(t*.6+e*3)*90*S,ey=Y(110)+Math.sin(t*.6+e*3)*30*S,f=Math.sin(t*6+e)*6*S;x.beginPath();x.moveTo(ex-16*S,ey+f);x.quadraticCurveTo(ex-6*S,ey-4*S,ex,ey);x.quadraticCurveTo(ex+6*S,ey-4*S,ex+16*S,ey+f);x.stroke()}}}
     if(ST==='crystal'&&!window.LITE){x.strokeStyle='#fff';x.lineWidth=2;for(let k=0;k<3;k++){const u=((t*.35+k*.37)%1),sx=W*(1.1-u*1.2)+k*90,sy=H*(.05+u*.45)+k*20;x.globalAlpha=1-u;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+40,sy-16);x.stroke()}x.globalAlpha=1}
     if(KD!=='dark'&&!(GV&&gi===1)&&!window.LITE){x.fillStyle='#ffffffcc';for(const cl of CLD){const sx=((cl.x-camX*.15)%2340+2340)%2340*S-100*S;if(sx<-200||sx>W+100)continue;const sy=Y(cl.y),k=cl.s*S;x.beginPath();x.ellipse(sx,sy,46*k,16*k,0,0,7);x.ellipse(sx-24*k,sy+4*k,24*k,12*k,0,0,7);x.ellipse(sx+20*k,sy-8*k,26*k,16*k,0,0,7);x.fill()}}
     x.fillStyle=shade(hill,.82);x.beginPath();x.moveTo(0,H);for(let i=0;i<=24;i++){const wx=i*W/24;x.lineTo(wx,Y(300)+Math.sin((wx/S+camX*.18)/170+1)*50*S)}x.lineTo(W,H);x.fill();
     x.fillStyle=hill;x.beginPath();x.moveTo(0,H);for(let i=0;i<=24;i++){const wx=i*W/24;x.lineTo(wx,Y(360)+Math.sin((wx/S+camX*.35)/110)*40*S)}x.lineTo(W,H);x.fill();
     x.fillStyle=TH.pit;x.fillRect(0,Y(WH-30),W,H-Y(WH-30));
     if(TH.pit==='#ff4a10'){x.fillStyle='#ffb02088';for(let k=0;k<6;k++)x.fillRect(0,Y(WH-30)+k*4*S+Math.sin(t*3+k)*2,W,2*S)}
     for(const pr of V.props){if(window.LITE&&pr.k!=='tower')continue;const sx=X(pr.x);if(sx<-90||sx>W+90)continue;propD(pr,sx,Y(pr.y))}
     for(const tc of TCH){const sx=X(tc.x);if(sx<-50||sx>W+50)continue;torchD(sx,Y(tc.y))}
     {const gg=x.createLinearGradient(0,Y(300),0,H);gg.addColorStop(0,TH.gr);gg.addColorStop(1,shade(TH.gr,.55));
     for(const s of V.segs){if(X(s.x1)<-10||X(s.x0)>W+10)continue;x.fillStyle=gg;x.beginPath();x.moveTo(X(s.x0),Y(s.y0));x.lineTo(X(s.x1),Y(s.y1));x.lineTo(X(s.x1),H);x.lineTo(X(s.x0),H);x.fill();
      x.fillStyle=shade(TH.gr,.8);for(let k=Math.ceil(s.x0/70)*70;k<s.x1;k+=70){const yy=s.y0+(s.y1-s.y0)*(k-s.x0)/(s.x1-s.x0);x.beginPath();x.ellipse(X(k+((k*7)%30)),Y(yy+28+((k*13)%60)),7*S,4*S,0,0,7);x.fill()}
      x.strokeStyle=s.slide?SLC[ST]:TH.top;x.lineWidth=(s.slide?6:10)*S;x.beginPath();x.moveTo(X(s.x0),Y(s.y0)+4*S);x.lineTo(X(s.x1),Y(s.y1)+4*S);x.stroke();
      if(ST==='castle'&&!s.slide){x.save();x.beginPath();x.moveTo(X(s.x0),Y(s.y0));x.lineTo(X(s.x1),Y(s.y1));x.lineTo(X(s.x1),H);x.lineTo(X(s.x0),H);x.clip();x.strokeStyle='#00000040';x.lineWidth=2*S;const top=Math.min(s.y0,s.y1);for(let yy=top+8,r2=0;yy<WH;yy+=20,r2++){x.beginPath();x.moveTo(X(s.x0),Y(yy));x.lineTo(X(s.x1),Y(yy));x.stroke();for(let k=Math.floor(s.x0/40)*40+(r2%2?20:0);k<s.x1;k+=40){x.beginPath();x.moveTo(X(k),Y(yy));x.lineTo(X(k),Y(yy+20));x.stroke()}}x.restore()}
      if(ST==='jungle'||ST==='dark'){x.strokeStyle=ST==='dark'?'#3a6a9a':'#2f8a3a';x.lineWidth=3*S;x.fillStyle=ST==='dark'?'#4a8ac0':'#3fae4a';for(const ex of[s.x0,s.x1]){const ey=ex===s.x0?s.y0:s.y1;if(V.segs.some(o=>o!==s&&(o.x1===ex||o.x0===ex)))continue;for(let v=0;v<3;v++){const vx=ex+(ex===s.x0?6+v*12:-6-v*12),L=40+v*22;x.beginPath();x.moveTo(X(vx),Y(ey));x.quadraticCurveTo(X(vx+6),Y(ey+L/2),X(vx),Y(ey+L));x.stroke();for(let q=12;q<L;q+=14){x.beginPath();x.ellipse(X(vx+3),Y(ey+q),4*S,2.2*S,.5,0,7);x.fill()}}}}
      if(ST==='canyon'&&!s.slide&&s.y0===s.y1&&((s.x0/10)|0)%3===0){x.fillStyle='#6a4020';for(let k=Math.ceil(s.x0/24)*24;k<s.x1;k+=24)x.fillRect(X(k),Y(s.y0)-3*S,10*S,4*S);x.fillStyle='#9aa0b0';x.fillRect(X(s.x0),Y(s.y0)-5*S,(s.x1-s.x0)*S,2*S)}
      if(!s.slide){x.strokeStyle='#ffffff55';x.lineWidth=2*S;x.beginPath();x.moveTo(X(s.x0),Y(s.y0));x.lineTo(X(s.x1),Y(s.y1));x.stroke();x.fillStyle=TH.top;for(let k=Math.ceil(s.x0/26)*26;k<s.x1-8;k+=26){const yy=s.y0+(s.y1-s.y0)*(k-s.x0)/(s.x1-s.x0);x.beginPath();x.moveTo(X(k),Y(yy));x.lineTo(X(k+4),Y(yy-7));x.lineTo(X(k+8),Y(yy));x.fill()}}}}
     for(const sg of V.signs){const sx=X(sg.x),sy=Y(sg.y);if(sx<-60||sx>W+60)continue;const SG={jungle:['#9a6a3a','#5a3a1a','#fff'],canyon:['#b07a40','#6a4020','#fff'],beach:['#e0b070','#8a6030','#1d2340'],castle:['#8a8090','#4a4050','#ffd23f'],space:['#9aa8c0','#4a5870','#fff'],dark:['#3a4a8a','#1d2340','#9ad0ff'],meadow:['#c08a50','#6a4020','#fff'],crystal:['#a060e0','#4a2a80','#fff']}[ST]||['#9a6a3a','#5a3a1a','#fff'];
      x.fillStyle=SG[1];x.fillRect(sx-3*S,sy-70*S,6*S,70*S);x.fillStyle=SG[0];x.strokeStyle=SG[1];x.lineWidth=2*S;for(const[yy,d]of[[-66,-1],[-42,1]]){x.beginPath();x.moveTo(sx-22*S,sy+yy*S);x.lineTo(sx+16*S,sy+yy*S);x.lineTo(sx+26*S,sy+(yy+9)*S);x.lineTo(sx+16*S,sy+(yy+18)*S);x.lineTo(sx-22*S,sy+(yy+18)*S);x.closePath();x.fill();x.stroke();x.fillStyle=SG[2];x.font=`700 ${Math.round(13*S)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(d<0?'⬈':'⬊',sx,sy+(yy+9.5)*S);x.fillStyle=SG[0]}}
     for(const m of V.muds){if(X(m.x1)<-10||X(m.x0)>W+10)continue;x.fillStyle='#5a3a1a';x.beginPath();x.roundRect(X(m.x0),Y(m.y)-4*S,(m.x1-m.x0)*S,12*S,5*S);x.fill();x.fillStyle='#7a5228';for(let k=m.x0+15;k<m.x1;k+=34){x.beginPath();x.arc(X(k),Y(m.y)-3*S+Math.sin(t*3+k)*1.5*S,4*S,Math.PI,0);x.fill()}}
     for(const b of V.belts){if(X(b.x1)<-10||X(b.x0)>W+10)continue;const bx=X(b.x0),bw=(b.x1-b.x0)*S,by=Y(b.y)-6*S;x.fillStyle='#2a2d3a';x.beginPath();x.roundRect(bx,by,bw,14*S,7*S);x.fill();x.save();x.beginPath();x.rect(bx,by,bw,14*S);x.clip();x.fillStyle=b.d>0?'#36d17a':'#ff5a5a';const o=((t*140*b.d)%40+40)%40;for(let k=-40;k<bw/S+40;k+=40){x.beginPath();x.moveTo(bx+(k+o)*S,by+2*S);x.lineTo(bx+(k+o+12*b.d)*S,by+7*S);x.lineTo(bx+(k+o)*S,by+12*S);x.lineTo(bx+(k+o+6)*S,by+7*S);x.fill()}x.restore()}
     for(const gr of V.gears){const sx=X(gr.x),sy=Y(gr.y),rr2=gr.r*S;if(sx<-rr2-20||sx>W+rr2+20)continue;x.save();x.translate(sx,sy);x.rotate(t*150/gr.r+gr.sp);x.fillStyle='#8a94a8';x.beginPath();for(let k=0;k<28;k++){const a=k/28*Math.PI*2,r=(k%2?rr2:rr2*.9);x.lineTo(Math.cos(a-.06)*r,Math.sin(a-.06)*r);x.lineTo(Math.cos(a+.06)*r,Math.sin(a+.06)*r)}x.closePath();x.fill();x.fillStyle='#b8c0d0';x.beginPath();x.arc(0,0,rr2*.82,0,7);x.fill();x.fillStyle='#6a7488';for(let k=0;k<6;k++){x.save();x.rotate(k*Math.PI/3);x.beginPath();x.ellipse(rr2*.5,0,rr2*.18,rr2*.1,0,0,7);x.fill();x.restore()}x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,rr2*.16,0,7);x.fill();x.fillStyle='#5a6070';x.beginPath();x.arc(0,0,rr2*.07,0,7);x.fill();x.restore()}
     for(const q of V.plats){if(X(q.x1)<-10||X(q.x0)>W+10||!vOn(q)||(vBl(q)&&Math.floor(t*10)%2))continue;if(q.hatch){x.fillStyle='#b45cff';x.fillRect(X(q.x0),Y(q.y)-2*S,(q.x1-q.x0)*S,8*S);x.fillStyle='#fff';x.font=`700 ${Math.round(12*S)}px Fredoka,sans-serif`;x.textAlign='center';x.fillText('⬇',X((q.x0+q.x1)/2),Y(q.y)-8*S+Math.sin(t*6)*2*S);continue}if(q.van==null&&platD(q))continue;if(q.up&&ST==='castle'){stoneL(X(q.x0),q.x1-q.x0,Y(q.y));continue}if(q.up){x.fillStyle='#8a7a66';x.fillRect(X(q.x0),Y(q.y),(q.x1-q.x0)*S,18*S);x.fillStyle=TH.top;x.fillRect(X(q.x0),Y(q.y),(q.x1-q.x0)*S,6*S);continue}if(ST==='jungle'&&q.van==null){const qx=X(q.x0),qw=(q.x1-q.x0)*S,qy=Y(q.y);x.fillStyle='#b07a40';for(let k=0;k<qw;k+=14*S)x.fillRect(qx+k,qy,11*S,7*S);x.strokeStyle='#8a6a3a';x.lineWidth=2*S;x.beginPath();x.moveTo(qx,qy-18*S);x.quadraticCurveTo(qx+qw/2,qy-6*S,qx+qw,qy-18*S);x.stroke();for(let k=0;k<=qw;k+=28*S){x.beginPath();x.moveTo(qx+k,qy);x.lineTo(qx+k,qy-16*S+Math.sin(k/qw*Math.PI)*10*S);x.stroke()}continue}
      if(q.van!=null){x.save();x.shadowColor='#e07aff';x.shadowBlur=window.LITE?0:14;x.fillStyle='#c070ff';x.beginPath();x.moveTo(X(q.x0),Y(q.y));x.lineTo(X(q.x1),Y(q.y));x.lineTo(X(q.x1)-10*S,Y(q.y)+12*S);x.lineTo(X(q.x0)+10*S,Y(q.y)+12*S);x.fill();x.fillStyle='#ffffff88';x.fillRect(X(q.x0)+6*S,Y(q.y)+2*S,(q.x1-q.x0-12)*S,2*S);x.restore();continue}
      if(ST==='castle'){stoneL(X(q.x0),q.x1-q.x0,Y(q.y));continue}
      x.fillStyle='#a8743e';x.fillRect(X(q.x0),Y(q.y),(q.x1-q.x0)*S,10*S);x.fillStyle='#7a5228';for(let k=q.x0+20;k<q.x1;k+=40)x.fillRect(X(k),Y(q.y)+2*S,2*S,8*S)}
     for(const b of V.blocks){if(X(b.x1)<-10||X(b.x0)>W+10)continue;const bx=X(b.x0),bw=(b.x1-b.x0)*S,by=Y(b.top),bh=Y(b.bot)-by;if(!b.wall&&ST!=='castle'&&blkD(bx,by,bw,bh,b))continue;if(b.wall||ST==='castle'||ST==='jungle'){x.fillStyle=ST==='castle'?'#a8a0a8':ST==='jungle'?'#8a6a3a':'#8a7a66';x.fillRect(bx,by,bw,bh);x.strokeStyle='#00000045';x.lineWidth=1.5*S;for(let yy=0,r2=0;yy<bh;yy+=12*S,r2++){x.beginPath();x.moveTo(bx,by+yy);x.lineTo(bx+bw,by+yy);x.stroke();for(let k=(r2%2?10:0)*S;k<bw;k+=20*S){x.beginPath();x.moveTo(bx+k,by+yy);x.lineTo(bx+k,by+Math.min(bh,yy+12*S));x.stroke()}}
      if(ST==='castle'){x.fillStyle='#a8a0a8';for(let k=0;k<bw-4*S;k+=12*S)x.fillRect(bx+k,by-6*S,7*S,6*S)}if(ST==='jungle'){x.fillStyle='#3fae4a';x.beginPath();x.roundRect(bx-2*S,by-3*S,bw+4*S,7*S,3*S);x.fill();x.strokeStyle='#2f8a3a';x.lineWidth=2.5*S;x.beginPath();x.moveTo(bx+bw*.3,by);x.quadraticCurveTo(bx+bw*.45,by+bh*.4,bx+bw*.3,by+bh*.8);x.moveTo(bx+bw*.75,by);x.quadraticCurveTo(bx+bw*.6,by+bh*.3,bx+bw*.75,by+bh*.55);x.stroke()}continue}const bc=['#ff6b6b','#ffb020','#4cc9f0','#7ae582','#b892ff'][Math.abs(Math.round(b.x0/7))%5];x.fillStyle=bc;x.beginPath();x.roundRect(bx,by,bw,bh,5*S);x.fill();x.fillStyle='#ffffff55';x.fillRect(bx+3*S,by+3*S,bw-6*S,5*S);x.strokeStyle=shade(bc,.6);x.lineWidth=3*S;x.beginPath();x.roundRect(bx+1.5*S,by+1.5*S,bw-3*S,bh-3*S,5*S);x.stroke();x.fillStyle='#ffffffcc';x.font=`700 ${Math.round(Math.min(bw,bh)*.5)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('★',bx+bw/2,by+bh/2+1)}
     for(const s of V.spk){if(X(s.x1)<-10||X(s.x0)>W+10)continue;/* user 2026-12-14: red spikes */x.lineJoin='round';for(let k=s.x0;k<s.x1-1;k+=15){x.fillStyle='#ff2e2e';x.strokeStyle='#5a0000';x.lineWidth=2*S;x.beginPath();x.moveTo(X(k),Y(s.y));x.lineTo(X(k+7.5),Y(s.y-18));x.lineTo(X(k+15),Y(s.y));x.closePath();x.fill();x.stroke();x.fillStyle='#ffb0a0';x.beginPath();x.moveTo(X(k+7.5),Y(s.y-15));x.lineTo(X(k+4),Y(s.y-2));x.lineTo(X(k+6.5),Y(s.y-2));x.closePath();x.fill()}}
     for(const d of V.pads){const sx=X(d.x),gy=Y(d.y);if(sx<-60||sx>W+60)continue;x.save();x.translate(sx,gy);x.scale(1.3,1.3);x.translate(-sx,-gy);
      /* user 2026-12-14: much more visible; the jump pad is a real springboard, the booster a glowing strip with moving arrows */
      if(d.k==='up'){const cp=Math.abs(Math.sin(t*5))*3*S,top=gy-22*S+cp;{const gl=x.createRadialGradient(sx,gy-16*S,2*S,sx,gy-16*S,48*S);gl.addColorStop(0,'rgba(80,255,140,.6)');gl.addColorStop(1,'rgba(80,255,140,0)');x.fillStyle=gl;x.fillRect(sx-48*S,gy-64*S,96*S,64*S)}
       x.fillStyle='#2b3140';x.strokeStyle='#11141c';x.lineWidth=2*S;x.beginPath();x.roundRect(sx-26*S,gy-6*S,52*S,7*S,2*S);x.fill();x.stroke();
       x.beginPath();for(const ox of [-14,14]){x.moveTo(sx+(ox-6)*S,gy-6*S);for(let k=1;k<=4;k++)x.lineTo(sx+(ox+(k%2?6:-6))*S,gy-6*S-(gy-6*S-top)*k/4)}x.strokeStyle='#11141c';x.lineWidth=4.5*S;x.stroke();x.strokeStyle='#e8ecf4';x.lineWidth=2.5*S;x.stroke();
       x.fillStyle='#22d36b';x.strokeStyle='#0d5a2c';x.lineWidth=2*S;x.beginPath();x.roundRect(sx-28*S,top-8*S,56*S,9*S,4*S);x.fill();x.stroke();x.fillStyle='#b9ffd0';x.fillRect(sx-22*S,top-6.5*S,44*S,2*S);
       x.fillStyle='#fff';x.strokeStyle='#0d5a2c';x.lineWidth=2*S;for(let k=0;k<2;k++){const ay=top-20*S-k*13*S-((t*26)%13)*S;x.globalAlpha=1-k*.45;x.beginPath();x.moveTo(sx,ay-9*S);x.lineTo(sx+10*S,ay+2*S);x.lineTo(sx-10*S,ay+2*S);x.closePath();x.fill();x.stroke()}}
      else{{const gl=x.createLinearGradient(sx-44*S,0,sx+44*S,0);gl.addColorStop(0,'rgba(255,150,30,0)');gl.addColorStop(.5,'rgba(255,190,40,.55)');gl.addColorStop(1,'rgba(255,150,30,0)');x.fillStyle=gl;x.fillRect(sx-44*S,gy-46*S,88*S,46*S)}
       x.fillStyle='#3a2a1a';x.strokeStyle='#1a1008';x.lineWidth=2*S;x.beginPath();x.roundRect(sx-36*S,gy-7*S,72*S,9*S,3*S);x.fill();x.stroke();
       x.save();x.beginPath();x.rect(sx-34*S,gy-6*S,68*S,7*S);x.clip();const o=(t*70)%16;x.fillStyle='#ffd23f';for(let k=-3;k<6;k++){const c2=sx-34*S+(k*16+o)*S;x.beginPath();x.moveTo(c2-4*S,gy-6*S);x.lineTo(c2+3*S,gy-6*S);x.lineTo(c2+8*S,gy-2.5*S);x.lineTo(c2+3*S,gy+1*S);x.lineTo(c2-4*S,gy+1*S);x.lineTo(c2+1*S,gy-2.5*S);x.closePath();x.fill()}x.restore();
       x.fillStyle='#ff9a1f';x.strokeStyle='#fff';x.lineWidth=2.5*S;x.lineJoin='round';for(let k=0;k<3;k++){const ax=sx-15*S+k*15*S,ay=gy-24*S;x.globalAlpha=.35+.65*((Math.sin(t*10-k*1.3)+1)/2);x.beginPath();x.moveTo(ax-6*S,ay-10*S);x.lineTo(ax+6*S,ay);x.lineTo(ax-6*S,ay+10*S);x.lineTo(ax-1*S,ay);x.closePath();x.stroke();x.fill()}}
      x.restore()}
     for(const s of V.saws){const sx=X(s.x),sy=Y(s.y0+Math.sin(t*2.2+s.ph)*s.a);if(sx<-60||sx>W+60)continue;x.strokeStyle='#555';x.lineWidth=3*S;x.beginPath();x.moveTo(sx,Y(s.y0-s.a-20));x.lineTo(sx,Y(s.y0+s.a+20));x.stroke();
      x.save();x.translate(sx,sy);x.rotate(t*12);x.fillStyle='#c8ccd6';x.beginPath();for(let k=0;k<16;k++){const a=k/16*Math.PI*2,r=(k%2?s.r*.78:s.r)*S;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.fillStyle='#6a7080';x.beginPath();x.arc(0,0,s.r*.3*S,0,7);x.fill();x.restore()}
     for(const b of V.boxes){if(b.got)continue;const sx=X(b.x),sy=Y(b.y)+Math.sin(t*4+b.x)*3*S;if(sx<-40||sx>W+40)continue;
      if(b.k==='ban'){x.save();x.translate(sx,sy);x.rotate(-.5);x.fillStyle='#ffd23f';x.strokeStyle='#b8860b';x.lineWidth=2*S;x.beginPath();x.ellipse(0,0,14*S,6*S,0,0,Math.PI);x.fill();x.stroke();x.restore()}
      else{x.fillStyle='#ffb020';x.strokeStyle='#8a4a00';x.lineWidth=2.5*S;x.beginPath();x.roundRect(sx-14*S,sy-14*S,28*S,28*S,5*S);x.fill();x.stroke();x.fillStyle='#fff';x.font=`700 ${Math.round(20*S)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('?',sx,sy+1)}}
     for(const tr of traps){if(tr.used&&t-tr.used>.7)continue;const sx=X(tr.x);if(sx>-50&&sx<W+50)trapD(sx,Y(tr.y),tr.own,tr.used?Math.min(1,(t-tr.used)*8):0)}
     {const fx=X(FIN),fy=Y(segY(FIN)||GY);for(let a=0;a<12;a++){x.fillStyle=a%2?'#1d2340':'#fff';x.fillRect(fx-4*S,fy-a*12*S-12*S,8*S,12*S)}}
     if(KD==='dragon'){const dx=X(FIN+150),gy=Y(segY(FIN+150)||segY(FIN)||GY);if(dx>-260*S&&dx<W+260*S){x.save();x.translate(dx,gy);drg(S*.82,drHit,drW?1:drHit>0?.7:0);x.restore();hpB(dx-40*S,Math.max(24,gy-290*S),90)}}
     RIVS.forEach((R2,i)=>{const GW=c.room&&i<c.room.n?c.room.ghost(i+1):null;let rx,ry;if(GW&&GW.age<4000){rx=GW.x;ry=Math.min(WH,GW.y)}else{rx=R2.x;ry=pathY(rx)}
      R2.rx=rx;R2.ry=ry;const gst=GW&&GW.age<4000&&GW.s;if(KD==='wind'&&intro>=IN){const w=wind();if(w&&!w.arrow){const sx=X(rx),sy=Y(ry);if(sx>-60&&sx<W+60){x.save();x.strokeStyle='#ffffffb0';x.lineWidth=2*S;x.lineCap='round';for(let k=0;k<3;k++){const yy=sy-(16+k*13)*S,o=((t*260+k*37+i*53)%60)*S;x.beginPath();x.moveTo(sx-w.d*(30*S+o),yy);x.lineTo(sx-w.d*(52*S+o),yy);x.stroke()}x.restore()}}}
      if(!(GW&&GW.o&&Math.floor(t*12)%2))drawM(R2.eq,rx,ry,(intro<IN?0:t)+i*.3,intro<IN?'idle':gst||'run',.55,R2.nm,R2.col,i+1)});
     if(tmT>0){tmT-=1/60;x.save();x.globalAlpha=Math.min(1,tmT*2);x.font=`800 ${Math.round(15*S+4)}px Fredoka,Heebo,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText(tmS,W/2,H*.3);x.fillText(tmS,W/2,H*.3);x.restore()}
     /* off-screen players (user): a badge at the screen edge in their colour with their face, pointing at them (height too), "<metres>M"; badges never overlap */
     if(intro>=IN){const mx=X(p.x),my=Y(Math.min(p.y,WH))-26*S,AR=[];RIVS.forEach(R2=>{const sx=X(R2.rx),sy=Y(R2.ry)-26*S;if(sx>=-10&&sx<=W+10)return;const rt=sx>W,ex=rt?W-30:30,k=(ex-mx)/((sx-mx)||1);AR.push({R2,rt,ex,ey:Math.max(70,Math.min(H-56,sy))/* user 2026-12-15: the badge sits at the rival's real height on screen, not pulled toward mine */,a:Math.atan2(sy-my,sx-mx),m:Math.round(Math.abs(R2.rx-p.x)/10)})});
      for(const side of[0,1]){const L=AR.filter(o=>o.rt==side).sort((a,b)=>a.ey-b.ey);for(let i=1;i<L.length;i++)if(L[i].ey-L[i-1].ey<54)L[i].ey=L[i-1].ey+54;const over=L.length?L[L.length-1].ey-(H-56):0;if(over>0)L.forEach(o=>o.ey-=over)}
      for(const o of AR){const{ex,ey,R2}=o;x.save();x.translate(ex,ey);x.save();x.rotate(o.a);x.fillStyle=R2.col;x.strokeStyle='#1d2340';x.lineWidth=2.5;x.beginPath();x.moveTo(30,0);x.lineTo(14,-10);x.lineTo(14,10);x.closePath();x.fill();x.stroke();x.restore();
       x.fillStyle=R2.col;x.beginPath();x.arc(0,0,19,0,7);x.fill();x.stroke();x.fillStyle='#ffffffdd';x.beginPath();x.arc(0,0,15,0,7);x.fill();try{mhead(x,0,1,11,R2.col,R2.eq)}catch(e){}
       x.font='700 13px Fredoka,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='#1d2340';x.fillStyle=R2.col;const tt=o.m+'M';x.strokeText(tt,0,29);x.fillText(tt,0,29);x.restore()}}
     /* my monkey: run effect (speed lines + dust), fart clouds, shield bubble */
     {const st=!p.gr?(p.vy<0?'up':'fall'):(dh||p.cr>0)?'cr':(intro<IN?'idle':'run'),sx=X(p.x),sy=Y(Math.min(p.y,WH+40));
      if(intro>=IN&&!ended&&p.out<=0){x.save();x.strokeStyle='#ffffff99';x.lineWidth=2*S;for(let k=0;k<3;k++){const yy=sy-(14+k*12)*S,ln=(18+((t*40+k*13)%14))*S*(p.vx/RUN);x.beginPath();x.moveTo(sx-24*S-ln,yy);x.lineTo(sx-24*S,yy);x.stroke()}x.restore();
       if(p.gr){dust-=1/60;if(dust<=0){dust=.12;FX.burst(sx-10*S,sy,{n:3,c:['#fff9','#d8c8a8aa'],sp:50,dir:Math.PI,spread:.8,g:100,s:2.5})}}
       if(p.fart>0&&Math.random()<.5)FX.smoke?FX.smoke(sx-18*S,sy-20*S,{n:1,c:'rgba(140,200,60,.6)'}):FX.burst(sx-18*S,sy-20*S,{n:2,c:['#9fd84a','#c8f07a'],sp:40,dir:Math.PI,g:0,s:5})}
      if(!(p.out>0&&Math.floor(t*12)%2))drawM(state.eq,p.x,Math.min(p.y,WH+40),p.run,st,1,null,null,0);
      if(p.sh>0&&!(p.sh<1.5&&Math.floor(t*8)%2)){x.save();x.strokeStyle='#8fe0ff';x.fillStyle='#8fe0ff22';x.lineWidth=3*S;x.beginPath();x.arc(sx,sy-26*S,34*S,0,7);x.fill();x.stroke();x.restore()}}
     /* dragon at the end of the map: shown at the right edge, warning line 1 s before each fireball */
     if(KD==='dragon'&&intro>=IN){const ty=drW?Y(drW.y):H*.4,eh=X(FIN+90)>W;if(eh){x.save();x.translate(W-10,ty);x.fillStyle='#c42a20';x.beginPath();x.ellipse(0,0,44*S,26*S,0,0,7);x.fill();x.beginPath();x.ellipse(-40*S,6*S,26*S,13*S,0,0,7);x.fill();
      x.fillStyle='#7a1410';x.beginPath();x.moveTo(-6*S,-22*S);x.lineTo(4*S,-44*S);x.lineTo(12*S,-20*S);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(-22*S,-6*S,6*S,0,7);x.fill();x.fillStyle='#000';x.fillRect(-23*S,-10*S,2.5*S,8*S);
      if(drW){x.fillStyle='#ff7a1f';x.beginPath();x.arc(-62*S,6*S,(6+Math.sin(t*30)*2)*S,0,7);x.fill()}x.restore();hpB(W-48,Math.max(30,ty-62),70)}
      if(drW&&Math.floor(t*8)%2){x.save();x.strokeStyle='#ff2a2a';x.lineWidth=3;x.setLineDash([14,10]);x.beginPath();x.moveTo(0,Y(drW.y));x.lineTo(W-80*S,Y(drW.y));x.stroke();x.restore()}}
     for(const f of fbs){const sx=X(f.x),sy=Y(f.y);x.save();const g=x.createLinearGradient(sx,0,sx+80*S,0);g.addColorStop(0,'#ffd23f');g.addColorStop(1,'#ff3b1f00');x.fillStyle=g;x.beginPath();x.moveTo(sx,sy-14*S);x.lineTo(sx+80*S,sy-4*S);x.lineTo(sx+80*S,sy+4*S);x.lineTo(sx,sy+14*S);x.fill();x.fillStyle='#ff7a1f';x.beginPath();x.arc(sx,sy,15*S,0,7);x.fill();x.fillStyle='#fff6b0';x.beginPath();x.arc(sx-3*S,sy,7*S,0,7);x.fill();x.restore()}
     /* darkness (user picked): only a circle of light around my monkey; lightning lights everything for a moment */
     if(KD==='dark'){const sx=X(p.x)+12*S,sy=Y(Math.min(p.y,WH))-46*S,fl=1+Math.sin(t*23)*.04+Math.sin(t*9)*.05;
      if(lt<=0){/* user: darker; only my torch, the wall torches and lightning show the way (dark layer at 1/4 size with holes) */const dw=Math.max(1,Math.ceil(W/4)),dH=Math.max(1,Math.ceil(H/4));if(DK.width!==dw||DK.height!==dH){DK.width=dw;DK.height=dH}dk.globalCompositeOperation='source-over';dk.clearRect(0,0,dw,dH);dk.fillStyle='rgba(3,4,16,.86)';dk.fillRect(0,0,dw,dH);dk.globalCompositeOperation='destination-out';
       const hole=(hx,hy,r0,r1)=>{hx/=4;hy/=4;r0/=4;r1/=4;const g=dk.createRadialGradient(hx,hy,r0,hx,hy,r1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');dk.fillStyle=g;dk.beginPath();dk.arc(hx,hy,r1,0,7);dk.fill()};
       hole(sx,sy,65*S*fl,215*S*fl);for(const tc of TCH){const tx=X(tc.x);if(tx<-250*S||tx>W+250*S)continue;hole(tx,Y(tc.y)-70*S,50*S*fl,195*S*fl)}x.drawImage(DK,0,0,W,H)}
      if(!(p.out>0&&Math.floor(t*12)%2)){x.save();x.translate(sx,sy+14*S);x.rotate(.25);x.fillStyle='#6a4a2a';x.fillRect(-2.5*S,0,5*S,26*S);x.fillStyle='#ff9a1f';x.beginPath();x.moveTo(-6*S,0);x.quadraticCurveTo(-6*S,-14*S*fl,0,-20*S*fl);x.quadraticCurveTo(6*S,-14*S*fl,6*S,0);x.fill();x.fillStyle='#ffe07a';x.beginPath();x.ellipse(0,-5*S,3*S,7*S*fl,0,0,7);x.fill();x.restore()}
      x.fillStyle=lt>0?'#8a90b0':'#2a2f4a';for(let k=0;k<9;k++){const cxx=((k*170-camX*.25)%(W+200)+W+200)%(W+200)-100;x.beginPath();x.ellipse(cxx,18*S,70*S,26*S,0,0,7);x.ellipse(cxx+50*S,8*S,50*S,22*S,0,0,7);x.fill()}
      if(lt>0){x.strokeStyle='#fff6c0';x.lineWidth=3;x.beginPath();let bx2=W*(.3+.4*((Math.floor(t)*37)%10)/10),by2=30*S;x.moveTo(bx2,by2);for(let i=0;i<6;i++){bx2+=(i%2?14:-10)*S;by2+=40*S;x.lineTo(bx2,by2)}x.stroke()}}
     if(KD==='dark'&&lt>0){x.fillStyle=`rgba(230,240,255,${Math.min(.35,lt*1.5)})`;x.fillRect(0,0,W,H)}
     if(KD==='wind'&&intro>=IN){const w=wind();if(w&&w.arrow){x.save();x.translate(W/2,H*.3);x.scale(w.d,1);x.fillStyle='#ffffffdd';x.strokeStyle='#1d2340';x.lineWidth=4;x.beginPath();x.moveTo(-70,-16);x.lineTo(20,-16);x.lineTo(20,-38);x.lineTo(72,0);x.lineTo(20,38);x.lineTo(20,16);x.lineTo(-70,16);x.closePath();x.fill();x.stroke();x.restore()}
      else if(w){x.save();x.strokeStyle='#ffffffaa';x.lineCap='round';for(const l of WL){l.x=(l.x+w.d*dt*(1.1+l.l*.6)+1)%1;const sx=l.x*W,sy=l.y*H*.9,ln=60*l.l;x.lineWidth=2+l.l;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx-w.d*ln*.5,sy-6,sx-w.d*ln,sy);x.stroke()}x.restore()}}
     if(KD==='grav'&&intro>=IN){x.save();x.textAlign='center';x.font=`700 ${gBan>0?26:16}px Fredoka,sans-serif`;x.lineWidth=5;x.strokeStyle='#1d2340';x.fillStyle=gBan>0?'#ffd23f':'#fff';const yy=gBan>0?H*.25:28;x.strokeText(GRV[gi].nm,W/2,yy);x.fillText(GRV[gi].nm,W/2,yy);x.restore()}
     if(p.it){const[bx,by]=PC?IB():[34,110];x.save();x.globalAlpha=.9;x.fillStyle='#ffffffcc';x.beginPath();x.arc(bx,by,PC?30:22,0,7);x.fill();trapD(bx,by+6,true,.6);if(!PC){x.fillStyle='#1d2340';x.font='700 12px Fredoka,sans-serif';x.textAlign='center';x.fillText('E',bx,by+36)}x.restore()}
     
     if(intro<IN){const n=Math.ceil(IN-intro),f=1-(IN-intro)%1;x.save();x.textAlign='center';x.textBaseline='middle';x.font='700 30px Fredoka,sans-serif';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#fff';x.strokeText(TH.nm,W/2,H*.18);x.fillText(TH.nm,W/2,H*.18);
      x.globalAlpha=IN-intro>3?0:Math.min(1,(1-f)*2.5);x.font=`700 ${110+f*50}px Fredoka,sans-serif`;x.lineWidth=10;x.fillStyle='#ffd23f';x.strokeText(n,W/2,H*.45);x.fillText(n,W/2,H*.45);/* user 2026-12-14: a warning for each sun map during 3-2-1 */const WN={dragon:'היזהרו מנשיפת האש של הדרקון',van:'היזהרו מפלטפורמות נעלמות',wind:'הרוח יכולה להאט ולהגביר את מהירותכם',grav:'השפעת הגרביטציה נמדדת על פי הכוכב',dark:'מפת החושך'}[KD];if(SUN&&WN&&IN-intro<=3){x.globalAlpha=Math.min(1,(3-(IN-intro))*4);const fs=Math.round(Math.min(26,W/22));x.font=`700 ${fs}px Fredoka,sans-serif`;const tw=x.measureText('⚠️ '+WN).width+36,yy=H*.72;x.fillStyle='rgba(180,20,20,.88)';x.strokeStyle='#ffd23f';x.lineWidth=3;x.beginPath();x.roundRect(W/2-tw/2,yy-fs*.95,tw,fs*1.9,fs*.5);x.fill();x.stroke();x.fillStyle='#fff';x.lineWidth=5;x.strokeStyle='#5a0000';x.strokeText('⚠️ '+WN,W/2,yy);x.fillText('⚠️ '+WN,W/2,yy)}x.restore()}
     x.fillStyle='#ffffff88';x.fillRect(10,H-8,W-20,4);x.fillStyle='#ffd23f';x.fillRect(10,H-8,(W-20)*Math.min(1,(best-START)/(FIN-START)),4);
     requestAnimationFrame(frame)};
    if(window.__dashT)window.__dash={nm:TH.nm,p,segs,blocks,plats,spk,pads,saws,fbs,boxes,gears,belts,muds,FIN,get t(){return t},jump,down,traps,useIt,RIVS,wind,setHeld:v=>held=v,setDh:v=>dh=v};
    requestAnimationFrame(frame)};
})();
