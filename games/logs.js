/* mini-game "logs": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {FX,STG,rnd,PLAYERS,state,pinfo,SFX,SKF,FEET,mhead}=__K;
window.__GP['logs']=function(c){
    const A=c.arena;A.style.background='#0b0826';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    // landscape, 4 lanes, one per player (user 2026-12-09); sizes, speeds, bot skill and the limits (90 s normal, 60 s sun) are my picks
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);const H=540,W=Math.max(960,Math.round(H*(A.clientWidth||960)/Math.max(1,A.clientHeight||540))),DX=W/8-120;let AW=0,AH=0,S=1,OX=0,OY=0;
    const fit=()=>{AW=A.clientWidth;AH=A.clientHeight;cv.width=Math.round(AW*dpr);cv.height=Math.round(AH*dpr);S=Math.min(AW/W,AH/H);OX=(AW-W*S)/2;OY=(AH-H*S)/2};fit();
    // user: small logs (46x17), slide edge to edge of the lane. Sun (user): many log types, each a different width and height (list my picks); goal = height of 10 normal logs; time limit
    const CW=W/4,GROUND=H-34,LW=46,LH=17,SLY=80,G=1500,TOL=.2,SUN=c.sun,LIMIT=SUN?60:60/* user 2026-12-14: normal shortened (was 90) */,GOAL=SUN?8.5*LH:5.5*LH/* user 2026-12-19: was 10/7 */;
    /* user 2026-12-17 03:27: sun = only 3 log types of similar size; both versions build on a narrow platform (PW, about a medium log), logs that slide off fall into the pit */const PW=60,TYPES=SUN?[{w:46,h:17,c:'#8a5a2b'},{w:54,h:15,c:'#7a4c22'},{w:40,h:20,c:'#a0522d'}]:[{w:46,h:17,c:'#8a5a2b'},{w:30,h:15,c:'#9c6a35'},{w:64,h:14,c:'#7a4c22'},{w:38,h:24,c:'#a0522d'},{w:78,h:12,c:'#e8e0cc',birch:1},{w:54,h:21,c:'#5e3a1a'},{w:26,h:28,c:'#b5793c'},{w:44,h:10,c:'#c9a36b'}];
    const stars=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H*.6,s:rnd(.6,1.8)}));
    let t=0,ended=false,climb=0,last=performance.now();
    const lanes=[0,1,2,3].map(i=>({i,stack:[],cur:null,wait:.6,debris:[],col:(c.cols||[])[i]||'#7a4a24',nm:i?PLAYERS[i].name:(state.name||'אני'),eq:i?pinfo(i).eq:state.eq,sd:rnd(2.5,7),react:0,aim:0}));
    /* user 2026-12-11 (2nd message): REAL balance physics (matter.js). Every log is a rigid body, so a crooked stack tips over, logs can roll or lie on their side.
       Height = highest point of any resting log in the lane (any shape counts). Passing the goal line and holding it 3 s wins; then everyone climbs and is ranked by height */
    const MT=window.Matter,eng=MT.Engine.create();eng.gravity.y=1;eng.gravity.scale=.0016;eng.positionIterations=12;eng.velocityIterations=10;
    lanes.forEach(L=>{L.cat=1<<L.i;L.hold=0;L.drop=null;L.ground=MT.Bodies.rectangle(L.i*CW+CW/2,GROUND+30,PW,60,{isStatic:true,friction:1,frictionStatic:1.5,collisionFilter:{category:L.cat,mask:L.cat}});MT.Composite.add(eng.world,L.ground)});
    const rest=b=>b!==undefined&&b.speed<.225&&Math.abs(b.angularVelocity)<.015;
    /* live party member (user 2026-12-11): a real player's lane shows their real tree */const gL=L=>{if(!L.i||!c.room||L.i>c.room.n)return null;const g=c.room.ghost(L.i);return g&&g.age<4000&&g.s?g:null};
    const hOf=L=>{if(L.fin!=null)return L.fin;if(L.gv)return L.gv.h||0;let m=0;for(const b of L.stack)if(b!==L.drop||(t-b.t0>.3&&b.velocity.y<.75))m=Math.max(m,GROUND-b.bounds.min.y);return m} /* user 2026-12-11: a wobbling tree still counts, only the log that is still falling does not */,score=L=>Math.round(hOf(L)/LH*10)/10;
    const topLog=L=>{if(L.gv)return L.gv.tx!=null?{x:L.gv.tx+DX,y:GROUND-(L.gv.h||0)}:null;let tb=null;for(const b of L.stack)if(b!==L.drop&&(!tb||b.bounds.min.y<tb.bounds.min.y))tb=b;return tb?{x:tb.position.x-L.i*CW,y:tb.bounds.min.y}:null};
    const spawn=L=>{const ty=SUN?TYPES[Math.floor(Math.random()*TYPES.length)]:TYPES[0];/* user 2026-12-11: logs fall from lower down = slide 110 above the tree top (was always at y 80) */L.cur={x:-ty.w/2,w:ty.w,h:ty.h,c:ty.c,birch:ty.birch,dir:1,in:false,y:Math.max(SLY,GROUND-hOf(L)-110),v:130+8*L.stack.length};
     const top=topLog(L);L.react=rnd(1,2.8);L.aim=(top?top.x:CW/2)+(Math.random()+Math.random()+Math.random()-1.5)*L.sd*1.4};
    const drop=L=>{if(ended||!L.cur||!L.cur.in)return;const g=L.cur;L.cur=null;
     const b=MT.Bodies.rectangle(L.i*CW+g.x,g.y,g.w,g.h,{friction:1,frictionStatic:7.5,frictionAir:.023,restitution:0,density:.002,slop:.02/* user 2026-12-18: stickier logs, tall towers slid apart; 12-19 a bit more: static 4->6, air .015->.02; 12-21 a tiny bit more: 6->7.5, .02->.023 */,chamfer:{radius:Math.min(3,g.h/4)},collisionFilter:{category:L.cat,mask:L.cat}});
     b.g={w:g.w,h:g.h,c:g.c,birch:g.birch};b.t0=t;b.px=topLog(L);MT.Composite.add(eng.world,b);L.stack.push(b);L.drop=b;if(!L.i)SFX.whoosh&&SFX.whoosh()};
    const W2=(wx,wy)=>[wx*S+OX,wy*S+OY];
    /* a dropped log has landed: once it rests (or after 2.5 s), the next log comes 0.5 s later */
    const landed=L=>{const b=L.drop;L.drop=null;L.wait=.5;if(!L.i){const [fx,fy]=W2(b.position.x,b.bounds.max.y);FY.smoke(fx,fy,{n:4,s:5,c:'rgba(220,190,140,.45)'});FY.shake(.2);SFX.click&&SFX.click();
      if(b.px&&Math.abs(b.position.x-L.i*CW-b.px.x)<3&&Math.abs(b.angle)<.05){FY.stars(fx,fy-10,{n:6});FY.text(fx,fy-34,'מושלם!',{c:'#ffd23f',sz:22})}}};
    let winner=-1;
    /* play with a friend v2 (user 2026-12-11): whoever reaches the top first (after the 3 s hold) ends the game for both; the friend lane and (on the guest) the bots only finish through the host */if(c.room)c.room.on(wi=>finish(wi,1));
    const finish=(wi,net)=>{if(ended)return;if(c.room&&!net&&wi>=0)c.room.send(wi);ended=true;winner=wi;lanes.forEach(L=>{L.fin=hOf(L);L.cur=null;for(const b of L.stack)MT.Body.setStatic(b,true)});{const L=lanes[Math.max(0,wi)],[fx,fy]=W2(L.i*CW+CW/2,GROUND-GOAL);if(wi>=0)FY.confetti(fx,fy,{n:30});if(wi===0)FY.text(fx,fy-10,'ראשון לפסגה!',{sz:30,d:1.6})}{const hs=lanes.map(score),mx=Math.max(...hs);if(mx>0)lanes.forEach((L,j)=>L.flag=hs[j]===mx)}const tt=c.stop();lanes.forEach(L=>{L.cur=null});SFX.monkey&&SFX.monkey();
     c.info(wi<0?'הזמן נגמר! הקופים מטפסים':wi===0?'הגעת ראשון לפסגה!':`${lanes[wi].nm} הגיע לפסגה!`);
     for(const L of lanes)if(L.i)c.bots[L.i]={h:score(L),win:L.i===wi,t:tt};{const me=score(lanes[0]),oth=Math.max(0,...lanes.filter(L=>L.i).map(score));if(me>0&&me>=2*oth&&window.unlockAch)unlockAch(c.sun?'logs_sun_double':'logs_double')} /* user 2026-12-10: at least twice as tall as every rival */
     c.after(3400,()=>c.done({h:score(lanes[0]),win:wi===0,t:tt}))};
    cv.onpointerdown=e=>{e.preventDefault();drop(lanes[0])};
    const kd=e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)drop(lanes[0])}};addEventListener('keydown',kd);
    const log=(g,cx,cy,r)=>{const w=g.w,h=g.h;x.save();x.translate(cx,cy);if(r)x.rotate(r);x.fillStyle=g.c||'#8a5a2b';x.strokeStyle='#4f3215';x.lineWidth=2;x.beginPath();x.roundRect(-w/2,-h/2,w,h,Math.min(5,h/3));x.fill();x.stroke();{const lg=x.createLinearGradient(0,-h/2,0,h/2);lg.addColorStop(0,'rgba(255,255,255,.28)');lg.addColorStop(.45,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=lg;x.fill()}
     if(g.birch){x.fillStyle='#2b2520';for(let i=0;i<4;i++)x.fillRect(-w/2+8+i*w/4.5,-h/2+2+(i%2)*3,6,2)}
     else{x.strokeStyle='#00000030';x.lineWidth=1.5;x.beginPath();x.moveTo(-w/2+6,-h*.18);x.lineTo(w/2-10,-h*.22);x.moveTo(-w/2+10,h*.22);x.lineTo(w/2-7,h*.18);x.stroke()}
     x.fillStyle='#d9a35f';x.strokeStyle='#4f3215';x.lineWidth=1.5;x.beginPath();x.ellipse(w/2-3,0,Math.min(4.5,w/6),h/2-1.5,0,0,7);x.fill();x.stroke();x.strokeStyle='#a8763a';x.beginPath();x.ellipse(w/2-3,0,2,h/4,0,0,7);x.stroke();x.restore()};
    const monkey=(L,mx,my,k)=>{x.save();x.translate(mx,my);if(L===lanes[0])DNCX(x,50);x.fillStyle='#7a4a24';x.beginPath();x.ellipse(0,-14,10,13,0,0,7);x.fill();SKF(x,8,L.eq&&L.eq.skin||null);{const bg=x.createRadialGradient(-3,-19,1,0,-14,14);bg.addColorStop(0,'rgba(255,255,255,.22)');bg.addColorStop(.6,'rgba(255,255,255,0)');bg.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=bg;x.fill()}
     const a=k?Math.sin(t*14)*.6:0;x.strokeStyle='#7a4a24';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-8,-18);x.lineTo(-15,k?-34+a*8:-6);x.moveTo(8,-18);x.lineTo(15,k?-34-a*8:-6);x.moveTo(-5,-3);x.lineTo(-7,7);x.moveTo(5,-3);x.lineTo(7,7);x.stroke();if(L.eq)FEET(x,[[-7,7],[7,7]],1.1,L.eq);
     x.beginPath();x.moveTo(9,-6);x.quadraticCurveTo(24,-4,20,-20);x.stroke();
     // flag in the player's colour for the highest monkey(s) at the end (user)
     if(L.flag){x.strokeStyle='#7a4a24';x.lineWidth=5;x.beginPath();x.moveTo(8,-18);x.lineTo(16,-34);x.stroke();x.strokeStyle='#ddd';x.lineWidth=2.5;x.beginPath();x.moveTo(17,-22);x.lineTo(17,-74);x.stroke();const wv=Math.sin(t*6)*3;x.fillStyle=L.col;x.strokeStyle='#0b0826';x.lineWidth=1.5;x.beginPath();x.moveTo(18,-74);x.quadraticCurveTo(30,-70+wv,42,-66);x.quadraticCurveTo(30,-61-wv,18,-56);x.closePath();x.fill();x.stroke()}
     mhead(x,0,-34,13,L.col,L.eq);x.restore()};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); names, heights and meters stay on the 2D canvas ---------- */
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:SUN?GFX.SKY:GFX.NIGHT},amb:SUN?[.52,.47,.44]:[.47,.46,.52]});
    const bake=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,Math.max(1,S*SG.D*1.1),fn),GP=window.GFX&&GFX.P;
    const gBack=()=>{const z=Math.min(1.5,S*SG.D),w=W+120,cc=GFX.cvs(w*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(9);b.scale(z,z);const C=SUN?[['#e79a78','#f4bd92'],['#b8694e','#cf8560'],['#7d4334','#935541']]:[['#3a3478','#4a4590'],['#2a2660','#363274'],['#1a1a48','#25255c']];
     C.forEach((c,i)=>{GP.hills(b,0,w,GROUND-96+i*30,52-i*10,170-i*30,i*2.1,c[0],c[1]);for(let k=0;k<26+i*8;k++){const X=q()*w,h=34+q()*40+i*16,Y=GROUND-84+i*32+q()*10;b.fillStyle=i%2?c[0]:c[1];for(let e=0;e<4;e++){const u=e/4;b.beginPath();b.moveTo(X,Y-h+h*u*.72);b.lineTo(X+(5+e*4)*h/60,Y-h+h*(u*.72+.34));b.lineTo(X-(5+e*4)*h/60,Y-h+h*(u*.72+.34));b.fill()}b.fillStyle=c[0];b.fillRect(X-1.6,Y-6,3.2,14)}});return cc};
    const gLog=(g,X,Y,r,a=1,sh=1)=>{const w=Math.round(g.w),h=Math.round(g.h),c=String(g.c||'#8a5a2b');const p=bake('lg'+w+'_'+h+c+(g.birch?1:0),w+8,h+8,w/2+4,h/2+4,b=>{const q=GFX.seeded(w*7+h);b.beginPath();b.roundRect(-w/2,-h/2,w,h,Math.min(5,h/3));b.fillStyle=c;b.fill();b.save();b.clip();b.fillStyle=GP.gr(b,0,-h/2,0,h/2,'#ffffff70','#ffffff18','#00000000','#00000070');b.fillRect(-w/2,-h/2,w,h);
      if(g.birch){b.fillStyle='#2b2520';for(let i=0;i<8;i++)b.fillRect(-w/2+4+q()*w*.85,-h/2+1+q()*(h-4),3+q()*6,1.6)}else{for(let i=0;i<h*.9;i++){const y=-h/2+1.5+q()*(h-3),x0=-w/2+q()*w*.6,l=6+q()*w*.4;b.strokeStyle=q()<.6?'#2a160866':'#ffdca044';b.lineWidth=.7+q()*.8;b.beginPath();b.moveTo(x0,y);b.quadraticCurveTo(x0+l/2,y+(q()-.5)*2.4,x0+l,y);b.stroke()}const kx=-w/2+w*(.25+q()*.35);b.strokeStyle='#2a160899';b.lineWidth=1;b.beginPath();b.ellipse(kx,0,3.4,2.1,0,0,7);b.stroke();b.fillStyle='#2a1608aa';b.beginPath();b.ellipse(kx,0,1.5,.9,0,0,7);b.fill();b.fillStyle='#6fbf3acc';for(let i=0;i<3;i++){b.beginPath();b.ellipse(-w/2+q()*w*.8,-h/2+.6,3+q()*4,1.7,0,0,7);b.fill()}}b.restore();b.strokeStyle='#2e1a0a';b.lineWidth=1.8;b.beginPath();b.roundRect(-w/2,-h/2,w,h,Math.min(5,h/3));b.stroke();
      const ex=Math.min(5,w/6);b.fillStyle=GP.rg(b,w/2-3,0,h/2,'#ffe2ae','#e0ab68','#b97c40');b.strokeStyle='#3e2410';b.lineWidth=1.4;b.beginPath();b.ellipse(w/2-3,0,ex,h/2-1.2,0,0,7);b.fill();b.stroke();b.strokeStyle='#9a6230';b.lineWidth=.9;for(const u of[.66,.36]){b.beginPath();b.ellipse(w/2-3,0,ex*u,(h/2-1.2)*u,0,0,7);b.stroke()}});
     if(sh)SG.put(p,X+2.5,Y+3.5,1,1,r,.32*a,0,0,0x000000);SG.put(p,X,Y,1,1,r,a,.7)};
    let gPt=0;const gHit=new WeakSet();
    const gDraw=()=>SG.run(AW,AH,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();Q.ui();
     Q.back('sky',SUN?{uA:[.36,.30,.62,.85],uB:[1,.70,.46,.78],uC:[.865,.17,1,0]}:{uA:[.035,.03,.15,1],uB:[.27,.18,.50,1],uC:[.865,.17,1,.9]},.5,4);
     Q.world(S,OX,OY);const x0=-60;{const t2=Q.big('bk',S.toFixed(2)+W,gBack);Q.picture(t2,x0,0,W+120,H,.25)}
     Q.grad(-60,GROUND-120,W+120,150,SUN?0xffd0a0:0x8a6ad0,SUN?0xffd0a0:0x8a6ad0,.10,1);
     for(const L of lanes){const lx=L.i*CW,cx=lx+CW/2,mine=!L.i,col=GFX.hex(L.col);
      if(mine)Q.grad(lx,0,CW,H,0xffffff,col,.10,1);
      /* pit, bank and the stone pillar with the platform */
      Q.put(bake('gd'+(SUN?1:0),CW+2,44,0,6,b=>{const q=GFX.seeded(4);b.fillStyle=GP.gr(b,0,0,0,H-GROUND,SUN?'#5a2a2a':'#1b1440','#05030f');b.fillRect(0,0,CW+2,H-GROUND+4);b.fillStyle='#ffffff0a';for(let i=0;i<9;i++){b.beginPath();b.ellipse(60+q()*(CW-60),14+q()*18,18+q()*20,3,0,0,7);b.fill()}b.fillStyle=GP.gr(b,0,0,0,34,'#7a5230','#3a2414');b.beginPath();b.moveTo(0,0);b.lineTo(44,0);b.quadraticCurveTo(48,16,38,38);b.lineTo(0,38);b.fill();for(let i=0;i<6;i++){b.fillStyle='#ffffff22';b.beginPath();b.ellipse(5+q()*32,12+q()*20,3.5,2.2,0,0,7);b.fill()}b.fillStyle=SUN?'#8f9a34':'#4a8a3a';b.beginPath();b.roundRect(-4,-1,50,8,4);b.fill();GP.grass(b,0,44,2,SUN?['#a9b84a','#c9b83a','#8f9a34']:['#5fae46','#7ccc58','#3f8a38'],q,.62)}),lx,GROUND,1,1,0,1,.8);
      Q.put(bake('pf',PW+20,50,PW/2+10,4,b=>{b.fillStyle=GP.gr(b,-PW/2+8,0,PW/2-8,0,'#9a98ac','#6b6a78','#3f3e50');b.fillRect(-PW/2+8,8,PW-16,40);b.strokeStyle='#2c2b3a';b.lineWidth=1.2;for(let y=17;y<46;y+=9){b.beginPath();b.moveTo(-PW/2+8,y);b.lineTo(PW/2-8,y);b.moveTo((y/9|0)%2?-8:8,y);b.lineTo((y/9|0)%2?-8:8,y+9);b.stroke()}b.fillStyle=GP.gr(b,0,0,0,11,'#c99a62','#8d6a42','#5e4226');b.strokeStyle='#3a2410';b.lineWidth=1.8;b.beginPath();b.roundRect(-PW/2,0,PW,11,2.5);b.fill();b.stroke();b.strokeStyle='#3a241066';b.lineWidth=1;for(let X=-PW/2+12;X<PW/2-4;X+=12){b.beginPath();b.moveTo(X,1);b.lineTo(X,10);b.stroke()}}),cx,GROUND,1,1,0,1,.8);
      /* goal line = a beam of light */
      const gy=GROUND-GOAL,hold=!ended&&L.hold>0,pu=.5+.5*Math.sin(TT*(hold?12:3));Q.spr('beam',cx,gy,CW-14,hold?20:11,0,0xffd23f,.45+.3*pu,1);for(let X=lx+10+((TT*14)%12);X<lx+CW-12;X+=12)Q.line(X,gy,Math.min(X+6,lx+CW-8),gy,2.2,0xffe27a,.95);if(hold){Q.light(cx,gy,130,0xffd23f,.5+.3*pu);Q.spr('glow',cx,gy,CW*.9,120,0,0xffd23f,.25+.12*pu,1)}
      /* logs */
      if(L.gv){for(const q of L.gv.s||[])gLog({w:q[3],h:q[4],c:q[5],birch:q[6]},lx+q[0]+DX,q[1],q[2]);if(L.gv.c&&!ended){gLog({w:L.gv.c[2],h:L.gv.c[3],c:L.gv.c[4]},lx+L.gv.c[0]+DX,L.gv.c[1],0)}}
      else for(const b of L.stack){gLog(b.g,b.position.x,b.position.y,b.angle);if(b!==L.drop&&!gHit.has(b)){gHit.add(b);if(!CLF){const by=b.bounds.max.y;Q.puffs(b.position.x,by,mine?6:3,SUN?0xffd8b0:0xcfc4e8,10,{lit:.6,a:.5});for(let k=0;k<(mine?8:3);k++)Q.add({k:'chunk',x:b.position.x+Q.rn(-b.g.w/2,b.g.w/2),y:by,vx:Q.rn(-90,90),vy:Q.rn(-130,-30),g:520,s:Q.rn(2.5,5),d:.6,c:0xc98a4a,r:Math.random()*6,vr:Q.rn(-8,8)})}}}
      if(L.drop&&!CLF&&mine){const b=L.drop;if(b.velocity.y>1.5)for(const s of[-1,1])Q.line(b.position.x+s*b.g.w*.4,b.position.y-10,b.position.x+s*b.g.w*.4,b.position.y-44,3,0xffffff,.28,1)}
      if(L.cur&&!L.gv){const u=L.cur,X=lx+u.x;if(u.x>-u.w/2+4){if(mine){Q.spr('glow',X,u.y,u.w*1.9,64,0,0xffe27a,.32,1);Q.grad(X-u.w/2,u.y+u.h/2,u.w,GROUND-u.y,0xfff0c0,0x000000,.10,1)}
        /* a small cloud-white hoist holds the log until it is let go */
        Q.line(X-u.w*.28,u.y-u.h/2,X,u.y-u.h/2-14,1.6,0xe8dcc0,.9);Q.line(X+u.w*.28,u.y-u.h/2,X,u.y-u.h/2-14,1.6,0xe8dcc0,.9);Q.spr('disc',X,u.y-u.h/2-15,6,6,0,0xffd23f,1);gLog(u,X,u.y,0)}}
      for(const d of L.debris)gLog(d,lx+d.x,d.y,d.r,Math.min(1,d.life*1.5),0);
      /* the real monkey */
      const hh=hOf(L),tl=topLog(L),topY=GROUND-hh,topX=tl?Math.max(10,Math.min(CW-10,tl.x)):26,k=ended?climb:0,X=lx+26+(topX-26)*(k>.5?(k-.5)*2:0),Y=GROUND-(GROUND-topY)*Math.min(1,k*2),mv=ended&&k<1;
      Q.spr('glow',X,Y-24,74,80,0,col,.32,1);Q.light(X,Y-20,60,0xfff0d0,.18);if(L.flag&&ended){const fx=X+15,wv=Math.sin(TT*6);Q.line(fx,Y-8,fx,Y-68,2.6,0xe8e8f0,1);for(let j=0;j<5;j++){const a=j/5,b=(j+1)/5,ya=Math.sin(TT*7-j)*1.8*a,yb=Math.sin(TT*7-j-1)*1.8*b;Q.quad(Q.C.px,fx,Y-68+ya,fx,Y-68+ya,fx,Y-68,fx,Y-68,col,0);Q.quad(Q.C.px,fx+a*24,Y-68+ya+a*8,fx+b*24,Y-68+yb+b*8,fx+b*24,Y-52+yb-b*8,fx+a*24,Y-52+ya-a*8,col,1)}Q.spr('disc',fx,Y-69,5,5,0,0xffd23f,1)}
      GFX.mon(Q,{i:L.i,eq:L.eq,x:X,y:Y,K:.41,yaw:mv?90:45,w:mv?(TT*7%1<.5?24:-24):0,rot:mv&&k<.5?Math.sin(TT*18)*.12:0,dn:!L.i,H:50});
      if(ended&&winner===L.i&&!CLF&&Math.random()<dt*14)Q.add({k:'star',x:X+Q.rn(-24,24),y:Y-Q.rn(0,60),vx:0,vy:-20,s:5,d:.6,c:0xffe27a,a:.9,add:1,spark:0});
      if(L.i)Q.grad(lx-1,0,2,H,0xffffff,0x9a8ad0,.35)}
     Q.parts();
     if(!CLF){gPt-=dt;if(gPt<0){gPt=.5;Q.add({k:'glow',x:Math.random()*W,y:Q.rn(GROUND-160,GROUND),vx:Q.rn(-10,10),vy:Q.rn(-14,-2),s:7,s1:5,d:3.5,c:SUN?0xffd890:0xd8ff8a,a:.8,add:1,fade:1})}}
     const mc=GFX.hex(lanes[0].col);Q.grad(0,0,CW,4,mc,mc);Q.grad(0,H-4,CW,4,mc,mc);Q.grad(0,0,4,H,mc,mc);Q.grad(CW-4,0,4,H,mc,mc);Q.texts()});
    const frame=now=>{if(!c.alive()){removeEventListener('keydown',kd);if(SG)SG.free();return}const dt=Math.min(.034,(now-last)/1000);last=now;if(A.clientWidth!==AW||A.clientHeight!==AH)fit();
     if(c.tut&&!c.tutB){c.tutB=1;c.tut.ev('begin',{mine:W2(CW/2,GROUND-90)})}
     t+=dt;const CL=c.clk(dt);if(!ended)for(const L of lanes)L.gv=gL(L);if(!ended){/* user 2026-12-25: the same small steps at 30 and 60 frames a second, or towers slide apart on phones */{const K=Math.max(1,Math.min(10,Math.round(dt*240)));for(let k=0;k<K;k++)MT.Engine.update(eng,dt*1000/K)}
      for(const L of lanes){L.stack=L.stack.filter(b=>{if(b.position.y>H+80){MT.Composite.remove(eng.world,b);if(L.drop===b){L.drop=null;L.wait=.5}if(!L.i&&!ended){SFX.boom&&SFX.boom()}return false}return true});
       /* goal: the tower has to stay above the line 3 s */
       if(hOf(L)>=GOAL-.01&&!(c.room&&L.i&&(L.i<=c.room.n||!c.room.host))){L.hold+=dt;if(L.hold>=3){finish(L.i);break}}else L.hold=0}}
     if(!ended)c.left(LIMIT-CL);
     if(!ended&&CL>=LIMIT){
      // time is up (sun, user): ranked by height; the highest monkey(s) hold the flag
      finish(-1)}
     if(c.room&&!ended){const L=lanes[0],tl=topLog(L);c.room.pos({h:hOf(L),tx:tl?tl.x-DX:null,s:L.stack.slice(-40).map(b=>[Math.round(b.position.x-L.i*CW-DX),Math.round(b.position.y),Math.round(b.angle*100)/100,b.g.w,b.g.h,b.g.c,b.g.birch?1:0]),c:L.cur?[Math.round(L.cur.x-DX),Math.round(L.cur.y),L.cur.w,L.cur.h,L.cur.c]:0})}
     for(const L of lanes){
      if(!ended&&!L.gv){if(L.drop){const b=L.drop;if((t-b.t0>.3&&rest(b))||t-b.t0>2.5)landed(L)}else if(!L.cur){L.wait-=dt;if(L.wait<=0)spawn(L)}else{const b=L.cur,XMIN=b.w/2+2,XMAX=CW-b.w/2-2;b.x+=b.v*b.dir*dt;if(b.x>=XMIN)b.in=true; // user: slides in from the left, then back and forth edge to edge until the tap
        if(b.x>XMAX){b.x=XMAX;b.dir=-1}if(b.in&&b.x<XMIN){b.x=XMIN;b.dir=1}
        if(L.i){L.react-=dt;if(L.react<=0&&b.in&&Math.abs(b.x-L.aim)<b.v*dt*1.2)drop(L)}else if(c.tut&&b.in){const tl=topLog(L);c.tut.ev('slide',{x:b.x,aim:tl?tl.x:CW/2,n:L.stack.length,pt:W2(b.x,b.y)})}}
}
      for(const d of L.debris){d.vy+=G*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.r+=d.vr*dt;if(d.y>GROUND-d.h/2){d.y=GROUND-d.h/2;d.vy=0;d.vx*=.85;d.vr*=.7}d.life-=dt}
      L.debris=L.debris.filter(d=>d.life>0)}
     if(ended)climb=Math.min(1,climb+dt/1.6);
     if(!ended)c.info(SUN?`גובה: ${score(lanes[0]).toFixed(1)}/8.5 · ${Math.max(0,Math.ceil(LIMIT-t))} שניות`:`הגובה שלך: ${score(lanes[0]).toFixed(1)}/5.5${lanes[0].hold>0?` · מחזיקים! ${Math.ceil(3-lanes[0].hold)}`:''}`);
     x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,AW,AH);x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY);
     const OLD=!(SG&&SG.ok&&gDraw());if(OLD){
     const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#141040');sky.addColorStop(1,'#3a2a6a');x.fillStyle=sky;x.fillRect(0,0,W,H);
     x.fillStyle='#fff';for(const s of stars){x.globalAlpha=.35+.35*Math.sin(t*2+s.x);x.fillRect(s.x,s.y,s.s,s.s)}x.globalAlpha=1;
     {const mg=x.createRadialGradient(830,90,10,830,90,90);mg.addColorStop(0,'rgba(255,250,220,.5)');mg.addColorStop(1,'rgba(255,250,220,0)');x.fillStyle=mg;x.fillRect(740,0,180,180);x.fillStyle='#fff7d6';x.beginPath();x.arc(830,90,26,0,7);x.fill();x.fillStyle='#e8dfbf';x.beginPath();x.arc(822,84,5,0,7);x.arc(838,98,4,0,7);x.fill()}
     x.fillStyle='#1f1a4a';x.beginPath();x.moveTo(0,GROUND);for(let tx=0;tx<=W;tx+=40)x.lineTo(tx+20,GROUND-40-((tx*7)%30));x.lineTo(W,GROUND);x.fill()}
     for(const L of lanes){x.save();x.translate(L.i*CW,0);x.beginPath();x.rect(0,0,CW,H);x.clip();
      if(OLD){if(!L.i){x.fillStyle='#ffffff10';x.fillRect(0,0,CW,H)}
      x.setLineDash([6,6]);x.strokeStyle='#ffd23f88';x.lineWidth=2;x.beginPath();x.moveTo(8,GROUND-GOAL);x.lineTo(CW-8,GROUND-GOAL);x.stroke();x.setLineDash([]);
      {const pg=x.createLinearGradient(0,GROUND,0,H);pg.addColorStop(0,'#1a1238');pg.addColorStop(1,'#05030f');x.fillStyle=pg;x.fillRect(0,GROUND,CW,H-GROUND);x.fillStyle='#5b8a3a';x.fillRect(0,GROUND,44,H-GROUND);x.fillStyle='#4a7230';x.fillRect(0,GROUND,44,5);const px=CW/2-PW/2;x.fillStyle='#6b6a78';x.fillRect(px+8,GROUND+8,PW-16,H-GROUND);x.fillStyle='#55546a';x.fillRect(px+8,GROUND+8,5,H-GROUND);x.fillStyle='#8d6a42';x.strokeStyle='#4a3018';x.lineWidth=2;x.fillRect(px,GROUND,PW,10);x.strokeRect(px,GROUND,PW,10);x.fillStyle='#a8845a';x.fillRect(px+2,GROUND+2,PW-4,2)}}
      const hh=hOf(L);
      // height meter (sun, user): ruler on the right edge of every lane, one mark per normal log, a marker at the current height
      if(SUN){const rx=CW-12;x.strokeStyle='#ffffff55';x.lineWidth=2;x.beginPath();x.moveTo(rx,GROUND);x.lineTo(rx,GROUND-GOAL);x.stroke();x.font='700 9px GalG,GalSans,sans-serif';x.textAlign='right';x.fillStyle='#ffffff88';
       for(let m=0;m<=8;m++){const yy=GROUND-m*LH;x.fillRect(rx-(m%5?4:8),yy-1,m%5?4:8,2);if(m%5===0&&m)x.fillText(m,rx-10,yy+3)}
       x.fillStyle=L.col;x.beginPath();x.moveTo(rx+1,GROUND-hh);x.lineTo(rx+9,GROUND-hh-5);x.lineTo(rx+9,GROUND-hh+5);x.fill()}
      if(OLD){if(L.gv){for(const q of L.gv.s||[])log({w:q[3],h:q[4],c:q[5],birch:q[6]},q[0]+DX,q[1],q[2]);if(L.gv.c&&!ended)log({w:L.gv.c[2],h:L.gv.c[3],c:L.gv.c[4]},L.gv.c[0]+DX,L.gv.c[1])}else for(const b of L.stack)log(b.g,b.position.x-L.i*CW,b.position.y,b.angle)}
      if(!ended&&L.hold>0){x.font='900 34px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#ffd23f';x.strokeStyle='#0b0826';x.lineWidth=6;const tx=String(Math.ceil(3-L.hold));x.strokeText(tx,CW/2,GROUND-GOAL-14);x.fillText(tx,CW/2,GROUND-GOAL-14)}
      if(OLD){for(const d of L.debris){x.globalAlpha=Math.min(1,d.life*1.5);log(d,d.x,d.y,d.r);x.globalAlpha=1}
      if(L.cur&&!L.gv)log(L.cur,L.cur.x,L.cur.y)}
      // monkey at the foot; at the end it climbs its own tree
      const n=score(L),tl=topLog(L),topY=GROUND-hh,topX=tl?Math.max(10,Math.min(CW-10,tl.x)):26,k=ended?climb:0,mx=26+(topX-26)*(k>.5?(k-.5)*2:0),my=GROUND-(GROUND-topY)*Math.min(1,k*2);
      if(OLD)monkey(L,mx,my,ended&&k<1);{const[ax,ay]=FX.cv(cv,(( L.i*CW+mx)*S+OX)*dpr,((my-46)*S+OY)*dpr);EMP[L.i]={x:ax,y:ay,t:performance.now()}}
      const sc=SUN?`${score(L).toFixed(1)}/8.5`:`${n.toFixed(1)}/5.5`;
      x.font='700 17px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle=L.col;x.strokeStyle='#0b0826';x.lineWidth=4;x.strokeText(L.nm,CW/2,24);x.fillText(L.nm,CW/2,24);
      x.font='700 15px GalG,GalSans,sans-serif';x.fillStyle='#fff';x.strokeText(sc,CW/2,44);x.fillText(sc,CW/2,44);
      if(ended&&winner===L.i){x.font='30px sans-serif';x.fillText('🏆',CW/2,GROUND-GOAL-40)}
      x.restore();if(OLD&&L.i){x.fillStyle='#ffffff40';x.fillRect(L.i*CW-1,0,2,H)}}
     if(OLD){x.strokeStyle=lanes[0].col;x.lineWidth=4;x.strokeRect(2,2,CW-4,H-4)}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
