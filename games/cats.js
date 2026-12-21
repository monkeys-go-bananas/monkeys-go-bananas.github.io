/* mini-game "cats": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {shuffle,gearSVG,CATS_FAST_SUN,CATS_FAST,FX,SFX}=__K;
window.__GP['cats']=function(c){
    const LIMIT=c.sun?120:60;/* user 2026-12-10: normal 1 minute, sun 2 minutes (were 120/180) */
    const N=c.sun?8:6,PAL=['#ffad5c','#6fa8ff','#7ad98b','#ffe066','#ff9ec4','#b9a6ff','#9ee6e0','#d8c3a5'];
    const solve=(reg,limit)=>{let cnt=0,sol=null;const col=Array(N).fill(false),used=Array(N).fill(false),p=[];
     const go=r=>{if(cnt>=limit)return;if(r===N){cnt++;sol=p.slice();return}
      for(let k=0;k<N;k++){if(col[k]||used[reg[r][k]]||(r&&Math.abs(p[r-1]-k)<2))continue;col[k]=used[reg[r][k]]=true;p.push(k);go(r+1);p.pop();col[k]=used[reg[r][k]]=false}};go(0);return{cnt,sol}};
    let reg,sol;
    for(let tries=0;tries<3000&&!sol;tries++){
     let perm=null;for(let k=0;k<200&&!perm;k++){const q=shuffle([...Array(N).keys()]);if(q.every((v,i)=>!i||Math.abs(v-q[i-1])>1))perm=q}
     if(!perm)continue;
     reg=Array.from({length:N},()=>Array(N).fill(-1));const front=[];perm.forEach((k,r)=>{reg[r][k]=r;front.push([r,k])});
     let left=N*N-N;
     while(left){const i=Math.floor(Math.random()*front.length),[r,k]=front[i];
      const nb=shuffle([[r+1,k],[r-1,k],[r,k+1],[r,k-1]]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&reg[a][b]<0);
      if(!nb.length){front.splice(i,1);continue}const[a,b]=nb[0];reg[a][b]=reg[r][k];front.push([a,b]);left--}
     const res=solve(reg,2);if(res.cnt===1)sol=res.sol}
    const pal=shuffle(PAL).slice(0,N);
    const CAT='<svg viewBox="0 0 40 40"><circle cx="7" cy="20" r="5" fill="#7a4a24"/><circle cx="7" cy="20" r="2.5" fill="#e8b98a"/><circle cx="33" cy="20" r="5" fill="#7a4a24"/><circle cx="33" cy="20" r="2.5" fill="#e8b98a"/><circle class="face" cx="20" cy="21" r="13" fill="#7a4a24"/><circle cx="20" cy="21" r="13" fill="url(#mkShade)"/><path d="M11 20q2-8 9-4q7-4 9 4q2 12-9 12q-11 0-9-12z" fill="url(#mkFace)"/><ellipse cx="16" cy="20" rx="2.6" ry="3" fill="#fff"/><ellipse cx="24" cy="20" rx="2.6" ry="3" fill="#fff"/><circle cx="16.4" cy="20.4" r="1.7" fill="#1d2340"/><circle cx="24.4" cy="20.4" r="1.7" fill="#1d2340"/><circle cx="17" cy="19.6" r=".6" fill="#fff"/><circle cx="25" cy="19.6" r=".6" fill="#fff"/><ellipse cx="13.5" cy="25" rx="2" ry="1.2" fill="#ff8a8a" opacity=".4"/><ellipse cx="26.5" cy="25" rx="2" ry="1.2" fill="#ff8a8a" opacity=".4"/><path d="M16 26q4 3 8 0" stroke="#1d2340" stroke-width="1.4" fill="none" stroke-linecap="round"/><g transform="translate(20 26) scale(.5)">'+gearSVG(false)+'</g></svg>';
    const X='<svg viewBox="0 0 40 40"><path d="M13 13l14 14M27 13L13 27" stroke="#1d2340" stroke-width="3.5" stroke-linecap="round" opacity=".55"/></svg>';
    const st=Array.from({length:N},()=>Array(N).fill(0)); // 0 empty, 1 X, 2 cat
    c.arena.style.containerType='size';
    c.arena.innerHTML=`<div class="cats" style="padding:76px 10px 8px"><div class="cg" style="width:min(100%,calc(100cqh - 84px),560px);grid-template-columns:repeat(${N},minmax(0,1fr));grid-template-rows:repeat(${N},minmax(0,1fr))">`+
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
     if(cats.length===N&&!bad.size&&!won){won=true;const t=c.stop();if(!usedX&&window.unlockAch)unlockAch(c.sun?'cats_sun_nox':'cats_nox');if(window.unlockAch&&t<(c.sun?CATS_FAST_SUN:CATS_FAST))unlockAch(c.sun?'cats_sun_fast':'cats_fast');cells.forEach((el,i)=>el.style.setProperty('--d',((i%N)+Math.floor(i/N))*45));c.arena.firstChild.classList.add('win');{const r=grid.getBoundingClientRect(),a=c.arena.getBoundingClientRect();FX.confetti(r.left-a.left+r.width/2,r.top-a.top+r.height/3,{n:40})}c.info('כל הקופים נמצאו!');c.after(900,()=>c.done({done:true,time:t,found:N,n:N}))}};
    const found=()=>st.reduce((n,row,r)=>n+row.filter((v,k)=>v===2&&sol[r]===k).length,0);
    const t0=performance.now();
    const tick=()=>{if(won)return;const left=Math.ceil(LIMIT-(performance.now()-t0)/1000);c.left(left);c.info(`נמצאו ${found()} מתוך ${N} · נשארו ${Math.max(0,left)} שנ׳`);
     if(left<=0){won=true;c.info(`הזמן נגמר · נמצאו ${found()} מתוך ${N}`);c.after(1200,()=>c.done({found:found(),n:N}))}else c.after(250,tick)};
    // drag (user): press on an empty cell and slide = X on every cell passed; press on an X and slide = clear the X on every cell passed
    let drag=null;const grid=c.arena.querySelector('.cg');grid.style.touchAction='none';
    grid.addEventListener('pointermove',e=>{if(!drag||won)return;if(e.pointerType==='mouse'&&!e.buttons){drag=null;return}
     const el=document.elementFromPoint(e.clientX,e.clientY),cc=el&&el.closest&&el.closest('.cc');if(!cc||!grid.contains(cc))return;const i=+cc.dataset.i;if(drag.seen.has(i))return;drag.seen.add(i);
     const r=Math.floor(i/N),k=i%N;if(drag.mode==='x'&&st[r][k]===0){st[r][k]=1;usedX=true;cc.innerHTML=X;SFX.click()}else if(drag.mode==='clear'&&st[r][k]===1){st[r][k]=0;cc.innerHTML='';SFX.click()}
     lastI=-1});
    const endDrag=()=>{drag=null};grid.addEventListener('pointerup',endDrag);grid.addEventListener('pointercancel',endDrag);
    cells.forEach(el=>el.onpointerdown=e=>{e.preventDefault();if(won)return;const i=+el.dataset.i,r=Math.floor(i/N),k=i%N,now=performance.now();
     try{el.releasePointerCapture(e.pointerId)}catch(_){}
     const was=st[r][k];
     if(i===lastI&&now-lastT<350)st[r][k]=2;else st[r][k]=st[r][k]===0?1:0;
     drag=st[r][k]===2||was===2?null:{mode:was===0?'x':'clear',seen:new Set([i])};
     lastI=i;lastT=now;if(st[r][k]===1)setTimeout(()=>{if(st[r][k]===1)usedX=true},380);/* an X that stays (not the first half of a double tap) */el.innerHTML=st[r][k]===2?CAT:st[r][k]===1?X:'';if(st[r][k]===2){if(sol[r]===k)SFX.monkey()}else SFX.click();
     if(st[r][k]===2){const q=el.getBoundingClientRect(),a=c.arena.getBoundingClientRect();if(sol[r]===k)FX.stars(q.left-a.left+q.width/2,q.top-a.top+q.height/2,{n:5,sp:90,s:4});else FX.shake(.6,c.arena.firstChild)}
     if(st[r][k]===2&&sol[r]!==k){won=true;el.classList.add('bad');st[r][k]=0;const f=found();
      c.info(`נפסלת: אין קוף במשבצת הזאת · נמצאו ${f} מתוך ${N}`);c.after(1600,()=>c.done({dq:true,found:f,n:N}));return}
     check()});
    if(c.tut)c.tut.ev('board',{cells,reg,N,sol});check();tick()};
})();
