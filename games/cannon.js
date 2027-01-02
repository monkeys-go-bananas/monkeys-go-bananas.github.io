/* mini-game "cannon": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {PLAYERS,FX,STG,rnd,SFX,pinfo,SKF,FEET,gear,mhead}=__K;
/* CANNON 3, the rules (user 2026-12-31): one sky for all, hold = dive, bouncers get rare with the distance. No drawing here: node sim.js runs the same text */
const C3=seed=>{
 const G=14,CAP=62;/* after CAP seconds the air slowly gets heavier, so that a flight ends by about 75 s */
 const rg=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const q=rg(seed|0),rn=(a,b)=>a+q()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(P,x)=>{for(let i=1;i<P.length;i++)if(x<P[i][0]){const[a,u]=P[i-1],[b,v]=P[i];return u+(v-u)*(x-a)/(b-a)}return P[P.length-1][1]};
 const END=12000;
 /* how hard: 0 at the cannon, 1 from 2600 m on */const hard=x=>cl(x/2600,0,1);
 /* bouncers: on the water and in the sky. many at the start, almost none far away */
 const gap=x=>lerp([[0,25],[350,32],[800,60],[1400,112],[2200,175],[3600,250]],x),half=x=>lerp([[0,8.8],[1000,7.8],[2600,6.4]],x);
 const BN=[],HOT=[],IT=[],BIRD=[],ANV=[];
 {let x=30;while(x<END){const sky=q()<(x<1000?.42:.34),st=sky&&q()<.28;BN.push({x,x0:x,y:sky?(st?rn(26,46):rn(9,34)):0,w:half(x),st:st?1:0,mv:x>1300&&q()<cl((x-1300)/2200,0,.6)?rn(5,11):0,ph:q()*6.28});x+=gap(x)*rn(.72,1.28)}}
 /* columns of hot air, wide enough to do something in them */
 {let x=rn(420,560);while(x<END){HOT.push({x,w:rn(30,38),h:rn(62,78)});x+=rn(520,760)*(1+hard(x)*.3)}}
 /* things to catch: far apart */
 {const K=['glider','boots','can','beans'];/* the rope is out (user 31.12, 16:06) */let bag=[],x=rn(190,250),was='';while(x<END){if(!bag.length){bag=K.slice();for(let i=3;i>0;i--){const j=q()*(i+1)|0;[bag[i],bag[j]]=[bag[j],bag[i]]}if(bag[0]===was)bag.push(bag.shift());}IT.push({x,y:rn(14,40),k:was=bag.shift()});x+=rn(245,355)}}
 {let x=rn(330,420);while(x<END){BIRD.push({x,y:rn(14,60),ph:q()*6});x+=rn(170,300)*(1.15-hard(x)*.35)}x=rn(1000,1250);while(x<END){ANV.push({x,y:rn(16,58)});x+=rn(420,700)}}
 const near=(L,x)=>{let a=0,b=L.length;while(a<b){const m=a+b>>1;L[m].x<x?a=m+1:b=m}return a};
 const bx=(b,T)=>b.mv?b.x0+Math.sin(T*.9+b.ph)*b.mv:b.x;
 const body=o=>({x:0,y:0,vx:0,vy:0,T:0,air:0,st:'wait',dv:0,dz:0,rz:0,ga:0,hT:0,rel:9,late:0,got:new Set(),n2:0,ctl:'',cT:0,taps:0,boots:0,beans:0,heavy:0,free:0,pull:null,drag:0,hi:0,vM:0,cd:0,hot:0,d:0,...o});
 const fire=(b,a,p,k=1)=>{const v=(35+24*Math.min(1,p))*(p>=.96?1.07:1)*k;b.x+=Math.cos(a)*3.4;b.y=3.2+Math.sin(a)*3.4;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.st='fly';b.dv=b.hT=b.dz=b.rz=0;b.rel=9};
 /* the glider: goes up at a steady rate; a held finger lowers its nose little by little, letting go raises it (user 31.12, 15:18) */
 const GUP=7.5,GDN=24,nose=(ga,hd,u,dt)=>cl(ga+(hd?-1.9*(1-u*.25):2.5)*dt,-1,1),climb=(vy,ga,dt)=>{const w=ga*(ga>0?GUP:GDN);return vy+(w-vy)*Math.min(1,dt*(vy>w&&vy>GUP?1.5:6))};
 /* the dive: grows as long as the finger is down */const grow=hT=>Math.min(1,.28+hT*1.05);
 /* every control thing pushes the one before it out at once; boots and beans wait quietly */
 const take=(b,k)=>{if(k==='boots')b.boots=1;else if(k==='beans')b.beans=1;else{b.ctl=k;b.cT=k==='glider'?5:k==='can'?2:4.6;b.dz=0;b.ga=cl(b.vy/(b.vy>0?GUP:GDN),-1,1);b.taps=0}};
 const burp=b=>{if(!b.beans||b.st!=='fly')return 0;b.beans=0;b.heavy=0;b.dz=0;b.vy=Math.max(b.vy,0)*.5+29;return 1};
 /* the rope: at = the way from me to the other one. It pulls us together: I get faster, the other one slower */
 const pullMe=(b,gap)=>{b.ctl='';const T=1.2+Math.min(.8,gap/600);b.pull={t:T,v:Math.min(320,gap*.62)/T};b.vy=Math.max(b.vy,6)},pullHim=(b,gap)=>{b.drag=1.3;b.dragV=Math.min(45,gap*.2)/1.3};
 /* one step. inp: h = finger down, u = -1 (finger went down) .. 1 (up). ev(name,data) tells what happened */
 const step=(b,dt,inp,ev)=>{if(b.st!=='fly')return;b.T+=dt;const H=hard(b.x),gl=b.ctl==='glider',cn=b.ctl==='can',i0=near(HOT,b.x-50);
  let hot=null;for(let i=i0;i<HOT.length&&HOT[i].x<b.x+50;i++){const o=HOT[i];if(Math.abs(b.x-o.x)<o.w&&b.y<o.h)hot=o}b.hot=hot?1:0;
  const u=inp.u||0,hd=inp.h&&!cn;if(hd){if(!b.hT)b.rz=0;b.hT+=dt}else{if(b.hT>.2)b.rel=0;b.hT=0}b.rel+=dt;
  /* the hand answers slower the farther one is */
  const want=hd?grow(b.hT)*(u<=0?1-u*.22:Math.max(0,1-u*1.8)):0,lag=(gl||hot)?.05:.05+.14*H;b.dv+=(want-b.dv)*Math.min(1,dt/lag);
  const up=hd&&u>.4?(u-.4)/.6:0,ctl=gl?2.6:hot?2.2:1;
  let g=G*(1+Math.max(0,b.T-CAP)*.06);if(b.heavy)g*=1.9;if(cn)g*=.34;
  const dd=gl?0:b.dv*52;let ay=-g-dd+up*2.2*ctl;
  if(hot)ay+=b.dv>.5?18:cl((26-b.vy)*2.2,0,44);
  if(H>.35&&!gl&&!hot)ay+=Math.sin(b.T*1.7+seed%7)*Math.sin(b.T*.63)*7*(H-.35);
  if(gl){b.ga=nose(b.ga,hd,u,dt);b.vy=climb(b.vy,b.ga,dt)+(hot&&!hd?22*dt:0)}else{b.vy+=ay*dt;b.dz+=dd*dt;
   /* letting go gives back what the dive took: the flight goes on as if there was no dive, never higher */if(!hd&&b.dz>0){const q=b.dz*Math.min(1,dt/.2);b.dz-=q;b.rz+=q;b.vy+=q}}if(cn&&b.vy<-9)b.vy+=(-9-b.vy)*Math.min(1,dt*5);if(b.vy<-66){b.dz=Math.max(0,b.dz-(-66-b.vy));b.vy=-66}
  /* forward: a dive gains a little, the air takes it back */
  b.free=Math.max(0,b.free-dt);const base=(cn?30:gl?39+(5-b.cT)*2.6+Math.max(0,-b.ga)*7:36)*(b.heavy?.7:1);b.vx+=((gl?0:b.dv*7)-(b.vx-base)*(b.vx>base?(b.free>0?.02:.10):.55))*dt;b.vx=Math.max(b.vx,12);
  let mx=b.vx;if(b.pull){mx+=b.pull.v;b.vy+=g*.6*dt;if((b.pull.t-=dt)<=0)b.pull=null}if(b.drag>0){b.drag-=dt;mx=Math.max(8,mx*.75-b.dragV)}
  const y0=b.y;b.x+=mx*dt;b.y+=b.vy*dt;if(b.y>118){b.y=118;b.vy=Math.min(b.vy,0)}b.hi=Math.max(b.hi,b.y);b.vM=Math.max(b.vM,Math.hypot(b.vx,b.vy))/* the pull of the rope is no record of speed */;b.mx=mx;b.cd-=dt;
  if(b.ctl){b.cT-=dt;if(b.cT<=0){const k=b.ctl;b.ctl='';if(k==='can'){const p=Math.min(1,b.taps/13);b.vx=Math.max(b.vx,36)+30+42*p;b.vy=Math.max(b.vy*.3,0)+14+20*p;b.free=1.6;b.heavy=0;ev&&ev('pop',p)}else ev&&ev('off',k)}}
  if(b.late>0){b.late-=dt;if(!inp.h){b.late=0;b.vy*=1.1;b.vx+=5;ev&&ev('perfect')}}
  /* touch a bouncer. The ones in the sky work from below and from the side too, as in the old cannon (user 31.12, 16:05): always a push up, never a brake */
  if(b.cd<=0){for(let i=near(BN,b.x-24);i<BN.length&&BN[i].x<b.x+24;i++){const o=BN[i],oy=o.y||.6;
    if(o.y&&(b.vy>=0||b.y<oy)&&Math.abs(b.y-oy)<2.6&&Math.abs(b.x-bx(o,b.air0+b.T))<o.w+1&&!(b.vy<0&&y0>=oy-.2)){const a=Math.abs(b.vy);let v=Math.max(a+(o.st?9:5),(o.st?31:22)+.22*a),pf=0;if(b.boots){v=Math.max(v*1.22,52);b.vx+=8;b.boots=0;pf=2}b.vy=v;b.vx=Math.max(b.vx,34)+4;b.heavy=0;b.dv=b.dz=b.rz=0;if(b.ctl==='glider')b.ga=1;b.cd=.35;b.rel=9;ev&&ev('bounce',{o,i,pf,up:1});break}
    if(b.vy>=0)continue;if(y0<oy-.2||b.y>oy||Math.abs(b.x-bx(o,b.air0+b.T))>o.w+2.2)continue;
    const vi=-b.vy+(b.rel<.2?b.rz:0);let v=(o.st?31:22)+.22*vi,pf=0;if(b.rel<.2)pf=1;else if(inp.h&&b.hT>.2)b.late=.13;if(pf){v*=1.1;b.vx+=5}if(b.boots){v=Math.max(v*1.22,52);b.vx+=8;b.boots=0;pf|=2}b.y=oy;b.vy=v;b.vx=Math.max(b.vx,34)+4;b.heavy=0;b.dv=b.dz=b.rz=0;if(b.ctl==='glider')b.ga=1;b.cd=.2;b.rel=9;ev&&ev('bounce',{o,i,pf});break}}
  /* the water itself */
  if(b.y<=0&&b.vy<0){if(b.boots){b.boots=0;b.y=.1;b.vy=50;b.vx=Math.max(b.vx,36)+8;b.heavy=0;b.dv=b.dz=b.rz=0;if(b.ctl==='glider')b.ga=1;b.cd=.2;ev&&ev('boots')}
   else{b.y=0;b.d=Math.max(b.d,b.x);b.ctl='';b.pull=null;b.drag=0;b.beans=b.heavy=0;/* whose first flight ended before 1,000 m gets one more, weaker shot, once (user 31.12, 16:16) */if(!b.n2&&b.d<1000){b.n2=1;b.st='second';b.sT=0;b.vx=b.vy=0}else b.st='done';ev&&ev('water');return}}
  /* catch things */
  for(let i=near(IT,b.x-6);i<IT.length&&IT[i].x<b.x+6;i++){const o=IT[i];if(b.got.has(o)||Math.hypot(b.x-o.x,b.y-o.y)>7)continue;b.got.add(o);take(b,o.k);ev&&ev('got',o)}
  for(let i=near(BIRD,b.x-5);i<BIRD.length&&BIRD[i].x<b.x+5;i++){const o=BIRD[i];if(b.got.has(o)||Math.hypot(b.x-o.x,b.y-o.y)>4)continue;b.got.add(o);b.vx*=.72;b.vy=Math.min(b.vy,-3);ev&&ev('bird',o)}
  for(let i=near(ANV,b.x-5);i<ANV.length&&ANV[i].x<b.x+5;i++){const o=ANV[i];if(b.got.has(o)||Math.hypot(b.x-o.x,b.y-o.y)>4)continue;b.got.add(o);b.heavy=1;b.vx*=.6;b.vy=Math.min(b.vy,-5);ev&&ev('anvil',o)}
 };
 /* the hand of a computer rival: it sees the bouncers ahead, picks one and dives in time. skill 0..1 = how exact it is */
 const land=(b,y,dive)=>{let x=b.x,Y=b.y,vx=b.vx,vy=b.vy,dv=b.dv,ga=b.ga,t=0;const lag=.05+.14*hard(x),gt=b.ctl==='glider'?b.cT:0;while(t<9){t+=.05;dv+=((dive?grow(b.hT+t):0)-dv)*Math.min(1,.05/lag);if(t<gt){ga=nose(ga,dive,0,.05);vy=climb(vy,ga,.05)}else vy+=(-G*(b.heavy?1.9:1)-dv*52)*.05;if(vy<-66)vy=-66;vx+=(dv*7-(vx-36)*.1)*.05;x+=vx*.05;Y+=vy*.05;if(vy<0&&Y<=y)return[x,t]}return[x,9]};
 const mind=(sd,skill)=>{const r=rg(sd);let nx=0,h=false,er=0,cut=0,tp=0,tgt=null,it=null;return(b)=>{const o={h:false,u:0,tap:0,burp:0};if(b.st!=='fly')return o;
  if(b.ctl==='can'){tp-=1/30;if(tp<=0){tp=.12+.16*(1-skill)+r()*.06;o.tap=1}h=false;return o}
  if(b.beans&&b.vy<-14&&b.y<13+r()*4){const[x]=land(b,.6,false);let ok=0;for(let i=near(BN,x-12);i<BN.length&&BN[i].x<x+12;i++)if(!BN[i].y&&Math.abs(BN[i].x-x)<BN[i].w)ok=1;if(!ok&&!b.boots&&r()<.25+.6*skill)o.burp=1}
  nx-=1/30;
  /* a thing to catch on the way: it dives through it when it can */
  if(it){if(b.x>it.x+1||b.y<it.y-3){it=null;h=false;nx=.05}}
  else if(!h&&nx<=0&&b.y>16&&r()<.25+.75*skill)for(let i=near(IT,b.x+12);i<IT.length&&IT[i].x<b.x+130;i++){const o=IT[i];if(b.got.has(o)||o.y>b.y-6)continue;const[x]=land(b,o.y,true);if(Math.abs(x-o.x)<4){it=o;h=true;tgt=null;er=0}break}
  if(it){o.h=true;return o}
  if(h){/* lets go just before the touch, if it is good */if(tgt&&b.y-(tgt.y||.6)<-b.vy*cut){h=false;nx=.25}}
  else if(nx<=0&&b.vy<12){nx=.1;const[xd,td]=land(b,.6,true);let best=null;for(let i=near(BN,b.x);i<BN.length&&BN[i].x<b.x+340;i++){const g=BN[i],yy=g.y||.6;if(yy>b.y-3)continue;const[x,t]=yy<1?[xd,td]:land(b,yy,true),X=bx(g,b.air0+b.T+t),w=g.w+1.4;if(Math.abs(X-x+er)<w*.75){best=g;break}}
   if(best){h=true;tgt=best;/* it errs anew each time */cut=r()<skill*.75?.02+r()*.13:-1;er=(r()+r()+r()-1.5)*2*(1-skill)*26*(.6+.8*hard(b.x))}}
  o.h=h;return o}};
 return{G,BN,HOT,IT,BIRD,ANV,near,bx,body,fire,take,burp,step,mind,land,pullMe,pullHim,hard,rg,CAP}};
/* CANNON 3 (user 2026-12-31): the sun version is played by hand. All four are fired together and fly in the same sky; hold = dive, let go just before a bouncer = a perfect bounce. The rules are in C3 above, here are the hand, the camera, the drawing and the sound. README: game-src/cannon3 */
const C3P=(c,burp)=>{
 const A=c.arena,cols=c.cols||PLAYERS.map(p=>p.color),bots=c.bots||[],R=c.room||null,NR0=R?R.n:0,TUT=!!c.tut,ME=cols[0],hexc=i=>cols[i]&&cols[i].length===7?cols[i]:'#ffffff';
 A.style.background=c.sun?'#7f8fd0':'#6cc8ee';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
 const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0;const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)};fit();
 let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.shake=(a=.5)=>{if(!(SG&&SG.ok))return FX.shake(a);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};
 if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{},amb:[.5,.5,.5]});
 if(window.FUN)FUN.snd.belly.warm();
 const cl=(v,a,b)=>v<a?a:v>b?b:v,rn=(a,b)=>a+Math.random()*(b-a),PI=Math.PI;
 const SEED=c.seed!=null?c.seed:Math.random()*4294967296>>>0,C=C3(SEED),PIV={x:0,y:3.2},BL=3.4,OFF=5.3;
 let last=performance.now(),t=0,tw=0/* seconds since the launch */,st='aim',angT=0,pwT=0,ang=.6,pw=0,lockT=0,ended=false,msg=null,S=20,camX=-20,camY=0,kmh=0,vMax=0,rot=.8,trail=[],splash=null,rfK=0,burpT=0,pufB=0,shk=0,hur=0,perf=0,ropeA=0,ropes=[],caught=0,acc=0,dk=0,popT=0;
 const inp={h:false,u:0},P={on:0,x0:0,y0:0,t0:0,x:0,y:0,sw:0};
 /* ---- the four: 0 = me, real friends come from the room, the rest are computer rivals who fly by the same rules */
 const me=C.body(),RV=[];const seat=j=>R?R.seat(j)&3:j;
 for(let j=1;j<4;j++){const g=seat(j);if(TUT)break;if(j<=NR0)RV.push({j,real:1,g});else{const r=C.rg(SEED+g*7717+5),sk=.18+.62*r(),b=C.body(),d=1-sk;RV.push({j,g,b,sk,r,mind:C.mind(SEED+g*991+3,sk),a:(47+(r()-.5)*44*d)*PI/180,p:cl(1-r()*.55*d,.35,1),l1:0,l2:0,acc:0,rot:.8});const v=RV[RV.length-1];const w=C.rg(SEED+g*313+9);v.l1=1.1+1.3*w();v.l2=v.l1+.45+.65*w()}}
 const bySeat=g=>{for(let j=0;j<4;j++)if(seat(j)===g)return j;return -1};
 /* where somebody is now: {x,y,a,k,s} for the drawing, the arrows and the rope */
 const at=i=>{if(!i)return{x:me.x,y:me.y,a:rot,k:kind(me),s:st==='fly'||st==='second'?1:st==='done'?2:0,bt:me.boots};const v=RV.find(o=>o.j===i);if(!v)return null;if(v.real){const g=WT.on?R.view(i,2):R.ghost(i);return g&&g.age<8000&&!R.gone(i)?g:null}
  const b=v.b,o=OFF*i*Math.max(0,1-tw/1.3);/* they leave their own cannons and only then come together */return{x:b.x-(b.st==='wait'?0:o),y:b.y,a:v.rot,k:kind(b,v),s:b.st==='wait'?0:b.st==='done'?2:1,sec:b.st==='second',d:b.d,bt:b.boots,bot:1}};
 const kind=(b,v)=>b.st==='second'?9:(v?v.bp>0:burpT>0)?4:b.ctl==='glider'?6:b.ctl==='can'?7:b.ctl==='rope'?8:b.beans?2:b.dv>.4?5:0;
 /* ---- the rope: catches somebody ahead. f, to = local places */
 const cast=(f,to)=>{const a=at(f),b=at(to);if(!a||!b)return;const gap=b.x-a.x;if(gap<4)return;ropes.push({f,to,t:0});const hf=f?RV.find(o=>o.j===f):null,ht=to?RV.find(o=>o.j===to):null;
  if(!f)C.pullMe(me,gap);else if(hf&&hf.b)C.pullMe(hf.b,gap);if(!to){C.pullHim(me,gap);caught=1.3;SFX.whoosh();FY.shake(.35)}else if(ht&&ht.b)C.pullHim(ht.b,gap);
  if(R&&!f)R.msg('rp',{t:seat(to),g:Math.round(gap)})};
 /* five seconds to aim, on the clock that all phones share; when they end everybody is fired, ready or not (user 31.12, 16:16) */const T0=5,TA=3.4,clk=()=>{const g=R&&c.gt?c.gt():null;return g!=null&&isFinite(g)?g:t};let tkN=9,autoT=-9;
 if(R)R.onMsg((j,ty,d,late)=>{if(!c.alive()||ty==='rp'&&late>3||!d)return;if(ty==='rp'){const to=bySeat(d.t);if(to<0)return;ropes.push({f:j,to,t:0});if(!to&&st==='fly'){C.pullHim(me,d.g);caught=1.3;SFX.whoosh();FY.shake(.35)}else{const v=RV.find(o=>o.j===to);if(v&&v.b)C.pullHim(v.b,d.g)}}
  /* a computer rival landed on the leader's phone: that number counts on all */else if(ty==='bd'){const v=RV.find(o=>!o.real&&o.g===d.g);if(v){v.b.st='done';v.b.d=v.fin=d.d;v.b.y=0;v.b.x=d.d}}});
 const ahead=i=>{const a=at(i),L=[];if(a)for(let k=0;k<4;k++){if(k===i)continue;const b=at(k);if(b&&b.s===1&&!b.sec&&b.k!==9&&b.x>a.x+4)L.push([k,b])}return L.sort((p,q)=>p[1].x-q[1].x)};
 /* ---- the camera */
 const WL=()=>H*.86,SX=wx=>(wx-camX)*S,SY=wy=>WL()-(wy-camY)*S;
 const camera=(dt,T)=>{const fl=T.s>0,need=cl((T.y+9)*1.22,56,112),tS=fl?Math.min(W/110,WL()*.94/need):Math.min(W/38,WL()/13.5);S+=(tS-S)*Math.min(1,dt*(fl?tw<1.2?5:2.6:9));const tY=fl?Math.max(0,T.y-88):0;camY+=(tY-camY)*Math.min(1,dt*5);const tx=fl?T.x-W*.29/S:-W*.56/S;camX+=(tx-camX)*Math.min(1,dt*(fl?tw<1.2?7:14:9));if(fl&&tw>1.2)camX=Math.max(camX,T.x-W*.5/S)};
 /* ---- watching the friends who still fly */
 const WT={on:0,i:0,w:0,t0:0,res:null,T:null,live:i=>{const g=R.view(i,2);return !!g&&!R.gone(i)&&g.age<8000&&g.s!==2},next(){const L=[1,2,3].filter(i=>i<=NR0&&WT.live(i));if(!L.length)return 0;WT.i=L[(L.indexOf(WT.i)+1)%L.length];WT.w=0;WT.T=R.view(WT.i,2);return 1},end(){if(WT.on){WT.on=0;finish()}},start(){WT.on=1;WT.t0=t;WT.next()||WT.end()},
  tick(dt){if(!WT.on)return;WT.T=R.view(WT.i,2)||WT.T;if(!WT.live(WT.i)&&(WT.w+=dt)>1.2&&!WT.next()||t-WT.t0>100)return WT.end();c.info(`👀 ${PLAYERS[WT.i].name} · ${Math.round(Math.max(0,WT.T.x))} מ׳`)}};
 A.addEventListener('pointerdown',()=>{if(WT.on)WT.next()});
 c.cut(()=>{hur=1},{f:5,q:1});
 let res=null;const finish=()=>{/* the computer rivals are never waited for: the rest of their flight is worked out at once */for(const v of RV)if(!v.real){let n=0;while(v.b.st!=='done'&&n++<4000)botStep(v,1);const o=bots[v.j];if(o&&typeof o==='object'){o.d=v.fin!=null?v.fin:v.b.d;delete o.L;delete o.v}else bots[v.j]={d:v.b.d}}c.done(res)};
 const over=()=>{if(ended)return;removeEventListener('keydown',kd);removeEventListener('keyup',ku);ended=true;c.fin(1);res={d:me.d,v:Math.round(vMax)};if(NR0)WT.start();else finish()};
 const boomAt=(wx,wy,a,big)=>{const X=SX(wx),Y=SY(wy);FY.ring(X,Y,{r:big?70:44,c:'#ffd23f',lw:7});if(SG&&SG.ok){SG.boom(X,Y,big?46:30,{sh:0});for(let k=0;k<(big?14:7);k++){const q=-a+rn(-.35,.35),v=rn(80,320);SG.add({k:'puff',x:X,y:Y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,dr:3,s:16,s1:rn(46,80),d:rn(.6,1.2),c:k%2?0xffffff:0xd8d2e0,a:.62,r:Math.random()*6})}}};
 const launch=()=>{st='fly';tw=0;c.liveT0=performance.now();SFX.boom();FY.shake(.8);C.fire(me,ang,pw);if(pw>=.96)msg={s:'מושלם!',life:1.1};boomAt(Math.cos(ang)*4,PIV.y+Math.sin(ang)*4,ang,1);for(const v of RV){if(v.b)C.fire(v.b,v.a,v.p);const a=v.real?.8:v.a;boomAt(-OFF*v.j+Math.cos(a)*4,PIV.y+Math.sin(a)*4,a,0)}};
 const tap=()=>{if(st==='aim'){st='power';pwT=0;SFX.click()}else if(st==='power'){if(t-autoT<.3)return;/* a tap that was meant for the angle */st='ready';lockT=0;if(pw>=.96&&!SUN&&!TUT&&window.unlockAch)unlockAch('cannon_perfect');SFX.click();FY.sparks(SX(Math.cos(ang)*3),SY(PIV.y+Math.sin(ang)*3),{n:10,c:['#ffd23f','#fff']})}else if(st==='second'&&me.sT>.55){ang=ang2();me.air0=tw-me.T;C.fire(me,ang,.5,.86);st='fly';SFX.boom();FY.shake(.5);boomAt(me.x,me.y,ang,1);trail=[]}};
 const ang2=()=>{const u=(me.sT/.9)%2,q=u<1?u:2-u;return(22+54*q)*PI/180};
 /* ---- the hand: a finger that stays = dive, up or down with it = a little; a short tap = the burp; a swipe = the rope */
 const down=(X,Y)=>{P.on=1;P.x0=P.x=X;P.y0=P.y=Y;P.t0=t;P.sw=0;if(st!=='fly'){tap();return}inp.h=true;inp.u=0;if(me.ctl==='can'){me.taps++;shk=1;SFX.bubble&&SFX.bubble(.18)}},
 move=(X,Y)=>{if(!P.on)return;P.x=X;P.y=Y;inp.u=cl((P.y0-Y)/64,-1,1);if(me.ctl==='rope'&&!P.sw&&t-P.t0<.45&&Math.hypot(X-P.x0,Y-P.y0)>32){P.sw=1;throwR(Math.atan2(P.y0-Y,X-P.x0))}},
 up=()=>{if(!P.on)return;P.on=0;inp.h=false;inp.u=0;if(st==='fly'&&t-P.t0<.2&&!P.sw&&me.ctl!=='can'&&me.beans)doBurp()};
 const doBurp=()=>{if(!C.burp(me))return;burpT=.75;window.FUN&&FUN.snd.belly.stop();burp();window.SHM&&SHM('burp',0,.3,()=>[SX(me.x),SY(me.y)+15,165],SG);FY.shake(.3);if(SG&&SG.ok)SG.ring(SX(me.x),SY(me.y),60,0xa8f040,.4,.9)};
 const ropeAng=()=>{/* from the top to the bottom, and again from the top */const u=(ropeA/1.7)%1;return(58-116*u)*PI/180},arrAt=(i,b)=>AR[i]||[SX(b.x),SY(b.y),0];
 /* the arrows: one place for each who is out of the picture, at the right edge who is ahead, at the left who is behind; never one on another */
 let AR={};const arrows=F=>{AR={};const L=[[],[]];for(let i=1;i<4;i++){const g=F[i];if(!g||g.s!==1)continue;const X=SX(g.x),Y=SY(g.y);if(X>28&&X<W-28&&Y>8)continue;const r=X>W/2?1:0;L[r].push([i,r?W-28:26,cl(Y,r?86:190,H-(r?64:84)),r])}for(const q of L){q.sort((a,b)=>a[2]-b[2]);const g=46;for(let k=1;k<q.length;k++)q[k][2]=Math.max(q[k][2],q[k-1][2]+g);const o=q.length?q[q.length-1][2]-(H-(q===L[1]?64:84)):0;if(o>0)for(let k=q.length-1,m=H-(q===L[1]?64:84);k>=0;k--){q[k][2]=Math.min(q[k][2],m);m=q[k][2]-g}for(const v of q)AR[v[0]]=[v[1],v[2],v[3]]}};
 const reach=a=>{const x=W-34-SX(me.x),q=Math.sin(a),v=q>0?SY(me.y)-26:H-20-SY(me.y);return Math.max(120,Math.min(x/Math.cos(a),Math.abs(q)>.05?v/Math.abs(q):1e4))};
 let miss=null;/* a miss costs nothing: one can throw again until the time is over */const RW=.36,throwR=sw=>{if(miss)return;const a=ropeAng(),X=SX(me.x),Y=SY(me.y);let best=null,bd=9;for(const[i,b]of ahead(0)){const q=arrAt(i,b),w=Math.atan2(Y-q[1],Math.max(30,q[0]-X)),d=Math.abs(w-a),e=sw==null?0:Math.abs(sw-w);if(d<RW&&e<1.25&&d+e*.8<bd){bd=d+e*.8;best=i}}
  SFX.whoosh();if(best!=null){cast(0,best);SFX.hop(1.3);FY.stars(X,Y,{n:8})}else miss={a,t:0}};
 const pt=e=>{const r=cv.getBoundingClientRect(),k=A.clientWidth/(r.width||1);return r.width>r.height===A.clientWidth>A.clientHeight||r.width===A.clientWidth?[(e.clientX-r.left)*k,(e.clientY-r.top)*k]:/* the page is drawn turned on a phone that is held upright */[(e.clientY-r.top),(r.right-e.clientX)]};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}down(...pt(e))};cv.onpointermove=e=>move(...pt(e));cv.onpointerup=up;cv.onpointercancel=up;
 const K={},kd=e=>{if(!c.alive()){removeEventListener('keydown',kd);return}if(/^(Space|ArrowUp|ArrowDown)$/.test(e.code)){e.preventDefault();if(e.repeat)return;K[e.code]=1;if(e.code==='Space'){if(st==='fly'&&me.ctl==='rope')throwR(null);else down(0,0)}inp.u=K.ArrowUp?1:K.ArrowDown?-1:0}},ku=e=>{if(!c.alive())removeEventListener('keyup',ku);K[e.code]=0;if(e.code==='Space')up();inp.u=K.ArrowUp?1:K.ArrowDown?-1:0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 /* ---- what happens to me */
 const EV=(n,d)=>{const X=SX(me.x),Y=SY(me.y);
  if(n==='bounce'){d.o.hit=.3;const p=d.pf&1;SFX.hop(1);SFX.hop(d.o.st?.45:.6);if(d.pf&2)FY.stars(X,Y,{n:10,c:['#2f7bff','#fff','#ffc21f']});if(p)EV('perfect');if(!d.o.y)FY.burst(X,SY(0),{n:10,c:['#e6f6ff','#bfe6ff','#fff'],sp:200,dir:-PI/2,spread:1.4,g:600});trail.length=Math.min(trail.length,18)}
  else if(n==='perfect'){perf++;msg={s:perf>1?'מושלם ×'+perf:'מושלם!',life:.8};SFX.hop(1.7);FY.stars(X,Y,{n:12,c:['#ffd23f','#fff']});FY.ring(X,Y,{r:64,c:'#ffd23f',lw:7});if(SUN&&perf>=5)window.unlockAch&&unlockAch('cannon_sun_500')}
  else if(n==='got'){SFX.pop();const k=d.k;if(k==='beans'){const b=window.FUN&&FUN.snd.belly.go(1.1);if(!b)SFX.chomp()}else if(k==='can')SFX.bubble&&SFX.bubble(.3);else SFX.whoosh();if(k==='rope')ropeA=0;FY.stars(X,Y,{n:6})}
  else if(n==='pop'){popT=1.5;SFX.boom();SFX.whoosh();FY.shake(.3+.4*d);FY.ring(X,Y,{r:90,c:'#fff',lw:8})}
  else if(n==='boots'){SFX.hop(1.2);SFX.hop(.4);FY.stars(X,SY(0),{n:12,c:['#2f7bff','#fff','#ffc21f']});FY.burst(X,SY(0),{n:22,c:['#e6f6ff','#bfe6ff','#fff'],sp:280,dir:-PI/2,spread:1.3,g:650})}
  else if(n==='bird'){d.hit=1;FY.burst(X,Y,{n:12,c:['#ffffff','#e8ecf8','#c9d0e0'],sp:140,g:120,s:3.5,k:'rect'});FY.shake(.3);window.SHB&&SHB();SFX.screech&&SFX.screech();SFX.pop()}
  else if(n==='anvil'){FY.shake(.6);FY.sparks(X,Y,{n:14,c:['#fff','#c9d0e0','#ffd23f']});window.SHB&&SHB();SFX.boom()}
  else if(n==='water'){perf=0;SFX.pop('splash');SFX.whoosh();FY.burst(X,SY(0),{n:26,c:['#e6f6ff','#bfe6ff','#fff'],sp:300,dir:-PI/2,spread:1.2,g:700,s:4.5});FY.ring(X,SY(0),{r:70,c:'#e6f6ff'});FY.shake(.4);inp.h=false;trail=[];burpT=0;window.FUN&&FUN.snd.belly.stop();if(me.st==='second'){st='second';me.sT=0}else{st='done';splash={x:me.x,t:0};c.info(`נחיתה במים! ${Math.round(me.d)} מ׳`);c.after(2100,over)}}};
 /* ---- a computer rival, one step of 1/30 s */
 const botStep=(v,ff)=>{const b=v.b,dt=1/30;if(b.st==='wait'||b.st==='done')return;if(b.st==='second'){b.sT+=dt;if(b.sT>1.5){b.air0+=b.sT;C.fire(b,(48+(v.r()-.5)*40*(1-v.sk))*PI/180,.5,.86);if(!ff)boomAt(b.x,b.y,.8,0)}return}
  if(v.bp>0)v.bp-=dt;const i=v.mind(b);if(i.tap)b.taps++;if(i.burp&&C.burp(b)){v.bp=.75}
  if(b.ctl==='rope'&&b.cT<2.5&&!v.th){v.th=1;if(!ff&&!NR0&&v.r()<.3+.45*v.sk){const L=ahead(v.j);if(L.length)cast(v.j,L[0][0])}}else if(b.ctl!=='rope')v.th=0;
  C.step(b,dt,i,ff?null:(n,d)=>{if(n==='bounce')d.o.hit=.3;else if(n==='water'){const X=SX(b.x);if(X>-40-EDL&&X<W+40+EDR)FY.burst(X,SY(0),{n:12,c:['#e6f6ff','#fff'],sp:220,dir:-PI/2,spread:1.2,g:700})}});
  if(b.st==='done'&&R&&R.host&&!ff)R.msg('bd',{g:v.g,d:Math.round(b.d)})};
 /* ================= the drawing ================= */
    const SUN=!!c.sun,NL=CNN(SUN),BX={"dan":[-2.3,-1.4,2.5,2.35],"cola":[-.95,-1.2,.95,1.35],"lasso":[-1.15,-1.15,1.15,1.15],"sboot":[-1.2,-1.35,1.2,1.05],"tw":[-2.5,-1.22,2.5,1.05],"tg":[-2.5,-1.22,2.5,1.05],"bl0":[-0.72,-1.02,0.72,0.86],"bl1":[-0.72,-1.02,0.72,0.86],"bl2":[-0.72,-1.02,0.72,0.86],"bl3":[-0.72,-1.02,0.72,0.86],"bl4":[-0.72,-1.02,0.72,0.86],"rb":[-1.25,-2.5,1.25,2.5],"rf":[-1.25,-2.5,1.25,2.5],"bird":[-1.35,-0.72,1.25,0.85],"wing":[-0.25,-0.25,1.75,1.05],"can":[-1.05,-1.2,1.05,1.55],"gli":[-0.95,-1.15,0.95,1.15],"buoy":[-0.75,-0.62,0.75,1.35],"pole":[-0.3,-0.35,0.3,2.75],"cloth":[-0.1,-1.25,2,0.2],"raft":[-3.7,-1,3.7,1],"barrel":[-1.75,-1.35,3.85,1.35],"carr":[-2.35,-1.05,2.35,2.95],"rock":[-19.6,-1.4,6.6,3.3],"tree":[-4.4,-0.6,4.4,9.4],"isl0":[-5.6,-0.4,5.6,6.8],"isl1":[-5.6,-0.4,5.6,6.8],"cl0":[-5.4,-1.9,5.4,2.9],"cl1":[-5.4,-1.9,5.4,2.9],"tp":[-2.5,-1.22,2.5,1.05],"anv":[-1.05,-0.82,1.05,0.62],"ast":[-1.2,-1.2,1.2,1.2],"jet":[-0.98,-1.15,0.98,1.1]},nOK=n=>{const m=NL.im[n];return m&&m.complete&&m.naturalWidth?m:null},nBig=n=>{const im=nOK(n);return im?SG.big('cn'+n,'1',()=>{im.keep=1;return im}):null};
    const NR={barrel:2.3,carr:2,tree:1.6,isl0:1.1,isl1:1.1,cl0:1.3,cl1:1.3};
    const nS=(n,X,Y,k,sx=1,sy=1,rot=0,a=1,col=0xffffff,lit=0)=>{const im=nOK(n),b=BX[n];if(!im)return;const u=20,w=(b[2]-b[0])*u,h=(b[3]-b[1])*u;SG.put(SG.pic('cn'+n,w,h,-b[0]*u,b[3]*u,(NR[n]||1.7)*SG.D/1.5,q=>q.drawImage(im,b[0]*u,-b[3]*u,w,h)),X,Y,k/u*sx,k/u*sy,rot,a,lit,0,col)};
    const nCell=(o,k,i,X,Y,D,rot=0,a=1,col=0xffffff,sx=1,sy=1,mid=0,cut=null,xf=null)=>{const s=o&&o[k];if(!s)return;const t=SG.big('cm'+(o.i||0)+k,'1',()=>{s.im.keep=1;return s.im});const B=s.box,n=s.cols,m=s.rows,u=(i%n)/n,v=(i/n|0)/m,y2=cut==null?B[1]:cut,V=v+(B[3]-y2)/(B[3]-B[1])/m,x0=B[0]*D*sx,x1=B[2]*D*sx,y0=-(B[3]-mid)*D*sy,y1=-(y2-mid)*D*sy,c=Math.cos(rot),z=Math.sin(rot);SG.xf=xf;SG.quad({u:u+.0004,v:v+.0004,U:u+1/n-.0004,V:V-.0004},X+x0*c-y0*z,Y+x0*z+y0*c,X+x1*c-y0*z,Y+x1*z+y0*c,X+x1*c-y1*z,Y+x1*z+y1*c,X+x0*c-y1*z,Y+x0*z+y1*c,col,a,0,0,0,null,t);SG.xf=null};
    const MID=2.2,nMix=(a,b,k)=>{const q=s=>Math.round((a>>s&255)+((b>>s&255)-(a>>s&255))*k)<<s;return q(16)|q(8)|q(0)};
    let nQ=null;const nWarm=()=>{if(!nQ){nQ=[];/* each program of the chip is used once now: its first use in the middle of the game stopped the picture */nQ.push(()=>{SG.world(1,0,0);SG.spr('disc',1,1,2,2,0,0,.02,0,.5)});for(const n of['sky','far','wv0','wv1','wv2','rock','space'])if(NL.im[n])nQ.push(()=>nBig(n));for(const n in BX)if(NL.im[n]&&n!=='rock')nQ.push(()=>nS(n,-9999,0,20));for(const i of[0,1,2,3])nQ.push(()=>{const o=NL.mk[i];if(o&&o.a){o.i=i;nCell(o,'a',0,-9999,0,1);if(!i)nCell(o,'b',0,-9999,0,1)}})}for(let i=0;i<2&&nQ.length;i++){const f=nQ.shift();if(f)try{f()}catch(e){}}};
    const CLO=Array.from({length:9},(_,i)=>({x:i*270+(i*97)%140,h:[46,150,84,210,30,120,260,66,180][i],k:i%2,s:.8+(i*37%50)/80}));
    const nWave=(v,wl,al=1)=>{const t=nBig('wv'+v);if(!t)return;const z=[.62,.8,1][v]*Math.max(.62,Math.min(1.1,.45+S/26)),w=640*z,h=130*z,y=wl+[-20,-7,5][v]*z+Math.sin(SG.t*(1.5+v*.3)+v*2)*[1,1.6,2.4][v];if(y>H)return;const o=(((camX*S*[.25,.6,1][v]+SG.t*[-7,9,-13][v])%w)+w)%w;for(let X=-o-(o<EDL?w:0);X<W+EDR;X+=w)SG.picture(t,X,y,w+.6,h,0,al);if(y+h<H)SG.grad(0,y+h-1,W,H-y-h+2,...(SUN?[[0x5a4fb4,0x2f3f9c,0x1a2468][v],0x141a50]:[[0x1fa9cf,0x0d84c4,0x0757a0][v],0x05407c]),al)};
    const nGa=(X,Y,A,u0,u1,v0,v1,col,a=1)=>{const p=SG.pic('cnwh',12,12,6,6,2,q=>{q.fillStyle='#fff';q.fillRect(-6,-6,12,12)}),u=(u0+u1)/2*S,v=(v0+v1)/2*S,c=Math.cos(A),z=Math.sin(A);SG.put(p,X+u*c+v*z,Y-u*z+v*c,(u1-u0)*S/10,(v1-v0)*S/10,-A,a,0,0,col)};
    const gGas=(Q,dt,X,Y,z,rot,boil,brp,calm)=>{const at=(u,v)=>[X+(u*Math.cos(rot)-v*Math.sin(rot))*.56*z,Y+(u*Math.sin(rot)+v*Math.cos(rot))*.56*z];
     if(boil)for(const sd of[-1,1])if(Math.random()<dt*(calm?9:24)){const p=at(sd<0?-24:30,-24),a=rot+(sd<0?Math.PI+.45:-.45)+Q.rn(-.16,.16),v=Q.rn(120,190)*z;Q.add({k:'puff',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-18,dr:2.6,s:9*z,s1:Q.rn(26,40)*z,d:Q.rn(.5,.8),c:0xffffff,a:.9,lit:0,r:Math.random()*6,vr:Q.rn(-2,2)})}
     if(brp){const p=at(26,2);for(let n=calm?1:3;n--;)if(Math.random()<dt*50){const a=Math.PI/2+Q.rn(-.55,.55),v=Q.rn(120,330)*z;Q.add({k:'puff',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:2.4,s:14*z,s1:Q.rn(50,88)*z,d:Q.rn(.7,1.25),c:[0x9be23c,0x6fc62a,0xc8f268][n%3],a:.8,lit:0,r:Math.random()*6,vr:Q.rn(-1.5,1.5)})}}};
    const vRot=()=>m.rot*(1-.6*pufG)+Math.sin(t*2.2)*.12*pufG+(burpT>0?Math.sin(t*38)*.16*burpT:0),vPul=()=>1+.12*Math.max(pufB,pufG)+(pufB>.5?.05*Math.sin(t*15):0)+(pufG>.5?.03*Math.sin(t*3):0);
 const VIS=(X,m=60)=>X>-m-EDL&&X<W+m+EDR;
 /* one cannon with the head of its monkey in the mouth. i = whose, a = angle, s: 0 angle, 1 power, 2 ready */
 const nCan=(i,wx,a,p,s,k=1)=>{const X=SX(wx),Y=SY(PIV.y);if(X<-6*S-EDL||X>W+6*S+EDR)return;const Z=S*k;nS('carr',X,Y+.25*Z,Z*.78);const o=NL.mk[i],e=3.0-Math.max(0,1-t/.35)*1.9;
  if(st==='aim'||st==='power'||st==='ready'){if(!i)nCell(o,'b',s?12:10+(Math.floor(SG.t*.9)&1),X+Math.cos(a)*e*Z+(s===1?Math.sin(SG.t*50)*.9:0),Y-Math.sin(a)*e*Z,Z*.8,PI/2-a+Math.sin(SG.t*3)*.03,1,0xffffff,1,1,.35,.35);else if(o)o.i=i,nCell(o,'a',s?17:16,X+Math.cos(a)*e*Z,Y-Math.sin(a)*e*Z,Z*.8,PI/2-a+Math.sin(SG.t*2.6+i)*.03,1,0xffffff,1,1,.35,.35)}
  nS('barrel',X,Y,Z,1,1,-a);
  const g0=-.62,g1=2.48,gw=g1-g0,on=s>0,pf=on&&p>=.96,GP=q=>g0+gw*(q<.96?q/.96*.88:.88+(q-.96)/.04*.12),Rr=(u0,u1,v0,v1,col,al)=>nGa(X,Y,a,u0*k,u1*k,v0*k,v1*k,col,al),CO=q=>q<.55?nMix(0x22c768,0xffa21f,q/.55):nMix(0xffa21f,0xff3b3b,(q-.55)/.45),N=i?6:11;
  for(let n=0;n<N;n++){const u=g0+gw*.88*n/N,b=g0+gw*.88*(n+1)/N,q=(n+.5)/N;Rr(u+.03,b-.03,-.40,.40,CO(q),.28);if(on){const e2=Math.min(GP(Math.min(p,.96)),b-.03);if(e2>u+.03)Rr(u+.03,e2,-.40,.40,CO(q),1)}}
  Rr(GP(.96)+.02,g1-.03,-.40,.40,pf?0xfffbd0:0xffd23f,pf?.75+.25*Math.sin(SG.t*30):1);if(on&&!i){const q=GP(p);Rr(q-.10,q+.10,-.62,.62,0x141126,1);Rr(q-.055,q+.055,-.56,.56,0xffffff,1)}
  if(s===2){/* the fuse burns */const q=[X-Math.cos(a)*1.4*Z,Y+Math.sin(a)*1.4*Z];SG.spr('glow',q[0],q[1],2.6*Z,2.6*Z,0,0xffa030,.9,1);if(Math.random()<.5)SG.add({k:'star',x:q[0],y:q[1],vx:rn(-90,20),vy:rn(-90,40),s:3,s1:7,d:.35,c:0xffd23f,a:1,add:1})}};
 /* a monkey in the air with what it holds. g = {a,k,bt}, D = pixels of one unit */
 const nMon=(i,X,Y,g,D,al,dt,CLF)=>{const o=NL.mk[i],TT=SG.t+i*.7,k=g.k||0,big=i?1:pufB;if(!o)return;o.i=i;let r=g.a||0;
  const pos=(u,v)=>[X+(u*Math.cos(r)+v*Math.sin(r))*D,Y+(u*Math.sin(r)-v*Math.cos(r))*D];
  let f=Math.floor(TT*7)&3,z=1,col=0xffffff,jx=0;
  if(k===4)f=4+(Math.floor(TT*14)&1),r+=Math.sin(TT*38)*.12;else if(k===2&&big>.1){f=6+(big<.5?0:big<.85?1:2);z=1+.1*big+.05*Math.sin(TT*15);col=nMix(0xffffff,0xff7a60,big);jx=big>.5?Math.sin(TT*46)*1.4:0}
  else if(k===5)f=9;else if(k===7){const w=i?Math.sin(TT*16)>0:shkP>.5;f=w?11:10}else if(k===8)f=12+(Math.floor(TT*8)&1);else if(k===6)f=14+(Math.floor(TT*3)&1);
  if(k===6){const h=pos(.75,1.55);nS('dan',h[0]-.30*D*.98,h[1]-1.72*D*.62,D*1.08,1,1,(r-1.25)*.9+Math.sin(TT*2.3)*.03,al)}
  nCell(o,'a',f,X+jx,Y,D,r,al,col,z,2+.24*big*(k===2?1:0)-z,MID);
  if(g.bt){const h=pos(.15,-2.0);nS('sboot',h[0],h[1],D*.86,1,1+.06*Math.sin(TT*9),r,al)}
  if(k===7){const w=i?Math.sin(TT*16):shkP*2-1,h=pos(1.45,.05+w*.55);const q=i?1:1+.05*Math.min(14,me.taps);nS('cola',h[0],h[1],D*.72*q,1,1,r+.25*w,al);if(!CLF&&Math.random()<dt*(i?6:10+me.taps*2))SG.add({k:'disc',x:h[0]+rn(-5,5),y:h[1]-D*.8,vx:rn(-60,60),vy:rn(-130,-40),g:260,s:rn(2,4),d:.5,c:0xfff2e0,a:.9})}
  if(k===8&&!(i===0&&!me.ctl)){const h=pos(-.45,2.75);nS('lasso',h[0],h[1],D*.95,.35+.65*Math.abs(Math.cos(TT*9)),.42,Math.sin(TT*9)*.25,al)}
  if(k===2&&big>.5||k===4)gGas(SG,dt,X,Y,D/16.5*1.05,r,k===2,k===4,CLF||!!i)};
 let shkP=0,pc=null;
 const nDraw=(dt0,wl,F)=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();nWarm();if(pc){const k=S/pc[1];Q.shift((pc[0]-camX)*S,WL()*(1-k)-(pc[2]-camY)*S,k)}pc=[camX,S,camY];Q.world(1,0,0);
  /* the farther, the later in the evening: a big sign of how far one is */
  const s=nBig('sky'),h=H*1.3,up=Math.min(1,camY/200);if(s)Q.picture(s,-EDL-(W+EDL+EDR)*.231,-(h-H)*(1-up),(W+EDL+EDR)*1.3,h);if(dk>0){const p=nBig('space');if(p)Q.picture(p,-EDL-W*.04-Math.sin(camX*.0007)*W*.03,-H*.04,W*1.08+EDL+EDR,H*1.08+EDB,0,dk)}
  const zf=.62+.38*Math.min(1,S/16),al=1-dk*.75;if(wl<H+260){for(let i=0;i<4;i++){const X=(((i*560+930-camX*1.7)%2240)+2240)%2240-300,k=(8.5+i%3*1.4)*zf;if(X<W+80+EDR)nS('isl'+i%2,X,wl-4,k,i>1?-1:1,1,0,al*.96)}const f=nBig('far');if(f){const b=[-11.5,-.4,11.5,14.2],k=Math.min(17,H*.0425)*zf,X=((W*.745-(camX+20)*1.15)%2100+2100)%2100,X1=X>1700?X-2100:X;if(X1<W+240+EDR)Q.picture(f,X1+b[0]*k,wl-b[3]*k+Math.sin(TT*.9)*2.5,(b[2]-b[0])*k,(b[3]-b[1])*k,0,al)}}
  {const alt=(wl-H*.5)/S;for(const q of CLO){const X=(((q.x-camX*2.4)%2430)+2430)%2430-260,Y=H*.42-(q.h-alt)*1.5;if(X<W+130+EDR&&Y>-70&&Y<Math.min(H,wl)-30)nS('cl'+q.k,X,Y,11*q.s,1,1,0,al*.8)}}
  if(wl<H+60){nWave(0,wl);nWave(1,wl)}window.LIFE&&LIFE('cannon',Q,{wl,W,H,S,cx:camX},dt);
  const wx0=camX-20,wx1=camX+W/S+20;
  /* the hot air: a warm column with streaks that climb */
  for(let i=C.near(C.HOT,wx0-45);i<C.HOT.length&&C.HOT[i].x<wx1+45;i++){const o=C.HOT[i],X=SX(o.x),w=o.w*S,y0=SY(o.h),hh=wl-y0;for(let k=0;k<3;k++)Q.spr('glow',X,y0+hh*(.38+k*.24),w*(3.0+.1*Math.sin(TT*3+k*2)),hh*.95,0,k?0xff9a3a:0xffb86a,.30,1);Q.spr('glow',X,wl,w*2.6,46,0,0xff9a3a,.55,1);
   for(let n=0;n<10;n++){const u=(TT*(.42+.05*(n%4))+n*.37)%1,xx=X+w*(((n*.618)%1)*1.7-.85)+Math.sin(TT*2.2+n+u*6)*5;Q.spr('streak',xx,wl-hh*u,34+20*(n%3),7,-PI/2,0xffe0a0,Math.sin(u*PI)*.75,1)}if(n3c&&!CLF&&Math.random()<dt*9)Q.add({k:'puff',x:X+rn(-w,w)*.8,y:wl-rn(0,hh*.5),vy:-140,s:8,s1:26,d:.9,c:0xffe6c0,a:.35,lit:0})}
  const step=S<3?100:S<7?50:25;if(wl<H+40)for(let d=step*Math.ceil(Math.max(0,camX)/step);SX(d)<W+20+EDR;d+=step){if(d<=0)continue;const X=SX(d);nS('buoy',X,wl+3+Math.sin(TT*2+d)*1.6,15,1,1,Math.sin(TT*1.6+d)*.14);Q.label(d+' מ׳',X,wl-26,12,'#ffffff',3)}
  for(let i=1;i<4;i++){const r=F[i];if(!r||r.s!==2)continue;const X=SX(r.d!=null?r.d:r.x);if(!VIS(X,20))continue;const cc=Q.hx(hexc(i));Q.spr('glow',X,wl-16,64,64,0,cc,.5,1);nS('pole',X,wl+6,17);nS('cloth',X+1,wl+6-2.45*17,17,1+.05*Math.sin(TT*5+i),1,.04*Math.sin(TT*4+i),1,cc)}
  /* bouncers */
  for(let i=C.near(C.BN,wx0);i<C.BN.length&&C.BN[i].x<wx1;i++){const o=C.BN[i],X=SX(C.bx(o,tw)),hw=o.w*S;o.hit=Math.max(0,(o.hit||0)-dt0);const sq=o.hit>0?.5:1,z=hw/2.35;
   if(!o.y){const y=wl+1+Math.sin(TT*2+o.x)*1.6;nS('tw',X,y,z,1,Math.max(1,Math.min(1.35,14/z))*sq,Math.sin(TT*1.4+o.x)*.03)}
   else{const Y=SY(o.y)+Math.sin(TT*1.7+o.x)*1.5,cc=o.st?0xc46bff:0x5affa4,bz=cl(z*.9,15,24);if(o.st)Q.spr('glow',X,Y,hw*2.8+30,80,0,cc,.6,1);for(const s2 of[-1,1]){const bx=X+s2*hw*.72,sw=Math.sin(TT*1.5+o.x+s2)*2;Q.line(bx,Y,bx+sw,Y-22-bz*.8,1.6,0xffffff,.9);nS('bl'+(o.st?(s2<0?2:3):s2<0?0:1),bx+sw,Y-22-bz*.7,bz,1,1,sw*.05)}nS(o.st?'tp':'tg',X,Y,z,1,Math.max(1,Math.min(1.35,14/z))*sq)}
   if(o.hit>.27&&!o._h){o._h=1;Q.sparks(X,o.y?SY(o.y):wl,12,o.st?0xc46bff:0x5affa4,300,-1.57,1.2)}if(o.hit<=0)o._h=0}
  for(let i=C.near(C.BIRD,wx0);i<C.BIRD.length&&C.BIRD[i].x<wx1;i++){const b=C.BIRD[i],X=SX(b.x)+Math.sin(TT*.8+b.ph)*5,Y=SY(b.y)+Math.sin(TT*2+b.ph)*4,k=22,f=Math.sin(TT*9+b.ph),r0=b.hit?.7:f*.06;nS('wing',X+k*.35,Y-k*.12,k*.85,1,b.hit?-.7:f*1.05,r0,1,0xd4dcec);nS('bird',X,Y,k,1,1,r0);nS('wing',X+k*.15,Y-k*.05,k,1,b.hit?-.8:f*1.15,r0)}
  for(let i=C.near(C.ANV,wx0);i<C.ANV.length&&C.ANV[i].x<wx1;i++){const a=C.ANV[i];if(me.got.has(a))continue;const X=SX(a.x),Y=SY(a.y)+Math.sin(TT*2+a.x)*3;Q.spr('glow',X,Y,82,66,0,0xff2a1a,.4+.15*Math.sin(TT*6),1);Q.line(X,Y-6,X,Y-26,1.6,0xffffff,.9);nS('bl4',X,Y-38,19);nS('anv',X,Y,19,1,1,Math.sin(TT*2+a.x)*.08)}
  for(let i=C.near(C.IT,wx0);i<C.IT.length&&C.IT[i].x<wx1;i++){const o=C.IT[i];if(me.got.has(o))continue;const X=SX(o.x),Y=SY(o.y)+Math.sin(t*3+o.x)*4,cc={beans:0xa8ff5a,glider:0xffd23f,can:0xff5a6a,rope:0xffc47a,boots:0x6ab0ff}[o.k];Q.spr('glow',X,Y,104,104,0,cc,.65,1);Q.spr('bub',X,Y,60+3*Math.sin(TT*5),60+3*Math.sin(TT*5),0,0xffffff,.9,1);nS({beans:'can',glider:'dan',can:'cola',rope:'lasso',boots:'sboot'}[o.k],X,Y+(o.k==='glider'?5:0),{beans:15.5,glider:11,can:18,rope:19,boots:18}[o.k],1,1,Math.sin(TT*2.4+o.x)*.12)}
  /* the start: a row of four cannons on the ice */
  if(SX(7)>-60&&camX<16){const r=nBig('rock'),b=BX.rock,x0=-23.5,x1=6.6;if(r)Q.picture(r,SX(x0),SY(b[3]),(x1-x0)*S,(b[3]-b[1])*S);
   for(let j=3;j>0;j--){const v=RV.find(o=>o.j===j);if(!v)continue;let a=.8,p=0,s2=0;if(v.real){const g=F[j];if(g&&g.s===0){a=g.a||.8;p=g.h||0;s2=g.k===1?2:p>0?1:0}}else{const tri=(q,w)=>{const u=(q/w)%2;return u<1?u:2-u};if(t<v.l1)a=(10+70*tri(t+j*.4,1.05))*PI/180;else{a=v.a;s2=t<v.l2?1:2;p=t<v.l2?tri(t-v.l1,.55):v.p}}nCan(j,-OFF*j,a,p,tw>0||st==='fly'?1:s2,.8)}
   if(st!=='fly'&&!tw){const X=SX(1),Y=SY(PIV.y+1.2),b=1+.05*Math.sin(TT*3.2),cc=Q.hx(hexc(0));Q.spr('glow',X,Y,15*S*b,13*S*b,0,cc,.75,1);Q.spr('glow',X,Y,8*S*b,7*S*b,0,0xfff2c0,.45,1)}
   nCan(0,0,a0,pw,st==='aim'?0:st==='power'?1:st==='ready'?2:1,1.08)}
  /* the second, weaker shot: a small cannon on a raft */
  for(let i=0;i<4;i++){const b=i?(RV.find(o=>o.j===i)||{}).b:me;if(!b||b.st!=='second')continue;const X=SX(b.x);if(!VIS(X,90))continue;const u=Math.min(1,b.sT/.45),a=i?.8:ang2(),Z=13,Y=wl-20+(1-u)*60;nS('raft',X,Y+17,16);const o=NL.mk[i];if(o){if(!i)nCell(o,'b',12,X+Math.cos(a)*3*Z,Y-Math.sin(a)*3*Z,Z*.95,PI/2-a,1,0xffffff,1,1,.35,.35);else o.i=i,nCell(o,'a',17,X+Math.cos(a)*3*Z,Y-Math.sin(a)*3*Z,Z*.95,PI/2-a,1,0xffffff,1,1,.35,.35)}nS('barrel',X,Y,Z,1,1,-a)}
  if(wl<H+60)nWave(2,wl);Q.parts(1);
  const ms=cl(S/5.2,.86,1.12),MD=17.5*ms,X0=SX(me.x),Y0=SY(me.y),fly=st==='fly';
  /* the others */
  for(let i=1;i<4;i++){const g=F[i];if(!g||g.s!==1||g.sec||g.k===9)continue;const X=SX(g.x),Y=SY(g.y);if(!VIS(X))continue;if(!window.FXOFF&&g.x>9&&wl<H+30){const u=Math.max(.55,1-g.y/400);Q.spr('soft',X+6,wl+7,124*ms*u,22*ms*u,0,0x0a1c48,.62*u*(1-dk))}if(Y<-50||Y>H+40)continue;Q.spr('glow',X,Y,120*ms,120*ms,0,Q.hx(hexc(i)),.4,1);nMon(i,X,Y,g,MD*.92,fly&&Math.hypot(X-X0,Y-Y0)<40?.55:.95,dt,1);Q.label(PLAYERS[i].name,X,Y-56*ms,12,cols[i],3)}
  /* ropes that hold somebody */
  for(const r of ropes){const a=F[r.f],b=F[r.to];if(!a||!b)continue;const x0=SX(a.x),y0=SY(a.y),u=Math.min(1,r.t/.16),e=r.to?arrAt(r.to,b):[SX(b.x),SY(b.y)],x1=x0+(e[0]-x0)*u,y1=y0+(e[1]-y0)*u;nRope(x0,y0,x1,y1,r.t);if(u>=1)nS('lasso',x1,y1,15,1,.5)}
  if(miss){const u=miss.t/.5,l=Math.sin(u*PI)*reach(miss.a),x1=X0+Math.cos(miss.a)*l,y1=Y0-Math.sin(miss.a)*l;nRope(X0,Y0,x1,y1,miss.t);nS('lasso',x1,y1,15,1,.6,u*6)}
  if(fly){const sp=Math.hypot(me.vx,me.vy)||1,va=Math.atan2(-me.vy,me.vx),hot=cl((sp-46)/40,0,1),cc=popT>0?0xffe0c0:me.dv>.4?0x9fe0ff:dk>.5?0x7ad0ff:0xffffff;{const X=X0;if(!window.FXOFF&&me.x>9&&wl<H+30){const u=Math.max(.55,1-me.y/400);Q.spr('soft',X+6,wl+7,124*ms*u,22*ms*u,0,0x0a1c48,.62*u*(1-dk))}}
   for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i],k=i/trail.length,x1=SX(b.x);if(x1<-20-EDL)continue;Q.line(SX(a.x),SY(a.y),x1,SY(b.y),(4+16*k)*ms*(.6+hot*.6),cc,k*k*(.14+.24*hot),1);Q.line(SX(a.x),SY(a.y),x1,SY(b.y),(1.5+5*k)*ms,0xffffff,k*k*.45,1)}
   const ux=Math.cos(va),uy=Math.sin(va);if(hot>.15)Q.spr('streak',X0-ux*34*ms,Y0-uy*34*ms,(80+70*hot)*ms,46*ms,va,cc,.35+.45*hot,1);
   if(!CLF&&Math.random()<dt*(10+30*hot)){const o=rn(-1,1)*H*.4;Q.add({k:'streak',l:1,x:X0+ux*120-uy*o,y:Y0+uy*120+ux*o,vx:-ux*sp*S*.25,vy:-uy*sp*S*.25,s:60+hot*70,ar:.035,r:va,d:.3,c:0xffffff,a:.5,add:1})}
   if(popT>0)for(let k=0;k<2;k++)Q.add({k:'puff',x:X0-ux*26*ms,y:Y0-uy*26*ms,vx:-ux*220+rn(-40,40),vy:-uy*220+rn(-40,40),s:9,s1:30,d:.5,c:k?0xfff6ea:0xb5522a,a:.75,lit:0});
   if(me.hot&&!CLF&&Math.random()<dt*22)Q.add({k:'streak',x:X0+rn(-30,30),y:Y0+30,vy:-220,s:34,ar:.14,r:-PI/2,d:.35,c:0xffd9a0,a:.7,add:1});
   Q.spr('glow',X0,Y0,140*ms,140*ms,0,0xffffff,.3,1);
   if(me.heavy){Q.line(X0,Y0,X0-3*ms,Y0+34*ms,1.8,0x1d2340,1);nS('anv',X0-3*ms,Y0+42*ms,19*ms,1,1,Math.sin(TT*5)*.1)}
   /* the aim of the rope */
   if(me.ctl==='rope'){const a=ropeAng(),far=reach(a);/* the rope reaches the edge of the picture */for(let k=1,l=41;l<far-14;k++,l+=15){Q.spr('disc',X0+Math.cos(a)*l,Y0-Math.sin(a)*l,6.5,6.5,0,k%2?0xffe2a8:0xd99a4a,1)}nS('lasso',X0+Math.cos(a)*far,Y0-Math.sin(a)*far,18,1,1,-a);
    /* who would be caught now, when he is in the picture */for(const[i,b]of ahead(0)){if(AR[i])continue;const x=SX(b.x),y=SY(b.y);if(Math.abs(Math.atan2(Y0-y,Math.max(30,x-X0))-a)<RW){Q.spr('glow',x,y,150*ms,150*ms,0,0xffe2a8,.3,1);Q.spr('ring',x,y,84*ms,84*ms,0,0xffe2a8,.95,1)}}}
   nMon(0,X0,Y0,{a:rot,k:kind(me),bt:me.boots},MD,1,dt,CLF);
   if(me.ctl==='can'){/* the finger that taps */const u=(TT*5)%1;Q.spr('ring',W*.5,H*.62,50+60*u,50+60*u,0,0xffffff,(1-u)*.8,1);Q.spr('disc',W*.5,H*.62,34-8*Math.sin(u*PI),34-8*Math.sin(u*PI),0,0xffffff,.55);const k=Math.min(1,me.taps/13);Q.spr('glow',X0,Y0,160+120*k,160+120*k,0,0xff5a3a,.3+.6*k,1)}
   /* arrows to the others: at the right edge who is ahead, at the left who is behind */
   for(const i in AR){const[ax,y,R1]=AR[i],g=F[i],cc=Q.hx(hexc(+i)),lit=R1&&me.ctl==='rope'&&Math.abs(Math.atan2(Y0-y,ax-X0)-ropeAng())<RW?1:0;Q.spr('glow',ax,y,lit?130:74,lit?130:74,0,lit?0xffffff:cc,lit?1:.75,1);const z=(R1?1:.75)*(1+.3*lit)+.06*Math.sin(TT*6+ +i),d=R1?1:-1;for(const[w,col]of[[10,0x141126],[6,cc]])for(const v of[-1,1])Q.line(ax-6*d*z,y+v*10*z,ax+6*d*z,y,w*z,col,1);if(R1){Q.label(PLAYERS[i].name,ax-32,y-6,12,cols[i],3);Q.label('+'+Math.max(5,Math.round((g.x-me.x)/10)*10)+' מ׳',ax-36,y+10,11,'#ffffff',3)}}}
  Q.parts();
  if(splash&&st==='done'){rfK=Math.min(1,rfK+dt0/.35);const X=SX(splash.x),ds=1.45,fy=wl-7*ds+(1-rfK)*(2-rfK)*24*ds+Math.sin(TT*2.4)*1.6;nS('raft',X,fy+3*ds,17*ds,1,1,Math.sin(TT*1.7)*.012);if(window.DNC)DNC.fl={S:1,x:0,h:0,wy:fy-wl-4,at:u=>Math.abs(u)<62*ds?0:null};nCell(NL.mk[0],'b',13+(Math.floor(TT*10)&7),X,fy+1*ds,16*ds,0,1,0xffffff,1,1,0,null,window.DNC&&window.DNCT?DNCT(X,fy,78*ds):null)}
  if(splash){splash.t+=dt0;if(splash.t<1.2&&Math.random()<dt*20)Q.add({k:'disc',x:SX(splash.x)+rn(-24,24),y:wl+6,vy:-30,s:3,s1:6,d:.6,c:0xffffff,a:.7})}
  Q.texts()});
 const n3c=1;let a0=.6;const nRope=(x0,y0,x1,y1,q)=>{const n=12;let px=x0,py=y0;const l=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/l,ny=(x1-x0)/l;for(let i=1;i<=n;i++){const u=i/n,w=Math.sin(u*PI)*Math.sin(u*9-q*30)*7*Math.max(0,1-q*1.5),X=x0+(x1-x0)*u+nx*w,Y=y0+(y1-y0)*u+ny*w;SG.line(px,py,X,Y,6,0x6a3f1c,1);SG.line(px,py,X,Y,3.4,0xf0bd6c,1);px=X;py=Y}};
 /* without the graphics chip: the same sky, plainly */
 const plain=F=>{const wl=SY(0),im=(n,X,Y,k)=>{const m=nOK(n),b=BX[n];if(m)x.drawImage(m,X+b[0]*k,Y-b[3]*k,(b[2]-b[0])*k,(b[3]-b[1])*k)};x.fillStyle=SUN?'#8f9fe0':'#6cc8ee';x.fillRect(0,0,W,H);for(const o of C.HOT){const X=SX(o.x),w=o.w*S;if(X+w<0||X-w>W)continue;x.fillStyle='#ffb25a50';x.fillRect(X-w,SY(o.h),w*2,wl-SY(o.h))}x.fillStyle='#2f4fa8';x.fillRect(0,wl,W,H-wl);
  for(const o of C.BN){const X=SX(C.bx(o,tw));if(VIS(X))im(o.y?o.st?'tp':'tg':'tw',X,SY(o.y),o.w*S/2.35)}for(const o of C.IT){const X=SX(o.x);if(VIS(X)&&!me.got.has(o))im({beans:'can',glider:'dan',can:'cola',rope:'lasso',boots:'sboot'}[o.k],X,SY(o.y),16)}for(const o of C.BIRD){const X=SX(o.x);if(VIS(X))im('bird',X,SY(o.y),20)}for(const o of C.ANV){const X=SX(o.x);if(VIS(X))im('anv',X,SY(o.y),19)}
  if(camX<16){im('carr',SX(0),SY(2.95),S*.78);x.save();x.translate(SX(0),SY(3.2));x.rotate(-ang);im('barrel',0,0,S);x.restore()}
  for(let i=3;i>=0;i--){const g=F[i];if(!g||g.s!==1)continue;const s=NL.mk[i]&&NL.mk[i].a;if(!s)continue;const f=g.k===5?9:0,w=s.im.width/s.cols,h=s.im.height/s.rows,D=16,B=s.box;x.save();x.translate(SX(g.x),SY(g.y));x.rotate(g.a||0);x.drawImage(s.im,f%s.cols*w,(f/s.cols|0)*h,w,h,B[0]*D,-(B[3]-MID)*D,(B[2]-B[0])*D,(B[3]-B[1])*D);x.restore()}};
 const hud=dt=>{if(!TUT&&(st==='aim'||st==='power'||st==='ready')){/* the seconds to the shot of everybody */const k=cl(T0-clk(),0,T0),n=Math.max(1,Math.ceil(k)),u=k-Math.floor(k),r=n<4,X=W/2,Y=H*.27,z=30+(u>.8?(u-.8)*40:0);PANE(SG,x,dpr,'cnt',X-38,Y-38,76,76,x=>{x.fillStyle='#141126b0';x.beginPath();x.arc(X,Y,35,0,7);x.fill();x.lineCap='round';x.lineWidth=6;x.strokeStyle='#ffffff30';x.beginPath();x.arc(X,Y,32,0,7);x.stroke();x.strokeStyle=r?'#ff3b3b':'#ffd23f';x.beginPath();x.arc(X,Y,32,-Math.PI/2,-Math.PI/2+2*Math.PI*k/T0);x.stroke();x.font='700 '+z.toFixed(1)+'px GalG,GalSans,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeStyle='#1d2340';x.fillStyle=r?'#ff6a5a':'#ffe7a8';x.strokeText(n,X,Y+2);x.fillText(n,X,Y+2);x.textBaseline='alphabetic'},Math.round(k*20))}
  /* what I hold, with how long it still lasts */const L=[];if(st==='fly'){if(me.ctl)L.push([{glider:'dan',can:'cola',rope:'lasso'}[me.ctl],me.cT/{glider:5,can:2,rope:4.6}[me.ctl]]);if(me.boots)L.push(['sboot',1]);if(me.beans)L.push(['can',1])}
  L.forEach(([n,u],i)=>{const X=140+i*54,Y=H-30;PANE(SG,x,dpr,'it'+i,X-26,Y-26,52,52,x=>{x.fillStyle='#141126a0';x.beginPath();x.arc(X,Y,24,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#ffffff30';x.beginPath();x.arc(X,Y,22,0,7);x.stroke();x.strokeStyle='#ffd23f';x.beginPath();x.arc(X,Y,22,-PI/2,-PI/2+2*PI*cl(u,0,1));x.stroke();const im=nOK(n),b=BX[n];if(im){const k=30/Math.max(b[2]-b[0],b[3]-b[1]);x.drawImage(im,X-(b[2]-b[0])*k/2,Y-(b[3]-b[1])*k/2,(b[2]-b[0])*k,(b[3]-b[1])*k)}},n+!!nOK(n)+Math.round(u*60))});
  if(st==='fly'||st==='done'||st==='second'){const sp=st==='fly'?kmh:0,R0=40,cx=R0+16,cy=H-16,fr=Math.min(1,sp/600);PANE(SG,x,dpr,'kmh',cx-R0-12,cy-R0-12,R0*2+24,R0+14,x=>{x.fillStyle='#0009';x.beginPath();x.arc(cx,cy,R0+10,PI,0);x.closePath();x.fill();x.strokeStyle='#ffffff30';x.lineWidth=7;x.beginPath();x.arc(cx,cy,R0,PI,0);x.stroke();x.strokeStyle=fr<.45?'#22d36b':fr<.75?'#ffd23f':'#ff3b3b';x.beginPath();x.arc(cx,cy,R0,PI,PI+PI*fr);x.stroke();const na=PI+PI*fr;x.strokeStyle='#ff3b3b';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(na)*(R0-6),cy+Math.sin(na)*(R0-6));x.stroke();x.textAlign='center';x.fillStyle='#fff';x.font='700 15px GalG,GalSans,sans-serif';x.fillText(Math.round(sp),cx,cy-14);x.font='700 9px GalG,GalSans,sans-serif';x.fillText('קמ״ש',cx,cy-3)},Math.round(sp/3))}
  if(msg&&msg.life>0){msg.life-=dt;x.globalAlpha=Math.min(1,msg.life*3);x.font='700 26px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText(msg.s,W/2,H*.285);x.fillText(msg.s,W/2,H*.285);x.globalAlpha=1}};
 c.und&&c.und(()=>{const u=[];for(let i=0;i<4;i++){const g=at(i);if(g&&g.s===1)u.push([SX(g.x),SY(g.y),26])}for(const L of[C.IT,C.BN,C.ANV])for(let i=C.near(L,camX-EDL/S-5);i<L.length&&L[i].x<camX+(W+EDR)/S+5;i++)if(!me.got.has(L[i]))u.push([SX(L[i].x),SY(L[i].y),20]);return u});
 const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const raw=(now-last)/1000,dt=R&&c.fdt?c.fdt(raw):Math.min(.034,raw);last=now;t+=dt;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();
  if(st==='aim'){angT+=dt;const u=(angT/1.05)%2,q=u<1?u:2-u;ang=(10+70*q)*PI/180;}
  else if(st==='power'){pwT+=dt;const u=(pwT/.55)%2;pw=u<1?u:2-u;}
  else if(st==='ready'){lockT+=dt;if(TUT&&lockT>.55)launch()}
  if(!TUT&&(st==='aim'||st==='power'||st==='ready')){const k=clk(),n=Math.ceil(T0-k);if(n<tkN&&n>0){tkN=n;if(n<4)SFX.click()}
   if(st==='aim'&&k>TA){ang=cl(ang,.52,1.13);st='power';pwT=0;autoT=t}
   if(k>=T0){if(st==='power')pw=Math.max(pw,.5);launch()}}
  a0=st==='second'||st==='done'||me.n2?a0:ang;
  if(TUT)c.tut.ev('tick',{st,ang,pw,v3:1,y:me.y,vy:me.vy,x:me.x,T:me.T});
  shk=Math.max(0,shk-dt*7);shkP+=((shk>.5?1:0)-shkP)*Math.min(1,dt*26);popT=Math.max(0,popT-dt);burpT=Math.max(0,burpT-dt);caught=Math.max(0,caught-dt);ropeA+=dt;for(const r of ropes)r.t+=dt;ropes=ropes.filter(r=>r.t<1.3);if(miss&&(miss.t+=dt)>.5)miss=null;
  {const to=st==='fly'&&me.beans?1:0;pufB=pufB<to?Math.min(to,pufB+dt/.32):Math.max(to,pufB-dt/.5)}
  if(st!=='aim'&&st!=='power'&&st!=='ready'){tw+=dt;acc+=dt;while(acc>=1/30){acc-=1/30;for(const v of RV)if(v.b)botStep(v)}
   for(const v of RV)if(v.b){const b=v.b,w=b.ctl==='glider'?1.2-b.ga*(b.ga>0?.32:.8):b.ctl==='can'||b.ctl==='rope'?.35:Math.atan2(b.vx,b.vy);v.rot+=(w-v.rot)*Math.min(1,dt*9);if(bots[v.j]&&typeof bots[v.j]==='object')bots[v.j].L=Math.round(Math.max(b.d,b.x,0))}}
  if(st==='second'){me.sT+=dt;if(me.sT>(hur?1.2:3.2))tap()}
  if(st==='fly'){const n=Math.max(1,Math.ceil(dt*61));for(let i=0;i<n&&me.st==='fly';i++)C.step(me,dt/n,inp,EV);if(me.st==='fly'){const w=me.ctl==='glider'?1.2-me.ga*(me.ga>0?.32:.8):me.ctl==='can'||me.ctl==='rope'?.35:Math.atan2(me.vx,me.vy);rot+=(w-rot)*Math.min(1,dt*(me.cd>0?30:10));trail.push({x:me.x,y:me.y});if(trail.length>40)trail.shift();kmh=Math.hypot(me.mx||me.vx,me.vy)*3.6;vMax=Math.max(vMax,kmh);c.info(`${Math.round(Math.max(0,me.x))} מ׳`);
    if(window.unlockAch){for(const[v,id]of SUN?[[400,'cannon_sun_v400'],[500,'cannon_sun_v550'],[600,'cannon_sun_v650']]:[[220,'cannon_v250'],[290,'cannon_v350'],[340,'cannon_v450']])if(vMax>=v)unlockAch(id);for(const[d,id]of SUN?[[2000,'cannon_sun_d3k'],[3500,'cannon_sun_d5k'],[5000,'cannon_sun_d10k']]:[[800,'cannon_d1200'],[1100,'cannon_d2k'],[1500,'cannon_d4k']])if(me.x>=d)unlockAch(id);if(SUN&&me.T>=60)unlockAch('cannon_sun_1000')}}}
  WT.tick(dt);if(!c.alive()){if(SG)SG.free();return}
  const F=[at(0),at(1),at(2),at(3)],T=WT.on&&WT.T?WT.T:F[0];camera(dt,T);arrows(F);dk+=((SUN?cl((T.x-1200)/1600,0,.85):0)-dk)*Math.min(1,dt*2);
  if(R)R.pos({x:me.x,y:me.y,a:st==='aim'||st==='power'||st==='ready'?ang:rot,h:st==='aim'?0:pw,k:st==='ready'?1:st==='aim'||st==='power'?0:kind(me),s:F[0].s,d:Math.max(me.d,me.x),bt:me.boots});
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);if(SG&&SG.ok)nDraw(dt,SY(0),F);else plain(F);if(!WT.on)hud(dt);
  if(window.__C3)__C3({C,me,RV,inp,st,t,tw,S,camX,W,H,down,move,up,tap,ang,pw,ropeAng,ahead,arrAt,setMe:o=>Object.assign(me,o),fire:launch,SX,SY});
  requestAnimationFrame(frame)};
 c.info('0 מ׳');requestAnimationFrame(frame)};

const C3B=()=>{return (v=1)=>{if(window.SND2&&SND2.play('burp',-15+20*Math.log10(Math.max(.05,v))))return;const a=__K.sac();if(!a)return;const T0=a.currentTime+.01,D=.95,o=a.createOscillator(),o2=a.createOscillator(),sh=a.createWaveShaper(),am=a.createGain(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain(),nb=a.createBufferSource(),ng=a.createGain(),cu=new Float32Array(256);
     o.type='sawtooth';o2.type='square';for(let i=0;i<=38;i++){const u=i/38,f=(u<.12?85+u*420:135-62*(u-.12)/.88)*(1+(Math.random()-.5)*.26);o.frequency.linearRampToValueAtTime(f,T0+u*D);o2.frequency.linearRampToValueAtTime(f*.5,T0+u*D)}
     for(let i=0;i<256;i++)cu[i]=Math.tanh((i/128-1)*3);sh.curve=cu;l.type='sawtooth';l.frequency.setValueAtTime(34,T0);l.frequency.linearRampToValueAtTime(15,T0+D);lg.gain.value=.42;l.connect(lg).connect(am.gain);am.gain.value=.58;
     nb.buffer=__K.noiseBuf(a);ng.gain.value=.22;nb.connect(ng).connect(am);o.connect(sh);o2.connect(sh);sh.connect(am);
     for(const[f0,f1,f2,q,w]of[[330,720,380,4,1],[760,1180,820,6,.6],[2300,2500,2300,5,.14]]){const b=a.createBiquadFilter(),bg=a.createGain();b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,T0);b.frequency.linearRampToValueAtTime(f1,T0+D*.3);b.frequency.linearRampToValueAtTime(f2,T0+D);bg.gain.value=w;am.connect(b).connect(bg).connect(g)}
     g.gain.setValueAtTime(.001,T0);g.gain.exponentialRampToValueAtTime(1.9*v,T0+.05);g.gain.setValueAtTime(1.9*v,T0+D*.62);g.gain.exponentialRampToValueAtTime(.001,T0+D);g.connect(__K.OUT(a));for(const n of[o,o2,l,nb]){n.start(T0);n.stop(T0+D+.03)}}};
window.__GP['cannon']=function(c){
    if(window.MK&&window.CNN&&CNN(!!c.sun))return C3P(c,C3B());
    // world in metres: water surface y=0, the cannon on a rock at x=0; the camera zooms out as the monkey climbs so water and monkey stay in view
    const A=c.arena,G=7,cols=c.cols||PLAYERS.map(p=>p.color),ME=cols[0],bots=c.bots||[];
    A.style.background='#7fd0ff';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild;let x=cv.getContext('2d');const dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)};fit();
    const PIV={x:0,y:3.2},BL=3.4; // barrel pivot and length
    const CV_N=[[220,'cannon_v250'],[290,'cannon_v350'],[340,'cannon_v450']],CV_SUN=[[350,'cannon_sun_v400'],[400,'cannon_sun_v550'],[450,'cannon_sun_v650']]/* re-set 2026-12-10 after halving the helpers */ /* from sim /home/user/scratch/cannon/spd.js (user 2026-12-10) */; // speed achievements, km/h
    let ringB=0,spaceB=false,SUN=!!c.sun,SPACE=300,anvil=false,fuel=0,thrust=false,ast=[],astT=1,astInv=0,stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:rnd(.6,1.8)})),altMax=150,fT=0,camY=0,beans=0,burpT=0,pufB=0,pufG=0,glider=0,glideT=0,lastItem='',jetFx=[],st='walk',t=0,ang=.8,angT=0,pw=0,pwT=0,perfect=false,m={x:-9,y:1.2,vx:0,vy:0,rot:0},trail=[],splash=null,last=performance.now(),camX=-12,S=20,ended=false,msg=null,kmh=0,vMax=0;
    /* 2 shots, the farther one counts (user 2026-12-31); the guided practice keeps one. best = the farthest landing so far */
    const SHOTS=c.tut?1:2;let shot=1,best=0;
    // things in the sky (the user will describe them later): each item {x,y,r,update(dt,m),draw(x,sx,sy,S),hit(m)} goes in SKY
    const SKY=[];
    // sky bouncers (user 2026-12-09): floating trampolines held by two balloons; touching one throws the monkey up
    const SKB=[];{let bx=rnd(45,75);while(bx<12000){SKB.push({x:bx,y:rnd(10,85),w:9,hit:0,cd:0,strong:!!c.sun&&Math.random()<.3});/* purple = much stronger, sun only (user) */bx+=rnd(60,120)*(1+bx/400)/* user 2026-12-10: half as many helpers */}} /* denser (user: fly farther) */
    // golden boost rings (user: more helpers): fly through = a push forward; birds (obstacle): hit one = slowed and pushed down
    const RING=[],BIRD=[];{let rx=rnd(60,90);while(rx<12000){RING.push({x:rx,y:rnd(8,c.sun?200:75),r:3.2,got:false,fx:0});rx+=rnd(120,240)}
     let bx2=rnd(80,130);while(bx2<12000){BIRD.push({x:bx2,y:rnd(8,c.sun?160:80),vx:-rnd(3,7),ph:Math.random()*6,hit:false});BIRD[BIRD.length-1].x0=bx2;bx2+=c.sun?rnd(55,110):rnd(80,160)}}
    // sun version (user 2026-12-09): strong purple bouncers up high, anvils on balloons, space from SPACE m with asteroids and jetpacks
    const ANV=[];if(c.sun){let bx=rnd(70,110);while(bx<12000){SKB.push({x:bx,y:rnd(40,320),w:9,hit:0,cd:0,strong:true});bx+=rnd(50,100)*(1+bx/400)} /* denser (user: could not reach space); sim: ~46% of good shots reach space */}
    if(c.sun){let ax=rnd(90,140);while(ax<12000){ANV.push({x:ax,y:rnd(15,160),got:false});ax+=rnd(110,220)}} // anvils on balloons: sun only (user changed mind)
    // pickups (user 2026-12-09): a tin of beans (user 2026-12-26, was spring shoes, same push) = one tap, one burp that throws the monkey up; balloon = one tap opens it, slow descent for GLIDE s, same forward speed
    const GLIDE=5,JET=[];{let jx=rnd(70,120);while(jx<12000){JET.push({x:jx,y:c.sun?rnd(12,220):rnd(12,70),got:false,k:Math.random()<.5?'beans':'glider'});jx+=c.sun?rnd(90,170):rnd(140,260)} /* more powers (user): sun much denser */if(c.sun){let sx2=rnd(150,250);while(sx2<12000){JET.push({x:sx2,y:rnd(SPACE+15,SPACE+110),got:false,k:'jet'});sx2+=rnd(200,340)}}}
    /* a deep cartoon burp made in the browser: a rattling low voice through a mouth that opens and closes */
    const burp=(v=1)=>{if(window.SND2&&SND2.play('burp',-15+20*Math.log10(Math.max(.05,v))))return;const a=__K.sac();if(!a)return;const T0=a.currentTime+.01,D=.95,o=a.createOscillator(),o2=a.createOscillator(),sh=a.createWaveShaper(),am=a.createGain(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain(),nb=a.createBufferSource(),ng=a.createGain(),cu=new Float32Array(256);
     o.type='sawtooth';o2.type='square';for(let i=0;i<=38;i++){const u=i/38,f=(u<.12?85+u*420:135-62*(u-.12)/.88)*(1+(Math.random()-.5)*.26);o.frequency.linearRampToValueAtTime(f,T0+u*D);o2.frequency.linearRampToValueAtTime(f*.5,T0+u*D)}
     for(let i=0;i<256;i++)cu[i]=Math.tanh((i/128-1)*3);sh.curve=cu;l.type='sawtooth';l.frequency.setValueAtTime(34,T0);l.frequency.linearRampToValueAtTime(15,T0+D);lg.gain.value=.42;l.connect(lg).connect(am.gain);am.gain.value=.58;
     nb.buffer=__K.noiseBuf(a);ng.gain.value=.22;nb.connect(ng).connect(am);o.connect(sh);o2.connect(sh);sh.connect(am);
     for(const[f0,f1,f2,q,w]of[[330,720,380,4,1],[760,1180,820,6,.6],[2300,2500,2300,5,.14]]){const b=a.createBiquadFilter(),bg=a.createGain();b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,T0);b.frequency.linearRampToValueAtTime(f1,T0+D*.3);b.frequency.linearRampToValueAtTime(f2,T0+D);bg.gain.value=w;am.connect(b).connect(bg).connect(g)}
     g.gain.setValueAtTime(.001,T0);g.gain.exponentialRampToValueAtTime(1.9*v,T0+.05);g.gain.setValueAtTime(1.9*v,T0+D*.62);g.gain.exponentialRampToValueAtTime(.001,T0+D);g.connect(__K.OUT(a));for(const n of[o,o2,l,nb]){n.start(T0);n.stop(T0+D+.03)}};
    const tol=()=>16/S; // touch tolerance in metres (matches what is drawn on screen)
    const skbHalf=b=>Math.max(b.w/2,18/S);
    if(window.FUN)FUN.snd.belly.warm();
    const dropAnvil=()=>{if(anvil){anvil=false;msg={s:'הסדן נפל!',life:1}}};
    const useJet=()=>{const k=lastItem==='glider'&&glider?'glider':beans?'beans':glider?'glider':'';if(!k)return;
     if(k==='beans'){beans=0;dropAnvil();m.vy=Math.max(m.vy+17,17);jetFx.push({x:m.x,y:m.y-1.2,t:0});burpT=.75;window.FUN&&FUN.snd.belly.stop();burp();window.SHM&&SHM('burp',0,0.3,()=>[SX(m.x),SY(m.y)+15,165],SG);FY.shake(.3)}
     else{glider=0;glideT=GLIDE;dropAnvil();SFX.whoosh()}lastItem=beans?'beans':glider?'glider':''};
    // floating bouncers on the water (user 2026-12-09): land on one and you bounce on, farther the faster you hit it
    const BNC=[];{let bx=rnd(25,45);while(bx<12000){BNC.push({x:bx,w:6,hit:0});bx+=rnd(32,72)*(1+bx/400)}}
    const clouds=Array.from({length:22},(_,i)=>({x:i*40+rnd(-10,10),y:rnd(14,120),s:rnd(.7,1.5)}));
    const again=()=>{shot++;st='walk';angT=pw=pwT=0;perfect=false;Object.assign(m,{x:-12,y:1.2,vx:0,vy:0,rot:0});ringB=0;spaceB=anvil=thrust=false;fuel=0;ast=[];astT=1;astInv=0;fT=0;beans=glider=glideT=burpT=0;lastItem='';jetFx=[];trail=[];splash=null;kmh=0;
     for(const L of[JET,ANV,RING])for(const q of L)q.got=false;for(const q of RING)q.fx=0;for(const q of SKB)q.hit=q.cd=0;for(const q of BIRD){q.hit=false;q.x=q.x0}
     msg={s:'עוד ירייה!',life:1.6};SFX.whoosh();c.info('הקוף נכנס לתותח…')};
    /* NOWAIT: hur = a friend is done: from now on nobody stands long at the cannon, after 3 s it stops and fires by itself. No shot is taken away and no flight is cut */let hur=0;c.cut(()=>{hur=1},{f:5,q:1});
    const over=()=>{if(ended)return;removeEventListener('keydown',key);removeEventListener('keyup',keyUp);ended=true;st='done';c.fin(1);const res={d:best,v:Math.round(vMax)};if(c.room)WT.start(res);else c.done(res)};
    const tap=()=>{if(ended)return;
     if(st==='aim'){st='power';SFX.click();msg={s:`זווית ${Math.round(ang*180/Math.PI)}°`,life:1.2}}
     else if(st==='fly')useJet();
     else if(st==='power'){perfect=pw>=.96;if(perfect&&!SUN&&window.unlockAch)unlockAch('cannon_perfect');const v=22+40*Math.min(1,pw)*(perfect?1.06:1);SFX.boom();
      m.x=PIV.x+Math.cos(ang)*BL;m.y=PIV.y+Math.sin(ang)*BL;m.vx=Math.cos(ang)*v;m.vy=Math.sin(ang)*v;st='fly';{const fx=SX(m.x),fy=SY(m.y);FY.flash('#fff3c0',perfect?.55:.3);FY.shake(perfect?.8:.55);FY.ring(fx,fy,{r:70,c:'#ffd23f',lw:8});FY.burst(fx,fy,{n:18,c:['#ffd23f','#ff8a1f','#fff'],dir:-ang,spread:.9,sp:320,g:100});FY.smoke(fx,fy,{n:9,s:9,c:'rgba(230,230,240,.55)'});if(perfect)FY.stars(fx,fy,{n:10})}msg={s:perfect?'מושלם! 🔥':`כוח ${Math.round(pw*100)}%`,life:1.4}}};
    cv.onpointerdown=e=>{e.preventDefault();if(st==='fly'&&fuel>0){thrust=true;return}tap()};const off=()=>{thrust=false};cv.onpointerup=off;cv.onpointercancel=off;cv.onpointerleave=off;
    const key=e=>{if(!c.alive()){removeEventListener('keydown',key);return}if(e.code==='Space'){e.preventDefault();if(st==='fly'&&fuel>0){thrust=true;return}if(!e.repeat)tap()}};addEventListener('keydown',key);
    const keyUp=e=>{if(e.code==='Space')thrust=false;if(!c.alive())removeEventListener('keyup',keyUp)};addEventListener('keyup',keyUp);
    // camera: water line kept near the bottom; zoom so the monkey (and the cannon at the start) fit
    const WL=()=>H*.84;
    const WT={on:0,i:0,w:0,t0:0,res:null,T:null,
     at(i){const g=c.room.view(i,2);return g&&{st:g.s===1?'fly':g.s===2?'done':'aim',x:g.x,y:g.y,a:g.a,h:g.h,k:g.k,age:g.age}},
     live(i){const g=WT.at(i);return !!g&&!c.room.gone(i)&&g.age<8000&&g.st!=='done'},
     next(){const L=[1,2,3].filter(i=>i<=c.room.n&&WT.live(i));if(!L.length)return 0;const n=L[(L.indexOf(WT.i)+1)%L.length],d=n!==WT.i;WT.i=n;WT.w=0;WT.T=WT.at(n);if(d)camera(1e3);return 1},
     end(){if(WT.on){WT.on=0;c.done(WT.res)}},
     start(res){WT.res=res;WT.on=1;WT.t0=t;trail=[];WT.next()||WT.end()},
     tick(dt){if(!WT.on)return;WT.T=WT.at(WT.i)||WT.T;if(!WT.live(WT.i)&&(WT.w+=dt)>1.2&&!WT.next()||t-WT.t0>150){WT.end();return}
      const T=WT.T;if(T.st==='aim'){if(T.a>.1)ang=T.a;pw=T.k?T.h||0:0}
      c.info(T.st==='fly'?`👀 ${PLAYERS[WT.i].name} · ${Math.round(Math.max(0,T.x))} מ׳ · הקישו כדי להחליף`:`👀 צופים ב${PLAYERS[WT.i].name} · הקישו כדי להחליף`)}};
    A.addEventListener('pointerdown',()=>{if(WT.on)WT.next()});
    let rfK=0;const camera=dt=>{const o=WT.on&&WT.T,T=o||{st,x:m.x,y:m.y};const need=T.st==='fly'||T.st==='done'?Math.min(150,Math.max(16,(T.y+5)*1.3)):12,tS=Math.min(W/34,WL()*.92/need);S+=(tS-S)*Math.min(1,dt*4);
     const tY=T.st==='fly'?Math.max(0,T.y-95):0;camY+=(tY-camY)*Math.min(1,dt*5);
     const tx=T.st==='fly'||T.st==='done'?T.x-W*.38/S:-W*.3/S;camX+=(tx-camX)*Math.min(1,dt*(T.st==='fly'||T.st==='aim'&&o||!o&&shot>1&&st!=='done'?8:3))};
    const SX=wx=>(wx-camX)*S,SY=wy=>WL()-(wy-camY)*S;
    /* the real monkey (user 2026-12-22): rotImg picture, turned as one piece with everything it wears; the old drawn monkey stays only until the picture is ready */
    const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97},MYAW=45,realI=(eq,w)=>window.rotImg&&(rotImg(eq||{},null,MYAW,0,1,w,1)||rotImg(eq||{},null,MYAW,0,1,0,1)),mkW=()=>st==='walk'?Math.round(Math.sin(t*12)*2)*12:st==='climb'?12:24,mkP=(RI,eq)=>{const k=MKK*(PKS[(eq||{}).kind]||1);x.imageSmoothingQuality='high';x.drawImage(RI,0,0,RI.width,RI.height*.968,-52*k,-95*k,104*k,157*k)},MKK=.56,HIN=-5;
    /* the monkey's own picture blown up from the belly (user 2026-12-26): b = beans 0..1 (belly + cheeks swell, all of it turns red), g = the balloon power 0..1 (round like a balloon). The picture is 104 x 162 units; one result is kept for each player */
    const PW=184,PH=212,PX=92,PY=136,PR=1.7,PFC=[],pufP=(i,RI,b,g)=>{b=Math.round(b*8)/8;g=Math.round(g*8)/8;const o=PFC[i]||(PFC[i]={});if(o.RI===RI&&o.b===b&&o.g===g)return o.c;
     const sw=Math.round(104*PR),sh=Math.round(162*PR*.968),w=Math.round(PW*PR),h=Math.round(PH*PR);try{
      if(o.s!==RI){const q=document.createElement('canvas');q.width=sw;q.height=sh;const y=q.getContext('2d',{willReadFrequently:true});y.imageSmoothingQuality='high';y.drawImage(RI,0,0,RI.width,RI.height*.968,0,0,sw,sh);o.d=y.getImageData(0,0,sw,sh).data;o.s=RI}
      const q=o.c||(o.c=document.createElement('canvas'));if(q.width!==w){q.width=w;q.height=h}const y=q.getContext('2d'),im=y.createImageData(w,h),D=im.data,Z=o.d,B=[];
      /* swellings, first the last one on the picture: [x, y, radius, strength] */if(b)B.push([70,98,26,.4*b]);if(b)B.push([52,122,80,.7*b]);if(g)B.push([53,110,108,.78*g]);
      for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){let u=X/PR-PX+52,v=Y/PR-PY+95;for(const e of B){const dx=u-e[0],dy=v-e[1],k=(dx*dx+dy*dy)/(e[2]*e[2]);if(k<1){const m=1-e[3]*(1-k)*(1-k);u=e[0]+dx*m;v=e[1]+dy*m}}
       u=u*PR-.5;v=v*PR-.5;const x0=Math.floor(u),y0=Math.floor(v);if(x0<0||y0<0||x0>=sw-1||y0>=sh-1)continue;const fx=u-x0,fy=v-y0,n=(y0*sw+x0)*4,w0=(1-fx)*(1-fy)*Z[n+3],w1=fx*(1-fy)*Z[n+7],w2=(1-fx)*fy*Z[n+sw*4+3],w3=fx*fy*Z[n+sw*4+7],A=w0+w1+w2+w3;if(A<1)continue;
       let R=(w0*Z[n]+w1*Z[n+4]+w2*Z[n+sw*4]+w3*Z[n+sw*4+4])/A,G2=(w0*Z[n+1]+w1*Z[n+5]+w2*Z[n+sw*4+1]+w3*Z[n+sw*4+5])/A,B2=(w0*Z[n+2]+w1*Z[n+6]+w2*Z[n+sw*4+2]+w3*Z[n+sw*4+6])/A;
       if(b){const L=(R*.35+G2*.5+B2*.15)/255,z=.72*b;R+=(Math.min(255,60*Math.min(1,L*6)+L*330)-R)*z;G2+=(L*L*190-G2)*z;B2+=(L*L*150-B2)*z}
       const p=(Y*w+X)*4;D[p]=R;D[p+1]=G2;D[p+2]=B2;D[p+3]=A}
      y.putImageData(im,0,0);o.RI=RI;o.b=b;o.g=g;return o.c}catch(e){return null}},
     mkF=(i,RI,eq,b,g)=>{const C=(b>.06||g>.06)&&pufP(i,RI,b,g);if(!C)return mkP(RI,eq);const k=MKK*(PKS[(eq||{}).kind]||1);x.imageSmoothingQuality='high';x.drawImage(C,-PX*k,-PY*k,PW*k,PH*k);
      if(g>.3){/* the shine and the knot of a balloon */x.save();x.globalAlpha=Math.min(1,(g-.3)*1.6);x.fillStyle='#ffffff85';x.beginPath();x.ellipse(-22*k,0,6*k,14*k,.45,0,7);x.fill();x.restore()}};
    /* what a friend's phone tells: 2 = full of beans, 3 = balloon, 4 = burping */const gk=g=>g&&g.s===1&&g.k>1?g.k:0,GKL=[];
    for(let i=0;i<4;i++)if(!i||c.room&&i<=c.room.n)realI(pinfo(i).eq,24);
    const monkey=(px,py,rot,sc)=>{const RI=realI(pinfo(0).eq,mkW());if(RI){const k=MKK*(PKS[(pinfo(0).eq||{}).kind]||1),fy=60*k;x.save();x.translate(px,py);if(!(SG&&SG.ok))DNCP(x,0,fy*sc,70*sc);x.rotate(rot);x.scale(sc,sc);
      if(fuel>0){x.save();x.translate(5,8);x.scale(1.6,1.6);if(thrust&&!(SG&&SG.ok)){x.fillStyle='#ffb02e';x.beginPath();x.moveTo(-17,9);x.lineTo(-14,20+Math.sin(t*40)*4);x.lineTo(-11,9);x.moveTo(-10,9);x.lineTo(-7.5,19+Math.cos(t*40)*4);x.lineTo(-5,9);x.fill()}x.fillStyle='#8a94a8';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.roundRect(-18,-10,7,20,3.5);x.roundRect(-11.5,-10,7,20,3.5);x.fill();x.stroke();x.fillStyle='#ff3b3b';x.fillRect(-18,-3,13.5,4);x.restore()}
      mkF(0,RI,pinfo(0).eq,pufB,pufG);
      if(glider){x.strokeStyle='#1d2340';x.lineWidth=.9;x.beginPath();x.moveTo(15*k/.5,8);x.lineTo(20*k/.5,-4);x.stroke();x.fillStyle='#ff4fa0';x.beginPath();x.ellipse(21*k/.5,-9,4,5.4,.3,0,7);x.fill();x.stroke();x.fillStyle='#ffffffb0';x.beginPath();x.ellipse(21*k/.5-1.4,-11,.9,1.8,.3,0,7);x.fill()}
      x.restore();return}
     x.save();x.translate(px,py);if(!(SG&&SG.ok))DNCP(x,0,18*sc,40*sc);x.rotate(rot);x.scale(sc*(1+.5*Math.max(pufB,pufG)),sc);
     if(fuel>0){/* space jetpack on the back */if(thrust){x.fillStyle='#ffb02e';x.beginPath();x.moveTo(-17,9);x.lineTo(-14,20+Math.sin(t*40)*4);x.lineTo(-11,9);x.moveTo(-10,9);x.lineTo(-7.5,19+Math.cos(t*40)*4);x.lineTo(-5,9);x.fill()}x.fillStyle='#8a94a8';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.roundRect(-18,-10,7,20,3.5);x.roundRect(-11.5,-10,7,20,3.5);x.fill();x.stroke();x.fillStyle='#ff3b3b';x.fillRect(-18,-3,13.5,4)}
     if(glider){/* small deflated balloon in the hand while held (user) */x.strokeStyle='#1d2340';x.lineWidth=.7;x.beginPath();x.moveTo(11,-10);x.lineTo(13,-16);x.stroke();x.fillStyle='#ff4fa0';x.beginPath();x.ellipse(13.5,-19,2.6,3.5,.3,0,7);x.fill()}x.fillStyle=ME;
     x.beginPath();x.ellipse(0,0,7,9,0,0,7);x.fill();SKF(x,6);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(1,1,4,6,0,0,7);x.fill();
     x.strokeStyle=ME;x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(-5,-4);x.lineTo(-11,-10);x.moveTo(5,-4);x.lineTo(11,-10);x.moveTo(-3,7);x.lineTo(-6,14);x.moveTo(3,7);x.lineTo(6,14);x.stroke();FEET(x,[[-6,14],[6,14]],.8);
     x.fillStyle=ME;x.beginPath();x.arc(-7,-15,3.2,0,7);x.arc(7,-15,3.2,0,7);x.arc(0,-14,7.5,0,7);x.fill();SKF(x,6,undefined);x.fillStyle='#e8b98a';x.beginPath();x.ellipse(0,-12.5,5,4.6,0,0,7);x.fill();
     x.fillStyle='#1d2340';x.beginPath();x.arc(-2.2,-14,1.1,0,7);x.arc(2.2,-14,1.1,0,7);x.fill();x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.arc(0,-11.5,2,.2,2.9);x.stroke();
     // helmet with red and yellow stripes (user), unless the player wears a hat from the shop
     /* user 2026-12-10: the cannon helmet always, the worn hat and glasses are hidden */
     {x.save();x.beginPath();x.arc(0,-16.5,8.6,Math.PI,0);x.closePath();x.clip();x.fillStyle='#ff3b3b';x.fillRect(-9,-26,18,10);x.fillStyle='#ffd23f';x.fillRect(-9,-26,5,10);x.fillRect(4,-26,5,10);x.fillRect(-1.6,-26,3.2,10);x.restore();x.fillStyle='#ffd23f';x.fillRect(-9.4,-17.4,18.8,2);x.strokeStyle='#1d2340';x.lineWidth=.9;x.beginPath();x.arc(0,-16.5,8.6,Math.PI,0);x.closePath();x.stroke();}gear(x,0,-14,7.5,true,undefined,['hat','eyes']);x.restore()};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); the cannon with its power meter, the dials and the texts stay on the 2D canvas ---------- */
    const NZ=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
    /* uA: scroll x, scroll y, space 0..1, sun version; uB.x: where the water starts (0..1) */
    const SKYP=NZ+`float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
void main(){vec2 p=vT;float ar=uR.z/uR.w;vec3 a=mix(vec3(.10,.40,.86),vec3(.20,.36,.78),uA.w),b=mix(vec3(.70,.91,1.),vec3(1.,.80,.60),uA.w),c=mix(a,b,smoothstep(0.,max(.3,uB.x),p.y));
vec2 q=vec2(p.x*ar,p.y),s=vec2(ar*.74,.2);float d=length(q-s);
vec2 w=vec2(q.x*1.5+uA.x*.55+uTm*.01,q.y*2.6-uA.y*.6);float f=fb(w+fb(w*.8+4.)*.45),cl=smoothstep(.52,.76,f);
c+=mix(vec3(1.,.95,.75),vec3(1.,.72,.38),uA.w)*(exp(-d*5.)*.4+exp(-d*30.)*.6);
vec3 cc=mix(vec3(.80,.88,.97),vec3(1.),smoothstep(.5,.85,f+.12*(1.-p.y)));cc=mix(cc,cc*vec3(1.,.86,.78),uA.w);c=mix(c,cc,cl*.8);
c=mix(c,vec3(1.,.98,.88),smoothstep(.052,.045,d));
if(uA.z>.001){vec2 g=q*1.3+uA.xy*.06;float m=fb(g*1.7+fb(g*2.3)*1.2),k=fb(g*2.6+9.);vec3 z=vec3(.012,.012,.055)+vec3(.30,.08,.42)*pow(smoothstep(.42,.85,m),2.)+vec3(.05,.24,.42)*pow(smoothstep(.45,.9,k),2.);
vec2 gd=(q+uA.xy*.12)*46.,id=floor(gd),fr=fract(gd)-.5;float r=h(id+3.);if(r>.86){vec2 o=vec2(h(id+7.),h(id+11.))-.5;z+=vec3(1.,.95,.9)*smoothstep(.16,.0,length(fr-o*.7))*(r-.86)*7.*(.6+.4*sin(uTm*3.+r*90.));}
vec2 e=q-vec2(ar*.5,2.35);z+=vec3(.15,.5,1.)*exp(-max(length(e)-1.5,0.)*9.)*.55;c=mix(c,z,uA.z);}
o=vec4(clamp(c,0.,1.),1.);}`;
    const SEAP=NZ+`void main(){vec2 p=vec2(uR.x+vT.x*uR.z,vT.y*uR.w);float k=uA.z,x=p.x/k+uA.x,y=p.y,t=uTm;
float sf=sin(x*.42+t*1.9)*1.7+sin(x*.9-t*1.3)*1.+sin(x*2.1+t*2.7)*.5;float dy=y-7.-sf*uA.w;if(dy<0.){o=vec4(0.);return;}
float z=1./(1.+dy*.045);vec2 q=vec2(x*(.16+.5*z),dy*.13+t*.5);float a=net(q*vec2(1.3,1.6),t*1.1),b=n(vec2(x*.7,dy*.2-t*.8));
vec3 c=mix(vec3(.10,.55,.86),vec3(.02,.16,.42),smoothstep(0.,75.,dy));c=mix(c,c*vec3(1.35,.85,.8),uB.w*.5);
c+=vec3(.20,.42,.50)*a*.45*(1.-smoothstep(10.,90.,dy));c+=vec3(.25,.35,.35)*smoothstep(.62,.85,b)*.3;
float sx=exp(-pow((vT.x-.72)*5.,2.));c+=mix(vec3(1.,.95,.75),vec3(1.,.7,.4),uB.w)*sx*.4*step(.55,n(vec2(x*2.6+t*2.,dy*.5-t*3.)))*(1.-smoothstep(0.,70.,dy));
float fm=smoothstep(3.6,.4,dy-1.5*n(vec2(x*1.8,t*2.)));c=mix(c,vec3(.90,.98,1.),fm*.92);
c*=min(texture(uM,vL).rgb*2.,vec3(1.5));o=vec4(min(c,.97),1.)*mix(1.,.94,0.);}`;
    if(window.GFX&&GFX.on&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:SKYP,sea:SEAP},amb:[.5,.5,.5]});
    if(SG)FY.burst=(px,py,q={})=>{if(!SG.ok)return FX.burst(px,py,q);const c0=(q.c||[])[0];if(c0==='#e6f6ff'){for(let i=0;i<(q.n||16)*1.6;i++){const a=-Math.PI/2+SG.rn(-.75,.75),v=SG.rn(.35,1.25)*(q.sp||220);SG.add({k:i%4?'disc':'streak',spark:i%4?0:1,x:px+SG.rn(-14,14),y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:620,s:SG.rn(2,5.5),d:SG.rn(.5,1.1),c:i%3?0xd8f2ff:0xffffff,a:.95})}SG.puffs(px,py-6,9,0xf0faff,20,{lit:0,a:.6});return}
     if(c0==='#ffffff'){for(let i=0;i<14;i++)SG.add({k:'leaf',x:px,y:py,vx:SG.rn(-120,120),vy:SG.rn(-150,40),g:110,dr:1.4,s:SG.rn(9,15),d:SG.rn(.8,1.5),c:0xffffff,a:1,r:Math.random()*6,vr:SG.rn(-6,6)});return}
     SG.bk=['star','chunk'];SG.bc=[0xffd23f,0xff8a1f,0xffffff];SG.fx.burst(px,py,q)};
    const bake=(key,w,h,px,py,res,fn,ttl)=>SG.pic(key,w,h,px,py,res,g=>{const sv=x;x=g;try{fn(g)}finally{x=sv}},ttl);
    let pufK='0/0',gC=null,gSt='',gTr=[],gDs=0,gIs=null;const GIS=Array.from({length:7},(_,i)=>({x:i*230+rnd(0,120),k:i%3,s:rnd(.75,1.25)}));
    const gBal=(col,hi,dk2)=>bake('bal'+col,26,34,13,16,3,x=>{const g=x.createRadialGradient(-3.5,-5,1,0,0,13);g.addColorStop(0,hi);g.addColorStop(.35,col);g.addColorStop(1,dk2);x.fillStyle=g;x.strokeStyle='#1d234090';x.lineWidth=1;x.beginPath();x.ellipse(0,0,10,12.4,0,0,7);x.fill();x.stroke();x.fillStyle=dk2;x.beginPath();x.moveTo(-2.6,15);x.lineTo(2.6,15);x.lineTo(0,11.6);x.fill();x.fillStyle='#ffffffc0';x.beginPath();x.ellipse(-4,-5.4,1.9,3.6,.45,0,7);x.fill()});
    const gTramp=(k,c1,c2,p1,p2)=>bake('tr'+k,96,34,48,17,2.6,x=>{x.fillStyle='#0003';x.beginPath();x.ellipse(0,5,43,9,0,0,7);x.fill();const rg=x.createLinearGradient(0,-9,0,11);rg.addColorStop(0,c2);rg.addColorStop(1,c1);x.fillStyle=c1;x.strokeStyle='#1d2340';x.lineWidth=1.6;x.beginPath();x.ellipse(0,1.6,44,10,0,0,7);x.fill();x.stroke();x.save();x.clip();for(let i=0;i<14;i++){x.fillStyle=i%2?'#ffffff':rg;const a=i/14*6.283,b=(i+1)/14*6.283;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*60,Math.sin(a)*14);x.lineTo(Math.cos(b)*60,Math.sin(b)*14);x.fill()}x.fillStyle='#0002';x.fillRect(-50,4,100,12);x.fillStyle='#ffffff50';x.fillRect(-50,-9,100,4);x.restore();const g=x.createRadialGradient(-10,-4,2,0,-1,36);g.addColorStop(0,p1);g.addColorStop(1,p2);x.fillStyle=g;x.strokeStyle='#1d2340b0';x.lineWidth=1.2;x.beginPath();x.ellipse(0,-1.4,33,6.4,0,0,7);x.fill();x.stroke();x.strokeStyle='#ffffff60';x.lineWidth=1;for(const s of[.4,.7]){x.beginPath();x.ellipse(0,-1.4,33*s,6.4*s,0,0,7);x.stroke()}});
    const gHalf=f=>bake('rg'+f,44,96,22,48,3,x=>{x.beginPath();x.rect(f?0:-22,-48,22,96);x.clip();for(const[w,c2]of[[9,'#7a4d00'],[6.4,'#ffb51f'],[3,'#ffe98a']]){x.strokeStyle=c2;x.lineWidth=w;x.beginPath();x.ellipse(f?0:0,0,15,41,0,0,7);x.stroke()}x.strokeStyle='#ffffffd0';x.lineWidth=1.4;x.beginPath();x.ellipse(-.8,-.6,15.6,41.6,0,3.5,4.6);x.stroke()});
    const gIsl=k=>bake('isl'+k,220,110,110,100,1.6,x=>{const q=GFX.seeded(k*31+7);const g=x.createLinearGradient(0,-80,0,2);g.addColorStop(0,'#6ea88e');g.addColorStop(1,'#a9cdb8');x.fillStyle=g;x.beginPath();x.moveTo(-104,2);if(k===0){x.quadraticCurveTo(-60,-12,-34,-62);x.lineTo(-20,-70);x.lineTo(-6,-66);x.lineTo(8,-71);x.quadraticCurveTo(46,-14,104,2)}else{for(let X=-104;X<=104;X+=8)x.lineTo(X,-Math.pow(Math.cos(X/104*1.57),.7)*(k===1?26:38)*(1+.25*Math.sin(X*.09+k)))}x.lineTo(104,2);x.fill();if(k)for(let i=0;i<5;i++){const X=-60+i*28+q()*12,h2=26+q()*18,b=-14-q()*10;x.strokeStyle='#8d9a80';x.lineWidth=2.4;x.beginPath();x.moveTo(X,b+8);x.quadraticCurveTo(X+4,b-h2*.5,X+6,b-h2);x.stroke();x.strokeStyle='#4f9473';x.lineWidth=2.6;x.lineCap='round';for(let j=0;j<6;j++){const a=-3+j*.56;x.beginPath();x.moveTo(X+6,b-h2);x.quadraticCurveTo(X+6+Math.cos(a)*9,b-h2+Math.sin(a)*8-4,X+6+Math.cos(a)*16,b-h2+Math.sin(a)*7+6);x.stroke()}}x.fillStyle='#f4e3b0';x.beginPath();x.ellipse(0,1,96,4.5,0,0,7);x.fill()});
    /* smoke out of both ears while the beans boil, and the cloud of the burp out of the mouth (places on the picture, in its own units) */
    const gGas=(Q,dt,X,Y,z,rot,boil,brp,calm)=>{const at=(u,v)=>[X+(u*Math.cos(rot)-v*Math.sin(rot))*.56*z,Y+(u*Math.sin(rot)+v*Math.cos(rot))*.56*z];
     if(boil)for(const sd of[-1,1])if(Math.random()<dt*(calm?9:24)){const p=at(sd<0?-24:30,-24),a=rot+(sd<0?Math.PI+.45:-.45)+Q.rn(-.16,.16),v=Q.rn(120,190)*z;Q.add({k:'puff',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-18,dr:2.6,s:9*z,s1:Q.rn(26,40)*z,d:Q.rn(.5,.8),c:0xffffff,a:.9,lit:0,r:Math.random()*6,vr:Q.rn(-2,2)})}
     if(brp){const p=at(26,2);for(let n=calm?1:3;n--;)if(Math.random()<dt*50){const a=Math.PI/2+Q.rn(-.55,.55),v=Q.rn(120,330)*z;Q.add({k:'puff',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:2.4,s:14*z,s1:Q.rn(50,88)*z,d:Q.rn(.7,1.25),c:[0x9be23c,0x6fc62a,0xc8f268][n%3],a:.8,lit:0,r:Math.random()*6,vr:Q.rn(-1.5,1.5)})}}};
    const vRot=()=>m.rot*(1-.6*pufG)+Math.sin(t*2.2)*.12*pufG+(burpT>0?Math.sin(t*38)*.16*burpT:0),vPul=()=>1+.12*Math.max(pufB,pufG)+(pufB>.5?.05*Math.sin(t*15):0)+(pufG>.5?.03*Math.sin(t*3):0);
    const gDraw=(dt0,wl,GC,I)=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();
     if(gC){const k=S/gC[1];Q.shift((gC[0]-camX)*S,WL()*(1-k)-(gC[2]-camY)*S,k)}gC=[camX,S,camY];
     Q.world(1,0,0);const dk=SUN&&st==='fly'?Math.max(0,Math.min(1,(m.y-80)/(SPACE-80))):gDs;gDs=dk;
     Q.back('sky',{uA:[(camX%4000)*.012,camY*.006,dk,SUN?1:0],uB:[Math.min(1.2,wl/H),0,0,0]},.5,2);
     if(wl<H+80&&dk<1)for(const i of GIS){const z=i.s*(.55+.45*Math.min(1,S/14)),X=((i.x-camX*S*.10)%1610+1610)%1610-220;if(X<W+140)Q.put(gIsl(i.k),X,wl+3,z,z,0,(1-dk)*.85)}
     if(wl<H+12)Q.area('sea',0,wl-9,W,H-wl+9,{uA:[camX%6283.18,0,S,Math.min(1,S/9)],uB:[0,0,0,SUN?1:0]},1);
     /* distance buoys */
     const step=S<1.4?250:S<3?100:S<7?50:25,buoy=bake('buoy',18,30,9,22,3,x=>{x.fillStyle='#fff';x.fillRect(-1,-16,2,12);x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(1,-16);x.lineTo(8,-13);x.lineTo(1,-10);x.fill();x.fillStyle='#ff5a3b';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.ellipse(0,0,6.5,5,0,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(-6.2,-1.4,12.4,2.6)});
     if(wl<H+40)for(let d=step*Math.ceil(Math.max(0,camX)/step);SX(d)<W+20+EDR;d+=step){if(d<=0)continue;const X=SX(d);Q.put(buoy,X,wl+Math.sin(TT*2+d)*1.6,1,1,Math.sin(TT*1.6+d)*.12);Q.label(d+' מ׳',X,wl+18,12,'#ffffff',3)}
     /* landing flags of the others, live friends */
     for(let i=0;i<4;i++){const r=!i?(shot>1?{d:best}:null):GC[i]?(GC[i].s===2?{d:GC[i].d}:null):bots[i];if(!r)continue;const X=SX(r.d);if(X<-20-EDL||X>W+20+EDR)continue;Q.spr('glow',X,wl-14,60,60,0,Q.hx(cols[i].length===7?cols[i]:'#ffffff'),.5,1);Q.put(bake('fl'+i,30,40,6,34,3,x=>{x.fillStyle='#0a3a5a80';x.beginPath();x.ellipse(1,3,8,2.5,0,0,7);x.fill();x.strokeStyle='#1d2340';x.lineWidth=3.4;x.beginPath();x.moveTo(0,2);x.lineTo(0,-28);x.stroke();x.strokeStyle='#fff';x.lineWidth=1.8;x.stroke();x.fillStyle=cols[i];x.strokeStyle='#1d2340';x.lineWidth=1.2;x.beginPath();x.moveTo(1,-28);x.quadraticCurveTo(10,-31,20,-24);x.quadraticCurveTo(10,-22,1,-15);x.closePath();x.fill();x.stroke();x.beginPath();x.arc(0,2,4.6,0,7);x.fill();x.stroke()}),X,wl,1+.06*Math.sin(TT*6+i),1)}
     /* floats on the water, bouncers in the sky */
     for(const b of BNC){const X=SX(b.x);if(X<-60-EDL||X>W+60+EDR)continue;const hw=b.w/2*S+4,sq=b.hit>0?.55:1;b.hit=Math.max(0,b.hit-dt0);const y=wl+Math.sin(TT*2+b.x)*1.6,z=hw/44;Q.spr('soft',X,y+5,hw*2.7,14,0,0x06304a,.5);Q.put(gTramp('w','#d8281f','#ff6a5a','#7dffab','#17a850'),X,y,z,Math.max(.62,Math.min(1.15,z*1.3))*sq);if(S>3&&Math.random()<dt)Q.add({k:'disc',x:X+Q.rn(-hw,hw),y,vy:-26,g:80,s:2.4,d:.5,c:0xffffff,a:.8})}
     for(const b of SKB){const X=SX(b.x),Y=SY(b.y)+Math.sin(TT*1.7+b.x)*1.5;b.hit=Math.max(0,b.hit-dt0);if(X<-80-EDL||X>W+80+EDR||Y<-60||Y>H+40)continue;const hw=skbHalf(b)*S,sq=b.hit>0?.5:1,z=(hw+4)/44,cc=b.strong?0xb060ff:0x4aff9a;
      Q.spr('glow',X,Y,hw*3.2+30,70,0,cc,b.strong?.6:.32,1);if(b.strong)Q.light(X,Y,60,cc,.3);for(const s of[-1,1]){const bx=X+s*hw*.7,sw=Math.sin(TT*1.5+b.x+s)*2;Q.line(bx,Y,bx+sw,Y-28,1.4,0xffffff,.85);Q.put(b.strong?(s<0?gBal('#b77bff','#f0e0ff','#5a1fb0'):gBal('#8a3cff','#dcc0ff','#3f0f96')):s<0?gBal('#ff5fa2','#ffd0e6','#b8246a'):gBal('#ffd23f','#fff6c0','#c98a00'),bx+sw,Y-40,.95,.95,sw*.05)}
      Q.put(b.strong?gTramp('p','#5a1fb8','#a45aff','#e6c8ff','#9a4aff'):gTramp('g','#d8281f','#ff6a5a','#7dffab','#17a850'),X,Y,z,.9*sq);if(b.hit>.27&&!b._h){b._h=1;Q.ring(X,Y,70,cc,.4,.9);Q.sparks(X,Y,14,cc,300,-1.57,1.2);Q.flash(X,Y,150,cc,.8,.3)}if(b.hit<=0)b._h=0}
     /* turbo rings: the back half now, the front half after the monkey */
     const RV=[];for(const r of RING){const X=SX(r.x),Y=SY(r.y);r.fx=Math.max(0,r.fx-dt0);if(X<-60-EDL||X>W+60+EDR||Y<-70||Y>H+70)continue;const ry=Math.max(18,r.r*S),z=ry/41,al=r.got?Math.max(.22,r.fx):1;RV.push([X,Y,z*(r.fx>0?1+(.6-r.fx)*.9:1),al]);if(!r.got){Q.spr('glow',X,Y,ry*3.4,ry*3.4,0,0xffb01a,.6+.15*Math.sin(TT*5+r.x),1);Q.light(X,Y,ry*2,0xffc040,.3);for(let k=0;k<3;k++){const u=(TT*1.3+k/3)%1;Q.spr('chev',X-26*z*0+(-20+u*52),Y,15*Math.min(1.3,z+.5),10*Math.min(1.3,z+.5),-1.571,0xfff3a0,Math.sin(u*3.14)*.95,1)}}Q.put(gHalf(0),X,Y,RV[RV.length-1][2],RV[RV.length-1][2],0,al)}
     for(const b of BIRD){const X=SX(b.x),Y=SY(b.y);if(X<-50-EDL||X>W+50+EDR||Y<-40||Y>H+40)continue;const k=Math.max(1.5,S/12)*1.05,f=Math.sin(b.ph),wg=bake('wing',30,20,3,14,5,x=>{x.fillStyle='#ffffff';x.strokeStyle='#3a4560';x.lineWidth=.9;x.lineJoin='round';x.beginPath();x.moveTo(-1.5,1.5);x.quadraticCurveTo(4,-9,13,-10.5);x.quadraticCurveTo(20,-10.5,25,-6);x.quadraticCurveTo(15,-4.5,5,2.5);x.closePath();x.fill();x.stroke();x.fillStyle='#6a7590';x.beginPath();x.moveTo(17,-10);x.quadraticCurveTo(21,-9.6,25,-6);x.quadraticCurveTo(20,-5.6,16.5,-4.8);x.fill()}),bd=bake('bird',28,16,15,8,5,x=>{x.fillStyle='#fff';x.strokeStyle='#3a4560';x.lineWidth=.9;x.beginPath();x.moveTo(-9,-1.4);x.quadraticCurveTo(-6,-5.6,0,-3.6);x.quadraticCurveTo(7,-2.6,11.5,.4);x.quadraticCurveTo(5,4.4,-2,4);x.quadraticCurveTo(-9,3.4,-9,-1.4);x.fill();x.stroke();x.fillStyle='#ff9a1f';x.beginPath();x.moveTo(-8.6,-1.6);x.lineTo(-13.4,.6);x.lineTo(-8.4,1.6);x.closePath();x.fill();x.stroke();x.fillStyle='#1d2340';x.beginPath();x.arc(-5.6,-1.8,.95,0,7);x.fill()}),rr0=b.hit?.7:f*.06,z=k*.75;
      Q.put(wg,X+1*k,Y-1.5*k,z*.8,z*(b.hit?-.5:f),rr0,.85,0,0,0xc8d2e6);Q.put(bd,X,Y,z,z,rr0);Q.put(wg,X-.5*k,Y-1*k,-z*.35-z*.4,z*(b.hit?-.6:f*1.05),rr0)}
     for(const a of ANV){if(a.got)continue;const X=SX(a.x),Y=SY(a.y)+Math.sin(TT*2+a.x)*3;if(X<-40-EDL||X>W+40+EDR||Y<-60||Y>H+40)continue;Q.spr('glow',X,Y,76,60,0,0xff2a1a,.4+.15*Math.sin(TT*6),1);Q.line(X,Y-6,X,Y-26,1.4,0xffffff,.9);Q.put(gBal('#ff3b3b','#ffc0b8','#9a1010'),X,Y-38);Q.put(bake('anv',36,28,18,14,3,()=>I.anvIcon(0,0,1.2)),X,Y,1.05,1.05,Math.sin(TT*2+a.x)*.08)}
     for(const a of ast){const X=SX(a.x),Y=SY(a.y),r=Math.max(9,a.r*S);if(X<-r||X>W+r||Y<-r||Y>H+r)continue;Q.light(X,Y,r*5,0xff7a2a,.5);Q.spr('glow',X,Y,r*5,r*5,0,0xff6a1a,.7,1);Q.spr('streak',X+r*2.6,Y,r*6,r*2,Math.PI,0xff8a2a,.95,1);if(Math.random()<dt*Q.n3(40))Q.add({t3:Q.t3,k:'fire',ramp:1,x:X+r*.5,y:Y+Q.rn(-r,r)*.5,vx:Q.rn(40,140),vy:Q.rn(-20,20),s:r*1.1,s1:r*.3,d:.5,a:.9,r:Math.random()*6});Q.put(bake('ast'+(a.r*10|0),48,48,24,24,2.4,x=>{const g=x.createRadialGradient(-6,-7,2,0,0,22);g.addColorStop(0,'#c9b49c');g.addColorStop(.6,'#8a7562');g.addColorStop(1,'#43362c');x.fillStyle=g;x.strokeStyle='#241c16';x.lineWidth=2;x.beginPath();for(let k=0;k<9;k++){const q=k/9*6.283,z=20*(.8+.2*Math.sin(k*2.7+a.r));x.lineTo(Math.cos(q)*z,Math.sin(q)*z)}x.closePath();x.fill();x.stroke();for(const[u,v,w]of[[-6,-4,4.4],[6,6,3],[5,-8,2.2]]){x.fillStyle='#54463a';x.beginPath();x.arc(u,v,w,0,7);x.fill();x.strokeStyle='#d8c4ac70';x.lineWidth=1;x.beginPath();x.arc(u,v,w,.4,2.4);x.stroke()}}),X,Y,r/20,r/20,a.rot,1,.6)}
     for(const j of JET){if(j.got)continue;const X=SX(j.x),Y=SY(j.y)+Math.sin(t*3+j.x)*4;if(X<-40-EDL||X>W+40+EDR||Y<-40||Y>H+40)continue;const cc=j.k==='beans'?0x8fe040:j.k==='jet'?0xffa02a:0xff6ac0;Q.light(X,Y,60,cc,.35);Q.spr('glow',X,Y,92,92,0,cc,.7,1);Q.spr('bub',X,Y,50+3*Math.sin(TT*5),50+3*Math.sin(TT*5),0,0xffffff,.9,1);Q.put(bake('ic'+j.k,40,44,20,20,3,()=>(j.k==='beans'?I.beanIcon:j.k==='jet'?I.jetIcon:I.gliderIcon)(0,0,1.15),j.k==='jet'?.09:0),X,Y-2);{const k=(TT*.9+j.x)%1;Q.spr('thin',X,Y,46+k*32,46+k*32,0,cc,(1-k)*.6,1)}if(Math.random()<dt*5)Q.add({k:'star',x:X+Q.rn(-20,20),y:Y+Q.rn(-20,20),s:3,s1:9,d:.5,c:0xffffff,a:.9,add:1,vr:4})}
     for(const f of jetFx){if(f.t===0)Q.ring(SX(f.x),SY(f.y),60,0xa8f040,.4,.9);f.t+=dt0}
     /* the rock with its palm */
     if(SX(6)>-60){const X=SX(0),z=S/20;Q.put(bake('rock',440,240,220,190,Math.min(2.2,1.6*Q.D),x=>{const q=GFX.seeded(5),yT=-46,g=x.createLinearGradient(0,yT,0,20);g.addColorStop(0,'#a89078');g.addColorStop(.5,'#7a6552');g.addColorStop(1,'#4a3c30');x.fillStyle=g;x.strokeStyle='#2e241c';x.lineWidth=2;x.beginPath();x.moveTo(-280,14);x.quadraticCurveTo(-220,-44,-80,yT);x.lineTo(50,yT);x.quadraticCurveTo(80,-20,100,14);x.closePath();x.fill();x.stroke();x.save();x.clip();for(let k=0;k<30;k++){x.fillStyle=k%2?'#00000020':'#ffffff1c';x.beginPath();const X=-210+q()*300,Y=yT+8+q()*50;x.moveTo(X,Y);x.lineTo(X+12+q()*18,Y-4);x.lineTo(X+18+q()*14,Y+8);x.lineTo(X+4,Y+10);x.fill()}x.fillStyle='#4f9a3f';x.beginPath();x.moveTo(-290,-60);x.lineTo(60,-60);x.lineTo(62,yT+4);for(let X=60;X>-230;X-=9)x.quadraticCurveTo(X-4,yT+11+(X<-80?(-80-X)*.12:0)+q()*7,X-9,yT+4+(X<-80?(-80-X)*.12:0));x.fill();x.fillStyle='#8fd05a70';x.fillRect(-290,-60,352,16);x.restore();
       x.save();x.translate(-168,-30);x.lineCap='round';for(let k=0;k<9;k++){const u=k/8;x.fillStyle=k%2?'#8a5a30':'#a8763f';x.fillRect(-16*u*u-5+2*u,-118*u-8,10-4*u,17)}x.translate(-16,-120);for(const[c2,s]of[['#1f6a35',1.08],['#3aa84c',1]])for(let i=0;i<8;i++){const a=-3.1+i*.47,L=58*s,ex=Math.cos(a)*L,ey=Math.sin(a)*L*.5+Math.abs(Math.cos(a))*L*.45;x.fillStyle=c2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(ex*.55,ey*.5-24,ex,ey);x.quadraticCurveTo(ex*.5,ey*.5-4,0,0);x.fill()}x.fillStyle='#5b3a16';for(const[u,v]of[[-4,3],[4,4],[0,7]]){x.beginPath();x.arc(u,v,4.6,0,7);x.fill()}x.restore();x.fillStyle='#eafaff';for(let k=0;k<20;k++){x.beginPath();x.ellipse(-214+k*16+q()*6,10+q()*3,9,3.6,0,0,7);x.fill()}}),X,wl,z,z)}
     Q.parts(1);
     /* live friends */
     for(let i=1;i<4;i++){const g=GC[i];if(!(g&&g.age<6000&&g.s===1))continue;const X=SX(g.x),Y=SY(g.y);if(X<-40-EDL||X>W+40+EDR||Y<-40||Y>H+40)continue;const RG=realI(pinfo(i).eq,24);if(RG){const q=Math.max(1,Math.min(1.4,S/16));Q.spr('glow',X,Y,120*q,120*q,0,Q.hx(cols[i].length===7?cols[i]:'#ffffff'),.4,1);const kk=gk(g),K2=kk===2||kk===3?kk:0;Q.put(bake('gr'+i,150,150,75,75,1.4*Q.D,()=>mkF(i,RG,pinfo(i).eq,K2===2?1:0,K2===3?1:0),GKL[i]!==(GKL[i]=K2)?-1:0),X,Y,q,q,(g.a||0)*(K2===3?.4:1),.92);if(kk===2||kk===4)gGas(Q,dt,X,Y,q*(PKS[(pinfo(i).eq||{}).kind]||1),g.a||0,kk===2,kk===4,1);Q.label(PLAYERS[i].name,X,Y-54*q,12,cols[i],3);continue}Q.spr('glow',X,Y-6,80,80,0,0xffffff,.35,1);Q.put(bake('gb'+i,26,32,13,12,3,x=>{x.fillStyle=cols[i];x.strokeStyle='#1d2340';x.lineWidth=1.2;x.beginPath();x.ellipse(0,4,9,12,0,0,7);x.fill();x.stroke()}),X,Y,1,1,g.a||0,.85);Q.put(bake('gh'+i,44,44,22,22,3,()=>mhead(x,0,0,10,cols[i],pinfo(i).eq),2),X,Y-12,1,1,0,.9);Q.label(PLAYERS[i].name,X,Y-32,12,cols[i],3)}
     /* the monkey */
     const ms=Math.max(1,Math.min(1.4,S/16)),mk0=()=>{const rl=!!realI(pinfo(0).eq,mkW());return bake('me'+(rl?'R'+mkW():'')+[pufB>.06||pufG>.06?'P':0,glider?1:0,fuel>0?1:0,!rl&&thrust?1:0].join(''),150,150,75,75,1.4*Q.D,()=>monkey(0,0,0,1),pufK!==(pufK=Math.round(pufB*8)+'/'+Math.round(pufG*8))?-1:!rl&&thrust?.06:.6)};
     if(st!==gSt){if(st==='fly'){const X=SX(PIV.x+Math.cos(ang)*(BL+.6)),Y=SY(PIV.y+Math.sin(ang)*(BL+.6));Q.boom(X,Y,perfect?50:38,{sh:0});for(let k=0;k<16;k++){const a=-ang+Q.rn(-.35,.35),v=Q.rn(80,340);Q.add({k:'puff',x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:3,s:18,s1:Q.rn(50,84),d:Q.rn(.7,1.3),c:k%2?0xffffff:0xd8d2e0,a:.65,r:Math.random()*6,vr:Q.rn(-1,1)})}}
      if(st==='done'){const X=SX(m.x);for(let k=0;k<3;k++)Q.add({k:'ring',x:X,y:wl+4,s:30,s1:170+k*70,ar:.16,d:.7+k*.25,dl:k*.1,c:0xffffff,a:.8,add:1});for(let k=0;k<20;k++)Q.add({k:'streak',spark:1,x:X+Q.rn(-16,16),y:wl,vx:Q.rn(-90,90),vy:Q.rn(-420,-160),g:620,s:Q.rn(4,8),d:Q.rn(.6,1.1),c:0xe0f6ff,a:.95});Q.light(X,wl,120,0xffffff,.6)}gSt=st}
     if(st==='walk'||st==='climb')Q.put(mk0(),SX(m.x),SY(m.y)-16*ms+(st==='walk'?-Math.abs(Math.sin(t*12))*3:0),ms,ms,st==='walk'?Math.sin(t*12)*.05:0);
     if(st==='fly'){const sp=Math.hypot(m.vx,m.vy)||1,va=Math.atan2(-m.vy,m.vx),X=SX(m.x),Y=SY(m.y),hot=Math.min(1,Math.max(0,(sp-38)/60)),cc=ringB>0?0xffb52a:dk>.6?0x7ad0ff:hot>.5?0xffa050:0xffffff;
      /* tail of light along the path */
      for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i],k=i/trail.length,x0=SX(a.x),y0=SY(a.y),x1=SX(b.x),y1=SY(b.y);if(x1<-20-EDL)continue;Q.line(x0,y0,x1,y1,(4+16*k)*ms*(.6+hot*.6),cc,k*k*(.10+.2*hot),1);Q.line(x0,y0,x1,y1,(1.5+5*k)*ms,0xffffff,k*k*.35,1)}
      Q.light(X,Y,90,cc,.3);const ux=Math.cos(va),uy=Math.sin(va);if(hot>.15||ringB>0)Q.spr('streak',X-ux*34*ms,Y-uy*34*ms,(80+70*hot)*ms,46*ms,va,cc,.35+.45*hot,1);
      if(!CLF&&Math.random()<dt*(14+30*hot)){const o=Q.rn(-1,1)*H*.4;Q.add({k:'streak',l:1,x:X+ux*120-uy*o,y:Y+uy*120+ux*o,vx:-ux*sp*S*.25,vy:-uy*sp*S*.25,s:60+hot*70,ar:.035,r:va,d:.3,c:0xffffff,a:.55,add:1})}
      if(thrust&&fuel>0){Q.light(X-14*ms,Y+8*ms,90,0xff8a2a,.8);for(let k=0;k<2;k++)Q.add({k:'fire',ramp:1,l:0,x:X-ux*22*ms,y:Y-uy*22*ms,vx:-ux*160+Q.rn(-25,25),vy:-uy*160+Q.rn(-25,25),s:18*ms,s1:4,d:.3,a:.95,r:Math.random()*6})}
      if(perfect&&fT<1.2&&Math.random()<dt*30)Q.add({k:'star',x:X+Q.rn(-10,10),y:Y+Q.rn(-10,10),s:12,s1:3,d:.7,c:0xffd23f,a:1,vr:5});
      if(anvil){Q.line(X,Y,X-3*ms,Y+20*ms,1.6,0x1d2340,1);Q.put(bake('anv',36,28,18,14,3,()=>I.anvIcon(0,0,1.2)),X-3*ms,Y+27*ms,ms,ms)}
      if(dk>.75)Q.spr('bub',X,Y,116*ms,116*ms,TT*.3,0xa0e0ff,.5,1);Q.spr('glow',X,Y,140*ms,140*ms,0,0xffffff,.3,1);{const vr=vRot(),z=vPul();Q.put(mk0(),X+(pufB>.5?Math.sin(t*46)*1.3*ms:0),Y,ms*z,ms*(2+.24*Math.max(pufB,pufG)-z),vr);gGas(Q,dt,X,Y,ms*(PKS[(pinfo(0).eq||{}).kind]||1),vr,beans&&pufB>.5,burpT>0,CLF)}}
     for(const r of RV)Q.put(gHalf(1),r[0],r[1],r[2],r[2],0,r[3]);
     Q.parts();
     if(splash&&st==='done'&&window.DNC){/* the winner dances on a raft that comes up under it (game-src/dancefloor) */rfK=Math.min(1,rfK+dt0/.35);const X=SX(splash.x),ds=ms*1.35,fy=wl-7*ds+(1-rfK)*(2-rfK)*24*ds+Math.sin(TT*2.4)*1.6,Y=fy-30*ds;Q.spr('soft',X,wl+9*ds,150*ds,26*ds,0,0x06304a,.5);Q.put(bake('raft',140,46,70,16,3,b=>dnRaft(b,126)),X,fy,ds,ds,Math.sin(TT*1.7)*.012);Q.xf=DNCT(X,fy,78*ds);DNC.fl={S:1,x:0,h:0,wy:fy-wl-4,at:u=>Math.abs(u)<62*ds?0:null};Q.put(mk0(),X,Y,ds,ds);Q.xf=null}
     if(splash){splash.t+=dt0;const X=SX(splash.x),b=Math.sin(TT*4)*3-(window.DNC?72*ms:0);if(!(window.DNC&&DNC.out))Q.put(bake('mkA',30,24,15,12,3,x=>{x.fillStyle=ME;x.strokeStyle='#fff';x.lineWidth=2.4;x.lineJoin='round';x.beginPath();x.moveTo(0,7);x.lineTo(-9,-7);x.lineTo(9,-7);x.closePath();x.fill();x.stroke()}),X,wl-38+b);if(splash.t<1.2&&Math.random()<dt*20)Q.add({k:'disc',x:X+Q.rn(-24,24),y:wl+6,vy:-30,s:3,s1:6,d:.6,c:0xffffff,a:.7})}
     if(dk<.6)for(let i=0;i<3;i++)Q.spr('ray',W*(.62-i*.13),H*.5,W*.13,H*1.25,.4+i*.13+Math.sin(TT*.23+i)*.02,SUN?0xffc890:0xfff6d8,.1*(1-dk),1);
     Q.texts()});
    /* ---------- the new look: monkey and scenery are ready pictures of models (game-src/ailook/kit: w/poses/cannon.js, w/props/cannon.js, tools/props-golf.js cannon, tools/far-cannon.js). day = the bay of the octopus captain, sun = the frozen sea of the walrus ---------- */
    const NL=!!window.MK&&!!window.CNN&&CNN(!!c.sun),BX={"tw":[-2.5,-1.22,2.5,1.05],"tg":[-2.5,-1.22,2.5,1.05],"bl0":[-0.72,-1.02,0.72,0.86],"bl1":[-0.72,-1.02,0.72,0.86],"bl2":[-0.72,-1.02,0.72,0.86],"bl3":[-0.72,-1.02,0.72,0.86],"bl4":[-0.72,-1.02,0.72,0.86],"rb":[-1.25,-2.5,1.25,2.5],"rf":[-1.25,-2.5,1.25,2.5],"bird":[-1.35,-0.72,1.25,0.85],"wing":[-0.25,-0.25,1.75,1.05],"can":[-1.05,-1.2,1.05,1.55],"gli":[-0.95,-1.15,0.95,1.15],"buoy":[-0.75,-0.62,0.75,1.35],"pole":[-0.3,-0.35,0.3,2.75],"cloth":[-0.1,-1.25,2,0.2],"raft":[-3.7,-1,3.7,1],"barrel":[-1.75,-1.35,3.85,1.35],"carr":[-2.35,-1.05,2.35,2.95],"rock":[-19.6,-1.4,6.6,3.3],"tree":[-4.4,-0.6,4.4,9.4],"isl0":[-5.6,-0.4,5.6,6.8],"isl1":[-5.6,-0.4,5.6,6.8],"cl0":[-5.4,-1.9,5.4,2.9],"cl1":[-5.4,-1.9,5.4,2.9],"tp":[-2.5,-1.22,2.5,1.05],"anv":[-1.05,-0.82,1.05,0.62],"ast":[-1.2,-1.2,1.2,1.2],"jet":[-0.98,-1.15,0.98,1.1]},nOK=n=>{const m=NL.im[n];return m&&m.complete&&m.naturalWidth?m:null},nBig=n=>{const im=nOK(n);return im?SG.big('cn'+n,'1',()=>{im.keep=1;return im}):null};
    const NR={barrel:2.3,carr:2,tree:1.6,isl0:1.1,isl1:1.1,cl0:1.3,cl1:1.3};
    /* picture n with its 0,0 at X,Y; k = screen pixels for one unit of the model */
    const nS=(n,X,Y,k,sx=1,sy=1,rot=0,a=1,col=0xffffff,lit=0)=>{const im=nOK(n),b=BX[n];if(!im)return;const u=20,w=(b[2]-b[0])*u,h=(b[3]-b[1])*u;SG.put(SG.pic('cn'+n,w,h,-b[0]*u,b[3]*u,(NR[n]||1.7)*SG.D/1.5,q=>q.drawImage(im,b[0]*u,-b[3]*u,w,h)),X,Y,k/u*sx,k/u*sy,rot,a,lit,0,col)};
    /* the icon of a power on the flat canvas of the dials */
    const nIcon=(n,px,py,sc)=>{const im=nOK(n),b=BX[n];if(!im)return 0;const k=11.5*sc;x.drawImage(im,px+b[0]*k,py-b[3]*k,(b[2]-b[0])*k,(b[3]-b[1])*k);return 1};
    /* cell i of a sheet. X,Y = the feet, or with mid the middle of the body, round which it turns; cut = the picture ends at this height of the model */
    const nCell=(o,k,i,X,Y,D,rot=0,a=1,col=0xffffff,sx=1,sy=1,mid=0,cut=null,xf=null)=>{const s=o&&o[k];if(!s)return;const t=SG.big('cm'+(o.i||0)+k,'1',()=>{s.im.keep=1;return s.im});const B=s.box,n=s.cols,m=s.rows,u=(i%n)/n,v=(i/n|0)/m,y2=cut==null?B[1]:cut,V=v+(B[3]-y2)/(B[3]-B[1])/m,x0=B[0]*D*sx,x1=B[2]*D*sx,y0=-(B[3]-mid)*D*sy,y1=-(y2-mid)*D*sy,c=Math.cos(rot),z=Math.sin(rot);SG.xf=xf;SG.quad({u:u+.0004,v:v+.0004,U:u+1/n-.0004,V:V-.0004},X+x0*c-y0*z,Y+x0*z+y0*c,X+x1*c-y0*z,Y+x1*z+y0*c,X+x1*c-y1*z,Y+x1*z+y1*c,X+x0*c-y1*z,Y+x0*z+y1*c,col,a,0,0,0,null,t);SG.xf=null};
    const MID=2.2,nMix=(a,b,k)=>{const q=s=>Math.round((a>>s&255)+((b>>s&255)-(a>>s&255))*k)<<s;return q(16)|q(8)|q(0)};
    /* everything goes to the graphics chip while the monkey walks to the cannon, a little in each frame */
    let nQ=null;const nWarm=()=>{if(!nQ){nQ=[];/* each program of the chip is used once now: its first use in the middle of the game stopped the picture */nQ.push(()=>{SG.world(1,0,0);SG.spr('disc',1,1,2,2,0,0,.02,0,.5)});for(const n of['sky','far','wv0','wv1','wv2','rock','space'])if(NL.im[n])nQ.push(()=>nBig(n));for(const n in BX)if(NL.im[n]&&n!=='rock')nQ.push(()=>nS(n,-9999,0,20));for(const k of['a'])nQ.push(()=>NL.mk[0]&&NL.mk[0][k]?nCell(NL.mk[0],k,0,-9999,0,1):st==='walk'&&nQ.push(nQ.w))}for(let i=0;i<2&&nQ.length;i++){const f=nQ.shift();if(f)try{f()}catch(e){}}};
    const CLO=Array.from({length:9},(_,i)=>({x:i*270+(i*97)%140,h:[46,150,84,210,30,120,260,66,180][i],k:i%2,s:.8+(i*37%50)/80}));
    /* a row of waves: v = 0 far, 1, 2 near */
    const nWave=(v,wl,al=1)=>{const t=nBig('wv'+v);if(!t)return;const z=[.62,.8,1][v]*Math.max(.62,Math.min(1.1,.45+S/26)),w=640*z,h=130*z,y=wl+[-20,-7,5][v]*z+Math.sin(SG.t*(1.5+v*.3)+v*2)*[1,1.6,2.4][v];if(y>H)return;const o=(((camX*S*[.25,.6,1][v]+SG.t*[-7,9,-13][v])%w)+w)%w;for(let X=-o-(o<EDL?w:0);X<W+EDR;X+=w)SG.picture(t,X,y,w+.6,h,0,al);if(y+h<H)SG.grad(0,y+h-1,W,H-y-h+2,...(SUN?[[0x5a4fb4,0x2f3f9c,0x1a2468][v],0x141a50]:[[0x1fa9cf,0x0d84c4,0x0757a0][v],0x05407c]),al)};
    /* a piece of the meter in the barrel, in metres along (u) and across (v) it */
    const nGa=(X,Y,A,u0,u1,v0,v1,col,a=1)=>{const p=SG.pic('cnwh',12,12,6,6,2,q=>{q.fillStyle='#fff';q.fillRect(-6,-6,12,12)}),u=(u0+u1)/2*S,v=(v0+v1)/2*S,c=Math.cos(A),z=Math.sin(A);SG.put(p,X+u*c+v*z,Y-u*z+v*c,(u1-u0)*S/10,(v1-v0)*S/10,-A,a,0,0,col)};
    const nCannon=(wl,dt)=>{const X=SX(PIV.x),Y=SY(PIV.y);if(X<-6*S)return;nS('carr',X,SY(2.95),S*.78);
     const hd=WT.on?WT.T.st==='aim':st==='aim'||st==='power',o=NL.mk[WT.on?WT.i:0];if(hd){const u=st==='aim'?Math.min(1,angT/.22):1,e=3.0-(1-u)*1.9,D=S*.80,w=Math.sin(SG.t*3)*.03;nCell(o,'b',st==='power'?12:10+(Math.floor(SG.t*.9)&1),X+Math.cos(ang)*e*S+(st==='power'?Math.sin(SG.t*50)*.9:0),Y-Math.sin(ang)*e*S,D,Math.PI/2-ang+w,1,0xffffff,1,1,.35,.35)}
     nS('barrel',X,Y,S,1,1,-ang);
     const g0=-.62,g1=2.48,gw=g1-g0,GP=p=>g0+gw*(p<.96?p/.96*.88:.88+(p-.96)/.04*.12),on=st==='power'||st==='fly'||st==='done',pf=on&&pw>=.96,R=(a,b,v0,v1,col,al)=>nGa(X,Y,ang,a,b,v0,v1,col,al),CO=q=>q<.55?nMix(0x22c768,0xffa21f,q/.55):nMix(0xffa21f,0xff3b3b,(q-.55)/.45),N=11;
     for(let i=0;i<N;i++){const a=g0+gw*.88*i/N,b=g0+gw*.88*(i+1)/N,q=(i+.5)/N;R(a+.03,b-.03,-.40,.40,CO(q),.28);if(on){const e=Math.min(GP(Math.min(pw,.96)),b-.03);if(e>a+.03){R(a+.03,e,-.40,.40,CO(q),1);R(a+.03,e,-.36,-.18,0xffffff,.35)}}}
     R(GP(.96)+.02,g1-.03,-.40,.40,pf?0xfffbd0:0xffd23f,pf?.75+.25*Math.sin(SG.t*30):1);if(on){const q=GP(pw);R(q-.10,q+.10,-.62,.62,0x141126,1);R(q-.055,q+.055,-.56,.56,0xffffff,1)}
     if(pf){const q=GP(.98);SG.spr('glow',X+Math.cos(ang)*q*S,Y-Math.sin(ang)*q*S,5*S,5*S,0,0xffd23f,.7,1)}};
    const nDraw=(dt0,wl,GC)=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm();nWarm();
     if(gC){const k=S/gC[1];Q.shift((gC[0]-camX)*S,WL()*(1-k)-(gC[2]-camY)*S,k)}gC=[camX,S,camY];Q.world(1,0,0);
     const dk=SUN&&st==='fly'?Math.max(0,Math.min(1,(m.y-80)/(SPACE-80))):gDs;gDs=dk;const o0=NL.mk[0];
     /* sky, space, the giant, islands, clouds */
     {const s=nBig('sky'),up=Math.min(1,camY/220),h=H*1.3;if(s&&dk<1)Q.picture(s,-EDL-(W+EDL+EDR)*.231,-(h-H)*(1-up),(W+EDL+EDR)*1.3,h);if(dk>0){const p=nBig('space');if(p)Q.picture(p,-EDL-W*.04-Math.sin(camX*.0007)*W*.03,-H*.04,W*1.08+EDL+EDR,H*1.08+EDB,0,dk)}}
     const zf=.72+.28*Math.min(1,S/16);if(wl<H+260&&dk<1){for(let i=0;i<4;i++){const X=(((i*560+930-camX*1.7)%2240)+2240)%2240-300,k=(8.5+i%3*1.4)*zf;if(X<W+80+EDR)nS('isl'+i%2,X,wl-4,k,i>1?-1:1,1,0,(1-dk)*.96)}
      const f=nBig('far');if(f){const b=[-11.5,-.4,11.5,14.2],k=Math.min(17,H*.0425)*zf,X=((W*.745-(camX+10)*1.15)%2100+2100)%2100,X1=X>1700?X-2100:X,by=Math.sin(TT*.9)*2.5;if(X1<W+240+EDR)Q.picture(f,X1+b[0]*k,wl-b[3]*k+by,(b[2]-b[0])*k,(b[3]-b[1])*k,0,1-dk)}}
     if(dk<1){const alt=(wl-H*.5)/S;for(const q of CLO){const X=(((q.x-camX*2.4)%2430)+2430)%2430-260,Y=H*.42-(q.h-alt)*1.5;if(X<W+130+EDR&&Y>-70&&Y<Math.min(H,wl)-30)nS('cl'+q.k,X,Y,11*q.s,1,1,0,(1-dk)*.93)}}
     if(wl<H+60){nWave(0,wl);nWave(1,wl)}
     window.LIFE&&LIFE('cannon',Q,{wl,W,H,S,cx:camX},dt);
     /* distance buoys */
     const step=S<1.4?250:S<3?100:S<7?50:25;if(wl<H+40)for(let d=step*Math.ceil(Math.max(0,camX)/step);SX(d)<W+20+EDR;d+=step){if(d<=0)continue;const X=SX(d);nS('buoy',X,wl+3+Math.sin(TT*2+d)*1.6,15,1,1,Math.sin(TT*1.6+d)*.14);Q.label(d+' מ׳',X,wl-26,12,'#ffffff',3)}
     /* landing flags of the others */
     for(let i=0;i<4;i++){const r=!i?(shot>1?{d:best}:null):GC[i]?(GC[i].s===2?{d:GC[i].d}:null):bots[i];if(!r)continue;const X=SX(r.d);if(X<-20-EDL||X>W+20+EDR)continue;const cc=Q.hx(cols[i].length===7?cols[i]:'#ffffff');Q.spr('glow',X,wl-16,64,64,0,cc,.5,1);nS('pole',X,wl+6,17);nS('cloth',X+1,wl+6-2.45*17,17,1+.05*Math.sin(TT*5+i),1,.04*Math.sin(TT*4+i),1,cc)}
     /* bouncers on the water and in the sky */
     for(const b of BNC){const X=SX(b.x);if(X<-60-EDL||X>W+60+EDR)continue;const hw=b.w/2*S+4,sq=b.hit>0?.55:1;b.hit=Math.max(0,b.hit-dt0);const y=wl+1+Math.sin(TT*2+b.x)*1.6,z=hw/2.35;nS('tw',X,y,z,1,Math.max(1,Math.min(1.35,14/z))*sq,Math.sin(TT*1.4+b.x)*.03);if(S>3&&Math.random()<dt)Q.add({k:'disc',x:X+Q.rn(-hw,hw),y,vy:-26,g:80,s:2.4,d:.5,c:0xffffff,a:.8})}
     for(const b of SKB){const X=SX(b.x),Y=SY(b.y)+Math.sin(TT*1.7+b.x)*1.5;b.hit=Math.max(0,b.hit-dt0);if(X<-80-EDL||X>W+80+EDR||Y<-70||Y>H+40)continue;const hw=skbHalf(b)*S,sq=b.hit>0?.5:1,z=(hw+4)/2.35,cc=b.strong?0xc46bff:0x5affa4,bz=Math.max(15,Math.min(22,z*.9));
      if(b.strong)Q.spr('glow',X,Y,hw*3.2+30,80,0,cc,.6,1);for(const s of[-1,1]){const bx=X+s*hw*.72,sw=Math.sin(TT*1.5+b.x+s)*2;Q.line(bx,Y,bx+sw,Y-22-bz*.8,1.6,0xffffff,.9);nS('bl'+(b.strong?(s<0?2:3):s<0?0:1),bx+sw,Y-22-bz*.2-bz*.5,bz,1,1,sw*.05)}
      nS(b.strong?'tp':'tg',X,Y,z,1,Math.max(1,Math.min(1.35,14/z))*sq);if(b.hit>.27&&!b._h){b._h=1;Q.ring(X,Y,70,cc,.4,.9);Q.sparks(X,Y,14,cc,300,-1.57,1.2);Q.flash(X,Y,150,cc,.8,.3)}if(b.hit<=0)b._h=0}
     /* turbo rings: the back half now, the front half after the monkey */
     const RV=[];for(const r of RING){const X=SX(r.x),Y=SY(r.y);r.fx=Math.max(0,r.fx-dt0);if(X<-60-EDL||X>W+60+EDR||Y<-70||Y>H+70)continue;const ry=Math.max(18,r.r*S),z=ry/2.25,al=r.got?Math.max(.22,r.fx):1;RV.push([X,Y,z*(r.fx>0?1+(.6-r.fx)*.9:1),al]);if(!r.got){Q.spr('glow',X,Y,ry*3,ry*3,0,0xffd25a,.45+.12*Math.sin(TT*5+r.x),1);for(let k=0;k<3;k++){const u=(TT*1.3+k/3)%1;Q.spr('chev',X-20+u*52,Y,15*Math.min(1.3,z/18+.5),10*Math.min(1.3,z/18+.5),-1.571,0xffffff,Math.sin(u*3.14)*.95,1)}}nS('rb',X,Y,RV[RV.length-1][2],1,1,0,al)}
     for(const b of BIRD){const X=SX(b.x),Y=SY(b.y);if(X<-50-EDL||X>W+50+EDR||Y<-40||Y>H+40)continue;const k=Math.max(1.5,S/12)*13,f=Math.sin(b.ph),rr0=b.hit?.7:f*.06;nS('wing',X+k*.35,Y-k*.12,k*.85,1,b.hit?-.7:f*1.05,rr0,1,0xd4dcec);nS('bird',X,Y,k,1,1,rr0);nS('wing',X+k*.15,Y-k*.05,k,1,b.hit?-.8:f*1.15,rr0)}
     for(const a of ANV){if(a.got)continue;const X=SX(a.x),Y=SY(a.y)+Math.sin(TT*2+a.x)*3;if(X<-40-EDL||X>W+40+EDR||Y<-60||Y>H+40)continue;Q.spr('glow',X,Y,82,66,0,0xff2a1a,.4+.15*Math.sin(TT*6),1);Q.line(X,Y-6,X,Y-26,1.6,0xffffff,.9);nS('bl4',X,Y-38,19);nS('anv',X,Y,19,1,1,Math.sin(TT*2+a.x)*.08)}
     for(const a of ast){const X=SX(a.x),Y=SY(a.y),r=Math.max(9,a.r*S);if(X<-r||X>W+r||Y<-r||Y>H+r)continue;Q.spr('glow',X,Y,r*5,r*5,0,0xff6a1a,.7,1);Q.spr('streak',X+r*2.6,Y,r*6,r*2,Math.PI,0xff8a2a,.95,1);if(Math.random()<dt*Q.n3(40))Q.add({t3:Q.t3,k:'fire',ramp:1,x:X+r*.5,y:Y+Q.rn(-r,r)*.5,vx:Q.rn(40,140),vy:Q.rn(-20,20),s:r*1.1,s1:r*.3,d:.5,a:.9,r:Math.random()*6});nS('ast',X,Y,r,1,1,a.rot)}
     for(const j of JET){if(j.got)continue;const X=SX(j.x),Y=SY(j.y)+Math.sin(t*3+j.x)*4;if(X<-40-EDL||X>W+40+EDR||Y<-40||Y>H+40)continue;const cc=j.k==='beans'?0xa8ff5a:j.k==='jet'?0xffa02a:0xff8ad0;Q.spr('glow',X,Y,96,96,0,cc,.65,1);Q.spr('bub',X,Y,54+3*Math.sin(TT*5),54+3*Math.sin(TT*5),0,0xffffff,.9,1);nS(j.k==='beans'?'can':j.k==='jet'?'jet':'gli',X,Y,j.k==='beans'?15.5:17,1,1,Math.sin(TT*2.4+j.x)*.12);if(Math.random()<dt*5)Q.add({k:'star',x:X+Q.rn(-20,20),y:Y+Q.rn(-20,20),s:3,s1:9,d:.5,c:0xffffff,a:.9,add:1,vr:4})}
     for(const f of jetFx){if(f.t===0)Q.ring(SX(f.x),SY(f.y),60,0xa8f040,.4,.9);f.t+=dt0}
     /* the start: tree, rock, cannon */
     if(SX(7)>-60){nS('tree',SX(-7.6),SY(2.0),S*.86,1,1,Math.sin(TT*.9)*.012);const r=nBig('rock'),b=BX.rock;if(r)Q.picture(r,SX(b[0]),SY(b[3]),(b[2]-b[0])*S,(b[3]-b[1])*S);nCannon(wl,dt)}
     if(wl<H+60)nWave(2,wl);
     Q.parts(1);
     for(let i=1;i<4;i++){const g=GC[i];if(!(g&&g.age<6000&&g.s===1))continue;const X=SX(g.x),Y=SY(g.y);if(X<-40-EDL||X>W+40+EDR||Y<-40||Y>H+40)continue;const q=Math.max(1,Math.min(1.4,S/16)),kk=gk(g),o=NL.mk[i];if(!window.FXOFF&&g.x>9&&wl<H+30){const u=Math.max(.55,1-g.y/200);Q.spr('soft',X+6,wl+7,124*q*u,22*q*u,0,0x0a1c48,.62*u*(1-dk))}Q.spr('glow',X,Y,120*q,120*q,0,Q.hx(cols[i].length===7?cols[i]:'#ffffff'),.4,1);if(o){o.i=i;nCell(o,'a',kk===2?8:kk===3?11:kk===4?4:Math.floor(TT*7)&3,X,Y,15*q,(g.a||0)*(kk===3?.4:1),.92,kk===2?0xff9a80:0xffffff,1,1,MID)}if(kk===2||kk===4)gGas(Q,dt,X,Y,q,g.a||0,kk===2,kk===4,1);Q.label(PLAYERS[i].name,X,Y-54*q,12,cols[i],3)}
     /* the monkey */
     const ms=Math.max(1,Math.min(1.4,S/16)),MD=16.5*ms;
     if(st!==gSt){if(st==='fly'){const X=SX(PIV.x+Math.cos(ang)*(BL+.6)),Y=SY(PIV.y+Math.sin(ang)*(BL+.6));Q.boom(X,Y,perfect?50:38,{sh:0});for(let k=0;k<16;k++){const a=-ang+Q.rn(-.35,.35),v=Q.rn(80,340);Q.add({k:'puff',x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:3,s:18,s1:Q.rn(50,84),d:Q.rn(.7,1.3),c:k%2?0xffffff:0xd8d2e0,a:.65,r:Math.random()*6,vr:Q.rn(-1,1)})}}
      if(st==='done'){const X=SX(m.x);for(let k=0;k<3;k++)Q.add({k:'ring',x:X,y:wl+4,s:30,s1:170+k*70,ar:.16,d:.7+k*.25,dl:k*.1,c:0xffffff,a:.8,add:1});for(let k=0;k<20;k++)Q.add({k:'streak',spark:1,x:X+Q.rn(-16,16),y:wl,vx:Q.rn(-90,90),vy:Q.rn(-420,-160),g:620,s:Q.rn(4,8),d:Q.rn(.6,1.1),c:0xe0f6ff,a:.95})}gSt=st}
     if(st==='walk')nCell(o0,'b',Math.floor(((m.x+9)/3.1%1+1)*8)&7,SX(m.x),SY(1.95),MD);
     else if(st==='climb'){/* one jump, head first into the mouth */const u=Math.min(1,angT/.6),a=[SX(-1.2),SY(1.95)-MID*MD],b=[SX(Math.cos(ang)*3.3),SY(PIV.y+Math.sin(ang)*3.3)],X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*3.4*S;nCell(o0,'b',8+(u>.5?1:0),X,Y,MD*(1-.45*Math.max(0,u-.7)/.3),u*2.9,u>.93?0:1,0xffffff,1,1,MID)}
     if(st==='fly'){const sp=Math.hypot(m.vx,m.vy)||1,va=Math.atan2(-m.vy,m.vx),X=SX(m.x),Y=SY(m.y),hot=Math.min(1,Math.max(0,(sp-38)/60)),cc=ringB>0?0xffb52a:dk>.6?0x7ad0ff:hot>.5?0xffa050:0xffffff;
      if(!window.FXOFF&&m.x>9&&wl<H+30){const u=Math.max(.55,1-m.y/200);Q.spr('soft',X+6,wl+7,124*ms*u,22*ms*u,0,0x0a1c48,.62*u*(1-dk))}
      for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i],k=i/trail.length,x0=SX(a.x),y0=SY(a.y),x1=SX(b.x),y1=SY(b.y);if(x1<-20-EDL)continue;Q.line(x0,y0,x1,y1,(4+16*k)*ms*(.6+hot*.6),cc,k*k*(.14+.24*hot),1);Q.line(x0,y0,x1,y1,(1.5+5*k)*ms,0xffffff,k*k*.45,1)}
      const ux=Math.cos(va),uy=Math.sin(va);if(hot>.15||ringB>0)Q.spr('streak',X-ux*34*ms,Y-uy*34*ms,(80+70*hot)*ms,46*ms,va,cc,.35+.45*hot,1);
      if(!CLF&&Math.random()<dt*(14+30*hot)){const o=Q.rn(-1,1)*H*.4;Q.add({k:'streak',l:1,x:X+ux*120-uy*o,y:Y+uy*120+ux*o,vx:-ux*sp*S*.25,vy:-uy*sp*S*.25,s:60+hot*70,ar:.035,r:va,d:.3,c:0xffffff,a:.55,add:1})}
      if(thrust&&fuel>0){for(let k=0;k<2;k++)Q.add({k:'fire',ramp:1,l:0,x:X-ux*22*ms,y:Y-uy*22*ms,vx:-ux*160+Q.rn(-25,25),vy:-uy*160+Q.rn(-25,25),s:18*ms,s1:4,d:.3,a:.95,r:Math.random()*6})}
      if(perfect&&fT<1.2&&Math.random()<dt*30)Q.add({k:'star',x:X+Q.rn(-10,10),y:Y+Q.rn(-10,10),s:12,s1:3,d:.7,c:0xffd23f,a:1,vr:5});
      if(dk>.75)Q.spr('bub',X,Y,124*ms,124*ms,TT*.3,0xa0e0ff,.5,1);Q.spr('glow',X,Y,140*ms,140*ms,0,0xffffff,.3,1);
      {const vr=vRot(),z=vPul(),big=Math.max(pufB,pufG),lv=big<.12?-1:big<.5?0:big<.85?1:2,f=lv>=0?(pufG>=pufB?9:6)+lv:burpT>0?4+(Math.floor(TT*14)&1):Math.floor(TT*7)&3,X1=X+(pufB>.5?Math.sin(t*46)*1.3*ms:0),c1=Math.cos(vr),s1=Math.sin(vr);
       if(fuel>0)nS('jet',X1-c1*11*ms,Y-s1*11*ms,15*ms,1,1,vr);nCell(o0,'a',f,X1,Y,MD,vr,1,pufB>.06?nMix(0xffffff,0xff7a60,pufB):0xffffff,z,2+.24*big-z,MID);
       if(glider)nS('gli',X1+(c1*20-s1*-30)*ms,Y+(s1*20+c1*-30)*ms,11*ms,1,1,vr*.4+Math.sin(TT*4)*.1);
       if(anvil){Q.line(X,Y,X-3*ms,Y+30*ms,1.8,0x1d2340,1);nS('anv',X-3*ms,Y+38*ms,19*ms,1,1,Math.sin(TT*5)*.1)}
       gGas(Q,dt,X,Y,ms*1.05,vr,beans&&pufB>.5,burpT>0,CLF)}}
     for(const r of RV)nS('rf',r[0],r[1],r[2],1,1,0,r[3]);
     Q.parts();
     if(splash&&st==='done'&&window.DNC){rfK=Math.min(1,rfK+dt0/.35);const X=SX(splash.x),ds=ms*1.35,fy=wl-7*ds+(1-rfK)*(2-rfK)*24*ds+Math.sin(TT*2.4)*1.6;nS('raft',X,fy+3*ds,17*ds,1,1,Math.sin(TT*1.7)*.012);DNC.fl={S:1,x:0,h:0,wy:fy-wl-4,at:u=>Math.abs(u)<62*ds?0:null};nCell(o0,'b',13+(Math.floor(TT*10)&7),X,fy+1*ds,16*ds,0,1,0xffffff,1,1,0,null,DNCT(X,fy,78*ds))}
     if(splash){splash.t+=dt0;const X=SX(splash.x),b=Math.sin(TT*4)*3-(window.DNC?72*ms:0);if(!(window.DNC&&DNC.out))Q.spr('chev',X,wl-40+b,30,24,0,0x141126,1),Q.spr('chev',X,wl-41+b,22,17,0,Q.hx(ME.length===7?ME:'#ffd23f'),1);if(splash.t<1.2&&Math.random()<dt*20)Q.add({k:'disc',x:X+Q.rn(-24,24),y:wl+6,vy:-30,s:3,s1:6,d:.6,c:0xffffff,a:.7})}
     Q.texts()});
    c.und&&c.und(()=>{const u=[],a=(x,y,r)=>u.push([x,y,r]);a(SX(m.x),SY(m.y),26);for(let i=1;c.room&&i<4&&i<=c.room.n;i++){const g=c.room.ghost(i);if(g&&g.age<6000&&g.s===1)a(SX(g.x),SY(g.y),24)}for(const L of[JET,ANV,SKB])for(const q of L)if(!q.got&&q.x>camX-EDL/S-5&&q.x<camX+(W+EDR)/S+5)a(SX(q.x),SY(q.y),18);for(const q of ast)a(SX(q.x),SY(q.y),20);return u});const frame=now=>{if(!c.alive()){if(SG)SG.free();return}const dt=Math.min(.034,(now-last)/1000);last=now;t+=dt;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     // the monkey walks in from the left and climbs into the cannon
     if(st==='walk'){m.x+=6*dt;if(m.x>=-1.2){st='climb';angT=0}}
     else if(st==='climb'){angT+=dt;const u=Math.min(1,angT/.6);m.x=-1.2+1.2*u;m.y=1.2+(PIV.y-1.2+.4)*Math.sin(u*Math.PI/2);if(u>=1){st='aim';angT=0;c.info('לחצו כדי לעצור את הקנה')}}
     else if(st==='aim'){angT+=dt;const u=(angT/1.05)%2,tri=u<1?u:2-u;ang=(10+70*tri)*Math.PI/180 /* harder (user): constant fast sweep, no slowing at the ends */}
     else if(st==='power'){pwT+=dt;const u=(pwT/.55)%2;pw=u<1?u:2-u /* harder (user): no dwell at the top */;c.info('לחצו כדי לעצור את מד הכוח')}
     if(hur&&!ended&&(st==='aim'&&angT>3||st==='power'&&pwT>1.6))tap();
     if(c.tut)c.tut.ev('tick',{st,ang,pw});
     if(st==='fly'){fT+=dt;const k=.0015;m.vy-=G*dt*(anvil?2.5:1)*(SUN&&m.y>SPACE?.6:1);/* weaker gravity in space (user) */if(thrust&&fuel>0){fuel=Math.max(0,fuel-25*dt);m.vx+=16*dt;if(fuel<=0){thrust=false;msg={s:'הדלק נגמר',life:1}}}ringB=Math.max(0,ringB-dt);m.vx-=(ringB>0?0:1)*k*(SUN&&m.y>SPACE?.3:1)*m.vx*Math.abs(m.vx)*dt;/* space: almost no air drag */m.x+=m.vx*dt;m.y+=m.vy*dt;m.rot=Math.atan2(m.vx,m.vy);/* head first, no spinning (user) */trail.push({x:m.x,y:m.y});if(trail.length>40)trail.shift();
      for(const o of SKY){o.update&&o.update(dt,m);if(o.hit&&o.hit(m))o.onHit&&o.onHit(m)}
      for(const b of SKB){b.cd=Math.max(0,b.cd-dt);if(b.cd>0)continue;if(Math.abs(m.x-b.x)<skbHalf(b)+tol()*.5&&Math.abs(m.y-b.y)<1.5+tol()){b.cd=.5;b.hit=.3;m.vy=b.strong?Math.max(Math.abs(m.vy)*1.06,48)/* chains climb a bit each time, so 1000 m is possible but rare */:Math.max(Math.abs(m.vy)*.9,24);m.vx=Math.max(m.vx*1.06,30);dropAnvil();SFX.hop(1);SFX.hop(.6);msg={s:b.strong?'סופר בוינג!':'בוינג!',life:.9}}}
      for(const j of JET){if(j.got)continue;if(Math.hypot(m.x-j.x,m.y-j.y)<2.5+tol()*1.4){j.got=true;beans=0;glider=0;fuel=0;thrust=false;/* one power at a time (user): the new one replaces the old */if(j.k==='beans'){beans=1;window.SHM&&SHM('bean',0,0.35,()=>[SX(m.x),SY(m.y),150],SG);}else if(j.k==='jet')fuel=100;else glider=1;lastItem=j.k;const bly=beans&&window.FUN&&FUN.snd.belly.go(1.1);if(!bly)SFX.chomp();SFX.pop();if(beans&&!bly)for(let q=0;q<5;q++)c.after(420+q*110,()=>SFX.bubble(.2));}}
      for(const r of RING){if(r.got)continue;if(Math.abs(m.x-r.x)<1.2+tol()*.5&&Math.abs(m.y-r.y)<r.r+tol()*.6){r.got=true;r.fx=.6;m.vx=Math.min(140,Math.max(m.vx+35,70));m.vy+=3;ringB=1;FY.ring(SX(r.x),SY(r.y),{r:60,c:'#ffd23f',lw:7});FY.sparks(SX(r.x),SY(r.y),{n:14,dir:0,spread:1.2,sp:380});/* much stronger (user): big push + 1 s with no air drag */SFX.whoosh();SFX.hop(1.6);msg={s:'טבעת טורבו!',life:.9}}}
      for(const b of BIRD){b.x+=b.vx*dt;b.ph+=dt*9;if(b.hit)continue;if(Math.hypot(m.x-b.x,m.y-b.y)<1.6+tol()*.9){b.hit=true;FY.burst(SX(b.x),SY(b.y),{n:12,c:['#ffffff','#e8ecf8','#c9d0e0'],sp:140,g:120,s:3.5,k:'rect'});FY.shake(.3);m.vx*=.75;window.SHB&&SHB();m.vy=Math.min(m.vy,-4);SFX.screech&&SFX.screech();SFX.pop();msg={s:'ציפור!',life:.9}}}
      for(const a of ANV){if(a.got||anvil)continue;if(Math.hypot(m.x-a.x,m.y-a.y)<2+tol()*1.2){a.got=true;anvil=true;FY.shake(.6);FY.sparks(SX(m.x),SY(m.y),{n:14,c:['#fff','#c9d0e0','#ffd23f']});m.vx*=.45;window.SHB&&SHB();m.vy=Math.min(m.vy,-6);SFX.boom();msg={s:'סדן! נופלים…',life:1.4}}}
      if(SUN){astInv=Math.max(0,astInv-dt);if(!spaceB&&m.y>SPACE){spaceB=true;FY.ring(SX(m.x),SY(m.y),{r:90,c:'#7ee0ff',lw:8});FY.stars(SX(m.x),SY(m.y),{n:12,c:['#7ee0ff','#fff','#b14dff']});m.vx=Math.min(110,m.vx+25);SFX.whoosh();SFX.hop(1.8);msg={s:'בוסט חלל! 🚀',life:1.6}}
       if(m.y>SPACE){astT-=dt;if(astT<=0){astT=rnd(1.6,3);/* far fewer asteroids (user) */const vw=W/S;ast.push({x:m.x+vw*rnd(.5,.8),y:m.y+rnd(-35,45),vx:-rnd(30,60),vy:rnd(-10,6),r:rnd(2.5,5),rot:0})}}
       for(const a of ast){a.x+=a.vx*dt;a.y+=a.vy*dt;a.rot+=dt*2;if(!a.dead&&astInv<=0&&Math.hypot(m.x-a.x,m.y-a.y)<a.r+tol()*.8){a.dead=true;astInv=.6;window.SHB&&SHB();m.vx*=.6;m.vy=Math.min(m.vy,-6);SFX.boom();FY.boom(SX(a.x),SY(a.y),{r:60,fa:.25});msg={s:'אסטרואיד!',life:1}}}
       ast=ast.filter(a=>!a.dead&&a.x>m.x-W/S*1.2)}
      if(glideT>0){glideT-=dt;if(m.vy<0)m.y-=m.vy*dt*.5;if(glideT<=0)SFX.whoosh()} // balloon (user): falling speed halved, forward speed unchanged
      kmh=Math.hypot(m.vx,m.vy)*3.6;vMax=Math.max(vMax,kmh);if(c.liveT0==null)c.liveT0=performance.now();c.info(`${Math.round(Math.max(0,m.x))} מ׳ · גובה ${Math.round(Math.max(0,m.y))} מ׳${shot>1?` · הכי רחוק ${Math.round(best)} מ׳`:''}`);if(SUN&&m.y>500)window.unlockAch&&unlockAch('cannon_sun_500');if(SUN&&m.y>=1000)window.unlockAch&&unlockAch('cannon_sun_1000');if(window.unlockAch)for(const [vv,id] of SUN?CV_SUN:CV_N)if(vMax>=vv)unlockAch(id);if(window.unlockAch)for(const [dd,id] of SUN?[[2000,'cannon_sun_d3k'],[3500,'cannon_sun_d5k'],[5000,'cannon_sun_d10k']]:[[800,'cannon_d1200'],[1100,'cannon_d2k'],[1500,'cannon_d4k']])if(m.x>=dd)unlockAch(id);
      if(m.y<=.5&&m.vy<0){const b=BNC.find(o=>Math.abs(o.x-m.x)<o.w/2);if(b&&-m.vy>3){m.y=.5;m.vy=-m.vy*.8;m.vx*=.97;b.hit=.3;dropAnvil();FY.burst(SX(m.x),SY(0),{n:16,c:['#e6f6ff','#bfe6ff','#fff'],sp:220,dir:-Math.PI/2,spread:1.4,g:600});FY.ring(SX(m.x),SY(0),{r:40,c:'#fff'});SFX.hop(1);SFX.hop(.5);msg={s:'בוינג!',life:.9}}}
      if(m.y<=0&&m.vy<0){m.y=0;st='done';splash={x:m.x,t:0};SFX.pop('splash');SFX.whoosh();FY.burst(SX(m.x),SY(0),{n:26,c:['#e6f6ff','#bfe6ff','#fff'],sp:300,dir:-Math.PI/2,spread:1.2,g:700,s:4.5});FY.ring(SX(m.x),SY(0),{r:70,c:'#e6f6ff'});window.SHB&&SHB();FY.shake(.4);const d0=Math.max(0,m.x),pb=best;best=Math.max(best,d0);const d=best;c.info(`נחיתה במים! ${Math.round(d0)} מ׳${shot>1?` · הכי רחוק ${Math.round(best)} מ׳`:''}`);thrust=false;if(shot>1&&d0>pb){msg={s:'עוד יותר רחוק!',life:1.6};FY.stars(SX(m.x),SY(0)-40,{n:14})}if(shot<SHOTS){c.after(1500,again)}else c.after(1800,over)}}
     burpT=Math.max(0,burpT-dt);{const go=(v,to,q)=>v<to?Math.min(to,v+dt/q):Math.max(to,v-dt/q);pufB=go(pufB,st==='fly'&&beans?1:0,beans?.32:.5);pufG=go(pufG,st==='fly'&&glideT>0?1:0,.32)}
     WT.tick(dt);if(!c.alive()){if(SG)SG.free();return}camera(dt);if(c.room)c.room.pos({x:m.x,y:m.y,a:st==='fly'||st==='done'?m.rot||0:ang,h:pw,k:st==='power'?1:st!=='fly'?0:burpT>0?4:beans?2:glideT>0?3:0,s:st==='fly'||st==='done'&&shot<SHOTS&&!ended?1:st==='done'?2:0,d:Math.max(best,m.x)});
     // sky and sea
     const wl=SY(0),OLD=!(SG&&SG.ok);const GC=[0,1,2,3].map(i=>i&&c.room&&i<=c.room.n?WT.on?c.room.view(i,2):c.room.ghost(i):null);if(!OLD){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H)}else{const dk=SUN&&(WT.on?WT.T.st==='fly':st==='fly')?Math.max(0,Math.min(1,((WT.on?WT.T.y:m.y)-80)/(SPACE-80))):0,mix=(a,b)=>{const p=n=>[1,3,5].map(i=>parseInt(n.substr(i,2),16)),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*dk)).join(',')+')'};
     const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,mix('#3a8ee8','#03041a'));sk.addColorStop(1,mix('#bfe9ff','#1d1f52'));x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle=sk;x.fillRect(0,0,W,H);
     if(dk>0){x.fillStyle='#fff';for(const sr of stars){x.globalAlpha=dk*(.5+.5*Math.sin(t*2+sr.x*40));x.beginPath();x.arc(((sr.x*W-camX*S*.05)%W+W)%W,sr.y*H,sr.r,0,7);x.fill()}x.globalAlpha=1}
     x.globalAlpha=1-dk;
     for(const cl of clouds){const px=(cl.x*S*.5-camX*S*.5)%(W+200),sx=px<-100?px+W+200:px,sy=SY(cl.y)*.6+H*.1;x.fillStyle='#ffffffcc';x.beginPath();x.arc(sx,sy,14*cl.s,0,7);x.arc(sx+16*cl.s,sy-6*cl.s,18*cl.s,0,7);x.arc(sx+34*cl.s,sy,13*cl.s,0,7);x.fill()}
     x.globalAlpha=1;
     for(const o of SKY)o.draw&&o.draw(x,SX,SY,S);
     x.fillStyle='#1e7fc7';x.fillRect(0,wl,W,H-wl);x.fillStyle='#58b4ee';x.beginPath();x.moveTo(0,wl);for(let sx=0;sx<=W+10;sx+=10)x.lineTo(sx,wl+Math.sin(sx/22+t*2.4)*3);x.lineTo(W,wl+8);x.lineTo(0,wl+8);x.fill();
     // distance buoys every 25 m, rivals' landing flags in their colours
     x.textAlign='center';x.font='700 12px GalG,GalSans,sans-serif';const step=S<1.4?250:S<3?100:S<7?50:25;for(let d=step*Math.ceil(Math.max(0,camX)/step);SX(d)<W+20+EDR;d+=step){if(d<=0)continue;const sx=SX(d);x.fillStyle='#fff';x.fillRect(sx-1,wl-6,2,10);x.fillText(d+' מ׳',sx,wl+22)}
     /* live party members (user 2026-12-11): real players fly next to me; their flag appears where they really land */
     for(let i=1;i<4;i++){const gg=GC[i];if(gg&&gg.age<6000&&gg.s===1){const gx=SX(gg.x),gy=SY(gg.y);if(gx>-40-EDL&&gx<W+40+EDR&&gy>-40&&gy<H+40){x.save();x.globalAlpha=.75;x.translate(gx,gy);x.rotate(gg.a||0);const RG=realI(pinfo(i).eq,24);if(RG){const q=Math.max(1,Math.min(1.4,S/16));x.save();x.scale(q,q);mkF(i,RG,pinfo(i).eq,gk(gg)===2?1:0,gk(gg)===3?1:0);x.restore();x.rotate(-(gg.a||0));x.translate(0,-22*q)}else{x.fillStyle=cols[i];x.beginPath();x.ellipse(0,4,9,12,0,0,7);x.fill();x.rotate(-(gg.a||0));mhead(x,0,-12,10,cols[i],pinfo(i).eq)}x.globalAlpha=1;x.font='700 12px GalG,GalSans,sans-serif';x.fillStyle=cols[i];x.strokeStyle='#1d2340';x.lineWidth=3;x.strokeText(PLAYERS[i].name,0,-30);x.fillText(PLAYERS[i].name,0,-30);x.restore()}}}
     for(let i=0;i<4;i++){const r=!i?(shot>1?{d:best}:null):GC[i]?(GC[i].s===2?{d:GC[i].d}:null):bots[i];if(!r)continue;const sx=SX(r.d);if(sx<-20-EDL||sx>W+20+EDR)continue;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(sx,wl+2);x.lineTo(sx,wl-26);x.stroke();x.fillStyle=cols[i];x.beginPath();x.moveTo(sx,wl-26);x.lineTo(sx+16,wl-21);x.lineTo(sx,wl-16);x.fill();x.beginPath();x.arc(sx,wl+2,5,0,7);x.fill()}
     // bouncers: a red and white float ring with a green pad
     for(const b of BNC){const sx=SX(b.x);if(sx<-60-EDL||sx>W+60+EDR)continue;const hw=b.w/2*S,sq=b.hit>0?.6:1;b.hit=Math.max(0,b.hit-dt);
      const rh=Math.min(9,Math.max(4,hw*.28));x.fillStyle='#ff3b3b';x.beginPath();x.ellipse(sx,wl,hw+4,rh*sq,0,0,7);x.fill();x.fillStyle='#fff';for(let k=0;k<4;k++){x.beginPath();x.ellipse(sx+(k-1.5)*hw*.55,wl,Math.min(5,Math.max(2,hw*.12)),rh*.8*sq,0,0,7);x.fill()}
      x.fillStyle='#22d36b';x.beginPath();x.ellipse(sx,wl-rh*.45*sq,hw*.8,rh*.55*sq,0,0,7);x.fill()}
     // sky bouncers, beans and gliders
     for(const b of SKB){const sx=SX(b.x),sy=SY(b.y);if(sx<-80-EDL||sx>W+80+EDR||sy<-60||sy>H+40)continue;b.hit=Math.max(0,b.hit-dt);const hw=skbHalf(b)*S,sq=b.hit>0?.5:1,rh=7;
      x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(sx-hw*.7,sy);x.lineTo(sx-hw*.7,sy-30);x.moveTo(sx+hw*.7,sy);x.lineTo(sx+hw*.7,sy-30);x.stroke();
      for(const [bx2,bc] of b.strong?[[-hw*.7,'#b77bff'],[hw*.7,'#8a3cff']]:[[-hw*.7,'#ff5fa2'],[hw*.7,'#ffd23f']]){x.fillStyle=bc;x.beginPath();x.ellipse(sx+bx2,sy-38,8,10,0,0,7);x.fill()}
      x.fillStyle=b.strong?'#7a2fd6':'#ff3b3b';x.beginPath();x.ellipse(sx,sy,hw+4,rh*sq,0,0,7);x.fill();x.fillStyle=b.strong?'#e2c8ff':'#fff';for(let k=0;k<4;k++){x.beginPath();x.ellipse(sx+(k-1.5)*hw*.55,sy,4,rh*.8*sq,0,0,7);x.fill()}
      x.fillStyle=b.strong?'#c07dff':'#22d36b';x.beginPath();x.ellipse(sx,sy-rh*.45*sq,hw*.8,rh*.55*sq,0,0,7);x.fill()}
     }
     const anvIcon=(px,py,sc)=>{x.save();x.translate(px,py);x.scale(sc,sc);x.fillStyle='#4a4f63';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.moveTo(-12,-5);x.lineTo(10,-5);x.quadraticCurveTo(13,-2,8,0);x.lineTo(4,0);x.lineTo(5,5);x.lineTo(8,8);x.lineTo(-8,8);x.lineTo(-5,5);x.lineTo(-4,0);x.lineTo(-8,0);x.quadraticCurveTo(-12,-2,-12,-5);x.closePath();x.fill();x.stroke();x.fillStyle='#ffffff40';x.fillRect(-10,-5,18,1.5);x.restore()};
     if(OLD){for(const r of RING){const sx=SX(r.x),sy=SY(r.y);if(sx<-40-EDL||sx>W+40+EDR||sy<-60||sy>H+60)continue;r.fx=Math.max(0,r.fx-dt);const ry=Math.max(18,r.r*S),rx=ry*.38;x.globalAlpha=r.got?Math.max(.25,r.fx):1;
      x.strokeStyle='#ffd23f55';x.lineWidth=10;x.beginPath();x.ellipse(sx,sy,rx,ry,0,0,7);x.stroke();x.strokeStyle='#ffb02e';x.lineWidth=4;x.beginPath();x.ellipse(sx,sy,rx,ry,0,0,7);x.stroke();x.strokeStyle='#fff6c2';x.lineWidth=1.5;x.beginPath();x.ellipse(sx-1,sy,rx*.8,ry*.9,0,0,7);x.stroke();
      if(!r.got){x.fillStyle='#fff';x.beginPath();x.moveTo(sx+rx+6,sy-5);x.lineTo(sx+rx+13,sy);x.lineTo(sx+rx+6,sy+5);x.fill()}x.globalAlpha=1}
     for(const b of BIRD){const sx=SX(b.x),sy=SY(b.y);if(sx<-40-EDL||sx>W+40+EDR||sy<-40||sy>H+40)continue;const k=Math.max(1.5,S/12),f=Math.sin(b.ph)*6*k;x.save();x.translate(sx,sy);if(b.hit)x.rotate(.6);
      x.strokeStyle=b.hit?'#9aa3b8':'#fff';x.lineWidth=3*k;x.lineCap='round';x.beginPath();x.moveTo(-10*k,-f);x.quadraticCurveTo(-5*k,-4*k,0,0);x.quadraticCurveTo(5*k,-4*k,10*k,-f);x.stroke();x.fillStyle='#fff';x.beginPath();x.ellipse(0,1*k,4*k,2.5*k,0,0,7);x.fill();x.fillStyle='#ff9a1f';x.beginPath();x.moveTo(-4*k,1*k);x.lineTo(-7.5*k,2*k);x.lineTo(-4*k,2.6*k);x.fill();x.fillStyle='#1d2340';x.beginPath();x.arc(-2.5*k,0,.8*k,0,7);x.fill();x.restore()}
     for(const a of ANV){if(a.got)continue;const sx=SX(a.x),sy=SY(a.y)+Math.sin(t*2+a.x)*3;if(sx<-40-EDL||sx>W+40+EDR||sy<-60||sy>H+40)continue;x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.moveTo(sx,sy-6);x.lineTo(sx,sy-26);x.stroke();x.fillStyle='#ff3b3b';x.beginPath();x.ellipse(sx,sy-36,9,11,0,0,7);x.fill();anvIcon(sx,sy,1.2)}
     for(const a of ast){const sx=SX(a.x),sy=SY(a.y),r=Math.max(9,a.r*S);if(sx<-r||sx>W+r||sy<-r||sy>H+r)continue;x.save();x.translate(sx,sy);x.rotate(a.rot);x.fillStyle='#ff9a3c55';x.beginPath();x.ellipse(r*.9,0,r*1.6,r*.5,0,0,7);x.fill();x.fillStyle='#8a7a6a';x.strokeStyle='#3d342c';x.lineWidth=1.5;x.beginPath();for(let k=0;k<9;k++){const aa=k/9*Math.PI*2,rr=r*(.8+.2*Math.sin(k*2.7+a.r));x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.closePath();x.fill();x.stroke();x.fillStyle='#6b5d50';x.beginPath();x.arc(-r*.3,-r*.2,r*.22,0,7);x.arc(r*.3,r*.3,r*.15,0,7);x.fill();x.restore()}
     }
     const beanIcon=(px,py,sc)=>{if(NL&&nIcon('can',px,py,sc))return;/* an open tin of beans */x.save();x.translate(px,py);x.scale(sc,sc);x.lineJoin='round';x.strokeStyle='#1d2340';x.lineWidth=1.1;
      x.fillStyle='#c3cbdd';x.beginPath();x.ellipse(9,-9,2.6,7,.5,0,7);x.fill();x.stroke();
      x.fillStyle='#aab4ca';x.beginPath();x.moveTo(-10,-3);x.lineTo(-10,12);x.quadraticCurveTo(0,17,10,12);x.lineTo(10,-3);x.closePath();x.fill();x.stroke();
      x.fillStyle='#2fae4e';x.beginPath();x.moveTo(-10,0);x.quadraticCurveTo(0,4.5,10,0);x.lineTo(10,9.5);x.quadraticCurveTo(0,14,-10,9.5);x.closePath();x.fill();x.stroke();
      x.fillStyle='#5a2413';x.beginPath();x.ellipse(0,-3,10,3.8,0,0,7);x.fill();x.stroke();
      const bn=(u,v,a,q)=>{x.save();x.translate(u,v);x.rotate(a);x.scale(q,q);x.fillStyle='#d2552a';x.lineWidth=.9;x.beginPath();x.moveTo(-4,0);x.bezierCurveTo(-4.4,-4.4,4.4,-4.4,4,0);x.bezierCurveTo(3.7,3,1.5,2.2,0,1.2);x.bezierCurveTo(-1.5,2.2,-3.7,3,-4,0);x.fill();x.stroke();x.fillStyle='#ffffffa0';x.beginPath();x.ellipse(-1.6,-1.7,1.2,.6,-.4,0,7);x.fill();x.restore()};
      bn(-5,-4.5,-.3,1);bn(4.6,-4.6,.4,1);bn(-.4,-7.4,.1,1.1);bn(.6,-3.2,-.15,1);bn(0,6.8,-.2,1.25);x.restore()};
     const jetIcon=(px,py,sc)=>{if(NL&&nIcon('jet',px,py,sc))return;x.save();x.translate(px,py);x.scale(sc,sc);x.fillStyle='#ffb02e';x.beginPath();x.moveTo(-8,9);x.lineTo(-5,15+Math.sin(t*30)*2);x.lineTo(-2,9);x.moveTo(2,9);x.lineTo(5,15+Math.cos(t*30)*2);x.lineTo(8,9);x.fill();x.fillStyle='#8a94a8';x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.roundRect(-9,-11,8,20,4);x.roundRect(1,-11,8,20,4);x.fill();x.stroke();x.fillStyle='#ff3b3b';x.fillRect(-9,-4,18,4);x.restore()};
     const gliderIcon=(px,py,sc)=>{if(NL&&nIcon('gli',px,py,sc))return;x.save();x.translate(px,py);x.scale(sc,sc);x.strokeStyle='#1d2340';x.lineWidth=1;x.beginPath();x.moveTo(0,4);x.quadraticCurveTo(3,9,0,14);x.stroke();x.fillStyle='#ff4fa0';x.beginPath();x.ellipse(0,-5,8,10,0,0,7);x.fill();x.stroke();x.fillStyle='#ff4fa0';x.beginPath();x.moveTo(-2,6);x.lineTo(2,6);x.lineTo(0,3);x.fill();x.fillStyle='#ffffffaa';x.beginPath();x.ellipse(-3,-9,2,3.5,-.4,0,7);x.fill();x.restore()};
     if(!OLD)(NL?nDraw:gDraw)(dt,wl,GC,{anvIcon,beanIcon,jetIcon,gliderIcon});if(OLD){for(const j of JET){if(j.got)continue;const sx=SX(j.x),sy=SY(j.y)+Math.sin(t*3+j.x)*4;if(sx<-40-EDL||sx>W+40+EDR||sy<-40||sy>H+40)continue;
      x.fillStyle='#ffffff55';x.beginPath();x.arc(sx,sy,20+Math.sin(t*5)*2,0,7);x.fill();(j.k==='beans'?beanIcon:j.k==='jet'?jetIcon:gliderIcon)(sx,sy,1.1)}
     for(const f of jetFx){f.t+=dt;if(f.t>.5)continue;const sx=SX(f.x),sy=SY(f.y);x.globalAlpha=.8*(1-f.t*2);for(let q=0;q<9;q++){x.fillStyle=['#9be23c','#6fc62a','#c8f268'][q%3];x.beginPath();x.arc(sx+Math.cos(q*2.4)*(8+f.t*70),sy+8+f.t*60+Math.sin(q*2.4)*(6+f.t*40),9+f.t*30,0,7);x.fill()}x.globalAlpha=1}
     // rock and cannon
     x.fillStyle='#6b5a4a';x.beginPath();x.moveTo(SX(-14),wl+4);x.quadraticCurveTo(SX(-11),SY(2.2),SX(-4),SY(2.3));x.lineTo(SX(2.5),SY(2.3));x.quadraticCurveTo(SX(4),SY(1),SX(5),wl+4);x.fill()}
     // cannon (user: nicer design, no yellow band): wooden carriage, tapered steel barrel with bands and a dark bore, spoked wheel
     if(OLD||!NL){const px=SX(PIV.x),py=SY(PIV.y);
      x.fillStyle='#8a5a2b';x.beginPath();x.moveTo(px-1.8*S,SY(2.3));x.lineTo(px+1.6*S,SY(2.3));x.lineTo(px+.9*S,py-.2*S);x.lineTo(px-1.1*S,py-.5*S);x.closePath();x.fill();
      x.strokeStyle='#5a3418';x.lineWidth=Math.max(1,.12*S);x.stroke();x.beginPath();x.moveTo(px-1.4*S,SY(2.3)-.35*S);x.lineTo(px+1.2*S,SY(2.3)-.35*S);x.stroke();
      const wx=px+.2*S,wy=SY(2.3)+.0*S-.1*S,wr=1.4*S;x.fillStyle='#6b4423';x.beginPath();x.arc(wx,wy-1.25*S,wr,0,7);x.fill();x.strokeStyle='#3d2410';x.lineWidth=Math.max(1.5,.2*S);x.stroke();
      x.lineWidth=Math.max(1,.12*S);x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;x.moveTo(wx,wy-1.25*S);x.lineTo(wx+Math.cos(a)*wr*.9,wy-1.25*S+Math.sin(a)*wr*.9)}x.stroke();
      x.fillStyle='#3d2410';x.beginPath();x.arc(wx,wy-1.25*S,.22*S,0,7);x.fill()
      x.save();x.translate(px,py);x.rotate(-ang);
      const L=BL*S,r0=.98*S,r1=.78*S,g=x.createLinearGradient(0,-r0,0,r0);g.addColorStop(0,'#2a2f45');g.addColorStop(.35,'#8a93b3');g.addColorStop(.55,'#4a5170');g.addColorStop(1,'#1d2133');
      x.fillStyle=g;x.beginPath();x.arc(-.75*S,0,.45*S,0,7);x.fill(); // breech knob
      x.beginPath();x.moveTo(-.7*S,-r0);x.lineTo(L-.5*S,-r1);x.lineTo(L-.5*S,r1);x.lineTo(-.7*S,r0);x.quadraticCurveTo(-1.05*S,0,-.7*S,-r0);x.fill();
      x.beginPath();x.roundRect(L-.7*S,-r1-.18*S,.75*S,2*(r1+.18*S),.25*S);x.fill(); // muzzle swell
      /* the power meter is part of the barrel (user 2026-12-22): a glass gauge in a riveted brass frame, fills toward the muzzle; the yellow end = perfect (pw>=.96, drawn wider) */
      {const g0=-.62*S,g1=L-.92*S,gw=g1-g0,gh=.92*S,GP=p=>g0+gw*(p<.96?p/.96*.88:.88+(p-.96)/.04*.12),on=st==='power'||st==='fly'||st==='done',pf=on&&pw>=.96;
       const fr=x.createLinearGradient(0,-gh*.75,0,gh*.75);fr.addColorStop(0,'#f0cf85');fr.addColorStop(.5,'#b98435');fr.addColorStop(1,'#6e4715');x.fillStyle=fr;x.strokeStyle='#141724';x.lineWidth=Math.max(1,.07*S);
       x.beginPath();x.roundRect(g0-.17*S,-gh/2-.15*S,gw+.34*S,gh+.3*S,.24*S);x.fill();x.stroke();
       x.save();x.beginPath();x.roundRect(g0,-gh/2,gw,gh,.12*S);x.clip();x.fillStyle='#10131f';x.fillRect(g0,-gh/2,gw,gh);
       const pg=x.createLinearGradient(g0,0,GP(.96),0);pg.addColorStop(0,'#22b35e');pg.addColorStop(.55,'#ff9a1f');pg.addColorStop(1,'#ff3b3b');
       x.globalAlpha=.28;x.fillStyle=pg;x.fillRect(g0,-gh/2,gw*.88,gh);x.globalAlpha=1;if(on){x.fillStyle=pg;x.fillRect(g0,-gh/2,Math.min(GP(pw),GP(.96))-g0,gh)}
       x.fillStyle=pf?'#fff3a0':'#ffd23f';x.fillRect(GP(.96),-gh/2,gw*.12+1,gh);
       x.strokeStyle='#0d0f1899';x.lineWidth=Math.max(1,.05*S);x.beginPath();for(const q of [.24,.48,.72,.96]){x.moveTo(GP(q),-gh/2);x.lineTo(GP(q),q>.9?gh/2:-gh*.2)}x.stroke();
       x.fillStyle='#ffffff38';x.fillRect(g0,-gh/2+.07*S,gw,gh*.2);x.restore();
       x.strokeStyle='#141724';x.lineWidth=Math.max(1,.06*S);x.beginPath();x.roundRect(g0,-gh/2,gw,gh,.12*S);x.stroke();
       if(on){const q=GP(pw);x.fillStyle='#fff';x.strokeStyle='#141724';x.lineWidth=Math.max(1,.06*S);x.beginPath();x.roundRect(q-.09*S,-gh/2-.2*S,.18*S,gh+.4*S,.08*S);x.fill();x.stroke()}}
      x.fillStyle='#0d0f18';x.beginPath();x.ellipse(L+.05*S,0,.18*S,r1*.8,0,0,7);x.fill(); // bore
      if(WT.on?WT.T.st==='aim':st==='aim'||st==='power'){const WE=pinfo(WT.on?WT.i:0).eq,RI=realI(WE,24);if(RI){const u=st==='aim'?Math.min(1,angT/.22):1,q=S/29;x.save();x.beginPath();x.moveTo(L+.05*S,-9*S);x.lineTo(L+.05*S,-r1*.8);x.ellipse(L+.05*S,0,.18*S,r1*.8,0,-Math.PI/2,Math.PI/2,true);x.lineTo(L+.05*S,9*S);x.lineTo(L+9*S,9*S);x.lineTo(L+9*S,-9*S);x.clip();x.translate(L-(1-u)*48*q-HIN*q,0);x.rotate(Math.PI/2);x.scale(q,q);mkP(RI,WE);x.restore()}}
      x.restore()}
     // aim helper: a short dotted direction line while aiming
     if(st==='aim'){x.strokeStyle='#ffffffcc';x.setLineDash([5,6]);x.lineWidth=2;x.beginPath();x.moveTo(SX(PIV.x+Math.cos(ang)*(BL+2.6)),SY(PIV.y+Math.sin(ang)*(BL+2.6)));x.lineTo(SX(PIV.x+Math.cos(ang)*(BL+8)),SY(PIV.y+Math.sin(ang)*(BL+8)));x.stroke();x.setLineDash([])}
     // the monkey (hidden inside the barrel while aiming)
     const ms=Math.max(1,Math.min(1.4,S/16));
     if(OLD){if(st==='walk'||st==='climb')monkey(SX(m.x),SY(m.y)-16*ms,0,ms);
     if(st==='fly'||st==='done'){x.strokeStyle='#ffffff44';x.lineWidth=2;x.beginPath();trail.forEach((p,i)=>i?x.lineTo(SX(p.x),SY(p.y)):x.moveTo(SX(p.x),SY(p.y)));x.stroke();
      if(st==='fly'){// wind rushing past behind the monkey
       const sp=Math.hypot(m.vx,m.vy)||1,ux=m.vx/sp,uy=-m.vy/sp,px=SX(m.x),py=SY(m.y);x.strokeStyle='#ffffffd0';x.lineCap='round';
       for(let k=0;k<6;k++){const off=(k-2.5)*6*ms,ph=((t*3+k*.37)%1),st0=(14+ph*40)*ms,len=(14+((k*7)%3)*8)*ms;x.lineWidth=2;x.globalAlpha=1-ph;
        const bx=px-ux*st0-uy*off,by=py-uy*st0+ux*off;x.beginPath();x.moveTo(bx,by);x.lineTo(bx-ux*len,by-uy*len);x.stroke()}x.globalAlpha=1;
       if(anvil){x.strokeStyle='#1d2340';x.lineWidth=1.2;x.beginPath();x.moveTo(px,py);x.lineTo(px-3*ms,py+20*ms);x.stroke();anvIcon(px-3*ms,py+26*ms,ms*1.1)}
       {const vr=vRot(),z=vPul();monkey(px+(pufB>.5?Math.sin(t*46)*1.3*ms:0),py,vr,ms*z);if(beans&&pufB>.5)for(const sd of[-1,1])for(let q=0;q<4;q++){const u=(t*2+q/4)%1,a=vr+(sd<0?Math.PI+.45:-.45),r0=(16+u*34)*ms;x.globalAlpha=(1-u)*.85;x.fillStyle='#fff';x.beginPath();x.arc(px+Math.sin(vr)*13*ms+Math.cos(a)*r0,py-Math.cos(vr)*13*ms+Math.sin(a)*r0,(3+u*8)*ms,0,7);x.fill()}x.globalAlpha=1}}}
     if(splash&&st==='done'&&window.DNC&&OLD){rfK=Math.min(1,rfK+dt/.35);const ds=Math.max(1,Math.min(1.4,S/16))*1.35,fy=wl-7*ds+(1-rfK)*(2-rfK)*24*ds+Math.sin(t*2.4)*1.6,RI=realI(pinfo(0).eq,mkW());DNC.fl={S:1,x:0,h:0,wy:fy-wl-4,at:u=>Math.abs(u)<62*ds?0:null};x.save();x.translate(SX(splash.x),fy);x.save();x.scale(ds,ds);dnRaft(x,126);x.restore();x.restore();monkey(SX(splash.x),fy-(RI?60*MKK*(PKS[(pinfo(0).eq||{}).kind]||1):18)*ds,0,ds)}
     if(splash){splash.t+=dt;const sx=SX(splash.x);x.fillStyle='#e8f6ff';for(let k=0;k<9;k++){const a=Math.PI*(.15+.7*k/8),r=splash.t*120;x.globalAlpha=Math.max(0,1-splash.t);x.beginPath();x.arc(sx+Math.cos(a)*r*.6,wl-Math.sin(a)*r*(1-splash.t*.6),5,0,7);x.fill()}x.globalAlpha=1;
      x.fillStyle=ME;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(sx,wl-30);x.lineTo(sx-8,wl-42);x.lineTo(sx+8,wl-42);x.closePath();x.fill();x.stroke()}
     }
     if(fuel>0&&st==='fly'){x.fillStyle='#0008';x.beginPath();x.roundRect(10,56,150,34,12);x.fill();jetIcon(30,72,.9);x.fillStyle='#333a';x.fillRect(48,66,100,12);x.fillStyle=fuel>30?'#ffb02e':'#ff3b3b';x.fillRect(48,66,fuel,12);x.strokeStyle='#fff';x.lineWidth=1.5;x.strokeRect(48,66,100,12);x.fillStyle='#fff';x.font='700 11px GalG,GalSans,sans-serif';x.textAlign='center';x.fillText('דלק '+Math.round(fuel),98,76)}
     if((beans||glider||glideT>0)&&st==='fly'){const n=(beans?1:0)+(glider?1:0)+(glideT>0?1:0);x.fillStyle='#0008';x.beginPath();x.roundRect(10,10,16+n*44,40,12);x.fill();let hx=34;
      if(beans){beanIcon(hx,28,1.1);hx+=44}if(glider){gliderIcon(hx,30,1.1);hx+=44}if(glideT>0){x.fillStyle='#fff';x.font='700 15px GalG,GalSans,sans-serif';x.textAlign='center';x.fillText(glideT.toFixed(1),hx,35)}}
     // altimeter (user): a tall gauge on the right with the monkey's height above the water
     if((st==='fly'||st==='done')&&!WT.on){altMax=Math.max(altMax,Math.ceil((m.y+1)/50)*50);const gx=W-34,gt=H*.14,gb=H*.78,gh=gb-gt,hy=Math.max(0,m.y),yy=gb-gh*Math.min(1,hy/altMax);
      x.fillStyle='#0008';x.beginPath();x.roundRect(gx-32,gt-26,54,gh+36,10);x.fill();const ag=x.createLinearGradient(0,gb,0,gt);ag.addColorStop(0,'#1e7fc7');ag.addColorStop(.25,'#7fd0ff');ag.addColorStop(1,'#2a2f6e');x.fillStyle=ag;x.fillRect(gx-2,gt,14,gh);
      x.fillStyle='#fff';x.font='700 10px GalG,GalSans,sans-serif';x.textAlign='center';x.fillText('גובה',gx+5,gt-12);const stp=altMax>200?100:50;for(let h=0;h<=altMax;h+=stp){const ty=gb-gh*h/altMax;x.fillRect(gx-4,ty-1,4,2);x.textAlign='right';x.fillText(h,gx-7,ty+3)}
      if(SUN&&altMax>=SPACE){const sy2=gb-gh*SPACE/altMax;x.fillStyle='#c9a3ff';x.fillRect(gx-2,sy2-1,14,2);x.font='700 9px GalG,GalSans,sans-serif';x.textAlign='right';x.fillText('חלל',gx-7,sy2-6)}x.fillStyle='#ffd23f';x.strokeStyle='#1d2340';x.lineWidth=1.5;x.beginPath();x.moveTo(gx+12,yy);x.lineTo(gx+20,yy-6);x.lineTo(gx+20,yy+6);x.closePath();x.fill();x.stroke();x.fillRect(gx-2,yy-1.5,14,3);
      const lab=Math.round(hy)+' מ׳';x.font='700 14px GalG,GalSans,sans-serif';const lw=x.measureText(lab).width+12;x.fillStyle='#ffd23f';x.beginPath();x.roundRect(gx-14-lw,yy-11,lw,22,8);x.fill();x.stroke();x.fillStyle='#1d2340';x.textAlign='center';x.fillText(lab,gx-14-lw/2,yy+5)}
     // speedometer (user 2026-12-10): dial bottom-left, km/h, needle + number; dial max mine (normal 500, sun 1200); user 2026-12-10: sun thresholds must be harder than normal (ids kept)
     if((st==='fly'||st==='done')&&!WT.on){const sp=st==='fly'?kmh:0,MX=SUN?700:500,R0=40,cx=R0+16,cy=H-16,a0=Math.PI,fr=Math.min(1,sp/MX);
      x.fillStyle='#0009';x.beginPath();x.arc(cx,cy,R0+10,Math.PI,0);x.closePath();x.fill();
      const dg=x.createLinearGradient(cx-R0,0,cx+R0,0);dg.addColorStop(0,'#22d36b');dg.addColorStop(.55,'#ffd23f');dg.addColorStop(1,'#ff3b3b');x.strokeStyle='#ffffff30';x.lineWidth=7;x.beginPath();x.arc(cx,cy,R0,Math.PI,0);x.stroke();x.strokeStyle=dg;x.beginPath();x.arc(cx,cy,R0,Math.PI,Math.PI+Math.PI*fr);x.stroke();
      x.strokeStyle='#fff';x.lineWidth=1.5;for(let k=0;k<=5;k++){const a=Math.PI+Math.PI*k/5;x.beginPath();x.moveTo(cx+Math.cos(a)*(R0-9),cy+Math.sin(a)*(R0-9));x.lineTo(cx+Math.cos(a)*(R0-4),cy+Math.sin(a)*(R0-4));x.stroke()}
      const na=Math.PI+Math.PI*fr;x.strokeStyle='#ff3b3b';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(na)*(R0-6),cy+Math.sin(na)*(R0-6));x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,4,0,7);x.fill();
      x.textAlign='center';x.fillStyle='#fff';x.font='700 15px GalG,GalSans,sans-serif';x.fillText(Math.round(sp),cx,cy-14);x.font='700 9px GalG,GalSans,sans-serif';x.fillText('קמ״ש',cx,cy-3);
      if(vMax>0){x.font='700 10px GalG,GalSans,sans-serif';x.fillStyle='#ffd23f';x.fillText('שיא '+Math.round(vMax),cx,cy-R0-14)}}
     if(SHOTS>1&&!WT.on)for(let i=0;i<SHOTS;i++){const X=W/2+(i-(SHOTS-1)/2)*30,Y=56,on=i+1===shot,u=i+1<shot,r=on?10:8;x.save();x.globalAlpha=u?.45:1;x.fillStyle=on?'#ffd23f':'#141126b0';x.beginPath();x.arc(X,Y,r+3,0,7);x.fill();const q=x.createRadialGradient(X-r*.35,Y-r*.4,1,X,Y,r);q.addColorStop(0,'#aab3cf');q.addColorStop(.45,'#4a5170');q.addColorStop(1,'#1a1d2e');x.fillStyle=q;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.restore()}
     if(msg&&msg.life>0){msg.life-=dt;x.globalAlpha=Math.min(1,msg.life*2);x.font='700 26px GalG,GalSans,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#1d2340';x.fillStyle='#ffd23f';x.strokeText(msg.s,W/2,H*.285);x.fillText(msg.s,W/2,H*.285);x.globalAlpha=1}
     requestAnimationFrame(frame)};
    c.info('הקוף נכנס לתותח…');requestAnimationFrame(frame)};
})();
