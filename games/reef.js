/* mini-game "reef": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,shuffle,SFX,FX,SKF}=__K;
window.__GP['reef']=function(c){
    // sun (user 2026-12-09): 60s course and 12 bananas (x1.5); normal stays 40s / 8
    const A=c.arena,DUR=c.sun?60:40,LW=2.2,PEARLS=c.sun?12:8;let pearlN=0;const pearlAt=Array.from({length:PEARLS},(_,i)=>1.5+i*(DUR-5.6)/PEARLS+rnd(-1.2,1.2));A.style.background='#0a4f74';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,F=0,HY=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);F=Math.min(W*.62,H*.75);HY=H*.27};fit();
    const CAMZ=-4.2,CAMY=5.4;
    const P=(X,Y,Z)=>{const zr=Z-CAMZ,s=F/zr;return[W/2+X*s,HY+(CAMY-Y)*s*.8,s]};
    // sun pickups: one shield and one magnet per run
    // user: both at fully random times over the run (unpredictable), at least 8s apart
    const shT=rnd(4,52);let mgT;do mgT=rnd(4,52);while(Math.abs(mgT-shT)<8);let mag=0,mgAt=c.sun?[mgT]:[],shield=0,safe=0,shAt=c.sun?[shT]:[],nb=.5,t=0,dist=0,pearls=0,lane=0,px=0,py=0,vy=0,duck=0,objs=[],nextZ=rnd(16,34),freeL=0,ended=false,last=performance.now(),bub=[],hurt=0,swim=0;
    const speed=()=>11+13*Math.min(1,t/DUR);
    // Random course every play. Each row keeps one "free" lane with no tall coral, and that lane is
    // at most one step from the previous row's free lane, so the course is always passable.
    const col=()=>['#ff6f61','#ff9ec4','#ffb020','#b46cff'][Math.floor(Math.random()*4)];
    const row=z=>{const opts=[freeL-1,freeL,freeL+1].filter(l=>l>=-2&&l<=2),f=opts[Math.floor(Math.random()*opts.length)];freeL=f;
     const others=shuffle([-2,-1,0,1,2].filter(l=>l!==f)),n=Math.random()<.4?2:3;/* wide (user 2026-12-21): 5 lanes */
     for(let i=0;i<n;i++)objs.push({k:Math.random()<.5?'tall':Math.random()<.55?'low':'bar',l:others[i],z,col:col()});
     if(Math.random()<.3)objs.push({k:Math.random()<.55?'low':'bar',l:f,z,col:col()})};
    // exactly 8 pearls, one every ~4.4s, each in a lane with no tall coral nearby
    const pearl=()=>{const z=60,ok=[-2,-1,0,1,2].filter(l=>!objs.some(o=>o.l===l&&o.k!=='pearl'&&Math.abs(o.z-z)<3.5));const l=(ok.length?ok:[-2,-1,0,1,2])[Math.floor(Math.random()*(ok.length||5))];
     objs.push({k:'pearl',l,z,y:.7});pearlN++};
    const swipe={};
    A.onpointerdown=e=>{e.preventDefault();swipe.x=e.clientX;swipe.y=e.clientY;swipe.on=true};
    const act=d=>{if(ended)return;const ol=lane;if(d==='l')lane=Math.max(-2,lane-1);if(d==='r')lane=Math.min(2,lane+1);if(lane!==ol)SFX.whoosh();if(d==='u'&&py<.05){vy=7.2;duck=0;SFX.jump()}if(d==='d'){duck=.75;if(py>0)vy=-9;SFX.slide()}if(c.tut)c.tut.ev('act',d)};
    A.onpointermove=e=>{if(!swipe.on)return;const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(Math.hypot(dx,dy)<28)return;swipe.on=false;act(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d'))};
    A.onpointerup=A.onpointercancel=()=>{swipe.on=false};
    const key=e=>{const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[e.key];if(m&&c.alive()){e.preventDefault();act(m)}else if(!c.alive())removeEventListener('keydown',key)};
    addEventListener('keydown',key);
    const crash=o=>{if(safe>0)return;{const[fx,fy]=P(px,py+.6,0);if(shield){FX.ring(fx,fy,{r:80,c:'#5bc0ff',lw:8});FX.burst(fx,fy,{n:14,c:['#5bc0ff','#fff'],k:'star',sp:220});FX.shake(.4)}else{FX.shake(.8);FX.flash('#ff6b5a',.45);FX.burst(fx,fy,{n:16,c:['#ff7aa8','#ffb3c8','#fff'],sp:200,g:80})}}if(shield){shield=0;safe=1.2;o.dead=true;SFX.pop();SFX.boom();c.info('המגן הציל אותך!');return}ended=true;hurt=1;c.stop();c.info(`נתקעת באלמוג! פסילה · ${pearls}/${PEARLS} בננות`);c.after(1500,()=>{removeEventListener('keydown',key);c.done({p:pearls,dq:true,n:PEARLS})})};
    // ---- drawing ----
    const quad=(a,b,cc,d,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...cc);x.lineTo(...d);x.fill()};
    const drawObj=o=>{const X=o.l*LW,[sx,sy,s]=P(X,0,o.z);if(sy<HY-4)return;const fog=Math.max(0,Math.min(1,(o.z-8)/50));x.globalAlpha=1-fog*.75;
     if(o.k==='pearl'){const[ux,uy,us]=P(X,o.y,o.z),b=.5*us,pu=1+.15*Math.sin(t*8+o.z);x.globalAlpha=Math.max(x.globalAlpha,.85);
      // glowing banana (user: must be easy to spot): pulsing golden halo and rays
      const gl=x.createRadialGradient(ux,uy-b,0,ux,uy-b,b*3.2*pu);gl.addColorStop(0,'#fff6b0ee');gl.addColorStop(.35,'#ffd23f99');gl.addColorStop(1,'#ffd23f00');x.fillStyle=gl;x.beginPath();x.arc(ux,uy-b,b*3.2*pu,0,7);x.fill();
      x.save();x.translate(ux,uy-b);x.rotate(t*1.5);x.strokeStyle='#fff3a0aa';x.lineWidth=Math.max(1,b*.12);x.lineCap='round';for(let k=0;k<8;k++){const a=k*Math.PI/4;x.beginPath();x.moveTo(Math.cos(a)*b*1.6,Math.sin(a)*b*1.6);x.lineTo(Math.cos(a)*b*2.4*pu,Math.sin(a)*b*2.4*pu);x.stroke()}x.restore();
      x.save();x.translate(ux,uy);x.rotate(-.5);x.scale(pu,pu);x.fillStyle='#ffd23f';x.beginPath();x.arc(0,-b*.9,b*1.25,.45,Math.PI-.45);x.arc(0,-b*1.35,b*1.25,Math.PI-.62,.62,true);x.closePath();x.fill();x.strokeStyle='#c99a1a';x.lineWidth=Math.max(1,b*.12);x.stroke();x.fillStyle='#6b4a1a';x.fillRect(-b*1.12,-b*.68,b*.22,b*.22);x.fillRect(b*.9,-b*.68,b*.22,b*.22);x.restore()}
     else if(o.k==='magnet'){const[ux,uy,us]=P(X,o.y+.3,o.z),b=.45*us;x.save();x.translate(ux,uy);x.fillStyle='#ffffff55';x.beginPath();x.arc(0,0,b*1.5,0,7);x.fill();
      x.lineCap='butt';x.strokeStyle='#e8303a';x.lineWidth=b*.55;x.beginPath();x.arc(0,-b*.1,b*.6,Math.PI,0,true);x.stroke();
      x.fillStyle='#e8303a';x.fillRect(-b*.875,-b*.1,b*.55,b*.45);x.fillRect(b*.325,-b*.1,b*.55,b*.45);x.fillStyle='#e8ecf6';x.fillRect(-b*.875,b*.35,b*.55,b*.35);x.fillRect(b*.325,b*.35,b*.55,b*.35);x.restore()}
     else if(o.k==='shield'){const[ux,uy,us]=P(X,o.y+.3,o.z),b=.45*us;x.save();x.translate(ux,uy);x.fillStyle='#ffffff55';x.beginPath();x.arc(0,0,b*1.5,0,7);x.fill();x.fillStyle='#5bc0ff';x.beginPath();x.moveTo(0,-b);x.lineTo(b*.85,-b*.6);x.quadraticCurveTo(b*.85,b*.6,0,b*1.05);x.quadraticCurveTo(-b*.85,b*.6,-b*.85,-b*.6);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=Math.max(1,b*.14);x.stroke();x.restore()}
     else if(o.k==='tall'){const w=.75*s,h=3*s*.8;x.strokeStyle=o.col;x.lineCap='round';x.lineWidth=.32*s;
      x.beginPath();x.moveTo(sx,sy);x.lineTo(sx,sy-h);x.moveTo(sx,sy-h*.45);x.quadraticCurveTo(sx-w,sy-h*.55,sx-w,sy-h*.9);x.moveTo(sx,sy-h*.3);x.quadraticCurveTo(sx+w,sy-h*.4,sx+w*.9,sy-h*.8);
      x.moveTo(sx,sy-h*.7);x.quadraticCurveTo(sx+w*.5,sy-h*.8,sx+w*.4,sy-h*1.05);x.stroke()}
     else if(o.k==='low'){const w=.95*s,h=.95*s*.8;x.fillStyle=o.col;x.beginPath();x.ellipse(sx,sy-h*.45,w,h*.6,0,Math.PI,0);x.lineTo(sx+w,sy);x.lineTo(sx-w,sy);x.fill();
      x.strokeStyle='#0003';x.lineWidth=.06*s;for(let i=-2;i<=2;i++){x.beginPath();x.ellipse(sx+i*w*.32,sy-h*.35,w*.12,h*.4,0,Math.PI,0);x.stroke()}}
     else{const[ax,ay]=P(X-1,2.3,o.z),[bx,by]=P(X+1,1.15,o.z);x.fillStyle='#5b6b7d';x.beginPath();x.roundRect(ax,ay,bx-ax,by-ay,.25*s);x.fill();
      x.fillStyle='#3f4c5c';x.fillRect(ax,by-.15*s,bx-ax,.15*s);x.fillStyle='#22b35e';for(let i=0;i<4;i++){x.beginPath();x.ellipse(ax+(i+.5)*(bx-ax)/4,by+.25*s,.07*s,.3*s,0,0,7);x.fill()}
      x.strokeStyle='#5b6b7d';x.lineWidth=.18*s;const[,gy]=P(0,0,o.z);x.beginPath();x.moveTo(ax+.1*s,by);x.lineTo(ax+.1*s,gy);x.moveTo(bx-.1*s,by);x.lineTo(bx-.1*s,gy);x.stroke()}
     x.globalAlpha=1};
    const drawDiver=()=>{x.save();{const[a,b,s2]=P(px,py,0);DNCP(x,a,b-s2*.55*.2,s2*.55*2.6)}drawDiver0();x.restore()},drawDiver0=()=>{const[sx,sy,s]=P(px,py,0),[gx,gy]=P(px,0,0),u=s*.55,dk=duck>0?.55:1,k=Math.sin(swim*9);
     x.fillStyle='#0005';x.beginPath();x.ellipse(gx,gy,u*.8,u*.2,0,0,7);x.fill();
     const by=sy-u*.2;
     // flippers
     x.fillStyle='#ffd23f';x.beginPath();x.moveTo(sx-u*.35,by-u*.1);x.lineTo(sx-u*.7-k*u*.15,by+u*.55);x.lineTo(sx-u*.2,by+u*.35);x.fill();
     x.beginPath();x.moveTo(sx+u*.35,by-u*.1);x.lineTo(sx+u*.7+k*u*.15,by+u*.55);x.lineTo(sx+u*.2,by+u*.35);x.fill();
     // tail
     x.strokeStyle='#7a4a24';x.lineWidth=u*.12;x.lineCap='round';x.beginPath();x.moveTo(sx+u*.3,by-u*.4*dk);x.quadraticCurveTo(sx+u*.95,by-u*.3,sx+u*.85,by-u*(.9+.1*k)*dk);x.quadraticCurveTo(sx+u*.8,by-u*1.15*dk,sx+u*.65,by-u*1.05*dk);x.stroke();
     // body (seen from behind: brown back with a tan patch)
     x.fillStyle='#7a4a24';x.beginPath();x.roundRect(sx-u*.42,by-u*1.6*dk,u*.84,u*1.6*dk,u*.35);x.fill();SKF(x,u*.3,undefined);
     x.fillStyle='#8d5a2b';x.beginPath();x.ellipse(sx,by-u*.8*dk,u*.24,u*.45*dk,0,0,7);x.fill();
     // arms
     x.strokeStyle='#7a4a24';x.lineWidth=u*.2;x.beginPath();x.moveTo(sx-u*.4,by-u*1.3*dk);x.lineTo(sx-u*.8,by-u*(1.3+.25*k)*dk);x.moveTo(sx+u*.4,by-u*1.3*dk);x.lineTo(sx+u*.8,by-u*(1.3-.25*k)*dk);x.stroke();
     // head with ears, mask strap and snorkel
     const hy=by-u*1.6*dk-u*.34;x.fillStyle='#7a4a24';x.beginPath();x.arc(sx-u*.42,hy,u*.16,0,7);x.arc(sx+u*.42,hy,u*.16,0,7);x.fill();SKF(x,u*.3,undefined);x.fillStyle='#e8b98a';x.beginPath();x.arc(sx-u*.42,hy,u*.08,0,7);x.arc(sx+u*.42,hy,u*.08,0,7);x.fill();
     x.fillStyle='#7a4a24';x.beginPath();x.arc(sx,hy,u*.38,0,7);x.fill();SKF(x,u*.3,undefined);x.fillStyle='#5a3418';x.beginPath();x.arc(sx,hy-u*.3,u*.1,Math.PI,0);x.fill();
     x.strokeStyle='#1d2340';x.lineWidth=u*.1;x.beginPath();x.moveTo(sx-u*.38,hy+u*.02);x.lineTo(sx+u*.38,hy+u*.02);x.stroke();
     x.strokeStyle='#ff9f1c';x.lineWidth=u*.11;x.beginPath();x.moveTo(sx+u*.3,hy+u*.05);x.lineTo(sx+u*.42,hy-u*.55);x.stroke();
     if(shield||safe>0){x.globalAlpha=safe>0?(Math.sin(t*30)>0?.8:.2):.5+.2*Math.sin(t*6);x.strokeStyle='#5bc0ff';x.fillStyle='#5bc0ff33';x.lineWidth=u*.12;x.beginPath();x.arc(sx,sy-u*.6,u*1.25,0,7);x.fill();x.stroke();x.globalAlpha=1}
     if(hurt){x.fillStyle=`rgba(255,93,93,${hurt*.4})`;x.fillRect(0,0,W,H)}};
    const frame=now=>{if(!c.alive()){removeEventListener('keydown',key);return}const dt=Math.min(.04,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(!ended){t+=dt;const v=speed(),dz=v*dt;dist+=dz;swim+=dt;nb-=dt;if(nb<=0){nb=rnd(.25,1.1);SFX.bubble(rnd(.06,.16));if(Math.random()<.35)setTimeout(()=>SFX.bubble(rnd(.05,.12)),rnd(60,160))}
      for(const o of objs)o.z-=dz;nextZ-=dz;if(nextZ<60&&t<DUR-2.5){row(nextZ+0);nextZ+=rnd(9,14)*(1+.3*t/DUR)}
      if(pearlN<PEARLS&&t>=pearlAt[pearlN])pearl();
      if(shAt.length&&t>=shAt[0]){shAt.shift();const z=60,ok=[-2,-1,0,1,2].filter(l=>!objs.some(o=>o.l===l&&Math.abs(o.z-z)<3.5));objs.push({k:'shield',l:(ok.length?ok:[-2,-1,0,1,2])[Math.floor(Math.random()*(ok.length||5))],z,y:.7})}
      safe=Math.max(0,safe-dt);mag=Math.max(0,mag-dt);
      // magnet (sun, user 2026-12-09): for 10s every banana ahead flies to you, from any lane and height
      if(mag>0)for(const o of objs){if(o.k!=='pearl'||o.dead||o.z>26)continue;const k=Math.min(1,dt*7);o.l+=(px/LW-o.l)*k;o.y+=(py+.4-o.y)*k;o.z-=dt*14;o.pull=1}
      if(mgAt.length&&t>=mgAt[0]){mgAt.shift();const z=60,ok=[-2,-1,0,1,2].filter(l=>!objs.some(o=>o.l===l&&Math.abs(o.z-z)<3.5));objs.push({k:'magnet',l:(ok.length?ok:[-2,-1,0,1,2])[Math.floor(Math.random()*(ok.length||5))],z,y:.7})}
      px+=(lane*LW-px)*Math.min(1,dt*12);vy-=16*dt;py=Math.max(0,py+vy*dt);if(py===0)vy=0;duck=Math.max(0,duck-dt);
      for(const o of objs){if(o.dead||Math.abs(o.z)>.7)continue;if(Math.abs(o.l*LW-px)>LW*.55)continue;
       if(o.k==='pearl'){if(o.pull||Math.abs(py+.4-o.y)<1.2){o.dead=true;pearls++;{const[fx,fy]=P(px,py+1,0);FX.stars(fx,fy,{n:6,c:['#ffd23f','#fff6b0']});FX.text(fx,fy-30,'+1',{sz:24})}if(pearls>=PEARLS&&window.unlockAch)unlockAch(c.sun?'reef_sun_all':'reef_all');if(o.pull)SFX.pluck(784,.25)}}
       else if(o.k==='shield'){if(Math.abs(py+.4-o.y)<1.2){o.dead=true;shield=1;{const[fx,fy]=P(px,py+.6,0);FX.ring(fx,fy,{r:60,c:'#5bc0ff'})}SFX.pluck(523,.4);c.info('יש לך מגן!')}}
       else if(o.k==='magnet'){if(Math.abs(py+.4-o.y)<1.2){o.dead=true;mag=10;{const[fx,fy]=P(px,py+.6,0);FX.ring(fx,fy,{r:60,c:'#ff5d5d'});FX.sparks(fx,fy,{n:10,c:['#ff5d5d','#fff']})}SFX.pluck(659,.4);SFX.pluck(988,.3,.06)}}
       else if(o.k==='tall'||(o.k==='low'&&py<.85)||(o.k==='bar'&&duck<=0&&py+1.8>1.15)){crash(o);if(ended)break}}
      objs=objs.filter(o=>!o.dead&&o.z>-3);if(c.tut&&!ended)c.tut.ev('tick',{objs,lane,py});
      if(!ended&&safe<=0)c.info(`${shield?'🛡 ':''}${mag>0?'🧲 '+Math.ceil(mag)+' · ':''}${pearls}/${PEARLS} בננות · נשארו ${Math.max(0,Math.ceil(DUR-t))} שנ׳`);
      if(t>=DUR&&!ended){ended=true;c.stop();c.info(`סוף המסלול! ${pearls}/${PEARLS} בננות`);c.after(1300,()=>{removeEventListener('keydown',key);c.done({p:pearls,dq:false,n:PEARLS})})}}
     else hurt=Math.max(0,hurt-dt);
     // water
     const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2bb3d9');g.addColorStop(.32,'#0f6d98');g.addColorStop(1,'#073a57');x.fillStyle=g;x.fillRect(0,0,W,H);
     x.save();x.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const bx=W*(.12+k*.2)+Math.sin(t*.5+k*1.7)*W*.05,al=.05+.035*Math.sin(t*.8+k);const sg=x.createLinearGradient(0,0,0,H*.7);sg.addColorStop(0,`rgba(200,245,255,${al})`);sg.addColorStop(1,'rgba(200,245,255,0)');x.fillStyle=sg;x.beginPath();x.moveTo(bx-W*.03,0);x.lineTo(bx+W*.03,0);x.lineTo(bx+W*.12,H*.7);x.lineTo(bx-W*.02,H*.7);x.fill()}x.restore();
     x.fillStyle='#ffffff10';for(let i=0;i<5;i++){const ox=((i*.23+t*.01)%1)*W;x.beginPath();x.moveTo(ox,0);x.lineTo(ox+W*.08,0);x.lineTo(ox-W*.1,H*.8);x.lineTo(ox-W*.2,H*.8);x.fill()}
     x.fillStyle='#0b4a66';for(let i=0;i<9;i++){const kx=(i+.5)*W/9,kh=H*(.05+((i*37)%5)*.012);x.beginPath();x.ellipse(kx,HY,W*.03,kh,0,Math.PI,0);x.fill()}
     // sand floor
     quad(P(-5.8,0,0-3.5),P(5.8,0,-3.5),P(5.8,0,70),P(-5.8,0,70),'#e9cf8f');
     x.fillStyle='#d9b96e';const off=dist%4;for(let z=-off;z<70;z+=4)for(const lx of[-LW*1.5,-LW/2,LW/2,LW*1.5]){const a=P(lx-.06,0,z),b=P(lx+.06,0,z),cc=P(lx+.06,0,z+2),d=P(lx-.06,0,z+2);if(a[1]>HY)quad(a,b,cc,d,'#c9a65a')}
     x.fillStyle='rgba(11,74,102,.0)';
     const fg=x.createLinearGradient(0,HY,0,HY+H*.12);fg.addColorStop(0,'#0f6d98');fg.addColorStop(1,'#0f6d9800');x.fillStyle=fg;x.fillRect(0,HY-2,W,H*.12);
     const sorted=objs.slice().sort((a,b)=>b.z-a.z);let drew=false;
     for(const o of sorted){if(!drew&&o.z<0){drawDiver();drew=true}drawObj(o)}if(!drew)drawDiver();
     if(Math.random()<.3)bub.push({x:Math.random()*W,y:H+5,r:rnd(2,5)});x.strokeStyle='#ffffff88';x.lineWidth=1.5;for(const b of bub){b.y-=60*dt;b.x+=Math.sin(b.y/20)*.4;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.stroke()}bub=bub.filter(b=>b.y>-10);
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
