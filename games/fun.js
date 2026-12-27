/* funny extras shared by the monkey run (dash) and tag (Shelly, 2026-12-26): swollen / red / green / hot / big-headed monkeys, one painted stink cloud,
   beans, chili pepper, and the surprises in the middle of a game: a giant chicken, giant heads, an old monkey who throws a shoe at the leader.
   Everything here only draws and makes sounds; the rules are inside dash.js and tag.js. Looks, sizes and sounds are mine. */
(()=>{
const TAU=Math.PI*2,cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
/* eye x, eye y and neck height of every kind in the side picture (104 x 162 units, facing right) */
const FACE={'':[74,76,105],chimp:[76,75,102],golden:[75,76,105],gorilla:[77,66,100],tarsier:[70,95,117],baboon:[75,77,105],mandrill:[75,75,102],snowmac:[75,69,108],pygmy:[70,93,116],proboscis:[74,71,103],tamarin:[72,91,114],uakari:[73,76,105],gelada:[75,74,102],howler:[75,74,104],gibbon:[74,82,108],douc:[73,79,107],liontail:[73,75,105],marmoset:[66,101,120],ayeaye:[72,90,113],orangutan:[79,56,100],goldsnub:[74,75,105],cyborg:[76,71,103]};
/* one changed picture of a monkey = the ready side picture (rotImg, yaw 90) bent row by row, then coloured. The feet are at the middle of the bottom edge.
   mode: 'fat1' 'fat2' = swollen and red before the fart, 'sick' = green face and eyes, 'hot' = after a chili pepper, 'big' = giant head */
const RES=1.6,LK=new WeakMap();let lastL=0;
const look=(im,kind,mode)=>{if(!im)return null;let m=LK.get(im);if(!m)LK.set(im,m={});if(m[mode])return m[mode];/* at most one new picture in 12 ms, so nothing stops for it */const n0=performance.now();if(n0-lastL<12)return null;lastL=n0;
 const F=FACE[kind||'']||FACE[''],[ex,ey,nk]=F,big=mode==='big',fat=mode==='fat2'?1:mode==='fat1'?.5:0,LW=big?286:200,LH=big?290:192,c=cvs(LW*RES,LH*RES),x=c.getContext('2d'),q=im.width/104;
 const kx=y=>{let k=1;if(fat&&y>nk-4)k+=.85*fat*Math.sin(Math.PI*Math.min(1,(y-nk+4)/(159-nk)));if(fat)k+=.2*fat*sm(nk-26,nk-10,y)*(1-sm(nk-4,nk+8,y));if(big)k=1+1.5*(1-sm(nk-10,nk+4,y));return k},ky=y=>big?1+1.5*(1-sm(nk-10,nk+4,y)):1+(fat?.05*fat:0);
 x.setTransform(RES,0,0,RES,LW/2*RES,LH*RES);c.W=LW;c.H=LH;x.imageSmoothingQuality='high';
 const Y=[];let v=0;for(let y=162;y>0;y-=2){const h=2*ky(y-1);v-=h;Y[y-2]=v;x.drawImage(im,0,(y-2)*q,104*q,2*q+.01,-52*kx(y-1),v,104*kx(y-1),h+.45)}
 const at=(a,b)=>{const r=Math.max(0,Math.min(158,Math.floor(b/2)*2));return[(a-52)*kx(b),Y[r]+(b-r)*ky(b)]},[X0,Y0]=at(ex,ey),[,YN]=at(52,nk+2);
 x.globalCompositeOperation='source-atop';
 if(fat){x.fillStyle=`rgba(255,28,12,${.3+.28*fat})`;x.fillRect(-LW/2,-LH,LW,LH)}
 if(mode==='hot'){const g=x.createLinearGradient(0,-LH,0,0);x.fillStyle='rgba(255,40,0,.5)';x.fillRect(-LW/2,-LH,LW,LH);g.addColorStop(0,'rgba(255,60,0,.35)');g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.fillRect(-LW/2,-LH,LW,LH)}
 if(mode==='sick'){const g=x.createLinearGradient(0,YN-16,0,YN+8);g.addColorStop(0,'rgba(96,214,20,.62)');g.addColorStop(1,'rgba(96,214,20,0)');x.fillStyle=g;x.fillRect(-LW/2,-LH,LW,LH);const r=x.createRadialGradient(X0+4,Y0+10,2,X0+4,Y0+10,30);r.addColorStop(0,'rgba(120,255,30,.6)');r.addColorStop(1,'rgba(120,255,30,0)');x.fillStyle=r;x.fillRect(-LW/2,-LH,LW,LH)}
 x.globalCompositeOperation='source-over';x.lineJoin=x.lineCap='round';
 const ball=(a,b,r,f)=>{x.fillStyle=f;x.strokeStyle='#1d1230';x.lineWidth=1.8;x.beginPath();x.ellipse(a,b,r*.86,r,0,0,TAU);x.fill();x.stroke()};
 if(fat){/* eyes pop out, cheek full of air */const r=8+4*fat;ball(X0+5,Y0-3,r*.8,'#fff');ball(X0-4,Y0,r,'#fff');x.fillStyle='#1d1230';x.beginPath();x.arc(X0+7.5,Y0-3,1.7,0,TAU);x.arc(X0-1,Y0,2,0,TAU);x.fill();
  x.fillStyle='rgba(255,90,70,.9)';x.strokeStyle='#8a1208';x.lineWidth=1.4;x.beginPath();x.ellipse(X0-1,Y0+17,9+5*fat,7+3*fat,-.1,0,TAU);x.fill();x.stroke();x.fillStyle='#ffffff90';x.beginPath();x.ellipse(X0-4,Y0+13,3.4,1.8,-.5,0,TAU);x.fill()}
 if(mode==='sick'){for(const[a,b,r]of[[X0+7,Y0-3,8.5],[X0-5,Y0,11]]){const g=x.createRadialGradient(a-2,b-3,1,a,b,r);g.addColorStop(0,'#f2ff9a');g.addColorStop(.55,'#8ef01e');g.addColorStop(1,'#2f9a10');ball(a,b,r,g);x.strokeStyle='#0d4a10';x.lineWidth=1.7;x.beginPath();for(let i=0;i<=26;i++){const t=i/26*TAU*1.9,d=i/26*r*.7;x.lineTo(a+Math.cos(t)*d*.86,b+Math.sin(t)*d)}x.stroke()}
  x.strokeStyle='#0d4a10';x.lineWidth=2;x.beginPath();x.moveTo(X0-3,Y0+19);x.quadraticCurveTo(X0,Y0+15,X0+3,Y0+19);x.quadraticCurveTo(X0+6,Y0+23,X0+9,Y0+18);x.stroke()}
 if(mode==='hot'){for(const[a,b,r]of[[X0+7,Y0-3,7.5],[X0-4,Y0,9.5]]){ball(a,b,r,'#fff');x.strokeStyle='#ff3a1a';x.lineWidth=.9;for(let i=0;i<5;i++){const t=i*1.26+.4;x.beginPath();x.moveTo(a+Math.cos(t)*r*.8,b+Math.sin(t)*r*.9);x.lineTo(a+Math.cos(t+.2)*r*.45,b+Math.sin(t+.2)*r*.5);x.stroke()}x.fillStyle='#1d1230';x.beginPath();x.arc(a+2,b,1.9,0,TAU);x.fill()}
  /* open mouth, tongue out */x.fillStyle='#5a0606';x.strokeStyle='#1d1230';x.lineWidth=1.5;x.beginPath();x.ellipse(X0+4,Y0+20,8,6,0,0,TAU);x.fill();x.stroke();x.fillStyle='#ff7a9a';x.beginPath();x.moveTo(X0+1,Y0+20);x.quadraticCurveTo(X0,Y0+36,X0+6,Y0+36);x.quadraticCurveTo(X0+12,Y0+36,X0+9,Y0+20);x.closePath();x.fill();x.stroke()}
 c.fx=[X0,Y0];return m[mode]=c};

/* ---- painted pictures: [w,h,px,py,paint] in units ---- */
const ol=(x,w=3,c='#1d1230')=>{x.strokeStyle=c;x.lineWidth=w;x.lineJoin=x.lineCap='round';x.stroke()};
const PICS={
 cloud:[240,220,120,135,x=>{const B=[[-70,18,34],[-40,-14,40],[2,-32,44],[46,-14,40],[76,16,32],[34,30,38],[-14,34,42],[-48,34,30],[8,2,52]];for(const[a,b]of[[-58,-52],[4,-84],[62,-50]]){for(const[w,c]of[[10,'#5f5c0acc'],[5.4,'#e6ee5a']]){x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a-18,b-13,a+18,b-26,a,b-42);ol(x,w,c)}}x.fillStyle='#6a640c';for(const[a,b,r]of B){x.beginPath();x.arc(a,b,r+4,0,TAU);x.fill()}
  for(const[a,b,r]of B){const g=x.createRadialGradient(a-r*.3,b-r*.45,r*.1,a,b,r);g.addColorStop(0,'#fbffa0');g.addColorStop(.5,'#cfdc34');g.addColorStop(1,'#96a216');x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,TAU);x.fill()}
  for(const[a,b,r,d]of[[-42,-8,17,1],[46,2,19,-1],[0,22,15,1],[4,-34,14,-1]]){x.beginPath();for(let i=0;i<=30;i++){const t=i/30*TAU*1.6*d,q=r*(1-i/34);x.lineTo(a+Math.cos(t)*q,b+Math.sin(t)*q*.8)}ol(x,3.6,'rgba(110,108,10,.75)')}
  x.fillStyle='rgba(255,255,220,.45)';for(const[a,b,r,s]of[[-52,-34,14,6],[-6,-60,17,6],[40,-38,13,5]]){x.beginPath();x.ellipse(a,b,r,s,-.35,0,TAU);x.fill()}}],
 fly:[16,12,8,7,x=>{x.fillStyle='#e8f6ffd0';for(const s of[-1,1]){x.beginPath();x.ellipse(s*4,-2,3.6,2,s*.6,0,TAU);x.fill()}x.fillStyle='#1d1230';x.beginPath();x.ellipse(0,1,3.4,2.6,0,0,TAU);x.fill();x.fillStyle='#ff4a4a';x.beginPath();x.arc(2.4,.2,1,0,TAU);x.fill()}],
 beans:[48,60,22,46,x=>{/* a small open tin of beans, the lid bent back (Shelly 2026-12-26 21:01: small, like an open can) */const e=(b,rx,ry)=>{x.beginPath();x.ellipse(0,b,rx,ry,0,0,TAU)};
  x.save();x.translate(12,-25);x.rotate(1.15);let g=x.createLinearGradient(-13,0,13,0);g.addColorStop(0,'#f6f9fc');g.addColorStop(.5,'#b4bfcc');g.addColorStop(1,'#e6ecf2');x.fillStyle=g;x.beginPath();x.ellipse(-12,0,13,6.5,0,0,TAU);x.fill();ol(x,2);x.beginPath();x.ellipse(-12,0,8.5,3.8,0,0,TAU);ol(x,1.1,'#7d8a99');x.restore();
  g=x.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#8e9aa8');g.addColorStop(.3,'#f4f8fb');g.addColorStop(.65,'#b9c4d0');g.addColorStop(1,'#6f7b8a');x.fillStyle=g;x.beginPath();x.moveTo(-14,-22);x.lineTo(-14,6);x.ellipse(0,6,14,5,0,Math.PI,0,true);x.lineTo(14,-22);x.closePath();x.fill();ol(x,2.4);
  g=x.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#1f5fb8');g.addColorStop(.3,'#5cb2ff');g.addColorStop(1,'#1a4a98');x.fillStyle=g;x.beginPath();x.moveTo(-13,-14);x.ellipse(0,-14,13,4.6,0,Math.PI,0,true);x.lineTo(13,3);x.ellipse(0,3,13,4.6,0,0,Math.PI);x.closePath();x.fill();
  const bn=(a,b,r,k,c)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(k,k);x.fillStyle=c;x.beginPath();x.moveTo(-8,1);x.bezierCurveTo(-10,-8,10,-8,8,1);x.bezierCurveTo(7,6.4,3,5,0,1.4);x.bezierCurveTo(-3,5,-7,6.4,-8,1);x.fill();ol(x,1.9,'#4a1408');x.fillStyle='#ffffffb0';x.beginPath();x.ellipse(-2.6,-3.2,2.6,1.1,-.25,0,TAU);x.fill();x.restore()};
  bn(0,-2,-.2,.95,'#ff8a3c');e(-22,14,5.4);x.fillStyle='#8a2a0c';x.fill();ol(x,2.2);e(-22,12,4);ol(x,1.2,'#dfe6ee');bn(-6,-23,-.4,.62,'#e8481e');bn(6,-23,.4,.62,'#ff7a3c');bn(0,-25.5,.05,.66,'#ffa04e')}],
 pepper:[40,46,20,24,x=>{const g=x.createLinearGradient(-10,-14,12,18);g.addColorStop(0,'#ff8a6a');g.addColorStop(.35,'#ff2a1a');g.addColorStop(1,'#a80606');x.fillStyle=g;x.beginPath();x.moveTo(-10,-10);x.quadraticCurveTo(-1,-16,8,-9);x.quadraticCurveTo(13,2,4,12);x.quadraticCurveTo(-3,19,-14,19);x.quadraticCurveTo(-3,12,-6,3);x.quadraticCurveTo(-11,-3,-10,-10);x.fill();ol(x,2);x.fillStyle='#ffffffa0';x.beginPath();x.ellipse(-3,-5,2,6,-.15,0,TAU);x.fill();x.fillStyle='#3fae2e';x.beginPath();x.moveTo(-12,-9);x.quadraticCurveTo(-1,-20,10,-8);x.quadraticCurveTo(4,-10,1,-6);x.quadraticCurveTo(-4,-10,-12,-9);x.fill();ol(x,1.6);x.beginPath();x.moveTo(-1,-14);x.quadraticCurveTo(0,-20,7,-21);ol(x,4.6);x.beginPath();x.moveTo(-1,-14);x.quadraticCurveTo(0,-20,7,-21);ol(x,2.2,'#5fd04a')}],
 star:[20,20,10,10,x=>{x.fillStyle='#ffe14a';x.beginPath();for(let i=0;i<10;i++){const r=i%2?3.6:8,a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();ol(x,1.6)}],
 shoe:[96,92,46,48,x=>{/* a big old boot with a hole, the toe sticks out */const O='#1d1230',g=x.createLinearGradient(-30,-40,10,30);g.addColorStop(0,'#e09a4e');g.addColorStop(.55,'#b86a2a');g.addColorStop(1,'#7a3e14');x.fillStyle=g;x.beginPath();x.moveTo(-34,-38);x.lineTo(2,-40);x.quadraticCurveTo(0,-14,8,-6);x.quadraticCurveTo(42,-8,44,24);x.lineTo(-36,26);x.quadraticCurveTo(-30,-6,-34,-38);x.fill();ol(x,4.4,O);
  x.fillStyle='#2e2440';x.beginPath();x.moveTo(-38,24);x.lineTo(46,22);x.quadraticCurveTo(48,36,38,37);x.lineTo(-12,37);x.lineTo(-13,33);x.lineTo(-20,40);x.lineTo(-37,40);x.closePath();x.fill();ol(x,4,O);
  x.fillStyle='#ffd9b0';x.beginPath();x.arc(35,10,8,0,TAU);x.fill();ol(x,3.4,O);x.fillStyle='#fff';x.beginPath();x.arc(38,8,3,0,TAU);x.fill();
  x.fillStyle='#ffe9b8';x.beginPath();x.roundRect(-39,-44,45,11,5);x.fill();ol(x,3.6,O);for(let i=0;i<3;i++){x.beginPath();x.moveTo(-14,-24+i*11);x.lineTo(6+i*3,-20+i*8);ol(x,4,'#fff6d8')}}],
 ckbody:[380,300,200,250,x=>{/* the giant chicken without legs and wing; 0,0 = the hips */const O='#2a1838';
  for(const[a,l,c]of[[-2.72,112,'#e8e2f4'],[-2.42,126,'#ffffff'],[-2.12,112,'#f4eefc']]){x.save();x.translate(-62,-70);x.rotate(a+Math.PI/2+.0);x.fillStyle=c;x.beginPath();x.moveTo(-15,10);x.quadraticCurveTo(-26,-l*.7,0,-l);x.quadraticCurveTo(26,-l*.7,15,10);x.fill();ol(x,5,O);x.restore()}
  const g=x.createRadialGradient(10,-110,20,0,-50,130);g.addColorStop(0,'#ffffff');g.addColorStop(.65,'#f2ecfa');g.addColorStop(1,'#c2b4dc');x.fillStyle=g;x.beginPath();x.moveTo(-94,-66);x.bezierCurveTo(-98,14,-34,34,14,28);x.bezierCurveTo(84,20,104,-34,96,-92);x.bezierCurveTo(94,-128,112,-150,122,-176);x.bezierCurveTo(130,-214,96,-232,72,-218);x.bezierCurveTo(46,-204,44,-164,36,-132);x.bezierCurveTo(16,-92,-52,-112,-94,-66);x.fill();ol(x,6,O);
  for(const[a,b]of[[60,-20],[36,2],[74,-50],[10,8]]){x.beginPath();x.arc(a,b,11,.2,2.6);ol(x,3.4,'#b8a8d4')}
  /* comb */x.fillStyle='#ff2e3e';x.beginPath();x.moveTo(58,-208);x.bezierCurveTo(40,-236,62,-250,72,-232);x.bezierCurveTo(74,-258,98,-258,96,-234);x.bezierCurveTo(108,-252,128,-236,116,-210);x.bezierCurveTo(98,-226,76,-224,58,-208);x.fill();ol(x,5,O);
  /* beak open, wattle */x.fillStyle='#ff2e3e';x.beginPath();x.ellipse(124,-146,10,19,.12,0,TAU);x.fill();ol(x,4.4,O);x.fillStyle='#ffb21f';x.beginPath();x.moveTo(120,-196);x.quadraticCurveTo(152,-200,174,-178);x.lineTo(122,-174);x.closePath();x.fill();ol(x,4.6,O);x.fillStyle='#f08a0a';x.beginPath();x.moveTo(120,-172);x.lineTo(160,-160);x.quadraticCurveTo(136,-148,118,-158);x.closePath();x.fill();ol(x,4.6,O);
  /* crazy eyes */x.fillStyle='#fff';x.beginPath();x.arc(114,-200,14,0,TAU);x.fill();ol(x,4,O);x.beginPath();x.arc(88,-194,20,0,TAU);x.fillStyle='#fff';x.fill();ol(x,4.4,O);x.fillStyle=O;x.beginPath();x.arc(94,-190,5.4,0,TAU);x.arc(112,-204,4,0,TAU);x.fill();x.beginPath();x.moveTo(68,-218);x.lineTo(100,-208);ol(x,6,O)}],
 ckwing:[120,84,24,30,x=>{x.fillStyle='#efe8fa';x.beginPath();x.moveTo(6,-22);x.bezierCurveTo(-30,-12,-20,30,8,34);x.lineTo(2,46);x.lineTo(30,38);x.lineTo(34,48);x.lineTo(56,34);x.lineTo(66,40);x.quadraticCurveTo(92,10,86,-8);x.bezierCurveTo(60,-30,30,-30,6,-22);x.fill();ol(x,5,'#2a1838');x.beginPath();x.moveTo(20,8);x.quadraticCurveTo(44,18,68,8);ol(x,3.4,'#b8a8d4')}],
 ckleg:[76,116,30,10,x=>{const O='#2a1838';const P=()=>{x.beginPath();x.moveTo(0,0);x.lineTo(-6,46);x.lineTo(0,90);x.moveTo(-18,96);x.lineTo(0,89);x.lineTo(32,98);x.moveTo(0,89);x.lineTo(20,84)};P();ol(x,17,O);P();ol(x,9,'#ffa81f');x.fillStyle='#fff';x.beginPath();x.ellipse(0,4,17,15,0,0,TAU);x.fill();ol(x,4.4,O)}],
 feather:[18,34,9,17,x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(0,15);x.quadraticCurveTo(-10,2,0,-15);x.quadraticCurveTo(10,2,0,15);x.fill();ol(x,2,'#8a7aa8')}],
 fist:[40,40,20,20,x=>{x.strokeStyle='#ff3b2a';x.lineWidth=5;x.lineCap='round';for(const a of[.5,2.07,3.64,5.21]){x.beginPath();x.arc(Math.cos(a)*13,Math.sin(a)*13,7,a+2,a+4.3);x.stroke()}}]
};
const CC={};addEventListener('picslost',()=>{for(const k in CC)delete CC[k];OP=null});const flat=n=>{let c=CC[n];if(!c){const[w,h,px,py,f]=PICS[n];c=CC[n]=cvs(w*2,h*2);const x=c.getContext('2d');x.scale(2,2);x.translate(px,py);f(x)}return c};
/* one picture on the screen, with the graphics card (Q) or on the plain canvas (x) */
const put=(Q,x,n,X,Y,sx,sy,r=0,a=1,lit=0)=>{const P=PICS[n];if(Q){const k=Math.max(.35,Math.min(2,Math.max(Math.abs(sx),Math.abs(sy))*Q.D*(n==='cloud'?.7:1)));Q.put(Q.pic('fun_'+n,P[0],P[1],P[2],P[3],k,P[4]),X,Y,sx,sy,r,a,lit)}else{x.save();x.globalAlpha*=Math.max(0,Math.min(1,a));x.translate(X,Y);if(r)x.rotate(r);x.scale(sx,sy);x.drawImage(flat(n),-P[2],-P[3],P[0],P[1]);x.restore()}};
/* a changed monkey: the feet at X,Y, K = screen size of one unit, dir 1 right / -1 left */
const mon=(Q,x,L,X,Y,kx,ky,r=0,a=1,lit=0)=>{if(Q)Q.put(Q.pic(L,L.W,L.H,L.W/2,L.H,Math.min(RES,Math.max(.4,Math.max(Math.abs(kx),ky)*Q.D*1.1)),q=>q.drawImage(L,-L.W/2,-L.H,L.W,L.H)),X,Y,kx,ky,r,a,lit);else{x.save();x.globalAlpha*=a;x.translate(X,Y);if(r)x.rotate(r);x.scale(kx,ky);x.drawImage(L,-L.W/2,-L.H,L.W,L.H);x.restore()}};

/* the stink cloud: one painted picture that swells, wobbles and fades (u = its age, D = how long it stays, w = half its width on the screen), with three flies */
const cloud=(Q,x,X,Y,w,u,D,sd=0,al=.8)=>{if(u<0||u>D)return;const g=.25+.75*(1-Math.pow(1-Math.min(1,u/.45),3)),a=Math.min(1,(D-u)/1.1)*Math.min(1,u/.12),k=w/112*g,b=Math.sin(u*2.3+sd)*.05;
 put(Q,x,'cloud',X+Math.sin(u*1.1+sd)*w*.05,Y-w*.05,-k*1.08,k*.96*(1-b),.12,a*al*.5);put(Q,x,'cloud',X,Y,k*(1+b),k*(1-b),Math.sin(u*.9+sd)*.05,a*al);
 if(u>.6)for(let i=0;i<3;i++){const t=u*(2.6+i*.5)+i*2.1+sd;put(Q,x,'fly',X+Math.cos(t)*w*(1.02+i*.1),Y+Math.sin(t*1.7)*w*.3-w*(.3+i*.12),w/62*(Math.cos(t)>0?-1:1)*.62,w/62*.62,Math.sin(t*9)*.2,a)}};
/* the giant chicken: the feet at X,Y, k = size, ph = phase of the run, d = direction */
const chicken=(Q,x,X,Y,k,ph,d,lit)=>{const b=Math.abs(Math.sin(ph))*16*k,hy=Y-88*k-b;if(Q)Q.spr('soft',X,Y,260*k,46*k,0,0x080818,.5);
 for(const s of[1,-1]){const q=Math.sin(ph)*s;if(s>0)put(Q,x,'ckleg',X+8*k*d,hy+4*k,k*d,k*(1-.16*Math.max(0,Math.cos(ph)*s)),-q*.75*d,1,lit)}
 put(Q,x,'ckbody',X,hy,k*d,k,Math.sin(ph*2)*.045*d,1,lit);{const q=-Math.sin(ph);put(Q,x,'ckleg',X-6*k*d,hy+10*k,k*d,k*(1-.16*Math.max(0,-Math.cos(ph))),-q*.75*d,1,lit)}
 put(Q,x,'ckwing',X-44*k*d,hy-56*k,-k*d,k*(1+.15*Math.sin(ph*2)),(.25+Math.sin(ph*2)*.42)*d,1,lit)};
/* dizzy stars around a head */
const dizzy=(Q,x,X,Y,S,t)=>{for(let i=0;i<4;i++){const a=t*6+i*TAU/4;put(Q,x,'star',X+Math.cos(a)*24*S,Y+Math.sin(a)*7*S,S*.75,S*.75,t*4+i,Math.sin(a)<-.3?.55:1)}};
/* the old monkey: comes up in the left corner, shakes his fist, throws the shoe at tx,ty. u = seconds since he came; HIT = the moment of the hit */
const OLD={kind:'snowmac',beard:'wz_beard',eyes:'ey_monocle'},THROW=1.25,HIT=1.8,OUT=2.9;
/* his picture, with angry eyebrows */let OP=null;const angry=im=>{if(OP&&OP.im===im)return OP;const c=cvs(im.width,im.height),x=c.getContext('2d'),q=im.width/104;x.drawImage(im,0,0);x.scale(q,q);x.lineCap='round';for(const[w,k]of[[6.4,'#1d1230'],[3.8,'#e8e6f0']]){x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(54,56);x.lineTo(69,63);x.moveTo(87,59);x.lineTo(75,63.5);x.stroke()}c.im=im;return OP=c};
const old=(Q,x,W,H,S,u,tx,ty)=>{if(u<0||u>OUT)return;const R=window.rotImg,i0=R&&R(OLD,null,45,0,1,24,1),im=i0&&angry(i0),up=sm(0,.3,u)*(1-sm(OUT-.45,OUT,u)),K=1.45*S,X=92*S,Y=H+(1-up)*250*S+34*S,an=u<THROW,wb=an?Math.sin(u*26)*.06:Math.max(0,.3-(u-THROW))*.9;
 if(im){const r=.1+wb;if(Q)Q.put(Q.pic(im,104,162,52,162,Math.min(im.width/104,K*Q.D),q=>q.drawImage(im,-52,-162,104,162)),X,Y,K,K,r,1);else{x.save();x.translate(X,Y);x.rotate(r);x.drawImage(im,-52*K,-162*K,104*K,162*K);x.restore()}}
 const hx=X+104*S+(an?Math.sin(u*26)*7*S:0),hy=Y-(196+(an?Math.sin(u*13)*10:0))*S;
 if(up>.7&&an)put(Q,x,'fist',X+6*S,Y-232*S,S*(1.1+Math.sin(u*20)*.14),S*(1.1+Math.sin(u*20)*.14));
 if(an)put(Q,x,'shoe',hx,hy,S*.8,S*.8,-.7+Math.sin(u*26)*.25);
 else if(u<HIT){const q=(u-THROW)/(HIT-THROW);put(Q,x,'shoe',hx+(tx-hx)*q,hy+(ty-hy)*q-Math.sin(q*Math.PI)*70*S,S*.7,S*.7,q*13)}
 else if(u<HIT+.6){const q=(u-HIT)/.6;put(Q,x,'shoe',tx+q*46*S,ty-Math.sin(q*2.6)*44*S+q*q*60*S,S*.7,S*.7,q*9,1-q*q)}};

/* ---- sounds, made in the browser ---- */
const tone=(f)=>{const K=window.__KX,a=K&&K.sac();if(!a)return;try{f(a,a.currentTime+.01,K)}catch(e){}};
const voice=(a,t,D,type,F,v,fc,q)=>{const o=a.createOscillator(),b=a.createBiquadFilter(),g=a.createGain();o.type=type;F.forEach(([u,f],i)=>o.frequency[i?'linearRampToValueAtTime':'setValueAtTime'](f,t+u*D));b.type='bandpass';b.frequency.value=fc;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.setValueAtTime(v,t+D*.6);g.gain.linearRampToValueAtTime(0,t+D);o.connect(b).connect(g).connect(dst(a));o.start(t);o.stop(t+D+.02)};
let dst=a=>{const K=window.__KX;return K&&K.OUT?(typeof K.OUT==='function'?K.OUT(a):K.OUT):a.destination};
const snd={
 cluck:()=>tone((a,t)=>{for(const[d,l]of[[0,.09],[.16,.09],[.32,.42]])voice(a,t+d,l,'sawtooth',l>.2?[[0,520],[.2,980],[.6,900],[1,560]]:[[0,430],[1,620]],.5,1350,2.2)}),
 stomp:()=>tone((a,t)=>voice(a,t,.16,'sine',[[0,120],[1,42]],.7,90,.6)),
 grumble:()=>tone((a,t)=>{for(let i=0;i<5;i++)voice(a,t+i*.19,.16,'sawtooth',[[0,120+(i%2)*46],[.4,170-(i%3)*18],[1,96]],.75,i%2?620:430,2.4)}),
 bonk:()=>tone((a,t)=>{voice(a,t,.2,'triangle',[[0,620],[1,190]],.9,480,1);voice(a,t+.02,.12,'square',[[0,210],[1,90]],.35,300,1)}),
 swell:(D=1)=>tone((a,t)=>{voice(a,t,D,'sawtooth',[[0,70],[.8,240],[1,300]],.3,520,3);for(let i=0;i<5;i++)voice(a,t+i*D/5.4,.12,'sine',[[0,150+i*36],[1,240+i*50]],.45,300,.7)}),
 whistle:()=>tone((a,t)=>{for(const[d,f]of[[0,1250],[.17,1480],[.34,1120]])voice(a,t+d,.14,'sine',[[0,f],[1,f*1.03]],.16,f,.8)}),
 hot:()=>tone((a,t)=>voice(a,t,.5,'sawtooth',[[0,300],[.5,900],[1,1100]],.35,1200,2))
};
/* what happens in the middle of a game: k 0 chicken, 1 giant heads, 2 old monkey, -1 nothing; R = the shared random numbers of the match, so every phone has the same one. window.__fun = a fixed one for tests */
/* surprises are OFF (Shelly 2026-12-26 21:01: not yet); true brings back the chicken, the giant heads and the shoe in dash and tag */const SURPRISES=false;
const pick=(a,b,R=Math.random)=>{const u=R(),k=R(),t=R(),s=R();if(window.__fun)return{sd:s,...window.__fun};return{k:SURPRISES&&u<.6?Math.floor(k*3):-1,at:a+(b-a)*t,sd:s}};
window.FUN={look,put,mon,cloud,chicken,dizzy,old,snd,pick,FACE,OLD,THROW,HIT,OUT,setOut:f=>dst=f,warm:()=>{try{window.rotImg&&rotImg(OLD,null,45,0,1,24,1)}catch(e){}}};
})();
