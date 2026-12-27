/* mini-game "parkour": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {state,rnd,PLAYERS,shade,FEET,SKF,gear,SFX,FX,realM,save,achQ,achShow,sec,pinfo,shuffle}=__K;const rotImg=window.MINI?MINI.rot:window.rotImg;/* small monkeys are simple (games/mini.js) */
window.__GP['parkour']=function(c){
    /* play with a friend (user 2026-12-11 16:07): parkour does NOT end when someone reaches the flag; the game ends only when every player finished, reached the end or was out (the results screen waits for the friend) */
    const A=c.arena,SUN=!!c.sun,TOP=SUN?100:40/* sun = 100 floors (user 2026-12-10) */,LAVA=150,WW=1100,FH=74,G=1900,WALL=14,SECF=85,SW=560,WX=200;let dqMe=0,secO=false,pushS=0,crownGot=(state.owned||[]).includes('nepcrown');
    A.style.background='#2a2350';A.style.direction='ltr';let VW=WW;
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,S=1,VH=0;const BTN=0/* user 2026-12-12: joystick instead of the button bar */;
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
    const p={x:WW/2+(c.room&&c.room.seat?[-60,-20,20,60][c.room.seat(0)&3]:0),h:0,vx:0,vh:0,on:0,face:1};window.__pk={p,F,get spc(){return SPC},keys:()=>keys,get secO(){return secO},get got(){return crownGot},setLava:v=>{lava=v},get lava(){return lava}};let lava=-60,scroll=0,camT=0,landH=0,broken=[],camX=WW/2-VW/2,camH=0,t=0,floor=0,ended=false,last=performance.now(),keys={},touch=new Map(),jumpHeld=false,squash=0,fx=[];
    /* a joke's sound that comes up often plays only some of the times, the picture always (Shelly 2026-12-26): true once, then after lo..hi silent ones */
    const JNOW=(lo,hi,k=0)=>()=>{if(k-->0)return false;k=lo+Math.floor(Math.random()*(hi-lo+1));return true};
    /* a funny face painted on the real monkey picture (Shelly's jokes, 2026-12-26). Everything is a kept picture: painted once, then only moved. YF = mouth x, mouth y, size and neck height of every kind in the picture turned 60 degrees (104 x 162 units); in the face's own units the eyes are at -5,-17 and 9,-17 and the mouth at 0,0 */
    const YF={'':[69,93,1,105],chimp:[72,91,1,102],golden:[70,94,1,105],gorilla:[72,92,1.05,100],tarsier:[65,109,.8,117],baboon:[74,94,1,105],mandrill:[77,95,1,102],snowmac:[73,91,1,108],pygmy:[68,107,.8,116],proboscis:[72,98,.9,103],tamarin:[65,98,.8,114],uakari:[69,97,1,105],gelada:[71,97,1,102],howler:[71,90,1,104],gibbon:[66,98,.9,108],douc:[70,98,.9,107],liontail:[72,98,1,105],marmoset:[63,114,.7,120],ayeaye:[65,103,.85,113],orangutan:[80,86,1.15,100],goldsnub:[72,96,1,105],cyborg:[76,90,1,103]};
    const JP=(b,I='#1d1230')=>({el:(x,y,rx,ry,f,w=0,s=I,r=0)=>{b.beginPath();b.ellipse(x,y,rx,ry,r,0,6.2832);if(f){b.fillStyle=f;b.fill()}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke()}},ph:(d,f,w=0,s=I)=>{const p=new Path2D(d);if(f){b.fillStyle=f;b.fill(p)}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke(p)}}});
    const JIM=eq=>window.GFX&&(GFX.sim||GFX.im)(eq,60,0),JK=(eq,K)=>K*(GFX.PK[(eq||{}).kind]||1);
    /* 160 x 200 units, feet at 80,196. o: k = bigger head, r = tilted head, body = another picture below the neck, tint = colour over the head */
    const JCC=new WeakMap(),JF=(im,eq,key,fn,o={})=>{let C=JCC.get(im);if(!C)JCC.set(im,C={});if(C[key])return C[key];const z=1.7,cc=GFX.cvs(160*z,200*z),b=cc.getContext('2d'),q=im.width/104,[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''],B=o.body||im,q2=B.width/104,k=o.k||1.22;b.imageSmoothingQuality='high';b.scale(z,z);
     b.translate(28,34);b.save();b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(-52,-nk);b.drawImage(im,0,0,104*q,(nk+1)*q,0,0,104,nk+1);if(o.tint){b.globalCompositeOperation='source-atop';b.fillStyle=o.tint;b.fillRect(-30,-40,170,nk+42)}b.restore();
     b.globalCompositeOperation='destination-over';b.drawImage(B,0,(nk-8)*q2,104*q2,(162*.966-nk+8)*q2,0,nk-8,104,162*.966-nk+8);b.globalCompositeOperation='source-over';
     b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(mx-52,my-nk);b.scale(s,s);b.lineCap=b.lineJoin='round';fn(b,JP(b),o.fur||'#6b4326');return C[key]=cc};
    /* the mouth (plus dx,dy in face units) on the screen */
    const JM=(eq,X,Y,k,o={},fx=1,rot=0,dx=0,dy=0)=>{const[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''],K=o.k||1.22,c=Math.cos(o.r||0),n=Math.sin(o.r||0),u=((mx-52)+dx*s)*K,v=((my-nk)+dy*s)*K,x=(u*c-v*n)*k*fx,y=(u*n+v*c+nk-162)*k,C=Math.cos(rot),N=Math.sin(rot);return[X+x*C-y*N,Y+2*k+x*N+y*C]};
    const JPUT=(Q,pc,X,Y,k,res,fx=1,fy=1,rot=0,a=1,lit=.4)=>Q.put(Q.pic(pc,160,200,80,196,Math.max(.4,Math.min(1.7,res*k*1.1)),b=>b.drawImage(pc,-80,-196,160,200)),X,Y+2*k,k*fx,k*fy,rot,a,lit);
    /* the flat monkey itself (Shelly 2026-12-26: a stretched picture is not enough): two kept drawings, f 0 = a pancake with arms and legs thrown to the sides and eyes popping out, f 1 = the body as a spring on the way up. The head is the player's own, with hat and glasses */
    const PNC=new WeakMap(),panPic=(im,eq,f)=>{let C=PNC.get(im);if(!C)PNC.set(im,C=[]);if(C[f])return C[f];const z=1.8,cc=GFX.cvs(260*z,240*z),b=cc.getContext('2d'),{el,ph}=JP(b),I='#1d1230',q=im.width/104,[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''];
     let fur='#7a4a24',top=fur;try{fur='#'+(GFX.fur?GFX.fur(im):0x7a4a24).toString(16).padStart(6,'0');const d=im.getContext('2d').getImageData(46*q|0,124*q|0,6*q|0||1,6*q|0||1).data;let r=0,g=0,l=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){r+=d[i];g+=d[i+1];l+=d[i+2];n++}if(n)top=`rgb(${r/n|0},${g/n|0},${l/n|0})`;else top=fur}catch(e){top=fur}
     b.scale(z,z);b.translate(130,226);b.lineCap=b.lineJoin='round';b.imageSmoothingQuality='high';
     const limb=(d,w)=>{const p=new Path2D(d);b.strokeStyle=I;b.lineWidth=w+5;b.stroke(p);b.strokeStyle=fur;b.lineWidth=w;b.stroke(p);b.strokeStyle='#ffffff2e';b.lineWidth=w*.3;b.save();b.translate(0,-w*.22);b.stroke(p);b.restore()};
     const paw=(x,y,a,k)=>{b.save();b.translate(x,y);b.rotate(a);b.scale(k,k);for(const[u,l]of[[-1.05,11],[-.35,15],[.35,15],[1.05,11]]){const X=Math.cos(u)*l,Y=Math.sin(u)*l;b.strokeStyle=I;b.lineWidth=11;b.beginPath();b.moveTo(0,0);b.lineTo(X,Y);b.stroke()}el(0,0,9.500,9.500,'#f0b088',2.500);for(const[u,l]of[[-1.05,11],[-.35,15],[.35,15],[1.05,11]]){b.strokeStyle='#f0b088';b.lineWidth=6.500;b.beginPath();b.moveTo(0,0);b.lineTo(Math.cos(u)*l,Math.sin(u)*l);b.stroke()}b.restore()};
     let sx,sy,ny,hx=0;
     if(!f){sx=1.42;sy=.56;ny=-17;hx=0;
      limb('M-48-10Q-70-26-96-14',12);limb('M48-10Q70-26 96-14',12);limb('M-44-6Q-62 0-78-4',13);limb('M44-6Q62 0 78-4',13);paw(-99,-14,3.3,1);paw(99,-14,-.16,1);paw(-84,-4,3.1,.85);paw(84,-4,.04,.85);
      ph('M-60-8C-66-24-34-30 0-30C34-30 66-24 60-8C58 2 44 2 34-1C24 3 12 3 2 0C-10 4-22 3-32-1C-44 3-58 2-60-8z',top,3,I);ph('M-34-9C-34-18-16-21 0-21C16-21 34-18 34-9C30-3 14-4 2-5C-12-3-30-3-34-9z','#ffffff38')}
     else{sx=.94;sy=1.14;ny=-82;
      paw(-20,-5,3.1,.9);paw(20,-5,.05,.9);
      limb('M-24-78Q-44-100-40-126',11);limb('M24-78Q44-100 40-126',11);paw(-40,-131,-1.750,.95);paw(40,-131,-1.4,.95);
      const n=5,h=70/n;for(const[c,w]of[[I,14],[fur,9],['#ffffff40',2.500]]){b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.moveTo(0,-7);for(let i=0;i<n;i++){const Y=-7-h*i;b.bezierCurveTo(34,Y+3,34,Y-h*.4,0,Y-h*.5);b.bezierCurveTo(-34,Y-h*.6,-34,Y-h+3,0,Y-h)}b.stroke()}}
     b.save();b.translate(hx,ny);b.scale(sx,sy);b.drawImage(im,0,0,104*q,(nk+1)*q,-52,-nk,104,nk+1);b.restore();
     /* the face: placed by the squashed head, but never squashed itself */
     b.translate(hx+(mx-52)*sx,ny+(my-nk)*sy);b.scale(s,s);
     if(!f){/* cheeks full of air, a hanging tongue */
      for(const x of[-21,24]){el(x,2,15,11.500,'#f0b088',2.400);el(x+1,4,8.500,5.500,'#ff5a5a70');el(x-5,-3,4,2.200,'#ffffff90')}
      ph('M-9 1Q2-5 13 1Q14 10 2 10Q-9 10-9 1z','#5a0818',2.200);ph('M-4 5Q-7 22 3 24Q14 23 10 5Q3 2-4 5z','#ff6f91',2.200);ph('M3 8Q2 14 3.500 19',0,1.500,'#c93a60');
      for(const[x,r,a]of[[-13,16,-.12],[18,14,.12]]){el(x,-22,r,r*1.12,'#fff',2.600,I,a);for(let i=0;i<5;i++){const t=i*1.250+.5;ph(`M${x+Math.cos(t)*r*.9} ${-22+Math.sin(t)*r}L${x+Math.cos(t+.25)*r*.55} ${-22+Math.sin(t+.25)*r*.58}`,0,1.200,'#ff3a3a')}}
      el(-9,-20,3.400,3.800,I);el(14,-20,3,3.400,I)}
     else{el(4,5,7,10,'#5a0818',2.400);el(4,11,4.500,3.500,'#ff6f91');
      for(const[x,r]of[[-7,10.500],[13,9]]){el(x,-21,r,r*1.350,'#fff',2.400);el(x+1,-28,2.800,3.200,I)}}
     return C[f]=cc};
    /* both drawings are made ahead, one a frame, while nothing happens */let panR=0;const panDraw=(Q,eq,X,Y,face)=>{if(panR<2&&SG&&SG.ok&&t>1){const i=JIM(eq);if(i)panPic(i,eq,panR++)}if(panR<2||panT<.045||panT>=.47||!window.GFX||!SG||!SG.ok)return 0;const im=JIM(eq);if(!im)return 0;const f=panT<.27?0:1,pc=panPic(im,eq,f),K=JK(eq,.38)*1.12,u=panT-(f?.27:.045);
     /* the pancake shivers; the spring shoots up, overshoots and settles */
     const w=f?1+Math.exp(-u*14)*Math.cos(u*42)*-.42:1+Math.exp(-u*13)*Math.sin(u*60)*.13,g=2-w;
     Q.put(Q.pic(pc,260,240,130,226,1.8,b=>b.drawImage(pc,-130,-226,260,240)),X,Y+1,K*g*face,K*w,0,1,.4);return 1};
    /* a hard landing (Shelly 2026-12-26): the monkey is flat like a pancake for a moment and springs back. The two drawings are in flat.js; speed, place and jumping are untouched */
    let shP=[0,0];const panNow=JNOW(3,5,1+Math.floor(Math.random()*3));let panT=9,panA=-9,panX=0,panH=0;const panGo=v=>{if(v<930||panR<2||t-panA<2.5||c.tut)return;panA=t;panT=0;panX=p.x;panH=p.h;window.SHM&&SHM('squash',0,0.07,()=>[shP[0],shP[1]-6*S,146*S],SG);if(!panNow())return;
     try{const a=__K.sac();if(!a)return;const T=a.currentTime+.005,O=__K.OUT(a),n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=__K.noiseBuf(a);f.type='lowpass';f.frequency.setValueAtTime(1500,T);f.frequency.exponentialRampToValueAtTime(180,T+.13);g.gain.setValueAtTime(.9,T);g.gain.exponentialRampToValueAtTime(.001,T+.15);n.connect(f).connect(g).connect(O);n.start(T,Math.random()*.5);n.stop(T+.16);
      const o=a.createOscillator(),w=a.createOscillator(),wg=a.createGain(),h=a.createGain(),B=T+.25;o.type='triangle';o.frequency.setValueAtTime(130,B);o.frequency.exponentialRampToValueAtTime(420,B+.32);w.frequency.value=24;wg.gain.value=55;w.connect(wg).connect(o.frequency);h.gain.setValueAtTime(.001,B);h.gain.exponentialRampToValueAtTime(.4,B+.02);h.gain.exponentialRampToValueAtTime(.001,B+.4);o.connect(h).connect(O);o.start(B);w.start(B);o.stop(B+.42);w.stop(B+.42)}catch(e){}};
    const PAN=[[0,1],[.045,.34],[.46,.86],[.53,1.07],[.6,1]],panQ=()=>{if(panT>=.6||!window.GFX||!SG||!SG.ok)return 1-squash*1.5;let i=1;while(PAN[i][0]<panT)i++;const[a,p0]=PAN[i-1],[b,p1]=PAN[i],u=(panT-a)/(b-a);return p0+(p1-p0)*u*u*(3-2*u)};
    /* a jump right after the landing: the picture sticks to the ledge for a tenth of a second and then catches up; the monkey itself is already on its way */
    const panP=k=>{const r=k?p.h:p.x,q=k?panH:panX;if(panT>.24||p.on||p.h<panH)return r;const u=Math.max(0,(panT-.1)/.14);return q+(r-q)*u*u*(3-2*u)};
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
    const realMk=(px,py,face,sq,run,air,eq,al,me,cl,gi)=>{if(me)shP=[px,py];if(!window.rotImg)return false;const WQ=air?24:Math.round(run||0)*12;if(SG&&SG.ok){gM.push([px,py,face,sq,WQ,air,eq,al,me,me?MYC:cl,gi]);return true}const RI=rotImg(eq||{},null,face>0?90:270,0,1,WQ,1)||rotImg(eq||{},null,face>0?90:270,0,1,0,1);if(!RI)return false;const K=.36*S*(PKS3[(eq||{}).kind]||1);x.save();x.globalAlpha=al;x.translate(px,py);if(me&&window.DNC)DNCX(x,58*S);x.scale(2-sq,sq);if(me)WHO.put(null,x,RI,0,2*S,K,K);x.drawImage(RI,-52*K,-162*K+2*S,104*K,162*K);x.restore();
     if(me&&!(window.DNC&&window.DNCT&&DNCT(px,py,58*S)))WHO.arrow(null,x,MYC,px,py-62*S,S*.86,t,WHO.ease(t-1.8),py-28*S);return true};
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
    let bclk=0,LKS=0;if(c.room&&c.room.onMsg)c.room.onMsg((j,ty,d)=>{if(ty==='lk'&&d&&Math.abs(d.c-SPC.D-bclk)>.12)bclk=d.c-SPC.D});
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
    /* user 2026-12-25: a friend is drawn where they are now: the last state is played forward with the same run, jump and landing as mine, and the difference is blended in */
    let PIN={},sK=-1;const LP={},liveP=j=>{const g=c.room.now(j);if(!g)return null;const o=LP[j]||(LP[j]={});if(o.f===last)return o.g;
     let X=g.x,Y=g.h,vx=g.vx||0,vh=g.vh||0,air=!!g.ar,ex=Math.min(.5,g.ago),q=null;const k=g.k|0,end=g.o||(g.f|0)>=TOP||X>WW-WALL||g.vx==null;
     if(!air)q=(F[Math.round(Y/FH)]||[]).find(z=>X>=z.x0-6&&X<=z.x1+6)||null;
     if(!end)for(;ex>0;ex-=.0167){const h=Math.min(.0167,ex),acc=air?900:1500;if(k&1)vx-=acc*h;if(k&2)vx+=acc*h;if(!(k&3)&&!air){const f=1400*h;vx=Math.abs(vx)<=f?0:vx-Math.sign(vx)*f}vx=Math.max(-340,Math.min(340,vx));
      if(k&4&&!air){vh=640+Math.abs(vx);air=true;q=null}X+=vx*h;if(X<WALL+9){X=WALL+9;if(vx<0)vx*=-.85}if(X>WW-WALL-9){X=WW-WALL-9;if(vx>0)vx*=-.85}
      if(!air){if(!q||X<q.x0-6||X>q.x1+6){air=true;vh=0}}
      if(air){const h0=Y;vh-=G*h;Y+=vh*h;if(vh<=0)for(let i=Math.min(TOP,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=Y-1;i--){if(i*FH>h0+.01||i*FH<Y)continue;const z=F[i].find(z=>X>=z.x0-6&&X<=z.x1+6);if(!z)continue;Y=i*FH;vh=0;q=z;air=false;if(z.spring){air=true;vh=Math.sqrt(2*G*(5*FH+30))}break}if(Y<0){Y=0;vh=0;air=false;q=F[0][0]}}
      if(q&&q.fin){vx=0;break}}
     const n=last,dd=Math.min(.1,(n-(o.f||n))/1000);o.f=n;if(o.x==null||Math.hypot(X-o.x,Y-o.y)>260){o.x=X;o.y=Y}else{const s=1-Math.exp(-10*dd),s2=1-Math.exp(-(air?11:20)*dd);if(!end){o.x+=vx*dd;if(air)o.y+=vh*dd}o.x+=(X-o.x)*s;o.y+=(Y-o.y)*s2}
     return o.g={...g,x:o.x,h:o.y,ar:air?1:0}};
    /* user 2026-12-25: when three have reached the flag the game is over; who is out does not count, the one left can still win */
    const FNW=[0,0,0],FVW=[0,0,0],finN=(F,see)=>{for(let j=0;j<3;j++)if(!F[j]){if(c.room&&j<c.room.n&&!c.room.gone(j+1)){const g=see(j+1);if(g&&(g.f|0)>=TOP)F[j]=1}else{const r=rivals[j];if(r.R.fin&&bclk>=r.n*r.D)F[j]=1}}return F[0]+F[1]+F[2]},finNow=()=>finN(FNW,j=>c.room.now(j));let lastT=0;
    /* after the end: down to the ledge below; a winner that fell off the screen or into the lava hops back to the nearest ledge (game-src/dancefloor) */
    const gLow=()=>SUN?lava+24:camH+20,gOn=(X,h)=>{for(let i=Math.min(TOP,Math.floor((h+2)/FH));i>=0&&i*FH>=gLow();i--){const q=F[i].find(q=>!(q.broken>0)&&X>=q.x0-6&&X<=q.x1+6);if(q)return[q,i*FH]}return i0G(X,h)},i0G=(X,h)=>h>=0&&gLow()<=0?[F[0][0],0]:null,gAt=(X,h)=>{const q=gOn(X,h);return q&&q[1]},
     gNear=(X,h)=>{let b=null,m=1e9;for(let i=0;i<F.length;i++){const y=i*FH;if(y<gLow()||y>camH+VH*.8)continue;for(const q of F[i]){if(q.broken>0)continue;const e=Math.max(q.x0+14,Math.min(q.x1-14,X)),D=Math.abs(e-X)+Math.abs(y-h)*.8;if(D<m){m=D;b=[e,y]}}}return b},
     land=dt=>{if(window.DNC&&p.on&&p.h<gLow()-20)p.on=null;if(p.on){dnEdge(p,dt,gAt);return}if(dqMe&&!window.DNC)return;if(dnLand(p,dt,gAt,gNear,G)){const q=gOn(p.x,p.h);p.on=q?q[0]:F[0][0];p.vh=p.vx=0;squash=.15}else p.vh=-60};
    const SPC={on:0,i:0,res:null,t0:0,z:0,
     D:0,see(j){return SPC.D?c.room.view(j,SPC.D):liveP(j)},live(j){if(c.room&&j<c.room.n){const g=SPC.see(j+1);if(g)return g.age<8000&&!g.o&&(g.f|0)<TOP?{x:g.x,h:g.h}:null}const r=rivals[j];if(bclk>=r.n*r.D+(r.R.fin?0:1.2))return null;const q=rivalAt(r,bclk);return q?{x:q.x,h:q.h}:null},
     list(){const L=[];for(let j=0;j<3;j++){const q=SPC.live(j);if(q)L.push({j,...q})}return L},
     tg(){const L=SPC.list();if(!L.length)return null;const q=L.find(z=>z.j===SPC.i)||L[0];SPC.i=q.j;return q},
     next(){const L=SPC.list();if(!L.length)return;const k=L.findIndex(z=>z.j===SPC.i);SPC.i=L[(k+1)%L.length].j},
     end(res){if(!c.room){c.after(1500,()=>{off();c.done(res)});return}SPC.res=res;c.after(1500,()=>{if(finNow()+(res.fin?1:0)>=3){off();c.done(res);return}SPC.on=1;SPC.t0=t;SPC.D=2;bclk-=2})},
     tick(dt){if(!SPC.on)return;if(finN(FVW,SPC.see)+(SPC.res.fin?1:0)>=3&&(SPC.z+=dt)>1){SPC.on=0;off();c.done(SPC.res);return}const q=SPC.tg();if(!q&&t-SPC.t0>.1&&(SPC.w=SPC.w||t)>t-1)return;/* a second to see the finish */if(q)SPC.w=0;if(!q||t-SPC.t0>120){SPC.on=0;off();c.done(SPC.res);return}c.info(`👀 צופים ב${PLAYERS[q.j+1].name} · הקישו כדי להחליף`)}};
    A.addEventListener('pointerdown',()=>{if(SPC.on)SPC.next()});
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); texts and the height bar stay on the 2D canvas. World units, y = -height ---------- */
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:SUN?[.46,.40,.40]:[.44,.43,.50],progs:{lava:GFX.NZ+`void main(){vec2 p=vec2(uR.x+vT.x*uR.z,uR.y+vT.y*uR.w);float t=uTm,x=p.x+uA.x;float sf=uA.y+sin(p.x*.038+t*3.2)*5.+sin(p.x*.09-t*5.)*2.;float d=p.y-sf;if(d<0.){float g=exp(d*.035)*.75;o=vec4(vec3(1.,.36,.10)*g,0.);return;}
vec2 q=vec2(x*.012,d*.016-t*.12);float f=fb(q*1.6+fb(q*2.3+t*.10)*1.3),cr=net(q*5.+f*3.,t*.7);float k=smoothstep(.30,.74,f);vec3 c=mix(vec3(1.,.62,.12),vec3(.62,.08,.02),k);c=mix(c,vec3(.24,.03,.03),smoothstep(.62,.86,f)*.8);c+=vec3(1.,.55,.12)*cr*.45;c=mix(vec3(1.,.90,.42),c,smoothstep(0.,9.,d));c*=1.-smoothstep(60.,330.,d)*.35;o=vec4(min(c,.98),1.);}`}});
    const gb=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,Math.max(1,S*SG.D*1.15),fn),GK=window.GFX&&GFX.P,TW=640,TH=440;let gM=[];
    const gWall=()=>{const z=Math.min(1.6,Math.max(.9,S*SG.D*.8)),cc=GFX.cvs(TW*z,TH*z),b=cc.getContext('2d'),q=GFX.seeded(51);b.scale(z,z);
     if(SUN){b.fillStyle='#4a2028';b.fillRect(0,0,TW,TH);const wrap=(x,y,r,fn)=>{for(const a of[-TW,0,TW])for(const e of[-TH,0,TH])if(x+a>-r&&x+a<TW+r&&y+e>-r&&y+e<TH+r){b.save();b.translate(x+a,y+e);fn();b.restore()}};
      for(let i=0;i<70;i++){const w=60+q()*90,h=44+q()*60,x=q()*TW,y=q()*TH,sd=1+(q()*1e6|0);wrap(x,y,120,()=>{const r=GFX.seeded(sd);b.fillStyle=GK.gr(b,-w/2,-h/2,w/2,h/2,'#8a4438','#5c2a2c','#38161e');b.beginPath();for(let k=0;k<8;k++){const a=k*.785,m=.82+r()*.3;b.lineTo(Math.cos(a)*w*.5*m,Math.sin(a)*h*.5*m)}b.closePath();b.fill();b.strokeStyle='#22090f';b.lineWidth=2.4;b.stroke();b.strokeStyle='#c8705044';b.lineWidth=1.4;b.beginPath();b.moveTo(-w*.3,-h*.3);b.lineTo(w*.12,-h*.38);b.stroke()})}
      for(let i=0;i<7;i++){const x=q()*TW,y=q()*TH,sd=1+(q()*1e6|0);wrap(x,y,140,()=>{for(const[c2,w]of[['#ff5a1a33',13],['#ff8a2a88',5],['#ffe08a',1.8]]){const r=GFX.seeded(sd);b.strokeStyle=c2;b.lineWidth=w;b.lineCap=b.lineJoin='round';b.beginPath();let a=-60,e=-40;b.moveTo(a,e);for(let k=0;k<6;k++){a+=12+r()*16;e+=r()*30-6;b.lineTo(a,e)}b.stroke()}})}}
     else{b.fillStyle=GK.gr(b,0,0,0,TH,'#3c3280','#3c3280');b.fillRect(0,0,TW,TH);for(let y=0;y<TH;y+=11)for(let x=(y/11%2)*13-13;x<TW;x+=26){b.fillStyle=`rgba(${q()<.5?'255,220,255':'10,5,40'},${.02+q()*.07})`;b.fillRect(x+1,y+1,24,9)}
      for(let r=0;r<4;r++){b.fillStyle='#2a2260';b.fillRect(0,r*110+92,TW,9);b.fillStyle='#6a5cc0';b.fillRect(0,r*110+90,TW,3);for(let k=0;k<8;k++){const x=22+k*80,y=r*110+20,lit=q(),on=lit<.42;b.fillStyle='#221b52';b.beginPath();b.roundRect(x-4,y-4,44,60,5);b.fill();b.fillStyle=on?GK.gr(b,0,y,0,y+52,'#ffe9a0','#ffb34a'):GK.gr(b,x,y,x+36,y+52,'#4a62a8','#28305f');b.beginPath();b.roundRect(x,y,36,52,3);b.fill();
        if(on){if(q()<.35){b.fillStyle='#7a4a24';b.beginPath();b.arc(x+18,y+34,9,0,7);b.arc(x+9,y+33,4,0,7);b.arc(x+27,y+33,4,0,7);b.fill();b.fillRect(x+9,y+42,18,10);b.fillStyle='#e8b98a';b.beginPath();b.ellipse(x+18,y+36,6,5,0,0,7);b.fill()}else if(q()<.6){b.fillStyle='#e2688a99';b.beginPath();b.moveTo(x,y);b.lineTo(x+15,y);b.quadraticCurveTo(x+12,y+30,x,y+52);b.moveTo(x+36,y);b.lineTo(x+21,y);b.quadraticCurveTo(x+24,y+30,x+36,y+52);b.fill()}}else{b.fillStyle='#ffffff18';b.beginPath();b.moveTo(x+4,y+52);b.lineTo(x+20,y);b.lineTo(x+28,y);b.lineTo(x+12,y+52);b.fill()}
        b.strokeStyle='#221b52';b.lineWidth=3;b.beginPath();b.moveTo(x+18,y);b.lineTo(x+18,y+52);b.moveTo(x,y+24);b.lineTo(x+36,y+24);b.stroke();b.fillStyle='#8a7ce0';b.fillRect(x-6,y+55,48,4);if(q()<.3){b.fillStyle='#b5653a';b.fillRect(x+2,y+47,32,8);for(let f=0;f<5;f++)GK.flower(b,x+5+f*6.5,y+45,3,['#ff7ab0','#ffd23f','#fff'][f%3])}}}}
     return cc};
    const gLedge=(col,kind)=>gb('ld'+col+kind,150,30,0,6,b=>{const T=kind==='f'?['#fff3a0','#ffd23f','#b0780c']:kind==='g'?(SUN?['#a8604a','#7a3a34','#401a20']:['#9a8ee8','#6b5fb0','#3a3170']):SUN?['#f0d0b8','#b98a78','#5e3a3c']:['#ffffff','#cfc8ea','#7d74a8'];b.fillStyle=T[2];b.beginPath();b.roundRect(3,4,144,13,5);b.fill();b.fillStyle=GK.gr(b,0,0,0,13,...T);b.beginPath();b.roundRect(0,0,150,12.5,4.5);b.fill();if(kind!=='g'&&kind!=='f'){b.save();b.clip();b.fillStyle=GK.gr(b,0,0,0,5,GFX.hx?col:col,shade(col,.72));b.fillRect(0,0,150,4.6);b.fillStyle='#ffffff99';b.fillRect(0,.4,150,1.3);b.restore()}b.strokeStyle='#1a123a99';b.lineWidth=1.3;b.beginPath();b.roundRect(0,0,150,12.5,4.5);b.stroke();b.fillStyle='#1a123a55';for(const X of[7,143]){b.beginPath();b.arc(X,8.6,1.5,0,7);b.fill()}});
    const s3=(m,X,Y,w,a=1,lit=.75)=>{const Q=SG,cp=12,uw=(m.U-m.u)/m.w;const cut=(a0,a1)=>({...m,u:m.u+uw*a0,U:m.u+uw*a1,w:a1-a0,px:0});Q.put(cut(0,cp),X,Y,1,1,0,a,lit);Q.put(cut(cp,m.w-cp),X+cp,Y,(w-cp*2)/(m.w-cp*2),1,0,a,lit);Q.put(cut(m.w-cp,m.w),X+w-cp,Y,1,1,0,a,lit)};
    let gP=0,gAir=0;const gDraw=()=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),up=Math.min(1,camH/(TOP*FH)),OY=H+camH*S;Q.ui();Q.grad(0,0,W,H,SUN?0x4a2028:0x3c3280,SUN?0x4a2028:0x3c3280);
     Q.world(S,0,0);const tx=Q.big('wl',S.toFixed(2)+(SUN?1:0),gWall),ox=((camX*.6)%TW+TW)%TW,oy=((camH*.6)%TH+TH)%TH,lv=Math.round(150+80*up),tint=SUN?(lv+20<<16)|(lv-10<<8)|(lv-10):(lv-12<<16)|(lv-14<<8)|(lv+22);for(let X=-ox;X<VW;X+=TW)for(let Y=VH+oy-TH;Y>-TH;Y-=TH)Q.picture(tx,X,Y,TW+.5,TH+.5,.55,1,tint);
     for(let i=0;i<3;i++)Q.spr('ray',VW*(.2+.3*i),VH*.5,VW*.13,VH*1.35,.35+Math.sin(TT*.2+i)*.05,SUN?0xff9a5a:0xb8a8ff,.10,1);
     Q.world(S,-camX*S,OY);const y0=-camH-VH,yv=VH+4;
     if(secO){Q.grad(WW,y0,SW,yv,0x14284a,0x0e1a3a);Q.grad(WW+SW,y0,WALL,yv,0x4a3f86,0x4a3f86);const wy=-(SECF*FH-22),n=24;for(let i=0;i<n;i++){const a=WW+WX+(SW-WX)*i/n,b=WW+WX+(SW-WX)*(i+1)/n,ya=wy+Math.sin(a*S/14+t*3)*3,yb=wy+Math.sin(b*S/14+t*3)*3;Q.quad(Q.C.px,a,ya,b,yb,b,y0+yv,a,y0+yv,0x3ab8f0,.9,0,0,0,0x0e4a90);Q.line(a,ya,b,yb,2.4,0xd8faff,.95)}Q.light(WW+SW*.6,wy-30,220,0x3cf0ff,.35)}
     /* side pillars */
     {const pl=gb('pil',WALL+6,120,3,0,b=>{b.fillStyle=SUN?GK.gr(b,0,0,WALL,0,'#a05848','#6a3034','#3a141c'):GK.gr(b,0,0,WALL,0,'#8478d8','#554896','#2c2560');b.fillRect(0,0,WALL,120.5);b.fillStyle='#0003';for(let y=0;y<120;y+=30)b.fillRect(0,y,WALL,2);b.fillStyle='#ffffff30';for(let y=2;y<120;y+=30)b.fillRect(0,y,WALL,1.5);b.strokeStyle='#120a2a';b.lineWidth=2;b.beginPath();b.moveTo(0,0);b.lineTo(0,120.5);b.moveTo(WALL,0);b.lineTo(WALL,120.5);b.stroke()});for(let k=Math.floor(camH/120)-0;k*120<camH+VH+120;k++)for(const X of[0,WW-WALL])Q.put(pl,X,-(k+1)*120,1,1,0,1,.8);for(const s of[0,1])Q.grad(s?WW-WALL-26:WALL,y0,26,yv,0,0,.0);
      if(secO){Q.grad(WW-WALL-1,-(SECF*FH+FH*.95),WALL+2,FH*.95,0x0e1a3a,0x0e1a3a);Q.grad(WW-WALL-1,-(SECF*FH+FH*.95),WALL+2,2,0x3cc8e8,0x3cc8e8,.6)}}
     if(SUN&&secO&&!crownGot){const cx=WW+530,cy=-(SECF+4)*FH-26+Math.sin(t*3)*3;Q.spr('glow',cx,cy,120,120,0,0x3cf0ff,.8+.2*Math.sin(t*4),1);Q.put(gb('crw',40,40,20,26,b=>{b.fillStyle='#c0142a';b.beginPath();b.ellipse(0,-6,11,10,0,Math.PI,0);b.fill();b.fillStyle=GK.gr(b,0,-18,0,6,'#fff0a0','#ffcf2e','#c98a08');b.strokeStyle='#a8740c';b.lineWidth=1.2;b.beginPath();for(const[u,v]of[[-14,6],[-14,-4],[-11,-14],[-6,-5],[0,-18],[6,-5],[11,-14],[14,-4],[14,6]])b.lineTo(u,v);b.closePath();b.fill();b.stroke();b.fillStyle='#e8feff';for(const[u,v]of[[-11,-16],[0,-20],[11,-16]]){b.beginPath();b.arc(u,v,2.4,0,7);b.fill()}b.fillStyle='#1f6fff';for(const u of[-7,7]){b.beginPath();b.arc(u,1,2,0,7);b.fill()}}),cx,cy,1,1)}
     /* ledges */
     const i0=Math.max(0,Math.floor(camH/FH)-1),i1=Math.min(TOP,Math.ceil((camH+VH)/FH)+1);
     for(let i=i0;i<=i1;i++){const y=-i*FH;for(const q of F[i]){if(q.broken>0)continue;const sh=q.ct>.08?Math.sin(t*90)*2:0,X=q.x0+sh,w=q.x1-q.x0;if(q.x1<camX-40||q.x0>camX+VW+40)continue;const kd=i===0?'g':q.fin?'f':'n',c0=q.col||'#8a7ce0';Q.grad(X+6,y+14,w-12,20,0,0,.0);Q.quad(Q.C.px,X+4,y+14,X+w-4,y+14,X+w-14,y+34,X+14,y+34,0x000000,.26,0,0,0,0x000000);if(q.fin){Q.spr('glow',X+w/2,y-20,w*2,170,0,0xffd23f,.5+.15*Math.sin(TT*4),1);Q.light(X+w/2,y-20,170,0xffd23f,.6)}else if(i)Q.spr('beam',X+w/2,y+2,w*1.02,17,0,GFX.hex(c0),.30,1);
       s3(gLedge(c0,kd),X,y,w,1);if(p.on===q&&i)Q.spr('beam',X+w/2,y+2,w,24,0,0xffffff,.45,1);
       if(q.crack){const ck=gb('ck',60,16,0,1,b=>{for(const[c2,lw,o]of[['#ffffff99',1,1],['#3a2a5a',1.8,0]]){b.strokeStyle=c2;b.lineWidth=lw;b.beginPath();for(let k=0;k<3;k++){const cx=8+k*20+o;b.moveTo(cx-4,0);b.lineTo(cx+3,5);b.lineTo(cx-3,8);b.lineTo(cx+4,13)}b.stroke()}});Q.put(ck,X+(w-56)/2,y,1,1,0,1,.5);if(q.ct>.02&&!CLF&&Math.random()<.4)Q.add({k:'chunk',x:X+Math.random()*w,y:y+12,vx:0,vy:20,g:700,s:4,d:.5,c:0xb0a4d8})}
       if(q.spring){const ex=(q.boing||0)>0?14:0;q.boing=Math.max(0,(q.boing||0)-dt);Q.spr('glow',X+w/2,y-10,w*1.5,64,0,0x22e06b,.45+.15*Math.sin(TT*5)+(ex?.4:0),1);for(let k=0;k<3;k++){const sx=X+w*(k+1)/4,h2=9+ex;for(let z=0;z<4;z++)Q.line(sx+(z%2?6:-6),y-z*h2/4,sx+(z%2?-6:6),y-(z+1)*h2/4,3,z%2?0xf0f4ff:0x98a2bc,1);Q.put(gb('sp',26,10,13,5,b=>{b.fillStyle=GK.gr(b,0,-4,0,4,'#a8ffc4','#22d36b','#0f7a3a');b.strokeStyle='#083a1c';b.lineWidth=1.4;b.beginPath();b.roundRect(-11,-3.4,22,6.8,3);b.fill();b.stroke()}),sx,y-h2-2,1,1)}}
       if(q.fin){const fx0=X+w/2;Q.line(fx0,y,fx0,y-64,4.4,0x3a3160,1);Q.line(fx0,y,fx0,y-64,2.6,0xffffff,1);Q.spr('disc',fx0,y-66,8,8,0,0xffd23f,1);for(let a=0;a<3;a++)for(let b=0;b<5;b++){const wv=u=>Math.sin(TT*6-u*.9)*u*.7;Q.quad(Q.C.px,fx0+b*9,y-62+a*8+wv(b),fx0+b*9+9,y-62+a*8+wv(b+1),fx0+b*9+9,y-54+a*8+wv(b+1),fx0+b*9,y-54+a*8+wv(b),(a+b)%2?0x1d2340:0xffffff,1)}}}
      if(i%5===0&&i&&i<TOP)Q.label(String(i),WALL+20,y-10,15,'#ffd23f',3)}
     Q.parts(0);
     for(const m of gM){const[mx,my,face,sq,wq,air,eq,al,me,cl]=m,X=mx/S+camX,Y=(my-OY)/S;if(Y>y0+yv+90||Y<y0-60)continue;Q.spr('glow',X,Y-28,me?120:96,me?130:104,0,GFX.hex(cl),me?.42:.2,1);if(me)Q.light(X,Y-26,130,0xfff0d0,.35);if(!air)Q.spr('soft',X,Y+1,44,9,0,0,.45);if(!me||!panDraw(Q,eq,X,Y,face>0?1:-1)){if(me){const k=.38*(GFX.PK[(eq||{}).kind]||1);Q.xf=window.DNC&&window.DNCT?DNCT(X,Y,58):null;WHO.put(Q,x,GFX.sim(eq,face>0?90:270,wq),X,Y+2*k,k*(2-sq),k*sq,air?Math.max(-.2,Math.min(.2,p.vx/1700)):0);Q.xf=null}GFX.mon(Q,{sm:1,i:me?0:m[10],eq,x:X,y:Y,K:.38,yaw:face>0?90:270,w:wq,fx:2-sq,fy:sq,a:al,air:air?1:0,rot:me&&air?Math.max(-.2,Math.min(.2,p.vx/1700)):0,dn:me?1:0,H:58})}
      if(me){if(!(window.DNC&&window.DNCT&&DNCT(X,Y,58)))WHO.arrow(Q,x,MYC,X,Y-63,.86,TT,WHO.ease(t-1.8),Y-28);if(!ended&&!CLF&&air&&p.vh>300&&Math.random()<dt*30)Q.add({k:'glow',l:0,x:X+Q.rn(-10,10),y:Y,vx:0,vy:60,s:16,s1:3,d:.35,c:0xffffff,a:.5,add:1})}}
     gM=[];
     for(const f of fx)if(!f.txt){const a=Math.max(0,Math.min(1,f.life*3));f.rock?Q.spr('chunk',f.x,-f.h,8,8,f.life*9,SUN?0xd09a80:0xd8d2ee,a):Q.spr('puff',f.x,-f.h,20,20,0,0xffffff,a*.7)}
     if(!CLF){gP-=dt;if(gP<0){gP=.14;const X=camX+Math.random()*VW;SUN?Q.add({k:'glow',x:X,y:y0+yv,vx:Q.rn(-16,16),vy:-Q.rn(60,150),s:Q.rn(5,10),s1:2,d:3,c:0xff9a3a,a:.95,add:1}):Q.add({k:'glow',x:X,y:y0+Math.random()*yv,vx:Q.rn(-10,10),vy:Q.rn(-14,-4),s:6,s1:4,d:3,c:0xffe9b0,a:.6,add:1,fade:1})}}
     if(SUN){const ly=OY-lava*S;if(ly<H+90*S){for(let i=0;i<4;i++)Q.light(camX+VW*(i+.5)/4,-lava,330,0xff5a1a,.75);if(!CLF&&Math.random()<dt*8)Q.add({k:'fire',ramp:1,x:camX+Math.random()*VW,y:-lava+6,vx:Q.rn(-30,30),vy:-Q.rn(120,260),g:420,s:Q.rn(9,20),s1:3,d:.9,a:1})}}
     Q.parts();
     if(SUN){const lyU=(OY-lava*S)/S;if(lyU<VH+90){Q.world(S,0,0);const a=Math.max(0,lyU-90);Q.area('lava',0,a,VW,VH-a+2,{uA:[camX,lyU,0,0]},1)}}
     else if(t>3||scroll>0){Q.world(S,0,0);Q.quad(Q.C.px,0,VH-26,VW,VH-26,VW,VH+2,0,VH+2,0x000000,1,1,0,0,0x7a1c3a)}
     Q.world(S,-camX*S,OY);Q.texts()});
    c.und&&c.und(()=>{const u=[],a=(x,y,r)=>u.push([x,y,r]);a(SX(p.x),SY(p.h+24),28*S);rivals.forEach((r,j)=>{const q=c.room&&j<c.room.n&&SPC.see(j+1)||rivalAt(r,bclk);if(q&&q.x!=null&&q.h!=null)a(SX(q.x),SY(q.h+24),28*S)});return u});const frame=now=>{if(!c.alive()){off();if(SG)SG.free();return}const dt=c.fdt((now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(A.clientWidth!==A._fw||A.clientHeight!==A._fh))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(!ended){t+=dt+c.sk();const k=PIN=input(),ground=p.on!==null,MAXV=340,acc=ground?1500:900;
      if(k.l){p.vx-=acc*dt;p.face=-1}if(k.r){p.vx+=acc*dt;p.face=1}
      if(!k.l&&!k.r&&ground){const f=1400*dt;p.vx=Math.abs(p.vx)<=f?0:p.vx-Math.sign(p.vx)*f}
      p.vx=Math.max(-MAXV,Math.min(MAXV,p.vx));
      if(k.j&&ground&&(!jumpHeld||k.auto)){p.vh=640+Math.abs(p.vx);p.on=null;jumpHeld=true;SFX.hop(Math.abs(p.vx)/MAXV);
       for(let i=0;i<5;i++)fx.push({x:p.x,h:p.h,vx:rnd(-60,60),vh:rnd(10,60),life:.35})}
      if(!k.j)jumpHeld=false;
      if(k.d&&p.on&&p.on!==F[0][0]&&!p.on.fin){p.on=null;p.vh=-60;p.h-=2}
      p.x+=p.vx*dt;if(p.x<WALL+9){p.x=WALL+9;if(p.vx<0)p.vx=-p.vx*.85}{const inG=secO&&[SECF].some(g=>p.h>=g*FH-2&&p.h<g*FH+FH*.7);if(p.x<WW-WALL/2){if(p.x>WW-WALL-9&&!inG){p.x=WW-WALL-9;if(p.vx>0)p.vx=-p.vx*.85}}else{if(p.x<WW+9&&!inG){p.x=WW+9;if(p.vx<0)p.vx=-p.vx*.85}if(p.x>WW+SW-9){p.x=WW+SW-9;if(p.vx>0)p.vx=-p.vx*.85}}}
      /* standing on the floor-85 ledge pressed against the right wall opens the tunnel (user) */if(SUN&&!secO){if(k.r&&p.on&&p.on.fz&&p.x>=WW-WALL-10){pushS+=dt;if(pushS>=.8){secO=true;FY.shake(.35);SFX.whoosh&&SFX.whoosh();for(let q=0;q<10;q++)fx.push({x:WW-WALL/2,h:SECF*FH+rnd(0,60),vx:rnd(-80,80),vh:rnd(0,120),life:.7,rock:1})}}else pushS=0}
      /* water under the stepping stones: falling in = back to the tunnel entrance (mine) */if(SUN&&secO&&!ended&&p.x>WW+WX&&p.h<SECF*FH-16){/* user 2026-12-11: falling into the water = out */ended=true;const[sx,sy]=[SX(p.x),SY(SECF*FH-20)];FY.burst(sx,sy,{n:22,c:['#bff8ff','#3cc8e8','#fff'],sp:220,dir:-Math.PI/2,spread:1.4,g:500});SFX.bubble&&SFX.bubble();c.stop();c.info(`נפלת למים! פסילה · קומה ${floor}/${TOP}`);window.SHB&&SHB();FY.shake(.5);dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(SUN&&secO&&!crownGot&&Math.abs(p.x-(WW+530))<26&&Math.abs(p.h-(SECF+4)*FH)<20){crownGot=true;if(!realM()&&!(state.owned||[]).includes('nepcrown'))try{window.achToast&&achToast({head:'🔒 רק במשחק רגיל',name:'מצאת פריט סודי!',desc:'אותו אפשר לקבל רק במשחק רגיל, לא באימון או בתרגול'})}catch(e){}if(realM()&&!(state.owned||[]).includes('nepcrown')){state.owned.push('nepcrown');save();setTimeout(()=>{if(window.achQ){achQ.push({name:'פריט סודי: כתר נפטון',desc:'אפשר ללבוש אותו בעמוד הקוף שלי'});if(achQ.length===1)achShow()}},50)}FY.burst(SX(p.x),SY(p.h+40),{n:28,c:['#3cf0ff','#ffd23f','#fff','#c0142a'],sp:240,s:4});FY.ring(SX(p.x),SY(p.h+40),{r:50,c:'#3cf0ff'});fx.push({txt:'👑 כתר נפטון!',x:p.x,h:p.h+100,vx:0,vh:30,life:1.6});SFX.pop&&SFX.pop()}
      if(p.on){const q=p.on;if(p.x<q.x0-6||p.x>q.x1+6){p.on=null;p.vh=0}
       // cracked ledge: breaks 0.35s after you land on it, comes back 3s later
       else if(q.crack){q.ct=(q.ct||0)+dt;if(q.ct>=(SUN?.15:.35)){q.broken=3;q.ct=0;broken.push(q);p.on=null;p.vh=0;SFX.slice();FY.burst(SX((q.x0+q.x1)/2),SY(p.h)+6,{n:14,c:['#d8d2ee','#a99fd0','#5a4a7a'],k:'rect',sp:140,g:700,s:4});FY.shake(.3);
        for(let k=0;k<8;k++)fx.push({x:rnd(q.x0,q.x1),h:p.h,vx:rnd(-40,40),vh:rnd(-40,80),life:.6,rock:1})}}}
      for(const q of broken)q.broken-=dt;broken=broken.filter(q=>q.broken>0);
      if(!p.on){const h0=p.h;p.vh-=G*dt;p.h+=p.vh*dt;
       // one-way ledges: pass through from below, land only when falling through the top
       if(p.vh<=0){for(let i=Math.min(TOP,Math.floor(h0/FH+1e-6));i>=0&&i*FH>=p.h-1;i--){if(i*FH>h0+.01||i*FH<p.h)continue;
         const q=F[i].find(q=>!q.broken&&p.x>=q.x0-6&&p.x<=q.x1+6);if(!q)continue;p.h=i*FH;if(!q.spring&&!q.fin)panGo(-p.vh);p.vh=0;p.on=q;squash=.15;landH=Math.max(landH,p.h);{const fx=SX(p.x),fy=SY(p.h);if(q.spring){FY.ring(fx,fy,{r:50,c:'#22e06b'});FY.burst(fx,fy,{n:12,c:['#22e06b','#b9ffd0','#fff'],sp:220,dir:-Math.PI/2,spread:1.4})}else FY.smoke(fx,fy,{n:2,s:4,d:.4,c:'rgba(220,215,255,.45)'})}if(q.spring){p.on=null;p.vh=Math.sqrt(2*G*(5*FH+30));q.boing=.3;SFX.hop(1);SFX.hop(.4)}else SFX.click();
         if(i>floor){floor=i;if(i%10===0&&i<TOP){FY.stars(SX(p.x),SY(p.h),{n:8});FY.ring(SX(p.x),SY(p.h),{r:70,c:'#ffd23f'})}if(i%10===0&&i<TOP)fx.push({txt:`קומה ${i}!`,x:p.x,h:i*FH+70,vx:0,vh:30,life:1.2})}
         if(q.fin){ended=true;const tm=c.stop();if(!SUN&&t<18&&window.unlockAch)setTimeout(()=>unlockAch('parkour_18'),900);/* user 2026-12-11: 15 s was impossible; now sun only, 45 s (test bot ~55 s, bots 40-60) */if(SUN&&t<45&&window.unlockAch)setTimeout(()=>unlockAch('parkour_15'),1100);c.info(`הגעת לדגל! ${sec(t)}`);FY.confetti(SX(p.x),SY(p.h)-40,{n:40});fx.push({txt:'סיום!',x:p.x,h:p.h+90,vx:0,vh:20,life:2});SPC.end({fin:true,time:t,f:TOP})}
         break}}}
      if(p.h<0){p.h=0;p.vh=0;p.on=F[0][0]} // the starting floor is solid ground (user 2026-12-09)
      // lava rises from below after 3 seconds; touching it disqualifies
      
      // normal version: the screen keeps rising; dropping out of the bottom of the screen disqualifies
      if(!SUN&&t>3)scroll=Math.min(TOP*FH-VH*.55,scroll+Math.min(90,55+t*.8)*dt);
      if(!SUN&&!ended&&p.h+FH*.6<camH){ended=true;c.stop();SFX.boom();c.info(`נפלת מהמסך! פסילה · קומה ${floor}/${TOP}`);window.SHB&&SHB();FY.shake(.6);FY.flash('#ff5d5d',.35);dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(SUN&&!ended&&p.h<lava+4&&!(secO&&p.x>WW-WALL)){ended=true;c.stop();SFX.boom();c.info(`הלבה תפסה אותך! פסילה · קומה ${floor}/${TOP}`);FY.flash('#ff5a1f',.6);window.SHB&&SHB();FY.shake(.7);FY.burst(SX(p.x),SY(p.h),{n:22,c:['#ffd23f','#ff7a1f','#ff3b1f'],sp:260,dir:-Math.PI/2,spread:1.6});dqMe=1;SPC.end({fin:false,f:floor,dq:true})}
      if(!ended&&c.room&&finNow()>=3&&(lastT+=dt)>1){ended=true;c.stop();SFX.boom();c.info(`שלושה הגיעו לדגל · קומה ${floor}/${TOP}`);SPC.end({fin:false,f:floor})}
      if(!ended)c.info(`קומה ${floor}/${TOP} · ${t<3?(SUN?'הלבה עולה עוד ':'המסך עולה עוד ')+Math.ceil(3-t)+'…':sec(t)}`)}
     if(ended)land(dt);
     squash=Math.max(0,squash-dt);panT+=dt;
     // camera follows the runner up, down and sideways
     const tx=VW>=WW&&!(secO&&p.x>WW-WALL-60)?(WW-VW)/2:Math.max(0,Math.min((secO&&p.x>WW-WALL-60?WW+SW+WALL:WW)-VW,p.x-VW/2));let th=Math.max(0,p.h-VH*.38);if(!SUN){camT=Math.max(camT,scroll,landH-FH*2.5);th=camT}let tx2=tx;if(SPC.on){const q=SPC.tg();if(q){tx2=VW>=WW?(WW-VW)/2:Math.max(0,Math.min(WW-VW,q.x-VW/2));th=Math.max(0,q.h-VH*.38)}}camX+=(tx2-camX)*Math.min(1,dt*6);camH+=(th-camH)*Math.min(1,dt*5);
     const OLD=!(SG&&SG.ok);if(!OLD)x.clearRect(0,0,W,H);else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2f6e');g.addColorStop(1,'#1c1838');x.fillStyle=g;x.fillRect(0,0,W,H);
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
      if(i%5===0&&i&&i<TOP){x.fillStyle='#ffd23f88';x.font=`700 ${13*S}px GalG,GalSans,sans-serif`;x.textAlign='left';x.fillText(i,SX(WALL)+4,y-4*S)}}}
     if(c.room){const k=ended?0:(PIN.l?1:0)|(PIN.r?2:0)|(PIN.j&&PIN.auto?4:0);c.room.pos({x:Math.round(p.x*10)/10,h:Math.round(p.h*10)/10,vx:ended?0:Math.round(p.vx),vh:p.on?0:Math.round(p.vh),k,fc:p.face,r:p.on&&Math.abs(p.vx)>20?1:0,ar:p.on?0:1,f:floor,o:dqMe},k!==sK);sK=k}const GHS=[0,1,2].map(j=>c.room&&j<c.room.n?SPC.see(j+1):null);
     // rivals (user 2026-12-09): ghost monkeys in their colours climb ledge to ledge toward their real result
     bclk+=dt;if(SUN)lava=-60+LAVA*Math.max(0,bclk-3);
     if(c.room&&c.room.msg&&c.room.host&&(LKS-=dt)<0){LKS=1;c.room.msg('lk',{c:bclk+SPC.D})}if(c.live){/* user 2026-12-10: cards show each player's floor */const PK=(f,x)=>`<span class="shl">${x?'✖':'קומה'}</span><span class="shk">${f}</span>`;c.live(PK(floor,false),0);rivals.forEach((r,j)=>{const k=r.dead?r.df:Math.min(r.n,Math.floor(bclk/r.D)),out=r.dead||!r.R.fin&&bclk>=r.n*r.D;const GH=GHS[j];if(GH){c.live(PK(GH.f|0,!!GH.o),j+1);return}c.live(PK(k,out),j+1)})}for(const r of rivals){let st=rivalAt(r,bclk);/* user 2026-12-15: bots burn in the lava too */if(SUN&&st&&!GHS[rivals.indexOf(r)]&&st.h<lava+4&&!(r.R.fin&&bclk>=r.n*r.D)){r.dead=1;r.df=Math.max(0,Math.min(r.n,Math.floor(bclk/r.D)));r.R.fin=false;r.R.f=r.df;r.R.dq=true;FY.burst(SX(st.x),SY(st.h),{n:16,c:['#ffd23f','#ff7a1f','#ff3b1f'],sp:220,dir:-Math.PI/2,spread:1.6});st=null}/* live friend (user 2026-12-11): player 2 drawn where the friend really is */{const GH=GHS[rivals.indexOf(r)];if(GH)st=GH.o?null:{x:GH.x,h:GH.h,face:GH.fc<0?-1:1,run:GH.r?Math.sin(t*22):0,air:!!GH.ar}}if(st&&!realMk(SX(st.x),SY(st.h),st.face,1,st.run?Math.sign(st.run)*.6:0,st.air,pinfo(rivals.indexOf(r)+1).eq,WHO.RIVAL,false,r.col,rivals.indexOf(r)+1))monkey(SX(st.x),SY(st.h),st.face,1,st.run,st.air,r.col,false,.85)}
     {const rn=p.on&&Math.abs(p.vx)>20?Math.sin(t*14):0;if(!realMk(SX(panP(0)),SY(panP(1)),p.face,panQ(),rn,!p.on,state.eq,1,true))monkey(SX(panP(0)),SY(panP(1)),p.face,panQ(),p.on&&Math.abs(p.vx)>20?Math.sin(t*22):0,!p.on,MYC,true,1)}
     for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.h+=f.vh*dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*3));
      if(!OLD&&f.rock)f.vh-=600*dt;if(f.txt){x.fillStyle='#ffd23f';x.font=`700 ${22*S}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillText(f.txt,SX(f.x),SY(f.h))}else if(OLD){x.fillStyle=f.rock?'#d8d2ee':'#fff';if(f.rock){f.vh-=600*dt;x.fillRect(SX(f.x)-3*S,SY(f.h)-3*S,6*S,6*S)}else{x.beginPath();x.arc(SX(f.x),SY(f.h),3*S,0,7);x.fill()}}x.globalAlpha=1}
     fx=fx.filter(f=>f.life>0);
     // lava: solid bubbling red covering everything below its surface
     if(!OLD)gDraw();
     {const ly=SY(lava),bot=H-BTN;if(OLD&&SUN&&ly<bot+20){const surf=xx=>ly+Math.sin(xx/26+t*3.2)*5*S+Math.sin(xx/11-t*5)*2*S;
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
     SPC.tick(dt);requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
