/* mini-game "golf": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {FX,STG,frRng,SFX,PLAYERS,rnd,toLocal,realM,state,save,achQ,achShow,FEET,SKF,gear}=__K;
window.__GP['golf']=function(c){
    // world 960 x 540, letterboxed into the arena; all shapes are axis-aligned blocks, plus windmill blades
    const A=c.arena,WW=960,WH=540,LIMIT=100,BR=8,SHOTS=5;
    A.style.background='#1f6b3a';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let AW=0,AH=0,S=1,OX=0,OY=0;
    const fit=()=>{AW=A.clientWidth;AH=A.clientHeight;cv.width=Math.round(AW*dpr);cv.height=Math.round(AH*dpr);S=Math.min(AW/WW,AH/WH);OX=(AW-WW*S)/2;OY=(AH-WH*S)/2};fit();
    // courses (user: 5 different ones; bouncy walls scattered at random, breakable shortcut walls, sand, boost pads, windmills)
    // b: solid blocks [x,y,w,h]; k: breakable blocks; sand: [x,y,w,h]; boost: [x,y,w,h,dx,dy]; mills: {x,y,L,gx,gy,gw,gh,nx,ny,w}; spots: candidates for random bouncy walls
    // user 2026-12-09: these 5 harder courses are the SUN version; the normal version plays 5 easier courses without windmills
    const EASY=[
     {name:'הישורת',start:[100,270],hole:[850,270],
      b:[[470,30,26,150],[470,360,26,150],[650,245,26,50]],k:[],sand:[[640,330,140,110]],boost:[[180,240,150,60,1,0]],mills:[],
      spots:[[300,120,16,80],[300,340,16,80],[700,120,90,16],[640,200,16,70]]},
     {name:'הפינה',start:[100,440],hole:[840,110],
      b:[[30,220,560,28]],k:[],sand:[[700,330,150,100]],boost:[[250,410,220,60,1,0]],mills:[],
      spots:[[200,110,90,16],[700,220,16,80],[420,330,16,70],[520,110,16,70]]},
     {name:'הגבעה',start:[100,100],hole:[860,440],
      b:[[420,150,30,240]],k:[],sand:[[600,370,120,110]],boost:[[140,370,200,60,1,0]],mills:[],
      spots:[[250,220,90,16],[600,120,16,80],[760,260,90,16],[300,460,16,50]]},
     {name:'השער',start:[100,270],hole:[860,270],
      b:[[400,30,30,190],[400,320,30,190],[640,240,30,60]],k:[],sand:[[200,80,140,100]],boost:[[470,240,120,60,1,0]],mills:[],
      spots:[[250,380,90,16],[760,120,16,80],[760,340,16,80],[540,90,16,70]]},
     {name:'קיצור הדרך',start:[100,450],hole:[860,450],
      b:[[470,150,30,240]],k:[[470,390,30,120]],sand:[[650,250,120,90]],boost:[[160,90,200,60,1,0]],mills:[],
      spots:[[300,300,90,16],[620,120,16,80],[760,360,16,70],[220,200,16,70]]}];
    // sun courses rebuilt (user 2026-12-09): pipes, slower windmills, some windmills push forward
    const COURSES=c.sun?[
     {name:'המנהרה',start:[90,440],hole:[850,100],
      b:[[460,30,40,200],[460,310,40,200],[640,250,290,24]],k:[],
      sand:[[740,60,170,90]],boost:[[160,250,60,160,0,-1]],
      mills:[{x:480,y:150,L:125,gx:460,gy:230,gw:40,gh:80,nx:1,ny:0,w:.9}],
      pipes:[{a:[44,110,1,0],b:[916,190,-1,0]}],
      spots:[[250,90,16,90],[600,120,16,90],[600,380,90,16],[300,330,90,16],[780,330,16,90]]},
     {name:'רוח גבית',start:[90,270],hole:[870,270],
      b:[[300,30,40,195],[300,315,40,195],[600,30,40,195],[600,315,40,195]],k:[],
      sand:[[720,130,130,90]],boost:[],
      mills:[{x:320,y:140,L:125,gx:300,gy:225,gw:40,gh:90,nx:1,ny:0,w:-.9},{x:620,y:400,L:125,gx:600,gy:225,gw:40,gh:90,nx:1,ny:0,w:-.8}],
      pipes:[{a:[586,90,-1,0],b:[654,450,1,0]}],
      spots:[[150,120,90,16],[150,400,90,16],[440,100,16,90],[440,350,16,90],[760,120,16,90]]},
     {name:'הזיגזג',start:[90,90],hole:[860,440],
      b:[[30,170,690,24],[240,345,690,24]],k:[],
      sand:[[720,410,90,70]],boost:[[400,230,260,60,-1,0]],mills:[],
      pipes:[{a:[420,156,0,-1],b:[44,440,1,0]}],
      spots:[[600,70,16,80],[800,240,16,80],[150,250,90,16],[300,420,16,70],[520,250,16,70]]},
     {name:'המבצר',start:[90,450],hole:[800,270],
      b:[[680,160,250,22],[680,358,250,22],[680,182,22,48],[680,310,22,48]],k:[],
      sand:[[360,190,170,160]],boost:[[120,60,220,55,1,0]],
      mills:[{x:691,y:200,L:100,gx:680,gy:230,gw:22,gh:80,nx:1,ny:0,w:1.1}],
      pipes:[{a:[44,90,1,0],b:[916,320,-1,0]}],
      spots:[[250,250,16,80],[600,80,16,70],[600,420,16,70],[420,430,90,16],[420,90,90,16]]},
     {name:'שתי שבשבות',start:[90,90],hole:[850,440],
      b:[[320,30,40,330],[320,440,40,70],[620,30,40,50],[620,170,40,340]],k:[],
      sand:[[740,290,130,70]],boost:[[420,380,150,60,1,0]],
      mills:[{x:340,y:475,L:115,gx:320,gy:360,gw:40,gh:80,nx:1,ny:0,w:.9},{x:640,y:55,L:115,gx:620,gy:80,gw:40,gh:90,nx:1,ny:0,w:-.9}],
      pipes:[{a:[44,420,1,0],b:[800,44,0,1]}],
      spots:[[150,250,90,16],[450,150,16,80],[480,300,90,16],[720,250,16,80],[800,300,90,16]]}]:EASY;
    const LK='minigames.lastGolf'+(c.sun?'S':'');const GRr=c.room&&__K.M&&__K.M.room?frRng((__K.M.room.seed^(__K.M.k+23)*69069)>>>0):null;let last=+(localStorage.getItem(LK)??-1),ci;if(GRr)ci=Math.floor(GRr()*COURSES.length);else do ci=Math.floor(Math.random()*COURSES.length);while(ci===last&&COURSES.length>1);localStorage.setItem(LK,ci);
    const C=COURSES[ci],blocks=[];
    // outer border
    /* Neptune secret (user 2026-12-11): sun course המנהרה has a hidden tunnel in the right wall at the bottom-right corner; it looks like wall */const SECG=!!c.sun&&C.name==='המנהרה',/* user 2026-12-11: back to המנהרה (המבצר was a mistake) */GY0=468,GY1=506;/* user 2026-12-11: back to the original size after trying a bigger one */
    for(const r of(SECG?[[0,0,WW,30],[0,WH-30,WW,30],[0,0,30,WH],[WW-30,0,30,GY0],[WW-30,GY1,30,WH-GY1]]:[[0,0,WW,30],[0,WH-30,WW,30],[0,0,30,WH],[WW-30,0,30,WH]]))blocks.push({r,kind:'border'});
    for(const r of C.b)blocks.push({r,kind:'stone'});for(const r of C.k)blocks.push({r,kind:'crack'});
    {const RR=GRr||Math.random,sp=C.spots.map(q=>[RR(),q]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),n=(c.sun?2:1)+Math.floor(RR()*2);for(const r of sp.slice(0,n))blocks.push({r,kind:'bouncy'})}
    const ball={x:C.start[0],y:C.start[1],vx:0,vy:0},H={x:C.hole[0],y:C.hole[1]};
    let shotT=0,strokes=0,t=0,ended=false,last2=performance.now(),aim=null,start=null,inHole=0,fx=[],msg=null,swing=0;
    /* secret room (layout mine): small gold-walled room with its own hole; shots in the room are free; sinking it gives the sea-scale armour; the way in is also the way out */
    let secR=false,rBack=0,SAV=null,rShot=null,sunk=0;const RW=[515,180,125,125],ISL=26,inW=(px,py)=>secR&&px>RW[0]&&px<RW[0]+RW[2]&&py>RW[1]&&py<RW[1]+RW[3]&&Math.hypot(px-H.x,py-H.y)>ISL;/* user 2026-12-11: the secret hole sits on an island, one shot must cross the water; stopping in the water = back to where you hit from */const RB=[[300,160,360,20],[300,380,360,20],[640,160,20,240],[300,160,20,170],[300,370,20,30],[470,180,24,128]];
    const enterRoom=()=>{SAV={b:blocks.slice(),sand:C.sand,boost:C.boost,mills:C.mills,pipes:C.pipes,hx:H.x,hy:H.y};blocks.length=0;for(const r of RB)blocks.push({r,kind:'gold'});C.sand=[];C.boost=[];C.mills=[];C.pipes=[];H.x=585;H.y=242;ball.x=345;ball.y=350;ball.vx=ball.vy=0;mk.x=ball.x-22;mk.y=ball.y+2;mk.path=null;mk.walk=false;secR=true;msg={txt:'🔱 החדר הסודי של נפטון',t:2.2};SFX.whoosh();FY.flash('#3cf0ff',.3)};
    window.__golf={ball,H,C,get mk(){return mk},get secR(){return secR},get strokes(){return strokes},dbg:()=>({rBack,t,inHole,ended}),hit:(vx,vy)=>{ball.vx=vx;ball.vy=vy;if(!secR)strokes++;shotT=t}};
    const exitRoom=()=>{sunk=0;blocks.length=0;for(const b of SAV.b)blocks.push(b);C.sand=SAV.sand;C.boost=SAV.boost;C.mills=SAV.mills;C.pipes=SAV.pipes;H.x=SAV.hx;H.y=SAV.hy;ball.x=WW-58;ball.y=(GY0+GY1)/2;ball.vx=ball.vy=0;mk.x=ball.x-24;mk.y=ball.y+2;mk.path=null;mk.walk=false;secR=false;rBack=0;SFX.whoosh()};
    // the golfer monkey (user): after every shot it walks to where the ball stopped and hits from there
    const mk={x:ball.x-26,y:ball.y+2,walk:false};
    // grid path-finding for the monkey: cells blocked by any wall/bumper (grown by the monkey's size); path is then straightened
    const free=(px,py)=>{if(px<38||py<38||px>WW-38||py>WH-30)return false;for(const bl of blocks){if(bl.gone||bl.kind==='border')continue;const r=bl.r;if(px>r[0]-11&&px<r[0]+r[2]+11&&py>r[1]-11&&py<r[1]+r[3]+11)return false}return true};
    const clear=(a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/5);for(let i=1;i<=n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true};
    const route=(sx,sy)=>{const G=12,GW=Math.ceil(WW/G),GH=Math.ceil(WH/G),id=(i,j)=>j*GW+i,cx=i=>(i+.5)*G,cy=j=>(j+.5)*G;
     // target: a free spot right next to the ball, preferably behind it (away from the hole)
     const side=H.x>=ball.x?-1:1;let goal=null;for(const [ox,oy] of [[side*24,2],[-side*24,2],[0,24],[0,-24],[side*18,18],[side*18,-18],[-side*18,18],[-side*18,-18]])if(free(ball.x+ox,ball.y+oy)){goal={x:ball.x+ox,y:ball.y+oy};break}
     if(!goal)goal={x:ball.x+side*24,y:ball.y+2};
     const start={x:sx,y:sy};if(clear(start,goal))return[goal];
     const near=(p)=>{let bi=Math.floor(p.x/G),bj=Math.floor(p.y/G),best=null,bd=1e9;for(let dj=-3;dj<=3;dj++)for(let di=-3;di<=3;di++){const i=bi+di,j=bj+dj;if(i<0||j<0||i>=GW||j>=GH||!free(cx(i),cy(j)))continue;const d=Math.hypot(cx(i)-p.x,cy(j)-p.y);if(d<bd){bd=d;best=[i,j]}}return best};
     const a=near(start),b=near(goal);if(!a||!b)return[goal];
     const prev=new Int32Array(GW*GH).fill(-2),qu=[id(...a)];prev[qu[0]]=-1;
     for(let h=0;h<qu.length;h++){const c0=qu[h],i=c0%GW,j=(c0/GW)|0;if(i===b[0]&&j===b[1])break;
      for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=GW||nj>=GH)continue;const n=id(ni,nj);if(prev[n]!==-2||!free(cx(ni),cy(nj)))continue;if(di&&dj&&(!free(cx(i+di),cy(j))||!free(cx(i),cy(j+dj))))continue;prev[n]=c0;qu.push(n)}}
     let c0=id(...b);if(prev[c0]===-2)return[goal];const pts=[goal];while(c0!==-1){pts.unshift({x:cx(c0%GW),y:cy((c0/GW)|0)});c0=prev[c0]}
     // straighten: from each point jump to the farthest point in clear view
     const out=[];let cur=start,k=0;while(k<pts.length){let far=k;for(let m=pts.length-1;m>k;m--)if(clear(cur,pts[m])){far=m;break}out.push(pts[far]);cur=pts[far];k=far+1}return out};
    // rivals' balls (user 2026-12-09): every player's ball in its colour; rivals roll along a path around the walls toward their real result
    const CL=c.cols||PLAYERS.map(q=>q.color),ME=CL[0];
    const ghostPath=()=>{const G=12,GW=Math.ceil(WW/G),GH=Math.ceil(WH/G),fr=(px,py)=>{if(px<40||py<40||px>WW-40||py>WH-40)return false;for(const bl of blocks){if(bl.kind==='border')continue;const r=bl.r;if(px>r[0]-12&&px<r[0]+r[2]+12&&py>r[1]-12&&py<r[1]+r[3]+12)return false}return true};
     const cl=(a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/5);for(let i=1;i<n;i++)if(!fr(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true};
     const S0={x:C.start[0],y:C.start[1]},E={x:H.x,y:H.y},cell=p=>[Math.floor(p.x/G),Math.floor(p.y/G)],id=(i,j)=>j*GW+i,cc=i=>(i+.5)*G;
     const a=cell(S0),b=cell(E),prev=new Int32Array(GW*GH).fill(-2),qu=[id(...a)];prev[qu[0]]=-1;
     for(let h=0;h<qu.length;h++){const c0=qu[h],i=c0%GW,j=(c0/GW)|0;if(i===b[0]&&j===b[1])break;
      for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=GW||nj>=GH)continue;const n=id(ni,nj);if(prev[n]!==-2)continue;
       const ok=(ni===b[0]&&nj===b[1])||fr(cc(ni),cc(nj));if(!ok)continue;if(di&&dj&&(!fr(cc(i+di),cc(j))||!fr(cc(i),cc(j+dj))))continue;prev[n]=c0;qu.push(n)}}
     let c0=id(...b);const pts=[E];if(prev[c0]!==-2)while(c0!==-1){pts.unshift({x:cc(c0%GW),y:cc((c0/GW)|0)});c0=prev[c0]}pts[0]=S0;
     const out=[S0];let k=0;while(k<pts.length-1){let far=k+1;for(let m=pts.length-1;m>k+1;m--)if(cl(pts[k],pts[m])){far=m;break}out.push(pts[far]);k=far}
     const L=[0];for(let i=1;i<out.length;i++)L.push(L[i-1]+Math.hypot(out[i].x-out[i-1].x,out[i].y-out[i-1].y));return{pts:out,L}};
    const GP=ghostPath(),GL=GP.L[GP.L.length-1];
    const along=d=>{d=Math.max(0,Math.min(GL,d));let i=1;while(i<GP.L.length-1&&GP.L[i]<d)i++;const a=GP.pts[i-1],b=GP.pts[i],u=(d-GP.L[i-1])/((GP.L[i]-GP.L[i-1])||1);return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}};
    /* live party members (user 2026-12-11): a real player's ball is where it really is */const gR=j=>{if(!c.room||j+1>c.room.n)return null;const G=WT.on?c.room.view(j+1,2):c.room.ghost(j+1);return G&&G.age<(WT.on?1e9:6000)?{x:G.x,y:G.y,done:!!G.h,n:G.n|0,e:G.e,age:G.age}:null};
    const WT={on:0,i:-1,w:0,t0:0,res:null,
     live(j){const g=gR(j);if(g||c.room&&j<c.room.n)return !!g&&g.age<8000&&!g.done&&!g.e;const h=ghosts[j].shots,z=h[h.length-1];return !!z&&t<z.t+z.u},
     next(){const L=[0,1,2].filter(WT.live);if(!L.length)return 0;WT.i=L[(L.indexOf(WT.i)+1)%L.length];WT.w=0;return 1},
     end(){if(WT.on){WT.on=0;c.done(WT.res)}},
     start(){WT.on=1;t=WT.t0=Math.max(2.5,t-2);WT.next()||WT.end()},
     tick(dt){if(!WT.on)return;if(!WT.live(WT.i)&&(WT.w+=dt)>1&&!WT.next()||t-WT.t0>150){WT.end();return}c.info(`👀 צופים ב${PLAYERS[WT.i+1].name} · הקישו כדי להחליף`)}};
    A.addEventListener('pointerdown',()=>{if(WT.on)WT.next()});
    const ghosts=[1,2,3].map(i=>{const R=(c.bots&&c.bots[i])||{in:false,s:5,d:20},n=R.s||5,T=R.in?R.t:rnd(25,45),end=R.in?GL:Math.max(0,GL-R.d*10),shots=[];let d=0;
     /* straight shots (user 2026-12-10: rivals' balls must move smoothly in straight lines): every shot stays on ONE straight piece of the route, so a ball only changes direction between shots, where it stopped */
     const segs=[];for(let q=1;q<GP.L.length&&GP.L[q-1]<end-.01;q++)segs.push([GP.L[q-1],Math.min(GP.L[q],end)]);const stops=[];
     if(segs.length&&n>=segs.length){const cnt=segs.map(()=>1);for(let e=segs.length;e<n;e++){let bi=0,bv=-1;segs.forEach((sg,q)=>{const v=(sg[1]-sg[0])/cnt[q];if(v>bv){bv=v;bi=q}});cnt[bi]++}
      segs.forEach((sg,q)=>{const c2=cnt[q];for(let j=1;j<=c2;j++)stops.push(j===c2?sg[1]:sg[0]+(sg[1]-sg[0])*Math.min(.97,j/c2*rnd(.88,1.08)))})}
     else for(let k=0;k<n;k++){d=k===n-1?end:Math.min(end,d+(end-d)/(n-k)*rnd(.8,1.25));stops.push(d)}
     d=0;const rl=[];for(let k=0;k<n;k++){const goal=Math.max(d,stops[k]),D=goal-d,v0=.9*D+8;rl.push({from:d,to:goal,v0,u:D>.5?Math.log(v0/8)/.9:.3});d=goal}
     {const sr=rl.reduce((a,q)=>a+q.u,0),gap=Math.max(.7,(T-.6-sr)/Math.max(1,n));let tt=.6+rnd(0,.4);for(const q of rl){shots.push({...q,t:tt});tt+=q.u+gap*rnd(.8,1.2)}}
     const off=(i-2)*10;return{col:CL[i],R,shots,off}});
    const ghostAt=g=>{let d=0,roll=false;for(const s of g.shots){if(t<s.t)break;const tau=t-s.t;if(s.v0){d=s.from+Math.min(s.to-s.from,s.v0/.9*(1-Math.exp(-.9*tau)));roll=tau<s.u}else{const u=Math.min(1,tau/(s.u||1.3));d=s.from+(s.to-s.from)*(1-Math.pow(1-u,2.2));roll=u<1}}
     const p=along(d),done=g.R.in&&d>=GL-.5;return{x:p.x,y:p.y+g.off*Math.max(0,1-d/30),done,roll}};
    const moving=()=>Math.hypot(ball.vx,ball.vy)>4,ready=()=>!moving()&&!mk.walk&&!inHole&&!ended&&!rBack&&(secR||strokes<SHOTS);
    const pt=e=>{const q=toLocal(cv,e);return{x:(q.x-OX)/S,y:(q.y-OY)/S}};
    cv.onpointerdown=e=>{e.preventDefault();if(!ready())return;try{cv.setPointerCapture(e.pointerId)}catch(_){}start=pt(e);aim={x:0,y:0}};
    cv.onpointermove=e=>{if(!start)return;const p=pt(e);let dx=p.x-start.x,dy=p.y-start.y;const L=Math.hypot(dx,dy),MX=170;if(L>MX){dx*=MX/L;dy*=MX/L}aim={x:dx,y:dy}};
    cv.onpointerup=cv.onpointercancel=()=>{if(!start)return;start=null;const a=aim;aim=null;if(!a||Math.hypot(a.x,a.y)<10||ended)return;
     const k=6;ball.vx=-a.x*k;ball.vy=-a.y*k;if(!secR)strokes++;else rShot={x:ball.x,y:ball.y};swing=.35;mk.path=null;shotT=t;SFX.click();SFX.hop(.6);{const fx=ball.x*S+OX,fy=ball.y*S+OY,pw=Math.hypot(ball.vx,ball.vy);FY.ring(fx,fy,{r:20+pw/30,c:'#fff',lw:4,d:.3});FY.burst(fx,fy,{n:6,c:['#8be07a','#5fb85a','#fff'],sp:120,k:'rect',s:2.5});if(pw>500)FY.shake(.2)}};
    const finish=(holed)=>{if(ended)return;ended=true;c.stop();
     if(holed){/* user 2026-12-11: each course holed at least once, kept across games */if(!__K.M||realM()){const gk=c.sun?'s':'n';state.golfC=state.golfC||{n:[],s:[]};const GL=state.golfC[gk]=state.golfC[gk]||[];if(!GL.includes(C.name)){GL.push(C.name);save()}if(GL.length>=COURSES.length&&window.unlockAch)unlockAch(c.sun?'golf_sun_all':'golf_all')}c.info(`בחור! ${strokes} ${strokes===1?'חבטה':'חבטות'}`);SFX.monkey();if(strokes===1&&window.unlockAch)unlockAch(c.sun?'golf_sun_ace':'golf_ace')}else{c.info(`נגמרו החבטות · ${Math.round(Math.hypot(ball.x-H.x,ball.y-H.y)/10)} מ׳ מהחור`);SFX.screech(.4)}
     const d=Math.max(1,Math.round(Math.hypot(ball.x-H.x,ball.y-H.y)/10));
     WT.res=holed?{in:true,s:strokes,t}:{in:false,s:strokes,d};c.after(1500,()=>c.room?WT.start():c.done(WT.res))};
    const inR=(r,px,py)=>px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3];
    const step=dt=>{
     // friction: grass rolls far, sand stops the ball fast
     let fr=.9;for(const r of C.sand)if(inR(r,ball.x,ball.y))fr=5.5;if(inW(ball.x,ball.y)){fr=1.6;if(Math.hypot(ball.vx,ball.vy)<60&&!rBack){/* user 2026-12-11: a ball that stops in the water sinks = out of the secret room (my reading: back beside the tunnel mouth) */{const fx=ball.x*S+OX,fy=ball.y*S+OY;FY.burst(fx,fy,{n:22,c:['#bff8ff','#3cc8e8','#fff'],sp:200,dir:-Math.PI/2,spread:1.6,g:400})}SFX.bubble&&SFX.bubble();ball.vx=ball.vy=0;sunk=1;rBack=t+1.6;mk.path=null;msg={txt:'הכדור טבע! נפסלת',t:1.6};return}}
     for(const r of C.boost)if(inR(r,ball.x,ball.y)){ball.vx+=r[4]*1400*dt;ball.vy+=r[5]*1400*dt}
     const f=Math.exp(-fr*dt);ball.vx*=f;ball.vy*=f;let sp=Math.hypot(ball.vx,ball.vy);if(sp>1100){ball.vx*=1100/sp;ball.vy*=1100/sp}
     if(sp<6&&fr<2){ball.vx=ball.vy=0}else if(sp<14){ball.vx=ball.vy=0}
     if(strokes&&t-shotT>12){ball.vx=ball.vy=0}
     ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
     for(const bl of blocks){if(bl.gone)continue;const r=bl.r,cx=Math.max(r[0],Math.min(ball.x,r[0]+r[2])),cy=Math.max(r[1],Math.min(ball.y,r[1]+r[3]));let dx=ball.x-cx,dy=ball.y-cy,d=Math.hypot(dx,dy);
      if(d>=BR)continue;if(d<1e-6){// centre inside the block: push out along the shortest side
       const l=ball.x-r[0],rr=r[0]+r[2]-ball.x,u=ball.y-r[1],dd=r[1]+r[3]-ball.y,m=Math.min(l,rr,u,dd);dx=m===l?-1:m===rr?1:0;dy=m===u?-1:m===dd?1:0;d=1;
       ball.x=m===l?r[0]-BR:m===rr?r[0]+r[2]+BR:ball.x;ball.y=m===u?r[1]-BR:m===dd?r[1]+r[3]+BR:ball.y}
      else{ball.x=cx+dx/d*BR;ball.y=cy+dy/d*BR}
      const nx=dx/d,ny=dy/d,vn=ball.vx*nx+ball.vy*ny;if(vn>=0)continue;
      if(bl.kind==='crack'&&-vn>330){bl.gone=true;SFX.slice();SFX.boom();FY.shake(.5);FY.smoke(ball.x*S+OX,ball.y*S+OY,{n:6,c:'rgba(200,190,170,.5)'});for(let i=0;i<16;i++)fx.push({x:r[0]+Math.random()*r[2],y:r[1]+Math.random()*r[3],vx:rnd(-120,120)+ball.vx*.2,vy:rnd(-120,120)+ball.vy*.2,life:.8,col:i%2?'#b5651d':'#8a4a1a',sz:rnd(3,6)})}
      const e=bl.kind==='bouncy'?1.35:bl.kind==='border'?.7:.6;ball.vx-=(1+e)*vn*nx;ball.vy-=(1+e)*vn*ny;
      if(bl.kind==='bouncy'){bl.hit=.25;SFX.hop(1.4);FY.ring(ball.x*S+OX,ball.y*S+OY,{r:26,c:'#ff6bd6',lw:4,d:.3})}else if(-vn>60)SFX.click()}
     // windmills: blades sweep the gate; a blade that touches the ball throws it back toward the side it came from
     // user 2026-12-10 (blades skipped over the ball): a blade hits the ball wherever it touches it, not only inside the gate
     // stuck guard (old stuck-behind-windmill bug): 4 hits from the same mill within 2 s = its blades let the ball go for 1.5 s
     for(const m of C.mills){if(Math.hypot(ball.x-m.x,ball.y-m.y)>m.L+BR+6||(m.free&&m.free>t))continue;const a0=t*m.w;for(let q=0;q<4;q++){const a=a0+q*Math.PI/2,ex=m.x+Math.cos(a)*m.L,ey=m.y+Math.sin(a)*m.L;
      const px=ex-m.x,py=ey-m.y,l2=px*px+py*py,u=Math.max(0,Math.min(1,((ball.x-m.x)*px+(ball.y-m.y)*py)/l2)),qx=m.x+px*u,qy=m.y+py*u,d=Math.hypot(ball.x-qx,ball.y-qy);
      if(d<BR+5&&(!m.cool||m.cool<t)){// user 2026-12-09: like a club hit, the ball goes exactly the way the blade moves where it touched it (tangent of the turn), no randomness
       const sg=Math.sign(m.w)||1,L0=Math.sqrt(l2),tx=-py/L0*sg,ty=px/L0*sg,side=(tx*m.nx+ty*m.ny)>0?1:-1;
       ball.vx=tx*420;ball.vy=ty*420;ball.x+=tx*6;ball.y+=ty*6;m.cool=t+.25;m.hits=(m.hits||[]).filter(h=>h>t-2);m.hits.push(t);if(m.hits.length>=4){m.free=t+1.5;m.hits=[]}SFX.whoosh();FY.sparks(ball.x*S+OX,ball.y*S+OY,{n:8,c:['#fff','#ffd23f'],dir:Math.atan2(ty,tx),spread:.7});
       msg={txt:side<0?'השבשבת העיפה אותך!':'השבשבת דחפה אותך קדימה!',t:1.2}}}}
     // pipes (user 2026-12-09): a wide pipe on one side and its partner on the other; the ball goes in one mouth and comes out the other
     // user 2026-12-09 (ball got stuck going back and forth): no extra speed (the ball comes out a bit slower), and a pipe works again
     // only 1.2 s after use AND once the ball has left both mouths
     for(const pp of (C.pipes||[])){if(pp.hold){if(Math.hypot(ball.x-pp.a[0],ball.y-pp.a[1])>44&&Math.hypot(ball.x-pp.b[0],ball.y-pp.b[1])>44)pp.hold=false;continue}
      for(const [A,B] of [[pp.a,pp.b],[pp.b,pp.a]]){const dx=ball.x-A[0],dy=ball.y-A[1],sp0=Math.hypot(ball.vx,ball.vy);
      if(dx*dx+dy*dy<400&&sp0>20&&ball.vx*A[2]+ball.vy*A[3]<.3*sp0&&(!pp.cool||pp.cool<t)){const sp=Math.max(90,sp0*.8);
       ball.x=B[0]+B[2]*24;ball.y=B[1]+B[3]*24;ball.vx=B[2]*sp;ball.vy=B[3]*sp;pp.cool=t+1.2;pp.hold=true;pp.flash=.5;SFX.whoosh();SFX.pop();FY.ring(ball.x*S+OX,ball.y*S+OY,{r:34,c:'#fff',lw:5});FY.smoke(ball.x*S+OX,ball.y*S+OY,{n:3,c:'rgba(255,255,255,.4)'});break}}}
     if(SECG&&!secR&&ball.x>WW-30+2&&ball.y>GY0&&ball.y<GY1){enterRoom();return}
     if(secR&&!rBack&&ball.x<318&&ball.y>330&&ball.y<370){exitRoom();return}
     if(rBack){if(t>rBack)exitRoom();return}
     // the hole: slow enough and over it = in
     const dh=Math.hypot(ball.x-H.x,ball.y-H.y),spd=Math.hypot(ball.vx,ball.vy);
     if(secR&&dh<11&&spd<520){ball.vx=ball.vy=0;ball.x=H.x;ball.y=H.y;rBack=t+1.8;const fx=H.x*S+OX,fy=H.y*S+OY;FY.burst(fx,fy,{n:30,c:['#3cf0ff','#ffd23f','#fff','#1d8fe0'],sp:260,s:4});FY.ring(fx,fy,{r:60,c:'#3cf0ff',lw:5});SFX.pop();
      if(!realM()&&!(state.owned||[]).includes('nepscale'))try{window.achToast&&achToast({head:'🔒 רק במשחק רגיל',name:'מצאת פריט סודי!',desc:'אותו אפשר לקבל רק במשחק רגיל, לא באימון או בתרגול'})}catch(e){}if(realM()&&!(state.owned||[]).includes('nepscale')){state.owned.push('nepscale');save();msg={txt:'🛡️ שריון קשקשי ים!',t:2};setTimeout(()=>{if(window.achQ){achQ.push({name:'פריט סודי: שריון קשקשי ים',desc:'אפשר ללבוש אותו בעמוד הקוף שלי'});if(achQ.length===1)achShow()}},50)}else msg={txt:'בחור הסודי!',t:1.6};return}
     if(dh<11&&spd<520){inHole=.001;ball.vx=ball.vy=0;SFX.pop();{const fx=ball.x*S+OX,fy=ball.y*S+OY;FY.confetti(fx,fy,{n:strokes===1?50:30});FY.stars(fx,fy,{n:8});FY.text(fx,fy-40,strokes===1?'חור בחבטה אחת!':'בחור!',{sz:strokes===1?34:28,d:1.5});if(strokes===1)FY.flash('#fff3a0',.4)}finish(true)}
     else if(dh<14&&spd>=520){const g=60*dt;ball.vx+=(H.x-ball.x)/dh*g*0;}};
    const rect=(r,fill)=>{x.fillStyle=fill;x.fillRect(r[0],r[1],r[2],r[3])};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); texts and the shots left stay on the 2D canvas ---------- */
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:c.sun?[.53,.48,.42]:[.5,.5,.5],progs:{wat:GFX.NZ+`void main(){vec2 p=vec2(uR.x+vT.x*uR.z,uR.y+vT.y*uR.w);float a=net(p*.05+uTm*.12,uTm),b=net(p*.031-uTm*.08+4.,uTm*.8);vec3 c=mix(uA.rgb,uB.rgb,n(p*.03+uTm*.1));c+=vec3(.35,.5,.5)*(a*.35+b*.25);o=vec4(min(c,.97),1.);}`}});
    const SU=!!c.sun,gbk=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,Math.max(1,S*SG.D*1.1),fn),GK=window.GFX&&GFX.P,MX0=170;
    const gGround=()=>{const z=Math.min(1.7,S*SG.D),w=WW+MX0*2,cc=GFX.cvs(w*z,WH*z),b=cc.getContext('2d'),q=GFX.seeded(11+ci);b.scale(z,z);b.translate(MX0,0);
     const rr=(r,k,g=0)=>{b.beginPath();b.roundRect(r[0]-g,r[1]-g,r[2]+g*2,r[3]+g*2,k)};
     if(secR){b.fillStyle='#07122a';b.fillRect(-MX0,0,w,WH);for(let i=0;i<60;i++){b.fillStyle=`rgba(60,240,255,${.05+q()*.12})`;b.beginPath();b.arc(-MX0+q()*w,q()*WH,1+q()*3,0,7);b.fill()}b.fillStyle=GK.gr(b,0,180,0,380,'#46b998','#1f6a5a');b.fillRect(320,180,320,200);for(let i=0;i<90;i++){b.fillStyle=q()<.5?'#ffffff10':'#00000012';b.beginPath();b.ellipse(330+q()*300,188+q()*184,3+q()*7,2+q()*3,0,0,7);b.fill()}b.fillStyle=GK.gr(b,474,0,494,0,'#2a8a72','#1f6a5a')}
     else{const G1=SU?['#a9bd4e','#98ad42']:['#54cf70','#47bd62'],DK=SU?'#7c9134':'#339a4e',LT=SU?'#d8e07a':'#8bea94';b.fillStyle=SU?'#5c6a26':'#1f7a40';b.fillRect(-MX0,0,w,WH);b.fillStyle=G1[0];b.fillRect(0,0,WW,WH);b.fillStyle=G1[1];for(let i=0;i<WW;i+=80)b.fillRect(i,0,40,WH);
      b.lineCap='round';for(let i=0;i<2600;i++){const X=30+q()*(WW-60),Y=30+q()*(WH-60);b.strokeStyle=q()<.5?DK+'55':LT+'55';b.lineWidth=1;b.beginPath();b.moveTo(X,Y);b.lineTo(X+(q()-.5)*3,Y-2-q()*4);b.stroke()}
      for(let i=0;i<26;i++){const X=44+q()*(WW-88),Y=44+q()*(WH-88);if(blocks.some(B=>inR([B.r[0]-10,B.r[1]-10,B.r[2]+20,B.r[3]+20],X,Y))||C.sand.some(r=>inR(r,X,Y))||C.boost.some(r=>inR(r,X,Y)))continue;b.globalAlpha=.8;GK.flower(b,X,Y,2.6,['#fff','#ffd0e8','#fff3a0'][i%3]);b.globalAlpha=1}
      /* putting green around the hole */
      {const g=b.createRadialGradient(H.x,H.y,10,H.x,H.y,64);g.addColorStop(0,SU?'#d3e06ecc':'#9bf0a0cc');g.addColorStop(.8,SU?'#c3d25e88':'#83e58c88');g.addColorStop(1,SU?'#c3d25e00':'#83e58c00');b.fillStyle=g;b.fillRect(H.x-70,H.y-70,140,140)}
      for(const r of C.sand){b.fillStyle=DK+'88';rr(r,30,5);b.fill();b.fillStyle=GK.gr(b,0,r[1],0,r[1]+r[3],'#cfae66','#efd798','#f7e4ae');rr(r,26);b.fill();b.save();b.clip();b.strokeStyle='#c9a65a66';b.lineWidth=1.4;for(let y=r[1]+8;y<r[1]+r[3]+20;y+=9){b.beginPath();for(let X=r[0];X<=r[0]+r[2];X+=6)b.lineTo(X,y+Math.sin(X/19+y*.7)*3.4);b.stroke()}for(let i=0;i<r[2]*r[3]/90;i++){b.fillStyle=q()<.5?'#b8925066':'#fff6d888';b.fillRect(r[0]+q()*r[2],r[1]+q()*r[3],1.6,1.6)}b.restore();b.strokeStyle='#a8854266';b.lineWidth=3;rr(r,26,-1.5);b.stroke()}
      for(const r of C.boost){b.fillStyle='#16306a';rr(r,12,3);b.fill();b.fillStyle=GK.gr(b,0,r[1],0,r[1]+r[3],'#3f78ff','#2450c4');rr(r,10);b.fill();b.strokeStyle='#9fc2ff88';b.lineWidth=2;rr(r,9,-3);b.stroke()}}
     /* shadows first, then the walls */
     b.fillStyle=SU?'#3a2a0a44':'#0a2a1a40';for(const B of blocks)if(!B.gone&&B.kind!=='border'){const r=B.r,L=SU?16:9;b.beginPath();b.moveTo(r[0],r[1]+r[3]);b.lineTo(r[0]+L,r[1]+r[3]+L*.7);b.lineTo(r[0]+r[2]+L,r[1]+r[3]+L*.7);b.lineTo(r[0]+r[2]+L,r[1]+L*.7);b.lineTo(r[0]+r[2],r[1]);b.closePath();b.fill()}
     if(!secR){/* the forest around the course */
      for(const r of[[0,0,WW,30],[0,WH-30,WW,30],[0,0,30,WH],[WW-30,0,30,WH]]){const v=r[3]>r[2];b.fillStyle=v?GK.gr(b,r[0],0,r[0]+r[2],0,'#b98550','#8a5a2b','#6b421c'):GK.gr(b,0,r[1],0,r[1]+r[3],'#c08c55','#8a5a2b','#6b421c');b.fillRect(...r)}
      b.strokeStyle='#5a3616aa';b.lineWidth=1.6;for(let X=30;X<WW;X+=60)for(const Y of[0,WH-30]){b.beginPath();b.moveTo(X,Y);b.lineTo(X,Y+30);b.stroke()}for(let Y=30;Y<WH-20;Y+=60)for(const X of[0,WW-30]){b.beginPath();b.moveTo(X,Y);b.lineTo(X+30,Y);b.stroke()}
      b.strokeStyle='#5a361655';b.lineWidth=1;for(let i=0;i<170;i++){const h=q()<.64,X=h?q()*WW:(q()<.5?0:WW-30)+4+q()*22,Y=h?(q()<.5?0:WH-30)+4+q()*22:30+q()*(WH-60);b.beginPath();b.moveTo(X,Y);h?b.lineTo(X+10+q()*24,Y+(q()-.5)*2):b.lineTo(X+(q()-.5)*2,Y+10+q()*24);b.stroke()}
      b.strokeStyle='#ffdca066';b.lineWidth=2;b.strokeRect(1,1,WW-2,WH-2);b.fillStyle='#0a2a1a55';b.fillRect(30,30,WW-60,6);b.fillRect(30,30,5,WH-60);b.strokeStyle='#4a2c10';b.lineWidth=2;b.strokeRect(30,30,WW-60,WH-60);
      const L3=SU?[['#6a5a1c','#97822c','#c9ae48'],['#7a4a1c','#a8702a','#d99a44']]:[['#17603a','#2a8a4a','#5cc068'],['#1c6a34','#38993f','#7ad060']];for(const sd of[-1,1])for(let i=0;i<26;i++){const X=sd<0?-MX0+q()*(MX0-26):WW+26+q()*(MX0-26);GK.crown(b,X,(i+.5)*WH/26+q()*20,34+q()*18,L3[i%2],q)}}
     for(const B of blocks){if(B.gone||B.kind==='border'||B.kind==='bouncy')continue;const r=B.r,[X,Y,w2,h2]=r,fh=Math.min(8,h2*.35);
      const C3=B.kind==='gold'?['#fff0a0','#e0aa22','#8a5c08']:B.kind==='crack'?['#e8a060','#c9752f','#7a4216']:['#c4c8da','#9398b0','#5a5e76'];
      b.fillStyle=C3[2];rr(r,4);b.fill();b.fillStyle=GK.gr(b,X,Y,X+Math.min(w2,60),Y+h2,C3[0],C3[1]);b.beginPath();b.roundRect(X,Y,w2,h2-fh,4);b.fill();b.save();rr(r,4);b.clip();
      if(B.kind==='crack'){b.strokeStyle='#4a2408';b.lineWidth=2;const lx=w2>h2;b.beginPath();for(let i=0;i<5;i++){const u=(i+.5)/5;if(lx){b.moveTo(X+w2*u-7,Y);b.lineTo(X+w2*u+4,Y+h2*.4);b.lineTo(X+w2*u-3,Y+h2)}else{b.moveTo(X,Y+h2*u-7);b.lineTo(X+w2*.5,Y+h2*u+4);b.lineTo(X+w2,Y+h2*u-4);b.moveTo(X+w2*.5,Y+h2*u+4);b.lineTo(X+w2*.35,Y+h2*u+16)}}b.stroke();b.strokeStyle='#ffd0a066';b.lineWidth=1;b.translate(1.4,1.4);b.stroke()}
      else if(B.kind==='stone'){b.strokeStyle='#5a5e7688';b.lineWidth=1.6;const st=30;for(let u=0,k=0;u<Math.max(w2,h2);u+=st,k++){b.beginPath();if(w2>h2){b.moveTo(X+u,Y);b.lineTo(X+u,Y+h2)}else{b.moveTo(X,Y+u);b.lineTo(X+w2,Y+u);b.moveTo(X+w2*(k%2?.35:.65),Y+u);b.lineTo(X+w2*(k%2?.35:.65),Y+u+st)}b.stroke()}for(let i=0;i<w2*h2/160;i++){b.fillStyle=q()<.5?'#ffffff33':'#3a3e5633';b.beginPath();b.arc(X+q()*w2,Y+q()*h2,.8+q()*1.6,0,7);b.fill()}b.fillStyle=SU?'#a9b84aaa':'#5fbf5acc';for(let i=0;i<w2*h2/1500;i++){b.beginPath();b.ellipse(X+(q()<.5?2:w2-2),Y+q()*h2,3+q()*3,4+q()*7,0,0,7);b.fill()}}
      b.restore();b.strokeStyle='#ffffff88';b.lineWidth=1.6;b.beginPath();b.moveTo(X+2,Y+1.5);b.lineTo(X+w2-2,Y+1.5);b.stroke();b.strokeStyle=B.kind==='crack'?'#4a2408':B.kind==='gold'?'#6a4400':'#3a3e56';b.lineWidth=1.8;rr(r,4);b.stroke()}
     if(!secR){/* pipes stay still, so they are part of the picture */
      (C.pipes||[]).forEach((pp,pi)=>{const K=[['#c9a8ff','#9b6bff','#5f3bc0'],['#ffc080','#ff8a2a','#b04f0a'],['#7fe4f2','#2ab3c9','#13707f']][pi%3];for(const P of[pp.a,pp.b]){b.save();b.translate(P[0],P[1]);b.rotate(Math.atan2(P[3],P[2]));b.fillStyle='#0a2a1a44';b.fillRect(-28,-16,38,46);b.fillStyle=GK.gr(b,0,-20,0,20,K[2],K[0],K[1],K[2]);b.strokeStyle='#1a1030';b.lineWidth=2;b.beginPath();b.rect(-32,-19,26,38);b.fill();b.stroke();b.fillStyle=GK.gr(b,0,-26,0,26,K[2],K[0],K[1],K[2]);b.beginPath();b.roundRect(-8,-26,14,52,5);b.fill();b.stroke();b.fillStyle='#0a0c16';b.beginPath();b.ellipse(5,0,6,20,0,0,7);b.fill();b.strokeStyle=K[0];b.lineWidth=1.5;b.stroke();b.restore()}})}
     return cc};
    const gBall=(X,Y,col,a,v)=>{const Q=SG;Q.spr('soft',X+3,Y+4,BR*3,BR*2.2,0,0,.42*a);Q.put(gbk('ball',24,24,12,12,b=>{b.fillStyle='#fff';b.beginPath();b.arc(0,0,BR+1.6,0,7);b.fill();b.fillStyle=GK.rg(b,0,0,BR,'#ffffff','#e8e8e8','#8c8c8c');b.beginPath();b.arc(0,0,BR,0,7);b.fill();b.fillStyle='#00000026';for(const[u,w]of[[-3,1],[1,-3],[3,3],[-1,5],[5,-1],[-5,-3],[0,1]]){b.beginPath();b.arc(u,w,1,0,7);b.fill()}}),X,Y,1,1,v||0,a,.5,0,GFX.hex(col));Q.spr('disc',X-2.6,Y-3,4,3,-.6,0xffffff,.85*a)};
    let gTr=[],gP=0;const gDots=(x0,y0,x1,y1,n,c2,sz,a0,a1)=>{for(let i=0;i<n;i++){const u=i/(n-1);SG.spr('disc',x0+(x1-x0)*u,y0+(y1-y0)*u,sz,sz,0,c2,a0+(a1-a0)*u)}};
    const gDraw=()=>SG.run(AW,AH,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();Q.ui();Q.grad(0,0,AW,AH,secR?0x07122a:SU?0x5c6a26:0x1f7a40,secR?0x07122a:SU?0x5c6a26:0x1f7a40);
     Q.world(S,OX,OY);const ver=ci+'|'+S.toFixed(3)+(secR?'s':'')+blocks.filter(b=>b.gone).length;Q.picture(Q.big('gd',ver,gGround),-MX0,0,WW+MX0*2,WH,1);
     if(!secR&&!CLF){/* cloud shadows drift over the grass */for(let i=0;i<3;i++){const X=((TT*9+i*430)%1500)-250;Q.spr('puff',X,140+i*130,420,190,i,0x0a2a1a,.13)}}
     if(secR){Q.area('wat',RW[0],RW[1],RW[2],RW[3],{uA:[.08,.42,.80,0],uB:[.16,.70,.90,0]},0);for(const[r,c2]of[[ISL+4,0xe9d08a],[ISL-3,0x4cc96b]])Q.spr('disc',H.x,H.y,r*2,r*2,0,c2,1);Q.light(480,270,260,0x3cf0ff,.35);Q.label('🔱',480,140,22,'#ffd23f',0)}
     /* moving arrows of the boost pads */
     for(const r of C.boost){const cx=r[0]+r[2]/2,cy=r[1]+r[3]/2,ln=r[4]?r[2]:r[3],s=Math.min(r[2],r[3])*.62,rot=Math.atan2(r[5],r[4])-Math.PI/2;Q.light(cx,cy,ln*.6,0x5a90ff,.3);for(let k=0;k<5;k++){const u=(k+TT*1.5%1)/5,d=(u-.5)*ln*.86;Q.spr('chev',cx+r[4]*d,cy+r[5]*d,s,s,rot,0xffd23f,Math.sin(u*Math.PI));Q.spr('chev',cx+r[4]*d,cy+r[5]*d,s*1.25,s*1.25,rot,0xffb020,.35*Math.sin(u*Math.PI),1)}}
     /* hole + flag */
     Q.spr('disc',H.x,H.y,30,26,0,secR?0xffe27a:0xffffff,.9);Q.spr('disc',H.x,H.y+.6,26,22,0,0x10131f,1);Q.spr('disc',H.x,H.y+4,20,12,0,0x05060c,1);if(!inHole){const u=TT*.8%1;Q.spr('thin',H.x,H.y,34+u*44,30+u*36,0,secR?0x3cf0ff:0xffffff,.6*(1-u),1)}
     for(const B of blocks){if(B.kind!=='bouncy')continue;const r=B.r,hh=B.hit>0;B.hit=Math.max(0,(B.hit||0)-1/60);const k=hh?B.hit/.25:0,cx=r[0]+r[2]/2,cy=r[1]+r[3]/2;Q.light(cx,cy,Math.max(r[2],r[3])*.9,0xff5da2,.3+k);if(k)Q.spr('glow',cx,cy,r[2]+90,r[3]+90,0,0xff8ad0,k,1);Q.put(gbk('bn'+r[2]+'_'+r[3],r[2]+8,r[3]+8,r[2]/2+4,r[3]/2+4,b=>{const w=r[2],h=r[3];b.translate(-w/2,-h/2);b.fillStyle='#8a1f56';b.beginPath();b.roundRect(0,0,w,h,8);b.fill();b.fillStyle=GK.gr(b,0,0,0,h,'#ff9ccb','#ff5da2','#e23a86');b.beginPath();b.roundRect(0,0,w,h-3,8);b.fill();b.save();b.clip();b.strokeStyle='#ffffffb0';b.lineWidth=3.4;b.lineCap='round';b.beginPath();if(w>h)for(let i=8;i<w;i+=14){b.moveTo(i,2);b.lineTo(i+6,h-4)}else for(let i=8;i<h;i+=14){b.moveTo(2,i);b.lineTo(w-2,i+6)}b.stroke();b.restore();b.fillStyle='#ffffff99';b.beginPath();b.roundRect(3,2,w-6,2.4,1.2);b.fill();b.strokeStyle='#5a0f38';b.lineWidth=1.8;b.beginPath();b.roundRect(0,0,w,h,8);b.stroke()}),cx,cy,1+k*.12,1+k*.12,0,1,.4)}
     (C.pipes||[]).forEach((pp,pi)=>{pp.flash=Math.max(0,(pp.flash||0)-1/60);const c2=[0xb48bff,0xffa050,0x4ad8ee][pi%3];for(const P of[pp.a,pp.b]){const X=P[0]+P[2]*6,Y=P[1]+P[3]*6;Q.spr('glow',X,Y,60+pp.flash*120,60+pp.flash*120,0,c2,.35+pp.flash*1.2,1);Q.spr('spiral',X+P[2]*2,Y+P[3]*2,P[2]?12:34,P[2]?34:12,0,c2,.5,1)}});
     /* my ball's trail */
     if(moving())gTr.push([ball.x,ball.y]);else gTr.length=0;if(gTr.length>18)gTr.shift();const mc=GFX.hex(ME);for(let i=1;i<gTr.length;i++){const a=gTr[i-1],b=gTr[i],k=i/gTr.length;if(Math.hypot(a[0]-b[0],a[1]-b[1])<60)Q.line(a[0],a[1],b[0],b[1],BR*1.7*k,mc,k*k*.55,1)}
     if(moving()&&!CLF){gP-=dt;if(gP<0){gP=.05;const sd=C.sand.some(r=>inR(r,ball.x,ball.y)),wt=inW(ball.x,ball.y);Q.add({k:wt?'ring':'chunk',l:0,x:ball.x,y:ball.y+3,vx:Q.rn(-30,30),vy:Q.rn(-30,30),s:wt?10:3,s1:wt?34:2,d:.4,c:wt?0xd0f8ff:sd?0xe0c078:SU?0x98ad42:0x3fae5c,a:.8,r:Math.random()*6})}}
     Q.parts(0);
     for(const g of ghosts){const q=gR(ghosts.indexOf(g))||ghostAt(g);if(q.done||secR)continue;gBall(q.x,q.y,g.col,.8,q.roll?TT*8:0)}
     if(!inHole&&!sunk){gBall(ball.x,ball.y,ME,1,moving()?TT*12:0);if(!moving()){const by=ball.y-23+Math.sin(TT*6)*2;Q.spr('glow',ball.x,ball.y,54,54,0,mc,.4+.15*Math.sin(TT*5),1);Q.spr('chev',ball.x,by+3,20,20,0,0xffffff,1);Q.spr('chev',ball.x,by+2,14,14,0,mc,1)}}
     /* the golfer = my real monkey, with a club */
     {const face=(aim&&Math.hypot(aim.x,aim.y)>=10)?(-aim.x>=0?1:-1):(H.x>=mk.x?1:-1);swing=Math.max(0,swing-1/60);const pull=aim?Math.min(1,Math.hypot(aim.x,aim.y)/170):0,ang=(swing>0?-1.2+(1-swing/.35)*2.4:.25+pull*1.3)*face,X=mk.x,Y=mk.y+4,hx=X+face*8,hy=Y-15,dx=-Math.sin(ang),dy=Math.cos(ang),st=mk.walk?Math.abs(Math.sin(TT*14))*2.4:0;Q.spr('soft',X+2,Y+1,34,11,0,0,.45);Q.spr('glow',X,Y-20,60,64,0,0xffffff,.22,1);
      GFX.mon(Q,{i:0,eq:state.eq,x:X,y:Y-st,K:.37,yaw:45,w:0,fx:face,dn:1,H:42});if(!(window.DNC&&window.DNCT&&DNCT(X,Y,42))){if(swing>0)for(let k=1;k<6;k++){const a2=ang-face*k*.16;Q.line(hx-Math.sin(a2)*14,hy+Math.cos(a2)*14,hx-Math.sin(a2)*29,hy+Math.cos(a2)*29,3,0xffffff,.4-.07*k,1)}Q.line(hx,hy-st,hx+dx*27,hy+dy*27-st,3.6,0x2a2a38,1);Q.line(hx,hy-st,hx+dx*27,hy+dy*27-st,2,0xe8ecf4,1);Q.line(hx+dx*27-face*2,hy+dy*27-st,hx+dx*27+face*8,hy+dy*27+1-st,5,0x3a3f4c,1);Q.spr('disc',hx,hy-st,6,6,0,GFX.fur(GFX.im(state.eq,45,0)),1)}}
     /* windmills: house over the gate, cloth blades with their shadow */
     for(const m of C.mills){for(let q=0;q<4;q++){const a=t*m.w+q*Math.PI/2,bl=gbk('bl'+m.L+(q%2),m.L+6,34,0,17,b=>{const L=m.L;b.fillStyle=q%2?'#f4f0e6':'#ff5d5d';b.strokeStyle='#4a2c14';b.lineWidth=2;b.beginPath();b.moveTo(10,-5);b.lineTo(L,-11);b.lineTo(L,11);b.lineTo(10,5);b.closePath();b.fill();b.save();b.clip();b.fillStyle=GK.gr(b,0,-11,0,11,'#ffffff66','#ffffff00','#00000044');b.fillRect(0,-12,L,24);b.strokeStyle='#4a2c1466';b.lineWidth=1.4;for(let X=18;X<L;X+=13){b.beginPath();b.moveTo(X,-12);b.lineTo(X,12);b.stroke()}b.restore();b.stroke();b.strokeStyle='#6b421c';b.lineWidth=4;b.beginPath();b.moveTo(2,0);b.lineTo(L,0);b.stroke();b.strokeStyle='#b98550';b.lineWidth=1.4;b.beginPath();b.moveTo(2,-.8);b.lineTo(L,-.8);b.stroke()});Q.put(bl,m.x+9,m.y+13,1,1,a,.28,0,0,0);m._b=m._b||[];m._b[q]=[bl,a]}
      for(const[b,a]of m._b)Q.put(b,m.x,m.y,1,1,a,1,.6);Q.put(gbk('hub',44,44,22,22,b=>{b.fillStyle=GK.rg(b,0,0,17,'#fffaf0','#e8e2d0','#a89c80');b.strokeStyle='#5a3418';b.lineWidth=3;b.beginPath();b.arc(0,0,16,0,7);b.fill();b.stroke();b.fillStyle=GK.rg(b,0,0,7,'#d99a5a','#8a5a2b','#4a2c14');b.beginPath();b.arc(0,0,7,0,7);b.fill()}),m.x,m.y,1,1,0,1,.5);if(m.cool>t)Q.spr('glow',m.x,m.y,150,150,0,0xffffff,(m.cool-t)*2,1)}
     /* the flag stands above everything on the grass */
     {const fx=H.x,fy=H.y,fc=secR?0x3cf0ff:0xff3b3b;Q.line(fx+2,fy+2,fx+30,fy+16,3,0x000000,.22);Q.line(fx,fy,fx,fy-63,4,0x3a3e56,1);Q.line(fx,fy,fx,fy-63,2.4,0xffffff,1);Q.spr('disc',fx,fy-64,6,6,0,0xffd23f,1);for(let j=0;j<6;j++){const a=j/6,b=(j+1)/6,ya=Math.sin(TT*6-j*.9)*3*a,yb=Math.sin(TT*6-j*.9-.9)*3*b;Q.quad(Q.C.px,fx+a*36,fy-62+ya+a*10,fx+b*36,fy-62+yb+b*10,fx+b*36,fy-41+yb-b*10,fx+a*36,fy-41+ya-a*10,fc,1,0,0,.12*(1+Math.sin(TT*6-j*.9)))}}
     /* aim */
     if(aim&&!moving()){const L=Math.hypot(aim.x,aim.y);if(L>=10){const ux=-aim.x/L,uy=-aim.y/L,pw=L/170,pc=pw>.8?0xff4a3a:pw>.5?0xffd23f:0x7cff8a;gDots(ball.x+aim.x,ball.y+aim.y,ball.x,ball.y,Math.max(3,L/9|0),0xffffff,4,.9,.3);Q.spr('disc',ball.x+aim.x,ball.y+aim.y,12,12,0,0xffffff,1);for(let i=1;i<=9;i++){const d=14+i*14*pw*1.6;Q.spr('disc',ball.x+ux*d,ball.y+uy*d,8.5-i*.45,8.5-i*.45,0,pc,1-i/11);Q.spr('glow',ball.x+ux*d,ball.y+uy*d,22,22,0,pc,.5*(1-i/11),1)}Q.grad(ball.x-26,ball.y+15,52,10,0x10131f,0x10131f,.75);Q.grad(ball.x-24,ball.y+17,48*pw,6,0xffffff,pc,1);Q.grad(ball.x-24,ball.y+17,48*pw,6,pc,pc,.75)}}
     Q.parts();if(SU){Q.ui();Q.spr('glow',AW*.95,0,AW*.9,AH*1.1,0,0xffb060,.20,1)}Q.world(S,OX,OY);Q.texts()});
    const draw=()=>{const OLD=!(SG&&SG.ok&&gDraw());x.setTransform(dpr,0,0,dpr,0,0);if(OLD){x.fillStyle='#173d26';x.fillRect(0,0,AW,AH)}else x.clearRect(0,0,AW,AH);x.setTransform(dpr*S,0,0,dpr*S,dpr*OX,dpr*OY);if(OLD){
     // grass with stripes
     if(secR){x.fillStyle='#07122a';x.fillRect(0,0,WW,WH);const fl=x.createLinearGradient(0,180,0,380);fl.addColorStop(0,'#3aa88a');fl.addColorStop(1,'#1f6a5a');x.fillStyle=fl;x.fillRect(320,180,320,200);x.strokeStyle='#5ff0ff33';x.lineWidth=2;for(let yy=195;yy<380;yy+=18){x.beginPath();for(let xx=320;xx<=640;xx+=8)x[xx===320?'moveTo':'lineTo'](xx,yy+Math.sin(xx/22+t*2+yy)*3);x.stroke()}
      x.fillStyle='#ffd23f';x.font='700 22px GalG,GalSans,sans-serif';x.textAlign='center';x.globalAlpha=.85;x.fillText('🔱',480,140);x.globalAlpha=1;
      x.fillStyle='#1d8fe0';x.fillRect(RW[0],RW[1],RW[2],RW[3]);x.strokeStyle='#bff8ff88';x.lineWidth=2;for(let yy=RW[1]+12;yy<RW[1]+RW[3];yy+=16){x.beginPath();for(let xx=RW[0];xx<=RW[0]+RW[2];xx+=6)x[xx===RW[0]?'moveTo':'lineTo'](xx,yy+Math.sin(xx/12+t*3+yy)*2.5);x.stroke()}
      x.fillStyle='#e9d08a';x.beginPath();x.arc(H.x,H.y,ISL+3,0,7);x.fill();x.fillStyle='#4cc96b';x.beginPath();x.arc(H.x,H.y,ISL-3,0,7);x.fill()}
     else{x.fillStyle='#4cc96b';x.fillRect(0,0,WW,WH);x.fillStyle='#45bb63';for(let i=0;i<WW;i+=80)x.fillRect(i,0,40,WH)}
     for(const r of C.sand){x.fillStyle='#ecd18c';x.beginPath();x.roundRect(r[0],r[1],r[2],r[3],26);x.fill();x.fillStyle='#d6b767';for(let i=0;i<r[2]*r[3]/500;i++){const sx=r[0]+12+((i*53)%(r[2]-24)),sy=r[1]+10+((i*97)%(r[3]-20));x.fillRect(sx,sy,2,2)}}
     for(const r of C.boost){x.fillStyle='#2f6bff55';x.beginPath();x.roundRect(r[0],r[1],r[2],r[3],10);x.fill();x.strokeStyle='#ffd23f';x.lineWidth=5;x.lineCap='round';
      const ph=(t*1.5)%1;for(let k=-1;k<8;k++){const u=(k+ph)/7;if(u<0||u>1)continue;const cx=r[0]+r[2]/2+(r[4]?(u-.5)*r[2]*.85:0),cy=r[1]+r[3]/2+(r[5]?(u-.5)*r[3]*.85*-r[5]*-1:0),s=Math.min(r[2],r[3])*.28;
       x.globalAlpha=Math.sin(u*Math.PI);x.beginPath();if(r[4]){x.moveTo(cx-s*.5*r[4],cy-s);x.lineTo(cx+s*.5*r[4],cy);x.lineTo(cx-s*.5*r[4],cy+s)}else{x.moveTo(cx-s,cy-s*.5*r[5]);x.lineTo(cx,cy+s*.5*r[5]);x.lineTo(cx+s,cy-s*.5*r[5])}x.stroke()}x.globalAlpha=1}
     // the hole with a flag and a cheering monkey face on it
     x.fillStyle='#1d2340';x.beginPath();x.ellipse(H.x,H.y,13,11,0,0,7);x.fill();x.fillStyle='#0008';x.beginPath();x.ellipse(H.x,H.y+2,10,7,0,0,7);x.fill();
     x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(H.x,H.y);x.lineTo(H.x,H.y-62);x.stroke();x.fillStyle=secR?'#3cf0ff':'#ff3b3b';x.beginPath();x.moveTo(H.x,H.y-62);x.lineTo(H.x+34,H.y-52+Math.sin(t*4)*3);x.lineTo(H.x,H.y-42);x.fill();
     for(const bl of blocks){if(bl.gone)continue;const r=bl.r;
      if(bl.kind==='border'){rect(r,'#8a5a2b');x.fillStyle='#a8743d';x.fillRect(r[0],r[1],r[2],4)}
      else if(bl.kind==='gold'){x.save();x.shadowColor='#3cf0ff';x.shadowBlur=10;rect(r,'#e0aa22');x.restore();x.fillStyle='#ffe27a';x.fillRect(r[0],r[1],r[2],4);x.strokeStyle='#a8740c';x.lineWidth=2;x.strokeRect(r[0]+1,r[1]+1,r[2]-2,r[3]-2)}
      else if(bl.kind==='stone'){rect(r,'#8a8fa8');x.fillStyle='#a3a8c0';x.fillRect(r[0],r[1],r[2],5);x.strokeStyle='#6f748c';x.lineWidth=2;x.strokeRect(r[0]+1,r[1]+1,r[2]-2,r[3]-2)}
      else if(bl.kind==='crack'){rect(r,'#c9752f');x.strokeStyle='#6b3a14';x.lineWidth=2;x.strokeRect(r[0]+1,r[1]+1,r[2]-2,r[3]-2);x.beginPath();const lx=r[2]>r[3];
       for(let i=0;i<4;i++){const u=(i+.5)/4;if(lx){x.moveTo(r[0]+r[2]*u-6,r[1]+2);x.lineTo(r[0]+r[2]*u+4,r[1]+r[3]/2);x.lineTo(r[0]+r[2]*u-3,r[1]+r[3]-2)}else{x.moveTo(r[0]+2,r[1]+r[3]*u-6);x.lineTo(r[0]+r[2]/2,r[1]+r[3]*u+4);x.lineTo(r[0]+r[2]-2,r[1]+r[3]*u-3)}}x.stroke()}
      else if(bl.kind==='bouncy'){const h=bl.hit>0;bl.hit=Math.max(0,(bl.hit||0)-1/60);x.fillStyle=h?'#ff9ed0':'#ff5da2';x.beginPath();x.roundRect(r[0]-(h?2:0),r[1]-(h?2:0),r[2]+(h?4:0),r[3]+(h?4:0),8);x.fill();
       x.strokeStyle='#fff8';x.lineWidth=3;x.beginPath();if(r[2]>r[3])for(let i=10;i<r[2]-6;i+=14){x.moveTo(r[0]+i,r[1]+3);x.lineTo(r[0]+i+6,r[1]+r[3]-3)}else for(let i=10;i<r[3]-6;i+=14){x.moveTo(r[0]+3,r[1]+i);x.lineTo(r[0]+r[2]-3,r[1]+i+6)}x.stroke()}}
     if(SECG&&!secR){rect([WW-30,GY0-1,30,GY1-GY0+2],'#8a5a2b')}
     // pipes: a wide pipe coming out of the wall with a dark opening; partners share a colour
     (C.pipes||[]).forEach((pp,pi)=>{const col=['#9b6bff','#ff8a2a','#2ab3c9'][pi%3],dk=['#5f3bc0','#c45f10','#1a7f90'][pi%3];pp.flash=Math.max(0,(pp.flash||0)-1/60);
      for(const A of [pp.a,pp.b]){x.save();x.translate(A[0],A[1]);x.rotate(Math.atan2(A[3],A[2]));
       x.fillStyle=dk;x.fillRect(-30,-21,26,42);x.fillStyle=col;x.fillRect(-30,-19,24,38);x.fillStyle='#ffffff40';x.fillRect(-30,-15,24,6);
       x.fillStyle=pp.flash>0?'#fff':col;x.strokeStyle=dk;x.lineWidth=3;x.beginPath();x.roundRect(-8,-26,14,52,5);x.fill();x.stroke();
       x.fillStyle='#10131f';x.beginPath();x.ellipse(5,0,6,20,0,0,7);x.fill();x.restore()}});
     // windmill: a little house over the gate, then the turning blades
     for(const m of C.mills){x.fillStyle='#e8e2d0';x.beginPath();x.arc(m.x,m.y,16,0,7);x.fill();x.strokeStyle='#8a5a2b';x.lineWidth=3;x.stroke();
      for(let q=0;q<4;q++){const a=t*m.w+q*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);x.save();x.translate(m.x,m.y);x.rotate(a);x.fillStyle=q%2?'#fff':'#ff5d5d';x.strokeStyle='#5a3418';x.lineWidth=2;
       x.beginPath();x.moveTo(10,-5);x.lineTo(m.L,-11);x.lineTo(m.L,11);x.lineTo(10,5);x.closePath();x.fill();x.stroke();x.restore()}
      x.fillStyle='#5a3418';x.beginPath();x.arc(m.x,m.y,6,0,7);x.fill()}
     // aim: dotted guide and a power bar
     if(aim&&!moving()){const L=Math.hypot(aim.x,aim.y);if(L>=10){const ux=-aim.x/L,uy=-aim.y/L,pw=L/170;
       x.strokeStyle='#ffffffcc';x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.moveTo(ball.x,ball.y);x.lineTo(ball.x+aim.x,ball.y+aim.y);x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.beginPath();x.arc(ball.x+aim.x,ball.y+aim.y,5,0,7);x.fill();x.fillStyle='#fff';for(let i=1;i<=7;i++){x.globalAlpha=1-i/9;x.beginPath();x.arc(ball.x+ux*(14+i*14*pw*1.6),ball.y+uy*(14+i*14*pw*1.6),3,0,7);x.fill()}x.globalAlpha=1;
       x.fillStyle='#0006';x.fillRect(ball.x-24,ball.y+16,48,7);x.fillStyle=pw>.8?'#ff3b3b':pw>.5?'#ffd23f':'#7cff8a';x.fillRect(ball.x-24,ball.y+16,48*pw,7)}}
     // golfer monkey with a club; the club swings on every hit
     {const fx2=mk.x,fy=mk.y,face=(aim&&Math.hypot(aim.x,aim.y)>=10)?(-aim.x>=0?1:-1):(H.x>=mk.x?1:-1),wk=mk.walk?Math.sin(t*16):0;swing=Math.max(0,swing-1/60);
      x.save();x.translate(fx2,fy);DNCP(x,0,4,40);x.scale(face,1);x.lineCap='round';
      x.strokeStyle='#5a3418';x.lineWidth=4;x.beginPath();x.moveTo(-3,-8);x.lineTo(-4+wk*4,4);x.moveTo(3,-8);x.lineTo(4-wk*4,4);x.stroke();FEET(x,[[-4+wk*4,4],[4-wk*4,4]],.85);
      x.strokeStyle='#7a4a24';x.lineWidth=3;x.beginPath();x.moveTo(-6,-12);x.quadraticCurveTo(-18,-10,-15,-22);x.stroke();
      x.fillStyle='#7a4a24';x.beginPath();x.ellipse(0,-17,8,10,0,0,7);x.fill();SKF(x,7,undefined);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(1,-15,4.5,6.5,0,0,7);x.fill();
      // club: held in both hands, swung back while aiming and forward on the hit
      const pull=aim?Math.min(1,Math.hypot(aim.x,aim.y)/170):0,ang=swing>0?-1.2+ (1-swing/.35)*2.4:.25+pull*1.3;
      x.save();x.translate(4,-18);x.rotate(ang);x.strokeStyle='#d9d9e8';x.lineWidth=2.5;x.beginPath();x.moveTo(0,0);x.lineTo(0,26);x.stroke();x.fillStyle='#4a4f5c';x.fillRect(-1,24,9,4);
      x.strokeStyle='#7a4a24';x.lineWidth=4;x.beginPath();x.moveTo(-4,-4);x.lineTo(0,2);x.stroke();x.restore();
      const hy=-31;x.fillStyle='#7a4a24';x.beginPath();x.arc(-8,hy,4,0,7);x.arc(8,hy,4,0,7);x.arc(0,hy,9,0,7);x.fill();SKF(x,7,undefined);x.fillStyle='#e8b98a';x.beginPath();x.arc(-8,hy,2,0,7);x.arc(8,hy,2,0,7);x.fill();
      x.beginPath();x.moveTo(-6,hy-1);x.quadraticCurveTo(-3,hy-6,0,hy-2);x.quadraticCurveTo(3,hy-6,6,hy-1);x.quadraticCurveTo(7,hy+7,0,hy+8);x.quadraticCurveTo(-7,hy+7,-6,hy-1);x.fill();
      x.fillStyle='#1d2340';x.beginPath();x.arc(-2.5,hy-.5,1.3,0,7);x.arc(2.5,hy-.5,1.3,0,7);x.fill();x.strokeStyle='#1d2340';x.lineWidth=1.1;x.beginPath();x.arc(0,hy+3,2.3,.3,2.8);x.stroke();
      if(!gear(x,0,hy,9,true,undefined,['hand'])){x.fillStyle=ME;x.beginPath();x.ellipse(0,hy-8,9,3,0,0,7);x.fill();x.fillRect(-6,hy-13,12,5)}x.restore()}}
     // shots left
     for(let i=0;i<SHOTS;i++){x.fillStyle=i<SHOTS-strokes?'#fff':'#ffffff33';x.beginPath();x.arc(52+i*20,52,7,0,7);x.fill()}
     // rivals' balls, a little see-through, then my ball in my colour with a marker over it
     if(c.live){/* user 2026-12-10: cards show shots left, or the finish */const GH=(dn,n)=>dn?`<span class="shl">סיים ב־</span><span class="shk">${n} חבטות</span>`:`<span class="shl">נותרו</span><span class="shk">${SHOTS-n}</span>`;c.live(GH(inHole,strokes),0);ghosts.forEach((g,j)=>{const RG=gR(j),q=RG||ghostAt(g),n=RG?RG.n:g.shots.filter(s=>t>=s.t).length;c.live(GH(q.done,n),j+1)})}
     for(const g of ghosts){const q=gR(ghosts.indexOf(g))||ghostAt(g);if(!OLD||q.done||secR)continue;x.globalAlpha=.75;x.fillStyle='#0003';x.beginPath();x.ellipse(q.x+2,q.y+3,BR,BR*.7,0,0,7);x.fill();x.fillStyle=g.col;x.beginPath();x.arc(q.x,q.y,BR,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();x.globalAlpha=1}
     if(!inHole&&(sunk||!OLD)){}else if(!inHole){x.fillStyle='#0003';x.beginPath();x.ellipse(ball.x+2,ball.y+3,BR,BR*.7,0,0,7);x.fill();x.fillStyle=ME;x.beginPath();x.arc(ball.x,ball.y,BR,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
      if(!moving()){const by=ball.y-22+Math.sin(t*6)*2;x.fillStyle=ME;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(ball.x,by+9);x.lineTo(ball.x-7,by);x.lineTo(ball.x+7,by);x.closePath();x.fill();x.stroke()}}
     else{inHole+=1/60;x.fillStyle='#ffd23f';x.font='700 30px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';const y=H.y-80-inHole*20;x.strokeText('בחור!',H.x,y);x.fillText('בחור!',H.x,y)}
     if(WT.on&&WT.live(WT.i)){const g=ghosts[WT.i],o=gR(WT.i)||ghostAt(g),r=BR+8+Math.sin(t*5)*2,up=o.y<60?1:-1;x.lineWidth=6;x.strokeStyle='#1d2340';x.beginPath();x.arc(o.x,o.y,r,0,7);x.stroke();x.lineWidth=3;x.strokeStyle=g.col;x.stroke();x.font='700 20px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=5;x.strokeStyle='#1d2340';x.fillStyle=g.col;const nx=Math.max(70,Math.min(WW-70,o.x)),ny=o.y+(up>0?r+22:-r-8);x.strokeText(PLAYERS[WT.i+1].name,nx,ny);x.fillText(PLAYERS[WT.i+1].name,nx,ny)}
    for(const f of fx){f.life-=1/60;f.x+=f.vx/60;f.y+=f.vy/60;f.vx*=.95;f.vy*=.95;x.globalAlpha=Math.max(0,f.life/.8);x.fillStyle=f.col;x.fillRect(f.x,f.y,f.sz,f.sz);x.globalAlpha=1}fx=fx.filter(f=>f.life>0);
     if(msg&&msg.txt){msg.t-=1/60;x.globalAlpha=Math.min(1,msg.t*2);x.font='700 26px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#fff';x.strokeText(msg.txt,WW/2,70);x.fillText(msg.txt,WW/2,70);x.globalAlpha=1;if(msg.t<=0)msg=null}
     if(t<2.5){x.globalAlpha=Math.min(1,(2.5-t)*1.5);x.font='700 34px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText('מסלול: '+C.name,WW/2,WH/2);x.fillText('מסלול: '+C.name,WW/2,WH/2);x.globalAlpha=1}};
    const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const dt=Math.min(.034,(now-last2)/1000);last2=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
     if(!ended){t+=dt;for(let k=0;k<6;k++)if(!inHole)step(dt/6);if(c.room)c.room.pos({x:ball.x,y:ball.y,h:inHole?1:0,n:strokes});
      if(!ended&&!moving()){if(strokes>=SHOTS&&!secR)finish(false);else{
       // walk to the ball around walls and bumpers (user: the monkey may not cross anything the ball can't)
       /* user 2026-12-10: a windmill can throw a ball that had already stopped; the monkey used to keep walking to the old spot and hit from there. Now a moved ball = new route to where it really is */
       if(!mk.path||Math.hypot(ball.x-mk.bx,ball.y-mk.by)>4){mk.path=route(mk.x,mk.y);mk.bx=ball.x;mk.by=ball.y}
       if(mk.path.length){mk.walk=true;let left=520*dt;while(left>0&&mk.path.length){const q=mk.path[0],dd=Math.hypot(q.x-mk.x,q.y-mk.y);if(dd<=left){mk.x=q.x;mk.y=q.y;left-=dd;mk.path.shift()}else{mk.x+=(q.x-mk.x)/dd*left;mk.y+=(q.y-mk.y)/dd*left;left=0}}}
       else mk.walk=false}}
      if(!ended){c.info(`מסלול: ${C.name} · חבטות: ${strokes}/${SHOTS}${ready()?' · משכו אחורה מהכדור':''}`)}}
     else if(c.room){t+=dt;WT.tick(dt);if(!c.alive()){if(SG)SG.free();return}c.room.pos({x:ball.x,y:ball.y,h:inHole?1:0,n:strokes,e:1})}
     draw();requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
