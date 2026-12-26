/* mini-game "race": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {frRng,shuffle,FX,STG,PLAYERS,rnd,OUT,SFX,SKF,mheadDir,pinfo,music2,m2vol}=__K;
window.__GP['race']=function(c){
    const A=c.arena,LAPS=c.sun?5:3,NPT=240,RW=12;
    const TRACKS=[
     {name:'אובל',pts:Array.from({length:12},(_,i)=>[50+36*Math.cos(i/12*6.283),70+54*Math.sin(i/12*6.283)]),grass:'#5cbf62'},
     {name:'כליה',pts:[[22,18],[78,18],[86,52],[58,72],[86,94],[78,124],[22,124],[14,70]],grass:'#7cc35a'},
     {name:'פינה',pts:[[16,16],[46,16],[48,74],[84,80],[86,124],[16,124]],grass:'#d9c27a'},
     {name:'נחש',pts:[[16,16],[84,16],[84,44],[34,48],[34,70],[84,74],[84,124],[16,124]],grass:'#4fb08a'},
     {name:'מחומש',pts:[[50,12],[88,58],[72,128],[28,128],[12,58]],grass:'#9bc95a'}];
    TRACKS.forEach(t=>t.pts=t.pts.map(([a,b])=>[b,100-a]));const WX=140,WY=100,VF=.45,BM=6,GM=44;/* landscape: x<->y */
    // random track, never the same as last time on this device
    let lastT=-1;try{lastT=+(localStorage.getItem('minigames.lastTrack')??-1)}catch(e){}
    const pick=[0,1,2,3,4].filter(i=>c.room||i!==lastT),TI=c.room&&__K.M&&__K.M.room?Math.floor(frRng((__K.M.room.seed^(__K.M.k+11)*40503)>>>0)()*5):pick[Math.floor(Math.random()*pick.length)],T=TRACKS[TI];try{localStorage.setItem('minigames.lastTrack',TI)}catch(e){}
    // smooth closed Catmull-Rom curve, resampled to NPT evenly spaced points
    const cr=(p0,p1,p2,p3,t)=>[0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t*t*t));
    const dense=[];const P0=T.pts,n0=P0.length;for(let i=0;i<n0;i++)for(let j=0;j<30;j++)dense.push(cr(P0[(i-1+n0)%n0],P0[i],P0[(i+1)%n0],P0[(i+2)%n0],j/30));
    let L=0;const acc=[0];for(let i=1;i<=dense.length;i++){const a=dense[i-1],b=dense[i%dense.length];L+=Math.hypot(b[0]-a[0],b[1]-a[1]);acc.push(L)}
    const C=[];for(let k=0,j=0;k<NPT;k++){const d=k/NPT*L;while(acc[j+1]<d)j++;const a=dense[j],b=dense[(j+1)%dense.length],f=(d-acc[j])/((acc[j+1]-acc[j])||1);C.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
    const dir=i=>{const a=C[(i-1+NPT)%NPT],b=C[(i+1)%NPT];return Math.atan2(b[1]-a[1],b[0]-a[0])};
    // barriers on the outside of every turn: WALL[i] = side (+1/-1 along the right-hand normal) or 0
    const WOFF=RW/2+2;const WALL=C.map((_,i)=>{let k=dir((i+7)%NPT)-dir((i-7+NPT)%NPT);k=Math.atan2(Math.sin(k),Math.cos(k));return Math.abs(k)>.3?-Math.sign(k):0});
    for(let pass=0;pass<2;pass++){const w=WALL.slice();for(let i=0;i<NPT;i++)if(!w[i]){const a=w[(i-3+NPT)%NPT],b=w[(i+3)%NPT];if(a&&a===b)WALL[i]=a}}
    // sun version (user): some barrier runs are spiked; touching one stops the car for a second (the shield protects)
    const SPIKE=C.map(()=>0);if(c.sun){let i0=WALL.findIndex(v=>!v);if(i0<0)i0=0;const runs=[];let cur=null;
     for(let k=0;k<NPT;k++){const i=(i0+k)%NPT;if(WALL[i]){if(!cur){cur=[];runs.push(cur)}cur.push(i)}else cur=null}
     const pick=shuffle(runs);pick.forEach((run,n)=>{if(n===0||Math.random()<.4)run.forEach(i=>SPIKE[i]=1)})}
    A.style.background=T.grass;A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,S=1,OX=0,OY=0,bg=null,BK=1,camX=WX/2,camY=WY/2,camOn=false;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);S=Math.max(Math.sqrt(W*H/(VF*WX*WY)),Math.min(W/(WX+2*BM),H/(WY+2*BM)));OX=(W-WX*S)/2;OY=(H-WY*S)/2;camOn=false;bg=null};const bgMk=()=>{
     /* the track picture covers the whole world once (capped size), and each frame copies the part the camera sees */BK=Math.min(dpr*S,4200/(WX+2*GM));bg=document.createElement('canvas');bg.width=Math.ceil((WX+2*GM)*BK);bg.height=Math.ceil((WY+2*GM)*BK);const b=bg.getContext('2d');b.setTransform(BK,0,0,BK,GM*BK,GM*BK);
     b.fillStyle=T.grass;b.fillRect(-GM-2,-GM-2,WX+2*GM+4,WY+2*GM+4);{let sd=(TI+3)*9301;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;const out=(x0,y0,m)=>x0<-m||x0>WX+m||y0<-m||y0>WY+m;b.fillStyle='#0000000d';for(let k=0;k<420;k++){const px=rr()*(WX+2*GM)-GM,py=rr()*(WY+2*GM)-GM;if(!out(px,py,2))continue;b.beginPath();b.arc(px,py,1.2,0,7);b.fill()}for(let k=0;k<150;k++){const px=rr()*(WX+2*GM)-GM,py=rr()*(WY+2*GM)-GM;if(!out(px,py,6))continue;const ty=rr();b.save();b.translate(px,py);if(ty<.32){const r=2.6+rr()*1.8;b.fillStyle='#00000026';b.beginPath();b.ellipse(.8,1.2,r,r*.8,0,0,7);b.fill();b.fillStyle='#2f7a34';b.beginPath();b.arc(0,0,r,0,7);b.fill();b.fillStyle='#3f9a44';b.beginPath();b.arc(-r*.25,-r*.25,r*.65,0,7);b.fill();b.fillStyle='#5cb85f';b.beginPath();b.arc(-r*.4,-r*.4,r*.3,0,7);b.fill()}else if(ty<.55){b.fillStyle='#3d8f3f';for(const [a,c2] of [[-1,0],[1,.2],[0,-.8]]){b.beginPath();b.arc(a*1.1,c2,1.3,0,7);b.fill()}}else if(ty<.7){const r=1+rr()*1.2;b.fillStyle='#00000022';b.beginPath();b.ellipse(.4,.5,r*1.2,r*.8,0,0,7);b.fill();b.fillStyle='#9a9aa4';b.beginPath();b.ellipse(0,0,r*1.2,r*.85,0,0,7);b.fill();b.fillStyle='#b8b8c2';b.beginPath();b.ellipse(-r*.3,-r*.3,r*.5,r*.35,0,0,7);b.fill()}else{const cc=['#ffd23f','#ff6b8a','#ffffff','#b48cff'][Math.floor(rr()*4)];b.fillStyle=cc;for(let f=0;f<4;f++){b.beginPath();b.arc((rr()-.5)*3,(rr()-.5)*3,.45,0,7);b.fill()}}b.restore()}}b.fillStyle='#0000000d';for(let i=0;i<160;i++){b.beginPath();b.arc((i*37)%(WX+4)-2,(i*53)%(WY+4)-2,1.2,0,7);b.fill()}
     const path=()=>{b.beginPath();C.forEach((p,i)=>b[i?'lineTo':'moveTo'](...p));b.closePath()};b.lineJoin='round';
     path();b.strokeStyle='#fff';b.lineWidth=RW+2.4;b.stroke();path();b.strokeStyle='#e8443a';b.setLineDash([2.5,2.5]);b.stroke();b.setLineDash([]);
     path();b.strokeStyle='#4a4f5c';b.lineWidth=RW;b.stroke();path();b.strokeStyle='#ffffff55';b.lineWidth=.5;b.setLineDash([3,3]);b.stroke();b.setLineDash([]);
     for(let i=0;i<NPT;i++){const sd=WALL[i];if(!sd)continue;const j=(i+1)%NPT;if(WALL[j]!==sd)continue;
      const pt=k=>{const a=dir(k);return[C[k][0]-Math.sin(a)*WOFF*sd,C[k][1]+Math.cos(a)*WOFF*sd]};const p1=pt(i),p2=pt(j);
      b.lineCap='butt';b.strokeStyle='#2b2f3a';b.lineWidth=2.4;b.beginPath();b.moveTo(...p1);b.lineTo(...p2);b.stroke();
      b.strokeStyle=SPIKE[i]?(i%4<2?'#9aa3b8':'#5b6178'):i%4<2?'#f4f4f4':'#e8443a';b.lineWidth=1.6;b.beginPath();b.moveTo(...p1);b.lineTo(...p2);b.stroke();
      if(SPIKE[i]&&i%2===0){const a=dir(i),nx=Math.sin(a)*sd,ny=-Math.cos(a)*sd,mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2,tx=Math.cos(a),ty=Math.sin(a);b.fillStyle='#d8dce8';b.strokeStyle='#2b2f3a';b.lineWidth=.3;b.beginPath();b.moveTo(mx-tx*.9,my-ty*.9);b.lineTo(mx+nx*2.2,my+ny*2.2);b.lineTo(mx+tx*.9,my+ty*.9);b.closePath();b.fill();b.stroke()}}
     const s=C[0],a=dir(0);b.save();b.translate(...s);b.rotate(a+Math.PI/2);for(let i=0;i<8;i++)for(let j=0;j<2;j++){b.fillStyle=(i+j)%2?'#fff':'#1d2340';b.fillRect(-RW/2+i*RW/8,-1+j,RW/8,1)}b.restore();
     b.fillStyle='#ffffffcc';b.font='bold 5px GalG,GalSans,sans-serif';b.textAlign='center';b.fillText(T.name,WX/2,WY+3.6)};fit();
    /* follow camera: my car in the middle, stops at the world edge (BM margin) *//* after my finish the other cars are drawn as they were up to 2 s ago */const WH=[[],[],[],[]],wD=()=>c.room&&cars[0].done!=null?Math.min(2,Math.max(0,t-cars[0].done)*.5):0,wGet=cr=>{const w=wD();if(w<.05||!cr.pi)return null;if(netR(cr)){const g=c.room.view(cr.pi,w);return g&&{x:g.x,y:g.y,a:g.a,vx:g.vx,vy:g.vy,lap:g.l,idx:g.i,done:g.d>=0?g.d:null,boost:g.b?.1:0,shield:g.sh?.2:0,stun:g.st?.1:0}}const H=WH[cr.pi];while(H.length>1&&H[1].t<=t-w)H.shift();const p=H[0],q=H[1];if(!p||!q)return p||null;const u=Math.max(0,Math.min(1,(t-w-p.t)/(q.t-p.t||1)));return{...p,x:p.x+(q.x-p.x)*u,y:p.y+(q.y-p.y)*u,a:p.a+Math.atan2(Math.sin(q.a-p.a),Math.cos(q.a-p.a))*u}},wRec=()=>{if(c.room)for(const cr of cars)if(cr.pi&&!netR(cr)){const H=WH[cr.pi];H.push({t,x:cr.x,y:cr.y,a:cr.a,vx:cr.vx,vy:cr.vy,lap:cr.lap,idx:cr.idx,done:cr.done,boost:cr.boost,shield:cr.shield,stun:cr.stun});if(H.length>200)H.shift()}},wSwap=()=>{const L=[];for(const cr of cars){const v=wGet(cr);if(!v)continue;const o={};for(const e in v)if(e!=='t'){o[e]=cr[e];cr[e]=v[e]}L.push([cr,o])}return()=>{for(const[cr,o]of L)Object.assign(cr,o)}};
    const camUp=dt=>{const me=cars[0];if(!me)return;if(me.done!=null||ended){const Sf=Math.min(W/(WX+2*BM),H/(WY+2*BM)),k=Math.min(1,dt*1.6);S+=(Sf-S)*k;camX+=(WX/2-camX)*k;camY+=(WY/2-camY)*k;OX=W/2-camX*S;OY=H/2-camY*S;return}const tx=me.x+(me.vx||0)*.35,ty=me.y+(me.vy||0)*.35;if(!camOn){camX=tx;camY=ty;camOn=true}else{const k=Math.min(1,dt*6);camX+=(tx-camX)*k;camY+=(ty-camY)*k}
     const VW=W/S,VH=H/S,cl=(v,V,L)=>V>=L+2*GM?L/2:Math.max(V/2-GM,Math.min(L-V/2+GM,v));camX=cl(camX,VW,WX);camY=cl(camY,VH,WY);OX=W/2-camX*S;OY=H/2-camY*S};
    const mini=()=>{x.setTransform(dpr,0,0,dpr,0,0);const mw=Math.min(110,W*.16),k=mw/WX,mh=WY*k,mx=8,my=H-mh-8;x.globalAlpha=.7;x.fillStyle='#0b1a10';x.beginPath();x.roundRect?x.roundRect(mx-4,my-4,mw+8,mh+8,6):x.rect(mx-4,my-4,mw+8,mh+8);x.fill();x.globalAlpha=.9;x.strokeStyle='#cfd3dc';x.lineWidth=3;x.lineJoin='round';x.beginPath();C.forEach((p,i)=>x[i?'lineTo':'moveTo'](mx+p[0]*k,my+p[1]*k));x.closePath();x.stroke();
     cars.slice().reverse().forEach(cr=>{x.fillStyle=COLS[cr.pi]||'#fff';x.strokeStyle=cr.pi===0?'#fff':'#0008';x.lineWidth=cr.pi===0?1.6:1;x.beginPath();x.arc(mx+cr.x*k,my+cr.y*k,cr.pi===0?3.4:2.6,0,7);x.fill();x.stroke()});x.globalAlpha=1;x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY)};
    const COLS=PLAYERS.map(p=>p.color);
    const cars=PLAYERS.map((p,i)=>{const gi=(c.room&&c.room.seat?c.room.seat(i):i),k=(NPT-4-Math.floor(gi/2)*5)%NPT,a=dir(k),side=(gi%2?1:-1)*2.8;
     return{pi:i,col:COLS[i],x:C[k][0]-Math.sin(a)*side,y:C[k][1]+Math.cos(a)*side,a,vx:0,vy:0,idx:k,lap:-1,sec:[0,0,0,0],done:null,skill:rnd(.9,.97),wob:rnd(0,6)}});
    cars.forEach(cr=>cr.lap=0);
    /* LEVEL 3 (user 2026-12-15): in a room the host runs the bots and puts the bananas on the track for everyone; traps and missiles are shared; a hit counts on the hit car's own phone (the host for bots), which tells everyone. Choices mine */
    const LV=c.room&&c.room.msg?c.room:null,gsR=i=>LV?LV.seat(i):i,ownR=cr=>!LV||cr.pi===0||(!LV.real(cr.pi)&&LV.host),netR=cr=>!!LV&&cr.pi!==0&&!ownR(cr);let rN=0;
    const LT=2.4;let ovLap=-1,ovWorst=0,myHits=0,fartT=0,light=0,t=0,last=performance.now(),ended=false,skids=[],dust=[],finished=[],fGr=0,boosts=[],nextBoost=rnd(3.5,5.5),traps=[],missiles=[];const SUN=!!c.sun,ITEMS=['boost','shield','trap','missile'];
    // ---- sound (made in the browser): player engine follows speed, a quieter engine for the other cars, tyre screech on drift, thud on barriers ----
    const SND={};const sndInit=()=>{if(SND.ac)return;try{const ac=new (window.AudioContext||window.webkitAudioContext)();SND.ac=ac;const out=ac.createGain();out.gain.value=.5;out.connect(OUT(ac));
      const eng=(type,vol)=>{const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type=type;o2.type='square';f.type='lowpass';f.frequency.value=700;g.gain.value=0;
       o.connect(f);o2.connect(f);f.connect(g).connect(out);o.start();o2.start();return{o,o2,f,g,vol}};
      SND.me=eng('sawtooth',.22);SND.bots=eng('sawtooth',.07);
      const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.noise=nb;
      const ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=6;const sg=ac.createGain();sg.gain.value=0;
      ns.connect(bp).connect(sg).connect(out);ns.start();SND.scr=sg;SND.out=out;if(ac.state==='suspended')ac.resume()}catch(e){}};
    const setEng=(e,sp,thr)=>{const ac=SND.ac,tt=ac.currentTime,f=38+sp*4.2;e.o.frequency.setTargetAtTime(f,tt,.05);e.o2.frequency.setTargetAtTime(f*.5,tt,.05);e.f.frequency.setTargetAtTime(400+sp*30+thr*400,tt,.05);e.g.gain.setTargetAtTime(e.vol*(fartT>0?.15:1)*(.35+.65*Math.min(1,sp/40))*(.6+.4*Math.abs(thr)),tt,.08)};
    const thud=v=>{const ac=SND.ac;if(!ac)return;try{const s=ac.createBufferSource();s.buffer=SND.noise;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=300;const g=ac.createGain();g.gain.setValueAtTime(Math.min(.6,v/30),ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.25);s.connect(f).connect(g).connect(SND.out);s.start();s.stop(ac.currentTime+.3)}catch(e){}};
    const sndStop=()=>{if(!SND.ac)return;try{SND.out.gain.setTargetAtTime(0,SND.ac.currentTime,.15);{const ac=SND.ac;setTimeout(()=>{try{ac.close()}catch(e){}},800)}}catch(e){}SND.ac=null};
    sndInit();
    // phone: floating touch joystick (drive toward the drag direction); desktop: arrow keys (up gas, down brake/reverse, sides steer)
    let joy=null;const JR=46;
    /* phones (user 2026-12-23): drives by itself; hold the right / left half to turn, both to reverse. The turn grows while the finger stays, so a short touch is a small correction */
    const TWO=!!window.PHONE,TF=new Map();let tSt=0,tRev=0;const sides=()=>{let l=0,r=0;for(const v of TF.values())v<0?l=1:r=1;return[l,r]};
    const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    const itemBtn=()=>TWO?[A.clientWidth-50,A.clientHeight*.4,32]:[A.clientWidth-52,A.clientHeight-52,34];
    cv.onpointerdown=e=>{e.preventDefault();if(SUN){const[px,py]=at(e),[bx,by,br]=itemBtn();if(Math.hypot(px-bx,py-by)<br+6){useItem(cars[0]);return}}sndInit();if(SND.ac&&SND.ac.state==='suspended')SND.ac.resume();/* a new touch always takes over (stuck stick fix) */try{cv.setPointerCapture(e.pointerId)}catch(_){}const[px,py]=at(e);if(TWO){TF.set(e.pointerId,px<A.clientWidth/2?-1:1);return}joy={id:e.pointerId,ox:px,oy:py,dx:0,dy:0}};
    cv.onpointermove=e=>{if(TWO){if(TF.has(e.pointerId)){const d=at(e)[0]-A.clientWidth/2;if(Math.abs(d)>14)TF.set(e.pointerId,d<0?-1:1)}return}if(!joy||e.pointerId!==joy.id)return;const[px,py]=at(e);let dx=px-joy.ox,dy=py-joy.oy;const l=Math.hypot(dx,dy);if(l>JR){dx*=JR/l;dy*=JR/l}joy.dx=dx;joy.dy=dy};
    cv.onpointerup=cv.onpointercancel=e=>{TF.delete(e.pointerId);if(joy&&e.pointerId===joy.id)joy=null};
    const keys={};const kd=e=>{if(!c.alive()){off();return}sndInit();if(SND.ac&&SND.ac.state==='suspended')SND.ac.resume();if(e.code==='Space'){e.preventDefault();if(e.type==='keydown'&&!e.repeat&&SUN)useItem(cars[0]);return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','KeyW','KeyS'].includes(e.code)){e.preventDefault();keys[e.code]=e.type==='keydown'}};
    const input=(cr,dt)=>{if(TWO){const[l,r]=sides();
      if(l&&r){tRev=.14;tSt=0;return[0,-.7]}
      if(tRev>0){/* the second finger leaves a moment later: that is not a turn */tRev-=dt;return[0,l||r?0:1]}
      const w=r-l;if(!w)tSt*=Math.exp(-dt*22);else{if(tSt*w<.22)tSt=.22*w;tSt+=(w-tSt)*(1-Math.exp(-dt*6))}
      return[tSt,1-.15*Math.max(0,Math.abs(tSt)-.5)]}
     if(joy){const m=Math.hypot(joy.dx,joy.dy)/JR;if(m<.15)return[0,0];let da=Math.atan2(joy.dy,joy.dx)-cr.a;da=Math.atan2(Math.sin(da),Math.cos(da));
      return[Math.max(-1,Math.min(1,da*2.5)),Math.abs(da)>2.2?-.6*m:m*(1-Math.min(.5,Math.abs(da)/3))]}
     const st=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),th=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?.6:0);return[st,th]};
    addEventListener('keydown',kd);addEventListener('keyup',kd);const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd);sndStop()};
    // user 2026-12-10 (snake track): a short cut across the grass to a later stretch of road must count. The local search alone kept the car
    // "on" the old stretch, so the road it landed on counted as grass and it was sent back. Now: distance to ANY road decides grass, and the
    // position jumps forward to the stretch the car is really on (up to 40% of a lap ahead); sections in between are ticked (no checkpoint there)
    const near=cr=>{let best=cr.idx,bd=1e9,gi=0,gd=1e9;for(let d=-12;d<=20;d++){const i=(cr.idx+d+NPT)%NPT,q=C[i],dd=(q[0]-cr.x)**2+(q[1]-cr.y)**2;if(dd<bd){bd=dd;best=i}}
     for(let i=0;i<NPT;i+=2){const q=C[i],dd=(q[0]-cr.x)**2+(q[1]-cr.y)**2;if(dd<gd){gd=dd;gi=i}}
     if(Math.sqrt(gd)<Math.sqrt(bd)-2&&Math.sqrt(gd)<RW/2+.6){const f=(gi-cr.idx+NPT)%NPT;if(f>0&&f<=NPT*.4){best=gi;bd=gd}}return[best,Math.sqrt(Math.min(bd,gd))]};
    const MAXV=52;
    /* a missile bends once, a little, toward the nearest car it can really reach (ahead, near, no barrier between). The phone that fires decides the bend and sends it, so everyone sees the same path; it does not chase */
    const BARS=[];for(let i=0;i<NPT;i++){const sd=WALL[i],j=(i+1)%NPT;if(!sd||WALL[j]!==sd)continue;const q=k=>{const a=dir(k);return[C[k][0]-Math.sin(a)*WOFF*sd,C[k][1]+Math.cos(a)*WOFF*sd]};BARS.push([...q(i),...q(j)])}
    const barred=(x0,y0,x1,y1)=>{const o=(ax,ay,bx,by,px,py)=>(bx-ax)*(py-ay)-(by-ay)*(px-ax);return BARS.some(b=>o(x0,y0,x1,y1,b[0],b[1])*o(x0,y0,x1,y1,b[2],b[3])<0&&o(b[0],b[1],b[2],b[3],x0,y0)*o(b[0],b[1],b[2],b[3],x1,y1)<0)};
    const MBEND=.17,bend=cr=>{const X=cr.x+Math.cos(cr.a)*4,Y=cr.y+Math.sin(cr.a)*4;let bd=60,b=0;for(const o of cars){if(o===cr||parked(o))continue;const d=Math.hypot(o.x-X,o.y-Y);if(d<4||d>=bd)continue;const tt=d/95,ox=o.x+(o.vx||0)*tt,oy=o.y+(o.vy||0)*tt;let da=Math.atan2(oy-Y,ox-X)-cr.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.3||barred(X,Y,ox,oy))continue;bd=d;b=Math.max(-MBEND,Math.min(MBEND,da*.85))}return b};
    /* user 2026-12-26: a player's missile (not the bots') follows the nearest car ahead that it can reach; the limited turn lets it miss sometimes */
    const MTURN=2.5,lock=cr=>{const X=cr.x+Math.cos(cr.a)*4,Y=cr.y+Math.sin(cr.a)*4;let bd=90,g=null;for(const o of cars){if(o===cr||parked(o))continue;const d=Math.hypot(o.x-X,o.y-Y);if(d<4||d>=bd)continue;const tt=d/95,ox=o.x+(o.vx||0)*tt,oy=o.y+(o.vy||0)*tt,da=Math.atan2(oy-Y,ox-X)-cr.a;if(Math.abs(Math.atan2(Math.sin(da),Math.cos(da)))>.6||barred(X,Y,ox,oy))continue;bd=d;g=o}return g};
    const useItem=(cr,rid,rb,rg)=>{if(!cr.item||cr.stun>0||parked(cr))return;const fx=Math.cos(cr.a),fy=Math.sin(cr.a),id=rid||(LV?gsR(cr.pi)*100000+(++rN):0),bn=cr.item!=='missile'?0:rid?Math.max(-MBEND,Math.min(MBEND,+rb||0)):+bend(cr).toFixed(3);const tg=cr.item!=='missile'?null:rid?rg:cr.pi===0?lock(cr):null;if(LV&&!rid)LV.msg('ui',{...(tg?{g:gsR(tg.pi)}:{}),b:bn,s:gsR(cr.pi),k:cr.item,id,x:+cr.x.toFixed(2),y:+cr.y.toFixed(2),a:+cr.a.toFixed(3)});
     if(cr.item==='trap')traps.push({x:cr.x-fx*4.5,y:cr.y-fy*4.5,owner:cr,arm:.6,id});
     else missiles.push({x:cr.x+fx*4,y:cr.y+fy*4,vx:fx*95,vy:fy*95,a:cr.a,b:tg?0:bn,tg,owner:cr,life:2.2,id});
     if(cr.pi===0)SFX.whoosh();cr.item=null;cr.itemT=0};
    const W2=(wx,wy)=>[wx*S+OX,wy*S+OY];
    const flyM=(m,dt)=>{/* small steps so a fast missile never jumps over a car */const n=Math.max(1,Math.ceil(dt*95/1.5));for(let q=0;q<n&&!m.dead;q++){if(m.tg){const o=m.tg,tt=Math.hypot(o.x-m.x,o.y-m.y)/95;let da=Math.atan2(o.y+(o.vy||0)*tt-m.y,o.x+(o.vx||0)*tt-m.x)-m.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(parked(o)||Math.abs(da)>1.3)m.tg=null;else{const w=MTURN*dt/n;m.a+=Math.max(-w,Math.min(w,da*Math.min(1,12*dt/n)));m.vx=Math.cos(m.a)*95;m.vy=Math.sin(m.a)*95}}if(m.b){const w=Math.sign(m.b)*Math.min(Math.abs(m.b),dt/n*.9);m.b-=w;if(Math.abs(m.b)<1e-6)m.b=0;m.a+=w;m.vx=Math.cos(m.a)*95;m.vy=Math.sin(m.a)*95}m.x+=m.vx*dt/n;m.y+=m.vy*dt/n;for(const cr of cars)if(!m.dead&&cr!==m.owner&&!netR(cr)&&!parked(cr)&&Math.hypot(cr.x-m.x,cr.y-m.y)<2.8){m.dead=true;if(LV)LV.msg('hx',{id:m.id,v:gsR(cr.pi)});hitCar(cr,m.owner);for(let q=0;q<10;q++)dust.push({x:m.x,y:m.y,vx:rnd(-20,20),vy:rnd(-20,20),r:1,life:.4,col:q%2?'#ff7a2f':'#ffd23f'})}}};
    const hitCar=(cr,src)=>{{const[fx,fy]=W2(cr.x,cr.y);if(cr.shield>0){FY.ring(fx,fy,{r:34,c:'#5bc0ff'})}else{FY.burst(fx,fy,{n:cr.pi?10:18,c:['#ffd23f','#ff7a1f','#fff'],sp:200,s:3.5});FY.smoke(fx,fy,{n:4});if(cr.pi===0){FY.shake(.6);FY.flash('#ff7a1f',.3)}}}if(cr.shield>0){if(cr.pi===0)SFX.click();return}if(src&&src.pi===0&&cr.pi!==0){myHits++;if(SUN&&myHits>=3&&window.unlockAch)unlockAch('race_sun_hit3')}cr.stun=1;if(cr.pi===0){SFX.boom()}else if(src&&src.pi===0)SFX.pop()};
    const parked=cr=>cr.done!=null&&t-cr.done>.5;
    if(LV)LV.onMsg((j,ty,d,ago)=>{if(!d||ended)return;const C2=v=>cars[LV.loc(v)];
     if(ty==='ui'){const cr=C2(d.s);if(cr){const o={x:cr.x,y:cr.y,a:cr.a,it:cr.item,st:cr.stun};cr.x=+d.x;cr.y=+d.y;cr.a=+d.a;cr.item=d.k;cr.stun=0;const pk=cr.done;cr.done=null;const ml=missiles.length;useItem(cr,d.id,d.b,d.g!=null&&C2(d.g)!==cr?C2(d.g):null);if(missiles.length>ml){/* it was fired a moment ago: bring it to the present */const m=missiles[ml],g=Math.min(.35,ago||0);m.life-=g;flyM(m,g)}else{const tr=traps[traps.length-1];if(tr&&tr.id===d.id)tr.arm-=ago||0}cr.done=pk;cr.x=o.x;cr.y=o.y;cr.a=o.a;cr.stun=o.st}}
     else if(ty==='hx'){const q=traps.find(o=>o.id===d.id)||missiles.find(o=>o.id===d.id),cr=C2(d.v);if(q&&!q.dead){q.dead=true;if(cr){hitCar(cr,q.owner);if(netR(cr))cr.stun=0}}}
     else if(ty==='bs'){if(!boosts.some(o=>o.id===d.id))boosts.push({x:+d.x,y:+d.y,life:12,ph:0,k:d.k,id:d.id})}
     else if(ty==='bg'){const b=boosts.find(o=>o.id===d.id);if(b)b.got=true}});
    /* user 2026-12-10 (22:49): race clock now COUNTS DOWN about a minute; at 0:00 the race ends and unfinished cars rank by progress. Normal 60 s (bots finish 4 laps in ~36-40 s), sun 90 s for 6 laps (mine). Digital look like car soccer, red in the last 10 s */
    const RCAP=c.sun?90:60;{const ck=document.createElement('div');/* user 2026-12-12: the centred clock covered the track on a phone; now a small clock in the top-left corner (grass) */ck.style.cssText='position:absolute;top:6px;left:6px;transform:scale(.58);transform-origin:top left;z-index:4;pointer-events:none;opacity:.92';ck.innerHTML='<span class="dclk"><span class="dgh">8:88</span><span class="dv" id="raceT">'+(c.sun?'1:30':'1:00')+'</span></span>';A.appendChild(ck)}
    const step=(cr,dt)=>{cr.shield=Math.max(0,(cr.shield||0)-dt);
     if(cr.stun>0&&!parked(cr)){cr.stun-=dt;const k=Math.exp(-dt*12);cr.vx*=k;cr.vy*=k;cr.x+=cr.vx*dt;cr.y+=cr.vy*dt;cr.a+=dt*7;cr.lat=0;cr.thr=0;if(cr.stun<=0&&cr.pi!==0){const q=C[cr.idx];cr.a=dir(cr.idx);cr.x+=(q[0]-cr.x)*.5;cr.y+=(q[1]-cr.y)*.5}return}
     if(parked(cr)){const k=Math.exp(-dt*10);cr.vx*=k;cr.vy*=k;cr.x+=cr.vx*dt;cr.y+=cr.vy*dt;cr.lat=0;cr.thr=0;return}const[ni,dist]=near(cr),off=dist>RW/2+.6;
     if(!cr.done){const pi=cr.idx;cr.idx=ni;{const f=(ni-pi+NPT)%NPT;if(f>0&&f<=NPT*.4)for(let k=1;k<=f;k++)cr.sec[Math.floor(((pi+k)%NPT)/(NPT/4))]=1}cr.sec[Math.floor(ni/(NPT/4))]=1;
      if(pi>NPT*.8&&ni<NPT*.2){if(cr.sec.every(Boolean)){cr.lap++;cr.sec=[0,0,0,0];cr.sec[0]=1;if(cr.pi===0){const[fx,fy]=W2(cr.x,cr.y);if(cr.lap<LAPS)FY.text(fx,fy-40,cr.lap===LAPS-1?'הקפה אחרונה!':`הקפה ${cr.lap+1}`,{c:'#fff',sz:26,d:1.3});else{FY.confetti(fx,fy-20,{n:40});FY.text(fx,fy-50,'סיום!',{sz:32,d:1.5})}}if(cr.lap>=LAPS){cr.done=t;finished.push(cr);if(LV)finished.sort((a,b)=>a.done-b.done||gsR(a.pi)-gsR(b.pi))}}}
      else if(pi<NPT*.2&&ni>NPT*.8)cr.sec=[0,0,0,0]}
     // grass rule (user 2026-12-09): a short cut across the grass is fine, but a full second on the grass in a row puts the car back on the road
     // at the last spot before it left, facing the driving direction (lap/sections restored too); bots follow the same rule
     if(!off){cr.offT=0;cr.safe={i:cr.idx,lap:cr.lap,sec:cr.sec.slice()}}
     else if(cr.done==null){cr.offT=(cr.offT||0)+dt;if(cr.offT>=2.5&&cr.safe){const sv=cr.safe;cr.x=C[sv.i][0];cr.y=C[sv.i][1];cr.a=dir(sv.i);cr.vx=cr.vy=0;cr.lat=0;cr.thr=0;cr.idx=sv.i;cr.lap=sv.lap;cr.sec=sv.sec.slice();cr.offT=0;
      for(let q=0;q<10;q++)dust.push({x:cr.x+rnd(-2,2),y:cr.y+rnd(-2,2),vx:rnd(-6,6),vy:rnd(-6,6),r:rnd(.8,1.6),life:.5,col:'#ffffff'});if(cr.pi===0)SFX.whoosh();return}}
     /* bot stuck guard (user 2026-12-10: bots stuck on the sun spikes): a bot slower than 3 for 1.5 s goes back to the road centre, facing forward */
     if(cr.pi!==0&&cr.done==null){if(Math.hypot(cr.vx,cr.vy)<3)cr.slowT=(cr.slowT||0)+dt;else cr.slowT=0;if(cr.slowT>1.5){cr.slowT=0;cr.x=C[cr.idx][0];cr.y=C[cr.idx][1];cr.a=dir(cr.idx);cr.vx=cr.vy=0;cr.lat=0}}
     let st=0,thr=1;
     if(cr.pi===0){[st,thr]=input(cr,dt)}else{const look=(ni+9+Math.round(Math.sin(t+cr.wob)*2))%NPT,q=C[look];let da=Math.atan2(q[1]-cr.y,q[0]-cr.x)-cr.a;da=Math.atan2(Math.sin(da),Math.cos(da));st=Math.max(-1,Math.min(1,da*2.2));
      const ca=Math.abs(Math.atan2(Math.sin(dir((ni+14)%NPT)-dir(ni)),Math.cos(dir((ni+14)%NPT)-dir(ni))));thr=ca>.7&&Math.hypot(cr.vx,cr.vy)>MAXV*.7?.2:cr.skill;if(cr.done)thr=.4}
     const sp=Math.hypot(cr.vx,cr.vy),fx=Math.cos(cr.a),fy=Math.sin(cr.a),fwd0=c2=>c2.vx*fx+c2.vy*fy;
     cr.a+=st*dt*2.6*(TWO&&cr.pi===0?Math.max(.55,Math.min(1,sp/12)):Math.min(1,sp/12))*(fwd0(cr)<-1?-1:1);
     cr.boost=Math.max(0,(cr.boost||0)-dt);cr.eat=Math.max(0,(cr.eat||0)-dt);const bo=cr.boost>0;
     // the boost is the monkey's huge fart: green clouds puff out behind the car
     if(bo&&Math.random()<dt*40){const bx=cr.x-Math.cos(cr.a)*3,by=cr.y-Math.sin(cr.a)*3;dust.push({x:bx,y:by,vx:-Math.cos(cr.a)*6+rnd(-4,4),vy:-Math.sin(cr.a)*6+rnd(-4,4),r:rnd(1.2,2.4),life:.7,col:Math.random()<.5?'#9bc53d':'#b5a642'})}
     const fwd=cr.vx*fx+cr.vy*fy,lat=-cr.vx*fy+cr.vy*fx,mx=MAXV*(off?.45:1)*(bo?1.2:1);
     let nf=fwd+(thr>0?thr*28:thr*(fwd>0?60:25))*dt+(bo&&!off?18*dt:0);if(thr>0&&nf>mx*thr)nf-=(nf-mx*thr)*dt*3;if(nf>mx)nf=mx;nf*=1-dt*(thr===0?1.2:.4);if(nf<-12)nf=-12;
     const grip=off?4:thr>.5?1.1+2.6*(1-Math.min(1,sp/MAXV)):3.4;const nl=lat*Math.exp(-dt*grip);cr.lat=nl;cr.thr=thr;
     const nfx=Math.cos(cr.a),nfy=Math.sin(cr.a);cr.vx=nfx*nf-nfy*nl;cr.vy=nfy*nf+nfx*nl;cr.x+=cr.vx*dt;cr.y+=cr.vy*dt;
     cr.x=Math.max(-2,Math.min(WX+2,cr.x));cr.y=Math.max(-2,Math.min(WY+2,cr.y));
     {const sd=WALL[ni];if(sd){const a=dir(ni),nx=-Math.sin(a)*sd,ny=Math.cos(a)*sd,o=(cr.x-C[ni][0])*nx+(cr.y-C[ni][1])*ny,lim=WOFF-1.6;
      if(o>lim){cr.x-=nx*(o-lim);cr.y-=ny*(o-lim);if(TWO&&cr.pi===0&&thr>0){const h=Math.cos(cr.a)*nx+Math.sin(cr.a)*ny;if(h>0){const f=Math.cos(cr.a)*Math.cos(a)+Math.sin(cr.a)*Math.sin(a)<0?Math.PI:0,w=Math.atan2(Math.sin(a+f-cr.a),Math.cos(a+f-cr.a));cr.a+=Math.sign(w)*Math.min(Math.abs(w),dt*3.2)}}const vn=cr.vx*nx+cr.vy*ny;if(vn>0){cr.vx-=nx*vn*1.4;cr.vy-=ny*vn*1.4;cr.vx*=.85;cr.vy*=.85;
       if(SPIKE[ni]&&vn>4&&!(cr.stun>0)&&!((cr.spk||0)>t)){cr.spk=t+1.6;hitCar(cr)}if(vn>6&&cr.pi===0)thud(vn);if(vn>6)for(let q=0;q<6;q++)dust.push({x:cr.x+nx*1.5,y:cr.y+ny*1.5,vx:rnd(-12,12)-nx*8,vy:rnd(-12,12)-ny*8,r:.5,life:.3,col:'#ffd23f'})}}}}
     if(Math.abs(nl)>3.5&&!off)skids.push({x:cr.x,y:cr.y,a:cr.a,life:3});
     if(off&&sp>6&&Math.random()<.5)dust.push({x:cr.x-nfx*2,y:cr.y-nfy*2,vx:-nfx*4+rnd(-3,3),vy:-nfy*4+rnd(-3,3),r:rnd(1,2),life:.6,col:'#c9a66b'});
     if(Math.random()<.15)dust.push({x:cr.x-nfx*2.6,y:cr.y-nfy*2.6,vx:rnd(-1,1),vy:rnd(-1,1),r:.7,life:.5,col:'#ffffffaa'})};
    const itemIcon=(k,s)=>{x.save();x.scale(s,s);x.rotate(-(boosts[0]?boosts[0].ph:0)*0);
     if(k==='shield'){x.fillStyle='#5bc0ff';x.beginPath();x.moveTo(0,-1.9);x.lineTo(1.6,-1.2);x.quadraticCurveTo(1.6,1.2,0,2);x.quadraticCurveTo(-1.6,1.2,-1.6,-1.2);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(-.25,-1,.5,2);x.fillRect(-.9,-.3,1.8,.5)}
     else if(k==='trap'){x.fillStyle='#1d2340';x.beginPath();for(let i=0;i<16;i++){const r=i%2?.9:1.9,a=i/16*6.283;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.fillStyle='#ff3b3b';x.beginPath();x.arc(0,0,.7,0,7);x.fill()}
     else if(k==='missile'){x.rotate(-.8);x.fillStyle='#f4f6fb';x.beginPath();x.moveTo(0,-2);x.quadraticCurveTo(.9,-1,.8,1.2);x.lineTo(-.8,1.2);x.quadraticCurveTo(-.9,-1,0,-2);x.fill();x.fillStyle='#ff5d5d';x.beginPath();x.moveTo(-.8,.4);x.lineTo(-1.5,1.6);x.lineTo(-.6,1.2);x.moveTo(.8,.4);x.lineTo(1.5,1.6);x.lineTo(.6,1.2);x.fill();x.fillStyle='#ffb020';x.beginPath();x.arc(0,1.6,.45,0,7);x.fill()}
     x.restore()};
    const drawCar=cr=>{x.save();x.globalAlpha=parked(cr)?.4:1;x.translate(cr.x,cr.y);x.rotate(cr.a);
     x.fillStyle='#0004';x.fillRect(-2.6,-1.5,5.6,3.4);x.fillStyle='#1d2340';for(const[wx,wy]of[[1.6,-1.6],[1.6,1.6],[-1.7,-1.7],[-1.7,1.7]])x.fillRect(wx-.7,wy-.4,1.4,.8);
     x.fillStyle=cr.col;x.beginPath();x.moveTo(3.2,0);x.lineTo(1.8,-1.2);x.lineTo(-2.4,-1.3);x.lineTo(-2.6,0);x.lineTo(-2.4,1.3);x.lineTo(1.8,1.2);x.closePath();x.fill();
     x.fillRect(-3,-1.7,.8,3.4);x.fillStyle='#1d2340cc';x.beginPath();x.ellipse(-.2,0,.9,.65,0,0,7);x.fill();
     // monkey driver seen from above, facing forward
     x.fillStyle='#7a4a24';x.beginPath();x.arc(-.25,-.62,.22,0,7);x.arc(-.25,.62,.22,0,7);x.fill();SKF(x,.25,cr.pi===0?undefined:null);x.fillStyle='#e8b98a';x.beginPath();x.arc(-.25,-.62,.11,0,7);x.arc(-.25,.62,.11,0,7);x.fill();
     x.fillStyle='#7a4a24';x.beginPath();x.arc(-.25,0,.55,0,7);x.fill();SKF(x,.25,cr.pi===0?undefined:null);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(.08,0,.26,.4,0,0,7);x.fill();
     x.fillStyle='#1d2340';x.beginPath();x.arc(.12,-.15,.07,0,7);x.arc(.12,.15,.07,0,7);x.fill();x.fillStyle='#fff';x.fillRect(.9,-.15,1.8,.3);
     x.restore();x.globalAlpha=1;
     /* user 2026-12-10: every driver's head faces the way the car goes (back / face / side) */mheadDir(x,cr.x-Math.cos(cr.a)*.2,cr.y-Math.sin(cr.a)*.2-.4,cr.pi===0?1.15:1,cr.pi===0?undefined:cr.col,cr.pi===0?undefined:(typeof pinfo==='function'?pinfo(cr.pi).eq:undefined),cr.a);
     if(cr.pi===0&&!parked(cr)){const by=cr.y-5.2+Math.sin(t*6)*.4;x.fillStyle=cr.col;x.strokeStyle='#fff';x.lineWidth=.35;x.beginPath();x.moveTo(cr.x,by+1.6);x.lineTo(cr.x-1.1,by);x.lineTo(cr.x+1.1,by);x.closePath();x.fill();x.stroke()}
     if(cr.eat>0){const k=cr.eat/.3;x.save();x.translate(cr.x,cr.y-2.5-k*2);x.scale(.5+k*.5,.5+k*.5);x.fillStyle='#ffd23f';x.strokeStyle='#c99a1a';x.lineWidth=.3;x.beginPath();x.arc(0,-1.1,1.9,.45,Math.PI-.45);x.arc(0,-1.6,1.9,Math.PI-.62,.62,true);x.closePath();x.fill();x.stroke();x.restore()}
     if(cr.shield>0){x.strokeStyle=`rgba(91,192,255,${.5+.4*Math.sin(t*12)})`;x.lineWidth=.5;x.fillStyle='#5bc0ff33';x.beginPath();x.arc(cr.x,cr.y,4.2,0,7);x.fill();x.stroke()}
     if(cr.stun>0){x.fillStyle='#ffd23f';for(let q=0;q<3;q++){const a=t*6+q*2.1;x.beginPath();x.arc(cr.x+Math.cos(a)*3,cr.y-3.5+Math.sin(a)*1,.45,0,7);x.fill()}}
     if(cr.pi===0&&t<4){x.strokeStyle='#fff';x.lineWidth=.5;x.beginPath();x.arc(cr.x,cr.y,4.5,0,7);x.stroke()}};
    const place=cr=>{const prog=c2=>c2.done!=null?1e6-c2.done:c2.lap*NPT+((c2.idx-NPT+4+NPT)%NPT>NPT*.9&&c2.lap===0?-(NPT-c2.idx):c2.idx);return cars.slice().sort((a,b)=>prog(b)-prog(a)).indexOf(cr)+1};
    const finish=()=>{ended=true;off();const rest=cars.filter(cr=>!cr.done).sort((a,b)=>b.lap*NPT+b.idx-(a.lap*NPT+a.idx));
     const order=[...finished.map(cr=>({pi:cr.pi,t:cr.done})),...rest.map(cr=>({pi:cr.pi,t:null,lap:cr.lap}))];const me=order.findIndex(o=>o.pi===0)+1;
     c.stop();c.info(me===1?'ניצחת במרוץ!':`סיימת במקום ${me}`);c.after(2600,()=>c.done({order}))};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); map, lights, buttons and stick stay on the 2D canvas ---------- */
    const GND=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
`,GND0=GND+`void main(){vec2 p=vT*uR.zw+uR.xy;vec3 c=texture(uT,vT).rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),gr=smoothstep(.12,.3,(mx-mn)/max(mx,.01));
float a=n(p*vec2(5.,2.6)+n(p*1.7)*2.),b=n(p*.33);o=vec4(c*mix(.93+.14*n(p*7.),.86+.2*a+.12*b,gr),gr);}`,
     GNDW=GND+`void main(){vec2 p=(vT*uR.zw-uA.yz)/uA.x;float cl=smoothstep(.52,.72,n(p*.035+vec2(uTm*.05,uTm*.018))*.7+n(p*.09+vec2(uTm*.05,0.))*.3);o=vec4(smoothstep(.5,.75,n(p*.12+vec2(uTm*.35,uTm*.1))),cl,(1.-cl)*(.6+.4*n(p*.33)),1.);}`,
     GND1=`uniform sampler2D uW;void main(){vec4 c=texture(uT,vec2(vT.x,1.-vT.y));vec3 w=texture(uW,vL).rgb;c.rgb*=(1.+.07*c.a*w.r)*(1.-.26*w.g);c.rgb=(c.rgb*uA.rgb+uB.rgb*uB.a*w.b)*min(texture(uM,vL).rgb*2.,vec3(1.38));o=vec4(c.rgb,1.);}`;
    if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{gnd:GND1,gnd0:GND0,gndw:GNDW},amb:[.5,.5,.5]});
    if(SG){SG.bk=['chunk','ban','px'];SG.bc=0xffffff}
    const GFX_sd=s=>()=>(s=(s*16807)%2147483647)/2147483647,GTR=[];/* trees are own pictures (they sway); flowers and tufts are painted into the ground */
    {const q=GFX_sd((TI+5)*7919);for(let k=0;k<150&&GTR.length<64;k++){const px=q()*(WX+2*GM)-GM,py=q()*(WY+2*GM)-GM;if(px>-9&&px<WX+9&&py>-9&&py<WY+9)continue;if(GTR.some(o=>Math.hypot(o.x-px,o.y-py)<7))continue;GTR.push({x:px,y:py,r:3.4+q()*2.4,p:q()*6,k:q()<.4?1:0,a:q()*6})}GTR.sort((a,b)=>a.y-b.y)}
    const gGround=()=>{const w0=WX+2*GM,h0=WY+2*GM,K=Math.min(dpr*S,2800/w0,SG.maxT()/w0),cc=GFX.cvs(w0*K,h0*K),b=cc.getContext('2d'),q=GFX.seeded((TI+3)*9301);b.setTransform(K,0,0,K,GM*K,GM*K);b.fillStyle=T.grass;b.fillRect(-GM-1,-GM-1,w0+2,h0+2);
     const dR=(px,py)=>{let m=1e9;for(let i=0;i<NPT;i+=3){const d=(C[i][0]-px)**2+(C[i][1]-py)**2;if(d<m)m=d}return Math.sqrt(m)};
     /* mowed stripes, soft patches */
     b.fillStyle='#ffffff10';for(let k=-GM;k<WX+GM;k+=16)b.fillRect(k,-GM,8,h0);
     for(let k=0;k<70;k++){const X=q()*w0-GM,Y=q()*h0-GM,r=8+q()*16,g=b.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,k%2?'#00330022':'#ffff9918');g.addColorStop(1,'#0000');b.fillStyle=g;b.fillRect(X-r,Y-r,r*2,r*2)}
     for(let k=0;k<520;k++){const X=q()*w0-GM,Y=q()*h0-GM,d=dR(X,Y);if(d<RW/2+4)continue;const t0=q();if(t0<.62){b.strokeStyle=t0<.3?'#0a3a1450':'#e8ffb050';b.lineWidth=.22;b.beginPath();for(const s of[-.7,0,.7]){b.moveTo(X+s*.4,Y+.7);b.quadraticCurveTo(X+s*.5,Y,X+s,Y-.8)}b.stroke()}
      else if(t0<.9){const cc2=['#ffd23f','#ff7a9a','#ffffff','#b48cff'][q()*4|0];for(let f=0;f<4;f++){const fx=X+(q()-.5)*3.4,fy=Y+(q()-.5)*3;b.fillStyle='#0003';b.beginPath();b.arc(fx+.15,fy+.25,.42,0,7);b.fill();b.fillStyle=cc2;b.beginPath();for(let e=0;e<5;e++)b.arc(fx+Math.cos(e*1.257)*.3,fy+Math.sin(e*1.257)*.3,.23,0,7);b.fill();b.fillStyle=cc2==='#ffd23f'?'#c97a10':'#ffe27a';b.beginPath();b.arc(fx,fy,.17,0,7);b.fill()}}
      else if(d>RW/2+7&&(X<-6||X>WX+6||Y<-6||Y>WY+6)){const r=.9+q()*1.2;b.fillStyle='#0003';b.beginPath();b.ellipse(X+.5,Y+.6,r*1.25,r*.9,0,0,7);b.fill();const g=b.createRadialGradient(X-r*.4,Y-r*.5,.1,X,Y,r*1.3);g.addColorStop(0,'#d5d5dc');g.addColorStop(1,'#7e7e8a');b.fillStyle=g;b.beginPath();b.ellipse(X,Y,r*1.2,r*.85,0,0,7);b.fill()}}
     const path=(dx=0,dy=0)=>{b.beginPath();C.forEach((p,i)=>b[i?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));b.closePath()},str=(c2,w,dash,dx,dy)=>{path(dx,dy);b.strokeStyle=c2;b.lineWidth=w;b.setLineDash(dash||[]);b.stroke();b.setLineDash([])};b.lineJoin='round';
     str('#6b4a1a14',RW+9);str('#6b4a1a22',RW+6.4);str('#0000003a',RW+3.6,0,.35,.6);str('#f6f6f6',RW+2.4);str('#e2382e',RW+2.4,[2.5,2.5]);str('#00000030',RW+.7);
     str('#3d414d',RW);str('#4b505d',RW-1.6);str('#535866',RW-4.4);str('#2a2d3638',5.2);str('#22252e30',2.2);str('#ffffffb0',.28,0);path();
     str('#535866',.34);str('#ffffff66',.42,[2.6,3.4]);
     /* old tyre marks on the bends */
     b.lineWidth=.5;b.strokeStyle='#1518202c';for(let k=0;k<26;k++){const i0=q()*NPT|0,o=(q()-.5)*7,o2=(q()-.5)*7,n=8+q()*10|0;for(const w of[-.8,.8]){b.beginPath();for(let j=0;j<n;j++){const i=(i0+j)%NPT,a=dir(i),e=o+(o2-o)*j/n+w;b.lineTo(C[i][0]-Math.sin(a)*e,C[i][1]+Math.cos(a)*e)}b.stroke()}}
     /* barriers: shadow, block, lit top */
     for(const ps of[0,1,2])for(let i=0;i<NPT;i++){const sd=WALL[i];if(!sd)continue;const j=(i+1)%NPT;if(WALL[j]!==sd)continue;const pt=k=>{const a=dir(k);return[C[k][0]-Math.sin(a)*WOFF*sd,C[k][1]+Math.cos(a)*WOFF*sd]},p1=pt(i),p2=pt(j),ln=(c2,w,dx=0,dy=0)=>{b.strokeStyle=c2;b.lineWidth=w;b.beginPath();b.moveTo(p1[0]+dx,p1[1]+dy);b.lineTo(p2[0]+dx,p2[1]+dy);b.stroke()};
      b.lineCap='round';if(!ps){ln('#00000048',2.6,.7,1.1);continue}if(ps===1){ln('#23262f',2.5);continue}b.lineCap='butt';const c1=SPIKE[i]?(i%4<2?'#9aa3b8':'#5b6178'):i%4<2?'#f4f4f4':'#e2382e';ln(c1,1.7);ln('#ffffff66',.35,-.25,-.4);ln('#0000002c',.45,.3,.5);
      if(SPIKE[i]&&i%2===0){const a=dir(i),nx=Math.sin(a)*sd,ny=-Math.cos(a)*sd,mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2,tx=Math.cos(a),ty=Math.sin(a);const g=b.createLinearGradient(mx-tx,my-ty,mx+tx,my+ty);g.addColorStop(.4,'#ffffff');g.addColorStop(.6,'#8a93a8');b.fillStyle=g;b.strokeStyle='#2b2f3a';b.lineWidth=.3;b.beginPath();b.moveTo(mx-tx*.9,my-ty*.9);b.lineTo(mx+nx*2.2,my+ny*2.2);b.lineTo(mx+tx*.9,my+ty*.9);b.closePath();b.fill();b.stroke()}}
     const s=C[0],a=dir(0);b.save();b.translate(...s);b.rotate(a+Math.PI/2);for(let i=0;i<10;i++)for(let j=0;j<3;j++){b.fillStyle=(i+j)%2?'#f4f4f4':'#1d2340';b.fillRect(-RW/2+i*RW/10,-1.5+j,RW/10,1)}b.restore();
     for(let k=0;k<4;k++){const i=(NPT-4-Math.floor(k/2)*5)%NPT,d=dir(i),o=(k%2?1:-1)*2.8;b.save();b.translate(C[i][0]-Math.sin(d)*o,C[i][1]+Math.cos(d)*o);b.rotate(d);b.strokeStyle='#ffffffa0';b.lineWidth=.3;b.beginPath();b.moveTo(1.5,-2);b.lineTo(3.9,-2);b.lineTo(3.9,2);b.lineTo(1.5,2);b.stroke();b.restore()}
     b.fillStyle='#ffffffcc';b.font='bold 5px GalG,GalSans,sans-serif';b.textAlign='center';b.fillText(T.name,WX/2,WY+3.6);return cc};
    const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;try{fn(g)}finally{x=sv}},ttl);
    const gRes=()=>S*SG.D*1.15;
    const gCar=col=>bake('car'+col,8.4,5,4.4,2.5,gRes(),x=>{const sh=(c2,k)=>{const n=parseInt(c2.slice(1),16),f=v=>Math.max(0,Math.min(255,k>0?v+(255-v)*k:v*(1+k)))|0;return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`},cl=/^#[0-9a-f]{6}$/i.test(col)?col:'#e8443a';
      x.fillStyle='#15171f';for(const[wx,wy]of[[1.7,-1.75],[1.7,1.75],[-1.8,-1.85],[-1.8,1.85]]){x.beginPath();x.roundRect(wx-.85,wy-.48,1.7,.96,.3);x.fill();x.fillStyle='#4a4e5c';x.fillRect(wx-.45,wy-.16,.9,.32);x.fillStyle='#15171f'}x.fillRect(1.5,-1.4,.35,2.8);x.fillRect(-1.95,-1.5,.35,3);
      x.lineJoin='round';x.strokeStyle='#14161e';x.lineWidth=.5;const body=()=>{x.beginPath();x.moveTo(3.5,0);x.quadraticCurveTo(3.4,-.75,2,-1);x.lineTo(.4,-1.5);x.lineTo(-2.4,-1.45);x.lineTo(-2.7,0);x.lineTo(-2.4,1.45);x.lineTo(.4,1.5);x.lineTo(2,1);x.quadraticCurveTo(3.4,.75,3.5,0);x.closePath()};body();x.stroke();const g=x.createLinearGradient(0,-1.5,0,1.5);g.addColorStop(0,sh(cl,.45));g.addColorStop(.38,cl);g.addColorStop(1,sh(cl,-.38));x.fillStyle=g;body();x.fill();
      x.fillStyle='#ffffffe0';x.beginPath();x.moveTo(3.3,-.16);x.lineTo(.8,-.34);x.lineTo(.8,.34);x.lineTo(3.3,.16);x.fill();x.fillStyle='#ffffff70';x.beginPath();x.moveTo(1.9,-.85);x.lineTo(.3,-1.3);x.lineTo(-2.2,-1.25);x.lineTo(-2.2,-1.05);x.lineTo(.4,-1.05);x.fill();
      x.fillStyle='#14161e';x.fillRect(3,-1.65,.75,3.3);x.fillStyle=cl;x.fillRect(3.1,-1.55,.5,3.1);x.fillStyle='#ffffff55';x.fillRect(3.1,-1.55,.2,3.1);
      x.fillStyle='#14161e';x.fillRect(-3.5,-1.95,1.1,3.9);const g2=x.createLinearGradient(-3.4,0,-2.5,0);g2.addColorStop(0,sh(cl,-.3));g2.addColorStop(1,sh(cl,.3));x.fillStyle=g2;x.fillRect(-3.38,-1.83,.86,3.66);x.fillStyle='#fff8';x.fillRect(-3.38,-1.83,.86,.3);x.fillRect(-3.38,1.53,.86,.3);
      x.fillStyle='#101218';x.beginPath();x.ellipse(-.3,0,1.25,.85,0,0,7);x.fill();x.fillStyle='#ffef9a';x.beginPath();x.arc(2.55,-.68,.2,0,7);x.arc(2.55,.68,.2,0,7);x.fill()});
    const gTree=k=>bake('tree'+k,20,20,10,10,Math.min(gRes(),14),x=>{const q=GFX.seeded(k*77+13);if(k){/* palm from above */for(let i=0;i<9;i++){x.save();x.rotate(i*.698+q()*.3);const L=7.6+q()*1.6;for(const[c2,w]of[['#1c5a2c',1.9],[i%2?'#3fa24a':'#2f8d3f',1.35]]){x.fillStyle=c2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(L*.5,-w*1.5,L,w*.3);x.quadraticCurveTo(L*.5,w*1.1,0,0);x.fill()}x.strokeStyle='#bfe87a90';x.lineWidth=.25;x.beginPath();x.moveTo(.6,0);x.quadraticCurveTo(L*.5,-.7,L*.93,.3);x.stroke();x.strokeStyle='#1c5a2c80';x.lineWidth=.2;for(let e=.25;e<.95;e+=.12){x.beginPath();x.moveTo(L*e,-.4);x.lineTo(L*e+.7,-1.4*(1-e*.6)-.2);x.moveTo(L*e,-.2);x.lineTo(L*e+.7,1*(1-e*.6));x.stroke()}x.restore()}for(const[a,b]of[[-.6,.3],[.6,.4],[0,-.7]]){x.fillStyle='#5b3a16';x.beginPath();x.arc(a,b,.75,0,7);x.fill();x.fillStyle='#a8743a';x.beginPath();x.arc(a-.2,b-.2,.35,0,7);x.fill()}return}
      const bl=(cx,cy,r,c2)=>{x.fillStyle=c2;x.beginPath();for(let i=0;i<=22;i++){const a=i/22*6.283,z=r*(1+.09*Math.sin(i*2.86+cx));x.lineTo(cx+Math.cos(a)*z,cy+Math.sin(a)*z)}x.fill()};bl(0,0,8,'#1d5a2a');bl(-.3,-.4,7.3,'#2f7f38');for(let i=0;i<9;i++){const a=q()*6.28,d=2+q()*3;bl(Math.cos(a)*d-.4,Math.sin(a)*d-.6,1.9+q()*1.2,i%2?'#3b9444':'#46a24c')}bl(-1.8,-2,3.1,'#58b458');bl(-2.6,-2.8,1.7,'#7bcc6a')});
    const gHead=(cr,q)=>bake('hd'+cr.pi+'|'+q,5,5,2.5,2.5,gRes()*1.05,x=>mheadDir(x,0,0,cr.pi===0?1.35:1.2,cr.pi===0?undefined:cr.col,cr.pi===0?undefined:(typeof pinfo==='function'?pinfo(cr.pi).eq:undefined),q*Math.PI/16),1.5);
    const gBan=()=>bake('bn',7,7,3.5,3.5,gRes(),x=>{x.lineJoin='round';for(const[c2,w]of[['#7a4d00',.9],['#ffd23f',0]]){x.fillStyle=x.strokeStyle=c2;x.lineWidth=w;x.beginPath();x.arc(0,-1.1,2.3,.45,Math.PI-.45);x.arc(0,-1.7,2.3,Math.PI-.62,.62,true);x.closePath();if(w)x.stroke();x.fill()}x.strokeStyle='#fff6b0';x.lineWidth=.3;x.beginPath();x.arc(0,-1.2,1.95,.7,Math.PI-1.1);x.stroke();x.fillStyle='#6b4a1a';x.fillRect(-2.2,-.7,.45,.45);x.fillRect(1.75,-.7,.45,.45)});
    const gIt=k=>bake('it'+k,6,6,3,3,gRes(),x=>itemIcon(k,1.25));
    const gHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}/i.test(v)?parseInt(v.slice(1,7),16):0xffffff;let gLf=0;
    const gDraw=dt=>SG.run(W,H,()=>{const G=SG,TT=G.t;G.world(S,OX,OY);
     const x0=-OX/S-8,y0=-OY/S-8,x1=(W-OX)/S+8,y1=(H-OY)/S+8,vis=(X,Y,m=0)=>X>x0-m&&X<x1+m&&Y>y0-m&&Y<y1+m;
     G.area('gnd',-GM,-GM,WX+2*GM,WY+2*GM,{t:G.once('gnd0',W+'x'+H,gGround,[-GM,-GM,WX+2*GM,WY+2*GM]),w:G.small('gndw',{uA:[S,OX,OY,0]},.25,2),uA:SUN?[1.03,.9,.74,0]:[1,1,1,0],uB:SUN?[1,.4,.1,.045]:[1,1,.7,.02]});
     const sx=SUN?1.5:.8,sy=SUN?1.1:1.2;
     for(const k of skids){if(!vis(k.x,k.y))continue;const a=Math.min(.42,k.life/3*.5),co=Math.cos(k.a),si=Math.sin(k.a);for(const o of[-1.65,1.65])G.spr('px',k.x-co*1.5-si*o,k.y-si*1.5+co*o,1.3,.6,k.a,0x14161e,a)}
     for(const o of GTR){if(!vis(o.x,o.y,8))continue;const z=o.r/8*1.15,p=gTree(o.k),r=o.a+Math.sin(TT*.8+o.p)*.05,q=Math.sin(TT*1.1+o.p)*.25;G.put(p,o.x+sx*1.9,o.y+sy*1.7,z,z,r,.3,0,0,0x062010);G.put(p,o.x+q,o.y+q*.4,z,z,r,1,.8)}
     /* finish flags */
     {const a=dir(0),fl=bake('flag',4,3,0,1.5,gRes(),x=>{x.fillStyle='#fff';x.fillRect(0,-1.2,3.6,2.4);x.fillStyle='#1d2340';for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*.6,-1.2+j*.6,.6,.6)});for(const sd of[-1,1]){const X=C[0][0]-Math.sin(a)*(RW/2+1.9)*sd,Y=C[0][1]+Math.cos(a)*(RW/2+1.9)*sd,w=.9+.14*Math.sin(TT*7+sd);G.put(fl,X+.6,Y+1,w,1,.12*Math.sin(TT*5),.25,0,0,0);G.put(fl,X,Y,w,1,.12*Math.sin(TT*5+sd),1,.6);G.spr('disc',X,Y,.9,.9,0,0x1d2340,1)}}
     G.parts(1);
     for(const b of boosts){const al=Math.min(1,b.life/1.5)*(b.life<3&&Math.sin(b.life*14)<0?.55:1),cc=b.k==='boost'?0xffc21a:b.k==='shield'?0x3fa8ff:b.k==='trap'?0xff3b3b:0xff8a2a,z=1+.1*Math.sin(b.ph*6);G.light(b.x,b.y,11,cc,.3*al);G.spr('glow',b.x,b.y,12*z,12*z,0,cc,.6*al,1);G.spr('disc',b.x,b.y,7.2,7.2,0,0x14161e,.35*al);G.spr('ring',b.x,b.y,8.6*z,8.6*z,0,cc,.9*al,1);
      {const k=(b.ph*.9+b.x)%1;G.spr('thin',b.x,b.y,8+k*6,8+k*6,0,cc,(1-k)*.5*al,1)}const y=b.y-.5-.5*Math.sin(b.ph*4),p=b.k==='boost'?gBan():gIt(b.k),q=b.k==='boost'?1.12:1.3;G.put(p,b.x+.4,b.y+.9,q,q,Math.sin(b.ph*2)*.3,.35*al,0,0,0);G.put(p,b.x,y,q,q,Math.sin(b.ph*2)*.3,al);if(Math.random()<dt*5)G.add({k:'star',x:b.x+G.rn(-3,3),y:b.y+G.rn(-3,3),vy:-3,s:.4,s1:1.3,d:.5,c:0xffffff,a:.9,add:1,vr:4})}
     for(const tr of traps){const on=tr.arm<=0,p=.5+.5*Math.sin(TT*9);G.light(tr.x,tr.y,8,0xff2a1a,on?.35+.3*p:.15);G.put(gIt('trap'),tr.x+.5,tr.y+.7,1.25,1.25,0,.35,0,0,0);G.put(gIt('trap'),tr.x,tr.y,1.25,1.25,on?0:TT*3,on?1:.7);G.spr('glow',tr.x,tr.y,on?5+p*3:3,on?5+p*3:3,0,0xff2a1a,.9,1)}
     /* smoke, dust, green clouds, sparks (made by the rules) */
     for(const d of dust){if(!vis(d.x,d.y,3))continue;const c2=d.col,k=Math.min(1,d.life*1.7);if(c2==='#ffd23f'||c2==='#ff7a2f')G.spr('glow',d.x,d.y,d.r*4,d.r*4,0,gHex(c2),k,1);else if(c2==='#ffb020'){G.spr('fire',d.x,d.y,d.r*3,d.r*3,d.x,k>.4?0xffa040:0x8a8080,k,k>.4?1:0)}
      else if(c2==='#9bc53d'||c2==='#b5a642'){G.spr('puff',d.x,d.y,d.r*4.2,d.r*4.2,d.x,gHex(c2),k*.9,0,.4);G.spr('glow',d.x,d.y,d.r*4,d.r*4,0,0x8aff2a,k*.18,1)}else G.spr('puff',d.x,d.y,d.r*3.8,d.r*3.8,d.y,gHex(c2),k*(c2==='#c9a66b'?.8:.4),0,.7)}
     for(const m of missiles){m._p=(m._p||0)+dt;if(m._p>.02){m._p=0;G.add({k:'puff',l:1,x:m.x-m.vx*.02,y:m.y-m.vy*.02,s:1.2,s1:3.4,d:.6,c:0xe8e0d8,a:.5,lit:.6,r:Math.random()*6})}const co=Math.cos(m.a),si=Math.sin(m.a),p=bake('ms',6,3,2.5,1.5,gRes(),x=>{x.fillStyle='#14161e';x.beginPath();x.moveTo(2.9,0);x.lineTo(-1.6,-1.2);x.lineTo(-2.1,-1.2);x.lineTo(-2.1,1.2);x.lineTo(-1.6,1.2);x.fill();x.fillStyle='#f4f6fb';x.beginPath();x.moveTo(2.5,0);x.quadraticCurveTo(1.4,-.85,-1.5,-.8);x.lineTo(-1.5,.8);x.quadraticCurveTo(1.4,.85,2.5,0);x.fill();x.fillStyle='#ff4d4d';x.fillRect(-1.9,-1,.7,2);x.beginPath();x.moveTo(2.5,0);x.lineTo(1.3,-.6);x.lineTo(1.3,.6);x.fill()});
      G.light(m.x,m.y,16,0xff8a2a,.8);G.put(p,m.x+1,m.y+1.4,1.2,1.2,m.a,.35,0,0,0);G.spr('glow',m.x-co*2.6,m.y-si*2.6,8,8,0,0xff7a1f,1,1);G.spr('streak',m.x-co*4,m.y-si*4,6+Math.random()*2,2,m.a,0xffd080,1,1);G.put(p,m.x,m.y,1.2,1.2,m.a)}
     /* cars */
     const car=cr=>{const me=cr.pi===0,al=parked(cr)?.45:1,co=Math.cos(cr.a),si=Math.sin(cr.a),sp=Math.hypot(cr.vx,cr.vy),p=gCar(cr.col),bo=cr.boost>0,z=1.08,ax=cr._sp==null?0:(sp-cr._sp)/Math.max(dt,.001);cr._sp=sp;cr._ax=(cr._ax||0)+(Math.max(-1,Math.min(1,ax/40))-(cr._ax||0))*Math.min(1,dt*8);
      if(me&&!parked(cr)&&t<4)G.spr('ring',cr.x,cr.y,11+Math.sin(TT*6),11+Math.sin(TT*6),0,0xffffff,.8,1);
      G.spr('soft',cr.x+sx*.5,cr.y+sy*.6,8,6,cr.a,0,.3*al);G.put(p,cr.x+sx*.5,cr.y+sy*.55,z,z,cr.a,.35*al,0,0,0);
      if(bo){const L=1+.3*Math.sin(TT*50);G.light(cr.x-co*4,cr.y-si*4,11,0x7ad83a,.3);G.spr('glow',cr.x-co*4,cr.y-si*4,8*L,8*L,0,0x8aee2a,.6,1);G.spr('streak',cr.x-co*6,cr.y-si*6,8*L,2.6,cr.a,0xe8ff9a,1,1);if(Math.random()<dt*30)G.add({k:'puff',l:1,x:cr.x-co*4,y:cr.y-si*4,vx:-co*9+G.rn(-4,4),vy:-si*9+G.rn(-4,4),dr:2,s:2,s1:6.5,d:.8,c:Math.random()<.5?0xa8d848:0xc8b850,a:.6,lit:.4,r:Math.random()*6,vr:G.rn(-1,1)})}
      /* tyre smoke when it slides */
      if(Math.abs(cr.lat||0)>3.5&&al===1&&vis(cr.x,cr.y)&&Math.random()<dt*34)for(const o of[-1.7,1.7])G.add({k:'puff',l:1,x:cr.x-co*2-si*o,y:cr.y-si*2+co*o,vx:cr.vx*.15+G.rn(-2,2),vy:cr.vy*.15+G.rn(-2,2),dr:1.5,s:1.1,s1:4.4,d:.65,c:0xf0f0f4,a:.42,lit:.7,r:Math.random()*6,vr:G.rn(-1,1)});
      G.put(p,cr.x,cr.y,z,z,cr.a,al,.75,cr.stun>0&&Math.sin(TT*24)>.3?.4:0);
      if(al===1){if(cr._ax<-.25||(cr.thr<=0&&sp>3)){for(const o of[-1.3,1.3])G.spr('glow',cr.x-co*3.6-si*o,cr.y-si*3.6+co*o,2.8,2.8,0,0xff2a1a,.95,1)}if(SUN)for(const o of[-.8,.8]){G.spr('glow',cr.x+co*2.9-si*o,cr.y+si*2.9+co*o,1.8,1.8,0,0xfff0b0,.8,1)}}
      let q=Math.round(cr.a/(Math.PI/16))%32;if(q<0)q+=32;G.put(gHead(cr,q),cr.x-co*.25,cr.y-si*.25-.45,1,1,0,al,.35);
      if(me&&!parked(cr)){const by=cr.y-6+Math.sin(TT*6)*.4;G.put(bake('mk'+cr.col,4,4,2,2,gRes(),x=>{x.fillStyle=cr.col;x.strokeStyle='#fff';x.lineWidth=.5;x.lineJoin='round';x.beginPath();x.moveTo(0,1.3);x.lineTo(-1.4,-.9);x.lineTo(1.4,-.9);x.closePath();x.fill();x.stroke()}),cr.x,by)}
      if(cr.eat>0){const k=cr.eat/.3;G.put(gBan(),cr.x,cr.y-2.5-k*2,.4+k*.5,.4+k*.5)}
      if(cr.shield>0){const f=cr.shield<1&&Math.sin(cr.shield*24)<0?.4:1;G.light(cr.x,cr.y,12,0x3fa8ff,.25*f);G.spr('bub',cr.x,cr.y,11,11,TT*.6,0x7fd0ff,.95*f,1);G.spr('glow',cr.x-1.6,cr.y-2.2,3.4,2.4,-.6,0xffffff,.6*f,1)}
      if(cr.stun>0){for(let k=0;k<3;k++){const a=TT*6+k*2.1;G.spr('star',cr.x+Math.cos(a)*3.2,cr.y-3.7+Math.sin(a)*1.1,1.6,1.6,TT*4,0xffd23f,1)}if(Math.random()<dt*14)G.add({k:'puff',x:cr.x,y:cr.y,vx:G.rn(-2,2),vy:-6,s:1.5,s1:5,d:.8,c:0x55504c,a:.5,lit:.5,r:Math.random()*6})}
      if(cr.stun>0&&!(cr._st>0)&&vis(cr.x,cr.y))G.boom(cr.x,cr.y,me?6.5:5,{sh:0});cr._st=cr.stun};
     cars.slice(1).forEach(car);car(cars[0]);G.parts();
     /* wind lines while the turbo works, leaves in the air, warm light of the sun version */
     if(cars[0].boost>0&&!G.calm())for(let k=0;k<2;k++){const m=cars[0],a=Math.atan2(m.vy,m.vx),o=G.rn(-1,1)*24,d=G.rn(-10,34);G.add({k:'streak',x:m.x+Math.cos(a)*d-Math.sin(a)*o,y:m.y+Math.sin(a)*d+Math.cos(a)*o,vx:-Math.cos(a)*50,vy:-Math.sin(a)*50,s:9,ar:.05,d:.2,c:0xffffff,a:.5,add:1,r:a})}
     if((gLf-=dt)<0&&!G.calm()){gLf=.5;G.add({k:'leaf',x:x0+Math.random()*(x1-x0),y:y0+Math.random()*(y1-y0),vx:G.rn(3,7),vy:G.rn(1,3),s:1.5,d:4,c:[0x9ad04a,0xffc84a,0xe88a3a][Math.random()*3|0],a:.85,lit:.7,fade:1,r:Math.random()*6,vr:G.rn(-3,3),z:3})}
     G.ui();if(SUN){G.grad(0,0,W,H*.55,0xff8a3a,0x000000,.12,1);G.spr('glow',W*.04,-H*.08,W*.75,W*.75,0,0xff9a40,.2,1);for(let i=0;i<3;i++)G.spr('ray',W*(.1+i*.12),H*.4,W*.13,H*1.5,-.5-i*.16+Math.sin(TT*.2+i)*.03,0xffc070,.11,1)}
     G.world(S,OX,OY);G.texts()});
    const frame=now=>{if(!c.alive()){if(SG)SG.free();off();return}const dt=c.fdt((now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     // start (user's idea): a traffic light goes red, yellow, then green and the race starts
     fartT=Math.max(0,fartT-dt);
     if(light<LT){const ph=light<1.2?0:1;light+=dt+c.sk();if(light>=LT)t=light-LT;const nph=light<1.2?0:light<LT?1:2;if(nph!==ph||light===dt){if(nph<2)SFX.pluck(nph?440:330,.35);else{SFX.pluck(660,.5);SFX.pluck(880,.5)}}c.info(`מסלול: ${T.name} · מתכוננים…`)}
     else if(!ended){t+=dt+c.sk();const CL=c.clk(dt);/* live friend (user 2026-12-11): car 1 drives where the friend really drives; back to the bot if nothing comes for 4 s */const m0=cars[0];if(c.room&&!(LV&&LV.host))c.room.pos({x:m0.x,y:m0.y,a:m0.a,vx:m0.vx,vy:m0.vy,l:m0.lap,i:m0.idx,d:m0.done==null?-1:m0.done,b:m0.boost>0?1:0,sh:m0.shield>0?1:0,st:m0.stun>0?1:0});if(LV&&LV.host){const st=q=>({x:+q.x.toFixed(2),y:+q.y.toFixed(2),a:+q.a.toFixed(3),vx:+q.vx.toFixed(2),vy:+q.vy.toFixed(2),l:q.lap,i:q.idx,d:q.done==null?-1:q.done,b:q.boost>0?1:0,sh:q.shield>0?1:0,st:q.stun>0?1:0});const B={};for(const q of cars)if(q.pi&&!LV.real(q.pi))B[gsR(q.pi)]=st(q);c.room.pos({...st(m0),B})}
      const GRS=[0,1,2,3].map(i=>{if(!i||!c.room||!netR(cars[i]))return null;const g=LV?LV.now(i):c.room.ghost(i);return g&&g.age<4000?g:null});
      for(let k=0;k<2;k++)cars.forEach(cr=>{if(!GRS[cr.pi])step(cr,dt/2)});
      for(const cr of cars){const GR=GRS[cr.pi];if(!GR)continue;/* user 2026-12-22: every car is shown where it is now (state + its speed x its real age), so missiles, traps and bumps fit what everyone sees */{const ex=Math.min(.5,GR.ago||0);let ga=GR.a;if(cr.nA!=null&&GR.ago!=null){/* turning cars: follow the turn */if(cr.nAt!==GR.a){cr.nW=Math.max(-4,Math.min(4,Math.atan2(Math.sin(GR.a-cr.nA),Math.cos(GR.a-cr.nA))/.1));cr.nA=GR.a;cr.nAt=GR.a}ga+=(cr.nW||0)*Math.min(.25,ex)}else{cr.nA=GR.a;cr.nAt=GR.a}const w=(ga-GR.a)/2,cw=Math.cos(w),sw=Math.sin(w),vx=GR.vx*cw-GR.vy*sw,vy=GR.vx*sw+GR.vy*cw,tx=GR.x+vx*ex,ty=GR.y+vy*ex;if(Math.hypot(tx-cr.x,ty-cr.y)>14){cr.x=tx;cr.y=ty;cr.a=ga}else{const kk=1-Math.exp(-12*dt);cr.x+=vx*dt;cr.y+=vy*dt;cr.x+=(tx-cr.x)*kk;cr.y+=(ty-cr.y)*kk;cr.a+=Math.atan2(Math.sin(ga-cr.a),Math.cos(ga-cr.a))*kk}cr.shield=GR.sh?Math.max(cr.shield,.2):0;cr.stun=GR.st?Math.max(cr.stun,.1):0}cr.vx=GR.vx;cr.vy=GR.vy;cr.lap=Math.round(GR.l);cr.idx=Math.round(GR.i);cr.boost=GR.b?.1:0;if(GR.d>=0&&cr.done==null){cr.done=GR.d;finished.push(cr);finished.sort((a,b)=>a.done-b.done||gsR(a.pi)-gsR(b.pi))}}
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=cars[i],b=cars[j];if(parked(a)||parked(b))continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<4&&d>0){const p=(4-d)/2,ux=dx/d,uy=dy/d;a.x-=ux*p;a.y-=uy*p;b.x+=ux*p;b.y+=uy*p;
       const rv=(b.vx-a.vx)*ux+(b.vy-a.vy)*uy;if(rv<0){a.vx+=ux*rv*.5;a.vy+=uy*rv*.5;b.vx-=ux*rv*.5;b.vy-=uy*rv*.5}}}
      // speed boost: a glowing banana appears on the track every few seconds; any car that drives over it gets a burst of speed
      nextBoost-=dt;if((!LV||LV.host)&&nextBoost<=0&&boosts.length<(SUN?5:3)){nextBoost=SUN?rnd(2.2,4):rnd(4,7);const k=Math.floor(Math.random()*NPT),a=dir(k),o=rnd(-RW/2+2,RW/2-2);const nb={x:C[k][0]-Math.sin(a)*o,y:C[k][1]+Math.cos(a)*o,life:12,ph:0,k:SUN?ITEMS[Math.floor(Math.random()*4)]:'boost',id:++rN};boosts.push(nb);if(LV)LV.msg('bs',{id:nb.id,x:+nb.x.toFixed(2),y:+nb.y.toFixed(2),k:nb.k})}
      for(const b of boosts){b.life-=dt;b.ph+=dt;for(const cr of cars)if(!b.got&&!netR(cr)&&Math.hypot(cr.x-b.x,cr.y-b.y)<3.2){b.got=true;if(LV)LV.msg('bg',{id:b.id});if(cr.pi===0){const[fx,fy]=W2(b.x,b.y);FY.ring(fx,fy,{r:30,c:b.k==='boost'?'#ffd23f':b.k==='shield'?'#5bc0ff':'#ff6bd6'});FY.stars(fx,fy,{n:5,sp:90,s:4})}if(b.k==='boost'){cr.boost=1.2;cr.eat=.3;if(cr.pi===0){SFX.chomp();fartT=2.9;try{music2.volume=.03}catch(e){}setTimeout(()=>{SFX.fart()},420);setTimeout(()=>{try{music2.volume=m2vol()}catch(e){}},2900)}}else if(b.k==='shield'){cr.shield=5;if(cr.pi===0)SFX.pluck(523,.4)}else if(!cr.item){cr.item=b.k;cr.itemT=rnd(1,3);if(cr.pi===0)SFX.pluck(392,.4)}}}
      // traps and missiles
      for(const tr of traps){tr.arm-=dt;for(const cr of cars)if(!tr.dead&&!netR(cr)&&!parked(cr)&&(cr!==tr.owner||tr.arm<=0)&&tr.arm<.4&&Math.hypot(cr.x-tr.x,cr.y-tr.y)<2.6){tr.dead=true;if(LV)LV.msg('hx',{id:tr.id,v:gsR(cr.pi)});hitCar(cr,tr.owner)}}traps=traps.filter(q=>!q.dead);
      for(const m of missiles){m.life-=dt;flyM(m,dt);if(Math.random()<.8)dust.push({x:m.x,y:m.y,vx:rnd(-2,2),vy:rnd(-2,2),r:.6,life:.35,col:'#ffb020'});}
      missiles=missiles.filter(m=>!m.dead&&m.life>0);
      // bots use what they picked up: traps after a moment, missiles when a car is ahead
      for(const cr of cars.slice(1))if(cr.item&&!netR(cr)){cr.itemT-=dt;if(cr.item==='trap'&&cr.itemT<=0)useItem(cr);else if(cr.item==='missile'){const fx=Math.cos(cr.a),fy=Math.sin(cr.a);
       if(cr.itemT<-1.5||cars.some(o=>o!==cr&&!parked(o)&&(()=>{const dx=o.x-cr.x,dy=o.y-cr.y,d=Math.hypot(dx,dy);return d<45&&d>3&&(dx*fx+dy*fy)/d>.97})()))useItem(cr)}}
      boosts=boosts.filter(b=>!b.got&&b.life>0);
      const me=cars[0];if(me.done==null&&t>LT){const pl=place(me);if(me.lap!==ovLap){ovLap=me.lap;ovWorst=pl}ovWorst=Math.max(ovWorst,pl);if(ovWorst===cars.length&&pl===1&&!SUN&&window.unlockAch)unlockAch('race_overtake');if(SUN&&window.unlockAch){const pg=c2=>c2.lap*NPT+c2.idx;if(cars.every(o=>o===me||(o.done==null&&pg(me)-pg(o)>=NPT)))unlockAch('race_sun_lap')}}
      if(c.live)for(const cr of cars){const z=wGet(cr)||cr;c.live(`<span class="shl">הקפה</span><span class="shk">${z.done!=null?'🏁':Math.min(LAPS,z.lap+1)+'/'+LAPS}</span>`,cr.pi)}/* user 2026-12-10: lap count on each player card */c.info(me.done!=null?`סיימת! מחכים לשאר…`:t<3?`מסלול: ${T.name}`:me.boost>0?'הקוף אכל בננה… פלוץ טורבו!':`מסלול ${T.name} · הקפה ${Math.min(LAPS,me.lap+1)}/${LAPS} · מקום ${place(me)}`);
      if(SND.ac){const me=cars[0],sp=Math.hypot(me.vx,me.vy);setEng(SND.me,sp,me.thr||0);const bs=cars.slice(1).reduce((a,c2)=>a+Math.hypot(c2.vx,c2.vy),0)/3;setEng(SND.bots,bs,.7);
       SND.scr.gain.setTargetAtTime(Math.min(1.4,Math.max(0,Math.abs(me.lat||0)-2.5)*.25),SND.ac.currentTime,.03)}
      {const e=document.getElementById('raceT'),L=Math.max(0,Math.ceil(RCAP-CL)),v=`${Math.floor(L/60)}:${String(L%60).padStart(2,'0')}`;if(e&&e.textContent!==v){e.textContent=v;e.parentNode.classList.toggle('low',L<=10)}}
      if(finished.length>=3||CL>RCAP){if(!LV)finish();else{if(!fGr)fGr=t;if(t-fGr>1.5+wD()&&!ended)finish()}}}
     for(const sk of skids)sk.life-=dt;skids=skids.filter(s=>s.life>0).slice(-400);for(const d of dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt;d.r+=dt*2}dust=dust.filter(d=>d.life>0);
     wRec();const wBack=wSwap();camUp(dt);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);const G2=!!(SG&&SG.ok&&gDraw(dt));if(!G2){if(!bg)bgMk();{const vx=-OX/S,vy=-OY/S;x.drawImage(bg,(vx+GM)*BK,(vy+GM)*BK,W/S*BK,H/S*BK,0,0,cv.width,cv.height)}x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY);
     for(const sk of skids){x.globalAlpha=Math.min(.5,sk.life/3);x.fillStyle='#1d2340';x.save();x.translate(sk.x,sk.y);x.rotate(sk.a);x.fillRect(-1.7,-1.9,.8,.5);x.fillRect(-1.7,1.4,.8,.5);x.restore()}x.globalAlpha=1;
     for(const d of dust){x.globalAlpha=d.life;x.fillStyle=d.col;x.beginPath();x.arc(d.x,d.y,d.r,0,7);x.fill()}x.globalAlpha=1;
     for(const b of boosts){const pu=1+Math.sin(b.ph*6)*.12,al=Math.min(1,b.life/1.5);x.globalAlpha=al;x.save();x.translate(b.x,b.y);x.scale(pu*1.3,pu*1.3);
      x.fillStyle='#ffd23f55';x.beginPath();x.arc(0,0,3,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=.3;x.stroke();x.rotate(b.ph);
      if(b.k==='boost'){x.fillStyle='#ffd23f';x.beginPath();x.arc(0,-1.1,1.9,.45,Math.PI-.45);x.arc(0,-1.6,1.9,Math.PI-.62,.62,true);x.closePath();x.fill();x.fillStyle='#6b4a1a';x.fillRect(-1.75,-.9,.35,.35);x.fillRect(1.4,-.9,.35,.35)}
      else itemIcon(b.k,1);x.restore();x.globalAlpha=1}
     for(const tr of traps){x.save();x.translate(tr.x,tr.y);x.globalAlpha=tr.arm>0?.6:1;itemIcon('trap',1);x.restore();x.globalAlpha=1}
     for(const m of missiles){x.save();x.translate(m.x,m.y);x.rotate(m.a);x.fillStyle='#f4f6fb';x.beginPath();x.moveTo(2.2,0);x.lineTo(-1.2,-.8);x.lineTo(-1.2,.8);x.fill();x.fillStyle='#ff5d5d';x.fillRect(-1.6,-.9,.6,1.8);x.restore()}
     cars.slice(1).forEach(drawCar);drawCar(cars[0])}mini();
     if(light<LT+.9){x.setTransform(dpr,0,0,dpr,0,0);const on=light<1.2?0:light<LT?1:2,bw=64,bh=170,lx=A.clientWidth/2-bw/2,ly=A.clientHeight*.22;x.globalAlpha=light>LT?Math.max(0,1-(light-LT)/.9):1;
      x.fillStyle='#1d2340';x.beginPath();x.roundRect(lx,ly,bw,bh,16);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=3;x.stroke();
      ['#ff3b3b','#ffd23f','#22d36b'].forEach((col,i)=>{const cy=ly+30+i*55;x.fillStyle=i===on?col:'#3a3f55';x.beginPath();x.arc(lx+bw/2,cy,21,0,7);x.fill();if(i===on){x.fillStyle=col+'55';x.beginPath();x.arc(lx+bw/2,cy,30,0,7);x.fill()}});
      if(on===2){x.font='700 34px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#22d36b';x.strokeText('סעו!',A.clientWidth/2,ly+bh+44);x.fillText('סעו!',A.clientWidth/2,ly+bh+44)}x.globalAlpha=1;if(light>=LT)light+=dt}
     if(SUN){const me=cars[0],[bx,by,br]=itemBtn();x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle=me.item?'#ffd23fee':'#ffffff44';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(bx,by,br,0,7);x.fill();x.stroke();
      if(me.item){x.save();x.translate(bx,by);itemIcon(me.item,br/2.6);x.restore()}else{x.fillStyle='#1d234099';x.font='700 13px GalG,GalSans,sans-serif';x.textAlign='center';x.fillText('פריט',bx,by+5)}}
     if(TWO&&!ended&&cars[0].done==null){/* arrows at the two edges, bright while held */x.setTransform(dpr,0,0,dpr,0,0);x.lineCap=x.lineJoin='round';const sd=sides(),y=A.clientHeight*.66;for(const w of[-1,1]){const on=sd[w<0?0:1],X=w<0?40:A.clientWidth-40;for(const[c2,q]of[['#1d2340',13],['#fff',7]]){x.globalAlpha=on?1:.42;x.strokeStyle=on&&q<9?'#ffd23f':c2;x.lineWidth=q;x.beginPath();x.moveTo(X-w*8,y-17);x.lineTo(X+w*9,y);x.lineTo(X-w*8,y+17);x.stroke()}}x.globalAlpha=1;x.lineCap='butt'}
     if(joy){x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#ffffff33';x.strokeStyle='#ffffffaa';x.lineWidth=3;x.beginPath();x.arc(joy.ox,joy.oy,JR,0,7);x.fill();x.stroke();
      x.fillStyle='#ffffffdd';x.beginPath();x.arc(joy.ox+joy.dx,joy.oy+joy.dy,20,0,7);x.fill()}
     wBack();requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
