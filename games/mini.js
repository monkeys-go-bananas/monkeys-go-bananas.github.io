/* SMALL MONKEY (user 2026-12-26): games where the monkeys are tiny on the screen show a simple monkey: the player's real monkey (kind, colours, worn items, every angle) with the
   small details melted into a few flat colours, a dark outline, big eyes and a simple mouth. Shared by all games.
   MINI.rot(eq,fur,yaw,head,arms,walk,one,mood) is called like rotImg and gives a picture with the same measures (104 x 162 units, or the 90 x 90 head crop; 1.5 pixels a unit), null until it is ready.
   mood: 'g0' / 'g1' = the guilty face (eyes to the left / right). MINI.warm(list of eq,fur) prepares all 24 angles early, one at a time. */
(()=>{
const R=1.5,W=156,H=243,VX=-52,VY=-90,OL='#20131a',C=new Map(),WAIT=new Map(),Q=[];let on=0,fresh=8;
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* a few flat colours: the picture's most different common colours, then every spot takes the colour that rules its surroundings */
const simple=function*(im){const c=cvs(W,H),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,W,H);const D=x.getImageData(0,0,W,H),d=D.data,N=W*H,hist=new Map();
 for(let i=0;i<N;i++){const o=i*4;if(d[o+3]<140)continue;const k=(d[o]>>4)<<8|(d[o+1]>>4)<<4|d[o+2]>>4;let h=hist.get(k);if(!h)hist.set(k,h=[0,0,0,0]);h[0]++;h[1]+=d[o];h[2]+=d[o+1];h[3]+=d[o+2]}
 const L=[...hist.values()].map(h=>[h[1]/h[0],h[2]/h[0],h[3]/h[0],h[0]]);if(!L.length)return c;const ds=(a,b)=>{const r=a[0]-b[0],g=a[1]-b[1],u=a[2]-b[2];return 2*r*r+4*g*g+3*u*u};
 let P=[L.reduce((a,b)=>b[3]>a[3]?b:a)];const md=L.map(l=>ds(l,P[0]));while(P.length<9){let b=-1,bv=0;for(let i=0;i<L.length;i++){const v=Math.sqrt(L[i][3])*md[i];if(v>bv){bv=v;b=i}}if(b<0||md[b]<2600)break;P.push(L[b]);for(let i=0;i<L.length;i++)md[i]=Math.min(md[i],ds(L[i],L[b]))}
 yield;const near=l=>{let b=0,v=1e12;for(let k=0;k<P.length;k++){const q=ds(l,P[k]);if(q<v){v=q;b=k}}return b};
 for(let n=0;n<3;n++){const S=P.map(()=>[0,0,0,0]);for(const l of L){const s=S[near(l)];s[0]+=l[0]*l[3];s[1]+=l[1]*l[3];s[2]+=l[2]*l[3];s[3]+=l[3]}P=P.map((p,k)=>S[k][3]?[S[k][0]/S[k][3],S[k][1]/S[k][3],S[k][2]/S[k][3]]:p)}
 const K=P.length,lut=new Int8Array(4096).fill(-1),lab=new Int8Array(N).fill(-1);
 for(let i=0;i<N;i++){const o=i*4;if(d[o+3]<110)continue;const k=(d[o]>>4)<<8|(d[o+1]>>4)<<4|d[o+2]>>4;if(lut[k]<0)lut[k]=near([d[o],d[o+1],d[o+2]]);lab[i]=lut[k]}
 yield;/* very dark colours are mostly thin drawing lines: they count less, so lines disappear and dark clothes stay */
 const wt=P.map(p=>p[0]+p[1]+p[2]<150?.72:1),best=new Float32Array(N),win=new Int8Array(N),A=new Uint8Array(N),B=new Uint8Array(N),r=2;
 for(let k=0;k<K;k++){for(let y=0;y<H;y++){let s=0;const o=y*W;for(let q=0;q<r;q++)s+=lab[o+q]===k?1:0;for(let q=0;q<W;q++){if(q+r<W&&lab[o+q+r]===k)s++;if(q-r-1>=0&&lab[o+q-r-1]===k)s--;A[o+q]=s}}
  for(let q=0;q<W;q++){let s=0;for(let y=0;y<r;y++)s+=A[y*W+q];for(let y=0;y<H;y++){if(y+r<H)s+=A[(y+r)*W+q];if(y-r-1>=0)s-=A[(y-r-1)*W+q];B[y*W+q]=s}}
  const w=wt[k];for(let i=0;i<N;i++){const v=B[i]*w;if(v>best[i]){best[i]=v;win[i]=k}}yield}
 /* the dark outline: every empty spot near the monkey */A.fill(0);for(let y=0;y<H;y++){let s=0;const o=y*W;for(let q=0;q<r;q++)s+=lab[o+q]>=0?1:0;for(let q=0;q<W;q++){if(q+r<W&&lab[o+q+r]>=0)s++;if(q-r-1>=0&&lab[o+q-r-1]>=0)s--;A[o+q]=s}}
 for(let q=0;q<W;q++){let s=0;for(let y=0;y<r;y++)s+=A[y*W+q];for(let y=0;y<H;y++){if(y+r<H)s+=A[(y+r)*W+q];if(y-r-1>=0)s-=A[(y-r-1)*W+q];B[y*W+q]=s}}yield;
 for(let i=0;i<N;i++){const o=i*4;if(lab[i]<0){d[o]=32;d[o+1]=19;d[o+2]=26;d[o+3]=Math.min(255,B[i]*44);continue}const p=P[win[i]];d[o]=p[0];d[o+1]=p[1];d[o+2]=p[2];d[o+3]=255}
 x.putImageData(D,0,0);return c};
const NOF=new Set(['cyborg']),/* hats that cover the eyes: no eyes are drawn on them (all 55 hats checked 2026-12-26) */HID=new Set(['kn_helm']);
/* the face: big and simple, on the round head (centre 0,-10) at its angle; not over glasses or masks */
const face=(x,eq,yaw,mood)=>{const a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);if(c<-.3||NOF.has(eq.kind))return;const IT=(window.__KX||{}).ITEMS||[],mask=/pc/.test(eq.gg||'')||eq.neck&&IT.some(o=>o.id===eq.neck&&(o.face||o.beard)),
  at=(X,Y,z=24)=>[X*c+z*s,Y,Math.max(0,Math.min(1,(-X*s+z*c)/15))],g=mood==='g0'?-1:mood==='g1'?1:0,hid=eq.eyes||HID.has(eq.hat),sc=MINI.sc(eq);x.save();x.translate(0,69);x.scale(sc,sc);x.translate(0,-69);x.lineCap=x.lineJoin='round';
 if(mood){for(const m of[-1,1]){const q=at(m*15,-1,20);if(q[2]<=.1)continue;x.fillStyle='#ff3b30b0';x.beginPath();x.ellipse(q[0],q[1],6.5*q[2],5,0,0,7);x.fill()}}
 if(!hid)for(const m of[-1,1]){const q=at(m*8.8,-13.5);if(q[2]<=.12)continue;const w=(mood?7:6.2)*q[2],h=mood?7.8:6.6;x.fillStyle='#fff';x.strokeStyle=OL;x.lineWidth=1.7;x.beginPath();x.ellipse(q[0],q[1],w,h,0,0,7);x.fill();x.stroke();
   x.fillStyle='#120a0c';x.beginPath();x.ellipse(q[0]+(mood?g*3.1:s*1.6)*q[2],q[1]+(mood?1.6:.6),(mood?3.3:3.9)*q[2],mood?3.5:4.4,0,0,7);x.fill();if(!mood){x.fillStyle='#fff';x.beginPath();x.arc(q[0]+(1.4+s)*q[2],q[1]-1.4,1.35*q[2],0,7);x.fill()}}
 if(mood&&!mask){const L=[at(-7,2),at(7,2)];for(const m of[-1,1]){const p=at(m*3.6,-27),q=at(m*14.5,-21.5);if(q[2]>.1&&!hid){x.strokeStyle=OL;x.lineWidth=2.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}}
  if(L[0][2]>.1&&L[1][2]>.1){const w=L[1][0]-L[0][0];x.fillStyle='#fff';x.strokeStyle=OL;x.lineWidth=1.7;x.beginPath();x.roundRect(L[0][0]-1,1.4,w+2,7.4,3.4);x.fill();x.stroke();x.lineWidth=1.1;x.beginPath();x.moveTo(L[0][0]-1,5.1);x.lineTo(L[1][0]+1,5.1);for(const k of[.27,.5,.73]){x.moveTo(L[0][0]+w*k,1.6);x.lineTo(L[0][0]+w*k,8.6)}x.stroke()}
 }else if(!mask){const p=at(-5.5,5.6,25),q=at(5.5,5.6,25),m=at(0,8.4,26);if(m[2]>.15){x.strokeStyle=OL;x.lineWidth=1.8;x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(m[0],m[1]+1.4,q[0],q[1]);x.stroke()}}
 if(mood){const q=[23*c+4*s,-24];x.fillStyle='#7fd8ff';x.strokeStyle='#0d4a78';x.lineWidth=1.3;x.beginPath();x.moveTo(q[0],q[1]-8);x.quadraticCurveTo(q[0]+5.4,q[1]+.5,q[0],q[1]+3.4);x.quadraticCurveTo(q[0]-5.4,q[1]+.5,q[0],q[1]-8);x.fill();x.stroke()}x.restore()};
const key=(eq,fur,b,arms,walk)=>(fur||'')+'|'+b+'|'+(arms?1:0)+'|'+(walk||0)+'|'+JSON.stringify(eq||{});
const out=(o,eq,b,head,mood)=>{o.u=performance.now();const k=(head?1:0)+(mood||'');let c=o.p[k];if(c)return c;const w=head?90:104,h=head?90:162,z=R,vx=head?-45:VX,vy=head?-68:VY;c=cvs(w*z,h*z);const x=c.getContext('2d',{willReadFrequently:true});x.scale(z,z);x.translate(-vx,-vy);x.drawImage(o.c,VX,VY,104,162);face(x,eq||{},b*15,mood);return o.p[k]=c};
const pump=()=>{if(on)return;on=1;const go=()=>{/* small bites of at most 4 ms, so a running game does not stutter; the first pictures of a game come faster */const f=Q[0];if(!f){on=0;fresh=Math.max(fresh,4);return}const mx=fresh>0?12:4;let d=true;const t=performance.now();try{do d=f.next().done;while(!d&&performance.now()-t<mx)}catch(e){}if(d)Q.shift();setTimeout(go,fresh>0?1:6)};setTimeout(go,0)};
/* trim(b): at most b bytes of pictures, the longest unused go first, nothing used in the last 15 seconds */
const mem1=o=>{let b=0;if(o.c){b=W*H*4;for(const k in o.p)b+=o.p[k].width*o.p[k].height*4}return b},trim=(max=16e6)=>{const t=performance.now()-15e3,L=[...C];let b=0;for(const q of L)b+=mem1(q[1]);if(b<=max)return;L.sort((p,q)=>p[1].u-q[1].u);for(const[k,o]of L){if(b<=max||o.u>t)break;if(o.ok){b-=mem1(o);C.delete(k)}}};
const make=(k,eq,fur,b,arms,walk)=>{const o={ok:0,p:{},u:performance.now()};C.set(k,o);if(C.size>240&&C.size%20===0)trim(26e6);let im=null;
 const go=function*(){if(!im){if(!window.rotSVG){C.delete(k);return}const i=new Image();i.onload=()=>{im=i;Q.unshift(go());pump()};i.onerror=()=>C.delete(k);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(rotSVG(eq,fur,b,0,arms,walk,W,H));return}
  let c;try{c=yield*simple(im)}catch(e){c=cvs(W,H);c.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,W,H)}
  o.c=c;o.ok=1;im=null;fresh--};Q.unshift(go())/* the newest wish first */;pump();return o};
const rot=(eq,fur,yw,head,arms,walk,one,mood)=>{const b=((Math.round(yw/15)%24)+24)%24,k=key(eq,fur,b,arms,walk);let o=C.get(k);if(o&&o.ok)return out(o,eq,b,head,mood);if(!o)make(k,eq,fur,b,arms,walk);
 /* until this angle is ready: the nearest ready one */for(let d=1;d<7;d++)for(const q of[b+d,b-d]){const e=C.get(key(eq,fur,((q%24)+24)%24,arms,walk));if(e&&e.ok)return out(e,eq,((q%24)+24)%24,head,mood)}return null};
const warm=(L,arms)=>{for(const d of[0,6,18,12,3,21,9,15,1,2,4,5,7,8,10,11,13,14,16,17,19,20,22,23].reverse())for(const[eq,fur]of L){const k=key(eq,fur,d,arms,0);if(!C.has(k))make(k,eq,fur,d,arms,0)}};
const hq=(eq,noGear)=>{const q={kind:eq.kind,skin:eq.skin};if(!noGear)for(const k of['hat','eyes','neck','gg'])if(eq[k])q[k]=eq[k];return q};
/* only the head, called like mhead (yaw 0) or mheadSide (yaw 90, a = turned by); false = not ready */
const head=(x,cx,cy,r,fur,eqIn,noGear,yaw=0,a=0)=>{let eq=eqIn||((window.__KX||{}).state||{}).eq||{};const q=hq(eq,noGear);const c=rot(q,fur||null,yaw,0,0,0,1);if(!c)return false;const s=MINI.sc(eq),k=r/26/s,cut=Math.round((90+69-52*s)*R);
 x.save();x.translate(cx,cy);if(a)x.rotate(a);x.drawImage(c,0,0,W,cut,-52*k,-(159-79*s)*k,104*k,cut/R*k);x.restore();return true};
addEventListener('picslost',()=>{C.clear();fresh=8});
window.MINI={trim,rot,head,warm,/* prepares a head before the game draws it (some games paint it only once) */warmHead:(eq,fur,yaw=0)=>{rot(hq(eq||{}),fur||null,yaw,0,0,0,1)},/* the ready angle nearest to yaw in steps of 15 degrees, -1 = none yet; asks for the exact one */near:(eq,fur,yw,arms,walk)=>{const b=((Math.round(yw/15)%24)+24)%24;if(!C.has(key(eq,fur,b,arms,walk)))make(key(eq,fur,b,arms,walk),eq,fur,b,arms,walk);for(let d=0;d<13;d++)for(const q of[b+d,b-d]){const z=((q%24)+24)%24,e=C.get(key(eq,fur,z,arms,walk));if(e&&e.ok)return z}return -1},/* small kinds (pygmy...) are drawn smaller, standing on y 69 */sc:eq=>(((window.__KX||{}).KIND||{})[(eq||{}).kind]||{}).sc||1,
 /* true = this exact angle is ready, not a neighbour */has:(eq,fur,yw,arms,walk)=>{const o=C.get(key(eq,fur,((Math.round(yw/15)%24)+24)%24,arms,walk));return!!(o&&o.ok)},left:()=>Q.length,/* bytes of all kept pictures */mem:()=>{let b=0;for(const o of C.values())if(o.c){b+=W*H*4;for(const k in o.p)b+=o.p[k].width*o.p[k].height*4}return b}};
})();
