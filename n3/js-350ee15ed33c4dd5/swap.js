/* quick change of clothes for any page that shows the turning monkey. Copy this file and swap-worker.js next to sprites.js.
     const S=SWAP();                     two small workers, each makes only its own half of the shapes
     await S.get(outfit,1.4)             the missing shapes of this outfit, in their final fineness, are in the page (nothing to do = at once). Newer calls go first
     S.ahead([outfit,...],1.4)           quietly, one small outfit at a time, while nobody waits; best one item in each outfit, so a tap never waits long behind it
     S.close()                           before a match: lets the workers go, the shapes in the page stay
   The page then calls view.set(outfit,1.4) once: the old look stands until the good one is ready, and no coarse stage is ever shown.
   Every shape is kept on its own (body, each part of each item), so a new mix of known items costs nothing */
import'./sprites.js';
const has=new Set(),key=(q,h)=>JSON.stringify([q.kind||'',h,...Object.keys(q).filter(k=>!/^(col|big|vol|dyn|kind)$/.test(k)&&q[k]).sort().map(k=>k+q[k])]);
globalThis.SWAP=(N=(navigator.hardwareConcurrency||4)>2?2:1)=>{let W=[],bad=0,id=0,left=[],on=0,dead=0,busy=0;const T={},P=new Map();
 const stop=()=>{for(const w of W)w.terminate();W=[]},fail=()=>{bad=1;stop();for(const p of P.values()){MKwarm(p.q,p.h);p.ok()}P.clear()},MKwarm=(q,h)=>{const o=globalThis.HQ;globalThis.HQ=h;try{MK.warm(q)}finally{globalThis.HQ=o}};
 const boot=()=>{if(W.length||bad)return;try{for(let i=0;i<N;i++){const w=new Worker(new URL('./swap-worker.js',import.meta.url),{type:'module'});w.onmessage=e=>{const d=e.data,p=P.get(d.id);if(!p)return;if(d.err){console.warn(d.err);fail();return}MK.takeShapes(Object.fromEntries(d.o));p.ms=Math.max(p.ms,d.ms);if(++p.n===N){P.delete(d.id);p.ok(p.ms)}};w.onerror=e=>{e.preventDefault&&e.preventDefault();fail()};w.postMessage({me:i,of:N});W.push(w)}}catch(e){fail()}};
 const ask=(q,h)=>new Promise(ok=>{boot();if(bad){MKwarm(q,h);ok(0);return}const p={q,h,ok,n:0,ms:0};P.set(++id,p);for(const w of W)w.postMessage({id,q,h})});
 const S={T,mode:()=>bad?'page':'workers '+N,ready:(q,h)=>has.has(key(q,h)),
  async get(q,h){const k=key(q,h);if(has.has(k))return 0;const t=performance.now();busy++;try{T.make=await ask(q,h);T.wait=performance.now()-t;if(!dead)has.add(k)}finally{busy--}return T.wait},
  async ahead(L,h){left=L.filter(q=>!has.has(key(q,h)));if(on)return;on=1;while(left.length&&!dead){if(busy){await new Promise(r=>setTimeout(r,60));continue}const q=left.shift(),k=key(q,h);if(has.has(k))continue;await ask(q,h);if(!dead)has.add(k);await new Promise(r=>setTimeout(r,30))}on=0},
  /* many clothes were tried: everything that isn't worn now is forgotten, here and in the workers. keep = view.uses() */
  reset(keep){if(busy||P.size)return 0;left=[];stop();has.clear();MK.trim(keep);return 1},
  close(){dead=1;left=[];stop();for(const p of P.values())p.ok();P.clear()}};boot();return S};
globalThis.MK.swap=globalThis.SWAP;
