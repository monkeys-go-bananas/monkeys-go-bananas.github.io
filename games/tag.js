/* mini-game "tag" (תופסת הקופים, user 2026-12-15). Own file per the split rule. Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {state,SFX,FX,realM,save,sec,PLAYERS,shade,shuffle,pinfo}=__K;const rotImg=window.MINI?MINI.rot:window.rotImg;/* small monkeys are simple (games/mini.js) */
window.__GP['tag']=function(c){
    /* User spec: side view like parkour, 4 players, about 12 floors (each floor part platform, part open) with jump pads.
       4 rounds, each player is the runner once; runner starts top right, the 3 chasers bottom left. Round time (user 00:06): 35 s normal, 60 s sun; a touch ends the round and keeps the runner's escape time.
       Sun (user chose all 3): bigger map with moving and vanishing platforms; speed bananas and glue puddles; the runner has 1 shield.
       Sizes, speeds, looks, controls, bot behaviour and round order are mine. */
    const A=c.arena,SUN=!!c.sun,rnd=(a,b)=>a+Math.random()*(b-a);
    const NF=SUN?16:12,WW=SUN?1900:1400,FH=110,WALL=16,G=1900,JV=780,MAXV=330,PADV=Math.sqrt(2*G*(2.6*FH)),RT=SUN?60:35,CATCH_X=24,CATCH_H=44;
    A.style.background='#1d3b2a';A.style.direction='ltr';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.25:1.75,devicePixelRatio||1);let W=0,H=0,S=1,VWW=0,VWH=0;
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
    const LV=c.room||null,BS=Math.floor(Math.random()*1e9),/* what happens in the middle of the game, the same on every phone: SP.at = seconds in round SPR */SP=window.FUN?FUN.pick(4,9):{k:-1,sd:0},SPR=SP.r!=null?SP.r:SP.k===2?1+Math.floor(SP.sd*3):Math.floor(SP.sd*4);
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
    const startRound=()=>{round++;if(round>=4){finish();return}T=0;hist=[];shB=null;endP=null;for(const e of P)e.cq=null;run=P[LV?LV.loc(order[round]):order[round]];if(LV&&LV.host&&round>0)LV.msg('rs',{r:round});funR();shield=SUN;inv=0;rt=0;phase='intro';pt=0;
     let k=0;for(const e of P){e.vx=0;e.vh=0;e.sp=0;e.gl=0;e.stun=0;e.ai={t:0,gx:0,gl:0,in:{}};
      if(e===run){e.x=WW-WALL-60;e.h=(NF-1)*FH;e.face=-1}else{e.x=WALL+50+P.filter(q=>q!==run&&gs(q.pi)<gs(e.pi)).length*42;e.h=0;e.face=1;k++}
      e.on=segAt(lv(e),e.x)}
     if(SUN){ban.length=0;for(let j=0;j<3;j++)ban.push({...banAt(j,0),n:0})}
     liveCards()};
    /* user 2026-12-26: once in a round the runner swells, turns red and farts; the cloud stays 7 s and whoever goes in gets a green face and green eyes for 4 s (to be seen only: no cough, not slower).
       One in three is silent: no sound, and a huge cloud a second later. The moment comes from the numbers of the match, so every phone has the same one; the runner's phone says where. Numbers mine */
    const CLT=7;let fA=99,fQ=0,fB=0,fC=null,fS=0,ck=null,ckM=0,ckN=-1,spT=null,spS=0,spH=0;
    const funR=()=>{let q=(BS^((round+1)*7717))>>>0;const R=()=>{q=(q+0x6D2B79F5)|0;let v=Math.imul(q^(q>>>15),1|q);v=(v+Math.imul(v^(v>>>7),61|v))^v;return((v^(v>>>14))>>>0)/4294967296};R();fA=8+R()*6;fQ=R()<.34?1:0;if(window.__fun&&window.__fun.fa!=null){fA=window.__fun.fa;fQ=window.__fun.fq||0}fB=0;fC=null;fS=0;ck=null;ckM=0;ckN=-1;spT=null;spS=0;spH=0;for(const e of P)e.gf=e.dz=e.ckd=0};
    const swl=()=>window.FUN&&phase==='play'&&rt>=fA-1.1&&rt<fA+.2;
    const vol=(wx,wh)=>{const u=(wx-camX)/VWW,v=(wh-camH)/VWH;return u>-.1&&u<1.1&&v>-.2&&v<1.1?1:0};
    const setC=(X,h0,z,say)=>{if(fC)return;fC={x:X,h:h0,z,t:rt};if(say&&LV)LV.msg('ft',{r:round,x:Math.round(X),h:Math.round(h0),z})};
    const spU=()=>window.FUN&&round===SPR&&(phase==='play')?rt-SP.at:-9;
    const ckX=u=>ck?(ck.d>0?-150:WW+150)+ck.d*(u-1)*(SUN?820:640):0;
    const fMode=e=>{if(!window.FUN)return null;const u=spU();return e===run&&swl()?(rt<fA-.6||rt>fA?'fat1':'fat2'):SP.k===1&&u>0&&u<6.5?'big':e.sp>0?'hot':e.gf>0?'sick':null};
    const funT=dt=>{if(!window.FUN)return;for(const e of P){e.gf=Math.max(0,(e.gf||0)-dt)}if(phase!=='play')return;
     if(rt>=fA-1.1&&!fS){fS=1;window.SHM&&SHM('fart',run.pi,0.72,()=>[SX(run.x),SY(run.h+38),148*S],SG);if(vol(run.x,run.h))FUN.snd.swell(1)}
     if(rt>=fA&&fS===1){fS=2;if(fQ){if(vol(run.x,run.h))FUN.snd.whistle()}else{SFX.fart(1,run.pi===0?.9:vol(run.x,run.h)?.5:.12);if(run.pi===0)FY.shake(.3)}}
     {const a=fA+(fQ?1:0);if(!fC&&rt>=a&&fS===2&&rt<a+2){if(auth(run))setC(run.x-run.face*22,run.h+30,fQ?150:98,1);else if(rt>a+.7)setC(run.x,run.h+30,fQ?150:98)}}
     if(fC){const u=rt-fC.t;if(u<CLT-.6)for(const e of P)if((e!==run||u>2.5)&&Math.abs(e.x-fC.x)<fC.z*.85&&Math.abs(e.h+28-fC.h)<fC.z*.55){if(!(e.gf>0)&&e.pi===0)SFX.bubble&&SFX.bubble(.4);if(!(e.gf>0))window.SHM&&SHM('stink',e.pi,0.5,()=>[SX(e.x),SY(e.h+38),125*S],SG);e.gf=4}}
     for(const e of P)e.dz=Math.max(0,(e.dz||0)-dt);
     const u=spU();if(u<0)return;
     if(SP.k===0){/* a giant chicken runs along the floor where the runner is now, a second after the warning; whoever stands in its way is thrown up */if(ckM<2&&auth(run)&&(ckM<1||u>.4)){if(!ck)ck={l:lv(run),d:run.x>WW/2?1:-1};ckM++;if(LV)LV.msg('ck',{r:round,...ck})}
      if(ck&&!spS){spS=1;FUN.snd.cluck()}if(ck&&u>1){const X=ckX(u);if(X>-160&&X<WW+160){const n=Math.floor(u*12/Math.PI);if(n!==ckN){ckN=n;if(vol(X,ck.l*FH)){FUN.snd.stomp();FY.shake(.25)}if(n%5===0&&vol(X,ck.l*FH))FUN.snd.cluck()}
       for(const e of P)if(!e.ckd&&Math.abs(e.x-X)<62&&e.h>ck.l*FH-12&&e.h<ck.l*FH+170){e.ckd=1;window.SHM&&SHM('hen',e.pi,0.12,()=>[SX(e.x),SY(e.h+48),260*S],SG);FY.burst&&FY.burst(SX(e.x),SY(e.h+30),{n:12,c:['#fff','#f2ecfa','#ffb21f'],sp:200});if(auth(e)){e.on=null;e.vh=JV*1.1;e.vx=ck.d*260}if(e.pi===0)SFX.hop&&SFX.hop(1)}}}}
     else if(SP.k===1){if(!spS){spS=1;window.SHM&&SHM('bighead',0,1.3,()=>[SX(P[0].x),SY(P[0].h+48),150*S],SG);SFX.pop&&SFX.pop();SFX.bubble&&SFX.bubble(.4)}if(u>6.5&&spS===1){spS=2;SFX.pop&&SFX.pop()}}
     else if(SP.k===2){/* the longest escape so far gets the shoe: slow for .9 s */if(spT==null){let b=0,bg=9;spT=-1;for(let i=0;i<4;i++){const v=tm[i];if(v!=null&&(v>b||v===b&&gs(i)<bg)){b=v;bg=gs(i);spT=i}}}if(spT<0)return;
      if(!spS){spS=1;FUN.snd.grumble()}if(u>FUN.THROW&&spS===1){spS=2;SFX.whoosh&&SFX.whoosh()}if(u>FUN.HIT&&!spH){spH=1;const e=P[spT];e.dz=.9;window.SHM&&SHM('shoe',e.pi,0.1,()=>[SX(e.x),SY(e.h+42),165*S],SG);if(vol(e.x,e.h))FUN.snd.bonk();if(e.pi===0)FY.shake&&FY.shake(.4)}}};
    const funBack=(Q,dt)=>{if(!window.FUN||SP.k!==0||!ck)return;const u=spU();if(u<0)return;const y=SY(ck.l*FH);if(u<1){/* where it comes from */if(Math.floor(u*8)%2===0)FUN.put(Q,x,'ckbody',ck.d>0?46*S:W-46*S,Math.max(80*S,Math.min(H-30*S,y-10*S)),.2*S*ck.d,.2*S,0);return}const X=SX(ckX(u));if(X>-200*S-EDL&&X<W+200*S+EDR){FUN.chicken(Q,x,X,y,.7*S,u*12,ck.d,Q?.3:0);if(Q&&Math.random()<dt*10)Q.add({k:'puff',x:X,y:y-Q.rn(40,150)*S,vx:-ck.d*50*S,vy:Q.rn(-20,40)*S,s:6*S,s1:8*S,d:1,c:0xffffff,a:.9,r:Math.random()*6,vr:3})}};
    const funFront=(Q,dt)=>{if(!window.FUN)return;if(fC&&phase!=='intro'&&phase!=='cd'){const X=SX(fC.x),y=SY(fC.h);if(X>-220*S-EDL&&X<W+220*S+EDR&&y>-160*S&&y<H+160*S)FUN.cloud(Q,x,X,y,fC.z*S,rt-fC.t,CLT,1,.55)}
     for(const e of P)if(e.dz>0)FUN.dizzy(Q,x,SX(e.x),SY(e.h)-70*S,S,T);
     if(SP.k===2&&spT>=0&&spT!=null){const u=spU();if(u>0){const e=P[spT];FUN.old(Q,x,W,H,S,u,Math.max(-50*S,Math.min(W+50*S,SX(e.x))),Math.max(-50*S,Math.min(H+50*S,SY(e.h+40))))}}};
    if(window.FUN&&SP.k===2)FUN.warm();
    /* after the end: everyone in the air comes down to the floor below (game-src/dancefloor) */
    const gAt=(X,h)=>{for(let i=Math.min(NF-1,Math.floor((h+2)/FH));i>0;i--)if(segAt(i,X))return i*FH;return 0},land=dt=>{if(window.DNC)DNC.fl={S,x:P[0].x,h:P[0].h,at:gAt};for(const e of P){if(e.on){dnEdge(e,dt,gAt);continue}if(dnLand(e,dt,gAt,null,G)){e.vh=0;e.on=segAt(Math.round(e.h/FH),e.x)||F[0][0];e.sq=.15;e.stun=0}else e.vh=-60}for(const e of P)e.sq=Math.max(0,e.sq-dt)};
    const finish=()=>{if(ended)return;ended=true;phase='done';c.stop();
     try{if(__K.M&&(!LV||LV.host)){const M=__K.M;M.pre=M.pre||[];for(let i=1;i<4;i++)if(!LV||!LV.real(i))M.pre[i]={t:tm[i]||0}}}catch(e){}
     const me=tm[0]||0;c.won=me>0&&me>=Math.max(...tm.map(v=>v||0));c.info(me>=RT?`שרדת ${RT} שניות מלאות!`:'זמן הבריחה שלך: '+sec(me));
     c.after(1200,()=>{off();c.done({t:me})})};
    window.__tag={P,F,keys,SP,SPR,ban,get fC(){return fC},get ck(){return ck},get spT(){return spT},get fA(){return fA},get T(){return T},get shield(){return shield},get run(){return run},get phase(){return phase},get round(){return round},tm,order,get rt(){return rt}};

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
     A.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;/* CAPTSTICK: a new finger always takes the stick */e.preventDefault();const r=A.getBoundingClientRect();try{A.setPointerCapture(e.pointerId)}catch(_){}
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
    const step=(e,k,dt)=>{const ground=e.on!==null,bot=e.pi!==0||window.__tagAuto,mx=MAXV*(e.sp>0?1.45:1)*(e.dz>0?.5:1)*(e.gl>0?.45:1)*(bot?botK(e):1),acc=ground?1700:1000;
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
     if(e.on){const L0=Math.round(e.h/FH),pd=Math.abs(e.h-L0*FH)<2?pads.find(p=>p.lv===L0&&Math.abs(p.x-e.x)<20):null;if(pd){e.on=null;e.vh=PADV;pd.b=.3;if(e.pi===0){SFX.hop&&SFX.hop(1);FY.ring&&FY.ring(SX(e.x),SY(e.h),{r:46,c:'#22e06b'})}}}
     if(!e.on){const h0=e.h;e.vh-=G*dt;e.h+=e.vh*dt;
      if(e.vh<=0){for(let i=Math.min(NF-1,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=e.h-1;i--){if(i*FH>h0+.01||i*FH<e.h)continue;const q=segAt(i,e.x);if(!q)continue;
        e.h=i*FH;e.vh=0;e.on=q;e.sq=.15;
        const pd=pads.find(p=>p.lv===i&&Math.abs(p.x-e.x)<26);if(pd){e.on=null;e.vh=PADV;pd.b=.3;if(e.pi===0){SFX.hop&&SFX.hop(1);FY.ring&&FY.ring(SX(e.x),SY(e.h),{r:46,c:'#22e06b'})}}
        else if(e.pi===0)SFX.click&&SFX.click();
        break}}
      if(e.h<0){e.h=0;e.vh=0;e.on=F[0][0]}}
     /* glue + bananas (sun) */
     if(SUN){e.gl=Math.max(0,e.gl-dt);e.sp=Math.max(0,e.sp-dt);if(e.on)for(const g of glue)if(g.lv===lv(e)&&Math.abs(g.x-e.x)<g.w/2){if(e.gl<=0)window.SHM&&SHM('glue',e.pi,0.2,()=>e.gl>0&&[SX(e.x),SY(e.h+38),120*S,e.face,0],SG);if(e.gl<=0&&e.pi===0)SFX.click&&SFX.click();e.gl=.6}
      for(const b of ban)if(b.on&&Math.abs(b.x-e.x)<20&&Math.abs(b.lv*FH+14-(e.h+20))<34){b.on=0;b.rt=6;e.sp=4;if(LV)LV.msg('bn',{r:round,i:ban.indexOf(b)});if(e.pi===0){SFX.chomp&&SFX.chomp();window.FUN&&FUN.snd.hot()}}}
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
      if(kind==='mv'){x.fillStyle='#fff';x.font=`700 ${10*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillText('◀ ▶',x0+w/2,y+11*S)}}
     x.globalAlpha=1};
    /* ---------- the same game drawn by the graphics card (games/gfx.js); the arrow, the small map and the round titles stay on the 2D canvas ---------- */
    const NZ=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}`;
    /* uA: scroll x, height 0..1 (forest floor to tree tops), sun version, screen height in the same measure */
    const SKYP=NZ+`void main(){vec2 p=vT;float ar=uR.z/uR.w;vec2 q=vec2(p.x*ar,p.y);float k=clamp(uA.y+(.5-p.y)*uA.w,0.,1.);
vec3 lo=mix(vec3(.10,.33,.30),vec3(.36,.17,.20),uA.z),mi=mix(vec3(.42,.78,.66),vec3(.98,.62,.36),uA.z),hi=mix(vec3(.36,.74,.97),vec3(.96,.72,.52),uA.z);vec3 c=mix(lo,mi,smoothstep(0.,.45,k));c=mix(c,hi,smoothstep(.45,1.,k));
vec2 s=vec2(ar*.7,.16-(1.-uA.y)*.5);float d=length(q-s);vec3 sc=mix(vec3(1.,.97,.76),vec3(1.,.80,.46),uA.z);c+=sc*(exp(-d*2.6)*.34+exp(-d*12.)*.3);c=mix(c,vec3(1.,.98,.88),smoothstep(.066,.056,d));
float f=fb(vec2(q.x*1.6+uA.x*.3+uTm*.012,q.y*2.8-uA.y*3.)+fb(q*1.7+uA.x*.3)*.4);c=mix(c,mix(vec3(1.),vec3(1.,.88,.78),uA.z),smoothstep(.5,.75,f)*.65*smoothstep(.4,.85,k));
float m=fb(vec2(q.x*1.3+uTm*.03+uA.x,q.y*4.));c=mix(c,mi*1.06,smoothstep(.45,.8,m)*.3*(1.-k));o=vec4(clamp(c,0.,1.),1.);}`;
    if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:SKYP},amb:[.48,.48,.48]});if(SG)SG.me=()=>phase==='play'&&[SX(P[0].x),SY(P[0].h+38),125*S,P[0].face,0];
    if(SG)FY.burst=(px,py,q={})=>{if(!SG.ok)return FX.burst(px,py,q);SG.bk=['star','chunk'];SG.bc=[0xffd23f,0xffffff,0xff8a1f];SG.fx.burst(px,py,q);SG.ring(px,py,120*S,0xffe27a,.5,1);SG.ring(px,py,190*S,0xffffff,.7,.6);SG.sparks(px,py,22,0xffd23f,520*S,null,1,4);SG.flash(px,py,280*S,0xffd070,1,.5)};
    const bake=(key,w,h,px,py,fn,ttl,rz=1)=>SG.pic(key,w*S,h*S,px*S,py*S,SG.D*rz,g=>{const sv=x;x=g;try{g.scale(S,S);fn(g)}finally{x=sv}},ttl);
    const hs=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
    const ball=(g,X,Y,r,c0,c1)=>{const q=g.createRadialGradient(X-r*.35,Y-r*.45,r*.1,X,Y,r);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.beginPath();g.arc(X,Y,r,0,7);g.fill()};
    /* far jungle: two painted sheets that repeat both ways */
    const TWW=880,TWH=640,gFar=(k,rs)=>{const c=GFX.cvs(TWW*rs,TWH*rs),g=c.getContext('2d'),q=GFX.seeded(k*19+7);g.setTransform(c.width/TWW,0,0,c.height/TWH,0,0);const all=fn=>{for(const a of[-TWW,0,TWW])for(const b of[-TWH,0,TWH]){g.save();g.translate(a,b);fn();g.restore()}};
     const P=SUN?(k?['#a05a4a','#7c3f42','#e8a05e','#b05c48']:['#e8a878','#d48e6a','#f8c890','#dc9a70']):(k?['#4a8a72','#2c6456','#79cc8a','#3a8a64']:['#93cfb4','#7abfa4','#b6e6c4','#86c8a8']);
     const n=k?4:6;for(let i=0;i<n;i++){const X=(i+.2+q()*.6)*TWW/n,w=k?17+q()*9:9+q()*6,bend=(q()-.5)*20,cl=[];for(let j=0;j<(k?7:6);j++)cl.push([q()*TWH,q()<.5?-1:1,26+q()*40,q()]);
      all(()=>{const z=g.createLinearGradient(X-w,0,X+w,0);z.addColorStop(0,P[0]);z.addColorStop(1,P[1]);g.fillStyle=z;g.beginPath();g.moveTo(X-w,0);for(let y=0;y<=TWH;y+=40)g.lineTo(X-w+Math.sin(y/TWH*6.283)*bend+Math.sin(y/TWH*18.85)*2,y);for(let y=TWH;y>=0;y-=40)g.lineTo(X+w+Math.sin(y/TWH*6.283)*bend-Math.sin(y/TWH*12.57)*2,y);g.fill()});
      for(const[y,s,L,h]of cl)all(()=>{const bx=X+Math.sin(y/TWH*6.283)*bend;g.strokeStyle=P[1];g.lineWidth=k?6:4;g.lineCap='round';g.beginPath();g.moveTo(bx,y+20);g.quadraticCurveTo(bx+s*L*.5,y+16,bx+s*L,y);g.stroke();for(let u=0;u<9;u++){const a=u*.7+h*9,R=(k?17:13)*(1-.02*u);ball(g,bx+s*L+Math.cos(a)*30,y-6+Math.sin(a)*12,R,P[2],P[3])}})}
     /* hanging lianas */
     for(let i=0;i<(k?9:6);i++){const X=q()*TWW,Y=q()*TWH,L=90+q()*160;all(()=>{g.strokeStyle=P[3];g.lineWidth=k?2.6:1.8;g.beginPath();g.moveTo(X,Y);g.bezierCurveTo(X+10,Y+L*.4,X-8,Y+L*.7,X+4,Y+L);g.stroke();g.fillStyle=P[2];for(let u=16;u<L;u+=16){g.beginPath();g.ellipse(X+(u%32?6:-5),Y+u,6,3,u%32?.5:-.5,0,7);g.fill()}})}return c};
    /* the planks: two ends and repeating middles (three kinds of wood), 96 units each */
    const PLW=96,gWood=(i,l,r,X0)=>{const pal=[['#c98d52','#8a5730'],['#b97e48','#7c4c2a'],['#d39a5e','#935f36']][i%3],w=PLW,q=GFX.seeded(i*37+X0+3);x.save();x.beginPath();x.roundRect(l?0:-9,-3,(r?w:w+9)-(l?0:-9),19,6);x.clip();const g=x.createLinearGradient(0,-2,0,16);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[1]);x.fillStyle=g;x.fillRect(-9,-3,w+18,20);
     for(let k=0;k<5;k++){const y=3+k*2.6+q();x.strokeStyle=k%2?'#4a2a1455':'#ffe0a838';x.lineWidth=1;x.beginPath();x.moveTo(-9,y);x.bezierCurveTo(w*.3,y+q()*3-1.5,w*.6,y+q()*3-1.5,w+9,y);x.stroke()}const kx=16+q()*60;x.strokeStyle='#5a341a90';x.lineWidth=1.2;for(const u of[4.4,2.4]){x.beginPath();x.ellipse(kx,8.4,u*1.5,u*.75,0,0,7);x.stroke()}x.fillStyle='#2a140880';x.fillRect(-9,13,w+18,4);x.strokeStyle='#4a2a14';x.lineWidth=1.6;for(const X of[31,65]){x.beginPath();x.moveTo(X,0);x.lineTo(X+1,16);x.stroke();x.fillStyle='#e8d0a8';for(const Y of[5,11]){x.beginPath();x.arc(X-4,Y,1,0,7);x.fill()}}
     x.restore();x.strokeStyle='#3a1f0e';x.lineWidth=1.8;x.beginPath();if(l&&r)x.roundRect(0,-3,w,19,6);else if(l){x.moveTo(w+9,16);x.lineTo(6,16);x.quadraticCurveTo(0,16,0,10);x.lineTo(0,3)}else if(r){x.moveTo(-9,16);x.lineTo(w-6,16);x.quadraticCurveTo(w,16,w,10);x.lineTo(w,3)}else{x.moveTo(-9,16);x.lineTo(w+9,16)}x.stroke();
     /* moss on top */
     const a=l?-3:-9,b=r?w+3:w+9,M=SUN?['#4f7a1e','#9cc232','#e8f07a']:['#23742c','#4cb944','#b4f07a'];for(const[o,y1,wa]of[[0,5,7],[1,2.4,4]]){x.fillStyle=M[o];x.beginPath();x.moveTo(a,-3);x.quadraticCurveTo((a+b)/2,-5,b,-3);for(let X=b;X>=a;X-=6)x.lineTo(X,y1+hs(((X+960)%96|0)*3+o*7)*wa);x.fill()}x.strokeStyle=M[2];x.lineWidth=1.6;x.beginPath();x.moveTo(a,-3.4);x.lineTo(b,-3.4);x.stroke();x.lineCap='round';for(let X=4;X<w-2;X+=8){const h=hs(X+X0);if(h<.35)continue;x.strokeStyle=M[h<.7?1:2];x.lineWidth=1.4;x.beginPath();x.moveTo(X,-3);x.quadraticCurveTo(X,-7,X+(h-.6)*12,-8-h*5);x.stroke()}
     if(X0===1){x.fillStyle='#fff';x.strokeStyle='#00000030';for(const[u,c]of[[48,'#ff5a5a'],[55,'#ffb03a']]){x.fillStyle='#f6ead0';x.fillRect(u-1.4,-9,2.8,6);x.fillStyle=c;x.beginPath();x.ellipse(u,-9,5,4.4,0,Math.PI,0);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(u-1.6,-11,1,0,7);x.arc(u+2,-10.4,.8,0,7);x.fill()}}
     if(X0===2){for(const[u,c]of[[20,'#ff8ad0'],[74,'#fff']]){x.strokeStyle=M[0];x.lineWidth=1.4;x.beginPath();x.moveTo(u,-3);x.lineTo(u+1,-10);x.stroke();x.fillStyle=c;for(let k=0;k<5;k++){x.beginPath();x.arc(u+1+Math.cos(k*1.257)*2.8,-12+Math.sin(k*1.257)*2.8,2,0,7);x.fill()}x.fillStyle='#ffd23f';x.beginPath();x.arc(u+1,-12,1.6,0,7);x.fill()}}};
    let gCx=null,gCh=0,gLp='',gRn=null;const gVn=new Map(),gAir={},gTr={};
    const gDraw=dt0=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,L1=.75;if(gCx!=null)Q.shift((gCx-camX)*S,(camH-gCh)*S);gCx=camX;gCh=camH;Q.world(1,0,0);const tall=NF*FH,hk=Math.max(0,Math.min(1,(camH+VWH/2)/tall)),am=.45+.05*hk;Q.amb=SUN?[am+.02,am-.015,am-.03]:[am-.02,am+.01,am];
     Q.back('sky',{uA:[camX*.0009,hk,SUN?1:0,VWH/tall*.8]},.5,2);
     for(let k=0;k<2;k++){const pf=k?.5:.26,rs=Math.min(1.5,S*Q.D*(k?.75:.55)),t2=Q.big('far'+k,rs.toFixed(2),()=>gFar(k,rs)),w=TWW*S,h=TWH*S,ox=(((camX*pf)%TWW)+TWW)%TWW*S,oy=(((camH*pf)%TWH)+TWH)%TWH*S;for(let u=-ox;u<W;u+=w)for(let v=H-h+oy;v>-h;v-=h)Q.picture(t2,u,v,w+.6,h+.6,0,k?.95:.85);for(let u=-ox;u<W;u+=w){if(H+oy-h+h<H+h&&oy>0)Q.picture(t2,u,H+oy,w+.6,h+.6,0,k?.95:.85)}
      Q.grad(0,0,W,H,SUN?0xffd9b0:0xc4f2e0,SUN?0xf0a888:0x8fd0be,k?.36:.14)}
     for(let i=0;i<4;i++)Q.spr('ray',W*(.95-i*.24)-((camX*.12)%60),H*.36,W*.15,H*1.5,.36+i*.05+Math.sin(TT*.2+i)*.03,SUN?0xffc070:0xf4ffc0,.10*(.4+.6*hk),1);
     Q.parts(2);
     const i0=Math.max(0,Math.floor(camH/FH)-1),i1=Math.min(NF-1,Math.ceil((camH+VWH)/FH)+1);
     /* the two great trees at the sides */
     const bark=bake('bark',64,220,0,0,()=>{const q=GFX.seeded(9),g=x.createLinearGradient(0,0,64,0);g.addColorStop(0,'#5a3418');g.addColorStop(.7,'#8a5a32');g.addColorStop(1,'#a8743f');x.fillStyle=g;x.fillRect(0,0,64,220);for(let i=0;i<11;i++){const X=3+i*5.6;x.strokeStyle=i%2?'#3a1f0e80':'#d8a86a40';x.lineWidth=1.6+q()*1.6;x.beginPath();for(let y=0;y<=220;y+=10)x.lineTo(X+Math.sin(y/220*12.566+i)*2.4,y);x.stroke()}for(const[X,Y]of[[24,60],[44,160]]){x.strokeStyle='#3a1f0ea0';x.lineWidth=1.6;for(const r of[8,5,2.4]){x.beginPath();x.ellipse(X,Y,r*.8,r*1.3,0,0,7);x.stroke()}}x.fillStyle='#3a1f0e';x.fillRect(62,0,2,220)});
     for(let y=Math.floor(Math.max(camH,-40)/220)*220;y<camH+VWH+220;y+=220){if(SX(WALL)>0)Q.put(bark,SX(WALL)-64*S,SY(y+220),1,1.003,0,1,L1);if(SX(WW-WALL)<W)Q.put(bark,SX(WW-WALL)+64*S,SY(y+220),-1,1.003,0,1,L1)}
     if(SX(WALL)-60*S>0)Q.spr('px',(SX(WALL)-62*S)/2,H/2,SX(WALL)-62*S,H,0,0x3a2010,1,0,L1);if(SX(WW-WALL)+60*S<W){const u=SX(WW-WALL)+62*S;Q.spr('px',(u+W)/2,H/2,W-u,H,0,0x3a2010,1,0,L1)}
     const tuft=bake('tuft',56,40,4,20,()=>{for(let i=0;i<8;i++){const a=-1.3+i*.37;x.save();x.rotate(a);const g=x.createLinearGradient(0,0,46,0);g.addColorStop(0,SUN?'#5a7a20':'#1f6a35');g.addColorStop(1,SUN?'#c8d050':'#6fd05a');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(20,-8,46-Math.abs(i-4)*3,0);x.quadraticCurveTo(20,6,0,0);x.fill();x.restore()}});
     for(let i=i0;i<=i1;i++){const o=(i*53)%70-20,sw=Math.sin(TT*1.2+i)*.04;Q.put(tuft,SX(WALL)-4*S,SY(i*FH+40+o),.9,.9,sw,1,L1);Q.put(tuft,SX(WW-WALL)+4*S,SY(i*FH+70-o),-.9,.9,-sw,1,L1)}
     /* forest floor */
     if(SY(0)<H+20){const y=SY(0);Q.grad(SX(WALL),y,(WW-2*WALL)*S,Math.max(0,H-y)+60*S,0x6b4526,0x2a180c,1,0,L1);const gr=k=>bake('gnd'+k,122,64,1,14,()=>{const q=GFX.seeded(k*7+3);for(let i=0;i<7;i++){const X=q()*110,Y=16+q()*30,r=3+q()*6;x.fillStyle=q()<.5?'#a5835c':'#4e3018';x.beginPath();x.ellipse(X+4,Y,r*1.3,r*.8,q(),0,7);x.fill()}const M=SUN?['#4f7a1e','#9cc232','#e8f07a']:['#23742c','#4cb944','#b4f07a'];for(const[o,y1,wa]of[[0,8,9],[1,4,6]]){x.fillStyle=M[o];x.beginPath();x.moveTo(-1,-3);x.lineTo(121,-3);for(let X=121;X>=-1;X-=5)x.lineTo(X,y1+hs((X%120)*3+o)*wa);x.fill()}x.fillStyle=M[2];x.fillRect(-1,-4,122,1.8);x.lineCap='round';for(let X=3;X<118;X+=6){const h=hs(X+k*11);x.strokeStyle=M[h<.6?1:2];x.lineWidth=1.6;x.beginPath();x.moveTo(X,-3);x.quadraticCurveTo(X,-8,X+(h-.5)*10,-8-h*5);x.stroke()}});for(let X=WALL,k=0;X<WW-WALL;X+=120,k++){const u=SX(X);if(u<-130*S-EDL||u>W+EDR)continue;Q.put(gr(k%3),u,y,1,1,0,1,L1)}}
     /* planks */
     const vine=k=>bake('vine'+k,26,74,13,2,()=>{const L=34+k*13;x.lineCap='round';x.strokeStyle=SUN?'#6a8a2a':'#2f8a3a';x.lineWidth=2.2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(5,L*.5,0,L);x.stroke();for(let u=8;u<=L;u+=8){x.fillStyle=u%16?(SUN?'#b8cc4a':'#6fd05a'):(SUN?'#7a9a30':'#3aa24a');x.beginPath();x.ellipse((u%16?5:-3)+2,u,5,2.7,u%16?.5:-.5,0,7);x.fill()}if(k===2){x.fillStyle='#ff8ad0';for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.257)*3.2,L+Math.sin(i*1.257)*3.2,2.4,0,7);x.fill()}x.fillStyle='#ffe27a';x.beginPath();x.arc(0,L,2,0,7);x.fill()}});
     for(let i=Math.max(1,i0);i<=i1;i++){const y=SY(i*FH);for(const q of F[i]){const o=segX(q),a=vanA(q),X0=SX(q.x0+o),w=(q.x1-q.x0),X1=X0+w*S;if(X1<-20-EDL||X0>W+20+EDR)continue;
       if(q.van){const on=a>0,was=gVn.get(q);if(was!==undefined&&was!==on)for(let k=0;k<16;k++)Q.add({k:k%3?'px':'star',x:X0+Math.random()*w*S,y:y+Q.rn(0,12)*S,vx:Q.rn(-40,40),vy:on?Q.rn(-70,-10):Q.rn(20,110),s:Q.rn(3,7)*S,s1:1,d:Q.rn(.4,.8),c:k%2?0x9af4ff:0xffffff,a:1,add:1,r:Math.random()*6,vr:4});gVn.set(q,on);if(!on){Q.spr('beam',(X0+X1)/2,y+6*S,w*S,12*S,0,0x5ad8ff,.16,1);for(const u of[X0,X1])Q.spr('px',u,y+6*S,2*S,12*S,0,0x8fe8ff,.5);continue}
        Q.spr('glow',(X0+X1)/2,y+6*S,w*1.35*S,70*S,0,0x4ad8ff,.5*a,1);Q.light((X0+X1)/2,y,w*.6*S,0x6ae0ff,.25*a);Q.put(bake('ice',152,30,1,3,()=>{const g=x.createLinearGradient(0,-1,0,16);g.addColorStop(0,'#f2fdff');g.addColorStop(.35,'#9aebff');g.addColorStop(1,'#2a9ed0');x.fillStyle=g;x.strokeStyle='#0f5a80';x.lineWidth=1.8;x.lineJoin='round';x.beginPath();x.moveTo(3,-1);x.lineTo(147,-1);x.lineTo(150,6);x.lineTo(140,13);x.lineTo(130,11);x.lineTo(120,20);x.lineTo(110,12);x.lineTo(84,14);x.lineTo(74,22);x.lineTo(64,13);x.lineTo(40,12);x.lineTo(30,19);x.lineTo(20,11);x.lineTo(9,13);x.lineTo(0,6);x.closePath();x.fill();x.stroke();x.fillStyle='#ffffffc0';x.fillRect(5,1,140,2.2);x.fillStyle='#ffffff50';for(let k=0;k<7;k++){x.beginPath();x.moveTo(8+k*20,4);x.lineTo(18+k*20,4);x.lineTo(12+k*20,11);x.fill()}}),X0,y,w/150,1,0,a);continue}
       /* soft shade under the wood */
       Q.grad(X0+3*S,y+15*S,w*S-6*S,17*S,0x06140c,0x06140c,.0);Q.spr('beam',(X0+X1)/2,y+20*S,w*S-8*S,22*S,0,0x05120c,.42);
       if(q.mv){const cx=(X0+X1)/2;for(const u of[X0+8*S,X1-8*S])Q.line(u,y+2*S,u,y-(FH-14)*S,2*S,0x8a6a3a,.55);Q.spr('glow',cx,y+6*S,w*1.5*S,60*S,0,0xffb84a,.35,1);Q.put(bake('mvp',104,26,2,5,()=>{const g=x.createLinearGradient(0,-3,0,16);g.addColorStop(0,'#ffd08a');g.addColorStop(.4,'#e09a48');g.addColorStop(1,'#8a4f1e');x.fillStyle=g;x.strokeStyle='#3a1f0e';x.lineWidth=2;x.beginPath();x.roundRect(0,-2,100,17,5);x.fill();x.stroke();x.fillStyle='#fff3c870';x.fillRect(5,0,90,2);x.fillStyle='#8f97ab';x.strokeStyle='#232838';for(const u of[9,91]){x.beginPath();x.arc(u,6.5,4.4,0,7);x.fill();x.stroke()}}),X0,y,w/100,1,0,1,L1);const dir=Math.cos(T*q.mv.sp+q.mv.ph)>0?1:-1;for(let k=-1;k<2;k++)Q.spr('chev',cx+(k*17+dir*((TT*20)%17-8))*S,y+6.5*S,10*S,8*S,-dir*1.571,0xffffff,.9);continue}
       const sd=Math.round(q.x0),n=Math.max(1,Math.round(w/PLW)),z=w/n/PLW;for(let vx=q.x0+30+((i*37)%50);vx<q.x1-20;vx+=95+((vx*13)%60)){const u=SX(vx);if(u<-20-EDL||u>W+20+EDR)continue;Q.put(vine((Math.floor(vx)+i)%3),u,y+13*S,1,1,Math.sin(TT*1.5+vx)*.09,1,L1)}
       for(let k=0;k<n;k++){const u=X0+k*w/n*S;if(u>W||u+PLW*z*S<0)continue;const l=k===0,r=k===n-1,v=(sd+k*5+i)%3,dc=l||r?0:(sd+k*3+i)%5;const key=(l?'l':'')+(r?'r':'')+v+(dc<3?dc:0);Q.put(bake('pl'+key,PLW+(l?4:0)+(r?4:0),42,l?4:0,24,()=>gWood(v,l,r,dc<3?dc:0)),u,y,z*1.002,1,0,1,L1)}}
      if(i%2===0)Q.label(i,SX(WALL)+12*S,y-12*S,Math.round(13*S),'#ffffff',3,1,.75)}
     /* jump pads */
     for(const p of pads){p.b=Math.max(0,p.b-dt0);if(p.lv<i0||p.lv>i1)continue;const px=SX(p.x),py=SY(p.lv*FH);if(px<-60-EDL||px>W+60+EDR)continue;const ex=p.b>0?10:Math.sin(TT*5+p.x)*.8,h=14+ex;Q.light(px,py-14*S,70*S,0x40ff90,.4);Q.spr('glow',px,py-16*S,104*S,86*S,0,0x40ff90,.6,1);Q.spr('ray',px,py-46*S,52*S,82*S,Math.PI,0x60ffa0,.55,1);
      Q.put(bake('pb',44,10,22,8,()=>{x.fillStyle='#39415a';x.strokeStyle='#0c0f17';x.lineWidth=1.6;x.beginPath();x.roundRect(-19,-4,38,5,2);x.fill();x.stroke()}),px,py-2*S,1,1,0,1,L1);for(const o of[-9,9])Q.put(bake('sp',14,16,7,15,()=>{for(const[w,c]of[[4,'#11141c'],[2,'#f0f4fc']]){x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.beginPath();x.moveTo(-4.4,0);for(let k=1;k<=4;k++)x.lineTo(k%2?4.4:-4.4,-13*k/4);x.stroke()}}),px+o*S,py-5*S,1,(h-5)/13,0,1,L1);
      Q.put(bake('pt',44,14,22,11,()=>{const g=x.createLinearGradient(0,-8,0,1);g.addColorStop(0,'#b4ffd0');g.addColorStop(.4,'#2ae47a');g.addColorStop(1,'#0c8a42');x.fillStyle=g;x.strokeStyle='#07401f';x.lineWidth=1.8;x.beginPath();x.roundRect(-20,-7,40,7,3);x.fill();x.stroke();x.fillStyle='#ffffffc0';x.fillRect(-15,-5.6,30,1.5)}),px,py-(h-3)*S,1,1,0,1,.3);if(p.b>.27)Q.sparks(px,py-16*S,10,0x80ffb0,240*S,-1.57,.5);
      for(let k=0;k<2;k++){const u=(TT*1.1+k/2)%1;Q.spr('chev',px,py-(24+ex+u*26)*S,17*S,11*S,Math.PI,0xe0ffec,Math.sin(u*3.14))}}
     /* glue */
     for(const gl of glue){if(gl.lv<i0||gl.lv>i1)continue;const gx=SX(gl.x),gy=SY(gl.lv*FH);if(gx<-60-EDL||gx>W+60+EDR)continue;Q.spr('glow',gx,gy,110*S,34*S,0,0xffa81a,.45,1);Q.put(bake('glue',76,40,38,12,()=>{const g=x.createLinearGradient(0,-6,0,12);g.addColorStop(0,'#ffe27a');g.addColorStop(.5,'#f4a81c');g.addColorStop(1,'#c07208');x.fillStyle=g;x.strokeStyle='#7a4400';x.lineWidth=1.4;x.beginPath();x.moveTo(-33,-1);x.quadraticCurveTo(-26,-6,-10,-4.6);x.quadraticCurveTo(4,-8,18,-4.4);x.quadraticCurveTo(32,-5,33,0);x.quadraticCurveTo(28,4,22,4);x.quadraticCurveTo(20,20,17,20);x.quadraticCurveTo(14,20,12,5);x.quadraticCurveTo(8,4,6,14);x.quadraticCurveTo(3,16,1,5);x.quadraticCurveTo(-8,4,-11,18);x.quadraticCurveTo(-15,20,-17,4);x.quadraticCurveTo(-30,5,-33,-1);x.fill();x.stroke();x.fillStyle='#ffffffb0';x.beginPath();x.ellipse(-14,-2.4,9,1.4,-.05,0,7);x.ellipse(14,-2,5,1.1,0,0,7);x.fill()}),gx,gy,1,1,0,1,L1);if(Math.random()<dt*1.6)Q.add({k:'bub',x:gx+Q.rn(-24,24)*S,y:gy-2*S,vy:-10*S,s:3*S,s1:10*S,d:.7,c:0xffe08a,a:.9})}
     /* speed bananas (with the same timing as before) */
     for(const b of ban){if(!b.on){b.rt-=dt0;if(b.rt<=0){b.n=(b.n||0)+1;Object.assign(b,banAt(ban.indexOf(b),b.n))}continue}const bx=SX(b.x),by=SY(b.lv*FH)-(20+Math.sin(T*4+b.x)*3)*S;if(bx<-40-EDL||bx>W+40+EDR||by<-40||by>H+40)continue;Q.light(bx,by,80*S,0xff5a2a,.45);Q.spr('glow',bx,by,86*S,86*S,0,0xff5a2a,.75,1);FUN.put(Q,x,'pepper',bx,by,S*.95,S*.95,Math.sin(TT*3+b.x)*.18);if(Math.random()<dt*9)Q.add({k:'fire',ramp:1,x:bx+Q.rn(-8,8)*S,y:by-6*S,vy:-50*S,s:11*S,s1:3*S,d:.45,a:.8,r:Math.random()*6});{const k=(TT*.9+b.x)%1;Q.spr('thin',bx,by,(26+k*30)*S,(26+k*30)*S,0,0xff9a5a,(1-k)*.8,1)}if(Math.random()<dt*7)Q.add({k:'star',x:bx+Q.rn(-16,16)*S,y:by+Q.rn(-14,14)*S,s:2,s1:9*S,d:.5,c:0xfff6c0,a:1,add:1,vr:5})}
     Q.parts(1);
     /* players: chasers first, the runner on top */
     funBack(Q,dt);const lst=[...P].sort((a,b)=>(a.pi===0)-(b.pi===0)||(a===run)-(b===run));if(gRn!==run){gRn=run;for(const k in gTr)gTr[k]=[]}
     for(const e of lst){const px=SX(e.x),py=SY(e.h);const tr=gTr[e.pi]=gTr[e.pi]||[];if(px<-60-EDL||px>W+60+EDR||py<-90||py>H+60){tr.length=0;continue}const isR=e===run,col=isR?0xffd23f:Q.hx(e.col&&e.col.length===7?e.col:'#ffffff');
      /* shadow on the plank below */
      {let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH+.02));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const k=Math.max(.3,1-(e.h-fl*FH)/260);Q.spr('soft',px,SY(fl*FH),42*S*k,10*S*k,0,0x04100a,.6*k);Q.spr('thin',px,SY(fl*FH),38*S,10*S,0,col,isR?.95:.6)}}
      Q.spr('soft',px,py-28*S,64*S,78*S,0,0xffffff,.34);Q.spr('glow',px,py-28*S,(isR?128:92)*S,(isR?128:96)*S,0,col,isR?.5+.1*Math.sin(TT*6):.3,1);if(isR)Q.light(px,py-28*S,110*S,0xffd23f,.4);
      if(e.gl>0){Q.spr('disc',px,py,30*S,8*S,0,0xf4a81c,1);if(Math.random()<dt*14)Q.add({k:'disc',x:px+Q.rn(-10,10)*S,y:py,vy:-30*S,g:200,s:4*S,s1:2,d:.4,c:0xffc84a,a:.9})}
      const mvA=e.on?Math.min(1,Math.abs(e.vx)/120):0,WQ=e.on?Math.round(Math.sin(T*14)*mvA*2)*12:(e.vh>0?24:12),im=window.rotImg&&(rotImg(e.eq,null,e.face>0?90:270,0,1,WQ,1)||rotImg(e.eq,null,e.face>0?90:270,0,1,0,1)),PK=PKS[e.eq.kind]||1,K=.38*S*PK,sq=1-e.sq*1.5,bob=-Math.abs(Math.sin(T*14))*mvA*3*S,pc=Q.monkey(im,e.pi,K);if(!pc){Q.put(bake('mf'+e.pi+isR,64,72,32,64,()=>{x.scale(1/S,1/S);monkey(0,0,1,1,0,false,e.col,false,isR)}),px,py,e.face,1);continue}
      const lean=e.on?Math.max(-1,Math.min(1,e.vx/330))*.07:0,al=e.stun>0?.6:isR||e.pi===0?1:.86;
      if(e.sp>0||(isR&&Math.hypot(e.vx,e.vh)>200)){tr.push([e.x,e.h,TT]);while(tr.length&&TT-tr[0][2]>.22)tr.shift();for(let k=0;k<tr.length;k+=3){const u=(TT-tr[k][2])/.22;Q.put(pc,SX(tr[k][0]),SY(tr[k][1])+2*S,K,K,lean,.24*(1-u),0,.55,e.sp>0?0xff6a3a:col,1)}}else tr.length=0;
      if(e.sp>0){Q.light(px,py-24*S,90*S,0xff5a2a,.6);Q.spr('glow',px,py-40*S,110*S,110*S,0,0xff3a10,.45,1);/* smoke from the ears, fire from the mouth */if(Math.random()<dt*26){const sd=Math.random()<.5?-1:1;Q.add({k:'puff',x:px+sd*8*S,y:py-52*S,vx:sd*70*S,vy:-Q.rn(50,100)*S,dr:2,s:6*S,s1:20*S,d:.55,c:0xffffff,a:.75,r:Math.random()*6})}if(Math.random()<dt*46)Q.add({k:'fire',ramp:1,x:px+e.face*15*S,y:py-31*S,vx:e.face*Q.rn(130,230)*S+e.vx*S*.6,vy:Q.rn(-26,20)*S,s:9*S,s1:20*S,d:.32,a:.95,r:Math.random()*6});if(Math.random()<dt*34)Q.add({k:'streak',x:px-e.face*14*S,y:py-Q.rn(4,56)*S,vx:-e.face*260*S,s:46*S,ar:.07,r:e.face>0?Math.PI:0,d:.24,c:0xffa050,a:.9,add:1})}
      if(e.gf>0&&Math.random()<dt*8)Q.add({k:'puff',x:px+Q.rn(-10,14)*S,y:py-56*S,vy:-34*S,s:5*S,s1:15*S,d:.8,c:0xa8f03a,a:.6,r:Math.random()*6});
      if(isR&&swl()){Q.spr('glow',px,py-34*S,120*S,120*S,0,0xff3a1a,.45,1);if(rt<fA?Math.random()<dt*22:0)Q.add({k:'puff',x:px+Q.rn(-10,10)*S,y:py-54*S,vy:-Q.rn(60,110)*S,dr:2,s:7*S,s1:20*S,d:.5,c:0xffffff,a:.7,r:Math.random()*6});if(rt>=fA&&!fQ&&Math.random()<dt*70)Q.add({k:'puff',x:px-e.face*16*S,y:py-16*S,vx:-e.face*200*S,vy:Q.rn(-30,20)*S,dr:2,s:14*S,s1:44*S,d:.7,c:Math.random()<.5?0x9fd84a:0xc8f07a,a:.8,r:Math.random()*6})}
      Q.xf=e.pi===0&&window.DNC?DNCT(px,py,62*S):null;const dnc=Q.xf,fm=fMode(e),f9=fm&&window.rotImg&&(rotImg(e.eq,null,90,0,1,WQ,1)||rotImg(e.eq,null,90,0,1,0,1)),fL=f9&&FUN.look(f9,e.eq.kind,fm);if(isR||e.pi===0){const gz=fL?(fm==='fat2'?1.3:fm==='fat1'?1.15:1):1;WHO.put(Q,x,fL||im,px,py+bob+2*S,K*(2-sq)*gz*(fL&&e.face<0?-1:1),K*sq*gz,lean,1,wm(e))}if(fL){const gz=fm==='fat2'?1.3:fm==='fat1'?1.15:1,pu=fm[0]==='f'?1+Math.sin(TT*34)*.035:1;FUN.mon(Q,x,fL,px,py+bob+2*S,K*(2-sq)*pu*gz*(e.face<0?-1:1),K*sq*(2-pu)*gz,lean,al,.35)}else Q.put(pc,px,py+bob+2*S,K*(2-sq),K*sq,lean,al,.35,e.stun>0?.3:0);Q.xf=null;
      const air=!e.on;if(gAir[e.pi]&&!air)Q.puffs(px,py-2*S,5,SUN?0xffe8c0:0xe8f4dc,10*S,{a:.45,lit:L1});gAir[e.pi]=air;if(e.on&&Math.abs(e.vx)>180&&Math.random()<dt*7)Q.add({k:'puff',x:px-e.face*8*S,y:py-2*S,vx:-e.face*30*S,vy:-14*S,dr:2,s:6*S,s1:18*S,d:.4,c:0xe8f0d8,a:.38,lit:L1,r:Math.random()*6});
      if(isR&&(shield||inv>0)){const f=inv>0&&Math.sin(T*30)>0;Q.spr('glow',px,py-28*S,104*S,104*S,0,0x5ac8ff,.4,1);Q.spr('bub',px,py-28*S,80*S,80*S,TT*.4,f?0xffffff:0x9fe6ff,inv>0?.5:.7,1)}
      if(isR&&Math.random()<dt*6)Q.add({k:'star',x:px+Q.rn(-16,16)*S,y:py-Q.rn(4,56)*S,s:8*S,s1:2,d:.6,c:0xffe27a,a:.9,add:1,vr:4,vy:-14});
      const up=fm==='big'?26:0;
      if(!isR&&e.pi)Q.label(NAMES[e.pi]||'',px,py-(72+up)*S,Math.round(12*S),e.col,3)}
     funFront(Q,dt);Q.parts();
     for(const f of fx){if(f.life>0&&!f._g){f._g=1;if(f.txt)Q.text(SX(f.x),SY(f.h),f.txt,'#ffd23f',Math.round(20*S),1.1);else if(!f.p&&Math.random()<.5)Q.puffs(SX(f.x),SY(f.h),1,0xf4fbe8,9*S,{a:.4,lit:L1})}f.life-=dt0}
     /* leaves, fireflies, dust in the light */
     {const e=(n,o)=>{if(Math.random()<dt*n*(Q.calm()?.4:1))Q.add(o())};e(2.2,()=>({k:'leaf',l:0,x:Math.random()*W*1.1,y:-8,vx:Q.rn(-40,-6),vy:Q.rn(26,60),s:Q.rn(7,12),d:6,c:(SUN?[0xffb04a,0xe8d04a,0xd86a3a]:[0x7fd05a,0xb8e070,0x4aa84a])[Math.random()*3|0],a:.95,r:Math.random()*6,vr:Q.rn(-2.5,2.5)}));e(5*(1.2-hk),()=>({k:'glow',l:2,x:Math.random()*W,y:Math.random()*H,vx:Q.rn(-14,14),vy:Q.rn(-14,8),s:13*S,d:2.6,fade:1,c:SUN?0xffd070:0xe0ff80,a:.9,add:1}))}
     Q.texts()});
    /* ---------- the new look: monkeys and scenery are ready pictures of models (game-src/ailook/kit: w/poses/tag.js, w/props/tag.js, tools/props-tag.js, tools/far-tag.js) ---------- */
    const NL=!!window.MK&&!!window.TGN&&TGN(SUN),BX={"m0":[0,-2.6,4.8,0.9],"m1":[0,-2.6,4.8,0.9],"m2":[0,-2.6,4.8,0.9],"el":[-1.3,-2.6,4.8,0.9],"er":[0,-2.6,6.1,0.9],"base":[-1.5,-0.35,1.5,0.55],"spring":[-0.5,-0.95,0.5,0.1],"top":[-1.5,-0.4,1.5,0.75],"glue":[-2.1,-1.5,2.1,0.6],"pepper":[-0.95,-1.15,0.95,1.15],"wall":[-4,-11,1.6,0],"gnd0":[0,-3,6,1.3],"gnd1":[0,-3,6,1.3],"hang0":[-1.2,-4,1.2,0.2],"hang1":[-1,-3.4,1,0.2],"lift":[-0.4,-1.5,5.4,5.2],"gem":[-0.3,-2.4,7.8,0.4]};
    const FW=1100,FHH=780,MW=1200,MHH=950,ND=15;/* game units for one unit of a model */
    /* the marks are part of the picture, made once: own = a soft light in the player's colour, the runner = gold line, both when I run */
    const nOut=(im,L)=>{const w=im.width,h=im.height,a=GFX.cvs(w,h),b=a.getContext('2d'),c=GFX.cvs(w,h),q=c.getContext('2d');for(const[r,col]of L){b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);b.drawImage(im,0,0);b.globalCompositeOperation='source-in';b.fillStyle=col;b.fillRect(0,0,w,h);for(let i=0;i<24;i++){const u=i/24*6.2832;q.drawImage(a,Math.cos(u)*r,Math.sin(u)*r)}}q.drawImage(im,0,0);a.width=a.height=0;return c};
    const nMark=(im,px,cols,rows)=>{const w=im.width,h=im.height,cw=w/cols,ch=h/rows,c=GFX.cvs(w,h),z=c.getContext('2d'),n=parseInt(CL[0].slice(1),16),li=q=>'rgb('+[16,8,0].map(k=>Math.round((n>>k&255)+(255-(n>>k&255))*q)).join()+')';for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const X=Math.round(i*cw),Y=Math.round(j*ch),W2=Math.round((i+1)*cw)-X,H2=Math.round((j+1)*ch)-Y;z.save();z.beginPath();z.rect(X,Y,W2,H2);z.clip();/* the picture itself stands outside, only its light falls into the cell */z.shadowOffsetX=w*2;for(const[r,q,m]of[[6.5,.12,3],[1.8,.55,2]]){z.shadowBlur=px*r;z.shadowColor=li(q);for(let k=0;k<m;k++)z.drawImage(im,X,Y,W2,H2,X-w*2,Y,W2,H2)}z.restore()}z.drawImage(im,0,0);return c};
    const nPx=()=>S*SG.D,nT=(o,k)=>o[k]&&SG.big('mk'+o.i+k,'1',()=>{const p=nPx(),L=k==='ru'?(o.i===0?[[5*p,'#1a1030'],[4*p,'#ffc814'],[1.9*p,'#ffffff']]:[[4.1*p,'#1a1030'],[3.1*p,'#ffc814']]):null;if(!o.i&&k!=='ru')return nMark(o[k].im,2.0*p,o[k].cols,o[k].rows);if(L)return nOut(o[k].im,L);o[k].im.keep=1;return o[k].im});
    const nBig=n=>{const im=NL.im[n];return im&&im.naturalWidth?SG.big(n,'1',()=>{im.keep=1;return im}):null};
    const nP=(n,X,Y,sx=1,sy=1,rot=0,a=1)=>{const im=NL.im[n],b=BX[n];if(!im||!im.complete||!im.naturalWidth)return;const w=(b[2]-b[0])*20*S,h=(b[3]-b[1])*20*S;SG.put(SG.pic('nl'+n,w,h,-b[0]*20*S,b[3]*20*S,Math.min(2.2/S,SG.D*1.05),q=>q.drawImage(im,b[0]*20*S,-b[3]*20*S,w,h)),X,Y,sx,sy,rot,a)};
    /* cell i of a sheet, feet at X,Y (screen), D = screen pixels for one unit of the model */
    const nCell=(o,k,i,X,Y,D,fl,rot,a,col=0xffffff,add=0,sx=1,sy=1,xf=null)=>{const s=o[k];if(!s)return;const t=nT(o,k);if(!t)return;const B=s.box,n=s.cols,m=s.rows,u=(i%n)/n,v=(i/n|0)/m,x0=B[0]*D*fl*sx,x1=B[2]*D*fl*sx,y0=-B[3]*D*sy,y1=-B[1]*D*sy,c=Math.cos(rot),z=Math.sin(rot);SG.xf=xf;SG.quad({u:u+.0004,v:v+.0004,U:u+1/n-.0004,V:v+1/m-.0004},X+x0*c-y0*z,Y+x0*z+y0*c,X+x1*c-y0*z,Y+x1*z+y0*c,X+x1*c-y1*z,Y+x1*z+y1*c,X+x0*c-y1*z,Y+x0*z+y1*c,col,a,add,0,0,null,t);SG.xf=null};
    /* everything goes to the graphics chip while the title of the first round is up, a little in each frame */
    let nQ=null;const nWarm=()=>{if(!nQ){nQ=[];/* each program of the chip is used once now: its first use in the middle of the game stopped the picture */nQ.push([2,()=>{SG.world(1,0,0);SG.spr('disc',1,1,2,2,0,0,.02,0,.5)}]);for(const n of['far','mid'])nQ.push([2,()=>nBig(n)]);for(const n in BX)if(NL.im[n])nQ.push([.5,()=>nP(n,-9999,0)]);const f=run?run.pi:0;for(const o of NL.mk)nQ.push([2,()=>nT(o,o.i===f?'ru':'ch')]);for(const o of NL.mk)nQ.push([2,()=>nT(o,o.i===f?'ch':'ru')])}
     let w=2;while(nQ.length&&w>0){const[c0,f]=nQ.shift();w-=c0;try{f()}catch(e){}}};
    const nWay={},nSlide=(tex,w,h)=>{const eL=EDL/S,eR=EDR/S,eT=EDT/S,eB=EDB/S,z=Math.max(1,(VWW+20+eL+eR)/w,(VWH+20+eT+eB)/h),IW=w*z,IH=h*z,rx=Math.max(0,Math.min(1,(camX+40)/Math.max(1,WW+80-VWW))),ry=Math.max(0,Math.min(1,(camH+20)/Math.max(1,NF*FH+190-VWH)));SG.picture(tex,(-10-eL-rx*(IW-VWW-20-eL-eR))*S,H-(IH-10-eB-ry*(IH-VWH-20-eT-eB))*S,IW*S,IH*S,0,1)};
    /* touching a hanging bell makes it swing and ring (user 2026-12-30); the leaves beside them and the lanterns of the regular map only swing. No effect on the play. The rests between rings are Claude's picks: 2.5 s for one bell, 1 s between any two (3 s for the others' monkeys, which are heard softly) */
    /* the bell's sound: low and heavy, in the background (user 2026-12-30: heavier and weaker than the first, high one) */
    const nDong=v=>{try{const a=__K.sac&&__K.sac();if(!a)return;const t=a.currentTime,to=__K.OUT(a);for(const[f,k,d]of[[196,.35,1.9],[392,.6,1.6],[470,.26,1.1],[588,.18,.8],[784,.4,.8],[1180,.09,.3]]){const o=a.createOscillator(),q=a.createGain();o.frequency.value=f;q.gain.setValueAtTime(.0002,t);q.gain.exponentialRampToValueAtTime(v*k,t+.009);q.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(q).connect(to);o.start(t);o.stop(t+d+.05)}}catch(e){}};
    const nBell={},nRing=[0,0],nHang=(id,X,h,t,bell)=>{let b=nBell[id];const lo=h-(SUN?72:64),hi=h-(SUN?36:30);let m=null;for(const e of P)if(Math.abs(e.x-X)<(b&&b.on===e?26:19)&&e.h<hi&&e.h+58>lo){m=e;break}
     if(!b){if(!m)return 0;b=nBell[id]={a:0,v:0,t,on:null,r:-9}}
     if(m&&b.on!==m){b.v+=(Math.abs(m.vx)>40?Math.sign(m.vx):b.v<0?-1:1)*Math.min(5.5,2.6+Math.abs(m.vx)*.007);const me=m.pi===0,k=me?0:1;if(bell&&t-b.r>2.5&&t-nRing[k]>(me?1:3)&&(me||Math.hypot(m.x-P[0].x,m.h-P[0].h)<420)){b.r=t;nRing[k]=t;nDong(me?.11:.036)}}
     b.on=m;let d=Math.min(.1,Math.max(0,t-b.t));b.t=t;while(d>0){const u=Math.min(.017,d);d-=u;b.v+=(-46*b.a-1.7*b.v)*u;b.a+=b.v*u}b.a=Math.max(-.85,Math.min(.85,b.a));return b.a};
    const nPlank=(i,q,o)=>{const y=SY(i*FH),X0=SX(q.x0+o),w=q.x1-q.x0,n=Math.max(2,Math.round(w/96)),z=w/n/96,sd=Math.round(q.x0);
     SG.spr('beam',X0+w*S/2,y+40*S,w*S-20*S,26*S,0,0x0a0c24,.30);
     for(let k=0;k<n;k++){const u=X0+k*w/n*S;if(u>W+20*S||u+96*z*S<-20*S)continue;if(k>0&&k<n-1&&(sd+k*7+i)%3===0||(k===0&&(i+sd)%4===1)){const h=(sd+i+k)%2;nP('hang'+h,u+62*z*S,y+(SUN?31:27)*S,1,1,Math.sin(SG.t*1.4+u*.01+i)*.07-nHang(i+'|'+sd+'|'+k,(u+62*z*S)/S+camX,i*FH,SG.t,SUN&&h===1))}}
     for(let k=0;k<n;k++){const u=X0+k*w/n*S;if(u>W+20*S||u+96*z*S<-20*S)continue;const r=k===n-1;if(r)nP('er',u,y,z,1);else nP(k===0?'el':'m'+(sd+k*5+i)%3,u,y,z*1.006,1)}};
    /* the small map and the arrow, drawn by the chip like everything else: the sheet of today's drawing over the whole screen is left alone during play (it had to be sent again at every picture) */
    const nHud=(Q,TT)=>{const D=Q.D*1.1;
     const me=P[0],tg=me===run?P.filter(q=>q!==run).reduce((m,q)=>Math.hypot(q.x-me.x,q.h-me.h)<Math.hypot(m.x-me.x,m.h-me.h)?q:m):run;
     if(tg){const px=SX(tg.x),py=SY(tg.h+28);if(px<0||px>W||py<0||py>H){const cx=W/2,cy=H/2,dx=px-cx,dy=py-cy,k=Math.min((W/2-34)/Math.abs(dx||1e-6),(H/2-34)/Math.abs(dy||1e-6)),ax=cx+dx*k,ay=cy+dy*k,z=tg===run?1.25:1;
       Q.put(Q.pic('ar'+tg.col,56,56,28,28,D*1.25,q=>{q.fillStyle=tg.col;q.strokeStyle='#fff';q.lineWidth=2.5;q.beginPath();q.arc(0,0,16,0,7);q.fill();q.stroke();q.fillStyle='#fff';q.beginPath();q.moveTo(24,0);q.lineTo(14,-7);q.lineTo(14,7);q.closePath();q.fill()}),ax,ay,z,z,Math.atan2(dy,dx));
       Q.put(Q.pic(tg===run?'arR':'arH',40,40,20,20,D,q=>{if(tg===run)nRunM(q,0,0);else{q.font='700 13px GalG,GalSans,sans-serif';q.textAlign='center';q.fillStyle='#fff';q.fillText('✋',0,5)}}),ax,ay)}}
     const mw=Math.min(140,W*.18),mh=mw*(NF*FH)/WW*.55,mx=10,my=Math.min(78,H*.2),sx=mw/WW,sy=mh/(NF*FH),A=P.some(e=>{const px=SX(e.x),py=SY(e.h);return px>mx-30&&px<mx+mw+30&&py>my-10&&py<my+mh+90})?.25:1;
     /* the plate is one ready picture; the planks are thin lines of the chip, so nothing new is sent to it during play (it was a new picture twice a second) */
     Q.put(Q.pic('map',mw+12,mh+12,6,6,D,q=>{q.fillStyle='#0b0826aa';q.beginPath();q.roundRect(-4,-4,mw+8,mh+8,6);q.fill()}),mx,my,1,1,0,A);for(let i=1;i<NF;i++)for(const f of F[i]){if(!solid(f))continue;const o=segX(f),a=mx+(f.x0+o)*sx,b=mx+(f.x1+o)*sx,y=my+mh-i*FH*sy;Q.quad(Q.C.px,a,y-.5,b,y-.5,b,y+.5,a,y+.5,0xffffff,.33*A)}
     for(const e of P){const X=mx+e.x*sx,Y=my+mh-(e.h+20)*sy,c=Q.hx(e.col&&e.col.length===7?e.col:'#ffffff'),R=e===run?5.6+Math.sin(TT*6)*.8:3.2;if(e===run){const u=TT*1.3%1;Q.spr('thin',X,Y,2*(7+u*9),2*(7+u*9),0,c,A*(1-u))}if(e===run||e.pi===0)Q.spr('disc',X,Y,2*R+3.2,2*R+3.2,0,e.pi===0?0xffffff:0x1a1030,A);Q.spr('disc',X,Y,2*R,2*R,0,c,A)}};
    const nDraw=dt0=>SG.run(W,H,dt=>{if(round<=0)nWarm();const Q=SG,TT=Q.t;if(gCx!=null)Q.shift((gCx-camX)*S,(camH-gCh)*S);gCx=camX;gCh=camH;Q.world(1,0,0);
     {const f=nBig('far'),m=nBig('mid');if(f)nSlide(f,FW,FHH);if(m)nSlide(m,MW,MHH)}
     window.LIFE&&LIFE('tag',Q,{S,W,H,camX,camH,SUN},dt);
     Q.parts(2);
     const i0=Math.max(0,Math.floor(camH/FH)-1),i1=Math.min(NF-1,Math.ceil((camH+VWH)/FH)+1);
     for(let y=Math.floor(Math.max(camH,-40)/220)*220;y<camH+VWH+220;y+=220){if(SX(WALL)>-14*S-EDL)nP('wall',SX(WALL),SY(y+220),1,1.004);if(SX(WW-WALL)<W+14*S+EDR)nP('wall',SX(WW-WALL),SY(y+220),-1,1.004)}
     if(SY(0)<H+30*S)for(let X=WALL,k=0;X<WW-WALL;X+=120,k++){const u=SX(X);if(u<-130*S-EDL||u>W+EDR)continue;const l=Math.min(1,(WW-WALL-X)/120);nP('gnd'+(k%2),u,SY(0),l*1.004,1)}
     for(let i=Math.max(1,i0);i<=i1;i++){const y=SY(i*FH);for(const q of F[i]){const o=segX(q),a=vanA(q),X0=SX(q.x0+o),w=q.x1-q.x0,X1=X0+w*S;if(X1<-30*S-EDL||X0>W+30*S+EDR)continue;
       if(q.van){const on=a>0,was=gVn.get(q);if(was!==undefined&&was!==on)for(let k=0;k<16;k++)Q.add({k:k%3?'px':'star',x:X0+Math.random()*w*S,y:y+Q.rn(0,12)*S,vx:Q.rn(-40,40),vy:on?Q.rn(-70,-10):Q.rn(20,110),s:Q.rn(3,7)*S,s1:1,d:Q.rn(.4,.8),c:k%2?0x9af4ff:0xffffff,a:1,add:1,r:Math.random()*6,vr:4});gVn.set(q,on);if(!on){Q.spr('beam',(X0+X1)/2,y+6*S,w*S,12*S,0,0x5ad8ff,.22,1);for(const u of[X0,X1])Q.spr('px',u,y+6*S,2*S,12*S,0,0x8fe8ff,.6);continue}
        Q.spr('glow',(X0+X1)/2,y+10*S,w*1.3*S,70*S,0,0x4ad8ff,.4*a,1);nP('gem',X0,y,w/150,1,0,a);continue}
       if(q.mv){Q.spr('beam',(X0+X1)/2,y+22*S,w*S,18*S,0,0x0a0c24,.3);nP('lift',X0,y,w/100,1);continue}
       nPlank(i,q,o)}
      if(i%2===0)Q.label(i,SX(WALL)+14*S,y-12*S,Math.round(13*S),'#ffffff',3,1,0)}
     /* jump pads: stand, two springs, a cushion that is pressed and shoots up */
     for(const p of pads){p.b=Math.max(0,p.b-dt0);if(p.lv<i0||p.lv>i1)continue;const px=SX(p.x),py=SY(p.lv*FH);if(px<-60*S-EDL||px>W+60*S+EDR)continue;const ex=p.b>0?10:Math.sin(TT*5+p.x)*.8,h=14+ex;Q.spr('glow',px,py-16*S,110*S,80*S,0,0x40ff90,.5,1);nP('base',px,py-2*S,.86,.8);for(const o of[-10,10])nP('spring',px+o*S,py-(h-1)*S,.9,(h-3)/17);nP('top',px,py-(h-1)*S,.86,.86);if(p.b>.27)Q.sparks(px,py-16*S,10,0x80ffb0,240*S,-1.57,.5);
      for(let k=0;k<2;k++){const u=(TT*1.1+k/2)%1;Q.spr('chev',px,py-(24+ex+u*26)*S,17*S,11*S,Math.PI,0xe0ffec,Math.sin(u*3.14))}}
     for(const gl of glue){if(gl.lv<i0||gl.lv>i1)continue;const gx=SX(gl.x),gy=SY(gl.lv*FH);if(gx<-60*S-EDL||gx>W+60*S+EDR)continue;nP('glue',gx,gy,1.02,1);if(Math.random()<dt*1.6)Q.add({k:'bub',x:gx+Q.rn(-24,24)*S,y:gy-2*S,vy:-10*S,s:3*S,s1:10*S,d:.7,c:0xffe08a,a:.9})}
     for(const b of ban){if(!b.on){b.rt-=dt0;if(b.rt<=0){b.n=(b.n||0)+1;Object.assign(b,banAt(ban.indexOf(b),b.n))}continue}const bx=SX(b.x),by=SY(b.lv*FH)-(23+Math.sin(T*4+b.x)*3)*S;if(bx<-40*S-EDL||bx>W+40*S+EDR||by<-40*S||by>H+40*S)continue;Q.spr('glow',bx,by,88*S,88*S,0,0xff6a2a,.7,1);nP('pepper',bx,by,.9,.9,Math.sin(TT*3+b.x)*.18);if(Math.random()<dt*9)Q.add({k:'fire',ramp:1,x:bx+Q.rn(-8,8)*S,y:by-8*S,vy:-50*S,s:11*S,s1:3*S,d:.45,a:.8,r:Math.random()*6});{const k=(TT*.9+b.x)%1;Q.spr('thin',bx,by,(26+k*30)*S,(26+k*30)*S,0,0xffb46a,(1-k)*.8,1)}}
     Q.parts(1);
     funBack(Q,dt);const lst=[...P].sort((a,b)=>(a.pi===0)-(b.pi===0)||(a===run)-(b===run));if(gRn!==run){gRn=run;for(const k in gTr)gTr[k]=[]}
     const got=phase==='end'&&rt<RT-.01;
     for(const e of lst){const M=NL.mk[e.pi];const px=SX(e.x),py=SY(e.h),tr=gTr[e.pi]=gTr[e.pi]||[];if(!M||px<-70*S-EDL||px>W+70*S+EDR||py<-90*S||py>H+90*S){tr.length=0;continue}const isR=e===run,col=isR?0xffd23f:Q.hx(e.col&&e.col.length===7?e.col:'#ffffff');
      {let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH+.02));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const k=Math.max(.3,1-(e.h-fl*FH)/260);Q.spr('soft',px,SY(fl*FH)+1*S,46*S*k,11*S*k,0,0x1a0c20,.6*k);Q.spr('thin',px,SY(fl*FH),40*S,10*S,0,col,isR?.95:.6)}}
      if(isR)Q.spr('glow',px,py-30*S,132*S,132*S,0,0xffd23f,.42+.1*Math.sin(TT*6),1);
      if(e.gl>0){Q.spr('disc',px,py,30*S,8*S,0,0xf4a81c,1);if(Math.random()<dt*14)Q.add({k:'disc',x:px+Q.rn(-10,10)*S,y:py,vy:-30*S,g:200,s:4*S,s1:2,d:.4,c:0xffc84a,a:.9})}
      /* which picture: the legs turn with the way that was really run */
      const go=e.on&&Math.abs(e.vx)>18,w0=nWay[e.pi]=nWay[e.pi]||{x:e.x,k:e.pi*.3};{const d=Math.abs(e.x-w0.x);if(d<60)w0.k+=d/104;w0.x=e.x}const f8=Math.floor(w0.k*8)&7,fm=fMode(e),dnc=e.pi===0&&window.DNC?DNCT(px,py,62*S):null;
      let k=isR?'ru':'ch',f;if(dnc){k='ch';f=14+(Math.floor(TT*10)&7)}else if(isR)f=fm&&fm[0]==='f'?14+(Math.floor(w0.k*4+TT*(go?0:3))&3):got||e.stun>0?12+(Math.floor(TT*4)&1):!e.on?(e.vh>140?8:e.vh>-190?9:10):go?f8:11;else f=got?14+(Math.floor(TT*9+e.pi*3)&7):e.stun>0?12+(Math.floor(TT*4)&1):!e.on?(e.vh>140?8:e.vh>-190?9:10):go?f8:11;
      const D=ND*S,lean=e.on?Math.max(-1,Math.min(1,e.vx/330))*.05:0,sq=1-e.sq*1.5,al=e.stun>0&&Math.sin(TT*22)>.2?.72:1,fl=e.face<0?-1:1,Y=py+1.5*S;
      if(e.sp>0||(isR&&Math.hypot(e.vx,e.vh)>200)){tr.push([e.x,e.h,TT,f,fl]);while(tr.length&&TT-tr[0][2]>.2)tr.shift();for(let j=0;j<tr.length;j+=3){const u=(TT-tr[j][2])/.2;nCell(M,k,tr[j][3],SX(tr[j][0]),SY(tr[j][1])+1.5*S,D,tr[j][4],lean,.26*(1-u),e.sp>0?0xff6a3a:col,1)}}else tr.length=0;
      if(e.sp>0){Q.spr('glow',px,py-34*S,112*S,112*S,0,0xff3a10,.45,1);if(Math.random()<dt*26){const sd=Math.random()<.5?-1:1;Q.add({k:'puff',x:px+sd*10*S,y:py-46*S,vx:sd*70*S,vy:-Q.rn(50,100)*S,dr:2,s:6*S,s1:20*S,d:.55,c:0xffffff,a:.75,r:Math.random()*6})}if(Math.random()<dt*46)Q.add({k:'fire',ramp:1,x:px+e.face*18*S,y:py-29*S,vx:e.face*Q.rn(130,230)*S+e.vx*S*.6,vy:Q.rn(-26,20)*S,s:9*S,s1:20*S,d:.32,a:.95,r:Math.random()*6});if(Math.random()<dt*34)Q.add({k:'streak',x:px-e.face*14*S,y:py-Q.rn(4,56)*S,vx:-e.face*260*S,s:46*S,ar:.07,r:e.face>0?Math.PI:0,d:.24,c:0xffa050,a:.9,add:1})}
      if(e.gf>0&&Math.random()<dt*8)Q.add({k:'puff',x:px+Q.rn(-10,14)*S,y:py-56*S,vy:-34*S,s:5*S,s1:15*S,d:.8,c:0xa8f03a,a:.6,r:Math.random()*6});
      if(isR&&swl()){Q.spr('glow',px,py-34*S,120*S,120*S,0,0xff3a1a,.45,1);if(rt<fA?Math.random()<dt*22:0)Q.add({k:'puff',x:px+Q.rn(-10,10)*S,y:py-54*S,vy:-Q.rn(60,110)*S,dr:2,s:7*S,s1:20*S,d:.5,c:0xffffff,a:.7,r:Math.random()*6});if(rt>=fA&&!fQ&&Math.random()<dt*70)Q.add({k:'puff',x:px-e.face*16*S,y:py-16*S,vx:-e.face*200*S,vy:Q.rn(-30,20)*S,dr:2,s:14*S,s1:44*S,d:.7,c:Math.random()<.5?0x9fd84a:0xc8f07a,a:.8,r:Math.random()*6})}
      const gz=fm==='fat2'?1.14:1,pu=fm&&fm[0]==='f'?1+Math.sin(TT*34)*.035:1;nCell(M,k,f,px,Y,D*gz,fl,lean,al,fm==='hot'?0xffa08a:fm==='sick'?0xb4f08a:0xffffff,0,(2-sq)*pu,sq*(2-pu),dnc);
      if(e.stun>0||got&&isR)for(let j=0;j<3;j++){const a=TT*4+j*2.09;Q.spr('star',px+Math.cos(a)*20*S,py-(66+Math.sin(a)*5)*S,11*S,11*S,a,0xffe27a,1)}
      const air=!e.on;if(gAir[e.pi]&&!air)Q.puffs(px,py-2*S,5,SUN?0xffe8c0:0xe8f4dc,10*S,{a:.45});gAir[e.pi]=air;if(e.on&&Math.abs(e.vx)>180&&Math.random()<dt*7)Q.add({k:'puff',x:px-e.face*8*S,y:py-2*S,vx:-e.face*30*S,vy:-14*S,dr:2,s:6*S,s1:18*S,d:.4,c:0xf4ecd8,a:.42,r:Math.random()*6});
      if(isR&&(shield||inv>0)){const v=inv>0&&Math.sin(T*30)>0;Q.spr('bub',px,py-31*S,84*S,84*S,TT*.4,v?0xffffff:0x9fe6ff,inv>0?.5:.75,1)}
      if(!isR&&e.pi)Q.label(NAMES[e.pi]||'',px,py-74*S,Math.round(12*S),e.col,3)}
     funFront(Q,dt);Q.parts();
     for(const f of fx){if(f.life>0&&!f._g){f._g=1;if(f.txt)Q.text(SX(f.x),SY(f.h),f.txt,'#ffd23f',Math.round(20*S),1.1);else if(!f.p&&Math.random()<.5)Q.puffs(SX(f.x),SY(f.h),1,0xf4fbe8,9*S,{a:.4})}f.life-=dt0}
     {const e=(n,o)=>{if(Math.random()<dt*n*(Q.calm()?.4:1))Q.add(o())};e(1.6,()=>({k:'leaf',l:0,x:Math.random()*W*1.1,y:-8,vx:Q.rn(-40,-6),vy:Q.rn(26,60),s:Q.rn(7,12),d:6,c:(SUN?[0xffc23e,0xef8a2e,0xc9562e]:[0x8fe05a,0x3cc06a,0xd8f07a])[Math.random()*3|0],a:.95,r:Math.random()*6,vr:Q.rn(-2.5,2.5)}));e(4,()=>({k:'glow',l:2,x:Math.random()*W,y:Math.random()*H,vx:Q.rn(-14,14),vy:Q.rn(-14,8),s:13*S,d:2.6,fade:1,c:SUN?0xffe08a:0xfff08a,a:.9,add:1}))}
     nHud(Q,TT);
     Q.texts()});
    /* a running figure, white on the runner's own colour */const nRunM=(x,X,Y)=>{x.save();x.translate(X,Y);x.scale(1.15,1.15);x.lineCap=x.lineJoin='round';for(const[c2,w]of[['#1a1030',5.6],['#ffffff',3]]){x.strokeStyle=x.fillStyle=c2;x.lineWidth=w;x.beginPath();x.arc(3.4,-7.6,w>4?3.9:2.6,0,7);x.fill();x.beginPath();x.moveTo(1.6,-3.6);x.lineTo(-1,2);x.lineTo(3.6,5);x.lineTo(2,10);x.moveTo(-1,2);x.lineTo(-3.4,6);x.lineTo(-8,6);x.moveTo(1.4,-3);x.lineTo(-4,-3.6);x.lineTo(-6.4,0);x.moveTo(1.4,-3);x.lineTo(5,.4);x.lineTo(8.4,-1.6);x.stroke()}x.restore()};
    const wm=e=>e===run?(e.pi===0?'both':'run'):'me';
    let xD=1;const draw=dt=>{const G2=!!(SG&&SG.ok&&(NL?nDraw(dt):gDraw(dt)));if(G2){if(xD||!NL)x.clearRect(0,0,W,H);xD=0}else{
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
      if(i>0&&i%2===0){x.fillStyle='#ffffff99';x.font=`700 ${12*S}px GalG,GalSans,sans-serif`;x.textAlign='left';x.fillText(i,SX(WALL)+4*S,y-6*S)}}
     for(const p of pads){if(p.lv<i0||p.lv>i1)continue;const px=SX(p.x),py=SY(p.lv*FH),ex=p.b>0?10:0;p.b=Math.max(0,p.b-dt);x.strokeStyle='#1d2340';x.lineWidth=2.5*S;
      for(const dx of[-9,9]){x.beginPath();for(let z=0;z<=4;z++)x[z?'lineTo':'moveTo'](px+dx*S+(z%2?4:-4)*S,py-z*(2.6+ex/4)*S);x.stroke()}x.fillStyle='#22d36b';x.beginPath();x.roundRect(px-18*S,py-(14+ex)*S,36*S,5*S,2*S);x.fill();
      x.fillStyle='#ffffffcc';x.font=`700 ${11*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillText('▲',px,py-(20+ex+Math.sin(T*6)*2)*S)}
     for(const gl of glue){if(gl.lv<i0||gl.lv>i1)continue;const gx=SX(gl.x),gy=SY(gl.lv*FH);x.fillStyle='#e8a21a';x.beginPath();x.ellipse(gx,gy-1*S,gl.w/2*S,4*S,0,0,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.ellipse(gx-6*S,gy-2*S,gl.w/4*S,1.6*S,0,0,7);x.fill();
      x.fillStyle='#e8a21a';for(const dx of[-14,6,18]){x.beginPath();x.ellipse(gx+dx*S,gy+(14+Math.sin(T*2+dx)*2)*S,2*S,4*S,0,0,7);x.fill()}}
     for(const b of ban){if(!b.on){b.rt-=dt;if(b.rt<=0){b.n=(b.n||0)+1;Object.assign(b,banAt(ban.indexOf(b),b.n))}continue}const bx=SX(b.x),by=SY(b.lv*FH)-(18+Math.sin(T*4+b.x)*3)*S;FUN.put(null,x,'pepper',bx,by,S*.95,S*.95,Math.sin(T*3+b.x)*.18)}
     /* players: chasers first, the runner on top, me with a marker */
     funBack(null,dt);const list=[...P].sort((a,b)=>(a.pi===0)-(b.pi===0)||(a===run)-(b===run));
     for(const e of list){const px=SX(e.x),py=SY(e.h);if(px<-60-EDL||px>W+60+EDR||py<-80||py>H+60)continue;
      if(e===run){x.fillStyle='#ffd23f55';x.beginPath();x.ellipse(px,py,22*S,6*S,0,0,7);x.fill();
       if(shield||inv>0){x.strokeStyle=inv>0?(Math.sin(T*30)>0?'#ffffff':'#8fe0ff'):'#8fe0ff';x.lineWidth=3*S;x.globalAlpha=.8;x.beginPath();x.arc(px,py-28*S,34*S,0,7);x.stroke();x.globalAlpha=1}}
      if(!e.on){/* in the air: a shadow on the plank below shows the jump (user asked why monkeys looked like floating) */let fl=-1;for(let i=Math.min(NF-1,Math.floor(e.h/FH));i>=0;i--)if(segAt(i,e.x,0)){fl=i;break}if(fl>=0){const gap=e.h-fl*FH,k=Math.max(.25,1-gap/260);x.fillStyle=`rgba(0,0,0,${.28*k})`;x.beginPath();x.ellipse(px,SY(fl*FH),16*S*k,4*S*k,0,0,7);x.fill()}}
      if(e.gl>0){x.fillStyle='#e8a21a';x.beginPath();x.ellipse(px,py,14*S,3.5*S,0,0,7);x.fill()}
      if(e.sp>0){x.strokeStyle='#ff7a3a';x.lineWidth=2*S;x.beginPath();for(let k=0;k<3;k++){x.moveTo(px-e.face*(16+k*6)*S,py-(14+k*10)*S);x.lineTo(px-e.face*(30+k*6)*S,py-(14+k*10)*S)}x.stroke()}
      x.globalAlpha=e.stun>0?.55:1;{/* user 2026-12-15: the real player monkeys (kind, outfit, items) seen from the side, facing the way they move, like the platformer */
       const mvA=e.on?Math.min(1,Math.abs(e.vx)/120):0,WQ=e.on?Math.round(Math.sin(T*14)*mvA*2)*12:(e.vh>0?24:12),RI=window.rotImg&&(rotImg(e.eq,null,e.face>0?90:270,0,1,WQ,1)||rotImg(e.eq,null,e.face>0?90:270,0,1,0,1));
       if(RI){const PK=PKS[e.eq.kind]||1,K=.38*S*PK,sq=1-e.sq*1.5,bob=-Math.abs(Math.sin(T*14))*mvA*3*S;x.save();x.translate(px,py);if(e.pi===0&&window.DNC)DNCX(x,62*S);x.scale(2-sq,sq);const fm=fMode(e);if(e===run||e.pi===0)WHO.put(null,x,RI,0,bob+2*S,K,K,0,1,wm(e));const f9=fm&&(rotImg(e.eq,null,90,0,1,WQ,1)||rotImg(e.eq,null,90,0,1,0,1)),fL=f9&&FUN.look(f9,e.eq.kind,fm);if(fL){x.scale(e.face<0?-1:1,1);x.drawImage(fL,-fL.W/2*K,-fL.H*K+bob+2*S,fL.W*K,fL.H*K)}else x.drawImage(RI,-52*K,-162*K+bob+2*S,104*K,162*K);x.restore();
        }
       else monkey(px,py,e.face,1-e.sq*1.5,e.on&&Math.abs(e.vx)>20?Math.sin(T*22):0,!e.on,e.col,e.pi===0,e===run)}x.globalAlpha=1;
      x.font=`700 ${11*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#0b0826';const lb=e===run||e.pi===0?'':NAMES[e.pi]||'',ly=py-70*S;x.fillStyle=e.col;x.strokeText(lb,px,ly);x.fillText(lb,px,ly)}
     funFront(null,dt);
     for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.h+=f.vh*dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*3));
      if(f.txt){x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=4;x.font=`700 ${20*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.strokeText(f.txt,SX(f.x),SY(f.h));x.fillText(f.txt,SX(f.x),SY(f.h))}else{x.fillStyle='#fff';x.beginPath();x.arc(SX(f.x),SY(f.h),3*S,0,7);x.fill()}x.globalAlpha=1}
     }
     fx=fx.filter(f=>f.life>0);
     /* off-screen arrow toward the runner (or toward the closest chaser when I run) */
     const me=P[0],tg=me===run?P.filter(q=>q!==run).reduce((m,q)=>Math.hypot(q.x-me.x,q.h-me.h)<Math.hypot(m.x-me.x,m.h-me.h)?q:m):run;
     if(tg&&!(G2&&NL)){const px=SX(tg.x),py=SY(tg.h+28);if(px<0||px>W||py<0||py>H){const cx=W/2,cy=H/2,dx=px-cx,dy=py-cy,k=Math.min((W/2-34)/Math.abs(dx||1e-6),(H/2-34)/Math.abs(dy||1e-6)),ax=cx+dx*k,ay=cy+dy*k,an=Math.atan2(dy,dx);
       x.save();x.translate(ax,ay);if(tg===run)x.scale(1.25,1.25);x.fillStyle=tg.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(0,0,16,0,7);x.fill();x.stroke();x.rotate(an);x.fillStyle='#fff';x.beginPath();x.moveTo(24,0);x.lineTo(14,-7);x.lineTo(14,7);x.closePath();x.fill();x.restore();
       x.font='700 13px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#fff';if(tg===run)nRunM(x,ax,ay);else x.fillText('✋',ax,ay+5)}}
     /* minimap (mine): top right, every monkey as a dot */
     if(!(G2&&NL)){const mw=Math.min(140,W*.18),mh=mw*(NF*FH)/WW*.55,mx=10,my=Math.min(78,H*.2),sx=mw/WW,sy=mh/(NF*FH);const hide=P.some(e=>{const px=SX(e.x),py=SY(e.h);return px>mx-30&&px<mx+mw+30&&py>my-10&&py<my+mh+90});/* fades when a monkey is behind it (mine) */x.save();x.globalAlpha=hide?.25:1;x.fillStyle='#0b0826aa';x.beginPath();x.roundRect(mx-4,my-4,mw+8,mh+8,6);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=1;
      for(let i=1;i<NF;i++)for(const q of F[i]){if(!solid(q))continue;const o=segX(q);x.beginPath();x.moveTo(mx+(q.x0+o)*sx,my+mh-i*FH*sy);x.lineTo(mx+(q.x1+o)*sx,my+mh-i*FH*sy);x.stroke()}
      for(const e of P){x.fillStyle=e.col;if(e===run){const u=T*1.3%1;x.save();x.globalAlpha*=1-u;x.strokeStyle=e.col;x.lineWidth=2;x.beginPath();x.arc(mx+e.x*sx,my+mh-(e.h+20)*sy,6+u*9,0,7);x.stroke();x.restore()}x.beginPath();x.arc(mx+e.x*sx,my+mh-(e.h+20)*sy,e===run?5.6+Math.sin(T*6)*.8:3.2,0,7);x.fill();if(e===run){x.strokeStyle='#1a1030';x.lineWidth=1.5;x.stroke()}if(e.pi===0){x.strokeStyle='#fff';x.lineWidth=1.2;x.stroke()}}x.restore()}
     /* banners */
     if(phase==='intro'||phase==='cd'||phase==='end'){xD=1;x.fillStyle='#0b0826aa';EDBAR(x,0,H*.3,W,H*.3);x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#0b0826';x.lineWidth=5;
      const big=phase==='cd'?String(Math.ceil(3-pt)):phase==='intro'?`סיבוב ${round+1}/4`:banner,small=phase==='end'?banner2:run.pi===0?'תורך לברוח! הימנעו מלהיתפס':`${NAMES[run.pi]} בורח · תפסו אותו כמה שיותר מהר!`;
      x.font=`700 ${Math.min(46,H*.1)}px GalG,GalSans,sans-serif`;x.strokeText(big,W/2,H*.43);x.fillText(big,W/2,H*.43);x.font=`700 ${Math.min(22,H*.05)}px GalG,GalSans,sans-serif`;x.fillStyle=phase==='end'?'#ffd23f':run.pi===0?'#ffd23f':'#fff';x.strokeText(small,W/2,H*.53);x.fillText(small,W/2,H*.53)}};
    let banner='',banner2='',myC=0;/* achievements (user 00:06): survive the full time; ultimate chaser = I catch the runner myself in all 3 of my chaser rounds */
    {const q=document.getElementById('prow');if(q)q.classList.add('tmC')}const sc1=v=>(Math.floor(v*10+1e-6)/10).toFixed(1);const liveCards=()=>{if(!c.live)return;for(let i=0;i<4;i++){const v=tm[i];let h;if(v!=null)h=`<span class="shl">${v>=RT?'שרד!':'ברח'}</span><span class="shk">${sc1(v)}</span>`;else if(run&&run.pi===i)h=`<span class="shl">בורח</span><span class="shk">${sc1(rt)}</span>`;else h=`<span class="shl">תופס</span><span class="shk">—</span>`;c.live(h,i)}};
    const survive=()=>{if(phase==='end'||phase==='done')return;if(LV&&auth(run)){LV.msg('c',{r:round,by:-1,t:RT});myR=[round,-1,RT]}rt=RT;tm[run.pi]=RT;phase='end';pt=0;banner=run.pi===0?`שרדת ${RT} שניות!`:`${NAMES[run.pi]} שרד!`;if(run.pi===0&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_survive':'tag_survive'),600);banner2='3 נקודות מלאות';FY.confetti&&FY.confetti(SX(run.x),SY(run.h)-40,{n:30});liveCards()};
    const shBreak=e=>{shield=false;inv=1.5;if(!netP(e.pi))e.stun=1;FY.ring&&FY.ring(SX(run.x),SY(run.h+28),{r:60,c:'#8fe0ff'});SFX.pop&&SFX.pop();fx.push({txt:'🛡️ המגן נשבר!',x:run.x,h:run.h+90,vx:0,vh:30,life:1.3})};
    /* messages from the other phones */
    if(LV){LV.onMsg((j,ty,d,ago)=>{if(!d||ended)return;
      if(ty==='rs'){let g=0;while(round<d.r&&round<4&&g++<4){startRound();pt=Math.min(.6,ago||0)}return}
      if(d.r!==round)return;
      if(ty==='c'){if(phase==='end'||phase==='done')return;if(d.by<0){rt=Math.min(RT,d.t);survive()}else caught(P[LV.loc(d.by)],+d.t||0,d)}
      else if(ty==='cl')judge(d,ago||0);
      else if(ty==='nc'){const e=P[LV.loc(d.by)];if(e&&e.cq&&e.cq.id===d.id){e.cq=null;if(e.pi===0)fx.push({txt:'כמעט!',x:e.x,h:e.h+90,vx:0,vh:30,life:.8})}}
      else if(ty==='sh'){if(shield){for(const e of P)e.cq=null;shBreak(P[LV.loc(d.by)])}}
      else if(ty==='ft'){if(!fC||Math.abs(rt-fC.t)<1.5){fC=null;setC(+d.x,+d.h,Math.min(160,+d.z||98))}}
      else if(ty==='ck'){if(!ck)ck={l:Math.max(0,Math.min(NF-1,d.l|0)),d:d.d>0?1:-1}}
      else if(ty==='bn'){const b=ban[d.i];if(b&&b.on){b.on=0;b.rt=6}}})}
    let netT=0,netC='',netQ=0;
    const netSend=nq=>{if(!LV)return;const st=e=>({x:Math.round(e.x),h:Math.round(e.h),vx:Math.round(e.vx),vh:Math.round(e.vh),f:e.face,o:e.on?1:0,sp:+e.sp.toFixed(1),gl:+e.gl.toFixed(1),st:+e.stun.toFixed(1),r:round}),o=st(P[0]);
     /* said again in every message, so a lost one changes nothing: how the last round that I judged ended, and who broke my shield */if(myR)o.l=myR;if(shB!=null)o.sb=shB;
     if(LV.host){o.T=+T.toFixed(3);o.rt=+rt.toFixed(3);o.ph=phase==='play'?1:0;o.B={};for(let i=1;i<4;i++)if(!LV.real(i))o.B[gs(i)]=st(P[i])}LV.pos(o,nq)};
    /* user 2026-12-22 (catches were not exact for a player who was not the leader): others are shown where they are now: last state + its true age, with the same gravity and floors */
    const netApply=(e,dt)=>{const g=LV.now(e.pi);if(!g||g.age>4000)return false;if(g.r!==round)return true;let tx=g.x,th=g.h,vh=g.vh||0,on=g.o;{let q=Math.min(.25,g.ago);while(q>0){const d=Math.min(.02,q);q-=d;tx=Math.max(WALL+9,Math.min(WW-WALL-9,tx+(g.vx||0)*d));if(on){const L=Math.max(0,Math.min(NF-1,Math.round(th/FH)));if(Math.abs(th-L*FH)<3&&!segAt(L,tx)){on=0;vh=0}}else{const h0=th;vh-=G*d;th+=vh*d;if(vh<=0){const i=Math.floor(h0/FH+1e-6);if(i>=0&&i<NF&&i*FH>=th&&segAt(i,tx)){th=i*FH;vh=0;on=1}}if(th<0){th=0;vh=0;on=1}}}}
     const D=Math.hypot(tx-e.x,th-e.h);if(D>150){e.x=tx;e.h=th}else{const kx=1-Math.exp(-14*dt),kh=1-Math.exp(-20*dt);e.x+=(g.vx||0)*dt;e.x+=(tx-e.x)*kx;e.h+=vh*dt;e.h+=(th-e.h)*kh;if(on&&Math.abs(e.h-th)<3)e.h=th}g.o=on;e.vx=g.vx||0;e.vh=vh;e.face=g.f||1;e.sp=g.sp||0;e.gl=g.gl||0;e.stun=g.st||0;e.on=g.o?(segAt(lv(e),e.x,16)||F[Math.max(0,lv(e))][0]):null;return true};
    /* a touch on the chaser's screen: LIGHT (just met) counts when the runner really was that close at that moment; CLEAR (held 60 ms, or deep) counts up to NEAR px further, because
       with the delay of the network the chaser sees a runner who just turned a bit off. The chaser asks again until there is an answer. Numbers mine, measured in game-src/tagfair */
    const NEAR=55,LIGHT=20,AWAY=75;let lcT=0,hist=[],myR=null,shB=null,clN=0,endP=null;
    const judge=(d,ago)=>{const e=P[LV.loc(d.by)];if(!e||e===run||!auth(run))return;if(phase!=='play'){return}if(inv>0||e.jq===d.id)return;
     const at=performance.now()-Math.min(1200,(ago+(d.a||0))*1000);let g=1e9;for(const q of hist)if(q[0]>at-130&&q[0]<at+70)g=Math.min(g,Math.max(Math.abs(q[1]-d.x)-CATCH_X,Math.abs(q[2]-d.h)-CATCH_H));
     /* never when my own screen showed that chaser clearly away the whole time */if(g>LIGHT&&g<=NEAR&&d.f){const n=performance.now();let m=1e9;for(const q of hist)if(q[0]>n-450)m=Math.min(m,q[3][e.pi]);if(m>AWAY)g=1e9}
     if(g<=(d.f?NEAR:LIGHT)){e.jq=d.id;touch(e,d)}else if(d.f){e.jq=d.id;LV.msg('nc',{r:round,by:d.by,id:d.id})}};
    const claims=dt=>{const n=performance.now();for(const e of P){if(e===run||!auth(e))continue;
      const dx=Math.abs(e.x-run.x),dh=Math.abs(e.h-run.h),on=dx<CATCH_X&&dh<CATCH_H&&!(e.stun>0)&&inv<=0;
      if(on){const f=(e.tc=(e.tc||0)+dt)>=.06||dx<CATCH_X*.6&&dh<CATCH_H*.6?1:0;if(!e.cq||f&&!e.cq.f||f&&n-e.cq.t>450)e.cq={id:gs(e.pi)*1e5+(++clN),f,x:Math.round(e.x),h:Math.round(e.h),t:n,s:0,n:0}}else e.tc=0;
      const q=e.cq;if(q){if(n-q.t>1000||q.n>5)e.cq=null;else if(n-q.s>(q.n?200:0)){q.s=n;q.n++;LV.msg('cl',{r:round,by:gs(e.pi),id:q.id,f:q.f,x:q.x,h:q.h,a:+((n-q.t)/1000).toFixed(3)})}}}};
    /* what the others say in every message */
    const heal=()=>{for(let i=1;i<4;i++){if(!LV.real(i))continue;const g=LV.now(i);if(!g||g.age>1500)continue;
      if(i===LV.loc(0)&&g.r>round&&g.r<4){let k=0;while(round<g.r&&k++<4)startRound();if(g.ph)phase='cd',pt=3;return}
      const l=g.l;if(l&&l[0]<=round&&l[0]>=0){const w=P[LV.loc(order[l[0]])];if(l[0]===round&&w===run&&phase!=='end'&&phase!=='done'){if(l[1]<0){rt=Math.min(RT,l[2]);survive()}else caught(P[LV.loc(l[1])],l[2],l)}else if(l[0]<round&&tm[w.pi]!==l[2])tm[w.pi]=l[2]}
      if(g.sb!=null&&g.r===round&&shield&&(i===run.pi||i===LV.loc(0)&&!LV.real(run.pi)))shBreak(P[LV.loc(g.sb)])}};
    const touch=(e,d)=>{if(shield){if(LV){LV.msg('sh',{r:round,by:gs(e.pi)});shB=gs(e.pi)}shBreak(e)}else caught(e,null,d)};
    const caught=(by,t,d)=>{if(phase!=='play'&&phase!=='cd'&&phase!=='intro')return;if(t!=null)rt=t;/* every phone shows the same end: the chaser holding the runner at one place */if(LV){if(t==null){const X=Math.round(d?d.x:by.x),Y=Math.round(d?d.h:by.h),s=run.x<X?-1:1;myR=[round,gs(by.pi),rt,X,Y,s];LV.msg('c',{r:round,by:gs(by.pi),t:rt,p:[X,Y,s]});endP=[by,X,Y,s]}else if(d&&d.p)endP=[by,...d.p];else if(d&&d.length>5)endP=[by,d[3],d[4],d[5]];for(const e of P)e.cq=null}tm[run.pi]=rt;if(window.__tag)window.__tag.by=gs(by.pi);if(by.pi===0){myC++;if(myC===3&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_ult':'tag_ult'),900)}phase='end';pt=0;window.SHM&&SHM('caught',run.pi,0.45,()=>[SX(run.x),SY(run.h+38),125*S,run.face,0],SG);banner=run.pi===0?'נתפסת!':by.pi===0?'תפסת אותו!':`${NAMES[by.pi]} תפס!`;banner2=`זמן בריחה: ${sec(rt)}`;
     FY.shake&&FY.shake(.35);FY.burst&&FY.burst(SX(run.x),SY(run.h+28),{n:22,c:['#ffd23f','#fff',by.col],sp:240});SFX.boom&&SFX.boom();liveCards()};
    c.und&&c.und(()=>{const u=[],a=(x,y,r)=>u.push([x,y,r]);for(const e of P)a(SX(e.x),SY(e.h+28),30*S);for(const b of ban)if(b.on)a(SX(b.x),SY(b.lv*FH+20),16*S);return u});const frame=now=>{if(!c.alive()){off();if(SG)SG.free();return}const dt=Math.min(.034,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
     if(!ended){pt+=dt;
      if(phase==='intro'&&pt>1.8){phase='cd';pt=0}
      else if(phase==='cd'&&pt>=3){phase='play';pt=0;SFX.go&&SFX.go()}
      else if(phase==='end'&&pt>(LV&&!LV.host?5:2.2))startRound();/* in a room the host starts the next round for everyone; others only after 5 s without it */
      for(let sub=0;sub<(window.__tagFast||1)&&phase==='play';sub++){T+=dt;rt+=dt;inv=Math.max(0,inv-dt);
       for(const e of P){if(netP(e.pi)&&(netApply(e,dt)||LV.real(e.pi)))continue;const k=e.pi===0&&!window.__tagAuto?myInput():botThink(e,dt);step(e,k,dt)}
       for(const row of F)for(const q of row)if(q.mv)q._o=segX(q);
       if(inv<=0&&auth(run))for(const e of P){if(e===run||e.stun>0)continue;if(!auth(e))continue;/* a chaser of another phone reports its own touches ('cl') */if(Math.abs(e.x-run.x)<CATCH_X&&Math.abs(e.h-run.h)<CATCH_H){touch(e);break}}
       /* user 2026-12-22: what the chaser sees counts too: my chaser touches a runner of another phone -> I tell that phone, which checks it was really there a moment ago */
       if(LV){if(auth(run)){hist.push([performance.now(),run.x,run.h,P.map(e=>Math.max(Math.abs(e.x-run.x)-CATCH_X,Math.abs(e.h-run.h)-CATCH_H))]);if(hist.length>120)hist.shift()}else{claims(dt);
        }/* one clock for the moving planks and the round time */if(!LV.host){const hj=LV.loc(0),g=LV.now(hj);if(g&&g.T!=null&&g.r===round&&g.ph&&g.age<1500){const df=g.T+g.ago-T;if(Math.abs(df)>.02){const m=Math.abs(df)>.6?df:df*Math.min(1,dt*3);T=Math.max(0,T+m);rt=Math.max(0,rt+m)}}}}
       if(phase==='play'&&rt>=RT&&(auth(run)||rt>=RT+3))survive();
       if(false){banner=run.pi===0?`שרדת ${RT} שניות!`:`${NAMES[run.pi]} שרד!`;if(run.pi===0&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'tag_sun_survive':'tag_survive'),600);banner2='3 נקודות מלאות';FY.confetti&&FY.confetti(SX(run.x),SY(run.h)-40,{n:30});liveCards()}
       c.left&&c.left(RT-rt);lcT-=dt;if(lcT<=0){lcT=.25;liveCards()}
       c.info(`סיבוב ${round+1}/4 · ${run.pi===0?'אתה הבורח':'בורח: '+NAMES[run.pi]}`.replace('אתה הבורח','תורך לברוח'))}}
     funT(dt);if(ended)land(dt);
     if(LV&&endP&&phase==='end'){const[b,X,Y,s]=endP,k=1-Math.exp(-16*dt);b.x+=(X-b.x)*k;b.h+=(Y-b.h)*k;run.x+=(X+s*20-run.x)*k;run.h+=(Y-run.h)*k;b.face=s;run.face=s}
     if(LV&&!ended)heal();
     if(LV&&phase!=='done'){netT-=dt;{/* a jump, a landing or a turn goes out at once, so the others see it on time */let ch='';for(const e of P)if(auth(e))ch+=(e.on?1:0)+(e.vh>0?'u':'d')+Math.sign(Math.round(e.vx/60));if(ch!==netC){netC=ch;netQ=1}}if(netT<=0||netQ&&netT<.05){netT=.09;netSend(netQ);netQ=0}}
     /* camera follows me */
     const me=P[0],tx=Math.max(-40,Math.min(WW+40-VWW,me.x-VWW/2)),th=Math.max(-20,Math.min(NF*FH+170-VWH,me.h-VWH*.4));camX+=(tx-camX)*Math.min(1,dt*6);camH+=(th-camH)*Math.min(1,dt*5);
     draw(dt);requestAnimationFrame(frame)};
    startRound();const me0=P[0];camX=Math.max(-40,Math.min(WW+40-VWW,me0.x-VWW/2));camH=Math.max(-20,Math.min(NF*FH+170-VWH,me0.h-VWH*.4));
    requestAnimationFrame(frame)};
})();
