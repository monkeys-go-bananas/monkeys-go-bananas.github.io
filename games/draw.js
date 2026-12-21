/* mini-game "draw": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,SFX,FX,FEET,SKF,mhead,gear}=__K;
window.__GP['draw']=function(c){
    const SHAPES={
     circle:{name:'עיגול'},
     hline:{name:'קו שוכב'},
     vline:{name:'קו עומד'},
     v:{name:'וי',pts:[[0,0],[.5,1],[1,0]]},
     caret:{name:'גג',pts:[[0,1],[.5,0],[1,1]]},
     s:{name:'S',pts:[[1,.08],[.75,0],[.25,0],[0,.22],[.25,.45],[.75,.55],[1,.78],[.75,1],[.25,1],[0,.92]]},
     z:{name:'Z',pts:[[0,0],[1,0],[0,1],[1,1]]},
    };
    // sun version: harder shapes (user asked for W and upside-down W; N is my addition)
    if(c.sun)Object.assign(SHAPES,{w:{name:'W',pts:[[0,0],[.25,1],[.5,0],[.75,1],[1,0]]},m:{name:'M',pts:[[0,1],[.25,0],[.5,1],[.75,0],[1,1]]},
     three:{name:'3',pts:[[.05,.12],[.3,0],[.75,.02],[.95,.2],[.8,.4],[.45,.5],[.85,.6],[1,.8],[.75,.98],[.3,1],[.05,.88]]},
     heart:{name:'לב',closed:1,pts:Array.from({length:41},(_,i)=>{const a=i/40*2*Math.PI;return[.5+16*Math.sin(a)**3/34,.45-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/34]})}});
    function resample(p,n){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
     const I=L/(n-1);let D=0;const out=[p[0]];let pts=p.map(q=>q.slice());
     for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
      if(D+d>=I&&d>0){const t=(I-D)/d,q=[pts[i-1][0]+t*(pts[i][0]-pts[i-1][0]),pts[i-1][1]+t*(pts[i][1]-pts[i-1][1])];out.push(q);pts.splice(i,0,q);D=0}else D+=d}
     while(out.length<n)out.push(pts[pts.length-1]);return out.slice(0,n)}
    const norm=p=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0||1,h=Math.max(...ys)-y0||1;return p.map(q=>[(q[0]-x0)/w,(q[1]-y0)/h])};
    if(c.sun)SHAPES.circle.closed=1,SHAPES.circle.pts=Array.from({length:41},(_,i)=>[.5+.5*Math.cos(i/40*6.2832),.5+.5*Math.sin(i/40*6.2832)]);
    const SUN=!!c.sun,TPL={};for(const k in SHAPES)if(SHAPES[k].pts)TPL[k]=SHAPES[k].closed?resample(SHAPES[k].pts,49).slice(0,48):resample(SHAPES[k].pts,48);
    /* user 2026-12-16: W was not recognised well. Extra W/M templates (lower middle peak, narrower) that count as W/M; test scratch/w/t.js: hand-like W 67% -> 100%, other shapes unchanged */const VAS={};if(SUN){[['w',[[0,0],[.25,1],[.5,.35],[.75,1],[1,0]]],['w',[[0,0],[.3,1],[.5,.55],[.7,1],[1,0]]],['w',[[.05,0],[.3,1],[.5,.2],[.7,1],[.95,0]]],['m',[[0,1],[.25,0],[.5,.65],[.75,0],[1,1]]],['m',[[0,1],[.3,0],[.5,.45],[.7,0],[1,1]]],['m',[[.05,1],[.3,0],[.5,.8],[.7,0],[.95,1]]]].forEach(([k,pp],i)=>{TPL[k+'_v'+i]=resample(pp,48);VAS[k+'_v'+i]=k})}const SH=k=>SHAPES[k]||{};
    function classify(p){if(p.length<4)return null;
     const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),M=Math.max(w,h);
     if(M<30)return null;
     const end=Math.hypot(p[0][0]-p[p.length-1][0],p[0][1]-p[p.length-1][1]);
     if(h<.22*w)return'hline';if(w<.22*h)return'vline';
     // sun version: closed shapes (star, infinity, heart) compete with the circle, from any starting point
     if(SUN){const closed=end<.35*M,q0=norm(resample(p,48));let best=null,bd=1e9;
      for(const k in TPL){const cl=!!SH(k).closed;if(cl&&!closed)continue;for(const q of[q0,q0.slice().reverse()])for(let sh=0;sh<(cl?48:1);sh+=2){let d=0;for(let i=0;i<48;i++){const a=q[(i+sh)%48],b=TPL[k][i];d+=Math.hypot(a[0]-b[0],a[1]-b[1])}d/=48;if(d<bd){bd=d;best=k}}}
      return bd<.22?(VAS[best]||best):null}
     if(end<.35*M&&Math.min(w,h)/M>.45)return'circle';
     const c=norm(resample(p,48)),r=c.slice().reverse();let best=null,bd=1e9;
     for(const k in TPL)if(!SH(k).closed&&!VAS[k])for(const q of[c,r]){let d=0;for(let i=0;i<48;i++)d+=Math.hypot(q[i][0]-TPL[k][i][0],q[i][1]-TPL[k][i][1]);d/=48;if(d<bd){bd=d;best=k}}
     return bd<.2?best:null}
    const DUR=SUN?75:30,KEYS=Object.keys(SHAPES),A=c.arena; // sun 75 s (user 2026-12-09: much longer; length my pick)
    A.style.background='linear-gradient(#5ec8ff,#bfeaff 70%)';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0)};fit();
    /* wide (user 2026-12-21): road on the left with 5 full-width platforms, drawing pad on the right; FIN = where the road ends */const PADW=()=>Math.max(220,W*.34),FIN=()=>W-PADW(),TOPY=66,LH=()=>(H-TOPY-4)/5,LY=l=>TOPY+(l+1)*LH(),RB=()=>Math.max(10,Math.min(19,(LH()-34)/2.3)),CW=34;
    const R0=19,COLS=['#ff5d5d','#ffb020','#22b35e','#3b7bff','#ff6fb5','#8a5cff'];
    let cheer=0,sad=0,bl=[],bits=[],pops=[],stroke=null,t=0,next=.3,score=0,ended=false,last=performance.now(),label=null;
    const clouds=Array.from({length:5},(_,i)=>({x:Math.random(),y:.1+i*.17,s:.6+Math.random()*.6,v:.01+Math.random()*.02}));
    const sym=(k,cx,cy,r)=>{x.strokeStyle='#fff';x.lineWidth=2.6;x.lineCap=x.lineJoin='round';x.beginPath();
     if(k==='circle')x.arc(cx,cy,r,0,7);else if(k==='hline'){x.moveTo(cx-r,cy);x.lineTo(cx+r,cy)}else if(k==='vline'){x.moveTo(cx,cy-r);x.lineTo(cx,cy+r)}
     else SHAPES[k].pts.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](cx-r+u*2*r,cy-r+v*2*r));x.stroke()};
    const HARD=['w','m','three','heart'],spawn=()=>{const live=bl.filter(o=>!o.dead),cnt={};live.forEach(o=>cnt[o.k]=(cnt[o.k]||0)+1);const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
     // sun: 40% reuse, half of them the shape most on screen, so 5 of a kind can happen (draw_sun_5, user; numbers my picks)
     const pg=Math.min(1,t/DUR),wt=q=>(q==='w'||q==='m'||q==='heart')?.6+3*pg:1,tw=KEYS.reduce((a,q)=>a+wt(q),0);let rr=Math.random()*tw,k=KEYS[KEYS.length-1];for(const q of KEYS){rr-=wt(q);if(rr<0){k=q;break}}const sp=H/rnd(8.5,10.5)*(1+1.1*t/DUR);
     const fr=[0,1,2,3,4].filter(l=>!bl.some(o=>o.lane===l&&o.x<CW*2.2)),lane=(fr.length?fr:[0,1,2,3,4])[Math.floor(Math.random()*(fr.length||5))];
     bl.push({k,lane,x:-CW,y:LY(lane)-31-RB()*1.15,vx:sp*FIN()/H,col:COLS[Math.floor(Math.random()*COLS.length)],car:COLS[Math.floor(Math.random()*COLS.length)],ph:Math.random()*6})};
    const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    cv.onpointerdown=e=>{e.preventDefault();if(ended)return;if(at(e)[0]<FIN()-10)return;/* draw only in the pad on the right */try{cv.setPointerCapture(e.pointerId)}catch(_){}stroke=[at(e)]};
    cv.onpointermove=e=>{if(stroke)stroke.push(at(e))};
    cv.onpointerup=cv.onpointercancel=()=>{if(!stroke)return;const p=stroke;stroke=null;if(ended)return;const k=classify(p);
     if(!k){label={s:'לא זוהתה צורה',life:.8,col:'#1d2340'};sad=.8;return}
     const hit=bl.filter(b=>b.k===k);if(hit.length>=3&&window.unlockAch)unlockAch(c.sun?'draw_sun_3':'draw_3');if(c.sun&&hit.length>=5&&window.unlockAch)unlockAch('draw_sun_5');if(hit.length)cheer=.9;else sad=.8;hit.slice(0,6).forEach((_,i)=>setTimeout(SFX.pop,i*70));const cmb=hit.length>=2,pp=cmb?2*hit.length:hit.length;label={s:`${SHAPES[k].name}${hit.length?' · +'+pp:''}`,life:.9,col:hit.length?'#22b35e':'#1d2340'};
     if(cmb){const n=hit.length,nm=['','','דאבל!','שלישייה!','רביעייה!','חמישייה!'][n]||('קומבו x'+n+'!'),cc=['','','#5ad8ff','#ffd23f','#ff8a3d','#ff4fd8'][n]||'#ff4fd8';FX.text(FIN()/2,H*.3,nm,{c:cc,sz:Math.min(56,28+n*5),d:1.3});FX.text(FIN()/2,H*.3+Math.min(56,28+n*5),'+'+pp,{c:'#fff',sz:26,d:1.1});FX.confetti(FIN()/2,H*.32,{n:Math.min(70,n*10)});if(n>=3&&FX.shake)FX.shake(.15+n*.05);if(FX.ring)FX.ring(FIN()/2,H*.3,{r:60+n*20,c:cc})}
     for(const b of hit){b.dead=true;score+=cmb?2:1;/* user: popping the balloon blows up the whole truck */{const gy=LY(b.lane);FX.boom(b.x,gy-12,{r:46,sh:.12});FX.burst(b.x,gy-10,{n:12,c:[b.car,'#1d2340','#ffd23f'],k:'rect',sp:200,s:4});b.x-=CW/4}pops.push({x:b.x,y:b.y,life:.4});FX.burst(b.x,b.y,{n:14,c:[b.col,'#fff',b.col],k:'rect',sp:230,s:4});FX.ring(b.x,b.y,{r:50,c:b.col});for(let i=0;i<7;i++){const a=i*.9+Math.random();bits.push({x:b.x,y:b.y,vx:Math.cos(a)*rnd(80,180),vy:Math.sin(a)*rnd(80,180),col:b.col,life:.5})}}
     bl=bl.filter(b=>!b.dead)};
    const lose=b=>{ended=true;c.stop();b.burst=true;FX.shake(.7);FX.flash('#ff5d5d',.4);c.info(`מכונית הגיעה לצד ימין · ${score} נקודות`);c.after(1400,()=>c.done({pts:score,dq:true}))};
    const frame=now=>{if(!c.alive())return;const dt=Math.min(.05,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(!ended){t+=dt;next-=dt;if(next<=0&&t<DUR){spawn();next=rnd(1.6,2.2)/(1+2*t/DUR)}
      for(const b of bl){b.x+=b.vx*dt;b.y=LY(b.lane)-31-RB()*1.15;b.ph+=dt*2;if(b.x+CW/2>=FIN()&&!ended)lose(b)}
      if(!ended){c.left(DUR-t);c.info(t<DUR?`נקודות: ${score} · עוד בלונים במשך ${Math.ceil(DUR-t)} שנ׳`:`נקודות: ${score} · פוצצו את ${bl.length} האחרונים!`);if(t>=DUR&&!bl.length){ended=true;c.stop();c.info(`כל הבלונים פוצצו! ${score} נקודות`);c.after(1200,()=>c.done({pts:score,dq:false}))}}}
     for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=300*dt;b.life-=dt}bits=bits.filter(b=>b.life>0);for(const p of pops)p.life-=dt;pops=pops.filter(p=>p.life>0);
     x.clearRect(0,0,W,H);
     x.fillStyle='#ffffffcc';for(const cl of clouds){cl.x=(cl.x+cl.v*dt)%1.2;const cx=cl.x*W*1.2-W*.1,cy=cl.y*H*.7,s=cl.s*30;x.beginPath();x.arc(cx,cy,s,0,7);x.arc(cx+s,cy-s*.4,s*1.2,0,7);x.arc(cx+s*2.1,cy,s*.9,0,7);x.fill()}
     {const F=FIN();for(let l=0;l<5;l++){const y=LY(l);x.fillStyle='#6b5a4a';x.fillRect(0,y,F,6);x.fillStyle='#4cc96b';x.fillRect(0,y-2,F,3);x.fillStyle='#ffffff55';for(let k=((t*40)%30)-30;k<F;k+=30)x.fillRect(k,y+2,12,1.5)}
      for(let k=0;k*10<H-TOPY;k++){x.fillStyle=k%2?'#fff':'#ff3b3b';x.fillRect(F-4,TOPY+k*10,8,10)}
      x.fillStyle='#ffffffb0';x.beginPath();x.roundRect(F+8,TOPY-4,W-F-14,H-TOPY,16);x.fill();x.strokeStyle='#3b7bff88';x.lineWidth=2.5;x.setLineDash([8,6]);x.stroke();x.setLineDash([]);
      if(!stroke){x.font='700 18px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#3b7bff99';x.fillText('✏️ ציירו כאן',F+4+(W-F)/2,TOPY+30)}}
     // the player: a painter monkey at the bottom; the brush follows the finger while drawing
     {cheer=Math.max(0,cheer-dt);sad=Math.max(0,sad-dt);const u=1.1,hop=cheer>0?Math.abs(Math.sin(cheer*10))*10:0,mx=W-30*u,my=H-6-hop;
      const tip=stroke&&stroke.length?stroke[stroke.length-1]:null,sx=mx+16*u,sy=my-46*u;let ang=tip?Math.atan2(tip[1]-sy,tip[0]-sx):-1.1+Math.sin(t*2)*.15;
      x.save();x.translate(mx,my);DNCX(x,70*u);x.lineCap='round';
      x.strokeStyle='#7a4a24';x.lineWidth=3.5*u;x.beginPath();x.moveTo(-8*u,-14*u);x.quadraticCurveTo(-26*u,-12*u,-24*u,-30*u);x.quadraticCurveTo(-22*u,-38*u,-16*u,-34*u);x.stroke();
      x.lineWidth=6*u;x.beginPath();x.moveTo(-5*u,-16*u);x.lineTo(-7*u,0);x.moveTo(5*u,-16*u);x.lineTo(7*u,0);x.stroke();FEET(x,[[-7*u,0],[7*u,0]],u*1.2);
      x.fillStyle='#7a4a24';x.beginPath();x.ellipse(0,-28*u,12*u,15*u,0,0,7);x.fill();SKF(x,8*u,undefined);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(0,-26*u,7*u,10*u,0,0,7);x.fill();
      x.strokeStyle='#7a4a24';x.lineWidth=5*u;x.beginPath();x.moveTo(-10*u,-36*u);x.lineTo(-18*u,cheer>0?-58*u:-24*u);x.stroke();
      // beret and palette
      x.fillStyle='#ffd23f';x.beginPath();x.ellipse(-20*u,-22*u,9*u,6*u,-.3,0,7);x.fill();['#ff5d5d','#3b7bff','#22b35e'].forEach((cl,i)=>{x.fillStyle=cl;x.beginPath();x.arc((-24+i*4)*u,(-23+i%2*2)*u,1.8*u,0,7);x.fill()});
      x.restore();x.save();x.translate(mx,my);DNCX(x,70*u);x.translate(-mx,-my);/* arm + head dance with the body (user) */
      // brush arm
      x.strokeStyle='#7a4a24';x.lineWidth=5*u;x.lineCap='round';const ex=sx+Math.cos(ang)*16*u,ey=sy+Math.sin(ang)*16*u;x.beginPath();x.moveTo(mx+9*u,my-36*u);x.lineTo(ex,ey);x.stroke();
      x.strokeStyle='#c98b4a';x.lineWidth=3*u;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(ang)*18*u,ey+Math.sin(ang)*18*u);x.stroke();
      x.fillStyle='#1d2340';x.beginPath();x.arc(ex+Math.cos(ang)*21*u,ey+Math.sin(ang)*21*u,3.2*u,0,7);x.fill();
      // head
      const hx=mx,hy=my-52*u;mhead(x,hx,hy,12*u,undefined,undefined,true);if(sad>0){x.fillStyle='#e8b98a';x.fillRect(hx-5*u,hy+2*u,10*u,4*u);x.strokeStyle='#1d2340';x.lineWidth=1.5*u;x.beginPath();x.arc(hx,hy+8*u,3*u,Math.PI*1.15,Math.PI*1.85);x.stroke()}
      // red painter's beret (unless the player wears a hat from the shop)
      if(!gear(x,hx,hy,12*u,true,undefined,['hand'])){x.fillStyle='#ff5d5d';x.beginPath();x.ellipse(hx-2*u,hy-11*u,11*u,4.5*u,-.15,0,7);x.fill();x.beginPath();x.arc(hx-2*u,hy-15*u,2*u,0,7);x.fill()}x.restore()}
     for(const b of bl){const R0=RB(),sw=Math.sin(b.ph)*2,gy=LY(b.lane),cx=b.x;
      /* pickup truck (user 2026-12-21 19:22): cab in front (right), open cargo bed behind; the helium balloon is tied to the bed with a string */const dk='#00000040';
      x.fillStyle='#0003';x.beginPath();x.ellipse(cx,gy-1,CW*.55,3,0,0,7);x.fill();
      x.fillStyle=b.car;x.beginPath();x.moveTo(cx-CW/2,gy-15);x.lineTo(cx+1,gy-15);x.lineTo(cx+1,gy-26);x.quadraticCurveTo(cx+11,gy-27,cx+13,gy-17);x.lineTo(cx+CW/2-1,gy-16);x.quadraticCurveTo(cx+CW/2+1,gy-15,cx+CW/2+1,gy-12);x.lineTo(cx+CW/2+1,gy-6);x.lineTo(cx-CW/2,gy-6);x.closePath();x.fill();x.strokeStyle='#1d2340';x.lineWidth=1.3;x.stroke();
      x.fillStyle=dk;x.fillRect(cx-CW/2+1,gy-14,CW/2-2,2.5);x.fillRect(cx-CW/2,gy-10,CW+1,2);x.strokeStyle='#1d234088';x.lineWidth=1;x.beginPath();x.moveTo(cx+1,gy-15);x.lineTo(cx+1,gy-7);x.stroke();
      x.fillStyle='#bfeaff';x.beginPath();x.moveTo(cx+3,gy-17);x.lineTo(cx+3,gy-24);x.quadraticCurveTo(cx+9,gy-24,cx+11,gy-17);x.closePath();x.fill();x.fillStyle='#ffffffaa';x.fillRect(cx+4,gy-23,1.5,4);
      x.fillStyle='#ffe066';x.beginPath();x.arc(cx+CW/2-1,gy-12,1.8,0,7);x.fill();x.fillStyle='#ff3b3b';x.fillRect(cx-CW/2-1,gy-13,2,3);x.fillStyle='#9aa3b8';x.fillRect(cx+CW/2-2,gy-7.5,4,2.5);x.fillRect(cx-CW/2-2,gy-7.5,4,2.5);
      x.fillStyle='#1d2340';for(const wx of[cx-CW/2+8,cx+CW/2-8]){x.beginPath();x.arc(wx,gy-4.5,4.8,0,7);x.fill()}x.fillStyle='#d8dbe6';for(const wx of[cx-CW/2+8,cx+CW/2-8]){x.beginPath();x.arc(wx,gy-4.5,2,0,7);x.fill()}
      const kx=cx-CW/4,bx=b.x-CW/4+sw;x.fillStyle='#8a5a2b';x.fillRect(kx-2,gy-17,4,3);x.strokeStyle='#ffffffdd';x.lineWidth=1.2;x.beginPath();x.moveTo(kx,gy-16);x.bezierCurveTo(kx-5,gy-22,bx+5,b.y+R0*1.15+8,bx,b.y+R0*1.15+2);x.stroke();
      x.fillStyle=b.burst?'#1d2340':b.col;x.beginPath();x.ellipse(bx,b.y,R0,R0*1.15,0,0,7);x.beginPath();x.moveTo(bx-2.5,b.y+R0*1.15+3);x.lineTo(bx+2.5,b.y+R0*1.15+3);x.lineTo(bx,b.y+R0*1.15-1);x.fill();x.beginPath();x.ellipse(bx,b.y,R0,R0*1.15,0,0,7);x.fill();{const bg=x.createRadialGradient(b.x+sw-R0*.35,b.y-R0*.45,R0*.1,b.x+sw,b.y,R0*1.15);bg.addColorStop(0,'rgba(255,255,255,.35)');bg.addColorStop(.5,'rgba(255,255,255,0)');bg.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=bg;x.fill()}x.fillStyle='#ffffff55';x.beginPath();x.ellipse(bx-R0*.37,b.y-R0*.42,R0*.2,R0*.3,-.5,0,7);x.fill();sym(b.k,bx,b.y+1,R0*.55)}
     for(const p of pops){x.strokeStyle=`rgba(255,255,255,${p.life*2.5})`;x.lineWidth=3;for(let i=0;i<8;i++){const a=i*.785,r1=10+(.4-p.life)*60,r2=r1+10;x.beginPath();x.moveTo(p.x+Math.cos(a)*r1,p.y+Math.sin(a)*r1);x.lineTo(p.x+Math.cos(a)*r2,p.y+Math.sin(a)*r2);x.stroke()}}
     for(const b of bits){x.globalAlpha=b.life*2;x.fillStyle=b.col;x.fillRect(b.x-3,b.y-3,6,6);x.globalAlpha=1}
     if(stroke&&stroke.length>1){x.save();x.shadowColor='#7ee0ff';x.shadowBlur=10;x.strokeStyle='#ffffff';x.lineWidth=11;x.lineCap=x.lineJoin='round';x.globalAlpha=.5;x.beginPath();stroke.forEach(([px,py],i)=>x[i?'lineTo':'moveTo'](px,py));x.stroke();x.restore();x.strokeStyle='#1d2340';x.lineWidth=7;x.lineCap=x.lineJoin='round';x.globalAlpha=.75;x.beginPath();stroke.forEach(([px,py],i)=>x[i?'lineTo':'moveTo'](px,py));x.stroke();x.globalAlpha=1}
     if(label){label.life-=dt;x.globalAlpha=Math.min(1,label.life*3);x.font='700 24px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle=label.col;x.lineWidth=6;x.strokeText(label.s,FIN()+(W-FIN())/2,H*.45);x.fillText(label.s,FIN()+(W-FIN())/2,H*.45);x.globalAlpha=1;if(label.life<=0)label=null}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
