/* mini-game "reef": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,shuffle,SFX,FX,SKF}=__K;
window.__GP['reef']=function(c){const __K=c.KX||window.__KX,VW=c.view||null;const {SFX}=__K;
    // sun (user 2026-12-09): 60s course and 12 bananas (x1.5); normal stays 40s / 8
    const A=c.arena,DUR=c.sun?60:40,LW=2.2,PEARLS=c.sun?12:8;let pearlN=0;const pearlAt=Array.from({length:PEARLS},(_,i)=>1.5+i*(DUR-5.6)/PEARLS+rnd(-1.2,1.2));A.style.background='#0a4f74';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};c.tap(FY);const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,F=0,HY=0;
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
    const act=d=>{if(ended||VW)return;const ol=lane;if(d==='l')lane=Math.max(-2,lane-1);if(d==='r')lane=Math.min(2,lane+1);if(lane!==ol)SFX.whoosh();if(d==='u'&&py<.05){vy=7.2;duck=0;SFX.jump()}if(d==='d'){duck=.75;if(py>0)vy=-9;SFX.slide()}if(c.tut)c.tut.ev('act',d)};
    A.onpointermove=e=>{if(!swipe.on)return;const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(Math.hypot(dx,dy)<28)return;swipe.on=false;act(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d'))};
    A.onpointerup=A.onpointercancel=()=>{swipe.on=false};
    const key=e=>{const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[e.key];if(m&&c.alive()){e.preventDefault();act(m)}else if(!c.alive())removeEventListener('keydown',key)};
    addEventListener('keydown',key);
    const crash=o=>{if(safe>0)return;{const[fx,fy]=P(px,py+.6,0);if(shield){FY.ring(fx,fy,{r:80,c:'#5bc0ff',lw:8});FY.burst(fx,fy,{n:14,c:['#5bc0ff','#fff'],k:'star',sp:220});FY.shake(.4)}else{FY.shake(.8);FY.flash('#ff6b5a',.45);FY.burst(fx,fy,{n:16,c:['#ff7aa8','#ffb3c8','#fff'],sp:200,g:80})}}if(shield){shield=0;safe=1.2;o.dead=true;SFX.pop();SFX.boom();c.info('המגן הציל אותך!');return}ended=true;hurt=1;c.stop();c.info(`נתקעת באלמוג! פסילה · ${pearls}/${PEARLS} בננות`);c.after(1500,()=>{removeEventListener('keydown',key);c.done({p:pearls,dq:true,n:PEARLS})})};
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
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); texts stay on the 2D canvas ---------- */
    const SUN=!!c.sun;
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:SUN?[.52,.48,.48]:[.47,.5,.52],progs:{
     /* the whole sea in one go: water above the horizon, sand in perspective below. uA = distance, F, horizon, sideways sway; uB = far water colour, uC = deep tint + sun */
     reef:GFX.NZ+`void main(){vec2 p=vT*uR.zw;float hy=uA.z,t=uTm;vec3 far=uB.rgb,c;float rx=(vT.x-.5)*uR.z/uR.w;
float ray=0.;for(int i=0;i<3;i++){float k=float(i);float a=(rx-(-.55+k*.5)+sin(t*.21+k*2.)*.12)/(.18+vT.y*.9);ray+=smoothstep(.75,.95,n(vec2(a*3.4+k*9.,t*.16+k)))*(1.-vT.y*1.15);}
if(p.y<hy+1.){float u=p.y/hy;vec3 top=mix(vec3(.36,.86,.96),vec3(1.,.70,.42),uC.a);c=mix(top,far,pow(u,.62));float cs=net(vec2(rx*7./(.3+u),t*.3+u*3.),t);c+=vec3(.5,.7,.7)*cs*pow(1.-u,3.)*.55;}
else{float s=(p.y-hy)/4.32,zr=uA.y/s,wx=(p.x-uR.z*.5)/s,wz=zr-4.2+uA.x,fog=clamp((zr-5.)/46.,0.,1.);fog=1.-pow(1.-fog,1.6);
float side=smoothstep(5.5,6.2,abs(wx)+n(vec2(wz*.7,3.))*.7);vec2 q=vec2(wx,wz);float rip=sin(wz*4.2+sin(wx*1.3+wz*.5)*1.5+n(q*1.1)*3.)*.5+.5;
vec3 sand=mix(vec3(.86,.70,.44),vec3(1.,.90,.66),n(q*.9)*.6+rip*.32);sand*=.94+.1*n(q*9.);vec3 bed=mix(vec3(.16,.42,.44),vec3(.40,.56,.44),n(q*.8));bed*=.8+.3*n(q*4.);
for(int i=0;i<4;i++){float lx=-3.3+float(i)*2.2;float d=abs(wx-lx);sand=mix(sand,vec3(.62,.47,.26),smoothstep(.085,.03,d)*step(.5,fract(wz*.25))*.85);}
c=mix(sand,bed,side);float ca=net(q*vec2(1.1,1.)+vec2(0.,t*.25),t*1.2);c+=vec3(.55,.62,.5)*ca*.42*(1.-fog);c=mix(c,c*vec3(.55,.82,.95)+far*.10,.2);c=mix(c,far,fog);}
c+=mix(vec3(.55,.8,.85),vec3(1.,.7,.45),uC.a)*ray*.17;c=mix(c,c*uC.rgb,.5*vT.y);o=vec4(min(c,.97),1.);}`}});
    const gb=(k,w,h,px,py,res,fn)=>SG.pic(k,w,h,px,py,res*SG.D,fn),GK=window.GFX&&GFX.P,CLS=['#ff6f61','#ff9ec4','#ffb020','#b46cff'],DK=['#a82c2c','#c04a86','#b0600a','#5f28b0'],LT=['#ffb8a8','#ffd8ea','#ffe08a','#dcc0ff'];
    const h1=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
    const gCoral=(b,ci)=>{const q=GFX.seeded(37+ci*5),L=[];const br=(x,y,a,l,w,d)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l,b2=(q()-.5)*l*.3;L.push([x,y,(x+x2)/2+b2,(y+y2)/2,x2,y2,w]);if(d>0){const n=d>1?3:2;for(let i=0;i<n;i++){const u=.5+.5*(i+.4)/n;br(x+(x2-x)*u,y+(y2-y)*u,a*.35-Math.PI/2*.65+(i%2?1:-1)*(.62+q()*.3)*(i===n-1?.45:1),l*(.66+q()*.14),w*.72,d-1)}}};b.lineCap='round';br(-.02,.02,-Math.PI/2-.06,.95,.33,2);br(.05,-.1,-Math.PI/2+.75,.85,.24,1);br(-.05,-.1,-Math.PI/2-.8,.8,.24,1);
     b.fillStyle=DK[ci];b.beginPath();b.ellipse(0,.02,.5,.12,0,0,7);b.fill();for(const[c2,k,o]of[[DK[ci],1.42,0],[CLS[ci],1.02,0],[LT[ci]+'cc',.34,.24]])for(const e of L){b.strokeStyle=c2;b.lineWidth=e[6]*k;const d=-e[6]*o;b.beginPath();b.moveTo(e[0]+d,e[1]);b.quadraticCurveTo(e[2]+d,e[3],e[4]+d,e[5]);b.stroke()}
     for(const e of L){b.fillStyle='#fff8';b.beginPath();b.arc(e[4],e[5],e[6]*.24,0,7);b.fill()}};
    const gLow=(b,ci)=>{b.fillStyle=GK.rg(b,-.1,-.42,1.05,LT[ci],CLS[ci],DK[ci]);b.beginPath();b.moveTo(-.98,.04);b.bezierCurveTo(-1.05,-.62,-.6,-.95,0,-.96);b.bezierCurveTo(.6,-.95,1.05,-.62,.98,.04);b.closePath();b.fill();b.save();b.clip();b.strokeStyle=DK[ci];b.lineWidth=.05;b.lineCap='round';const q=GFX.seeded(9+ci);for(let i=0;i<20;i++){const x=-.95+i*.1;b.beginPath();for(let y=0;y<=1.05;y+=.07)b.lineTo(x*(1-y*.28)+Math.sin(y*16+i*1.9)*.055,-y);b.stroke()}b.strokeStyle='#ffffff50';b.lineWidth=.03;for(let i=0;i<12;i++){const x=-.85+i*.15;b.beginPath();for(let y=.1;y<=1;y+=.07)b.lineTo(x*(1-y*.28)+Math.sin(y*16+i*2.3)*.055-.03,-y-.02);b.stroke()}b.fillStyle=GK.gr(b,0,-1,0,.04,'#ffffff44','#ffffff00','#00000055');b.fillRect(-1.1,-1.1,2.2,1.2);b.restore();b.strokeStyle='#00000040';b.lineWidth=.04;b.stroke()};
    const gBar=b=>{const y0=-2.3*.8,y1=-1.15*.8;for(const s of[-1,1]){b.fillStyle=GK.gr(b,s*.92-.14,0,s*.92+.14,0,'#a9b8c6','#6b7d90','#36424f');b.fillRect(s*.92-.13,y1-.05,.26,-y1+.08);b.strokeStyle='#24303c66';b.lineWidth=.03;for(let y=y1+.2;y<0;y+=.24){b.beginPath();b.moveTo(s*.92-.13,y);b.lineTo(s*.92+.13,y);b.stroke()}}b.fillStyle=GK.gr(b,0,y0,0,y1,'#b8c8d4','#74879a','#3b4957');b.beginPath();b.roundRect(-1.08,y0,2.16,y1-y0,.13);b.fill();b.strokeStyle='#24303c';b.lineWidth=.045;b.stroke();b.strokeStyle='#24303c77';b.lineWidth=.03;b.beginPath();b.moveTo(-1.06,(y0+y1)/2);b.lineTo(1.06,(y0+y1)/2);for(const x of[-.55,.1,.65]){b.moveTo(x,y0);b.lineTo(x,(y0+y1)/2)}for(const x of[-.25,.4]){b.moveTo(x,(y0+y1)/2);b.lineTo(x,y1)}b.stroke();b.fillStyle='#ffd23f';b.strokeStyle='#ffd23f';b.lineWidth=.05;b.beginPath();b.arc(0,(y0+y1)/2,.2,0,7);b.stroke();b.beginPath();b.arc(0,(y0+y1)/2,.07,0,7);b.fill();b.fillStyle='#45c26a';for(let i=0;i<8;i++){b.beginPath();b.ellipse(-1+i*.28,y0+.02,.13,.07,0,0,7);b.fill()}for(let i=0;i<7;i++){const x=-.95+i*.32,l=.24+((i*37)%5)*.05;b.fillStyle=i%2?'#1f9a4d':'#45c26a';b.beginPath();b.moveTo(x-.07,y1-.03);b.quadraticCurveTo(x+.09,y1+l*.5,x,y1+l);b.quadraticCurveTo(x-.04,y1+l*.5,x+.07,y1-.03);b.fill()}};
    const gFish=(b,i)=>{const C=[['#ffe27a','#ff9f1c','#d8600a'],['#a8ecff','#3a9bff','#1a4fc0'],['#ffc0dc','#ff5fa8','#b01f68'],['#d0ffb0','#4ad07a','#148a4a']][i];b.fillStyle=C[2];b.beginPath();b.moveTo(-14,0);b.lineTo(-27,-11);b.quadraticCurveTo(-22,0,-27,11);b.fill();b.beginPath();b.moveTo(-6,-10);b.quadraticCurveTo(2,-20,10,-8);b.fill();b.fillStyle=GK.gr(b,0,-12,0,12,...C);b.beginPath();b.moveTo(20,0);b.quadraticCurveTo(8,-15,-10,-7);b.quadraticCurveTo(-18,0,-10,7);b.quadraticCurveTo(8,15,20,0);b.fill();b.fillStyle='#ffffffbb';b.beginPath();b.ellipse(2,0,2.6,10,0,0,7);b.fill();b.fillStyle='#fff';b.beginPath();b.arc(12,-3,3,0,7);b.fill();b.fillStyle='#10131f';b.beginPath();b.arc(12.8,-3,1.7,0,7);b.fill()};
    const gBana=b=>{b.fillStyle=GK.gr(b,0,-.4,0,.8,'#fff9c0','#ffd83a','#e09a10');b.strokeStyle='#7a5200';b.lineWidth=.09;b.lineJoin='round';b.beginPath();b.arc(0,-.4,1.25,.45,Math.PI-.45);b.arc(0,-.85,1.25,Math.PI-.62,.62,true);b.closePath();b.fill();b.stroke();b.strokeStyle='#fffbe0';b.lineWidth=.1;b.lineCap='round';b.beginPath();b.arc(0,-.58,1.18,.85,Math.PI-.85);b.stroke();b.fillStyle='#5a3a10';b.beginPath();b.roundRect(-1.16,-.2,.26,.26,.05);b.roundRect(.9,-.2,.26,.26,.05);b.fill()};
    const gFsh=Array.from({length:9},(_,i)=>({x:Math.random(),y:Math.random(),z:rnd(.35,1),d:Math.random()<.5?-1:1,k:i%4,p:rnd(0,6)}));let gB=0,gHs=0;
    const gDraw=()=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();Q.world(1,0,0);const far=SUN?[.40,.30,.50]:[.06,.44,.62];
     Q.back('reef',{uA:[dist,F,HY,0],uB:[...far,0],uC:SUN?[1,.72,.70,1]:[.62,.86,1,0]},.6,1);
     /* fish far away */
     for(const f of gFsh){f.x+=f.d*dt*.03/f.z;if(f.x<-.1)f.x=1.1;if(f.x>1.1)f.x=-.1;const s=.5/f.z*(H/390),X=f.x*W,Y=HY*(.22+f.y*.72)+Math.sin(TT*1.1+f.p)*6;Q.put(gb('fs'+f.k,60,46,30,23,1.4,b=>gFish(b,f.k)),X,Y,s*f.d*(1-.06*Math.sin(TT*13+f.p)),s,Math.sin(TT*1.1+f.p)*.1,.35+.6*(1-f.z),.4,0,SUN?0xffd0c0:0x9ad8f0)}
     const L=[];
     /* scenery beside the course */
     {const st=3.1,i0=Math.floor((dist-3)/st);for(let i=i0+22;i>=i0;i--)for(const sd of[-1,1]){const r=h1(i*2+(sd>0?1:0)),r2=h1(i*3.3+sd),z=i*st-dist+r*1.5;if(z<-2.6||z>58)continue;L.push({z,sc:1,X:sd*(6.7+r2*5.5+Math.max(0,3-Math.abs(z))*.0),r,r2,i,sd})}}
     for(const o of objs)L.push({z:o.z,o});L.push({z:0,me:1});L.sort((a,b)=>b.z-a.z||(a.me?-1:0));
     for(const e of L){const fog=Math.max(0,Math.min(1,(e.z-8)/50)),al=e.z>50?Math.max(0,(60-e.z)/10):1-fog*.62;const fc=GFX.hx?0:0,tint=(()=>{const k=fog*.75,m=(a,b)=>Math.round(a+(b-a)*k);return SUN?(m(255,176)<<16)|(m(255,140)<<8)|m(255,190):(m(255,96)<<16)|(m(255,190)<<8)|m(255,226)})();
      if(e.sc){const[sx,sy,s]=P(e.X,0,e.z);if(sx<-s*3||sx>W+s*3)continue;const v=e.r*5|0;Q.spr('soft',sx,sy,s*2.6,s*.55,0,0x06283a,.45*al);
       if(v<2){/* swaying sea grass */const n=6,g=[0x1f9a5a,0x46c27a,0x167a50][e.i%3<0?0:e.i%3];for(let k=0;k<n;k++){const h2=s*(1.6+h1(e.i*7+k)*1.9),x0=sx+(k-n/2)*s*.2,sw=Math.sin(TT*1.4+e.i+k*.6)*.3;let a=x0,b=sy;for(let j=1;j<=4;j++){const u=j/4,nx=x0+Math.sin(u*2.2+TT*1.3+k+e.i)*s*.22*u+sw*s*.4*u,ny=sy-h2*u;Q.line(a,b,nx,ny,s*.17*(1.15-u*.8),k%2?g:0x5fd08a,al);a=nx;b=ny}}}
       else if(v===2){const w=s*(1.5+e.r2);Q.put(gb('rk',100,70,50,66,1.6,b=>{GK.rock(b,0,0,92,60,['#2f4552','#54707e','#8fb0ba']);b.fillStyle='#45a86a99';for(const[x,y]of[[-20,-46],[6,-54],[24,-40]]){b.beginPath();b.ellipse(x,y,12,5,0,0,7);b.fill()}b.strokeStyle='#1d2f3a77';b.lineWidth=2;b.beginPath();b.moveTo(-10,-50);b.lineTo(-4,-30);b.lineTo(-14,-10);b.stroke()}),sx,sy+s*.08,w/46,w/46,0,al,.9,0,tint)}
       else{const ci=(e.i%4+4)%4,k=1.0+e.r2*.7;Q.put(v===3?gb('ct'+ci,2.9,2.6,1.45,2.45,58,b=>gCoral(b,ci)):gb('cl'+ci,2.2,1.15,1.1,1.05,64,b=>gLow(b,ci)),sx,sy,s*k*e.sd,s*k*.92,Math.sin(TT*.9+e.i)*.02,al,.9,0,tint)}continue}
      if(e.me){gMe();continue}
      const o=e.o,X=o.l*LW,[sx,sy,s]=P(X,0,o.z);if(sy<HY-4)continue;const ci=Math.max(0,CLS.indexOf(o.col));
      if(o.k==='pearl'||o.k==='magnet'||o.k==='shield'){const[ux,uy0,us]=P(X,o.k==='pearl'?o.y:o.y+.3,o.z),b=(o.k==='pearl'?.5:.45)*us,pu=1+.12*Math.sin(t*8+o.z),uy=o.k==='pearl'?uy0-b:uy0,gc=o.k==='pearl'?0xffd23f:o.k==='magnet'?0xff5a5a:0x5bc0ff;Q.spr('soft',sx,sy,b*3,b*.8,0,0,.35);Q.light(ux,uy,b*6,gc,.5);Q.spr('glow',ux,uy,b*8*pu,b*8*pu,0,gc,.85,1);Q.spr('ray',ux,uy-b*3,b*2.4,b*9,Math.PI,gc,.35,1);for(let k=0;k<4;k++)Q.spr('beam',ux,uy,b*6.5*pu,b*.34,TT*.9+k*Math.PI/4,0xfff3a0,.4,1);
       if(o.k==='pearl')Q.put(gb('bn',2.8,2,1.4,1.05,46,gBana),ux,uy,b*pu*.95,b*pu*.95,-.5+Math.sin(TT*2+o.l)*.15,1,0);
       else{Q.spr('bub',ux,uy,b*3.8,b*3.8,0,0xffffff,.95);Q.put(o.k==='magnet'?gb('mg',2.2,2.2,1.1,1.1,40,q=>{q.lineCap='butt';for(const[c2,w]of[['#7a0c14',.68],['#ff4a52',.54]]){q.strokeStyle=c2;q.lineWidth=w;q.beginPath();q.moveTo(-.6,.75);q.lineTo(-.6,-.1);q.arc(0,-.1,.6,Math.PI,0);q.lineTo(.6,.75);q.stroke()}q.fillStyle='#f2f5fc';q.fillRect(-.87,.36,.54,.4);q.fillRect(.33,.36,.54,.4);q.strokeStyle='#ffffff99';q.lineWidth=.1;q.beginPath();q.arc(0,-.1,.72,3.5,5);q.stroke()}):gb('sh',2.2,2.4,1.1,1.15,40,q=>{q.fillStyle=GK.gr(q,-.8,-1,.8,1,'#c8ecff','#5bc0ff','#1a6fc0');q.strokeStyle='#fff';q.lineWidth=.16;q.beginPath();q.moveTo(0,-1);q.lineTo(.85,-.6);q.quadraticCurveTo(.85,.6,0,1.05);q.quadraticCurveTo(-.85,.6,-.85,-.6);q.closePath();q.fill();q.stroke()}),ux,uy,b*1.05,b*1.05,Math.sin(TT*3)*.12,1,0)}continue}
      Q.spr('soft',sx,sy+s*.03,s*2.8,s*.62,0,0x06283a,.55*al);const near=o.l===lane&&o.z<16&&o.z>0?1:0;if(near)Q.spr('glow',sx,sy-s*.8,s*3.4,s*3,0,o.k==='bar'?0xffd23f:0xff6a5a,.22,1);
      if(o.k==='tall')Q.put(gb('ct'+ci,2.9,2.6,1.45,2.45,58,b=>gCoral(b,ci)),sx,sy,s,s*1.02,Math.sin(TT*1.1+o.l*2)*.012,al,.35,0,tint);
      else if(o.k==='low')Q.put(gb('cl'+ci,2.2,1.15,1.1,1.05,64,b=>gLow(b,ci)),sx,sy,s,s*.8,0,al,.35,0,tint);
      else Q.put(gb('bar',2.4,2.3,1.2,2.1,64,gBar),sx,sy,s,s,0,al,.35,0,tint)}
     Q.parts();
     if(!CLF){gB-=dt;if(gB<0){gB=.12;const fr=Math.random();Q.add({k:'bub',x:Math.random()*W,y:H*(.5+.6*fr),vx:Q.rn(-10,10),vy:-Q.rn(40,110),s:Q.rn(5,16),d:Q.rn(1.4,3),c:0xffffff,a:.7,fade:1});if(!ended){const s=Math.random()<.5?-1:1;Q.add({k:'glow',x:W/2+s*Q.rn(W*.1,W*.5),y:Q.rn(HY,H*.9),vx:s*Q.rn(80,220),vy:Q.rn(10,80),s:4,s1:8,d:.7,c:0xd8f8ff,a:.6,add:1})}}}
     if(mag>0){const[a,b]=P(px,py+.8,0);for(let k=0;k<2;k++){const u=1-(TT*1.2+k*.5)%1;Q.spr('thin',a,b,90+260*u,(90+260*u)*.7,0,0xff6a6a,.5*(1-u),1)}}
     if(hurt){Q.ui();Q.grad(0,0,W,H,0xff5d5d,0xff5d5d,hurt*.4)}
     /* soft dark edges */
     Q.ui();Q.grad(0,0,W,H*.10,0x04202e,0x04202e,.0);Q.texts()});
    const gMe=()=>{const Q=SG,TT=Q.t,CLF=Q.calm(),[sx,sy,s]=P(px,py,0),[gx,gy]=P(px,0,0),u=s*.55,dk=duck>0,k=Math.sin(swim*9),K=u*2.45/132,by=sy-u*.02,lean=Math.max(-.35,Math.min(.35,(lane*LW-px)*.16));
     Q.spr('soft',gx,gy,u*2.6,u*.62,0,0,.55);Q.light(sx,sy-u,u*3,0xd8f8ff,.22);
     const D=window.DNC&&window.DNCT?DNCT(sx,by,u*2.6):null;Q.xf=D;
     for(const e of[-1,1]){const a=e*.32+k*.22*e;Q.put(gb('fl',40,64,20,8,1.6,b=>{b.fillStyle=GK.gr(b,-14,0,14,0,'#ffe98a','#ffc21f','#c98a08');b.strokeStyle='#6a4400';b.lineWidth=2;b.beginPath();b.moveTo(-6,-4);b.lineTo(6,-4);b.quadraticCurveTo(10,24,16,46);b.quadraticCurveTo(0,56,-16,46);b.quadraticCurveTo(-10,24,-6,-4);b.fill();b.stroke();b.strokeStyle='#8a5c0866';b.beginPath();b.moveTo(-3,6);b.lineTo(-7,46);b.moveTo(3,6);b.lineTo(7,46);b.stroke()}),sx+e*u*.28,by-u*.12,u/42*(1+.12*k*e),u/42*(dk?.7:.8+.16*k*e),-a,1,.4)}
     Q.xf=null;GFX.mon(Q,{i:0,eq:__K.state?__K.state.eq:(window.state||{}).eq,x:sx,y:by,K,yaw:180,w:0,rot:lean+(dk?0:Math.sin(swim*4.5)*.03),fy:dk?.6:1,fx:dk?1.12:1,dn:1,H:u*2.6,air:1,lit:.25});Q.xf=D;
     if(!D){const r=lean,ty=by-54*K*(dk?.6:1),tx=sx+Math.sin(r)*54*K;Q.put(gb('tk',44,60,22,30,1.8,b=>{for(const X of[-8.5,8.5]){b.fillStyle=GK.gr(b,X-8,0,X+8,0,'#fff0b0','#ffb520','#b06a08');b.strokeStyle='#5a3400';b.lineWidth=1.8;b.beginPath();b.roundRect(X-7.6,-19,15.2,42,7);b.fill();b.stroke();b.fillStyle='#3a3f52';b.fillRect(X-3,-25,6,7)}b.fillStyle='#3a3f52';b.beginPath();b.roundRect(-18,-6,36,5,2);b.roundRect(-18,10,36,5,2);b.fill();b.strokeStyle='#3a3f52';b.lineWidth=3;b.beginPath();b.moveTo(-8,-24);b.lineTo(8,-24);b.stroke()}),tx,ty,K*.95,K*.95*(dk?.65:1),r,1,.3)}
     Q.xf=null;
     if(!ended&&!CLF&&Math.random()<.10)Q.add({k:'bub',x:sx+Q.rn(-8,8),y:by-u*2,vx:Q.rn(-14,14),vy:-Q.rn(60,120),s:Q.rn(6,14),d:1.2,c:0xffffff,a:.9});
     if(shield||safe>0){const a=safe>0?(Math.sin(t*30)>0?.9:.25):.75+.2*Math.sin(t*6);Q.spr('bub',sx,sy-u*1.1,u*3.7,u*3.7,TT*.4,0x9adcff,a);Q.spr('glow',sx,sy-u*1.1,u*4.6,u*4.6,0,0x5bc0ff,.4*a,1)}};
    /* watching: what is sent (z + dist stays the same for everything that stands still), and how the watching phone puts it back */
    const vK=['pearl','magnet','shield','tall','low','bar'],vC=['#ff6f61','#ff9ec4','#ffb020','#b46cff'],r2=v=>Math.round(v*100)/100;let vid=0,vh=0;const vO=new Map();
    if(c.share)c.share(()=>({t:r2(t),d:r2(dist),a:lane,x:r2(px),y:r2(py),k:duck>0?1:0,m:mag>0?1:0,s:shield?1:0,f:safe>0?1:0,h:hurt>0?1:0,e:ended?1:0,o:objs.flatMap(o=>[o.id||(o.id=++vid),r2(o.l),Math.round((o.z+dist)*20)/20,r2(o.y||0),vK.indexOf(o.k),vC.indexOf(o.col)])}));
    const vA=dt=>{const{a,b,u}=VW.step(),L=(p,q)=>p+(q-p)*u;t=L(a.t,b.t);dist=L(a.d,b.d);px=L(a.x,b.x);py=L(a.y,b.y);lane=a.a;duck=a.k;mag=a.m;shield=a.s;safe=a.f;ended=!!a.e;if(!ended)swim+=dt;if(a.h&&!vh){vh=1;hurt=1}else hurt=Math.max(0,hurt-dt);
     objs=VW.merge(vO,a.o,b.o,6,u,(q,i)=>({k:vK[q[i+4]],col:vC[q[i+5]]}));for(const o of objs){o.l=o.x;o.z=o.y-dist;o.y=a.o[o.vi+3]}};
    const frame=now=>{if(!c.alive()){removeEventListener('keydown',key);if(SG)SG.free();return}const dt=Math.min(.04,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(VW)vA(dt);else if(!ended){t+=dt;const v=speed(),dz=v*dt;dist+=dz;swim+=dt;nb-=dt;if(nb<=0){nb=rnd(.25,1.1);SFX.bubble(rnd(.06,.16));if(Math.random()<.35)setTimeout(()=>SFX.bubble(rnd(.05,.12)),rnd(60,160))}
      for(const o of objs)o.z-=dz;nextZ-=dz;if(nextZ<60&&t<DUR-2.5){row(nextZ+0);nextZ+=rnd(9,14)*(1+.3*t/DUR)}
      if(pearlN<PEARLS&&t>=pearlAt[pearlN])pearl();
      if(shAt.length&&t>=shAt[0]){shAt.shift();const z=60,ok=[-2,-1,0,1,2].filter(l=>!objs.some(o=>o.l===l&&Math.abs(o.z-z)<3.5));objs.push({k:'shield',l:(ok.length?ok:[-2,-1,0,1,2])[Math.floor(Math.random()*(ok.length||5))],z,y:.7})}
      safe=Math.max(0,safe-dt);mag=Math.max(0,mag-dt);
      // magnet (sun, user 2026-12-09): for 10s every banana ahead flies to you, from any lane and height
      if(mag>0)for(const o of objs){if(o.k!=='pearl'||o.dead||o.z>26)continue;const k=Math.min(1,dt*7);o.l+=(px/LW-o.l)*k;o.y+=(py+.4-o.y)*k;o.z-=dt*14;o.pull=1}
      if(mgAt.length&&t>=mgAt[0]){mgAt.shift();const z=60,ok=[-2,-1,0,1,2].filter(l=>!objs.some(o=>o.l===l&&Math.abs(o.z-z)<3.5));objs.push({k:'magnet',l:(ok.length?ok:[-2,-1,0,1,2])[Math.floor(Math.random()*(ok.length||5))],z,y:.7})}
      px+=(lane*LW-px)*Math.min(1,dt*12);vy-=16*dt;py=Math.max(0,py+vy*dt);if(py===0)vy=0;duck=Math.max(0,duck-dt);
      for(const o of objs){if(o.dead||Math.abs(o.z)>.7)continue;if(Math.abs(o.l*LW-px)>LW*.55)continue;
       if(o.k==='pearl'){if(o.pull||Math.abs(py+.4-o.y)<1.2){o.dead=true;pearls++;{const[fx,fy]=P(px,py+1,0);FY.stars(fx,fy,{n:6,c:['#ffd23f','#fff6b0']});FY.text(fx,fy-30,'+1',{sz:24})}if(pearls>=PEARLS&&window.unlockAch)unlockAch(c.sun?'reef_sun_all':'reef_all');if(o.pull)SFX.pluck(784,.25)}}
       else if(o.k==='shield'){if(Math.abs(py+.4-o.y)<1.2){o.dead=true;shield=1;{const[fx,fy]=P(px,py+.6,0);FY.ring(fx,fy,{r:60,c:'#5bc0ff'})}SFX.pluck(523,.4);c.info('יש לך מגן!')}}
       else if(o.k==='magnet'){if(Math.abs(py+.4-o.y)<1.2){o.dead=true;mag=10;{const[fx,fy]=P(px,py+.6,0);FY.ring(fx,fy,{r:60,c:'#ff5d5d'});FY.sparks(fx,fy,{n:10,c:['#ff5d5d','#fff']})}SFX.pluck(659,.4);SFX.pluck(988,.3,.06)}}
       else if(o.k==='tall'||(o.k==='low'&&py<.85)||(o.k==='bar'&&duck<=0&&py+1.8>1.15)){crash(o);if(ended)break}}
      objs=objs.filter(o=>!o.dead&&o.z>-3);if(c.tut&&!ended)c.tut.ev('tick',{objs,lane,py});
      if(!ended&&safe<=0)c.info(`${shield?'🛡 ':''}${mag>0?'🧲 '+Math.ceil(mag)+' · ':''}${pearls}/${PEARLS} בננות · נשארו ${Math.max(0,Math.ceil(DUR-t))} שנ׳`);
      if(t>=DUR&&!ended){ended=true;c.stop();c.info(`סוף המסלול! ${pearls}/${PEARLS} בננות`);c.after(1300,()=>{removeEventListener('keydown',key);c.done({p:pearls,dq:false,n:PEARLS})})}}
     else hurt=Math.max(0,hurt-dt);
     if(SG&&SG.ok&&gDraw()){x.clearRect(0,0,W,H);requestAnimationFrame(frame);return}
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
