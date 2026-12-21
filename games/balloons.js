/* mini-game "balloons": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {rnd,KIND,state,monkeySVG,SFX,FX,COLORS}=__K;
window.__GP['balloons']=function(c){let n=10,bomb=null,bombs=[],ended=false;const A=c.arena,SUN=!!c.sun;
    // sun version (user): balloon and bombs fly fast and bounce off the walls; 2 moving bombs for every balloon
    let ammo=10,score=0,cur=null,hud=null;/* wide (user 2026-12-21): 5 columns; the balloon and the bombs never share a column */let colB=-1,colU=[];const colX=()=>{const fr=colU.length>=5?[0,1,2,3,4]:[0,1,2,3,4].filter(q=>!colU.includes(q)),ci=fr[Math.floor(Math.random()*fr.length)];colU.push(ci);return Math.max(4,Math.min(A.clientWidth-80,(ci+.5)*A.clientWidth/5-38+rnd(-12,12)))};const movers=[];const mv=b=>{const a=rnd(0,Math.PI*2),sp=rnd(320,440);movers.push({b,x:parseFloat(b.style.left),y:parseFloat(b.style.top),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp})};
    if(SUN){let last=performance.now();const tick=now=>{if(!c.alive())return;const dt=Math.min(.034,(now-last)/1000);last=now;
     if(!ended){const w=A.clientWidth-76,h=A.clientHeight-112-118;for(let i=movers.length-1;i>=0;i--){const m=movers[i];if(!m.b.isConnected){movers.splice(i,1);continue}
      m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.x<0){m.x=0;m.vx=Math.abs(m.vx)}if(m.x>w){m.x=w;m.vx=-Math.abs(m.vx)}if(m.y<0){m.y=0;m.vy=Math.abs(m.vy)}if(m.y>h){m.y=h;m.vy=-Math.abs(m.vy)}
      m.b.style.left=m.x+'px';m.b.style.top=m.y+'px'}}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
    // sun ammo (user): as many shots as balloons, every tap is a shot (a miss too); bomb = minus one point
    const drawHud=()=>{if(!hud){hud=document.createElement('div');hud.style.cssText='position:absolute;left:6px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;z-index:6;pointer-events:none;background:#1d234099;border-radius:10px;padding:6px 5px'}
     A.appendChild(hud);hud.innerHTML=`<b style="color:#ffd23f;font:700 15px Fredoka,sans-serif">${ammo}</b>`+Array.from({length:10},(_,i)=>`<span style="display:block;width:10px;height:20px;border-radius:5px 5px 2px 2px;background:${i<ammo?'linear-gradient(90deg,#ffe58a,#e0a800)':'#ffffff2a'}"></span>`).join('');
     c.info(`יריות: ${ammo} · נקודות: ${score}`)};
    const sunEnd=()=>{if(ended)return;ended=true;bombs.forEach(q=>q.remove());if(cur)cur.remove();const t=c.stop();if(score>=10&&window.unlockAch){if(t<12)unlockAch('balloons_sun_12');if(t<8)unlockAch('balloons_sun_8')}c.info(`${ammo<=0?'נגמרו היריות!':'נגמר הזמן!'} ${score} נקודות`);c.after(1200,()=>c.done({sc:score,t}))};
    const shoot=()=>{ammo--;drawHud()};A.classList.add('scope');A.innerHTML='';
    /* user 2026-12-10: the player's own small monkey stands at the bottom with a rifle, aims at every tap and fires: muzzle flash, a bullet flies to the spot, the empty shell flies out (looks mine). It also does the victory dance there */
    const GB=118;const gun=document.createElement('div');gun.className='gunner';gun.innerHTML=(()=>{/* user 2026-12-10: seen from behind (back to us, facing the balloons). Now the real turned monkey (monkeySVG at 180 deg: back of the head, back of every item, cape over the body); its own arms hidden, the gunner's arms hold the rifle */
     const K=KIND[state.eq.kind],F=K?K.fur[1]:'#7a4a24',mk=monkeySVG(state.eq,{noArms:1},1,180).replace(/^<svg[^>]*>|<\/svg>$/g,'');
     return `<svg viewBox="-60 -95 120 172" aria-hidden="true"><g id="rn0">
      <g class="gunR" transform="translate(37 12)"><g class="gunA"><rect x="-2.6" y="-70" width="5.2" height="30" rx="1.5" fill="#23263a"/><rect x="-5" y="-44" width="10" height="40" rx="2.5" fill="#3a3f52" stroke="#1d2030" stroke-width="1.5"/><rect x="-6.5" y="-36" width="13" height="6" rx="2" fill="#9aa3b8"/><path d="M-6 -6h12l2 22h-16z" fill="#7a4a22" stroke="#3a2210" stroke-width="1.5"/><g class="gunF" opacity="0"><path d="M0-94l5 12 9-4-8 10 8 6-12-2L0-60l-2-12-12 2 8-6-8-10 9 4z" fill="#ffe14d"/><circle cy="-78" r="5" fill="#fff"/></g></g></g>
      <path class="gunL" d="M-18 22Q-14 6 18 -2" stroke="${F}" stroke-width="7" fill="none" stroke-linecap="round"/><path class="gunRA" d="M18 22Q24 14 24 6" stroke="${F}" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${mk}</g></svg>`})();A.appendChild(gun);
    const gunA=gun.querySelector('.gunA'),gunF=gun.querySelector('.gunF');
    const fire=(tx,ty)=>{const ar=A.getBoundingClientRect(),gr=gun.getBoundingClientRect(),k=gr.height/172,px=gr.left-ar.left+(37+60)*k,py=gr.top-ar.top+(12+95)*k;
     let an=Math.atan2(tx-px,-(ty-py));an=Math.max(-1.35,Math.min(1.35,an));gunA.setAttribute('transform',`rotate(${(an*180/Math.PI).toFixed(1)})`);{const hx=37+Math.sin(an)*14,hy=12-Math.cos(an)*14,h2x=37+Math.sin(an)*30,h2y=12-Math.cos(an)*30;gun.querySelector('.gunRA').setAttribute('d',`M18 22Q26 12 ${hx.toFixed(1)} ${hy.toFixed(1)}`);gun.querySelector('.gunL').setAttribute('d',`M-18 22Q-14 6 ${h2x.toFixed(1)} ${h2y.toFixed(1)}`)}
     const L=72*k,mx=px+Math.sin(an)*L,my=py-Math.cos(an)*L;gunF.setAttribute('opacity',1);setTimeout(()=>gunF.setAttribute('opacity',0),70);SFX.gun&&SFX.gun();
     const bl=document.createElement('div');bl.className='gunB';bl.style.left=mx+'px';bl.style.top=my+'px';bl.style.transform=`rotate(${an}rad)`;A.appendChild(bl);
     const d=Math.hypot(tx-mx,ty-my);bl.animate([{transform:`translate(0,0) rotate(${an}rad)`},{transform:`translate(${tx-mx}px,${ty-my}px) rotate(${an}rad)`}],{duration:Math.max(50,d*.35),easing:'linear'}).onfinish=()=>bl.remove();
     const sh=document.createElement('div');sh.className='gunS';const ex=px+Math.sin(an)*L*.45,ey=py-Math.cos(an)*L*.45,side=an>0?-1:1;sh.style.left=ex+'px';sh.style.top=ey+'px';A.appendChild(sh);
     sh.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${side*34}px,-30px) rotate(${side*300}deg)`,opacity:1,offset:.35},{transform:`translate(${side*58}px,${GB*.7}px) rotate(${side*720}deg)`,opacity:.9}],{duration:650,easing:'ease-in'}).onfinish=()=>sh.remove();
     FX.smoke(mx,my,{n:2,s:4,d:.4})};
    const MARK='<svg viewBox="0 0 56 56"><g fill="none" stroke="#ff3b3b" stroke-width="3"><circle cx="28" cy="28" r="17"/><path d="M28 2v14M28 40v14M2 28h14M40 28h14"/></g><circle cx="28" cy="28" r="3" fill="#ff3b3b"/></svg>';
    const FACES=[
     '<path d="M27 52q11 10 22 0" stroke="#1d2340" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
     '<ellipse cx="38" cy="55" rx="6" ry="8" fill="#1d2340"/>',
     '<path d="M26 50q12 14 24 0z" fill="#1d2340"/><path d="M29 51h18v4H29z" fill="#fff"/>',
     '<path d="M28 55q10-6 20 0" stroke="#1d2340" stroke-width="3.5" fill="none" stroke-linecap="round"/>'];
    const EYES=['<circle cx="28" cy="36" r="6" fill="#fff"/><circle cx="48" cy="36" r="6" fill="#fff"/><circle cx="29" cy="37" r="3" fill="#1d2340"/><circle cx="47" cy="37" r="3" fill="#1d2340"/>',
     '<circle cx="28" cy="36" r="6" fill="#fff"/><circle cx="28" cy="37" r="3" fill="#1d2340"/><path d="M42 37q6-5 12 0" stroke="#1d2340" stroke-width="3" fill="none" stroke-linecap="round"/>',
     '<path d="M22 32l10 4M54 32l-10 4" stroke="#1d2340" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="39" r="3.5" fill="#1d2340"/><circle cx="48" cy="39" r="3.5" fill="#1d2340"/>'];
    const balloon=(col)=>`<svg viewBox="0 0 76 112"><path d="M38 84q-4 12 3 18t-2 10" stroke="#fff" stroke-width="2" fill="none"/><path d="M34 82h8l-4 6z" fill="${col}"/>
     <ellipse cx="38" cy="42" rx="34" ry="41" fill="${col}"/><ellipse cx="38" cy="42" rx="34" ry="41" fill="url(#mkShade)"/><ellipse cx="24" cy="22" rx="7" ry="11" fill="#fff" opacity=".45" transform="rotate(-25 24 22)"/><ellipse cx="22" cy="36" rx="2.5" ry="4" fill="#fff" opacity=".35" transform="rotate(-25 22 36)"/>
     <ellipse cx="38" cy="42" rx="34" ry="41" fill="none" stroke="#0002" stroke-width="3"/>
     <circle cx="6" cy="40" r="8" fill="#7a4a24"/><circle cx="6" cy="40" r="4" fill="#e8b98a"/><circle cx="70" cy="40" r="8" fill="#7a4a24"/><circle cx="70" cy="40" r="4" fill="#e8b98a"/>
     <path d="M38 14q-10-4-8 6q4-2 8-1q4-1 8 1q2-10-8-6z" fill="#7a4a24"/>
     <path d="M15 40q2-16 13-14q8 0 10 7q2-7 10-7q11-2 13 14q3 24-23 26q-26-2-23-26z" fill="url(#mkFace)"/>${EYES[Math.floor(Math.random()*EYES.length)]}
     <circle cx="20" cy="48" r="5" fill="#ff7aa8" opacity=".5"/><circle cx="56" cy="48" r="5" fill="#ff7aa8" opacity=".5"/>${FACES[Math.floor(Math.random()*FACES.length)]}</svg>`;
    /* user 2026-12-16: no shooting before the countdown ends (taps on the 3-2-1 screen wasted shots / hit bombs); short grace after it */let rdT=0;const cdOn=()=>!!(A.querySelector('.gcd')||document.querySelector('#match .gcd'));const rdy=()=>!cdOn()&&rdT>0&&performance.now()-rdT>150;{const w=()=>{if(!c.alive())return;if(!cdOn()){rdT=performance.now();return}setTimeout(w,50)};setTimeout(w,300)}const at=(e)=>{const r=A.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    const fx=(cls,html,x,y,ms)=>{const d=document.createElement('div');d.className=cls;d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=html;A.appendChild(d);setTimeout(()=>d.remove(),ms)};
    const pop=(x,y,col)=>{const rays=Array.from({length:10},(_,i)=>`<path class="ray" d="M75 75l${(Math.cos(i*.628)*60).toFixed(1)} ${(Math.sin(i*.628)*60).toFixed(1)}" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(0)"/>`).join('');
     const bits=Array.from({length:8},(_,i)=>`<path class="bit" style="--dx:${(Math.cos(i*.785)*55).toFixed(0)}px;--dy:${(Math.sin(i*.785)*55+20).toFixed(0)}px" d="M71 71l8 2-3 7z" fill="${col}"/>`).join('');
     fx('pop',`<svg viewBox="0 0 150 150" overflow="visible">${rays}${bits}</svg>`,x,y,550);
     if(col==='#ff7a2f'){FX.boom(x,y,{r:90,sh:.7})}else{FX.burst(x,y,{n:16,c:[col,'#fff',col],sp:240,s:4.5,k:'rect'});FX.ring(x,y,{r:58,c:col});FX.stars(x,y,{n:4,sp:110});if(SUN)FX.text(x,y-30,'+1',{c:'#fff'})}};
    A.onpointerdown=e=>{e.preventDefault();if(ended||!rdy())return;const[x,y]=at(e);fire(x,y);fx('mark',MARK,x,y,450);FX.smoke(x,y,{n:3,s:5,d:.5});if(SUN){shoot();if(ammo<=0)sunEnd()}};
    const BOMB=`<svg viewBox="0 0 76 112"><path d="M38 84q-4 12 3 18t-2 10" stroke="#fff" stroke-width="2" fill="none"/><circle cx="38" cy="46" r="34" fill="#23263a"/><circle cx="38" cy="46" r="34" fill="url(#mkShade)"/><circle cx="38" cy="46" r="34" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="3"/>
     <ellipse cx="25" cy="30" rx="7" ry="11" fill="#fff" opacity=".25" transform="rotate(-25 25 30)"/><rect x="30" y="6" width="16" height="10" rx="3" fill="#555b78"/><path d="M38 6q2-10 12-6" stroke="#c9a46b" stroke-width="3" fill="none"/>
     <g class="spark"><circle cx="51" cy="0" r="5" fill="#ffd23f"/><circle cx="51" cy="0" r="2.5" fill="#fff"/></g>
     <path d="M22 38l10 5M54 38l-10 5" stroke="#ff3b3b" stroke-width="3.5" stroke-linecap="round"/><circle cx="29" cy="48" r="3.5" fill="#ff3b3b"/><circle cx="47" cy="48" r="3.5" fill="#ff3b3b"/>
     <path d="M28 64q10-7 20 0" stroke="#ff3b3b" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
    const putBomb=()=>{bombs.forEach(b=>b.remove());bombs=[];bomb=null;colU=colB>=0?[colB]:[];if(ended)return;if(SUN){mkBomb();mkBomb()}else if(Math.random()<=.4)mkBomb()};
    const mkBomb=()=>{const w=A.clientWidth-80,h=A.clientHeight-118-GB;
     const b=document.createElement('button');b.className='balloon';b.type='button';b.setAttribute('aria-label','פצצה');b.style.left=colX()+'px';b.style.top=rnd(4,h)+'px';b.style.animationDelay=-rnd(0,1.6)+'s';b.innerHTML=BOMB;A.appendChild(b);bomb=b;bombs.push(b);if(SUN)mv(b);
     b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(ended||!rdy())return;fire(...at(e));
      if(SUN){shoot();score--;drawHud();SFX.boom();const r=b.getBoundingClientRect(),ar=A.getBoundingClientRect();pop(r.left-ar.left+r.width/2,r.top-ar.top+r.height*.4,'#ff7a2f');
       const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#ff7a2f;opacity:.5;transition:opacity .5s;pointer-events:none';A.appendChild(f);setTimeout(()=>f.style.opacity=0,60);setTimeout(()=>f.remove(),700);
       FX.text(r.left-ar.left+r.width/2,r.top-ar.top,'−1',{c:'#ff3b3b',sz:32});
       if(ammo<=0)return sunEnd();if(cur)cur.remove();put();return}
      ended=true;const tq=c.stop();SFX.boom();const r=b.getBoundingClientRect(),ar=A.getBoundingClientRect();pop(r.left-ar.left+r.width/2,r.top-ar.top+r.height*.4,'#ff7a2f');b.remove();
      const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#ff7a2f;opacity:.75;transition:opacity 1s;pointer-events:none';A.appendChild(f);setTimeout(()=>f.style.opacity=0,60);
      c.info(`פוצצת פצצה! פסילה · ${10-n}/10 בלונים`);c.after(1500,()=>c.done({dq:true,n:10-n,t:tq}))}};
    const put=()=>{if(SUN)drawHud();else c.info(`נשארו ${n}`);colB=Math.floor(Math.random()*5);putBomb();const w=A.clientWidth-80,h=A.clientHeight-118-GB,col=COLORS[Math.floor(Math.random()*4)][1];
     const b=document.createElement('button');b.className='balloon';b.type='button';b.setAttribute('aria-label','בלון');
     b.style.left=Math.max(4,Math.min(A.clientWidth-80,(colB+.5)*A.clientWidth/5-38+rnd(-12,12)))+'px';b.style.top=rnd(4,h)+'px';b.style.animationDelay=-rnd(0,1.6)+'s';b.innerHTML=balloon(col);A.appendChild(b);cur=b;if(SUN)mv(b);if(c.tut)c.tut.ev('balloon',{b,bombs:bombs.slice()});
     b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(ended||!rdy())return;const[x,y]=at(e),r=b.getBoundingClientRect(),ar=A.getBoundingClientRect();fire(x,y);
      SFX.pop();fx('mark',MARK,x,y,450);pop(r.left-ar.left+r.width/2,r.top-ar.top+r.height*.38,col);b.remove();
      if(SUN){shoot();score++;n--;drawHud();if(ammo<=0||n<=0)return sunEnd();put();return}
      if(--n)put();else{ended=true;bombs.forEach(q=>q.remove());const tt=c.stop();if(window.unlockAch){if(tt<6)unlockAch('balloons_6');if(tt<5)unlockAch('balloons_45')}c.done({t:tt})}}};
    /* user 2026-12-11 17:39: time limit for all the balloons, 10 s (sun 15 s), with the clock at the top; when it runs out the game ends with what you popped */
    const LIMIT=SUN?15:10,T0=performance.now();
    const timeUp=()=>{if(ended)return;if(SUN)return sunEnd();ended=true;bombs.forEach(q=>q.remove());if(cur)cur.remove();c.stop();SFX.boom&&SFX.boom();c.info(`נגמר הזמן! ${10-n}/10 בלונים`);c.after(1200,()=>c.done({to:true,n:10-n,t:LIMIT}))};
    if(!c.tut){const tL=()=>{if(!c.alive()||ended)return;const el=(performance.now()-T0)/1000;c.left(LIMIT-el);if(el>=LIMIT){timeUp();return}requestAnimationFrame(tL)};requestAnimationFrame(tL)}
    put()};
})();
