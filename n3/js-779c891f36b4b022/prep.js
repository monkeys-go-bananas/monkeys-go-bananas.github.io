/* the pictures of the monkeys, ordered ahead: MK.prep(outfit, size, rows of weapons, part) gives a promise of {o:{name:picture}, r:places}. The same order twice is made once.
   It runs in a worker; where a phone has no such worker it runs in the page, a few pictures in every frame */
import'./sprites.js';
const J=new Map();let W=null,n=0,bad=0,fq=[],fon=0;const wait=new Map();
const fall=async()=>{if(fon)return;fon=1;while(fq.length){const[j,ok]=fq.shift(),o={},cp=(k,c)=>{o[k]=c};let r=null;const h=globalThis.HQ;if(j.part==='geo'){ok({o:{},r:null});continue}if(j.part==='pic')o.pic=MK.pic(...j.a);else{const sh=j.part==='sheet',g=sh?MK.sheetG(j.q,j.o):MK.bakeG(j.q,j.K,j.guns,cp,j.part);for(;;){await new Promise(r=>requestAnimationFrame(r));const t=performance.now();globalThis.HQ=j.hq;let v,i=0;do v=g.next();while(!v.done&&++i<3&&performance.now()-t<6);globalThis.HQ=h;if(v.done){r=v.value;if(sh){o.pic=r.c;r={cw:r.cw,ch:r.ch,pts:r.pts,box:r.box}}break}}}ok({o,r})}fon=0;MK.close()};
const giveUp=()=>{if(bad)return;bad=1;if(W)W.terminate();W=null;for(const[,w]of wait)fq.push(w);wait.clear();fall()};
const boot=()=>{if(W||bad)return;try{if(typeof OffscreenCanvas==='undefined')throw 0;W=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});let ok=0;const t=setTimeout(()=>{if(!ok)giveUp()},8000);W.onmessage=e=>{const d=e.data;if(d.ready){ok=1;clearTimeout(t);return}const w=wait.get(d.id);if(!w)return;if(d.err){console.warn(d.err);giveUp();return}wait.delete(d.id);w[1]({o:Object.fromEntries(d.o),r:d.r})};W.onerror=e=>{e.preventDefault&&e.preventDefault();giveUp()}}catch(e){giveUp()}};
const ask=j=>new Promise(ok=>{j.id=++n;j.hq=j.hq||globalThis.HQ;boot();if(bad){fq.push([j,ok]);fall()}else{wait.set(j.id,[j,ok]);W.postMessage(j)}});
const key=(q,K,g,p)=>JSON.stringify([q,g,p]);
MK.prep=(q,K,guns,part)=>{const k=key(q,K,guns,part),o=J.get(k);if(o&&Math.abs(o.K/K-1)<.04)return o.p;const e={K,p:ask({q,K,guns,part})};J.set(k,e);e.p.then(v=>{e.v=v});return e.p};
/* a sheet for a mini-game (see sheetG): promise of {o:{pic},r:{cw,ch,pts}}. The same order twice is made once */
MK.prepSheet=(q,o)=>{const k='s'+JSON.stringify([q,o]),h=J.get(k);if(h)return h.p;const e={K:o.K,p:ask({q,o,part:'sheet'})};J.set(k,e);e.p.then(v=>{e.v=v});return e.p};
MK.prepPic=(...a)=>ask({part:'pic',a}).then(v=>v.o.pic);
/* the shapes of a dressed monkey, made in the background, so that the page never stops for them */
MK.prepShapes=(q,hq)=>ask({q,hq,part:'geo'}).then(v=>MK.takeShapes(v.o));
/* forget what a match has already taken */
MK.prepDrop=()=>{for(const e of J.values())if(e.v)for(const c of Object.values(e.v.o))c.close&&c.close();J.clear()};
MK.prepMode=()=>bad?'page':'worker';boot();
