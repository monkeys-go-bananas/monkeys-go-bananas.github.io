/* mini-game "capt" (מרוץ הקברניט, user spec 2026-12-21, landscape per user 19:10). Own file per the split rule. Shared core names come from window.__KX.
   Two linked screens: climbers (side view tower of 5 floors on the ship, barrels roll down in a zigzag) and the captain (top-down ship that always sails).
   The first monkey to stand on the small top platform becomes captain; a new one deposes the old one (back to the start). A rock or island hit deposes the captain.
   Winner = most time as captain in 3 minutes. Ship angle (-20..20) tilts the tower and speeds up / slows down barrels.
   Controls (user): climbers like the platformer: stick right/left/down/jump. Captain: tap or hold the right/left side of the screen.
   Coordinator advice approved by the user: #3 small window of the other screen, #4 a new captain gets a short time with no rock hits.
   Sailing direction (to the right on the landscape screen), sizes, colours, numbers and bots are mine. */
(()=>{const __K=window.__KX;const {SFX,FX,PLAYERS,pinfo}=__K;const rotImg=window.MINI?MINI.rot:window.rotImg;/* small monkeys are simple (games/mini.js) */
window.__GP['capt']=function(c){
 const A=c.arena,SUN=!!c.sun,PI=Math.PI,TAU=PI*2,rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
 /* LIVE: each phone runs its own monkey, the host runs the bots, the barrels and the empty ship; the captain's phone runs the ship */
 const LV=c.room&&c.room.msg?c.room:null,gs=i=>LV?LV.seat(i):i,own=e=>!LV||e.pi===0||(!LV.real(e.pi)&&LV.host),netP=e=>!!LV&&!own(e);let HOST=!LV||LV.host;
 let SR=Math.random;{let a=(LV?((((__K.M&&__K.M.room&&__K.M.room.seed)||777)^(((__K.M&&__K.M.k)||0)+29)*2654435761)>>>0):(Math.random()*4294967296)>>>0);SR=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
 const srnd=(a,b)=>a+SR()*(b-a);
 const LIM=window.__captLim||(SUN?140:110)/* user 2026-12-22 17:52: normal 1:50, sun 2:20 */,SV=SUN?225:150/* sun: the ship sails faster (user 22:09: fast, 1.5x) */,NAMES=PLAYERS.map(q=>q.name),CL=c.cols||PLAYERS.map(q=>q.color);
 /* ---------- tower (world units, h = up from the deck) ---------- */
 const CAPY=705,CAPX0=440,CAPX1=560;
 const POLY=[[[40,55],[190,0],[960,0]],[[105,150],[810,150],[960,205]],[[40,355],[190,300],[895,300]],[[105,450],[810,450],[960,505]],[[40,600],[895,600]],[[CAPX0,CAPY],[CAPX1,CAPY]]];
 const NP=POLY.length;
 const surfH=(i,px)=>{const p=POLY[i];if(px<p[0][0]||px>p[p.length-1][0])return null;for(let k=0;k<p.length-1;k++){const a=p[k],b=p[k+1];if(px<=b[0]){const u=(px-a[0])/(b[0]-a[0]||1);return a[1]+(b[1]-a[1])*u}}return p[p.length-1][1]};
 const slopeAt=(i,px)=>{const p=POLY[i];for(let k=0;k<p.length-1;k++){const a=p[k],b=p[k+1];if(px<=b[0])return(b[1]-a[1])/(b[0]-a[0]||1)}return 0};
 const RAMP=[{x:48,j:1},{x:952,j:-1},{x:48,j:1},{x:952,j:-1}];/* ramp top spot per floor and the way to jump */
 const G=1500,JV=595,WALK=190,BV=(SUN?165:145)*(window.__captBV||1);
 const STARTX=[880,880,880,880];/* user 2026-12-21 23:04: everyone starts at the same spot (players can't touch each other) */
 /* ---------- sea course (periodic, the same on every phone) ---------- */
 const L=12000,HW=200,p1=srnd(0,TAU),p2=srnd(0,TAU),p3=srnd(0,TAU);
 const cyF=v=>200*Math.sin(TAU*v/L+p1)+60*Math.sin(3*TAU*v/L+p2),safeF=v=>cyF(v)+70*Math.sin(4*TAU*v/L+p3);
 const OB=[],WV=[],WH=[];
 {let o=650;while(o<L-450){const n=SR()<(SUN?.5:.35)?2:1;for(let k=0;k<n;k++)for(let t=0;t<10;t++){const big=SR()<.28,r=big?srnd(38,50):srnd(15,26),xx=o+srnd(-40,40),y=cyF(xx)+srnd(-HW+r*.5,HW-r*.5);if(Math.abs(y-safeF(xx))<r+58)continue;if(OB.some(q=>Math.hypot(q.x-xx,q.y-y)<q.r+r+34))continue;OB.push({x:xx,y,r,big,v:Math.floor(SR()*4)});break}o+=SUN?srnd(180,280):srnd(210,330)}
  o=900;while(o<L-600){WV.push({x:o,y:cyF(o)+srnd(-110,110),w:srnd(110,160),s:SR()<.5?-1:1});o+=srnd(650,1050)}
  o=1500;while(o<L-700){const y=cyF(o)+srnd(-120,120);WH.push({x:o,y,r:72,s:SR()<.5?-1:1});for(let i=OB.length-1;i>=0;i--)if(Math.hypot(OB[i].x-o,OB[i].y-y)<OB[i].r+92)OB.splice(i,1);o+=srnd(SUN?900:1100,SUN?1400:1700)}}
 /* sun (user 2026-12-21 21:59): mystery crates on the sea, all look the same; the captain sails into one: speed or slowness for all climbing monkeys for 5 s */
 const PU=[];if(SUN){let o=1000;while(o<L-700){const y=safeF(o)+srnd(-75,75);if(!OB.some(q=>Math.hypot(q.x-o,q.y-y)<q.r+45)&&!WH.some(q=>Math.hypot(q.x-o,q.y-y)<q.r+30))PU.push({x:o,y});o+=srnd(550,850)}}
 /* SECRET (user 2026-12-21 22:20, sun only, no hint anywhere in the game): an opening in the right-hand bank (the bottom bank on screen) at course x KX, once per lap.
    A captain who sails into it enters the kraken run: 10 s, very fast, many rocks and tentacles; the end = a giant rock with Neptune's trident = the trident, then back to the deck start.
    Spot, look, speed and obstacles mine (coordinator picked ~600 m in; here the ship passes it ~27 s after the start and then every lap). */
 const KX=6000,KW=75,KLEN=4300,KV=430,KHW=175,KCLR=520;/* user 2026-12-22 00:09-00:11: ~1.2 s of clear sea first, easier dodging (gentler, wider clear path, smaller hit size); same 10 s length, nothing added */
 if(SUN){const ey=cyF(KX)+HW;for(let i=OB.length-1;i>=0;i--)if(Math.abs(OB[i].x-KX)<260&&OB[i].y>cyF(OB[i].x)-20)OB.splice(i,1);
  for(const arr of[WV,WH,PU])for(let i=arr.length-1;i>=0;i--)if(Math.abs(arr[i].x-KX)<420)arr.splice(i,1)}
 let KR=null;
 const krMake=()=>{const r=Math.random,ph=r()*TAU,pY=v=>70*Math.sin(v/700+ph)+25*Math.sin(v/300+ph*2),ob=[];
  for(let v=KCLR;v<KLEN-250;v+=rnd(100,150)){const n=r()<.55?2:1;for(let k=0;k<n;k++)for(let t=0;t<12;t++){const tent=r()<.38,rr=tent?14:rnd(16,30),y=rnd(-KHW+rr,KHW-rr);if(Math.abs(y-pY(v))<rr+72+(tent?46:0))continue;if(ob.some(q=>Math.hypot(q.x-v,q.y-y)<q.r+rr+30))continue;ob.push({x:v+rnd(-20,20),y,r:rr,tent,ph:r()*TAU,sw:tent?rnd(26,46):0});break}}
  return{x:0,y:KHW-75,a:0,t:0,ob,pY}};
 const krStart=()=>{KR=krMake();shake=.4;SFX.whoosh&&SFX.whoosh();say('🐙')};
 const krObY=(q)=>q.tent?q.y+Math.sin(T*2.6+q.ph)*q.sw:q.y;
 const krStep=(dt,st)=>{const k=KR;k.t+=dt;if(tapLeft){k.a+=tapLeft*3;tapLeft=0}k.a=cl(k.a+st*30*dt,-22,22);const r=k.a*PI/180;k.x+=Math.cos(r)*KV*dt;k.y+=Math.sin(r)*KV*dt;
  /* the real ship keeps sailing down the clear line, so everyone else sees a normal voyage; its lean follows my wheel */
  ship.x+=SV*dt;ship.y+=(safeF(ship.x+90)-ship.y)*Math.min(1,dt*1.5);ship.a=k.a;
  if(k.x>=KLEN){krWin();return}
  if(window.__captNoCrash)return;
  const c0=Math.cos(r),s0=Math.sin(r);for(const d of[-22,0,22]){const px=k.x+c0*d,py=k.y+s0*d;if(Math.abs(py)>KHW-12){window.__captKrWhy='wall';KR=null;crash();return}for(const q of k.ob){if(Math.abs(q.x-px)>60)continue;if(Math.hypot(q.x-px,krObY(q)-py)<q.r*.8+7){window.__captKrWhy=(q.tent?'tent ':'rock ')+Math.round(k.x);KR=null;crash();return}}}};
 const krWin=()=>{KR=null;const st=__K.state;try{const real=typeof __K.realM==='function'?__K.realM():true;if(st&&real&&!st.owned.includes('trident')){st.owned.push('trident');__K.save&&__K.save();setTimeout(()=>window.achToast&&achToast({name:'פריט סודי: הקלשון של נפטון',desc:'אפשר ללבוש אותו בעמוד הקוף שלי'}),400)}}catch(_){}
  (window.__captAch=window.__captAch||[]).push('trident');FX.confetti&&FX.confetti(W/2,H*.3,{n:80});SFX.win&&SFX.win();
  const e=capE();if(!e)return;const q=capQ+1;applyCap(-1,q,'kr');if(LV)LV.msg('cr',{s:gs(e.pi),q})};
 const got=new Set();let puK='',puT=0;
 /* achievements (user 2026-12-21 22:17), only for my own monkey on my own phone; unlockAch itself ignores practice/friend games */
 const AC={n:0,term:0,steady:0,wh:0,inWh:false,clean:false};
 const ua=id=>{(window.__captAch=window.__captAch||[]).includes(id)||window.__captAch.push(id);if(!window.unlockAch)return;const st=__K.state,had=!!(st&&st.ach&&st.ach[id]);unlockAch(id);if(!had&&st&&st.ach&&st.ach[id]){FX.confetti&&FX.confetti(W/2,H*.25,{n:70});[523,659,784,1047].forEach((f,i)=>setTimeout(()=>SFX.pluck&&SFX.pluck(f,.45),i*120))}};
 const near=(arr,x0,x1,fn)=>{const k0=Math.floor(x0/L),k1=Math.floor(x1/L);for(let k=k0;k<=k1;k++){const off=k*L;for(const q of arr){const qx=q.x+off;if(qx>=x0&&qx<=x1)fn(q,qx)}}};
 /* ---------- players ---------- */
 const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
 const P=[0,1,2,3].map(i=>({eq:(typeof pinfo==='function'?pinfo(i).eq:null)||{},pi:i,x:STARTX[gs(i)&3],h:0,vx:0,vh:0,on:0,face:-1,col:CL[i],jh:false,drop:0,dropI:-1,stun:0,imm:0,kb:0,sq:0,cap:false,capT:0,best:0,clT:0,
  ai:{air:0,miss:Math.random(),wait:0,ft:rnd(.15,.5),sp:i?rnd(.8,.96):1,pz:rnd(2,6)}}));
 /* ---------- game state ---------- */
 let phase='cd',pt=0,T=0,left=LIM,ended=false,last=performance.now(),camH=-120,shake=0,capS=-1,capQ=0,capChgT=-9,capRun=0,prot=0,tilt=0,barrels=[],bId=0,bT=1.2,fx=[],toast=null,warnT=0,warnTxt='';
 const ship={x:0,y:safeF(0),a:0,m:1,py:0};
 const capE=()=>capS>=0?P[LV?LV.loc(capS):capS]:null;
 window.__capt={get KR(){return KR},KX,KW,krGo:()=>{if(P[0].cap)krStart()},pu:k=>applyPU(k,-1-Math.random()),PU,got,get puT(){return puT},grant:s=>grant(s),P,ship,get barrels(){return barrels},get capS(){return capS},get phase(){return phase},get ended(){return ended},OB,WV,WH,cyF,safeF,LV:!!LV,gs};
 /* ---------- input ---------- */
 const PH=matchMedia('(pointer:coarse)').matches;
 A.style.background='#7fd0ff';A.style.direction='ltr';
 A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
 let SG=null;const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.25:1.75,devicePixelRatio||1),FPS=window.__captFps!=null?window.__captFps:PH?30:0;let lastD=0,W=0,H=0,S1=1,S2=1,tower=null;
 let keys={},stick={l:0,r:0,j:0,d:0},jbtn=0,steerT={l:0,r:0},steerTap=0;
 const kd=e=>{if(!c.alive()){off();return}const k=e.code;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS'].includes(k)){e.preventDefault();if(!keys[k]){if(k==='ArrowLeft'||k==='KeyA')steerTap-=1;if(k==='ArrowRight'||k==='KeyD')steerTap+=1}keys[k]=true}};
 const ku=e=>{keys[e.code]=false};
 const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};addEventListener('keydown',kd);addEventListener('keyup',ku);
 /* phone: left half = movement stick like the platformer (right/left walk, up jump; down does nothing since user 21:03); right half = jump button. While captain: left half / right half steer */
 const stk={b:null,k:null},jb={b:null};
 if(PH){const b=document.createElement('div'),k=document.createElement('div');b.style.cssText='position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:#ffffff26;border:2px solid #ffffff70;pointer-events:none;z-index:5';
  k.style.cssText='position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#ffffffcc';b.appendChild(k);A.appendChild(b);stk.b=b;stk.k=k;
  const j=document.createElement('div');j.style.cssText='position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffe58a,#f5a623);border:3px solid #fff;box-shadow:0 4px 0 #b86d00;pointer-events:none;z-index:5;display:flex;align-items:center;justify-content:center;font:900 15px GalG,GalSans,system-ui;color:#7a3c00';/* user 2026-12-21 22:41: just an up arrow, no text */j.innerHTML='<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 3L3 13h6v8h6v-8h6z" fill="#fff" stroke="#7a3c00" stroke-width="2" stroke-linejoin="round"/></svg>';A.appendChild(j);jb.b=j}
 let LS=null,JS=null;const JR=46,FG=new Map();/* CAPTSTICK: the fingers that are down now and where */
 const homeS=()=>{if(!stk.b)return;stk.b.style.left='84px';stk.b.style.top=(A.clientHeight-84)+'px';stk.b.style.opacity='.55';stk.k.style.transform='';stick.l=stick.r=stick.j=stick.d=0};
 const homeJ=()=>{if(!jb.b)return;jb.b.style.left=(A.clientWidth-78)+'px';jb.b.style.top=(A.clientHeight-78)+'px';jb.b.style.opacity='.8'};
 const grab=(id,px,py)=>{LS={id,ox:px,oy:py};stk.b.style.left=px+'px';stk.b.style.top=Math.max(70,py)+'px';stk.b.style.opacity='1'};
 /* the wheel was lost or won: the stick starts afresh. A thumb that still steers becomes the stick at once, with no need to lift it */
 const freshCtl=cap=>{if(!PH)return;LS=JS=null;jbtn=0;steerT.l=steerT.r=0;steerTap=0;homeS();if(jb.b){jb.b.style.opacity='.8';jb.b.style.transform=''}if(cap)return;const w=A.clientWidth/2;for(const[id,q]of FG)if(q[0]<w)grab(id,q[0],q[1])};
 const showCtl=on=>{if(stk.b)stk.b.style.display=on?'':'none';if(jb.b)jb.b.style.display=on?'':'none'};
 if(PH){homeS();homeJ();
  A.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;e.preventDefault();const r=A.getBoundingClientRect(),px=e.clientX-r.left,py=Math.max(70,e.clientY-r.top);try{A.setPointerCapture(e.pointerId)}catch(_){}FG.delete(e.pointerId);FG.set(e.pointerId,[px,py]);
   if(P[0].cap){const s=px<r.width/2?'l':'r';steerT[s]=e.pointerId;steerTap+=s==='l'?-1:1;return}
   if(px<r.width/2){/* a new finger always takes the stick: an old one whose end never came can't hold it */homeS();grab(e.pointerId,px,py)}
   else{JS=e.pointerId;jbtn=1;jb.b.style.opacity='1';jb.b.style.transform='scale(.92)'}});
  A.addEventListener('pointermove',e=>{const q=FG.get(e.pointerId);if(!q&&(!LS||LS.id!==e.pointerId))return;const r=A.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;if(q){q[0]=px;q[1]=py}if(!LS||LS.id!==e.pointerId)return;let dx=px-LS.ox,dy=0;/* user 2026-12-21 22:08: the stick only moves left/right; jump is the button on the right */if(Math.abs(dx)>JR){dx=Math.sign(dx)*JR;LS.ox=px-dx;stk.b.style.left=LS.ox+'px'}
   stk.k.style.transform=`translate(${dx}px,${dy}px)`;const nx=dx/JR,ny=dy/JR;stick.r=nx>.35?1:0;stick.l=nx<-.35?1:0;stick.d=0;stick.j=0});
  const up=e=>{FG.delete(e.pointerId);if(LS&&LS.id===e.pointerId){LS=null;homeS()}if(JS===e.pointerId){JS=null;jbtn=0;if(jb.b){jb.b.style.opacity='.8';jb.b.style.transform=''}}if(steerT.l===e.pointerId)steerT.l=0;if(steerT.r===e.pointerId)steerT.r=0};
  A.addEventListener('pointerup',up);A.addEventListener('pointercancel',up);A.addEventListener('lostpointercapture',up);A.style.touchAction='none'}
 else{/* computer: the mouse can also steer (left / right half) */
  cv.addEventListener('pointerdown',e=>{if(!P[0].cap||e.button!==0)return;const r=A.getBoundingClientRect(),s=e.clientX-r.left<r.width/2?'l':'r';steerT[s]=1;steerTap+=s==='l'?-1:1});
  addEventListener('pointerup',()=>{steerT.l=steerT.r=0})}
 const myInput=()=>({l:keys.ArrowLeft||keys.KeyA||stick.l?1:0,r:keys.ArrowRight||keys.KeyD||stick.r?1:0,j:keys.ArrowUp||keys.KeyW||keys.Space||stick.j||jbtn?1:0,d:keys.ArrowDown||keys.KeyS||stick.d?1:0});
 const mySteer=()=>{const l=keys.ArrowLeft||keys.KeyA||steerT.l?1:0,r=keys.ArrowRight||keys.KeyD||steerT.r?1:0;return r-l};
 /* ---------- helpers ---------- */
 const fmt=t=>{t=Math.max(0,Math.floor(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 const say=(txt,col,w)=>{toast={txt,col:col||'#fff',t:1.2,w:w||0}};
 const floorOf=e=>{let b=0;for(let i=0;i<5;i++)if(e.h>=POLY[i][1][1]-30)b=i;return b};
 const toStart=e=>{e.cap=false;e.x=STARTX[gs(e.pi)&3];e.h=0;e.on=0;e.vx=0;e.vh=0;e.stun=0;e.imm=1.2;e.face=-1;e.drop=0;e.fly=null};
    /* a joke's sound that comes up often plays only some of the times, the picture always (user 2026-12-26): true once, then after lo..hi silent ones */
    const JNOW=(lo,hi,k=0)=>()=>{if(k-->0)return false;k=lo+Math.floor(Math.random()*(hi-lo+1));return true};
    /* one short recorded sound kept inside this file (the user's jokes, 2026-12-26): opened once at the start of the game */
    const JSND=b64=>{let B=null;try{const a=__K.sac();if(a){const t=atob(b64),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);const pr=a.decodeAudioData(u.buffer,b=>{B=b},()=>{});if(pr&&pr.catch)pr.catch(()=>{})}}catch(e){}
     return(v=1,r=1,D=0)=>{try{const a=__K.sac();if(!a||!B)return()=>{};const s=a.createBufferSource(),g=a.createGain(),T=a.currentTime;s.buffer=B;s.playbackRate.value=r;g.gain.value=v;s.connect(g).connect(__K.OUT(a));s.start(T);if(D){g.gain.setValueAtTime(v,T+D*.7);g.gain.linearRampToValueAtTime(0,T+D);s.stop(T+D)}return()=>{try{const n=a.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(v,n);g.gain.linearRampToValueAtTime(0,n+.06);s.stop(n+.08)}catch(e){}}}catch(e){return()=>{}}}};
 /* sick from the wheel (user 2026-12-26): a monkey that just lost the wheel turns green and throws up green juice on the deck for a second. It walks, jumps and gets hit exactly as always: nothing here touches the rules */
 const bfS=JSND('SUQzBAAAAAAtTVRTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQBHRU9CAAAtKgAAA2FwcGxpY2F0aW9uL2MycGEAYzJwYQBjMnBhIG1hbmlmZXN0IHN0b3JlAAAAFn9qdW1iAAAAHmp1bWRjMnBhABEAEIAAAKoAOJtxA2MycGEAAAAWWWp1bWIAAABHanVtZGMybWEAEQAQgAAAqgA4m3EDdXJuOmMycGE6MDg4ZGFjMjYtNzgyYS00NTFkLWE3MWYtMmQ1YWI5ZjM3N2VjAAAAA5RqdW1iAAAAKWp1bWRjMmFzABEAEIAAAKoAOJtxA2MycGEuYXNzZXJ0aW9ucwAAAAC5anVtYgAAAERqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmluZ3JlZGllbnQudjMAAAAAGGMyc2in+3j78LqSTu2aZEDbwEtvAAAAbWNib3KjaWRjOmZvcm1hdGphdWRpby9tcGVnamluc3RhbmNlSUR4LHhtcDppaWQ6MDQ2MjVmNmUtMmEzMS00ODNjLTkyMTQtZTRjM2VkMDdjNjg5bHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaGq9o3vsgtc/W9rAv+UFX9oAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIDKA7M75l0/kwguq4mH0sxF3fhzMjcyC0xYYPTFLvl86pGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2ggC7NlV7wCABNcslZxEKccAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggQVc48yGOaZzluxqY7rCGK2aLliD4oSmvYW93oBrYsa5kbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYWGZsZW5ndGgZFn8AAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTowODhkYWMyNi03ODJhLTQ1MWQtYTcxZi0yZDVhYjlmMzc3ZWMvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDozNDYyZDBiOS0yZGFhLTRiODAtODVlOC1jNzYzY2U0Y2FkMGRyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggMoDszvmXT+TCC6riYfSzEXd+HMyNzILTFhg9MUu+XzqiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIPSNhBPzxL+h+Q4uAXrVxqARh4s2jN0wIjuWf2welplwomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIOqOWrGWvbkM+6nndOR3xldnCK3kjecg2rKVglwLMPuRdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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RXOE+/EWAEyFUGy7eAZK4+15cOzMFGbVbDpcAjyaqq0gomMcdexrqTfnSpGrfz1LZmaMdbhqq/V43D2dQqrVn/0umFEtz/vD42pfxmFeWvxu+xlr/SjM//s4xOaDSoCHJCwYdBGHMKLFpIy5yk1XVGz2OqpQVEsNgAshp8EYetmgDBM3AI9AQcpjhAUcHz21EkBkxpK1VsnQ1Jlhl2GrBQwMGhrP+WZfyUv+WyzI7JZY5MtQyZZZHIyNQwOl9n+TWOTWyxyZZDL///NZf8jVlDAg4kGqr/ytMwTTTRVdYrVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s4xO0DC7VtFEyYY0mhLGDFow2hVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s4xOuCC6V+/MwwYIGdKRjJsw0hVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s4xJ4DwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'),BF0=.3,BF1=1.35,PUD=[],barf=e=>{window.SHM&&SHM('barf',e.pi,0.75,()=>!CV()&&[W/2+(e.x+e.face*8-camX)*S1,H-(e.h+27-camH)*S1,113*S1],SG);e.bf=0;e.be=0;e.bd=.05},bfMe=e=>e.pi===0||!P[0].cap;
 const bfTick=dt=>{for(const e of P){if(e.bf==null)continue;const o=e.bf;e.bf+=dt;if(e.cap||ended||e.bf>2){e.bf=null;continue}if(o<.12&&e.bf>=.12&&bfMe(e))bfS(e.pi===0?.8:.3);
   /* puddles where the juice lands */if(e.bf>BF0+.15&&e.bf<BF1+.15&&(e.bd-=dt)<=0){const X=e.x+e.face*36,f=bfFl(X,e.h);if(f!=null){const q=PUD.find(p=>Math.abs(p.x-X)<20&&Math.abs(p.h-f)<6);if(q)q.s=Math.min(1.25,q.s+.13),q.t=0;else if(PUD.push({x:X,h:f,s:.55,t:0})>8)PUD.shift()}e.bd=.1}}
  for(let i=PUD.length-1;i>=0;i--)if((PUD[i].t+=dt)>3.2)PUD.splice(i,1)},
  bfFl=(X,h)=>{for(let i=5;i>=0;i--){const q=surfH(i,X);if(q!=null&&q<=h+8)return q}return null},
  /* 0..1: how green the monkey is, and how far it leans forward */bfG=e=>e.bf==null?0:Math.min(1,e.bf/.2,Math.max(0,(2-e.bf)/.5)),bfL=e=>e.bf==null?0:e.bf<BF0?-e.face*.16*e.bf/BF0:e.bf<BF1?e.face*(.2+.03*Math.sin(T*40)):0,
  bfCol=e=>{const g=bfG(e),r=Math.round(255-g*125),b=Math.round(255-g*165);return r<<16|255<<8|b},
  pudArt=g=>{g.fillStyle='#2f7a14';g.beginPath();g.ellipse(0,0,24,5.4,0,0,7);g.fill();g.fillStyle='#7fdc2e';g.beginPath();g.ellipse(0,-.8,22.4,4.2,0,0,7);g.ellipse(-20,1.6,5,2,0,0,7);g.ellipse(19,2,6,2.1,0,0,7);g.fill();g.fillStyle='#d8ff9a';g.beginPath();g.ellipse(-8,-2,7,1.2,-.05,0,7);g.ellipse(7,-1.6,3,.8,0,0,7);g.fill();g.fillStyle='#ffa03a';for(const[a,b]of[[-13,.6],[3,.8],[12,-.6]]){g.beginPath();g.ellipse(a,b,1.8,1.1,.4,0,7);g.fill()}};
 const gPud=G=>{for(const p of PUD)G.put(G.pic('pud',60,14,30,7,S1*G.D*1.2,pudArt),p.x-500,-p.h,p.s,Math.min(1,p.s),0,Math.min(1,(3.2-p.t)/.7),.7)},
  gBarf=(G,e,px,py,dt)=>{if(e.bf==null||e.bf<BF0||e.bf>BF1)return;const f=bfFl(e.x+e.face*36,e.h),dr=Math.max(4,27+(f==null?200:e.h-f));e.be+=dt*(G.calm()?26:70);while(e.be>1){e.be--;const vy=rnd(-50,10),d=Math.min(.8,(-vy+Math.sqrt(vy*vy+2*620*dr))/620);
   G.add({k:'disc',x:px+e.face*(NL?NB[0]:13)+e.vx*dt,y:py-(NL?NB[1]:27)+rnd(-2,2),vx:e.face*rnd(60,120)+e.vx*.8,vy,g:620,s:rnd(5,9),s1:rnd(7,11),d,c:[0x7fdc2e,0x5cbf1e,0xb6f25a][Math.random()*3|0],a:1,lit:.8})}
   G.spr('disc',px+e.face*(NL?NB[0]:13),py-(NL?NB[1]-1:26),9,8,0,0x5cbf1e,1,0,.8)};
 /* the same without the graphics card */
 const oBarf=(e,px,py)=>{if(e.bf==null||e.bf<BF0||e.bf>BF1)return;const f=e.face,u=Math.min(1,(e.bf-BF0)/.2);x.lineCap='round';for(const[c2,w]of[['#2f7a14',9],['#7fdc2e',6]]){x.strokeStyle=c2;x.lineWidth=w*S1;x.beginPath();x.moveTo(px+f*12*S1,py-26*S1);x.quadraticCurveTo(px+f*(12+22*u)*S1,py-28*S1,px+f*(12+24*u)*S1,py-26*(1-u)*S1);x.stroke()}},
  oPud=()=>{for(const p of PUD){x.save();x.globalAlpha=Math.min(1,(3.2-p.t)/.7);x.translate(LX(p.x),LY(p.h));x.scale(S1*p.s,S1*Math.min(1,p.s));pudArt(x);x.restore()}};
 /* captain changes (the host decides who gets the wheel; everyone applies) */
 const applyCap=(s,q,why)=>{const old=capE();capQ=q;capChgT=T;if(old&&(s<0||gs(old.pi)!==s)){if(own(old))toStart(old);else old.cap=false;if(why!=='kr')barf(old);if(old.pi===0){KR=null;say(why==='kr'?'🔱':why==='crash'?'💥':'💨');showCtl(true);freshCtl(0)}}
  capS=s;capRun=0;const ne=capE();if(ne){/* user 2026-12-21 21:03: everyone else on the top floor is thrown to the start of the floor below */
   shake=Math.max(shake,.45);/* user 2026-12-21 22:44: a shake throws everyone on the last floor AND the one before it; they really fly through the air (no teleport) to the start of the floor before the last one */
   for(const o of P){if(o===ne||o.cap||!own(o))continue;if(o.on===4||o.on===3||(o.on<0&&o.h>=430)){const tx=150+rnd(-12,12);o.fly={x0:o.x,h0:o.h,tx,t:0,T:.42+Math.abs(tx-o.x)/3000};o.on=-1;o.vx=0;o.vh=0;o.face=Math.sign(tx-o.x)||-1;o.stun=0;o.imm=o.fly.T+.9;o.kb=o.fly.T;fx.push({k:'poof',x:o.x,h:o.h+20,t:0});if(o.pi===0)say('💨')}}
   ne.cap=true;ne.x=500;ne.h=CAPY;ne.on=5;ne.vx=0;ne.vh=0;prot=2.5;if(ne.pi===0){AC.term=0;AC.steady=0;AC.wh=0;AC.inWh=false;if(++AC.n>=3)ua('capt_climb3')}/* #4: a new captain gets 2.5 s with no rock hits */
   if(ne.pi===0){say('',ne.col,1);showCtl(false);freshCtl(1);jbtn=0;stick.l=stick.r=stick.j=stick.d=0}else say('',ne.col,1);SFX.pop&&SFX.pop()}
  else if(why==='crash'){shake=.5;SFX.boom&&SFX.boom();if(!(old&&old.pi===0))say('💥')}};
 const grant=s=>{if(s===capS||ended)return;const q=capQ+1;applyCap(s,q,'new');if(LV)LV.msg('cp',{s,q,x:Math.round(ship.x),y:Math.round(ship.y)})};
 const claim=e=>{if(e.clT>0)return;e.clT=.35;const s=gs(e.pi);if(HOST)grant(s);else LV.msg('cl',{s})};
 const crash=()=>{const e=capE();if(!e)return;const q=capQ+1;applyCap(-1,q,'crash');ship.a=0;if(LV)LV.msg('cr',{s:gs(e.pi),q})};
 /* ---------- barrels ---------- */
 const spawnB=(id,g)=>{barrels.push({id,x:70,h:600,dir:1,on:4,vh:0,vx:0,rot:0,cx:0,ch:0,g:g?1:0});};
 const boomB=(b,v)=>{const i=barrels.indexOf(b);if(i>=0)barrels.splice(i,1);fx.push({k:'poof',ball:1,x:b.x,h:b.h+14,t:0});SFX.boom&&SFX.boom()};
 const stepB=(b,dt)=>{const tf=cl(1+.75*(tilt/20)*b.dir,.35,1.9);/* ship lean: same way = faster, the other way = slower */
  if(b.on>=0){const sl=slopeAt(b.on,b.x);if(sl!==0)b.dir=sl>0?-1:1;const sp=BV*tf*(sl!==0?1.35:1);b.x+=b.dir*sp*dt;b.rot+=b.dir*sp*dt/17;const hh=surfH(b.on,b.x);if(hh==null){b.vx=b.dir*sp*.35;b.vh=0;b.on=-1}else b.h=hh}
  else{const ph=b.h;b.vh-=G*dt;b.h+=b.vh*dt;b.x+=b.vx*dt;b.rot+=b.dir*dt*7;for(let i=0;i<5;i++){const sh=surfH(i,b.x);if(sh!=null&&ph>=sh-3&&b.h<=sh){b.h=sh;b.on=i;break}}}
  if(b.cx){b.x+=b.cx*Math.min(1,dt*6);b.h+=b.ch*Math.min(1,dt*6);b.cx*=1-Math.min(1,dt*6);b.ch*=1-Math.min(1,dt*6)}
  return b.h>-160&&b.x<1120&&b.x>-120};
 /* ---------- climbers ---------- */
 const step=(e,k,dt)=>{e.imm=Math.max(0,e.imm-dt);e.clT=Math.max(0,e.clT-dt);e.kb=Math.max(0,e.kb-dt);e.sq=Math.max(0,e.sq-dt);
  if(e.cap){e.x=500;e.h=CAPY;e.on=5;e.vx=0;e.vh=0;return}
  if(e.fly){/* thrown by the shake: a fast fixed arc to the start of the floor before the last (user 22:44-22:45) */const f=e.fly;f.t+=dt;const u=Math.min(1,f.t/f.T),th=surfH(3,f.tx);e.x=f.x0+(f.tx-f.x0)*u;e.h=f.h0+(th-f.h0)*u+70*4*u*(1-u);if(u>=1){e.fly=null;e.on=3;e.h=th;e.sq=.12;e.stun=.25}return}
  if(e.stun>0){e.stun-=dt;k={l:0,r:0,j:0,d:0}}
  const ax=(k.r?1:0)-(k.l?1:0);if(e.stun<=0){const tv=ax*WALK*(window.__captAuto||e.pi?e.ai.sp:1)*(puT>0?(puK==='f'?1.55:.5):1);e.vx+=(tv-e.vx)*Math.min(1,dt*(e.on>=0?14:6))}else e.vx*=1-Math.min(1,dt*.6);
  if(ax&&e.stun<=0)e.face=ax;
  if(e.on>=0&&e.stun<=0){if(k.j&&!e.jh){e.vh=JV;e.on=-1;e.jh=true;SFX.hop&&e.pi===0&&SFX.hop()}}/* user 2026-12-21 21:03: down no longer drops through a floor */
  if(!k.j)e.jh=false;e.drop=Math.max(0,e.drop-dt);
  e.x+=e.vx*dt;e.x=cl(e.x,44,956);
  if(e.on>=0){const hh=surfH(e.on,e.x);if(hh==null){e.on=-1;e.vh=0}else e.h=hh}
  if(e.on<0){const ph=e.h;e.vh-=G*dt;e.h+=e.vh*dt;if(e.vh<=0)for(let i=NP-1;i>=0;i--){if(e.drop>0&&i===e.dropI)continue;const sh=surfH(i,e.x);if(sh!=null&&ph>=sh-4&&e.h<=sh){e.h=sh;e.on=i;e.vh=0;e.sq=.12;break}}
   if(e.h<-120)toStart(e)}
  e.best=Math.max(e.best,floorOf(e));
  if(e.pi===0){if(e.on===0)AC.clean=true;if(e.on===5&&AC.clean){AC.clean=false;ua('capt_clean')}}
  if(e.on===5&&e.stun<=0&&!e.cap&&phase==='play')claim(e);
  /* barrels (whoever owns the monkey decides the hit) */
  if(e.imm<=0)for(const b of barrels){const R2=b.g?23:17;if(Math.abs(b.x-e.x)<R2+9&&b.h+R2*1.9>e.h+4&&b.h<e.h+50){const v=gs(e.pi);
    if(b.g){/* user 2026-12-21 22:00: the giant barrel never breaks; it throws you back faster than it rolls, so it can catch you again unless you jump */if(e.pi===0)AC.clean=false;e.vx=b.dir*470;e.vh=300;e.on=-1;e.stun=.55;e.imm=.45;e.kb=.6;e.face=-b.dir;if(e.pi===0)window.SHB&&SHB();fx.push({k:'bonk',x:e.x,h:e.h+40,t:0});SFX.boom&&e.pi===0&&SFX.boom();if(LV)LV.msg('gh',{v,d:b.dir});break}
    if(e.stun>0)continue;knock(e,b.dir);boomB(b);if(LV)LV.msg('bx',{id:b.id,v,d:b.dir});break}}};
 const knock=(e,d)=>{if(e.pi===0)AC.clean=false;e.vx=d*330;e.vh=340;e.on=-1;e.stun=.7;e.imm=1.4;e.kb=.6;e.face=-d;window.SHM&&SHM('ball',e.pi,0.16,()=>!e.cap&&!CV()&&[W/2+(e.x-camX)*S1,H-(e.h+38-camH)*S1,110*S1,e.face,24],SG);};
 /* bots: walk to the ramp top of their floor and jump up; jump over barrels that come close (sometimes they miss); on the top floor go under the wheel and jump */
 const botThink=(e,dt)=>{const k={l:0,r:0,j:0,d:0},a=e.ai;if(e.cap)return k;
  if(e.on<0){if(a.air)k[a.air>0?'r':'l']=1;return k}a.air=0;
  const fl=Math.min(e.on,4);let tx;if(fl<4)tx=RAMP[fl].x;else tx=500+(e.pi-1.5)*14;
  a.pz-=dt;if(a.pz<=0&&e.on>=0){a.pz=rnd(3,8);if(Math.random()<.5)a.wait=rnd(.2,.7)}if(a.wait>0){a.wait-=dt}else if(Math.abs(tx-e.x)>6)k[tx>e.x?'r':'l']=1;
  if(fl<4){const rp=RAMP[fl];if(Math.abs(e.x-rp.x)<14&&slopeAt(fl,e.x)!==0){k.j=1;a.air=rp.j;k[rp.j>0?'r':'l']=1;k[rp.j>0?'l':'r']=0}}
  else if(Math.abs(e.x-tx)<30&&e.on===4){k.j=1;a.air=0}
  /* barrel ahead on my floor */
  for(const b of barrels){if(b.on<0&&b.h>e.h+60)continue;if(Math.abs(b.h-e.h)>40)continue;const dx=b.x-e.x,vb=b.on>=0?b.dir*BV:b.vx,ve=e.vx,cs=-(Math.sign(dx)||1)*(vb-ve);if(cs<=0)continue;const tt=(Math.abs(dx)-24)/cs;
   if(tt<a.ft&&tt>-0.05){if(a.miss<(window.__captBotMiss!=null?window.__captBotMiss:.22)){}else{k.j=1;a.air=k.r?1:k.l?-1:0}a.miss=Math.random();a.ft=rnd(.14,.42);break}}
  return k};
 /* ---------- ship ---------- */
 const shipPts=()=>{const r=ship.a*PI/180,c0=Math.cos(r),s0=Math.sin(r);return[-22,0,22].map(d=>[ship.x+c0*d,ship.y+s0*d])};
 const hitTest=()=>{for(const [px,py] of shipPts()){if(Math.abs(py-cyF(px))>HW-14)return true;let hit=false;near(OB,px-60,px+60,(q,qx)=>{if(Math.hypot(qx-px,q.y-py)<q.r*(q.big?.86:.92)+9)hit=true});if(hit)return true}return false};
 let botErr=0,botErrDir=0,botErrNext=rnd(7,16);
 const botSteer=dt=>{const look=ship.x+SV*ship.m*.95;let ty=safeF(look);near(PU,ship.x+60,ship.x+380,(q,qx)=>{if(!got.has(Math.round(qx))&&Math.abs(q.y-ship.y)<130)ty=q.y});const want=cl(Math.atan2(ty-ship.y,SV*ship.m*.95)*180/PI,-20,20);
  botErrNext-=dt;if(botErrNext<=0&&botErr<=0){botErr=rnd(.5,1.2)*(.8+ship.m*.35);botErrDir=Math.random()<.5?-1:1;botErrNext=rnd(6,15)}
  if(botErr>0){botErr-=dt;return botErrDir}const d=want-ship.a;return Math.abs(d)<1.5?0:Math.sign(d)};
 /* TESTER CHEAT (user 2026-12-21 23:42, code from the coordinator): practice only, as a climber: stick right, right, left, left, right, left, right, left, then jump 3 times, all within 10 s (a held stick = one push).
    Makes me the captain with the ship at 550 m, 50 m before the secret opening. */
 const CH_SEQ='RRLLRLRLJJJ';let chT=[],chK='',chPrev={l:0,r:0,j:0};
 const chFeed=k=>{for(const [n,c] of [['r','R'],['l','L'],['j','J']]){if(k[n]&&!chPrev[n]){chK+=c;chT.push(T);if(chK.length>CH_SEQ.length){chK=chK.slice(-CH_SEQ.length);chT=chT.slice(-CH_SEQ.length)}
   if(chK===CH_SEQ&&T-chT[0]<=10){chK='';chT=[];chGo()}}chPrev[n]=k[n]?1:0}};
 let chUsed=false;const chGo=()=>{if(LV||(typeof __K.realM==='function'&&__K.realM())||phase!=='play')return;chUsed=true;grant(gs(0));ship.x=5500;ship.y=cyF(5500)+110;/* on the right-hand side of the course so a hard right reaches the opening; the new-captain protection covers the approach */ship.a=0;camY2=ship.y;say('🧪')};
 let tapLeft=0,wvIn=null;const WVW=60,WVV=200;
 const stepShip=(dt,mine,st)=>{/* mine: I run the ship. st: -1..1 steering (null = empty wheel: the ship sails itself straight down the clear line, 0 lean) */
  const v=SV*ship.m;
  if(st===null){const look=ship.x+v*.6;ship.y+=(safeF(look)-ship.y)*Math.min(1,dt*1.2);ship.a+=(0-ship.a)*Math.min(1,dt*3);ship.x+=v*dt;ship.py=0;return}
  if(tapLeft){ship.a+=tapLeft*3;tapLeft=0}
  ship.a+=st*24*dt;ship.a=cl(ship.a,-20,20);
  const r=ship.a*PI/180;ship.x+=Math.cos(r)*v*dt;ship.y+=Math.sin(r)*v*dt+ship.py*dt;ship.py*=1-Math.min(1,dt*1.6);
  /* waves push the angle and the path, whirlpools turn and pull (no crash) */
  /* user 2026-12-21 22:50: a drift strip carries the ship along fast and smoothly while it is inside (no kick, no lean) */{let inW=null;near(WV,ship.x-WVW,ship.x+WVW,(q,qx)=>{if(Math.abs(ship.x-qx)<WVW&&Math.abs(ship.y-q.y)<q.w)inW=q});if(inW){ship.y+=inW.s*WVV*dt;if(wvIn!==inW){wvIn=inW;SFX.whoosh&&SFX.whoosh()}}else wvIn=null}
  near(WH,ship.x-90,ship.x+90,(q,qx)=>{const d=Math.hypot(qx-ship.x,q.y-ship.y);if(d<q.r){const k=1-d/q.r;ship.a=cl(ship.a+q.s*34*k*dt,-20,20);ship.y+=(q.y-ship.y)*.9*k*dt}});
  if(mine&&capE()&&phase==='play')near(PU,ship.x-50,ship.x+50,(q,qx)=>{const id=Math.round(qx);if(!got.has(id)&&Math.hypot(qx-ship.x,q.y-ship.y)<36){const r0=Math.random(),k=r0<1/3?'f':r0<2/3?'s':'g';applyPU(k,id);if(LV)LV.msg('pu',{x:id,k})}});
  if(mine&&SUN&&!KR&&phase==='play'&&capE()&&capE().pi===0){const kx=((ship.x%L)+L)%L;if(Math.abs(kx-KX)<KW&&ship.y>cyF(ship.x)+HW-34){krStart();return}}
  if(mine&&prot<=0&&phase==='play'&&!window.__captNoCrash&&hitTest())crash()};
 let ghT=0;
 const applyPU=(k,id)=>{got.add(id);if(k==='g'){/* giant barrel (user 22:00) */ghT=2.5;if(!P[0].cap){say('');toast.gb=1};SFX.pop&&SFX.pop();if(HOST){bId++;spawnB(bId,1);if(LV)LV.msg('bs',{id:bId,g:1})}return}puK=k;puT=5;if(!P[0].cap)say(k==='f'?'⚡':'🐌');SFX.pop&&SFX.pop()};
 /* ---------- drawing: shared bits ---------- */
 const drawMonkey=(e,px,py,K,face)=>{const RI=window.rotImg&&(rotImg(e.eq,null,face>0?90:270,0,1,e.on>=0&&Math.abs(e.vx)>20?Math.round(Math.sin(T*14)*2)*12:(e.on<0?24:12),1)||rotImg(e.eq,null,face>0?90:270,0,1,0,1));
  if(RI){const PK=PKS[e.eq.kind]||1,k2=K*PK,sq=1-e.sq*1.5;x.save();x.translate(px,py);if(e.pi===0&&window.DNC)DNCX(x,162*K);if(e.kb>0)x.rotate(-face*Math.min(.6,e.kb));else if(e.bf!=null)x.rotate(bfL(e));x.scale(2-sq,sq);x.drawImage(RI,-52*k2,-162*k2+2,104*k2,162*k2);x.restore()}
  else{x.fillStyle=e.col;x.beginPath();x.ellipse(px,py-20*K/.3,9*K/.3,20*K/.3,0,0,7);x.fill()}};
 const wheel=(cx,cy,R,rot,glow)=>{const im=nIm('wheel');if(im){const u=R*1.02*1.55;x.save();x.translate(cx,cy);x.rotate(rot);x.drawImage(im,-u,-u,2*u,2*u);x.restore();return}x.save();x.translate(cx,cy);if(glow){x.shadowColor='#ffd23f';x.shadowBlur=R*.5}x.rotate(rot);x.lineCap='round';
  for(let i=0;i<8;i++){const a=i*PI/4,c0=Math.cos(a),s0=Math.sin(a);x.strokeStyle='#6b3d17';x.lineWidth=R*.16;x.beginPath();x.moveTo(c0*R*.95,s0*R*.95);x.lineTo(c0*R*1.32,s0*R*1.32);x.stroke();x.strokeStyle='#a8692e';x.lineWidth=R*.1;x.stroke();
   x.strokeStyle='#8a5124';x.lineWidth=R*.09;x.beginPath();x.moveTo(0,0);x.lineTo(c0*R*.9,s0*R*.9);x.stroke()}
  x.shadowBlur=0;x.strokeStyle='#5a3212';x.lineWidth=R*.2;x.beginPath();x.arc(0,0,R*.86,0,7);x.stroke();x.strokeStyle='#b8783a';x.lineWidth=R*.11;x.stroke();
  x.fillStyle='#d9a43a';x.beginPath();x.arc(0,0,R*.22,0,7);x.fill();x.strokeStyle='#6b4a10';x.lineWidth=R*.05;x.stroke();x.fillStyle='#fff3c0';x.beginPath();x.arc(-R*.06,-R*.06,R*.07,0,7);x.fill();x.restore()};
 /* cannonballs instead of barrels (user 2026-12-27). The light on a ball stays still, only its mark turns: ballBase = the iron, ballMark = the turning part, ballGloss = the shine. r 17 = regular, the giant one is drawn with the same r and scaled */
 const ballBase=(r,gi)=>{const g=x.createRadialGradient(-r*.38,-r*.42,r*.08,0,0,r*1.02);if(gi){g.addColorStop(0,'#8d93a6');g.addColorStop(.4,'#474b5c');g.addColorStop(.78,'#23202c');g.addColorStop(1,'#5e2a1c')}else{g.addColorStop(0,'#a9b4c8');g.addColorStop(.38,'#5b6579');g.addColorStop(.8,'#2a303e');g.addColorStop(1,'#4a5468')}
  x.fillStyle=g;x.strokeStyle='#0f1119';x.lineWidth=r*.1;x.beginPath();x.arc(0,0,r*.95,0,7);x.fill();x.stroke();
  /* warm light from the lanterns on the lower edge */x.strokeStyle=gi?'#ff8a3c':'#e9a765';x.lineWidth=r*.07;x.lineCap='round';x.beginPath();x.arc(0,0,r*.85,.25,1.75);x.stroke();x.lineCap='butt'};
 const ballMark=(r,gi)=>{x.lineJoin='round';x.lineCap='round';
  if(gi){/* red-hot cracks, a gold ring with studs */x.save();for(const [w,c] of[[.15,'#ff5a1450'],[.075,'#ff7a20'],[.03,'#ffe9a0']]){x.strokeStyle=c;x.lineWidth=r*w;for(let i=0;i<5;i++){x.save();x.rotate(i*PI*.4+.3);x.beginPath();x.moveTo(r*.52,0);x.lineTo(r*.63,r*.05);x.lineTo(r*.68,-r*.05);x.lineTo(r*.84,r*.02);x.moveTo(r*.68,-r*.05);x.lineTo(r*.76,-r*.2);x.moveTo(r*.63,r*.05);x.lineTo(r*.7,r*.21);x.stroke();x.restore()}}x.restore();
   x.strokeStyle='#5a3808';x.lineWidth=r*.2;x.beginPath();x.arc(0,0,r*.5,0,7);x.stroke();x.strokeStyle='#e9b23c';x.lineWidth=r*.12;x.stroke();
   for(let i=0;i<5;i++){const a=i*PI*.4+.93;x.fillStyle='#fff0b0';x.strokeStyle='#5a3808';x.lineWidth=r*.035;x.beginPath();x.arc(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.075,0,7);x.fill();x.stroke()}}
  else{/* the cast seam with four rivets */x.strokeStyle='#161a24';x.lineWidth=r*.07;x.beginPath();x.arc(0,0,r*.76,0,7);x.stroke();for(let i=0;i<4;i++){const a=i*PI/2+PI/4;x.fillStyle='#c4cddd';x.strokeStyle='#161a24';x.lineWidth=r*.05;x.beginPath();x.arc(Math.cos(a)*r*.76,Math.sin(a)*r*.76,r*.09,0,7);x.fill();x.stroke()}}
  /* a monkey skull */
  const k=gi?r*.36:r*.6,bone=gi?'#ffd97a':'#e8edf6',ink=gi?'#33200a':'#1a1e29';x.save();x.translate(0,-k*.06);
  x.fillStyle=bone;x.strokeStyle=ink;x.lineWidth=k*.13;for(const s of[-1,1]){x.beginPath();x.arc(s*k*.72,-k*.12,k*.26,0,7);x.fill();x.stroke()}
  x.beginPath();x.moveTo(-k*.34,k*.72);x.quadraticCurveTo(-k*.44,k*.42,-k*.6,k*.26);x.bezierCurveTo(-k*.92,-k*.98,k*.92,-k*.98,k*.6,k*.26);x.quadraticCurveTo(k*.44,k*.42,k*.34,k*.72);x.quadraticCurveTo(0,k*.88,-k*.34,k*.72);x.closePath();x.fill();x.stroke();
  x.fillStyle=ink;for(const s of[-1,1]){x.beginPath();x.ellipse(s*k*.27,-k*.1,k*.19,k*.23,0,0,7);x.fill();x.beginPath();x.ellipse(s*k*.08,k*.27,k*.045,k*.08,s*.4,0,7);x.fill()}
  x.lineWidth=k*.08;x.beginPath();for(const s of[-.16,0,.16]){x.moveTo(s*k,k*.52);x.lineTo(s*k,k*.76)}x.stroke();x.restore();x.lineCap='butt'};
 const ballGloss=r=>{x.save();x.translate(-r*.4,-r*.5);x.rotate(-.7);x.fillStyle='#ffffffa0';x.beginPath();x.ellipse(0,0,r*.24,r*.11,0,0,7);x.fill();x.restore();x.fillStyle='#ffffff80';x.beginPath();x.arc(-r*.66,-r*.16,r*.055,0,7);x.fill()};
 const ballDraw=(px,py,s,rot,gi)=>{const nb=nIm(gi?'gball':'ball'),nm=nIm('mark');if(nb&&nm){const u=17*s*(gi?1.35:1),v=17*s*.62;x.save();x.translate(px,py);x.drawImage(nb,-u,-u,2*u,2*u);x.rotate(rot);x.drawImage(nm,-v,-v,2*v,2*v);x.restore();return}const r=17*s;x.save();x.translate(px,py);if(gi){const g=x.createRadialGradient(0,0,r*.8,0,0,r*1.5);g.addColorStop(0,'#ff8a2a90');g.addColorStop(1,'#ff8a2a00');x.fillStyle=g;x.beginPath();x.arc(0,0,r*1.5,0,7);x.fill()}
  x.fillStyle='#00000033';x.beginPath();x.ellipse(0,r*.98,r*.9,r*.2,0,0,7);x.fill();ballBase(r,gi);x.save();x.rotate(rot);ballMark(r,gi);x.restore();ballGloss(r);x.restore()};
 /* ---------- the new look: the ship, the sea and the monkeys are ready pictures of models (game-src/ailook/kit: w/poses/capt.js, w/props/capt.js, tools/props-set.js, tools/far-capt.js). Places, speeds and sizes of hits stay as they were ---------- */
 const NL=!!window.MK&&!!window.CPN&&CPN(SUN),NX={"post":[-1.25,-2.5,1.25,2.5],"wheel":[-1.55,-1.55,1.55,1.55],"sign":[-1,-1.1,1,1.1],"ball":[-1,-1,1,1],"gball":[-1.35,-1.35,1.35,1.35],"mark":[-1,-1,1,1],"big":[-12.5,-0.4,12.5,18.5],"ship":[-3.7,-1.9,4.4,1.9],"sail":[-0.9,-3,1.9,3],"pen":[-1.4,-0.7,0.4,0.7],"rk0":[-1.35,-1.25,1.35,1.35],"rk1":[-1.35,-1.25,1.35,1.35],"rk2":[-1.35,-1.25,1.35,1.35],"rk3":[-1.35,-1.25,1.35,1.35],"palm":[-1.9,-1.5,2.2,2.9],"isl":[-2.7,-2.4,2.7,3],"crate":[-1.3,-1.3,1.3,1.45],"hip":[-2.3,-1.7,2.3,2.1],"umb":[-1.8,-1.3,1.8,2.7],"cas":[-1.4,-1.2,1.4,2.2],"mus":[-1.7,-1.2,1.7,2.5],"x0":[-13,-13,13,15],"x1":[-6,-9,9,14]},NC=SUN?{sh:[.30,.86,.78],md:[.10,.52,.66],dp:[.10,.30,.56],sand:[.90,.72,.94],gr:[.42,.29,.72],g2:[.48,.34,.79]}:{sh:[.50,.95,.88],md:[.13,.76,.88],dp:[.07,.60,.84],sand:[1.,.88,.60],gr:[.47,.80,.32],g2:[.54,.86,.37]};
 const nIm=n=>{const m=NL&&NL.im[n];return m&&m.complete&&m.naturalWidth?m:null},nBig=n=>{const im=nIm(n);return im?SG.big('cp'+n,'1',()=>{im.keep=1;return im}):null};
 let nSc=1;/* picture n with its 0,0 at X,Y; k = map units for one unit of the model */
 const nPic=(n,k)=>{const im=nIm(n);if(!im)return null;const b=NX[n],w=(b[2]-b[0])*k,h=(b[3]-b[1])*k;return SG.pic('cp'+n+'|'+k,w,h,-b[0]*k,b[3]*k,Math.min(nSc*SG.D*1.12,im.naturalWidth/w*1.05),q=>{q.imageSmoothingQuality='high';q.drawImage(im,b[0]*k,-b[3]*k,w,h)})},
  nS=(n,X,Y,k=20,sx=1,sy=1,rot=0,a=1,col=0xffffff,fl=0)=>{const p=nPic(n,k);if(p)SG.put(p,X,Y,sx,sy,rot,a,0,fl,col)};
 const nCell=(o,k,i,X,Y,D,fl,rot,a,col=0xffffff,sx=1,sy=1,xf=null)=>{const s=o[k];if(!s)return 0;const t=SG.big('cm'+o.i+k,'1',()=>{s.im.keep=1;return s.im}),B=s.box,n=s.cols,m=s.rows,u=(i%n)/n,v=(i/n|0)/m,x0=B[0]*D*fl*sx,x1=B[2]*D*fl*sx,y0=-B[3]*D*sy,y1=-B[1]*D*sy,c=Math.cos(rot),z=Math.sin(rot);SG.xf=xf;SG.quad({u:u+.0004,v:v+.0004,U:u+1/n-.0004,V:v+1/m-.0004},X+x0*c-y0*z,Y+x0*z+y0*c,X+x1*c-y0*z,Y+x1*z+y0*c,X+x1*c-y1*z,Y+x1*z+y1*c,X+x0*c-y1*z,Y+x0*z+y1*c,col,a,0,0,0,null,t);SG.xf=null;return 1};
 const NB=[22,30],ND=17,nRun=[];/* the steps follow the way that was really run */
 const nMk=(G,e,px,py,al)=>{const o=NL.mk[e.pi]||NL.mk[0],f=e.face<0?-1:1,xf=e.pi===0&&window.DNC?DNCT(px,py,62):null,sq=1-e.sq*1.5,w=nRun[e.pi]=nRun[e.pi]||{x:e.x,k:e.pi*.3},col=bfCol(e);{const d=(e.x-w.x)*f;if(Math.abs(d)<60)w.k+=d/104;w.x=e.x}
  if(xf||phase==='done'&&P.every(q=>q.capT<=e.capT)){nCell(o,'b',Math.floor(G.t*10)&7,px,py+2,ND,1,0,al,0xffffff,2-sq,sq,xf);return}
  if(e.cap){const s=ship.a;nCell(o,'b',s<-6?22:s>6?24:23,px,py+2,ND,1,0,al);nS('wheel',px,py-23,13.5,1,1,ship.a*PI/180*8);return}
  if(e.bf!=null&&e.bf<BF1&&e.on>=0&&Math.abs(e.vx)<30&&e.stun<=0){nCell(o,'c',e.bf<BF0?0:1,px,py+2,ND,f,e.bf<BF0?-f*.05*Math.sin(G.t*30):.03*Math.sin(G.t*40),al,col);return}
  const hit=e.kb>0||e.stun>0,i=hit?20+(Math.floor(G.t*9)&1):e.on<0?(e.vh>0?18:19):Math.abs(e.vx)>20?8+((Math.floor(w.k*8)%8+8)&7):16+(Math.floor(G.t*1.6+e.pi*.5)&1);
  nCell(o,'b',i,px,py+2,ND,f,e.kb>0?-f*Math.min(.6,e.kb):cl(e.vx*.0003,-.07,.07)+bfL(e)*.6,al,col,2-sq,sq)};
 /* the air and the sea behind the ship, seen beside it and through its windows; a giant swims slowly from window to window */
 const NLAMP=[[165,100],[540,100],[800,112],[180,250],[650,262],[300,408],[690,410],[270,556],[540,562],[395,790],[605,790]];
 /* what is behind the ship (sky, the giant, the open sea) is painted only where it can be seen: beside the ship and in its windows. NGAP = these places in the ship's own units: x, y, w, h */
 const NGAP=[[-3000,-3000,2505,3010],[-3000,5,2475,900],[496,-3000,2504,3010],[592,5,2400,900],[-497,-3000,995,2148],[-335,-765,150,130],[175,-765,150,130],[-396,-579,162,121],[169,-579,131,124],[-143,-429,129,121],[205,-429,148,119],[-296,-279,162,121],[157,-279,134,119],[-243,-129,129,121],[17,-129,176,121],/* under the hull, seen when the ship leans */[494,30,99,900],[-526,140,1021,880]];
 const nBack=G=>{const s=S1,hz=H-(330-camH)*s,px=-(camX-500)*s,a=tilt*.45*PI/180,c=Math.cos(a),n=Math.sin(a),ox=W/2+(500-camX)*s,oy=H+camH*s,sk=nBig('sky'),fr=nBig('far'),wv=nWv();if(!sk||!fr||!wv)return;
  /* the screen's corners in the ship's units */
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const E=G.E||{l:0,t:0,r:0,b:0};for(const[u,v]of[[-E.l,-E.t],[W+E.r,-E.t],[-E.l,H+E.b],[W+E.r,H+E.b]]){const X=u-ox,Y=v-oy,p=(c*X+n*Y)/s,q=(c*Y-n*X)/s;x0=Math.min(x0,p);x1=Math.max(x1,p);y0=Math.min(y0,q);y1=Math.max(y1,q)}
  const w=Math.max((W+2*Math.max(E.l,E.r))*1.12,1220*s),b=NX.big,k=34*s,FX=W/2+px*.25+Math.sin(G.t*.13-.6)*Math.max(330*s,W*.3)+b[0]*k,FY=hz+60*s+Math.sin(G.t*.9)*7*s-b[3]*k,fw=(b[2]-b[0])*k,fh=(b[3]-b[1])*k,uB=[c*s,n*s,ox,oy];
  G.world(s,ox,oy,a);const L=[];for(const[gx,gy,gw,gh]of NGAP){const X=Math.max(gx,x0),Y=Math.max(gy,y0),w=Math.min(gx+gw,x1)-X,h=Math.min(gy+gh,y1)-Y;if(w>0&&h>0){const ty=[Y,Y+h].flatMap(v=>[n*s*X+c*s*v+oy,n*s*(X+w)+c*s*v+oy]);L.push([X,Y,w,h,Math.min(...ty),Math.max(...ty)])}}
  for(const q of L)if(q[4]<hz)G.area('nsky',q[0],q[1],q[2],q[3],{t:sk,w:fr,uA:[W/2-w/2+px*.05,hz,w,w*700/1100],uB,uC:[FX,FY,fw,fh]});
  for(const q of L)if(q[5]>hz-18*s)G.area('nside',q[0],q[1],q[2],q[3],{t:wv,uA:[hz,s,0,0],uB},1)};
 const NAT='vec2 l=uR.xy+vT*uR.zw,q=vec2(uB.x*l.x-uB.y*l.y+uB.z,uB.y*l.x+uB.x*l.y+uB.w);';
 const NSKY=`uniform sampler2D uW;void main(){${NAT}vec4 k=vec4(0.);vec2 f=(q-uC.xy)/uC.zw;if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.)k=textureLod(uW,f,0.);if(k.a<.99)k+=textureLod(uT,clamp(vec2((q.x-uA.x)/uA.z,1.+(q.y-uA.y)/uA.w),0.,1.),0.)*(1.-k.a);o=vec4(k.rgb,1.);}`;
 /* the wave strip, and under it the same strip at half size for the far rows (so they don't sparkle) */
 const nWv=()=>{const im=nIm('wav');return im?SG.big('cpwv2','1',()=>{im.keep=1;const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h*1.5;const g=c.getContext('2d');g.drawImage(im,0,0);g.imageSmoothingQuality='high';for(let i=0;i<2;i++)g.drawImage(im,i*w/2,h,w/2,h/2);return c}):null};
 /* rows of waves in one go, the nearest first; as soon as a wave hides what is behind it, nothing more is read. A row: calm water line, size, speed to the left, how fast and how much it rises and falls, start, colour, half-size strip */
 const nRows=(R,end)=>`void main(){${NAT}float s=uA.y,r=(q.y-uA.x)/s,x=q.x/s,y,e;vec4 a=vec4(0.),k;`+R.map(([y0,k,v,f,ph,up,c,sm])=>`
if(a.a<.99){y=(r-${(y0-20*k).toFixed(3)}-sin(uTm*${(f*2).toFixed(3)}+${ph.toFixed(3)})*${up.toFixed(3)}-${(114*k).toFixed(3)})/${(200*k).toFixed(3)};e=sin(x*${(.0147/k).toFixed(5)}+uTm*${(1.7+ph*.13).toFixed(3)}+${(ph*2).toFixed(3)});if(y<0.)y/=1.+.34*e;y+=.57;if(y>0.){if(y>.99)k=vec4(${NC2[1].map(z=>z.toFixed(3)).join()},1.);else k=textureLod(uT,vec2(fract(max(0.,.57-y)*e*.075+x/${(640*k).toFixed(3)}+uTm*${(v/640/k).toFixed(6)}+${ph.toFixed(3)})${sm?',.6680+y*.3310':',y*.6640'}),0.);k.rgb*=vec3(${c.map(z=>z.toFixed(3)).join()});a+=k*(1.-a.a);}}`).join('')+end+`
o=a;}`;
 const NC2=SUN?[[.37,.88,.75],[.06,.31,.50],[.72,.94,.89],[.85,.97,.94]]:[[.78,.98,.94],[.06,.455,.714],[.81,.93,.98],[.89,.96,1]];
 const NSIDE=nRows([[176,1.2,100,.5,4.4,9,[1,1,1],0],[84,.86,63,.62,3.1,7,[1,1,1],0],[34,.52,30,.75,1.7,4,NC2[3],1],[6,.30,14,.9,0,2,NC2[2],1]],`
if(a.a<.99&&r>0.)a+=vec4(mix(vec3(${NC2[0].join()}),vec3(${NC2[1].map(z=>z.toFixed(3)).join()}),clamp(r/110.,0.,1.)),1.)*(1.-a.a);`);
 /* the waves that break along the hull */
 const NHULL=nRows([[63,.875,118,.75,2,5,[1,1,1],0],[29,.734,78,.6,0,6,[.83,.91,.96],0]],'');
 /* crests that break: a burst of foam and a few drops that run on with the wave */
 const nCrest=(G,O,cx0,S,dt)=>{if(Math.random()<dt*7){const px=cx0-O+rnd(.05,1.05)*W/S,py=cyF(px+O)+rnd(-150,150);for(let i=0;i<3;i++)G.add({k:'puff',x:px+rnd(-5,5),y:py+rnd(-24,24),vx:-95,vy:rnd(-8,8),dr:.6,s:5,s1:rnd(20,32),d:rnd(.6,1),c:0xffffff,a:.75,l:1});for(let i=0;i<4;i++)G.add({k:'disc',x:px,y:py+rnd(-20,20),vx:rnd(-190,-110),vy:rnd(-30,30),dr:1.2,s:rnd(3,5.5),s1:1,d:rnd(.35,.6),c:0xffffff,a:.95})}};
 let nSp=0;const nShipIn=G=>{const t=nBig('tower');if(t){G.noE=1;G.picture(t,-570,-950,1235,1100);G.noE=0}if(!G.calm())NLAMP.forEach(([a,h],i)=>{const f=1+.10*Math.sin(G.t*7+i*2)+.07*Math.sin(G.t*17+i);if(h>camH-40&&h<camH+VHW+40)G.spr('glow',a-500,-h+3,62*f,62*f,0,SUN?0x6affd0:0xffc050,.5,1)});
  /* now and then a wave slaps the ship and throws up spray */
  if(camH<60&&!G.calm()&&(nSp-=1/30)<0){nSp=.35+Math.random()*.5;const X=camX-500+(Math.random()-.5)*W/S1;if(X>-540&&X<560)for(let i=0;i<9;i++)G.add({k:i<3?'puff':'disc',x:X+(Math.random()-.5)*26,y:38,vx:-60+(Math.random()-.5)*150,vy:-90-Math.random()*(i<3?40:170),g:420,dr:.6,s:i<3?14:3+Math.random()*4,s1:i<3?34:2,d:.5+Math.random()*.35,c:0xffffff,a:i<3?.6:.95})}
  if(window.LIFE&&!KR&&!CV()&&camH<40)LIFE('capt',G,{cx:camX-500,vw:W/S1,v:SUN?'#2f8f90':'#8fd0e8'},1/30);const v=nWv();if(v&&camH<40)G.area('nhull',-1200,6,2400,196,{t:v,uA:[0,1,0,0],uB:[1,0,0,0]},1)};
 const nWheel=(G,ce)=>{const wy=-(CAPY+38);if(ce)return;const p=1+.05*Math.sin(G.t*5);nS('post',0,-(CAPY+14),6);G.spr('glow',0,wy,110*p,110*p,0,0xffd23f,.8,1);nS('wheel',0,wy,17,p,p,Math.sin(G.t*1.5)*.6);nS('sign',0,-(CAPY+82)+Math.sin(T*3)*4,14)};
 /* ---- from above ---- */
 const nRock=(G,px,py,r,v,wet)=>{if(wet){const p=(G.t*.55+v*.27+px*.01)%1;G.spr('disc',px,py,r*2.6,r*2.6,0,0xffffff,.55);G.spr('ring',px,py,r*(2.4+p*1.2),r*(2.4+p*1.2),0,0xffffff,.8*(1-p))}nS('rk'+(v&3),px,py,20,r/20/1.05,r/20/1.05)};
 const nShip=(G,sx,sy,sa,k,ce)=>{const a=sa*PI/180,c0=Math.cos(a),s0=Math.sin(a),pr=prot>0&&ce&&Math.sin(T*16)>0?.3:1,b=k*(1+Math.sin(G.t*2.3)*.03),w=1+.07*Math.sin(G.t*3),cc=ce?G.hx(ce.col):0xffffff,at=(x,y)=>[sx+(c0*x-s0*y)*k,sy+(s0*x+c0*y)*k];
  nS('ship',sx+8*k,sy+11*k,10,k,k,a,.34*pr,0x04202c);nS('ship',sx,sy,10,b,b,a,pr);
  if(ce){const q=at(-17,0);G.spr('disc',q[0],q[1],15*k,15*k,0,0x1a1430,pr);G.spr('disc',q[0],q[1],12.4*k,12.4*k,0,cc,pr)}
  {const q=at(5,0);nS('sail',q[0]+5*k,q[1]+7*k,9,k*w,k*.92,a,.25*pr,0x04202c);nS('sail',q[0],q[1],9,k*w,k*.92,a,pr);if(ce){const f=at(5,0);nS('pen',f[0],f[1],11,k*(1+.08*Math.sin(G.t*9)),k,a+Math.sin(G.t*7)*.10,pr,cc)}}};
 const NBK=SUN?['mus','palm','mus','umb','hip','cas']:['palm','umb','palm','cas','hip','palm'],NBS={palm:19,mus:19,umb:15,hip:17,cas:17};
 const nBanks=(G,X,x0,x1)=>{const i0=Math.floor(x0/170)-1,i1=Math.ceil(x1/170)+1;for(const sd of[-1,1])for(let i=i0;i<=i1;i++){const hs=Math.abs(Math.sin(i*12.9898+sd*4.1)*43758.5)%1,v=i*170+hs*60;if(SUN&&sd>0){const m=((v%L)+L)%L;if(Math.abs(m-KX)<1)continue}
   if(hs<.18)nRock(G,X(v),cyF(v)+sd*(HW+6),12+hs*36,Math.floor(hs*22)%4,1);else{const n=NBK[Math.floor(hs*97)%NBK.length],k=NBS[n]||17,far=n==='hip'||n==='umb'||n==='cas'?28:46+hs*50,Y=cyF(v)+sd*(HW+far);G.spr('soft',X(v)+5,Y+8,k*3.4,k*2.6,0,0x102030,.35);nS(n,X(v),Y,k,1,1,n==='palm'?Math.sin(G.t*1.3+v)*.05:n==='hip'?Math.sin(G.t*1.1+v)*.03:0);if(n!=='palm'&&hs>.5)nS('palm',X(v+62),cyF(v+62)+sd*(HW+78),17,1,1,Math.sin(G.t*1.2+v)*.05)}}};
 /* the captain's wheel and arrows, drawn by the chip */
 const nHud=G=>{G.world(1,0,0);nSc=1;const R=Math.min(58,H*.15),y=H-R*.95,kk=Math.round(R/.98*10)/10;nS('wheel',W/2,y,kk,1,1,ship.a*PI/180*9);
  const ar=G.pic('narr',84,64,42,32,G.D*1.1,q=>{q.lineJoin='round';q.beginPath();for(const[a,b]of[[34,0],[6,-24],[6,-11],[-30,-11],[-30,11],[6,11],[6,24]])q.lineTo(a,b);q.closePath();q.strokeStyle='#5a3208';q.lineWidth=7;q.stroke();const g=q.createLinearGradient(0,-24,0,24);g.addColorStop(0,'#fff0a0');g.addColorStop(1,'#ffb52a');q.fillStyle=g;q.fill()});
  for(const sd of[-1,1]){const on=sd<0?(steerT.l||keys.ArrowLeft||keys.KeyA):(steerT.r||keys.ArrowRight||keys.KeyD);G.put(ar,W/2+sd*(R*1.9+Math.min(120,W*.16)),H-R*.8,sd*(on?1.12:1),on?1.12:1,0,on?1:.62)}};
 /* the sea from above. The waves (their height, foam and light) are one ready picture that repeats (kit/tools/wave-tile.py) and slides: over the whole sea towards the ship, and inside a drift strip exactly the way it pushes, at its own speed. uA, uC = the two strips in view: x, y, half height, way */
 const NSEA=`float cy(float v){return 200.*sin(5.23598775e-4*v+uB.x)+60.*sin(1.57079633e-3*v+uB.y);}
vec3 wv(vec2 p){return textureLod(uT,fract(p*vec2(.0015625,.003125)),0.).rgb;}
void main(){vec2 q=uR.xy+vT*uR.zw;float t=uTm,d=200.-abs(q.y-cy(q.x)),w=sin(q.x*.03+t)*4.;vec3 c;
if(d>-3.-w*.5){c=mix(NSH,NMD,smoothstep(12.,34.,d+w*1.5));c=mix(c,NDP,smoothstep(50.,86.,d-w*2.));
 vec3 k=wv(q+vec2(t*78.+w*1.5+7.*sin(q.y*.019+t*1.3),w)),m=wv(q*vec2(1.7,1.45)+vec2(t*41.,t*23.+91.));float a=smoothstep(2.,64.,d),u=sin(q.x*.017+t*1.9+sin(q.y*.021-t*.7)*1.6);k.r=.5+(k.r-.5)*(1.+.5*u)+(m.r-.5)*.30;k.g=k.g*(.86+.26*u)+m.g*m.g*.30*(1.-u);k.b+=m.b*.5;
 vec4 e=abs(q.x-uA.x)<abs(q.x-uC.x)?uA:uC;vec2 g=abs(q-e.xy)/vec2(66.,e.z);g*=g;g*=g;float s=smoothstep(1.25,.55,g.x+g.y);
 if(s>0.){vec3 z=wv(vec2((t*200.-e.w*q.y)*1.5,q.x*1.5+e.x));k=mix(k,z,s);c=mix(c,NDP*.80,s*.8);a=max(a,s);}
 c*=1.+((k.r-.5)*1.05)*(.4+.6*a);c+=k.b*vec3(.09,.24,.17)*a;
 c=mix(c,vec3(.97,1.,1.),smoothstep(.40,.53,k.g*(.72+.28*a)+.02*w)*.96);
 c=mix(c,vec3(1.),smoothstep(7.,5.,abs(d-4.-w))*.95+smoothstep(2.6,1.2,abs(d-19.-w*1.6))*.55);}
else{float e=-d+w*.3;c=NSA*mix(.80,1.,smoothstep(5.,9.,e));float g=e-30.-4.*sin(q.x*.09)-3.*sin(q.x*.21);
 vec3 gr=mix(NGR,NG2,smoothstep(-.1,.1,sin((q.x+q.y*.6)*.07)));gr*=mix(.72,1.,smoothstep(3.,5.,g));c=mix(c*mix(.86,1.,smoothstep(0.,-7.,g)),gr,smoothstep(-.8,.8,g));}
o=vec4(c,1.);}`.replace(/N(SH|MD|DP|SA|GR|G2)\b/g,(m,k)=>'vec3('+NC[{SH:'sh',MD:'md',DP:'dp',SA:'sand',GR:'gr',G2:'g2'}[k]].map(v=>v.toFixed(3))+')');
 /* everything goes to the chip in the seconds before the start, a little in each frame */
 let nQ=null;const nWarm=()=>{if(!nQ){nQ=[];for(const n of['tower','sky','far','wt'])nQ.push([2,()=>nBig(n)]);nQ.push([1,nWv]);/* each program of the chip is used once now: its first use in the middle of the game stopped the picture */nQ.push([2,()=>{SG.world(1,0,0);SG.area('nsea',0,0,2,2,{t:nBig('wt')||undefined,uA:[0,0,60,1],uB:[p1,p2,0,0],uC:[900,0,60,1]})}],[2,()=>{SG.world(1,0,0);SG.area('nhull',0,0,2,2,{t:nBig('wt')||undefined,uA:[0,1,0,0],uB:[1,0,0,0]},1)}],[2,()=>{SG.world(1,0,0);SG.spr('disc',1,1,2,2,0,0,.02,0,.5)}]);for(const o of NL.mk)for(const k of['b','c'])nQ.push([2,()=>nCell(o,k,0,-9999,0,1,1,0,1)]);for(const[n,k]of[['ball',17],['mark',10],['gball',23],['wheel',13.5],['ship',10],['sail',9],['pen',11],['rk0',20],['rk1',20],['rk2',20],['rk3',20],['isl',20],['crate',17],...Object.keys(NBS).filter(n=>NX[n]&&NL.im[n]).map(n=>[n,NBS[n]])])nQ.push([.5,()=>{const s=nSc;nSc=n==='ball'||n==='mark'||n==='gball'||n==='wheel'?S1:Math.min(H/560,W/1000);nS(n,-9999,0,k);nSc=s}])}let w=2;while(nQ.length&&w>0){const[c0,f]=nQ.shift();w-=c0;try{f()}catch(e){}}};
 /* the small window, the distance and the signs: small sheets of their own, so the big one over the whole screen stays empty and hidden during play */
 const nSh={};const nSheet=(k,on,X,Y,w,h,fn)=>{let o=nSh[k];if(!on){if(o&&o.on){o.on=0;o.e.style.display='none'}return}const key=[X,Y,w,h].map(Math.round).join();if(!o){const e=document.createElement('canvas');A.insertBefore(e,cv.nextSibling);o=nSh[k]={e,g:e.getContext('2d')}}if(o.key!==key){o.key=key;o.e.width=Math.ceil(w*dpr);o.e.height=Math.ceil(h*dpr);o.e.style.cssText=`position:absolute;pointer-events:none;left:${X}px;top:${Y}px;width:${w}px;height:${h}px`;o.on=1}if(!o.on){o.on=1;o.e.style.display=''}const g=o.g,sv=x;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);g.setTransform(dpr,0,0,dpr,-X*dpr,-Y*dpr);x=g;try{fn()}finally{x=sv}};
 let nHm=0;const nHudS=()=>{if(window.TRY&&!TRY.ctx)TRY.ctx=()=>phase==='play'?CV()?{'ליד ההגה':1}:{'על המגדל':1}:{};const me=P[0],ce=capE(),big=phase==='cd'||KR&&CV()||ended;if(big){nHm=0;for(const k in nSh)nSheet(k,0);return 1}
  if(nHm<6){nHm++;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H)}if(hudN++%3)return 0;
  const sl=salL(),TOP=Math.min(66,H*.17),mw=Math.min(128,W*.155),mh=mw*.62,mx=6+sl,my=Math.min(58,H*.15),R0=Math.min(20,H*.05);
  nSheet('mini',1,mx-3,my-3,mw+6,mh+6,()=>me.cap?miniTower(mx,my,mw,mh):miniShip(mx,my,mw,mh));
  nSheet('hint',!me.cap&&!ce,W/2-50,TOP,100,90,()=>{wheel(W/2,TOP+50,R0,T*.8,true);wheelSign(W/2,TOP+50-R0*2.2,.75)});
  const tl=!me.cap&&Math.abs(tilt)>3,wn=!me.cap&&warnT>0&&Math.sin(T*6)>-.3;
  nSheet('tilt',tl||wn,W-110,H*.42-84,80,100,()=>{if(wn)txt(warnTxt,W-70,H*.42-52,Math.min(30,W*.04),'#fff');if(tl){const a=tilt*.45*PI/180;x.save();x.translate(W-70,H*.42);x.fillStyle='#0b2a44aa';x.beginPath();x.arc(0,-6,32,PI,TAU);x.lineTo(32,4);x.lineTo(-32,4);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.globalAlpha=.95;x.beginPath();x.arc(0,0,24,PI+.2,TAU-.2);x.stroke();x.rotate(a);x.strokeStyle='#ffd23f';x.lineWidth=4;x.beginPath();x.moveTo(0,0);x.lineTo(0,-22);x.stroke();x.restore()}});
  nSheet('pu',puT>0&&!me.cap,W-120,H-60,112,50,()=>txt(`${puK==='f'?'⚡':'🐌'} ${Math.ceil(puT)}`,W-64,H-24,Math.min(26,W*.032),puK==='f'?'#ffe066':'#9fd8ff'));return 0};
 /* the announcement and the distance, made of ready letters. As texts on a sheet, the page painted new gold letters for every number: 10-15 ms each time */
 const nTop=G=>{if(phase==='cd'||ended)return;G.world(1,0,0);const me=P[0];
  if(me.cap){const z=Math.round(Math.min(24,W*.03)),w=5;let X=14+salL();const put=s=>{const n=G.label(s,-9999,0,z,'#fffffe',w)-w*2-4;G.label(s,X+n/2,H-20-z*.36,z,'#fffffe',w);X+=n};put('מ׳');X+=z*.28;for(const c of Math.max(0,Math.floor(ship.x/10)).toLocaleString('en-US'))put(c);X+=z*.28;put('🧭')}
  if(toast){const v0=toast.t,u=1.2-v0,sc=u<.18?.4+u/.18*.8:1.2-Math.min(.2,(u-.18)*.8),al=Math.max(0,Math.min(1,toast.t*3)),k0=nSc;nSc=1;
   if(toast.w){const R=Math.min(17,H*.045),y=Math.min(66,H*.17)+16,c=G.hx(toast.col);G.spr('glow',W/2,y,R*4.4*sc,R*4.4*sc,0,c,.55*al,1);G.spr('disc',W/2,y,R*3.1*sc,R*3.1*sc,0,c,al);G.spr('disc',W/2,y,R*2.75*sc,R*2.75*sc,0,0x141a30,al);nS('wheel',W/2,y,Math.round(R/.98*12)/10,sc/1.2,sc/1.2,u*6,al)}
   else if(toast.gb)nS('gball',W/2,H*.45,Math.round(Math.min(36,H*.09)*1.25),sc,sc,-u,al);
   else if(toast.txt){const z=Math.round(Math.min(72,H*.18));G.label(toast.txt,W/2,H*.45-z*.34*sc,z,'#fffffe',Math.round(z*.2),sc,al)}nSc=k0}};
 /* ---------- climbers view ---------- */
 const VHW=window.__captVH||440;let camX=500;/* world height shown */
 let LX=v=>0,LY=v=>0;
 const buildTower=()=>{const cs=S1*dpr,X0=-90,X1=1090,H0=-150,H1=850,cw=Math.ceil((X1-X0)*cs),ch=Math.ceil((H1-H0)*cs);const t=document.createElement('canvas');t.width=cw;t.height=ch;const g=t.getContext('2d');g.scale(cs,cs);
  const X=v=>v-X0,Y=h=>H1-h;g.lineJoin='round';
  /* hull of the ship */
  g.fillStyle='#7a4a22';g.strokeStyle='#3a2210';g.lineWidth=3;g.beginPath();g.moveTo(X(-80),Y(10));g.lineTo(X(1040),Y(10));g.quadraticCurveTo(X(1090),Y(30),X(1085),Y(60));g.quadraticCurveTo(X(1060),Y(-60),X(980),Y(-130));g.lineTo(X(40),Y(-130));g.quadraticCurveTo(X(-60),Y(-80),X(-80),Y(10));g.closePath();g.fill();g.stroke();
  g.strokeStyle='#5a3416';g.lineWidth=2;for(let h=-20;h>-130;h-=22){g.beginPath();g.moveTo(X(-60),Y(h));g.lineTo(X(1050),Y(h));g.stroke()}
  g.fillStyle='#9a6534';g.fillRect(X(-80),Y(10),1120,12);g.strokeRect(X(-80),Y(10),1120,12);
  for(let i=0;i<6;i++){g.fillStyle='#2a1a0c';g.beginPath();g.arc(X(120+i*150),Y(-60),9,0,7);g.fill()}
  /* wooden wall behind the climbers, with pictures and things hung on it (user 2026-12-21 19:37: they are inside the ship) */
  {const wx0=38,wx1=962,wh0=-4,wh1=820;g.fillStyle='#9c6a3c';g.fillRect(X(wx0),Y(wh1),wx1-wx0,wh1-wh0);
   for(let h=wh0,r=0;h<wh1;h+=26,r++){g.fillStyle=r%2?'#a57244':'#93623a';g.fillRect(X(wx0),Y(h+26),wx1-wx0,26);g.strokeStyle='#6e4422';g.lineWidth=1.6;g.beginPath();g.moveTo(X(wx0),Y(h));g.lineTo(X(wx1),Y(h));g.stroke();
    for(let q=wx0+((r*97)%140);q<wx1;q+=140+((r*53)%60)){g.beginPath();g.moveTo(X(q),Y(h));g.lineTo(X(q),Y(h+26));g.stroke();g.fillStyle='#5a3416';g.beginPath();g.arc(X(q)+4,Y(h+13),1.5,0,7);g.arc(X(q)-4,Y(h+13),1.5,0,7);g.fill()}}
   g.fillStyle='#00000022';for(let i=0;i<5;i++)g.fillRect(X(wx0),Y(POLY[i][1][1])+(i?22:9),wx1-wx0,14);
   const frame=(cx,ch,w,h,fn)=>{g.strokeStyle='#5a3416';g.lineWidth=1.5;g.beginPath();g.moveTo(X(cx-w*.3),Y(ch+h/2));g.lineTo(X(cx),Y(ch+h/2+16));g.lineTo(X(cx+w*.3),Y(ch+h/2));g.stroke();g.fillStyle='#3a2a1e';g.beginPath();g.arc(X(cx),Y(ch+h/2+16),2.5,0,7);g.fill();
    g.fillStyle='#00000040';g.fillRect(X(cx-w/2)+4,Y(ch+h/2)+4,w,h);g.fillStyle='#d9a43a';g.fillRect(X(cx-w/2)-5,Y(ch+h/2)-5,w+10,h+10);g.strokeStyle='#7a5a10';g.lineWidth=2;g.strokeRect(X(cx-w/2)-5,Y(ch+h/2)-5,w+10,h+10);
    g.save();g.beginPath();g.rect(X(cx-w/2),Y(ch+h/2),w,h);g.clip();g.translate(X(cx-w/2),Y(ch+h/2));fn(w,h);g.restore();g.strokeStyle='#5a3a08';g.lineWidth=1.5;g.strokeRect(X(cx-w/2),Y(ch+h/2),w,h)};
   const pBanana=(w,h)=>{g.fillStyle='#2a6a5a';g.fillRect(0,0,w,h);g.fillStyle='#8a5a2a';g.fillRect(0,h*.72,w,h*.28);for(let k=0;k<3;k++){g.save();g.translate(w*(.3+k*.2),h*.62);g.rotate(-.5+k*.4);g.fillStyle='#ffd23f';g.strokeStyle='#a87a10';g.lineWidth=1;g.beginPath();g.moveTo(-w*.18,0);g.quadraticCurveTo(0,h*.3,w*.18,-h*.05);g.quadraticCurveTo(0,h*.12,-w*.18,0);g.fill();g.stroke();g.restore()}};
   const pShip=(w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffb36b');gr.addColorStop(.6,'#ffe0a0');gr.addColorStop(.61,'#2a7ab0');gr.addColorStop(1,'#1a4a80');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#ffd23f';g.beginPath();g.arc(w*.75,h*.6,h*.14,PI,0);g.fill();
    g.fillStyle='#4a2a12';g.beginPath();g.moveTo(w*.2,h*.62);g.lineTo(w*.62,h*.62);g.lineTo(w*.55,h*.74);g.lineTo(w*.27,h*.74);g.closePath();g.fill();g.strokeStyle='#4a2a12';g.lineWidth=1.5;g.beginPath();g.moveTo(w*.41,h*.62);g.lineTo(w*.41,h*.15);g.stroke();g.fillStyle='#f3ead0';g.beginPath();g.moveTo(w*.42,h*.18);g.lineTo(w*.6,h*.55);g.lineTo(w*.42,h*.55);g.closePath();g.fill();g.beginPath();g.moveTo(w*.4,h*.22);g.lineTo(w*.24,h*.55);g.lineTo(w*.4,h*.55);g.closePath();g.fill()};
   const pMonkey=(w,h)=>{g.fillStyle='#6a3a7a';g.fillRect(0,0,w,h);g.fillStyle='#8a5a2a';g.beginPath();g.ellipse(w/2,h*.62,w*.3,h*.3,0,0,7);g.fill();g.fillStyle='#e8b98a';g.beginPath();g.ellipse(w/2,h*.66,w*.2,h*.2,0,0,7);g.fill();g.fillStyle='#8a5a2a';g.beginPath();g.arc(w*.22,h*.55,w*.1,0,7);g.arc(w*.78,h*.55,w*.1,0,7);g.fill();
    g.fillStyle='#222';g.beginPath();g.arc(w*.42,h*.6,w*.035,0,7);g.arc(w*.58,h*.6,w*.035,0,7);g.fill();g.fillStyle='#1a1a1a';g.beginPath();g.moveTo(w*.22,h*.36);g.lineTo(w*.78,h*.36);g.lineTo(w*.66,h*.16);g.lineTo(w*.5,h*.26);g.lineTo(w*.34,h*.16);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(w*.5,h*.28,w*.04,0,7);g.fill()};
   const pMap=(w,h)=>{g.fillStyle='#f0dca0';g.fillRect(0,0,w,h);g.fillStyle='#8fcf7a';g.beginPath();g.ellipse(w*.4,h*.5,w*.25,h*.28,.3,0,7);g.fill();g.strokeStyle='#a83a2a';g.lineWidth=1.5;g.setLineDash([3,3]);g.beginPath();g.moveTo(w*.1,h*.85);g.quadraticCurveTo(w*.5,h*.9,w*.62,h*.45);g.stroke();g.setLineDash([]);g.lineWidth=2.2;g.beginPath();g.moveTo(w*.57,h*.38);g.lineTo(w*.67,h*.52);g.moveTo(w*.67,h*.38);g.lineTo(w*.57,h*.52);g.stroke()};
   const lantern=(cx,ch)=>{g.strokeStyle='#3a2a1e';g.lineWidth=1.5;g.beginPath();g.moveTo(X(cx),Y(ch+40));g.lineTo(X(cx),Y(ch+18));g.stroke();g.fillStyle='#ffd27a55';g.beginPath();g.arc(X(cx),Y(ch),26,0,7);g.fill();g.fillStyle='#3a3a44';g.fillRect(X(cx)-8,Y(ch+18),16,5);g.fillRect(X(cx)-8,Y(ch-12),16,5);g.fillStyle='#ffd27a';g.fillRect(X(cx)-6,Y(ch+13),12,24);g.strokeStyle='#3a3a44';g.strokeRect(X(cx)-6,Y(ch+13),12,24)};
   const anchor=(cx,ch)=>{g.strokeStyle='#5a6470';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(X(cx),Y(ch+24),5,0,7);g.moveTo(X(cx),Y(ch+19));g.lineTo(X(cx),Y(ch-14));g.moveTo(X(cx)-10,Y(ch+12));g.lineTo(X(cx)+10,Y(ch+12));g.moveTo(X(cx)-16,Y(ch-4));g.quadraticCurveTo(X(cx)-12,Y(ch-18),X(cx),Y(ch-16));g.quadraticCurveTo(X(cx)+12,Y(ch-18),X(cx)+16,Y(ch-4));g.stroke();g.lineCap='butt'};
   const rope=(cx,ch)=>{g.strokeStyle='#c9a66b';g.lineWidth=3;for(let k=0;k<4;k++){g.beginPath();g.ellipse(X(cx),Y(ch),14-k*3,9-k*2,0,0,7);g.stroke()}};
   const porthole=(cx,ch,i)=>{g.fillStyle='#6b6f78';g.beginPath();g.arc(X(cx),Y(ch),17,0,7);g.fill();g.fillStyle=ch<300?'#2a8ac0':'#9adcff';g.beginPath();g.arc(X(cx),Y(ch),12,0,7);g.fill();if(ch<300){g.strokeStyle='#bfefff';g.lineWidth=1.5;g.beginPath();g.moveTo(X(cx)-8,Y(ch)-2);g.quadraticCurveTo(X(cx)-4,Y(ch)-6,X(cx),Y(ch)-2);g.stroke()}else{g.fillStyle='#fff';g.beginPath();g.arc(X(cx)+2,Y(ch)+2,4,0,7);g.arc(X(cx)+6,Y(ch)+2,3,0,7);g.fill()}g.strokeStyle='#3a3d44';g.lineWidth=2;g.beginPath();g.arc(X(cx),Y(ch),17,0,7);g.stroke()};
   frame(640,95,54,40,pShip);lantern(420,110);porthole(300,90);rope(760,70);
   frame(360,245,40,50,pMonkey);anchor(600,240);lantern(760,262);porthole(500,250);
   frame(560,395,58,40,pMap);lantern(330,412);porthole(800,392);rope(420,370);
   frame(420,545,52,38,pBanana);anchor(260,540);porthole(680,550);lantern(800,560);
   frame(250,700,44,34,pMonkey);frame(720,700,56,36,pShip);lantern(160,730);lantern(840,730)}
  /* posts */
  for(const px of[12,962]){g.fillStyle='#8a5a2b';g.strokeStyle='#3a2210';g.lineWidth=3;g.fillRect(X(px),Y(820),26,820);g.strokeRect(X(px),Y(820),26,820);g.fillStyle='#a8743c';g.fillRect(X(px)+4,Y(820),6,820);
   g.fillStyle='#3a2a1e';for(const h of[90,250,400,540]){g.beginPath();g.moveTo(X(px)+7,Y(h));g.lineTo(X(px)+7,Y(h+34));g.arc(X(px)+13,Y(h+34),6,PI,0);g.lineTo(X(px)+19,Y(h));g.closePath();g.fill()}}
  /* floors (planks + beams) and ramps (stairs) */
  for(let i=0;i<5;i++){const p=POLY[i];for(let k=0;k<p.length-1;k++){const a=p[k],b=p[k+1];
    if(a[1]===b[1]){const th=i===0?10:16;g.fillStyle='#b98a52';g.strokeStyle='#4a2c12';g.lineWidth=2.2;g.fillRect(X(a[0]),Y(a[1]),b[0]-a[0],th);g.strokeRect(X(a[0]),Y(a[1]),b[0]-a[0],th);g.fillStyle='#d8aa6a';g.fillRect(X(a[0]),Y(a[1]),b[0]-a[0],4);
     g.strokeStyle='#8a5a2a';g.lineWidth=1.2;for(let q=a[0]+38;q<b[0];q+=46){g.beginPath();g.moveTo(X(q),Y(a[1])+3);g.lineTo(X(q),Y(a[1])+th);g.stroke()}
     if(i>0){g.fillStyle='#7a4a22';g.fillRect(X(a[0]),Y(a[1])+th,b[0]-a[0],7);g.strokeStyle='#4a2c12';g.lineWidth=1.5;g.strokeRect(X(a[0]),Y(a[1])+th,b[0]-a[0],7)}}
    else{g.save();g.translate(X(a[0]),Y(a[1]));const dx=b[0]-a[0],dy=-(b[1]-a[1]),ln=Math.hypot(dx,dy);g.rotate(Math.atan2(dy,dx));g.fillStyle='#a8743c';g.strokeStyle='#4a2c12';g.lineWidth=2.2;g.fillRect(0,0,ln,12);g.strokeRect(0,0,ln,12);
     g.restore();const n=7;g.fillStyle='#c99a5e';g.strokeStyle='#4a2c12';g.lineWidth=1.4;for(let q=0;q<n;q++){const u=(q+.5)/n,sx=a[0]+(b[0]-a[0])*u,sh=a[1]+(b[1]-a[1])*u;g.fillRect(X(sx)-9,Y(sh)-3,18,5);g.strokeRect(X(sx)-9,Y(sh)-3,18,5)}
     const top=a[1]>b[1]?a:b;if(i>0){g.strokeStyle='#6b4420';g.lineWidth=7;g.beginPath();g.moveTo(X(top[0]),Y(top[1]));g.lineTo(X(top[0]),Y(POLY[i][1][1]));g.stroke()}}}
   /* braces under floors */
   if(i>0){g.strokeStyle='#6b4420';g.lineWidth=6;const y0=POLY[i][1][1];for(const sd of[-1,1]){const bx=sd<0?40:960;g.beginPath();g.moveTo(X(bx),Y(y0-60));g.lineTo(X(bx-sd*-50),Y(y0-14));g.stroke()}}}
  /* top platform with ladder and wheel stand */
  g.strokeStyle='#6b4420';g.lineWidth=5;g.beginPath();g.moveTo(X(470),Y(600));g.lineTo(X(470),Y(CAPY));g.moveTo(X(530),Y(600));g.lineTo(X(530),Y(CAPY));g.stroke();g.lineWidth=3;for(let h=622;h<CAPY;h+=20){g.beginPath();g.moveTo(X(470),Y(h));g.lineTo(X(530),Y(h));g.stroke()}
  g.lineWidth=6;g.beginPath();g.moveTo(X(450),Y(CAPY-12));g.lineTo(X(480),Y(612));g.moveTo(X(550),Y(CAPY-12));g.lineTo(X(520),Y(612));g.stroke();
  g.fillStyle='#c99a5e';g.strokeStyle='#4a2c12';g.lineWidth=2.5;g.fillRect(X(CAPX0-10),Y(CAPY),CAPX1-CAPX0+20,15);g.strokeRect(X(CAPX0-10),Y(CAPY),CAPX1-CAPX0+20,15);g.fillStyle='#e2b878';g.fillRect(X(CAPX0-10),Y(CAPY),CAPX1-CAPX0+20,4);
  g.fillStyle='#8a5a2b';g.fillRect(X(493),Y(CAPY+52),14,52);g.strokeRect(X(493),Y(CAPY+52),14,52);
  /* a cannon looks in through the wall of the top floor and shoots the balls (was: a hatch for barrels) */
  {const cy=Y(619);g.lineJoin='round';g.strokeStyle='#14161e';g.lineWidth=3;
   g.fillStyle='#8a5a2b';g.beginPath();g.moveTo(X(2),Y(601));g.lineTo(X(6),Y(612));g.lineTo(X(58),Y(612));g.lineTo(X(64),Y(601));g.closePath();g.fill();g.stroke();
   const q=g.createLinearGradient(0,cy-24,0,cy+22);q.addColorStop(0,'#6d778c');q.addColorStop(.3,'#4a5265');q.addColorStop(1,'#1b1e29');g.fillStyle=q;
   g.beginPath();g.arc(X(-32),cy,6,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(X(-20),cy-22);g.quadraticCurveTo(X(-34),cy,X(-20),cy+20);g.lineTo(X(56),cy+16);g.lineTo(X(56),cy-18);g.closePath();g.fill();g.stroke();
   g.beginPath();g.roundRect(X(52),cy-24,16,46,5);g.fill();g.stroke();g.fillStyle='#07080c';g.beginPath();g.ellipse(X(68),cy-1,5,18,0,0,7);g.fill();
   const au=g.createLinearGradient(0,cy-24,0,cy+20);au.addColorStop(0,'#ffe28a');au.addColorStop(.5,'#d9a43a');au.addColorStop(1,'#7a5210');g.fillStyle=au;g.lineWidth=2;for(const b of[-12,36]){g.beginPath();g.roundRect(X(b),cy-22,8,42,2);g.fill();g.stroke()}
   g.strokeStyle='#ffffff50';g.lineWidth=2.5;g.beginPath();g.moveTo(X(0),cy-13);g.lineTo(X(32),cy-12);g.stroke();
   for(const a of[8,48]){g.fillStyle='#6b4420';g.strokeStyle='#2a1a0c';g.lineWidth=2.5;g.beginPath();g.arc(X(a),Y(607),7.5,0,7);g.fill();g.stroke();g.fillStyle='#d9a43a';g.beginPath();g.arc(X(a),Y(607),2.2,0,7);g.fill()}}
  /* start flag on the deck */
  g.strokeStyle='#5a4a3a';g.lineWidth=4;g.beginPath();g.moveTo(X(935),Y(0));g.lineTo(X(935),Y(95));g.stroke();g.fillStyle='#f3e6c0';g.beginPath();g.moveTo(X(935),Y(95));g.quadraticCurveTo(X(905),Y(85),X(895),Y(92));g.lineTo(X(895),Y(62));g.quadraticCurveTo(X(905),Y(56),X(935),Y(66));g.closePath();g.fill();g.strokeStyle='#8a7a5a';g.lineWidth=1.5;g.stroke();
  tower={c:t,X0,H1,w:X1-X0,h:H1-H0}};
 let bg=null;
 const buildBg=()=>{const t=document.createElement('canvas');t.width=Math.max(1,Math.round(W*dpr*.5));t.height=Math.max(1,Math.round(H*dpr*.5));const g=t.getContext('2d');g.scale(dpr*.5,dpr*.5);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#4fb3f0');gr.addColorStop(1,'#bfe9ff');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#ffffffdd';for(let i=0;i<6;i++){const cx=(i*0.19+.05)*W,cy=(.12+((i*37)%5)*.11)*H,r=H*.05;for(let k=0;k<4;k++){g.beginPath();g.arc(cx+k*r*.9,cy+(k%2)*r*.3,r*(k===1||k===2?1.2:.8),0,7);g.fill()}}bg=t};
 const drawClimb=()=>{S1=Math.min(H/VHW,W/700);if(!tower||tower.s!==S1){buildTower();tower.s=S1}
  const me=P[0];const tH=cl((me.cap?CAPY:me.h)-VHW*.38,-150,860-VHW);camH+=(tH-camH)*.12;const vw=W/S1,mx0=-240+vw/2,mx1=1240-vw/2,B=vw*.17,tX=me.cap?500:mx0>mx1?500:cl(cl(camX,me.x-B,me.x+B),mx0,mx1);camX+=(tX-camX)*.12;
  x.drawImage(bg,0,0,W,H);
  const SYb=h=>H-(h-camH)*S1;
  /* outside the walls (user 19:37): low floors see the sea, high floors see the sky. Horizon at the height of the 3rd floor */
  const hzY=SYb(330);if(hzY<H){const y0=Math.max(0,hzY),gr=x.createLinearGradient(0,hzY,0,hzY+H);gr.addColorStop(0,'#3aa8d8');gr.addColorStop(.5,'#1a7ab0');gr.addColorStop(1,'#0f5a8a');x.fillStyle=gr;x.fillRect(0,y0,W,H-y0);
   x.strokeStyle='#bfefff';x.lineWidth=2;x.globalAlpha=.7;x.beginPath();for(let r=0;r<10;r++){const yy=hzY+8+r*r*7*S1;if(yy>H)break;for(let px=((r*37+T*20*(r%2?1:-1))%90)-90;px<W;px+=90){x.moveTo(px,yy);x.quadraticCurveTo(px+8,yy-4,px+16,yy)}}x.stroke();x.globalAlpha=1;
   x.fillStyle='#ffffff55';x.fillRect(0,hzY-1,W,2)}
  const seaY=SYb(-60);
  if(seaY<H){x.fillStyle='#1e8fc0';x.fillRect(0,seaY,W,H-seaY);x.strokeStyle='#bfefff';x.lineWidth=2;x.beginPath();for(let px=-20;px<W+20;px+=40){const yy=seaY+Math.sin(px*.05+T*2)*4;x.moveTo(px,yy);x.quadraticCurveTo(px+10,yy-6,px+20,yy)}x.stroke()}
  const ox=W/2+(500-camX)*S1,oy=SYb(0);LX=v=>(v-500)*S1;LY=h=>-h*S1;
  x.save();x.translate(ox,oy);x.rotate(tilt*.45*PI/180);
  x.drawImage(tower.c,LX(tower.X0),LY(tower.H1),tower.w*S1,tower.h*S1);
  const ce=capE();wheel(LX(500),LY(CAPY+60),15*S1,ship.a*PI/180*8,!ce);
  if(!ce)wheelSign(LX(500),LY(CAPY+100),S1)
  for(const b of barrels)ballDraw(LX(b.x),LY(b.h+(b.g?23:17)),S1*(b.g?1.35:1),b.rot,b.g);
  oPud();for(const e of [P[1],P[2],P[3],P[0]]){/* my own monkey drawn last = in front */let px=LX(e.x),py=LY(e.h);if(e.cap){px=LX(500);py=LY(CAPY)}
   if(e.imm>0&&!e.cap&&Math.sin(T*30)>0)x.globalAlpha=.5;drawMonkey(e,px,py,.38*S1,e.cap?1:e.face);oBarf(e,px,py);x.globalAlpha=1;
   if(puT>0&&!e.cap){x.font=`${15*S1}px system-ui`;x.textAlign='center';x.fillText(puK==='f'?'⚡':'🐌',px+16*S1,py-40*S1)}
   if(e.stun>0){x.font=`${14*S1}px system-ui`;x.textAlign='center';x.fillText('💫',px,py-66*S1)}
   const lb=(NAMES[e.pi]||'')+(e.cap?' ⚓':''),ly=py-(e.pi===0?80:70)*S1;x.font=`700 ${13*S1}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#0b0826';x.fillStyle=e.col;x.strokeText(lb,px,ly);x.fillText(lb,px,ly);
   if(e.pi===0&&!e.cap){const by=py-(94+Math.sin(T*6)*2)*S1;x.fillStyle=e.col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(px,by+9*S1);x.lineTo(px-7*S1,by);x.lineTo(px+7*S1,by);x.closePath();x.fill();x.stroke()}}
  for(const f of fx)if(f.k==='bonk'){const u=f.t/.6,px=LX(f.x),py=LY(f.h)-u*20*S1;x.globalAlpha=1-u;x.font=`900 ${15*S1}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillStyle='#ffd23f';x.strokeStyle='#5a3416';x.lineWidth=3;x.strokeText('BONK!',px,py);x.fillText('BONK!',px,py);x.globalAlpha=1}else if(f.k==='poof'){const u=f.t/.6,px=LX(f.x),py=LY(f.h);x.save();x.globalAlpha=1-u;x.fillStyle='#ffe066';x.strokeStyle='#e0601a';x.lineWidth=2;x.beginPath();for(let i=0;i<16;i++){const a=i*PI/8,r=(i%2?14:30)*S1*(.6+u);x.lineTo(px+Math.cos(a)*r,py+Math.sin(a)*r)}x.closePath();x.fill();x.stroke();
   x.fillStyle='#ccc';for(let i=0;i<5;i++){const a=i*1.3;x.beginPath();x.arc(px+Math.cos(a)*36*S1*u*1.3,py+Math.sin(a)*24*S1*u-10*S1*u,7*S1*(1-u*.5),0,7);x.fill()}
   x.font=`900 ${13*S1}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillStyle='#ff4a2a';x.strokeStyle='#fff';x.lineWidth=3;x.strokeText('POOF!',px,py+4*S1);x.fillText('POOF!',px,py+4*S1);x.restore()}
  x.restore()};
 /* ---------- captain view (top-down, the ship sails to the right) ---------- */
 const palm=(px,py,s,a)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#2a6a2a';for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);x.beginPath();x.ellipse(s*.55,0,s*.55,s*.17,0,0,7);x.fill();x.restore()}x.fillStyle='#4fae3a';for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6+.5);x.beginPath();x.ellipse(s*.45,0,s*.45,s*.12,0,0,7);x.fill();x.restore()}x.fillStyle='#7a5a2a';x.beginPath();x.arc(0,0,s*.12,0,7);x.fill();x.restore()};
 const rock=(px,py,r,v,S)=>{if(!GB){x.fillStyle='#ffffff55';x.beginPath();x.arc(px,py,(r+6)*S,0,7);x.fill()}x.fillStyle='#7d7268';x.strokeStyle='#3a332c';x.lineWidth=Math.max(1,1.5*S);x.beginPath();for(let i=0;i<7;i++){const a=i*TAU/7+v,rr=r*S*(.8+.2*Math.sin(i*2.3+v*5));x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr)}x.closePath();x.fill();x.stroke();x.fillStyle='#a89a8c';x.beginPath();x.ellipse(px-r*S*.25,py-r*S*.3,r*S*.42,r*S*.28,-.4,0,7);x.fill()};
 const drawSea=(cx0,cy0,S,w,h,mini)=>{/* cx0,cy0 = world point at the screen's left/middle; returns world->screen */
  const SX=v=>(v-cx0)*S,SY=v=>(v-cy0)*S+h/2,x0=cx0-40,x1=cx0+w/S+40;
  x.fillStyle=NL?SUN?'#1f6f9c':'#22b4dc':'#1f9fc4';x.fillRect(0,0,w,h);
  if(!mini){x.strokeStyle='#7fd8f0';x.lineWidth=1.6;x.globalAlpha=.55;x.beginPath();const g0=Math.floor(x0/120)*120;for(let gx=g0;gx<x1;gx+=120)for(let gy=Math.floor((cy0-h/2/S)/90)*90;gy<cy0+h/2/S+90;gy+=90){const j=((gx*7+gy*13)%50)-25,px=SX(gx+j+Math.sin(T+gy)*8),py=SY(gy+j*.6);x.moveTo(px,py);x.quadraticCurveTo(px+10*S,py-5*S,px+20*S,py)}x.stroke();x.globalAlpha=1}
  /* banks = land (crash) */
  const st=mini?60:22;
  for(const sd of[-1,1]){for(const [off,col] of NL?SUN?[[-22,'#4cd6c8'],[0,'#e4b8ee'],[28,'#6b4ab8']]:[[-22,'#7ff0e2'],[0,'#ffe099'],[28,'#78cc52']]:[[-22,'#5fd0d6'],[0,'#f2d58c'],[28,'#5cb85a'],[80,'#3f9a45']]){x.fillStyle=col;x.beginPath();x.moveTo(SX(x0),sd<0?-10:h+10);for(let v=x0;v<=x1+st;v+=st){const e=cyF(v)+sd*(HW+off);x.lineTo(SX(v),SY(e))}x.lineTo(SX(x1+st),sd<0?-10:h+10);x.closePath();x.fill()}
   if(!mini){const i0=Math.floor(x0/170),i1=Math.ceil(x1/170);for(let i=i0;i<=i1;i++){const hs=Math.abs(Math.sin(i*12.9898+sd*4.1)*43758.5)%1,v=i*170+hs*60,e=cyF(v)+sd*(HW+40+hs*70);if(hs<.25)rock(SX(v),SY(cyF(v)+sd*(HW+6)),12+hs*30,hs*6,S);else palm(SX(v),SY(e),(26+hs*10)*S,hs*6)}}}
  near(WH,x0-80,x1+80,(q,qx)=>{const px=SX(qx),py=SY(q.y);x.save();x.translate(px,py);x.fillStyle='#1a86a8';x.beginPath();x.arc(0,0,q.r*S,0,7);x.fill();x.strokeStyle='#bff3ff';x.lineWidth=Math.max(1,2.4*S);for(let k=0;k<3;k++){x.beginPath();for(let u=0;u<1;u+=.05){const a=u*5+k*TAU/3+T*2.2*q.s,r=q.r*S*(1-u)*.95;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke()}x.restore()});
  near(WV,x0-40,x1+40,(q,qx)=>{/* user 2026-12-21 22:48: a drift that flows the way it pushes, no arrow */const px=SX(qx),py=SY(q.y),w=q.w*S,hw=WVW*S,sd=q.s;x.lineCap='round';
   x.fillStyle='#14789c88';x.beginPath();x.roundRect(px-hw,py-w,2*hw,2*w,hw);x.fill();
   const n=mini?3:Math.max(4,Math.round(q.w/26));for(const cx of mini?[0]:[-38,-13,13,38])for(let i=0;i<n;i++){const u=((i+(Math.abs(cx)<20?.5:0))/n+T*1.1*sd+(sd<0?1e3:0))%1,yy=py-w+2*w*u,a=Math.sin(u*PI),bw=11*S,bd=6*S*sd;
    x.globalAlpha=a*.95;x.strokeStyle='#e9fbff';x.lineWidth=(mini?4:3.2)*S;x.beginPath();x.moveTo(px+cx*S-bw,yy-bd);x.quadraticCurveTo(px+cx*S,yy+bd,px+cx*S+bw,yy-bd);x.stroke()}
   x.globalAlpha=1});
  near(PU,x0-40,x1+40,(q,qx)=>{if(got.has(Math.round(qx)))return;const px=SX(qx),py=SY(q.y)+Math.sin(T*3+qx)*2*S,z=20*S;x.save();x.translate(px,py);x.rotate(Math.sin(T*1.7+qx)*.15);x.fillStyle='#ffffff66';x.beginPath();x.arc(0,0,z*1.5,0,7);x.fill();x.fillStyle='#c8862e';x.strokeStyle='#5a3416';x.lineWidth=Math.max(1,2*S);x.fillRect(-z,-z,2*z,2*z);x.strokeRect(-z,-z,2*z,2*z);x.beginPath();x.moveTo(-z,-z);x.lineTo(z,z);x.moveTo(z,-z);x.lineTo(-z,z);x.stroke();
   x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=Math.max(2,3*S);x.font=`900 ${26*S}px GalG,GalSans,system-ui`;x.textAlign='center';x.textBaseline='middle';x.strokeText('?',0,1*S);x.fillText('?',0,1*S);x.textBaseline='alphabetic';x.restore()});
  near(OB,x0-60,x1+60,(q,qx)=>{const px=SX(qx),py=SY(q.y);if(q.big){x.fillStyle='#5fd0d6';x.beginPath();x.arc(px,py,(q.r+10)*S,0,7);x.fill();x.fillStyle='#f2d58c';x.beginPath();x.arc(px,py,q.r*S,0,7);x.fill();rock(px-q.r*.2*S,py+q.r*.1*S,q.r*.62,q.v,S);x.fillStyle='#5cb85a';x.beginPath();x.arc(px+q.r*.15*S,py-q.r*.2*S,q.r*.5*S,0,7);x.fill();if(!mini)palm(px+q.r*.2*S,py-q.r*.25*S,30*S,q.v)}else rock(px,py,q.r,q.v,S)});
  return{SX,SY}};
 const drawShip=(SX,SY,S,ce)=>{const px=SX(ship.x),py=SY(ship.y);x.save();x.translate(px,py);x.rotate(ship.a*PI/180);
  if(!GB){x.strokeStyle='#ffffffaa';x.lineWidth=3*S;x.beginPath();x.moveTo(-28*S,-9*S);x.quadraticCurveTo(-70*S,-22*S,-120*S,-36*S);x.moveTo(-28*S,9*S);x.quadraticCurveTo(-70*S,22*S,-120*S,36*S);x.stroke()}
  if(prot>0&&ce&&Math.sin(T*16)>0)x.globalAlpha=.3;/* user 22:09: a new captain's ship just blinks while protected, no text */
  x.fillStyle='#8a5a2b';x.strokeStyle='#3a2210';x.lineWidth=2*S;x.beginPath();x.moveTo(36*S,0);x.quadraticCurveTo(24*S,-14*S,-6*S,-13*S);x.lineTo(-28*S,-11*S);x.quadraticCurveTo(-33*S,0,-28*S,11*S);x.lineTo(-6*S,13*S);x.quadraticCurveTo(24*S,14*S,36*S,0);x.fill();x.stroke();
  x.fillStyle='#c99a5e';x.beginPath();x.moveTo(28*S,0);x.quadraticCurveTo(18*S,-9*S,-6*S,-9*S);x.lineTo(-24*S,-8*S);x.lineTo(-24*S,8*S);x.lineTo(-6*S,9*S);x.quadraticCurveTo(18*S,9*S,28*S,0);x.fill();
  x.strokeStyle='#a8743c';x.lineWidth=1*S;for(let k=-6;k<=6;k+=4){x.beginPath();x.moveTo(-23*S,k*S);x.lineTo(20*S,k*S*.8);x.stroke()}
  x.strokeStyle='#5a3416';x.lineWidth=2.5*S;x.beginPath();x.moveTo(6*S,-16*S);x.lineTo(6*S,16*S);x.stroke();x.fillStyle='#3a2210';x.beginPath();x.arc(6*S,0,3.5*S,0,7);x.fill();
  x.fillStyle=ce?ce.col:'#f3e6c0';x.beginPath();x.moveTo(-20*S,0);x.lineTo(-34*S,-6*S);x.lineTo(-34*S,6*S);x.closePath();x.fill();
  if(ce){x.fillStyle=ce.col;x.strokeStyle='#fff';x.lineWidth=1.5*S;x.beginPath();x.arc(-15*S,0,5*S,0,7);x.fill();x.stroke()}
  x.globalAlpha=1;
  x.restore()};
 const drawCapt=()=>{S2=Math.min(H/560,W/1000);const ce=capE();
  const cx0=ship.x-W*.3/S2;camY2+=(ship.y-camY2)*.08;const {SX,SY}=drawSea(cx0,camY2,S2,W,H,false);drawShip(SX,SY,S2*1.25,ce)};
 let camY2=ship.y;
 const krDraw=()=>{const k=KR,S=Math.min(H/(2*KHW+90),W/900),cx0=k.x-W*.28/S,SX=v=>(v-cx0)*S,SY=v=>v*S+H/2;
  x.fillStyle='#123a5a';x.fillRect(0,0,W,H);const gr=x.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#2a0f3a');gr.addColorStop(.35,'#0f3f66');gr.addColorStop(1,'#145a80');x.fillStyle=gr;x.fillRect(0,SY(-KHW),W,2*KHW*S);
  x.strokeStyle='#5fb4d8';x.globalAlpha=.4;x.lineWidth=1.5;x.beginPath();const g0=Math.floor((cx0-40)/90)*90;for(let gx=g0;gx<cx0+W/S+90;gx+=90)for(let gy=-KHW+30;gy<KHW;gy+=70){const px=SX(gx+((gy*7)%45)),py=SY(gy);x.moveTo(px-12*S,py);x.quadraticCurveTo(px,py-6*S,px+12*S,py)}x.stroke();x.globalAlpha=1;
  /* dark rocky walls */
  for(const sd of[-1,1]){x.fillStyle='#2b2630';x.beginPath();x.moveTo(0,sd<0?0:H);for(let px=0;px<=W+30;px+=30){const v=cx0+px/S,j=Math.abs(Math.sin(Math.floor(v/30)*12.9898+sd)*43758.5)%1;x.lineTo(px,SY(sd*(KHW+4+j*16)))}x.lineTo(W+30,sd<0?0:H);x.closePath();x.fill();x.strokeStyle='#5a5060';x.lineWidth=2;x.stroke()}
  /* rocks and tentacles */
  for(const q of k.ob){const px=SX(q.x);if(px<-80||px>W+80)continue;const py=SY(krObY(q));
   if(q.tent){const by=SY(q.y+Math.sign(q.y||1)*(KHW+20)*0)+0,base=SY(Math.sign(q.y-krObY(q))*0+(q.y>0?KHW:-KHW));x.strokeStyle='#7a2d86';x.lineCap='round';x.lineWidth=q.r*1.6*S;x.beginPath();x.moveTo(px+Math.sin(T*3+q.ph)*10*S,base);x.quadraticCurveTo(px+Math.sin(T*2+q.ph)*30*S,(base+py)/2,px,py);x.stroke();x.lineWidth=q.r*1.1*S;x.strokeStyle='#a447b4';x.stroke();
    x.fillStyle='#f0b8f4';for(let i=0;i<4;i++){const u=.25+i*.2,yy=base+(py-base)*u;x.beginPath();x.arc(px+3*S,yy,2.4*S,0,7);x.fill()}x.fillStyle='#a447b4';x.beginPath();x.arc(px,py,q.r*.8*S,0,7);x.fill()}
   else rock(px,py,q.r,Math.floor(q.ph*3)%4,S)}
  /* the giant rock with the trident at the end */
  {const px=SX(KLEN+120),py=SY(0),R=110*S;if(px<W+R*1.5){x.fillStyle='#6f6672';x.strokeStyle='#2a242c';x.lineWidth=4*S;x.beginPath();x.moveTo(px-R,py+R*.9);x.lineTo(px-R*.8,py-R*.5);x.lineTo(px-R*.2,py-R);x.lineTo(px+R*.6,py-R*.75);x.lineTo(px+R,py+R*.2);x.lineTo(px+R*.5,py+R);x.closePath();x.fill();x.stroke();
    x.save();x.translate(px-R*.1,py-R*.2);x.rotate(-.3);x.scale(S,S);x.shadowColor='#3cf0ff';x.shadowBlur=16+8*Math.sin(T*5);x.lineCap='round';x.lineJoin='round';
    const tri=()=>{x.beginPath();x.moveTo(0,40);x.lineTo(0,-62);x.moveTo(-22,-58);x.quadraticCurveTo(-22,-40,0,-38);x.quadraticCurveTo(22,-40,22,-58);x.stroke();for(const tx of[-22,0,22]){x.beginPath();x.moveTo(tx-6,tx?-56:-60);x.lineTo(tx,tx?-74:-80);x.lineTo(tx+6,tx?-56:-60);x.closePath();x.fill();x.stroke()}};
    x.strokeStyle='#8a6a00';x.fillStyle='#ffd23f';x.lineWidth=9;tri();x.shadowBlur=0;x.strokeStyle='#ffd23f';x.lineWidth=5;tri();x.fillStyle='#3cf0ff';x.beginPath();x.arc(0,-38,4,0,7);x.fill();x.restore()}}
  /* the kraken chasing from behind */
  {const kx=Math.min(SX(k.x)-W*.2,W*.05)-Math.sin(T*1.7)*8,ky=H/2+Math.sin(T*1.3)*14*S,R=Math.min(H*.3,95*S);x.fillStyle='#7a2d86';for(let i=0;i<5;i++){const a=-1+i*.5;x.save();x.translate(kx,ky);x.rotate(a+Math.sin(T*3+i)*.15);x.beginPath();x.ellipse(R*1.05,0,R*.95,R*.13,0,0,7);x.fill();x.restore()}
   x.fillStyle='#8e379b';x.beginPath();x.ellipse(kx-R*.35,ky,R*.75,R*.62,0,0,7);x.fill();x.strokeStyle='#4a1550';x.lineWidth=3;x.stroke();
   for(const sd of[-1,1]){x.fillStyle='#fff6b0';x.beginPath();x.ellipse(kx+R*.05,ky+sd*R*.25,R*.13,R*.1,0,0,7);x.fill();x.fillStyle='#1a0a1a';x.beginPath();x.ellipse(kx+R*.1,ky+sd*R*.25,R*.045,R*.08,0,0,7);x.fill()}}
  /* my ship */
  const sx=ship.x,sy=ship.y;ship.x=k.x;ship.y=k.y;drawShip(v=>SX(v),v=>SY(v),S*1.25,capE());ship.x=sx;ship.y=sy;
  krBar()};
 /* progress bar to the trident */
 const krBar=()=>{const k=KR,bw=Math.min(300,W*.4),bx=W/2-bw/2,by=H-22;x.fillStyle='#0b0826aa';x.beginPath();x.roundRect(bx,by,bw,10,5);x.fill();x.fillStyle='#7fe9ff';x.beginPath();x.roundRect(bx,by,bw*cl(k.x/KLEN,0,1),10,5);x.fill();x.font='16px system-ui';x.textAlign='center';x.fillText('🔱',bx+bw+14,by+10)};
 /* ---------- small windows (#3) ---------- */
 const miniShip=(mx,my,mw,mh)=>{x.save();x.beginPath();x.roundRect(mx,my,mw,mh,8);x.clip();x.translate(mx,my);const S=mh/600,ce=capE();const {SX,SY}=drawSea(ship.x-mw*.3/S,ship.y,S,mw,mh,true);drawShip(SX,SY,S*1.6,ce);x.restore();
  x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.roundRect(mx,my,mw,mh,8);x.stroke();x.font='700 10px GalG,GalSans,system-ui';x.textAlign='left';x.fillStyle='#fff';x.strokeStyle='#0b0826';x.lineWidth=3;if(ce){x.fillStyle=ce.col;x.beginPath();x.arc(mx+11,my+mh-11,6,0,7);x.fill();x.stroke()}};
 const miniTower=(mx,my,mw,mh)=>{x.save();x.fillStyle='#0b2a44cc';x.beginPath();x.roundRect(mx,my,mw,mh,8);x.fill();const sx=mw/1060,sy=(mh-10)/780,MX=v=>mx+(v+30)*sx,MY=h=>my+mh-6-(h+20)*sy;x.strokeStyle='#d8aa6a';x.lineWidth=2.5;
  for(let i=0;i<NP;i++){const p=POLY[i];x.beginPath();x.moveTo(MX(p[0][0]),MY(p[0][1]));for(const q of p)x.lineTo(MX(q[0]),MY(q[1]));x.stroke()}
  x.strokeStyle='#ffc46a';x.lineWidth=1;for(const b of barrels){x.fillStyle=b.g?'#ff7a2a':'#1d212c';x.beginPath();x.arc(MX(b.x),MY(b.h+12),b.g?3.4:2.6,0,7);x.fill();x.stroke()}
  for(const e of P){if(e.cap)continue;x.fillStyle=e.col;x.beginPath();x.arc(MX(e.x),MY(e.h+18),4.5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1.2;x.stroke()}
  x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.roundRect(mx,my,mw,mh,8);x.stroke();if(puT>0||ghT>0){const ic=puT>0?(puK==='f'?'⚡':'🐌')+' '+Math.ceil(puT):'';x.globalAlpha=.6+.4*Math.abs(Math.sin(T*3));x.font=`900 ${Math.round(mh*.26)}px GalG,GalSans,system-ui`;x.textAlign='center';x.direction='ltr';x.lineWidth=4;x.strokeStyle='#0b0826';x.fillStyle=puT>0&&puK!=='f'?'#9fd8ff':'#ffe066';x.strokeText(ic,mx+mw/2,my+mh*.42);x.fillText(ic,mx+mw/2,my+mh*.42);if(!ic)ballDraw(mx+mw/2,my+mh*.34,mh*.15/17,T*2,1);x.globalAlpha=1}x.restore()};
 /* empty wheel sign (user 2026-12-22: symbols, no text): a gold arrow bobbing down onto the wheel. px,py = arrow centre, k = scale */
 const wheelSign=(px,py,k)=>{const yy=py+Math.sin(T*3)*4*k;x.save();x.translate(px,yy);x.scale(k,k);x.shadowColor='#ffd23f';x.shadowBlur=10;x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=3;x.lineJoin='round';x.beginPath();x.moveTo(0,16);x.lineTo(-15,-2);x.lineTo(-6,-2);x.lineTo(-6,-16);x.lineTo(6,-16);x.lineTo(6,-2);x.lineTo(15,-2);x.closePath();x.stroke();x.fill();x.restore()};
 /* ---------- HUD ---------- */
 const txt=(s,px,py,sz,col,al)=>{x.font=`800 ${sz}px GalG,GalSans,system-ui`;x.textAlign=al||'center';x.lineWidth=Math.max(3,sz*.22);x.strokeStyle='#0b0826';x.fillStyle=col||'#fff';x.strokeText(s,px,py);x.fillText(s,px,py)};
 let salV=null,salT=0;const salL=()=>{if(salV==null||T-salT>2){salT=T;try{let d=document.getElementById('salP');if(!d){d=document.createElement('div');d.id='salP';d.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left)';document.body.appendChild(d)}const v=parseFloat(getComputedStyle(d).paddingLeft)||0;salV=Math.max(0,v-A.getBoundingClientRect().left)}catch(_){salV=0}}return salV};
 const hud=()=>{const me=P[0],ce=capE(),TOP=Math.min(66,H*.17),mw=Math.min(128,W*.155),mh=mw*.62,mx=6+salL(),my=Math.min(58,H*.15);/* user 2026-12-21 21:05: small window smaller and further into the top-left corner, clear of the iPhone camera cutout */
  if(me.cap){miniTower(mx,my,mw,mh);
   
   const R=Math.min(58,H*.15);if(!N2)wheel(W/2,H-R*.95,R,ship.a*PI/180*9,false);
   if(!N2)for(const sd of[-1,1]){const ax=W/2+sd*(R*1.9+Math.min(120,W*.16)),ay=H-R*.8,on=sd<0?(steerT.l||keys.ArrowLeft||keys.KeyA):(steerT.r||keys.ArrowRight||keys.KeyD);x.save();x.translate(ax,ay);x.scale(sd,1);x.globalAlpha=on?.9:.4;x.fillStyle='#eaf6ff';x.strokeStyle='#5a7a99';x.lineWidth=2;x.beginPath();x.moveTo(34,0);x.lineTo(6,-24);x.lineTo(6,-11);x.lineTo(-30,-11);x.lineTo(-30,11);x.lineTo(6,11);x.lineTo(6,24);x.closePath();x.fill();x.stroke();x.restore()}x.globalAlpha=1;
   
   if(!N2)/* user 2026-12-21 22:49: distance the ship has sailed since the start (all captains together); 10 world units = 1 m, so the secret opening is at 600 m (+1200 m per lap) */{const m=Math.max(0,Math.floor(ship.x/10));const od=x.direction;x.direction='rtl';txt(`🧭 ${m.toLocaleString('en-US')} מ׳`,14+salL(),H-20,Math.min(24,W*.03),'#fff','left');x.direction=od}
  /* user 2026-12-21 22:51: no steering hint text */}
  else{miniShip(mx,my,mw,mh);
   if(!ce){const R0=Math.min(20,H*.05);wheel(W/2,TOP+50,R0,T*.8,true);wheelSign(W/2,TOP+50-R0*2.2,.75)}
   if(warnT>0&&Math.sin(T*6)>-.3)txt(warnTxt,W-70,H*.42-52,Math.min(30,W*.04),'#fff');
   if(Math.abs(tilt)>3){const a=tilt*.45*PI/180;x.save();x.translate(W-70,H*.42);x.fillStyle='#0b2a44aa';x.beginPath();x.arc(0,-6,32,PI,TAU);x.lineTo(32,4);x.lineTo(-32,4);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.globalAlpha=.95;x.beginPath();x.arc(0,0,24,PI+.2,TAU-.2);x.stroke();x.rotate(a);x.strokeStyle='#ffd23f';x.lineWidth=4;x.beginPath();x.moveTo(0,0);x.lineTo(0,-22);x.stroke();x.restore();}}
  if(puT>0&&!me.cap)txt(`${puK==='f'?'⚡':'🐌'} ${Math.ceil(puT)}`,W-64,H-24,Math.min(26,W*.032),puK==='f'?'#ffe066':'#9fd8ff');
  if(toast&&!N2){const u=1.2-toast.t,sc=u<.18?.4+u/.18*.8:1.2-Math.min(.2,(u-.18)*.8);x.globalAlpha=Math.min(1,toast.t*3);if(toast.w){const R0=Math.min(17,H*.045)*sc,wy=TOP+16;x.save();x.strokeStyle=toast.col;x.lineWidth=3;x.shadowColor=toast.col;x.shadowBlur=8;x.beginPath();x.arc(W/2,wy,R0*1.45,0,7);x.stroke();x.restore();wheel(W/2,wy,R0,u*6,false)}else{x.save();x.translate(W/2,H*.45);x.scale(sc,sc);toast.gb?ballDraw(0,0,Math.min(36,H*.09)/17,-u,1):txt(toast.txt,0,0,Math.min(72,H*.18),'#fff');x.restore()}x.globalAlpha=1}
  if(phase==='cd'){x.fillStyle='#0b0826aa';EDBAR(x,0,H*.3,W,H*.3);txt('מרוץ הקברניט',W/2,H*.43,Math.min(44,H*.1),'#fff');}};
 /* ---------- the same pictures drawn by the graphics card (games/gfx.js); clock, small window and texts stay on the 2D canvas ---------- */
 const SEAS=`float cy(float v){return 200.*sin(5.23598775e-4*v+uB.x)+60.*sin(1.57079633e-3*v+uB.y);}
void main(){vec2 q=uR.xy+vT*uR.zw;float t=uTm;vec3 c;vec3 l=texture(uM,vL).rgb*2.;
if(uC.x<.5){float d=200.-abs(q.y-cy(q.x)),w=sin(q.x*.03+t)*3.+sin(q.x*.071-t*1.3)*2.;
 float n=net(q*.05,t*.9),n2=net(q.yx*.09+4.,t*.7);
 vec3 deep=uA.rgb,sh=mix(uA.rgb,vec3(.36,.88,.86),.72);c=mix(sh,deep,smoothstep(4.,95.,d));c+=vec3(.5,.8,.85)*(n*n*.17+n2*.05)*mix(1.4,1.,smoothstep(0.,60.,d));
 c*=.93+.09*sin(q.x*.008+sin(q.y*.011+t*.2)*2.+t*.25);c+=pow(net(q*.15+vec2(t*.4,-t*.2),t*1.5)*n,2.)*.7*vec3(1.,.96,.85);
 float f=smoothstep(7.,1.,abs(d-6.-w))*.85+smoothstep(4.,0.,abs(d-20.-w*1.6))*.35*n2*3.;c=mix(c,vec3(.97,1.,1.),clamp(f,0.,1.)*step(-6.,d));
 float g=sin(q.x*.9)*sin(q.y*1.1)*.5+.5;vec3 sand=vec3(.95,.82,.55)*(.96+.05*g);sand=mix(sand*.78,sand,smoothstep(-1.,-10.,d+w*.4));
 vec3 gr=mix(vec3(.38,.73,.33),vec3(.22,.55,.26),smoothstep(-30.,-95.,d+6.*sin(q.x*.05)));gr*=.95+.05*sin(q.x*.031+2.*sin(q.y*.043))+.05*sin(q.y*.037+2.*sin(q.x*.029))+.035*sin(q.x*.23+q.y*.31+3.*sin(q.x*.017));
 vec3 land=mix(sand,gr,smoothstep(-26.,-31.,d+3.*sin(q.x*.11)+2.*sin(q.x*.27)));c=mix(land,c,smoothstep(-2.,1.,d+w*.5));if(uB.z>.5)c*=vec3(1.05,.97,.86);}
else{float d=175.-abs(q.y),j=7.+4.*sin(q.x*.041+sign(q.y))+3.*sin(q.x*.097+sign(q.y)*2.)+1.5*sin(q.x*.23);float n=net(q*.045,t*1.4),n2=net(q.yx*.1+2.,t*1.2);
 c=mix(vec3(.05,.20,.34),vec3(.16,.06,.26),smoothstep(.45,.0,vT.x));c+=vec3(.25,.5,.75)*(n*.22+n2*.1);c+=vec3(.3,.1,.5)*smoothstep(50.,0.,d)*.35;c+=pow(net(q*.13+vec2(t*2.5,0.),t*2.)*n,2.)*.9;
 float f=smoothstep(9.,0.,abs(d+j-3.-3.*sin(q.x*.05+t*3.)));c=mix(c,vec3(.75,.85,1.),f*.7);
 vec3 rk=vec3(.17,.15,.20)*(1.+.35*sin(q.x*.09+sin(q.y*.13)*3.)*sin(q.y*.11));rk+=.13*smoothstep(12.,0.,-d-j)*vec3(.8,.7,1.);c=mix(rk,c,smoothstep(-2.,0.,d+j));}
c=c*min(l,vec3(1.7))+max(l-1.1,0.)*.12;o=vec4(c,1.);}`;
 /* the sea seen from the side, behind the wall */
 const SIDE=`void main(){float y=vT.y*uR.w,z=9./(y+5.);vec2 p=vec2((vT.x*uR.z-uA.w)*z*.09,z*26.+uTm*.35);float n=net(p*1.1,uTm*1.2),k=clamp(y/uR.w,0.,1.);
vec3 c=mix(uB.rgb,uA.rgb,pow(k,.45));c+=(n*.3+.2*net(p.yx*2.1,uTm))*mix(uC.rgb,vec3(.5,.8,.9),k)*(1.-k*.5);float s=exp(-pow((vT.x-uC.w)*uR.z/(26.+y*.55),2.));c+=uC.rgb*s*(.08+n*.4);c*=min(1.,.84/max(max(c.r,c.g),c.b));o=vec4(c,1.);}`;
 if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({glow:1,A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:NL?{sea:SEAS,nsea:NSEA,nside:NSIDE,nsky:NSKY,nhull:NHULL}:{sea:SEAS,side:SIDE}});if(SG)SG.me=()=>!P[0].cap&&[W/2+(P[0].x-camX)*S1,H-(P[0].h+38-camH)*S1,113*S1,P[0].face,24];
 let GB=0,gN=0;const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;GB=1;try{fn()}finally{x=sv;GB=0}},ttl);
 const LAMP=[[420,110],[760,262],[330,412],[800,560],[160,730],[840,730]],PORT=[[300,90],[500,250],[800,392],[680,550]],hash=i=>Math.abs(Math.sin(i*12.9898+4.1)*43758.5)%1;
 /* the painted tower with soft shadows under the floors, once */
 const towerGL=()=>{const c2=GFX.cvs(tower.c.width,tower.c.height),g=c2.getContext('2d'),k=c2.width/tower.w;g.drawImage(tower.c,0,0);g.globalCompositeOperation='source-atop';g.setTransform(k,0,0,k,0,0);const X=v=>v-tower.X0,Y=h=>tower.H1-h;
  for(let i=1;i<6;i++){const p=POLY[i],y=Y(p[1][1])+(i===5?15:22),a=i===5?CAPX0-10:38,b=i===5?CAPX1+10:962,q=g.createLinearGradient(0,y,0,y+(i===5?40:74));q.addColorStop(0,'#1c0c04a8');q.addColorStop(.3,'#1c0c0450');q.addColorStop(1,'#1c0c0400');g.fillStyle=q;g.fillRect(X(a),y,b-a,74)}
  for(const [a,b] of[[38,150],[962,850]]){const q=g.createLinearGradient(X(a),0,X(b),0);q.addColorStop(0,'#1c0c0480');q.addColorStop(1,'#1c0c0400');g.fillStyle=q;g.fillRect(X(Math.min(a,b)),Y(820),112,820)}
  for(let i=0;i<5;i++){const p=POLY[i];g.strokeStyle='#ffe9b8c0';g.lineWidth=2;g.beginPath();p.forEach((q,j)=>j?g.lineTo(X(q[0]),Y(q[1])+1):g.moveTo(X(q[0]),Y(q[1])+1));g.stroke()}
  {const q=g.createLinearGradient(0,Y(10),0,Y(-130));q.addColorStop(0,'#0000');q.addColorStop(1,'#0a0410a0');g.fillStyle=q;g.fillRect(0,Y(10),tower.w,140)}return c2};
 const poofs=(G,V)=>{for(const f of fx){if(f._g)continue;f._g=1;const px=f.x-500,py=-f.h;if(f.k==='bonk'){G.text(px,py-14,'BONK!','#ffd23f',19);G.bits(px,py,7,'star',[0xffd23f,0xffffff],230,500,{s:13});G.flash(px,py,120,0xffe27a,.6,.2)}
   else{G.boom(px,py,34,{g:600,sh:.18});f.ball?G.bits(px,py,9,'disc',[0x59637a,0x2f3546,0xffb050],280,700,{s:7}):G.bits(px,py,8,'plank',[0xffffff],280,700,{s:17,lit:1});G.text(px,py-6,'POOF!','#ff5a3a',17)}}};
 const gMonkey=(G,e,px,py,K,face,a)=>{const RI=window.rotImg&&(rotImg(e.eq,null,face>0?90:270,0,1,e.on>=0&&Math.abs(e.vx)>20?Math.round(Math.sin(T*14)*2)*12:(e.on<0?24:12),1)||rotImg(e.eq,null,face>0?90:270,0,1,0,1)),PK=PKS[e.eq.kind]||1,m=G.monkey(RI,e.pi,K*PK*S1),sq=1-e.sq*1.5,tl=e.kb>0?-face*Math.min(.6,e.kb):cl(e.vx*.0004,-.09,.09)+bfL(e);
  G.xf=e.pi===0&&window.DNC?DNCT(px,py,162*K):null;if(m)G.put(m,px,py+2,K*PK*(2-sq),K*PK*sq,tl,a,.8,0,bfCol(e));else G.spr('disc',px,py-20,18,40,0,G.hx(e.col),a);G.xf=null};
 const CV=()=>P[0].cap&&!window.DNC;/* captain's sea view; the victory dance is on the tower */
 const gClimb=(G,dt)=>{S1=Math.min(H/VHW,W/700);if(!tower||tower.s!==S1){buildTower();tower.s=S1;gN++}
  const me=P[0],tH=cl((me.cap?CAPY:me.h)-VHW*.38,-150,860-VHW);camH+=(tH-camH)*.12;const vw=W/S1,mx0=-240+vw/2,mx1=1240-vw/2,B=vw*.17,tX=me.cap?500:mx0>mx1?500:cl(cl(camX,me.x-B,me.x+B),mx0,mx1);camX+=(tX-camX)*.12;
  G.amb=SUN?[.40,.35,.35]:[.41,.37,.37];const hzY=H-(330-camH)*S1,sx=W*.8;
  const C=SUN?{a:0x3a4fa8,b:0xffa45a,g:0xffc060,cl:0xffd9b8,sea:[.10,.28,.50],hz:[1,.62,.36],gl:[1,.62,.25]}:{a:0x2f9bea,b:0xc4ecff,g:0xfff2c0,cl:0xffffff,sea:[.05,.34,.56],hz:[.55,.85,.95],gl:[1,.95,.75]};
  const sy=hzY-(SUN?26:150);G.grad(0,0,W,Math.max(H*.2,Math.min(H,hzY)),C.a,C.b);G.spr('glow',sx,sy,520,520,0,C.g,.8,1);G.spr('disc',sx,sy,SUN?84:64,SUN?84:64,0,SUN?0xfff0c0:0xffffff,.95);
  for(let i=0;i<7;i++){const z=.5+.5*hash(i),w=(170+130*hash(i+9))*z,x0=(((hash(i+20)*1.4*W+G.t*9*z-camX*.12*z*S1)%(W+w*2))+W+w*2)%(W+w*2)-w,y0=hzY-(60+hash(i+40)*330)*S1;G.spr('cloud',x0,y0,w,w*.43,0,C.cl,.55+.4*z)}
  if(hzY<H){const y0=Math.max(-H,hzY);G.area('side',0,y0,W,H-y0,{uA:[...C.sea,W/2-camX*.25],uB:[...C.hz,0],uC:[...C.gl,sx/W]})}
  G.world(S1,W/2+(500-camX)*S1,H+camH*S1,tilt*.45*PI/180);
  const tt=G.big('tower',gN+'|'+S1+'|'+dpr,towerGL);G.picture(tt,tower.X0-500,-tower.H1,tower.w,tower.h,1);
  LAMP.forEach(([a,h],i)=>{const f=1+.10*Math.sin(G.t*7+i*2)+.07*Math.sin(G.t*17+i),lx=a-500,ly=-h;G.light(lx,ly,210*f,0xffa048,.62);G.light(lx,ly,80,0xffd890,.5);G.spr('glow',lx,ly,96*f,96*f,0,0xffa845,.75,1);G.spr('glow',lx,ly,30,38,0,0xfff0c0,.9,1)});
  PORT.forEach(([a,h],i)=>{const lx=a-500,ly=-h;G.light(lx,ly,120,SUN?0xffc080:0xbfe4ff,.35);const s=.13+.04*Math.sin(G.t*.8+i);G.quad(G.C.ray,lx-10,ly-10,lx+10,ly-10,lx+68,ly+118,lx-4,ly+118,SUN?0xffc080:0xcfeaff,s*2.2,1)});
  if(Math.random()<dt*5)G.add({k:'glow',x:rnd(-450,450),y:-camH-rnd(0,VHW),vx:rnd(-7,7),vy:rnd(-9,2),s:rnd(3,6),d:rnd(2.5,5),c:0xffd9a0,a:.5,add:1,fade:1,l:1});
  /* sea spray on the hull */
  if(camH<60&&Math.random()<dt*9)G.add({k:'puff',x:rnd(-560,580),y:rnd(66,100),vx:-40,vy:rnd(-60,-20),g:90,dr:1,s:12,s1:36,d:.9,c:0xe8fbff,a:.5,l:1});
  G.parts(1);
  const ce=capE();{const wy=-(CAPY+60);if(!ce){G.light(0,wy,150,0xffd23f,.8);G.spr('glow',0,wy,120+10*Math.sin(G.t*5),120+10*Math.sin(G.t*5),0,0xffc22a,.9,1);for(let i=0;i<8;i++)G.spr('streak',Math.cos(G.t*.6+i*.785)*34,wy+Math.sin(G.t*.6+i*.785)*34,42,7,G.t*.6+i*.785+PI,0xffe28a,.5,1)}
   G.put(bake('wheel',46,46,23,23,S1*G.D*1.3,()=>wheel(0,0,15,0,false)),0,wy,1,1,ship.a*PI/180*8);if(!ce)G.put(bake('wsign',60,66,30,33,S1*G.D*1.3,()=>wheelSign(0,0,1)),0,-(CAPY+100)+Math.sin(T*3)*4)}
  /* cannonballs: the iron and its shine stand still, the mark turns; warm sparks where the ball meets the floor */
  for(const b of barrels){const gi=b.g,bx=b.x-500,r=gi?23:17,by=-(b.h+r),sc=gi?1.35:1;if(!b._n){b._n=1;if(b.x<140&&b.h>=595){G.flash(-425,-619,130,0xffb050,.9,.22);G.puffs(-420,-619,5,0xd8d2cc,20,{vx:70})}}
   let fl=-1;for(let i=4;i>=0;i--){const q=surfH(i,b.x);if(q!=null&&q<=b.h+3){fl=q;break}}if(fl>-1){const gp=Math.min(1,(b.h-fl)/90);G.spr('soft',bx,-fl+1,r*2.3*(1-gp*.4),8,0,0x140602,.6*(1-gp*.7))}
   if(gi){G.light(bx,by,130,0xff6a1a,.6);G.spr('glow',bx,by,r*3.7,r*3.7,0,0xff7a20,.75,1)}else{G.light(bx,by,80,0xffb060,.35);G.spr('glow',bx,by,r*3,r*3,0,0xffb060,.3,1)}
   const kr=S1*G.D*1.5;G.put(bake('cbB'+gi,40,40,20,20,kr,()=>ballBase(17,gi)),bx,by,sc,sc,0,1,.3);G.put(bake('cbM'+gi,40,40,20,20,kr,()=>ballMark(17,gi)),bx,by,sc,sc,b.rot,1,gi?.1:.3);G.put(bake('cbG',40,40,20,20,kr,()=>ballGloss(17)),bx,by,sc,sc,0,1,0);
   if(b.on>=0){b._e=(b._e||0)+dt;if(b._e>(gi?.04:.09)){b._e=0;G.add({k:'streak',spark:1,x:bx-b.dir*r*.4,y:-b.h-1,vx:-b.dir*rnd(40,130),vy:rnd(-90,-15),g:300,dr:1,s:gi?2.4:1.8,d:rnd(.18,.36),c:gi?0xff8a30:0xffc87a,a:1,add:1})}
    if(gi&&Math.random()<dt*14)G.puffs(bx-b.dir*16,by-6,1,0x6a5f5a,13)}
   if(b._on===-1&&b.on>=0)G.puffs(bx,-b.h,4,0xc9a57a,11);b._on=b.on}
  poofs(G);
  gPud(G);for(const e of[P[1],P[2],P[3],P[0]]){let px=e.x-500,py=-e.h;if(e.cap){px=0;py=-CAPY}const al=e.imm>0&&!e.cap&&!SG.shot&&Math.sin(T*30)>0?.5:1;
   let fl=null;for(let i=5;i>=0;i--){const q=surfH(i,e.x);if(q!=null&&q<=e.h+3){fl=q;break}}if(fl!=null&&!e.cap){const gp=Math.min(1,(e.h-fl)/120);G.spr('soft',px,-fl+1,34*(1-gp*.45),9,0,0x140602,.6*(1-gp*.7))}
   if(e._on!=null&&e._on<0&&e.on>=0)G.puffs(px,py,5,0xd8b88a,11);if(e._on>=0&&e.on<0&&e.vh>100)G.puffs(px,py,3,0xd8b88a,9);e._on=e.on;
   if(e.on>=0&&Math.abs(e.vx)>90&&!e.cap){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.16;G.puffs(px-Math.sign(e.vx)*10,py,1,0xd8b88a,8,{a:.35})}}
   if(e.fly){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.03;G.add({k:'puff',x:px,y:py-20,s:14,s1:34,d:.4,c:0xffffff,a:.4,r:Math.random()*6})}}
   if(e.cap){G.light(0,py-30,130,0xffd890,.4);G.spr('glow',0,py-24,120,120,0,0xffc040,.35,1)}
   if(puT>0&&!e.cap){const f=puK==='f',cc=f?0xffe066:0x7fc8ff;G.spr('glow',px,py-22,74,74,0,cc,.5,1);if(f&&Math.abs(e.vx)>60)for(let k=0;k<3;k++)G.spr('streak',px-e.face*(24+k*5),py-10-k*12,36,4,e.face>0?0:PI,cc,.8,1)}
   gMonkey(G,e,px,py,.38,e.cap?1:e.face,al);gBarf(G,e,px,py,dt);
   if(puT>0&&!e.cap)G.label(puK==='f'?'⚡':'🐌',px+16,py-44,15,'#fff',0);
   if(e.stun>0)for(let k=0;k<3;k++){const a=G.t*6+k*2.09;G.spr('star',px+Math.cos(a)*15,py-60+Math.sin(a)*5,10,10,a,0xffe066,1)}
   G.label((NAMES[e.pi]||'')+(e.cap?' ⚓':''),px,py-(e.pi===0?84:74),13,e.col,3);
   if(e.pi===0&&!e.cap){const by=py-104-Math.sin(T*6)*2,cc=G.hx(e.col);G.quad(G.C.px,px-9,by-2,px+9,by-2,px,by+11,px,by+11,0xffffff,1);G.quad(G.C.px,px-6.5,by-.5,px+6.5,by-.5,px,by+8.5,px,by+8.5,cc,1)}}
  G.parts();G.texts()};
 /* ---------- top view ---------- */
 const gPalm=(G,px,py,s,a)=>{const c=bake('palm',64,64,32,32,S2*G.D*1.1,()=>palm(0,0,27,0)),k=s/27,w=Math.sin(G.t*1.3+px*.05)*.06;G.put(c,px+s*.4,py+s*.45,k,k,a+w,.32,0,0,0);G.put(c,px,py,k,k,a+w,1,.8)};
 const gRock=(G,px,py,r,v,wet)=>{const c=bake('rock'+v,52,52,26,26,S2*G.D*1.6,()=>{const q=r;x.beginPath();rock(0,0,20,v,1)}),k=r/20;if(wet){const p=(G.t*.55+v*.27+px*.01)%1;G.spr('ring',px,py,r*(2.1+p*1.3),r*(2.1+p*1.3),0,0xffffff,.8*(1-p));G.spr('thin',px,py,r*2.35,r*2.3,0,0xffffff,.5);G.spr('soft',px,py,r*3.1,r*3.1,0,0x7fe6e6,.55)}G.put(c,px+r*.35,py+r*.4,k,k,0,.35,0,0,0);G.put(c,px,py,k,k,0,1,.8)};
 const gShip=(G,sx,sy,sa,k,ce)=>{const a=sa*PI/180,c0=Math.cos(a),s0=Math.sin(a),pr=prot>0&&ce&&Math.sin(T*16)>0?.3:1,by=Math.sin(G.t*2.3)*.03;
  const c=bake('ship'+(ce?ce.pi:'n'),84,44,42,22,S2*G.D*1.5,()=>{const q=[ship.x,ship.y,ship.a,prot];ship.x=ship.y=ship.a=prot=0;try{drawShip(()=>0,()=>0,1,ce)}finally{[ship.x,ship.y,ship.a,prot]=q}});
  for(const d of[-1,1])G.quad(G.C.streak,sx-c0*150*k-s0*-d*46*k-c0*0,sy-s0*150*k+c0*d*46*k,sx-c0*150*k-s0*d*38*k,sy-s0*150*k+c0*d*38*k,sx-c0*20*k-s0*d*7*k,sy-s0*20*k+c0*d*7*k,sx-c0*24*k-s0*d*13*k,sy-s0*24*k+c0*d*13*k,0xffffff,.0);
  G.put(c,sx+8*k,sy+11*k,k*1.02,k*1.02,a,.38*pr,0,0,0x04202c);G.put(c,sx,sy,k*(1+by),k*(1+by),a,pr,.8);
  /* sail, with the wind in it */
  const w=1+.07*Math.sin(G.t*3),mx=sx+c0*6*k,my=sy+s0*6*k;G.put(bake('sail'+(ce?ce.pi:'n'),30,52,8,26,S2*G.D*1.5,()=>{const q=x.createLinearGradient(-4,0,14,0);q.addColorStop(0,'#fff8e4');q.addColorStop(.6,'#f1e2bd');q.addColorStop(1,'#cfb888');x.fillStyle=q;x.strokeStyle='#6b4a22';x.lineWidth=1.4;x.beginPath();x.moveTo(-1,-20);x.quadraticCurveTo(19,-13,17,0);x.quadraticCurveTo(19,13,-1,20);x.quadraticCurveTo(5,0,-1,-20);x.fill();x.stroke();x.strokeStyle='#b59a6480';x.beginPath();x.moveTo(3,-11);x.lineTo(14,-7);x.moveTo(3,11);x.lineTo(14,7);x.stroke();if(ce){x.fillStyle=ce.col;x.globalAlpha=.9;x.beginPath();x.ellipse(11,0,3.6,6.5,0,0,7);x.fill()}}),mx,my,k*w,k*.86,a,pr*.93,.8)};
 const wake=(G,sx,sy,sa,k,v,dt,l)=>{const a=sa*PI/180,c0=Math.cos(a),s0=Math.sin(a);ship._e=(ship._e||0)+dt;while(ship._e>.03){ship._e-=.03;for(const d of[-1,1]){G.add({k:'puff',x:sx+c0*18*k-s0*d*11*k,y:sy+s0*18*k+c0*d*11*k,vx:-s0*d*46-c0*10,vy:c0*d*46-s0*10,dr:1.3,s:7*k,s1:24*k,d:rnd(.7,1.2),c:0xf2ffff,a:.6,r:Math.random()*6,l})}G.add({k:'puff',x:sx-c0*30*k,y:sy-s0*30*k,vx:rnd(-6,6),vy:rnd(-10,10),dr:1,s:12*k,s1:30*k,d:rnd(.9,1.5),c:0xdff8ff,a:.6,r:Math.random()*6,l});
   if(Math.random()<.3)G.add({k:'disc',x:sx+c0*34*k,y:sy+s0*34*k,vx:rnd(-20,50),vy:rnd(-60,60),z:3,vz:rnd(40,90),zg:240,s:2.6,d:.6,c:0xffffff,a:.9,l:0})}};
 let krN=0,capOn=false;
 const gSea=(G,dt)=>{S2=Math.min(H/560,W/1000);const ce=capE(),S=S2,cx0=ship.x-W*.3/S;camY2+=(ship.y-camY2)*.08;G.amb=SUN?[.52,.48,.45]:[.5,.5,.5];const oy=camY2-H/2/S,x1=cx0+W/S;
  /* far numbers are taken off, so the picture stays sharp on a long voyage */
  const O=Math.floor(cx0/L)*L;G.world(S,-(cx0-O)*S,-oy*S);G.area('sea',cx0-O,oy,W/S,H/S,{uA:SUN?[.06,.47,.62,1]:[.07,.53,.72,1],uB:[p1,p2,SUN?1:0,0],uC:[0,0,0,0]});
  if(gSea.O!=null&&gSea.O!==O)G.shift&&G.shift(gSea.O-O);gSea.O=O;const X=v=>v-O;
  near(WH,cx0-90,x1+90,(q,qx)=>{const px=X(qx),r=q.r*2;G.light(px,q.y,q.r*1.6,0x2050a0,.2);G.spr('soft',px,q.y,r*1.35,r*1.35,0,0x0a4a6a,.8);G.spr('spiral',px,q.y,r*1.15*(q.s<0?-1:1),r*1.15,G.t*2.2*q.s,0xd8fbff,.85);G.spr('spiral',px,q.y,r*.75*(q.s<0?-1:1),r*.75,G.t*3.6*q.s+1,0xffffff,.8);G.spr('soft',px,q.y,q.r*.55,q.r*.55,0,0x03202f,.9);if(Math.random()<dt*14){const a=Math.random()*TAU;G.add({k:'puff',x:px+Math.cos(a)*q.r,y:q.y+Math.sin(a)*q.r,vx:-Math.sin(a)*90*q.s-Math.cos(a)*50,vy:Math.cos(a)*90*q.s-Math.sin(a)*50,dr:.4,s:14,s1:5,d:.8,c:0xffffff,a:.7,l:1})}});
  near(WV,cx0-60,x1+60,(q,qx)=>{const px=X(qx),hw=WVW,sd=q.s;G.spr('soft',px,q.y,hw*3,q.w*2.9,0,0x064a78,.9);G.spr('soft',px,q.y,hw*2.1,q.w*2.4,0,0x0b5f92,.7);for(const cx of[-38,-13,13,38]){const n=Math.max(4,Math.round(q.w/26));for(let i=0;i<n;i++){const u=((i+(Math.abs(cx)<20?.5:0))/n+T*1.1*sd+(sd<0?1e3:0))%1,yy=q.y-q.w+2*q.w*u,a=Math.sin(u*PI);G.spr('chev',px+cx,yy,32,20*sd,0,0xf4feff,a)}}if(Math.random()<dt*16)G.add({k:'puff',x:px+rnd(-hw,hw),y:q.y-sd*q.w*rnd(-.6,.9),vy:sd*170,dr:.5,s:8,s1:24,d:.7,c:0xffffff,a:.5,l:1})});
  G.parts(1);
  near(OB,cx0-80,x1+80,(q,qx)=>{const px=X(qx),py=q.y;if(!q.big){gRock(G,px,py,q.r,q.v,1);return}const p=(G.t*.4+q.v*.3)%1;G.spr('disc',px,py,(q.r+13+3*Math.sin(G.t*1.4+qx))*2,(q.r+13+3*Math.sin(G.t*1.4+qx))*2,0,0x8ff0ea,.55);G.spr('ring',px,py,q.r*(2.2+p*.9),q.r*(2.2+p*.9),0,0xffffff,.6*(1-p));
   const c=bake('isl'+q.v,104,104,52,52,S2*G.D*1.1,()=>{const r=44,g=x.createRadialGradient(-10,-12,8,0,0,r);g.addColorStop(0,'#ffe9b0');g.addColorStop(.8,'#efce86');g.addColorStop(1,'#cfa65e');x.fillStyle=g;x.beginPath();for(let i=0;i<=24;i++){const a=i/24*TAU,rr=r*(.93+.05*Math.sin(a*3+q.v)+.03*Math.sin(a*7));x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.fill();x.fillStyle='#3f9a45';x.beginPath();for(let i=0;i<=20;i++){const a=i/20*TAU,rr=r*(.52+.05*Math.sin(a*5+q.v));x.lineTo(r*.12+Math.cos(a)*rr,-r*.12+Math.sin(a)*rr)}x.fill();x.fillStyle='#62c05c';x.beginPath();x.ellipse(r*.06,-r*.2,r*.4,r*.34,0,0,7);x.fill()}),k=q.r/44;G.put(c,px+6,py+8,k,k,0,.3,0,0,0);G.put(c,px,py,k,k,0,1,.7);gRock(G,px-q.r*.36,py+q.r*.3,q.r*.42,q.v,0);gPalm(G,px+q.r*.2,py-q.r*.22,30,q.v);gPalm(G,px-q.r*.1,py-q.r*.4,22,q.v+2)});
  near(PU,cx0-50,x1+50,(q,qx)=>{if(got.has(Math.round(qx)))return;const px=X(qx),py=q.y+Math.sin(T*3+qx)*2,u=(G.t*.8+qx*.01)%1;G.light(px,py,90,0xffc040,.4);G.spr('ring',px,py,40+u*50,40+u*50,0,0xffffff,.6*(1-u));G.spr('glow',px,py,110,110,0,0xffc030,.7,1);G.spr('soft',px+6,py+9,52,48,0,0x04202c,.45);
   G.put(bake('crate',52,52,26,26,S2*G.D*1.5,()=>{const z=20,g=x.createLinearGradient(-z,-z,z,z);g.addColorStop(0,'#e6a54a');g.addColorStop(1,'#a8651f');x.fillStyle=g;x.strokeStyle='#5a3416';x.lineWidth=2.4;x.fillRect(-z,-z,2*z,2*z);x.strokeRect(-z,-z,2*z,2*z);x.lineWidth=1.4;for(let i=1;i<4;i++){x.beginPath();x.moveTo(-z,-z+i*10);x.lineTo(z,-z+i*10);x.stroke()}x.strokeStyle='#ffd98a';x.lineWidth=3;x.strokeRect(-z+3,-z+3,2*z-6,2*z-6);x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=4;x.font='900 27px GalG,GalSans,system-ui';x.textAlign='center';x.textBaseline='middle';x.strokeText('?',0,1);x.fillText('?',0,1)}),px,py,1,1,Math.sin(T*1.7+qx)*.15,1,.6)});
  /* on the banks */
  {const i0=Math.floor(cx0/170)-1,i1=Math.ceil(x1/170)+1;for(const sd of[-1,1])for(let i=i0;i<=i1;i++){const hs=Math.abs(Math.sin(i*12.9898+sd*4.1)*43758.5)%1,v=i*170+hs*60;if(SUN&&sd>0){const m=((v%L)+L)%L;if(Math.abs(m-KX)<1)continue}if(hs<.25)gRock(G,X(v),cyF(v)+sd*(HW+6),12+hs*30,Math.floor(hs*16)%4,1);else gPalm(G,X(v),cyF(v)+sd*(HW+44+hs*70),30+hs*12,hs*6)}}
  const sx=X(ship.x),k=1.25;wake(G,sx,ship.y,ship.a,k,SV*ship.m,dt,1);gShip(G,sx,ship.y,ship.a,k,ce);G.parts();
  /* cloud shadows */
  for(let i=0;i<2;i++){const w=W/S*.7,u=((G.t*22+i*W/S*.9-(cx0*.5)%(W/S*1.8))%(W/S*1.8)+W/S*1.8)%(W/S*1.8)-w*.4;G.spr('cloud',X(cx0)+u,oy+H/S*(.3+.45*i),w,w*.5,.2,0x021018,.13)}
  G.texts()};
 const gKr=(G,dt)=>{const k=KR,S=Math.min(H/(2*KHW+90),W/900),cx0=k.x-W*.28/S,kS=S2;S2=S;const fl=Math.sin(G.t*1.7)*Math.sin(G.t*4.3)>.86?1:0;G.amb=fl?[.62,.62,.72]:[.40,.38,.47];
  G.world(S,-cx0*S,H/2);G.area('sea',cx0,-H/2/S,W/S,H/S,{uA:[0,0,0,1],uB:[0,0,0,0],uC:[1,0,0,0]});G.parts(1);
  for(const q of k.ob){if(q.x<cx0-90||q.x>cx0+W/S+90)continue;const oy=krObY(q);if(!q.tent){G.light(q.x,oy,q.r*2.4,0x6080ff,.25);gRock(G,q.x,oy,q.r,Math.floor(q.ph*3)%4,1);continue}
   const by=q.y>0?KHW+10:-KHW-10,b0=q.x+Math.sin(T*3+q.ph)*10,mx=q.x+Math.sin(T*2+q.ph)*30,my=(by+oy)/2,N=13;G.light(q.x,oy,80,0xc040ff,.45);
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('soft',px+9,py+11,r*2.6,r*2.6,0,0x02040c,.3)}
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('disc',px,py,r*2.25,r*2.25,0,0x4a1550,1)}
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('disc',px,py,r*1.95,r*1.95,0,0x8f3aa0,1,0,.6);G.spr('soft',px-r*.3,py-r*.3,r*1.2,r*1.1,0,0xe08af0,.7)}
   for(let i=1;i<6;i++){const u=.16+i*.15,v=1-u;G.spr('disc',v*v*b0+2*v*u*mx+u*u*q.x+4,v*v*by+2*v*u*my+u*u*oy,5.4,5.4,0,0xffc8f8,.95)}G.spr('glow',q.x,oy,70,70,0,0xd050ff,.4,1)}
  /* the giant rock and the trident */
  {const px=KLEN+120,R=110;if(px-R*2<cx0+W/S){const c=bake('trk',250,250,125,125,S*G.D,()=>{const g=x.createLinearGradient(-80,-100,90,110);g.addColorStop(0,'#a094a6');g.addColorStop(1,'#4a424e');x.fillStyle=g;x.strokeStyle='#2a242c';x.lineWidth=4;x.beginPath();for(const [a,b] of[[-1,.9],[-.8,-.5],[-.2,-1],[.6,-.75],[1,.2],[.5,1]])x.lineTo(a*R,b*R);x.closePath();x.fill();x.stroke()});G.spr('soft',px,0,R*3.4,R*3.2,0,0x70c0e0,.35);G.put(c,px,0,1,1,0,1,.8);G.light(px,0,330,0x30e0ff,.35);const p=1+.12*Math.sin(G.t*5);G.spr('glow',px-11,-22,230*p,230*p,0,0x3cf0ff,.6,1);
    G.put(bake('tri',90,150,45,95,S*G.D*1.3,()=>{x.lineCap='round';x.lineJoin='round';const tri=()=>{x.beginPath();x.moveTo(0,40);x.lineTo(0,-62);x.moveTo(-22,-58);x.quadraticCurveTo(-22,-40,0,-38);x.quadraticCurveTo(22,-40,22,-58);x.stroke();for(const tx of[-22,0,22]){x.beginPath();x.moveTo(tx-6,tx?-56:-60);x.lineTo(tx,tx?-74:-80);x.lineTo(tx+6,tx?-56:-60);x.closePath();x.fill();x.stroke()}};x.strokeStyle='#8a6a00';x.fillStyle='#ffd23f';x.lineWidth=9;tri();x.strokeStyle='#ffd23f';x.lineWidth=5;tri();x.fillStyle='#3cf0ff';x.beginPath();x.arc(0,-38,4,0,7);x.fill()}),px-11,-22,1,1,-.3)}}
  /* my ship, then the kraken behind it */
  wake(G,k.x,k.y,k.a,1.25,KV,dt,1);G.light(k.x,k.y,170,0xffe0a0,.55);gShip(G,k.x,k.y,k.a,1.25,capE());
  {const R=95,kx=Math.min(k.x-W*.2/S,cx0+W*.05/S)-Math.sin(T*1.7)*8/S,ky=Math.sin(T*1.3)*14;G.light(kx,ky,260,0xa030ff,.5);for(let i=0;i<5;i++){const a=-1+i*.5+Math.sin(T*3+i)*.15;for(let j=0;j<34;j++){const u=(j%17)/16,o=j<17,r=R*.17*(1-u*.6),w=Math.sin(T*4+i+u*4)*8*u,px=kx+Math.cos(a)*R*(.3+u*1.6)-Math.sin(a)*w,py=ky+Math.sin(a)*R*(.3+u*1.6)+Math.cos(a)*w;if(o)G.spr('disc',px,py,r*2.35,r*2.35,0,0x3a1042,1);else G.spr('disc',px,py,r*1.9,r*1.9,0,0x8a369a,1,0,.5)}}
   G.put(bake('krk',220,200,110,100,S*G.D,()=>{const g=x.createRadialGradient(10,-20,10,0,0,95);g.addColorStop(0,'#c96ad8');g.addColorStop(.6,'#8e379b');g.addColorStop(1,'#4a1550');x.fillStyle=g;x.strokeStyle='#33093a';x.lineWidth=4;x.beginPath();x.ellipse(0,0,R*.85,R*.68,0,0,7);x.fill();x.stroke();x.fillStyle='#ffffff20';for(const [a,b,r] of[[-40,-24,9],[-52,14,7],[-20,36,8],[-22,-42,6]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}}),kx-R*.35,ky,1,1,0,1,.4);
   for(const sd of[-1,1]){const ex=kx+R*.05,ey=ky+sd*R*.27;G.spr('glow',ex,ey,80,80,0,0xffe040,.9,1);G.spr('disc',ex,ey,28,23,0,0xfff6b0,1);G.spr('disc',ex+5,ey,9,17,0,0x1a0a1a,1)}}
  G.parts();for(let i=0;i<16;i++){const u=(hash(i)+G.t*(1.4+hash(i+50)))%1;G.spr('streak',cx0+W/S*(1.1-u*1.3),(hash(i+30)-.5)*H/S,120,2.4,PI,0xbfe0ff,.3,1)}if(fl)G.grad(cx0,-H/2/S,W/S,H/S,0xffffff,0xc0b0ff,.10,1);G.texts();S2=kS};
 const gDraw=()=>SG.run(W,H,dt=>{if(shake>0&&!SG.calm())SG.shake(Math.min(.8,shake*1.6));if(CV()!==capOn){capOn=CV();SG.clear()}if(!!KR!==!!krN){krN=KR?1:0;SG.clear()}(CV()?KR?gKr:gSea:gClimb)(SG,dt)});
 const nClimb=(G,dt)=>{S1=Math.min(H/VHW,W/700);nSc=S1;if(phase==='cd')nWarm();
  const me=P[0],tH=cl((me.cap?CAPY:me.h)-VHW*.38,-150,860-VHW);camH+=(tH-camH)*.12;const vw=W/S1,mx0=-240+vw/2,mx1=1240-vw/2,B=vw*.17,tX=me.cap?500:mx0>mx1?500:cl(cl(camX,me.x-B,me.x+B),mx0,mx1);camX+=(tX-camX)*.12;
  nBack(G);
  G.world(S1,W/2+(500-camX)*S1,H+camH*S1,tilt*.45*PI/180);
  nShipIn(G);
  /* sea spray on the hull */
  if(camH<60&&Math.random()<dt*9)G.add({k:'puff',x:rnd(-560,580),y:rnd(66,100),vx:-40,vy:rnd(-60,-20),g:90,dr:1,s:12,s1:36,d:.9,c:0xe8fbff,a:.5,l:1});
  G.parts(1);
  const ce=capE();nWheel(G,ce);
  /* cannonballs: the iron and its shine stand still, the mark turns; warm sparks where the ball meets the floor */
  for(const b of barrels){const gi=b.g,bx=b.x-500,r=gi?23:17,by=-(b.h+r),sc=gi?1.35:1;if(!b._n){b._n=1;if(b.x<140&&b.h>=595){G.flash(-425,-619,130,0xffb050,.9,.22);G.puffs(-420,-619,5,0xd8d2cc,20,{vx:70})}}
   let fl=-1;for(let i=4;i>=0;i--){const q=surfH(i,b.x);if(q!=null&&q<=b.h+3){fl=q;break}}if(fl>-1){const gp=Math.min(1,(b.h-fl)/90);G.spr('soft',bx,-fl+1,r*2.3*(1-gp*.4),8,0,0x140602,.6*(1-gp*.7))}
   if(gi)G.spr('glow',bx,by,r*3.4,r*3.4,0,0xff7a20,.75,1);
   nS(gi?'gball':'ball',bx,by,gi?22:17,1,1,gi?b.rot*.5:0);nS('mark',bx,by,gi?9:10.5,1,1,b.rot);
   if(b.on>=0){b._e=(b._e||0)+dt;if(b._e>(gi?.04:.09)){b._e=0;G.add({k:'streak',spark:1,x:bx-b.dir*r*.4,y:-b.h-1,vx:-b.dir*rnd(40,130),vy:rnd(-90,-15),g:300,dr:1,s:gi?2.4:1.8,d:rnd(.18,.36),c:gi?0xff8a30:0xffc87a,a:1,add:1})}
    if(gi&&Math.random()<dt*14)G.puffs(bx-b.dir*16,by-6,1,0x6a5f5a,13)}
   if(b._on===-1&&b.on>=0)G.puffs(bx,-b.h,4,0xc9a57a,11);b._on=b.on}
  poofs(G);
  gPud(G);for(const e of[P[1],P[2],P[3],P[0]]){let px=e.x-500,py=-e.h;if(e.cap){px=0;py=-CAPY}const al=e.imm>0&&!e.cap&&!SG.shot&&Math.sin(T*30)>0?.5:1;
   let fl=null;for(let i=5;i>=0;i--){const q=surfH(i,e.x);if(q!=null&&q<=e.h+3){fl=q;break}}if(fl!=null&&!e.cap){const gp=Math.min(1,(e.h-fl)/120);G.spr('soft',px,-fl+1,34*(1-gp*.45),9,0,0x140602,.6*(1-gp*.7))}
   if(e._on!=null&&e._on<0&&e.on>=0)G.puffs(px,py,5,0xd8b88a,11);if(e._on>=0&&e.on<0&&e.vh>100)G.puffs(px,py,3,0xd8b88a,9);e._on=e.on;
   if(e.on>=0&&Math.abs(e.vx)>90&&!e.cap){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.16;G.puffs(px-Math.sign(e.vx)*10,py,1,0xd8b88a,8,{a:.35})}}
   if(e.fly){e._d=(e._d||0)-dt;if(e._d<=0){e._d=.03;G.add({k:'puff',x:px,y:py-20,s:14,s1:34,d:.4,c:0xffffff,a:.4,r:Math.random()*6})}}
   if(e.cap)G.spr('glow',0,py-26,130,130,0,0xffc040,.45,1);else if(e.pi===0)G.spr('glow',px,py-28,118,130,0,G.hx(e.col),.55);
   if(puT>0&&!e.cap){const f=puK==='f',cc=f?0xffe066:0x7fc8ff;G.spr('glow',px,py-22,74,74,0,cc,.5,1);if(f&&Math.abs(e.vx)>60)for(let k=0;k<3;k++)G.spr('streak',px-e.face*(24+k*5),py-10-k*12,36,4,e.face>0?0:PI,cc,.8,1)}
   nMk(G,e,px,py,al);gBarf(G,e,px,py,dt);
   if(puT>0&&!e.cap)G.label(puK==='f'?'⚡':'🐌',px+16,py-44,15,'#fff',0);
   if(e.stun>0)for(let k=0;k<3;k++){const a=G.t*6+k*2.09;G.spr('star',px+Math.cos(a)*15,py-60+Math.sin(a)*5,10,10,a,0xffe066,1)}
   G.label((NAMES[e.pi]||'')+(e.cap?' ⚓':''),px,py-(e.pi===0?88:78),13,e.col,3);
   if(e.pi===0&&!e.cap){const by=py-108-Math.sin(T*6)*2,cc=G.hx(e.col);G.quad(G.C.px,px-9,by-2,px+9,by-2,px,by+11,px,by+11,0xffffff,1);G.quad(G.C.px,px-6.5,by-.5,px+6.5,by-.5,px,by+8.5,px,by+8.5,cc,1)}}
  G.parts();G.texts()};
 const nSea=(G,dt)=>{S2=Math.min(H/560,W/1000);const ce=capE(),S=S2,cx0=ship.x-W*.3/S;camY2+=(ship.y-camY2)*.08;nSc=S2*1.25;const oy=camY2-H/2/S,x1=cx0+W/S;
  /* far numbers are taken off, so the picture stays sharp on a long voyage */
  const O=Math.floor(cx0/L)*L;G.world(S,-(cx0-O)*S,-oy*S);const st=[];near(WV,cx0-90,x1+90,(q,qx)=>st.push([qx-O,q.y,q.w,q.s]));const S0=st[0]||[1e6,0,1,1];G.area('nsea',cx0-O,oy,W/S,H/S,{t:nBig('wt')||undefined,uA:S0,uB:[p1,p2,0,0],uC:st[1]||S0});
  if(nSea.O!=null&&nSea.O!==O)G.shift&&G.shift(nSea.O-O);nSea.O=O;const X=v=>v-O;
  near(WH,cx0-90,x1+90,(q,qx)=>{const px=X(qx),r=q.r*2;G.spr('soft',px,q.y,r*1.35,r*1.35,0,0x0a4a6a,.8);G.spr('spiral',px,q.y,r*1.15*(q.s<0?-1:1),r*1.15,G.t*2.2*q.s,0xd8fbff,.85);G.spr('spiral',px,q.y,r*.75*(q.s<0?-1:1),r*.75,G.t*3.6*q.s+1,0xffffff,.8);G.spr('soft',px,q.y,q.r*.55,q.r*.55,0,0x03202f,.9);if(Math.random()<dt*14){const a=Math.random()*TAU;G.add({k:'puff',x:px+Math.cos(a)*q.r,y:q.y+Math.sin(a)*q.r,vx:-Math.sin(a)*90*q.s-Math.cos(a)*50,vy:Math.cos(a)*90*q.s-Math.sin(a)*50,dr:.4,s:14,s1:5,d:.8,c:0xffffff,a:.7,l:1})}});
  nCrest(G,O,cx0,S,dt);near(WV,cx0-60,x1+60,(q,qx)=>{if(Math.random()<dt*12)G.add({k:'puff',x:X(qx)+rnd(-WVW,WVW),y:q.y-q.s*q.w*rnd(-.6,.9),vy:q.s*190,dr:.4,s:8,s1:24,d:.7,c:0xffffff,a:.6,l:1})});
  G.parts(1);
  near(OB,cx0-80,x1+80,(q,qx)=>{const px=X(qx),py=q.y;if(!q.big){nRock(G,px,py,q.r,q.v,1);return}const p=(G.t*.4+q.v*.3)%1,r=q.r;G.spr('disc',px,py,(r+13+3*Math.sin(G.t*1.4+qx))*2,(r+13+3*Math.sin(G.t*1.4+qx))*2,0,0xffffff,.5);G.spr('ring',px,py,r*(2.3+p*.9),r*(2.3+p*.9),0,0xffffff,.6*(1-p));nS('isl',px,py,20,r/42*(q.v&1?-1:1),r/42)});
  near(PU,cx0-50,x1+50,(q,qx)=>{if(got.has(Math.round(qx)))return;const px=X(qx),py=q.y+Math.sin(T*3+qx)*2,u=(G.t*.8+qx*.01)%1;G.spr('ring',px,py,40+u*50,40+u*50,0,0xffffff,.6*(1-u));G.spr('glow',px,py,110,110,0,0xffc030,.7,1);G.spr('soft',px+6,py+9,52,48,0,0x04202c,.45);
   nS('crate',px,py,17,1,1,Math.sin(T*1.7+qx)*.15)});
  /* on the banks */
  nBanks(G,X,cx0,x1);
  const sx=X(ship.x),k=1.25;wake(G,sx,ship.y,ship.a,k,SV*ship.m,dt,1);nShip(G,sx,ship.y,ship.a,k,ce);G.parts();
  G.texts();if(!SG.shot)nHud(G)};
 const nKr=(G,dt)=>{const k=KR,S=Math.min(H/(2*KHW+90),W/900),cx0=k.x-W*.28/S,kS=S2;S2=S;nSc=S*1.25;const fl=Math.sin(G.t*1.7)*Math.sin(G.t*4.3)>.86?1:0;G.amb=fl?[.62,.62,.72]:[.40,.38,.47];
  G.world(S,-cx0*S,H/2);G.area('sea',cx0,-H/2/S,W/S,H/S,{uA:[0,0,0,1],uB:[0,0,0,0],uC:[1,0,0,0]});G.parts(1);
  for(const q of k.ob){if(q.x<cx0-90||q.x>cx0+W/S+90)continue;const oy=krObY(q);if(!q.tent){G.light(q.x,oy,q.r*2.4,0x6080ff,.25);nRock(G,q.x,oy,q.r,Math.floor(q.ph*3)%4,1);continue}
   const by=q.y>0?KHW+10:-KHW-10,b0=q.x+Math.sin(T*3+q.ph)*10,mx=q.x+Math.sin(T*2+q.ph)*30,my=(by+oy)/2,N=13;G.light(q.x,oy,80,0xc040ff,.45);
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('soft',px+9,py+11,r*2.6,r*2.6,0,0x02040c,.3)}
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('disc',px,py,r*2.25,r*2.25,0,0x4a1550,1)}
   for(let i=0;i<=N;i++){const u=i/N,v=1-u,px=v*v*b0+2*v*u*mx+u*u*q.x,py=v*v*by+2*v*u*my+u*u*oy,r=q.r*(1.25-.45*u);G.spr('disc',px,py,r*1.95,r*1.95,0,0x8f3aa0,1,0,.6);G.spr('soft',px-r*.3,py-r*.3,r*1.2,r*1.1,0,0xe08af0,.7)}
   for(let i=1;i<6;i++){const u=.16+i*.15,v=1-u;G.spr('disc',v*v*b0+2*v*u*mx+u*u*q.x+4,v*v*by+2*v*u*my+u*u*oy,5.4,5.4,0,0xffc8f8,.95)}G.spr('glow',q.x,oy,70,70,0,0xd050ff,.4,1)}
  /* the giant rock and the trident */
  {const px=KLEN+120,R=110;if(px-R*2<cx0+W/S){const c=bake('trk',250,250,125,125,S*G.D,()=>{const g=x.createLinearGradient(-80,-100,90,110);g.addColorStop(0,'#a094a6');g.addColorStop(1,'#4a424e');x.fillStyle=g;x.strokeStyle='#2a242c';x.lineWidth=4;x.beginPath();for(const [a,b] of[[-1,.9],[-.8,-.5],[-.2,-1],[.6,-.75],[1,.2],[.5,1]])x.lineTo(a*R,b*R);x.closePath();x.fill();x.stroke()});G.spr('soft',px,0,R*3.4,R*3.2,0,0x70c0e0,.35);G.put(c,px,0,1,1,0,1,.8);G.light(px,0,330,0x30e0ff,.35);const p=1+.12*Math.sin(G.t*5);G.spr('glow',px-11,-22,230*p,230*p,0,0x3cf0ff,.6,1);
    nS('x1',px-11,-22,6.4)}}
  /* my ship, then the kraken behind it */
  wake(G,k.x,k.y,k.a,1.25,KV,dt,1);G.light(k.x,k.y,170,0xffe0a0,.55);nShip(G,k.x,k.y,k.a,1.25,capE());
  {const R=95,kx=Math.min(k.x-W*.2/S,cx0+W*.05/S)-Math.sin(T*1.7)*8/S,ky=Math.sin(T*1.3)*14;G.light(kx,ky,260,0xa030ff,.5);for(let i=0;i<5;i++){const a=-1+i*.5+Math.sin(T*3+i)*.15;for(let j=0;j<34;j++){const u=(j%17)/16,o=j<17,r=R*.17*(1-u*.6),w=Math.sin(T*4+i+u*4)*8*u,px=kx+Math.cos(a)*R*(.3+u*1.6)-Math.sin(a)*w,py=ky+Math.sin(a)*R*(.3+u*1.6)+Math.cos(a)*w;if(o)G.spr('disc',px,py,r*2.35,r*2.35,0,0x3a1042,1);else G.spr('disc',px,py,r*1.9,r*1.9,0,0x8a369a,1,0,.5)}}
   nS('x0',kx-R*.35,ky+6,8.4)}
  G.parts();for(let i=0;i<16;i++){const u=(hash(i)+G.t*(1.4+hash(i+50)))%1;G.spr('streak',cx0+W/S*(1.1-u*1.3),(hash(i+30)-.5)*H/S,120,2.4,PI,0xbfe0ff,.3,1)}if(fl)G.grad(cx0,-H/2/S,W/S,H/S,0xffffff,0xc0b0ff,.10,1);G.texts();S2=kS;nHud(G)};
 const nDraw=()=>SG.run(W,H,dt=>{if(shake>0&&!SG.calm())SG.shake(Math.min(.8,shake*1.6));if(CV()!==capOn){capOn=CV();SG.clear()}if(!!KR!==!!krN){krN=KR?1:0;SG.clear()}(CV()?KR?nKr:nSea:nClimb)(SG,dt);if(!SG.shot)nTop(SG)});
 let hudN=0;let N2=false;const draw=()=>{N2=!!(NL&&SG&&SG.ok);if(SG&&SG.ok&&(N2?nDraw():gDraw())){/* the texts change slowly: while climbing they are drawn 10 times a second */if(N2&&!nHudS())return;if((N2||!P[0].cap)&&phase==='play'&&!toast&&hudN++%3)return;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);if(KR&&CV())krBar();hud();return}x.setTransform(dpr,0,0,dpr,0,0);if(shake>0){x.translate((Math.random()-.5)*14*shake/.5,(Math.random()-.5)*14*shake/.5)}
  if(CV())(KR?krDraw:drawCapt)();else drawClimb();x.setTransform(dpr,0,0,dpr,0,0);hud()};
 picsOn(c.alive,()=>{tower=null;nQ=null;buildBg()},()=>{tower=null});const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);tower=null;buildBg();homeS();homeJ()};fit();
 /* ---------- finish ---------- */
 const CAPCSS=(()=>{let e=document.getElementById('captCs');if(!e){e=document.createElement('style');e.id='captCs';document.head.appendChild(e)}e.textContent='#prow .pcard:has(.capon){box-shadow:0 0 0 3px #ffd23f,0 0 12px #ffd23f99!important}.capon svg{width:1.15em;height:1.15em;vertical-align:-.2em;animation:capspin 6s linear infinite}@keyframes capspin{to{transform:rotate(360deg)}}';return''})(),CAPW='<svg viewBox="-12 -12 24 24"><g stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"><path d="M0-11V11M-11 0H11M-7.8-7.8L7.8 7.8M7.8-7.8L-7.8 7.8"/></g><circle r="7" fill="none" stroke="#8a5a2b" stroke-width="2.6"/><circle r="2.6" fill="#ffd23f" stroke="#8a5a2b"/></svg>';
 {const q=document.getElementById('prow');if(q)q.classList.add('tmC')}const liveCards=()=>{if(!c.live)return;for(const e of P)c.live(e.cap?`${CAPCSS}<span class="shl capon" style="background:#ffd23f;color:#3a2600;border-radius:9px"><b>${CAPW}</b><i>${fmt(e.capT)}</i></span>`:`<span class="shl"><b>⚓</b><i>${fmt(e.capT)}</i></span>`,e.pi)};
 /* after the end: everyone in the air comes down to the deck below (game-src/dancefloor) */
 const gOn=(X,h)=>{let b=-1,m=-1e9;for(let i=0;i<NP;i++){const q=surfH(i,X);if(q!=null&&q<=h+4&&q>m){m=q;b=i}}return b},gAt=(X,h)=>{const i=gOn(X,h);return i<0?surfH(0,X):surfH(i,X)},
  land=dt=>{if(window.DNC)DNC.fl={S:S1,x:P[0].x,h:P[0].h,at:gAt,wy:-60};for(const e of P){e.sq=Math.max(0,e.sq-dt);e.fly=null;if(e.cap)continue;if(e.on>=0){dnEdge(e,dt,gAt);continue}if(dnLand(e,dt,gAt,null,G)){e.vh=0;e.vx=0;e.kb=0;e.stun=0;e.on=Math.max(0,gOn(e.x,e.h));e.sq=.12}else e.vh=-60}};
 const finish=()=>{if(ended)return;ended=true;phase='done';c.stop();
  const res=e=>({t:Math.round(e.capT*10)/10,f:e.best});
  try{if(__K.M&&HOST){const M=__K.M;M.pre=M.pre||[];for(let i=1;i<4;i++)if(!LV||!LV.real(i))M.pre[i]=res(P[i])}}catch(_){}
  liveCards();const best=P.slice().sort((a,b)=>b.capT-a.capT)[0];c.won=best.pi===0;if(best.pi===0){SFX.win&&SFX.win();FX.confetti&&FX.confetti(W/2,H/2,{n:40})}
  c.info(best.pi===0?`🏆 ⚓ ${fmt(P[0].capT)}`:`🏆 ${NAMES[best.pi]} · ⚓ ${fmt(P[0].capT)}`);
  c.after(1800,()=>{off();c.done(chUsed?{...res(P[0]),ck:1}:res(P[0]))})};
 /* ---------- network ---------- */
 const netSt=e=>({x:Math.round(e.x),h:Math.round(e.h),vx:Math.round(e.vx),vh:Math.round(e.vh),f:e.face,o:e.on,st:e.stun>0?1:0,im:e.imm>0?1:0,ct:Math.round(e.capT*10)/10,bf:e.best});
 let netT=0;const shipMine=()=>{const ce=capE();return ce?own(ce):HOST};
 const netSend=()=>{if(!LV)return;const o=netSt(P[0]);if(HOST){o.hs=1;o.cs=capS;o.cq=capQ;o.B={};for(let i=1;i<4;i++)if(!LV.real(i))o.B[gs(i)]=netSt(P[i]);o.bl=barrels.map(b=>[b.id,b.g,Math.round(b.x),Math.round(b.h)])}
  if(shipMine()){o.so=1;o.bx=Math.round(ship.x*10)/10;o.by=Math.round(ship.y*10)/10;o.ba=Math.round(ship.a*10)/10;o.bm=+ship.m.toFixed(2);o.bp=+prot.toFixed(1)}LV.pos(o)};
 const hostJ=()=>{for(let j=1;j<4;j++)if(LV.real(j)){const g=LV.now(j);if(g&&g.hs&&g.age<4000)return j}return -1};
 /* user 2026-12-22 (the captain's moves reached the others late): climbers, ship and barrels are shown where they are now = last state + its real age */
 const netApply=(e,dt)=>{const g=LV.now(e.pi);if(!g||g.age>5000)return;if(!e.cap){let tx=cl(g.x+(g.vx||0)*Math.min(.25,g.ago),44,956),th=g.h,vh=0,o=g.o==null?0:g.o;if(o>=0&&o<5){const hh=surfH(o,tx);if(hh!=null)th=hh}else if(o<0){vh=g.vh||0;let q=Math.min(.25,g.ago);while(q>0){const d=Math.min(.02,q),h0=th;q-=d;vh-=G*d;th+=vh*d;if(vh<=0)for(let i=NP-1;i>=0;i--){const sh=surfH(i,tx);if(sh!=null&&h0>=sh-4&&th<=sh){th=sh;vh=0;q=0;g.o=i;break}}}}else tx=g.x;
  if(Math.hypot(tx-e.x,th-e.h)>150){e.x=tx;e.h=th}else{e.x+=(g.vx||0)*dt;e.x+=(tx-e.x)*(1-Math.exp(-14*dt));e.h+=vh*dt;e.h+=(th-e.h)*(1-Math.exp(-20*dt))}e.vx=g.vx||0;e.face=g.f||1;e.on=g.o==null?0:g.o;e.stun=g.st?.2:0;e.imm=g.im?.2:0}e.best=Math.max(e.best,g.bf|0)};
 let lastCq=0;const shW={b:0,x:0,t:0,w:0};
 let lastBl=null;const netRead=dt=>{const hj=hostJ();const hg=hj>=0?LV.now(hj):null;
  if(hg&&!HOST){if(hg.cq>capQ&&hg.cs!==capS)applyCap(hg.cs,hg.cq,hg.cs<0?'crash':'new');
   if(hg.bl&&hg.bl!==lastBl){lastBl=hg.bl;const seen=new Set();for(const [id,bg,bx,bh] of hg.bl){seen.add(id);let b=barrels.find(q=>q.id===id);if(!b&&id>bId){bId=id;spawnB(id,bg);b=barrels[barrels.length-1];b.x=bx;b.h=bh;b.on=-1;b.vh=0;b.vx=0}if(b){/* compare with where my barrel was at that same moment */let q0=b;if(b.hs)for(const q of b.hs)if(q.t<=T-hg.ago)q0=q;const dx=bx-q0.x,dh=bh-q0.h;if(Math.abs(dx)>3||Math.abs(dh)>3){b.cx=dx*.5;b.ch=dh*.5}}}const mx=Math.max(0,...hg.bl.map(q=>q[0]));barrels=barrels.filter(b=>b.id>mx||seen.has(b.id))}}
  if(!shipMine()){const ce=capE();let g=null;if(ce&&LV.real(ce.pi))g=LV.now(ce.pi);else g=hg;if(g&&g.so&&g.bx!=null){/* the ship at this moment: it keeps turning and sailing since the last message */const ex=Math.min(.3,g.ago);if(shW.b!==g.ba||shW.x!==g.bx){const n=T-shW.t;shW.w=n>.03&&n<.4?cl((g.ba-shW.b)/n,-26,26):0;shW.b=g.ba;shW.x=g.bx;shW.t=T}const ta=cl(g.ba+shW.w*Math.min(.16,ex),-20,20),v=SV*(g.bm||1),r=(g.ba+ta)/2*PI/180,tx=g.bx+Math.cos(r)*v*ex,ty=g.by+Math.sin(r)*v*ex;if(Math.hypot(tx-ship.x,ty-ship.y)>160){ship.x=tx;ship.y=ty;ship.a=ta}else{const kk=1-Math.exp(-12*dt);ship.x+=v*dt;ship.x+=(tx-ship.x)*kk;ship.y+=Math.sin(ta*PI/180)*v*dt;ship.y+=(ty-ship.y)*kk;ship.a+=(ta-ship.a)*(1-Math.exp(-20*dt))}ship.m=g.bm||1;prot=Math.max(0,(g.bp||0)-ex)}
   if(HOST&&ce&&LV.real(ce.pi)){const gg=LV.now(ce.pi);if(!gg||gg.age>3500)crash()}}};
 if(LV)LV.onMsg((j,ty,d,ago)=>{if(!d||ended)return;ago=Math.min(.35,ago||0);
  if(ty==='gh'){const e=P[LV.loc(d.v)];if(e&&!own(e)){e.kb=.6;fx.push({k:'bonk',x:e.x,h:e.h+40,t:0})}}
  else if(ty==='bs'){if(!barrels.some(b=>b.id===d.id)){spawnB(d.id,d.g);bId=Math.max(bId,d.id);const b=barrels[barrels.length-1];for(let q=Math.round(ago*60);q>0;q--)stepB(b,1/60)}}
  else if(ty==='bx'){const b=barrels.find(q=>q.id===d.id);if(b)boomB(b);const e=P[LV.loc(d.v)];if(e&&!own(e)){e.stun=.3;e.kb=.6}}
  else if(ty==='cl'){if(HOST&&phase==='play')grant(d.s)}
  else if(ty==='cp'){if(d.q>capQ){applyCap(d.s,d.q,'new');prot=Math.max(0,prot-ago);capRun=ago}}
  else if(ty==='cr'){if(d.q>capQ)applyCap(-1,d.q,'crash')}
  else if(ty==='pu'){if(!got.has(d.x)){applyPU(d.k,d.x);/* the 5 seconds end for everyone together */if(d.k!=='g')puT=Math.max(0,5-ago)}}});
 /* ---------- main loop ---------- */
 c.und&&c.und(()=>{const u=[],a=(x,y,r)=>u.push([x,y,r]);if(KR)return u;if(CV()){const x0=ship.x-W*.3/S2,y0=camY2-H/2/S2,d=v=>((v-ship.x+L/2)%L+L)%L-L/2+ship.x,b=(q,r)=>a((d(q.x)-x0)*S2,(q.y-y0)*S2,r*S2);b(ship,46);for(const q of OB)b(q,q.r);for(const q of WH)b(q,q.r);for(const q of PU)if(!got.has(q.x))b(q,22)}else{const X=v=>W/2+(v-camX)*S1;for(const e of P)if(!e.cap)a(X(e.x),H-(e.h+28-camH)*S1,30*S1);for(const q of barrels)a(X(q.x),H-(q.h+17-camH)*S1,18*S1)}return u});const frame=now=>{if(!c.alive()){off();if(SG)SG.free();return}if(FPS&&now-lastD<1000/FPS-3){requestAnimationFrame(frame);return}lastD=now;const dr=Math.min(LV?.2:.05,(now-last)/1000),NS=Math.max(1,Math.ceil(dr/.026)),dt=dr/NS;last=now;
  if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
  if(!ended){pt+=dr;if(phase==='cd'&&pt>=1.6){phase='play';pt=0;SFX.go&&SFX.go()}
   for(let sub=0;sub<(window.__captFast||1)*NS&&phase==='play';sub++){T+=dt;left=LIM-c.clk(dt);shake=Math.max(0,shake-dt);prot=Math.max(0,prot-dt);puT=Math.max(0,puT-dt);warnT=Math.max(0,warnT-dt);if(toast){toast.t-=dt;if(toast.t<=0)toast=null}
    if(LV){HOST=LV.host;netRead(dt)}
    const ce=capE();
    /* ship */
    if(shipMine()){if(ce){capRun+=dt;ship.m=Math.min(2.2,1+.07*Math.floor(capRun/5));/* faster every 5 s at the wheel */
      const st=ce.pi===0&&!window.__captAuto?mySteer():botSteer(dt);if(ce.pi===0&&!window.__captAuto){tapLeft+=steerTap;steerTap=0}if(KR&&ce.pi===0)krStep(dt,window.__captKrSt!=null?window.__captKrSt(KR):st);else stepShip(dt,true,st)}else{ship.m=1;stepShip(dt,true,null)}}
    else{steerTap=0}
    tilt+=((ce?ship.a:0)-tilt)*Math.min(1,dt*6);
    if(ce)ce.capT+=dt;
    if(ce&&ce.pi===0&&phase==='play'){AC.term+=dt;if(AC.term>=30)ua('capt_light');if(ce.capT>=60)ua('capt_king');
     if(Math.abs(ship.a)<=5){AC.steady+=dt;if(AC.steady>=15)ua('capt_steady')}else AC.steady=0;
     let inW=false;near(WH,ship.x-80,ship.x+80,(q,qx)=>{if(Math.hypot(qx-ship.x,q.y-ship.y)<q.r)inW=true});if(AC.inWh&&!inW&&++AC.wh>=3)ua('capt_whirl');AC.inWh=inW}
    /* warning for climbers: a wave or whirlpool will reach the ship soon, or a strong lean */
    if(ce){let w='';const ahead=SV*ship.m*1.3;near(WV,ship.x,ship.x+ahead,(q)=>{if(Math.abs(q.y-ship.y)<q.w+40)w='🌊'});near(WH,ship.x,ship.x+ahead+60,(q)=>{if(Math.abs(q.y-ship.y)<q.r+30)w='🌀'});if(!w&&Math.abs(ship.a)>14)w='⚠️';if(w){warnT=.3;warnTxt=w}}
    /* barrels: the host makes them, everyone rolls them */
    if(HOST){bT-=dt;if(bT<=0){bT=ce?rnd(1,2):rnd(2.5,3);if(SUN)bT*=.85;bId++;spawnB(bId);if(LV)LV.msg('bs',{id:bId})}}
    barrels=barrels.filter(b=>{if(LV&&!HOST){(b.hs=b.hs||[]).push({t:T,x:b.x,h:b.h});if(b.hs.length>40)b.hs.shift()}return stepB(b,dt)});
    for(const e of P){if(netP(e)){netApply(e,dt);continue}const k=e.pi===0&&!window.__captAuto?myInput():botThink(e,dt);if(e.pi===0&&!e.cap)chFeed(k);step(e,k,dt)}
    bfTick(dt);for(const f of fx)f.t+=dt;if(ghT>0)ghT-=dt;fx=fx.filter(f=>f.t<.6);
    if(LV){netT-=dt;if(netT<=0){netT=.09;netSend()}}
    c.left&&c.left(Math.max(0,left));
    if(left<=0||c.over()){finish();break}}
   if(Math.floor(T*3)!==Math.floor((T-dr)*3))liveCards();
   if(phase==='play')c.info('')}
  /* outside if(!ended){}: it has to run after the end */if(ended)land(dr);
  draw();requestAnimationFrame(frame)};
 liveCards();requestAnimationFrame(frame)};
})();
