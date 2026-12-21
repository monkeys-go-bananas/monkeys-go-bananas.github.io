/* mini-game "match3": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {PLAYERS,ITEMS,pinfo,rnd,toLocal,SFX,FX,mhead}=__K;
window.__GP['match3']=function(c){
    // original fruit match-3 in the monkey world (user 2026-12-09): 8x8 board, 6 fruits (my picks), 10 moves (user)
    const cols=c.cols||PLAYERS.map(p=>p.color);
    // rivals' live scores (user): each bot makes its moves every 2.5-4.5 s and reaches its drawn final score
    const pick=sl=>{const L=ITEMS.filter(o=>o.slot===sl&&!o.spec);return Math.random()<.6?L[Math.floor(Math.random()*L.length)].id:undefined};
    const BEQ=[0,1,2,3].map(i=>pinfo(i).eq);
    const RIV=[1,2,3].map(i=>{const fin=((c.bots||[])[i]||{pts:40}).pts,n=c.sun?15:10,parts=[];let left=fin;for(let k=0;k<n;k++){const p=k===n-1?left:Math.min(left,Math.round(fin/n*rnd(.4,1.6)));parts.push(p);left-=p}let tt=rnd(1.5,3);return{i,steps:parts.map(p=>({t:tt+=rnd(2.5,4.5),p})),sc:0,bump:0}});
    const A=c.arena,N=8,K=6,MOVES=c.sun?15:10,TURN=c.sun?7:5;/* sun (user: more moves and time): 15 moves, 7 s (my pick) */let movesLeft=MOVES,turnT=TURN;/* timer (user: play fairly fast): 5 s per move (my pick); time out = that move is lost */
    A.style.background='linear-gradient(#2d1b5e,#120c3a)';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,CS=40,OX=0,OY=0,WD=false;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);WD=W>H*1.25;if(WD){CS=Math.floor(Math.min((W-320)/N,(H-80)/N));OX=(W-CS*N)/2;OY=H-CS*N-6}else{CS=Math.floor(Math.min((W-16)/N,(H-130)/N));OX=(W-CS*N)/2;OY=Math.max(110,(H-CS*N)/2+44)}};fit();
    // board: g[r][c] = tile {k, y (drawn row, falls toward r), pop}
    let g=[],sel=null,busy=false,score=0,chain=0,t=0,ended=false,last=performance.now(),fx=[],msg=null,swap=null,down=null;
    const rk=()=>Math.floor(Math.random()*K);
    const at=(r,cc)=>r>=0&&r<N&&cc>=0&&cc<N&&g[r][cc]?g[r][cc].k:-1;
    // every row/column of 3+ (as lists of cell ids)
    const runs=()=>{const R=[];
     for(let r=0;r<N;r++)for(let cc=0;cc<N;){const k=at(r,cc);let e=cc+1;while(e<N&&at(r,e)===k&&k>=0)e++;if(k>=0&&e-cc>=3){const L=[];for(let i=cc;i<e;i++)L.push(r*N+i);R.push(L)}cc=e}
     for(let cc=0;cc<N;cc++)for(let r=0;r<N;){const k=at(r,cc);let e=r+1;while(e<N&&at(e,cc)===k&&k>=0)e++;if(k>=0&&e-r>=3){const L=[];for(let i=r;i<e;i++)L.push(i*N+cc);R.push(L)}r=e}
     return R};
    const matches=()=>new Set(runs().flat());
    // sun version (user): 5 in a row leaves a GOLDEN fruit of that kind; popping it inside a row fires its power
    // banana = its whole row + column (user's example); the rest are my picks: apple = 3x3 around it, orange = both diagonals,
    // grapes = every grape on the board, kiwi = its row and the rows above and below, coconut = its column and the columns beside it
    const POWER=['שורה וטור!','פיצוץ 3×3!','איקס!','כל הענבים!','3 שורות!','3 טורים!'];
    const power=(id,m)=>{const r=Math.floor(id/N),cc=id%N,k=g[r][cc].k,add=(rr,c2)=>{if(rr>=0&&rr<N&&c2>=0&&c2<N)m.add(rr*N+c2)};
     if(k===0)for(let i=0;i<N;i++){add(r,i);add(i,cc)}
     else if(k===1)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)add(r+a,cc+b);
     else if(k===2)for(let i=-N;i<=N;i++){add(r+i,cc+i);add(r+i,cc-i)}
     else if(k===3){for(let rr=0;rr<N;rr++)for(let c2=0;c2<N;c2++)if(g[rr][c2].k===3)add(rr,c2)}
     else if(k===4)for(let a=-1;a<=1;a++)for(let i=0;i<N;i++)add(r+a,i);
     else for(let a=-1;a<=1;a++)for(let i=0;i<N;i++)add(i,cc+a);
     return k};
    let lastSwap=null,nuke=false;
    const sw=(a,b)=>{const t0=g[a[0]][a[1]];g[a[0]][a[1]]=g[b[0]][b[1]];g[b[0]][b[1]]=t0};
    // is there a swap that makes 3 in a row? (the user wants one always to exist)
    const hint=()=>{for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)for(const [dr,dc] of [[0,1],[1,0]]){const r2=r+dr,c2=cc+dc;if(r2>=N||c2>=N)continue;
     sw([r,cc],[r2,c2]);const ok=matches().size>0;sw([r,cc],[r2,c2]);if(ok)return[[r,cc],[r2,c2]]}return null};
    // fresh board: no ready-made rows, at least one move
    const fresh=()=>{do{g=[];for(let r=0;r<N;r++){g.push([]);for(let cc=0;cc<N;cc++){let k;do k=rk();while((cc>=2&&g[r][cc-1].k===k&&g[r][cc-2].k===k)||(r>=2&&g[r-1][cc].k===k&&g[r-2][cc].k===k));g[r].push({k,y:r-N-1-Math.random()*.5,pop:0})}}}while(!hint())};
    fresh();
    const cell=e=>{const q=toLocal(cv,e),cc=Math.floor((q.x-OX)/CS),r=Math.floor((q.y-OY)/CS);return r>=0&&r<N&&cc>=0&&cc<N?[r,cc]:null};
    const adj=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1;
    const trySwap=(a,b)=>{sel=null;busy=true;lastSwap=[a[0]*N+a[1],b[0]*N+b[1]];nuke=c.sun&&g[a[0]][a[1]].gold&&g[b[0]][b[1]].gold;sw(a,b);swap={a,b,u:0,back:!nuke&&matches().size===0};if(!swap.back)movesLeft--;/* only swaps that pop use a move (my pick) */SFX.click()};
    cv.onpointerdown=e=>{e.preventDefault();if(busy||ended)return;const p=cell(e);if(!p){sel=null;return}down={p,x:e.clientX,y:e.clientY};
     if(sel&&adj(sel,p)){trySwap(sel,p);down=null;return}sel=sel&&sel[0]===p[0]&&sel[1]===p[1]?null:p};
    cv.onpointermove=e=>{if(!down||busy||ended)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)<CS*.45)return;
     const p=down.p,q=Math.abs(dx)>Math.abs(dy)?[p[0],p[1]+(dx>0?1:-1)]:[p[0]+(dy>0?1:-1),p[1]];down=null;
     if(q[0]>=0&&q[0]<N&&q[1]>=0&&q[1]<N)trySwap(p,q)};
    cv.onpointerup=cv.onpointercancel=()=>{down=null};
    // after a good swap: pop, drop, refill, repeat while new rows appear (chains score more)
    const clear=()=>{const R=runs(),m=new Set(R.flat());let golds=[];
     if(nuke){/* two golden fruits swapped together (user): the whole board blows up */nuke=false;for(let i=0;i<N*N;i++)m.add(i);if(window.unlockAch)unlockAch('match3_sun_nuke');msg={s:'💥 פיצוץ ענק!',life:1.5};SFX.boom&&SFX.boom();SFX.boom&&setTimeout(()=>SFX.boom(),120);flashT=.5}
     if(c.sun&&m.size){/* golden fruit (user): 4+ in a row, or a row of 3+ crossing a column of 3+ (L/T, 5 fruits); placed on the swapped cell if it is in the group */
      const groups=R.filter(L=>L.length>=4).map(L=>({L,at:L[Math.floor(L.length/2)]}));
      const hz=R.filter(L=>L[1]-L[0]===1),vt=R.filter(L=>L[1]-L[0]===N);
      for(const h of hz)for(const v of vt){const x0=h.find(id=>v.includes(id));if(x0!=null)groups.push({L:[...new Set([...h,...v])],at:x0})}
      const used=new Set();
      for(const gr of groups){if(gr.L.some(id=>used.has(id)))continue;const id=(lastSwap||[]).find(q=>gr.L.includes(q))??gr.at,o=g[Math.floor(id/N)][id%N];if(o.gold)continue;gr.L.forEach(i=>used.add(i));golds.push(id);m.delete(id)}
      const done=new Set(),q=[...m].filter(id=>g[Math.floor(id/N)][id%N].gold);
      while(q.length){const id=q.shift();if(done.has(id))continue;done.add(id);const before=new Set(m),k=power(id,m);golds.forEach(q=>m.delete(q));
       msg={s:'✨ '+POWER[k],life:1.2};SFX.boom&&SFX.boom();for(const j of m)if(!before.has(j)&&g[Math.floor(j/N)][j%N].gold&&!done.has(j))q.push(j)}
      for(const gd of golds){const o=g[Math.floor(gd/N)][gd%N];o.gold=true;o.shine=1;SFX.pluck(880,.4);FX.stars(OX+(gd%N+.5)*CS,OY+(Math.floor(gd/N)+.5)*CS,{n:10});FX.ring(OX+(gd%N+.5)*CS,OY+(Math.floor(gd/N)+.5)*CS,{r:CS,c:'#ffd23f'});if(!msg)msg={s:'פרי זהב!',life:1}}}
     lastSwap=null;
     if(!m.size){chain=0;if(!hint()){msg={s:'אין מהלכים · מערבבים!',life:1.3};const ks=g.flat().map(o=>o.k);
       do{ks.sort(()=>Math.random()-.5);let i=0;for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)g[r][cc].k=ks[i++]}while(matches().size||!hint())}
      busy=false;return}
     chain++;const pts=m.size;/* user: one point per fruit popped, no chain bonus */score+=pts;SFX.pop();if(chain>1)SFX.pluck(392+chain*90,.3);
     {let ax=0,ay=0;for(const id of m){ax+=id%N;ay+=Math.floor(id/N)}ax=OX+(ax/m.size+.5)*CS;ay=OY+(ay/m.size+.5)*CS;FX.text(ax,ay,'+'+pts,{c:chain>1?'#7dff9a':'#fff',sz:Math.min(40,22+pts*2)});if(chain>1)FX.text(W/2,WD?OY+CS*N/2-CS:OY-70,`שרשרת ×${chain}!`,{c:'#ffd23f',sz:28});if(m.size>=N*N*.6){FX.boom(W/2,OY+CS*N/2,{r:CS*N*.7,sh:1})}else if(m.size>=5)FX.shake(.3)}
     let sx=0,sy=0;for(const id of m){const r=Math.floor(id/N),cc=id%N;g[r][cc].pop=.001;sx+=cc;sy+=r;FX.sparks(OX+(cc+.5)*CS,OY+(r+.5)*CS,{n:3,c:['#fff',COL[g[r][cc].k]],sp:200});
      for(let i=0;i<6;i++){const a=Math.random()*7;fx.push({x:OX+(cc+.5)*CS,y:OY+(r+.5)*CS,vx:Math.cos(a)*rnd(60,200),vy:Math.sin(a)*rnd(60,200)-60,col:COL[g[r][cc].k],life:.6})}}
     fx.push({txt:'+'+pts,x:OX+(sx/m.size+.5)*CS,y:OY+(sy/m.size+.5)*CS,vx:0,vy:-50,life:1,col:'#ffd23f'});
     popT=.22};
    let popT=0,flashT=0;
    const drop=()=>{for(let cc=0;cc<N;cc++){const col=[];for(let r=N-1;r>=0;r--)if(!g[r][cc].pop)col.push(g[r][cc]);let miss=N-col.length;
      for(let i=0;i<miss;i++)col.push({k:rk(),y:-1-i,pop:0});for(let i=0;i<N;i++)g[N-1-i][cc]=col[i]}};
    const settled=()=>g.every((row,r)=>row.every(o=>Math.abs(o.y-r)<.01));
    const COL=['#ffd23f','#ff3b3b','#ff9a1f','#8a4dd6','#6cc04a','#8a5a2b'];
    const fruit=(k,cx,cy,R)=>{x.save();x.translate(cx,cy);x.lineWidth=Math.max(1.5,R*.09);x.strokeStyle='#1d2340';
     if(k===0){/* banana */x.rotate(-.5);x.scale(1.4,1.4);x.translate(-R*.1,R*.2);x.fillStyle='#ffd23f';x.beginPath();x.arc(0,-R*.55,R*1.15,.35*Math.PI,.75*Math.PI);x.arc(0,-R*1.05,R*1.25,.68*Math.PI,.42*Math.PI,true);x.closePath();x.fill();x.stroke();x.fillStyle='#5a3418';x.fillRect(R*.45,R*.15,R*.18,R*.22)}
     else if(k===1){/* apple */x.fillStyle='#ff3b3b';x.beginPath();x.arc(-R*.32,R*.05,R*.6,0,7);x.arc(R*.32,R*.05,R*.6,0,7);x.fill();x.beginPath();x.arc(-R*.32,R*.05,R*.6,Math.PI*.6,Math.PI*1.75);x.stroke();x.beginPath();x.arc(R*.32,R*.05,R*.6,-Math.PI*.75,Math.PI*.4);x.stroke();
      x.strokeStyle='#5a3418';x.beginPath();x.moveTo(0,-R*.45);x.lineTo(R*.08,-R*.8);x.stroke();x.fillStyle='#4cc96b';x.beginPath();x.ellipse(R*.3,-R*.7,R*.25,R*.12,-.4,0,7);x.fill();x.fillStyle='#fff8';x.beginPath();x.arc(-R*.38,-R*.15,R*.13,0,7);x.fill()}
     else if(k===2){/* orange */x.fillStyle='#ff9a1f';x.beginPath();x.arc(0,0,R*.78,0,7);x.fill();x.stroke();x.fillStyle='#e07a08';for(let i=0;i<7;i++){const a=i*.9;x.beginPath();x.arc(Math.cos(a)*R*.45,Math.sin(a)*R*.45,R*.05,0,7);x.fill()}x.fillStyle='#4cc96b';x.beginPath();x.ellipse(R*.15,-R*.75,R*.22,R*.1,-.3,0,7);x.fill()}
     else if(k===3){/* grapes */x.fillStyle='#8a4dd6';for(const [a,b] of [[-.4,-.35],[0,-.35],[.4,-.35],[-.2,0],[.2,0],[0,.35]]){x.beginPath();x.arc(a*R,b*R+R*.1,R*.27,0,7);x.fill();x.stroke()}x.strokeStyle='#5a3418';x.beginPath();x.moveTo(0,-R*.55);x.lineTo(R*.1,-R*.85);x.stroke();x.fillStyle='#4cc96b';x.beginPath();x.ellipse(-R*.2,-R*.7,R*.22,R*.1,.3,0,7);x.fill()}
     else if(k===4){/* kiwi slice */x.fillStyle='#8a6a3a';x.beginPath();x.arc(0,0,R*.8,0,7);x.fill();x.stroke();x.fillStyle='#8ed44a';x.beginPath();x.arc(0,0,R*.66,0,7);x.fill();x.fillStyle='#f4f8d8';x.beginPath();x.arc(0,0,R*.2,0,7);x.fill();x.fillStyle='#1d2340';for(let i=0;i<10;i++){const a=i*.628;x.beginPath();x.ellipse(Math.cos(a)*R*.36,Math.sin(a)*R*.36,R*.05,R*.09,a,0,7);x.fill()}}
     else{/* coconut */x.fillStyle='#8a5a2b';x.beginPath();x.arc(0,0,R*.78,0,7);x.fill();x.stroke();x.fillStyle='#5a3418';for(const [a,b] of [[-.22,-.2],[.22,-.2],[0,.15]]){x.beginPath();x.arc(a*R,b*R,R*.1,0,7);x.fill()}x.strokeStyle='#5a341888';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.arc(0,0,R*(.5+i*.05),i,i+1);x.stroke()}}
     x.restore()};
    const frame=now=>{if(!c.alive())return;const dt=Math.min(.04,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     t+=dt;if(!ended&&!busy&&movesLeft>0&&t>1){turnT-=dt;if(turnT<=0){movesLeft--;turnT=TURN;sel=null;msg={s:'נגמר הזמן! הזזה הלכה',life:1.2};SFX.screech&&SFX.screech(.3)}}
     /* user 2026-12-14: a swap with no match (undone) keeps the turn timer running on */if(busy&&!(swap&&swap.back))turnT=TURN;
     for(const r of RIV)for(const st of r.steps)if(!st.done&&t>=st.t){st.done=true;r.sc+=st.p;if(st.p)r.bump=1}
     if(ended)for(const r of RIV){r.sc=r.steps.reduce((a,q)=>a+q.p,0)}
     if(!ended){if(movesLeft<=0&&!busy){ended=true;sel=null;c.stop();c.info(`נגמרו ההזזות! ${score} נקודות`);if(window.unlockAch){if(!c.sun&&score>=100)unlockAch('match3_100');if(c.sun&&score>=300)unlockAch('match3_sun_300')}SFX.monkey&&SFX.monkey();c.after(1400,()=>c.done({pts:score}))}
      else c.info(`נקודות: ${score} · נשארו ${movesLeft} הזזות`)}
     // swap animation, and swap back when nothing matched
     if(swap){swap.u+=dt/.16;if(swap.u>=1){if(swap.back&&!swap.undone){sw(swap.a,swap.b);swap.undone=true;swap.u=0;SFX.click()}else{const bk=swap.back;swap=null;if(bk)busy=false;else clear()}}}
     else if(popT>0){popT-=dt;if(popT<=0){drop()}}
     // falling tiles
     let moving=false;for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){const o=g[r][cc];if(o.pop)o.pop+=dt;if(o.y<r){o.vy=(o.vy||0)+40*dt;o.y=Math.min(r,o.y+o.vy*dt);moving=true}else{o.y=r;o.vy=0}}
     if(busy&&!swap&&popT<=0&&!moving&&settled()&&!g.some(row=>row.some(o=>o.pop)))clear();
     // draw
     x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
     x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#2a1f5c';x.beginPath();x.roundRect(OX-8,OY-8,CS*N+16,CS*N+16,18);x.fill();x.restore();x.strokeStyle='#ffffff30';x.lineWidth=2;x.stroke();
     x.fillStyle='#ffffff14';x.beginPath();x.roundRect(OX-6,OY-6,CS*N+12,CS*N+12,16);x.fill();
     for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){x.fillStyle=(r+cc)%2?'#ffffff10':'#ffffff22';x.fillRect(OX+cc*CS,OY+r*CS,CS,CS)}
     {const u=Math.max(0,turnT/TURN),bw=CS*N,by=OY-16;x.fillStyle='#ffffff22';x.beginPath();(WD?x.roundRect(OX-30,OY,10,bw,5):x.roundRect(OX,by,bw,8,4));x.fill();if(!ended&&movesLeft>0){x.fillStyle=u<.4?(Math.sin(t*20)>0?'#ff3b3b':'#ff9a1f'):'#ffd23f';x.beginPath();(WD?x.roundRect(OX-30,OY+bw*(1-u),10,bw*u,5):x.roundRect(OX+bw*(1-u),by,bw*u,8,4));x.fill()}
      x.font=`900 ${Math.round(CS*.38)}px Fredoka,sans-serif`;x.textAlign='center';x.fillStyle='#fff';x.fillText(`הזזות: ${movesLeft}/${MOVES}`,WD?(OX-30)/2:W/2,WD?OY+bw/2:by-10)
      // score chips: me + the three rivals in their colours, best first
      const all=[{nm:PLAYERS[0].name,col:cols[0],sc:score,me:true,bump:0},...RIV.map(r=>({i:r.i,nm:PLAYERS[r.i].name,col:cols[r.i],sc:r.sc,bump:r.bump}))].sort((a,b)=>b.sc-a.sc);
      const cw=WD?Math.min(140,OX-24):Math.min(96,(W-16)/4),cy0=by-46;x.textBaseline='middle';all.forEach((p,k)=>{const cx=WD?OX+CS*N+OX/2:W/2+(1.5-k)*cw,cy=WD?OY+CS*N/2+(k-1.5)*40:cy0;x.fillStyle=p.me?'#ffffff33':'#ffffff18';x.beginPath();x.roundRect(cx-cw/2+3,cy-14,cw-6,28,10);x.fill();if(p.me){x.strokeStyle='#ffd23f';x.lineWidth=2;x.stroke()}
       if(false){const fl=.6+.4*Math.sin(performance.now()/70+(p.i||0));x.save();x.shadowColor='#ff6a00';x.shadowBlur=10+6*fl;x.strokeStyle=`rgba(255,${120+80*fl|0},0,.95)`;x.lineWidth=2.5;x.beginPath();x.arc(cx+cw/2-17,cy+1,12,0,7);x.stroke();x.restore()}mhead(x,cx+cw/2-17,cy+1,8.5,p.col,p.me?null:BEQ[p.i]);x.fillStyle='#fff';x.font=`700 ${Math.round(Math.min(14,cw/6.5))}px Fredoka,sans-serif`;x.textAlign='right';x.fillText(p.nm,cx+cw/2-30,cy);
       x.textAlign='left';x.fillStyle=p.bump>0?'#7dff9a':'#ffd23f';x.font=`900 ${Math.round(Math.min(16,cw/5.5)*(1+p.bump*.3))}px Fredoka,sans-serif`;x.fillText(p.sc,cx-cw/2+10,cy)});x.textBaseline='alphabetic';
      for(const r of RIV)r.bump=Math.max(0,r.bump-dt*2.5)}
     x.save();x.beginPath();x.rect(OX-6,OY-6,CS*N+12,CS*N+12);x.clip();
     for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){const o=g[r][cc];let px=OX+(cc+.5)*CS,py=OY+(o.y+.5)*CS;
      if(swap){const u=Math.min(1,swap.u),e=u*u*(3-2*u),mine=(p,q)=>p[0]===r&&p[1]===cc;let from=null;
       if(!swap.undone){if(mine(swap.b))from=swap.a;else if(mine(swap.a))from=swap.b}else{if(mine(swap.a))from=swap.b;else if(mine(swap.b))from=swap.a}
       if(from){const fx0=OX+(from[1]+.5)*CS,fy0=OY+(from[0]+.5)*CS;px=fx0+(px-fx0)*e;py=fy0+(py-fy0)*e}}
      let sc=1;if(o.pop)sc=Math.max(0,1-o.pop/.22)*1.25;if(sel&&sel[0]===r&&sel[1]===cc){sc=1.12+Math.sin(t*10)*.05;x.fillStyle='#ffd23f55';x.beginPath();x.roundRect(OX+cc*CS+2,OY+r*CS+2,CS-4,CS-4,10);x.fill()}
      if(o.gold&&sc>0){const R0=CS*.48*sc,gl=x.createRadialGradient(px,py,R0*.2,px,py,R0*1.1);gl.addColorStop(0,'#fff6b0');gl.addColorStop(.6,'#ffd23f');gl.addColorStop(1,'#ffd23f00');x.fillStyle=gl;x.beginPath();x.arc(px,py,R0*1.1,0,7);x.fill();
       x.strokeStyle='#ffb300';x.lineWidth=2.5;x.beginPath();x.arc(px,py,R0*.95,0,7);x.stroke();x.fillStyle='#fff';for(let i=0;i<3;i++){const a=t*2+i*2.1;x.beginPath();x.arc(px+Math.cos(a)*R0*.85,py+Math.sin(a)*R0*.85,2,0,7);x.fill()}}
      if(sc>0&&py>OY-CS)fruit(o.k,px,py,CS*.42*sc)}
     x.restore();if(flashT>0){flashT-=dt;x.fillStyle=`rgba(255,240,180,${flashT*1.4})`;x.fillRect(0,0,W,H)}
     for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;if(!f.txt)f.vy+=400*dt;f.life-=dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*2));
      if(f.txt){x.font=`900 ${Math.round(CS*.5)}px Fredoka,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#1d2340';x.strokeText(f.txt,f.x,f.y);x.fillStyle=f.col;x.fillText(f.txt,f.x,f.y)}
      else{x.fillStyle=f.col;x.beginPath();x.arc(f.x,f.y,CS*.07,0,7);x.fill()}}x.globalAlpha=1;fx=fx.filter(f=>f.life>0);
     if(msg){msg.life-=dt;x.font=`900 ${Math.round(CS*.55)}px Fredoka,sans-serif`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='#1d2340';x.strokeText(msg.s,W/2,OY+CS*N/2);x.fillStyle='#ffd23f';x.fillText(msg.s,W/2,OY+CS*N/2);if(msg.life<=0)msg=null}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
