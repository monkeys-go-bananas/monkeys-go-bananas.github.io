/* Trading room "חדר ההחלפות" (user spec + reference image 2026-12-15): purple stone hall seen from above at an angle, long purple-gold table with 2 chairs.
   Walk anywhere on the floor (tap/click a spot, or arrow keys), sit on your chair to trade: 4 slots, 300 bananas fee each side, step 1 "אישור" by both, step 2 "בצע החלפה" by both.
   Emotes, dances and a chat at the bottom. "עזיבה" cancels for both. Positions/emotes/chat go over Supabase realtime broadcast; the trade itself lives on the server (kofim_tr_*). */
(()=>{
const PKS={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
const U=16,V=11,WH=4.2,TB={u0:5,u1:11,v0:4.3,v1:6.7,h:1.05},CH={a:{u:12.25,v:5.5},b:{u:3.75,v:5.5}},SP={a:{u:12.8,v:8.8},b:{u:3.2,v:8.8}}/* user: proposer (a) lower-right chair, accepter (b) upper-left */;
const CSS=`
body.trOn .rotP,body.trOn .rotL{display:none!important}
.trRoom{position:fixed;inset:0;z-index:9500;background:#1a0d2e;overflow:hidden;font-family:GalG,GalSans,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
.trRoom canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.trTop{position:absolute;top:max(30px,calc(env(safe-area-inset-top,0px) + 14px));left:50%;transform:translateX(-50%);display:flex;gap:8px;align-items:center;z-index:3;pointer-events:none;max-width:96vw}
.trTop b{background:#2a1450dd;border:2px solid #d9a93a;color:#ffe9a8;border-radius:999px;padding:4px 14px;font-size:15px;white-space:nowrap}
.trCoins{white-space:nowrap;background:#fff8;color:#3a2400;border-radius:999px;padding:3px 10px;font-weight:800;font-size:14px;background:#ffe9a8}
.trHint{position:absolute;top:46px;left:50%;transform:translateX(-50%);background:#000a;color:#fff;border-radius:12px;padding:5px 12px;font-size:13px;z-index:3;pointer-events:none;text-align:center;max-width:92vw}
.trChat{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:min(560px,96vw);background:linear-gradient(180deg,#4a2f7acc,#2b1850ee);border:2px solid #8f6ad0;border-radius:14px;padding:6px;z-index:4;box-shadow:0 6px 20px #0008}
.trMsgs{height:58px;overflow-y:auto;font-size:13px;color:#fff;padding:2px 6px;display:flex;flex-direction:column;gap:2px}
.trMsgs div b{color:#ffd23f}.trMsgs div.me b{color:#9fe0ff}.trMsgs .sys{color:#c9b6ff;font-style:italic}
.trBar{display:flex;gap:5px;align-items:center;margin-top:4px}
.trBar input{flex:1;min-width:0;background:#1d0f38;border:2px solid #6c4fb0;border-radius:10px;color:#fff;padding:6px 8px;font:inherit;font-size:14px}
.trBar button{border:0;border-radius:10px;height:34px;min-width:34px;padding:0 6px;font:inherit;font-weight:800;cursor:pointer;background:linear-gradient(180deg,#9d84e0,#6a4cc0);color:#fff;box-shadow:0 3px 0 #3a2275;display:flex;align-items:center;justify-content:center}
.trBar button svg{width:24px;height:24px}
.trLeave{position:absolute;top:max(30px,calc(env(safe-area-inset-top,0px) + 14px));right:calc(env(safe-area-inset-right,0px) + 12px);z-index:6;border:0;border-radius:12px;height:42px;padding:0 14px;touch-action:manipulation;font:inherit;font-weight:800;font-size:15px;color:#fff;cursor:pointer;background:linear-gradient(180deg,#ff5a5a,#cf1f2a);box-shadow:0 3px 0 #7a0d14;display:flex;align-items:center;gap:4px;white-space:nowrap}
.trEmo{display:flex;gap:4px;overflow-x:auto;max-width:44%}
.trPanel{position:absolute;left:50%;bottom:118px;transform:translateX(-50%) perspective(700px) rotateX(10deg);transform-origin:50% 100%;z-index:4;display:flex;gap:10px;align-items:stretch;flex-wrap:wrap;justify-content:center;width:min(620px,96vw)}
.trTab{flex:1;min-width:230px;background:linear-gradient(180deg,#22305a,#121a36);border:3px solid #d9a93a;border-radius:16px;padding:7px 8px 8px;box-shadow:0 8px 0 #6b4a12,0 12px 24px #000a;color:#fff}
.trTab h4{margin:0 0 5px;font-size:14px;display:flex;justify-content:space-between;align-items:center;gap:6px}
.trTab h4 span{background:#5a3a9a;border-radius:8px;padding:1px 8px;font-size:12px}
.trSl{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.trS{aspect-ratio:1;border-radius:10px;background:#3a4c85;border:2px solid #6f86c8;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;padding:0}
.trS svg{width:86%;height:86%}.trS.e{color:#9fb3ea;font-size:24px;font-weight:900}.trS.ro{cursor:default}
.trS.r-c{background:#2f74e0}.trS.r-r{background:#c56a2c}.trS.r-e{background:#7b3fe0}.trS.r-l{background:#f5b700}.trS.r-m{background:#d6223a}
.trS.r-u{background:linear-gradient(125deg,#ff9fdc,#ffe98a,#8dffcf,#9ad8ff,#c9a6ff)!important}.trS.r-n{background:linear-gradient(#b9c0d6,#7f88a6)!important}
/* a picture of an item is painted only once it is scrolled to */.trPick .g>.sitem{content-visibility:auto;contain-intrinsic-size:84px 104px}
.trVg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75vmax 75vmax at 50% 50%,#0000 40%,#0007 100%)}
.trS .x{position:absolute;top:-6px;left:-6px;width:18px;height:18px;border-radius:50%;background:#e0303a;color:#fff;font-size:12px;line-height:18px;font-weight:900}
.trFee{font-size:12.5px;margin:6px 0 4px;text-align:center;color:#ffe9a8}.trFee.no{color:#ff8a8a}
.trBtns{display:flex;gap:6px}.trBtns button{flex:1;border:0;border-radius:10px;padding:7px 4px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:linear-gradient(180deg,#ffe066,#e8a800);color:#3a2400;box-shadow:0 3px 0 #8a5a00}
.trBtns button:disabled{background:#6a7090;color:#cfd3e6;box-shadow:0 3px 0 #3a3f58;cursor:default}
.trBtns button.ok{background:linear-gradient(180deg,#6ee08a,#2fa552);color:#fff;box-shadow:0 3px 0 #17602c}
.trSt{font-size:12px;text-align:center;margin-top:5px;color:#c9d4ff;min-height:15px}
.trPick{position:absolute;inset:0;z-index:6;background:#0009;display:flex;align-items:center;justify-content:center}
.trPick .card{background:linear-gradient(180deg,#3b2470,#22134a);border:3px solid #d9a93a;border-radius:18px;width:min(560px,94vw);max-height:84vh;display:flex;flex-direction:column;padding:10px;color:#fff}
.trPick h3{margin:2px 0 8px;text-align:center}.trPick .g{overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:7px;padding:2px}
.trPick .sitem svg{width:50px;height:50px}.trPick .sitem .nm{font-size:12px}.trPick .lk{opacity:.45;filter:grayscale(.8);cursor:default}
.trPick .lkT{font-size:11px;font-weight:800;color:#fff;background:#0008;border-radius:8px;padding:0 6px}
.trPick .cl{margin-top:8px;border:0;border-radius:12px;padding:8px;font:inherit;font-weight:800;background:#e0303a;color:#fff;cursor:pointer}
.trEnd{position:absolute;inset:0;z-index:7;background:#000b;display:flex;align-items:center;justify-content:center}
.trEnd .card{background:linear-gradient(180deg,#6a3fb0,#3b1d6e);border:3px solid #ffd23f;border-radius:22px;padding:16px;color:#fff;text-align:center;width:min(420px,92vw)}
.trEnd .gg{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.trEnd .gg .sitem{width:92px}.trEnd .gg svg{width:56px;height:56px}
.trEnd button{border:0;border-radius:12px;padding:9px 22px;font:inherit;font-weight:800;font-size:16px;background:linear-gradient(180deg,#ffe066,#e8a800);color:#3a2400;cursor:pointer}
@media (max-width:560px){.trTop{left:8px;transform:none;max-width:calc(100vw - 120px)}.trTop b{font-size:13px;padding:4px 10px}.trTab{min-width:0;padding:5px}.trPanel{flex-wrap:nowrap;gap:5px;bottom:112px}.trSl{gap:3px}.trTab h4{font-size:12px}.trBtns button{font-size:12px;padding:6px 2px}.trFee{font-size:11px}.trTop b{font-size:13px;padding:3px 9px}.trHint{top:44px;font-size:12px}}
@media (max-height:520px){.trPanel{bottom:104px;width:min(760px,98vw);flex-wrap:nowrap}.trTab{min-width:0;padding:5px 6px 6px}.trS{max-height:54px}.trSl{grid-template-columns:repeat(4,minmax(0,54px));justify-content:center}.trMsgs{height:40px}.trHint{top:42px}}
`;
const svgImg=(html,cache,key)=>{let o=cache.get(key);if(o)return o.ok?o.im:null;o={ok:0,im:new Image()};cache.set(key,o);
 {const m=/href="(img\/emo\/[^"]+)"/.exec(html||'');if(m){o.im.onload=()=>{o.ok=1};o.im.src=m[1];return null}}
 /*n3 item*/{const m=/<image data-t="[^"]*" href="([^"]+)"/.exec(html||'');if(m){if(m[1].startsWith('data:image/gif')){cache.delete(key);return null}o.im.onload=()=>{o.ok=1};o.im.src=m[1];return null}}
 let s=String(html||'').trim();if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');s=s.replace(/class="[^"]*"/,'');
 o.im.onload=()=>{o.ok=1};o.im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);return null};

const IC=n=>window.SCU&&SCU.i?SCU.i(n):'',OK=()=>window.GART?GART.em('ok'):'';
function open(T0,K){
 if(!document.getElementById('trCss')){const st=document.createElement('style');st.id='trCss';st.textContent=CSS;document.head.appendChild(st)}
 const st=K.state,role=T0.role==='b'?'b':'a',orole=role==='a'?'b':'a',onm=String(T0.on||'שחקן').slice(0,14),E=K.escH;
 let T=T0,alive=true,dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0,A=40,ox=0,oy=0,bg=null,bgA=0,last=performance.now(),tm=0,pick=null,ended=false;
 const ICON=new Map();
 const root=document.createElement('div');root.className='trRoom';
 root.innerHTML=`<canvas></canvas><div class="trVg"></div><button type="button" class="trLeave">יציאה</button><div class="trTop"><span class="trCoins"></span></div><div class="trHint"></div><div class="trPanel" hidden></div>
  <div class="trChat"><div class="trMsgs"></div><form class="trBar"><input maxlength="80" placeholder="כתבו הודעה..." autocomplete="off"><div class="trEmo"></div><button type="button" class="trDance" title="ריקוד" aria-label="ריקוד">${IC('dance')}</button></form></div>`;
 document.body.appendChild(root);document.body.classList.add('trOn');
 const cv=root.querySelector('canvas'),x=cv.getContext('2d'),hint=root.querySelector('.trHint'),panel=root.querySelector('.trPanel'),msgs=root.querySelector('.trMsgs'),form=root.querySelector('.trBar'),inp=form.querySelector('input');
 const coinsEl=root.querySelector('.trCoins');const coinsDraw=()=>{coinsEl.innerHTML=IC('ban')+K.fmt(st.coins|0)};coinsDraw();
 const mk=(r,eq,nm)=>({u:SP[r].u,v:SP[r].v,tu:null,tv:null,yaw:0,s:0,walk:0,mv:0,eq:eq||{},nm,role:r,emo:null,emoT:0,say:'',sayT:0,dn:null,dnT:0});
 const meM=mk(role,st.eq||{},String(st.name||'אני').slice(0,14)),oM=mk(orole,T0.oe||{},onm);oM.seen=false;
 /* ---------- the new look (n3/js-2df23aee0b429ccd/troom-pics.js); what is not here yet keeps the old drawing ---------- */
 let N3R=null;try{if(window.TRP){const a=Math.max(28,Math.min(innerWidth/22,(innerHeight-130)/12));N3R=TRP.open((role==='a'?meM:oM).eq,(role==='a'?oM:meM).eq,a*dpr)}}catch(e){console.warn('room',e);N3R=null}
 const nw=()=>N3R&&N3R.ok;let bgN=0;
 /* ---------- geometry ---------- */
 const P=(u,v,h)=>[ox+(u-v)*A,oy+(u+v)*A/2-(h||0)*A*.85];
 const toW=(sx,sy)=>{const a=(sx-ox)/A,b=2*(sy-oy)/A;return{u:(a+b)/2,v:(b-a)/2}};
 const setFloor=(c,h,dx,dy)=>{c.setTransform(A*dpr,A/2*dpr,-A*dpr,A/2*dpr,(ox-(dx||0))*dpr,(oy-(h||0)*A*.85-(dy||0))*dpr)};
 const setLW=(c,u,dx,dy)=>{const[px,py]=P(u||0,0,0);c.setTransform(-A*dpr,A/2*dpr,0,-A*.85*dpr,(px-(dx||0))*dpr,(py-(dy||0))*dpr)};
 const setRW=(c,v,dx,dy)=>{const[px,py]=P(0,v||0,0);c.setTransform(A*dpr,A/2*dpr,0,-A*.85*dpr,(px-(dx||0))*dpr,(py-(dy||0))*dpr)};
 const fit=()=>{W=root.clientWidth;H=root.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);A=Math.max(28,Math.min(W/22,(H-130)/12));if(A!==bgFor||!nw())bg=null};let bgFor=0;
 /* ---------- static room picture (drawn once per size) ---------- */
 const R2=(c,x0,y0,w,h,r)=>{c.beginPath();c.moveTo(x0+r,y0);c.arcTo(x0+w,y0,x0+w,y0+h,r);c.arcTo(x0+w,y0+h,x0,y0+h,r);c.arcTo(x0,y0+h,x0,y0,r);c.arcTo(x0,y0,x0+w,y0,r);c.closePath()};
 const rnd=(i)=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
 const wallFace=(c,L,doors,deco)=>{/* local x along the wall 0..L, y up 0..WH */
  c.fillStyle='#b9ab99';c.fillRect(0,0,L,WH);
  for(let r=0;r<WH/.32;r++){const y0=r*.32,off=(r%2)*.35;for(let q=-1;q<L/.7+1;q++){const x0=q*.7+off,k=rnd(r*31+q*7);c.fillStyle=`hsl(${32+k*8},${12+k*8}%,${62+k*12}%)`;c.fillRect(x0+.02,y0+.02,.66,.28)}}
  c.fillStyle='#00000024';c.fillRect(0,0,L,.5);
  c.fillStyle='#7b5ba8';c.fillRect(0,.5,L,.12);c.fillStyle='#d9a93a';c.fillRect(0,.62,L,.05);
  for(const a of deco.arches){c.save();c.beginPath();c.moveTo(a-1.05,.7);c.lineTo(a-1.05,2.5);c.arc(a,2.5,1.05,Math.PI,0,true);c.lineTo(a+1.05,.7);c.closePath();c.fillStyle='#8f8170';c.fill();
   c.beginPath();c.moveTo(a-.85,.7);c.lineTo(a-.85,2.45);c.arc(a,2.45,.85,Math.PI,0,true);c.lineTo(a+.85,.7);c.closePath();const g=c.createLinearGradient(0,.7,0,3.3);g.addColorStop(0,'#6d6153');g.addColorStop(1,'#9a8b78');c.fillStyle=g;c.fill();
   c.strokeStyle='#d9c9b0';c.lineWidth=.07;c.beginPath();c.arc(a,2.5,1.05,Math.PI,0,true);c.stroke();
   for(let i=0;i<7;i++){const t=Math.PI*(1-i/6),r1=1.05,r2=1.3;c.fillStyle=i%2?'#cbbca5':'#bfae94';c.beginPath();c.arc(a,2.5,r2,t-.22,t+.22,false);c.arc(a,2.5,r1,t+.22,t-.22,true);c.fill()}
   c.restore()}
  for(const p of deco.cols){c.fillStyle='#cdbfa8';c.fillRect(p-.22,.67,.44,WH-.67);c.fillStyle='#e2d6c1';c.fillRect(p-.22,.67,.1,WH-.67);c.fillStyle='#a89880';c.fillRect(p-.3,WH-.55,.6,.18);c.fillRect(p-.3,.67,.6,.16)}
  for(const d of doors){c.fillStyle='#2a1d3a';c.beginPath();c.moveTo(d-1,0);c.lineTo(d-1,2.4);c.arc(d,2.4,1,Math.PI,0,true);c.lineTo(d+1,0);c.closePath();c.fill();
   c.fillStyle='#3d2a55';c.fillRect(d-.6,0,1.2,2.2);c.strokeStyle='#d9a93a';c.lineWidth=.08;c.beginPath();c.moveTo(d-1,0);c.lineTo(d-1,2.4);c.arc(d,2.4,1,Math.PI,0,true);c.lineTo(d+1,0);c.stroke();
   curtain(c,d-1.05,3.6,.75,1);curtain(c,d+1.05,3.6,.75,-1)}
  for(const q of deco.scr||[])portrait(c,q.x,q.r,deco.mir);
  for(const m of deco.plaques)plaque(c,m.x,m.y,m.k);
  for(const q of deco.curt)curtain(c,q.x,WH,q.w,q.d);
  c.fillStyle='#5b3d86';c.fillRect(0,WH-.2,L,.2);c.fillStyle='#d9a93a';c.fillRect(0,WH-.24,L,.05)};
 const curtain=(c,x0,top,w,dir)=>{/* velvet curtain, tied back, gold fringe; dir = which side it opens to */
  const bot=.05,tie=1.35;c.save();const g=c.createLinearGradient(x0-w,0,x0+w,0);g.addColorStop(0,'#3e1a6e');g.addColorStop(.35,'#7b3fc0');g.addColorStop(.6,'#5a2a9a');g.addColorStop(1,'#3a1866');c.fillStyle=g;
  c.beginPath();c.moveTo(x0-w*.1*dir,top);c.lineTo(x0+w*dir,top);c.quadraticCurveTo(x0+w*.35*dir,tie+.6,x0+w*.15*dir,tie);c.quadraticCurveTo(x0+w*.3*dir,bot+.5,x0+w*.55*dir,bot);c.lineTo(x0-w*.12*dir,bot);c.closePath();c.fill();
  c.strokeStyle='#2a0f50';c.lineWidth=.04;for(let i=1;i<4;i++){c.beginPath();c.moveTo(x0+w*dir*i/4.5,top);c.quadraticCurveTo(x0+w*dir*i/6,tie+.4,x0+w*.15*dir+w*dir*i/12,tie);c.stroke()}
  c.fillStyle='#d9a93a';c.fillRect(x0-w*.15*dir-(dir<0?w*1.2:0),top-.14,w*1.2,.14);c.beginPath();c.ellipse(x0+w*.2*dir,tie,.12,.08,0,0,7);c.fill();
  c.strokeStyle='#d9a93a';c.lineWidth=.03;c.beginPath();c.moveTo(x0+w*.2*dir,tie);c.lineTo(x0+w*.25*dir,tie-.5);c.stroke();c.fillRect(x0+w*.25*dir-.05,tie-.75,.1,.25);
  c.restore()};
 /* user 2026-12-15: a monkey screen in every wall arch, from the left: proposer, accepter, proposer... (r = 'a' proposer, 'b' accepter) */
 const portrait=(c,a,r,mir)=>{/* user: the whole monkey on its own frame background, filling the screen */const m=r===role?meM:oM,w=1.36,h=1.9,y0=1.0;c.save();c.fillStyle='#b8862a';R2(c,a-w/2-.08,y0-.08,w+.16,h+.16,.12);c.fill();
  c.save();c.beginPath();R2(c,a-w/2,y0,w,h,.08);c.clip();c.fillStyle='#141c3a';c.fillRect(a-w/2,y0,w,h);
  const bi=K.fbSVG&&svgImg(K.fbSVG(m.eq),ICON,'fb|'+JSON.stringify(m.eq.fbg||''));
  c.translate(a,y0+h);c.scale(mir?-1:1,-1);
  if(bi){const S=Math.max(w,h);c.drawImage(bi,-S/2,h/2-S/2,S,S)}else needBg=true;
  const im=window.rotImg&&rotImg(m.eq,null,0,0,1);if(im){const k=h*.9/162;c.drawImage(im,-52*k,h*.06,104*k,162*k)}else needBg=true;
  c.restore();
  c.fillStyle='#ffffff22';c.beginPath();c.moveTo(a-w/2,y0+h);c.lineTo(a-w/2+.45,y0+h);c.lineTo(a-w/2,y0+h-.55);c.fill();
  c.restore()};
 let needBg=false;
 const plaque=(c,px,py,k)=>{/* wooden plaque: monkey face or bananas (y up: draw flipped) */c.save();c.translate(px,py);c.scale(1,-1);
  if(k==='m'){c.fillStyle='#7a4a1e';c.beginPath();c.ellipse(-.42,0,.2,.2,0,0,7);c.ellipse(.42,0,.2,.2,0,0,7);c.fill();c.beginPath();c.ellipse(0,0,.42,.4,0,0,7);c.fill();c.fillStyle='#c98a4a';c.beginPath();c.ellipse(0,.08,.3,.25,0,0,7);c.fill();
   c.fillStyle='#e8b880';c.beginPath();c.ellipse(-.42,0,.11,.11,0,0,7);c.ellipse(.42,0,.11,.11,0,0,7);c.fill();c.fillStyle='#2a1508';c.beginPath();c.ellipse(-.12,-.02,.05,.06,0,0,7);c.ellipse(.12,-.02,.05,.06,0,0,7);c.fill();
   c.strokeStyle='#2a1508';c.lineWidth=.035;c.beginPath();c.arc(0,.12,.13,.2,Math.PI-.2);c.stroke();c.strokeStyle='#4a2a10';c.lineWidth=.04;c.beginPath();c.ellipse(0,0,.42,.4,0,0,7);c.stroke()}
  else{c.fillStyle='#7a4a1e';c.beginPath();c.ellipse(0,0,.62,.46,0,0,7);c.fill();c.fillStyle='#a86a30';c.beginPath();c.ellipse(0,0,.54,.38,0,0,7);c.fill();for(let i=-2;i<=2;i++){c.save();c.translate(-.05,-.28);c.rotate(i*.28);c.fillStyle=i%2?'#ffd23f':'#ffe066';c.strokeStyle='#9a6a00';c.lineWidth=.025;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.36,.22,.12,.62);c.quadraticCurveTo(.16,.26,-.06,0);c.closePath();c.fill();c.stroke();c.restore()}c.fillStyle='#5a3a12';c.beginPath();c.ellipse(-.05,-.28,.09,.06,0,0,7);c.fill()}
  c.restore()};
 const rug=(c,u0,v0,u1,v1,big)=>{c.save();c.fillStyle='#4a2378';c.fillRect(u0,v0,u1-u0,v1-v0);c.fillStyle='#5e2f94';c.fillRect(u0+.25,v0+.25,u1-u0-.5,v1-v0-.5);
  c.strokeStyle='#d9a93a';c.lineWidth=.06;c.strokeRect(u0+.18,v0+.18,u1-u0-.36,v1-v0-.36);c.lineWidth=.03;c.strokeRect(u0+.45,v0+.45,u1-u0-.9,v1-v0-.9);
  c.strokeStyle='#c99a35';c.lineWidth=.035;const cu=(u0+u1)/2,cv2=(v0+v1)/2;
  for(let i=0;i<(u1-u0)/.6-1;i++){const uu=u0+.6+i*.6;for(const vv of[v0+.32,v1-.32]){c.beginPath();c.arc(uu,vv,.09,0,7);c.stroke()}}
  for(let i=0;i<(v1-v0)/.6-1;i++){const vv=v0+.6+i*.6;for(const uu of[u0+.32,u1-.32]){c.beginPath();c.arc(uu,vv,.09,0,7);c.stroke()}}
  if(big){c.beginPath();c.ellipse(cu,cv2,(u1-u0)*.3,(v1-v0)*.3,0,0,7);c.stroke();for(let k=0;k<8;k++){const t=k*Math.PI/4;c.beginPath();c.moveTo(cu+Math.cos(t)*(u1-u0)*.12,cv2+Math.sin(t)*(v1-v0)*.12);c.quadraticCurveTo(cu+Math.cos(t+.4)*(u1-u0)*.22,cv2+Math.sin(t+.4)*(v1-v0)*.22,cu+Math.cos(t)*(u1-u0)*.3,cv2+Math.sin(t)*(v1-v0)*.3);c.stroke()}}
  c.fillStyle='#d9a93a';for(let i=0;i<(u1-u0)/.12;i++){c.fillRect(u0+i*.12,v1,.05,.12);c.fillRect(u0+i*.12,v0-.12,.05,.12)}c.restore()};
 const buildBg=()=>{/* everything that never moves: floor, rugs, both walls */
  const bw=Math.round((U+V)*A+40),bh=Math.round((U+V)/2*A+WH*A*.85+40);const c0=document.createElement('canvas');c0.width=bw*dpr;c0.height=bh*dpr;const c=c0.getContext('2d');
  const so=[ox,oy];ox=V*A+20;oy=WH*A*.85+20;bgA=[ox,oy];
  if(nw()){c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality='high';TRP.thing(c,'hall',...P(0,0,0),A);const M=N3R.m;bgN=1+!!M.a.po+!!M.b.po;needBg=false;
   const sc=(L,mir,set)=>{for(const[a,q]of L){set();c.save();c.beginPath();c.rect(a-.68,1.02,1.36,1.86);c.clip();const m=q===role?meM:oM,bi=K.fbSVG&&svgImg(K.fbSVG(m.eq),ICON,'fb|'+JSON.stringify(m.eq.fbg||''));c.translate(a,2.9);c.scale(mir?-1:1,-1);if(bi)c.drawImage(bi,-.95,0,1.9,1.9);else needBg=true;if(M[q].po){const s=.37;TRP.cell(c,M[q].po,0,0,1.8,s)}
     c.fillStyle='#ffffff26';c.beginPath();c.moveTo(-.68,0);c.lineTo(-.15,0);c.lineTo(-.68,.7);c.fill();c.restore()}};
   sc([[8.6,'a'],[5.5,'b'],[2.4,'a']],1,()=>setLW(c,.06));sc([[2.2,'b'],[5.4,'a'],[8.6,'b'],[11.2,'a']],0,()=>setRW(c,.06));
   ox=so[0];oy=so[1];bg=c0;bgFor=A;if(needBg)setTimeout(()=>{if(alive)bg=null},400);else if(bgN===3)N3R.free();return}
  bgN=0;setFloor(c,0);c.fillStyle='#cfc3b2';c.fillRect(0,0,U,V);
  for(let u=0;u<U;u++)for(let v=0;v<V;v++){const k=rnd(u*17+v*5);c.fillStyle=(u+v)%2?`hsl(36,${14+k*6}%,${80+k*6}%)`:`hsl(32,${10+k*6}%,${72+k*6}%)`;c.fillRect(u+.02,v+.02,.96,.96);c.fillStyle='#ffffff30';c.fillRect(u+.1,v+.1,.35,.06)}
  rug(c,TB.u0-2.4,TB.v0-1.6,TB.u1+2.4,TB.v1+1.6,true);rug(c,.8,V-2.6,4.6,V+.2);rug(c,U-4.6,V-2.6,U-.8,V+.2);
  setFloor(c,0);const sh=c.createLinearGradient(0,0,1.5,0);sh.addColorStop(0,'#0006');sh.addColorStop(1,'#0000');c.fillStyle=sh;c.fillRect(0,0,1.5,V);const sh2=c.createLinearGradient(0,0,0,1.5);sh2.addColorStop(0,'#0006');sh2.addColorStop(1,'#0000');c.fillStyle=sh2;c.fillRect(0,0,U,1.5);
  needBg=false;setLW(c,0);wallFace(c,V,[],{mir:1,scr:[{x:8.6,r:'a'},{x:5.5,r:'b'},{x:2.4,r:'a'}],arches:[2.4,5.5,8.6],cols:[.9,3.95,7.05,10.15],plaques:[{x:2.4,y:3.6,k:'m'},{x:8.6,y:3.6,k:'m'},{x:5.5,y:3.7,k:'m'}],curt:[{x:.3,w:.9,d:1},{x:V-.2,w:.9,d:-1}]});
  setRW(c,0);wallFace(c,U,[14.1],{scr:[{x:2.2,r:'b'},{x:5.4,r:'a'},{x:8.6,r:'b'},{x:11.2,r:'a'}],arches:[2.2,5.4,8.6,11.2],cols:[.7,3.8,7,10,12.6],plaques:[{x:5.4,y:3.6,k:'b'},{x:11.2,y:3.6,k:'b'},{x:2.2,y:3.6,k:'m'},{x:8.6,y:3.6,k:'m'}],curt:[{x:.25,w:.8,d:1}]});
  c.setTransform(dpr,0,0,dpr,0,0);const[cx0,cy0]=P(0,0,0),[cx1,cy1]=P(0,0,WH);c.fillStyle='#a89880';c.fillRect(cx0-A*.14,cy1,A*.28,cy0-cy1);c.fillStyle='#d6c8b0';c.fillRect(cx0-A*.14,cy1,A*.08,cy0-cy1);
  /* warm light pools from the lanterns */
  for(const l of LAMPS){const[lx,ly]=P(l.u,l.v,0);const g=c.createRadialGradient(lx,ly,0,lx,ly,A*3.2);g.addColorStop(0,'#ffcf7a40');g.addColorStop(1,'#ffcf7a00');c.fillStyle=g;c.fillRect(lx-A*3.2,ly-A*3.2,A*6.4,A*6.4)}
  ox=so[0];oy=so[1];bg=c0;if(needBg)setTimeout(()=>{if(alive)bg=null},400)};
 const LAMPS=[{u:.45,v:3.95,h:3},{u:.45,v:7.05,h:3},{u:3.8,v:.45,h:3},{u:10,v:.45,h:3},{u:12.6,v:.45,h:3}];
 const PLANTS=[{u:1.1,v:1.1},{u:U-2.6,v:1},{u:1,v:V-1.2},{u:U-1,v:V-1.4}];
 /* ---------- moving / depth-sorted things ---------- */
 let GL=null;const glow=()=>{if(!GL){GL=document.createElement('canvas');GL.width=GL.height=96;const c=GL.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#ffe9a0b0');g.addColorStop(.35,'#ffc85a55');g.addColorStop(1,'#ffb84000');c.fillStyle=g;c.fillRect(0,0,96,96)}return GL};
 const lamp=(l)=>{if(nw()){const[px,py]=P(l.u,l.v,2.72),q=A*(1.05+Math.sin(tm*5+l.u*3)*.05+Math.sin(tm*8.3+l.v)*.03),G=glow();x.drawImage(G,px-q,py-q,2*q,2*q);return}
  const[px,py]=P(l.u,l.v,l.h),s=A/40;x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#3a2a1a';x.lineWidth=1.5;x.beginPath();x.moveTo(0,-60);x.lineTo(0,-22);x.stroke();
  const fl=.85+Math.sin(tm*7+l.u)*.08;const g=x.createRadialGradient(0,0,2,0,0,34);g.addColorStop(0,`rgba(255,210,120,${.55*fl})`);g.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,34,0,7);x.fill();
  x.fillStyle='#5a3a12';x.beginPath();x.moveTo(-9,-16);x.lineTo(9,-16);x.lineTo(5,-22);x.lineTo(-5,-22);x.fill();x.fillStyle=`rgba(255,${200+fl*30|0},120,1)`;x.fillRect(-8,-15,16,24);x.strokeStyle='#6b4a12';x.lineWidth=2.4;x.strokeRect(-8,-15,16,24);x.beginPath();x.moveTo(0,-15);x.lineTo(0,9);x.stroke();
  x.fillStyle='#5a3a12';x.beginPath();x.moveTo(-9,9);x.lineTo(9,9);x.lineTo(4,15);x.lineTo(-4,15);x.fill();x.restore()};
 const plant=(p)=>{if(nw()){const[a,b]=P(p.u,p.v,0);x.fillStyle='#2b124a55';x.beginPath();x.ellipse(a,b,A*.62,A*.31,0,0,7);x.fill();TRP.thing(x,'plant',a,b,A);return}
  const[px,py]=P(p.u,p.v,0),s=A/40;x.save();x.translate(px,py);x.scale(s,s);x.fillStyle='#0003';x.beginPath();x.ellipse(0,0,20,8,0,0,7);x.fill();
  for(let i=0;i<9;i++){const t=-Math.PI/2+(i-4)*.32,L=44+(i%3)*10;x.strokeStyle='#2f7a2a';x.lineWidth=2;x.fillStyle=i%2?'#3fa344':'#2e8a3a';x.save();x.translate(0,-30);x.rotate(t+Math.PI/2);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(10,-L*.5,0,-L);x.quadraticCurveTo(-10,-L*.5,0,0);x.fill();x.stroke();x.restore()}
  const g=x.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#8a4a1e');g.addColorStop(.5,'#c27a3a');g.addColorStop(1,'#7a3e14');x.fillStyle=g;x.beginPath();x.moveTo(-17,-32);x.lineTo(17,-32);x.lineTo(12,0);x.lineTo(-12,0);x.closePath();x.fill();x.fillStyle='#d9a93a';x.fillRect(-18,-34,36,5);x.fillStyle='#6b3a14';x.fillRect(-14,-18,28,3);x.restore()};
 const chair=(r,part)=>{/* ornate gold chair with purple tufted cushion. part: 'seat' or 'back' */
  const C=CH[r],dir=C.u<8?-1:1,bu=C.u+dir*.48;if(nw()){const[a,b]=P(C.u,C.v,0);if(part==='seat'){x.fillStyle='#2b124a55';x.beginPath();x.ellipse(a,b,A*.95,A*.48,0,0,7);x.fill();TRP.thing(x,'seat',a,b,A)}else TRP.thing(x,'back'+r,a,b,A);return}
  if(part==='seat'){for(const[du,dv]of[[-.42,-.45],[.42,-.45],[-.42,.45],[.42,.45]]){const[a1,b1]=P(C.u+du,C.v+dv,0),[,b2]=P(C.u+du,C.v+dv,.55);x.strokeStyle='#8a5a12';x.lineWidth=A*.09;x.beginPath();x.moveTo(a1,b1);x.lineTo(a1,b2);x.stroke();x.strokeStyle='#e0b04a';x.lineWidth=A*.035;x.stroke()}
   setFloor(x,.55);x.fillStyle='#b8862a';R2(x,C.u-.55,C.v-.55,1.1,1.1,.15);x.fill();x.fillStyle='#6a35b0';R2(x,C.u-.47,C.v-.47,.94,.94,.18);x.fill();x.fillStyle='#8550cf';R2(x,C.u-.38,C.v-.38,.6,.6,.18);x.fill();x.setTransform(dpr,0,0,dpr,0,0);return}
  const[px,py]=P(bu,C.v,0);x.save();x.setTransform(-A*dpr,A/2*dpr,0,-A*.85*dpr,px*dpr,py*dpr);
  x.translate(-C.v,0);
  x.fillStyle='#a8741e';x.beginPath();x.moveTo(C.v-.55,.5);x.lineTo(C.v-.55,1.8);x.quadraticCurveTo(C.v,2.35,C.v+.55,1.8);x.lineTo(C.v+.55,.5);x.closePath();x.fill();
  x.fillStyle='#e0b04a';x.beginPath();x.moveTo(C.v-.48,.55);x.lineTo(C.v-.48,1.76);x.quadraticCurveTo(C.v,2.26,C.v+.48,1.76);x.lineTo(C.v+.48,.55);x.closePath();x.fill();
  x.fillStyle='#6a35b0';x.beginPath();x.moveTo(C.v-.38,.62);x.lineTo(C.v-.38,1.7);x.quadraticCurveTo(C.v,2.12,C.v+.38,1.7);x.lineTo(C.v+.38,.62);x.closePath();x.fill();
  x.fillStyle='#4a2088';for(let i=0;i<3;i++)for(let j=0;j<3;j++){x.beginPath();x.arc(C.v-.22+i*.22,.85+j*.32,.035,0,7);x.fill()}
  x.fillStyle='#ffe08a';x.beginPath();x.arc(C.v,2.18,.07,0,7);x.fill();x.restore()};
 const tableDraw=()=>{const{u0,u1,v0,v1,h}=TB;
  if(nw()){x.save();setFloor(x,0);x.fillStyle='#2b124a60';R2(x,u0+.1,v0+.1,u1-u0+.25,v1-v0+.25,.3);x.fill();x.restore();TRP.thing(x,'table',...P((u0+u1)/2,(v0+v1)/2,0),A);screenOnTable('a');screenOnTable('b');x.setTransform(dpr,0,0,dpr,0,0);return}
  /* legs */for(const[u,v]of[[u0+.35,v1-.3],[u1-.35,v1-.3],[u1-.35,v0+.3]]){const[a1,b1]=P(u,v,0),[,b2]=P(u,v,h-.15);const g=x.createLinearGradient(a1-A*.12,0,a1+A*.12,0);g.addColorStop(0,'#3a1a55');g.addColorStop(.5,'#6a3a8a');g.addColorStop(1,'#2a1040');x.fillStyle=g;x.beginPath();x.moveTo(a1-A*.1,b1);x.lineTo(a1-A*.14,(b1+b2)/2);x.lineTo(a1-A*.09,b2);x.lineTo(a1+A*.09,b2);x.lineTo(a1+A*.14,(b1+b2)/2);x.lineTo(a1+A*.1,b1);x.closePath();x.fill();x.fillStyle='#d9a93a';x.fillRect(a1-A*.12,b1-A*.06,A*.24,A*.06);x.fillRect(a1-A*.12,(b1+b2)/2-A*.03,A*.24,A*.05)}
  /* front-left side (v=v1) and front-right side (u=u1) */
  const[p1x,p1y]=P(u0,v1,0);x.setTransform(A*dpr,A/2*dpr,0,-A*.85*dpr,(p1x-u0*A)*dpr,(p1y-u0*A/2)*dpr);x.fillStyle='#4a2268';x.fillRect(u0,h-.32,u1-u0,.32);x.fillStyle='#d9a93a';x.fillRect(u0,h-.33,u1-u0,.05);
  x.strokeStyle='#d9a93a';x.lineWidth=.03;x.beginPath();const cu=(u0+u1)/2;x.moveTo(cu-1.2,h-.05);x.quadraticCurveTo(cu,h-.55,cu+1.2,h-.05);x.stroke();x.beginPath();x.arc(cu,h-.2,.09,0,7);x.fillStyle='#e8bf55';x.fill();
  const[p2x,p2y]=P(u1,v0,0);x.setTransform(-A*dpr,A/2*dpr,0,-A*.85*dpr,(p2x+v0*A)*dpr,(p2y-v0*A/2)*dpr);x.fillStyle='#3a1a55';x.fillRect(v0,h-.32,v1-v0,.32);x.fillStyle='#d9a93a';x.fillRect(v0,h-.33,v1-v0,.05);
  /* top */setFloor(x,h);x.fillStyle='#c9952e';x.fillRect(u0-.08,v0-.08,u1-u0+.16,v1-v0+.16);const g=x.createLinearGradient(u0,v0,u1,v1);g.addColorStop(0,'#7a3a7a');g.addColorStop(.5,'#8e4a86');g.addColorStop(1,'#6a2f6e');x.fillStyle=g;x.fillRect(u0,v0,u1-u0,v1-v0);
  x.strokeStyle='#ffffff14';x.lineWidth=.025;for(let i=0;i<9;i++){x.beginPath();x.moveTo(u0,v0+.2+i*.26);for(let k=0;k<=12;k++)x.lineTo(u0+k*(u1-u0)/12,v0+.2+i*.26+Math.sin(k*1.3+i)*.04);x.stroke()}
  x.strokeStyle='#e0b04a';x.lineWidth=.04;x.strokeRect(u0+.12,v0+.12,u1-u0-.24,v1-v0-.24);
  /* the two trade screens lying on the table */screenOnTable('a');screenOnTable('b');x.setTransform(dpr,0,0,dpr,0,0)};
 const RAC={c:['#8accff','#2f74e0'],r:['#ffb478','#b3561c'],e:['#c99bff','#6229c9'],l:['#ffe98a','#e09a00'],m:['#ff8a8a','#c0182f'],u:['#ff9fdc','#ffe98a','#8dffcf','#9ad8ff','#c9a6ff'],n:['#b9c0d6','#7f88a6']};
 const screenOnTable=r=>{const mine=r===role,L=mine?T.mine:T.theirs,ok=mine?T.myok:T.theirok,ex=mine?T.myx:T.theirx,{v0,v1,h}=TB,uA=CH[r].u<8?TB.u0+.25:TB.u1-1.95,w=1.7,vv0=v0+.35,vv1=v1-.35;
  setFloor(x,h+.02);x.fillStyle='#b8862a';R2(x,uA-.06,vv0-.06,w+.12,vv1-vv0+.12,.12);x.fill();x.fillStyle='#16224a';R2(x,uA,vv0,w,vv1-vv0,.1);x.fill();
  const sl=(vv1-vv0-.2)/4;for(let i=0;i<4;i++){const id=L[i],vq=vv0+.1+i*sl;{const R=id&&(RAC[K.rarOf(id)]||RAC.n);if(R){const g=x.createLinearGradient(uA+.12,0,uA+.97,0);R.forEach((q,i)=>g.addColorStop(i/(R.length-1),q));x.fillStyle=g}else x.fillStyle='#2a3a72'}R2(x,uA+.12,vq+.03,.85,sl-.06,.06);x.fill();x.strokeStyle=id?'#ffffffb0':'#6f86c8';x.lineWidth=.02;x.stroke()}
  x.fillStyle=ex?'#2fa552':ok?'#6ee08a':'#e8a800';R2(x,uA+1.1,vv0+.15,.45,vv1-vv0-.3,.08);x.fill();
  x.setTransform(dpr,0,0,dpr,0,0);
  for(let i=0;i<4;i++){const id=L[i];if(!id)continue;const o=K.ITEMS.find(q=>q.id===id);if(!o)continue;const im=svgImg(K.itemSVG(o),ICON,id);const[px,py]=P(uA+.55,vv0+.1+i*sl+sl/2,h+.02);const s=A*.47;if(im)x.drawImage(im,px-s/2,py-s*.62,s,s)}
};
 const monkey=m=>{let px,py;[px,py]=P(m.u,m.v,m.s?.55:0);const kind=(m.eq||{}).kind,MH=A*2.5*(PKS[kind]||1),k=MH/162;
  if(!m.s){x.fillStyle='#0003';x.beginPath();x.ellipse(px,py,A*.42,A*.2,0,0,7);x.fill()}
  const R=N3R&&N3R.m[m.role],n3=R&&(m.s&&R.sit?R.sit:m.mv&&R.wk||R.st||R.po);const n3D=()=>{if(!n3){/* the first moment: the finished picture of the home screen and the lists stands there */try{if(!m.ph){const u=/href="(blob:[^"]+)"/.exec(N3.pic(m.eq));if(u){m.ph=new Image();m.ph.src=u[1]}}if(m.ph&&m.ph.complete&&m.ph.naturalWidth){const h=6.7*A*N3R.S,w=h*m.ph.naturalWidth/m.ph.naturalHeight;x.drawImage(m.ph,px-w/2,py-h*.866,w,h)}}catch(e){}return}
  /* the way it goes, on the floor and not on the screen */const f=m.yaw*Math.PI/180,k=(Math.round(Math.atan2(Math.sin(f),2*Math.cos(f))/(Math.PI/4))+8)%8,i=m.s&&n3===R.sit||n3===R.po?0:n3===R.wk?k*N3R.N+(tm*1.7%1*N3R.N|0):k;TRP.cell(x,n3,i,px,py,A*N3R.S,m.mv?1:1+Math.sin(tm*2.3+(m===meM?0:1.4))*.008)};
  const wq=m.mv?Math.round(Math.sin(tm*12)*2)*12:0,im=!N3R&&window.rotImg&&(rotImg(m.eq,null,m.yaw,0,1,m.s?24:wq)||rotImg(m.eq,null,m.yaw,0,1));
  x.save();const bob=m.mv?-Math.abs(Math.sin(tm*12))*A*.06:0;const d=m.dn&&window.__sd&&__sd.room(x,m.eq,m.dn,3.2-m.dnT,px,py+7*k,A*2.5/162);
  if(d){}else if(N3R)n3D();else if(im)x.drawImage(im,px-52*k,py-152*k+bob,104*k,162*k);else{x.fillStyle='#7a4a1e';x.beginPath();x.arc(px,py-MH*.6,MH*.22,0,7);x.fill()}
  x.restore();
  const ny=py-MH*.98;x.font=`800 ${Math.max(11,A*.32)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#1a0d2e';x.fillStyle=m===meM?'#9fe0ff':'#ffd23f';x.strokeText(m.nm,px,ny);x.fillText(m.nm,px,ny);
  if(m.emo&&m.emoT>0){const e=K.EMOTES.find(q=>q.id===m.emo);const im2=e&&svgImg(K.emoSVG(e),ICON,'emo:'+e.id);const s=A*1.05,bx=px+A*.55,by=ny-A*1.1-Math.max(0,m.emoT-2.2)*A;
   x.fillStyle='#fff';x.strokeStyle='#1a0d2e';x.lineWidth=2;x.beginPath();x.ellipse(bx,by,s*.62,s*.55,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(bx-s*.3,by+s*.42);x.lineTo(bx-s*.5,by+s*.75);x.lineTo(bx-s*.05,by+s*.5);x.fill();if(im2)x.drawImage(im2,bx-s*.45,by-s*.45,s*.9,s*.9)}
  else if(m.dn&&m.dnT>0){const bx=px+A*.6,by=ny-A*.9;x.font=`${A*.6}px sans-serif`;x.fillStyle='#ff4fa0';x.fillText('♪',bx,by-Math.sin(tm*6)*A*.15);x.fillStyle='#3b7bff';x.fillText('♫',bx+A*.45,by-A*.3+Math.cos(tm*6)*A*.15)}
  if(m.say&&m.sayT>0){x.font=`700 ${Math.max(11,A*.3)}px GalG,GalSans,sans-serif`;const t=m.say.length>26?m.say.slice(0,25)+'…':m.say,w=x.measureText(t).width+A*.4,by=ny-A*(m.emoT>0?2.3:.85);x.fillStyle='#fffffff0';R2(x,px-w/2,by-A*.42,w,A*.56,A*.2);x.fill();x.fillStyle='#1d2340';x.fillText(t,px,by-A*.03)}};
 const arrowTo=()=>{if(meM.s||ended)return;const C=CH[role],[px,py]=P(C.u,C.v,1.7);const b=Math.sin(tm*5)*A*.15;x.fillStyle='#ffd23f';x.strokeStyle='#3a2400';x.lineWidth=2;x.beginPath();x.moveTo(px,py+b);x.lineTo(px-A*.3,py-A*.4+b);x.lineTo(px+A*.3,py-A*.4+b);x.closePath();x.fill();x.stroke();
  x.font=`800 ${Math.max(10,A*.28)}px GalG,GalSans,sans-serif`;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#1a0d2e';x.lineWidth=3;x.strokeText('הכיסא שלך',px,py-A*.55+b);x.fillText('הכיסא שלך',px,py-A*.55+b)};
 const behindTable=m=>{const{u0,u1,v0,v1}=TB;return(m.v<v0+.05&&m.u>u0-.6&&m.u<u1+.6)||(m.u<u0+.05&&m.v>v0-.6&&m.v<v1+.6)||(m.u<u0&&m.v<v0)};
 const draw=()=>{x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#140a24';x.fillRect(0,0,W,H);
  if(!bg||nw()&&bgN<1+!!N3R.m.a.po+!!N3R.m.b.po){if(nw()&&!N3R.IM.hall)N3R.need();else buildBg()}if(bg)x.drawImage(bg,ox-bgA[0],oy-bgA[1],bg.width/dpr,bg.height/dpr);
  const items=[];for(const p of PLANTS)items.push({d:p.u+p.v,f:()=>plant(p),b:behindTable(p)});
  for(const r of['a','b']){const C=CH[r];const lo=C.u<8;items.push({d:C.u+C.v-.3,f:()=>chair(r,'seat'),b:lo});items.push({d:lo?C.u+C.v-.9:C.u+C.v-.2,f:()=>chair(r,'back'),b:lo})}
  for(const m of[meM,oM])if(m===meM||oM.seen)items.push({d:m.u+m.v+(m.s?.1:0),f:()=>monkey(m),b:behindTable(m)});
  const s1=items.filter(i=>i.b).sort((a,b)=>a.d-b.d),s2=items.filter(i=>!i.b).sort((a,b)=>a.d-b.d);
  for(const i of s1)i.f();tableDraw();for(const i of s2)i.f();
  for(const l of LAMPS)lamp(l);arrowTo();};
 /* ---------- movement ---------- */
 const keys={};const kd=e=>{if(document.activeElement===inp)return;const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d',A:'l',D:'r',W:'u',S:'d'}[e.key];if(k){keys[k]=e.type==='keydown';e.preventDefault()}};
 addEventListener('keydown',kd);addEventListener('keyup',kd);
 const DOOR=14.1,inDoor=(u,v)=>Math.abs(u-DOOR)<.7&&v>-1;
 const blocked=(u,v,m)=>{if(v<.55&&inDoor(u,v)&&u>.55&&u<U-.45)return false;if(u<.55||v<.55||u>U-.45||v>V-.45)return true;const{u0,u1,v0,v1}=TB;if(u>u0-.4&&u<u1+.4&&v>v0-.4&&v<v1+.4)return true;for(const r of['a','b']){const C=CH[r];if(Math.hypot(u-C.u,v-C.v)<.62&&!(m&&m.goSit===r))return true}
  for(const p of PLANTS)if(Math.hypot(u-p.u,v-p.v)<.5)return true;return false};
 const standUp=()=>{if(!meM.s)return;meM.s=0;const C=CH[role],d=C.u<8?-1:1;meM.u=C.u+d*.1;meM.v=C.v+1.05;panelDraw();hintDraw()};
 const sitDown=()=>{const C=CH[role];meM.s=1;meM.u=C.u;meM.v=C.v;meM.tu=null;meM.goSit=null;meM.mv=0;meM.yaw=CH[role].u<8?63:243;K.SFX.pop&&K.SFX.pop();panelDraw();hintDraw();net.pos(true)};
 cv.addEventListener('pointerdown',e=>{if(ended)return;const r=cv.getBoundingClientRect(),w=toW(e.clientX-r.left,e.clientY-r.top);
  const C=CH[role],O=CH[orole];if(Math.hypot(w.u-C.u,w.v-C.v)<1.1){if(!meM.s){meM.tu=C.u;meM.tv=C.v;meM.goSit=role}return}
  if(Math.hypot(w.u-O.u,w.v-O.v)<1.1){say(`זה הכיסא של ${oM.nm}`);return}
  if(w.v<1.2&&Math.abs(w.u-DOOR)<1.3){if(meM.s)standUp();meM.tu=DOOR;meM.tv=-.9;meM.goSit=null;meM.goOut=1;return}
  meM.goOut=0;if(meM.s)standUp();meM.tu=Math.max(.6,Math.min(U-.5,w.u));meM.tv=Math.max(.6,Math.min(V-.5,w.v));meM.goSit=null});
 const step=dt=>{let dx=0,dy=0;const kx=(keys.r?1:0)-(keys.l?1:0),ky=(keys.d?1:0)-(keys.u?1:0);
  if(kx||ky){if(meM.s)standUp();meM.tu=null;meM.goSit=null;dx=(kx/2+ky)*1;dy=(ky-kx/2)*1;const l=Math.hypot(dx,dy);dx/=l;dy/=l}
  else if(meM.tu!=null){const ex=meM.tu-meM.u,ey=meM.tv-meM.v,l=Math.hypot(ex,ey);if(l<.12){meM.tu=null;if(meM.goSit)sitDown()}else{dx=ex/l;dy=ey/l}}
  meM.mv=0;if(dx||dy){const sp=3.3*dt;let nu=meM.u+dx*sp,nv=meM.v+dy*sp;
   if(!blocked(nu,nv,meM)){meM.u=nu;meM.v=nv;meM.mv=1}else if(!blocked(nu,meM.v,meM)){meM.u=nu;meM.mv=1}else if(!blocked(meM.u,nv,meM)){meM.v=nv;meM.mv=1}else if(meM.goSit){meM.u=nu;meM.v=nv;meM.mv=1}else meM.tu=null;
   const sx=dx-dy,sy=(dx+dy)/2;meM.yaw=((Math.atan2(sx,sy)*180/Math.PI)+360)%360;
   if(meM.goSit&&Math.hypot(meM.u-CH[role].u,meM.v-CH[role].v)<.45)sitDown();
   if(meM.v<-.6&&!ended)leave()}
  /* the other monkey glides to its last sent spot */
  if(oM.tu!=null){const ex=oM.tu-oM.u,ey=oM.tv-oM.v,l=Math.hypot(ex,ey);if(l>4){oM.u=oM.tu;oM.v=oM.tv}else if(l>.03){const s=Math.min(l,Math.max(3.3,l*4)*dt);oM.u+=ex/l*s;oM.v+=ey/l*s;oM.mv=oM.s?0:1}else oM.mv=0}
  for(const m of[meM,oM]){m.emoT=Math.max(0,m.emoT-dt);m.sayT=Math.max(0,m.sayT-dt);if(m.dnT>0){m.dnT-=dt;if(m.dnT<=0)m.dn=null}}
  /* camera follows me, kept inside the room */
  const[fx,fy]=[(meM.u-meM.v)*A,(meM.u+meM.v)*A/2],minX=-V*A-20,maxX=U*A+20,minY=-WH*A*.85-20,maxY=(U+V)/2*A+20;let cx=W/2-fx,cy=(H-120)/2+A-fy;
  if(meM.s&&!panel.hidden){const pt=panel.getBoundingClientRect().top,top=70,[tx,ty]=[(8-5.5)*A,(8+5.5)*A/2-A*1.4];cx=W/2-tx;cy=(top+Math.max(top+A*3,pt-8))/2-ty}
  const rw=maxX-minX,rh=maxY-minY;cx=rw<=W?(W-rw)/2-minX:Math.min(-minX,Math.max(W-maxX,cx));cy=rh<=H-110?(H-110-rh)/2-minY:Math.min(-minY+50,Math.max(H-110-maxY,cy));
  ox+=(cx-ox)*Math.min(1,dt*6);oy+=(cy-oy)*Math.min(1,dt*6)};
 /* ---------- realtime (positions, emotes, dances, chat) ---------- */
 const net={ws:null,ok:false,ref:0,topic:'realtime:kofim-tr'+T0.n,hb:null,lastS:'',lastT:0,
  conn(){if(!alive||!window.WebSocket)return;let ws;try{ws=new WebSocket(K.SB_URL.replace('https://','wss://')+'/realtime/v1/websocket?apikey='+encodeURIComponent(K.SB_KEY)+'&vsn=1.0.0')}catch(e){return}net.ws=ws;
   ws.onopen=()=>{net.tx({topic:net.topic,event:'phx_join',payload:{config:{broadcast:{self:false,ack:false},presence:{key:''},private:false}}});clearInterval(net.hb);net.hb=setInterval(()=>net.tx({topic:'phoenix',event:'heartbeat',payload:{}}),25000)};
   ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}if(m&&m.topic===net.topic&&m.event==='phx_reply'&&m.payload&&m.payload.status==='ok'){net.ok=true;net.pos(true);net.send({t:'hi'});return}if(m&&m.event==='broadcast'&&m.payload)net.got(m.payload.payload)};
   ws.onclose=()=>{if(net.ws!==ws)return;net.ws=null;net.ok=false;clearInterval(net.hb);if(alive)setTimeout(()=>{if(alive&&!net.ws)net.conn()},2000)}},
  tx(o){const ws=net.ws;if(ws&&ws.readyState===1){o.ref=String(++net.ref);try{ws.send(JSON.stringify(o))}catch(e){}}},
  send(p){p.from=K.me;net.tx({topic:net.topic,event:'broadcast',payload:{type:'broadcast',event:'g',payload:p}})},
  pos(force){const s=[meM.u.toFixed(2),meM.v.toFixed(2),Math.round(meM.yaw),meM.s].join(',');const now=performance.now();if(!force&&s===net.lastS&&now-net.lastT<1500)return;if(!force&&now-net.lastT<110)return;net.lastS=s;net.lastT=now;net.send({t:'p',u:+meM.u.toFixed(2),v:+meM.v.toFixed(2),y:Math.round(meM.yaw),s:meM.s})},
  got(p){if(!p||p.from===K.me)return;if(p.t==='p'){if(!oM.seen){oM.seen=true;oM.u=p.u;oM.v=p.v}oM.tu=p.u;oM.tv=p.v;oM.yaw=p.y|0;oM.s=p.s?1:0}
   else if(p.t==='hi')net.pos(true);
   else if(p.t==='e'){oM.emo=String(p.id||'');oM.emoT=2.6;oM.dn=null}
   else if(p.t==='d'){dance(oM,String(p.id||''))}
   else if(p.t==='c'){const t=K.chatFilter(String(p.m||'')).slice(0,80);if(t){chatAdd(oM.nm,t,false);oM.say=t;oM.sayT=4}}
   else if(p.t==='r'||p.t==='x')refresh()},
  close(){clearInterval(net.hb);const ws=net.ws;net.ws=null;if(ws)try{ws.close()}catch(e){}}};
 net.conn();
 /* ---------- chat, emotes, dance ---------- */
 const chatAdd=(who,t,me,sys)=>{const d=document.createElement('div');if(sys){d.className='sys';d.textContent=t}else{d.className=me?'me':'';d.innerHTML=`<b>${E(who)}:</b> ${E(t)}`}msgs.appendChild(d);while(msgs.children.length>40)msgs.firstChild.remove();msgs.scrollTop=msgs.scrollHeight};
 const say=t=>chatAdd('',t,false,true);
 chatAdd('','לכו לכיסא שלכם כדי להתחיל',false,true);
 form.onsubmit=e=>{e.preventDefault();const t=K.chatFilter(String(inp.value||'').trim()).slice(0,80);if(!t)return;inp.value='';chatAdd(meM.nm,t,true);meM.say=t;meM.sayT=4;net.send({t:'c',m:t})};
 const emoBox=root.querySelector('.trEmo');{const L=(K.emoL()||[]).slice(0,6);emoBox.innerHTML=L.map(id=>{const e=K.EMOTES.find(q=>q.id===id);return e?`<button type="button" data-e="${E(id)}" title="${E(e.n||'')}">${K.emoSVG(e)}</button>`:''}).join('')}
 emoBox.onclick=e=>{const b=e.target.closest('[data-e]');if(!b)return;meM.emo=b.dataset.e;meM.emoT=2.6;meM.dn=null;K.SFX.pop&&K.SFX.pop();net.send({t:'e',id:meM.emo})};
 const dance=(m,id)=>{if(!/^dn_[a-z0-9_]+$/.test(id))id='dn_hop';m.dn=id;m.dnT=3.2;m.emoT=0};
 root.querySelector('.trDance').onclick=()=>{const id=(st.eq&&st.eq.dance)||'dn_hop';dance(meM,id);K.SFX.monkey&&K.SFX.monkey();net.send({t:'d',id})};
 /* ---------- the trade (server) ---------- */
 const hintDraw=()=>{if(ended||!meM.s){hint.hidden=true;return}hint.hidden=false;hint.textContent=!meM.s?'לחצו על הרצפה כדי ללכת, ועל הכיסא שלכם כדי לשבת ולהחליף':T.myx?`מחכים ל${oM.nm}`:T.myok&&T.theirok?'שניכם אישרתם! עכשיו מחליפים':T.myok?`מחכים ל${oM.nm}`:'לחצו על + כדי לשים פריט'};
 const tile=(id,ro,i)=>{if(!id)return`<button type="button" class="trS e${ro?' ro':''}" data-i="${i}">${ro?'':'+'}</button>`;const o=K.ITEMS.find(q=>q.id===id);const r=K.rarOf(id);return`<button type="button" class="trS${' r-'+(r||'n')}${ro?' ro':''}" data-i="${i}" title="${o?E(o.name):''}">${o?K.itemSVG(o):'?'}${ro?'':'<span class="x">✕</span>'}</button>`};
 const panelDraw=()=>{if(!meM.s||ended){panel.hidden=true;return}panel.hidden=false;const c=st.coins|0,rich=c>=300,both=T.myok&&T.theirok;
  panel.innerHTML=`<div class="trTab"><h4><b>אני נותן</b><span class="trF${rich?'':' no'}">${IC('ban')}300</span></h4><div class="trSl me">${[0,1,2,3].map(i=>tile(T.mine[i],T.myx,i)).join('')}</div>
   <div class="trBtns"><button type="button" class="trOk1${T.myok?' ok':''}"${T.myok||!rich||!(T.mine.length+T.theirs.length)?' disabled':''}>${T.myok?OK()+'אישרת':'אישור'}</button><button type="button" class="trEx${T.myx?' ok':''}"${!both||T.myx||!rich?' disabled':''}>${T.myx?'מחכים...':IC('swap')+'להחליף'}</button></div></div>
   <div class="trTab"><h4><b>${E(oM.nm)}</b><span class="trV${T.theirx||T.theirok?' y':''}">${T.theirx||T.theirok?OK()+'אישור':IC('clock')}</span></h4><div class="trSl">${[0,1,2,3].map(i=>tile(T.theirs[i],true,i)).join('')}</div></div>`;
  panel.querySelectorAll('.trSl.me .trS').forEach(b=>b.onclick=()=>{if(T.myx)return;const i=+b.dataset.i,id=T.mine[i];if(id){setMine(T.mine.filter(q=>q!==id))}else openPick()});
  const o1=panel.querySelector('.trOk1');o1.onclick=async()=>{o1.disabled=true;const r=await K.call('kofim_tr_ok',{p_n:T.n,p_coins:st.coins|0}).catch(()=>null);if(r==='coins')say('צריך לפחות 300 בננות לעמלה');else if(r==='empty')say('שימו לפחות פריט אחד בהחלפה');net.send({t:'r'});refresh()};
  const ex=panel.querySelector('.trEx');ex.onclick=async()=>{ex.disabled=true;const r=await K.call('kofim_tr_exec',{p_n:T.n,p_coins:st.coins|0}).catch(()=>null);net.send({t:'r'});if(r==='done'){finish('done')}else{if(r==='notready')say('צריך ששניכם תאשרו קודם');refresh()}}};
 let setBusy=false;
 const setMine=async L=>{if(setBusy)return;setBusy=true;T.mine=L;T.myok=T.theirok=T.myx=T.theirx=false;panelDraw();hintDraw();let r=await K.call('kofim_tr_set',{p_n:T.n,p_items:L}).catch(()=>null);
  if(r==='notown'){await K.sync();r=await K.call('kofim_tr_set',{p_n:T.n,p_items:L}).catch(()=>null)}
  setBusy=false;if(r==='locked')say('את הפריט הזה אי אפשר להחליף');else if(r==='notown')say('הפריט הזה כבר לא אצלך');else if(r==='theyown')say(onm+' כבר מחזיק בפריט הזה');else if(r!=='ok')say('לא הצלחנו לעדכן, נסו שוב');net.send({t:'r'});refresh()};
 const openPick=()=>{if(T.mine.length>=4)return;const have=st.owned.filter(id=>K.ITEMS.some(o=>o.id===id));const OO=new Set(T.oown||[]),ok=have.filter(id=>K.trOk(id)&&!T.mine.includes(id)&&!OO.has(id)),hv=have.filter(id=>K.trOk(id)&&!T.mine.includes(id)&&OO.has(id)),lk=have.filter(id=>!K.trOk(id));/* user 2026-12-15: you cannot offer an item the other player already has */
  const d=document.createElement('div');d.className='trPick';const it=id=>{const o=K.ITEMS.find(q=>q.id===id),r=K.rarOf(id);return`<button type="button" class="sitem${r?' rar r-'+r:''}" data-id="${E(id)}">${K.itemSVG(o)}<span class="nm">${o.name}</span>${r?`<span class="rarT">${K.RARN[r]}</span>`:''}</button>`};
  d.innerHTML=`<div class="card"><h3>בחרו פריט</h3><div class="g">${ok.map(it).join('')||'<p>אין לך עוד פריטים שאפשר להחליף</p>'}${hv.map(id=>{const o=K.ITEMS.find(q=>q.id===id);return`<div class="sitem lk">${K.itemSVG(o)}<span class="nm">${o.name}</span><span class="lkT">כבר יש ל${E(onm)}</span></div>`}).join('')}${lk.map(id=>{const o=K.ITEMS.find(q=>q.id===id);return`<div class="sitem lk">${K.itemSVG(o)}<span class="nm">${o.name}</span><span class="lkT">${IC('lock')}</span></div>`}).join('')}</div><button type="button" class="cl">סגירה</button></div>`;
  root.appendChild(d);d.querySelector('.cl').onclick=()=>d.remove();d.onclick=e=>{if(e.target===d){d.remove();return}const b=e.target.closest('[data-id]');if(!b)return;d.remove();K.SFX.click&&K.SFX.click();setMine([...T.mine,b.dataset.id].slice(0,4))}};
 let refBusy=false;
 const refresh=async()=>{if(!alive||ended||refBusy)return;refBusy=true;const L=await K.call('kofim_tr_get').catch(()=>null);refBusy=false;if(!alive||ended)return;const t=Array.isArray(L)&&L.find(q=>q.n===T.n);
  if(!t){if(Array.isArray(L))finish('cancel');return}if(!setBusy){const ch=JSON.stringify([t.mine,t.theirs,t.myok,t.theirok,t.myx,t.theirx])!==JSON.stringify([T.mine,T.theirs,T.myok,T.theirok,T.myx,T.theirx]);T=t;if(ch){panelDraw();hintDraw()}}
  if(t.st!=='open')finish(t.st==='done'?'done':t.st==='fail'?'fail:'+t.why:'cancel')};
 const poll=setInterval(refresh,1500);
 const finish=async why=>{if(ended)return;ended=true;panel.hidden=true;hintDraw();const got=T.theirs.slice(),gave=T.mine.slice();
  if(why==='done'){await K.sync();coinsDraw();K.SFX.win&&K.SFX.win()}
  const card=o=>{const r=K.rarOf(o.id);return`<div class="sitem${r?' rar r-'+r:''}">${K.itemSVG(o)}<span class="nm">${o.name}</span></div>`};const its=L=>L.map(id=>K.ITEMS.find(q=>q.id===id)).filter(Boolean).map(card).join('');
  const d=document.createElement('div');d.className='trEnd';
  d.innerHTML=`<div class="card">${why==='done'?`<h2>${IC('swap')}ההחלפה בוצעה!</h2>${got.length?`<p>קיבלת</p><div class="gg">${its(got)}</div>`:''}${gave.length?`<p>נתת</p><div class="gg">${its(gave)}</div>`:''}`
   :why==='fail:dup'?'<h2>ההחלפה לא בוצעה</h2><p>לאחד מכם כבר יש אחד מהפריטים שבהחלפה.</p>':why.startsWith('fail')?'<h2>ההחלפה לא בוצעה</h2><p>אחד הפריטים כבר לא נמצא אצל מי שהציע אותו.</p>':`<h2>ההחלפה בוטלה</h2><p>${E(oM.nm)} עזב את החדר.</p>`}<button type="button">חזרה</button></div>`;
  root.appendChild(d);d.querySelector('button').onclick=close};
 const close=()=>{if(!alive)return;alive=false;clearInterval(poll);net.close();removeEventListener('keydown',kd);removeEventListener('keyup',kd);removeEventListener('resize',fit);root.remove();bg=null;cv.width=cv.height=1;N3R&&N3R.close();document.body.classList.remove('trOn');K.done()};
 const leave=async()=>{if(ended){close();return}ended=true;net.send({t:'x'});await K.call('kofim_tr_cancel',{p_n:T.n}).catch(()=>{});net.send({t:'x'});close()};root.querySelector('.trLeave').onclick=leave;
 /* ---------- loop ---------- */
 addEventListener('resize',fit);fit();hintDraw();
 const loop=now=>{if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;tm+=dt;if(root.clientWidth!==W||root.clientHeight!==H)fit();step(dt);net.pos(false);
  const key=[ox.toFixed(1),oy.toFixed(1),meM.s,oM.s,oM.seen,meM.yaw|0,oM.yaw|0,meM.sayT>0,oM.sayT>0,T.mine,T.theirs,T.myok,T.theirok,T.myx,T.theirx,nw(),N3R?Object.keys(N3R.m.a).length+'/'+Object.keys(N3R.m.b).length:0].join(),mv=[meM,oM].some(m=>m.mv||m.dnT>0||m.emoT>0),since=now-drawn;
  if(key!==dKey||mv?since>(phone?30:14):since>98){drawn=now;dKey=key;draw()}requestAnimationFrame(loop)};let drawn=0,dKey='';const phone=matchMedia('(pointer:coarse)').matches;
 {const C=SP[role];const[fx,fy]=[(C.u-C.v)*A,(C.u+C.v)*A/2];ox=W/2-fx;oy=(H-120)/2+A-fy}
 requestAnimationFrame(loop);refresh();
 window.__trDbg={me:meM,o:oM,get T(){return T},sit:sitDown,close};
}
window.__GP=window.__GP||{};window.__GP.troom={open};
})();
