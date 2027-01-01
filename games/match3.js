/* mini-game "match3": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {PLAYERS,ITEMS,pinfo,rnd,toLocal,SFX,FX,mhead}=__K;
window.__GP['match3']=function(c){const __K=c.KX||window.__KX,VW=c.view||null;const {SFX,mhead:mhead0}=__K,mhead=(x,X,Y,R,f,e,n)=>window.MINI&&MINI.head(x,X,Y,R,f,e==null?__K.state.eq:e,n)||mhead0(x,X,Y,R,f,e,n);/* small monkeys are simple (games/mini.js) */
    // original fruit match-3 in the monkey world (user 2026-12-09): 8x8 board, 6 fruits (my picks), 10 moves (user)
    const cols=c.cols||PLAYERS.map(p=>p.color);
    // rivals' live scores (user): each bot makes its moves every 2.5-4.5 s and reaches its drawn final score
    const pick=sl=>{const L=ITEMS.filter(o=>o.slot===sl&&!o.spec);return Math.random()<.6?L[Math.floor(Math.random()*L.length)].id:undefined};
    const BEQ=[0,1,2,3].map(i=>pinfo(i).eq);
    const RIV=[1,2,3].map(i=>{const fin=((c.bots||[])[i]||{pts:40}).pts,n=c.sun?15:10,parts=[];let left=fin;for(let k=0;k<(c.sun&&!c.tut?0:n);k++){const p=k===n-1?left:Math.min(left,Math.round(fin/n*rnd(.4,1.6)));parts.push(p);left-=p}let tt=rnd(1.5,3);return{i,steps:parts.map(p=>({t:tt+=rnd(2.5,4.5),p})),sc:0,bump:0}});
    const A=c.arena,N=8,K=6,CK=!!c.sun&&!c.tut/* one minute for everybody and rotten fruit (user 2026-12-31); the guided practice keeps the moves */,MOVES=CK?1:c.sun?15:10,TURN=CK?60:c.sun?7:5;/* sun (user: more moves and time): 15 moves, 7 s (my pick) */let movesLeft=MOVES,turnT=TURN;/* timer (user: play fairly fast): 5 s per move (my pick); time out = that move is lost */
    A.style.background='linear-gradient(#2d1b5e,#120c3a)';A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};c.tap(FY);const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,CS=40,OX=0,OY=0,WD=false;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);WD=W>H*1.25;if(WD){CS=Math.floor(Math.min((W-320)/N,(H-80)/N));OX=(W-CS*N)/2;OY=H-CS*N-6}else{CS=Math.floor(Math.min((W-16)/N,(H-130)/N));OX=(W-CS*N)/2;OY=Math.max(110,(H-CS*N)/2+44)}};fit();
    // board: g[r][c] = tile {k, y (drawn row, falls toward r), pop}
    let g=[],sel=null,busy=false,score=0,chain=0,t=0,ended=false,last=performance.now(),fx=[],msg=null,swap=null,down=null;
    const rk=()=>Math.floor(Math.random()*K);
    const at=(r,cc)=>r>=0&&r<N&&cc>=0&&cc<N&&g[r][cc]&&g[r][cc].k<K?g[r][cc].k:-1;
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
/* a board of numbers for the rivals (and for measuring): 64 cells, k + 10 when golden, 6 = rotten */
    const EB=(R=Math.random)=>{const n8=8,rk=()=>Math.floor(R()*6);let g=[];const o={g,sc:0,rot:0};
     const kk=i=>g[i]%10===6?-1:g[i]%10,runs=()=>{const L=[];for(let d=0;d<2;d++)for(let a=0;a<8;a++)for(let b=0;b<8;){const id=q=>d?q*8+a:a*8+q,k=kk(id(b));let e=b+1;while(e<8&&k>=0&&kk(id(e))===k)e++;if(k>=0&&e-b>=3){const r=[];for(let i=b;i<e;i++)r.push(id(i));L.push(r)}b=e}return L};
     const sw=(a,b)=>{const t=g[a];g[a]=g[b];g[b]=t};
     const moves=()=>{const M=[];for(let a=0;a<64;a++)for(const b of[a%8<7?a+1:-1,a<56?a+8:-1]){if(b<0||g[a]===6||g[b]===6)continue;if(g[a]>9&&g[b]>9){M.push([a,b,64]);continue}sw(a,b);const r=runs();if(r.length)M.push([a,b,new Set(r.flat()).size]);sw(a,b)}return M};
     const deal=()=>{const f=g.map((v,i)=>v===6?-1:i).filter(i=>i>=0),v=f.map(i=>g[i]);let t=0;do{for(let i=v.length-1;i>0;i--){const j=Math.floor(R()*(i+1)),q=v[i];v[i]=v[j];v[j]=q}f.forEach((c,i)=>g[c]=v[i])}while((runs().length||!moves().length)&&++t<200)};
     do{for(let i=0;i<64;i++){let k;do k=rk();while(i%8>1&&g[i-1]===k&&g[i-2]===k||i>15&&g[i-8]===k&&g[i-16]===k);g[i]=k}}while(!moves().length);
     /* one swap with everything that follows: [points, thrown, whole board, rotten cleaned, chain] */
     o.play=(mv)=>{let pts=0,th=0,all=0,cl=0,ch=0,nk=g[mv[0]]>9&&g[mv[1]]>9,ls=mv;sw(mv[0],mv[1]);
      for(;;){const L=runs(),m=new Set(L.flat()),gd=[];if(nk){nk=false;all=1;for(let i=0;i<64;i++)m.add(i)}if(!m.size)break;ch++;
       const G=L.filter(l=>l.length>3).map(l=>({l,at:l[l.length>>1]}));for(const h of L)if(h[1]-h[0]===1)for(const v of L)if(v[1]-v[0]===8){const x=h.find(i=>v.includes(i));if(x!=null)G.push({l:[...new Set([...h,...v])],at:x})}
       const us=new Set();for(const q of G){if(q.l.some(i=>us.has(i)))continue;const id=(ls||[]).find(i=>q.l.includes(i))??q.at;if(g[id]>9)continue;q.l.forEach(i=>us.add(i));gd.push(id);m.delete(id);th+=q.l.length>4?2:1}
       const Q=[...m].filter(i=>g[i]>9),dn=new Set();while(Q.length){const id=Q.shift();if(dn.has(id))continue;dn.add(id);const r=id>>3,c=id%8,k=g[id]%10,b=new Set(m),add=(y,x)=>{if(y>=0&&y<8&&x>=0&&x<8)m.add(y*8+x)};
        if(k===0)for(let i=0;i<8;i++){add(r,i);add(i,c)}else if(k===1)for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)add(r+y,c+x);else if(k===2)for(let i=-8;i<9;i++){add(r+i,c+i);add(r+i,c-i)}else if(k===3){for(let i=0;i<64;i++)if(g[i]%10===3)m.add(i)}else if(k===4)for(let y=-1;y<2;y++)for(let i=0;i<8;i++)add(r+y,i);else for(let x=-1;x<2;x++)for(let i=0;i<8;i++)add(i,c+x);
        gd.forEach(i=>m.delete(i));for(const i of m)if(!b.has(i)&&g[i]>9&&!dn.has(i))Q.push(i)}
       for(const i of[...m,...gd])if(g[i]!==6)for(const j of[i%8?i-1:-1,i%8<7?i+1:-1,i-8,i+8])if(j>=0&&j<64&&g[j]===6)m.add(j);
       for(const i of m)g[i]===6?cl++:pts++;for(const i of gd)g[i]=g[i]%10+10;ls=null;
       for(let c=0;c<8;c++){const q=[];for(let r=7;r>=0;r--)if(!m.has(r*8+c))q.push(g[r*8+c]);while(q.length<8)q.push(rk());for(let r=0;r<8;r++)g[(7-r)*8+c]=q[r]}}
      if(!moves().length)deal();o.sc+=pts;o.rot-=cl;return{pts,th,all,cl,ch}};
     o.best=(s=0)=>{const M=moves();if(!M.length)return null;if(R()<s)return M.reduce((a,b)=>b[2]>a[2]?b:a);return M[Math.floor(R()*M.length)]};
     o.hit=()=>{const f=[];for(let i=0;i<64;i++)if(g[i]<6)f.push(i);for(let t=0;t<12&&f.length;t++){const i=f.splice(Math.floor(R()*f.length),1)[0],v=g[i];g[i]=6;if(moves().length){o.rot++;return i}g[i]=v}return-1};
     return o};
    /* ---------- rotten fruit (user 2026-12-31), Sun version. A row of 4 throws one, 5 / L / T throw two, two golden fruits swapped throw one on every rival. It goes to the leading rival (the second one when I lead), at most 5 on one board.
       It lies on the board, can't be moved and makes no row; a row that pops beside it, or a golden power, cleans it. The game never waits for it: it lands while I play, never on a pair that is being swapped, and there is always a move left.
       Rooms: every phone runs its own board, the host's phone the bots'. 'r' = [from, to] seats, thrown for everybody to see; scores and the number of rotten fruits go in pos ---------- */
    const RMAX=5,BOT=[],CH=[];let tc=0,FL=[],pk='',pt=0;
    const isB=j=>j>0&&!(c.room&&c.room.real(j)),own=()=>!c.room||c.room.hostNow(),SE=j=>c.room&&c.room.seat?c.room.seat(j):j,rk1=()=>{let n=0;for(const row of g)for(const o of row)if(o.k===K&&!o.pop)n++;return n};
    const rOf=j=>j?RIV[j-1].rt|0:rk1()+FL.filter(f=>f.v===0).length,sOf=j=>j?RIV[j-1].sc:score,inn=j=>j?!RIV[j-1].e&&!(c.room&&c.room.real(j)&&c.room.gone(j)):!ended;
    const bad=p=>{const o=g[p[0]][p[1]];if(o.k!==K)return false;o.wb=.35;return true};
    const free=(r,k)=>{const o=g[r][k];return o.k<K&&!o.gold&&!o.pop&&Math.abs(o.y-r)<.01&&!(sel&&sel[0]===r&&sel[1]===k)&&!(down&&down.p[0]===r&&down.p[1]===k)};
    const spot=()=>{const L=[];for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(free(r,k)&&!FL.some(f=>f.v===0&&f.r===r&&f.k===k))L.push([r,k]);return L.length?L[Math.floor(Math.random()*L.length)]:[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]};
    /* one fruit in the air: f from, v to, u 0..1, w waits before it leaves */
    const fly=(f,v,w,at)=>{const o={f,v,u:0,w,s:Math.random()<.5?-1:1,at};if(v===0){[o.r,o.k]=spot()}FL.push(o);if(c.ev&&(v===0||f===0)&&CH[v]){const a=f===0?at:CH[f],b=v===0?[OX+(o.k+.5)*CS,OY+(o.r+.5)*CS]:CH[v];if(a)c.ev('rf',a[0],a[1],b[0],b[1],w)}};
    const throwIt=(f,n,all,cell)=>{if(turnT<=0)return;const T=[],P=[0,1,2,3].filter(j=>j!==f&&inn(j)),R=P.map(rOf),lead=()=>{let b=-1;P.forEach((j,i)=>{if(R[i]<RMAX&&(b<0||sOf(j)>sOf(P[b])||sOf(j)===sOf(P[b])&&SE(j)<SE(P[b])))b=i});return b};
     for(let i=0;i<n;i++){const b=lead();if(b<0)break;R[b]++;T.push(P[b])}if(all)P.forEach((j,i)=>{if(R[i]<RMAX){R[i]++;T.push(j)}});if(!T.length)return;
     const at=f===0?(cell!=null?[OX+(cell%N+.5)*CS,OY+(Math.floor(cell/N)+.5)*CS]:[W/2,OY+CS*N/2]):null;T.forEach((v,i)=>{fly(f,v,i*.16,at);if(v)RIV[v-1].rt=(RIV[v-1].rt|0)+1});if(f===0)SFX.whoosh&&SFX.whoosh();
     if(c.room)c.room.msg('r',T.map(v=>[SE(f),SE(v)]))};
    if(CK&&c.room)c.room.onMsg((j,e,d)=>{if(e!=='r'||ended||!Array.isArray(d))return;d.forEach(([f,v],i)=>{f=c.room.loc(f);v=c.room.loc(v);if(!(f>=0&&f<4&&v>=0&&v<4)||f===0)return;fly(f,v,i*.16);if(v&&!(isB(v)&&own()))RIV[v-1].rt=(RIV[v-1].rt|0)+1})});
    /* on my board: the aimed place, or another one when that would leave no move */
    const land=f=>{if(rk1()>=RMAX)return;const L=[];for(let r=0;r<N;r++)for(let k=0;k<N;k++)if((r!==f.r||k!==f.k)&&free(r,k))L.push([r,k]);for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}if(free(f.r,f.k))L.unshift([f.r,f.k]);
     for(const[r,k]of L.slice(0,12)){const o=g[r][k],k0=o.k;o.k=K;if(!busy&&!hint()){o.k=k0;continue}o.gl=.22;const X=OX+(k+.5)*CS,Y=OY+(r+.5)*CS;FY.ring(X,Y,{r:CS*1.2,c:'#b6d24a',lw:5,d:.28});FY.shake(.22);SFX.thSplat&&SFX.thSplat('t',.3);
      if(SG&&SG.ok){SG.bits(X,Y,9,'disc',[0x8a9a2c,0x5a3420,0xc9d66a],210,520,{s:7});SG.puffs(X,Y,4,0x9ab83a,CS*.4)}return}};
    const rTick=dt=>{if(ended){FL=[];return}for(const f of FL){if(f.w>0){f.w-=dt;continue}f.u=Math.min(1,f.u+dt/(f.v===0?.62:.5));if(f.u<1)continue;
      if(f.v===0){if(swap||popT>0||Math.abs(g[f.r][f.k].y-f.r)>.01)continue;land(f)}else{const r=RIV[f.v-1];r.hitT=.3;if(isB(f.v)&&own()&&r.b){r.b.hit();r.rt=r.b.rot+FL.filter(q=>q!==f&&q.v===f.v&&!q.end).length}}f.end=1}
     if(FL.length)FL=FL.filter(f=>!f.end)};
    /* the rivals: bots play a real board (host), the others' numbers come from their phones. Pace and skill (mine) give about the scores they had, in proportion to a minute of play */
    const rivals=()=>{for(const r of RIV){const j=r.i;
       if(isB(j)&&own()){if(!r.b){if(tc<.4*j&&!ended)continue;r.b=EB();r.b.sc=r.sc;r.sk=Math.random()*.22;r.pc=rnd(4,5.2);r.nt=tc+rnd(1.2,3.4)}
        while(!ended&&tc<TURN&&tc>=r.nt){r.nt=Math.max(r.nt,tc-1)+r.pc*rnd(.6,1.4);const mv=r.b.best(r.sk);if(!mv)break;const q=r.b.play(mv);r.sc=r.b.sc;r.bump=1;r.rt=Math.max(0,(r.rt|0)-q.cl);if(q.th||q.all)throwIt(j,q.th,q.all)}
        if(ended){r.e=1;if(c.bots)c.bots[j]={pts:r.sc}}}
       else if(c.room){const s=c.room.now(j);if(s&&s.sc!=null){if(s.sc>r.sc)r.bump=1;r.sc=s.sc;r.e=s.e;r.rt=s.rt}}}
     if(c.room){const o={sc:score,rt:rOf(0),e:ended?1:0};if(own()){const B={};for(const r of RIV)if(isB(r.i))B[SE(r.i)]={sc:r.sc,rt:r.rt|0,e:r.e?1:0};o.B=B}const q=JSON.stringify(o),n=performance.now();if(ended||q!==pk&&n-pt>120||n-pt>1000){pk=q;pt=n;c.room.pos(o,ended)}}};
    /* the picture of the old look, and a small one for the score cards */
    const rotPic=(b,R)=>{b.lineWidth=R*.09;b.strokeStyle='#2c3412';b.fillStyle='#7a8a28';b.beginPath();b.ellipse(0,R*.06,R*.86,R*.78,.1,0,7);b.fill();b.stroke();b.fillStyle='#5a3420';for(const[u,v,q]of[[.5,.4,.2],[-.56,.3,.17],[0,.62,.15]]){b.beginPath();b.arc(u*R,v*R,q*R,0,7);b.fill()}for(const s of[-1,1]){b.fillStyle='#f6f3b8';b.beginPath();b.arc(s*R*.28,-R*.08,R*.19,0,7);b.fill();b.fillStyle='#1c1020';b.beginPath();b.arc(s*R*.24,-R*.05,R*.08,0,7);b.fill();b.beginPath();b.moveTo(s*R*.1,-R*.2);b.lineTo(s*R*.5,-R*.38);b.stroke()}b.beginPath();b.moveTo(-R*.25,R*.36);b.lineTo(-R*.1,R*.26);b.lineTo(R*.04,R*.36);b.lineTo(R*.2,R*.26);b.stroke()};
    let RI=null,RIn=false;const icon=()=>{if(RI&&RIn===nOn())return RI;RIn=nOn();RI=document.createElement('canvas');RI.width=RI.height=Math.ceil(23*dpr);const b=RI.getContext('2d'),R=RI.width/2;b.translate(R,R);(RIn?nFruit:gFruit)(b,K,R*.82);return RI};
    const rChip=(x,j,cx,cy,cw)=>{const n=Math.min(RMAX,rOf(j)-FL.filter(f=>f.v===j).length),r=j?RIV[j-1]:null;if(n>0){const X=WD?cx+cw/2+12:cx-cw/2+26;x.drawImage(icon(),X,cy-12,23,23);if(n>1){x.font='900 12px GalG,GalSans,sans-serif';x.textAlign='left';x.lineWidth=3;x.strokeStyle='#1d1230';x.strokeText(n,X+18,cy+8);x.fillStyle='#e4f58a';x.fillText(n,X+18,cy+8)}}if(r&&r.hitT>0){r.hitT-=.033;x.strokeStyle='#b6d24a';x.lineWidth=3;x.globalAlpha=Math.min(1,r.hitT*4);x.beginPath();x.roundRect(cx-cw/2+3,cy-14,cw-6,28,10);x.stroke();x.globalAlpha=1}};
    const fp=f=>{const a=f.a||(f.a=f.at||(CH[f.f]?[CH[f.f][0],CH[f.f][1]]:[OX-40,OY+CS*4])),b=f.v===0?[OX+(f.k+.5)*CS,OY+(f.r+.5)*CS]:f.b||[CH[f.v][0]+CH[f.v][2]/2-16,CH[f.v][1]],u=f.u,e=u*(2-u)*.35+u*.65,h=Math.min(CS*3,30+Math.hypot(b[0]-a[0],b[1]-a[1])*.32),big=f.v===0||f.b?1:.62,s0=f.f===0?1:.55;return[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e-h*4*u*(1-u),s0+(big-s0)*u+(f.v===0?.95:.35)*4*u*(1-u)*(big),b,u]};
    const rDraw=(Q,dt,R,pic)=>{for(const f of FL){if(f.w>0||f.v&&!CH[f.v]&&!f.b)continue;const[X,Y,s,b,u]=fp(f);if(f.v===0||f.b){Q.spr('soft',b[0],b[1]+R*.3,R*(1+2*u),R*(.5+1*u),0,0,.25+.45*u);f.tr=(f.tr||0)+dt;if(f.tr>.06&&u<1&&!Q.calm()){f.tr=0;Q.add({k:'puff',x:X,y:Y,vy:-10,s:R*.7,s1:R*1.5,d:.4,c:0x9ab83a,a:.4,lit:.7,r:Math.random()*6})}}
      Q.put(pic,X,Y,s,s,f.s*u*7,1,.35)}};
    const rOld=dt=>{for(const f of FL)if(!(f.w>0)&&(!f.v||CH[f.v]||f.b)){const[X,Y,s]=fp(f);fruit(K,X,Y,CS*.42*s)}};
    /* watching a friend: only the picture of the flight, the board itself comes with its numbers */
    const rWatch=dt=>{for(const f of FL)if(f.w>0)f.w-=dt;else f.u+=dt/.55;FL=FL.filter(f=>f.u<1)};
    if(VW&&CK){VW.on.rf=(ax,ay,bx,by,w)=>{FL.push({f:1,v:-1,u:0,w,s:1,at:VW.map(ax,ay),b:VW.map(bx,by)})}}
    const sw=(a,b)=>{const t0=g[a[0]][a[1]];g[a[0]][a[1]]=g[b[0]][b[1]];g[b[0]][b[1]]=t0};
    // is there a swap that makes 3 in a row? (the user wants one always to exist)
    const hint=()=>{for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)for(const [dr,dc] of [[0,1],[1,0]]){const r2=r+dr,c2=cc+dc;if(r2>=N||c2>=N||g[r][cc].k===K||g[r2][c2].k===K)continue;
     sw([r,cc],[r2,c2]);const ok=matches().size>0;sw([r,cc],[r2,c2]);if(ok)return[[r,cc],[r2,c2]]}return null};
    // fresh board: no ready-made rows, at least one move
    const fresh=()=>{do{g=[];for(let r=0;r<N;r++){g.push([]);for(let cc=0;cc<N;cc++){let k;do k=rk();while((cc>=2&&g[r][cc-1].k===k&&g[r][cc-2].k===k)||(r>=2&&g[r-1][cc].k===k&&g[r-2][cc].k===k));g[r].push({k,y:r-N-1-Math.random()*.5,pop:0})}}}while(!hint())};
    fresh();
    const cell=e=>{const q=toLocal(cv,e),cc=Math.floor((q.x-OX)/CS),r=Math.floor((q.y-OY)/CS);return r>=0&&r<N&&cc>=0&&cc<N?[r,cc]:null};
    const adj=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1;
    const trySwap=(a,b)=>{sel=null;busy=true;lastSwap=[a[0]*N+a[1],b[0]*N+b[1]];nuke=c.sun&&g[a[0]][a[1]].gold&&g[b[0]][b[1]].gold;sw(a,b);swap={a,b,u:0,back:!nuke&&matches().size===0};if(!swap.back){if(!CK)movesLeft--}else{window.SHB&&SHB();}/* only swaps that pop use a move (my pick) */SFX.click()};
    cv.onpointerdown=e=>{e.preventDefault();if(busy||ended||CK&&turnT<=0)return;const p=cell(e);if(!p){sel=null;return}if(bad(p)){sel=null;return}down={p,x:e.clientX,y:e.clientY};
     if(sel&&adj(sel,p)){trySwap(sel,p);down=null;return}sel=sel&&sel[0]===p[0]&&sel[1]===p[1]?null:p};
    cv.onpointermove=e=>{if(!down||busy||ended)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)<CS*.45)return;
     const p=down.p,q=Math.abs(dx)>Math.abs(dy)?[p[0],p[1]+(dx>0?1:-1)]:[p[0]+(dy>0?1:-1),p[1]];down=null;
     if(q[0]>=0&&q[0]<N&&q[1]>=0&&q[1]<N&&!bad(q))trySwap(p,q)};
    cv.onpointerup=cv.onpointercancel=()=>{down=null};
    // after a good swap: pop, drop, refill, repeat while new rows appear (chains score more)
    const JP=(b,I='#1d1230')=>({el:(x,y,rx,ry,f,w=0,s=I,r=0)=>{b.beginPath();b.ellipse(x,y,rx,ry,r,0,6.2832);if(f){b.fillStyle=f;b.fill()}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke()}},ph:(d,f,w=0,s=I)=>{const p=new Path2D(d);if(f){b.fillStyle=f;b.fill(p)}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke(p)}}});
    /* the greedy fruit (user 2026-12-26): now and then the middle fruit of a row swallows its neighbours, gets fat, burps and pops. It uses the .22 s in which the row disappears anyway, and the burp is drawn over the fruits that are already falling, so the game waits for nothing */
    let gu=null,guN=2+Math.floor(Math.random()*2),guL=-9;const GUE=.78;
    const guPick=(R,m,nk)=>{if(VW||c.tut||nk||gu||t-guL<5)return;const L=R.find(L=>L.length>=3&&L.every(id=>m.has(id)&&!g[Math.floor(id/N)][id%N].gold));if(!L||(--guN>0&&L.length<5))return;guN=2+Math.floor(Math.random()*3);guL=t;const at=L[L.length>>1],r=Math.floor(at/N),cc=at%N;gu={k:g[r][cc].k,x:OX+(cc+.5)*CS,y:OY+(r+.5)*CS,t:0,b:0,S:new Set(L.map(id=>g[Math.floor(id/N)][id%N])),n:L.length}};
    const guTick=dt=>{if(!gu)return;gu.t+=dt;if(gu.t>.36&&!gu.b){gu.b=1;window.SHM&&SHM('gulp',0,0.05,()=>gu&&[gu.x,gu.y,CS*4.6],SG);FY.ring(gu.x,gu.y,{r:CS*1.7,c:'#c8f59a',lw:5,d:.3})}if(gu.t>=GUE){FY.burst(gu.x,gu.y,{n:16,c:[COL[gu.k],'#fff',COL[gu.k]],sp:230,g:260});FY.ring(gu.x,gu.y,{r:CS*1.1,c:COL[gu.k],lw:6,d:.22});gu=null}};
    /* neighbours slide into the mouth: moved place and size, or null for a fruit that is not in it */
    const guIn=(o,px,py)=>{if(!gu||!gu.S.has(o))return null;const u=Math.min(1,gu.t/.2),e=u*u;return[px+(gu.x-px)*e,py+(gu.y-py)*e,1-e*.85]};
    /* face on a fruit of radius 10: 0 a wide open mouth, 1 full cheeks, 2 the burp */
    const guFace=(x,f)=>{const{el,ph}=JP(x);x.lineCap=x.lineJoin='round';for(const s of[-1,1]){el(s*3.300,-3.600,2.900,f===1?2.300:3.200,'#fff',.9);if(f===1)ph(`M${s*3.300-1.800} -3.600h3.600`,0,1.100);else el(s*3.300+(f?0:-s*.5),-3.200,1.300,1.400,'#1d1230')}
     if(f===0){el(0,3.700,5.600,4.600,'#5a0818',1);ph('M-4.300 1q4.300 1.400 8.600 0l-.500 1.500q-3.800 1.200-7.600 0z','#fff');ph('M-3 6.500q3-2.600 6 0q-1.500 1.700-3 1.700t-3-1.700z','#ff5f86')}
     else if(f===1){for(const s of[-1,1]){el(s*6.300,2.600,3.200,2.700,'#ffffff50',.9);el(s*6.300,3,1.700,1.200,'#ff5a7a90')}ph('M-2 3.600q2-1.600 4 0',0,1.100)}
     else{el(0,3.400,3.300,3.700,'#5a0818',1);ph('M-1.800 5.600q1.800-1.600 3.600 0q-.8 1.200-1.800 1.200t-1.800-1.200z','#ff5f86');for(const s of[-1,1])ph(`M${s*5.500} .800q${s*2.500}-1 ${s*3.500} 1`,0,.8)}};
    const guPose=()=>{const v=gu.t,f=v<.2?0:v<.36?1:2,z=v<.2?1+v*2.200:v<.36?1.440+(v-.2)*2.600:1.860+Math.sin(v*60)*.05-Math.max(0,v-.42)*.35,w=v<.2?.10*Math.sin(v*40):v<.36?.08*Math.sin(v*50):0;return[f,z*(1+w),z*(1-w)]};
    const clear=()=>{const R=runs(),m=new Set(R.flat());let golds=[],thN=0;const nk=nuke;
     if(nuke){/* two golden fruits swapped together (user): the whole board blows up */nuke=false;for(let i=0;i<N*N;i++)m.add(i);if(window.unlockAch)unlockAch('match3_sun_nuke');msg={s:'💥 פיצוץ ענק!',life:1.5};SFX.boom&&SFX.boom();SFX.boom&&setTimeout(()=>SFX.boom(),120);flashT=.5}
     if(c.sun&&m.size){/* golden fruit (user): 4+ in a row, or a row of 3+ crossing a column of 3+ (L/T, 5 fruits); placed on the swapped cell if it is in the group */
      const groups=R.filter(L=>L.length>=4).map(L=>({L,at:L[Math.floor(L.length/2)]}));
      const hz=R.filter(L=>L[1]-L[0]===1),vt=R.filter(L=>L[1]-L[0]===N);
      for(const h of hz)for(const v of vt){const x0=h.find(id=>v.includes(id));if(x0!=null)groups.push({L:[...new Set([...h,...v])],at:x0})}
      const used=new Set();
      for(const gr of groups){if(gr.L.some(id=>used.has(id)))continue;const id=(lastSwap||[]).find(q=>gr.L.includes(q))??gr.at,o=g[Math.floor(id/N)][id%N];if(o.gold)continue;thN+=gr.L.length>4?2:1;gr.L.forEach(i=>used.add(i));golds.push(id);m.delete(id)}
      const done=new Set(),q=[...m].filter(id=>g[Math.floor(id/N)][id%N].gold);
      while(q.length){const id=q.shift();if(done.has(id))continue;done.add(id);const before=new Set(m),k=power(id,m);golds.forEach(q=>m.delete(q));
       msg={s:'✨ '+POWER[k],life:1.2};SFX.boom&&SFX.boom();for(const j of m)if(!before.has(j)&&g[Math.floor(j/N)][j%N].gold&&!done.has(j))q.push(j)}
      for(const gd of golds){const o=g[Math.floor(gd/N)][gd%N];o.gold=true;o.shine=1;SFX.pluck(880,.4);FY.stars(OX+(gd%N+.5)*CS,OY+(Math.floor(gd/N)+.5)*CS,{n:10});FY.ring(OX+(gd%N+.5)*CS,OY+(Math.floor(gd/N)+.5)*CS,{r:CS,c:'#ffd23f'});if(!msg)msg={s:'פרי זהב!',life:1}}}
     lastSwap=null;
     if(!m.size){chain=0;if(!hint()){msg={s:'אין מהלכים · מערבבים!',life:1.3};const ks=g.flat().map(o=>o.k).filter(k=>k<K);
       do{ks.sort(()=>Math.random()-.5);let i=0;for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)if(g[r][cc].k<K)g[r][cc].k=ks[i++]}while(matches().size||!hint())}
      busy=false;return}
     if(CK){if(thN||nk)throwIt(0,thN,nk,golds[0]);for(const id of[...m,...golds])if(g[Math.floor(id/N)][id%N].k<K)for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){const r=Math.floor(id/N)+a,k=id%N+b;if(r>=0&&r<N&&k>=0&&k<N&&g[r][k].k===K)m.add(r*N+k)}}
     guPick(R,m,m.size>=N*N*.6);const guY=gu&&gu.t===0?CS*1.5:0;chain++;const pts=CK?[...m].filter(id=>g[Math.floor(id/N)][id%N].k<K).length:m.size;/* user: one point per fruit popped, no chain bonus */score+=pts;SFX.pop();if(chain>1)SFX.pluck(392+chain*90,.3);
     {let ax=0,ay=0;for(const id of m){ax+=id%N;ay+=Math.floor(id/N)}ax=OX+(ax/m.size+.5)*CS;ay=OY+(ay/m.size+.5)*CS;FY.text(ax,ay-guY,'+'+pts,{c:chain>1?'#7dff9a':'#fff',sz:Math.min(40,22+pts*2)});if(chain>1)FY.text(W/2,WD?OY+CS*N/2-CS:OY-70,`שרשרת ×${chain}!`,{c:'#ffd23f',sz:28});if(m.size>=N*N*.6){FY.boom(W/2,OY+CS*N/2,{r:CS*N*.7,sh:1})}else if(m.size>=5)FY.shake(.3)}
     let sx=0,sy=0;for(const id of m){const r=Math.floor(id/N),cc=id%N;g[r][cc].pop=.001;sx+=cc;sy+=r;FY.sparks(OX+(cc+.5)*CS,OY+(r+.5)*CS,{n:3,c:['#fff',COL[g[r][cc].k]],sp:200});
      for(let i=0;i<6;i++){const a=Math.random()*7;fx.push({x:OX+(cc+.5)*CS,y:OY+(r+.5)*CS,vx:Math.cos(a)*rnd(60,200),vy:Math.sin(a)*rnd(60,200)-60,col:COL[g[r][cc].k],life:.6})}}
     fx.push({txt:'+'+pts,x:OX+(sx/m.size+.5)*CS,y:OY+(sy/m.size+.5)*CS-guY,vx:0,vy:-50,life:1,col:'#ffd23f'});
     popT=.22};
    let popT=0,flashT=0,hudK='';
    const drop=()=>{for(let cc=0;cc<N;cc++){const col=[];for(let r=N-1;r>=0;r--)if(!g[r][cc].pop)col.push(g[r][cc]);let miss=N-col.length;
      for(let i=0;i<miss;i++)col.push({k:rk(),y:-1-i,pop:0});for(let i=0;i<N;i++)g[N-1-i][cc]=col[i]}};
    const settled=()=>g.every((row,r)=>row.every(o=>Math.abs(o.y-r)<.01));
    const COL=['#ffd23f','#ff3b3b','#ff9a1f','#8a4dd6','#6cc04a','#8a5a2b','#9aa83a'];
    const fruit=(k,cx,cy,R)=>{x.save();x.translate(cx,cy);if(k===K){rotPic(x,R);x.restore();return}x.lineWidth=Math.max(1.5,R*.09);x.strokeStyle='#1d2340';
     if(k===0){/* banana */x.rotate(-.5);x.scale(1.4,1.4);x.translate(-R*.1,R*.2);x.fillStyle='#ffd23f';x.beginPath();x.arc(0,-R*.55,R*1.15,.35*Math.PI,.75*Math.PI);x.arc(0,-R*1.05,R*1.25,.68*Math.PI,.42*Math.PI,true);x.closePath();x.fill();x.stroke();x.fillStyle='#5a3418';x.fillRect(R*.45,R*.15,R*.18,R*.22)}
     else if(k===1){/* apple */x.fillStyle='#ff3b3b';x.beginPath();x.arc(-R*.32,R*.05,R*.6,0,7);x.arc(R*.32,R*.05,R*.6,0,7);x.fill();x.beginPath();x.arc(-R*.32,R*.05,R*.6,Math.PI*.6,Math.PI*1.75);x.stroke();x.beginPath();x.arc(R*.32,R*.05,R*.6,-Math.PI*.75,Math.PI*.4);x.stroke();
      x.strokeStyle='#5a3418';x.beginPath();x.moveTo(0,-R*.45);x.lineTo(R*.08,-R*.8);x.stroke();x.fillStyle='#4cc96b';x.beginPath();x.ellipse(R*.3,-R*.7,R*.25,R*.12,-.4,0,7);x.fill();x.fillStyle='#fff8';x.beginPath();x.arc(-R*.38,-R*.15,R*.13,0,7);x.fill()}
     else if(k===2){/* orange */x.fillStyle='#ff9a1f';x.beginPath();x.arc(0,0,R*.78,0,7);x.fill();x.stroke();x.fillStyle='#e07a08';for(let i=0;i<7;i++){const a=i*.9;x.beginPath();x.arc(Math.cos(a)*R*.45,Math.sin(a)*R*.45,R*.05,0,7);x.fill()}x.fillStyle='#4cc96b';x.beginPath();x.ellipse(R*.15,-R*.75,R*.22,R*.1,-.3,0,7);x.fill()}
     else if(k===3){/* grapes */x.fillStyle='#8a4dd6';for(const [a,b] of [[-.4,-.35],[0,-.35],[.4,-.35],[-.2,0],[.2,0],[0,.35]]){x.beginPath();x.arc(a*R,b*R+R*.1,R*.27,0,7);x.fill();x.stroke()}x.strokeStyle='#5a3418';x.beginPath();x.moveTo(0,-R*.55);x.lineTo(R*.1,-R*.85);x.stroke();x.fillStyle='#4cc96b';x.beginPath();x.ellipse(-R*.2,-R*.7,R*.22,R*.1,.3,0,7);x.fill()}
     else if(k===4){/* kiwi slice */x.fillStyle='#8a6a3a';x.beginPath();x.arc(0,0,R*.8,0,7);x.fill();x.stroke();x.fillStyle='#8ed44a';x.beginPath();x.arc(0,0,R*.66,0,7);x.fill();x.fillStyle='#f4f8d8';x.beginPath();x.arc(0,0,R*.2,0,7);x.fill();x.fillStyle='#1d2340';for(let i=0;i<10;i++){const a=i*.628;x.beginPath();x.ellipse(Math.cos(a)*R*.36,Math.sin(a)*R*.36,R*.05,R*.09,a,0,7);x.fill()}}
     else{/* coconut */x.fillStyle='#8a5a2b';x.beginPath();x.arc(0,0,R*.78,0,7);x.fill();x.stroke();x.fillStyle='#5a3418';for(const [a,b] of [[-.22,-.2],[.22,-.2],[0,.15]]){x.beginPath();x.arc(a*R,b*R,R*.1,0,7);x.fill()}x.strokeStyle='#5a341888';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.arc(0,0,R*(.5+i*.05),i,i+1);x.stroke()}}
     x.restore()};
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); the timer bar, score chips and texts stay on the 2D canvas ---------- */
    const SUN=!!c.sun;if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({still:1,A,cv,calm:()=>!!(window.STG&&!STG().fx),amb:SUN?[.52,.48,.46]:[.5,.5,.5]});
    const gb=(k,w,h,px,py,fn)=>SG.pic(k,w,h,px,py,SG.D*1.15,fn),GK=window.GFX&&GFX.P;let gE=0;
    const gBack=()=>{const z=Math.min(1.6,SG.D),cc=GFX.cvs(W*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(27);b.scale(z,z);const C=SUN?['#ff9a5c','#a8405c','#4a1c4c','#1c0c2c']:['#5a5ad0','#3a3494','#1e1c58','#0c0c30'];const g=b.createRadialGradient(W/2,H*.42,10,W/2,H*.46,W*.62);C.forEach((c2,i)=>g.addColorStop([0,.34,.74,1][i],c2));b.fillStyle=g;b.fillRect(0,0,W,H);
     for(let i=0;i<70;i++){b.fillStyle=`rgba(255,245,220,${.1+q()*.4})`;b.beginPath();b.arc(q()*W,q()*H*.6,.5+q()*1.1,0,7);b.fill()}
     const T=SUN?['#4a1c34','#6e2c40','#944450']:['#1c2458','#2c3878','#445498'],L=SUN?[['#5a2040','#7e3048','#a84c54'],['#3c1430','#5c2440','#7e3a4a']]:[['#1c3a6a','#28548a','#3c78a8'],['#122650','#1c3c70','#2c5c90']];
     b.globalAlpha=.6;for(let i=0;i<7;i++)GK.trunk(b,W*(i+.5)/7+q()*30-15,-10,H+10,18+q()*20,T,q);b.globalAlpha=.9;for(let i=0;i<14;i++)GK.crown(b,W*i/13,H*.0+q()*14,40+q()*30,L[0],q);b.globalAlpha=1;for(let i=0;i<7;i++)GK.vine(b,W*(i+.4)/7+q()*30,-4,H*(.12+q()*.22),SUN?['#4a1c34','#8a3c48','#b85c54']:['#142c58','#2c6890','#48a0a8'],q);
     /* a fruit stand at the foot of each side */
     for(const s of[0,1]){const w=OX-52,x=s?OX+CS*N+42:10,y=H*.90;if(w<90)continue;GK.crown(b,x+w*.2,H*.89,30,L[1],q);GK.crown(b,x+w*.8,H*.90,33,L[1],q);
      b.fillStyle='#0005';b.beginPath();b.ellipse(x+w/2,H-4,w*.55,9,0,0,7);b.fill();
      for(let r=2;r>=0;r--)for(let i=0;i<7-r;i++){b.save();b.translate(x+w*.5+(i-(6-r)/2)*w*.125,y-r*13+4);b.rotate((q()-.5)*.6);gFruit(b,(i*2+r+s)%6,11.5);b.restore()}
      b.fillStyle=GK.gr(b,0,y+2,0,H-6,'#c98a4e','#8a5228','#5a3016');b.beginPath();b.roundRect(x,y+4,w,H-y-8,5);b.fill();b.strokeStyle='#2c1408';b.lineWidth=1.6;b.stroke();for(let i=1;i<3;i++){b.fillStyle='#2c140888';b.fillRect(x+3,y+4+(H-y-8)*i/3,w-6,1.8);b.fillStyle='#ffd8a033';b.fillRect(x+3,y+6+(H-y-8)*i/3,w-6,1.2)}for(const u of[.06,.94]){b.fillStyle='#e0a868';b.fillRect(x+w*u-5,y+2,10,H-y-6);b.strokeRect(x+w*u-5,y+2,10,H-y-6)}
      /* a hanging lantern */const lx=x+w*(s?.82:.18);b.strokeStyle='#1a1030';b.lineWidth=2;b.beginPath();b.moveTo(lx,0);b.lineTo(lx,H*.2);b.stroke();b.fillStyle='#3a2410';b.beginPath();b.roundRect(lx-9,H*.2,18,5,2);b.roundRect(lx-9,H*.2+25,18,5,2);b.fill();b.fillStyle=GK.rg(b,lx,H*.2+15,13,'#fff6c0','#ffc040','#d07a10');b.beginPath();b.roundRect(lx-8,H*.2+5,16,20,5);b.fill()}
     b.fillStyle='#00000026';b.fillRect(0,0,W,H);return cc};
    const gBoard=()=>{const s=CS*N,m=26,z=Math.min(2.4,SG.D*1.05),cc=GFX.cvs((s+m*2)*z,(s+m*2)*z),b=cc.getContext('2d'),q=GFX.seeded(6);b.scale(z,z);b.translate(m,m);
     b.save();b.shadowColor='#000b';b.shadowBlur=18*z;b.shadowOffsetY=6*z;b.fillStyle='#2a1408';b.beginPath();b.roundRect(-14,-14,s+28,s+28,20);b.fill();b.restore();b.fillStyle=SUN?GK.gr(b,0,-14,0,s+14,'#ffdf8a','#d88a2c','#8a4a14'):GK.gr(b,0,-14,0,s+14,'#d99a58','#a8683a','#7a4422');b.beginPath();b.roundRect(-14,-14,s+28,s+28,20);b.fill();b.save();b.clip();for(let i=0;i<60;i++){b.strokeStyle=q()<.5?'#5a301833':'#ffd8a026';b.lineWidth=1+q()*1.4;const Y=-14+q()*(s+28),X=-14+q()*s;b.beginPath();b.moveTo(X,Y);b.lineTo(X+30+q()*60,Y+q()*3);b.stroke()}b.restore();b.strokeStyle='#2c1408';b.lineWidth=2;b.beginPath();b.roundRect(-14,-14,s+28,s+28,20);b.stroke();
     b.fillStyle='#120c30';b.beginPath();b.roundRect(-6,-6,s+12,s+12,13);b.fill();b.save();b.clip();b.fillStyle=GK.gr(b,0,0,0,s,SUN?'#4a2050':'#2c2470',SUN?'#2c1238':'#181448');b.fillRect(-6,-6,s+12,s+12);
     for(let r=0;r<N;r++)for(let k=0;k<N;k++){const X=k*CS,Y=r*CS;b.fillStyle='#00000040';b.beginPath();b.roundRect(X+1.4,Y+1.4,CS-2.8,CS-2.8,CS*.2);b.fill();b.fillStyle=(r+k)%2?(SUN?'#6a3468':'#3c3490'):(SUN?'#7c4274':'#4a42a8');b.beginPath();b.roundRect(X+1.4,Y+2.6,CS-2.8,CS-4,CS*.2);b.fill();b.fillStyle='#ffffff12';b.beginPath();b.roundRect(X+3,Y+4,CS-6,CS*.3,CS*.14);b.fill()}b.restore();return cc};
    /* the six fruits, R = radius; k as in the game: banana, apple, orange, grapes, kiwi, coconut */
    const gFruit=(b,k,R)=>{b.save();if(k===K){rotPic(b,R);b.restore();return}b.lineJoin=b.lineCap='round';const O='#2a1430',lw=R*.085,leaf=(x,y,l,a)=>{b.save();b.translate(x,y);b.rotate(a);b.fillStyle=GK.gr(b,0,-l*.3,l,l*.3,'#a4ee6a','#2f9a3a');b.beginPath();b.moveTo(0,0);b.quadraticCurveTo(l*.5,-l*.5,l,0);b.quadraticCurveTo(l*.5,l*.42,0,0);b.fill();b.strokeStyle='#1a5a24';b.lineWidth=lw*.6;b.stroke();b.restore()},shine=(x,y,w,h,a)=>{b.fillStyle='#ffffffc8';b.beginPath();b.ellipse(x,y,w,h,a,0,7);b.fill()};b.lineWidth=lw;b.strokeStyle=O;
     if(k===0){b.rotate(-.28);const p=()=>{b.beginPath();b.moveTo(-R*.98,-R*.20);b.quadraticCurveTo(-R*.62,R*.98,R*.42,R*.60);b.quadraticCurveTo(R*.90,R*.36,R*1.0,-R*.42);b.quadraticCurveTo(R*.84,-R*.62,R*.76,-R*.46);b.quadraticCurveTo(R*.52,R*.10,-R*.04,R*.08);b.quadraticCurveTo(-R*.52,R*.02,-R*.76,-R*.36);b.quadraticCurveTo(-R*.92,-R*.44,-R*.98,-R*.20);b.closePath()};b.fillStyle=GK.gr(b,0,-R*.4,0,R*.85,'#fff08a','#ffd23f','#d8900e');p();b.fill();b.save();b.clip();b.strokeStyle='#c27c0a88';b.lineWidth=R*.07;b.beginPath();b.moveTo(-R*.9,-R*.18);b.quadraticCurveTo(-R*.4,R*.60,R*.3,R*.38);b.quadraticCurveTo(R*.78,R*.16,R*.9,-R*.4);b.stroke();b.strokeStyle='#fffbd0cc';b.lineWidth=R*.10;b.beginPath();b.moveTo(-R*.66,-R*.02);b.quadraticCurveTo(-R*.3,R*.34,R*.16,R*.26);b.stroke();b.restore();b.fillStyle='#5a3418';b.beginPath();b.moveTo(R*.76,-R*.44);b.lineTo(R*.80,-R*.74);b.lineTo(R*.98,-R*.72);b.lineTo(R*1.0,-R*.40);b.fill();b.beginPath();b.arc(-R*.92,-R*.28,R*.11,0,7);b.fill();b.strokeStyle=O;b.lineWidth=lw;p();b.stroke()}
     else if(k===1){const p=()=>{b.beginPath();b.moveTo(0,-R*.46);b.bezierCurveTo(R*.5,-R*.9,R*1.02,-R*.42,R*.84,R*.22);b.bezierCurveTo(R*.68,R*.92,R*.28,R*.98,0,R*.80);b.bezierCurveTo(-R*.28,R*.98,-R*.68,R*.92,-R*.84,R*.22);b.bezierCurveTo(-R*1.02,-R*.42,-R*.5,-R*.9,0,-R*.46)};b.fillStyle=GK.rg(b,0,R*.06,R,'#ff9a88','#f0323a','#9a0c20');p();b.fill();b.stroke();b.strokeStyle='#5a3418';b.lineWidth=R*.13;b.beginPath();b.moveTo(0,-R*.44);b.quadraticCurveTo(0,-R*.7,R*.12,-R*.92);b.stroke();leaf(R*.08,-R*.68,R*.62,-.28);shine(-R*.42,-R*.18,R*.13,R*.24,.5)}
     else if(k===2){b.fillStyle=GK.rg(b,0,0,R*.86,'#ffd27a','#ff961a','#c4560a');b.beginPath();b.arc(0,0,R*.84,0,7);b.fill();b.stroke();const q=GFX.seeded(5);for(let i=0;i<22;i++){const a=q()*7,d=Math.sqrt(q())*R*.72;b.fillStyle='#b8500a55';b.beginPath();b.arc(Math.cos(a)*d,Math.sin(a)*d,R*.035,0,7);b.fill()}b.fillStyle='#3a7a24';b.beginPath();b.arc(0,-R*.72,R*.10,0,7);b.fill();leaf(R*.02,-R*.74,R*.6,-.2);shine(-R*.36,-R*.36,R*.14,R*.22,.7)}
     else if(k===3){b.strokeStyle='#5a3418';b.lineWidth=R*.12;b.beginPath();b.moveTo(0,-R*.5);b.lineTo(R*.1,-R*.94);b.stroke();for(const[u,v]of[[-.46,-.32],[.46,-.32],[0,-.40],[-.24,.06],[.24,.06],[0,.46]]){const X=u*R,Y=v*R+R*.12;b.fillStyle=GK.rg(b,X,Y,R*.33,'#d8a4ff','#8a44d8','#48148a');b.beginPath();b.arc(X,Y,R*.32,0,7);b.fill();b.strokeStyle=O;b.lineWidth=lw*.8;b.stroke();shine(X-R*.1,Y-R*.12,R*.06,R*.09,.6)}leaf(0,-R*.64,R*.66,.12+Math.PI);leaf(R*.04,-R*.66,R*.5,-.2)}
     else if(k===4){b.fillStyle=GK.rg(b,0,0,R*.9,'#c08a4a','#8a5c2c','#54340f');b.beginPath();b.arc(0,0,R*.86,0,7);b.fill();b.stroke();b.fillStyle=GK.rg(b,R*.25,R*.25,R*.95,'#c8f07a','#8ad63c','#5aa81c');b.beginPath();b.arc(0,0,R*.71,0,7);b.fill();b.strokeStyle='#d8f8a066';b.lineWidth=R*.05;for(let i=0;i<14;i++){const a=i*.4488;b.beginPath();b.moveTo(Math.cos(a)*R*.24,Math.sin(a)*R*.24);b.lineTo(Math.cos(a)*R*.64,Math.sin(a)*R*.64);b.stroke()}b.fillStyle='#f8fce0';b.beginPath();b.ellipse(0,0,R*.24,R*.21,0,0,7);b.fill();b.fillStyle='#1c1428';for(let i=0;i<12;i++){const a=i*.5236+.2;b.beginPath();b.ellipse(Math.cos(a)*R*.40,Math.sin(a)*R*.40,R*.085,R*.045,a,0,7);b.fill()}shine(-R*.4,-R*.42,R*.09,R*.18,.8)}
     else{b.fillStyle=GK.rg(b,0,0,R*.9,'#c48a54','#80502a','#3c1f0c');b.beginPath();b.arc(0,0,R*.84,0,7);b.fill();b.stroke();b.save();b.clip();const q=GFX.seeded(12);b.lineWidth=R*.04;for(let i=0;i<34;i++){b.strokeStyle=q()<.5?'#e0b07a66':'#2c140888';const a=q()*7,d=q()*R*.8,X=Math.cos(a)*d,Y=Math.sin(a)*d;b.beginPath();b.moveTo(X,Y);b.lineTo(X+R*.2*(q()-.2),Y+R*.22);b.stroke()}b.restore();b.fillStyle='#24100a';for(const[u,v]of[[-.24,-.24],[.24,-.24],[0,.14]]){b.beginPath();b.ellipse(u*R,v*R,R*.12,R*.14,0,0,7);b.fill()}shine(-R*.46,-R*.40,R*.09,R*.16,.7)}
     b.restore()};
    /* ---------- the new look (H4N = its pictures, ordered by h4-pics.js). Only the drawing changes; without the pictures the old drawing stays ---------- */
    const NW=window.H4N&&SG?H4N('match3',SUN):null,nOn=()=>!!(NW&&NW.ok);
    /* the market, with a dark plate behind every score and the sign of the moves, all in one picture */
    const nBack=()=>{const z=Math.min(1.6,SG.D),c=GFX.cvs(W*z,H*z),b=c.getContext('2d'),k=Math.max(H/900,W/2160),s=CS*N;b.imageSmoothingQuality='high';b.scale(z,z);b.drawImage(NW.im.bg,(W-2160*k)/2,(H-900*k)/2,2160*k,900*k);if(GFX.eX)GFX.eX.f(b,NW.im.bg,(W-2160*k)/2,(H-900*k)/2,2160*k,900*k,H);
     if(WD){const w=Math.min(OX*.88,CS*4.15),h=w*.365;b.drawImage(NW.im.sign,OX+s+OX/2-w/2,OY+s/2-CS*.13-h/2,w,h);if(!VW){const cw=Math.min(140,OX-24),cx=Math.max(cw/2+4,(OX-34)/2);for(let i=0;i<4;i++){const cy=OY+s/2+(i-1.5)*40;b.fillStyle=SUN?'rgba(26,12,58,.74)':'rgba(10,42,82,.72)';b.beginPath();b.roundRect(cx-cw/2+1,cy-16,cw-2,32,11);b.fill()}}}
     else if(!VW){b.fillStyle='rgba(12,20,60,.6)';b.fillRect(0,OY-88,W,82)}return c};
    /* the board once: a tray of blue wells in a bamboo frame under a striped awning */
    const nBoard=()=>{const s=CS*N,m=s*.235,z=Math.min(2.4,SG.D*1.05),cc=GFX.cvs((s+m*2)*z,(s+m*2)*z),b=cc.getContext('2d');b.imageSmoothingQuality='high';b.scale(z,z);b.translate(m,m);
     b.save();b.shadowColor='rgba(8,10,50,.6)';b.shadowBlur=16*z;b.shadowOffsetY=6*z;b.fillStyle=SUN?'#2a1450':'#0f3a63';b.beginPath();b.roundRect(-s*.03,-s*.03,s*1.06,s*1.06,s*.03);b.fill();b.restore();
     for(let r=0;r<N;r++)for(let k=0;k<N;k++){const X=k*CS,Y=r*CS,q=CS*.24,o=(r+k)&1,w=CS-2.4;b.fillStyle=SUN?'#190a36':'#0a2947';b.beginPath();b.roundRect(X+1.2,Y+1,w,w,q);b.fill();b.fillStyle=SUN?(o?'#7a4bb4':'#8a58c4'):(o?'#3f8fc4':'#4b9dd0');b.beginPath();b.roundRect(X+1.2,Y+2.6,w,w-1,q);b.fill();const g=b.createLinearGradient(0,Y,0,Y+CS);if(SUN){g.addColorStop(0,o?'#3d2170':'#46287e');g.addColorStop(1,o?'#5a3496':'#653ca4')}else{g.addColorStop(0,o?'#175482':'#1c5f90');g.addColorStop(1,o?'#2a78aa':'#3084b6')}b.fillStyle=g;b.beginPath();b.roundRect(X+1.2,Y+2,w,w-1.8,q);b.fill()}
     const f=s*1.2346;b.save();if(!WD){b.beginPath();b.rect(-m,-s*.075,s+m*2,s+m*2);b.clip()}b.drawImage(NW.im.frame,s/2-f/2,s/2-f/2*7/6,f,f*13/12);b.restore();return cc};
    const nFruit=(b,k,R)=>{b.imageSmoothingQuality='high';if(k===K&&NW.im.fruit.naturalWidth<1232){rotPic(b,R);return}b.drawImage(NW.im.fruit,k*176,0,176,176,-R*1.19,-R*1.19,R*2.38,R*2.38)};
    const gDraw=()=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),s=CS*N;Q.ui();Q.scene('bk',[W,H,CS,nOn()].join(),nOn()?nBack:gBack,0,0,W,H,nOn()?0:.8);
     if(window.LIFE&&nOn())LIFE('match3',Q,{W,H,SUN,score,chain},dt);
     if(!nOn())for(const k of[0,1]){const w=OX-52;if(w<90)continue;const X=(k?OX+s+42:10)+w*(k?.82:.18);Q.spr('glow',X,H*.2+15,190,190,0,0xffb040,.42+.06*Math.sin(TT*3+k*2),1)}if(!nOn())Q.spr('glow',W/2,H/2,s*1.8,s*1.8,0,SUN?0xff9a5a:0x8a8aff,.30,1);
     if(!nOn())for(let i=0;i<3;i++)Q.spr('ray',W*(.1+.4*i)+Math.sin(TT*.14+i)*12,H*.4,W*.12,H*1.2,.4,SUN?0xffc080:0xb8b8ff,.10+.03*Math.sin(TT*.5+i*2),1);
     {const m=nOn()?s*.235:26;Q.picture(Q.big('bd',CS+'|'+nOn(),nOn()?nBoard:gBoard),OX-m,OY-m,s+m*2,s+m*2,nOn()?0:.6)}
     const R=CS*.44,pics=(CK?[0,1,2,3,4,5,6]:[0,1,2,3,4,5]).map(k=>gb((nOn()?'nf':'f')+k,R*2.5,R*2.5,R*1.25,R*1.25,b=>(nOn()?nFruit:gFruit)(b,k,R))),GC=GFX;
     const L=[];for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){const o=g[r][cc];if(o.k===K&&!o.pop)Q.spr('px',OX+(cc+.5)*CS,OY+(o.y+.5)*CS,CS-5,CS-5,0,0xa8c83a,.30);let px=OX+(cc+.5)*CS,py=OY+(o.y+.5)*CS,up=0;
      if(swap){const u=Math.min(1,swap.u),e=u*u*(3-2*u),mine=(p,q)=>p[0]===r&&p[1]===cc;let from=null;if(!swap.undone){if(mine(swap.b))from=swap.a;else if(mine(swap.a))from=swap.b}else{if(mine(swap.a))from=swap.b;else if(mine(swap.b))from=swap.a}if(from){const fx0=OX+(from[1]+.5)*CS,fy0=OY+(from[0]+.5)*CS;px=fx0+(px-fx0)*e;py=fy0+(py-fy0)*e;up=mine(swap.a)?.12*Math.sin(u*3.14):0}}
      if(py<OY-CS*.45)continue;let sc=1+up,a=1;if(o.pop){const u=Math.min(1,o.pop/.22);sc=(1+.35*Math.sin(u*2.4))*(1-u*u);a=1}const me=sel&&sel[0]===r&&sel[1]===cc;
      /* landing squash */if(o.y<r)o.gf=1;else if(o.gf){o.gf=0;o.gl=.22}let sq=0;if(o.gl>0){o.gl-=dt;sq=Math.sin(o.gl/.22*3.14)*.13}
      if(me){sc=1.14+Math.sin(TT*10)*.05;Q.spr('px',OX+(cc+.5)*CS,OY+(r+.5)*CS,CS-4,CS-4,0,0xffd23f,.38);Q.spr('glow',px,py,CS*2.2,CS*2.2,0,0xffe27a,.8,1)}
      const al=Math.max(0,Math.min(1,(py-(OY-CS*.45))/(CS*.45)));const gi=guIn(o,px,py);if(gi){if(Math.abs(px-gu.x)+Math.abs(py-gu.y)<2)continue;[px,py,sc]=gi}if(sc>.02)L.push([o,px,py,sc,sq,me,al])}
     for(const[o,px,py,sc,sq,me,al]of L)Q.spr('soft',px,py+R*.72,R*1.9*sc,R*.7*sc,0,0,.42*al);
     for(const[o,px,py,sc,sq,me,al]of L){if(o.gold){const pu=.5+.5*Math.sin(TT*4+px);Q.spr('glow',px,py,CS*2*sc,CS*2*sc,0,0xffc020,.75+.25*pu,1);Q.spr('disc',px,py,CS*.98*sc,CS*.98*sc,0,0xffd23f,.92);Q.spr('ring',px,py,CS*1.06*sc,CS*1.06*sc,0,0xfff6c0,1)}
      let tilt=me?Math.sin(TT*9)*.12:0;if(o.k===K){tilt=Math.sin(TT*3+px)*.05;if(o.wb>0){o.wb-=dt;tilt+=Math.sin(o.wb*42)*.5*o.wb}}Q.put(pics[o.k],px,py+R*sq*.7,sc*(1+sq),sc*(1-sq),tilt,al,.35);if(o.pop&&!(gu&&gu.S.has(o)))Q.put(pics[o.k],px,py,sc,sc,0,Math.min(1,o.pop*9),.35,0,0xffffff,1);
      if(o.gold)for(let i=0;i<3;i++){const a=TT*2.2+i*2.094;Q.spr('star',px+Math.cos(a)*CS*.46*sc,py+Math.sin(a)*CS*.46*sc,11,11,TT*4,0xffffff,1,1)}}
     if(CK)rDraw(Q,dt,R,pics[K]);
     for(const f of fx)if(!f.txt&&!f.gs){f.gs=1;if(!CLF||Math.random()<.4)Q.add({k:Math.random()<.5?'disc':'glow',x:f.x,y:f.y,vx:f.vx*1.25,vy:f.vy*1.2,g:520,s:Q.rn(5,11),s1:2,d:Q.rn(.4,.7),c:GFX.hex(f.col),a:1})}
     if(gu){const[f,zx,zy]=guPose();Q.spr('soft',gu.x,gu.y+R*.8*zy,R*2.2*zx,R*.9,0,0,.5);Q.put(gb((nOn()?'nguB':'guB')+gu.k,R*5,R*5,R*2.5,R*2.5,b=>(nOn()?nFruit:gFruit)(b,gu.k,R*2)),gu.x,gu.y,zx/2,zy/2,0,1,.35);Q.put(gb('guF'+f,R*5,R*5,R*2.5,R*2.5,b=>{b.scale(R*.2,R*.2);guFace(b,f)}),gu.x,gu.y,zx/2,zy/2,0,1,.35)}
     if(popT>0&&!gE){gE=1;for(let r=0;r<N;r++)for(let k=0;k<N;k++){const o=g[r][k];if(o.pop&&!(gu&&gu.S.has(o))){const X=OX+(k+.5)*CS,Y=OY+(r+.5)*CS,cl=GFX.hex(COL[o.k]);Q.ring(X,Y,CS*.9,cl,.32);Q.flash(X,Y,CS*2.4,cl,.5,.26);if(o.gold){Q.flash(X,Y,CS*7,0xffd060,.9,.4);Q.ring(X,Y,CS*3.4,0xffe27a,.5)}}}}else if(popT<=0)gE=0;
     if(flashT>0){Q.spr('glow',W/2,OY+s/2,s*3,s*3,0,0xffd070,flashT*1.4,1)}
     if(!CLF&&Math.random()<dt*2)Q.add({k:'glow',l:0,x:Math.random()*W,y:H*Q.rn(.3,1),vx:Q.rn(-10,10),vy:Q.rn(-20,-6),s:8,s1:5,d:4,c:SUN?0xffd080:0xc8ffb0,a:.8,add:1,fade:1});
     Q.parts(0);Q.parts();Q.texts()});
    /* watching: every fruit has a number, so one that falls is followed from its old row to the new one */
    let vid=0;const vR=Math.round;
    if(c.share)c.share(()=>{let mv=0,y=[],G=[],p=[];g.forEach((row,r)=>row.forEach((o,k)=>{G.push((o.id||(o.id=++vid))*20+o.k+(o.gold?10:0));y.push(vR(o.y*50)/50);if(Math.abs(o.y-r)>.01)mv=1;if(o.pop)p.push(r*N+k)}));return{t:vR(t*100)/100,g:G,y:mv?y:0,p,w:swap?[...swap.a,...swap.b,swap.back?1:0,swap.undone?1:0]:0,s:sel?[...sel]:0,m:movesLeft,u:vR(turnT*10)/10,c:score,n:msg?msg.s:0,f:flashT>0?1:0,e:ended?1:0}},()=>({OX,OY,CS}));
    let vg=null,vb=null,vm=null,vT=new Map(),vw='';const vA=dt=>{const{a,b,u}=VW.step();t=a.t+(b.t-a.t)*u;
     if(a.g!==vg){vg=a.g;const T=new Map();g=[];for(let r=0;r<N;r++){g.push([]);for(let k=0;k<N;k++){const v=vg[r*N+k],id=Math.floor(v/20),o=vT.get(id)||{id,pop:0,y:r};o.k=v%10;o.gold=v%20>=10;T.set(id,o);g[r].push(o)}}vT=T}
     if(b.g!==vb){vb=b.g;vm=new Map();vb.forEach((v,i)=>vm.set(Math.floor(v/20),i))}
     const P=new Set(a.p);let any=0;for(let r=0;r<N;r++)for(let k=0;k<N;k++){const o=g[r][k],i=r*N+k,y0=a.y?a.y[i]:r,j=vm.get(o.id);let y1=y0;if(j!=null&&(a.y||b.y))y1=b.y?b.y[j]:Math.floor(j/N);o.y=y1>y0?y0+(y1-y0)*u:y0;
      if(P.has(i)){any=1;if(!o.pop){o.pop=.001;for(let n=0;n<6;n++){const q=Math.random()*7;fx.push({x:OX+(k+.5)*CS,y:OY+(r+.5)*CS,vx:Math.cos(q)*rnd(60,200),vy:Math.sin(q)*rnd(60,200)-60,col:COL[o.k],life:.6})}}else o.pop+=dt}else o.pop=0}
     popT=any?.1:0;const s=String(a.w);if(s!==vw){vw=s;swap=a.w?{a:[a.w[0],a.w[1]],b:[a.w[2],a.w[3]],back:!!a.w[4],undone:!!a.w[5],u:0}:null}else if(swap)swap.u=Math.min(1,swap.u+dt/.16);
     sel=a.s||null;movesLeft=a.m;turnT=a.u+(b.u<a.u?(b.u-a.u)*u:0);score=a.c;msg=a.n?{s:a.n,life:1}:null;if(a.f&&flashT<=0&&!vA.f)flashT=.5;vA.f=a.f;ended=!!a.e};
    if(VW)VW.map=(x,y)=>[(x-VW.init.OX)/VW.init.CS*CS+OX,(y-VW.init.OY)/VW.init.CS*CS+OY];
    const frame=now=>{if(!c.alive()){if(SG)SG.free();window.H4X&&H4X(NW);return}guTick(Math.min(.05,Math.max(0,(now-last)/1000)));const dt=Math.min(.04,(now-last)/1000);last=now;if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     if(VW){vA(dt);if(CK)rWatch(dt)}else{t+=dt;if(CK){if(!ended){tc=c.clk(dt);turnT=Math.max(0,TURN-tc);if(turnT<=0)sel=null;c.left(turnT)}}else if(!ended&&!busy&&movesLeft>0&&t>1){turnT-=dt;if(turnT<=0){movesLeft--;turnT=TURN;sel=null;msg={s:'נגמר הזמן! הזזה הלכה',life:1.2};SFX.screech&&SFX.screech(.3)}}
     /* user 2026-12-14: a swap with no match (undone) keeps the turn timer running on */if(!CK&&busy&&!(swap&&swap.back))turnT=TURN;if(CK)rivals();
     for(const r of RIV)for(const st of r.steps)if(!st.done&&t>=st.t){st.done=true;r.sc+=st.p;if(st.p)r.bump=1}
     if(ended&&!CK)for(const r of RIV){r.sc=r.steps.reduce((a,q)=>a+q.p,0)}
     if(!ended){if((CK?turnT<=0:movesLeft<=0)&&!busy){ended=true;sel=null;c.stop();if(CK){rivals();c.info('נגמר הזמן!')}else c.info(`נגמרו ההזזות! ${score} נקודות`);if(window.unlockAch){if(!c.sun&&score>=100)unlockAch('match3_100');if(c.sun&&score>=350)unlockAch('match3_sun_300')}SFX.monkey&&SFX.monkey();c.after(1400,()=>c.done({pts:score}))}
      else c.info(CK?'':`נקודות: ${score} · נשארו ${movesLeft} הזזות`)}
     // swap animation, and swap back when nothing matched
     if(swap){swap.u+=dt/.16;if(swap.u>=1){if(swap.back&&!swap.undone){sw(swap.a,swap.b);swap.undone=true;swap.u=0;SFX.click()}else{const bk=swap.back;swap=null;if(bk)busy=false;else clear()}}}
     else if(popT>0){popT-=dt;if(popT<=0){drop()}}
     // falling tiles
     let moving=false;for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){const o=g[r][cc];if(o.pop)o.pop+=dt;if(o.y<r){o.vy=(o.vy||0)+40*dt;o.y=Math.min(r,o.y+o.vy*dt);moving=true}else{o.y=r;o.vy=0}}
     if(busy&&!swap&&popT<=0&&!moving&&settled()&&!g.some(row=>row.some(o=>o.pop)))clear();
     if(CK)rTick(dt)}// draw
     x.setTransform(dpr,0,0,dpr,0,0);const OLD=!(SG&&SG.ok&&gDraw()),hq=CK&&!OLD&&!msg&&!RIV.some(r=>r.bump>0||r.hitT>0)?[W,H,Math.round(turnT/TURN*CS*N),turnT<TURN*.17&&Math.sin(t*20)>0,score,rOf(0),ended,Math.floor(last/500),...RIV.map(r=>r.sc+'.'+rOf(r.i)+'.'+(CH[r.i]?1:0))].join():'',HS=hq!==''&&hq===hudK;hudK=hq;if(!HS)x.clearRect(0,0,W,H);if(OLD){
     x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#2a1f5c';x.beginPath();x.roundRect(OX-8,OY-8,CS*N+16,CS*N+16,18);x.fill();x.restore();x.strokeStyle='#ffffff30';x.lineWidth=2;x.stroke();
     x.fillStyle='#ffffff14';x.beginPath();x.roundRect(OX-6,OY-6,CS*N+12,CS*N+12,16);x.fill();
     for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){x.fillStyle=(r+cc)%2?'#ffffff10':'#ffffff22';x.fillRect(OX+cc*CS,OY+r*CS,CS,CS)}}
     const PNL=WD&&!OLD&&SG&&SG.ok&&SG.pane;if(PNL&&HS)SG.paneKeep();if(!HS){const u=Math.max(0,turnT/TURN),bw=CS*N,by=OY-16,pn=(n,X,Y,w,h,f)=>{PNL?SG.pane(n,X,Y,w,h,f):f(x)};pn('bar',OX-32,OY-2,14,bw+4,x=>{x.fillStyle='#ffffff22';x.beginPath();(WD?x.roundRect(OX-30,OY,10,bw,5):x.roundRect(OX,by,bw,8,4));x.fill();if(!ended&&movesLeft>0){x.fillStyle=u<(CK?.17:.4)?(Math.sin(t*20)>0?'#ff3b3b':'#ff9a1f'):'#ffd23f';x.beginPath();(WD?x.roundRect(OX-30,OY+bw*(1-u),10,bw*u,5):x.roundRect(OX+bw*(1-u),by,bw*u,8,4));x.fill()}});
      pn('pts',OX+CS*N+4,OY+bw/2-CS*.5,OX-6,CS*.7,x=>{x.font=`900 ${Math.round(CS*.38)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillStyle='#fff';x.fillText(CK?`נקודות: ${score}`:`הזזות: ${movesLeft}/${MOVES}`,WD?OX+CS*N+OX/2:W/2,WD?OY+bw/2:by-10)});
      // score chips: me + the three rivals in their colours, best first
      const all=VW?[]:[{nm:PLAYERS[0].name,col:cols[0],sc:score,me:true,bump:0},...RIV.map(r=>({i:r.i,nm:PLAYERS[r.i].name,col:cols[r.i],sc:r.sc,bump:r.bump}))].sort((a,b)=>b.sc-a.sc);
      const cw=WD?Math.min(140,OX-24):Math.min(96,(W-16)/4),cy0=by-46;pn('chips',0,OY+CS*N/2-78,OX-33,156,x=>{x.textBaseline='middle';all.forEach((p,k)=>{const cx=WD?Math.max(cw/2+4,(OX-34)/2):W/2+(1.5-k)*cw,cy=WD?OY+CS*N/2+(k-1.5)*40:cy0;if(CK)CH[p.i||0]=[cx,cy,cw];x.fillStyle=p.me?'#ffffff33':'#ffffff18';x.beginPath();x.roundRect(cx-cw/2+3,cy-14,cw-6,28,10);x.fill();if(p.me){x.strokeStyle='#ffd23f';x.lineWidth=2;x.stroke()}
       if(false){const fl=.6+.4*Math.sin(performance.now()/70+(p.i||0));x.save();x.shadowColor='#ff6a00';x.shadowBlur=10+6*fl;x.strokeStyle=`rgba(255,${120+80*fl|0},0,.95)`;x.lineWidth=2.5;x.beginPath();x.arc(cx+cw/2-17,cy+1,12,0,7);x.stroke();x.restore()}{const h=nOn()&&window.H4H&&H4H(p.me?0:p.i);if(h){x.imageSmoothingQuality='high';x.drawImage(h,cx+cw/2-28,cy-14,28,28)}else mhead(x,cx+cw/2-17,cy+1,8.5,p.col,p.me?null:BEQ[p.i])}x.fillStyle='#fff';x.font=`700 ${Math.round(Math.min(14,cw/6.5))}px GalG,GalSans,sans-serif`;x.textAlign='right';x.fillText(p.nm,cx+cw/2-30,cy);
       x.textAlign='left';x.fillStyle=p.bump>0?'#7dff9a':'#ffd23f';x.font=`900 ${Math.round(Math.min(16,cw/5.5)*(1+p.bump*.3))}px GalG,GalSans,sans-serif`;x.fillText(p.sc,cx-cw/2+10,cy);if(CK)rChip(x,p.i||0,cx,cy,cw)});x.textBaseline='alphabetic'});
      for(const r of RIV)r.bump=Math.max(0,r.bump-dt*2.5)}
     if(OLD){x.save();x.beginPath();x.rect(OX-6,OY-6,CS*N+12,CS*N+12);x.clip();
     for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){const o=g[r][cc];let px=OX+(cc+.5)*CS,py=OY+(o.y+.5)*CS;
      if(swap){const u=Math.min(1,swap.u),e=u*u*(3-2*u),mine=(p,q)=>p[0]===r&&p[1]===cc;let from=null;
       if(!swap.undone){if(mine(swap.b))from=swap.a;else if(mine(swap.a))from=swap.b}else{if(mine(swap.a))from=swap.b;else if(mine(swap.b))from=swap.a}
       if(from){const fx0=OX+(from[1]+.5)*CS,fy0=OY+(from[0]+.5)*CS;px=fx0+(px-fx0)*e;py=fy0+(py-fy0)*e}}
      let sc=1;if(o.pop)sc=Math.max(0,1-o.pop/.22)*1.25;if(sel&&sel[0]===r&&sel[1]===cc){sc=1.12+Math.sin(t*10)*.05;x.fillStyle='#ffd23f55';x.beginPath();x.roundRect(OX+cc*CS+2,OY+r*CS+2,CS-4,CS-4,10);x.fill()}
      if(o.gold&&sc>0){const R0=CS*.48*sc,gl=x.createRadialGradient(px,py,R0*.2,px,py,R0*1.1);gl.addColorStop(0,'#fff6b0');gl.addColorStop(.6,'#ffd23f');gl.addColorStop(1,'#ffd23f00');x.fillStyle=gl;x.beginPath();x.arc(px,py,R0*1.1,0,7);x.fill();
       x.strokeStyle='#ffb300';x.lineWidth=2.5;x.beginPath();x.arc(px,py,R0*.95,0,7);x.stroke();x.fillStyle='#fff';for(let i=0;i<3;i++){const a=t*2+i*2.1;x.beginPath();x.arc(px+Math.cos(a)*R0*.85,py+Math.sin(a)*R0*.85,2,0,7);x.fill()}}
      if(sc>0&&py>OY-CS)fruit(o.k,px,py,CS*.42*sc)}if(CK)rOld(dt);if(gu){const[f,zx,zy]=guPose(),q=CS*.044;fruit(gu.k,gu.x,gu.y,CS*.42*zy);x.save();x.translate(gu.x,gu.y);x.scale(zx*q,zy*q);guFace(x,f);x.restore()}
     x.restore();if(flashT>0){flashT-=dt;x.fillStyle=`rgba(255,240,180,${flashT*1.4})`;x.fillRect(0,0,W,H)}}else if(flashT>0)flashT-=dt;
     for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;if(!f.txt)f.vy+=400*dt;f.life-=dt;x.globalAlpha=Math.max(0,Math.min(1,f.life*2));
      if(f.txt&&!OLD){}else if(f.txt){x.font=`900 ${Math.round(CS*.5)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#1d2340';x.strokeText(f.txt,f.x,f.y);x.fillStyle=f.col;x.fillText(f.txt,f.x,f.y)}
      else if(OLD){x.fillStyle=f.col;x.beginPath();x.arc(f.x,f.y,CS*.07,0,7);x.fill()}}x.globalAlpha=1;fx=fx.filter(f=>f.life>0);
     if(msg){msg.life-=dt;x.font=`900 ${Math.round(CS*.55)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='#1d2340';x.strokeText(msg.s,W/2,OY+CS*N/2);x.fillStyle='#ffd23f';x.fillText(msg.s,W/2,OY+CS*N/2);if(msg.life<=0)msg=null}
     requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
