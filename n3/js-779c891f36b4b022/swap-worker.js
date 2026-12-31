/* makes a share of the shapes of a dressed monkey: a shape belongs to this worker by its name, the others are left out (an empty stand-in) */
import'./sprites.js';import{geo}from'./monkey.js';
let me=0,of=1,q=[],on=0;const sent=new Set(),hash=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;return(h>>>0)%of};
globalThis.BAKED=(k,T)=>{if(hash(k)===me)return null;const g=new T.BufferGeometry();for(const[n,z]of[['position',3],['normal',3],['ao',1]])g.setAttribute(n,new T.BufferAttribute(new Float32Array(3*z),z));g.setIndex(new T.BufferAttribute(new Uint16Array([0,1,2]),1));g.n=0;g.not=1;return g};
/* the newest order first: a finger that already moved on doesn't wait for what it left */
const go=async()=>{if(on)return;on=1;while(q.length){const j=q.pop(),t=performance.now();try{globalThis.HQ=j.h;MK.warm(j.q);const o=[],end='@'+j.h;for(const[k,g]of geo)if(!g.not&&k.endsWith(end)&&!sent.has(k)){sent.add(k);o.push([k,{p:g.attributes.position.array,n:g.attributes.normal.array,a:g.attributes.ao.array,i:g.index.array}])}
 /* copies, not handed over: a later monkey here reads the same shapes again (tuck in items/cloth.js) */postMessage({id:j.id,o,ms:performance.now()-t})}catch(e){postMessage({id:j.id,err:String(e&&e.stack||e)})}await new Promise(r=>setTimeout(r,0))}on=0};
onmessage=e=>{const d=e.data;if(d.of){me=d.me;of=d.of;return}q.push(d);go()};
