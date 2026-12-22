/* mini-game "tag" (תופסת הקופים, user 2026-12-15). Own file per the split rule. Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {state,SFX,FX,realM,save,sec,PLAYERS,shade,shuffle,pinfo}=__K;
window.__GP['tag']=function(c){
    /* User spec: side view like parkour, 4 players, about 12 floors (each floor part platform, part open) with jump pads.
       4 rounds, each player is the runner once; runner starts top right, the 3 chasers bottom left. Round time (user 00:06): 35 s normal, 60 s sun; a touch ends the round and keeps the runner's escape time.
       Sun (user chose all 3): bigger map with moving and vanishing platforms; speed bananas and glue puddles; the runner has 1 shield.
       Sizes, speeds, looks, controls, bot behaviour and round order are mine. */
    const A=c.arena,SUN=!!c.sun,rnd=(a,b)=>a+Math.random()*(b-a);
    const NF=SUN?16:12,WW=SUN?1900:1400,FH=110,WALL=16,G=1900,JV=780,MAXV=330,PADV=Math.sqrt(2*G*(2.6*FH)),RT=SUN?60:35,CATCH_X=24,CATCH_H=44;
    A.style.background='#1d3b2a';A.style.direction='ltr';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.25:1.75,devicePixelRatio||1);let W=0,H=0,S=1,VWW=0,VWH=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);S=Math.min(W/600,H/340)||1;VWW=W/S;VWH=H/S};fit();
    const PH=matchMedia('(pointer:coarse)').matches;
    const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};/* same per-kind size as the platformer */

    /* ---------- map ---------- */
    const F=[[{x0:WALL,x1:WW-WALL}]];
    for(let i=1;i<NF;i++){
     const holes=[],nh=SUN?2+(Math.random()<.5?1:0):1+(Math.random()<.6?1:0);
     for(let k=0;k<40&&holes.length<nh;k++){const w=rnd(150,230),h0=rnd(WALL+90,WW-WALL-90-w);
      if(i===NF-1&&h0+w>WW-260)continue;/* top floor: the runner start spot (top right) is always solid */
      if(holes.every(q=>h0+w<q[0]-160||h0>q[1]+160))holes.push([h0,h0+w])}
     holes.sort((a,b)=>a[0]-b[0]);const row=[];let cx=WALL;for(const [a,b] of holes){row.push({x0:cx,x1:a});cx=b}row.push({x0:cx,x1:WW-WALL});
     if(i===NF-1&&!SUN)row[row.length-1].x1=WW-WALL;
     /* sun: a moving plank in one hole on some floors, some planks vanish and come back */
     if(SUN){holes.forEach(([a,b],k)=>{if(Math.random()<.45){const pw=100,amp=Math.max(0,(b-a-pw)/2-10);row.push({x0:(a+b)/2-pw/2,x1:(a+b)/2+pw/2,mv:{amp,sp:rnd(.7,1.1),ph:rnd(0,6.3)}})}});
      for(const q of row)if(!q.mv&&q.x1-q.x0>260&&Math.random()<.22&&!(i===NF-1&&q.x1>WW-300)){/* cut a vanishing piece out of the middle */const m=(q.x0+q.x1)/2,w=rnd(110,170);row.push({x0:m+w/2,x1:q.x1});q.x1=m-w/2;row.push({x0:m-w/2,x1:m+w/2,van:{ph:rnd(0,6)}});break}}
     F.push(row)}
    /* jump pads: on about half the floors, one pad on a solid plank; two on the ground */
    const pads=[];const addPad=i=>{const segs=F[i].filter(q=>!q.mv&&!q.van&&q.x1-q.x0>140);if(!segs.length)return;const q=segs[Math.floor(Math.random()*segs.length)],px=rnd(q.x0+50,q.x1-50);if(i===0&&px<260)return;pads.push({lv:i,x:px,q,b:0})};
    addPad(0);addPad(0);for(let i=1;i<NF-2;i++)if(Math.random()<(SUN?.55:.5))addPad(i);
    /* sun: glue puddles + speed bananas */
    const glue=[],ban=[];
    if(SUN){for(let k=0;k<5;k++){const i=1+Math.floor(Math.random()*(NF-2)),segs=F[i].filter(q=>!q.mv&&!q.van&&q.x1-q.x0>160);if(!segs.length)continue;const q=segs[Math.floor(Math.random()*segs.length)],gx=rnd(q.x0+50,q.x1-50);if(pads.some(p=>p.lv===i&&Math.abs(p.x-gx)<90))continue;glue.push({lv:i,x:gx,w:64})}}
    const banSpot=()=>{for(let k=0;k<30;k++){const i=Math.floor(Math.random()*NF),segs=F[i].filter(q=>!q.mv&&!q.van);if(!segs.length)continue;const q=segs[Math.floor(Math.random()*segs.length)];if(q.x1-q.x0<60)continue;return{lv:i,x:rnd(q.x0+25,q.x1-25),on:1,rt:0}}return{lv:0,x:WW/2,on:1,rt:0}};
    if(SUN)for(let k=0;k<3;k++)ban.push(banSpot());
    /* LEVEL 3 (user 2026-12-15): in a room everyone plays the same rounds live. Each phone runs its own monkey, the host runs the bots and sends them;
       the runner's phone (the host for a bot runner) decides catches, shield hits and survive, and tells everyone; the host starts each next round. Choices mine. */
    const LV=c.room||null,BS=Math.floor(Math.random()*1e9);
    const gs=i=>LV?LV.seat(i):i,netP=i=>!!LV&&i!==0&&(LV.real(i)||!LV.host);
    const auth=e=>!LV||e.pi===0||(!LV.real(e.pi)&&LV.host);
    const banAt=(i,n)=>{const m0=Math.random;let sd=(BS^(Math.max(0,round)*977+i*131+n*7919))>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)|0;let q=Math.imul(sd^(sd>>>15),1|sd);q=(q+Math.imul(q^(q>>>7),61|q))^q;return((q^(q>>>14))>>>0)/4294967296};try{return banSpot()}finally{Math.random=m0}};
    let T=0;/* map clock for moving / vanishing planks */
    const segX=q=>q.mv?Math.sin(T*q.mv.sp+q.mv.ph)*q.mv.amp:0;
    const vanA=q=>{if(!q.van)return 1;const u=(T+q.van.ph)%6;return u<3.8?1:u<4.6?(Math.sin(T*30)>0?.35:1):0};/* visible 3.8 s, blinking .8 s, gone 1.4 s */
    const solid=q=>vanA(q)>0;
    const segAt=(lv,px,pad=6)=>{const row=F[lv];if(!row)return null;for(const q of row){if(!solid(q))continue;const o=segX(q);if(px>=q.x0+o-pad&&px<=q.x1+o+pad)return q}return null};

    /* ---------- players ---------- */
    const CL=c.cols||PLAYERS.map(q=>q.color),NAMES=PLAYERS.map(q=>q.name);
    const P=[0,1,2,3].map(i=>({eq:(typeof pinfo==='function'?pinfo(i).eq:null)||{},pi:i,x:0,h:0,vx:0,vh:0,on:null,face:1,col:CL[i],jh:false,sp:0,gl:0,stun:0,sq:0,ai:{t:0,gx:0,gl:0,in:{}}}));
    const order=shuffle?shuffle([0,1,2,3]):[0,1,2,3].sort(()=>Math.random()-.5);
    const tm=[null,null,null,null];
    let round=-1,phase='',pt=0,rt=0,run=null,shield=false,inv=0,fx=[],camX=0,camH=0,ended=false,last=performance.now(),keys={},btn={l:0,r:0,j:0,d:0};
    const lv=e=>Math.max(0,Math.min(NF-1,Math.round(e.h/FH)));
    const startRound=()=>{round++;if(round>=4){finish();return}T=0;hist=[];run=P[LV?LV.loc(order[round]):order[round]];if(LV&&LV.host&&round>0)LV.msg('rs',{r:round});shield=SUN;inv=0;rt=0;phase='intro';pt=0;
     let k=0;for(const e of P){e.vx=0;e.vh=0;e.sp=0;e.gl=0;e.stun=0;e.ai={t:0,gx:0,gl:0,in:{}};
      if(e===run){e.x=WW-WALL-60;e.h=(NF-1)*FH;e.face=-1}else{e.x=WALL+50+P.filter(q=>q!==run&&gs(q.pi)<gs(e.pi)).length*42;e.h=0;e.face=1;k++}
      e.on=segAt(lv(e),e.x)}
     if(SUN){ban.length=0;for(let j=0;j<3;j++)ban.push({...banAt(j,0),n:0})}
     liveCards()};
    const finish=()=>{if(ended)return;ended=true;phase='done';c.stop();
     try{if(__K.M&&(!LV||LV.host)){const M=__K.M;M.pre=M.pre||[];for(let i=1;i<4;i++)if(!LV||!LV.real(i))M.pre[i]={t:tm[i]||0}}}catch(e){}
     const me=tm[0]||0;c.info(me>=RT?`שרדת ${RT} שניות מלאות!`:'זמן הבריחה שלך: '+sec(me));
     c.after(1200,()=>{off();c.done({t:me})})};
    window.__tag={P,F,keys,get T(){return T},get shield(){return shield},get run(){return run},get phase(){return phase},get round(){return round},tm,order,get rt(){return rt}};

    /* ---------- input ---------- */
    const kd=e=>{if(!c.alive()){off();return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS'].includes(e.code)){e.preventDefault();keys[e.code]=true}};
    const ku=e=>{keys[e.code]=false};const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
    addEventListener('keydown',kd);addEventListener('keyup',ku);
    /* phone (user 2026-12-15): ONE floating joystick like the platformer: touch anywhere, drag right/left = run, up = jump (held up keeps jumping), down = drop through a plank. Sizes and thresholds mine */
    if(PH){const JR=46;let ST=null;const b=document.createElement('div'),kn=document.createElement('div');
     b.style.cssText='position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:#ffffff26;border:2px solid #ffffff70;pointer-events:none;z-index:5';
     kn.style.cssText='position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#ffffffcc';b.appendChild(kn);A.appendChild(b);
     const home=()=>{b.style.left='84px';b.style.top=(A.clientHeight-84)+'px';b.style.opacity='.55';kn.style.transform='';btn.l=btn.r=btn.j=btn.d=0};home();
     const apply=()=>{kn.style.transform=`translate(${ST.dx*JR}px,${ST.dy*JR}px)`;btn.r=ST.dx>.35?1:0;btn.l=ST.dx<-.35?1:0;btn.j=ST.dy<-.5?1:0;btn.d=ST.dy>.55?1:0};
     const place=()=>{b.style.left=ST.ox+'px';b.style.top=ST.oy+'px'};
     A.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||ST)return;e.preventDefault();const r=A.getBoundingClientRect();try{A.setPointerCapture(e.pointerId)}catch(_){}
      ST={id:e.pointerId,ox:e.clientX-r.left,oy:Math.max(70,e.clientY-r.top),dx:0,dy:0};place();b.style.opacity='1';apply()});
     A.addEventListener('pointermove',e=>{if(!ST||ST.id!==e.pointerId)return;const r=A.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let dx=px-ST.ox,dy=py-ST.oy;const L=Math.hypot(dx,dy);
      if(L>JR){dx*=JR/L;dy*=JR/L;ST.ox=px-dx;ST.oy=py-dy;place()}ST.dx=dx/JR;ST.dy=dy/JR;apply()});
     const up=e=>{if(ST&&ST.id===e.pointerId){ST=null;home()}};A.addEventListener('pointerup',up);A.addEventListener('pointercancel',up);A.addEventListener('lostpointercapture',up)}
    const myInput=()=>({l:keys.ArrowLeft||keys.KeyA||btn.l,r:keys.ArrowRight||keys.KeyD||btn.r,j:keys.Space||keys.ArrowUp||keys.KeyW||btn.j,d:keys.ArrowDown||keys.KeyS||btn.d});

    /* ---------- bots ---------- */
    const isBad=(e,L,x)=>!!e&&(e.ai.bad||[]).some(b=>b.L===L&&b.until>T&&Math.abs(b.x-x)<70);
    const nearUnder=(L,px,tx,e)=>{/* best x on floor L+1 that has a plank above (so a jump from floor L lands on it), close to me and a bit toward tx */
     const row=F[L+1];if(!row)return null;let best=null,bd=1e9;for(const q of row){if(!solid(q)||q.mv)continue;let a=q.x0+40,b=q.x1-40;if(b<a){a=b=(q.x0+q.x1)/2}for(const cx of[Math.max(a,Math.min(b,px)),a,b,(a+b)/2]){if(isBad(e,L,cx))continue;const d=Math.abs(cx-px)+Math.abs(cx-tx)*.25;if(d<bd){bd=d;best=cx}}}return best};
    const nav=(e,gL,gX)=>{const L=lv(e),o={l:0,r:0,j:0,d:0},mv=tx=>{if(tx>e.x+8)o.r=1;else if(tx<e.x-8)o.l=1};
     if(!e.on){mv(e.ai.ax!=null?e.ai.ax:gX);return o}e.ai.ax=null;
     {const jt=e.ai.jt;if(jt){e.ai.jt=null;if(L<=jt.L){(e.ai.bad=e.ai.bad||[]).push({L:jt.L,x:jt.x,until:T+10});if(e.ai.bad.length>12)e.ai.bad.shift()}}}
     if(e.ai.dt>T&&gL>=L){mv(e.ai.dx);return o}
     if(gL>L){const pd=gL-L>=2?pads.find(p=>p.lv===L&&Math.abs(p.x-e.x)<320&&!isBad(e,L,p.x)):null;
      if(pd){if(Math.abs(pd.x-e.x)<14){if(Math.abs(e.vx)<140){o.j=1;e.ai.ax=pd.x;e.ai.jt={L,x:pd.x}}}else mv(pd.x);return o}/* hop onto the pad: landing on it launches */
      const ux=nearUnder(L,e.x,gX,e);if(ux==null){mv(gX);return o}if(Math.abs(ux-e.x)<16){if(Math.abs(e.vx)<140){o.j=1;e.ai.ax=ux;e.ai.jt={L,x:ux}}}else if(Math.abs(ux-e.x)<60&&Math.abs(e.vx)>200){/* brake first */}else mv(ux);return o}
     if(gL<L){if(L>0){o.d=1;mv(gX)}return o}
     mv(gX);return o};
    const botK=e=>e===run?(SUN?.9:.88):(SUN?.96:.94);
    const botThink=(e,dt)=>{const a=e.ai;a.t-=dt;
     if(e===run){if(a.t<=0){a.t=rnd(.25,.45);const L=lv(e),ch=P.filter(q=>q!==run);
       const cd=(cl,cx)=>Math.min(...ch.map(q=>Math.abs(q.x-cx)+Math.abs(lv(q)-cl)*FH*1.7));
       let best=null,bs=-1e9;for(let l=Math.max(0,L-1);l<=Math.min(NF-1,L+1);l++)for(let k=0;k<9;k++){const cx=WALL+30+(WW-2*WALL-60)*k/8;
        let s=cd(l,cx)-Math.abs(cx-e.x)*.3+rnd(0,90);
        for(const q of ch)if(lv(q)===L&&l===L&&(q.x-e.x)*(cx-q.x)>0)s-=500;/* a chaser stands between me and there */
        if(s>bs){bs=s;best=[l,cx]}}
       a.gl=best[0];a.gx=best[1];
       const nq=ch.reduce((m,q)=>Math.hypot(q.x-e.x,q.h-e.h)<Math.hypot(m.x-e.x,m.h-e.h)?q:m);if(Math.abs(nq.x-e.x)<110&&Math.abs(nq.h-e.h)<FH*.5){a.gl=L<NF-1&&nearUnder(L,e.x,e.x)!=null&&Math.abs(nearUnder(L,e.x,e.x)-e.x)<60?L+1:Math.max(0,L-1)}}
      return nav(e,a.gl,a.gx)}
     if(a.t<=0){a.t=rnd(.15,.3);const lead=run.on?0:run.vx*.3,j=P.filter(q=>q!==run).indexOf(e),far=Math.abs(run.x-e.x)>220||lv(run)!==lv(e);/* pincer (mine): two chasers aim a bit past the runner on each side while far away */a.gl=Math.round(run.h/FH);a.gx=run.x+lead+(far?(j===1?140:j===2?-140:0):0)}
     {/* user 2026-12-19: a chaser that has not got any higher for 4 s while the runner is above takes a short detour to a random spot on its floor */const L=lv(e);if(a.bG!==a.gl){a.bG=a.gl;a.best=L;a.bT=T}if(L>a.best){a.best=L;a.bT=T}if(a.gl>L&&T-a.bT>4&&e.on){a.bT=T;a.best=L;a.dt=T+1.3;a.dx=WALL+40+Math.random()*(WW-2*WALL-80)}}
     const o=nav(e,Math.max(0,Math.min(NF-1,a.gl)),a.gx);if(e.on&&lv(e)===lv(run)&&Math.abs(run.x-e.x)<70&&!run.on)o.j=1;return o};

    /* ---------- physics ---------- */
    const step=(e,k,dt)=>{const ground=e.on!==null,bot=e.pi!==0||window.__tagAuto,mx=MAXV*(e.sp>0?1.45:1)*(e.gl>0?.45:1)*(bot?botK(e):1),acc=ground?1700:1000;
     if(e.stun>0){k={l:0,r:0,j:0,d:0}}
     if(k.l){e.vx-=acc*dt;e.face=-1}if(k.r){e.vx+=acc*dt;e.face=1}
     if(!k.l&&!k.r&&ground){const f=1600*dt;e.vx=Math.abs(e.vx)<=f?0:e.vx-Math.sign(e.vx)*f}
     e.vx=Math.max(-mx,Math.min(mx,e.vx));
     if(k.j&&ground&&(!e.jh||bot||(e.pi===0&&PH))){e.vh=JV;e.on=null;e.jh=true;if(e.pi===0)SFX.hop&&SFX.hop(.5);for(let i=0;i<4;i++)fx.push({x:e.x,h:e.h,vx:rnd(-60,60),vh:rnd(10,60),life:.3})}
     if(!k.j)e.jh=false;
     if(k.d&&e.on&&lv(e)>0){e.on=null;e.vh=-60;e.h-=2}
     if(e.on&&e.on.mv){/* carried by a moving plank */e.x+=segX(e.on)-(e.on._o||0)}
     e.x+=e.vx*dt;if(e.x<WALL+9){e.x=WALL+9;e.vx=0}if(e.x>WW-WALL-9){e.x=WW-WALL-9;e.vx=0}
     if(e.on){const q=e.on,o=segX(q);if(!solid(q)||e.x<q.x0+o-6||e.x>q.x1+o+6){e.on=null;e.vh=0}}
     if(e.on){const L0=Math.round(e.h/FH),pd=Math.abs(e.h-L0*FH)<2?pads.find(p=>p.lv===L0&&Math.abs(p.x-e.x)<20):null;if(pd){e.on=null;e.vh=PADV;pd.b=.3;if(e.pi===0){SFX.hop&&SFX.hop(1);FX.ring&&FX.ring(SX(e.x),SY(e.h),{r:46,c:'#22e06b'})}}}
     if(!e.on){const h0=e.h;e.vh-=G*dt;e.h+=e.vh*dt;
      if(e.vh<=0){for(let i=Math.min(NF-1,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=e.h-1;i--){if(i*FH>h0+.01||i*FH<e.h)continue;const q=segAt(i,e.x);if(!q)continue;
        e.h=i*FH;e.vh=0;e.on=q;e.sq=.15;
        const pd=pads.find(p=>p.lv===i&&Math.abs(p.x-e.x)<26);if(pd){e.on=null;e.vh=PADV;pd.b=.3;if(e.pi===0){SFX.hop&&SFX.hop(1);FX.ring&&FX.ring(SX(e.x),SY(e.h),{r:46,c:'#22e06b'})}}
        else if(e.pi===0)SFX.click&&SFX.click();
        break}}
      if(e.h<0){e.h=0;e.vh=0;e.on=F[0][0]}}
     /* glue + bananas (sun) */
     if(SUN){e.gl=Math.max(0,e.gl-dt);e.sp=Math.max(0,e.sp-dt);if(e.on)for(const g of glue)if(g.lv===lv(e)&&Math.abs(g.x-e.x)<g.w/2){if(e.gl<=0&&e.pi===0)SFX.click&&SFX.click();e.gl=.6}
      for(const b of ban)if(b.on&&Math.abs(b.x-e.x)<20&&Math.abs(b.lv*FH+14-(e.h+20))<34){b.on=0;b.rt=6;e.sp=4;if(LV)LV.msg('bn',{r:round,i:ban.indexOf(b)});if(e.pi===0){SFX.pop&&SFX.pop();fx.push({txt:'⚡ מהירות!',x:e.x,h:e.h+80,vx:0,vh:30,life:1.1})}}}
     e.stun=Math.max(0,e.stun-dt);e.sq=Math.max(0,e.sq-dt)};

    /* ---------- drawing ---------- */
    const SX=v=>(v-camX)*S,SY=h=>H-(h-camH)*S;
    const monkey=(px,py,face,sq,runA,air,col,me,isRun)=>{const u=S,dk=shade?shade(col,.7):col;x.save();x.translate(px,py);x.scale(face*(2-sq),sq);
     x.lineCap='round';x.strokeStyle=col;x.lineWidth=3*u;x.beginPath();x.moveTo(-7*u,-18*u);x.quadraticCurveTo(-20*u,-18*u,-18*u,-30*u);x.quadraticCurveTo(-17*u,-36*u,-12*u,-34*u);x.stroke();
     x.lineWidth=5*u;x.strokeStyle=dk;x.beginPath();x.moveTo(-3*u,-14*u);x.lineTo(-5*u-runA*5*u,0);x.stroke();x.strokeStyle=col;x.beginPath();x.moveTo(3*u,-14*u);x.lineTo(5*u+runA*5*u,0);x.stroke();
     x.fillStyle=col;x.beginPath();x.ellipse(0,-23*u,9*u,12*u,0,0,7);x.fill();x.fillStyle='#e8b98a';x.beginPath();x.ellipse(2*u,-21*u,5*u,8*u,0,0,7);x.fill();
     x.strokeStyle=col;x.lineWidth=4*u;const ar=air?-1:runA;x.beginPath();x.moveTo(5*u,-29*u);x.lineTo(12*u,(-24-ar*4)*u);x.moveTo(-5*u,-29*u);x.lineTo(-11*u,(-36+ar*3)*u);x.stroke();
     x.fillStyle=col;x.beginPath();x.arc(-7*u,-44*u,4.5*u,0,7);x.arc(9*u,-44*u,4.5*u,0,7);x.fill();x.fillStyle='#e8b98a';x.beginPath();x.arc(-7*u,-44*u,2.3*u,0,7);x.arc(9*u,-44*u,2.3*u,0,7);x.fill();
     x.fillStyle=col;x.strokeStyle=dk;x.lineWidth=1*u;x.beginPath();x.arc(1*u,-43*u,10*u,0,7);x.fill();x.stroke();
     x.fillStyle='#e8b98a';x.beginPath();x.moveTo(-6*u,-44*u);x.quadraticCurveTo(-2*u,-50*u,2*u,-45*u);x.quadraticCurveTo(6*u,-50*u,9*u,-44*u);x.quadraticCurveTo(10*u,-35*u,2*u,-34*u);x.quadraticCurveTo(-7*u,-35*u,-6*u,-44*u);x.fill();
     x.fillStyle='#1d2340';x.beginPath();x.arc(-1*u,-43.5*u,1.5*u,0,7);x.arc(5*u,-43.5*u,1.5*u,0,7);x.fill();x.strokeStyle='#1d2340';x.lineWidth=1.2*u;x.beginPath();
     if(isRun){x.arc(2*u,-38.5*u,2.4*u,0,7);x.stroke()}else{x.arc(2*u,-39.5*u,2.6*u,.3,2.8);x.stroke()}
     x.restore();
     if(me){const by=py-(64+Math.sin(T*6)*2)*S;x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*S);x.lineTo(px-7*S,by);x.lineTo(px+7*S,by);x.closePath();x.fill();x.stroke()}};
    const plank=(x0,y,w,kind,al)=>{x.globalAlpha=al;const hh=13*S;
     if(kind==='van'){x.fillStyle='#8fe8ff';x.beginPath();x.roundRect(x0,y,w,hh,4*S);x.fill();x.fillStyle='#ffffff88';x.fillRect(x0+4*S,y+3*S,w-8*S,2*S);x.strokeStyle='#3cc8e8';x.lineWidth=1.5*S;x.stroke()}
     else{x.fillStyle=kind==='mv'?'#c98a4a':'#9a6234';x.beginPath();x.roundRect(x0,y,w,hh,4*S);x.fill();x.fillStyle='#00000030';x.fillRect(x0+2*S,y+hh,w-4*S,4*S);
      x.strokeStyle='#6a3f1e';x.lineWidth=1.2*S;x.beginPath();for(let k=40;k<w/S;k+=40){x.moveTo(x0+k*S,y+3*S);x.lineTo(x0+k*S,y+hh)}x.stroke();
      x.fillStyle='#5fbf3a';x.beginPath();x.roundRect(x0-1*S,y-2*S,w+2*S,5*S,3*S);x.fill();
      if(kind==='mv'){x.fillStyle='#fff';x.font=`700 ${10*S}px Fredoka,sans-serif`;x.textAlign='center';x.fillText('◀ ▶',x0+w/2,y+11*S)}}
     x.globalAlpha=1};
    const draw=dt=>{
     const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7fd3ff');g.addColorStop(1,'#d8f3ff');x.fillStyle=g;x.fillRect(0,0,W,H);
     /* far jungle (parallax) */
     /* far jungle trees (parallax .45, mine): light trunks with leaf clumps all the way up */
     {const pf=.45,ox=camX*pf,oh=camH*pf;for(let k=Math.floor(ox/260)-1;k<Math.floor((ox+VWW)/260)+2;k++){const tx=(k*260+((k*97)%80)-ox)*S;x.fillStyle='#b9e3c8';x.fillRect(tx-9*S,0,18*S,H);
       for(let j=Math.floor(oh/200)-1;j<Math.floor((oh+VWH)/200)+2;j++){const ty=H-(j*200+((k*53+j*31)%90)-oh)*S,sd=((k*7+j*3)%2)?1:-1;x.fillStyle='#a6dcb6';x.beginPath();x.ellipse(tx+sd*26*S,ty,30*S,14*S,sd*.3,0,7);x.fill()}}}
     x.fillStyle='#9fd88a';for(let k=-1;k<14;k++){const bx=((k*160-camX*.35)%2240+2240)%2240-160,by=H-(-camH*.25+40)*S;x.beginPath();x.arc(bx*S/ (S||1),by-60*S,80*S,0,7);x.fill()}
     x.fillStyle='#6fbf5a';x.fillRect(0,SY(-4),W,H);
     /* side tree trunks = walls */
     x.fillStyle='#7a4a24';x.fillRect(SX(0)-40*S,0,(WALL+40)*S,H);x.fillRect(SX(WW-WALL),0,(WALL+40)*S,H);
     const i0=Math.max(0,Math.floor(camH/FH)-1),i1=Math.min(NF-1,Math.ceil((camH+VWH)/FH)+1);
     for(let i=i0;i<=i1;i++){const y=SY(i*FH);for(const q of F[i]){const o=segX(q),a=vanA(q);if(i===0){x.fillStyle='#5aa83f';x.fillRect(SX(q.x0),y,(q.x1-q.x0)*S,H);x.fillStyle='#7ad04f';x.fillRect(SX(q.x0),y-3*S,(q.x1-q.x0)*S,6*S);continue}
       if(a<=0){if(q.van){x.strokeStyle='#3cc8e855';x.setLineDash([5*S,5*S]);x.lineWidth=1.5*S;x.strokeRect(SX(q.x0),y,(q.x1-q.x0)*S,13*S);x.setLineDash([])}continue}
       if(!q.mv&&!q.van){x.strokeStyle='#3f9a3a';x.lineWidth=2.2*S;x.beginPath();for(let vx=q.x0+30+((i*37)%50);vx<q.x1-20;vx+=95+((vx*13)%60)){const L=(22+((vx*7+i*11)%38))*S,sw=Math.sin(T*1.5+vx)*3*S;x.moveTo(SX(vx),y+12*S);x.quadraticCurveTo(SX(vx)+sw,y+12*S+L/2,SX(vx)+sw*1.5,y+12*S+L)}x.stroke();
        x.fillStyle='#57b84a';for(let vx=q.x0+30+((i*37)%50);vx<q.x1-20;vx+=95+((vx*13)%60)){const L=(22+((vx*7+i*11)%38))*S,sw=Math.sin(T*1.5+vx)*3*S;x.beginPath();x.ellipse(SX(vx)+sw*1.5,y+12*S+L,4*S,2.4*S,.5,0,7);x.fill()}}
       plank(SX(q.x0+o),y,(q.x1-q.x0)*S,q.mv?'mv':q.van?'van':'',a)}
      if(i>0&&i%2===0){x.fillStyle='#ffffff99';x.font=`700 ${12*S}px Fredoka,sans-serif`;x.textAlign='left';x.fillText(i,SX(WALL)+4*S,y-6*S)}}
     for(const p of pads){if(p.lv<i0||p.lv>i1)continue;const px=SX(p.x),py=SY(p.lv*FH),ex=p.b>0?10:0;p.b=Math.max(0,p.b-dt);x.strokeStyle='#1d2340';x.lineWidth=2.5*S;
      for(const dx of[-9,9]){x.beginPath();for(let z=0;z<=4;z++)x[z?'lineTo':'moveTo'](px+dx*S+(z%2?4:-4)*S,py-z*(2.6+ex/4)*S);x.stroke()}x.fillStyle='#22d36b';x.beginPath();x.roundRect(px-18*S,py-(14+ex)*S,36*S,5*S,2*S);x.fill();
      x.fillStyle='#ffffffcc';x.font=`700 ${11*S}px Fredoka,sans-serif`;x.textAlign='center';x.fillText('▲',px,py-(20+ex+Math.sin(T*6)*2)*S)}
     for(const gl of glue){if(gl.lv<i0||gl.lv>i1)continue;const gx=SX(gl.x),gy=SY(gl.lv*FH);x.fillStyle='#e8a21a';x.beginPath();x.ellipse(gx,gy-1*S,gl.w/2*S,4*S,0,0,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.ellipse(gx-6*S,gy-2*S,gl.w/4*S,1.6*S,0,0,7);x.fill();
      x.fillStyle='#e8a21a';for(const dx of[-14,6,18]){x.beginPath();x.ellipse(gx+dx*S,gy+(14+Math.sin(T*2+dx)*2)*S,2*S,4*S,0,0,7);x.fill()}}
     for(const b of ban){if(!b.on){b.rt-=dt;if(b.rt<=0){b.n=(b.n||0)+1;Object.assign(b,banAt(ban.indexOf(b),b.n))}continue}const bx=SX(b.x),by=SY(b.lv*FH)-(18+Math.sin(T*4+b.x)*3)*S;x.save();x.translate(bx,by);x.shadowColor='#ffe066';x.shadowBlur=12;x.fillStyle='#ffd23f';x.strokeStyle='#a87a10';x.lineWidth=1.2*S;x.beginPath();x.moveTo(-9*S,-3*S);x.quadraticCurveTo(0,10*S,10*S,-4*S);x.quadraticCurveTo(0,4*S,-9*S,-3*S);x.fill();x.stroke();x.shadowBlur=0;x.fillStyle='#fff';x.font=`${9*S}px system-ui`;x.textAlign='center';x.fillText('⚡',0,-7*S);x.restore()}
     /* players: chasers first, the runner on top, me with a marker */
     const list=[...P].sort((a,b)=>(a===run)-(b===run));
     for(const e of list){const px=SX(e.x),py=SY(e.h);if(px<-60||px>W+60||py<-80||py>H+60)continue;
      if(e===run){x.fillStyle='#ffd23f55';x.beginPath();x.ellipse(px,py,22*S,6*S,0,0,7);x.fill();
       if(shield||inv>0){x.strokeStyle=inv>0?(Math.sin(T*30)>0?'#ffffff':'#8fe0ff'):'#8fe0ff';x.lineWidth=3*S;x.globalAlpha=.8;x.beginPath();x.arc(px,py-28*S,34*S,0,7);x.stroke();x.globalAlpha=1}}
      if(!e.on){/* in the air: a shadow on the plank below shows the jump (user asked why monkeys looked like floating) */let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const gap=e.h-fl*FH,k=Math.max(.25,1-gap/260);x.fillStyle=`rgba(0,0,0,${.28*k})`;x.beginPath();x.ellipse(px,SY(fl*FH),16*S*k,4*S*k,0,0,7);x.fill()}}
      if(e.gl>0){x.fillStyle='#e8a21a';x.beginPath();x.ellipse(px,py,14*S,3.5*S,0,0,7);x.fill()}
      if(e.sp>0){x.strokeStyle='#ffe066';x.lineWidth=2*S;x.beginPath();for(let k=0;k<3;k++){x.moveTo(px-e.face*(16+k*6)*S,py-(14+k*10)*S);x.lineTo(px-e.face*(30+k*6)*S,py-(14+k*10)*S)}x.stroke()}
      x.globalAlpha=e.stun>0?.55:1;{/* user 2026-12-15: the real player monkeys (kind, outfit, items) seen from the side, facing the way they move, like the platformer */
       const mvA=e.on?Math.min(1,Math.abs(e.vx)/120):0,WQ=e.on?Math.round(Math.sin(T*14)*mvA*2)*12:(e.vh>0?24:12),RI=window.rotImg&&(rotImg(e.eq,null,e.face>0?90:270,0,1,WQ,1)||rotImg(e.eq,null,e.face>0?90:270,0,1,0,1));
       if(RI){const PK=PKS[e.eq.kind]||1,K=.38*S*PK,sq=1-e.sq*1.5,bob=-Math.abs(Math.sin(T*14))*mvA*3*S;x.save();x.translate(px,py);x.scale(2-sq,sq);x.drawImage(RI,-52*K,-162*K+bob+2*S,104*K,162*K);x.restore();
        if(e.pi===0){const by=py-(70+Math.sin(T*6)*2)*S;x.fillStyle=e.col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*S);x.lineTo(px-7*S,by);x.lineTo(px+7*S,by);x.closePath();x.fill();x.stroke()}}
       else monkey(px,py,e.face,1-e.sq*1.5,e.on&&Math.abs(e.vx)>20?Math.sin(T*22):0,!e.on,e.col,e.pi===0,e===run)}x.globalAlpha=1;
      x.font=`700 ${11*S}px Fredoka,sans-serif`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#0b0826';const lb=e===run?'🏃 בורח':NAMES[e.pi]||'',ly=py-(e.pi===0?84:70)*S;x.fillStyle=e===run?'#ffd23f':e.col;x.strokeText(lb,px,ly);x.fillText(lb,px,ly)}
     for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.h+=f.vh*dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*3));
      if(f.txt){x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=4;x.font=`700 ${20*S}px Fredoka,sans-serif`;x.textAlign='center';x.strokeText(f.txt,SX(f.x),SY(f.h));x.fillText(f.txt,SX(f.x),SY(f.h))}else{x.fillStyle='#fff';x.beginPath();x.arc(SX(f.x),SY(f.h),3*S,0,7);x.fill()}x.globalAlpha=1}
     fx=fx.filter(f=>f.life>0);
     /* off-screen arrow toward the runner (or toward the closest chaser when I run) */
     const me=P[0],tg=me===run?P.filter(q=>q!==run).reduce((m,q)=>Math.hypot(q.x-me.x,q.h-me.h)<Math.hypot(m.x-me.x,m.h-me.h)?q:m):run;
     if(tg){const px=SX(tg.x),py=SY(tg.h+28);if(px<0||px>W||py<0||py>H){const cx=W/2,cy=H/2,dx=px-cx,dy=py-cy,k=Math.min((W/2-34)/Math.abs(dx||1e-6),(H/2-34)/Math.abs(dy||1e-6)),ax=cx+dx*k,ay=cy+dy*k,an=Math.atan2(dy,dx);
       x.save();x.translate(ax,ay);x.fillStyle=tg.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(0,0,16,0,7);x.fill();x.stroke();x.rotate(an);x.fillStyle='#fff';x.beginPath();x.moveTo(24,0);x.lineTo(14,-7);x.lineTo(14,7);x.closePath();x.fill();x.restore();
       x.font='700 13px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText(tg===run?'🏃':'✋',ax,ay+5)}}
     /* minimap (mine): top right, every monkey as a dot */
     {const mw=Math.min(140,W*.18),mh=mw*(NF*FH)/WW*.55,mx=10,my=Math.min(78,H*.2),sx=mw/WW,sy=mh/(NF*FH);const hide=P.some(e=>{const px=SX(e.x),py=SY(e.h);return px>mx-30&&px<mx+mw+30&&py>my-10&&py<my+mh+90});/* fades when a monkey is behind it (mine) */x.save();x.globalAlpha=hide?.25:1;x.fillStyle='#0b0826aa';x.beginPath();x.roundRect(mx-4,my-4,mw+8,mh+8,6);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=1;
      for(let i=1;i<NF;i++)for(const q of F[i]){if(!solid(q))continue;const o=segX(q);x.beginPath();x.moveTo(mx+(q.x0+o)*sx,my+mh-i*FH*sy);x.lineTo(mx+(q.x1+o)*sx,my+mh-i*FH*sy);x.stroke()}
      for(const e of P){x.fillStyle=e.col;x.beginPath();x.arc(mx+e.x*sx,my+mh-(e.h+20)*sy,e===run?4.5:3.2,0,7);x.fill();if(e===run){x.strokeStyle='#ffd23f';x.lineWidth=1.5;x.stroke()}if(e.pi===0){x.strokeStyle='#fff';x.lineWidth=1.2;x.stroke()}}x.restore()}
     /* banners */
     if(phase==='intro'||phase==='cd'||phase==='end'){x.fillStyle='#0b0826aa';x.fillRect(0,H*.3,W,H*.3);x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#0b0826';x.lineWidth=5;
      const big=phase==='cd'?String(Math.ceil(3-pt)):phase==='intro'?`סיבוב ${round+1}/4`:banner,small=phase==='end'?banner2:run.pi===0?'תורך לברוח! הימנעו מלהיתפס':`${NAMES[run.pi]} בורח · תפסו אותו כמה שיותר מהר!`;
      x.font=`700 ${Math.min(46,H*.1)}px Fredoka,sans-serif`;x.strokeText(big,W/2,H*.43);x.fillText(big,W/2,H*.43);x.font=`700 ${Math.min(22,H*.05)}px Fredoka,sans-serif`;x.fillStyle=phase==='end'?'#ffd23f':run.pi===0?'#ffd23f':'#fff';x.strokeText(small,W/2,H*.53);x.fillText(small,W/2,H*.53)}};
    let banner='',banner2='',myC=0;/* achievements (user 00:06): survive the full time; ultimate chaser = I catch the runner myself in all 3 of my chaser rounds */
    const liveCards=()=>{if(!c.live)return;for(let i=0;i<4;i++){const v=tm[i];let h;if(v!=null)h=`<span class="shl">${v>=RT?'שרד!':'ברח'}</span><span class="shk">⏱ ${sec(v)}</span>`;else if(run&&run.pi===i)h=`<span class="shl">🏃 בורח</span><span class="shk">⏱ ${sec(rt)}</span>`;else h=`<span class="shl">תופס</span><span class="shk">—</span>`;c.live(h,i)}};
    const survive=()=>{if(phase==='end'||phase==='done')return;if(LV&&auth(run))LV.msg('c',{r:round,by:-1,t:RT});rt=RT;tm[run.pi]=RT;phase='end';pt=0;banner=run.pi===0?`שרדת ${RT} שניות!`:`${NAMES[run.pi]} שרד!`;if(run.pi===0&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_survive':'tag_survive'),600);banner2='3 נקודות מלאות';FX.confetti&&FX.confetti(SX(run.x),SY(run.h)-40,{n:30});liveCards()};
    const shBreak=e=>{shield=false;inv=1.5;if(!netP(e.pi))e.stun=1;FX.ring&&FX.ring(SX(run.x),SY(run.h+28),{r:60,c:'#8fe0ff'});SFX.pop&&SFX.pop();fx.push({txt:'🛡️ המגן נשבר!',x:run.x,h:run.h+90,vx:0,vh:30,life:1.3})};
    /* messages from the other phones */
    if(LV){LV.onMsg((j,ty,d,ago)=>{if(!d||ended)return;
      if(ty==='rs'){let g=0;while(round<d.r&&round<4&&g++<4){startRound();pt=Math.min(.6,ago||0)}return}
      if(d.r!==round)return;
      if(ty==='c'){if(phase==='end'||phase==='done')return;if(d.by<0){rt=Math.min(RT,d.t);survive()}else caught(P[LV.loc(d.by)],+d.t||0)}
      else if(ty==='cl'){const e=P[LV.loc(d.by)];if(e&&e!==run&&auth(run)&&phase==='play'&&inv<=0){const at=rt-Math.min(.35,ago||0);if(hist.some(q=>Math.abs(q[0]-at)<.11&&Math.abs(q[1]-d.x)<CATCH_X+20&&Math.abs(q[2]-d.h)<CATCH_H+26))touch(e)}}
      else if(ty==='sh'){if(shield)shBreak(P[LV.loc(d.by)])}
      else if(ty==='bn'){const b=ban[d.i];if(b&&b.on){b.on=0;b.rt=6}}})}
    let netT=0,netC='',netQ=0;
    const netSend=nq=>{if(!LV)return;const st=e=>({x:Math.round(e.x),h:Math.round(e.h),vx:Math.round(e.vx),vh:Math.round(e.vh),f:e.face,o:e.on?1:0,sp:+e.sp.toFixed(1),gl:+e.gl.toFixed(1),st:+e.stun.toFixed(1),r:round}),o=st(P[0]);
     if(LV.host){o.T=+T.toFixed(3);o.rt=+rt.toFixed(3);o.ph=phase==='play'?1:0;o.B={};for(let i=1;i<4;i++)if(!LV.real(i))o.B[gs(i)]=st(P[i])}LV.pos(o,nq)};
    /* user 2026-12-22 (catches were not exact for a player who was not the leader): others are shown where they are now: last state + its true age, with the same gravity and floors */
    const netApply=(e,dt)=>{const g=LV.now(e.pi);if(!g||g.age>4000)return false;if(g.r!==round)return true;let tx=g.x,th=g.h,vh=g.vh||0,on=g.o;{let q=Math.min(.25,g.ago);while(q>0){const d=Math.min(.02,q);q-=d;tx=Math.max(WALL+9,Math.min(WW-WALL-9,tx+(g.vx||0)*d));if(on){const L=Math.max(0,Math.min(NF-1,Math.round(th/FH)));if(Math.abs(th-L*FH)<3&&!segAt(L,tx)){on=0;vh=0}}else{const h0=th;vh-=G*d;th+=vh*d;if(vh<=0){const i=Math.floor(h0/FH+1e-6);if(i>=0&&i<NF&&i*FH>=th&&segAt(i,tx)){th=i*FH;vh=0;on=1}}if(th<0){th=0;vh=0;on=1}}}}
     const D=Math.hypot(tx-e.x,th-e.h);if(D>150){e.x=tx;e.h=th}else{const kx=1-Math.exp(-14*dt),kh=1-Math.exp(-20*dt);e.x+=(g.vx||0)*dt;e.x+=(tx-e.x)*kx;e.h+=vh*dt;e.h+=(th-e.h)*kh;if(on&&Math.abs(e.h-th)<3)e.h=th}g.o=on;e.vx=g.vx||0;e.vh=vh;e.face=g.f||1;e.sp=g.sp||0;e.gl=g.gl||0;e.stun=g.st||0;e.on=g.o?(segAt(lv(e),e.x,16)||F[Math.max(0,lv(e))][0]):null;return true};
    let lcT=0,hist=[],clT=0;
    const touch=e=>{if(shield){if(LV)LV.msg('sh',{r:round,by:gs(e.pi)});shBreak(e)}else caught(e)};
    const caught=(by,t)=>{if(phase!=='play'&&phase!=='cd'&&phase!=='intro')return;if(t!=null)rt=t;if(LV&&t==null)LV.msg('c',{r:round,by:gs(by.pi),t:rt});tm[run.pi]=rt;if(window.__tag)window.__tag.by=gs(by.pi);if(by.pi===0){myC++;if(myC===3&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_ult':'tag_ult'),900)}phase='end';pt=0;banner=run.pi===0?'נתפסת!':by.pi===0?'תפסת אותו!':`${NAMES[by.pi]} תפס!`;banner2=`זמן בריחה: ${sec(rt)}`;
     FX.shake&&FX.shake(.35);FX.burst&&FX.burst(SX(run.x),SY(run.h+28),{n:22,c:['#ffd23f','#fff',by.col],sp:240});SFX.boom&&SFX.boom();liveCards()};
    const frame=now=>{if(!c.alive()){off();return}const dt=Math.min(.034,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
     if(!ended){pt+=dt;
      if(phase==='intro'&&pt>1.8){phase='cd';pt=0}
      else if(phase==='cd'&&pt>=3){phase='play';pt=0;SFX.go&&SFX.go()}
      else if(phase==='end'&&pt>(LV&&!LV.host?5:2.2))startRound();/* in a room the host starts the next round for everyone; others only after 5 s without it */
      for(let sub=0;sub<(window.__tagFast||1)&&phase==='play';sub++){T+=dt;rt+=dt;inv=Math.max(0,inv-dt);
       for(const e of P){if(netP(e.pi)&&(netApply(e,dt)||LV.real(e.pi)))continue;const k=e.pi===0&&!window.__tagAuto?myInput():botThink(e,dt);step(e,k,dt)}
       for(const row of F)for(const q of row)if(q.mv)q._o=segX(q);
       if(inv<=0&&auth(run))for(const e of P){if(e===run||e.stun>0)continue;if(!auth(e))continue;/* a chaser of another phone reports its own touches ('cl') */if(Math.abs(e.x-run.x)<CATCH_X&&Math.abs(e.h-run.h)<CATCH_H){touch(e);break}}
       /* user 2026-12-22: what the chaser sees counts too: my chaser touches a runner of another phone -> I tell that phone, which checks it was really there a moment ago */
       if(LV){if(auth(run)){hist.push([rt,run.x,run.h]);if(hist.length>60)hist.shift()}else{clT-=dt;if(clT<=0&&inv<=0)for(const e of P){if(e===run||!auth(e)||e.stun>0)continue;if(Math.abs(e.x-run.x)<CATCH_X&&Math.abs(e.h-run.h)<CATCH_H){clT=.12;LV.msg('cl',{r:round,by:gs(e.pi),x:Math.round(e.x),h:Math.round(e.h)});break}}
        }/* one clock for the moving planks and the round time */if(!LV.host){const hj=LV.loc(0),g=LV.now(hj);if(g&&g.T!=null&&g.r===round&&g.ph&&g.age<1500){const df=g.T+g.ago-T;if(Math.abs(df)>.02){const m=Math.abs(df)>.6?df:df*Math.min(1,dt*3);T=Math.max(0,T+m);rt=Math.max(0,rt+m)}}}}
       if(phase==='play'&&rt>=RT&&(auth(run)||rt>=RT+3))survive();
       if(false){banner=run.pi===0?`שרדת ${RT} שניות!`:`${NAMES[run.pi]} שרד!`;if(run.pi===0&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_survive':'tag_survive'),600);banner2='3 נקודות מלאות';FX.confetti&&FX.confetti(SX(run.x),SY(run.h)-40,{n:30});liveCards()}
       c.left&&c.left(RT-rt);lcT-=dt;if(lcT<=0){lcT=.25;liveCards()}
       c.info(`סיבוב ${round+1}/4 · ${run.pi===0?'אתה הבורח':'בורח: '+NAMES[run.pi]}`.replace('אתה הבורח','תורך לברוח'))}}
     if(LV&&phase!=='done'){netT-=dt;{/* a jump, a landing or a turn goes out at once, so the others see it on time */let ch='';for(const e of P)if(auth(e))ch+=(e.on?1:0)+(e.vh>0?'u':'d')+Math.sign(Math.round(e.vx/60));if(ch!==netC){netC=ch;netQ=1}}if(netT<=0||netQ&&netT<.05){netT=.09;netSend(netQ);netQ=0}}
     /* camera follows me */
     const me=P[0],tx=Math.max(-40,Math.min(WW+40-VWW,me.x-VWW/2)),th=Math.max(-20,Math.min(NF*FH+170-VWH,me.h-VWH*.4));camX+=(tx-camX)*Math.min(1,dt*6);camH+=(th-camH)*Math.min(1,dt*5);
     draw(dt);requestAnimationFrame(frame)};
    startRound();const me0=P[0];camX=Math.max(-40,Math.min(WW+40-VWW,me0.x-VWW/2));camH=Math.max(-20,Math.min(NF*FH+170-VWH,me0.h-VWH*.4));
    requestAnimationFrame(frame)};
})();
