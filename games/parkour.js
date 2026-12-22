/* mini-game "parkour": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {state,rnd,PLAYERS,shade,FEET,SKF,gear,SFX,FX,realM,save,achQ,achShow,sec,pinfo,shuffle}=__K;
window.__GP['parkour']=function(c){
    /* play with a friend (user 2026-12-11 16:07): parkour does NOT end when someone reaches the flag; the game ends only when every player finished, reached the end or was out (the results screen waits for the friend) */
    const A=c.arena,SUN=!!c.sun,TOP=SUN?100:40/* sun = 100 floors (user 2026-12-10) */,LAVA=150,WW=1100,FH=74,G=1900,WALL=14,SECF=85,SW=560,WX=200;let dqMe=0,secO=false,pushS=0,crownGot=(state.owned||[]).includes('nepcrown');
    A.style.background='#2a2350';A.style.direction='ltr';let VW=WW;
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,S=1,VH=0;const BTN=0/* user 2026-12-12: joystick instead of the button bar */;
    const fit=()=>{const aw=A.clientWidth,ah=A.clientHeight;A._fw=aw;A._fh=ah;/* wide (user 2026-12-21): the whole screen; world width fits the screen width, at least ~4.5 floors tall */S=Math.min(aw/WW,ah/330);W=aw;H=ah;VW=W/S;cv.style.inset='auto';cv.style.width=W+'px';cv.style.height=H+'px';cv.style.left=Math.round((aw-W)/2)+'px';cv.style.top=Math.round((ah-H)/2)+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);VH=(H-BTN)/S};fit();
    // floors: 0 = ground, 1..39 = 2-4 ledges of different widths, 40 = finish roof.
    // One ledge on each floor is always near a ledge of the floor below, so the climb is always possible.
    const COLS=['#ff6f61','#ffb020','#3bc6a6','#5b8cff','#c46cff'],F=[[{x0:WALL,x1:WW-WALL}]];
    for(let i=1;i<TOP;i++){const prev=F[i-1],n=3+Math.floor(Math.random()*3),row=[];
     const anchor=prev[Math.floor(Math.random()*prev.length)],ac=(anchor.x0+anchor.x1)/2+rnd(-130,130);
     const tries=[ac,...shuffle([0,1,2,3,4]).map(k=>WALL+(k+.5)*(WW-2*WALL)/5+rnd(-50,50)),...Array.from({length:30},()=>rnd(WALL,WW-WALL))];/* 5 columns: far left .. far right */
     for(const cx of tries){if(row.length>=n)break;const w=rnd(60,150),x0=Math.max(WALL,Math.min(WW-WALL-w,cx-w/2)),x1=x0+w;
      if(row.every(q=>x1<q.x0-40||x0>q.x1+40))row.push({x0,x1,col:COLS[(i+row.length)%5],spring:SUN&&i<TOP-5&&Math.random()<.1});const q=row[row.length-1];if(row.length>1&&!q.spring&&Math.random()<.18)q.crack=true}
     /* Neptune secret (user 2026-12-11): sun floors 85 and 90 always have a plain solid ledge flush with the right wall */if(SUN&&(i===SECF||i===SECF+5)){const f0=WW-WALL-110;for(let k=row.length-1;k>=0;k--)if(row[k].x1>f0-40)row.splice(k,1);row.push({x0:f0,x1:WW-WALL,col:COLS[i%5],fz:i===SECF})}
     F.push(row)}
    if(SUN){/* hidden shaft behind the right wall: tunnel floor at 85, a short climb, the crown at 89, way back out at 90 (layout mine) */const Z=(i,a,b)=>F[i].push({x0:WW+a,x1:WW+b,sec:1,col:'#3cc8e8'});Z(SECF,-WALL,WX);Z(SECF+1,40,90);Z(SECF+2,120,170);Z(SECF+3,230,265);Z(SECF+4,300,335);Z(SECF+3,370,405);Z(SECF+4,440,475);Z(SECF+4,505,SW)}/* user: a little normal parkour first, then stones over water *//* user 2026-12-11: parkour over water, crown at the end */
    {const prev=F[TOP-1][0],cx=(prev.x0+prev.x1)/2,x0=Math.max(WALL,Math.min(WW-WALL-180,cx-90));F.push([{x0,x1:x0+180,fin:true}])}
    const p={x:WW/2+(c.room&&c.room.seat?[-60,-20,20,60][c.room.seat(0)&3]:0),h:0,vx:0,vh:0,on:0,face:1};window.__pk={p,F,keys:()=>keys,get secO(){return secO},get got(){return crownGot},setLava:v=>{lava=v},get lava(){return lava}};let lava=-60,scroll=0,camT=0,landH=0,broken=[],camX=WW/2-VW/2,camH=0,t=0,floor=0,ended=false,last=performance.now(),keys={},touch=new Map(),jumpHeld=false,squash=0,fx=[];
    const input=()=>{let l=keys.ArrowLeft||keys.KeyA,r=keys.ArrowRight||keys.KeyD,j=keys.Space||keys.ArrowUp||keys.KeyW,d=keys.ArrowDown||keys.KeyS;
     /* user 2026-12-12: phone = the monkey walks to the finger's left/right spot and jumps all the time; the stand button stops the jumping */let auto=false;if(PKPH){/* user 2026-12-20: only ◀ ▶ buttons; both together = stand, no jumping */{let L2=false,R2=false;for(const z of touch.values()){if(z<.5)L2=true;else R2=true}if(L2&&R2){l=false;r=false}else{j=true;auto=true;if(L2)l=true;if(R2)r=true}}}return{l,r,j,d,auto}};
    const PKPH=matchMedia('(pointer:coarse)').matches;let pkL=false,pkR=false;
    /* phone buttons: ✋ = stand (no jumping), ⬇ = drop through a shelf (same as the down arrow on the computer) */if(PKPH)[['◀','left'],['▶','right']].forEach(([t,side])=>{/* faint hint only, the whole half is the control */const sb=document.createElement('div');sb.textContent=t;sb.style.cssText='position:absolute;'+side+':18px;bottom:18px;color:#fff;font:30px system-ui;opacity:.35;pointer-events:none;z-index:5;text-shadow:0 1px 3px #0008';A.appendChild(sb)});
    const pkX=e=>{const R=cv.getBoundingClientRect();return(e.clientX-R.left)/(R.width||1)};
    cv.onpointerdown=e=>{e.preventDefault();if(!PKPH)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}touch.set(e.pointerId,pkX(e))};
    cv.onpointermove=e=>{if(touch.has(e.pointerId))touch.set(e.pointerId,pkX(e))};
    cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>touch.delete(e.pointerId);
    const kd=e=>{if(!c.alive()){off();return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS'].includes(e.code)){e.preventDefault();keys[e.code]=true}};
    const ku=e=>{keys[e.code]=false};const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
    addEventListener('keydown',kd);addEventListener('keyup',ku);
    const SX=v=>(v-camX)*S,SY=h=>H-BTN-(h-camH)*S;
    const CL=c.cols||PLAYERS.map(q=>q.color),MYC=CL[0];
    // the runner is a cartoon monkey in its player's colour; me gets a marker above the head
    const PKS3={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
    const realMk=(px,py,face,sq,run,air,eq,al,me)=>{if(!window.rotImg)return false;const WQ=air?24:Math.round(run||0)*12,RI=rotImg(eq||{},null,face>0?90:270,0,1,WQ,1)||rotImg(eq||{},null,face>0?90:270,0,1,0,1);if(!RI)return false;const K=.36*S*(PKS3[(eq||{}).kind]||1);x.save();x.globalAlpha=al;x.translate(px,py);if(me&&window.DNC)DNCX(x,58*S);x.scale(2-sq,sq);x.drawImage(RI,-52*K,-162*K+2*S,104*K,162*K);x.restore();
     if(me){const by=py-(64+Math.sin(t*6)*2)*S;x.fillStyle=MYC;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*S);x.lineTo(px-7*S,by);x.lineTo(px+7*S,by);x.closePath();x.fill();x.stroke()}return true};
    const monkey=(px,py,face,sq,run,air,col,me,al)=>{const u=S,dk=shade(col,.7);x.save();x.globalAlpha=al;x.translate(px,py);if(me)DNCX(x,60*u);x.scale(face*(2-sq),sq);
     x.lineCap='round';x.strokeStyle=col;x.lineWidth=3*u;x.beginPath();x.moveTo(-7*u,-18*u);x.quadraticCurveTo(-20*u,-18*u,-18*u,-30*u);x.quadraticCurveTo(-17*u,-36*u,-12*u,-34*u);x.stroke();
     x.lineWidth=5*u;x.strokeStyle=dk;x.beginPath();x.moveTo(-3*u,-14*u);x.lineTo(-5*u-run*5*u,0);x.stroke();x.strokeStyle=col;x.beginPath();x.moveTo(3*u,-14*u);x.lineTo(5*u+run*5*u,0);x.stroke();if(me)FEET(x,[[-5*u-run*5*u,0],[5*u+run*5*u,0]],u);
     x.fillStyle=col;x.beginPath();x.ellipse(0,-23*u,9*u,12*u,0,0,7);x.fill();SKF(x,8*u,me?undefined:null);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(2*u,-21*u,5*u,8*u,0,0,7);x.fill();
     x.strokeStyle=col;x.lineWidth=4*u;const ar=air?-1:run;x.beginPath();x.moveTo(5*u,-29*u);x.lineTo(12*u,(-24-ar*4)*u);x.moveTo(-5*u,-29*u);x.lineTo(-11*u,(-36+ar*3)*u);x.stroke();
     x.fillStyle=col;x.beginPath();x.arc(-7*u,-44*u,4.5*u,0,7);x.arc(9*u,-44*u,4.5*u,0,7);x.fill();SKF(x,8*u,me?undefined:null);x.fillStyle='#e8b98a';x.beginPath();x.arc(-7*u,-44*u,2.3*u,0,7);x.arc(9*u,-44*u,2.3*u,0,7);x.fill();
     x.fillStyle=col;x.strokeStyle=dk;x.lineWidth=1*u;x.beginPath();x.arc(1*u,-43*u,10*u,0,7);x.fill();x.stroke();
     x.fillStyle='#e8b98a';x.beginPath();x.moveTo(-6*u,-44*u);x.quadraticCurveTo(-2*u,-50*u,2*u,-45*u);x.quadraticCurveTo(6*u,-50*u,9*u,-44*u);x.quadraticCurveTo(10*u,-35*u,2*u,-34*u);x.quadraticCurveTo(-7*u,-35*u,-6*u,-44*u);x.fill();
     x.fillStyle='#1d2340';x.beginPath();x.arc(-1*u,-43.5*u,1.5*u,0,7);x.arc(5*u,-43.5*u,1.5*u,0,7);x.fill();x.strokeStyle='#1d2340';x.lineWidth=1.2*u;x.beginPath();x.arc(2*u,-39.5*u,2.6*u,.3,2.8);x.stroke();
     if(me)gear(x,2*u,-43*u,10*u,true);x.restore();
     if(me){const by=py-(62+Math.sin(t*6)*2)*u;x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*u);x.lineTo(px-7*u,by);x.lineTo(px+7*u,by);x.closePath();x.fill();x.stroke()}
     x.globalAlpha=1};
    // rival route: one ledge per floor, the one closest to where it stands; each floor takes a run then a hop
    let bclk=0,LKS=0;if(c.room&&c.room.onMsg)c.room.onMsg((j,ty,d)=>{if(ty==='lk'&&d&&Math.abs(d.c-bclk)>.12)bclk=d.c});
    const rivals=[1,2,3].map(i=>{const R=(c.bots&&c.bots[i])||{fin:false,f:20,dq:true},n=R.fin?TOP:Math.max(1,Math.min(TOP-1,Math.floor(R.f)||1));if(SUN&&R.fin&&R.time>50)R.time=50;const D=R.fin&&R.time>0?R.time/TOP:SUN?(3+(n*FH+64)/LAVA)/n:rnd(.95,1.35),path=[];let cx=WW/2;
     for(let k=1;k<=n;k++){const row=F[k];if(!row||!row.length){path.push({from:cx,to:cx});continue}let best=row[0],bd=1e9;for(const q of row){if(q.sec)continue;const d=Math.max(q.x0+12-cx,cx-(q.x1-12),0);if(d<bd){bd=d;best=q}}
      const tx=Math.max(best.x0+12,Math.min(best.x1-12,cx+rnd(-30,30)));path.push({from:cx,to:tx});cx=tx}
     return{col:CL[i],R,D,path,n,lx:cx}});
    const rivalAt=(r,tt)=>{if(r.dead)return null;const k=Math.floor(tt/r.D),f=tt/r.D-k;
     if(k>=r.n){if(r.R.fin)return{x:r.lx,h:r.n*FH,face:1,run:0,air:false};const fall=tt-r.n*r.D;if(fall>1.2)return null;return{x:r.lx,h:r.n*FH-fall*fall*900,face:1,run:0,air:true}}
     const s=r.path[k];if(!s)return null;const face=s.to>=s.from?1:-1;
     if(f<.45){const u=f/.45,tk=s.from+(s.to-s.from)*.35*u;return{x:tk,h:k*FH,face,run:Math.sin(tt*22),air:false}}
     const u=(f-.45)/.55,x0=s.from+(s.to-s.from)*.35;return{x:x0+(s.to-x0)*u,h:k*FH+FH*u+Math.sin(Math.PI*u)*45,face,run:0,air:true}};
    /* SPECTATE (user 2026-12-11, friend v2): in a friend room, after I reach the flag or am out, the camera follows another climber who is still going (the friend first, then the bots; tap = next one); the game ends when nobody is climbing any more (or after 2 minutes) */
    const SPC={on:0,i:0,res:null,t0:0,
     live(j){if(c.room&&j<c.room.n){const g=c.room.ghost(j+1);if(g)return g.age<8000&&!g.o&&(g.f|0)<TOP?{x:g.x,h:g.h}:null}const r=rivals[j];if(bclk>=r.n*r.D+(r.R.fin?0:1.2))return null;const q=rivalAt(r,bclk);return q?{x:q.x,h:q.h}:null},
     list(){const L=[];for(let j=0;j<3;j++){const q=SPC.live(j);if(q)L.push({j,...q})}return L},
     tg(){const L=SPC.list();if(!L.length)return null;const q=L.find(z=>z.j===SPC.i)||L[0];SPC.i=q.j;return q},
     next(){const L=SPC.list();if(!L.length)return;const k=L.findIndex(z=>z.j===SPC.i);SPC.i=L[(k+1)%L.length].j},
     end(res){if(!c.room){c.after(1500,()=>{off();c.done(res)});return}SPC.res=res;c.after(1500,()=>{SPC.on=1;SPC.t0=t})},
     tick(){if(!SPC.on)return;const q=SPC.tg();if(!q||t-SPC.t0>120){SPC.on=0;off();c.done(SPC.res);return}c.info(`👀 צופים ב${PLAYERS[q.j+1].name} · הקישו כדי להחליף`)}};
    A.addEventListener('pointerdown',()=>{if(SPC.on)SPC.next()});
    const frame=now=>{if(!c.alive()){off();return}const dt=Math.min(.034,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(A.clientWidth!==A._fw||A.clientHeight!==A._fh))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(!ended){t+=dt;const k=input(),ground=p.on!==null,MAXV=340,acc=ground?1500:900;
      if(k.l){p.vx-=acc*dt;p.face=-1}if(k.r){p.vx+=acc*dt;p.face=1}
      if(!k.l&&!k.r&&ground){const f=1400*dt;p.vx=Math.abs(p.vx)<=f?0:p.vx-Math.sign(p.vx)*f}
      p.vx=Math.max(-MAXV,Math.min(MAXV,p.vx));
      if(k.j&&ground&&(!jumpHeld||k.auto)){p.vh=640+Math.abs(p.vx);p.on=null;jumpHeld=true;SFX.hop(Math.abs(p.vx)/MAXV);
       for(let i=0;i<5;i++)fx.push({x:p.x,h:p.h,vx:rnd(-60,60),vh:rnd(10,60),life:.35})}
      if(!k.j)jumpHeld=false;
      if(k.d&&p.on&&p.on!==F[0][0]&&!p.on.fin){p.on=null;p.vh=-60;p.h-=2}
      p.x+=p.vx*dt;if(p.x<WALL+9){p.x=WALL+9;if(p.vx<0)p.vx=-p.vx*.85}{const inG=secO&&[SECF].some(g=>p.h>=g*FH-2&&p.h<g*FH+FH*.7);if(p.x<WW-WALL/2){if(p.x>WW-WALL-9&&!inG){p.x=WW-WALL-9;if(p.vx>0)p.vx=-p.vx*.85}}else{if(p.x<WW+9&&!inG){p.x=WW+9;if(p.vx<0)p.vx=-p.vx*.85}if(p.x>WW+SW-9){p.x=WW+SW-9;if(p.vx>0)p.vx=-p.vx*.85}}}
      /* standing on the floor-85 ledge pressed against the right wall opens the tunnel (user) */if(SUN&&!secO){if(k.r&&p.on&&p.on.fz&&p.x>=WW-WALL-10){pushS+=dt;if(pushS>=.8){secO=true;FX.shake(.35);SFX.whoosh&&SFX.whoosh();for(let q=0;q<10;q++)fx.push({x:WW-WALL/2,h:SECF*FH+rnd(0,60),vx:rnd(-80,80),vh:rnd(0,120),life:.7,rock:1})}}else pushS=0}
      /* water under the stepping stones: falling in = back to the tunnel entrance (mine) */if(SUN&&secO&&!ended&&p.x>WW+WX&&p.h<SECF*FH-16){/* user 2026-12-11: falling into the water = out */ended=true;const[sx,sy]=[SX(p.x),SY(SECF*FH-20)];FX.burst(sx,sy,{n:22,c:['#bff8ff','#3cc8e8','#fff'],sp:220,dir:-Math.PI/2,spread:1.4,g:500});SFX.bubble&&SFX.bubble();c.stop();c.info(`נפלת למים! פסילה · קומה ${floor}/${TOP}`);FX.shake(.5);dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(SUN&&secO&&!crownGot&&Math.abs(p.x-(WW+530))<26&&Math.abs(p.h-(SECF+4)*FH)<20){crownGot=true;if(!realM()&&!(state.owned||[]).includes('nepcrown'))try{window.achToast&&achToast({head:'🔒 רק במשחק רגיל',name:'מצאת פריט סודי!',desc:'אותו אפשר לקבל רק במשחק רגיל, לא באימון או בתרגול'})}catch(e){}if(realM()&&!(state.owned||[]).includes('nepcrown')){state.owned.push('nepcrown');save();setTimeout(()=>{if(window.achQ){achQ.push({name:'פריט סודי: כתר נפטון',desc:'אפשר ללבוש אותו בעמוד הקוף שלי'});if(achQ.length===1)achShow()}},50)}FX.burst(SX(p.x),SY(p.h+40),{n:28,c:['#3cf0ff','#ffd23f','#fff','#c0142a'],sp:240,s:4});FX.ring(SX(p.x),SY(p.h+40),{r:50,c:'#3cf0ff'});fx.push({txt:'👑 כתר נפטון!',x:p.x,h:p.h+100,vx:0,vh:30,life:1.6});SFX.pop&&SFX.pop()}
      if(p.on){const q=p.on;if(p.x<q.x0-6||p.x>q.x1+6){p.on=null;p.vh=0}
       // cracked ledge: breaks 0.35s after you land on it, comes back 3s later
       else if(q.crack){q.ct=(q.ct||0)+dt;if(q.ct>=(SUN?.15:.35)){q.broken=3;q.ct=0;broken.push(q);p.on=null;p.vh=0;SFX.slice();FX.burst(SX((q.x0+q.x1)/2),SY(p.h)+6,{n:14,c:['#d8d2ee','#a99fd0','#5a4a7a'],k:'rect',sp:140,g:700,s:4});FX.shake(.3);
        for(let k=0;k<8;k++)fx.push({x:rnd(q.x0,q.x1),h:p.h,vx:rnd(-40,40),vh:rnd(-40,80),life:.6,rock:1})}}}
      for(const q of broken)q.broken-=dt;broken=broken.filter(q=>q.broken>0);
      if(!p.on){const h0=p.h;p.vh-=G*dt;p.h+=p.vh*dt;
       // one-way ledges: pass through from below, land only when falling through the top
       if(p.vh<=0){for(let i=Math.min(TOP,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=p.h-1;i--){if(i*FH>h0+.01||i*FH<p.h)continue;
         const q=F[i].find(q=>!q.broken&&p.x>=q.x0-6&&p.x<=q.x1+6);if(!q)continue;p.h=i*FH;p.vh=0;p.on=q;squash=.15;landH=Math.max(landH,p.h);{const fx=SX(p.x),fy=SY(p.h);if(q.spring){FX.ring(fx,fy,{r:50,c:'#22e06b'});FX.burst(fx,fy,{n:12,c:['#22e06b','#b9ffd0','#fff'],sp:220,dir:-Math.PI/2,spread:1.4})}else FX.smoke(fx,fy,{n:2,s:4,d:.4,c:'rgba(220,215,255,.45)'})}if(q.spring){p.on=null;p.vh=Math.sqrt(2*G*(5*FH+30));q.boing=.3;SFX.hop(1);SFX.hop(.4)}else SFX.click();
         if(i>floor){floor=i;if(i%10===0&&i<TOP){FX.stars(SX(p.x),SY(p.h),{n:8});FX.ring(SX(p.x),SY(p.h),{r:70,c:'#ffd23f'})}if(i%10===0&&i<TOP)fx.push({txt:`קומה ${i}!`,x:p.x,h:i*FH+70,vx:0,vh:30,life:1.2})}
         if(q.fin){ended=true;const tm=c.stop();if(!SUN&&t<18&&window.unlockAch)setTimeout(()=>unlockAch('parkour_18'),900);/* user 2026-12-11: 15 s was impossible; now sun only, 45 s (test bot ~55 s, bots 40-60) */if(SUN&&t<45&&window.unlockAch)setTimeout(()=>unlockAch('parkour_15'),1100);c.info(`הגעת לדגל! ${sec(t)}`);FX.confetti(SX(p.x),SY(p.h)-40,{n:40});fx.push({txt:'סיום!',x:p.x,h:p.h+90,vx:0,vh:20,life:2});SPC.end({fin:true,time:t,f:TOP})}
         break}}}
      if(p.h<0){p.h=0;p.vh=0;p.on=F[0][0]} // the starting floor is solid ground (user 2026-12-09)
      // lava rises from below after 3 seconds; touching it disqualifies
      
      // normal version: the screen keeps rising; dropping out of the bottom of the screen disqualifies
      if(!SUN&&t>3)scroll=Math.min(TOP*FH-VH*.55,scroll+Math.min(90,55+t*.8)*dt);
      if(!SUN&&!ended&&p.h+FH*.6<camH){ended=true;c.stop();SFX.boom();c.info(`נפלת מהמסך! פסילה · קומה ${floor}/${TOP}`);FX.shake(.6);FX.flash('#ff5d5d',.35);dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(SUN&&!ended&&p.h<lava+4&&!(secO&&p.x>WW-WALL)){ended=true;c.stop();SFX.boom();c.info(`הלבה תפסה אותך! פסילה · קומה ${floor}/${TOP}`);FX.flash('#ff5a1f',.6);FX.shake(.7);FX.burst(SX(p.x),SY(p.h),{n:22,c:['#ffd23f','#ff7a1f','#ff3b1f'],sp:260,dir:-Math.PI/2,spread:1.6});dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(!ended)c.info(`קומה ${floor}/${TOP} · ${t<3?(SUN?'הלבה עולה עוד ':'המסך עולה עוד ')+Math.ceil(3-t)+'…':sec(t)}`)}
     squash=Math.max(0,squash-dt);
     // camera follows the runner up, down and sideways
     const tx=VW>=WW&&!(secO&&p.x>WW-WALL-60)?(WW-VW)/2:Math.max(0,Math.min((secO&&p.x>WW-WALL-60?WW+SW+WALL:WW)-VW,p.x-VW/2));let th=Math.max(0,p.h-VH*.38);if(!SUN){camT=Math.max(camT,scroll,landH-FH*2.5);th=camT}let tx2=tx;if(SPC.on){const q=SPC.tg();if(q){tx2=VW>=WW?(WW-VW)/2:Math.max(0,Math.min(WW-VW,q.x-VW/2));th=Math.max(0,q.h-VH*.38)}}camX+=(tx2-camX)*Math.min(1,dt*6);camH+=(th-camH)*Math.min(1,dt*5);
     const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2f6e');g.addColorStop(1,'#1c1838');x.fillStyle=g;x.fillRect(0,0,W,H);
     x.fillStyle='#ffffff0d';for(let yy=Math.floor(camH*.6/110)-1;yy<(camH*.6+VH)/110+1;yy++)for(let xx=-2;xx<16;xx++){const wx=(30+xx*80-camX*.6)*S,wy=H-BTN-(yy*110-camH*.6)*S;x.fillRect(wx,wy-48*S,36*S,48*S)}
     if(secO){const bg=x.createLinearGradient(SX(WW),0,SX(WW+SW),0);bg.addColorStop(0,'#0e1a3a');bg.addColorStop(1,'#14284a');x.fillStyle=bg;x.fillRect(SX(WW),0,SW*S,H);x.fillStyle='#4a3f86';x.fillRect(SX(WW+SW),0,WALL*S,H);{const wy=SY(SECF*FH-22),x0=SX(WW+WX),x1=SX(WW+SW);x.fillStyle='#1d8fe0';x.globalAlpha=.85;x.beginPath();x.moveTo(x0,H);for(let xx=x0;xx<=x1;xx+=6)x.lineTo(xx,wy+Math.sin(xx/14+t*3)*3*S);x.lineTo(x1,H);x.closePath();x.fill();x.globalAlpha=1;x.strokeStyle='#bff8ff';x.lineWidth=2*S;x.beginPath();for(let xx=x0;xx<=x1;xx+=6)x[xx===x0?'moveTo':'lineTo'](xx,wy+Math.sin(xx/14+t*3)*3*S);x.stroke()}}
     x.fillStyle='#4a3f86';x.fillRect(SX(0),0,WALL*S,H);x.fillRect(SX(WW-WALL),0,WALL*S,H);if(secO){for(const g of[SECF]){x.fillStyle='#0e1a3a';x.fillRect(SX(WW-WALL)-1,SY(g*FH+FH*.95),WALL*S+2,FH*.95*S);x.fillStyle='#3cc8e855';x.fillRect(SX(WW-WALL)-1,SY(g*FH+FH*.95),WALL*S+2,2*S)}}
     if(SUN&&secO&&!crownGot){const cx=SX(WW+530),cy=SY((SECF+4)*FH)-26*S+Math.sin(t*3)*3*S,u=S*.9;x.save();x.translate(cx,cy);x.shadowColor='#3cf0ff';x.shadowBlur=14+6*Math.sin(t*4);x.fillStyle='#c0142a';x.beginPath();x.ellipse(0,-6*u,11*u,10*u,0,Math.PI,0);x.fill();x.fillStyle='#ffcf2e';x.strokeStyle='#a8740c';x.lineWidth=1.2*u;x.beginPath();x.moveTo(-14*u,6*u);x.lineTo(-14*u,-4*u);x.lineTo(-11*u,-14*u);x.lineTo(-6*u,-5*u);x.lineTo(0,-18*u);x.lineTo(6*u,-5*u);x.lineTo(11*u,-14*u);x.lineTo(14*u,-4*u);x.lineTo(14*u,6*u);x.closePath();x.fill();x.stroke();x.shadowBlur=0;x.fillStyle='#e8feff';for(const [dx,dy] of [[-11,-16],[0,-20],[11,-16]]){x.beginPath();x.moveTo(dx*u,(dy-4)*u);x.lineTo((dx+2.5)*u,dy*u);x.lineTo(dx*u,(dy+3)*u);x.lineTo((dx-2.5)*u,dy*u);x.fill()}x.fillStyle='#1f6fff';x.beginPath();x.arc(-7*u,1*u,2*u,0,7);x.arc(7*u,1*u,2*u,0,7);x.fill();x.restore()}
     const i0=Math.max(0,Math.floor(camH/FH)-1),i1=Math.min(TOP,Math.ceil((camH+VH)/FH)+1);
     for(let i=i0;i<=i1;i++){const y=SY(i*FH);for(const q of F[i]){if(q.broken>0)continue;const sh=q.ct>.08?Math.sin(t*90)*2*S:0,x0=SX(q.x0)+sh,w=(q.x1-q.x0)*S;
       x.fillStyle=i===0?'#6b5fb0':q.fin?'#ffd23f':'#d8d2ee';x.beginPath();x.roundRect(x0,y,w,12*S,4*S);x.fill();x.fillStyle='rgba(0,0,0,.22)';x.fillRect(x0+3*S,y+12*S,w-6*S,4*S);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(x0+3*S,y+5*S,w-6*S,1.5*S);if(q.col){x.fillStyle=q.col;x.fillRect(x0,y,w,4*S)}
       if(q.crack){x.strokeStyle='#5a4a7a';x.lineWidth=1.6*S;x.beginPath();for(let k=1;k<4;k++){const cx=x0+w*k/4;x.moveTo(cx-4*S,y);x.lineTo(cx+2*S,y+5*S);x.lineTo(cx-3*S,y+8*S);x.lineTo(cx+3*S,y+12*S)}x.stroke()}
       if(q.spring){const ex=(q.boing||0)>0?14:0;q.boing=Math.max(0,(q.boing||0)-dt);x.strokeStyle='#1d2340';x.lineWidth=2.5*S;
        for(let k=0;k<3;k++){const sx=x0+w*(k+1)/4;x.beginPath();for(let z=0;z<=4;z++)x[z?'lineTo':'moveTo'](sx+(z%2?5:-5)*S,y-z*(2.5+ex/4)*S);x.stroke();x.fillStyle='#22d36b';x.fillRect(sx-9*S,y-(12+ex)*S,18*S,4*S)}}
       if(q.fin){const fx0=x0+w/2;x.strokeStyle='#fff';x.lineWidth=3*S;x.beginPath();x.moveTo(fx0,y);x.lineTo(fx0,y-60*S);x.stroke();
        for(let a=0;a<3;a++)for(let b=0;b<4;b++){x.fillStyle=(a+b)%2?'#1d2340':'#fff';x.fillRect(fx0+b*8*S,y-60*S+a*7*S,8*S,7*S)}}}
      if(i%5===0&&i&&i<TOP){x.fillStyle='#ffd23f88';x.font=`700 ${13*S}px Fredoka,sans-serif`;x.textAlign='left';x.fillText(i,SX(WALL)+4,y-4*S)}}
     if(c.room)c.room.pos({x:p.x,h:p.h,fc:p.face,r:p.on&&Math.abs(p.vx)>20?1:0,ar:p.on?0:1,f:floor,o:dqMe});const GHS=[0,1,2].map(j=>c.room&&j<c.room.n?c.room.ghost(j+1):null);
     // rivals (user 2026-12-09): ghost monkeys in their colours climb ledge to ledge toward their real result
     bclk+=dt;if(SUN)lava=-60+LAVA*Math.max(0,bclk-3);
     if(c.room&&c.room.msg&&c.room.host&&(LKS-=dt)<0){LKS=1;c.room.msg('lk',{c:bclk})}if(c.live){/* user 2026-12-10: cards show each player's floor */const PK=(f,x)=>`<span class="shl">${x?'✖':'קומה'}</span><span class="shk">${f}</span>`;c.live(PK(floor,false),0);rivals.forEach((r,j)=>{const k=r.dead?r.df:Math.min(r.n,Math.floor(bclk/r.D)),out=r.dead||!r.R.fin&&bclk>=r.n*r.D;const GH=GHS[j];if(GH){c.live(PK(GH.f|0,!!GH.o),j+1);return}c.live(PK(k,out),j+1)})}for(const r of rivals){let st=rivalAt(r,bclk);/* user 2026-12-15: bots burn in the lava too */if(SUN&&st&&!GHS[rivals.indexOf(r)]&&st.h<lava+4&&!(r.R.fin&&bclk>=r.n*r.D)){r.dead=1;r.df=Math.max(0,Math.min(r.n,Math.floor(bclk/r.D)));r.R.fin=false;r.R.f=r.df;r.R.dq=true;FX.burst(SX(st.x),SY(st.h),{n:16,c:['#ffd23f','#ff7a1f','#ff3b1f'],sp:220,dir:-Math.PI/2,spread:1.6});st=null}/* live friend (user 2026-12-11): player 2 drawn where the friend really is */{const GH=GHS[rivals.indexOf(r)];if(GH)st=GH.o?null:{x:GH.x,h:GH.h,face:GH.fc<0?-1:1,run:GH.r?Math.sin(t*22):0,air:!!GH.ar}}if(st&&!realMk(SX(st.x),SY(st.h),st.face,1,st.run?Math.sign(st.run)*.6:0,st.air,pinfo(rivals.indexOf(r)+1).eq,.92,false))monkey(SX(st.x),SY(st.h),st.face,1,st.run,st.air,r.col,false,.85)}
     {const rn=p.on&&Math.abs(p.vx)>20?Math.sin(t*14):0;if(!realMk(SX(p.x),SY(p.h),p.face,1-squash*1.5,rn,!p.on,state.eq,1,true))monkey(SX(p.x),SY(p.h),p.face,1-squash*1.5,p.on&&Math.abs(p.vx)>20?Math.sin(t*22):0,!p.on,MYC,true,1)}
     for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.h+=f.vh*dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*3));
      if(f.txt){x.fillStyle='#ffd23f';x.font=`700 ${22*S}px Fredoka,sans-serif`;x.textAlign='center';x.fillText(f.txt,SX(f.x),SY(f.h))}else{x.fillStyle=f.rock?'#d8d2ee':'#fff';if(f.rock){f.vh-=600*dt;x.fillRect(SX(f.x)-3*S,SY(f.h)-3*S,6*S,6*S)}else{x.beginPath();x.arc(SX(f.x),SY(f.h),3*S,0,7);x.fill()}}x.globalAlpha=1}
     fx=fx.filter(f=>f.life>0);
     // lava: solid bubbling red covering everything below its surface
     {const ly=SY(lava),bot=H-BTN;if(SUN&&ly<bot+20){const surf=xx=>ly+Math.sin(xx/26+t*3.2)*5*S+Math.sin(xx/11-t*5)*2*S;
      const gl=x.createLinearGradient(0,ly-40*S,0,ly);gl.addColorStop(0,'#ff3b1f00');gl.addColorStop(1,'#ff3b1f88');x.fillStyle=gl;x.fillRect(0,ly-40*S,W,48*S);
      x.save();x.beginPath();x.moveTo(0,bot);for(let xx=0;xx<=W+8;xx+=6)x.lineTo(xx,surf(xx));x.lineTo(W,bot);x.closePath();
      x.fillStyle='#d4140f';x.fill();x.clip();
      for(let k=0;k<9;k++){const bx=((k*131+Math.sin(t*.7+k)*60)%W+W)%W,by=ly+30*S+((k*53)%140)*S+Math.sin(t*1.3+k*2)*14*S;
       x.fillStyle=k%3?'#9e0b0b':'#ff4b1f';x.globalAlpha=.75;x.beginPath();x.ellipse(bx,by,(26+k%4*10)*S,(10+k%3*5)*S,Math.sin(t*.5+k)*.6,0,7);x.fill()}
      x.globalAlpha=1;x.strokeStyle='#ff8a1f';x.lineWidth=2.5*S;for(let k=0;k<4;k++){const yy=ly+(22+k*34)*S;x.beginPath();for(let xx=0;xx<=W;xx+=10)x[xx?'lineTo':'moveTo'](xx,yy+Math.sin(xx/30+t*(2+k*.4)+k*1.7)*6*S);x.stroke()}
      x.strokeStyle='#ffd23f';x.lineWidth=4*S;x.beginPath();for(let xx=0;xx<=W+8;xx+=6)x[xx?'lineTo':'moveTo'](xx,surf(xx)+2*S);x.stroke();
      for(let k=0;k<7;k++){const ph=(t*.9+k*.37)%1,bx=((k*89+13)*7.3)%W,by=ly+(1-ph)*90*S;x.fillStyle='#ffb020';x.globalAlpha=.9;x.beginPath();x.arc(bx,by,(2+ph*5)*S,0,7);x.fill();
       if(ph>.85){x.strokeStyle='#ffd23f';x.lineWidth=2*S;x.beginPath();x.arc(bx,surf(bx),(ph-.85)*60*S,Math.PI,0);x.stroke()}}
      x.globalAlpha=1;x.restore()}}
     // height bar on the right
     x.fillStyle='#ffffff22';x.fillRect(W-8,10,4,H-BTN-20);x.fillStyle='#ffd23f';const hb=(H-BTN-20)*Math.min(1,p.h/(TOP*FH));x.fillRect(W-8,H-BTN-10-hb,4,hb);x.fillStyle='#ff5d1f';const lb=(H-BTN-20)*Math.max(0,Math.min(1,(SUN?lava:camH)/(TOP*FH)));x.fillRect(W-10,H-BTN-10-lb,8,3);
     SPC.tick();requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
