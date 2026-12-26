/* mini-game "ship": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {FX,STG,rnd,SHIPL,toLocal}=__K;
window.__GP['ship']=function(c){const VW=c.view||null,mhead=(c.KX||window.__KX).mhead,SFX=(c.KX||window.__KX).SFX;
    const A=c.arena;A.style.background='#0b0826';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    // landscape (user 2026-12-09: wide is easier)
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};c.tap(FY);const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);const W=800,H=450;let AW=0,AH=0,S=1,OX=0,OY=0;
    const fit=()=>{AW=A.clientWidth;AH=A.clientHeight;cv.width=Math.round(AW*dpr);cv.height=Math.round(AH*dpr);S=Math.min(AW/W,AH/H);OX=(AW-W*S)/2;OY=(AH-H*S)/2};fit();
    const LIMIT=300,stars=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,s:rnd(.5,2),v:rnd(15,50)}));
    /* user 2026-12-10: on the phone the player cards hid the gorillas, so the spaceship hides them while playing (results still show them) */document.body.classList.add('noPrw');const ship={x:W/2,y:H-48,tx:W/2,ty:H-48,inv:0};window.__ship={ship,get heat(){return heat},get banner(){return banner}};const YMIN=H*.55,YMAX=H-40;/* user: ship also moves forward/back, in the lower part (range my pick) */let kills=0,lv=0,t=0,ended=false,last=performance.now(),banner=null,keys={},heat=0,over=0;
    let foes=[],shots=[],eshots=[],booms=[],beams=[];const bP=o=>{booms.push(o);c.ev('bo',o.x,o.y,o.big?1:0,o.col||'')};
    // levels (user): type 1 = plain gorilla, 1 life, throws straight down; type 2 = helmet gorilla, 2 lives, throws diagonal bananas that bounce off the side walls.
    // normal: L1 all type 1, L2 mixed (half, my pick), L3 all type 2. Sun: same 3, then L4 more type 2 faster, L5 type 2 with 3 lives (my picks). Counts/speeds my picks.
    const LV=[{n:14,mix:0,th:[3.2,5.5],bs:185},{n:16,mix:.5,th:[3,5.2],bs:195},{n:18,mix:1,th:[2.9,5],bs:205}];
    // sun (user): level 4 harder, level 5 = a big gorilla boss that throws several bananas at once and jumps around the map (boss 30 lives, timings my picks)
    if(c.sun)LV.push({n:22,mix:1,hp:3,th:[2.4,4.2],bs:230},{boss:1,th:[1.8,2.4],bs:230});
    const MAXB=6; // never more than 6 bananas on screen (user: not too many to dodge)
    // powers. normal: double shot only (7%). sun (user): double shot, laser (replaces the shot), regular shot (back from laser), shot speed; 10% drop (my pick)
    let usedPow=false,pows=[],dbl=0,rapid=0,laser=false,regN=1,lasN=1,spr=false,sprN=0;
    // spread (user 2026-12-10): green shot, each pickup adds one more shot fanning wider (max 7, mine); catching the weapon you already hold = one more shot/beam of that weapon (x2, x3... max 6, mine); each weapon keeps its level when you switch (user)
    const PW={spread:['#2fcf4a','◆'],plus:['#ffffff','+1'],dbl:['#7dff9a','×2'],laser:['#ff4fd8','⚡'],reg:['#ffd23f','•'],rapid:['#4fd1ff','»']};
    const HEAT=17,COOL=34; // every shot adds heat, it cools all the time; 100 = overheated for 3 s (user)
    const startLv=()=>{const L=LV[lv];foes=[];if(L.boss){foes.push({boss:1,bx:W/2,by:120,x:W/2,y:-160,ty:2,hp:30,max:30,ph:0,tt:2.5,arm:0,jt:4.5,hits:0});banner={s:'בוס!',life:1.8};SFX.screech&&SFX.screech(.6);return}let tries=0,n2=Math.round(L.n*L.mix);
     while(foes.length<L.n&&tries++<4000){const bx=rnd(30,W-30),by=rnd(40,H*.48);if(foes.every(f=>Math.hypot(f.bx-bx,f.by-by)>54)) /* user: x2 gorillas */{const ty=foes.length<n2?2:1,hp=ty===2?(L.hp||2):1;foes.push({bx,by,x:bx,y:-40-Math.random()*120,ty,hp,max:hp,t3:ty===2&&hp>=3,ph:Math.random()*6,tt:rnd(1.5,L.th[1]),arm:0})}}
     banner={s:`שלב ${lv+1}`,life:1.6};SFX.whoosh&&SFX.whoosh()};
    const NL=LV.length;let cleared=0;
    const end=(why,dq)=>{if(ended)return;ended=true;const tt=c.stop();if(!dq&&cleared>=NL&&!usedPow&&window.unlockAch)unlockAch(c.sun?'ship_sun_nopow':'ship_nopow');/* user 2026-12-10: whole game, no power picked up */c.info(`${why} · עברת ${cleared}/${NL} שלבים`);c.live&&c.live(SHIPL(lv+1,kills,!!dq));c.after(1500,()=>c.done({lv:cleared,k:kills,t:tt,dq:!!dq}))};
    const P=e=>{const q=toLocal(cv,e);return{x:(q.x-OX)/S,y:(q.y-OY)/S}};let grab=0;
    const W2=(wx,wy)=>[wx*S+OX,wy*S+OY];
    const hurt=f=>{f.hp--;{const[fx,fy]=W2(f.x,f.y);if(f.hp<=0){FY.burst(fx,fy,{n:f.boss?40:16,c:['#ffd23f','#ff8a1f','#fff','#8a5a3a'],sp:f.boss?360:220,g:200,s:4});FY.ring(fx,fy,{r:f.boss?140:46,c:'#ffd23f'});FY.text(fx,fy-20,f.boss?'בוס הובס!':'+1',{sz:f.boss?36:22,d:f.boss?1.6:.8});FY.shake(f.boss?1:.18);if(f.boss)FY.flash('#fff3c0',.6)}else FY.sparks(fx,fy+(f.boss?40:12),{n:5,c:['#fff','#ffd23f'],sp:200,dir:-Math.PI/2,spread:1.6})}if(f.boss&&f.hp>0&&++f.hits%6===0)pows.push({x:f.x,y:f.y+40,k:['dbl','rapid','reg','laser','spread','plus'][Math.floor(Math.random()*6)]});if(f.hp<=0){if(f.boss){bP({x:f.x,y:f.y,t:0,big:1});try{window.unlockAch&&unlockAch('ship_sun_boss')}catch(_){}}kills++;if(!f.boss&&Math.random()<(f.t3?.21:f.ty===2?.14:.07)){let k=Math.random()<.5?'dbl':'plus';if(c.sun){const o=['dbl','rapid','reg','laser','spread','plus'];k=o[Math.floor(Math.random()*6)]}pows.push({x:f.x,y:f.y,k})}bP({x:f.x,y:f.y,t:0,col:f.ty===2?'#c3c9d9':'#5a5060'});SFX.pop()}else SFX.click&&SFX.click()};
    const fire=()=>{if(VW||ended||over>0||banner)return;const nn=(dbl>0?2:1)*(laser?lasN:spr?1:regN),xs=Array.from({length:nn},(_,i)=>ship.x+(i-(nn-1)/2)*(laser?16:11));
     if(laser){for(const lx of xs){beams.push({x:lx,t:.22});c.ev('bm',lx);for(const f of foes)if(f.hp>0&&Math.abs(f.x-lx)<(f.boss?62:22))hurt(f)}}
     else if(spr){/* power shot (user 2026-12-10): level N = floor(N/2) big 2-damage shots in the middle + 2 small side shots when N is odd (N=1 one small) */const nb=Math.floor(sprN/2),ns=sprN===1?1:sprN%2?2:0;for(const sx of xs){for(let i=0;i<nb;i++)shots.push({x:sx+(i-(nb-1)/2)*18,y:ship.y-30,big:1});if(ns===1)shots.push({x:sx,y:ship.y-26,sg:1});else if(ns===2)for(const d of[-1,1])shots.push({x:sx+d*(nb*9+12),y:ship.y-24,sg:1})}}
      else for(const sx of xs)shots.push({x:sx,y:ship.y-26});
     heat+=rapid>0?HEAT/2:HEAT;SFX.click&&SFX.click();if(heat>=100){heat=100;over=3;SFX.screech&&SFX.screech(.4)}};
    /* phone (user 2026-12-10): screen split exactly in half. Left half = floating move stick (base follows the finger, stays on its half); right half = fire button (every touch there fires once). Sizes mine */
    const JR=46,SJ={m:null,f:null};const mkB=(css,kc,txt)=>{const b=document.createElement('div'),k=document.createElement('div');b.style.cssText=css;k.style.cssText=kc;k.textContent=txt;b.appendChild(k);A.appendChild(b);return{b,k}};
    const VM=mkB('position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:#ffffff26;border:2px solid #ffffff70;pointer-events:none;z-index:5;display:none','position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#ffffffcc','');
    const VF=mkB('position:absolute;width:88px;height:88px;margin:-44px 0 0 -44px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ff8a5c,#d8323a);border:3px solid #ffffffb0;box-shadow:0 4px 14px #0008;pointer-events:none;z-index:5;display:none;opacity:.7;transition:transform .08s','position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 17px GalG,GalSans,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #0008','אש!');
    const sHome=()=>{VM.b.style.left='78px';VM.b.style.top=(A.clientHeight-78)+'px';VM.b.style.opacity='.55';VM.k.style.transform='';VF.b.style.left=(A.clientWidth-78)+'px';VF.b.style.top=(A.clientHeight-78)+'px'};
    if(!VW&&matchMedia('(pointer:coarse)').matches){VM.b.style.display=VF.b.style.display='block';sHome()}
    /* user 2026-12-10: the stick must appear exactly under the finger, so a new touch is never moved; only a base dragged along is kept on the left half and below the top bar */const sClamp=(j,fol)=>{if(fol){const W2=A.clientWidth;j.ox=Math.max(0,Math.min(W2/2,j.ox));j.oy=Math.max(90,j.oy)}VM.b.style.left=j.ox+'px';VM.b.style.top=j.oy+'px'};
    const sLoc=e=>{const r=A.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top,r.width]};
    const sUp=e=>{if(SJ.m&&SJ.m.id===e.pointerId){SJ.m=null;sHome()}if(SJ.f===e.pointerId){SJ.f=null;VF.b.style.transform='';VF.b.style.opacity='.7'}};
    cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
     if(e.pointerType!=='mouse'){VM.b.style.display=VF.b.style.display='block';const [px,py,rw]=sLoc(e);if(px<rw/2){const j=SJ.m={id:e.pointerId,ox:px,oy:py,dx:0,dy:0};sClamp(j);VM.b.style.opacity='1';const dx=(px-j.ox)/JR,dy=(py-j.oy)/JR,L=Math.hypot(dx,dy);if(L>0){j.dx=dx/Math.max(1,L);j.dy=dy/Math.max(1,L)}VM.k.style.transform=`translate(${j.dx*JR}px,${j.dy*JR}px)`}else{SJ.f=e.pointerId;VF.b.style.transform='scale(.88)';VF.b.style.opacity='1';fire()}return}
     const p=P(e);grab={x:p.x-ship.tx,y:p.y-ship.ty,px:p.x,py:p.y};fire()};cv.onpointermove=e=>{const j=SJ.m;if(j&&j.id===e.pointerId){const [px,py]=sLoc(e);let dx=px-j.ox,dy=py-j.oy;const L=Math.hypot(dx,dy);if(L>JR){dx*=JR/L;dy*=JR/L;j.ox=px-dx;j.oy=py-dy;sClamp(j,1);dx=px-j.ox;dy=py-j.oy;const L2=Math.hypot(dx,dy);if(L2>JR){dx*=JR/L2;dy*=JR/L2}}j.dx=dx/JR;j.dy=dy/JR;VM.k.style.transform=`translate(${dx}px,${dy}px)`;return}if(grab&&e.pointerType==='mouse'&&e.buttons){const p=P(e);ship.tx+=p.x-grab.px;ship.ty+=p.y-grab.py;grab.px=p.x;grab.py=p.y}};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{grab=0;sUp(e)};
    const kd=e=>{if(e.code==='ArrowLeft'||e.code==='ArrowRight'||e.code==='ArrowUp'||e.code==='ArrowDown'){keys[e.code]=e.type==='keydown';e.preventDefault()}if(e.code==='Space'){e.preventDefault();if(e.type==='keydown'&&!e.repeat)fire()}};addEventListener('keydown',kd);addEventListener('keyup',kd);
    // gorilla: type 1 plain (no suit, user), type 2 in an astronaut helmet with a silver suit collar
    const foe=f=>{x.save();x.translate(f.x,f.y+Math.sin(t*2+f.ph)*3);x.scale(f.boss?3.4:f.t3?1.55:1.35,f.boss?3.4:f.t3?1.55:1.35);if(f.boss&&f.fade>0)x.globalAlpha=1-f.fade/.5;const k=f.arm>0?1:0,h2=f.ty===2;
     const T3=f.t3;x.fillStyle=T3?'#5a1a26':'#3a3340';x.beginPath();x.ellipse(0,12,15,9,0,0,7);x.fill();x.beginPath();x.moveTo(-13,8);x.lineTo(-20,k?-14:16);x.lineTo(-14,k?-14:18);x.lineTo(-8,10);x.fill();x.beginPath();x.moveTo(13,8);x.lineTo(20,16);x.lineTo(14,18);x.lineTo(8,10);x.fill();
     x.fillStyle=T3?'#3a1018':'#2b2530';x.beginPath();x.arc(0,-2,11,0,7);x.fill();x.fillStyle='#7d6f86';x.beginPath();x.ellipse(0,1,7,6,0,0,7);x.fill();x.beginPath();x.ellipse(0,-6,8,3.2,0,0,7);x.fill();
     x.fillStyle='#1d2340';x.beginPath();x.arc(-3,-6,1.4,0,7);x.arc(3,-6,1.4,0,7);x.fill();x.fillRect(-2.5,1,5,1.4);
     if(T3){x.fillStyle='#ffd23f';for(const d of[-1,1]){x.beginPath();x.moveTo(d*10,6);x.lineTo(d*19,-2);x.lineTo(d*15,9);x.fill()}x.fillStyle='#ff2a2a';x.shadowColor='#ff2a2a';x.shadowBlur=6;x.fillRect(-6,-7.5,12,3);x.shadowBlur=0;x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.moveTo(0,-18);x.lineTo(0,-24);x.stroke();x.fillStyle='#ff2a2a';x.beginPath();x.arc(0,-25,2.2+Math.sin(t*8),0,7);x.fill()}
     if(h2){x.fillStyle=T3?'#ff8a3a33':'#bfe9ff44';x.strokeStyle=T3?'#ffd23f':'#e8f4ff';x.lineWidth=2;x.beginPath();x.arc(0,-3,15,0,7);x.fill();x.stroke();x.strokeStyle='#ffffffaa';x.beginPath();x.arc(0,-3,11,3.7,4.5);x.stroke();x.fillStyle='#c3c9d9';x.fillRect(-9,10,18,4)}
     if(k){x.save();x.translate(-19,-16);x.rotate(.5);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(-6,0);x.quadraticCurveTo(0,8,6,0);x.quadraticCurveTo(0,4,-6,0);x.fill();x.restore()}
     if(f.boss){if(f.mad){x.save();x.globalAlpha=.28+.14*Math.sin(t*12);x.fillStyle='#ff1a1a';x.beginPath();x.arc(0,-2,21,0,7);x.fill();x.restore();x.fillStyle='#ffffffcc';for(const d of[-1,1]){const k=(t*1.6+(d>0?.5:0))%1;x.globalAlpha=1-k;x.beginPath();x.arc(d*(15+k*4),-18-k*12,3+k*3,0,7);x.fill()}x.globalAlpha=1}x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(-9,-15);x.lineTo(-3,-9);x.lineTo(-10,-10);x.fill();x.beginPath();x.moveTo(9,-15);x.lineTo(3,-9);x.lineTo(10,-10);x.fill()}else if(f.max>1){for(let i=0;i<f.max;i++){x.fillStyle=i<f.hp?'#7dff9a':'#ffffff33';x.fillRect(-f.max*4+i*8,-24,6,3)}}x.restore()};
    const banana=(bx,by,hot)=>{x.save();x.translate(bx,by);x.scale(1.4,1.4);x.rotate(t*(hot?14:8));if(hot){x.shadowColor='#ff5a1f';x.shadowBlur=10}x.fillStyle=hot?'#ff9a1f':'#ffd23f';x.strokeStyle=hot?'#c2410c':'#c99a1a';x.lineWidth=1;x.beginPath();x.moveTo(-8,0);x.quadraticCurveTo(0,11,8,0);x.quadraticCurveTo(0,5,-8,0);x.fill();x.stroke();x.fillStyle='#5a3418';x.fillRect(7,-1.5,2.5,2.5);x.restore()};
    const drawShip=()=>{if(shipDead)return;x.save();x.translate(ship.x,ship.y);if(ship.inv>0&&Math.floor(t*12)%2)x.globalAlpha=.35;
     if(!x.__noF){x.fillStyle='#ff7a1f';x.beginPath();x.moveTo(-9,24);x.lineTo(0,34+Math.random()*10);x.lineTo(9,24);x.fill()}
     x.fillStyle='#dfe4f2';x.beginPath();x.moveTo(0,-30);x.quadraticCurveTo(20,-6,18,24);x.lineTo(-18,24);x.quadraticCurveTo(-20,-6,0,-30);x.fill();
     x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(-18,8);x.lineTo(-32,28);x.lineTo(-16,24);x.fill();x.beginPath();x.moveTo(18,8);x.lineTo(32,28);x.lineTo(16,24);x.fill();
     x.fillStyle='#9fe3ff';x.beginPath();x.arc(0,-4,13,0,7);x.fill();mhead(x,0,-3,9);x.strokeStyle='#ffffffaa';x.lineWidth=2;x.beginPath();x.arc(0,-4,13,3.6,4.6);x.stroke();x.restore()};
    let shipDead=false;const hitShip=()=>{if(ended)return;{const[fx,fy]=W2(ship.x,ship.y);FY.boom(fx,fy,{r:90,sh:1,fc:'#ffb0a0',fa:.5})}bP({x:ship.x,y:ship.y,t:0,big:1});SFX.boom();shipDead=true;end('בננה פגעה בחללית! פסילה',true)};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); the on-screen bars and texts stay on the 2D canvas ---------- */
    const SUNV=!!c.sun,SPC=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
const mat2 M=mat2(.8,.6,-.6,.8);float fb(vec2 p){float a=n(p)*.5;p=M*p*2.03;a+=n(p)*.26;p=M*p*2.01;a+=n(p)*.14;p=M*p*2.02;return a+n(p)*.1;}
void main(){vec2 q=vT*uR.zw,p=q/210.;p.y-=uTm*.03;float a=fb(p+fb(p*.7+7.)*1.4),b=fb(p*1.1+19.);
vec3 c=mix(uA.rgb,uB.rgb,smoothstep(.38,.72,a));c+=uC.rgb*pow(smoothstep(.45,.9,a*b*2.),2.)*.3;
/* the planet below: dark ground, thin bright air */
float r=uR.z*.8;vec2 d=q-vec2(uR.z*.66,uR.w+r*.80);float l=length(d);vec2 g=d/r*3.5+vec2(uTm*.01,0.);float m=fb(g*2.2),e=smoothstep(r+1.,r-1.,l);vec3 gr=mix(uA.rgb*1.3,uC.rgb*.42,smoothstep(.45,.62,m));gr=mix(gr,uC.rgb*.75,uA.a*pow(smoothstep(.09,.0,abs(fb(g*3.1+4.)-.5)),2.));gr*=.55+.45*smoothstep(r*.8,r,l);
c=mix(c,gr,e);c+=(uC.rgb*.9+.12)*(exp(-max(l-r,0.)/(r*.03))*(1.-e)*.75+e*exp(-max(r-l,0.)/(r*.018))*.6);
o=vec4(max(c,0.),1.);}`;
    if(window.GFX&&GFX.on&&!STG().gl0)SG=GFX.make({A,cv,calm:()=>!STG().fx,progs:{space:SPC},amb:[.5,.5,.5]});
    if(SG){SG.bk=['star','chunk'];SG.bc=[0xffffff,0xb79cff,0x8a7aa0,0x7fe0ff]}
    const GS=Array.from({length:70},(_,i)=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75,p:Math.random()*6,c:[0xffffff,0xbfe0ff,0xffe6b0][i%3]}));let gvx=0,gpx=ship.x,gth=0;
    const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;try{fn()}finally{x=sv}},ttl);
    const foePic=f=>{const k=f.arm>0?1:0,z=f.boss?[190,190,95,100]:[84,92,42,52];return bake(`f${f.boss?'b':f.ty}${f.t3?1:0}${k}${f.boss?0:f.hp+'/'+f.max}`,...z,S*SG.D*1.1,()=>foe({...f,x:0,y:0,ph:-t*2,arm:k,fade:0,mad:0}))};
    const gDraw=dt=>SG.run(AW,AH,()=>{const G=SG,T=G.t,CLF=G.calm();
     G.back('space',SUNV?{uA:[.085,.028,.10,1],uB:[.30,.075,.15,1],uC:[.95,.42,.14,1]}:{uA:[.03,.027,.13,0],uB:[.13,.075,.36,0],uC:[.13,.45,.78,1]},.5,3);
     for(const s of GS){s.y+=dt*s.z*s.z*.13;if(s.y>1){s.y=0;s.x=Math.random()}if(Math.hypot(s.x*AW-AW*.66,s.y*AH-AH-AW*.64)<AW*.81)continue;const z=1.2+s.z*s.z*2.4,a=(.35+.65*s.z)*(.75+.25*Math.sin(T*3+s.p));if(s.z>.8){G.spr('glow',s.x*AW,s.y*AH,z*6,z*6,0,s.c,a*.6,1);}G.spr('disc',s.x*AW,s.y*AH,z,z,0,s.c,a,1)}
     G.world(S,OX,OY);
     const lvv=(ship.x-gpx)/Math.max(.001,dt);gpx=ship.x;gvx+=(lvv-gvx)*Math.min(1,dt*9);
     /* gorillas */
     for(const f of foes){const y=f.y+Math.sin(t*2+f.ph)*3,b=f.boss,hot=f.arm>0,col=b?(f.mad?0xff2a1a:0xff7a3a):f.t3?0xff4a3a:f.ty===2?0x58c8ff:0x9a7aff,al=b&&f.fade>0?1-f.fade/.5:1;
      G.spr('glow',f.x,y+2,b?300:74,b?300:74,0,col,(b?.5:.34)*al+(hot?.2:0),1);G.light(f.x,y,b?200:60,col,.25);
      if(f._hp!=null&&f.hp<f._hp){f._fl=.12;G.sparks(f.x,y+(b?40:8),6,0xffd070,230,-Math.PI/2,1.4)}f._hp=f.hp;f._fl=Math.max(0,(f._fl||0)-dt);
      const w=1+.03*Math.sin(T*4+f.ph);if(!f.boss)G.spr('glow',f.x,y-4,112,112,0,c.sun?0xffb890:0x8aa0ff,.5*al,1);G.put(foePic(f),f.x,y,w,2-w,Math.sin(T*1.6+f.ph)*.05,al,0,f._fl>0?.75:0);
      if(b&&f.mad){G.spr('glow',f.x,y,230,230,0,0xff1a1a,.5+.25*Math.sin(t*12),1);if(Math.random()<dt*16)for(const d of[-1,1])G.puffs(f.x+d*52,y-64,1,0xfff0f0,16,{vy:-60,vx:d*30})}}
     /* my shots */
     const pl=rapid>0?0x4fd1ff:0xffc23a;for(const s of shots){const L=s.big?54:34,cc=s.big||s.sg?0x3bff5a:pl;G.light(s.x,s.y,s.big?90:52,cc,.4);G.spr('streak',s.x,s.y+L*.35,L,s.big?20:s.sg?9:9,-Math.PI/2,cc,.95,1);G.spr('streak',s.x,s.y+L*.2,L*.7,s.big?9:4,-Math.PI/2,0xffffff,.95,1);G.spr('glow',s.x,s.y-3,s.big?46:24,s.big?46:24,0,cc,.85,1);G.spr('disc',s.x,s.y-3,s.big?9:4.6,s.big?16:9,0,0xffffff,1)}
     for(const b of beams){b.t-=dt;const a=Math.max(0,b.t/.22),y1=ship.y-28,h=y1+OY/S+20,cy=y1-h/2;G.spr('beam',b.x,cy,h,44*a+10,Math.PI/2,0xff2fd0,.8*a,1);G.spr('beam',b.x,cy,h,14*a+4,Math.PI/2,0xff9af0,a,1);G.spr('beam',b.x,cy,h,5,Math.PI/2,0xffffff,a,1);G.spr('glow',b.x,y1,90,60,0,0xff4fd8,a,1);for(let k=0;k<4;k++)G.light(b.x,y1*k/3,120,0xff4fd8,.5*a);if(Math.random()<.5)G.sparks(b.x,Math.random()*y1,1,0xff8af0,140)}beams=beams.filter(b=>b.t>0);
     /* bananas: an orange rim keeps them easy to see */
     for(const s of eshots){const hot=s.hot;G.light(s.x,s.y,56,hot?0xff5a1f:0xffb02a,.4);G.spr('glow',s.x,s.y,hot?62:48,hot?62:48,0,hot?0xff4a10:0xff9a20,.6,1);s._e=(s._e||0)+dt;if(s._e>(hot?.03:.07)){s._e=0;G.add(hot?{k:'fire',ramp:1,x:s.x,y:s.y-4,vy:-20,s:17,s1:5,d:.3,a:.85,r:Math.random()*6}:{k:'glow',x:s.x,y:s.y-4,s:15,s1:4,d:.3,c:0xffc23a,a:.45,add:1})}
      G.put(bake('ban'+(hot?1:0),44,44,22,22,S*G.D*1.2,()=>{const tt=t;t=0;try{banana(0,0,hot)}finally{t=tt}}),s.x,s.y,1.08,1.08,t*(hot?14:8))}
     for(const pw of pows){const pc=PW[pw.k],cc=G.hx(pc[0]);G.light(pw.x,pw.y,90,cc,.5);G.spr('glow',pw.x,pw.y,96,96,0,cc,.8,1);for(let i=0;i<6;i++)G.spr('streak',pw.x+Math.cos(T+i*1.047)*22,pw.y+Math.sin(T+i*1.047)*22,30,5,T+i*1.047+Math.PI,cc,.5,1);const z=36+3*Math.sin(T*7);G.spr('star',pw.x,pw.y,z+5,z+5,t*3,0xffffff,1);G.spr('star',pw.x,pw.y,z,z,t*3,cc,1);G.label(pc[1],pw.x,pw.y+1,13,'#1d2340',0)}
     /* my ship */
     if(!shipDead){const bl=ship.inv>0&&Math.floor(t*12)%2?.35:1,ln=Math.max(-.22,Math.min(.22,gvx*.0005)),bx=ship.x-Math.sin(ln)*24,by=ship.y+25;gth-=dt;
      if(gth<=0){gth=.018;G.add({k:'fire',ramp:1,x:bx+G.rn(-3,3),y:by,vx:-gvx*.12,vy:G.rn(150,230),dr:1.5,s:17,s1:4,d:G.rn(.16,.28),a:.95,r:Math.random()*6});if(Math.random()<.35)G.add({k:'puff',x:bx,y:by+16,vx:G.rn(-14,14),vy:90,dr:1,s:9,s1:26,d:.5,c:0x9a90c0,a:.22,r:Math.random()*6})}
      const fl=1+.18*Math.sin(T*40);G.light(bx,by+10,110,0xff8a2a,.55);G.spr('glow',bx,by+8,54*fl,74*fl,0,0xff7a1f,.9,1);G.spr('streak',bx,by+12,40*fl,17,-Math.PI/2,0xffe0a0,1,1);G.parts(1);G.spr('glow',ship.x,ship.y,110,120,0,0x3a7aff,.35,1);
      G.put(bake('ship',84,84,42,42,S*G.D*1.2,()=>{const a=[ship.x,ship.y,ship.inv];ship.x=ship.y=ship.inv=0;x.__noF=1;try{drawShip()}finally{[ship.x,ship.y,ship.inv]=a}},.1),ship.x,ship.y,1,1,ln,bl);
      if(over>0&&Math.random()<dt*22)G.puffs(ship.x,ship.y-28,1,0xd8d0d8,10,{vy:-40})}
     G.parts();
     for(const b of booms){b.t+=dt;if(!b._g){b._g=1;const cc=b.big?0xff7a1f:G.hx(b.col);if(b.big)G.boom(b.x,b.y,70,{sh:.9});else{G.puffs(b.x,b.y,5,cc,18,{lit:0,a:.6});G.sparks(b.x,b.y,8,cc,210);G.ring(b.x,b.y,34,cc,.3,.7)}}}booms=booms.filter(b=>b.t<.4);
     G.texts()});
    /* watching: what is sent, and how the watching phone puts it back */
     const PK=['dbl','rapid','reg','laser','spread','plus'];let vid=0;const vI=o=>o.id||(o.id=++vid),R=Math.round;
     if(c.share)c.share(()=>({t:R(t*100)/100,z:[R(ship.x*10)/10,R(ship.y*10)/10],f:foes.flatMap(f=>[vI(f),f.boss?1:0,f.ty,f.t3?1:0,f.max,R(f.ph*100)/100]),q:foes.flatMap(f=>[f.id,R(f.x),R(f.y),f.hp,f.arm>0?1:0,R((f.fade||0)*20),f.mad?1:0]),s:shots.flatMap(s=>[vI(s),R(s.x),R(s.y),s.big?1:s.sg?2:0]),e:eshots.flatMap(s=>[vI(s),R(s.x),R(s.y),s.hot?1:0]),w:pows.filter(p=>p.y<H+20).flatMap(p=>[vI(p),R(p.x),R(p.y),PK.indexOf(p.k)]),h:[R(heat),R(over*10)/10,Math.ceil(dbl),Math.ceil(rapid),laser?1:0,spr?1:0,regN,lasN,sprN],b:banner?banner.s:0,d:shipDead?1:0}),()=>({S,OX,OY}));
     const mF=new Map(),mS=new Map(),mE=new Map(),mW=new Map();
     const vA=dt=>{const{a,b,u}=VW.step(),L=(p,q)=>p+(q-p)*u;t=L(a.t,b.t);ship.x=ship.tx=L(a.z[0],b.z[0]);ship.y=ship.ty=L(a.z[1],b.z[1]);
      const st=new Map();for(let i=0;i<a.f.length;i+=6)st.set(a.f[i],i);foes=VW.merge(mF,a.q,b.q,7,u,(q,i)=>{const k=st.get(q[i]);return{boss:a.f[k+1],ty:a.f[k+2],t3:a.f[k+3],max:a.f[k+4],ph:a.f[k+5],by:q[i+2]}});
      for(const f of foes){const i=f.vi;f.hp=a.q[i+3];f.arm=a.q[i+4]?.2:0;f.fade=a.q[i+5]/20;f.mad=a.q[i+6]}
      shots=VW.merge(mS,a.s,b.s,4,u,(q,i)=>({big:q[i+3]===1,sg:q[i+3]===2}));eshots=VW.merge(mE,a.e,b.e,4,u,(q,i)=>({hot:q[i+3]}));pows=VW.merge(mW,a.w,b.w,4,u,(q,i)=>({k:PK[q[i+3]]}));
      let l,s;[heat,over,dbl,rapid,l,s,regN,lasN,sprN]=a.h;laser=!!l;spr=!!s;shipDead=!!a.d;banner=a.b?{s:a.b,life:1}:null};
     if(VW){VW.map=(px,py)=>[(px-VW.init.OX)/VW.init.S*S+OX,(py-VW.init.OY)/VW.init.S*S+OY];VW.on.bo=(x,y,big,col)=>booms.push({x,y,t:0,big,col:col||'#c3c9d9'});VW.on.bm=x=>beams.push({x,t:.22})}else startLv();
    const frame=now=>{if(!c.alive()){if(SG)SG.free();removeEventListener('keydown',kd);removeEventListener('keyup',kd);return}const dt=Math.min(.034,(now-last)/1000);last=now;
     if(A.clientWidth!==AW||A.clientHeight!==AH)fit();
     if(VW)vA(dt);else if(!ended){t+=dt;if(t>=LIMIT)end('הזמן נגמר');if(!ended)c.left(LIMIT-t);
      const SP=700;if(SJ.m){ship.tx+=SJ.m.dx*560*dt;ship.ty+=SJ.m.dy*560*dt}if(keys.ArrowLeft)ship.tx-=SP*dt;if(keys.ArrowRight)ship.tx+=SP*dt;if(keys.ArrowUp)ship.ty-=SP*dt;if(keys.ArrowDown)ship.ty+=SP*dt;ship.tx=Math.max(26,Math.min(W-26,ship.tx));ship.ty=Math.max(YMIN,Math.min(YMAX,ship.ty));ship.x+=(ship.tx-ship.x)*Math.min(1,dt*24);ship.y+=(ship.ty-ship.y)*Math.min(1,dt*24);
      dbl=Math.max(0,dbl-dt);rapid=Math.max(0,rapid-dt);
      for(const pw of pows){pw.y+=140*dt;if(Math.abs(pw.x-ship.x)<22&&Math.abs(pw.y-ship.y)<28){pw.y=H+99;usedPow=true;/* user 2026-12-10: one shared shot count for regular / laser / spread, kept when switching; catching the weapon you hold adds one (max 6) */const isW=pw.k==='laser'||pw.k==='reg'||pw.k==='spread'||pw.k==='plus',same=(pw.k==='laser'&&laser)||(pw.k==='reg'&&!laser&&!spr)||(pw.k==='spread'&&spr)||pw.k==='plus';let NN=Math.max(regN,lasN,sprN,1);if(same&&NN<6){NN++;const[fx,fy]=W2(ship.x,ship.y);FY.text(fx,fy-60,pw.k==='plus'?`+1 ירייה! ×${NN}`:pw.k==='laser'?`לייזר ×${NN} עד הסוף!`:pw.k==='spread'?`ירייה עוצמתית ×${NN} עד הסוף!`:`ירייה ×${NN} עד הסוף!`,{sz:22,d:1.4,c:'#ffd23f'})}if(isW){regN=lasN=sprN=NN}if(pw.k==='spread'){spr=true;laser=false}else if(pw.k==='laser'){laser=true;spr=false}else if(pw.k==='reg'){laser=false;spr=false}else if(pw.k==='rapid')rapid=10;else if(pw.k!=='plus')dbl=10;if(c.sun&&Math.max(regN,lasN,sprN)>=6&&window.unlockAch)unlockAch('ship_sun_x4');SFX.pluck&&SFX.pluck(880,.4);{const[fx,fy]=W2(ship.x,ship.y);FY.ring(fx,fy,{r:50,c:pw.k==='laser'?'#ff5df0':pw.k==='rapid'?'#7ee0ff':'#22e06b'});FY.stars(fx,fy,{n:6})}bP({x:ship.x,y:ship.y-30,t:0,col:PW[pw.k][0]})}}pows=pows.filter(pw=>pw.y<H+20);
      heat=Math.max(0,heat-COOL*dt);if(over>0){over-=dt;if(over<=0){over=0;heat=0}}
      const L=LV[lv];
      for(const f of foes){f.x+=(f.bx+Math.sin(t*.8+f.ph)*14-f.x)*Math.min(1,dt*3);f.y+=(f.by-f.y)*Math.min(1,dt*2.5);f.arm=Math.max(0,f.arm-dt);
       if(f.boss&&!banner){f.fade=Math.max(0,(f.fade||0)-dt);f.jt-=dt;if(f.jt<=0){f.jt=f.mad?rnd(2.4,3.8):rnd(3.5,5.5);bP({x:f.x,y:f.y,t:0,col:'#c3c9d9'});f.bx=f.x=rnd(110,W-110);f.by=f.y=rnd(80,150);f.fade=.5;SFX.whoosh&&SFX.whoosh()}
        // user 2026-12-10 (boss too easy): under half life he gets ANGRY: red, 7 bananas a throw, throws and jumps more often, faster bananas (numbers mine)
         if(!f.mad&&f.hp<=f.max/2){f.mad=1;f.tt=Math.min(f.tt,.6);{const[fx,fy]=W2(f.x,f.y);FY.text(fx,fy-60,'הבוס התעצבן!',{sz:30,d:1.4,c:'#ff4040'});FY.ring(fx,fy,{r:120,c:'#ff3b3b'})}FY.shake(.6);SFX.screech&&SFX.screech(.8)}
         f.tt-=dt;if(f.tt<=0&&f.fade<=0){f.tt=rnd(...L.th)*(f.mad?.6:1);const n=f.mad?7:3,bv=L.bs*(f.mad?1.15:1);if(eshots.length+n<=(f.mad?16:11)){f.arm=.35;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*(f.mad?.26:.32);eshots.push({x:f.x+a*30,y:f.y+40,v:bv*Math.cos(a),vx:bv*Math.sin(a)})}SFX.whoosh&&SFX.whoosh()}else f.tt=.5}continue}
       if(!banner&&f.y>f.by-20){f.tt-=dt;if(f.tt<=0){f.tt=rnd(...L.th);
        if(eshots.length>=MAXB)f.tt=.7;else{f.arm=.35;
         // user 2026-12-10: the 3-life gorillas look different and throw differently: 2 hot bananas aimed at the ship, slightly spread (mine)
         if(f.t3){const a0=Math.atan2(ship.x-f.x,Math.max(60,ship.y-f.y));for(const da of[-.13,.13])eshots.push({x:f.x,y:f.y+10,v:L.bs*Math.cos(a0+da),vx:L.bs*Math.sin(a0+da),hot:1})}
         else if(f.ty===2){const a=(Math.random()<.5?-1:1)*rnd(.45,.75);eshots.push({x:f.x,y:f.y+10,v:L.bs*.9*Math.cos(a),vx:L.bs*.9*Math.sin(a)})}
         else eshots.push({x:f.x-6,y:f.y+10,v:L.bs})}}}}
      const sv=rapid>0?950:620;for(const s of shots){if(s.g){s.x+=s.vx*sv*dt;s.y-=s.vy*sv*dt}else s.y-=sv*dt}
      for(const s of eshots){s.y+=s.v*dt;if(s.vx){s.x+=s.vx*dt;if(s.x<10){s.x=10;s.vx=Math.abs(s.vx)}if(s.x>W-10){s.x=W-10;s.vx=-Math.abs(s.vx)}}}
      for(const s of shots){for(const f of foes){if(f.hp>0&&Math.abs(s.x-f.x)<(f.boss?58:s.big?27:22)&&Math.abs(s.y-f.y)<(f.boss?60:24)){s.y=-99;hurt(f);if(s.big&&f.hp>0)hurt(f);break}}}
      foes=foes.filter(f=>f.hp>0);shots=shots.filter(s=>s.y>-20&&s.x>-20&&s.x<W+20);eshots=eshots.filter(s=>{if(Math.abs(s.x-ship.x)<18&&Math.abs(s.y-ship.y)<26){hitShip();return false}return s.y<H+10});
      if(!foes.length&&!ended){cleared++;SFX.monkey&&SFX.monkey();{const[fx,fy]=W2(W/2,H*.35);FY.confetti(fx,fy,{n:34})}if(cleared>=NL)end('כל השלבים נוקו!');else{lv++;startLv()}}
      c.info(LV[lv].boss?`שלב ${lv+1}/${NL} · בוס`:`שלב ${lv+1}/${NL} · גורילות: ${foes.length}`);c.live&&c.live(SHIPL(lv+1,kills,false))}
     for(const st of stars){st.y+=st.v*dt;if(st.y>H)st.y=0}
     x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,AW,AH);x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY);
     const G2=!!(SG&&SG.ok&&gDraw(dt));if(!G2){x.fillStyle='#0b0826';x.fillRect(0,0,W,H);x.fillStyle='#fff';for(const st of stars){x.globalAlpha=.4+st.s/4;x.fillRect(st.x,st.y,st.s,st.s)}x.globalAlpha=1;
     for(const f of foes)foe(f)}
     {const bo=foes.find(f=>f.boss);if(bo){const bw=300,bx=W/2-bw/2;x.fillStyle='#ffffff22';x.fillRect(bx,10,bw,10);x.fillStyle='#ff3b3b';x.fillRect(bx,10,bw*bo.hp/bo.max,10);x.strokeStyle='#fff';x.lineWidth=1.5;x.strokeRect(bx,10,bw,10);x.font='700 13px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText(`בוס גורילה ${bo.hp}/${bo.max}`,W/2,36)}}
     if(!G2){x.fillStyle=rapid>0?'#4fd1ff':'#ffd23f';for(const s of shots){if(s.big){x.save();x.shadowColor='#2fcf4a';x.shadowBlur=14;x.fillStyle='#3bff5a';x.beginPath();x.ellipse(s.x,s.y-3,6.5,13,0,0,7);x.fill();x.fillStyle='#eaffd0';x.beginPath();x.ellipse(s.x,s.y-5,2.8,7,0,0,7);x.fill();x.restore()}else if(s.sg){x.save();x.fillStyle='#3bff5a';x.shadowColor='#2fcf4a';x.shadowBlur=8;x.fillRect(s.x-2.5,s.y-8,5,12);x.restore()}else x.fillRect(s.x-2,s.y-8,4,12)}for(const s of eshots)banana(s.x,s.y,s.hot);
     for(const b of beams){b.t-=dt;const a=Math.max(0,b.t/.22);x.save();x.globalAlpha=a;x.shadowColor='#ff4fd8';x.shadowBlur=18;x.fillStyle='#ff4fd8';x.fillRect(b.x-5,0,10,ship.y-28);x.fillStyle='#fff';x.fillRect(b.x-1.5,0,3,ship.y-28);x.restore()}beams=beams.filter(b=>b.t>0);
     for(const pw of pows){const pc=PW[pw.k];x.save();x.translate(pw.x,pw.y);x.rotate(t*3);x.fillStyle=pc[0];x.shadowColor=pc[0];x.shadowBlur=12;x.beginPath();for(let j=0;j<10;j++){const rr=j%2?6:13,aa=j*Math.PI/5;x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.fill();x.restore();x.font='700 12px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#1d2340';x.fillText(pc[1],pw.x,pw.y+4)}
     drawShip()}
     if(!shipDead){const tags=[];if(laser)tags.push([lasN>1?`⚡ לייזר ×${lasN}`:'⚡ לייזר','#ff4fd8']);else if(spr)tags.push([`◆ ×${sprN}`,'#2fcf4a']);else if(regN>1)tags.push([`• ×${regN}`,'#ffd23f']);if(dbl>0)tags.push([`×2 ${Math.ceil(dbl)}`,'#7dff9a']);if(rapid>0)tags.push([`» ${Math.ceil(rapid)}`,'#4fd1ff']);
      x.font='700 14px GalG,GalSans,sans-serif';x.textAlign='center';tags.forEach((g,i)=>{x.fillStyle=g[1];x.fillText(g[0],ship.x+(i-(tags.length-1)/2)*62,ship.y-42)})}
     {const bw=160,bx=W/2-bw/2,by=H-10;x.fillStyle='#ffffff22';x.fillRect(bx,by,bw,6);x.fillStyle=over>0?(Math.floor(t*8)%2?'#ff3b3b':'#ff9a1f'):heat>70?'#ff7a1f':'#7dff9a';x.fillRect(bx,by,bw*(over>0?over/3:heat/100),6);
      if(over>0){x.font='700 15px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#ff5a5a';x.fillText(`המשגר התחמם! ${over.toFixed(1)}`,W/2,by-8)}}
     if(!G2){for(const b of booms){b.t+=dt;const k=b.t/.4;if(k>=1)continue;x.globalAlpha=1-k;x.fillStyle=b.big?'#ff7a1f':b.col;for(let i=0;i<8;i++){const a=i*.785;x.beginPath();x.arc(b.x+Math.cos(a)*k*(b.big?40:26),b.y+Math.sin(a)*k*(b.big?40:26),3.5,0,7);x.fill()}x.globalAlpha=1}booms=booms.filter(b=>b.t<.4)}
     if(banner){banner.life-=dt;x.save();x.globalAlpha=Math.min(1,banner.life*2);x.font='700 46px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText(banner.s,W/2,H*.5);x.fillText(banner.s,W/2,H*.5);x.restore();if(banner.life<=0)banner=null}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
