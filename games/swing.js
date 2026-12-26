/* mini-game "swing": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {FX,STG,rnd,PLAYERS,pinfo,SFX,sec,state,SKF,mhead,FEET,gear}=__K;
window.__GP['swing']=function(c){
    // world units: the jungle is LEN wide and 600 high; trees hang anchor points from the canopy
    let padN=0;const A=c.arena,SUN=!!c.sun,LEN=SUN?5800:4200,LIMIT=SUN?90:70,WH=600,WATER=560,G=1000,REACH=360,PUMP=260,VMAX=760;
    A.style.background='#bfe9d0';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,S=1,VW=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);S=H/WH;VW=W/S};fit();
    // fewer ropes (user); every few ropes there is a wide gap with a bounce pad low over the river that you must jump on to go on
    const anchors=[],pads=[];{let ax=230,n=0;while(ax<LEN-200){anchors.push({x:ax,y:rnd(55,140)});n++;
     if(n>=3&&Math.random()<.45&&ax<LEN-900){const gap=rnd(560,680);pads.push({x0:ax+gap*.58-75,x1:ax+gap*.58+75,y:rnd(440,480),boing:0});ax+=gap;n=0}else ax+=rnd(260,350)}}
    // walls rising from the river: you can only get past by going over the top; hitting the side stops you
    const walls=[]; // stone walls removed for now (user will redesign obstacles); the wall code stays ready
    const START={x0:0,x1:130,y:330},END={x0:LEN-150,x1:LEN,y:300};
    // sun version (user): three height bands; every few seconds one band flashes a warning for 1.5s, then fire from the finish line fills it right to left
    const BANDS=[[0,200],[200,380],[380,WATER]],WARN=1.5,FIRE=1.4,JH=60,JL=240,JV=1300;let hz=null,nextHz=6,lastBand=-1;
    // sun chaser (user): a big black angry monkey with red eyes starts 2s into the game, swings rope to rope at a steady moderate pace; catching you disqualifies
    const CH={x:-60,y:330,on:false,rope:null,a:0},CSP=145,CL=240;
    const chPath=cx=>{let yA=null,qa=null,yB=null,qb=null;const reach=CL*.8;
     for(const q of anchors){const dx=cx-q.x;if(Math.abs(dx)<reach){const yy=q.y+Math.sqrt(CL*CL-dx*dx);if(qa===null){qa=q;yA=yy}else{qb=q;yB=yy;break}}}
     if(qa&&qb){const u=(cx-(qb.x-reach))/((qa.x+reach)-(qb.x-reach));return{y:yA+(yB-yA)*Math.max(0,Math.min(1,u)),q:u<.5?qa:qb}}
     if(qa)return{y:yA,q:qa};
     // in the air between ropes: arc from the last rope's end to the next rope's start
     let pv=null,nx=null;for(const q of anchors){if(q.x+reach<=cx)pv=q;else if(q.x-reach>cx){nx=q;break}}
     const x0=pv?pv.x+reach:START.x1-40,y0=pv?pv.y+Math.sqrt(CL*CL-reach*reach):START.y-30,x1=nx?nx.x-reach:END.x0,y1=nx?nx.y+Math.sqrt(CL*CL-reach*reach):END.y-30;
     const u=Math.max(0,Math.min(1,(cx-x0)/Math.max(1,x1-x0)));return{y:y0+(y1-y0)*u-4*Math.min(140,(x1-x0)*.3)*u*(1-u),q:null}};
    const RIVS=[1,2,3].map(i=>{const b=(c.bots||[])[i]||{fin:false,d:40};const col=(c.cols||[])[i]||'#888';return b.fin?{fin:true,time:b.time,col,nm:PLAYERS[i].name,eq:pinfo(i).eq}:{fin:false,stopX:80+(LEN-80)*b.d/100,time:Math.max(3,(LEN*b.d/100)/rnd(130,190)),col,nm:PLAYERS[i].name,eq:pinfo(i).eq}});
    const chase=dt=>{if(!SUN||t<2)return;if(!CH.on){CH.on=true;SFX.screech(.6);SFX.monkey()}
     const gap=p.x-CH.x;if(gap>=2000&&!ended&&window.unlockAch)unlockAch('swing_sun_far');if(gap>=3000&&!ended&&window.unlockAch)unlockAch('swing_sun_far3');const sp=gap>550?CSP*1.6:gap>300?CSP*1.2:CSP;CH.x=Math.min(END.x0-30,CH.x+sp*dt);const P=CH.x<20?{y:START.y-30+((CH.x+60)/80)*0,q:null}:chPath(CH.x);
     // homes in on the player's height when close behind
     const k=Math.max(0,Math.min(1,1-(p.x-CH.x)/260))*.9,ty=P.y+((p.y-20)-P.y)*k;CH.y+=(ty-CH.y)*Math.min(1,dt*10);CH.rope=k<.5?P.q:null;
     if(Math.hypot(CH.x-p.x,CH.y-(p.y-20))<42||CH.x>p.x+20){finish(false,'הקוף השחור תפס אותך!')}};
    const p={x:80-(c.room&&c.room.seat?(c.room.seat(0)&3)*20:0),y:START.y,vx:0,vy:0,on:'start',rope:null,a:0};let intro=0,camX=0,t=0,ended=false,hold=false,last=performance.now(),best=0,splash=null,fx=[];
    const leaves=Array.from({length:60},(_,i)=>({x:i*LEN/60+rnd(-20,20),y:rnd(0,50),r:rnd(30,55),c:['#2f8a46','#3fa457','#27753c'][i%3]}));
    const trunks=Array.from({length:18},(_,i)=>({x:i*LEN/18+rnd(0,80),w:rnd(22,36)}));
    const grab=()=>{let b=null,bd=REACH;for(const q of anchors){const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd&&q.y<p.y-20){bd=d;b=q}}
     if(!b)return;p.rope={q:b,L:Math.max(50,bd)};p.on=null;SFX.whoosh();{const [fx,fy]=[(b.x-camX)*S,b.y*S];FY.ring(fx,fy,{r:18,c:'#fff',lw:4,d:.3});FY.burst(fx,fy,{n:6,c:['#6fcf5a','#3f9a3a'],sp:90,g:300,k:'rect',s:3})}};
    const press=()=>{if(ended||hold||intro<IN)return;hold=true;if(p.on==='start'||p.on==='wall'){p.vx=p.on==='start'?330:220;p.vy=-260;p.on=null;SFX.jump()}grab()};
    const release=()=>{hold=false;if(p.rope){p.rope=null}};
    cv.onpointerdown=e=>{e.preventDefault();press()};cv.onpointerup=cv.onpointercancel=()=>release();
    const kd=e=>{if(!c.alive()){off();return}if(e.code==='Space'){e.preventDefault();if(!e.repeat)press()}};
    const ku=e=>{if(e.code==='Space')release()};const off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
    addEventListener('keydown',kd);addEventListener('keyup',ku);
    const fxP=(wx,wy)=>[(wx-camX)*S,wy*S];
    const finish=(fin,why)=>{ended=true;const d=Math.round(Math.min(100,best/LEN*100));c.stop();
     {const [fx,fy]=fxP(p.x,p.y-30);if(fin){FY.confetti(fx,fy,{n:34});FY.stars(fx,fy,{n:8})}else if(p.y>=WATER){FY.burst(fx,WATER*S,{n:22,c:['#e6f6ff','#bfe6ff','#ffffff'],sp:260,dir:-Math.PI/2,spread:1.4,g:700,s:4});FY.ring(fx,WATER*S,{r:50,c:'#e6f6ff'});FY.shake(.4)}
      else if(why&&why.includes('אש')){FY.flash('#ff7a1f',.6);FY.burst(fx,fy,{n:20,c:['#ffd23f','#ff7a1f','#ff3b1f'],sp:220});FY.smoke(fx,fy,{n:8,c:'rgba(60,40,40,.5)'});FY.shake(.6)}else{FY.flash('#ff2020',.4);FY.shake(.7);FY.stars(fx,fy,{n:6,c:['#ffd23f','#fff']})}}
     if(fin&&padN>=3&&window.unlockAch)setTimeout(()=>unlockAch(SUN?'swing_sun_pads3':'swing_pads3'),900);
     if(fin){c.info(`הגעת לעץ! ${sec(t)}`);SFX.monkey()}else{c.info(`${why||'נפלת לנהר!'} פסילה · ${d}% מהדרך`);SFX.boom();if(why)SFX.screech(.5)}
     myRes=fin?{fin:true,time:t,d:100}:{fin:false,d,dq:true};myFin=fin?1:2;endAt=t};
    let myRes=null,myFin=0,endAt=-1,closing=false,wasE=false;
    /* rivals: 'f' reached the tree, 'o' out (fell / caught / left), else still playing. Real players by their own phone (e:1/e:2), bots by their drawn time */
    const WT={on:0,i:-1,out:0,x:0,
     /* where rival r is drawn now */pos(r){const R=RIVS[r],g=c.room&&r<c.room.n?gR(r+1):null;if(g&&g.age<4000)return g;const u=Math.min(1,Math.max(0,t-wD())/R.time);return{x:80+((R.fin?END.x0+20:R.stopX)-80)*u}},
     list:()=>[0,1,2].filter(r=>!RIVS[r].st),
     next(){const L=WT.list();if(L.length){WT.i=L[(L.indexOf(WT.i)+1)%L.length];WT.out=0}},
     tick(dt){if(!WT.on){if(!ended||endAt<0||t-endAt<=1.6||!WT.list().length)return;WT.on=1;hz=null;WT.next()}
      if(RIVS[WT.i].st&&(WT.out+=dt)>1)WT.next();/* a second to see the finish or the fall */
      const g=WT.pos(WT.i);WT.x=g.x;CH.on=SUN&&g.bx!=null;if(CH.on){CH.x=g.bx;CH.y=g.by;CH.rope=CH.x<20?null:chPath(CH.x).q}
      if(!closing)c.info(`👀 צופים ב${RIVS[WT.i].nm} · הקישו כדי להחליף`)}};
    A.addEventListener('pointerdown',()=>{if(WT.on)WT.next()});
    /* user 2026-12-25: a friend is drawn where they are now. The last state is played forward with the same physics as mine (rope, gravity, pads); what the friend did meanwhile is blended in when it arrives */
    let sQ=null;const LP={},live=j=>{const g=c.room.now(j);if(!g)return null;const o=LP[j]||(LP[j]={});if(o.f===last)return o.g;
     let X=g.x,Y=g.y,vx=g.vx||0,vy=g.vy||0,ex=Math.min(.5,g.ago);const Q=g.qx>=0?{x:g.qx,y:g.qy}:null;
     if(!g.w&&!g.e)for(;ex>0;ex-=.0125){const h=Math.min(.0125,ex);vy+=G*h;if(Q){const dx=X-Q.x,dy=Y-Q.y,l=Math.hypot(dx,dy)||1,tx=-dy/l,ty=dx/l,s2=vx*tx+vy*ty>=0?1:-1;if(dy>0){vx+=tx*s2*PUMP*h;vy+=ty*s2*PUMP*h}}
      const sp=Math.hypot(vx,vy);if(sp>VMAX){vx*=VMAX/sp;vy*=VMAX/sp}const y0=Y;X+=vx*h;Y+=vy*h;
      if(Q){const dx=X-Q.x,dy=Y-Q.y,l=Math.hypot(dx,dy)||1;if(l>g.L){const nx=dx/l,ny=dy/l,vr=vx*nx+vy*ny;X=Q.x+nx*g.L;Y=Q.y+ny*g.L;if(vr>0){vx-=vr*nx;vy-=vr*ny}}}
      for(const pd of pads)if(vy>0&&y0<=pd.y&&Y>=pd.y&&X>pd.x0-6&&X<pd.x1+6){Y=pd.y;vy=-Math.max(780,vy*1.05);vx=Math.max(vx,200)}
      if(Y<30){Y=30;if(vy<0)vy=0}if(X>=END.x0-8){X=END.x0-8;vx=vy=0;break}if(Y>=WATER){Y=WATER;vx=vy=0;break}}
     const n=last,dd=Math.min(.1,(n-(o.f||n))/1000);o.f=n;if(o.x==null||Math.hypot(X-o.x,Y-o.y)>220){o.x=X;o.y=Y}else{const k=1-Math.exp(-14*dd);o.x+=(g.w||g.e?0:vx*dd);o.y+=(g.w||g.e?0:vy*dd);o.x+=(X-o.x)*k;o.y+=(Y-o.y)*k}
     return o.g={...g,x:o.x,y:o.y}};
    const wD=()=>c.room&&WT.on?2:0,gR=j=>{const w=wD();return w>.13?c.room.view(j,w):live(j)};
    const rstat=()=>{let f=0,a=0;RIVS.forEach((R,r)=>{if(!R.st){const real=!!c.room&&r<c.room.n,GW=real?gR(r+1):null;
      if(GW&&GW.age<4000){R.sn=1;if(GW.e===1)R.st='f';else if(GW.e===2)R.st='o'}else if(real&&R.sn){if(!GW||GW.age>9000)R.st='o'}else if(t-wD()>=R.time)R.st=R.fin?'f':'o'}
      if(R.st==='f')f++;else if(!R.st)a++});return{f,a}};

    const step=dt=>{if(p.on||ended)return;
     p.vy+=G*dt;
     if(p.rope){const q=p.rope.q,dx=p.x-q.x,dy=p.y-q.y,L=Math.hypot(dx,dy)||1,nx=dx/L,ny=dy/L;
      // pump: while holding, push along the swing direction when below the anchor
      const tx=-ny,ty=nx,vt=p.vx*tx+p.vy*ty,sgn=vt>=0?1:-1;if(dy>0){p.vx+=tx*sgn*PUMP*dt;p.vy+=ty*sgn*PUMP*dt}}
     const sp=Math.hypot(p.vx,p.vy);if(sp>VMAX){p.vx*=VMAX/sp;p.vy*=VMAX/sp}
     const px0=p.x,py0=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
     if(p.rope){const q=p.rope.q,dx=p.x-q.x,dy=p.y-q.y,L=Math.hypot(dx,dy)||1;if(L>p.rope.L){const nx=dx/L,ny=dy/L;p.x=q.x+nx*p.rope.L;p.y=q.y+ny*p.rope.L;const vr=p.vx*nx+p.vy*ny;if(vr>0){p.vx-=vr*nx;p.vy-=vr*ny}}}
     // bounce pads: landing on one throws the monkey high and forward
     for(const pd of pads)if(p.vy>0&&py0<=pd.y&&p.y>=pd.y&&p.x>pd.x0-6&&p.x<pd.x1+6){p.y=pd.y;p.rope=null;p.vy=-Math.max(780,p.vy*1.05);p.vx=Math.max(p.vx,200);pd.boing=.3;padN++;if(padN===5&&window.unlockAch)unlockAch(SUN?'swing_sun_pads5':'swing_pads5');{const [fx,fy]=fxP(p.x,pd.y);FY.ring(fx,fy,{r:56,c:'#22e06b'});FY.burst(fx,fy,{n:14,c:['#22e06b','#b9ffd0','#fff'],sp:240,dir:-Math.PI/2,spread:1.5});FY.text(fx,fy-40,'בוינג!',{c:'#b9ffd0',sz:24})}SFX.hop(1);SFX.hop(.5)}
     for(const w of walls)if(p.x>w.x0-6&&p.x<w.x1+6&&p.y>w.top){
      if(py0<=w.top+1){p.y=w.top;p.vy=0;p.vx=0;p.rope=null;p.on='wall';SFX.click()}
      else{const left=px0<(w.x0+w.x1)/2;p.x=left?w.x0-6:w.x1+6;if(left?p.vx>0:p.vx<0){p.vx=-p.vx*.2;SFX.click()}}}
     if(p.y<30){p.y=30;if(p.vy<0)p.vy=0}if(p.x<20){p.x=20;p.vx=Math.abs(p.vx)}
     // land on the finish tree
     // reaching the finish tree at any height counts: the monkey grabs the trunk
     if(p.x>=END.x0-8){p.x=END.x0-8;p.vx=p.vy=0;p.on='end';p.rope=null;finish(true);return} /* user 2026-12-10: reaching the trunk low used to be overridden by the river check in the same step */
     if(p.y>=WATER){splash={x:p.x,t:0};finish(false);return}
     if(hz&&hz.ph==='fire'&&p.on!=='end'){const my=p.y-20;if(my>=hz.y0-8&&my<hz.y1+8&&p.x>=hz.front-6&&p.x<=hz.front+JL){burnt=1;finish(false,'נשרפת באש!')}}};
    let burnt=0;
    const hazard=dt=>{if(!SUN)return;
     if(!hz){if(p.on==='start')return;nextHz-=dt;if(nextHz<=0){let b;do b=Math.floor(Math.random()*3);while(b===lastBand);lastBand=b;const cy=(BANDS[b][0]+BANDS[b][1])/2;hz={b,y0:cy-JH/2,y1:cy+JH/2,ph:'warn',t:0};SFX.click();SFX.click()}return}
     hz.t+=dt;
     if(hz.ph==='warn'){if(Math.floor(hz.t*4)!==Math.floor((hz.t-dt)*4))SFX.click();if(hz.t>=WARN){hz.ph='fire';hz.t=0;hz.front=camX+VW+40;SFX.whoosh();SFX.boom()}}
     else{hz.front-=JV*dt;if(hz.front+JL<camX-40){hz=null;nextHz=rnd(4,7)}}};
    // intro (user's idea): show the finish, race back along the course to the monkey, then 3-2-1
    const IN=5;let lastN=0;camX=LEN-VW;
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); short texts stay on the 2D canvas ---------- */
    /* far picture (user 2026-12-24): the sky shader + the misty row + the light rays, drawn ONE time into a wide picture that slides with the camera. uR: width in screens, screen shape, sun x */
    const FAR=.18,gFarP=()=>{const v=q=>'vec4('+q.map(n=>(+n).toFixed(4)).join(',')+')',C=SUN?[[.95,.52,.30,.9],[1,.86,.60,.75],1,[1.02,.96,.92]]:[[.24,.62,.94,.9],[.80,.95,.90,.7],0,[1,1,1]];
     return GFX.SKY.replace('void main(){vec2 p=vT;',`float ray(vec2 P,float i){float r=.45+i*.12,x=uR.y*(uR.z-.06-i*.17);P-=vec2(x,.5);P=vec2(P.x*cos(r)+P.y*sin(r),P.y*cos(r)-P.x*sin(r))/vec2(uR.y*.16,1.2667);float v=P.y+.5,T=1.;if(v<0.||v>1.)return 0.;for(int k=0;k<8;k++){float w=mix(4.+float(k),30.-2.*float(k),v)/64.;T*=1.-.16*smoothstep(w+.012,w-.012,abs(P.x));}return (1.-T)*(1.-v);}
void main(){vec2 p=vec2(vT.x*uR.x,vT.y);`).replace('uR.z/uR.w','uR.y').replace('uTm*.012','0.').replace('vec2 s=uC.xy;','vec2 s=vec2(uR.z,.13);').replace('uC.w','0.').replaceAll('uC.z',C[2]+'.').replaceAll('uA',v(C[0])).replaceAll('uB',v(C[1]))
      .replace('o=vec4(min(c,.985),1.);',`vec4 t=texture(uT,vT);c=min(c,.985)*(1.-t.a)+t.rgb*${v([...C[3],1])}.rgb;vec2 q=vec2(p.x*uR.y,p.y);${RAYS?`for(int i=0;i<3;i++)c+=${SUN?'vec3(1.,.784,.565)':'vec3(1.,.965,.816)'}*.17*ray(q,float(i));`:''}o=vec4(min(c,1.),1.);`)},RAYS=1;
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{far:gFarP(),sea:GFX.SEA},amb:SUN?[.52,.46,.42]:[.5,.5,.5]});
    const bake=(k,w,h,px,py,fn,z=1)=>SG.pic(k,w,h,px,py,Math.max(.5,S*SG.D*1.1*z),fn),GP=window.GFX&&GFX.P;
    const LC=SUN?[['#5a4a1c','#8f7a26','#c9a93a'],['#6a3f1a','#a8622a','#d98f3f'],['#4a5a22','#7a8a34','#a9b84a']]:[['#1c6a38','#2f9a48','#63c85a'],['#185a3a','#28884c','#4fb864'],['#2a7a34','#45a844','#86d65e']],TC=SUN?['#4a2a18','#8a5230','#b97a4a']:['#3f2a18','#6f4c2c','#9a7046'];
    /* two far rows that repeat: misty hills with trees, then darker jungle */
    const gFar=k=>{const w=1400,h=600,z=Math.min(1.4,Math.max(.7,S*SG.D*.8)),cc=GFX.cvs(w*z,h*z),b=cc.getContext('2d'),q=GFX.seeded(71+k*13);b.scale(z,z);const F=SUN?[['#e8b48a','#f2cfa0'],['#b98a5c','#d8ae72']]:[['#a8dcc0','#cdeed6'],['#6fbf92','#9adbae']];
     const wrap=fn=>{for(const d of[-w,0,w]){b.save();b.translate(d,0);fn();b.restore()}};
     if(!k){GP.hills(b,0,w,350,70,2,0,F[0][0],F[0][1],1);for(let i=0;i<16;i++){const X=q()*w,H1=120+q()*130,sd=1+(q()*1e5|0);wrap(()=>{const r=GFX.seeded(sd);b.globalAlpha=.75;GP.tree(b,X,430,H1,SUN?['#cf9a6a','#dcae7c','#ecc898']:['#8ccfaa','#a2dcb8','#c0ecc8'],['#b0936a','#c0a57c','#d0b890'],r)})}b.globalAlpha=1;GP.hills(b,0,w,470,40,3,2,F[0][0],F[0][1],1)}
     else{for(let i=0;i<13;i++){const X=(i+.3+q()*.4)*w/13,W1=16+q()*18,sd=1+(q()*1e5|0);wrap(()=>{const r=GFX.seeded(sd);b.globalAlpha=.9;GP.trunk(b,X,-10,600,W1,SUN?['#a87c54','#b98d62','#cda27a']:['#5c9a7c','#6cae8c','#84c4a0'],r);for(let j=0;j<3;j++)GP.vine(b,X-30+r()*60,20,60+r()*150,SUN?['#a08a4a','#b09a54','#c0aa60']:['#4f9a70','#5cb07e','#74c48e'],r)})}b.globalAlpha=1;
      for(let i=0;i<20;i++){const X=q()*w,sd=1+(q()*1e5|0),R0=40+q()*36;wrap(()=>GP.crown(b,X,q()*24,R0,SUN?['#a8783e','#bd8c48','#d4a55c']:['#4f9f72','#62b482','#82cc98'],GFX.seeded(sd)))}
      for(let i=0;i<26;i++){const X=q()*w,sd=1+(q()*1e5|0),R0=26+q()*30;wrap(()=>GP.crown(b,X,566,R0,SUN?['#9a7038','#b08444','#c89c58']:['#48986a','#5aac7a','#78c492'],GFX.seeded(sd)))}}
     return cc};
    const gRep=(t,sc,al,lit,col)=>{const w=1400,o=((sc%w)+w)%w;for(let X=-o;X<VW;X+=w)SG.picture(t,X,0,w,600,lit,al,col)};
    let gPt=0;const gTr=[];
    const gRope=(x0,y0,x1,y1,w)=>{const Q=SG;Q.line(x0,y0,x1,y1,w+2.4,0x3a2410,.9);Q.line(x0,y0,x1,y1,w,0xc99a5a,1);const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,n=Math.min(44,L/9|0);for(let i=1;i<n;i++){const u=i*L/n;Q.line(x0+ux*u-uy*w*.42,y0+uy*u+ux*w*.42,x0+ux*(u+3.4)+uy*w*.42,y0+uy*(u+3.4)-ux*w*.42,1.1,0x7a5226,.9)}Q.line(x0-uy*-w*.22,y0-ux*w*.22,x1-uy*-w*.22,y1-ux*w*.22,w*.2,0xfff0c8,.45)};
    /* arms and hands on the rope: one picture for each fur (user 2026-12-24). 0,0 = feet, the rope goes up along x=0 */
    const FS=new WeakMap(),gSkin=(im,fur)=>{if(!im||!im.width)return 0xe8b98a;let c=FS.get(im);if(c==null){const a=GFX.cvs(12,4),b=a.getContext('2d'),W=im.width,H=im.height;b.drawImage(im,W*.28,H*.92,W*.5,H*.05,0,0,12,4);const d=b.getImageData(0,0,12,4).data,L=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>200)L.push([d[i]*.3+d[i+1]*.6+d[i+2]*.1,d[i]<<16|d[i+1]<<8|d[i+2]]);L.sort((x,y)=>x[0]-y[0]);c=L.length?L[L.length*.88|0][1]:fur;FS.set(im,c)}return c};
    const gArms=(b,fur,sk)=>{const sh=(c,k,w=0)=>'rgb('+[16,8,0].map(n=>{const v=((c>>n)&255)*k;return Math.round(Math.min(255,v+(255-v)*w))}).join()+')',ink=sh(fur,.28);b.lineCap=b.lineJoin='round';
     const hand=(s,y,k)=>{b.save();b.translate(s*1.5,y);b.rotate(-s*.16);b.fillStyle=ink;b.beginPath();b.roundRect(-14.6,-11.6,29.2,23.2,10);b.fill();const g=b.createLinearGradient(0,-10,0,10);g.addColorStop(0,sh(sk,k,.25));g.addColorStop(1,sh(sk,k*.82));b.fillStyle=g;b.beginPath();b.roundRect(-11.6,-8.6,23.2,17.2,7.6);b.fill();
      b.strokeStyle=sh(sk,.5*k);b.lineWidth=1.7;for(const X of[-5.4,0,5.4]){b.beginPath();b.moveTo(X,-7);b.quadraticCurveTo(X+s*1.2,0,X,6.4);b.stroke()}b.restore()};
     for(const s of[-1,1]){const k=s<0?.84:1,P=s<0?[[-13,-72],[-52,-108],[-54,-122],[-7,-165]]:[[13,-72],[42,-118],[44,-138],[6,-192]],at=t=>{const u=1-t;return[0,1].map(i=>u*u*u*P[0][i]+3*u*u*t*P[1][i]+3*u*t*t*P[2][i]+t*t*t*P[3][i])},rad=t=>10.4-3.9*t+1.2*Math.sin(t*6.28)*(1-t);
      const tube=(d,c,ox=0)=>{b.fillStyle=c;for(let i=0;i<=36;i++){const t=i/36,[X,Y]=at(t);b.beginPath();b.arc(X+ox*s,Y,rad(t)+d,0,7);b.fill()}};
      const tuft=(c,w,L)=>{b.strokeStyle=c;b.lineWidth=w;for(let i=2;i<30;i+=3){const t=i/36,[X,Y]=at(t),[X2,Y2]=at(t-.05),l=Math.hypot(X2-X,Y2-Y)||1,dx=(X2-X)/l,dy=(Y2-Y)/l,n=s*(rad(t)-1.5);const nx=-dy*-1,ny=dx*-1,q=(nx*s>0?1:-1)*Math.abs(n);b.beginPath();b.moveTo(X+nx*q,Y+ny*q);b.lineTo(X+nx*(q+Math.sign(q)*L)+dx*L*1.5,Y+ny*(q+Math.sign(q)*L)+dy*L*1.5);b.stroke()}};
      tuft(ink,6,3.2);tube(2.8,ink);tuft(sh(fur,k*.9),2.8,2.6);tube(0,sh(fur,k*.72));b.save();b.beginPath();for(let i=0;i<=36;i++){const[X,Y]=at(i/36);b.moveTo(X+30,Y);b.arc(X,Y,rad(i/36),0,7)}b.clip();tube(-2.4,sh(fur,k),1.6);tube(-6,sh(fur,k,.2),3);b.restore();hand(s,s<0?-168:-195,k)}};
    /* a monkey on a rope (both hands above the head) or in the air */
    const gMonk=(o,q)=>{const Q=SG,K=o.K;if(q){const ay=o.y-34,dx=q.x-o.x,dy=q.y-ay,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,rot=Math.max(-1.15,Math.min(1.15,Math.atan2(ux,-uy))),fx=o.x-ux*4,fy=o.y-0,gr=Math.min(L+30,178*K),hx=fx+ux*gr,hy=fy+uy*gr;
      if(L+34>gr)gRope(q.x,q.y,hx-ux*16,hy-uy*16,3.6);const im=GFX.im(o.eq,o.yaw,24),fur=GFX.fur(im),sk=gSkin(im,fur);Q.put(bake('arm'+fur+'_'+sk+'_'+K,128,240,64,216,b=>gArms(b,fur,sk),K*1.25),fx,fy,K,K*Math.min(1,gr/(178*K)),rot,o.a,.4);
      GFX.mon(Q,{...o,x:fx,y:fy,rot,w:24,air:1})}else GFX.mon(Q,{...o,air:o.w?1:0})};
    const gDraw=dt0=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();Q.ui();
     {const WA=VW+(LEN-VW)*FAR+4,t=Q.once('far',S.toFixed(3)+'|'+VW.toFixed(0),()=>{const f=gFar(0),z=Math.min(f.height/600,4000/WA),cc=GFX.cvs(WA*z,600*z),b=cc.getContext('2d');for(let X=0;X<WA;X+=1400)b.drawImage(f,X*z,0,1400*z,600*z);return cc},[WA/VW,VW/600,.92,0]);
      Q.world(S,-camX*FAR*S,0);Q.quad({u:0,v:1,U:1,V:0},0,0,WA,0,WA,600,0,600,0xffffff,1,0,0,0,null,t);Q.world(S,0,0)}
     gRep(Q.big('f1',S.toFixed(2),()=>gFar(1)),camX*.45,1,0,SUN?0xfff3e7:0xffffff);
     Q.world(S,-camX*S,0);const X0=camX-140,X1=camX+VW+140,vis=a=>a>X0&&a<X1;
     trunks.forEach((tr,i)=>{if(!vis(tr.x))return;const v=i%3;Q.put(bake('tk'+v,96,590,48,10,b=>{const q=GFX.seeded(v*31+5);GP.trunk(b,0,-4,560,30+v*5,TC,q);for(let k=0;k<4;k++){const y=70+q()*380,s=q()<.5?-1:1;GP.crown(b,s*(16+v*2),y,9+q()*6,LC[v],q,5)}GP.vine(b,-14,30,150+q()*160,[LC[v][0],LC[v][1],LC[v][2]],q)}),tr.x+tr.w/2,10,1,1,0,1,.9)});
     /* start and finish trees */
     [START,END].forEach((pl,i)=>{const w=pl.x1-pl.x0;if(pl.x1<X0||pl.x0>X1)return;Q.put(bake('pl'+i,w+60,300,30,40,b=>{const q=GFX.seeded(17+i);b.fillStyle=GP.gr(b,0,0,w,0,TC[2],TC[1],TC[0]);b.beginPath();b.moveTo(4,0);b.lineTo(w-4,0);b.quadraticCurveTo(w-10,120,w+8,262);b.lineTo(-8,262);b.quadraticCurveTo(10,120,4,0);b.fill();b.strokeStyle=TC[0];b.lineWidth=2.4;for(let k=0;k<16;k++){const X=12+q()*(w-24),Y=14+q()*200;b.beginPath();b.moveTo(X,Y);b.quadraticCurveTo(X+(q()-.5)*8,Y+16,X+(q()-.5)*5,Y+22+q()*20);b.stroke()}b.fillStyle='#2a1a0e';b.beginPath();b.ellipse(w*.55,96,13,18,0,0,7);b.fill();b.strokeStyle=TC[2];b.lineWidth=4;b.stroke();
      b.fillStyle=GP.gr(b,0,-10,0,16,LC[0][2],LC[0][1],LC[0][0]);b.beginPath();b.roundRect(-10,-9,w+20,20,10);b.fill();GP.grass(b,-8,w+8,-4,LC[0],q,1.1);for(let k=0;k<5;k++)GP.flower(b,8+q()*(w-16),-12-q()*4,4.4,['#ff7ab0','#fff','#ffb03a'][k%3]);for(let k=0;k<5;k++)GP.vine(b,-4+q()*(w+8),8,24+q()*50,LC[2],q)}),pl.x0,pl.y,1,1,0,1,.9)});
     {const fx=END.x0+70,fy=END.y-8;if(vis(fx)){Q.line(fx,fy,fx,fy-86,4.4,0x3a2410,1);Q.line(fx-.6,fy,fx-.6,fy-86,2.6,0xf4f0e0,1);Q.spr('disc',fx,fy-88,9,9,0,0xffd23f,1);for(let a=0;a<4;a++)for(let k=0;k<6;k++){const wv=u=>Math.sin(TT*5-u*.9)*u*.55,x0=fx+k*9,y0=fy-84+a*9;Q.quad(Q.C.px,x0,y0+wv(k),x0+9,y0+wv(k+1),x0+9,y0+9+wv(k+1),x0,y0+9+wv(k),(a+k)%2?0x1d2340:0xffffff,1)}Q.spr('glow',fx+20,fy-60,190,190,0,0xffe08a,.22+.08*Math.sin(TT*3),1)}}
     /* branches with the rope rings */
     for(const q of anchors){if(!vis(q.x))continue;const v=Math.round(q.y/9),h=v*9;Q.put(bake('br'+v,96,h+24,58,6,b=>{b.lineCap='round';for(const[w,c2,o]of[[13,TC[0],0],[9,TC[1],0],[3,TC[2],-2.4]]){b.strokeStyle=c2;b.lineWidth=w;b.beginPath();b.moveTo(-46,-4+o);b.quadraticCurveTo(-12+o,h-40,o*.5,h-8);b.stroke()}GP.crown(b,-24,h*.35,12,LC[2],GFX.seeded(v),5)}),q.x,0,1,q.y/h,0,1,.9);
      const d=Math.hypot(q.x-p.x,q.y-p.y),near=!ended&&!p.rope&&d<REACH&&q.y<p.y-20;if(near){const u=(TT*1.4+q.x)%1;Q.spr('glow',q.x,q.y,70,70,0,0xffd23f,.7,1);Q.spr('thin',q.x,q.y,20+u*34,20+u*34,0,0xffe27a,1-u,1);Q.light(q.x,q.y,70,0xffd23f,.3)}Q.spr('disc',q.x,q.y,21,21,0,0x3a2410,1);Q.spr('disc',q.x,q.y,16.5,16.5,0,near?0xffd23f:0xd9b06a,1);Q.spr('disc',q.x-1,q.y-1.4,12,12,0,near?0xfff3b0:0xf0d49a,.55);Q.spr('disc',q.x,q.y,8.6,8.6,0,0x3a2410,1)}
     /* bounce pads: a trampoline of leaves on bamboo legs */
     for(const pd of pads){if(pd.x1<X0||pd.x0>X1)continue;pd.boing=Math.max(0,pd.boing-dt0);const k=pd.boing/.3,dp=k>0?Math.sin(k*9)*9*k:0,cx=(pd.x0+pd.x1)/2,w=pd.x1-pd.x0;Q.spr('glow',cx,pd.y,w*1.7,90,0,0x4aff8a,.34+.1*Math.sin(TT*4)+k*.5,1);Q.light(cx,pd.y,120,0x4aff8a,.25+k*.5);
      Q.put(bake('leg',w+20,150,w/2+10,0,b=>{for(const s of[-1,1]){const X=s*w*.36;b.fillStyle=GP.gr(b,X-6,0,X+6,0,'#c9d06a','#8a9a3a','#55662a');b.fillRect(X-6,18,12,130);b.fillStyle='#4a5a22';for(let y=40;y<148;y+=26)b.fillRect(X-7,y,14,3)}b.fillStyle=GP.gr(b,0,24,0,36,'#b98a52','#6f4c2c');b.beginPath();b.roundRect(-w/2,24,w,11,5);b.fill();b.strokeStyle='#3a2410';b.lineWidth=1.6;b.stroke()}),cx,pd.y,1,1,0,1,.9);
      for(let i=0;i<4;i++){const zx=pd.x0+w*(i+.5)/4,h=22-dp;for(let z=0;z<5;z++)Q.line(zx+(z%2?-7:7),pd.y+4+dp+z*h/5,zx+(z%2?7:-7),pd.y+4+dp+(z+1)*h/5,3,z%2?0xd8dfec:0x8a94a8,1)}
      Q.put(bake('pad',w+16,26,w/2+8,11,b=>{b.fillStyle=GP.gr(b,0,-8,0,9,'#8dffb0','#22d36b','#0f8a44');b.strokeStyle='#0a4a26';b.lineWidth=2;b.beginPath();b.roundRect(-w/2,-8,w,16,8);b.fill();b.stroke();b.fillStyle='#ffffffa0';b.beginPath();b.roundRect(-w/2+8,-5.6,w-16,3,1.5);b.fill();b.fillStyle='#0f8a4488';for(let X=-w/2+18;X<w/2-10;X+=26){b.beginPath();b.moveTo(X,5);b.lineTo(X+8,-3);b.lineTo(X+16,5);b.lineTo(X+11,5);b.lineTo(X+8,2);b.lineTo(X+5,5);b.fill()}}),cx,pd.y+dp,1+k*.05,1)}
     Q.parts(1);
     /* the canopy above, moving a little in the wind */
     leaves.forEach((l,i)=>{if(!vis(l.x))return;const v=i%3;Q.put(bake('lf'+v,150,130,75,62,b=>{const q=GFX.seeded(v*7+3);GP.crown(b,0,0,56,LC[v],q,8)}),l.x,l.y-14,l.r/42,l.r/46,Math.sin(TT*.8+l.x)*.03,1,.85)});
     /* fire band */
     if(hz&&hz.ph==='fire'){const cy=(hz.y0+hz.y1)/2,hh=(hz.y1-hz.y0)/2,f=hz.front;for(let i=0;i<9;i++){const u=i/8;Q.light(f+u*JL,cy,150*(1-u*.5),0xff7a1f,.8*(1-u*.7));Q.spr('fire',f+u*JL,cy+Math.sin(TT*30+i*2)*4,hh*(3.1-u*1.4),hh*(2.3-u*1),TT*4+i,u<.2?0xfff0b0:u<.5?0xffa03a:0xff5a1a,.95*(1-u*.6),1)}Q.spr('glow',f+30,cy,360,220,0,0xff8a2a,.8,1);Q.spr('glow',f+10,cy,90,70,0,0xffffff,1,1);if(!CLF)for(let i=0;i<4;i++)Q.add({k:'fire',ramp:1,x:f+Math.random()*JL,y:cy+Q.rn(-hh,hh),vx:Q.rn(100,360),vy:Q.rn(-60,30),s:Q.rn(20,44),s1:8,d:Q.rn(.25,.5),a:.9,r:Math.random()*6})}
     /* rivals */
     for(let r=0;r<3;r++){const R=RIVS[r];let rx,ry,q=null,fell=false;const tt=Math.max(0,t-wD()),GW=c.room&&r<c.room.n?gR(r+1):null;
      if(GW&&GW.age<4000){rx=GW.x;ry=Math.min(WATER+50,GW.y);q=GW.qx>=0?{x:GW.qx,y:GW.qy}:null}else{if(R.fin){const k=Math.min(1,tt/R.time);rx=80+(END.x0+20-80)*k}else{rx=80+(R.stopX-80)*Math.min(1,tt/R.time);fell=tt>R.time}
      if(rx>=END.x0||(R.fin&&tt>=R.time)){rx=Math.min(rx,END.x0+20);ry=END.y}else if(rx<START.x1-40)ry=START.y;else{const P=chPath(rx);ry=P.y+40;q=P.q}if(fell){const ft=tt-R.time;if(ft>1.6)continue;ry=Math.min(WATER+80,ry+ft*ft*500);if(ry>WATER&&!R._sp){R._sp=1;gSplash(rx)}}}
      if(!vis(rx))continue;Q.spr('glow',rx,ry-30,110,120,0,GFX.hex(R.col),.32,1);gMonk({i:r+1,eq:R.eq,x:rx,y:ry,K:.37,yaw:60,w:q&&!fell?24:rx>=END.x0||ry===START.y?0:24,a:.86,rot:0},fell?null:q);Q.label(R.nm,rx,ry-(q&&!fell?84:72),14,R.col,3);{const[ax,ay]=FX.cv(cv,(rx-camX)*S*dpr,(ry-56)*S*dpr);EMP[r+1]={x:ax,y:ay,t:performance.now()}}}
     /* me */
     {const sp=Math.hypot(p.vx,p.vy),mv=!p.on&&!ended;if(mv){gTr.push([p.x,p.y-26]);if(gTr.length>16)gTr.shift()}else if(gTr.length)gTr.shift();for(let i=1;i<gTr.length;i++){const k=i/gTr.length;Q.line(gTr[i-1][0],gTr[i-1][1],gTr[i][0],gTr[i][1],20*k,0xffffff,k*k*.25*Math.min(1,sp/500),1)}
      if(p.y<WATER+70){Q.spr('glow',p.x,p.y-30,140,150,0,0xfff3c0,.32,1);Q.light(p.x,p.y-30,110,0xfff0c0,.16);if(p.on==='start'||p.on==='end')Q.spr('soft',p.x,p.y+1,54,10,0,0,.4);gMonk({i:0,eq:state.eq,x:p.x,y:p.y,K:.42,yaw:p.vx<-60?300:p.on==='start'?45:60,w:p.on?0:24,a:1,rot:p.rope||p.on?0:p.a*.8,dn:1,H:58},p.rope?p.rope.q:null)}
      {const[ax,ay]=FX.cv(cv,(p.x-camX)*S*dpr,(p.y-50)*S*dpr);EMP[0]={x:ax,y:ay,t:performance.now()}}if(mv&&sp>560&&!CLF&&Math.random()<dt*40)Q.add({k:'streak',x:p.x-p.vx*.05+Q.rn(-20,20),y:p.y-26-p.vy*.05+Q.rn(-26,26),vx:-p.vx*.2,vy:-p.vy*.2,s:60,ar:.05,r:Math.atan2(p.vy,p.vx),d:.25,c:0xffffff,a:.6,add:1})}
     /* the black angry monkey */
     if(CH.on&&vis(CH.x)){const Y=CH.y+30,k=.6+.4*Math.sin(TT*12);Q.spr('soft',CH.x,Y-46,170,180,0,0x14060a,.55);Q.light(CH.x,Y-60,150,0xff2020,.35+.2*k);gMonk({i:4,eq:{kind:'gorilla'},x:CH.x,y:Y,K:.62,yaw:60,w:24,a:1,lit:0,rot:Math.sin(TT*6)*.06},CH.rope);let r2=0;if(CH.rope){const dx=CH.rope.x-CH.x,dy=CH.rope.y-(Y-34);r2=Math.atan2(dx,-dy)}const hy=97*.62*.88,ox=CH.x+Math.sin(r2)*hy,oy=Y-Math.cos(r2)*hy;for(const e of[4,19]){const ex=ox+Math.cos(r2)*e*.62,ey=oy+Math.sin(r2)*e*.62;Q.spr('glow',ex,ey,34,34,0,0xff1a1a,.9*k+.1,1);Q.spr('disc',ex,ey,5.4,4.6,0,0xff2a1a,1);Q.spr('disc',ex,ey,2,2,0,0xfff0c0,1)}if(!CLF&&Math.random()<dt*18)Q.add({k:'puff',x:CH.x-20,y:Y-Q.rn(10,70),vx:-60,vy:-20,s:16,s1:34,d:.7,c:0x1a0a10,a:.5})}
     Q.parts();
     if(splash&&!splash._g){splash._g=1;gSplash(splash.x)}
     if(!CLF){gPt-=dt;if(gPt<0){gPt=.35;Q.add({k:'leaf',l:0,x:camX+Math.random()*VW,y:-10,vx:Q.rn(-30,10),vy:Q.rn(26,60),s:Q.rn(9,14),d:7,c:SUN?0xe8903a:[0x8fd04a,0xd8e070,0x5fb85a][Math.random()*3|0],a:.95,r:Math.random()*6,vr:Q.rn(-2.4,2.4)});Q.add({k:'glow',x:camX+Math.random()*VW,y:Q.rn(120,520),vx:Q.rn(-12,12),vy:Q.rn(-14,4),s:9,s1:6,d:3.4,c:0xfff2a0,a:.8,add:1,fade:1})}}
     Q.world(1,0,0);{const y=(WATER-14)*S;Q.area('sea',0,y,W,H-y,{uA:[camX%6283.18,0,S,.8],uB:SUN?[.95,.55,.36,1]:[.22,.66,.88,0],uC:SUN?[.42,.16,.30,0]:[.04,.26,.50,0]},1)}
     if(hz&&hz.ph==='fire')Q.grad(0,(hz.y0-60)*S,W,(hz.y1-hz.y0+120)*S,0xff5a1a,0xff5a1a,.10,1);
     Q.world(S,-camX*S,0);Q.texts()});
    const gSplash=X=>{const Q=SG;for(let k=0;k<26;k++){const a=-Math.PI/2+Q.rn(-.7,.7),v=Q.rn(160,460);Q.add({k:k%4?'disc':'streak',spark:k%4?0:1,x:X+Q.rn(-14,14),y:WATER,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:900,s:Q.rn(4,9),d:Q.rn(.6,1.1),c:k%3?0xd8f2ff:0xffffff,a:.95})}Q.puffs(X,WATER-6,8,0xf0faff,30,{lit:0,a:.6});for(let k=0;k<2;k++)Q.add({k:'ring',x:X,y:WATER+4,s:30,s1:170+k*60,ar:.2,d:.7+k*.2,dl:k*.12,c:0xffffff,a:.8,add:1})};
    const frame=now=>{if(!c.alive()){off();if(SG)SG.free();return}const dt=c.fdt((now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(intro<IN){intro+=dt+c.sk();if(intro>=IN)t=intro-IN;const k=Math.max(0,Math.min(1,(intro-.6)/1.4)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;camX=(LEN-VW)*(1-e);
      const n=Math.ceil(IN-intro);if(intro>2&&n!==lastN){lastN=n;SFX.click()}c.info(intro<2?'קו הסיום':'מתכוננים…');if(intro>=IN){SFX.hop(1)}}
     if(intro>=IN&&c.room){const r1=v=>Math.round(v*10)/10,qx=p.rope?p.rope.q.x:-1,ch=sQ!==qx;c.room.pos({x:r1(p.x),y:r1(p.y),vx:Math.round(p.vx),vy:Math.round(p.vy),w:p.on?1:0,L:p.rope?r1(p.rope.L):0,qx:p.rope?qx:-1,qy:p.rope?p.rope.q.y:0,e:myFin,...(CH.on&&!ended?{bx:Math.round(CH.x),by:Math.round(CH.y)}:{})},ch);sQ=qx}
     const CL=intro<IN?0:c.clk(dt);if(intro<IN){}else if(!ended){t+=dt+c.sk();hazard(dt);for(let k=0;k<3;k++)step(dt/3);if(!ended)chase(dt);if(!ended)c.left(LIMIT-CL);if(!ended&&CL>=LIMIT){ended=true;const d=Math.round(Math.min(100,best/LEN*100));c.stop();c.info(`הזמן נגמר · ${d}% מהדרך`);myRes={fin:false,d};myFin=2;endAt=t}best=Math.max(best,p.x);if(!ended)c.info(p.on==='start'?'לחצו והחזיקו כדי לקפוץ ולתפוס חבל':`${Math.round(Math.min(100,best/LEN*100))}% מהדרך · ${sec(t)}`)}
     if(intro>=IN&&!closing){if(ended&&wasE)t+=dt;wasE=ended;const st=rstat(),fc=st.f+(myFin===1?1:0),ac=st.a+(ended?0:1);
      if(fc>=3||ac===0||CL>=LIMIT+3){closing=true;if(!ended){ended=true;const d=Math.round(Math.min(100,best/LEN*100));c.stop();myRes={fin:false,d};myFin=2;endAt=t;c.info(`שלושה שחקנים הגיעו לעץ · ${d}% מהדרך`);SFX.boom()}
       c.after(t-endAt<1.5?1500:1100,()=>{off();c.done(myRes)})}
      else if(ended&&t-endAt>1.6&&!WT.on)c.info(`${myFin===1?'הגעת לעץ!':'יצאת מהמשחק'} · מחכים לשאר השחקנים · הגיעו לעץ: ${fc}/3`)}
     WT.tick(dt);
     p.a+=((p.rope?Math.atan2(p.x-p.rope.q.x,-(p.y-p.rope.q.y))*0:Math.max(-.6,Math.min(.6,p.vx/900)))-p.a)*Math.min(1,dt*8);
     if(c.tut&&!ended&&intro>=IN){/* tutorial (user 2026-12-11): good release moment = swinging forward and up past the anchor; next rope = reachable anchor ahead while flying */
      c._rt=p.rope?(c._rt||0)+dt:0;c._at=!p.rope&&!p.on?(c._at||0)+dt:0;const q=p.rope&&p.rope.q,fw=!!q&&c._rt>.7&&p.vx>40&&p.vy<0&&p.x-q.x>.45*p.rope.L;let nr=null;if(!p.rope&&!p.on&&c._at>.3&&p.vy>0){let bd=REACH;for(const a of anchors){const d=Math.hypot(a.x-p.x,a.y-p.y);if(d<bd&&a.y<p.y-20&&a.x>p.x+30){bd=d;nr=a}}}
      c.tut.ev('tick',{ready:true,ended,p,hold,fw,near:nr?[(nr.x-camX)*S,nr.y*S]:null,pad:!p.rope&&pads.some(pd=>pd.x0-p.x<240&&pd.x0-p.x>20)})}
     if(intro>=IN)camX+=(Math.max(0,Math.min(LEN-VW,WT.on?WT.x-VW*.5:p.x-VW*.4))-camX)*Math.min(1,dt*4);
     const X=v=>(v-camX)*S,Y=v=>v*S;
     const OLD=!(SG&&SG.ok&&gDraw(dt));if(!OLD)x.clearRect(0,0,W,H);else{
     const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd6ff');g.addColorStop(.7,'#d8f5e0');x.fillStyle=g;x.fillRect(0,0,W,H);
     {const sg=x.createRadialGradient(W*.85,H*.12,4,W*.85,H*.12,H*.5);sg.addColorStop(0,'rgba(255,252,220,.9)');sg.addColorStop(.2,'rgba(255,245,190,.45)');sg.addColorStop(1,'rgba(255,245,190,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
      x.save();x.globalAlpha=.10;x.fillStyle='#fffbe0';for(let k=0;k<5;k++){const a=1.95+k*.17+Math.sin(t*.3+k)*.02;x.beginPath();x.moveTo(W*.85,H*.12);x.lineTo(W*.85+Math.cos(a)*H*2,H*.12+Math.sin(a)*H*2);x.lineTo(W*.85+Math.cos(a+.06)*H*2,H*.12+Math.sin(a+.06)*H*2);x.fill()}x.restore()}
     x.fillStyle='#9fd8a8';x.beginPath();x.moveTo(0,H);for(let i=0;i<=20;i++){const wx=i*W/20;x.lineTo(wx,Y(420)+Math.sin((wx/S+camX*.4)/90)*30*S)}x.lineTo(W,H);x.fill();
     for(const tr of trunks){const sx=X(tr.x);if(sx<-60||sx>W+60)continue;x.fillStyle='#6b4a2a';x.fillRect(sx,Y(20),tr.w*S,Y(WATER)-Y(20));x.fillStyle='#8a6440';x.fillRect(sx+tr.w*S*.12,Y(20),tr.w*S*.14,Y(WATER)-Y(20));x.fillStyle='#5a3d22';x.fillRect(sx+tr.w*S*.6,Y(20),tr.w*S*.18,Y(WATER)-Y(20))}
     // platforms: start and finish trees
     for(const pl of[START,END]){x.fillStyle='#6b4a2a';x.fillRect(X(pl.x0),Y(pl.y),(pl.x1-pl.x0)*S,Y(WATER)-Y(pl.y));x.fillStyle='#4cc96b';x.beginPath();x.roundRect(X(pl.x0)-6*S,Y(pl.y)-8*S,(pl.x1-pl.x0+12)*S,16*S,8*S);x.fill()}
     {const fxx=X(END.x0+70),fy=Y(END.y)-8*S;x.strokeStyle='#fff';x.lineWidth=3*S;x.beginPath();x.moveTo(fxx,fy);x.lineTo(fxx,fy-70*S);x.stroke();for(let a=0;a<3;a++)for(let b=0;b<4;b++){x.fillStyle=(a+b)%2?'#1d2340':'#fff';x.fillRect(fxx+b*9*S,fy-70*S+a*8*S,9*S,8*S)}}
     for(const w of walls){const sx=X(w.x0);if(sx<-80||sx>W+80)continue;const ww=(w.x1-w.x0)*S;x.fillStyle='#8a7a66';x.fillRect(sx,Y(w.top),ww,Y(WATER)-Y(w.top));
      x.fillStyle='#6f6150';for(let yy=w.top+18;yy<WATER;yy+=22){x.fillRect(sx,Y(yy),ww,2*S);const o=((yy/22)|0)%2?ww*.5:ww*.25;x.fillRect(sx+o,Y(yy-20),2*S,20*S)}
      x.fillStyle='#4cc96b';x.beginPath();x.roundRect(sx-5*S,Y(w.top)-6*S,ww+10*S,12*S,6*S);x.fill()}
     for(const pd of pads){const sx=X(pd.x0),ww=(pd.x1-pd.x0)*S;if(sx<-120||sx>W+120)continue;pd.boing=Math.max(0,pd.boing-dt);const sq=pd.boing>0?6:0;
      x.fillStyle='#6b4a2a';x.fillRect(sx,Y(pd.y)+24*S,ww,8*S);x.fillRect(sx+ww*.2,Y(pd.y)+24*S,6*S,Y(WATER)-Y(pd.y));x.fillRect(sx+ww*.8-6*S,Y(pd.y)+24*S,6*S,Y(WATER)-Y(pd.y));
      x.strokeStyle='#1d2340';x.lineWidth=2.5*S;for(let k=0;k<4;k++){const zx=sx+ww*(k+.5)/4;x.beginPath();for(let z=0;z<=4;z++)x[z?'lineTo':'moveTo'](zx+(z%2?6:-6)*S,Y(pd.y)+(4+z*(5-sq/2))*S);x.stroke()}
      x.fillStyle='#22d36b';x.beginPath();x.roundRect(sx,Y(pd.y)-(4-sq)*S,ww,8*S,4*S);x.fill();x.fillStyle='#ffffff66';x.fillRect(sx+6*S,Y(pd.y)-(3-sq)*S,ww-12*S,2*S)}
     // river
     {const wg=x.createLinearGradient(0,Y(WATER),0,H);wg.addColorStop(0,'#4aa6e0');wg.addColorStop(1,'#1d5f9a');x.fillStyle=wg}x.fillRect(0,Y(WATER),W,H-Y(WATER));x.strokeStyle='#bfe6ff';x.lineWidth=2*S;for(let k=0;k<3;k++){x.beginPath();for(let wx=0;wx<=W;wx+=8)x[wx?'lineTo':'moveTo'](wx,Y(WATER+8+k*12)+Math.sin(wx/20+t*3+k)*3*S);x.stroke()}
     // anchors on branches
     for(const q of anchors){const sx=X(q.x);if(sx<-40||sx>W+40)continue;x.strokeStyle='#5a3d22';x.lineWidth=7*S;x.beginPath();x.moveTo(sx-40*S,Y(20));x.quadraticCurveTo(sx-10*S,Y(q.y-30),sx,Y(q.y-8));x.stroke();
      const near=!ended&&!p.rope&&Math.hypot(q.x-p.x,q.y-p.y)<REACH&&q.y<p.y-20;x.strokeStyle=near?'#ffd23f':'#d9c27a';x.lineWidth=4*S;x.beginPath();x.arc(sx,Y(q.y),7*S,0,7);x.stroke()}
     for(const l of leaves){const sx=X(l.x);if(sx<-80||sx>W+80)continue;x.fillStyle=l.c;x.beginPath();x.arc(sx,Y(l.y),l.r*S,0,7);x.fill()}
     }
     // sun fire bands: blinking warning, then a wall of fire racing in from the finish side
     if(hz&&(OLD||hz.ph==='warn')){const y0=Y(hz.y0),y1=Y(hz.y1);x.save();
      if(hz.ph==='warn'){const on=Math.floor(hz.t*6)%2===0;x.fillStyle=on?'#ff2a2a55':'#ff2a2a22';x.fillRect(0,y0,W,y1-y0);x.strokeStyle='#ff2a2a';x.lineWidth=3;x.setLineDash([12,8]);x.strokeRect(2,y0+2,W-4,y1-y0-4);x.setLineDash([]);
       if(on){const cx=W-34,cy=(y0+y1)/2;x.fillStyle='#ffd23f';x.strokeStyle='#1d2340';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy-22);x.lineTo(cx+24,cy+18);x.lineTo(cx-24,cy+18);x.closePath();x.fill();x.stroke();x.fillStyle='#1d2340';x.font='700 26px GalG,GalSans,sans-serif';x.textAlign='center';x.fillText('!',cx,cy+14);
        x.font='700 18px GalG,GalSans,sans-serif';x.lineWidth=5;x.strokeStyle='#1d2340';x.fillStyle='#fff';x.strokeText('אש מגיעה!',W/2,cy+6);x.fillText('אש מגיעה!',W/2,cy+6)}}
      else{// a short fire jet (user): head in front, flickering tail behind it, then gone
       const hx=X(hz.front),tl=JL*S,cy=(y0+y1)/2,hh=(y1-y0)/2;
       const fg=x.createLinearGradient(hx,0,hx+tl,0);fg.addColorStop(0,'#fff6b0');fg.addColorStop(.25,'#ffd23f');fg.addColorStop(.6,'#ff7a1f');fg.addColorStop(1,'#e8301a00');x.fillStyle=fg;
       x.beginPath();x.moveTo(hx+tl,cy-hh*.5);for(let k=0;k<=8;k++){const u=k/8;x.lineTo(hx+tl*(1-u),cy-hh*(.5+.5*Math.sin(u*Math.PI*.5))+Math.sin(t*40+k*1.7)*4*S)}
       x.arc(hx,cy,hh,-Math.PI/2,Math.PI/2,true);for(let k=8;k>=0;k--){const u=k/8;x.lineTo(hx+tl*(1-u),cy+hh*(.5+.5*Math.sin(u*Math.PI*.5))+Math.sin(t*37+k*2.3)*4*S)}x.closePath();x.fill();
       x.fillStyle='#ffffffaa';x.beginPath();x.ellipse(hx+hh*.3,cy,hh*.55,hh*.4,0,0,7);x.fill()}
      x.restore()}
     if(OLD)for(const R of RIVS){let rx,ry,q=null,fell=false;const tt=Math.max(0,t-wD());
      /* live party member (user 2026-12-11) */const GW=c.room&&RIVS.indexOf(R)<c.room.n?gR(RIVS.indexOf(R)+1):null;
      if(GW&&GW.age<4000){rx=GW.x;ry=Math.min(WATER+30,GW.y);q=GW.qx>=0?{x:GW.qx,y:GW.qy}:null}else{
      if(R.fin){const k=Math.min(1,tt/R.time);rx=80+(END.x0+20-80)*k}else{rx=80+(R.stopX-80)*Math.min(1,tt/R.time);fell=tt>R.time}
      if(rx>=END.x0||(R.fin&&tt>=R.time)){rx=Math.min(rx,END.x0+20);ry=END.y}else if(rx<START.x1-40)ry=START.y;else{const P=chPath(rx);ry=P.y+40;q=P.q}
      if(fell){const ft=tt-R.time;if(ft>1.6)continue;ry=Math.min(WATER+30,ry+ft*ft*500)}}
      const u=S*.9,sx=X(rx),sy=Y(ry);if(sx<-60||sx>W+60)continue;x.save();x.globalAlpha=.6;
      if(q&&!fell){x.strokeStyle='#c99a5a';x.lineWidth=2.5*S;x.beginPath();x.moveTo(X(q.x),Y(q.y));x.lineTo(sx,sy-34*u);x.stroke()}
      x.translate(sx,sy);x.lineCap='round';x.strokeStyle=R.col;x.lineWidth=5*u;x.beginPath();x.moveTo(-3*u,-10*u);x.lineTo(-6*u,2*u);x.moveTo(3*u,-10*u);x.lineTo(6*u,2*u);x.stroke();
      x.fillStyle=R.col;x.beginPath();x.ellipse(0,-20*u,9*u,12*u,0,0,7);x.fill();SKF(x,7*u,R.eq&&R.eq.skin||null);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(1*u,-18*u,5*u,8*u,0,0,7);x.fill();
      x.strokeStyle=R.col;x.lineWidth=4*u;x.beginPath();x.moveTo(-4*u,-26*u);x.lineTo(0,-34*u);x.moveTo(4*u,-26*u);x.lineTo(0,-34*u);x.stroke();
      {const[ax,ay]=FX.cv(cv,sx*dpr,(sy-52*u)*dpr);EMP[RIVS.indexOf(R)+1]={x:ax,y:ay,t:performance.now()}}mhead(x,1*u,-40*u,10*u,R.col,R.eq);x.globalAlpha=.9;x.font=`700 ${Math.round(11*S+3)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillStyle=R.col;x.strokeStyle='#1d2340';x.lineWidth=3;x.strokeText(R.nm,0,-56*u);x.fillText(R.nm,0,-56*u);x.restore()}
     // rope
     if(OLD&&p.rope){x.strokeStyle='#c99a5a';x.lineWidth=3.5*S;x.beginPath();x.moveTo(X(p.rope.q.x),Y(p.rope.q.y));x.lineTo(X(p.x),Y(p.y-34));x.stroke()}
     // the monkey
     if(OLD){const u=S,sx=X(p.x),sy=Y(p.y),hang=!!p.rope;x.save();x.translate(sx,sy);DNCP(x,0,2*u,54*u);if(!hang)x.rotate(p.a);x.lineCap='round';
      x.strokeStyle='#7a4a24';x.lineWidth=3*u;x.beginPath();x.moveTo(-6*u,-12*u);x.quadraticCurveTo(-20*u,-10*u,-18*u,-24*u);x.stroke();
      x.lineWidth=5*u;x.strokeStyle='#5a3418';x.beginPath();x.moveTo(-3*u,-10*u);x.lineTo(-6*u,2*u);x.moveTo(3*u,-10*u);x.lineTo(6*u,2*u);x.stroke();FEET(x,[[-6*u,2*u],[6*u,2*u]],u);
      x.fillStyle='#7a4a24';x.beginPath();x.ellipse(0,-20*u,9*u,12*u,0,0,7);x.fill();SKF(x,7*u,undefined);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(1*u,-18*u,5*u,8*u,0,0,7);x.fill();
      x.strokeStyle='#7a4a24';x.lineWidth=4*u;x.beginPath();if(hang){x.moveTo(-4*u,-26*u);x.lineTo(0,-34*u);x.moveTo(4*u,-26*u);x.lineTo(0,-34*u)}else{x.moveTo(5*u,-26*u);x.lineTo(13*u,-33*u);x.moveTo(-5*u,-26*u);x.lineTo(-13*u,-33*u)}x.stroke();
      {const[ax,ay]=FX.cv(cv,sx*dpr,(sy-50*u)*dpr);EMP[0]={x:ax,y:ay,t:performance.now()}}const hy=-38*u;mhead(x,1*u,hy,10*u,undefined,undefined,true);gear(x,2*u,hy,10*u,true,undefined,['hand']);x.restore()}
     if(CH.on){const u=S*1.4,sx=X(CH.x),sy=Y(CH.y+20*1.4);
      if(OLD){if(CH.rope){x.strokeStyle='#8a6a3a';x.lineWidth=4*S;x.beginPath();x.moveTo(X(CH.rope.x),Y(CH.rope.y));x.lineTo(sx,sy-34*u);x.stroke()}
      x.save();x.translate(sx,sy);x.lineCap='round';
      x.strokeStyle='#151515';x.lineWidth=3*u;x.beginPath();x.moveTo(-6*u,-12*u);x.quadraticCurveTo(-22*u,-8*u,-19*u,-26*u);x.stroke();
      x.lineWidth=5*u;x.beginPath();x.moveTo(-3*u,-10*u);x.lineTo(-7*u,2*u);x.moveTo(3*u,-10*u);x.lineTo(7*u,2*u);x.stroke();
      x.fillStyle='#1b1b1b';x.beginPath();x.ellipse(0,-20*u,10*u,12*u,0,0,7);x.fill();x.fillStyle='#3a3a3a';x.beginPath();x.ellipse(1*u,-18*u,5*u,8*u,0,0,7);x.fill();
      x.strokeStyle='#1b1b1b';x.lineWidth=4*u;x.beginPath();x.moveTo(-4*u,-26*u);x.lineTo(-2*u,-34*u);x.moveTo(4*u,-26*u);x.lineTo(2*u,-34*u);x.stroke();
      const hy=-40*u;x.fillStyle='#1b1b1b';x.beginPath();x.arc(-10*u,hy,4.5*u,0,7);x.arc(12*u,hy,4.5*u,0,7);x.arc(1*u,hy,10.5*u,0,7);x.fill();
      x.fillStyle='#444';x.beginPath();x.moveTo(-6*u,hy-1*u);x.quadraticCurveTo(-2*u,hy-6*u,2*u,hy-2*u);x.quadraticCurveTo(6*u,hy-6*u,9*u,hy-1*u);x.quadraticCurveTo(10*u,hy+8*u,2*u,hy+9*u);x.quadraticCurveTo(-7*u,hy+8*u,-6*u,hy-1*u);x.fill();
      const gl=.6+.4*Math.sin(t*12);x.fillStyle=`rgba(255,30,30,${gl*.35})`;x.beginPath();x.arc(-1*u,hy,4*u,0,7);x.arc(5.5*u,hy,4*u,0,7);x.fill();
      x.fillStyle='#ff2020';x.beginPath();x.arc(-1*u,hy,1.9*u,0,7);x.arc(5.5*u,hy,1.9*u,0,7);x.fill();
      x.strokeStyle='#000';x.lineWidth=1.8*u;x.beginPath();x.moveTo(-5*u,hy-5*u);x.lineTo(1.5*u,hy-2.5*u);x.moveTo(9.5*u,hy-5*u);x.lineTo(3*u,hy-2.5*u);x.stroke();
      x.fillStyle='#fff';x.beginPath();x.moveTo(-1.5*u,hy+4.5*u);x.lineTo(6.5*u,hy+4.5*u);x.lineTo(5.5*u,hy+7*u);x.lineTo(4*u,hy+5.5*u);x.lineTo(2.5*u,hy+7*u);x.lineTo(1*u,hy+5.5*u);x.lineTo(-.5*u,hy+7*u);x.closePath();x.fill();
      x.restore()}
      if(sx<0){const cy=Math.max(30,Math.min(H-40,sy-30*u));x.fillStyle='#1b1b1b';x.beginPath();x.moveTo(6,cy);x.lineTo(26,cy-14);x.lineTo(26,cy+14);x.closePath();x.fill();x.fillStyle='#ff2020';x.beginPath();x.arc(36,cy,7,0,7);x.fill();
       x.font='700 13px GalG,GalSans,sans-serif';x.textAlign='left';x.fillStyle='#1d2340';x.fillText(`${Math.round(((WT.on?WT.x:p.x)-CH.x)/10)}`,48,cy+5)}}
     if(OLD&&splash){splash.t+=dt;x.fillStyle='#e6f6ff';for(let k=0;k<8;k++){const a=Math.PI+k/7*Math.PI,r=splash.t*120*S;x.beginPath();x.arc(X(splash.x)+Math.cos(a)*r,Y(WATER)+Math.sin(a)*r*.8+splash.t*splash.t*200*S,4*S,0,7);x.fill()}}
     if(intro<IN&&intro>2){const n=Math.ceil(IN-intro),f=1-(IN-intro)%1;x.save();x.globalAlpha=Math.min(1,(1-f)*2.5);x.font=`700 ${120+f*60}px GalG,GalSans,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=10;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText(n,W/2,H*.42);x.fillText(n,W/2,H*.42);x.restore()}
     if(intro<2){x.save();x.font='700 34px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#fff';x.strokeText('קו הסיום!',W/2,H*.3);x.fillText('קו הסיום!',W/2,H*.3);x.restore()}
     // progress bar
     x.fillStyle='#ffffff88';x.fillRect(10,H-10,W-20,4);x.fillStyle='#ffd23f';x.fillRect(10,H-10,(W-20)*Math.min(1,best/LEN),4);
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
