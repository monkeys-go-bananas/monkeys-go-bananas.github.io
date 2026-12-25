/* mini-game "slice": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,SFX,FX,shuffle}=__K;
window.__GP['slice']=function(c){
    const DBL=5/* seconds of x2 after a yellow banana; another one starts them again */,DUR=c.sun?35:25,FRUIT=1,BOMB=-3;
    const KINDS=[{c:'#ff9f1c',in:'#ffd59a',leaf:1},{c:'#e8443a',in:'#fff1d6',leaf:1},{c:'#ffe14d',in:'#fff8c4'},{c:'#2f9a4d',in:'#ff5d6e',stripe:1},{c:'#7b4bb8',in:'#d9c2f0',leaf:1}];
    c.arena.style.background='radial-gradient(circle at 50% 38%,#2a7489 0%,#164454 55%,#0a222d 100%)';c.arena.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=c.arena.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);
    let W=0,H=0,R=26;const fit=()=>{W=c.arena.clientWidth;H=c.arena.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);R=Math.max(22,Math.min(W,H)/12)};fit();
    let fitN=0,stains=[],combo=[],smash=[],dbl=0,dblT=0,frz=0,frzO=null,objs=[],bits=[],pops=[],trail=[],score=0,t=0,next=.4,last=performance.now(),flash=0,ended=false,down=false;
    const k=()=>1+.7*Math.min(1,t/DUR);
    /* wide (user 2026-12-21): 5 columns across the screen: far left, left, centre, right, far right */const COLX=[.1,.3,.5,.7,.9];
    const launch=(ci)=>{if(ci==null)ci=Math.floor(Math.random()*5);const g=H*1.5*k()*k(),h=rnd(.55,.85)*H,x0=(COLX[ci]+rnd(-.035,.035))*W,bomb=Math.random()<.16+.1*t/DUR,ban=!bomb&&c.sun?(Math.random()<.025?'y':Math.random()<.066?'red':null):null;
     objs.push({x:x0,y:H+R,vx:(W/2-x0)*rnd(.08,.3)*k()/1.6,vy:-Math.sqrt(2*g*h),g,r:bomb?R*.9:R*rnd(.9,1.15),bomb,red:bomb&&c.sun&&Math.random()<.4,ban,kind:KINDS[Math.floor(Math.random()*KINDS.length)],a:rnd(0,6),va:rnd(-3,3)})};
    const hit=(o,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((o.x-ax)*dx+(o.y-ay)*dy)/L)),px=ax+u*dx-o.x,py=ay+u*dy-o.y;return px*px+py*py<o.r*o.r};
    const cut=(o,ang)=>{o.dead=true;
     if(o.bomb){const v=c.sun?(o.red?-3:-1):BOMB;SFX.boom();SFX.screech();if(o.red)SFX.boom();score+=v;flash=1.6;FY.shake(1);pops.push({x:o.x,y:o.y,s:'−'+(-v),col:'#ff5d5d',life:1});for(let i=0;i<14;i++)bits.push({x:o.x,y:o.y,vx:rnd(-300,300),vy:rnd(-300,300),g:300,r:rnd(3,7),col:i%2?'#ffd23f':'#ff7a2f',life:.7});return}
     if(!o.ban&&!c.sun&&down){const nw=performance.now();smash=smash.filter(q=>nw-q<1000);smash.push(nw);if(smash.length>=5&&window.unlockAch)unlockAch('slice_smash')}
     if(o.ban==='red'){o.dead=false;o.frozen=true;o.hits=0;o.inside=true;frz=2;frzO=o;SFX.slice();SFX.pluck(330,.5);pops.push({x:o.x,y:o.y-o.r*1.6,s:'חתכו!',col:'#ff5d5d',life:1});return}
     const was=dbl>0;if(o.ban==='y'){dbl=DBL;dblT=0;SFX.pluck(659,.4);pops.push({x:o.x,y:o.y-o.r*1.4,s:'×2',col:'#ffd23f',life:1.2})}
     // juice stain on the board + combo for 3 or more fruits in one quick stroke (graphics upgrade)
     stains.push({x:o.x,y:o.y,r:o.r*rnd(1,1.4),col:o.ban?(o.ban==='y'?'#ffd23f':'#ff5d5d'):o.kind.c,life:2.4,a:rnd(0,6)});if(stains.length>14)stains.shift();
     {const nw=performance.now();combo=combo.filter(q=>nw-q<350);combo.push(nw);if(combo.length>=3){const n=combo.length;pops.push({x:o.x,y:o.y-o.r*2,s:`קומבו ×${n}!`,col:'#7ee0ff',life:1});FY.stars(o.x,o.y,{n:6});if(n===3)SFX.pluck&&SFX.pluck(880,.3)}}
     FY.sparks(o.x,o.y,{n:6,c:['#fff',o.ban?'#ffd23f':o.kind.in],sp:260,dir:ang,spread:.6});
     const v=FRUIT*(was||dbl>0&&o.ban!=='y'?2:1);SFX.slice();score+=v;pops.push({x:o.x,y:o.y,s:'+'+v,col:v>1?'#ffd23f':'#fff',life:1});
     if(o.ban){for(let i=0;i<10;i++)bits.push({x:o.x,y:o.y,vx:rnd(-220,220),vy:rnd(-260,80),g:600,r:rnd(2,5),col:o.ban==='y'?'#ffd23f':'#ff5d5d',life:.6});return}
     const nx=-Math.sin(ang),ny=Math.cos(ang);
     for(const sg of[1,-1])bits.push({half:sg,x:o.x,y:o.y,vx:o.vx+nx*sg*90,vy:Math.min(o.vy,0)*.3+ny*sg*90,g:o.g,r:o.r,kind:o.kind,a:ang,va:sg*4,life:1.4});
     for(let i=0;i<8;i++)bits.push({x:o.x,y:o.y,vx:rnd(-220,220),vy:rnd(-260,80),g:600,r:rnd(2,5),col:o.kind.in,life:.6})};
    let pB=null;/* place of the canvas, read once per touch: asking on every move made the page lay itself out again */const pt=e=>{const b=pB||(pB=cv.getBoundingClientRect());return[e.clientX-b.left,e.clientY-b.top,performance.now()]};
    cv.onpointerdown=e=>{e.preventDefault();down=true;pB=null;smash=[];try{cv.setPointerCapture(e.pointerId)}catch(_){}trail=[pt(e)]};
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
     if(o.frozen){x.fillStyle='#fff';x.font='700 22px GalG,GalSans,sans-serif';x.textAlign='center';x.strokeStyle='#1d2340';x.lineWidth=4;const tx=`✂ ${o.hits}`;x.strokeText(tx,o.x,o.y+r*2.4);x.fillText(tx,o.x,o.y+r*2.4)}};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); points stay on the 2D canvas ---------- */
    const A=c.arena,SUN=!!c.sun;
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:[.5,.5,.5]});
    const gb=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,SG.D*1.1,fn),GK=window.GFX&&GFX.P;
    const gBack=()=>{const z=Math.min(1.5,SG.D),cc=GFX.cvs(W*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(21);b.scale(z,z);const C=SUN?['#ffb765','#d9703a','#5e2320','#2e0f14']:['#3f9fae','#226a80','#0f3b4c','#071d28'];const g=b.createRadialGradient(W/2,H*.36,10,W/2,H*.42,W*.62);g.addColorStop(0,C[0]);g.addColorStop(.4,C[1]);g.addColorStop(.78,C[2]);g.addColorStop(1,C[3]);b.fillStyle=g;b.fillRect(0,0,W,H);
     b.globalAlpha=.30;for(let i=0;i<9;i++)GK.trunk(b,W*(i+.5)/9+q()*30,-10,H+10,20+q()*26,SUN?['#7a3420','#9c4a2c','#b8623a']:['#14505e','#1c6474','#2a7c8a'],q);b.globalAlpha=.5;for(let i=0;i<16;i++)GK.crown(b,W*i/15,H*.02+q()*20,50+q()*36,SUN?['#6a2c1c','#8a4426','#a85c30']:['#0f4450','#165a62','#1f7274'],q);for(let i=0;i<14;i++)GK.crown(b,W*i/13,H+10,50+q()*40,SUN?['#5a2018','#74321e','#8c4426']:['#0c3a44','#124c54','#1a6062'],q);b.globalAlpha=1;
     for(let i=0;i<46;i++){const r=3+q()*13;b.fillStyle=SUN?`rgba(255,214,140,${.04+q()*.09})`:`rgba(170,255,240,${.03+q()*.08})`;b.beginPath();b.arc(q()*W,q()*H,r,0,7);b.fill()}
     /* big leaves in the corners */
     const lf=(x,y,l,a,c1,c2)=>{b.save();b.translate(x,y);b.rotate(a);b.fillStyle=GK.gr(b,0,-l*.2,0,l*.2,c2,c1);b.beginPath();b.moveTo(0,0);b.quadraticCurveTo(l*.45,-l*.34,l,0);b.quadraticCurveTo(l*.45,l*.34,0,0);b.fill();b.strokeStyle='#ffffff22';b.lineWidth=2;b.beginPath();b.moveTo(0,0);b.lineTo(l*.95,0);for(let i=1;i<7;i++){const X=l*i/8;b.moveTo(X,0);b.lineTo(X+l*.09,-l*.11);b.moveTo(X,0);b.lineTo(X+l*.09,l*.11)}b.stroke();b.restore()};
     const L1=SUN?'#7a3a14':'#0d4a35',L2=SUN?'#b8622a':'#1f7a52';for(const[x,y,a]of[[-10,H+8,-1.2],[-10,H+8,-.65],[-14,H+4,-.2],[W+10,H+8,-1.95],[W+10,H+8,-2.5],[W+14,H+4,-2.95],[-10,-14,.9],[W+10,-14,2.24]])lf(x,y,H*.44,a,L1,L2);
     b.fillStyle='#00000022';b.fillRect(0,0,W,H);return cc};
    const TX=[[ '#ffd27a','#ff9f1c','#c9620a'],['#ff9a80','#e8443a','#8f1512'],['#fffbc0','#ffe14d','#c9a012'],['#7fdc80','#2f9a4d','#0f5a28'],['#c79bff','#7b4bb8','#3d1a72']];
    const gFruit=(b,i,r)=>{const T=TX[i];b.lineCap='round';const body=()=>{b.beginPath();if(i===2){b.moveTo(-r*1.12,0);b.bezierCurveTo(-r*.9,-r*.98,r*.9,-r*.98,r*1.12,0);b.bezierCurveTo(r*.9,r*.98,-r*.9,r*.98,-r*1.12,0)}else if(i===1){b.moveTo(0,-r*.78);b.bezierCurveTo(r*.7,-r*1.2,r*1.2,-r*.4,r*.95,r*.25);b.bezierCurveTo(r*.75,r*1.05,r*.3,r*1.08,0,r*.92);b.bezierCurveTo(-r*.3,r*1.08,-r*.75,r*1.05,-r*.95,r*.25);b.bezierCurveTo(-r*1.2,-r*.4,-r*.7,-r*1.2,0,-r*.78)}else b.arc(0,0,r,0,7);b.closePath()};
     b.fillStyle=GK.rg(b,0,0,r*1.12,...T);body();b.fill();b.save();b.clip();const q=GFX.seeded(40+i);
     if(i===0)for(let k=0;k<70;k++){b.fillStyle=q()<.5?'#b8520a44':'#ffe0a066';b.beginPath();b.arc((q()-.5)*r*2,(q()-.5)*r*2,r*.028,0,7);b.fill()}
     if(i===1)for(let k=0;k<26;k++){b.strokeStyle='#ffd0a044';b.lineWidth=1;const X=(q()-.5)*r*1.8;b.beginPath();b.moveTo(X*.5,-r*.8);b.quadraticCurveTo(X*1.2,0,X*.7,r*.9);b.stroke()}
     if(i===2)for(let k=0;k<50;k++){b.fillStyle='#b8900a33';b.beginPath();b.arc((q()-.5)*r*2,(q()-.5)*r*1.7,r*.035,0,7);b.fill()}
     if(i===3){for(const d of[-.78,-.42,0,.42,.78]){b.strokeStyle='#0c4a20';b.lineWidth=r*.15*(1-Math.abs(d)*.4);b.beginPath();for(let y=-10;y<=10;y++){const v=y/10,X=r*d*Math.sqrt(1-v*v*.98)+Math.sin(y*2.1+d*9)*r*.045;b.lineTo(X,r*v)}b.stroke()}}
     b.fillStyle=GK.gr(b,-r,-r,r,r,'#ffffff30','#ffffff00','#00000050');b.fillRect(-r*1.2,-r*1.2,r*2.4,r*2.4);b.restore();
     b.fillStyle='#ffffffcc';b.beginPath();b.ellipse(-r*.42,-r*.48,r*.24,r*.12,-.7,0,7);b.fill();b.fillStyle='#ffffff66';b.beginPath();b.arc(-r*.66,-r*.18,r*.06,0,7);b.fill();
     b.strokeStyle='#5a3418';b.lineWidth=r*.09;if(i!==3&&i!==2){b.beginPath();b.moveTo(0,-r*.8);b.quadraticCurveTo(r*.02,-r*1.05,r*.12,-r*1.2);b.stroke();b.fillStyle=GK.gr(b,0,-r*1.2,r*.6,-r*.9,'#8bea6a','#2f9a3a');b.beginPath();b.moveTo(r*.06,-r*1.0);b.quadraticCurveTo(r*.35,-r*1.42,r*.76,-r*1.12);b.quadraticCurveTo(r*.42,-r*.86,r*.06,-r*1.0);b.fill()}if(i===4){b.strokeStyle='#ffffff30';b.lineWidth=r*.07;b.beginPath();b.arc(0,0,r*.72,3.5,5.2);b.stroke()}
     b.strokeStyle='#00000038';b.lineWidth=1.4;body();b.stroke()};
    const IN=[['#ffc46a','#fff0cc'],['#fff7e0','#fffdf4'],['#fff6a8','#fffde0'],['#ff5d6e','#ff8a94'],['#ffd86a','#ffeeb0']];
    const gHalf=(b,i,r)=>{const T=TX[i];b.fillStyle=GK.gr(b,0,0,0,r,T[1],T[2]);b.beginPath();b.arc(0,0,r,0,Math.PI);b.fill();b.fillStyle='#ffffff30';b.beginPath();b.ellipse(-r*.5,r*.42,r*.2,r*.1,.7,0,7);b.fill();b.fillStyle=i===3?'#d8f5c0':T[0];b.beginPath();b.ellipse(0,0,r,r*.36,0,0,7);b.fill();b.fillStyle=GK.rg(b,0,0,r,IN[i][1],IN[i][0]);b.beginPath();b.ellipse(0,0,r*.88,r*.29,0,0,7);b.fill();b.save();b.scale(1,.33);
     if(i===0||i===2){b.strokeStyle='#ffffffcc';b.lineWidth=r*.06;for(let k=0;k<9;k++){const a=k*.698;b.beginPath();b.moveTo(0,0);b.lineTo(Math.cos(a)*r*.82,Math.sin(a)*r*.82);b.stroke()}}
     else if(i===3){b.fillStyle='#2a0f14';for(let k=0;k<12;k++){const a=k*.524+.2,d=r*(k%2?.62:.36);b.save();b.translate(Math.cos(a)*d,Math.sin(a)*d);b.rotate(a);b.beginPath();b.ellipse(0,0,r*.08,r*.055,0,0,7);b.fill();b.restore()}}
     else if(i===1){b.fillStyle='#e8d9a8';b.beginPath();b.arc(0,0,r*.34,0,7);b.fill();b.fillStyle='#5a2c14';for(const s of[-1,1]){b.beginPath();b.ellipse(s*r*.14,0,r*.07,r*.14,0,0,7);b.fill()}}
     else{b.fillStyle='#8a4a2a';b.beginPath();b.arc(0,0,r*.36,0,7);b.fill();b.fillStyle='#c98a5a';b.beginPath();b.arc(-r*.08,-r*.1,r*.14,0,7);b.fill()}b.restore();b.strokeStyle='#ffffff88';b.lineWidth=1.4;b.beginPath();b.ellipse(0,0,r*.98,r*.35,0,0,7);b.stroke()};
    const gBomb=(b,red,r)=>{const D=red?['#ff6a5a','#b0101a','#4a0408']:['#6a7090','#22263a','#090a14'],F=red?['#ffb0a0','#ff6a5a']:['#8a90a8','#5b6178'];for(const s of[-1,1]){b.fillStyle=GK.rg(b,s*r*.92,-r*.1,r*.36,...D);b.beginPath();b.arc(s*r*.92,-r*.1,r*.36,0,7);b.fill();b.fillStyle=F[1];b.beginPath();b.arc(s*r*.92,-r*.1,r*.18,0,7);b.fill()}b.fillStyle=GK.rg(b,0,0,r,...D);b.beginPath();b.arc(0,0,r,0,7);b.fill();b.strokeStyle='#ffffff33';b.lineWidth=1.4;b.stroke();b.fillStyle=GK.gr(b,0,-r*.5,0,r*.8,...F);b.beginPath();b.moveTo(-r*.66,-r*.05);b.quadraticCurveTo(-r*.33,-r*.6,0,-r*.18);b.quadraticCurveTo(r*.33,-r*.6,r*.66,-r*.05);b.quadraticCurveTo(r*.75,r*.78,0,r*.82);b.quadraticCurveTo(-r*.75,r*.78,-r*.66,-r*.05);b.fill();b.strokeStyle=D[2];b.lineWidth=r*.1;b.lineCap='round';b.beginPath();b.moveTo(-r*.5,-r*.32);b.lineTo(-r*.12,-r*.18);b.moveTo(r*.5,-r*.32);b.lineTo(r*.12,-r*.18);b.stroke();b.fillStyle=red?'#ffe14d':'#ff3b3b';for(const s of[-1,1]){b.beginPath();b.arc(s*r*.28,-r*.03,r*.12,0,7);b.fill()}b.fillStyle='#fff';for(const s of[-1,1]){b.beginPath();b.arc(s*r*.28-r*.03,-r*.07,r*.04,0,7);b.fill()}b.lineWidth=r*.08;b.beginPath();b.arc(0,r*.55,r*.22,Math.PI*1.15,Math.PI*1.85);b.stroke();b.fillStyle='#ffffff66';b.beginPath();b.ellipse(-r*.45,-r*.62,r*.2,r*.1,-.6,0,7);b.fill();b.fillStyle='#9aa0b8';b.fillRect(-r*.14,-r*1.1,r*.28,r*.16);b.strokeStyle='#c9a26b';b.lineWidth=3;b.beginPath();b.moveTo(0,-r*1.08);b.quadraticCurveTo(8,-r-12,14,-r-9);b.stroke()};
    const gBan=(b,y,r)=>{b.fillStyle=y?GK.gr(b,0,-r*.3,0,r*.6,'#fff3a0','#ffd23f','#d99a12'):GK.gr(b,0,-r*.3,0,r*.6,'#ff9a80','#e8443a','#8f1d16');b.strokeStyle=y?'#8a5c08':'#5a0c08';b.lineWidth=2.4;b.beginPath();b.arc(0,-r*.55,r*1.1,.45,Math.PI-.45);b.arc(0,-r*.95,r*1.1,Math.PI-.62,.62,true);b.closePath();b.fill();b.stroke();b.strokeStyle='#ffffffaa';b.lineWidth=2.4;b.lineCap='round';b.beginPath();b.arc(0,-r*.72,r*1.05,.8,Math.PI-.8);b.stroke();b.fillStyle='#4a2c14';b.beginPath();b.roundRect(-r*1.08,-r*.24,r*.24,r*.24,3);b.roundRect(r*.84,-r*.24,r*.24,r*.24,3);b.fill()};
    const RB=()=>R,seenB=new WeakSet(),KI=k=>Math.max(0,KINDS.indexOf(k));let preD=0;
    /* x2 sign at the side: only the letters, no plate (user 2026-12-24 17:18); it blinks softly in the last second */
    const x2At=()=>[Math.max(84,W*.1),H*.5,dblT<.25?.5+dblT*2.8-(dblT>.18?(dblT-.18)*2.8:0):1,Math.min(1,dbl/.3)*(dbl<1.2?.72+.28*Math.cos((1.2-dbl)*12):1)];
    const gX2=(b,z)=>{b.direction='ltr';b.textAlign='center';b.textBaseline='middle';b.lineJoin='round';b.font=`700 ${Math.round(z*1.5)}px GalG,GalSans,sans-serif`;b.strokeStyle='#fff3c0';b.lineWidth=z*.46;b.strokeText('×2',0,0);b.strokeStyle='#5a1408';b.lineWidth=z*.34;b.strokeText('×2',0,0);const g=b.createLinearGradient(0,-z*.6,0,z*.6);g.addColorStop(0,'#fff6b0');g.addColorStop(.5,'#ffd23f');g.addColorStop(1,'#ff9a1c');b.fillStyle=g;b.fillText('×2',0,0)};
    const gTx=(s,col,sz)=>{const f=`700 ${sz}px GalG,GalSans,sans-serif`,k='tx'+s+col+sz;let w=TW[k];if(!w){x.font=f;w=TW[k]=Math.ceil(x.measureText(s).width)+26}return gb(k,w,sz*1.7,w/2,sz*1.2,b=>{b.font=f;b.textAlign='center';b.direction=/[\u0590-\u05ff]/.test(s)?'rtl':'ltr';b.strokeStyle='#1d2340';b.lineWidth=4;b.fillStyle=col;b.strokeText(s,0,0);b.fillText(s,0,0)})},TW={};
    /* every picture of the game is painted on the first frame, behind the 3-2-1, not at its first throw */
    const gPre=()=>{const R0=RB();for(let i=0;i<KINDS.length;i++){pFr(i,R0);pHf(i,R0)}pBm(0,R0);for(let v=0;v<3;v++)pSp(v);for(const[s,k]of[['+1','#fff'],[SUN?'−1':'−3','#ff5d5d'],['קומבו ×3!','#7ee0ff']])gTx(s,k,26);if(SUN){const z=R0*1.2;pBm(1,R0);pBn('y',R0);pBn('red',R0);gb('x2',z*3,z*2.4,z*1.5,z*1.2,b=>gX2(b,z));for(const[s,k]of[['+2','#ffd23f'],['×2','#ffd23f'],['−3','#ff5d5d'],['חתכו!','#ff5d5d']])gTx(s,k,26)}};
    const pFr=(i,R0)=>gb('fr'+i,R0*2.9,R0*2.9,R0*1.45,R0*1.5,b=>gFruit(b,i,R0)),pHf=(i,R0)=>gb('hf'+i,R0*2.4,R0*2.4,R0*1.2,R0*1.2,q=>gHalf(q,i,R0)),pBm=(d,R0)=>gb('bm'+d,R0*3.2,R0*3.4,R0*1.6,R0*1.9,b=>gBomb(b,!!d,R0*.9)),pBn=(k,R0)=>gb('bn'+k,R0*3,R0*2.4,R0*1.5,R0*1.2,b=>gBan(b,k==='y',R0));
    const pSp=v=>gb('sp'+v,120,120,60,60,b=>{const q=GFX.seeded(60+v);b.fillStyle='#fff';b.beginPath();for(let i=0;i<=26;i++){const an=i/26*6.283,rr=26+q()*12+(q()<.3?q()*18:0);b.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}b.fill();for(let i=0;i<14;i++){const an=q()*6.283,d=38+q()*18;b.beginPath();b.arc(Math.cos(an)*d,Math.sin(an)*d,1.5+q()*4,0,7);b.fill()}});
    const gDraw=()=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),R0=RB();if(preD!==Q.D+R0){preD=Q.D+R0;gPre()}Q.world(1,0,0);Q.picture(Q.big('bk',W+'x'+H,gBack),0,0,W,H,.8);
     for(let i=0;i<4;i++)Q.spr('ray',W*(.2+.2*i),H*.45,W*.13,H*1.3,.18+Math.sin(TT*.25+i*2)*.08,SUN?0xffd08a:0x9af0e8,.12+.04*Math.sin(TT*.7+i),1);
     for(const s of stains){const v=(s.a*3|0)%3,a=Math.max(0,Math.min(.62,s.life*.4));Q.put(pSp(v),s.x,s.y,s.r/26,s.r/26,s.a,a,.5,0,GFX.hex(s.col));for(let k=0;k<2;k++){const dy=Math.min(1,(2.4-s.life)*.8)*s.r*(1.1+k*.4);Q.line(s.x+(k?-.5:.35)*s.r,s.y,s.x+(k?-.5:.35)*s.r,s.y+dy+s.r*.6,s.r*.16,GFX.hex(s.col),a)}}
     for(const b of bits){if(b.half){const i=KI(b.kind);Q.spr('glow',b.x,b.y,b.r*3,b.r*3,0,GFX.hex(b.kind.in),.22,1);Q.put(pHf(i,R0),b.x,b.y,b.r/R0,b.r/R0,b.a+(b.half<0?Math.PI:0),Math.min(1,b.life*2),.4);if(!CLF&&Math.random()<dt*26)Q.add({k:'disc',x:b.x,y:b.y,vx:b.vx*.4,vy:b.vy*.3,g:700,s:Q.rn(3,6),d:.5,c:GFX.hex(b.kind.in),a:.9})}else{Q.spr('disc',b.x,b.y,b.r*2.4,b.r*2.4,0,GFX.hex(b.col),Math.min(1,b.life*2));Q.spr('disc',b.x-b.r*.3,b.y-b.r*.4,b.r*.8,b.r*.8,0,0xffffff,Math.min(.8,b.life*2))}}
     if(frz>0){Q.grad(0,0,W,H,0x9adcff,0x5aa8e8,.20);Q.spr('glow',W/2,H/2,W*1.3,H*1.5,0,0xbfe6ff,.18,1)}
     if(dbl>0){const[X,Y,k,a]=x2At(),z=R0*1.3;Q.put(gb('x2',z*3,z*2.4,z*1.5,z*1.2,b=>gX2(b,z)),X,Y,k,k,0,a)}
     for(const o of objs){if(o.bomb){const f=Q.rn(.8,1.2),fx=o.x+14,fy=o.y-o.r-8,pu=.5+.5*Math.sin(TT*11);Q.spr('glow',o.x,o.y,o.r*4.2,o.r*4.2,0,o.red?0xff2814:0xff6a4a,o.red?.55+.3*pu:.28,1);Q.put(pBm(o.red?1:0,R0),o.x,o.y,o.r/(R0*.9),o.r/(R0*.9),0,1,.3);Q.spr('glow',fx,fy,40*f,40*f,0,0xffb040,.9,1);Q.spr('star',fx,fy,17*f,17*f,TT*9,0xffffff,1,1);Q.light(fx,fy,70,0xffa040,.5);if(!CLF&&Math.random()<dt*40)Q.add({k:'streak',spark:1,x:fx,y:fy,vx:Q.rn(-90,90),vy:Q.rn(-120,30),g:300,s:7,ar:.2,d:.3,c:0xffd070,a:1,add:1})}
      else if(o.ban){const y=o.ban==='y';Q.spr('glow',o.x,o.y,o.r*5,o.r*5,0,y?0xffd23f:0xff4a3a,.6+.2*Math.sin(TT*6),1);if(o.frozen){const u=TT*2%1;Q.spr('thin',o.x,o.y,o.r*3.2,o.r*3.2,0,0xffffff,.9,1);Q.spr('thin',o.x,o.y,o.r*(3.2+u*2),o.r*(3.2+u*2),0,0xff8a80,1-u,1)}Q.put(pBn(o.ban,R0),o.x,o.y,o.r/R0,o.r/R0,o.a,1,.2)}
      else{const i=KI(o.kind);Q.spr('soft',o.x+5,o.y+9,o.r*2.7,o.r*2.6,0,0,.34);Q.put(pFr(i,R0),o.x,o.y,o.r/R0,o.r/R0,o.a,1,.3)}}
     Q.parts();
     if(trail.length>1){const n=trail.length;for(let i=1;i<n;i++){const u=i/n,a=trail[i-1],b=trail[i];Q.line(a[0],a[1],b[0],b[1],34*u,0x3ac0ff,.5*u,1);Q.line(a[0],a[1],b[0],b[1],15*u,0x9aeaff,.8*u,1);Q.line(a[0],a[1],b[0],b[1],2+6*u,0xffffff,1);Q.spr('disc',b[0],b[1],2+6*u,2+6*u,0,0xffffff,1)}const e=trail[n-1],p=trail[n-2];Q.spr('glow',e[0],e[1],60,60,0,0xbff1ff,.8,1);Q.light(e[0],e[1],150,0x9adcff,.35);if(!CLF)for(let k=0;k<2;k++)Q.add({k:'glow',x:e[0]+Q.rn(-5,5),y:e[1]+Q.rn(-5,5),vx:(e[0]-p[0])*2+Q.rn(-40,40),vy:(e[1]-p[1])*2+Q.rn(-40,40),s:9,s1:2,d:.35,c:0xbff1ff,a:.9,add:1})}
     for(const o of objs)if(o.frozen){const q=gTx('✂ '+o.hits,'#fff',22);Q.put(q,o.x,o.y+o.r*2.4)}
     for(const p of pops)Q.put(gTx(p.s,p.col,26),p.x,p.y,1,1,0,Math.min(1,p.life*1.5));
     Q.texts();if(flash)Q.grad(0,0,W,H,0xffffff,0xffffff,flash>1?1:flash)});
    const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const dt=Math.min(.04,(now-last)/1000);last=now;
     if(((fitN=(fitN+1)%20)===0)&&cv.width!==Math.round(c.arena.clientWidth*dpr))fit();if(c.tut&&!ended)c.tut.ev('tick',{objs,H});
     if(frz>0){frz-=dt;c.info(`חתכו את הבננה האדומה! ${frz.toFixed(1)} שנ׳`);if(frz<=0){const o=frzO,v=Math.floor(o.hits/2)*(dbl>0?2:1);score+=v;o.dead=true;frzO=null;SFX.pop();pops.push({x:o.x,y:o.y,s:'+'+v,col:'#ffd23f',life:1.3});
       for(let i=0;i<16;i++)bits.push({x:o.x,y:o.y,vx:rnd(-300,300),vy:rnd(-300,100),g:600,r:rnd(2,6),col:i%2?'#ff5d5d':'#fff1d6',life:.8})}}
     else if(!ended){t+=dt;next-=dt;dbl=Math.max(0,dbl-dt);if(next<=0){const n=t>6&&Math.random()<.1?5:Math.random()<.25+.3*t/DUR?2+(Math.random()<.3):1;{const cs=shuffle([0,1,2,3,4]);for(let i=0;i<n;i++)launch(cs[i])}next=rnd(.75,1.1)/k()}
      c.info(`נקודות: ${score} · נשארו ${Math.max(0,Math.ceil(DUR-t))} שנ׳`);
      c.left(DUR-t);if(t>=DUR){ended=true;c.info(`נקודות: ${score} · הזמן נגמר!`);c.after(1200,()=>c.done(score))}}
     if(frz<=0)for(const o of objs){o.vy+=o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt;if(o.y>H+R*2&&o.vy>0)o.dead=true}
     objs=objs.filter(o=>!o.dead);
     for(const b of bits){b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.va)b.a+=b.va*dt;b.life-=dt}
     bits=bits.filter(b=>b.life>0&&b.y<H+80);for(const p of pops){p.y-=40*dt;p.life-=dt}pops=pops.filter(p=>p.life>0);
     trail=trail.filter(p=>now-p[2]<140);flash=Math.max(0,flash-dt);dblT+=dt;
     const OLD=!(SG&&SG.ok&&gDraw());x.clearRect(0,0,W,H);
     if(!OLD)for(const st of stains)st.life-=dt;else for(const st of stains){st.life-=dt;x.globalAlpha=Math.max(0,Math.min(.45,st.life*.3));x.fillStyle=st.col;x.beginPath();for(let i=0;i<9;i++){const an=st.a+i*.7,rr=st.r*(i%2?.55:1);x.lineTo(st.x+Math.cos(an)*rr,st.y+Math.sin(an)*rr)}x.fill();x.globalAlpha=1}stains=stains.filter(q=>q.life>0);
     if(OLD)for(const b of bits){if(b.half)fruit(b,b.half);else{x.globalAlpha=Math.min(1,b.life*2);x.fillStyle=b.col;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();x.globalAlpha=1}}
     if(OLD&&frz>0){x.fillStyle='#bfe6ff22';x.fillRect(0,0,W,H)}
     if(OLD&&dbl>0){const[X,Y,k,a]=x2At(),z=R*1.3;x.save();x.globalAlpha=a;x.translate(X,Y);x.scale(k,k);gX2(x,z);x.restore()}
     if(OLD)for(const o of objs)o.bomb?bomb(o):o.ban?banana(o):fruit(o);
     if(OLD&&trail.length>1){x.lineCap='round';x.lineJoin='round';x.save();x.shadowColor='#7ee0ff';x.shadowBlur=14;for(let i=1;i<trail.length;i++){x.strokeStyle=i>trail.length-3?'#fff':'#bff1ff';x.lineWidth=2+i*7/trail.length;x.beginPath();x.moveTo(trail[i-1][0],trail[i-1][1]);x.lineTo(trail[i][0],trail[i][1]);x.stroke()}x.restore()}
     x.textAlign='center';x.font='700 26px GalG,GalSans,sans-serif';if(OLD)for(const p of pops){x.direction=/[\u0590-\u05ff]/.test(p.s)?'rtl':'ltr';x.globalAlpha=Math.min(1,p.life*1.5);x.fillStyle=p.col;x.strokeStyle='#1d2340';x.lineWidth=4;x.strokeText(p.s,p.x,p.y);x.fillText(p.s,p.x,p.y);x.globalAlpha=1}
     if(OLD&&flash){x.fillStyle=`rgba(255,255,255,${flash>1?1:flash})`;x.fillRect(0,0,W,H)} // fully white 0.6s, then fades out over 1s
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
