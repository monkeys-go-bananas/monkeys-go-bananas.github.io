/* mini-game "cats": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {shuffle,gearSVG,CATS_FAST_SUN,CATS_FAST,FX,SFX}=__K;
window.__GP['cats']=function(c){const __K=c.KX||window.__KX,VW=c.view||null;const {SFX}=__K;
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};c.tap(FY);
    const LIMIT=c.sun?120:60;/* user 2026-12-10: normal 1 minute, sun 2 minutes (were 120/180) */
    const N=c.sun?8:6,PAL=['#ffad5c','#6fa8ff','#7ad98b','#ffe066','#ff9ec4','#b9a6ff','#9ee6e0','#d8c3a5'];
    const solve=(reg,limit)=>{let cnt=0,sol=null;const col=Array(N).fill(false),used=Array(N).fill(false),p=[];
     const go=r=>{if(cnt>=limit)return;if(r===N){cnt++;sol=p.slice();return}
      for(let k=0;k<N;k++){if(col[k]||used[reg[r][k]]||(r&&Math.abs(p[r-1]-k)<2))continue;col[k]=used[reg[r][k]]=true;p.push(k);go(r+1);p.pop();col[k]=used[reg[r][k]]=false}};go(0);return{cnt,sol}};
    let reg,sol;if(VW){reg=VW.init.reg;sol=VW.init.sol}
    for(let tries=0;tries<3000&&!sol;tries++){
     let perm=null;for(let k=0;k<200&&!perm;k++){const q=shuffle([...Array(N).keys()]);if(q.every((v,i)=>!i||Math.abs(v-q[i-1])>1))perm=q}
     if(!perm)continue;
     reg=Array.from({length:N},()=>Array(N).fill(-1));const front=[];perm.forEach((k,r)=>{reg[r][k]=r;front.push([r,k])});
     let left=N*N-N;
     while(left){const i=Math.floor(Math.random()*front.length),[r,k]=front[i];
      const nb=shuffle([[r+1,k],[r-1,k],[r,k+1],[r,k-1]]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&reg[a][b]<0);
      if(!nb.length){front.splice(i,1);continue}const[a,b]=nb[0];reg[a][b]=reg[r][k];front.push([a,b]);left--}
     const res=solve(reg,2);if(res.cnt===1)sol=res.sol}
    const pal=VW?VW.init.pal:shuffle(PAL).slice(0,N);
    const CAT='<svg viewBox="0 0 40 40"><circle cx="7" cy="20" r="5" fill="#7a4a24"/><circle cx="7" cy="20" r="2.5" fill="#e8b98a"/><circle cx="33" cy="20" r="5" fill="#7a4a24"/><circle cx="33" cy="20" r="2.5" fill="#e8b98a"/><circle class="face" cx="20" cy="21" r="13" fill="#7a4a24"/><circle cx="20" cy="21" r="13" fill="url(#mkShade)"/><path d="M11 20q2-8 9-4q7-4 9 4q2 12-9 12q-11 0-9-12z" fill="url(#mkFace)"/><ellipse cx="16" cy="20" rx="2.6" ry="3" fill="#fff"/><ellipse cx="24" cy="20" rx="2.6" ry="3" fill="#fff"/><circle cx="16.4" cy="20.4" r="1.7" fill="#1d2340"/><circle cx="24.4" cy="20.4" r="1.7" fill="#1d2340"/><circle cx="17" cy="19.6" r=".6" fill="#fff"/><circle cx="25" cy="19.6" r=".6" fill="#fff"/><ellipse cx="13.5" cy="25" rx="2" ry="1.2" fill="#ff8a8a" opacity=".4"/><ellipse cx="26.5" cy="25" rx="2" ry="1.2" fill="#ff8a8a" opacity=".4"/><path d="M16 26q4 3 8 0" stroke="#1d2340" stroke-width="1.4" fill="none" stroke-linecap="round"/><g transform="translate(20 26) scale(.5)">'+gearSVG(false)+'</g></svg>';
    const X='<svg viewBox="0 0 40 40"><path d="M13 13l14 14M27 13L13 27" stroke="#1d2340" stroke-width="3.5" stroke-linecap="round" opacity=".55"/></svg>';
    const st=Array.from({length:N},()=>Array(N).fill(0)); // 0 empty, 1 X, 2 cat
    c.arena.style.containerType='size';const nBig=!!window.H4N&&!(window.TRY&&TRY.old),NBST='<style>body.short.wide.gplay .hud{position:fixed;margin:0;top:calc(42px + var(--rsR,0px) + max(4px,env(safe-area-inset-top,0px)));right:calc(10px + var(--rsB,env(safe-area-inset-right,0px)))}</style><div class="cats" style="padding:14px max(10px,calc(100cqh + 350px - 100cqw)) 14px 10px"><div class="cg" style="width:min(100%,calc(100cqh - 30px),560px);';
    c.arena.innerHTML=`${nBig?NBST:'<div class="cats" style="padding:76px 10px 8px"><div class="cg" style="width:min(100%,calc(100cqh - 84px),560px);'}grid-template-columns:repeat(${N},minmax(0,1fr));grid-template-rows:repeat(${N},minmax(0,1fr))">`+
     Array.from({length:N*N},(_,i)=>{const r=Math.floor(i/N),k=i%N,g=reg[r][k],bw=(a,b)=>a<0||b<0||a>=N||b>=N||reg[a][b]!==g?'3px':'0';
      return `<button class="cc" data-i="${i}" aria-label="משבצת" style="background:${pal[g]};border-top-width:${bw(r-1,k)};border-bottom-width:${bw(r+1,k)};border-left-width:${bw(r,k-1)};border-right-width:${bw(r,k+1)}"></button>`}).join('')+'</div></div>';
    const cells=[...c.arena.querySelectorAll('.cc')];
    let lastI=-1,lastT=0,won=false;
    let usedX=false; // achievement (user): find every monkey without placing a single X
    const check=()=>{const cats=[];for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(st[r][k]===2)cats.push([r,k]);
     const bad=new Set();
     for(let a=0;a<cats.length;a++)for(let b=a+1;b<cats.length;b++){const[r1,k1]=cats[a],[r2,k2]=cats[b];
      if(r1===r2||k1===k2||reg[r1][k1]===reg[r2][k2]||(Math.abs(r1-r2)<2&&Math.abs(k1-k2)<2)){bad.add(r1*N+k1);bad.add(r2*N+k2)}}
     cells.forEach((el,i)=>el.classList.toggle('bad',bad.has(i)));
     if(cats.length===N&&!bad.size&&!won){won=true;const t=c.stop();if(!usedX&&window.unlockAch)unlockAch(c.sun?'cats_sun_nox':'cats_nox');if(window.unlockAch&&t<(c.sun?CATS_FAST_SUN:CATS_FAST))unlockAch(c.sun?'cats_sun_fast':'cats_fast');cells.forEach((el,i)=>el.style.setProperty('--d',((i%N)+Math.floor(i/N))*45));grid.parentNode.classList.add('win');{const r=grid.getBoundingClientRect(),a=c.arena.getBoundingClientRect();FY.confetti(r.left-a.left+r.width/2,r.top-a.top+r.height/3,{n:40})}c.info('כל הקופים נמצאו!');c.after(900,()=>c.done({done:true,time:t,found:N,n:N}))}};
    const found=()=>st.reduce((n,row,r)=>n+row.filter((v,k)=>v===2&&sol[r]===k).length,0);
    const t0=performance.now();
    const tick=()=>{if(won)return;const left=Math.ceil(LIMIT-(performance.now()-t0)/1000);c.left(left);c.info(nBig?`נמצאו ${found()} מתוך ${N}`:`נמצאו ${found()} מתוך ${N} · נשארו ${Math.max(0,left)} שנ׳`);
     if(left<=0){won=true;c.info(`הזמן נגמר · נמצאו ${found()} מתוך ${N}`);c.after(1200,()=>c.done({found:found(),n:N}))}else c.after(250,tick)};
    c.cut(()=>{if(won)return;won=true;c.info(`הזמן נגמר · נמצאו ${found()} מתוך ${N}`);c.after(1200,()=>c.done({found:found(),n:N}))});/* NOWAIT */
    // drag (user): press on an empty cell and slide = X on every cell passed; press on an X and slide = clear the X on every cell passed
    let drag=null;const grid=c.arena.querySelector('.cg');grid.style.touchAction='none';
    grid.addEventListener('touchstart',e=>{if(e.cancelable&&!(window.MSR&&MSR.off.tap))e.preventDefault()},{passive:false});
    grid.addEventListener('pointermove',e=>{if(!drag||won)return;if(e.pointerType==='mouse'&&!e.buttons){drag=null;return}
     const el=document.elementFromPoint(e.clientX,e.clientY),cc=el&&el.closest&&el.closest('.cc');if(!cc||!grid.contains(cc))return;const i=+cc.dataset.i;if(drag.seen.has(i))return;drag.seen.add(i);
     const r=Math.floor(i/N),k=i%N;if(drag.mode==='x'&&st[r][k]===0){st[r][k]=1;usedX=true;cc.innerHTML=X;SFX.click(0,1)}else if(drag.mode==='clear'&&st[r][k]===1){st[r][k]=0;cc.innerHTML='';SFX.click(1,1)}
     lastI=-1});
    const endDrag=()=>{drag=null};grid.addEventListener('pointerup',endDrag);grid.addEventListener('pointercancel',endDrag);
    cells.forEach(el=>el.onpointerdown=e=>{e.preventDefault();if(won)return;const i=+el.dataset.i,r=Math.floor(i/N),k=i%N,now=performance.now();
     try{el.releasePointerCapture(e.pointerId)}catch(_){}
     const was=st[r][k];
     if(i===lastI&&now-lastT<350)st[r][k]=2;else st[r][k]=st[r][k]===0?1:0;
     drag=st[r][k]===2||was===2?null:{mode:was===0?'x':'clear',seen:new Set([i])};
     lastI=i;lastT=now;if(st[r][k]===1)setTimeout(()=>{if(st[r][k]===1)usedX=true},380);/* an X that stays (not the first half of a double tap) */el.innerHTML=st[r][k]===2?CAT:st[r][k]===1?X:'';if(st[r][k]===2){if(sol[r]===k)SFX.monkey()}else SFX.click(st[r][k]===0?1:0);
     if(st[r][k]===2){const q=el.getBoundingClientRect(),a=c.arena.getBoundingClientRect();if(sol[r]===k)FY.stars(q.left-a.left+q.width/2,q.top-a.top+q.height/2,{n:5,sp:90,s:4});else{window.SHB&&SHB();FY.shake(.6,grid.parentNode)}}
     if(st[r][k]===2&&sol[r]!==k){won=true;el.classList.add('bad');st[r][k]=0;const f=found();
      c.info(`נפסלת: אין קוף במשבצת הזאת · נמצאו ${f} מתוך ${N}`);c.after(1600,()=>c.done({dq:true,found:f,n:N}));return}
     check()});
    /* ---------- the board, the monkeys and the jungle drawn by the graphics card (games/gfx.js); the cells stay page elements (touch, tutorial) and show themselves again without a graphics card ---------- */
    const A=c.arena,SUN=!!c.sun,cv=document.createElement('canvas');cv.width=cv.height=2;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';A.insertBefore(cv,A.firstChild);const gBox=A.lastElementChild;gBox.style.zIndex=1;
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({still:1,A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:SUN?[.52,.48,.45]:[.5,.5,.5]});
    const gOn=()=>!!(SG&&SG.ok),gb=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,SG.D*1.1,fn),GK=window.GFX&&GFX.P;let gW=0,gH=0,gN=0,gB=null,gHide=0,gBusy=2,gLast=performance.now(),gOdd=0,gWin=0;const gT=new Float32Array(N*N).fill(9),gP=new Uint8Array(N*N),gBad=new Float32Array(N*N);
    const gCss=on=>{if(gHide===on)return;gHide=on;cells.forEach((el,i)=>{el.style.background=on?'transparent':pal[reg[Math.floor(i/N)][i%N]];el.style.borderColor=on?'transparent':'';el.style.boxShadow=on?'none':''});if(on&&!document.getElementById('gCatCss')){const s=document.createElement('style');s.id='gCatCss';s.textContent='.gcat .cc::after{display:none}.gcat .cc svg{opacity:0!important;animation:none}.gcat .cc{animation:none!important}.gcat .cg{background:none!important;border-color:transparent!important;box-shadow:none!important}';document.head.appendChild(s)}gBox.classList.toggle('gcat',!!on)};
    /* ---------- the new look (H4N = its pictures, ordered by h4-pics.js). Only the drawing changes; without the pictures the old drawing stays ---------- */
    const NW=window.H4N&&SG?H4N('cats',SUN):null,nOn=()=>!!(NW&&NW.ok),nHd=()=>nOn()&&NW.mk.head;
    const NC={'#ffad5c':'#ff9a35','#6fa8ff':'#3f8cf5','#7ad98b':'#45c263','#ffe066':'#ffd02e','#ff9ec4':'#ff6fa8','#b9a6ff':'#9a78f5','#9ee6e0':'#35cfc8','#d8c3a5':'#c79a6a'};
    const nBack=()=>{const z=Math.min(1.6,SG.D),w=gW,h=gH,c=GFX.cvs(w*z,h*z),b=c.getContext('2d'),k=Math.max(h/900,w/2160);b.imageSmoothingQuality='high';b.scale(z,z);b.drawImage(NW.im.bg,(w-2160*k)/2,(h-900*k)/2,2160*k,900*k);if(GFX.eX)GFX.eX.f(b,NW.im.bg,(w-2160*k)/2,(h-900*k)/2,2160*k,900*k,h);return c};
    /* the board once: the cut hedge around it, every colour area = one thick glossy tile */
    const nBoard=()=>{const s=gB.s,m=s*.12,z=Math.min(2.4,SG.D*1.05),cc=GFX.cvs((s+m*2)*z,(s+m*2)*z),b=cc.getContext('2d'),e=s/N;b.imageSmoothingQuality='high';b.scale(z,z);b.translate(m,m);
     b.save();b.shadowColor='rgba(12,8,40,.55)';b.shadowBlur=14*z;b.shadowOffsetX=3*z;b.shadowOffsetY=6*z;b.fillStyle='#173a2c';b.beginPath();b.roundRect(-s*.045,-s*.045,s*1.09,s*1.09,s*.05);b.fill();b.restore();
     b.fillStyle=SUN?'#1a1440':'#24304a';b.beginPath();b.roundRect(-5,-5,s+10,s+10,9);b.fill();
     const R=e*.24,gp=1.7,same=(r,k,g)=>r>=0&&k>=0&&r<N&&k<N&&reg[r][k]===g,mix=(h,f,t)=>{const n=parseInt(h.slice(1),16),q=t==null?(f<0?0:0xffffff):t,a=Math.abs(f);return'rgb('+[16,8,0].map(o=>Math.round(((n>>o)&255)*(1-a)+((q>>o)&255)*a)).join(',')+')'};
     for(let G=0;G<N;G++){const col=NC[pal[G]]||pal[G],pth=(d,oy)=>{b.beginPath();for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(reg[r][k]===G){const u=same(r-1,k,G),w=same(r+1,k,G),l=same(r,k-1,G),i=same(r,k+1,G),x0=k*e+(l?-.6:gp+d),x1=(k+1)*e-(i?-.6:gp+d),y0=r*e+(u?-.6:gp+d)+oy,y1=(r+1)*e-(w?-.6:gp+d)+oy,rr=Math.max(1,R-d);b.roundRect(x0,y0,x1-x0,y1-y0,[u||l?0:rr,u||i?0:rr,w||i?0:rr,w||l?0:rr])}},th=e*.075;
      b.fillStyle=mix(col,.62,0x1c0f3a);pth(0,th*.55);b.fill();b.fillStyle=mix(col,.36,0x3a1454);pth(1.1,th*.10);b.fill();
      b.fillStyle=mix(col,.60);pth(1.1,-th*.55);b.fill();b.fillStyle=col;pth(2.3,-th*.12);b.fill();
      b.save();pth(2.3,-th*.12);b.clip();const g=b.createLinearGradient(0,0,s*.8,s);g.addColorStop(0,'rgba(255,255,255,.26)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,0,80,.20)');b.fillStyle=g;b.fillRect(0,0,s,s);
      /* every square = a shallow cushion of its own, lit from the upper left */
      for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(reg[r][k]===G){const X=k*e+e*.11,Y=r*e+e*.10,w=e*.78,q=e*.20;b.fillStyle=mix(col,.22,0x3a1454);b.beginPath();b.roundRect(X,Y,w,w,q);b.fill();b.fillStyle=mix(col,.34);b.beginPath();b.roundRect(X+e*.022,Y+e*.035,w-e*.022,w-e*.035,q*.95);b.fill();const f=b.createLinearGradient(X,Y,X+w*.7,Y+w);f.addColorStop(0,mix(col,.05));f.addColorStop(1,mix(col,.17));b.fillStyle=f;b.beginPath();b.roundRect(X+e*.022,Y+e*.022,w-e*.05,w-e*.05,q*.9);b.fill();b.fillStyle='rgba(255,255,255,.30)';b.beginPath();b.ellipse(X+w*.27,Y+w*.17,w*.15,w*.055,-.18,0,7);b.fill()}b.restore()}
     const f=s*1.2346;b.drawImage(NW.im.frame,s/2-f/2,s/2-f/2,f,f);return cc};
    /* two crossed sticks of chalk */
    const nX=b=>{b.lineCap='round';for(const[a,c]of[[1,0],[-1,1]]){const p=(w,s,ox,oy)=>{b.strokeStyle=s;b.lineWidth=w;b.beginPath();b.moveTo(-8.6*a+ox,-8.6+oy);b.lineTo(8.6*a+ox,8.6+oy);b.stroke()};if(!c){b.save();b.globalAlpha=.3;p(9,'#1c1230',1.2,2.4);b.restore()}p(9.4,'#2a1c4a',0,0);p(6.4,'#b9bfe0',.3,.6);p(5,'#ffffff',-.3,-.5)}};
    const nFace=im=>gb('nhd'+(im===NW.mk.bad?1:0),100,100,50,50,b=>b.drawImage(im,-45,-45,90,90));
    const gRect=()=>{let X=0,Y=0,e=grid;while(e&&e!==A){X+=e.offsetLeft;Y+=e.offsetTop;e=e.offsetParent}return{x:X+grid.clientLeft,y:Y+grid.clientTop,s:grid.clientWidth}};
    const gBack=()=>{const z=Math.min(1.6,SG.D),W=gW,H=gH,cc=GFX.cvs(W*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(14);b.scale(z,z);const C=SUN?['#ffc070','#e08038','#7a3020','#34101a']:['#7fd6a0','#2f9a74','#0f4c48','#062430'];const g=b.createRadialGradient(W/2,H*.4,10,W/2,H*.45,W*.62);C.forEach((c2,i)=>g.addColorStop([0,.32,.74,1][i],c2));b.fillStyle=g;b.fillRect(0,0,W,H);
     const T=SUN?['#6a3020','#9c4e2c','#c8743c']:['#1a5a4c','#2a7a62','#48a07c'],L=SUN?[['#8a4020','#b86430','#dc8c44'],['#5a2418','#8a3e22','#b85e2e']]:[['#1c6e50','#2c9464','#54bc7c'],['#0c4438','#176650','#2a8c62']];
     b.globalAlpha=.55;for(let i=0;i<8;i++)GK.trunk(b,W*(i+.5)/8+q()*24,-10,H+10,18+q()*22,T,q);b.globalAlpha=.85;for(let i=0;i<14;i++)GK.crown(b,W*i/13,H*.03+q()*18,46+q()*34,L[0],q);b.globalAlpha=1;
     GK.hills(b,0,W,H*.93,H*.05,120,.4,SUN?'#a85a28':'#2a8a50',SUN?'#7a3a1c':'#14583c');for(let i=0;i<9;i++)GK.crown(b,(i%2?W*.78:W*.02)+q()*W*.22,H*.9+q()*H*.08,30+q()*26,L[1],q);
     for(const x of[W*.055,W*.945]){GK.trunk(b,x,-10,H+12,W*.05,T,q);for(let i=0;i<4;i++)GK.vine(b,x+(q()-.5)*W*.11,-4,H*(.35+q()*.4),SUN?['#6a3a14','#a86a28','#d0964a']:['#12503a','#2f9a5a','#6ad07c'],q)}
     for(let i=0;i<5;i++)GK.vine(b,W*(.14+.18*i)+q()*20,-4,H*(.1+q()*.12),SUN?['#6a3a14','#a86a28','#d0964a']:['#12503a','#2f9a5a','#6ad07c'],q);
     for(let i=0;i<30;i++){const X=q()*W;GK.flower(b,X,H*(.93+q()*.06),3+q()*3,['#fff','#ff9ac8','#ffe14d','#c79bff'][i%4])}GK.grass(b,-6,W+6,H+2,SUN?['#a86a28','#c88438','#7a4418']:['#1f7a48','#36a058','#125a38'],q,2);
     for(let i=0;i<30;i++){b.fillStyle=`rgba(255,250,200,${.03+q()*.06})`;b.beginPath();b.arc(q()*W,q()*H,4+q()*14,0,7);b.fill()}return cc};
    /* the whole board once: carved wood frame, every colour area = one raised cushion with round corners */
    const gBoard=()=>{const s=gB.s,m=26,z=Math.min(2.4,SG.D*1.05),cc=GFX.cvs((s+m*2)*z,(s+m*2)*z),b=cc.getContext('2d'),q=GFX.seeded(8),e=s/N;b.scale(z,z);b.translate(m,m);
     b.save();b.shadowColor='#000a';b.shadowBlur=16*z;b.shadowOffsetY=6*z;b.fillStyle='#4a2a14';b.beginPath();b.roundRect(-15,-15,s+30,s+30,20);b.fill();b.restore();b.fillStyle=GK.gr(b,0,-15,0,s+15,'#d99a58','#a8683a','#7a4422');b.beginPath();b.roundRect(-15,-15,s+30,s+30,20);b.fill();b.save();b.clip();for(let i=0;i<60;i++){b.strokeStyle=q()<.5?'#5a301833':'#ffd8a022';b.lineWidth=1+q()*1.6;const Y=-15+q()*(s+30),X=-15+q()*s;b.beginPath();b.moveTo(X,Y);b.bezierCurveTo(X+20,Y+q()*4-2,X+40,Y-2+q()*4,X+50+q()*50,Y);b.stroke()}b.restore();b.strokeStyle='#3a1e0e';b.lineWidth=2;b.beginPath();b.roundRect(-15,-15,s+30,s+30,20);b.stroke();b.strokeStyle='#ffe0a855';b.lineWidth=1.6;b.beginPath();b.roundRect(-12.5,-12.5,s+25,s+25,18);b.stroke();
     b.fillStyle='#241a3c';b.beginPath();b.roundRect(-5,-5,s+10,s+10,11);b.fill();
     const R=e*.2,gp=1.6,same=(r,k,g)=>r>=0&&k>=0&&r<N&&k<N&&reg[r][k]===g;
     for(let G=0;G<N;G++){const col=pal[G],pth=(d,oy)=>{b.beginPath();for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(reg[r][k]===G){const u=same(r-1,k,G),w=same(r+1,k,G),l=same(r,k-1,G),i=same(r,k+1,G),x0=k*e+(l?-.6:gp+d),x1=(k+1)*e-(i?-.6:gp+d),y0=r*e+(u?-.6:gp+d)+oy,y1=(r+1)*e-(w?-.6:gp+d)+oy,rr=Math.max(1,R-d);b.roundRect(x0,y0,x1-x0,y1-y0,[u||l?0:rr,u||i?0:rr,w||i?0:rr,w||l?0:rr])}};
      const mix=(h,f)=>{const n=parseInt(h.slice(1),16),t=f<0?0:255,a=Math.abs(f);return'rgb('+[16,8,0].map(o=>Math.round(((n>>o)&255)*(1-a)+t*a)).join(',')+')'};
      b.fillStyle=mix(col,-.42);pth(0,1.2);b.fill();b.fillStyle=mix(col,-.12);pth(0,-1.4);b.fill();b.fillStyle=mix(col,.34);pth(1.6,-2.2);b.fill();b.fillStyle=col;pth(2.6,-.6);b.fill();
      b.save();pth(2.6,-.6);b.clip();const g=b.createLinearGradient(0,0,s,s);g.addColorStop(0,'#ffffff2e');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000022');b.fillStyle=g;b.fillRect(0,0,s,s);b.restore();
      for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(reg[r][k]===G){const X=k*e,Y=r*e;b.strokeStyle=mix(col,-.30);b.lineWidth=1.5;b.lineCap='round';if(same(r,k+1,G)){b.beginPath();b.moveTo(X+e,Y+e*.12);b.lineTo(X+e,Y+e*.88);b.stroke();b.strokeStyle=mix(col,.45);b.lineWidth=1;b.beginPath();b.moveTo(X+e+1.3,Y+e*.12);b.lineTo(X+e+1.3,Y+e*.88);b.stroke()}b.strokeStyle=mix(col,-.30);b.lineWidth=1.5;if(same(r+1,k,G)){b.beginPath();b.moveTo(X+e*.12,Y+e);b.lineTo(X+e*.88,Y+e);b.stroke();b.strokeStyle=mix(col,.45);b.lineWidth=1;b.beginPath();b.moveTo(X+e*.12,Y+e+1.3);b.lineTo(X+e*.88,Y+e+1.3);b.stroke()}
       b.fillStyle='#ffffff26';b.beginPath();b.ellipse(X+e*.36,Y+e*.2,e*.2,e*.06,-.1,0,7);b.fill()}}
     for(const[x,y,a]of[[-13,-13,0],[s+13,-13,1.57],[s+13,s+13,3.14],[-13,s+13,4.71]]){b.save();b.translate(x,y);b.rotate(a);for(const w of[-.2,.55,1.3]){b.fillStyle=GK.gr(b,0,-6,24,6,'#2f9a4a','#8be06a');b.beginPath();b.save();b.rotate(w);b.moveTo(0,0);b.quadraticCurveTo(12,-8,25,0);b.quadraticCurveTo(12,8,0,0);b.fill();b.restore()}GK.flower(b,3,3,7,'#ff8ac0');b.restore()}return cc};
    const gFace=()=>{const eq=(__K.state||{}).eq||{},im=window.rotImg&&(rotImg(eq,null,0,1));const S0=90;return im?gb('hd',S0,S0,45,45,b=>b.drawImage(im,-45,-45,90,90)):gb('hd0',S0,S0,45,45,b=>{b.scale(2.2,2.2);b.translate(-20,-21);const d=(x,y,r,f)=>{b.fillStyle=f;b.beginPath();b.arc(x,y,r,0,7);b.fill()};for(const x of[7,33]){d(x,20,5,'#7a4a24');d(x,20,2.5,'#e8b98a')}d(20,21,13,'#7a4a24');b.fillStyle='#e8b98a';b.beginPath();b.ellipse(20,23,9.4,8,0,0,7);b.fill();for(const x of[16,24]){d(x,20,3,'#fff');d(x+.4,20.4,1.7,'#1d2340')}b.strokeStyle='#1d2340';b.lineWidth=1.4;b.beginPath();b.moveTo(16,26);b.quadraticCurveTo(20,29,24,26);b.stroke()})};
    const gX=b=>{b.lineCap='round';for(const[c2,w,o]of[['#1d234066',9.5,1.6],['#fff',8,0],['#39406a',4.6,0]]){b.strokeStyle=c2;b.lineWidth=w;b.beginPath();b.moveTo(-9,-9+o);b.quadraticCurveTo(1,-1+o,9,9+o);b.moveTo(9,-9+o);b.quadraticCurveTo(-1,1+o,-9,9+o);b.stroke()}};
    /* faces of the found monkeys (user 2026-12-26): every monkey on the board gets another expression, half a second of movement and then a still picture. The order is shuffled and has nothing to do with the solution.
       0 angry, 1 winking, 2 crying, 3 happy, 4 tongue out, 5 in love, 6 sneezing, 7 dizzy. Each is two small pictures (before, after) painted once */
    const EXO=shuffle([0,1,2,3,4,5,6,7]),EXC=new Int8Array(N*N).fill(-1),exOf=i=>EXC[i]<0?(EXC[i]=EXO.find(e=>!EXC.includes(e))):EXC[i];
    /* eye height, half the distance between the eyes, mouth height and size of every kind in the 90 x 90 head picture */
    const EXF={'\n':[46.7,10.2,72.4,.98],'':[55,9.5,77,1],chimp:[50,9.5,73,1],baboon:[55,9,78,1],proboscis:[50,9.5,81,.95],gorilla:[48,9.5,73,1],pygmy:[71,8,85,.8],howler:[52,9,76,1],gibbon:[59,8.5,79,.88],tamarin:[68,7.5,82,.75],uakari:[55,9,77,1],gelada:[51,9,76,1],douc:[59,8.5,79,.9],liontail:[55,9,77,1],marmoset:[80,6.5,91,.62],ayeaye:[67,9,86,.88],orangutan:[35,11,63,1.2],goldsnub:[55,8.5,78,.95],mandrill:[51,9,78,1],tarsier:[73,8.5,87,.8],snowmac:[55,9,77,1],golden:[53,9,76,1],cyborg:[51,10.5,71,1.05]};
    let exEq=null,exK='';const exHead=()=>{if(nHd()){exEq={kind:'\n'};return NW.mk.head}const eq=(__K.state||{}).eq||{},k=JSON.stringify(eq);if(k!==exK){exK=k;exEq={...eq,eyes:null};const I=__K.ITEMS||[];if(eq.neck&&I.some(o=>o.id===eq.neck&&o.face))exEq.neck=null}return window.rotImg&&rotImg(exEq,null,0,1)};
    const exPic=(e,f,im)=>gb((nHd()?'nx':'ex')+e+f,130,130,65,65,b=>{const[ey,dx0,my,s]=EXF[exEq.kind||'']||EXF[''],T=6.2832,I='#1d1230';b.save();
     if(e===6)b.translate(0,f?5:-4);if(e===7&&f)b.rotate(.12);b.drawImage(im,-45,-45,90,90);
     if(e===0&&f){b.globalCompositeOperation='source-atop';const g=b.createRadialGradient(0,ey-40,6,0,ey-40,46);g.addColorStop(0,'rgba(255,30,10,.62)');g.addColorStop(1,'rgba(255,30,10,.18)');b.fillStyle=g;b.fillRect(-65,-65,130,130);b.globalCompositeOperation='source-over'}
     let sk='#e8b98a';try{const q=im.width/90,d=im.getContext('2d').getImageData((45-dx0)*q|0,(ey+8.5*s)*q|0,3,3).data;if(d[19]>200)sk=`rgb(${d[16]},${d[17]},${d[18]})`}catch(_){}
     b.translate(0,ey-45);b.scale(s,s);const dx=Math.max(9.5,dx0/s),m=(my-ey)/s;b.lineCap=b.lineJoin='round';
     const el=(x,y,rx,ry,c2,w=0,s2=I)=>{b.beginPath();b.ellipse(x,y,rx,ry,0,0,T);if(c2){b.fillStyle=c2;b.fill()}if(w){b.strokeStyle=s2;b.lineWidth=w;b.stroke()}},ph=(d,c2,w=0,s2=I)=>{const p=new Path2D(d);if(c2){b.fillStyle=c2;b.fill(p)}if(w){b.strokeStyle=s2;b.lineWidth=w;b.stroke(p)}},
      skin=()=>{if(!nHd())for(const q of[-1,1])el(q*dx,0,9.6,9.2,sk)},open=(q,r=9,px=0,py=1,pr=4)=>{el(q*dx,0,r,r*1.05,'#fff',2);el(q*dx+px,py,pr,pr*1.1,I);el(q*dx+px-pr*.35,py-pr*.45,pr*.36,pr*.36,'#fff')},chin=()=>{if(!nHd())return el(0,m,11,5.5,sk)},
      heart=(x,y,r)=>ph(`M${x} ${y+r}C${x-r*1.9} ${y-r*.2} ${x-r*.9} ${y-r*1.5} ${x} ${y-r*.45}C${x+r*.9} ${y-r*1.5} ${x+r*1.9} ${y-r*.2} ${x} ${y+r}z`,'#ff1f4f',1.8);
     if(!f&&e!==6){skin();open(-1,9.5);open(1,9.5);chin();el(0,m,3.4,3,'#5a0818',1.8)}
     else if(e===0){skin();for(const q of[-1,1]){open(q,8.6,-q*2.2,1.5,3);b.save();b.beginPath();b.ellipse(q*dx,0,9.8,10,0,0,T);b.clip();ph(`M${q*(dx+13)}-14L${q*(dx+12)}-7L${q*(dx-12)} 1L${q*(dx-12)}-14z`,'#b01a10');b.restore();ph(`M${q*(dx+10)}-11L${q*(dx-7)}-2.500`,0,5.4)}ph(`M-12 ${m-4}h24v9.500h-24z`,'#fff',2.2);ph(`M-12 ${m+.8}h24M-6 ${m-4}v9.500M0 ${m-4}v9.500M6 ${m-4}v9.500`,0,1.4);ph('M19-24q3 4 0 8M27-24q-3 4 0 8M18-15q5-2 10 0M18-25q5 2 10 0',0,2.8,'#e0101a')}
     else if(e===1){skin();open(-1,10,1,0,4.4);ph(`M${dx-8} 3q8-10 16-1`,0,3.6);ph(`M${dx+8} 0l4-3M${dx+7} 3l5 1`,0,2.2);ph(`M${-dx-9}-13q8-7 16-2`,0,3.4);chin();ph(`M-10 ${m-1}q10 9 19-4`,0,3);ph(`M9 ${m-7}q3 2 2 6`,0,2);ph(`M0 ${m+3}q7-1 8-5q3 9-2 10t-6-5z`,'#ff5f86',1.600)}
     else if(e===2){skin();for(const q of[-1,1]){ph(`M${q*(dx-8)} 1q${q*8}-8 ${q*16} 1`,0,3.4);ph(`M${q*(dx-7)}-13l${q*13} 5`,0,3.4);ph(`M${q*(dx-5)} 1q${q*-2} 14 ${q*1} 27q${q*6} 4 ${q*10}-1q${q*2}-14 ${q*-1}-26z`,'#7fd8ff',1.500,'#1a78b0');ph(`M${q*dx} 5v18`,0,2,'#fff')}ph(`M-9 ${m+7}q-2-13 9-14t9 14q-9-6-18 0z`,'#5a0818',2);ph(`M-5 ${m+4}q5-4 10 0`,0,3,'#ff5f86')}
     else if(e===3){skin();for(const q of[-1,1]){ph(`M${q*dx-8} 3q8-13 16 0`,0,4);el(q*(dx+8),9,5,3.4,'#ff5a7a90')}ph(`M-13 ${m-6}q13 5 26 0q0 16-13 16t-13-16z`,'#5a0818',2.2);ph(`M-11 ${m-4.500}q11 4 22 0l-1 4q-10 3-20 0z`,'#fff');ph(`M-7 ${m+6}q7-6 14 0q-3 4-7 4t-7-4z`,'#ff5f86')}
     else if(e===4){skin();open(-1,10.500,2,2,3.6);open(1,8,-2,-1,3);ph(`M${-dx-8}-14q8-5 15 0M${dx-6}-11l13-4`,0,3.2);ph(`M-12 ${m-5}q12 6 24-1q0 9-12 10t-12-9z`,'#5a0818',2);ph(`M-6 ${m}q6-3 13 0l1 11q-1 8-7.500 8t-7.500-8z`,'#ff5f86',2);ph(`M.500 ${m+3}v9`,0,1.700,'#c22a55')}
     else if(e===5){skin();heart(-dx,1,9.500);heart(dx,1,9.500);for(const q of[-1,1]){el(q*dx-4,-4,2.200,1.500,'#ffffffd0');el(q*(dx+7),12,5,3.200,'#ff5a7a90')}ph(`M-11 ${m-5}q11 5 22 0q-1 12-11 12t-11-12z`,'#5a0818',2);ph(`M-6 ${m+4}q6-5 12 0q-3 3-6 3t-6-3z`,'#ff5f86')}
     else if(e===6){skin();const y=m*.55;if(!f){for(const q of[-1,1]){ph(`M${q*dx-7} 0q7 5 14 0`,0,3.4);ph(`M${q*(dx-8)}-8l${q*14}-6`,0,3.2)}el(0,m,7.500,8.500,'#5a0818',2.200);el(0,m+4,4.500,3,'#ff5f86')}else{for(const q of[-1,1]){ph(`M${q*(dx+7)}-6L${q*(dx-6)} 0L${q*(dx+7)} 6`,0,3.600)}el(0,y,7,5.500,'#ff3a3a',1.800);el(-2,y-2,2,1.300,'#ffffffb0');chin();el(0,m+1,5,2.400,'#5a0818',1.800);ph(`M-3 ${y+4}q-4 9-1 14q3 3 4-1q1-7 0-13z`,'#a8ec5a',1.500,'#3a8a1a')}}
     else{skin();for(const q of[-1,1])el(q*dx,0,10,10.500,'#fff',2);chin();ph(`M-12 ${m}q4-6 8 0t8 0t8 0`,0,3);ph(`M4 ${m+1}q5-1 8 1q2 9-3 9t-5-10z`,'#ff5f86',1.600)}
     b.restore()});
    const exSpin=()=>gb('exs',24,24,12,12,b=>{b.strokeStyle='#6a2ad0';b.lineWidth=2.600;b.lineCap='round';b.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=u*13;b.lineTo(Math.cos(a)*u*8.400,Math.sin(a)*u*8.400)}b.stroke()});
    /* one found monkey: X,Y,z = place and size as the plain head. The movement lasts from .30 to .80 s after it was found */
    const EXP={};const exDraw=(Q,i,X,Y,z,zy,rot,CLF)=>{const im=exHead();if(!im)return false;const e=exOf(i),T0=.3,u=(gT[i]-T0)/.5,on=u>0&&u<1,f=u>(e===6?.45:.16)?1:0,w=on?Math.sin(u*Math.PI):0;let dx=0,dy=0,sx=1,sy=1,r=rot;
     if(on){if(e===0)dx=Math.sin(u*44)*w*5;else if(e===1){sx=1+w*.1;r+=w*.22}else if(e===2)dy=Math.abs(Math.sin(u*16))*w*3;else if(e===3){dy=-Math.abs(Math.sin(u*9.42))*9;sy=1+Math.sin(u*18.8)*.08}else if(e===4){r+=Math.sin(u*19)*w*.22}else if(e===5){const k=1+Math.abs(Math.sin(u*9.42))*.16;sx=sy=k}else if(e===6){f?(dy=w*7,sx=1+w*.18,sy=1-w*.16):(sy=1+u*.18,dx=Math.sin(u*70)*1.500)}else{r+=Math.sin(u*12.6)*.24}
      if(!CLF&&Math.random()<.5){const q=Math.random()<.5?-1:1;if(e===2)Q.add({k:'disc',x:X+q*z*16,y:Y+z*8,vx:q*Q.rn(50,120),vy:-Q.rn(40,130),g:500,s:z*7,d:.5,c:0x8fdcff,a:.95});else if(e===0)Q.add({k:'puff',x:X+q*z*30,y:Y-z*4,vx:q*70,vy:-40,s:z*10,s1:z*24,d:.5,c:0xffffff,a:.7})}}
     if(e===6&&f&&EXS[i]!==1){EXS[i]=1;if(u<1)for(let k=0;k<(CLF?4:12);k++)Q.add({k:'disc',x:X,y:Y+z*22,vx:Q.rn(-150,150),vy:Q.rn(-40,150),g:380,s:Q.rn(3,8)*z,d:Q.rn(.3,.6),c:k%2?0xc8f59a:0xffffff,a:.9})}if(!f)EXS[i]=0;
     if(f&&u<2&&!EXP[i]){EXP[i]=1;const kd={0:'angry',2:'weep',4:'tongue',6:'sneeze',7:'daze'}[e];if(kd)window.SHM&&SHM(kd,0,.1,()=>[X,Y,150*z],SG)}
     Q.put(exPic(e,f,im),X+dx*z,Y+dy*z,z*sx,zy*sy,r,1,.3);
     if(e===7&&f){const[ey,dx0,,s]=EXF[exEq.kind||'']||EXF[''],a=.12+r,sp=exSpin(),t7=Math.min(1,u)*14,d7=Math.max(9.5*s,dx0);for(const q of[-1,1]){const lx=q*d7,ly=ey-45;Q.put(sp,X+dx*z+(lx*Math.cos(a)-ly*Math.sin(a))*z,Y+dy*z+(lx*Math.sin(a)+ly*Math.cos(a))*z,z*s,z*s,q*t7,1,.3)}}
     return true},EXS=new Uint8Array(N*N);
    const gDraw=()=>SG.run(gW,gH,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),W=gW,H=gH,{x:X0,y:Y0,s}=gB,e=s/N;Q.ui();Q.scene('bk',W+'x'+H+nOn(),nOn()?nBack:gBack,0,0,W,H,nOn()?0:.8);
     if(window.LIFE&&nOn())LIFE('cats',Q,{W,H,SUN},dt);
     if(!nOn())for(let i=0;i<4;i++)Q.spr('ray',W*(.12+.25*i)+Math.sin(TT*.15+i)*12,H*.42,W*.12,H*1.2,.42,SUN?0xffc070:0xe8ffc8,.13+.04*Math.sin(TT*.5+i*2),1);if(!nOn())Q.spr('glow',W/2,H/2,s*1.9,s*1.9,0,SUN?0xffb060:0xd8ffb0,.24,1);
     {const m=nOn()?s*.12:26;Q.picture(Q.big('bd',[W,H,s,nOn()].join(),nOn()?nBoard:gBoard),X0-m,Y0-m,s+m*2,s+m*2,nOn()?0:.55)}
     const pop=u=>u>=1?1:1-Math.pow(1-u,3)*Math.cos(u*9),fc=nHd()?nFace(NW.mk.bad):gFace();
     exHead();for(let i=0;i<N*N;i++){const r=Math.floor(i/N),k=i%N,v=st[r][k],x0=X0+(k+.5)*e,y0=Y0+(r+.5)*e,col=GFX.hex(pal[reg[r][k]]);if(v!==gP[i]){gP[i]=v;gT[i]=0;gBusy=1.6;if(v!==2)EXC[i]=-1;if(v===2&&sol[r]===k){Q.ring(x0,y0,e*1.1,0xffffff,.4);Q.flash(x0,y0,e*3,0xffe9a0,.6,.4);Q.bits(x0,y0,CLF?4:10,'leaf',[0x7ada6a,0x3fa850,0xfff0a0],150,300,{s:11})}else if(v===1&&!CLF)Q.puffs(x0,y0,2,0xffffff,e*.22,{a:.35})}gT[i]+=dt;
      const bad=cells[i].classList.contains('bad');gBad[i]=bad?gBad[i]+dt:0;if(bad){gBusy=1.6;Q.spr('glow',x0,y0,e*2.4,e*2.4,0,0xff2a2a,.75+.25*Math.sin(gBad[i]*18),1);Q.spr('px',x0,y0,e*.9,e*.9,0,0xff3b3b,.55)}
      if(v===1){const g=pop(Math.min(1,gT[i]*4.5));Q.put(nOn()?gb('nx',34,34,17,17,nX):gb('x',30,30,15,15,gX),x0,y0,g*e/40,g*e/40,(1-g)*1.4,.9,.5)}
      else if(v===2||bad){const u=Math.min(1,gT[i]*2.6),g=pop(u),wv=won&&!bad&&gWin?Math.max(0,Math.sin((gWin-(r+k)*.045)*9))*(gWin-(r+k)*.045>0&&gWin<2.6?1:0):0,hop=(u<1?Math.sin(u*3.14)*e*.3:0)+wv*e*.32+(CLF?0:Math.abs(Math.sin(TT*1.7+i))*e*.02),sk=bad?Math.sin(gBad[i]*42)*e*.07*Math.max(0,1-gBad[i]):0,z=e/90*(nHd()?1.38:1.06)*g;Q.spr('soft',x0,y0+e*.36,e*.8*(1-hop/e*.7),e*.22,0,0,.5);if(!bad)Q.spr('glow',x0,y0,e*1.5,e*1.5,0,0xfff6d0,.4,1);if(bad||!exDraw(Q,i,x0,y0-hop-e*.01,z,z*(1+wv*.08),Math.sin(TT*1.3+i*2)*.05,CLF))Q.put(fc,x0+sk,y0-hop-e*.01,z,z*(1+wv*.08),bad?0:Math.sin(TT*1.3+i*2)*.05,1,.3,0,bad?0xff8a80:0xffffff)}}
     if(won&&!gWin&&cells.every(q=>!q.classList.contains('bad'))&&st.flat().filter(v=>v===2).length===N)gWin=.001;if(gWin){gWin+=dt;gBusy=1}
     if(!CLF&&Math.random()<dt*2.4)Q.add({k:'glow',x:Math.random()*W,y:H*Q.rn(.2,1),vx:Q.rn(-12,12),vy:Q.rn(-20,-5),s:9,s1:5,d:4,c:SUN?0xffd080:0xf4ffb0,a:.85,add:1,fade:1});if(!CLF&&Math.random()<dt*.5)Q.add({k:'leaf',x:Math.random()*W,y:-10,vx:Q.rn(-20,20),vy:Q.rn(26,46),s:14,d:9,c:SUN?0xe08a3a:0x5cc060,r:Math.random()*6,vr:Q.rn(-1.4,1.4),a:.9});
     Q.parts();Q.texts()});
    const gTick=()=>{if(!c.alive()){if(SG)SG.free();window.H4X&&H4X(NW);return}if(gN++%12===0){gW=A.clientWidth;gH=A.clientHeight;gB=gRect()}const now=performance.now();gBusy=Math.max(0,gBusy-(now-gLast)/1000);gLast=now;/* a quiet board is drawn every second frame only */if(!gBusy&&(gOdd^=1)){requestAnimationFrame(gTick);return}if(gW>0&&gB&&gB.s>20&&!(gOn()&&gDraw())){gCss(0);setTimeout(()=>requestAnimationFrame(gTick),300);return}if(gW>0)gCss(1);requestAnimationFrame(gTick)};
    if(SG)requestAnimationFrame(gTick);
    if(c.tut)c.tut.ev('board',{cells,reg,N,sol});
    /* watching: the board once, then one digit for each square */
    if(c.share)c.share(()=>({s:st.map(r=>r.join('')).join(''),b:cells.flatMap((e,i)=>e.classList.contains('bad')?[i]:[]),w:won?1:0}),()=>({reg,sol,pal,g:gRect()}));
    if(VW){let ls='',lb='';VW.map=(x,y)=>{const g=VW.init.g,q=gRect();return[(x-g.x)/g.s*q.s+q.x,(y-g.y)/g.s*q.s+q.y]};
     const vA=()=>{if(!c.alive())return;const{a}=VW.step();if(a.s!==ls){ls=a.s;for(let i=0;i<N*N;i++){const r=Math.floor(i/N),k=i%N,v=+ls[i];if(st[r][k]!==v){st[r][k]=v;cells[i].innerHTML=v===2?CAT:v===1?X:''}}}const b=a.b.join();if(b!==lb){lb=b;cells.forEach((e,i)=>e.classList.toggle('bad',a.b.includes(i)))}won=!!a.w;requestAnimationFrame(vA)};vA();return}
    check();tick()};
})();
