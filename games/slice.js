/* mini-game "slice": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,SFX,FX,shuffle}=__K;
window.__GP['slice']=function(c){
    const DUR=c.sun?35:25,FRUIT=1,BOMB=-3;
    const KINDS=[{c:'#ff9f1c',in:'#ffd59a',leaf:1},{c:'#e8443a',in:'#fff1d6',leaf:1},{c:'#ffe14d',in:'#fff8c4'},{c:'#2f9a4d',in:'#ff5d6e',stripe:1},{c:'#7b4bb8',in:'#d9c2f0',leaf:1}];
    c.arena.style.background='radial-gradient(circle at 50% 38%,#2a7489 0%,#164454 55%,#0a222d 100%)';c.arena.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=c.arena.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);
    let W=0,H=0,R=26;const fit=()=>{W=c.arena.clientWidth;H=c.arena.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);R=Math.max(22,Math.min(W,H)/12)};fit();
    let fitN=0,stains=[],combo=[],smash=[],dbl=0,frz=0,frzO=null,objs=[],bits=[],pops=[],trail=[],score=0,t=0,next=.4,last=performance.now(),flash=0,ended=false,down=false;
    const k=()=>1+.7*Math.min(1,t/DUR);
    /* wide (user 2026-12-21): 5 columns across the screen: far left, left, centre, right, far right */const COLX=[.1,.3,.5,.7,.9];
    const launch=(ci)=>{if(ci==null)ci=Math.floor(Math.random()*5);const g=H*1.5*k()*k(),h=rnd(.55,.85)*H,x0=(COLX[ci]+rnd(-.035,.035))*W,bomb=Math.random()<.16+.1*t/DUR,ban=!bomb&&c.sun?(Math.random()<.025?'y':Math.random()<.066?'red':null):null;
     objs.push({x:x0,y:H+R,vx:(W/2-x0)*rnd(.08,.3)*k()/1.6,vy:-Math.sqrt(2*g*h),g,r:bomb?R*.9:R*rnd(.9,1.15),bomb,red:bomb&&c.sun&&Math.random()<.4,ban,kind:KINDS[Math.floor(Math.random()*KINDS.length)],a:rnd(0,6),va:rnd(-3,3)})};
    const hit=(o,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((o.x-ax)*dx+(o.y-ay)*dy)/L)),px=ax+u*dx-o.x,py=ay+u*dy-o.y;return px*px+py*py<o.r*o.r};
    const cut=(o,ang)=>{o.dead=true;
     if(o.bomb){const v=c.sun?(o.red?-3:-1):BOMB;SFX.boom();SFX.screech();if(o.red)SFX.boom();score+=v;flash=1.6;FX.shake(1);pops.push({x:o.x,y:o.y,s:'−'+(-v),col:'#ff5d5d',life:1});for(let i=0;i<14;i++)bits.push({x:o.x,y:o.y,vx:rnd(-300,300),vy:rnd(-300,300),g:300,r:rnd(3,7),col:i%2?'#ffd23f':'#ff7a2f',life:.7});return}
     if(!o.ban&&!c.sun&&down){const nw=performance.now();smash=smash.filter(q=>nw-q<1000);smash.push(nw);if(smash.length>=5&&window.unlockAch)unlockAch('slice_smash')}
     if(o.ban==='red'){o.dead=false;o.frozen=true;o.hits=0;o.inside=true;frz=2;frzO=o;SFX.slice();SFX.pluck(330,.5);pops.push({x:o.x,y:o.y-o.r*1.6,s:'חתכו!',col:'#ff5d5d',life:1});return}
     if(o.ban==='y'){dbl=2;SFX.pluck(659,.4);pops.push({x:o.x,y:o.y-o.r*1.4,s:'×2',col:'#ffd23f',life:1.2})}
     // juice stain on the board + combo for 3 or more fruits in one quick stroke (graphics upgrade)
     stains.push({x:o.x,y:o.y,r:o.r*rnd(1,1.4),col:o.ban?(o.ban==='y'?'#ffd23f':'#ff5d5d'):o.kind.c,life:2.4,a:rnd(0,6)});if(stains.length>14)stains.shift();
     {const nw=performance.now();combo=combo.filter(q=>nw-q<350);combo.push(nw);if(combo.length>=3){const n=combo.length;pops.push({x:o.x,y:o.y-o.r*2,s:`קומבו ×${n}!`,col:'#7ee0ff',life:1});FX.stars(o.x,o.y,{n:6});if(n===3)SFX.pluck&&SFX.pluck(880,.3)}}
     FX.sparks(o.x,o.y,{n:6,c:['#fff',o.ban?'#ffd23f':o.kind.in],sp:260,dir:ang,spread:.6});
     const v=FRUIT*(dbl>0&&o.ban!=='y'?2:1);SFX.slice();score+=v;pops.push({x:o.x,y:o.y,s:'+'+v,col:v>1?'#ffd23f':'#fff',life:1});
     if(o.ban){for(let i=0;i<10;i++)bits.push({x:o.x,y:o.y,vx:rnd(-220,220),vy:rnd(-260,80),g:600,r:rnd(2,5),col:o.ban==='y'?'#ffd23f':'#ff5d5d',life:.6});return}
     const nx=-Math.sin(ang),ny=Math.cos(ang);
     for(const sg of[1,-1])bits.push({half:sg,x:o.x,y:o.y,vx:o.vx+nx*sg*90,vy:Math.min(o.vy,0)*.3+ny*sg*90,g:o.g,r:o.r,kind:o.kind,a:ang,va:sg*4,life:1.4});
     for(let i=0;i<8;i++)bits.push({x:o.x,y:o.y,vx:rnd(-220,220),vy:rnd(-260,80),g:600,r:rnd(2,5),col:o.kind.in,life:.6})};
    const pt=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top,performance.now()]};
    cv.onpointerdown=e=>{e.preventDefault();down=true;smash=[];try{cv.setPointerCapture(e.pointerId)}catch(_){}trail=[pt(e)]};
    cv.onpointermove=e=>{if(!down||ended)return;const p=pt(e),q=trail[trail.length-1]||p;trail.push(p);
     const ang=Math.atan2(p[1]-q[1],p[0]-q[0]);
     // frozen red banana: every new pass of the finger across it is one cut
     if(frz>0){const o=frzO,h=hit({x:o.x,y:o.y,r:o.r*1.3},q[0],q[1],p[0],p[1]);if(h&&!o.inside){o.hits++;if(o.hits>=20&&window.unlockAch)unlockAch('slice_sun_red20');SFX.slice();o.a+=rnd(-.3,.3);for(let i=0;i<3;i++)bits.push({x:o.x,y:o.y,vx:rnd(-160,160),vy:rnd(-160,40),g:600,r:rnd(2,4),col:'#ff5d5d',life:.4})}o.inside=h;return}
     for(const o of objs)if(!o.dead&&hit(o,q[0],q[1],p[0],p[1]))cut(o,ang)};
    cv.onpointerup=cv.onpointercancel=()=>{down=false;if(frzO)frzO.inside=false};
    const fruit=(o,half)=>{x.save();x.translate(o.x,o.y);x.rotate(o.a);
     if(half){x.beginPath();x.arc(0,0,o.r,half>0?0:Math.PI,half>0?Math.PI:Math.PI*2);x.closePath();x.fillStyle=o.kind.c;x.fill();
      x.beginPath();x.arc(0,0,o.r*.82,half>0?0:Math.PI,half>0?Math.PI:Math.PI*2);x.closePath();x.fillStyle=o.kind.in;x.fill();x.restore();return}
     x.fillStyle=o.kind.c;x.beginPath();x.arc(0,0,o.r,0,7);x.fill();x.rotate(-o.a);{const fg=x.createRadialGradient(-o.r*.35,-o.r*.4,o.r*.1,0,0,o.r);fg.addColorStop(0,'rgba(255,255,255,.35)');fg.addColorStop(.55,'rgba(255,255,255,0)');fg.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=fg;x.fill()}x.rotate(o.a);
     if(o.kind.stripe){x.strokeStyle='#1f6b33';x.lineWidth=3;for(const d of[-.5,0,.5]){x.beginPath();x.ellipse(o.r*d,0,o.r*.18,o.r*.95,0,0,7);x.stroke()}}
     x.fillStyle='#ffffff55';x.beginPath();x.arc(-o.r*.35,-o.r*.35,o.r*.28,0,7);x.fill();
     if(o.kind.leaf){x.fillStyle='#3fbf5f';x.beginPath();x.ellipse(o.r*.25,-o.r*1.02,o.r*.32,o.r*.14,-.5,0,7);x.fill()}
     x.restore()};
    // bomb = a dark monkey head with a lit fuse
    // sun version (user 2026-12-09): some bombs are red and more menacing, -3; the dark ones cost only -1 there
    const bomb=o=>{const r=o.r;x.save();x.translate(o.x,o.y);
     if(o.red){const pu=.5+.5*Math.sin(performance.now()/90);const gl=x.createRadialGradient(0,0,r*.6,0,0,r*1.9);gl.addColorStop(0,`rgba(255,40,20,${.35+.3*pu})`);gl.addColorStop(1,'rgba(255,40,20,0)');x.fillStyle=gl;x.beginPath();x.arc(0,0,r*1.9,0,7);x.fill()}
     const D=o.red?'#b0101a':'#22263a',F=o.red?'#ff6a5a':'#5b6178';
     x.fillStyle=D;x.beginPath();x.arc(-r*.92,-r*.1,r*.36,0,7);x.arc(r*.92,-r*.1,r*.36,0,7);x.fill();x.fillStyle=F;x.beginPath();x.arc(-r*.92,-r*.1,r*.18,0,7);x.arc(r*.92,-r*.1,r*.18,0,7);x.fill();
     x.fillStyle=D;x.beginPath();x.arc(0,0,r,0,7);x.fill();
     x.fillStyle=F;x.beginPath();x.moveTo(-r*.66,-r*.05);x.quadraticCurveTo(-r*.33,-r*.6,0,-r*.18);x.quadraticCurveTo(r*.33,-r*.6,r*.66,-r*.05);x.quadraticCurveTo(r*.75,r*.78,0,r*.82);x.quadraticCurveTo(-r*.75,r*.78,-r*.66,-r*.05);x.fill();
     x.strokeStyle=D;x.lineWidth=r*.09;x.lineCap='round';x.beginPath();x.moveTo(-r*.5,-r*.32);x.lineTo(-r*.12,-r*.18);x.moveTo(r*.5,-r*.32);x.lineTo(r*.12,-r*.18);x.stroke();
     x.fillStyle=o.red?'#ffe14d':'#ff3b3b';x.beginPath();x.arc(-r*.28,-r*.03,r*.11,0,7);x.arc(r*.28,-r*.03,r*.11,0,7);x.fill();
     x.strokeStyle=D;x.lineWidth=r*.08;x.beginPath();x.arc(0,r*.55,r*.22,Math.PI*1.15,Math.PI*1.85);x.stroke();
     x.fillStyle='#ffffff33';x.beginPath();x.ellipse(-r*.45,-r*.6,r*.18,r*.1,-.6,0,7);x.fill();
     x.strokeStyle='#c9a26b';x.lineWidth=3;x.beginPath();x.moveTo(0,-r);x.quadraticCurveTo(8,-r-10,14,-r-8);x.stroke();
     x.fillStyle=Math.random()<.5?'#ffd23f':'#fff';x.beginPath();x.arc(14,-r-8,4+Math.random()*3,0,7);x.fill();x.restore()};
    // bananas of the sun version: yellow doubles fruit points for 2s, red freezes everything for a cutting frenzy
    const banana=o=>{const r=o.r;x.save();x.translate(o.x,o.y);x.rotate(o.a);x.fillStyle=o.ban==='y'?'#ffd23f':'#e8443a';x.strokeStyle=o.ban==='y'?'#c99a1a':'#8f1d16';x.lineWidth=3;
     x.beginPath();x.arc(0,-r*.55,r*1.1,.45,Math.PI-.45);x.arc(0,-r*.95,r*1.1,Math.PI-.62,.62,true);x.closePath();x.fill();x.stroke();x.fillStyle='#6b4a1a';x.fillRect(-r*1.05,-r*.2,r*.2,r*.2);x.fillRect(r*.85,-r*.2,r*.2,r*.2);
     if(o.frozen){x.strokeStyle='#fff';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.arc(0,0,r*1.6,0,7);x.stroke();x.setLineDash([])}x.restore();
     if(o.frozen){x.fillStyle='#fff';x.font='700 22px Fredoka,sans-serif';x.textAlign='center';x.strokeStyle='#1d2340';x.lineWidth=4;const tx=`✂ ${o.hits}`;x.strokeText(tx,o.x,o.y+r*2.4);x.fillText(tx,o.x,o.y+r*2.4)}};
    const frame=now=>{if(!c.alive())return;const dt=Math.min(.04,(now-last)/1000);last=now;
     if(((fitN=(fitN+1)%20)===0)&&cv.width!==Math.round(c.arena.clientWidth*dpr))fit();if(c.tut&&!ended)c.tut.ev('tick',{objs,H});
     if(frz>0){frz-=dt;c.info(`חתכו את הבננה האדומה! ${frz.toFixed(1)} שנ׳`);if(frz<=0){const o=frzO,v=Math.floor(o.hits/2);score+=v;o.dead=true;frzO=null;SFX.pop();pops.push({x:o.x,y:o.y,s:'+'+v,col:'#ffd23f',life:1.3});
       for(let i=0;i<16;i++)bits.push({x:o.x,y:o.y,vx:rnd(-300,300),vy:rnd(-300,100),g:600,r:rnd(2,6),col:i%2?'#ff5d5d':'#fff1d6',life:.8})}}
     else if(!ended){t+=dt;next-=dt;dbl=Math.max(0,dbl-dt);if(next<=0){const n=t>6&&Math.random()<.1?5:Math.random()<.25+.3*t/DUR?2+(Math.random()<.3):1;{const cs=shuffle([0,1,2,3,4]);for(let i=0;i<n;i++)launch(cs[i])}next=rnd(.75,1.1)/k()}
      c.info(`${dbl>0?'×2! ':''}נקודות: ${score} · נשארו ${Math.max(0,Math.ceil(DUR-t))} שנ׳`);
      c.left(DUR-t);if(t>=DUR){ended=true;c.info(`נקודות: ${score} · הזמן נגמר!`);c.after(1200,()=>c.done(score))}}
     if(frz<=0)for(const o of objs){o.vy+=o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt;if(o.y>H+R*2&&o.vy>0)o.dead=true}
     objs=objs.filter(o=>!o.dead);
     for(const b of bits){b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.va)b.a+=b.va*dt;b.life-=dt}
     bits=bits.filter(b=>b.life>0&&b.y<H+80);for(const p of pops){p.y-=40*dt;p.life-=dt}pops=pops.filter(p=>p.life>0);
     trail=trail.filter(p=>now-p[2]<140);flash=Math.max(0,flash-dt);
     x.clearRect(0,0,W,H);
     for(const st of stains){st.life-=dt;x.globalAlpha=Math.max(0,Math.min(.45,st.life*.3));x.fillStyle=st.col;x.beginPath();for(let i=0;i<9;i++){const an=st.a+i*.7,rr=st.r*(i%2?.55:1);x.lineTo(st.x+Math.cos(an)*rr,st.y+Math.sin(an)*rr)}x.fill();x.globalAlpha=1}stains=stains.filter(q=>q.life>0);
     for(const b of bits){if(b.half)fruit(b,b.half);else{x.globalAlpha=Math.min(1,b.life*2);x.fillStyle=b.col;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();x.globalAlpha=1}}
     if(frz>0){x.fillStyle='#bfe6ff22';x.fillRect(0,0,W,H)}
     for(const o of objs)o.bomb?bomb(o):o.ban?banana(o):fruit(o);
     if(trail.length>1){x.lineCap='round';x.lineJoin='round';x.save();x.shadowColor='#7ee0ff';x.shadowBlur=14;for(let i=1;i<trail.length;i++){x.strokeStyle=i>trail.length-3?'#fff':'#bff1ff';x.lineWidth=2+i*7/trail.length;x.beginPath();x.moveTo(trail[i-1][0],trail[i-1][1]);x.lineTo(trail[i][0],trail[i][1]);x.stroke()}x.restore()}
     x.textAlign='center';x.font='700 26px Fredoka,sans-serif';for(const p of pops){x.direction=/[\u0590-\u05ff]/.test(p.s)?'rtl':'ltr';x.globalAlpha=Math.min(1,p.life*1.5);x.fillStyle=p.col;x.strokeStyle='#1d2340';x.lineWidth=4;x.strokeText(p.s,p.x,p.y);x.fillText(p.s,p.x,p.y);x.globalAlpha=1}
     if(flash){x.fillStyle=`rgba(255,255,255,${flash>1?1:flash})`;x.fillRect(0,0,W,H)} // fully white 0.6s, then fades out over 1s
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
