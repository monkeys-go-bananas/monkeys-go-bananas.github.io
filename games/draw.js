/* mini-game "draw": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,SFX,FX,FEET,SKF,mhead,gear}=__K;
window.__GP['draw']=function(c){const __K=c.KX||window.__KX,VW=c.view||null;const {SFX,mhead}=__K;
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
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};c.tap(FY);const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0;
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
    cv.onpointerdown=e=>{e.preventDefault();if(ended)return;if(at(e)[0]<FIN()-10)return;/* draw only in the pad on the right */try{cv.setPointerCapture(e.pointerId)}catch(_){}stroke=[at(e)];vS('s0',stroke[0])};const vS=(n,p)=>c.ev(n,(p[0]-FIN())/PADW()*100,(p[1]-TOPY)/(H-TOPY)*100);
    cv.onpointermove=e=>{if(stroke){const p=at(e);stroke.push(p);vS('s',p)}};
    cv.onpointerup=cv.onpointercancel=()=>{if(!stroke)return;const p=stroke;stroke=null;c.ev('s1');if(ended)return;const k=classify(p);
     if(!k){label={s:'לא זוהתה צורה',life:.8,col:'#1d2340'};c.ev('lab',label.s,label.life,label.col,0);sad=.8;return}
     const hit=bl.filter(b=>b.k===k);if(hit.length>=3&&window.unlockAch)unlockAch(c.sun?'draw_sun_3':'draw_3');if(c.sun&&hit.length>=5&&window.unlockAch)unlockAch('draw_sun_5');if(hit.length)cheer=.9;else sad=.8;hit.slice(0,6).forEach((_,i)=>setTimeout(SFX.pop,i*70));const cmb=hit.length>=2,pp=cmb?2*hit.length:hit.length;label={s:`${SHAPES[k].name}${hit.length?' · +'+pp:''}`,life:.9,col:hit.length?'#22b35e':'#1d2340'};c.ev('lab',label.s,label.life,label.col,hit.length);
     if(cmb){const n=hit.length,nm=['','','דאבל!','שלישייה!','רביעייה!','חמישייה!'][n]||('קומבו x'+n+'!'),cc=['','','#5ad8ff','#ffd23f','#ff8a3d','#ff4fd8'][n]||'#ff4fd8';FY.text(FIN()/2,H*.3,nm,{c:cc,sz:Math.min(56,28+n*5),d:1.3});FY.text(FIN()/2,H*.3+Math.min(56,28+n*5),'+'+pp,{c:'#fff',sz:26,d:1.1});FY.confetti(FIN()/2,H*.32,{n:Math.min(70,n*10)});if(n>=3&&FY.shake)FY.shake(.15+n*.05);if(FY.ring)FY.ring(FIN()/2,H*.3,{r:60+n*20,c:cc})}
     for(const b of hit){b.dead=true;score+=cmb?2:1;/* user: popping the balloon blows up the whole truck */{const gy=LY(b.lane);FY.boom(b.x,gy-12,{r:46,sh:.12});FY.burst(b.x,gy-10,{n:12,c:[b.car,'#1d2340','#ffd23f'],k:'rect',sp:200,s:4});b.x-=CW/4}pops.push({x:b.x,y:b.y,life:.4});c.ev('pp',b.x/FIN(),b.lane,b.col);FY.burst(b.x,b.y,{n:14,c:[b.col,'#fff',b.col],k:'rect',sp:230,s:4});FY.ring(b.x,b.y,{r:50,c:b.col});for(let i=0;i<7;i++){const a=i*.9+Math.random();bits.push({x:b.x,y:b.y,vx:Math.cos(a)*rnd(80,180),vy:Math.sin(a)*rnd(80,180),col:b.col,life:.5})}}
     bl=bl.filter(b=>!b.dead)};
    const lose=b=>{ended=true;c.stop();b.burst=true;FY.shake(.7);FY.flash('#ff5d5d',.4);c.info(`מכונית הגיעה לצד ימין · ${score} נקודות`);c.after(1400,()=>c.done({pts:score,dq:true}))};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); texts stay on the 2D canvas ---------- */
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:GFX.SKY},amb:SUN?[.54,.49,.45]:[.5,.5,.5]});
    const gb=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,SG.D*1.15,fn),GK=window.GFX&&GFX.P,dkC=(h,f)=>{const n=parseInt(h.slice(1),16),t=f<0?0:255,a=Math.abs(f);return'#'+[16,8,0].map(o=>Math.round(((n>>o)&255)*(1-a)+t*a).toString(16).padStart(2,'0')).join('')};
    const gRoad=()=>{const z=Math.min(1.7,SG.D),F=FIN(),cc=GFX.cvs(W*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(19);b.scale(z,z);
     const C=SUN?[['#eab07a','#f6cf9c'],['#d08a4a','#e2aa66']]:[['#8fd4d8','#b8e8e4'],['#6cc4a0','#98dcb8']];GK.hills(b,0,W,H*.52,H*.14,150,1,C[0][0],C[0][1]);GK.hills(b,0,W,H*.8,H*.10,190,2.4,C[1][0],C[1][1]);b.globalAlpha=.7;for(let i=0;i<9;i++)GK.tree(b,q()*F,H*(.58+q()*.42),H*(.1+q()*.08),SUN?['#a8683a','#c08048','#d89c5c']:['#4aa07c','#62bc92','#88d4ac'],SUN?['#8a5a3a','#a8744c','#c08c60']:['#6a9a80','#80b090','#98c4a0'],q);b.globalAlpha=1;
     for(let l=0;l<5;l++){const y=LY(l),h=Math.min(17,LH()*.3);b.fillStyle='#0000002c';b.beginPath();b.moveTo(0,y+h);b.lineTo(F,y+h);b.lineTo(F-8,y+h+9);b.lineTo(0,y+h+9);b.fill();
      /* earth under the road */b.fillStyle=GK.gr(b,0,y+4,0,y+h,SUN?'#b8743c':'#9a6a3c',SUN?'#7a4320':'#5e3a1e');b.beginPath();b.moveTo(0,y+3);b.lineTo(F,y+3);let X=F;while(X>0){const s=10+q()*16;b.quadraticCurveTo(X-s/2,y+h+q()*6,X-s,y+h-3-q()*3);X-=s}b.lineTo(0,y+3);b.fill();for(let i=0;i<F/34;i++){b.fillStyle='#00000026';b.beginPath();b.ellipse(q()*F,y+9+q()*(h-13),2+q()*3,1.4+q()*1.4,0,0,7);b.fill()}
      /* asphalt */b.fillStyle=GK.gr(b,0,y-3,0,y+5,'#7a80a0','#4c5272','#2e3350');b.fillRect(0,y-2.4,F,7);b.fillStyle='#ffffff44';b.fillRect(0,y-2.4,F,1.1);
      GK.grass(b,-4,F,y+6.5,SUN?['#c8963c','#e0b050','#a87428']:['#3f9a48','#66c860','#2f8240'],q,.55);for(let i=0;i<F/70;i++)GK.flower(b,q()*F,y+5.5,2.2+q(),['#fff','#ffb0d8','#ffe14d'][i%3])}
     /* finish post */
     for(let k=0;k*10<H-TOPY+8;k++)for(let e=0;e<2;e++){b.fillStyle=(k+e)%2?'#ffffff':'#ff3b3b';b.fillRect(F-6+e*6,TOPY-8+k*10,6,10)}b.fillStyle=GK.gr(b,F-6,0,F+6,0,'#ffffff55','#ffffff00','#00000055');b.fillRect(F-6,TOPY-8,12,H);b.strokeStyle='#1d2340';b.lineWidth=1.6;b.strokeRect(F-6,TOPY-8,12,H);b.fillStyle='#ffd23f';b.beginPath();b.arc(F,TOPY-12,7,0,7);b.fill();b.stroke();
     /* the easel: wooden frame, paper */
     const px=F+14,py=TOPY-2,pw=W-F-22,ph=H-TOPY-8;b.save();b.shadowColor='#0008';b.shadowBlur=12*z;b.shadowOffsetY=4*z;b.fillStyle='#7a4422';b.beginPath();b.roundRect(px,py,pw,ph,14);b.fill();b.restore();b.fillStyle=GK.gr(b,0,py,0,py+ph,'#e0a868','#b0703c','#7e4822');b.beginPath();b.roundRect(px,py,pw,ph,14);b.fill();for(let i=0;i<24;i++){b.strokeStyle='#5a301826';b.lineWidth=1.2;const Y=py+q()*ph;b.beginPath();b.moveTo(px+3,Y);b.lineTo(px+pw-3,Y+q()*4-2);b.stroke()}b.strokeStyle='#3a1e0e';b.lineWidth=1.8;b.beginPath();b.roundRect(px,py,pw,ph,14);b.stroke();
     b.fillStyle=GK.gr(b,px,py,px+pw,py+ph,'#fdf3dc','#f2e2c2');b.beginPath();b.roundRect(px+8,py+8,pw-16,ph-16,8);b.fill();b.save();b.clip();b.strokeStyle='#c8a87830';b.lineWidth=1;for(let i=0;i<150;i++){const X=px+q()*pw,Y=py+q()*ph;b.beginPath();b.moveTo(X,Y);b.lineTo(X+q()*9-4,Y+q()*5-2);b.stroke()}for(const[u,v,r,c2]of[[.1,.86,15,'#ff5d5d'],[.2,.93,9,'#ffb020'],[.06,.72,8,'#3b7bff'],[.9,.1,10,'#22b35e'],[.95,.18,6,'#ff6fb5']]){b.fillStyle=c2+'77';for(let i=0;i<7;i++){b.beginPath();b.arc(px+pw*u+(q()-.5)*r*1.5,py+ph*v+(q()-.5)*r*1.3,r*(.3+q()*.5),0,7);b.fill()}}b.restore();b.strokeStyle='#5a301866';b.lineWidth=1.5;b.beginPath();b.roundRect(px+8,py+8,pw-16,ph-16,8);b.stroke();return cc};
    /* the pickup truck without wheels, front to the right; 0,0 = the road under its middle */
    const gTruck=(b,col)=>{const c0=dkC(col,.38),c1=dkC(col,-.38),w=CW/2;b.lineJoin='round';b.fillStyle='#20243c';b.fillRect(-w,-8,CW,4);const p=()=>{b.beginPath();b.moveTo(-w,-15.5);b.lineTo(1,-15.5);b.lineTo(1,-26);b.quadraticCurveTo(10,-28,13,-17.5);b.lineTo(w-2,-16);b.quadraticCurveTo(w+1,-15,w+1,-12);b.lineTo(w+1,-5.6);b.lineTo(-w,-5.6);b.closePath()};b.fillStyle=GK.gr(b,0,-27,0,-5,c0,col,c1);p();b.fill();b.save();b.clip();b.fillStyle='#ffffff55';b.fillRect(-w,-15.4,CW+2,1.3);b.fillStyle='#00000033';b.fillRect(-w,-9.6,CW+2,1.3);b.fillStyle='#0003';b.fillRect(-w+1.5,-14,w-2,3);b.restore();b.strokeStyle='#1d2340';b.lineWidth=1.3;p();b.stroke();b.strokeStyle='#1d234077';b.lineWidth=.9;b.beginPath();b.moveTo(1,-15);b.lineTo(1,-6);b.moveTo(11.5,-16);b.lineTo(11,-6);b.stroke();
     b.fillStyle=GK.gr(b,2,-25,11,-17,'#f0fcff','#8fd0f0','#4a90c8');b.beginPath();b.moveTo(2.8,-17);b.lineTo(2.8,-24.4);b.quadraticCurveTo(8.8,-25,11,-17);b.closePath();b.fill();b.strokeStyle='#1d2340';b.lineWidth=.8;b.stroke();b.fillStyle='#ffffffcc';b.beginPath();b.moveTo(4,-18);b.lineTo(6,-24);b.lineTo(7.4,-23.6);b.lineTo(5.6,-18);b.fill();
     b.fillStyle='#fff2b0';b.beginPath();b.ellipse(w-.4,-11.8,1.8,2.2,0,0,7);b.fill();b.strokeStyle='#1d2340';b.lineWidth=.6;b.stroke();b.fillStyle='#ff4a4a';b.fillRect(-w-.6,-13.6,2,3.4);b.fillStyle=GK.gr(b,0,-8,0,-5,'#f0f2fa','#8a92ac');b.beginPath();b.roundRect(w-2.5,-8,5,2.8,1);b.roundRect(-w-2.5,-8,5,2.8,1);b.fill();b.fillStyle='#1d2340';for(const x of[-w+8,w-8]){b.beginPath();b.arc(x,-5,6,Math.PI,0);b.fill()}};
    const gWheel=b=>{b.fillStyle='#161a2e';b.beginPath();b.arc(0,0,5,0,7);b.fill();b.fillStyle='#3a4060';b.beginPath();b.arc(0,0,3.8,0,7);b.fill();b.fillStyle='#e4e8f4';b.beginPath();b.arc(0,0,2.8,0,7);b.fill();b.strokeStyle='#5a6280';b.lineWidth=1;for(let i=0;i<3;i++){const a=i*1.047;b.beginPath();b.moveTo(Math.cos(a)*2.6,Math.sin(a)*2.6);b.lineTo(-Math.cos(a)*2.6,-Math.sin(a)*2.6);b.stroke()}b.fillStyle='#8a92ac';b.beginPath();b.arc(0,0,1,0,7);b.fill()};
    const gBal=(b,col,R)=>{b.fillStyle=dkC(col,-.25);b.beginPath();b.moveTo(-3,R*1.15+4);b.lineTo(3,R*1.15+4);b.lineTo(1.4,R*1.13);b.lineTo(-1.4,R*1.13);b.fill();b.fillStyle=GK.rg(b,0,0,R*1.25,dkC(col,.55),col,dkC(col,-.42));b.beginPath();b.ellipse(0,0,R,R*1.15,0,0,7);b.fill();b.strokeStyle='#00000038';b.lineWidth=1.2;b.stroke();b.fillStyle='#ffffffb8';b.beginPath();b.ellipse(-R*.46,-R*.58,R*.17,R*.28,.6,0,7);b.fill();b.strokeStyle='#ffffff55';b.lineWidth=R*.08;b.lineCap='round';b.beginPath();b.arc(R*.05,R*.05,R*.82,.4,1.3);b.stroke()};
    const gSym=(b,k,R)=>{const r=R*.56;b.lineCap=b.lineJoin='round';for(const[c2,w]of[['#1d2340b0',6.2],['#ffffff',3.2]]){b.strokeStyle=c2;b.lineWidth=w;b.beginPath();if(k==='circle')b.arc(0,0,r,0,7);else if(k==='hline'){b.moveTo(-r,0);b.lineTo(r,0)}else if(k==='vline'){b.moveTo(0,-r);b.lineTo(0,r)}else SHAPES[k].pts.forEach(([u,v],i)=>b[i?'lineTo':'moveTo'](-r+u*2*r,-r+v*2*r));b.stroke()}};
    let gCh=0,gPt=0;
    const gDraw=()=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),F=FIN(),R=RB();Q.ui();Q.back('sky',SUN?{uA:[.98,.50,.28,.95],uB:[1,.84,.56,.8],uC:[.2,.24,1,0]}:{uA:[.20,.58,.95,1],uB:[.78,.93,1,.85],uC:[.12,.2,0,0]},.5,4);
     for(const cl of clouds){const s=cl.s*62;Q.spr('cloud',cl.x*W*1.2-W*.1,cl.y*H*.7,s*2.6,s*1.1,0,SUN?0xffd8b0:0xffffff,.7)}
     Q.picture(Q.big('rd',W+'x'+H,gRoad),0,0,W,H,1);
     /* moving dashes, arrows of light at the finish */for(let l=0;l<5;l++){const y=LY(l);for(let k=((t*40)%30)-30;k<F-8;k+=30){const a=Math.max(0,k),z=Math.min(F-6,k+13);if(z>a)Q.spr('px',(a+z)/2,y+1.4,z-a,1.5,0,0xffe27a,.9)}let near=0;for(const b of bl)if(b.lane===l)near=Math.max(near,(b.x-F*.62)/(F*.36));if(near>0){const u=Math.min(1,near)*(.6+.4*Math.sin(TT*12));Q.spr('glow',F-2,y-LH()*.42,LH()*1.5,LH()*1.7,0,0xff2a2a,.8*u,1);Q.grad(F-90,y-LH()+8,84,LH()-8,0xff3b3b,0xff3b3b,.10*u)}}
     /* trucks */
     for(const b of bl){const gy=LY(b.lane),X=b.x,sw=Math.sin(b.ph)*2,bob=Math.sin(b.ph*4.4)*.5,kx=X-CW/4,bx=kx+sw,tl=-b.vx*.0009;Q.spr('soft',X,gy-1,CW*1.35,9,0,0,.5);Q.spr('glow',X+CW/2+12,gy-10,46,17,0,0xfff0b0,.55,1);
      Q.put(gb('tk'+b.car,CW+12,34,CW/2+6,31,c2=>gTruck(c2,b.car)),X,gy+bob,1,1,0,1,.4);const wh=gb('wh',12,12,6,6,gWheel);for(const w of[-CW/2+8,CW/2-8])Q.put(wh,X+w,gy-4.6,1,1,X/4.8,1,.4);
      if(!CLF&&Math.random()<dt*5)Q.add({k:'puff',l:0,x:X-CW/2-3,y:gy-6,vx:-14,vy:Q.rn(-16,-4),s:5,s1:13,d:.6,c:0xe8ecf4,a:.45});
      const y1=b.y+R*1.15+4;let px=kx,py=gy-15;for(let i=1;i<=6;i++){const u=i/6,nx=kx+(bx-kx)*u+Math.sin(u*3.14)*(-4+Math.sin(b.ph*1.7)*1.6),ny=gy-15+(y1-gy+15)*u;Q.line(px,py,nx,ny,2.2,0x2a2f4a,.35);Q.line(px,py,nx,ny,1.2,0xffffff,.95);px=nx;py=ny}
      Q.spr('glow',bx,b.y,R*4.2,R*4.4,0,GFX.hex(b.col),.36,1);const cl=b.burst?'#3a3f58':b.col;Q.put(gb('bl'+cl+(R*4|0),R*2+6,R*2.4+10,R+3,R*1.2+3,c2=>gBal(c2,cl,R)),bx,b.y,1,1,tl+sw*.02,1,.3);Q.put(gb('sy'+b.k+(R*4|0),R*2,R*2,R,R,c2=>gSym(c2,b.k,R)),bx,b.y+1,1,1,0,1,1);
      if(b.burst&&!b.gx){b.gx=1;Q.boom(X,gy-14,52)}}
     for(const p of pops)if(!p.g){p.g=1;Q.flash(p.x,p.y,130,0xffffff,.8,.12);Q.ring(p.x,p.y,48,0xffffff,.32)}
     for(const b of bits)if(!b.g){b.g=1;Q.add({k:'leaf',x:b.x,y:b.y,vx:b.vx*1.3,vy:b.vy*1.3,g:420,s:Q.rn(9,16),d:.7,c:GFX.hex(b.col),a:1,r:Math.random()*6,vr:Q.rn(-12,12)})}
     /* the painter: the real monkey; the brush follows the finger */
     {const eq=(__K.state||{}).eq||{},hop=cheer>0?Math.abs(Math.sin(cheer*10))*12:0,mx=W-46,my=H-9-hop,tip=stroke&&stroke.length?stroke[stroke.length-1]:null,K=.62,sx=mx-15,sy=my-37,ang=tip?Math.atan2(tip[1]-sy,tip[0]-sx):-2.2+Math.sin(TT*2)*.15,fc=GFX.fur(GFX.im(eq,330,0)),dn=window.DNC&&window.DNCT?DNCT(mx,my,86):null;Q.spr('soft',mx,H-8,62,14,0,0,.5);Q.spr('glow',mx,my-44,150,160,0,cheer>0?0x7dff9a:0xfff0c8,cheer>0?.7:.35,1);
      GFX.mon(Q,{i:0,eq,x:mx,y:my+(sad>0?1:0),K,yaw:330,w:0,rot:sad>0?Math.sin(sad*26)*.05:0,fx:1+Math.sin(TT*2.4)*.008,fy:1-Math.sin(TT*2.4)*.010,dn:1,H:86});
      Q.xf=dn;const ex=sx+Math.cos(ang)*17,ey=sy+Math.sin(ang)*17;for(const[w,c2]of[[9.4,0x24140c],[7.2,fc]]){Q.line(sx,sy,ex,ey,w,c2,1);Q.spr('disc',sx,sy,w,w,0,c2,1);Q.spr('disc',ex,ey,w+2,w+2,0,c2,1)}
      Q.put(gb('br',44,14,7,7,b=>{b.fillStyle='#1d2340';b.beginPath();b.roundRect(-6,-3,30,6,3);b.fill();b.fillStyle=GK.gr(b,0,-3,0,3,'#ffd08a','#d08a3c');b.beginPath();b.roundRect(-5,-2,28,4,2);b.fill();b.fillStyle=GK.gr(b,0,-3,0,3,'#fff','#8a92ac');b.fillRect(20,-3,6,6);b.fillStyle='#3b7bff';b.beginPath();b.moveTo(26,-3.4);b.quadraticCurveTo(33,-4,36,0);b.quadraticCurveTo(33,4,26,3.4);b.fill()}),ex,ey,1,1,ang,1,.4);Q.xf=null;
      if(cheer>.8&&!gCh){gCh=1;Q.bits(mx,my-70,8,'star',[0xffe27a,0xffffff],160,260,{s:12})}if(cheer<=0)gCh=0}
     /* the paint stroke */
     if(stroke&&stroke.length>1){const n=stroke.length;for(let i=0;i<n;i+=2)Q.spr('glow',stroke[i][0],stroke[i][1],34,34,0,0x3b8bff,.22);for(const[w,c2,al]of[[10.5,0x173a8a,1],[7.6,0x3b7bff,1]])for(let i=1;i<n;i++){const[a,b]=stroke[i-1],[e,f]=stroke[i];Q.line(a,b,e,f,w,c2,al);Q.spr('disc',e,f,w,w,0,c2,al);if(i===1)Q.spr('disc',a,b,w,w,0,c2,al)}for(let i=1;i<n;i++){const[a,b]=stroke[i-1],[e,f]=stroke[i];Q.line(a-1.4,b-1.6,e-1.4,f-1.6,2,0xbfe0ff,.9)}
      const[a,b]=stroke[n-1];Q.spr('glow',a,b,46,46,0,0x8ad8ff,.9,1);if(!CLF&&(gPt+=dt)>.03){gPt=0;Q.add({k:'star',x:a,y:b,vx:Q.rn(-60,60),vy:Q.rn(-60,40),g:120,s:Q.rn(7,12),d:.5,c:[0xffe27a,0x8ad8ff,0xff9ad0][Math.random()*3|0],a:1,add:1})}}
     if(!CLF&&Math.random()<dt*2)Q.add({k:'glow',l:0,x:Math.random()*F,y:H*Q.rn(.3,1),vx:Q.rn(-10,10),vy:Q.rn(-20,-6),s:8,s1:5,d:3.4,c:SUN?0xffe0a0:0xfff8c0,a:.8,add:1,fade:1});
     Q.parts(0);Q.parts();Q.texts()});
    /* watching: the trucks as numbers, the finger's line point by point, so it is drawn as smoothly as it was */
    let vid=0;const vO=new Map();
    if(c.share)c.share(()=>({t:Math.round(t*100)/100,b:bl.flatMap(b=>[b.id||(b.id=++vid),KEYS.indexOf(b.k),b.lane,COLS.indexOf(b.col),COLS.indexOf(b.car),b.burst?1:0]),x:bl.flatMap(b=>[b.id,Math.round(b.x/FIN()*4000),0])}));
    const vA=dt=>{const{a,b,u}=VW.step();t=a.t+(b.t-a.t)*u;const at=new Map(),F=FIN();for(let i=0;i<a.b.length;i+=6)at.set(a.b[i],i);bl=VW.merge(vO,a.x,b.x,3,u,(q,i)=>{const k=at.get(q[i]),z=a.b;return{k:KEYS[z[k+1]],lane:z[k+2],col:COLS[z[k+3]],car:COLS[z[k+4]],ph:Math.random()*6,bi:q[i]}});for(const o of bl){o.x=o.x/4000*F;o.vx=(o.wx||0)/4000*F*10;o.y=LY(o.lane)-31-RB()*1.15;o.ph+=dt*2;o.burst=!!a.b[at.get(o.bi)+5]}};
    if(VW){const xy=(x,y)=>[FIN()+x/100*PADW(),TOPY+y/100*(H-TOPY)];VW.on={s0:(x,y)=>{stroke=[xy(x,y)]},s:(x,y)=>{if(stroke)stroke.push(xy(x,y))},s1:()=>{stroke=null},lab:(s,life,col,n)=>{label={s,life,col};if(n)cheer=.9;else sad=.8},pp:(x,l,col)=>{const X=x*FIN(),Y=LY(l)-31-RB()*1.15;pops.push({x:X,y:Y,life:.4});for(let i=0;i<7;i++){const a=i*.9+Math.random();bits.push({x:X,y:Y,vx:Math.cos(a)*rnd(80,180),vy:Math.sin(a)*rnd(80,180),col,life:.5})}}}}
    const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const dt=Math.min(.05,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(VW)vA(dt);else if(!ended){t+=dt;next-=dt;if(next<=0&&t<DUR){spawn();next=rnd(1.6,2.2)/(1+2*t/DUR)}
      for(const b of bl){b.x+=b.vx*dt;b.y=LY(b.lane)-31-RB()*1.15;b.ph+=dt*2;if(b.x+CW/2>=FIN()&&!ended)lose(b)}
      if(!ended){c.left(DUR-t);c.info(t<DUR?`נקודות: ${score} · עוד בלונים במשך ${Math.ceil(DUR-t)} שנ׳`:`נקודות: ${score} · פוצצו את ${bl.length} האחרונים!`);if(t>=DUR&&!bl.length){ended=true;c.stop();c.info(`כל הבלונים פוצצו! ${score} נקודות`);c.after(1200,()=>c.done({pts:score,dq:false}))}}}
     for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=300*dt;b.life-=dt}bits=bits.filter(b=>b.life>0);for(const p of pops)p.life-=dt;pops=pops.filter(p=>p.life>0);
     x.clearRect(0,0,W,H);const OLD=!(SG&&SG.ok&&gDraw());if(OLD){
     x.fillStyle='#ffffffcc';for(const cl of clouds){cl.x=(cl.x+cl.v*dt)%1.2;const cx=cl.x*W*1.2-W*.1,cy=cl.y*H*.7,s=cl.s*30;x.beginPath();x.arc(cx,cy,s,0,7);x.arc(cx+s,cy-s*.4,s*1.2,0,7);x.arc(cx+s*2.1,cy,s*.9,0,7);x.fill()}
     {const F=FIN();for(let l=0;l<5;l++){const y=LY(l);x.fillStyle='#6b5a4a';x.fillRect(0,y,F,6);x.fillStyle='#4cc96b';x.fillRect(0,y-2,F,3);x.fillStyle='#ffffff55';for(let k=((t*40)%30)-30;k<F;k+=30)x.fillRect(k,y+2,12,1.5)}
      for(let k=0;k*10<H-TOPY;k++){x.fillStyle=k%2?'#fff':'#ff3b3b';x.fillRect(F-4,TOPY+k*10,8,10)}
      x.fillStyle='#ffffffb0';x.beginPath();x.roundRect(F+8,TOPY-4,W-F-14,H-TOPY,16);x.fill();x.strokeStyle='#3b7bff88';x.lineWidth=2.5;x.setLineDash([8,6]);x.stroke();x.setLineDash([]);
      }}{const F=FIN();if(!stroke&&!VW){x.font='700 18px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#3b7bff99';x.fillText('✏️ ציירו כאן',F+4+(W-F)/2,TOPY+30)}}if(!OLD){cheer=Math.max(0,cheer-dt);sad=Math.max(0,sad-dt)}else{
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
     }if(label){label.life-=dt;x.globalAlpha=Math.min(1,label.life*3);x.font='700 24px GalG,GalSans,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle=label.col;x.lineWidth=6;x.strokeText(label.s,FIN()+(W-FIN())/2,H*.45);x.fillText(label.s,FIN()+(W-FIN())/2,H*.45);x.globalAlpha=1;if(label.life<=0)label=null}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
