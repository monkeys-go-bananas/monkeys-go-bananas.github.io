/* mini-game "tower": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {FX,STG,shuffle,PLAYERS,toLocal,rnd}=__K;
window.__GP['tower']=function(c){const VW=c.view||null,mheadSide=c.KX?c.KX.mheadSide:window.mheadSide,SFX=(c.KX||window.__KX).SFX;
    const Mt=window.Matter;
    if(!Mt){c.arena.innerHTML='<div class="center">המשחקון לא נטען. בדקו את החיבור לאינטרנט.</div>';c.after(2500,()=>c.done({st:0,n:3,fallen:0,total:15,stones:3}));return}
   function buildTower(Mt,LW,LH,kind,sun){
    const {Bodies,Composite,Engine}=Mt;
    const engine=Engine.create({enableSleeping:true,positionIterations:12,velocityIterations:10});
    const GY=LH-24,PX=LW-(sun?95:85),PW=sun?176:140,PH=36,PT=GY-PH;
    const statics=[Bodies.rectangle(LW/2,GY+30,LW*3,60,{isStatic:true,label:'ground',friction:.9}),
     Bodies.rectangle(PX,GY-PH/2,PW,PH,{isStatic:true,label:'plat',friction:.9})];
    const bricks=[],gaps=[],opt={friction:.8,frictionStatic:1.2,restitution:0,density:sun?.003:.0022};
    const add=(cx,cy,w,h,kind)=>{const b=Bodies.rectangle(cx,cy,w,h,opt);b.kind=kind;bricks.push(b)};
    const UW=18,UH=52,PL=14;   // upright brick and plank sizes
    let y=PT;
    const up=(xs)=>{for(const dx of xs)add(PX+dx,y-UH/2,UW,UH,'up');for(let i=0;i+1<xs.length;i++)if(xs[i+1]-xs[i]>=44)gaps.push({x:PX+(xs[i]+xs[i+1])/2,y:y-11});y-=UH};
    const plank=(dx,w)=>{add(PX+dx,y-PL/2,w,PL,'plank');y-=PL};
    const L=[
     ()=>{for(let i=0;i<3;i++){up([-44,0,44]);plank(0,118)}up([-22,22]);plank(0,70)},              // columns and floors
     ()=>{up([-50,-17,17,50]);plank(-33,62);y+=PL;plank(33,62);up([-33,0,33]);plank(0,96);up([-20,20]);plank(0,60);up([0]);}, // pyramid
     ()=>{for(let i=0;i<4;i++){up([-20,20]);plank(0,66)}up([0])},                                 // tall thin tower
     ()=>{const yy=y;for(const side of[-38,38]){y=yy;for(let i=0;i<3;i++){up([side-16,side+16]);plank(side,54)}}plank(0,130);up([-30,30]);plank(0,90)} // twin towers with a bridge
    ];
    // sun version (user): bigger, heavier towers with 2 bombs hidden between the columns
    const SL=[
     ()=>{for(let i=0;i<4;i++){up([-66,-22,22,66]);plank(0,156)}up([-22,22]);plank(0,68)},                     // wide block of floors
     ()=>{for(let i=0;i<2;i++){up([-66,-22,22,66]);plank(0,156)}for(let i=0;i<2;i++){up([-44,0,44]);plank(0,112)}up([-22,22]);plank(0,68);up([0])}, // stepped pyramid
     ()=>{const yy=y;for(const side of[-50,50]){y=yy;for(let i=0;i<3;i++){up([side-22,side+22]);plank(side,64)}}plank(0,166);up([-44,0,44]);plank(0,112);up([-22,22]);plank(0,68)} // twin towers
    ];
    const LS=sun?SL:L,k=kind==null?Math.floor(Math.random()*LS.length):kind;LS[k]();
    for(const b of bricks)b.home={x:b.position.x,y:b.position.y};
    // ice bricks (user): the uprights that carry the tower (middle of the ground floor, sometimes one more above) are ice; a hard direct hit shatters them
    if(sun){const ups=bricks.filter(b=>b.kind==='up'),floor=(n)=>ups.filter(b=>Math.abs(b.position.y-(PT-UH/2-n*(UH+PL)))<3).sort((a,b)=>Math.abs(a.position.x-PX)-Math.abs(b.position.x-PX));
     floor(0).filter(b=>b.position.x<PX).forEach(b=>b.ice=true);if(Math.random()<.5){const f=floor(1).filter(b=>b.position.x<PX);if(f.length)f[Math.floor(Math.random()*f.length)].ice=true}}
    /* user 2026-12-10 (sun): materials: wood (planks + plain uprights), stone (heavy, hard to move), glass (breaks easily) */
    if(sun)for(const b of bricks){if(b.ice||b.kind!=='up')continue;const r=Math.random();if(r<.25){b.stone=true;Mt.Body.setDensity(b,opt.density*2.6)}else if(r<.5){b.glass=true;Mt.Body.setDensity(b,opt.density*.7)}}
    const bombs=[];if(sun){const g=gaps.filter(q=>q.y<PT-UH).sort(()=>Math.random()-.5),pick=[];for(const q of g){if(pick.length>=2)break;if(pick.every(o=>Math.abs(o.y-q.y)>30||Math.abs(o.x-q.x)>60))pick.push(q)}
     for(const q of pick){const b=Bodies.circle(q.x,q.y,10,{density:.002,friction:.9,frictionStatic:1.5,restitution:0,label:'bomb'});bombs.push(b)}}
    Composite.add(engine.world,[...statics,...bricks,...bombs]);
    return{engine,bricks,bombs,GY,PT,PX,PW,kind:k};
   }
    c.arena.style.background='linear-gradient(#8fd3ff,#d8f3ff)';
    c.arena.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=c.arena.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1),AW=c.arena.clientWidth,AH=c.arena.clientHeight;
    const WIDE=AW>AH*1.1,LW=WIDE?900:600,LH=Math.max(420,Math.min(760,LW*AH/AW)),S=Math.min(AW/LW,AH/LH),OX=(AW-LW*S)/2,OY=AH-LH*S;
    cv.width=Math.round(AW*dpr);cv.height=Math.round(AH*dpr);
    const SUN=!!c.sun,NST=SUN?5:3,NEED=.8,ORD=(SUN?[0,1,2,...shuffle([0,1,2]).slice(0,2)]:shuffle([0,1,2,3]).slice(0,NST));let stage=0,totThrown=0;
    let W=buildTower(Mt,LW,LH,ORD[0],SUN);const {Bodies,Body,Composite,Engine,Sleeping,Events}=Mt;this.total=W.bricks.length;
    const AX=70,AY=W.GY-78,MAXP=85,K=WIDE?.205:.17,STONES=3,G=.2778;
    const mk=(cx,cy,r,a=0)=>mheadSide(x,cx,cy,r,(VW?VW.col:PLAYERS[0]&&PLAYERS[0].color),undefined,a);
    /* user 2026-12-10: each ammo is its own monkey: heavy = bigger stone monkey, bomb = monkey made of a bomb (fuse + spark), split = fragile cracked monkey (looks mine) */
    const mkT=(g,cx,cy,r,ty,a=0)=>{const col=(VW?VW.col:PLAYERS[0]&&PLAYERS[0].color),now=performance.now()/1000;
     /* user 2026-12-12: bomb and splitter must read clearly on every monkey kind: bomb = black bomb ball behind a dark monkey, metal cap, long lit fuse with sparks, red pulse; splitter = 3 small copies behind + cracks; both get a label (heavy too, my choice) */
     const tag=(t,bg)=>{g.save();g.font=`700 ${Math.max(8,r*.58)|0}px GalG,GalSans,sans-serif`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+r*.5,h=r*.8,ty2=cy+r*1.55;g.fillStyle=bg;g.strokeStyle='#fff';g.lineWidth=Math.max(1.2,r*.1);g.beginPath();g.roundRect(cx-w/2,ty2-h/2,w,h,h/2);g.fill();g.stroke();g.fillStyle='#fff';g.fillText(t,cx,ty2+.5);g.restore()};
     if(ty==='heavy'){mheadSide(g,cx,cy,r,'#7d8394',undefined,a);g.strokeStyle='#4a505e';g.lineWidth=r*.08;for(const[u,v,w]of[[-.5,-.3,.3],[.1,.45,.25],[-.2,.6,.18]]){g.beginPath();g.arc(cx+u*r,cy+v*r,w*r,0,7);g.stroke()}tag('כבד','#4a505e');return}
     if(ty==='bomb'){const pu=.5+.5*Math.sin(now*9);g.save();g.shadowColor='#ff3b1f';g.shadowBlur=r*(.6+.9*pu);g.fillStyle='#15161d';g.beginPath();g.arc(cx,cy,r*1.22,0,7);g.fill();g.restore();
      g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(cx-r*.55,cy-r*.6,r*.3,r*.18,-.7,0,7);g.fill();
      mheadSide(g,cx,cy,r*.92,'#3a3c4a',undefined,a);
      const ca=-Math.PI*.28,cxp=cx+Math.cos(ca)*r*1.12,cyp=cy+Math.sin(ca)*r*1.12;g.save();g.translate(cxp,cyp);g.rotate(ca+Math.PI/2);g.fillStyle='#9aa1b3';g.strokeStyle='#1d2340';g.lineWidth=Math.max(1,r*.08);g.beginPath();g.roundRect(-r*.32,-r*.3,r*.64,r*.42,r*.08);g.fill();g.stroke();g.restore();
      const f0x=cxp+Math.cos(ca)*r*.25,f0y=cyp+Math.sin(ca)*r*.25,f1x=f0x+r*.75,f1y=f0y-r*.9;g.strokeStyle='#c8a165';g.lineWidth=Math.max(1.5,r*.16);g.lineCap='round';g.beginPath();g.moveTo(f0x,f0y);g.bezierCurveTo(f0x+r*.1,f0y-r*.55,f1x-r*.45,f1y+r*.2,f1x,f1y);g.stroke();
      g.strokeStyle='#6b4a22';g.lineWidth=Math.max(1,r*.06);g.setLineDash([r*.14,r*.14]);g.beginPath();g.moveTo(f0x,f0y);g.bezierCurveTo(f0x+r*.1,f0y-r*.55,f1x-r*.45,f1y+r*.2,f1x,f1y);g.stroke();g.setLineDash([]);
      const fl=.75+.25*Math.sin(now*30);g.save();g.translate(f1x,f1y);g.fillStyle='#ffd23f';g.beginPath();for(let i=0;i<10;i++){const rr=(i%2?r*.18:r*.5)*fl,an=i*Math.PI/5+now*6;g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}g.closePath();g.fill();g.fillStyle='#ff5a1f';g.beginPath();g.arc(0,0,r*.17*fl,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.07,0,7);g.fill();
      for(let i=0;i<4;i++){const an=now*7+i*1.6,d=r*(.55+.25*((now*3+i)%1));g.fillStyle=i%2?'#ffd23f':'#ff8a1f';g.beginPath();g.arc(Math.cos(an)*d,Math.sin(an)*d,r*.06,0,7);g.fill()}g.restore();
      tag('פצצה','#d63a2a');return}
     if(ty==='split'){g.save();g.globalAlpha=.9;for(const[u,v]of[[-.8,-.6],[.8,-.6]])mheadSide(g,cx+u*r,cy+v*r,r*.5,col,undefined,a);g.restore()}
     mheadSide(g,cx,cy,r,col,undefined,a);
     if(ty==='split'){g.strokeStyle='#1d2340';g.lineWidth=Math.max(1,r*.09);g.lineJoin='round';for(const L of[[[-.1,-1],[.05,-.55],[-.15,-.25],[.1,.1],[-.05,.45]],[[.1,.1],[.5,.2],[.7,.05]],[[-.15,-.25],[-.6,-.3]]]){g.beginPath();g.moveTo(cx+L[0][0]*r,cy+L[0][1]*r);for(const q of L)g.lineTo(cx+q[0]*r,cy+q[1]*r);g.stroke()}g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();tag('מתפצל','#2f7de1')}};
    const W2=(wx,wy)=>FX.cv(cv,(wx*S+OX)*dpr,(wy*S+OY)*dpr);let trailT=0;
    let thrown=0,stone=null,pull=null,start=null,mode='aim',flyT=0,ended=false,last=performance.now(),acc=0;
    const fallen=()=>W.bricks.filter(b=>b.broken||Math.abs(b.position.y-b.home.y)>12||Math.abs(b.position.x-b.home.x)>20||Math.abs(b.angle)>.5).length;
    const need=()=>Math.ceil(W.bricks.length*NEED),status=()=>c.info(`מגדל ${stage+1}/${NST} · נפלו ${fallen()}/${need()} · קופים: ${STONES-thrown}`);
    const pt=e=>{const q=toLocal(cv,e);return{x:(q.x-OX)/S,y:(q.y-OY)/S}};
    /* user 2026-12-10 (sun) special monkeys, each once per tower: heavy (smashes through), split (tap in the air: 3 monkeys), bomb (tap in the air or on the first hit: explodes) */
    let pick='n',used={},minis=[],wind=0,wx=0,wy=0,wk=0,gusts=[],gT=0;
    /* user 2026-12-10 (sun): the 3 monkeys of each tower (heavy, bomb, split) wait under the slingshot; tap one and it jumps onto the slingshot. Each is used once per tower, in the player's order (replaces the button picker) */
    const SLOTS=['heavy','bomb','split'];let left=SUN?SLOTS.slice():[],jump=null;const slotXY=k=>{const i=SLOTS.indexOf(k),r=k==='heavy'?17:14;return[AX+34+i*50,W.GY-r,r]};const pickUI=()=>{};
    const windEl=document.createElement('div');windEl.className='twWind';c.arena.appendChild(windEl);
    /* user 2026-12-10: 12 s for each throw (clock shown); no throw in time = that monkey is lost, next turn. Both versions (my reading) */
    const TLIM=12;let tLeft=TLIM;const tEl=document.createElement('div');tEl.className='twTime';c.arena.appendChild(tEl);
    const timeUp=()=>{start=null;pull=null;thrown++;totThrown++;{const r=c.arena.getBoundingClientRect();FY.text(r.width/2,r.height*.4,'נגמר הזמן!',{c:'#ff6b6b',sz:30,d:1.2})}SFX.click&&SFX.click();
     if(thrown>=STONES){if(fallen()>=need())clearStage();else finish(false)}else{if(SUN){if(pick==='n'&&left.length)left.splice(Math.floor(Math.random()*left.length),1);pick='n';jump=null}newWind();status()}};
    /* wind (user): sun every throw a new wind, normal only on the last tower (strengths mine) */
    /* user 2026-12-10: wind blows one of 8 ways (diagonals, straight up, straight down too), strong. Strength in g: sun up to .42, normal (last tower) up to .26 (mine) */
    const newWind=()=>{tLeft=TLIM;const on=SUN||stage===NST-1;if(!on){wind=wx=wy=0;return}wk=Math.floor(Math.random()*8);const a=wk*Math.PI/4;wind=rnd(.35,1)*(SUN?.42:.26);wx=Math.cos(a)*wind;wy=Math.sin(a)*wind};
    const mkBoom=m=>{if(m.boomed)return;m.boomed=1;m.gone=1;Composite.remove(W.engine.world,m);explode({position:{x:m.position.x,y:m.position.y},gone:false})};
    const ability=()=>{if(!stone||stone.done)return;stone.done=1;
     if(stone.typ==='split'){const v=stone.velocity,sp=Math.hypot(v.x,v.y),a0=Math.atan2(v.y,v.x);for(const da of[-.28,.28]){const m=Bodies.circle(stone.position.x,stone.position.y,10,{density:.012,frictionAir:0,restitution:.2,friction:.5});m.isMk=1;m.typ='n';Body.setVelocity(m,{x:Math.cos(a0+da)*sp,y:Math.sin(a0+da)*sp});minis.push(m);Composite.add(W.engine.world,m)}
      const [fx,fy]=W2(stone.position.x,stone.position.y);FY.burst(fx,fy,{n:10,c:['#fff','#ffd23f'],sp:120,k:'star'});SFX.pop&&SFX.pop()}
     else if(stone.typ==='bomb')mkBoom(stone)};
    cv.onpointerdown=e=>{e.preventDefault();if(mode==='fly'&&stone&&!stone.done&&(stone.typ==='split'||stone.typ==='bomb')){ability();return}if(mode!=='aim')return;if(SUN&&(pick==='n'||jump)){if(jump)return;const q=pt(e);for(const k of left){const[hx,hy,hr]=slotXY(k);if(Math.hypot(q.x-hx,q.y-hy)<hr+14){left=left.filter(z=>z!==k);pick=k;jump={k,x0:hx,y0:hy,t:performance.now()};c.ev('jp',k);SFX.pop&&SFX.pop();break}}return}try{cv.setPointerCapture(e.pointerId)}catch(_){}start=pt(e);pull={x:0,y:0}};
    cv.onpointermove=e=>{if(!start)return;const p=pt(e);let dx=p.x-start.x,dy=p.y-start.y;const L=Math.hypot(dx,dy);if(L>MAXP){dx*=MAXP/L;dy*=MAXP/L}pull={x:Math.min(dx,10),y:dy}};
    cv.onpointerup=cv.onpointercancel=()=>{if(!start)return;start=null;const p=pull;pull=null;if(mode!=='aim'||!p||Math.hypot(p.x,p.y)<14)return;
     const ty=SUN?pick:'n';if(ty!=='n')used[ty]=1;stone=Bodies.circle(AX+p.x,AY+p.y,ty==='heavy'?15:12,{density:ty==='heavy'?.04:.012,frictionAir:0,restitution:ty==='heavy'?.05:.2,friction:.5});stone.isMk=1;stone.typ=ty;minis=[];Composite.add(W.engine.world,stone);pick='n';pickUI();
     Body.setVelocity(stone,{x:-p.x*K,y:-p.y*K});thrown++;totThrown++;mode='fly';flyT=0;status();{const [fx,fy]=W2(AX,AY);FY.ring(fx,fy,{r:36,c:'#fff'});FY.smoke(fx,fy,{n:4})}};
    // bombs: a monkey hit or a brick crashing on it sets it off; the blast throws nearby bricks aside (and can set off the other bomb)
    const booms=[];let armed=false,shake=0;
    // impacts (graphics upgrade): monkey hits throw dust and splinters and shake the screen; heavy brick crashes puff dust
    Events.on(W.engine,'collisionStart',ev=>{if(!armed)return;for(const pr of ev.pairs){const A=pr.bodyA,B=pr.bodyB,rel=Math.hypot(A.velocity.x-B.velocity.x,A.velocity.y-B.velocity.y),sp=pr.collision&&pr.collision.supports&&pr.collision.supports[0],px=sp?sp.x:(A.position.x+B.position.x)/2,py=sp?sp.y:(A.position.y+B.position.y)/2;
     if((A.isMk||B.isMk)&&rel>3){const [fx,fy]=W2(px,py);FY.burst(fx,fy,{n:Math.min(16,4+rel*1.2|0),c:['#c9532f','#e0663f','#9a6630','#fff'],k:'rect',sp:80+rel*18,s:3});FY.smoke(fx,fy,{n:3});FY.shake(Math.min(.7,rel/14))}
     else if(rel>4&&(A.label==='ground'||B.label==='ground')){const [fx,fy]=W2(px,py);FY.smoke(fx,fy,{n:3,c:'rgba(160,200,140,.45)'})}}});const BR=95,BP=6;
    const PR=SUN?{x:W.PX-W.PW/2-170,y:W.GY,hurt:false,t:0}:null;const prBox=()=>({min:{x:PR.x-13,y:PR.y-46},max:{x:PR.x+13,y:PR.y}});
    const hurtPr=()=>{if(!PR||PR.hurt||ended)return;PR.hurt=true;PR.t=0;SFX.screech&&SFX.screech();c.info('אוי! הנסיכה נפגעה')};
    const prCheck=()=>{if(VW||!PR||PR.hurt||!armed)return;const bx=prBox();for(const b of [...W.bricks.filter(q=>!q.broken),...(stone&&!stone.gone?[stone]:[]),...minis.filter(m=>!m.gone)]){if(!Mt.Bounds.overlaps(b.bounds,bx))continue;if(b.isMk?b.speed>2:b.speed>2.5){hurtPr();return}}};
    const drawPr=()=>{if(!PR)return;const T=performance.now()/1000;x.save();x.translate(PR.x,PR.y);if(PR.hurt)x.rotate(-Math.min(1,PR.t*4)*1.25);
     x.fillStyle='#ff7ac8';x.beginPath();x.moveTo(-13,0);x.lineTo(13,0);x.lineTo(4,-24);x.lineTo(-4,-24);x.closePath();x.fill();x.fillStyle='#ffd1ec';x.fillRect(-13,-3,26,3);
     x.strokeStyle='#7a4a24';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(-4,-20);x.lineTo(-11,-12);x.moveTo(4,-20);x.lineTo(11,-12);x.stroke();
     x.translate(0,-33);x.fillStyle='#7a4a24';x.beginPath();x.arc(-9,-1,3.8,0,7);x.arc(9,-1,3.8,0,7);x.arc(0,0,10,0,7);x.fill();x.fillStyle='#e8b98a';x.beginPath();x.moveTo(-7,-1);x.quadraticCurveTo(-3,-6,0,-2);x.quadraticCurveTo(3,-6,7,-1);x.quadraticCurveTo(8,8,0,8);x.quadraticCurveTo(-8,8,-7,-1);x.fill();
     x.strokeStyle='#1d2340';x.fillStyle='#1d2340';x.lineWidth=1.3;if(PR.hurt){x.beginPath();for(const ex of[-3,3]){x.moveTo(ex-1.6,-2.6);x.lineTo(ex+1.6,.2);x.moveTo(ex+1.6,-2.6);x.lineTo(ex-1.6,.2)}x.stroke();x.beginPath();x.arc(0,5,1.6,0,7);x.stroke()}
     else{x.beginPath();x.arc(-3,-1.2,1.4,0,7);x.arc(3,-1.2,1.4,0,7);x.fill();x.beginPath();x.moveTo(-5.5,-3);x.lineTo(-4.5,-4.4);x.moveTo(5.5,-3);x.lineTo(4.5,-4.4);x.stroke();x.beginPath();x.arc(0,3,2.6,.3,2.8);x.stroke();x.fillStyle='#ff9ab8';x.beginPath();x.arc(-5,3,1.6,0,7);x.arc(5,3,1.6,0,7);x.fill()}
     x.fillStyle='#ffd23f';x.beginPath();x.moveTo(-7,-8);x.lineTo(-7,-15);x.lineTo(-3.5,-11);x.lineTo(0,-17);x.lineTo(3.5,-11);x.lineTo(7,-15);x.lineTo(7,-8);x.closePath();x.fill();x.fillStyle='#ff3b8f';x.beginPath();x.arc(0,-11,1.5,0,7);x.fill();
     if(PR.hurt){x.fillStyle='#ffd23f';for(let k=0;k<3;k++){const a=T*4+k*2.1;const sx=Math.cos(a)*12,sy=-16+Math.sin(a)*4;x.save();x.translate(sx,sy);x.beginPath();for(let j=0;j<10;j++){const rr=j%2?1.5:3.6,aa=j*Math.PI/5;x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.fill();x.restore()}}
     else if(!ended&&T%3<.6){x.fillStyle='#fff';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.ellipse(-22,-22,13,8,0,0,7);x.fill();x.stroke();x.fillStyle='#ff3b8f';x.font='700 9px GalG,GalSans,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('הצילו!',-22,-22)}
     x.restore()};
    const explode=bm=>{if(bm.gone)return;bm.gone=true;Composite.remove(W.engine.world,bm);const ex=bm.position.x,ey=bm.position.y;booms.push({x:ex,y:ey,t:0});shake=.35;c.ev('ex',ex,ey-W.GY);SFX.boom();{const [fx,fy]=W2(ex,ey);FY.boom(fx,fy,{r:BR*S*1.3})}if(PR&&Math.hypot(PR.x-ex,PR.y-22-ey)<BR)hurtPr();
     for(const b of [...W.bricks.filter(q=>!q.broken),...(stone?[stone]:[])]){const dx=b.position.x-ex,dy=b.position.y-ey,d=Math.hypot(dx,dy)||1;if(d>BR)continue;const f=1-d/BR;Sleeping.set(b,false);
      Body.setVelocity(b,{x:b.velocity.x+dx/d*BP*f,y:b.velocity.y+dy/d*BP*f-2.5*f});Body.setAngularVelocity(b,(Math.random()-.5)*.4*f)}
     for(const o of W.bombs)if(!o.gone&&Math.hypot(o.position.x-ex,o.position.y-ey)<BR*.8)setTimeout(()=>explode(o),120)};
    const shards=[];const shatter=b=>{if(b.broken)return;b.broken=true;Composite.remove(W.engine.world,b);SFX.slice();SFX.click();{const [fx,fy]=W2(b.position.x,b.position.y);FY.burst(fx,fy,{n:16,c:['#d8f4ff','#ffffff','#8fcbea'],sp:200,k:'star',s:3.5});FY.ring(fx,fy,{r:40,c:'#bfe9ff'})}
     for(let i=0;i<10;i++)shards.push({x:b.position.x+(Math.random()-.5)*14,y:b.position.y+(Math.random()-.5)*40,vx:(Math.random()-.5)*5,vy:-Math.random()*4,a:Math.random()*6,t:0})};
    if(SUN)Events.on(W.engine,'collisionStart',ev=>{if(!armed)return;for(const pr of ev.pairs){const A=pr.bodyA,B=pr.bodyB;
     // ice: a direct (flat, fast) monkey hit breaks it, a slow lob does not; a heavy brick crashing in at speed also breaks it
     for(const[ic,o]of[[A,B],[B,A]])if(ic.glass&&!ic.broken&&Math.hypot(A.velocity.x-B.velocity.x,A.velocity.y-B.velocity.y)>(o.isMk?2.5:4))shatter(ic);
     for(const[ic,o]of[[A,B],[B,A]])if(ic.ice&&!ic.broken){if(o.isMk&&o.typ==='heavy'?Math.hypot(o.velocity.x,o.velocity.y)>4:o.isMk?Math.abs(o.velocity.x)>7:Math.hypot(A.velocity.x-B.velocity.x,A.velocity.y-B.velocity.y)>8.5)shatter(ic)}
     /* bomb monkey goes off on its first real hit */for(const m of [A,B])if(m.isMk&&m.typ==='bomb'&&!m.boomed&&flyT>.15&&Math.hypot(A.velocity.x-B.velocity.x,A.velocity.y-B.velocity.y)>2)mkBoom(m);
     const bm=A.label==='bomb'?A:B.label==='bomb'?B:null;if(!bm||bm.gone)continue;const o=bm===A?B:A;
     const rel=Math.hypot(A.velocity.x-B.velocity.x,A.velocity.y-B.velocity.y);if(o.isMk||rel>2.2)explode(bm)}});
    const finish=(won)=>{ended=true;const f=fallen();c.stop();if(won&&window.unlockAch)unlockAch(SUN?'tower_sun_all':'tower_all');if(won&&PR&&!PR.hurt&&window.unlockAch)unlockAch('tower_sun_princess');c.info(won?`כל ${NST} המגדלים נפלו! ${totThrown} קופים`:`מגדל ${stage+1}: נפלו ${f} מתוך ${W.bricks.length} לבנים`);
     c.after(1500,()=>c.done(won?{st:NST,n:NST,fallen:W.bricks.length,total:W.bricks.length,stones:totThrown}:{st:stage,n:NST,fallen:f,total:W.bricks.length,stones:totThrown}))};
    /* tower knocked down: celebrate, then the next tower (same world listeners: Matter keeps them on engine.events) */
    const clearStage=()=>{const f=fallen(),all=f>=W.bricks.length;{const [fx,fy]=W2(W.PX,W.PT-80);FY.confetti(fx,fy,{n:34});FY.text(fx,fy-20,stage+1>=NST?'כל המגדלים!':'המגדל נפל!',{c:'#ffd23f',sz:34,d:1.6})}SFX.monkey&&SFX.monkey();
     /* user 2026-12-10: every tower down with ONE monkey (normal 3, sun 5) */{const per=SUN?thrown:thrown-(W.t0||0);if(per!==1)W.no1=1;if(stage+1>=NST&&!W.no1&&!(W.no1p)&&window.unlockAch)unlockAch(c.sun?'tower_sun_one':'tower_one')}
     if(stage+1>=NST){finish(true);return}mode='wait';c.info(`המגדל נפל! עוד רגע מגדל ${stage+2}`);
     c.after(1600,()=>{if(stone){Composite.remove(W.engine.world,stone);stone=null}const ev=W.engine.events;armed=false;stage++;{const n1=W.no1||W.no1p;W=buildTower(Mt,LW,LH,ORD[stage],SUN);W.no1p=n1}W.engine.events=ev;
      if(PR){PR.x=W.PX-W.PW/2-170}booms.length=0;shards.length=0;for(let i=0;i<30;i++)Engine.update(W.engine,1000/60);armed=true;if(SUN){thrown=0;left=SLOTS.slice();jump=null}W.t0=thrown;mode='aim';used={};pick='n';pickUI();newWind();if(minis.length){minis=[]}status();if(thrown>=STONES)finish(false)})};
    const settle=()=>{const mv=m=>m&&!m.gone&&m.speed>.3&&m.position.x<LW+40&&m.position.y<LH+40,moving=W.bricks.some(b=>!b.broken&&!b.isSleeping&&b.speed>.25)||mv(stone)||minis.some(mv);
     if(flyT>1.2&&(!moving||flyT>6)){if(fallen()>=need())clearStage();else if(thrown>=STONES)finish(false);else{Composite.remove(W.engine.world,stone);for(const m of minis)Composite.remove(W.engine.world,m);minis=[];stone=null;mode='aim';newWind();status()}}};
    const rr=(b,col,dark,edge)=>{x.save();x.translate(b.position.x,b.position.y);x.rotate(b.angle);const w=b.bounds.max.x-b.bounds.min.x;
     const v=b.vertices,hw=Math.hypot(v[1].x-v[0].x,v[1].y-v[0].y)/2,hh=Math.hypot(v[2].x-v[1].x,v[2].y-v[1].y)/2;
     x.fillStyle=col;x.fillRect(-hw,-hh,hw*2,hh*2);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(-hw,-hh,hw*2,Math.min(4,hh));x.fillRect(-hw,-hh,Math.min(3,hw),hh*2);x.fillStyle=dark;x.fillRect(-hw,hh-4,hw*2,4);x.strokeStyle=edge||'#7a2e1e';x.lineWidth=1.5;x.strokeRect(-hw,-hh,hw*2,hh*2);if(b.ice){x.strokeStyle='#ffffffcc';x.lineWidth=2;x.beginPath();x.moveTo(-hw+4,-hh+5);x.lineTo(-hw+4,hh-10);x.moveTo(hw-5,-hh+8);x.lineTo(-hw+6,-hh+22);x.stroke()}x.restore()};
    const draw=()=>{x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,AW,AH);x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY);if(SG&&SG.ok&&gDraw()){gHud();return}
     x.fillStyle='#ffffffaa';for(const [cx,cy] of [[90,60],[260,100]]){x.beginPath();x.arc(cx,cy,18,0,7);x.arc(cx+22,cy-6,22,0,7);x.arc(cx+46,cy,16,0,7);x.fill()}
     {const sg=x.createRadialGradient(LW*.82,70,4,LW*.82,70,90);sg.addColorStop(0,'rgba(255,250,210,.95)');sg.addColorStop(.25,'rgba(255,240,170,.6)');sg.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=sg;x.fillRect(LW*.82-90,-20,180,180)}
     x.fillStyle='#8fd49a';x.beginPath();x.moveTo(-400,W.GY);for(let hx=-400;hx<=LW+400;hx+=60)x.quadraticCurveTo(hx+30,W.GY-40-((hx/60)%3)*14,hx+60,W.GY);x.fill();
     x.fillStyle='#4cc96b';x.fillRect(-400,W.GY,LW+800,LH);x.fillStyle='#3aa65a';x.fillRect(-400,W.GY+8,LW+800,LH);
     x.fillStyle='#8a8fa8';x.fillRect(W.PX-W.PW/2,W.PT,W.PW,W.GY-W.PT);x.fillStyle='#6f748c';x.fillRect(W.PX-W.PW/2,W.PT,W.PW,6);
     /* user 2026-12-10: a real flag on a pole + wind streaks; wind can blow any of 8 ways incl. diagonals, straight up or down (looks mine) */
     {const now=performance.now()/1000,dd=Math.min(.05,now-(gT||now));gT=now;const aw=Math.min(1,wind/(SUN?.42:.26)),ux=wind?wx/wind:0,uy=wind?wy/wind:0;
      if(aw>0&&Math.random()<dd*(12+26*aw))gusts.push({x:rnd(-40,LW+40)-ux*120,y:rnd(0,W.GY-20)-uy*120,l:rnd(30,70)*(.5+aw),o:rnd(.3,.6),ph:rnd(0,6),t:0});
      for(const g of gusts){const sp=520*(.4+aw)*dd;g.x+=ux*sp;g.y+=uy*sp;g.t+=dd}gusts=gusts.filter(g=>g.t<1.6&&g.x>-160&&g.x<LW+160&&g.y>-160&&g.y<W.GY+20);
      x.lineCap='round';for(const g of gusts){const fo=Math.min(1,g.t*3,(1.6-g.t)*2);x.strokeStyle=`rgba(255,255,255,${g.o*fo})`;x.lineWidth=2.4;const wv=4*Math.sin(now*4+g.ph);x.beginPath();x.moveTo(g.x,g.y);x.quadraticCurveTo(g.x-ux*g.l*.5-uy*wv,g.y-uy*g.l*.5+ux*wv,g.x-ux*g.l,g.y-uy*g.l);x.stroke()}
      const fx=AX+(W.PX-W.PW/2-AX)*.45,fy=W.GY,PH=130,tX=fx,tY=fy-PH;x.fillStyle='#0003';x.beginPath();x.ellipse(fx,fy+2,8,3,0,0,7);x.fill();
      x.strokeStyle='#6b4a2a';x.lineWidth=4;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx,tY);x.stroke();x.fillStyle='#ffd23f';x.beginPath();x.arc(fx,tY-3,4,0,7);x.fill();
      /* cloth direction: the wind direction, blended with hanging down when the wind is weak */
      let dx=ux*aw,dy=uy*aw+(1-aw)*1;{const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l}if(aw===0){dx=.25;dy=.97}
      const Lf=66,HH=30,fl=1.5+aw*5,N=10,nx=-dy,ny=dx,sd=(nx*0+ny*1)>=0?1:-1,A1=[],A2=[];
      for(let k=0;k<=N;k++){const u=k/N,wv=Math.sin(now*fl*2.4-u*5)*(3+aw*5)*u,px=tX+dx*Lf*u+nx*wv,py=tY+dy*Lf*u+ny*wv;A1.push([px,py]);A2.push([px+nx*HH*sd,py+ny*HH*sd])}
      x.fillStyle='#e53935';x.beginPath();x.moveTo(...A1[0]);for(const q of A1)x.lineTo(...q);for(let k=N;k>=0;k--)x.lineTo(...A2[k]);x.closePath();x.fill();
      x.fillStyle='#ffffff55';x.beginPath();for(let k=0;k<=N;k++){const q=A1[k],r=A2[k];x.lineTo(q[0]+(r[0]-q[0])*.33,q[1]+(r[1]-q[1])*.33)}for(let k=N;k>=0;k--){const q=A1[k],r=A2[k];x.lineTo(q[0]+(r[0]-q[0])*.5,q[1]+(r[1]-q[1])*.5)}x.closePath();x.fill();
      x.font='800 20px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=5;x.strokeStyle='#0008';const tx=aw>0?'רוח '+['→','↘','↓','↙','←','↖','↑','↗'][wk]+' '+'💨'.repeat(Math.max(1,Math.round(aw*3))):'אין רוח';x.direction='rtl';const ty2=wk===6&&aw>0?tY-Lf-22:tY-14;x.strokeText(tx,fx,ty2);x.fillStyle='#fff';x.fillText(tx,fx,ty2);x.direction='ltr'}
     W.bricks.forEach((b,i)=>b.broken?0:b.ice?rr(b,'#bfe9ffdd','#8fcbea','#4a90b8'):b.stone?rr(b,'#9aa0ad','#6f7686','#4a505e'):b.glass?rr(b,'#e6f8ffb0','#b9e3f5','#6aaed0'):b.kind==='plank'?rr(b,'#c98b4a','#9a6630'):rr(b,i%2?'#e0663f':'#c9532f','#a8432a'));
     for(const sh of shards){if(sh.t>1.2)continue;x.globalAlpha=Math.max(0,1-sh.t/1.2);x.fillStyle='#d8f4ff';x.save();x.translate(sh.x,sh.y);x.rotate(sh.a);x.beginPath();x.moveTo(-5,-3);x.lineTo(5,-1);x.lineTo(-1,5);x.closePath();x.fill();x.restore();x.globalAlpha=1}
     for(const bm of W.bombs||[]){if(bm.gone)continue;const bx=bm.position.x,by=bm.position.y,gl=.5+.5*Math.sin(performance.now()/120);
      x.fillStyle=`rgba(255,60,30,${.25+.25*gl})`;x.beginPath();x.arc(bx,by,15,0,7);x.fill();x.fillStyle='#23263a';x.beginPath();x.arc(bx,by,10,0,7);x.fill();
      x.fillStyle='#555b78';x.fillRect(bx-3.5,by-13,7,4);x.strokeStyle='#c9a46b';x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by-13);x.quadraticCurveTo(bx+2,by-19,bx+6,by-18);x.stroke();
      x.fillStyle=gl>.5?'#ffd23f':'#fff';x.beginPath();x.arc(bx+6,by-18,2.4,0,7);x.fill();x.fillStyle='#ff3b3b';x.beginPath();x.arc(bx-3.5,by,1.6,0,7);x.arc(bx+3.5,by,1.6,0,7);x.fill()}
     drawPr();
     for(const bo of booms){const k=bo.t/.6;if(k>=1)continue;x.globalAlpha=1-k;x.fillStyle='#ffd23f';x.beginPath();x.arc(bo.x,bo.y,20+k*BR,0,7);x.fill();x.fillStyle='#ff5a1f';x.beginPath();x.arc(bo.x,bo.y,12+k*BR*.7,0,7);x.fill();
      x.fillStyle='#fff';x.beginPath();x.arc(bo.x,bo.y,Math.max(0,18-k*40),0,7);x.fill();x.globalAlpha=1}
     // slingshot
     const p=pull||{x:0,y:0},sx=AX+p.x,sy=AY+p.y;x.lineCap='round';
     x.strokeStyle='#6b3f1f';x.lineWidth=9;x.beginPath();x.moveTo(AX,W.GY);x.lineTo(AX,AY+28);x.lineTo(AX-14,AY-4);x.moveTo(AX,AY+28);x.lineTo(AX+14,AY-4);x.stroke();
     if(mode==='aim'&&!ended){x.strokeStyle='#3a2414';x.lineWidth=4;x.beginPath();x.moveTo(AX-14,AY-4);x.lineTo(sx,sy);x.lineTo(AX+14,AY-4);x.stroke();
      if(SUN&&jump){const u=Math.min(1,(performance.now()-jump.t)/350),jx=jump.x0+(sx-jump.x0)*u,jy=jump.y0+(sy-jump.y0)*u-Math.sin(u*Math.PI)*40;mkT(x,jx,jy,jump.k==='heavy'?15:12,jump.k);if(u>=1)jump=null}
      else if(!SUN||pick!=='n')mkT(x,sx,sy,pick==='heavy'?15:12,SUN?pick:'n');
      else{x.font='800 18px GalG,GalSans,sans-serif';x.textAlign='center';x.direction='rtl';x.lineWidth=4;x.strokeStyle='#0008';const tt='בחרו קוף 👇',bob=Math.sin(performance.now()/180)*3;x.strokeText(tt,AX+72,W.GY-48+bob);x.fillStyle='#ffe066';x.fillText(tt,AX+72,W.GY-48+bob);x.direction='ltr'}
      if(pull&&Math.hypot(p.x,p.y)>=14){let px=sx,py=sy,vx=-p.x*K,vy=-p.y*K;x.fillStyle='#ffffffcc';for(let i=1;i<=12;i++){vy+=G;px+=vx;py+=vy;if(i%3===0){x.beginPath();x.arc(px,py,3-i/24,0,7);x.fill()}}}}
     for(const m of minis)if(!m.gone)mk(m.position.x,m.position.y,10,0);if(stone&&!stone.gone){mkT(x,stone.position.x,stone.position.y,stone.typ==='heavy'?15:12,stone.done?'n':stone.typ,Math.max(-.6,Math.min(.6,Math.atan2(stone.velocity.y,Math.max(1,Math.abs(stone.velocity.x)))*.6)));if(mode==='fly'&&stone.speed>4&&(trailT=(trailT+1)%3)===0){const [fx,fy]=W2(stone.position.x,stone.position.y);FY.smoke(fx,fy,{n:1,s:4,d:.4,c:'rgba(255,255,255,.5)'})}}
     if(SUN){for(const k of left){const[hx,hy,hr]=slotXY(k);mkT(x,hx,hy,hr,k)}}else for(let i=0;i<STONES-thrown-(mode==='aim'?1:0);i++)mk(AX+30+i*20,W.GY-9,8);};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); the short texts stay on the 2D canvas ---------- */
    const SKY=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
void main(){vec2 p=vT;vec3 c=mix(uA.rgb,uB.rgb,smoothstep(0.,.72,p.y));vec2 s=vec2(uC.x,uC.y);float ar=uR.z/uR.w,d=length((p-s)*vec2(ar,1.)),an=atan(p.y-s.y,(p.x-s.x)*ar);
float f=fb(vec2(p.x*ar*1.7+uTm*.012,p.y*3.4)+fb(p*vec2(ar,1.)*2.)*.5),cl=smoothstep(.5,.74,f)*(1.-smoothstep(.45,.75,p.y));
vec3 sc=mix(vec3(1.,.96,.8),vec3(1.,.62,.28),uC.z);
c+=sc*(exp(-d*6.)*.42+exp(-d*26.)*.8+.10*exp(-d*2.2)*smoothstep(.35,.8,n(vec2(an*5.,uTm*.12))));
vec3 cc=mix(vec3(1.),vec3(1.,.66,.5),uC.z)*(.86+.14*smoothstep(.55,.8,f));c=mix(c,cc,cl*.78);
c=mix(c,vec3(1.,.97,.86),smoothstep(.052,.046,d)*.95);o=vec4(min(c,1.),1.);}`;
    if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A:c.arena,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:SKY},amb:SUN?[.5,.455,.43]:[.5,.5,.5]});
    if(SG){FY.burst=(px,py,q={})=>{if(!SG.ok)return FX.burst(px,py,q);const ic=q.k==='star';SG.bk=ic?['star','px']:['plank','px','px'];SG.bc=ic?[0xd8f4ff,0xffffff,0x8fcbea]:[0xc9532f,0xe0663f,0xb07a44,0xf0c090];SG.fx.burst(px,py,q)}}
    const gScene=()=>{const D=Math.min(dpr,SG.D),cc=GFX.cvs(AW*D,AH*D),b=cc.getContext('2d'),q=GFX.seeded(911+stage),X0=-OX/S-10,X1=(AW-OX)/S+10,Y1=(AH-OY)/S+10,GY=W.GY;b.setTransform(D*S,0,0,D*S,D*OX,D*OY);
     const P=SUN?{far:['#a8607a','#c9807a'],mid:['#6d5a50','#8a7048'],near:['#4d7a3a','#6f9a40'],g:['#79a83e','#3d6a2c'],lf:['#2f5a30','#4a7a38','#7a9a44']}:{far:['#8fb8d8','#b5d6e2'],mid:['#5fae7c','#8fd08e'],near:['#3f9a55','#6cc068'],g:['#6cd05c','#2f8f45'],lf:['#1f7a3c','#35a04c','#6cc658']};
     const gr=(y0,y1,a)=>{const g=b.createLinearGradient(0,y0,0,y1);a.forEach((c2,i)=>g.addColorStop(i/(a.length-1),c2));return g};
     /* mountains, two rows of hills, palms */
     b.fillStyle=gr(GY-190,GY-20,P.far);b.beginPath();b.moveTo(X0,GY);for(let X=X0;X<=X1+60;X+=60){b.lineTo(X,GY-90-q()*70);b.lineTo(X+30,GY-60-q()*30)}b.lineTo(X1+60,GY);b.fill();
     const hill=(h,st,a,ph)=>{b.fillStyle=gr(GY-h*1.5,GY,a);b.beginPath();b.moveTo(X0,GY+2);for(let X=X0;X<=X1;X+=8)b.lineTo(X,GY-h-Math.sin(X/st+ph)*h*.32-Math.sin(X/st*2.3+ph*2)*h*.14);b.lineTo(X1,GY+2);b.fill()};
     hill(74,120,P.mid,1);for(let k=0;k<34;k++){const X=X0+q()*(X1-X0),r=7+q()*9,Y=GY-72-Math.sin(X/120+1)*24-Math.sin(X/120*2.3+2)*10+r*.4;b.fillStyle=P.mid[0];b.beginPath();b.arc(X,Y,r,0,7);b.arc(X+r*.8,Y+r*.35,r*.7,0,7);b.arc(X-r*.8,Y+r*.35,r*.7,0,7);b.fill();b.fillStyle='#ffffff22';b.beginPath();b.arc(X-r*.25,Y-r*.3,r*.5,0,7);b.fill()}
     hill(36,78,P.near,3);
     const palm=(X,h,l,z)=>{b.save();b.translate(X,GY+2);b.lineCap='round';for(let k=0;k<9;k++){const u=k/8,w=(9-4*u)*z;b.fillStyle=k%2?'#8a5a30':'#a0703c';b.fillRect(l*u*u-w/2,-h*u-h/8,w,h/8+1);b.fillStyle='#00000030';b.fillRect(l*u*u+w*.1,-h*u-h/8,w*.4,h/8+1)}b.translate(l,-h);for(const[c2,s]of[[P.lf[0],1.06],[P.lf[1],1]])for(let i=0;i<8;i++){const a=-Math.PI*.98+i*.28*Math.PI*.55+(c2===P.lf[0]?.12:0),L=46*z*s,ex=Math.cos(a)*L,ey=Math.sin(a)*L*.55+Math.abs(Math.cos(a))*L*.45;b.fillStyle=c2;b.beginPath();b.moveTo(0,0);b.quadraticCurveTo(ex*.55,ey*.5-20*z,ex,ey);b.quadraticCurveTo(ex*.5,ey*.5-3*z,0,0);b.fill()}b.fillStyle='#5b3a16';for(const[u,v]of[[-3,2],[3,3],[0,5]]){b.beginPath();b.arc(u*z,v*z,3.4*z,0,7);b.fill()}b.restore()};
     palm(AX-52,118,-10,1);palm(X1-26,128,12,1.05);palm(AX+178,84,8,.7);palm(W.PX-W.PW/2-215,78,-8,.62);
     /* ground */
     b.fillStyle=gr(GY-2,Y1,P.g);b.fillRect(X0,GY-1,X1-X0,Y1-GY+4);b.fillStyle='#7a5230';b.fillRect(X0,GY+15,X1-X0,Y1);b.fillStyle='#5b3a20';b.fillRect(X0,GY+21,X1-X0,Y1);
     for(let k=0;k<(X1-X0)/7;k++){const X=X0+k*7+q()*4,h=5+q()*7;b.fillStyle=P.lf[k%3];b.beginPath();b.moveTo(X-2.4,GY+3);b.quadraticCurveTo(X,GY-h*.4,X+(q()-.5)*6,GY-h);b.quadraticCurveTo(X+1.6,GY-h*.3,X+2.4,GY+3);b.fill()}
     b.fillStyle=P.g[0];b.beginPath();b.moveTo(X0,GY+2);for(let X=X0;X<X1;X+=9){b.quadraticCurveTo(X+4.5,GY+13+q()*8,X+9,GY+4)}b.lineTo(X1,GY-1);b.lineTo(X0,GY-1);b.fill();
     for(let k=0;k<16;k++){const X=X0+q()*(X1-X0);if(Math.abs(X-W.PX)<W.PW/2+6)continue;b.fillStyle=['#ffd23f','#ff7a9a','#ffffff'][k%3];for(let e=0;e<5;e++){b.beginPath();b.arc(X+Math.cos(e*1.26)*2.4,GY-4+Math.sin(e*1.26)*2.4,1.7,0,7);b.fill()}b.fillStyle='#d98a1a';b.beginPath();b.arc(X,GY-4,1.4,0,7);b.fill()}
     /* stone base of the tower */
     const px=W.PX-W.PW/2,ph=GY-W.PT;b.fillStyle='#0004';b.beginPath();b.ellipse(W.PX,GY+3,W.PW*.62,7,0,0,7);b.fill();b.save();b.beginPath();b.roundRect(px,W.PT,W.PW,ph+3,[4,4,0,0]);b.clip();b.fillStyle='#4a5068';b.fillRect(px,W.PT,W.PW,ph+3);const n=Math.round(W.PW/28);for(let j=0;j<2;j++)for(let i=-1;i<=n;i++){const w=W.PW/n,X=px+i*w+(j?w/2:0),Y=W.PT+7+j*(ph-7)/2,h=(ph-7)/2,g=b.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#a9afc6');g.addColorStop(1,'#777d96');b.fillStyle=g;b.beginPath();b.roundRect(X+1,Y+1,w-2,h-2,3);b.fill();b.fillStyle='#ffffff38';b.fillRect(X+3,Y+2,w-6,1.8)}b.fillStyle='#c6cbdd';b.fillRect(px,W.PT,W.PW,7);b.fillStyle='#ffffff70';b.fillRect(px,W.PT,W.PW,2);b.fillStyle='#0003';b.fillRect(px,W.PT+7,W.PW,2);b.restore();return cc};
    const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;try{fn(g)}finally{x=sv}},ttl),gR=()=>S*SG.D*1.15;
    const gBr=b=>{const v=b.vertices,hw=b._hw||(b._hw=Math.hypot(v[1].x-v[0].x,v[1].y-v[0].y)/2),hh=b._hh||(b._hh=Math.hypot(v[2].x-v[1].x,v[2].y-v[1].y)/2),ty=b.ice?'ice':b.stone?'stone':b.glass?'glass':b.kind==='plank'?'wood':'brick',vr=b.id%3;
     return bake('b'+ty+Math.round(hw)+'|'+Math.round(hh)+'|'+vr,hw*2+4,hh*2+4,hw+2,hh+2,gR(),x=>{const q=GFX.seeded(vr*97+ty.length*31+Math.round(hw)),W0=hw*2,H0=hh*2,C={ice:['#e8fbff','#7cc6ec','#2f7db0'],stone:['#c2c8d6','#7b8298','#3a4054'],glass:['#f2fdff','#bfe6f6','#5aa2c6'],wood:['#e3a862','#a86c30','#5a3414'],brick:[['#f0805a','#e06a40','#ea7650'][vr],['#b8432a','#a83c24','#b04a2c'][vr],'#5e1d10']}[ty];
      x.globalAlpha=ty==='glass'?.78:ty==='ice'?.94:1;const g=x.createLinearGradient(-hw,-hh,hw*.6,hh);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);x.fillStyle=g;x.beginPath();x.roundRect(-hw,-hh,W0,H0,2.4);x.fill();x.save();x.clip();
      if(ty==='wood'){x.strokeStyle='#6b3f1866';x.lineWidth=1;for(let k=0;k<4;k++){const y=-hh+2+q()*(H0-4);x.beginPath();x.moveTo(-hw,y);x.bezierCurveTo(-hw*.3,y-2+q()*4,hw*.3,y-2+q()*4,hw,y);x.stroke()}x.fillStyle='#6b3f1880';for(let k=0;k<Math.max(1,hw/26);k++){x.beginPath();x.ellipse((q()-.5)*W0*.8,(q()-.5)*H0*.4,3.2,1.8,0,0,7);x.fill()}x.fillStyle='#3a2210';for(const s of[-1,1]){x.beginPath();x.arc(s*(hw-5),0,1.5,0,7);x.fill()}}
      else if(ty==='brick'){x.strokeStyle='#5e1d1070';x.lineWidth=1.6;for(let y=-hh+13;y<hh-4;y+=13){x.beginPath();x.moveTo(-hw,y);x.lineTo(hw,y);x.stroke();x.strokeStyle='#ffffff2c';x.beginPath();x.moveTo(-hw,y+1.4);x.lineTo(hw,y+1.4);x.stroke();x.strokeStyle='#5e1d1070'}for(let k=0;k<7;k++){x.fillStyle=q()<.5?'#0002':'#fff2';x.beginPath();x.arc((q()-.5)*W0,(q()-.5)*H0,1+q()*1.4,0,7);x.fill()}}
      else if(ty==='stone'){for(let k=0;k<12;k++){x.fillStyle=q()<.5?'#0000001c':'#ffffff22';x.beginPath();x.ellipse((q()-.5)*W0,(q()-.5)*H0,2+q()*4,1.4+q()*2.6,q()*3,0,7);x.fill()}x.strokeStyle='#2a304480';x.lineWidth=1.2;x.beginPath();x.moveTo(-hw*.3,-hh);x.lineTo(hw*.1,-hh*.5);x.lineTo(-hw*.2,-hh*.1);x.lineTo(hw*.3,hh*.2);x.stroke()}
      else{x.fillStyle='#ffffff90';x.beginPath();x.moveTo(-hw+3,-hh+3);x.lineTo(-hw+7,-hh+3);x.lineTo(-hw+4,hh-8);x.lineTo(-hw+3,hh-8);x.fill();x.strokeStyle='#ffffffb0';x.lineWidth=ty==='ice'?1.6:2.6;x.beginPath();x.moveTo(hw,-hh+8);x.lineTo(-hw,-hh+24);x.stroke();if(ty==='ice'){x.lineWidth=1;x.strokeStyle='#ffffffd0';x.beginPath();x.moveTo(0,-4);x.lineTo(5,6);x.lineTo(1,15);x.moveTo(5,6);x.lineTo(hw,9);x.moveTo(0,-4);x.lineTo(-hw,2);x.stroke()}}
      x.fillStyle='#ffffff58';x.fillRect(-hw,-hh,W0,2.2);x.fillRect(-hw,-hh,1.8,H0);x.fillStyle='#00000038';x.fillRect(-hw,hh-3,W0,3);x.fillRect(hw-2,-hh,2,H0);x.restore();x.globalAlpha=1;x.strokeStyle=C[2];x.lineWidth=1.5;x.beginPath();x.roundRect(-hw+.4,-hh+.4,W0-.8,H0-.8,2.4);x.stroke()})};
    const gMk=(ty,r)=>bake('m'+ty+r,r*6,r*6,r*3,r*3,gR(),x=>ty==='mini'?mk(0,0,r,0):mkT(x,0,0,r,ty),ty==='bomb'?.07:2);
    let gGst=0,gSwing=0;
    const gBand=(x0,y0,x1,y1,w,cc)=>{SG.line(x0,y0,x1,y1,w+2,0x24120a,1);SG.line(x0,y0,x1,y1,w,cc,1);SG.line(x0,y0-w*.2,x1,y1-w*.2,w*.25,0xffffff,.25)};
    const gDraw=()=>SG.run(AW,AH,dt=>{const Q=SG,TT=Q.t,now=performance.now()/1000,CLF=Q.calm();
     const sX=.8,sY=(OY+ (WIDE?66:90)*S)/AH;
     Q.back('sky',SUN?{uA:[.36,.25,.52,0],uB:[1,.66,.42,0],uC:[sX,sY,1,0]}:{uA:[.22,.58,.95,0],uB:[.78,.93,1,0],uC:[sX,sY,0,0]},.5,3);
     Q.world(S,OX,OY);const X0=-OX/S,X1=(AW-OX)/S;
     Q.picture(Q.big('scene',stage+'|'+AW,gScene),X0,-OY/S,AW/S,AH/S,.55);
     /* wind: flag and streaks */
     const aw=Math.min(1,wind/(SUN?.42:.26)),ux=wind?wx/wind:0,uy=wind?wy/wind:0;
     if(aw>0&&(gGst-=dt)<0){gGst=1/(9+22*aw);const L=(40+Math.random()*50)*(.5+aw);Q.add({k:'streak',l:1,x:X0+Math.random()*(X1-X0)-ux*120,y:Math.random()*(W.GY-20)-uy*120,vx:ux*520*(.4+aw),vy:uy*520*(.4+aw),s:L,ar:.06,r:Math.atan2(uy,ux),d:.9,c:0xffffff,a:.5,fade:1});if(Math.random()<.3)Q.add({k:'leaf',l:1,x:X0+Math.random()*(X1-X0)-ux*160,y:Math.random()*(W.GY-40),vx:ux*300*(.4+aw)+Q.rn(-20,20),vy:uy*300*(.4+aw)+Q.rn(-20,30),s:11,d:1.6,c:SUN?0xe8903a:0x8fd04a,a:.95,fade:1,r:Math.random()*6,vr:Q.rn(-7,7)})}
     Q.parts(1);
     {const fx=AX+(W.PX-W.PW/2-AX)*.45,fy=W.GY,PH=130,tY=fy-PH;Q.spr('soft',fx,fy+3,30,8,0,0,.4);Q.grad(fx-2.6,tY,2.6,PH,0xd8a868,0x9a6a34);Q.grad(fx,tY,2.6,PH,0xa87840,0x6b4420);Q.spr('disc',fx,tY-4,11,11,0,0x7a4d00,1);Q.spr('disc',fx,tY-4,8.6,8.6,0,0xffd23f,1);Q.spr('disc',fx-1.4,tY-5.6,2.8,2.8,0,0xffffff,.9);
      let dx=ux*aw,dy=uy*aw+(1-aw);{const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l}if(aw===0){dx=.25;dy=.97}const Lf=66,HH=30,f=1.5+aw*5,N=10,nx=-dy,ny=dx,sd=ny>=0?1:-1,A1=[];for(let k=0;k<=N;k++){const u=k/N,wv=Math.sin(now*f*2.4-u*5)*(3+aw*5)*u;A1.push([fx+dx*Lf*u+nx*wv,tY+dy*Lf*u+ny*wv,wv])}
      const cs=Q.C.px,st=(v0,v1,col)=>{for(let k=0;k<N;k++){const a=A1[k],b=A1[k+1],u=x=>x*HH*sd,sh=Math.max(.62,Math.min(1.15,1-.055*(b[2]-a[2])*4)),m=v=>Math.min(255,v*sh)|0,cc=(m(col>>16)<<16)|(m(col>>8&255)<<8)|m(col&255);Q.quad(cs,a[0]+nx*u(v0),a[1]+ny*u(v0),b[0]+nx*u(v0),b[1]+ny*u(v0),b[0]+nx*u(v1),b[1]+ny*u(v1),a[0]+nx*u(v1),a[1]+ny*u(v1),cc,1)}};st(-.05,1.05,0x7a1512);st(0,1,0xe53935);st(.36,.64,0xffffff)}
     /* tower */
     for(const b of W.bricks){if(b.broken)continue;Q.put(gBr(b),b.position.x,b.position.y,1,1,b.angle,1,.85)}
     if(SUN&&!CLF)for(const b of W.bricks){if(b.broken||!b.ice)continue;const k=(TT*.5+b.id*.37)%1;if(k<.2)Q.spr('star',b.position.x-4,b.position.y-16,12*Math.sin(k/.2*3.14),12*Math.sin(k/.2*3.14),TT,0xffffff,.95,1);Q.spr('glow',b.position.x,b.position.y,40,74,b.angle,0x6fd0ff,.28,1)}
     for(const bm of W.bombs||[]){if(bm.gone)continue;const X=bm.position.x,Y=bm.position.y,p=.5+.5*Math.sin(TT*8);Q.light(X,Y,70,0xff4a1a,.3+.35*p);Q.spr('glow',X,Y,46+14*p,46+14*p,0,0xff3a1a,.75,1);Q.put(bake('bomb',34,40,17,24,gR(),x=>{const g=x.createRadialGradient(-3.5,-4,1,0,0,11);g.addColorStop(0,'#7a82a4');g.addColorStop(.45,'#2a2e44');g.addColorStop(1,'#0c0e18');x.fillStyle=g;x.beginPath();x.arc(0,0,10.6,0,7);x.fill();x.fillStyle='#8a90a8';x.fillRect(-3.8,-13.4,7.6,4);x.strokeStyle='#d8b27a';x.lineWidth=2;x.beginPath();x.moveTo(0,-13);x.quadraticCurveTo(2,-19,6,-18);x.stroke();x.fillStyle='#ff3b3b';x.beginPath();x.arc(-3.5,1,1.9,0,7);x.arc(3.5,1,1.9,0,7);x.fill()}),X,Y);Q.spr('flash',X+6,Y-18,16+6*p,14,TT*9,0xffd070,1,1);if(Math.random()<dt*14)Q.sparks(X+6,Y-18,1,0xffc04a,60)}
     if(PR){Q.spr('soft',PR.x,PR.y+2,44,9,0,0,.4);Q.put(bake('pr',130,100,65,72,gR(),()=>{const a=PR.x,b=PR.y;PR.x=PR.y=0;try{drawPr()}finally{PR.x=a;PR.y=b}},.09),PR.x,PR.y,1,1,0,1,.5)}
     for(const sh of shards){if(sh.t>1.2)continue;Q.spr('leaf',sh.x,sh.y,13,8,sh.a,0xd8f4ff,Math.max(0,1-sh.t/1.2));if(!sh._s){sh._s=1;Q.spr('glow',sh.x,sh.y,30,30,0,0xbfe9ff,1,1)}}
     /* slingshot */
     const p=pull||{x:0,y:0},aim=mode==='aim'&&!ended,sx=AX+p.x,sy=AY+p.y,pl=Math.hypot(p.x,p.y);if(p.x||p.y)gSwing=.001;else if(mode==='fly'&&gSwing>0&&gSwing<.6)gSwing+=dt;
     Q.spr('soft',AX,W.GY+3,60,10,0,0,.45);if(aim)gBand(AX+14,AY-3,sx,sy+2,4.4,0x7a2a1a);
     if(!aim){const k=gSwing>0&&gSwing<.6?Math.sin(gSwing*46)*(1-gSwing/.6)*16:0;gBand(AX-14,AY-3,AX+k,AY+6,3.6,0x7a2a1a);gBand(AX+14,AY-3,AX+k,AY+6,3.6,0x7a2a1a)}
     Q.put(bake('sling',60,120,30,20,gR(),x=>{const g=x.createLinearGradient(-9,0,9,0);g.addColorStop(0,'#c98a4c');g.addColorStop(.45,'#8f5a2a');g.addColorStop(1,'#5a3416');const pth=()=>{x.beginPath();x.moveTo(0,80);x.lineTo(0,34);x.quadraticCurveTo(-13,22,-15,-4);x.moveTo(0,34);x.quadraticCurveTo(13,22,15,-4)};x.lineCap='round';x.lineJoin='round';pth();x.strokeStyle='#2a160a';x.lineWidth=14.5;x.stroke();pth();x.strokeStyle=g;x.lineWidth=11.5;x.stroke();x.strokeStyle='#ffffff40';x.lineWidth=2;x.beginPath();x.moveTo(-3,78);x.lineTo(-3,38);x.quadraticCurveTo(-16,22,-18,-3);x.stroke();x.strokeStyle='#e8d2a8';x.lineWidth=2.4;for(const s of[-1,1])for(const y of[-4,-1,2]){x.beginPath();x.moveTo(s*15-6.4,y);x.lineTo(s*15+6.4,y+1);x.stroke()}for(const y of[48,52,56]){x.beginPath();x.moveTo(-6.4,y);x.lineTo(6.4,y+1);x.stroke()}}),AX,AY,1,1,0,1,.5);
     if(aim){if(SUN&&jump){const u=Math.min(1,(performance.now()-jump.t)/350),jx=jump.x0+(sx-jump.x0)*u,jy=jump.y0+(sy-jump.y0)*u-Math.sin(u*Math.PI)*40;Q.put(gMk(jump.k,jump.k==='heavy'?15:12),jx,jy,1,1,u*6.28);if(u>=1){jump=null;Q.puffs(AX,AY+12,4,0xfff0d8,8)}}
      else if(!SUN||pick!=='n'){const a=pl>14?Math.max(-.6,Math.min(.6,Math.atan2(-p.y,Math.max(1,-p.x)))):0,st=1+pl/85*.14;Q.put(gMk(SUN?pick:'n',pick==='heavy'?15:12),sx,sy,st,2-st,a)}
      gBand(AX-14,AY-3,sx-3,sy+3,4.4,0x9a3a22);
      if(pl>=14){let px=sx,py=sy,vx=-p.x*K,vy=-p.y*K;for(let i=1;i<=12;i++){vy+=G;px+=vx;py+=vy;if(i%2===0){const z=9.5-i*.4,k=.75+.25*Math.sin(TT*9-i);Q.spr('glow',px,py,z*3.2,z*3.2,0,0xfff0a0,.5*k,1);Q.spr('disc',px,py,z+2,z+2,0,0x5a3a10,.5);Q.spr('disc',px,py,z,z,0,0xffffff,1)}}}}
     /* flying monkeys */
     for(const m of[...minis,...(stone&&!stone.gone?[stone]:[])]){if(m.gone)continue;const X=m.position.x,Y=m.position.y,mi=m!==stone,sp=m.speed,ty=mi?'mini':m.done?'n':m.typ,r=mi?10:m.typ==='heavy'?15:12,a=Math.max(-.6,Math.min(.6,Math.atan2(m.velocity.y,Math.max(1,Math.abs(m.velocity.x)))*.6)),va=Math.atan2(m.velocity.y,m.velocity.x),hc=m.typ==='heavy'?0xffc080:m.typ==='bomb'?0xff5a2a:m.typ==='split'?0x7fd0ff:0xffe9a0;
      if(mode==='fly'&&sp>4){Q.spr('streak',X-Math.cos(va)*r*2.2,Y-Math.sin(va)*r*2.2,Math.min(110,sp*6.5),r*1.9,va,hc,.75,1);m._t=(m._t||0)+dt;if(m._t>.03){m._t=0;Q.add(m.typ==='bomb'&&!m.done?{k:'fire',ramp:1,l:0,x:X,y:Y-8,s:15,s1:4,d:.35,a:.9,r:Math.random()*6}:{k:'puff',x:X,y:Y,s:r*.8,s1:r*1.9,d:.45,c:0xffffff,a:.4,r:Math.random()*6})}}
      Q.light(X,Y,60,hc,.2);const st=mode==='fly'?Math.min(.16,sp*.008):0;Q.put(gMk(ty,r),X,Y,1+st,1-st,a)}
     if(SUN)for(const k of left){const[hx,hy,hr]=slotXY(k),h=pick==='n'&&aim&&!jump,b=h?Math.abs(Math.sin(TT*4+hx))*5:0;Q.spr('soft',hx,W.GY+1,hr*2.4,7,0,0,.4);if(h){const cc=k==='bomb'?0xff4a2a:k==='heavy'?0xaab8d8:0x4aa8ff;Q.spr('glow',hx,hy-b,hr*4.6,hr*4.6,0,cc,.5+.15*Math.sin(TT*5),1)}Q.put(gMk(k,hr),hx,hy-b)}
     else for(let i=0;i<STONES-thrown-(mode==='aim'?1:0);i++){const X=AX+30+i*20;Q.spr('soft',X,W.GY+1,18,5,0,0,.4);Q.put(gMk('mini',8),X,W.GY-9-Math.abs(Math.sin(TT*3+i*1.3))*2.5)}
     Q.parts();
     /* sun haze, floating pollen */
     if(!CLF&&Math.random()<dt*3)Q.add({k:'glow',x:X0+Math.random()*(X1-X0),y:W.GY-Math.random()*220,vx:8+ux*aw*60,vy:-6+uy*aw*60,s:5,s1:4,d:4,c:0xfff0b0,a:.6,add:1,fade:1});
     Q.ui();if(SUN)Q.grad(0,0,AW,AH,0x5a1a3a,0x3a1a08,.22,1);for(let i=0;i<3;i++)Q.spr('ray',AW*(sX-.10-i*.11),AH*.55,AW*.12,AH*1.25,.42+i*.12+Math.sin(TT*.23+i)*.02,SUN?0xffb070:0xfff6d8,SUN?.13:.1,1);
     Q.world(S,OX,OY);Q.texts()});
    const gHud=()=>{const aw=Math.min(1,wind/(SUN?.42:.26)),fx=AX+(W.PX-W.PW/2-AX)*.45,tY=W.GY-130;x.lineJoin='round';x.font='800 20px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=5;x.strokeStyle='#0008';const tx=aw>0?'רוח '+['→','↘','↓','↙','←','↖','↑','↗'][wk]+' '+'💨'.repeat(Math.max(1,Math.round(aw*3))):'אין רוח';x.direction='rtl';const ty2=wk===6&&aw>0?tY-88:tY-14;x.strokeText(tx,fx,ty2);x.fillStyle='#fff';x.fillText(tx,fx,ty2);
     if(SUN&&mode==='aim'&&!ended&&!jump&&pick==='n'){x.font='800 18px GalG,GalSans,sans-serif';x.lineWidth=4;const tt='בחרו קוף 👇',bob=Math.sin(performance.now()/180)*3;x.strokeText(tt,AX+72,W.GY-48+bob);x.fillStyle='#ffe066';x.fillText(tt,AX+72,W.GY-48+bob)}x.direction='ltr'};
    /* watching: what is sent, and how the watching phone puts it back */
    c.tap(FY);const MD=['aim','fly','wait'],TY=['n','heavy','bomb','split'],R=Math.round,vB=o=>o&&!o.gone?[R(o.position.x*10)/10,R((o.position.y-W.GY)*10)/10,R(o.velocity.x*10)/10,R(o.velocity.y*10)/10,TY.indexOf(o.typ),o.done?1:0]:0;
    if(c.share)c.share(()=>({s:stage,k:W.kind,f:W.bricks.map(b=>b.ice?1:b.stone?2:b.glass?3:0).join(''),r:W.bricks.flatMap(b=>b.broken?[-9999,0,0]:[R(b.position.x*4)/4,R((b.position.y-W.GY)*4)/4,R(b.angle*100)/100]),o:W.bombs.flatMap(b=>b.gone?[-9999,0]:[R(b.position.x),R(b.position.y-W.GY)]),m:MD.indexOf(mode),p:pull?[R(pull.x),R(pull.y)]:0,z:vB(stone),i:minis.filter(m=>!m.gone).map(vB),h:thrown,l:left,c:pick,w:[wk,R(wind*1000)/1000],q:Math.max(0,Math.ceil(tLeft)),d:PR&&PR.hurt?1:0,e:ended?1:0}),()=>({S,OX,OY,GY:W.GY}));
    let vK='',vP=null;const vM=(old,p,n,u)=>{const o=old&&old.typ===TY[p[4]]?old:{isMk:1,position:{x:0,y:0},velocity:{x:0,y:0},typ:TY[p[4]]},q=n&&n[4]===p[4]?n:null,L=i=>q?p[i]+(q[i]-p[i])*u:p[i];o.position.x=L(0);o.position.y=L(1)+W.GY;o.velocity.x=L(2);o.velocity.y=L(3);o.speed=Math.hypot(o.velocity.x,o.velocity.y);o.done=p[5];return o};
    const vA=dt=>{const{a,b,u}=VW.step(),nk=a.s+'|'+a.k+'|'+a.f,same=b.s===a.s;stage=a.s;
     if(nk!==vK){vK=nk;W=buildTower(Mt,LW,LH,a.k,SUN);W.bricks.forEach((q,i)=>{const f=+a.f[i];q.ice=f===1;q.stone=f===2;q.glass=f===3;q.broken=a.r[i*3]===-9999});W.bombs=[];for(let i=0;i<a.o.length;i+=2)W.bombs.push({position:{x:0,y:0}});if(PR){PR.x=W.PX-W.PW/2-170;PR.y=W.GY}booms.length=0;shards.length=0}
     W.bricks.forEach((q,i)=>{const k=i*3;if(a.r[k]===-9999){if(!q.broken){q.broken=true;for(let n=0;n<10;n++)shards.push({x:q.position.x+(Math.random()-.5)*14,y:q.position.y+(Math.random()-.5)*40,vx:(Math.random()-.5)*5,vy:-Math.random()*4,a:Math.random()*6,t:0})}return}const n=same&&b.r[k]!==-9999?b.r:a.r;q.position.x=a.r[k]+(n[k]-a.r[k])*u;q.position.y=a.r[k+1]+(n[k+1]-a.r[k+1])*u+W.GY;q.angle=a.r[k+2]+(n[k+2]-a.r[k+2])*u});
     W.bombs.forEach((q,i)=>{const k=i*2,n=same&&b.o[k]!==-9999?b.o:a.o;q.gone=a.o[k]===-9999;if(!q.gone){q.position.x=a.o[k]+(n[k]-a.o[k])*u;q.position.y=a.o[k+1]+(n[k+1]-a.o[k+1])*u+W.GY}});
     mode=MD[a.m];pull=a.p?(b.p?{x:a.p[0]+(b.p[0]-a.p[0])*u,y:a.p[1]+(b.p[1]-a.p[1])*u}:{x:a.p[0],y:a.p[1]}):null;stone=a.z?vM(stone,a.z,b.z,u):null;minis=a.i.map((p,i)=>vM(minis[i],p,b.i.length===a.i.length?b.i[i]:null,u));
     thrown=a.h;left=a.l;if(a.c!==vP){vP=pick=a.c;if(pick==='n')jump=null}[wk,wind]=a.w;{const g=wk*Math.PI/4;wx=Math.cos(g)*wind;wy=Math.sin(g)*wind}tLeft=a.q;if(PR&&a.d&&!PR.hurt){PR.hurt=true;PR.t=0}ended=!!a.e};
    if(VW){VW.map=(px,py)=>[(px-VW.init.OX)/VW.init.S*S+OX,((py-VW.init.OY)/VW.init.S-VW.init.GY+W.GY)*S+OY];VW.on.ex=(x,y)=>{booms.push({x,y:y+W.GY,t:0});shake=.35};VW.on.jp=k=>{const[x,y]=slotXY(k);pick=k;jump={k,x0:x,y0:y,t:performance.now()}}}
    const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const dt=Math.min(.05,(now-last)/1000);last=now;if(VW)vA(dt);else acc+=dt;
     while(acc>=1/60){if(wind&&mode==='fly')for(const m of [stone,...minis])if(m&&!m.gone)Body.applyForce(m,m.position,{x:wx*m.mass*.001,y:wy*m.mass*.001});Engine.update(W.engine,1000/60);acc-=1/60;
      // sleeping keeps the idle tower steady; wake everything while anything moves so unsupported bricks fall
      if(W.bricks.some(b=>!b.broken&&!b.isSleeping&&b.speed>.4)||(stone&&stone.speed>.4))for(const b of W.bricks)if(!b.broken)Sleeping.set(b,false)}
     if(mode==='fly'&&!ended&&!VW){flyT+=dt;status();settle()}
     if(mode==='aim'&&armed&&!ended&&!VW){tLeft-=dt;if(tLeft<=0)timeUp()}{const sh=mode==='aim'&&armed&&!ended;tEl.style.display=sh?'':'none';if(sh){const n=Math.ceil(tLeft);if(tEl._n!==n){tEl._n=n;tEl.textContent='⏱ '+n;tEl.classList.toggle('lo',n<=4)}}}prCheck();if(PR)PR.t+=dt;
     for(const bo of booms)bo.t+=dt;for(const sh of shards){sh.t+=dt;sh.vy+=G*60*dt;sh.x+=sh.vx*60*dt;sh.y+=sh.vy*60*dt;sh.a+=dt*8}shake=Math.max(0,shake-dt);
     draw();if(shake>0){const m=shake*14;cv.style.transform=`translate(${(Math.random()-.5)*m}px,${(Math.random()-.5)*m}px)`}else if(cv.style.transform)cv.style.transform='';requestAnimationFrame(frame)};
    for(let i=0;i<30;i++)Engine.update(W.engine,1000/60);armed=true;pickUI();newWind();
    status();requestAnimationFrame(frame)};
})();
