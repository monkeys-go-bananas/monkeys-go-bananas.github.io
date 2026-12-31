/* Shared graphics-card renderer (WebGL2, own code, no library) for the mini-games, 2026-12-22.
   A game keeps its rules and its 2D drawing; when GFX.make returns a renderer the game describes each frame with sprites, lights and particles instead.
   The game's own canvas stays on top: it takes the touches and shows the on-screen texts. ok=false (no WebGL2, context lost, too slow) = the game goes back to its 2D drawing. */
(()=>{
const VS=`#version 300 es
layout(location=0) in vec2 aP;layout(location=1) in vec2 aT;layout(location=2) in vec4 aC;layout(location=3) in vec4 aK;
uniform vec2 uQ;out vec2 vT;out vec4 vC;out vec2 vK;out vec2 vL;
void main(){vec2 p=aP/uQ*2.;gl_Position=vec4(p.x-1.,1.-p.y,0.,1.);vT=aT;vC=aC;vK=aK.xy;vL=gl_Position.xy*.5+.5;}`;
/* colour is premultiplied; alpha 0 in the colour = additive light. vK.x how much the light map counts, vK.y white flash */
const FS=`#version 300 es
precision mediump float;uniform sampler2D uT,uM;in highp vec2 vT;in vec4 vC;in vec2 vK;in vec2 vL;out vec4 o;
void main(){vec4 c=texture(uT,vT)*vC;vec3 l=min(texture(uM,vL).rgb*2.,vec3(1.5));c.rgb*=mix(vec3(1.),l,vK.x);c.rgb=mix(c.rgb,vec3(c.a),vK.y);o=c;}`;
/* start of every full-area shader a game adds: vT = 0..1 over the area, uR = the area in the game's own units (x,y,w,h), uM = light map, uTm = seconds */
const HEAD=`#version 300 es
precision highp float;uniform sampler2D uT,uM;uniform vec4 uR,uA,uB,uC;uniform float uTm;in vec2 vT;in vec2 vL;out vec4 o;
float net(vec2 p,float t){float a=sin(p.x+t+sin(p.y*1.3+t*.7)*1.4),b=sin(p.y*1.1-t*.8+sin(p.x*.9-t*.5)*1.6);return pow(1.-abs(a+b)*.5,5.);}
`;
/* sprites with no lamp light and no flash */
const FS0=`#version 300 es
precision mediump float;uniform sampler2D uT;in highp vec2 vT;in vec4 vC;out vec4 o;void main(){o=texture(uT,vT)*vC;}`;
/* STACK: big pictures lying on each other, blended in one pass from the front to the back; what is fully hidden is not read at all.
   sig = one letter pair for each layer from the back: g colour only, p picture (may repeat), s sprite; capital = lamp light counts */
const stackSrc=sig=>{let n=0,c='',tx='';const L=sig.split(','),lit=/[A-Z]/.test(sig);L.forEach((k,i)=>{const v=j=>`uV[${i*7+j}]`,g=k[0].toLowerCase(),t=k.slice(1);
  c=`{float s=dot(${v(0)}.xyz,p),t=dot(${v(1)}.xyz,p);vec4 e=${v(2)};if(T>.004&&s>=e.x&&s<e.y&&t>=e.z&&t<e.w){vec4 k=${g==='g'?`mix(${v(4)},${v(5)},t)`:`textureLod(uS${t},${v(3)}.xy+${g==='p'?'fract(vec2(s,t))':'vec2(s,t)'}*${v(3)}.zw,0.)*mix(${v(4)},${v(5)},t)`};${k[0]!==g?`k.rgb*=mix(vec3(1.),l,${v(6)}.x);`:''}a+=T*k.rgb;T*=1.-k.a;}}\n`+c;if(t!=='')n=Math.max(n,+t+1)});
 for(let i=0;i<n;i++)tx+=`uniform sampler2D uS${i};`;
 return tx+`uniform vec4 uV[${L.length*7}];void main(){vec3 p=vec3(uR.xy+vT*uR.zw,1.),a=vec3(0.);float T=1.;${lit?'vec3 l=min(texture(uM,vL).rgb*2.,vec3(1.5));':''}\n${c}o=vec4(a,1.-T);}`};
const TAU=6.28318,R=Math.random,rn=(a,b)=>a+R()*(b-a),hx=h=>typeof h==='number'?h:parseInt(h.slice(1).length===3?h.slice(1).replace(/./g,'$&$&'):h.slice(1,7),16);
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const AT=2048,FULL={u:0,v:0,U:1,V:1};

/* small sprites every game can use, drawn once in code */
let BASE=null;const base=()=>{if(BASE)return BASE;const c=cvs(1024,640),ax=c.getContext('2d'),C={};let sx=2,sy=2,sh=0;
 const cell=(k,w,h,fn)=>{if(sx+w+2>1024){sx=2;sy+=sh+4;sh=0}ax.save();ax.beginPath();ax.rect(sx,sy,w,h);ax.clip();ax.translate(sx,sy);fn(ax,w,h);ax.restore();C[k]={u:sx/AT,v:sy/AT,U:(sx+w)/AT,V:(sy+h)/AT,w,h};sx+=w+4;sh=Math.max(sh,h)};
 const rad=(x,r,st,cx=r,cy=r)=>{const q=x.createRadialGradient(cx,cy,0,cx,cy,r);for(const [a,c2] of st)q.addColorStop(a,c2);x.fillStyle=q;x.fillRect(cx-r,cy-r,r*2,r*2)};
 cell('px',8,8,x=>{x.fillStyle='#fff';x.fillRect(0,0,8,8)});{const q=C.px,u=(q.u+q.U)/2,v=(q.v+q.V)/2;q.u=q.U=u;q.v=q.V=v}
 cell('glow',128,128,x=>rad(x,64,[[0,'#fff'],[.18,'#ffffffb0'],[.45,'#ffffff40'],[.75,'#ffffff0c'],[1,'#fff0']]));
 cell('disc',96,96,x=>{x.fillStyle='#fff';x.beginPath();x.arc(48,48,46,0,7);x.fill()});
 cell('soft',96,96,x=>rad(x,48,[[0,'#fff'],[.4,'#ffffffc0'],[.75,'#ffffff40'],[1,'#fff0']]));
 cell('puff',128,128,x=>{const r=seeded(77);for(let i=0;i<26;i++){const a=r()*TAU,d=r()*30,q=16+r()*18;rad(x,q,[[0,'#ffffff55'],[.6,'#ffffff30'],[1,'#fff0']],64+Math.cos(a)*d,64+Math.sin(a)*d)}});
 cell('fire',128,128,x=>{const r=seeded(31);rad(x,46,[[0,'#fff'],[.5,'#ffffffa0'],[1,'#fff0']],64,64);for(let i=0;i<18;i++){const a=r()*TAU,d=18+r()*22,q=9+r()*13;rad(x,q,[[0,'#ffffffb0'],[.7,'#ffffff50'],[1,'#fff0']],64+Math.cos(a)*d,64+Math.sin(a)*d)}});
 cell('ring',128,128,x=>{const q=x.createRadialGradient(64,64,40,64,64,63);q.addColorStop(0,'#fff0');q.addColorStop(.55,'#ffffff60');q.addColorStop(.82,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,128,128)});
 cell('thin',128,128,x=>{x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(64,64,59,0,7);x.stroke()});
 cell('streak',128,24,x=>{for(let y=0;y<24;y++){const f=Math.pow(1-Math.abs(y-11.5)/12,2),q=x.createLinearGradient(0,0,128,0);q.addColorStop(0,'#fff0');q.addColorStop(.85,`rgba(255,255,255,${f})`);q.addColorStop(1,`rgba(255,255,255,${f*.4})`);x.fillStyle=q;x.fillRect(0,y,128,1)}});
 cell('beam',64,64,x=>{for(let y=0;y<64;y++){x.fillStyle=`rgba(255,255,255,${Math.pow(1-Math.abs(y-31.5)/32,2)})`;x.fillRect(0,y,64,1)}});{const q=C.beam;q.u=q.U=(q.u+q.U)/2}
 cell('flash',128,96,x=>{x.translate(20,48);const q=x.createRadialGradient(0,0,0,0,0,104);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ffffffd0');q.addColorStop(1,'#fff0');x.fillStyle=q;for(const [a,l,w] of[[0,104,13],[.42,62,9],[-.42,62,9],[.95,38,8],[-.95,38,8]]){x.save();x.rotate(a);x.beginPath();x.moveTo(0,-w);x.quadraticCurveTo(l*.5,-w*.8,l,0);x.quadraticCurveTo(l*.5,w*.8,0,w);x.fill();x.restore()}x.beginPath();x.arc(0,0,17,0,7);x.fill()});
 cell('ban',64,48,x=>{x.lineJoin='round';x.fillStyle='#ffd83a';x.strokeStyle='#8a6200';x.lineWidth=4;x.beginPath();x.moveTo(6,12);x.quadraticCurveTo(12,42,40,40);x.quadraticCurveTo(54,38,58,26);x.quadraticCurveTo(38,32,26,20);x.quadraticCurveTo(18,12,14,6);x.closePath();x.stroke();x.fill();x.strokeStyle='#fff3a0';x.lineWidth=3;x.beginPath();x.moveTo(14,18);x.quadraticCurveTo(22,34,42,35);x.stroke();x.fillStyle='#6b4a10';x.fillRect(5,5,9,7)});
 cell('chunk',40,40,x=>{x.fillStyle='#fff0b0';x.strokeStyle='#c99a1a';x.lineWidth=4;x.beginPath();x.arc(20,20,14,0,7);x.fill();x.stroke()});
 cell('leaf',40,24,x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(3,12);x.quadraticCurveTo(18,-2,37,12);x.quadraticCurveTo(18,26,3,12);x.fill();x.strokeStyle='#0005';x.lineWidth=2;x.beginPath();x.moveTo(5,12);x.lineTo(33,12);x.stroke()});
 cell('plank',48,16,x=>{x.fillStyle='#b07a44';x.strokeStyle='#3a2210';x.lineWidth=3;x.beginPath();x.moveTo(3,5);x.lineTo(40,2);x.lineTo(45,8);x.lineTo(41,13);x.lineTo(5,13);x.closePath();x.fill();x.stroke()});
 cell('star',64,64,x=>{x.translate(32,32);x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-TAU/4,q=i%2?12:29;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill()});
 cell('flake',48,48,x=>{x.translate(24,24);x.strokeStyle='#fff';x.lineWidth=3;x.lineCap='round';for(let i=0;i<6;i++){x.rotate(TAU/6);x.beginPath();x.moveTo(0,0);x.lineTo(0,-20);x.moveTo(-5,-15);x.lineTo(0,-10);x.lineTo(5,-15);x.stroke()}});
 cell('bub',160,160,x=>{const q=x.createRadialGradient(80,80,30,80,80,78);q.addColorStop(0,'#ffffff08');q.addColorStop(.7,'#ffffff1c');q.addColorStop(.93,'#ffffffc0');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,160,160);x.beginPath();x.arc(80,80,72,0,7);x.clip();x.strokeStyle='#ffffff38';x.lineWidth=2;const s=15;for(let j=-6;j<7;j++)for(let i=-6;i<7;i++){const cx=80+(i+(j&1)/2)*s*1.732,cy=80+j*s*1.5;x.beginPath();for(let k=0;k<6;k++){const a=k*TAU/6+TAU/12;x.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s)}x.closePath();x.stroke()}});
 cell('spiral',160,160,x=>{x.translate(80,80);x.lineCap='round';for(let k=0;k<4;k++)for(let u=0;u<1;u+=.02){const a=u*5+k*TAU/4,r=76*(1-u);x.strokeStyle=`rgba(255,255,255,${Math.min(1,(1-u)*3)*(.25+.75*u)})`;x.lineWidth=2+6*(1-u);x.beginPath();x.moveTo(Math.cos(a)*r,Math.sin(a)*r);const v=u+.025,b=v*5+k*TAU/4,q=76*Math.max(0,1-v);x.lineTo(Math.cos(b)*q,Math.sin(b)*q);x.stroke()}});
 cell('chev',64,40,x=>{x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(8,8);x.quadraticCurveTo(32,42,56,8);x.stroke()});
 cell('ray',64,128,x=>{const q=x.createLinearGradient(0,0,0,128);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;for(let i=0;i<8;i++){x.globalAlpha=.16;x.beginPath();x.moveTo(28-i,0);x.lineTo(36+i,0);x.lineTo(62-i*2,128);x.lineTo(2+i*2,128);x.fill()}});
 cell('cloud',256,110,x=>{for(const [cx,cy,r] of[[60,74,30],[98,52,40],[146,46,44],[192,68,34],[128,78,34]]){const q=x.createRadialGradient(cx-r*.2,cy-r*.3,r*.2,cx,cy,r);q.addColorStop(0,'#fff');q.addColorStop(.75,'#fffffff0');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(cx-r,cy-r,r*2,r*2)}});
 return BASE={c,C,h:sy+sh+4}};
/* the phone threw away the pictures in its memory: the small sprites are painted again at once, and everybody who keeps pictures (monkeys, heads, outlines) forgets them, so they are made again */
/* picsOn(alive, lost, gone): a mini-game that keeps pictures says how to forget them when the phone lost them, and what to give back when the mini-game is over; the list keeps nothing of a finished mini-game */
let PON=[];window.picsOn=(alive,lost,gone)=>{PON.push([alive,lost,gone])};
const picsEnd=window.picsEnd=()=>{PON=PON.filter(q=>{let a=false;try{a=q[0]()}catch(e){}if(!a&&q[2])try{q[2]()}catch(e){}return a});setTimeout(()=>{try{window.picTrim&&picTrim()}catch(e){}window.MINI&&MINI.trim&&MINI.trim()},1200)};
/* picsHeal: after such a loss an iPhone gives the plain canvas back blank and WITHOUT its scale, while the page still reads the old scale from it. So everything was drawn small in the corner and never wiped away (parkour, user 2026-12-27). The canvas is made anew, and for 3 seconds (or as long as the plain drawing is on) its scale is told to it again before every frame. last() = the last scale known */
window.picsHeal=(cv,on,ok,last)=>{let x;try{x=cv.getContext('2d')}catch(e){}if(!x)return;const own=()=>{const m=x.getTransform();return m.isIdentity&&last&&last()||m};let m=own();cv.width=cv.width;x.setTransform(m);if(cv._heal)return cv._heal=performance.now();cv._heal=performance.now();
 const go=()=>{if(!on()||ok()&&performance.now()-cv._heal>3000){cv._heal=0;return}x.setTransform(own());requestAnimationFrame(go)};requestAnimationFrame(go)};
window.picsLost=()=>{const o=BASE;if(o){BASE=null;o.c=base().c;BASE=o}window.__picGen=(window.__picGen||0)+1;for(const q of PON.slice())try{if(q[0]())q[1]()}catch(e){}try{dispatchEvent(new Event('picslost'))}catch(e){}};
/* the middle of the white sprite must be white; empty = the pictures are gone although nobody told us */
const baseOk=()=>{if(!BASE)return true;try{const q=BASE.C.px;return BASE.c.getContext('2d').getImageData(Math.round(q.u*AT),Math.round(q.v*AT),1,1).data[3]>0}catch(e){return true}};
const RAMP=[[255,244,215],[255,186,84],[255,118,30],[190,52,18],[70,34,26]],ramp=k=>{const f=Math.min(3.999,k*4),i=f|0,u=f-i,a=RAMP[i],b=RAMP[i+1];return((a[0]+(b[0]-a[0])*u)<<16)|((a[1]+(b[1]-a[1])*u)<<8)|(a[2]+(b[2]-a[2])*u)};

/* o: {A arena, cv game canvas, calm() = effects switched off, progs:{name:fragment source after HEAD}, amb:[r,g,b] light with no lamps (.5 = as painted)} */
function make(o){
 /* made ahead during the explanation (o.pre): the real game takes it over, see GFX.pre */if(!o.pre&&PRE){const G=PRE.take(o);if(G)return G}
 let {A,cv}=o;const g=document.createElement('canvas');g.className='shgl';g.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 let gl=null;try{gl=g.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:!!window.__shKeep})}catch(e){}
 if(!gl)return null;const kill=window.GLK?GLK(gl,g):()=>{};
 if(!baseOk())picsLost();const B0=base(),C=B0.C,calm=()=>!!(o.calm&&o.calm()),G={ok:true,why:'',q:GQ.start(gl),stat:{n:0,ms:0,quads:0,calls:0},amb:o.amb||[.5,.5,.5],C,rn,hx,t:0,D:1,calm};
 const stop=why=>{G.ok=false;G.why=why;g.style.display='none'};
 const mk=(vs,fs)=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('gfx link '+gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join(' '));
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
 const tex=(src,w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};

 const MISS={};let bornT=0,prog,prog0,SP={},PR={},vao,vbo,ibo,atT,lmT,lmF,lw=0,lh=0,cw=0,ch=0,AW=0,AH=0,gen=0;const MAXQ=3200,ST=24,buf=new ArrayBuffer(MAXQ*4*ST),F=new Float32Array(buf),U=new Uint8Array(buf);let nq=0,bat=[],cur=null;
 /* one 2048 picture sheet: the small sprites above, and every picture a game asks for (monkeys, ships, weapons, texts) */
 let fno=0,PC=new Map(),ax=2,ay=0,ash=0,full=false;
 const sheet=()=>{gl.bindTexture(gl.TEXTURE_2D,atT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,AT,AT,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,B0.c);PC.clear();ax=2;ay=Math.max(B0.h,640)+4;ash=0;full=false};
 const room=(w,h)=>{if(ax+w+2>AT){ax=2;ay+=ash+3;ash=0}if(ay+h+2>AT){full=true;return null}const r=[ax,ay];ax+=w+3;ash=Math.max(ash,h);return r};
 const upl=(c,at)=>{gl.bindTexture(gl.TEXTURE_2D,atT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,at[0],at[1],gl.RGBA,gl.UNSIGNED_BYTE,c)};
 /* the sheet is full: the picture not used for the longest time (never one of this frame) gives its place, if the new one fits */
 const spare=(w,h)=>{let b=null,bk,bq=0;for(const [k,c] of PC){if(c.f>=fno||c.sw<w||c.sh<h)continue;/* a place of about its own size first */const q=c.sw*c.sh>w*h*2.2?1:0;if(!b||q<bq||q===bq&&c.f<b.f){b=c;bk=k;bq=q}}if(!b)return null;PC.delete(bk);b.dead=1;return b};
 /* pic: a w x h picture painted by fn(ctx) with 0,0 at px,py, kept in the sheet. res = pixels for each unit; ttl = paint again after so many seconds */
 G.pic=(key,w,h,px,py,res,fn,ttl)=>{let c=PC.get(key);if(c&&!(ttl&&G.t-c.t>ttl)){c.f=fno;return c}const pw=Math.max(1,Math.ceil(w*res)),ph=Math.max(1,Math.ceil(h*res));let at=c&&c.at,sw=c?c.sw:pw,sh=c?c.sh:ph;if(!at){const wf=full;at=room(pw,ph);if(!at){const o=spare(pw,ph);if(o){at=o.at;sw=o.sw;sh=o.sh;full=wf}/* no place at all: nothing is drawn for one frame (the corner of the sheet is empty), never a white rectangle */else return{u:.5/AT,v:.5/AT,U:.5/AT,V:.5/AT,w,h,px,py,dead:1}}}
  const cc=cvs(sw,sh),x=cc.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.scale(pw/w,ph/h);x.translate(px,py);fn(x);upl(cc,at);cc.width=cc.height=0;c={u:at[0]/AT,v:at[1]/AT,U:(at[0]+pw)/AT,V:(at[1]+ph)/AT,w,h,px,py,at,sw,sh,f:fno,t:G.t};PC.set(key,c);return c};
 /* the deck (see deck.py) */
 const DW=2048,DH=1024;let DP=[],DQ=[],DG=-1;
 G.deck=s=>{if(DG!==gen){DG=gen;DP=[];DQ=[]}if(s.dg===gen)return;if(!s.im){if(s.re&&!s.rw){s.rw=1;s.re().then(()=>{s.rw=0})}return}s.dg=gen;s.dk=[];s.di=0;DQ.push(s)};
 G.deckN=()=>DQ.length;
 G.deckGo=()=>{if(DG!==gen||!DQ.length)return false;const L=[];let x=0,H=0,out=[];/* one strip: as many pictures as fit beside each other */
  while(DQ.length){const s=DQ[0];if(!s.im){DQ.shift();continue}const t=cut(s),cw=s.im.width/s.cols,ch=s.im.height/s.rows;let stop=0;while(s.di<s.n){const c=s.di,q=t[c],w=Math.max(1,Math.ceil((q[2]-q[0])*cw)),h=Math.max(1,Math.ceil((q[3]-q[1])*ch));if(x+w+3>DW||h+3>DH){stop=1;break}L.push([s,c,x,w,h,q,cw,ch]);x+=w+3;H=Math.max(H,h);s.di++}if(stop&&L.length)break;if(stop){s.di++;continue}out.push(DQ.shift())}
  if(!L.length)return false;H+=3;let P=DP[DP.length-1];if(!P||P.y+H>DH){P={t:tex(null,DW,DH),y:0};DP.push(P)}
  const cc=cvs(DW,H),g=cc.getContext('2d');for(const[s,c,X,w,h,q,cw,ch]of L){g.drawImage(s.im,((c%s.cols)+q[0])*cw,((c/s.cols|0)+q[1])*ch,w,h,X,0,w,h);const B=s.box,bw=B[2]-B[0],bh=B[3]-B[1];s.dk[c]={u:X/DW,v:P.y/DH,U:(X+w)/DW,V:(P.y+h)/DH,w:w/cw*bw,h:h/ch*bh,px:-(B[0]+q[0]*bw),py:B[3]-q[1]*bh,tx:P.t}}
  gl.bindTexture(gl.TEXTURE_2D,P.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,P.y,gl.RGBA,gl.UNSIGNED_BYTE,cc);P.y+=H;cc.width=cc.height=0;
  for(const s of out)if(!s.keep&&s.re){const i=s.im;s.im=null;i.close?i.close():i.width=i.height=0}return true};
 G.card=(s,c)=>{if(s.dg!==gen)G.deck(s);for(let k=0;k<40&&s.dg===gen&&!s.dk[c]&&G.deckGo();k++);return s.dg===gen&&s.dk[c]||null};
 /* turn: a thing with ready pictures in some directions, at v = 0..144 (a full turn). It melts from one ready picture into the next instead of jumping, and is not leaned, so an upright monkey doesn't tremble in a turn (user 2026-12-30). T = 144 x [sheet,cell,slot]; false = the ready pictures here are too far apart to melt */
 G.turn=(T,v,x,y,sx,sy,al,lit,fl,alt)=>{let L=T.L;if(!L||T.Ln!==T.n){L=T.L=[...new Set(T)].filter(Boolean).sort((a,b)=>a[2]-b[2]);T.Ln=T.n}const n=L.length;if(n<2)return false;v=((v%144)+144)%144;let i=n-1;while(i>=0&&L[i][2]>v)i--;const a=L[(i+n)%n],b=L[(i+1)%n],g=((b[2]-a[2])%144+144)%144||144;if(g>6)return false;
  /* the next picture comes in over the whole one, then the first goes out from under it: at no moment does an outline appear or vanish at once (user 2026-12-30: the heads of the others jumped) */const u=(((v-a[2])%144+144)%144)/g,wa=Math.min(1,2-2*u),wb=Math.min(1,2*u),at=e=>G.card(e[0],e[1]);const ca=wa>.03?at(a):null,cb=wb>.03?at(b):null;if(!ca&&!cb){const e=u<.5?a:b,c=alt&&alt(e);if(c)G.put(c,x,y,sx,sy,0,al,lit,fl);return true}if(ca)G.put(ca,x,y,sx,sy,0,cb?al*wa:al,lit,fl);if(cb)G.put(cb,x,y,sx,sy,0,ca?al*wb:al,lit,fl);return true};
 const last=[];
 /* a turned monkey picture (rotImg gives 104 x 162 units, feet at the bottom); K = size of one unit on the screen */
 G.monkey=(im,i,K)=>{/* the frame of a photo: this monkey pulls a face */const sq=G.shot;if(sq&&sq.f!=null&&i===sq.pi&&window.SHF){let a=null;try{a=sq.at()}catch(e){}const c=a&&SHF(sq.eq,sq.f,0,a[3]<0);if(c)return G.pic(c,160,200,80,196,1.7,x=>x.drawImage(c,-80,-196,160,200))}if(!im)return last[i]&&!last[i].dead?last[i]:null;const r=Math.min(im.width/104,Math.max(.4,K*G.D*1.1));return last[i]=G.pic(im,104,162,52,162,r,x=>x.drawImage(im,-52,-162,104,162))};
 /* a drawing program built in the middle of the game stops it (measured up to .16 s when the first magnet in the runner race made 3 of them, user 2026-12-27). So: the ones a mini-game is known to need are built when it starts, and later a new one is never built: the layers are drawn one by one instead, which looks the same. What was missing for long is remembered on the phone for the next time */
 const SIGS={cats:['P0,s1,s1,s1,s1,s1,P2'],dash:['p0,p1,s2,p3','p0,p1,s2,p3,s2,s2,s2'],drill:['s0,P1'],golf:['g,P0','g,P0,s1,s1,s1'],logs:['p0,P1,g,g'],match3:['P0,s1,s1,s1,s1,s1,s1,P2'],parkour:['g,P0,s1,s1,s1'],slice:['P0,s1,s1,s1,s1,S1','P0,s1,s1,s1,s1,s1'],swing:['p0,p1','p0,p1,S2,S2,S2,S2,S2,S2','p0,p1,S2,S2,S2,S2'],tag:['p0,p1','p0,p1,g,p2,g,s3,s3,s3,s3','p0,p1,g,p2,g'],tower:['p0,P1']},sigGet=()=>{try{return JSON.parse(localStorage.getItem('gfxsig')||'{}')||{}}catch(e){return{}}};
 const warm=only=>{const id=o.pre||window.GNOW||'',L=only?[]:[...new Set([...(SIGS[id]||[]),...(sigGet()[id]||[])])].slice(0,8);for(const s of L)try{SP[s]=mk(VS,HEAD+stackSrc(s))}catch(e){}
  const t=tex(null,4,4),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  for(const [fb,L2] of[[null,only?only:[prog,prog0,...Object.values(SP),...Object.values(PR)]],[f,only?only:[prog,...Object.values(PR)]]]){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,1,1);for(let i=0;i<8;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,atT)}for(const p of L2){gl.useProgram(p.p);gl.uniform2f(p.u.uQ,1,1);for(const b of[0,1]){if(b)gl.enable(gl.BLEND);else gl.disable(gl.BLEND);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}}}
  gl.activeTexture(gl.TEXTURE0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.deleteTexture(t);bornT=G.t||0};
 const sigKeep=()=>{const id=window.GNOW,L=Object.keys(MISS).filter(s=>MISS[s]>90&&s.length<90);if(!id||!L.length)return;try{const o=sigGet();o[id]=[...new Set([...L,...(o[id]||[])])].slice(0,6);localStorage.setItem('gfxsig',JSON.stringify(o))}catch(e){}};
 const init=()=>{prog=mk(VS,FS);prog0=mk(VS,FS0);SP={};PR={};for(const k in o.progs||{})PR[k]=mk(VS,HEAD+o.progs[k]);
  vao=gl.createVertexArray();gl.bindVertexArray(vao);vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,ST,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,ST,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,ST,16);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,true,ST,20);
  const ix=new Uint16Array(MAXQ*6);for(let i=0;i<MAXQ;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  atT=tex(null,AT,AT);sheet();last.length=0;lmT=null;lmF=gl.createFramebuffer();cw=0;gen++;gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);if(!o.pre)warm()};
 /* big pictures (a painted arena): G.big(name,version,()=>canvas) uploads again only when the version changes */
 const BG={};G.big=(k,ver,fn)=>{ver=gen+'|'+ver;let b=BG[k];if(!b||b.v!==ver){if(b&&b.gen===gen)gl.deleteTexture(b.t);const c=fn(),u=UP.get(c);UP.delete(c);if(window.__bigL&&c.nm)__bigL.push(c.nm);b=BG[k]={v:ver,gen,t:u&&u[1]===gen?u[0]:tex(c)};if(!c.keep)c.width=c.height=0}return b.t};
 /* a whole picture brought to the graphics card ahead, during the explanation; the first picture of the game finds it there */const UP=new Map();G.up=c=>{if(!dead&&G.ok&&!UP.has(c))UP.set(c,[tex(c),gen])};G.upEnd=()=>{for(const[t,g2]of UP.values())if(g2===gen)gl.deleteTexture(t);UP.clear()};
 G.maxT=()=>Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)||4096);
 let szW=0,szH=0;const size=()=>{const cap=GQ.cap(G.q)*G.ad,d=Math.min(cap,devicePixelRatio||1),w=Math.round(AW*d),h=Math.round(AH*d);if(w===cw&&h===ch)return;const less=cw&&AW===szW&&AH===szH&&d<=G.D0+.001;szW=AW;szH=AH;cw=g.width=w;ch=g.height=h;if(less)return;G.D=G.D0=d;if(PC.size||ax!==2)sheet();last.length=0;
  if(lmT)gl.deleteTexture(lmT);lw=Math.max(8,Math.round(AW/6));lh=Math.max(8,Math.round(AH/6));lmT=tex(null,lw,lh);gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,lmT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};

 /* ---------- placing: game units -> screen (scale, move, turn) ---------- */
 let ma=1,mb=0,mx=0,my=0,W0={S:1,OX:0,OY:0,r:0},shx=0,shy=0,sh=0;
 G.world=(S,OX,OY,r=0)=>{W0={S,OX,OY,r};ma=S*Math.cos(r);mb=S*Math.sin(r);mx=OX+shx;my=OY+shy};G.ui=()=>{ma=1;mb=0;mx=my=0};
 G.w2=(px,py)=>{const c=Math.cos(W0.r),s=Math.sin(W0.r),a=(px-W0.OX)/W0.S,b=(py-W0.OY)/W0.S;return[a*c+b*s,b*c-a*s]};
 const useT=(t,ex)=>{if(!cur||cur.t!==t||cur.ex||ex){cur={t,s:nq,n:0,ex};bat.push(cur)}};G.sheet=()=>{flush();useT(atT)};
 const quadR=(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,col2)=>{if(nq>=MAXQ||a<=0)return;const D=G.xf;if(D&&D.dn){D.dn(g,ma,mb,mx-shx,my-shy);return}if(lit||fl)cur.L=1;if(D){let t=x0;x0=t*D[0]+y0*D[2]+D[4];y0=t*D[1]+y0*D[3]+D[5];t=x1;x1=t*D[0]+y1*D[2]+D[4];y1=t*D[1]+y1*D[3]+D[5];t=x2;x2=t*D[0]+y2*D[2]+D[4];y2=t*D[1]+y2*D[3]+D[5];t=x3;x3=t*D[0]+y3*D[2]+D[4];y3=t*D[1]+y3*D[3]+D[5]}let i=nq*24,b=nq*4*ST;const l=(lit||0)*255|0,f=(fl||0)*255|0,al=add?0:a*255|0;
  let r=((col>>16)&255)*a|0,gg=((col>>8)&255)*a|0,bb=(col&255)*a|0;
  const V=(x,y,u,v)=>{F[i]=x*ma-y*mb+mx;F[i+1]=x*mb+y*ma+my;F[i+2]=u;F[i+3]=v;i+=6;U[b+16]=r;U[b+17]=gg;U[b+18]=bb;U[b+19]=al;U[b+20]=l;U[b+21]=f;b+=ST};
  V(x0,y0,c.u,c.v);V(x1,y1,c.U,c.v);if(col2!=null){r=((col2>>16)&255)*a|0;gg=((col2>>8)&255)*a|0;bb=(col2&255)*a|0}V(x2,y2,c.U,c.V);V(x3,y3,c.u,c.V);nq++;cur.n++};
 /* big quads wait in RN; when something small comes, they are drawn: as one pass if they really lie on each other, else one by one */
 let RN=[],direct=false,first=true;const clp=(v,m)=>v<0?0:v>m?m:v;
 const quad=(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,col2,t=atT)=>{if(a<=0)return;if(direct)return quadR(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,col2);
  if(!G.xf&&!fl&&stackOn){const P=[x0*ma-y0*mb+mx,x0*mb+y0*ma+my,x1*ma-y1*mb+mx,x1*mb+y1*ma+my,x2*ma-y2*mb+mx,x2*mb+y2*ma+my,x3*ma-y3*mb+mx,x3*mb+y3*ma+my],full=t!==atT;
   if(Math.abs(P[0]+P[4]-P[2]-P[6])+Math.abs(P[1]+P[5]-P[3]-P[7])<.05){const X=[clp(P[0],AW),clp(P[2],AW),clp(P[4],AW),clp(P[6],AW)],Y=[clp(P[1],AH),clp(P[3],AH),clp(P[5],AH),clp(P[7],AH)];
    let A=0;for(let k=0;k<4;k++){const j=(k+1)&3;A+=X[k]*Y[j]-X[j]*Y[k]}A=Math.abs(A)/2/(AW*AH);const raw=full?Math.abs((P[2]-P[0])*(P[7]-P[1])-(P[6]-P[0])*(P[3]-P[1]))/(AW*AH):A;
    if(raw>(RN.length?.07:.2)){const l=RN[RN.length-1];
     /* the same picture beside itself = one repeating layer */
     if(full&&l&&l.t===t&&l.col===col&&l.a===a&&l.lit===lit&&P[1]===P[3]&&l.c===c&&!add&&!l.add){const w=l.P[2]-l.P[0],h=l.P[7]-l.P[1],dx=P[0]-l.P[0],dy=P[1]-l.P[1],kx=Math.round(dx/w),ky=Math.round(dy/h);
      if(w>0&&h>0&&(kx||ky)&&Math.abs(dx-kx*w)<=Math.abs(kx)*2+.1&&Math.abs(dy-ky*h)<=Math.abs(ky)*2+.1&&Math.abs(P[2]-P[0]-w)<.1){if(kx)l.w=dx/kx;if(ky)l.h=dy/ky;l.k[0]=Math.min(l.k[0],kx);l.k[1]=Math.max(l.k[1],kx+1);l.k[2]=Math.min(l.k[2],ky);l.k[3]=Math.max(l.k[3],ky+1);l.q.push(P);l.A+=A;return}}
     if(!RN.length||RN.length<10&&(RN.some(r=>r.t===t)||c===C.px||new Set(RN.map(r=>r.t)).size<6)){}else flush();
     RN.push({t,c,P,col,a,add,lit,col2,A,q:[P],k:[0,1,0,1],full,bb:0});return}}}
  flush();useT(t);quadR(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,col2)};
 let stackOn=true,stackBad=false;
 const flush=()=>{if(!RN.length)return;const L=RN,sv=[ma,mb,mx,my,G.xf],bg=first&&!nqS();RN=[];ma=1;mb=0;mx=my=0;G.xf=null;
  let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9,A=0;for(const l of L){A+=l.A;for(const P of l.q)for(let k=0;k<8;k+=2){X0=Math.min(X0,P[k]);X1=Math.max(X1,P[k]);Y0=Math.min(Y0,P[k+1]);Y1=Math.max(Y1,P[k+1])}}
  X0=clp(X0,AW);X1=clp(X1,AW);Y0=clp(Y0,AH);Y1=clp(Y1,AH);const B=(X1-X0)*(Y1-Y0)/(AW*AH);let done=false;
  if(L.length>1&&A>B*1.6){const T=[],V=new Float32Array(L.length*28);const sig=L.map((l,i)=>{const P=l.P,g=l.c===C.px;let ax=P[2]-P[0],ay=P[3]-P[1],bx=P[6]-P[0],by=P[7]-P[1];let zu=1,zv=1;if(l.w){zu=l.w/ax;ax=l.w}if(l.h){zv=l.h/by;by=l.h}const D=ax*by-bx*ay||1e-6,c=l.c,o=i*28,rgb=(h,j)=>{V[o+j]=(((h>>16)&255)*l.a|0)/255;V[o+j+1]=(((h>>8)&255)*l.a|0)/255;V[o+j+2]=((h&255)*l.a|0)/255;V[o+j+3]=l.add?0:(l.a*255|0)/255};
    V.set([by/D,-bx/D,-(P[0]*by-P[1]*bx)/D,0,-ay/D,ax/D,-(P[1]*ax-P[0]*ay)/D,0,...l.k,c.u,c.v,(c.U-c.u)*zu,(c.V-c.v)*zv],o);rgb(l.col,16);rgb(l.col2==null?l.col:l.col2,20);V[o+24]=((l.lit||0)*255|0)/255;
    let j='';if(!g){j=T.indexOf(l.t);if(j<0){j=T.length;T.push(l.t)}}const k=g?'g':l.full?'p':'s';return(l.lit?k.toUpperCase():k)+j}).join(',');
   let pr=SP[sig];if(!pr&&G.t-bornT>1)MISS[sig]=(MISS[sig]||0)+1;else if(!pr&&Object.keys(SP).length<14){try{pr=SP[sig]=mk(VS,HEAD+stackSrc(sig))}catch(e){console.error(e);stackBad=true}}
   if(pr){cur={t:atT,s:nq,n:0,ex:{st:pr,T,V,r:[X0,Y0,X1-X0,Y1-Y0],u:{},blend:!bg}};bat.push(cur);quadR(FULL,X0,Y0,X1,Y0,X1,Y1,X0,Y1,0xffffff,1);cur=null;done=true}}
  if(!done)for(const l of L)for(const P of l.q){useT(l.t);quadR(l.c,...P,l.col,l.a,l.add,l.lit,0,l.col2)}
  first=false;[ma,mb,mx,my,G.xf]=sv};
 const nqS=()=>bat.some(b=>b.n>0);
 /* the winner has run off the screen (game-src/dancefail): what was drawn round it goes too */const dfH=(x,y)=>{const D=window.DNC;return D&&D.out&&Math.abs(x-D.px)<12&&y<D.py+5&&y>D.py-125};
 const spr=(k,x,y,w,h,rot,col,a,add,lit,fl)=>{if(window.DNC&&typeof k==='string'&&dfH(x,y))return;const c=typeof k==='string'?C[k]:k;w/=2;h/=2;if(!rot){quad(c,x-w,y-h,x+w,y-h,x+w,y+h,x-w,y+h,col,a,add,lit,fl);return}const s=Math.sin(rot),q=Math.cos(rot),px=w*q,py=w*s,bx=-h*s,by=h*q;quad(c,x-px-bx,y-py-by,x+px-bx,y+py-by,x+px+bx,y+py+by,x-px+bx,y-py+by,col,a,add,lit,fl)};
 /* put: a pic with its 0,0 at x,y, stretched sx,sy (negative = mirrored) and turned */
 G.put=(c,x,y,sx=1,sy=1,rot=0,a=1,lit=0,fl=0,col=0xffffff,add=0)=>{const x0=-c.px*sx,x1=(c.w-c.px)*sx,y0=-c.py*sy,y1=(c.h-c.py)*sy,s=Math.sin(rot),q=Math.cos(rot);quad(c,x+x0*q-y0*s,y+x0*s+y0*q,x+x1*q-y0*s,y+x1*s+y0*q,x+x1*q-y1*s,y+x1*s+y1*q,x+x0*q-y1*s,y+x0*s+y1*q,col,a,add,lit,fl,undefined,c.tx)};
 G.grad=(x,y,w,h,c0,c1,a=1,add=0,lit=0)=>quad(C.px,x,y,x+w,y,x+w,y+h,x,y+h,c0,a,add,lit,0,c1);
 const line=(x0,y0,x1,y1,w,col,a,add)=>spr('px',(x0+x1)/2,(y0+y1)/2,Math.hypot(x1-x0,y1-y0),w,Math.atan2(y1-y0,x1-x0),col,a,add);
 G.quad=(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,c2,t)=>{if(window.DNC&&x1-x0>12.9&&dfH((x0+x1)/2,y0))return;quad(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,c2,t)};G.spr=spr;G.line=line;
 G.area=(name,x,y,w,h,u={},blend)=>{flush();useT(u.t||atT,{p:name,r:[x,y,w,h],u,blend});quadR(FULL,x,y,x+w,y,x+w,y+h,x,y+h,0xffffff,1);useT(atT)};
 /* back: a costly shader for the whole screen, drawn small (sc) and only every few frames, then stretched: saves battery */
 const LB={};let pre=[];G.small=(name,u,sc=.5,every=3)=>{const w=Math.max(8,Math.round(cw*sc)),h=Math.max(8,Math.round(ch*sc));let b=LB[name];const nw=!b||b.gen!==gen||b.w!==w||b.h!==h;if(nw){if(b&&b.gen===gen){gl.deleteTexture(b.t);gl.deleteFramebuffer(b.f)}b=LB[name]={gen,w,h,t:tex(null,w,h),f:gl.createFramebuffer()};gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
  if(nw||fno%every===0){const e={t:atT,s:nq,n:0,b,ex:{p:name,r:[0,0,AW,AH],u}};cur=e;quadR(FULL,0,0,AW,0,AW,AH,0,AH,0xffffff,1);pre.push(e);cur=null}return b.t};const FLIP={u:0,v:1,U:1,V:0};
 G.back=(name,u,sc,every)=>quad(FLIP,0,0,AW,0,AW,AH,0,AH,0xffffff,1,0,0,0,null,G.small(name,u,sc,every));
 /* once: a big picture (painted by fn) goes one time through the shader name and is kept; the result is upside down (read it at 1.-y). r = its place in game units */
 const ON={};G.once=(name,ver,fn,r)=>{ver=gen+'|'+ver;let b=ON[name];if(b&&b.v===ver)return b.t;if(b&&b.gen===gen){gl.deleteTexture(b.t);gl.deleteFramebuffer(b.f)}flush();const c=fn(),cW=c.width,cH=c.height,t=G.big('@'+name,ver,()=>c);
  b=ON[name]={v:ver,gen,w:cW,h:cH,t:tex(null,cW,cH),f:gl.createFramebuffer()};gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const e={t,s:nq,n:0,b,del:'@'+name,ex:{p:name,r,u:{}}},w=[ma,mb,mx,my];cur=e;G.ui();quadR(FULL,0,0,AW,0,AW,AH,0,AH,0xffffff,1);[ma,mb,mx,my]=w;pre.push(e);cur=null;return b.t};
 G.picture=(t,x,y,w,h,lit=0,a=1,col=0xffffff)=>quad(FULL,x,y,x+w,y,x+w,y+h,x,y+h,col,a,0,lit,0,null,t);
 G.label=(s,x,y,sz,col,sw=3,sc=1,a=1,rtl)=>{if(G.shot&&G.shot.fin)return;if(window.DNC&&dfH(x,y))return;const key='T'+s+'|'+sz+'|'+col+'|'+sw;let t=PC.get(key);if(t)t.f=fno;else{const f=`700 ${sz}px GalG,GalSans,sans-serif`,m=cvs(4,4).getContext('2d');m.font=f;const w=Math.ceil(m.measureText(String(s)).width+sw*2+4),h=Math.ceil(sz*1.5+sw);t=G.pic(key,w,h,w/2,h/2,Math.max(1.5,W0.S*G.D*1.05),q=>{q.font=f;q.textAlign='center';q.textBaseline='middle';q.direction=rtl===0?'ltr':'inherit';q.lineJoin='round';if(sw){q.lineWidth=sw;q.strokeStyle='#0b0826';q.strokeText(s,0,0)}q.fillStyle=col;q.fillText(s,0,0)})}G.put(t,x,y,sc,sc,0,a);return t.w};

 /* ---------- lights, particles ---------- */
 let PT=[],LI=[],LN=[],FT=[];
 G.light=(x,y,r,c,a)=>window.DNC&&dfH(x,y)?0:LN.push([x*ma-y*mb+mx,x*mb+y*ma+my,r*Math.hypot(ma,mb),c,a]);
 G.flash=(x,y,r,c,a,d)=>LI.push({x,y,r,c,a,d,t:0});
 /* q: k sprite, x,y,vx,vy, g pull down, dr drag, s->s1 size, d seconds, dl wait, c colour, a strength, add light, lit, r,vr turn, ramp fire colours, spark, z,vz,zg height above a top-view floor, fy floor line it bounces on */
 G.add=q=>{if(PT.length<(calm()?160:360)){q.t=0;q.r=q.r||0;q.vr=q.vr||0;q.z=q.z||0;q.vz=q.vz||0;q.dr=q.dr||0;q.vx=q.vx||0;q.vy=q.vy||0;PT.push(q)}};const add=G.add;
 G.text=(x,y,s,c='#ffd23f',sz=22,d=.95)=>{FT.push({x,y,s,c,sz,d,t:0});if(FT.length>10)FT.shift()};
 G.shake=a=>{sh=Math.min(1,Math.max(sh,a))};
 G.boom=(x,y,r,q={})=>{const n=calm()?.5:1,gy=q.g||0;G.flash(x,y,r*4,q.lc||0xffa850,1,.55);G.flash(x,y,r*2,0xfff0c0,1,.18);add({k:'glow',x,y,s:r*3.2,s1:r*3.8,d:.16,c:0xfff2c8,a:1,add:1});
  for(let i=0;i<14*n;i++){const a=R()*TAU,v=rn(.3,1.5)*r;add({k:'fire',ramp:1,x:x+Math.cos(a)*r*.2,y:y+Math.sin(a)*r*.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-r*.15,dr:3.6,s:r*rn(.4,.6),s1:r*rn(.8,1.1),d:rn(.28,.52),a:.95,r:R()*6,vr:rn(-2,2)})}
  if(!q.nosmoke)for(let i=0;i<8*n;i++){const a=R()*TAU,v=rn(.2,.8)*r;add({k:'puff',x:x+Math.cos(a)*r*.25,y:y+Math.sin(a)*r*.25,vx:Math.cos(a)*v,vy:Math.sin(a)*v-r*.32,dr:2,s:r*.5,s1:r*rn(1,1.4),d:rn(.6,1.1),dl:.1,c:q.sc||(i%2?0x4a4038:0x7a6a5a),a:.4,lit:.5,r:R()*6,vr:rn(-.7,.7)})}
  for(let i=0;i<18*n;i++){const a=R()*TAU,v=rn(2,5.5)*r;add({k:'streak',spark:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:gy*.5,dr:2.4,s:r*.055,d:rn(.25,.6),c:i%3?0xffb03a:0xfff0b0,a:1,add:1})}
  add({k:'ring',x,y,s:r*.4,s1:r*2.5,d:.34,c:q.rc||0xffcf90,a:.6,add:1});if(q.sh!==0)G.shake(q.sh||.7)};
 G.sparks=(x,y,n,c,sp=200,dir=null,wide=1,s=3)=>{for(let i=0;i<n;i++){const a=dir==null?R()*TAU:dir+rn(-wide,wide),v=rn(.4,1.2)*sp;add({k:'streak',spark:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:3,s:rn(.7,1.2)*s,d:rn(.15,.4),c:i%3?c:0xffffff,a:1,add:1})}};
 G.puffs=(x,y,n,c,s,q={})=>{for(let i=0;i<n;i++)add({k:'puff',x:x+rn(-s,s)*.5,y:y+rn(-s,s)*.25,vx:(q.vx||0)+rn(-1,1)*s*1.6,vy:(q.vy||0)-rn(0,1)*s*1.2,dr:2,s:s*.7,s1:s*rn(1.6,2.4),d:rn(.35,.7)*(q.d||1),c,a:q.a||.45,lit:q.lit==null?.8:q.lit,r:R()*6,vr:rn(-1,1)})};
 G.ring=(x,y,r,c,d=.35,a=.9)=>{add({k:'ring',x,y,s:r*.3,s1:r*2,d,c,a,add:1})};
 G.bits=(x,y,n,k,cs,sp,g2,q={})=>{for(let i=0;i<n;i++){const a=rn(-Math.PI,0),v=rn(.3,1)*sp;add({k:Array.isArray(k)?k[i%k.length]:k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:g2,dr:.6,s:rn(.7,1.2)*(q.s||8),ar:q.ar,d:rn(.6,1.1)*(q.d||1),c:Array.isArray(cs)?cs[i%cs.length]:cs,a:1,lit:q.lit||0,r:R()*6,vr:rn(-11,11),fy:q.fy})}};
 G.confetti=(x,y,n=44,s=5)=>{const z=s<3?s/6:1;for(let i=0;i<n;i++){const a=rn(-Math.PI,0),v=rn(80,300)*z;add({k:i%6?'px':'ban',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:260*z,dr:1.2,s:i%6?rn(.8,1.4)*s:s*3,d:rn(1,1.9),c:i%6?[0xff3b3b,0xffd23f,0x22e06b,0x3b9bff,0xff6bd6][i%5]:0xffffff,a:1,r:R()*6,vr:rn(-9,9)})}};
 /* shift: the camera moved by dx,dy and zoomed by k; everything that floats in the air goes along */
 G.shift=(dx,dy=0,k=1)=>{for(const q of PT){q.x=q.x*k+dx;q.y=q.y*k+dy;if(q.fy!=null)q.fy=q.fy*k+dy}for(const L of[LI,FT])for(const q of L){q.x=q.x*k+dx;q.y=q.y*k+dy}}; G.count=()=>PT.length;G.clear=()=>{PT.length=LI.length=FT.length=0};
 const upd=dt=>{for(const q of PT){if(q.dl>0){q.dl-=dt;continue}q.t+=dt;const f=Math.max(0,1-q.dr*dt);q.vx*=f;q.vy=q.vy*f+(q.g||0)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;if(q.zg){q.vz-=q.zg*dt;q.z+=q.vz*dt;if(q.z<0){q.z=0;q.vz*=-.35;q.vx*=.5;q.vy*=.5;q.vr*=.4}}if(q.fy!=null&&q.y>q.fy&&q.vy>0){q.y=q.fy;q.vy*=-.35;q.vx*=.55;q.vr*=.4}}
  let n=0;for(const q of PT)if(q.t<q.d)PT[n++]=q;PT.length=n;for(let i=LI.length;i--;)if((LI[i].t+=dt)>=LI[i].d)LI.splice(i,1);for(let i=FT.length;i--;)if((FT[i].t+=dt)>FT[i].d)FT.splice(i,1);
  sh=Math.max(0,sh-dt*2.8);const m=calm()?0:sh*sh*11;shx=(R()*2-1)*m;shy=(R()*2-1)*m};
 /* layer: draw only the particles with that number (q.l), so some can sit behind the monkeys */
 G.parts=(l=0)=>{for(const q of PT){if(q.dl>0||(q.l||0)!==l)continue;const k=q.t/q.d,s=q.s+((q.s1==null?q.s:q.s1)-q.s)*(1-(1-k)*(1-k)),a=q.a*(q.k==='puff'?Math.min(1,k*6)*(1-k):q.fade?Math.min(1,k*5)*(1-k):k<.6?1:(1-k)/.4);
   if(q.z>1)spr('soft',q.x+q.z*.3,q.y+2,s*1.1,s*.55,0,0x10202a,.3*a);
   if(q.spark){const v=Math.hypot(q.vx,q.vy);spr('streak',q.x-q.vx*.02,q.y-q.vy*.02,Math.max(q.s*2,v*.075),q.s*1.5,Math.atan2(q.vy,q.vx),q.c,a,1)}
   else spr(q.k,q.x,q.y-q.z,s,s*(q.ar||(q.k==='ban'?.75:q.k==='leaf'?.6:q.k==='plank'?.34:1)),q.r,q.ramp?ramp(k):q.c==null?0xffffff:q.c,a,q.add||(q.ramp&&k<.45),q.lit)}};
 G.texts=()=>{for(const f of FT){const k=f.t/f.d;G.label(f.s,f.x,f.y-k*f.sz*1.6,f.sz,f.c,f.sz<8?f.sz*.24:5,k<.15?.6+k*3:1.05,k<.7?1:(1-k)/.3)}};
 /* the FX calls of the games (screen pixels) drawn by this renderer */
 G.fx={burst(px,py,q={}){const [x,y]=G.w2(px,py),z=(q.s||4)/W0.S*2;G.flash(x,y,z*26,0xffe27a,.7,.25);add({k:'glow',x,y,s:z*13,s1:z*8,d:.12,c:0xffffff,a:.9,add:1});G.bits(x,y,Math.min(26,q.n||12),G.bk||['ban','chunk','chunk'],G.bc||0xffffff,(q.sp||200)/W0.S,(q.g||260)/W0.S,{s:z*1.7});G.puffs(x,y,4,0xfff3d8,z*4)},
  ring(px,py,q={}){const [x,y]=G.w2(px,py),c=hx(q.c||'#fff');G.ring(x,y,(q.r||40)/W0.S,c,q.d||.4);G.flash(x,y,(q.r||40)*2/W0.S,c,.4,.3)},
  sparks(px,py,q={}){const [x,y]=G.w2(px,py);G.sparks(x,y,(q.n||5)+3,0xffc64a,(q.sp||200)/W0.S,q.dir,q.spread||1,3/W0.S);G.flash(x,y,60/W0.S,0xffd070,.5,.14)},
  boom(px,py,q={}){const [x,y]=G.w2(px,py);G.boom(x,y,(q.r||70)/W0.S)},
  text(px,py,s,q={}){const [x,y]=G.w2(px,py);G.text(x,y,String(s),q.c||'#ffd23f',(q.sz||22)/W0.S,q.d||.95)},
  stars(px,py,q={}){const [x,y]=G.w2(px,py);G.bits(x,y,q.n||6,'star',[0xffd23f,0xffffff],190/W0.S,260/W0.S,{s:12/W0.S})},
  smoke(px,py,q={}){const [x,y]=G.w2(px,py);G.puffs(x,y,q.n||6,0xd8d0c8,(q.s||10)*1.6/W0.S)},
  confetti(px,py,q={}){const [x,y]=G.w2(px,py);G.confetti(x,y,Math.min(60,q.n||40),6/W0.S)},shake(a){G.shake(a||.4)}};

 /* ---------- one frame: begin, the game places things, end ---------- */
 let lt=0,slow=0,okT=0,t0=0;
 /* no automatic drop of sharpness: on the user's iPhone a lower sharpness, and even an almost empty screen, had as many late pictures as the full one (measuring race 2026-12-30) */G.ad=1;G.D0=0;const adapt=()=>{};
 const later=[];G.soon=(eq,n,res,paint)=>{for(let f=0;f<n;f++)later.push([eq,f,res,paint,0]);const go=()=>{eT=0;if(dead||!G.ok||!later.length)return;if(TUTP.on())early1();eT=TUTP.st(go,25)};if(!eT&&window.TUTP)eT=TUTP.st(go,25)};let eT=0;
 const early=()=>{if(!(fno%6))early1()},early1=()=>{const q=later[0];if(!q)return;const[eq,f,res,paint]=q;try{const im=GFX.sim(eq,60,0);if(im&&(!window.MINI||MINI.has(eq||{},null,60,1,0))){const pc=paint(im,f);if(pc){G.pic(pc,160,200,80,196,Math.max(.4,Math.min(1.7,res()*(GFX.PK[(eq||{}).kind]||1)*1.1)),b=>b.drawImage(pc,-80,-196,160,200));later.shift();return}}}catch(e){q[4]=99}if(++q[4]>60)later.shift()};
 G.begin=(w,h)=>{if(!G.ok)return 0;if(gl.isContextLost()){stop('lost');return 0}t0=performance.now();const raw=lt?t0-lt:16,dt=Math.min(.05,Math.max(.001,raw/1000));lt=t0;
  /* phones: too slow for 4 s = fewer pixels. Never back to the old drawing inside a game (user 2026-12-22); computers: see GQ in index.html */
  if(raw>0&&raw<400){GQ.tick(raw);if(window.PHONE&&!window.__shKeep){slow=slow*.98+Math.min(raw,90)*.02;/* a few single stops are not a slow phone, see game-src/calmdrop */okT+=raw;if(okT>4000&&slow>47&&G.q<2){okT=0;slow=0;G.q++}}}
  AW=w;AH=h;size();if(full)sheet();G.t+=dt;adapt(raw);upd(dt);nq=0;fno++;bat=[];pre=[];cur=null;LN=[];RN=[];first=true;stackOn=!stackBad&&!window.__noStack;direct=false;G.ui();early();return dt};
 G.end=()=>{/* the light map is small: every light adds up in it, so many lights cost the same as one */
  flush();direct=true;const l0=nq,Lb={n:0};cur=Lb;G.world(W0.S,W0.OX,W0.OY,W0.r);for(const l of LI){const k=1-l.t/l.d;spr('glow',l.x,l.y,l.r*2,l.r*2,0,l.c,Math.min(1,l.a*k*k),1)}G.ui();for(const l of LN)spr('glow',l[0],l[1],l[2]*2,l[2]*2,0,l[3],Math.min(1,l[4]),1);
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,F,0,nq*24);
  let pr=null,calls=0;const use=p=>{if(pr===p)return;pr=p;gl.useProgram(p.p);gl.uniform2f(p.u.uQ,AW,AH);if(p.u.uT)gl.uniform1i(p.u.uT,0);if(p.u.uM)gl.uniform1i(p.u.uM,1);if(p.u.uW)gl.uniform1i(p.u.uW,2);if(p.u.uTm)gl.uniform1f(p.u.uTm,G.t%3600)};
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atT);
  const area=b=>{const e=b.ex,p=e.st||PR[e.p];use(p);if(e.st){gl.uniform4fv(p.u['uV[0]'],e.V);e.T.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE3+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u['uS'+i],3+i)});gl.activeTexture(gl.TEXTURE0)}if(e.u.w){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,e.u.w);gl.activeTexture(gl.TEXTURE0)}gl.uniform4f(p.u.uR,...e.r);for(const k of['uA','uB','uC'])if(p.u[k]&&e.u[k])gl.uniform4f(p.u[k],...e.u[k])};
  gl.disable(gl.BLEND);for(const b of pre){gl.bindFramebuffer(gl.FRAMEBUFFER,b.b.f);gl.viewport(0,0,b.b.w,b.b.h);area(b);gl.bindTexture(gl.TEXTURE_2D,b.t);gl.drawElements(gl.TRIANGLES,b.n*6,gl.UNSIGNED_SHORT,b.s*12);calls++;if(b.del){gl.deleteTexture(b.t);delete BG[b.del]}}
  gl.bindTexture(gl.TEXTURE_2D,atT);gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.viewport(0,0,lw,lh);gl.clearColor(...G.amb,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);use(prog);if(Lb.n){gl.drawElements(gl.TRIANGLES,Lb.n*6,gl.UNSIGNED_SHORT,l0*12);calls++}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,lmT);gl.activeTexture(gl.TEXTURE0);
  const all=()=>{for(const b of bat){if(!b.n)continue;if(b.ex){area(b);if(b.ex.blend)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}else{use(b.L?prog:prog0);gl.enable(gl.BLEND)}
   gl.bindTexture(gl.TEXTURE_2D,b.t);gl.drawElements(gl.TRIANGLES,b.n*6,gl.UNSIGNED_SHORT,b.s*12);calls++}};all();if(G.shot){const q=G.shot;G.shot=null;GSNAP(gl,q,AW,AH)}
  G.stat={n:G.stat.n+1,ms:G.stat.ms+performance.now()-t0,quads:nq,calls,pt:PT.length}};
 /* run(w,h,fn): one whole frame; an error in the drawing goes back to the 2D drawing instead of stopping the game */
 G.run=(w,h,fn)=>{try{const dt=G.begin(w,h);if(!dt)return false;fn(dt);G.end();return G.ok}catch(e){console.error(e);stop('error');return false}};
 let dead=false;G.free=()=>{if(dead)return;dead=true;G.ok=false;if(!G.why)G.why='free';sigKeep();kill();const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();/* the memory goes back at once, not when the phone gets round to it */PC.clear();for(const k in BG)delete BG[k];last.length=0;g.width=g.height=1;if(o.pre)return;setTimeout(()=>{try{if(!cv.isConnected)cv.width=cv.height=0}catch(e){}},1500);picsEnd()};
 g.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead){stop('lost');picsLost()}});
 g.addEventListener('webglcontextrestored',()=>{if(dead)return;try{picsLost();init();lt=0;G.ok=true;G.why='';g.style.display=''}catch(e){stop('error')}});
 try{init()}catch(e){console.error(e);return null}
 const seat=()=>{
 /* the 2D layer above: invisible (still takes touches) after 3 frames in which it was wiped and nothing was drawn on it; back at once with the first drawing */
 if(!window.__no2d)try{const cx=cv.getContext('2d');if(cx&&!cv.style.opacity){let dr=1,cl=0,n=0,off=0;for(const k of['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage','putImageData'])if(cx[k]){const f=cx[k];cx[k]=function(...a){dr=1;if(off){off=0;cv.style.opacity=''}return f.apply(cx,a)}}
  const c0=cx.clearRect;let tm=null;picsOn(()=>!dead,()=>picsHeal(cv,()=>!dead,()=>G.ok,()=>tm));cx.clearRect=function(x,y,w,h){if(off&&!G.ok){off=0;cv.style.opacity=''}let m=cx.getTransform();if(!m.isIdentity)tm=m;else if(tm&&!tm.b&&w<cv.width*.99&&w*tm.a>=cv.width*.99&&h*tm.d>=cv.height*.99)cx.setTransform(m=tm);if(!m.b&&w*m.a>=cv.width*.99&&h*m.d>=cv.height*.99){if(!dr&&cl)n++;else n=0;dr=0;cl=1;if(n>2&&!off&&G.ok){off=1;cv.style.opacity='0'}}return c0.call(cx,x,y,w,h)};G.off2=()=>off}}catch(e){}
 A.insertBefore(g,cv);window.__gfx=G;if(window.SHT&&!o.view)SHT(G)};G.canvas=g;G.gl=gl;
 if(!o.pre){seat();return G}
 /* made ahead: one drawing program at a time, so that the explanation screen doesn't stop */G.steps=[()=>warm([prog]),()=>warm([prog0]),...[...new Set([...(SIGS[o.pre]||[]),...(sigGet()[o.pre]||[])])].slice(0,8).map(s=>()=>{SP[s]=mk(VS,HEAD+stackSrc(s));warm([SP[s]])})];const step=()=>{if(dead||!o.pre||!G.steps.length)return;try{G.steps.shift()()}catch(e){}setTimeout(step,70)};setTimeout(step,70);
 G.take=n=>{if(dead||!G.ok||gl.isContextLost())return null;const was=o;o=n;A=n.A;cv=n.cv;G.amb=n.amb||[.5,.5,.5];G.q=GQ.start(gl);G.t=0;lt=0;try{if(was.gen!==(window.__picGen||0)||!baseOk()){if(!baseOk())picsLost();sheet()}if(o.progs){for(const k in o.progs)PR[k]=mk(VS,HEAD+o.progs[k]);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);warm(Object.values(PR))}else bornT=0}catch(e){o=was;return null}seat();setTimeout(()=>{if(!dead)G.upEnd()},20000);return G};
 return G}
/* pre(id): during the explanation of mini-game id its drawing is made ready, unseen; nothing is taken for another mini-game, and what nobody took is thrown away */
let PRE=null;const preDrop=()=>{const q=PRE;PRE=null;if(q)try{clearTimeout(q.t);q.G.free()}catch(e){}};
const pre=id=>{if(PRE&&PRE.id===id&&PRE.G.ok)return;preDrop();try{const c=document.createElement('canvas');c.width=c.height=1;const G=make({A:document.createElement('div'),cv:c,pre:id,gen:window.__picGen||0});if(!G)return;PRE={id,G,t:setTimeout(preDrop,60000),take(o){const q=PRE,ok=q.id===window.GNOW&&!o.view;if(!ok){preDrop();return null}PRE=null;clearTimeout(q.t);const R=G.take(o);if(!R)try{G.free()}catch(e){}return R}}}catch(e){PRE=null}};
/* a real photo of the game (user 2026-12-27; that evening: it must never hold the game up). The part round one spot of the frame just drawn is copied inside the graphics card, nothing is drawn again and nothing waits. The slow part, reading it, is take(), called when the mini-game is over and before its drawing is closed.
   q = {at() = [x, y, width of the part] in screen units, asked at the moment of the photo, W,H (its shape), ok(take, [x,y,w,h] of the part)}; take() = {px (bottom row first), W, H} or null; a spot that is not on the screen gives no photo */
window.GSNAP=(gl,q,AW,AH)=>{let p;try{p=q.at()}catch(e){}if(q.full)p=[AW/2,AH/2,Math.max(AW,AH*1.2)];if(!p||!p.slice(0,3).every(isFinite)||p[0]<0||p[1]<0||p[0]>AW||p[1]>AH)return;const r=(q.H||400)/(q.W||480),w=Math.min(p[2],AW,AH/r),h=w*r,x=Math.max(0,Math.min(AW-w,p[0]-w/2)),y=Math.max(0,Math.min(AH-h,p[1]-h/2)),k=gl.drawingBufferWidth/AW,W=Math.floor(w*k),H=Math.floor(h*k),t=gl.createTexture();
 if(gl._ga===undefined)gl._ga=(gl.getContextAttributes()||{}).alpha?gl.RGBA:gl.RGB;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl._ga,Math.round(x*k),Math.max(0,Math.round((AH-y-h)*k)),W,H,0);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);
 q.ok(()=>{if(gl.isContextLost()||!gl.isTexture(t))return null;const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let px=null;if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){px=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px)}gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.deleteTexture(t);return px&&{px,W,H}},[x,y,w,h])};
/* the empty margins of every picture of a sheet: left, top, right, bottom as parts of its cell */
const cut=s=>{if(s.cut)return s.cut;const q=4,W=Math.ceil(s.im.width/q),H=Math.ceil(s.im.height/q),cv=cvs(W,H),g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(s.im,0,0,W,H);const d=g.getImageData(0,0,W,H).data,cw=s.im.width/s.cols/q,ch=s.im.height/s.rows/q;s.cut=[];for(let c=0;c<s.n;c++){const X=(c%s.cols)*cw,Y=(c/s.cols|0)*ch;let a=1e9,b=1e9,e=0,f=0;for(let y=Math.ceil(Y);y<Y+ch-1;y++)for(let x=Math.ceil(X);x<X+cw-1;x++)if(d[(y*W+x)*4+3]>3){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}const m=v=>Math.max(0,Math.min(1,v));s.cut.push(e?[m((a-1-X)/cw),m((b-1-Y)/ch),m((e+2-X)/cw),m((f+2-Y)/ch)]:[0,0,1,1])}cv.width=cv.height=0;return s.cut};
window.GFX={make,pre,preDrop,up(id,c){const q=PRE;if(!q||q.id!==id||!q.G.ok)return false;try{q.G.up(c)}catch(e){}return true},on:true,cvs,seeded,cut};
})();
/* ---- GFX kit: skies, water, painters and the real monkey, shared by the games drawn with gfx.js (part 2 of this file) ---- */
(()=>{const G=window.GFX;if(!G)return;
G.NZ=`float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
`;
/* sky: uA top colour + clouds 0..1, uB low colour + where the low colour is reached (0..1), uC sun x, sun y, warm 0..1, scroll */
G.SKY=G.NZ+`void main(){vec2 p=vT;vec3 c=mix(uA.rgb,uB.rgb,smoothstep(0.,uB.a,p.y));vec2 s=uC.xy;float ar=uR.z/uR.w,d=length((p-s)*vec2(ar,1.));
float f=fb(vec2(p.x*ar*1.7+uC.w+uTm*.012,p.y*3.4)+fb(p*vec2(ar,1.)*2.)*.5),cl=smoothstep(.5,.74,f)*(1.-smoothstep(.4,.8,p.y))*uA.a;
vec3 sc=mix(vec3(1.,.96,.8),vec3(1.,.62,.28),uC.z);c+=sc*(exp(-d*6.)*.34+exp(-d*26.)*.6);
vec3 cc=mix(vec3(1.),vec3(1.,.72,.58),uC.z)*(.86+.14*smoothstep(.55,.8,f));c=mix(c,cc,cl*.75);c=mix(c,vec3(1.,.97,.86),smoothstep(.05,.044,d)*.92);o=vec4(min(c,.985),1.);}`;
/* night: uA top + stars, uB low colour + reach, uC moon x,y, glow, nebula */
G.NIGHT=G.NZ+`void main(){vec2 p=vT;float ar=uR.z/uR.w;vec2 q=vec2(p.x*ar,p.y);vec3 c=mix(uA.rgb,uB.rgb,smoothstep(0.,uB.a,p.y));float m=fb(q*2.3+fb(q*3.)*1.2);c+=uC.w*(vec3(.30,.10,.46)*pow(smoothstep(.42,.85,m),2.)+vec3(.04,.22,.40)*pow(smoothstep(.45,.9,fb(q*2.9+9.)),2.));
vec2 gd=q*34.,id=floor(gd),fr=fract(gd)-.5;float r=h(id+3.);if(r>.84){vec2 o2=vec2(h(id+7.),h(id+11.))-.5;c+=vec3(1.,.95,.9)*smoothstep(.13,.0,length(fr-o2*.7))*(r-.84)*6.*(.55+.45*sin(uTm*2.4+r*90.))*uA.a*(1.-p.y*.7);}
float d=length((p-uC.xy)*vec2(ar,1.));c+=vec3(.75,.80,1.)*(exp(-d*9.)*.4+exp(-d*30.)*.3)*uC.z;vec2 mq=(p-uC.xy)*vec2(ar,1.)*22.;float mn=n(mq*2.)*.5+n(mq*4.+4.)*.3;c=mix(c,vec3(.98,.95,.84)*(.80+.24*mn),smoothstep(.056,.051,d)*uC.z);o=vec4(min(c,1.),1.);}`;
/* water from the side: uA scroll (units), unused, pixels per unit, wave height; uB top colour + warm; uC deep colour */
G.SEA=G.NZ+`void main(){vec2 p=vec2(uR.x+vT.x*uR.z,vT.y*uR.w);float k=uA.z,x=p.x/k+uA.x,y=p.y/k,t=uTm;
float sf=sin(x*.021+t*1.9)*3.4+sin(x*.045-t*1.3)*2.+sin(x*.105+t*2.7)*1.;float dy=y-14.-sf*uA.w;if(dy<0.){o=vec4(0.);return;}
float z=1./(1.+dy*.02);vec2 q=vec2(x*.05*(.16+.5*z),dy*.06+t*.5);float a=net(q*vec2(1.3,1.6),t*1.1),b=n(vec2(x*.035,dy*.1-t*.8));
vec3 c=mix(uB.rgb,uC.rgb,smoothstep(0.,110.,dy));c+=vec3(.20,.40,.46)*a*.45*(1.-smoothstep(20.,150.,dy));c+=vec3(.25,.33,.33)*smoothstep(.62,.85,b)*.28;
float sx=exp(-pow((vT.x-.8)*5.,2.));c+=mix(vec3(1.,.95,.75),vec3(1.,.7,.4),uB.a)*sx*.35*step(.55,n(vec2(x*.13+t*2.,dy*.25-t*3.)))*(1.-smoothstep(0.,120.,dy));
float fm=smoothstep(7.,.8,dy-3.*n(vec2(x*.09,t*2.)));c=mix(c,vec3(.90,.98,1.),fm*.9);c*=min(texture(uM,vL).rgb*2.,vec3(1.5));o=vec4(min(c,.97),1.);}`;
/* ---- painters for the big still pictures (b = a 2D context) ---- */
const P=G.P={
 gr(b,x0,y0,x1,y1,...a){const g=b.createLinearGradient(x0,y0,x1,y1);a.forEach((c,i)=>g.addColorStop(i/(a.length-1),c));return g},
 rg(b,x,y,r,...a){const g=b.createRadialGradient(x-r*.3,y-r*.35,r*.08,x,y,r);a.forEach((c,i)=>g.addColorStop(i/(a.length-1),c));return g},
 /* a crown of leaves: dark under, light on top. c = [dark, mid, light] */
 crown(b,x,y,r,c,q,n=7){for(let j=0;j<3;j++){b.fillStyle=c[j];b.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283+j,d=r*(.62-j*.13),z=r*(.46-j*.07)*(.85+q()*.3),X=x+Math.cos(a)*d-j*r*.10,Y=y+Math.sin(a)*d*.72-j*r*.17;b.moveTo(X+z,Y);b.arc(X,Y,z,0,7)}b.moveTo(x+r*.6,y-j*r*.15);b.arc(x-j*r*.08,y-j*r*.15,r*(.62-j*.12),0,7);b.fill()}
  b.strokeStyle=c[0]+'66';b.lineWidth=Math.max(.8,r*.035);b.lineCap='round';for(let i=0;i<n*2;i++){const a=q()*6.283,d=q()*r*.75,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.7-r*.1,z=r*.1;b.beginPath();b.arc(X,Y,z,3.4,5.9);b.stroke()}},
 trunk(b,x,y0,y1,w,c,q){b.fillStyle=P.gr(b,x-w/2,0,x+w/2,0,c[2],c[1],c[0]);b.beginPath();b.moveTo(x-w*.42,y0);b.quadraticCurveTo(x-w*.38,(y0+y1)/2,x-w*.78,y1);b.lineTo(x+w*.78,y1);b.quadraticCurveTo(x+w*.38,(y0+y1)/2,x+w*.42,y0);b.fill();b.strokeStyle=c[0];b.globalAlpha=.55;b.lineWidth=Math.max(1,w*.045);const n=Math.max(3,(y1-y0)/34|0);for(let i=0;i<n*2;i++){const Y=y0+q()*(y1-y0)*.92,X=x+(q()-.5)*w*.6;b.beginPath();b.moveTo(X,Y);b.quadraticCurveTo(X+(q()-.5)*w*.2,Y+12,X+(q()-.5)*w*.1,Y+14+q()*22);b.stroke()}b.globalAlpha=1},
 tree(b,x,y,h,c,tc,q){P.trunk(b,x,y-h*.75,y,h*.11,tc,q);P.crown(b,x,y-h*.78,h*.3,c,q);P.crown(b,x-h*.2,y-h*.6,h*.19,c,q,6);P.crown(b,x+h*.21,y-h*.63,h*.2,c,q,6)},
 palm(b,x,y,h,l,z,c,tc){b.save();b.translate(x,y);for(let k=0;k<9;k++){const u=k/8,w=(9-4*u)*z;b.fillStyle=k%2?tc[0]:tc[1];b.fillRect(l*u*u-w/2,-h*u-h/8,w,h/8+1);b.fillStyle='#0003';b.fillRect(l*u*u+w*.1,-h*u-h/8,w*.4,h/8+1)}b.translate(l,-h);for(const[c2,s]of[[c[0],1.08],[c[1],1]])for(let i=0;i<9;i++){const a=-3.1+i*.39,L=48*z*s,ex=Math.cos(a)*L,ey=Math.sin(a)*L*.55+Math.abs(Math.cos(a))*L*.45;b.fillStyle=c2;b.beginPath();b.moveTo(0,0);b.quadraticCurveTo(ex*.55,ey*.5-20*z,ex,ey);b.quadraticCurveTo(ex*.5,ey*.5-3*z,0,0);b.fill()}b.fillStyle='#5b3a16';for(const[u,v]of[[-3,2],[3,3],[0,5]]){b.beginPath();b.arc(u*z,v*z,3.4*z,0,7);b.fill()}b.restore()},
 hills(b,x0,x1,y,h,st,ph,c0,c1,per){b.fillStyle=P.gr(b,0,y-h*1.5,0,y+h*.3,c0,c1);b.beginPath();b.moveTo(x0,y+h*2);for(let X=x0;X<=x1+8;X+=8){const u=per?(X-x0)/(x1-x0)*6.283*st:X/st;b.lineTo(X,y-h-Math.sin(u+ph)*h*.34-Math.sin(u*(per?3:2.3)+ph*2)*h*.14)}b.lineTo(x1+8,y+h*2);b.fill()},
 grass(b,x0,x1,y,c,q,sz=1){for(let X=x0;X<x1;X+=5.5*sz){const h=(5+q()*8)*sz;b.fillStyle=c[(q()*c.length)|0];b.beginPath();b.moveTo(X-2.4*sz,y+3);b.quadraticCurveTo(X,y-h*.4,X+(q()-.5)*7*sz,y-h);b.quadraticCurveTo(X+1.6*sz,y-h*.3,X+2.6*sz,y+3);b.fill()}},
 flower(b,x,y,r,c){b.fillStyle=c;for(let e=0;e<5;e++){b.beginPath();b.arc(x+Math.cos(e*1.257)*r*.62,y+Math.sin(e*1.257)*r*.62,r*.48,0,7);b.fill()}b.fillStyle='#ffd23f';b.beginPath();b.arc(x,y,r*.38,0,7);b.fill()},
 vine(b,x,y,l,c,q){b.strokeStyle=c[0];b.lineWidth=2;b.lineCap='round';b.beginPath();b.moveTo(x,y);const k=(q()-.5)*24;b.quadraticCurveTo(x+k,y+l*.5,x+k*.3,y+l);b.stroke();for(let i=1;i<l/9;i++){const u=i*9/l,X=x+2*u*(1-u)*k+u*u*k*.3,Y=y+u*l,s=i%2?1:-1;b.fillStyle=c[1+i%2];b.beginPath();b.ellipse(X+s*4,Y,4.6,2.4,s*.6,0,7);b.fill()}},
 rock(b,x,y,w,h,c){b.fillStyle=P.rg(b,x,y-h/2,w*.7,c[2],c[1],c[0]);b.beginPath();b.moveTo(x-w/2,y);b.quadraticCurveTo(x-w*.5,y-h*.8,x-w*.1,y-h);b.quadraticCurveTo(x+w*.45,y-h*.9,x+w/2,y);b.fill()}};
/* the real monkey: kind, skin and everything it wears, as one picture. o: i slot, eq, x,y feet, K size, yaw, w step pose, rot, a, lit, fx mirror, dn=1 my monkey (victory dance), H box height for the dance */
const PK=G.PK={orangutan:.78,gelada:.86,gorilla:.88,snowmac:.9,howler:.93,proboscis:.94,chimp:.96,mandrill:.96,goldsnub:.96,uakari:.97};
G.im=(eq,yaw,w=0)=>window.rotImg&&(rotImg(eq||{},null,yaw,0,1,w,1)||rotImg(eq||{},null,yaw,0,1,0,1))||null;
/* sm = the simple small monkey (games/mini.js) */G.sim=(eq,yaw,w=0)=>window.MINI?MINI.rot(eq||{},null,yaw,0,1,w,1)||MINI.rot(eq||{},null,yaw,0,1,0,1):G.im(eq,yaw,w);
G.mon=(S,o)=>{const k=o.K*(PK[(o.eq||{}).kind]||1),m=S.monkey((o.sm?G.sim:G.im)(o.eq,o.yaw==null?90:o.yaw,o.w||0),o.i,k*(o.res||1)),r=o.rot||0;let X=o.x,Y=o.y;if(o.piv){X-=o.piv*k*Math.sin(r);Y+=o.piv*k*Math.cos(r)}
 S.xf=o.dn&&window.DNC&&window.DNCT?DNCT(X,Y,o.H||140*k):null;if(m)S.put(o.air?{...m,h:m.h*.966,V:m.v+(m.V-m.v)*.966}:m,X,Y+2*k,k*(o.fx||1),k*(o.fy||1),r,o.a==null?1:o.a,o.lit==null?.4:o.lit,o.fl||0);else{S.spr('disc',X,Y-40*k,50*k,66*k,0,0x7a4a24,o.a||1);S.spr('disc',X,Y-92*k,62*k,58*k,0,0x7a4a24,o.a||1);S.spr('disc',X,Y-88*k,42*k,38*k,0,0xe8b98a,o.a||1)}S.xf=null;return k};
/* the same on a 2D context (fallback drawing not needed; used for pictures baked once) */
/* the fur (or skin) colour of a monkey, read from its own picture */
const FU=new WeakMap();G.fur=im=>{if(!im||!im.width)return 0x5a3a22;let c=FU.get(im);if(c==null){const a=G.cvs(12,12),b=a.getContext('2d'),W=im.width,H=im.height;b.drawImage(im,W*.36,H*.60,W*.28,H*.16,0,0,12,12);const d=b.getImageData(0,0,12,12).data,L=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>200)L.push([d[i]*.3+d[i+1]*.6+d[i+2]*.1,d[i]<<16|d[i+1]<<8|d[i+2]]);L.sort((x,y)=>x[0]-y[0]);c=L.length?L[L.length*.4|0][1]:0x5a3a22;FU.set(im,c)}return c};
G.hex=c=>typeof c==='string'&&/^#[0-9a-f]{6}/i.test(c)?parseInt(c.slice(1,7),16):0xffffff;
})();
/* funny faces for the photos (words and drawings mine; the way of painting is that of the jokes of 2026-12-26). In the one frame of a photo the monkey wears one of them: SHF(clothes, face, walking pose, looking left) = a picture of 160 x 200 units, feet at 80,196 */
(()=>{const YF={'':[69,93,1,105],chimp:[72,91,1,102],golden:[70,94,1,105],gorilla:[72,92,1.05,100],tarsier:[65,109,.8,117],baboon:[74,94,1,105],mandrill:[77,95,1,102],snowmac:[73,91,1,108],pygmy:[68,107,.8,116],proboscis:[72,98,.9,103],tamarin:[65,98,.8,114],uakari:[69,97,1,105],gelada:[71,97,1,102],howler:[71,90,1,104],gibbon:[66,98,.9,108],douc:[70,98,.9,107],liontail:[72,98,1,105],marmoset:[63,114,.7,120],ayeaye:[65,103,.85,113],orangutan:[80,86,1.15,100],goldsnub:[72,96,1,105],cyborg:[76,90,1,103]};
    const JP=(b,I='#1d1230')=>({el:(x,y,rx,ry,f,w=0,s=I,r=0)=>{b.beginPath();b.ellipse(x,y,rx,ry,r,0,6.2832);if(f){b.fillStyle=f;b.fill()}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke()}},ph:(d,f,w=0,s=I)=>{const p=new Path2D(d);if(f){b.fillStyle=f;b.fill(p)}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke(p)}}});
    const JIM=eq=>window.GFX&&(GFX.sim||GFX.im)(eq,60,0),JK=(eq,K)=>K*(GFX.PK[(eq||{}).kind]||1);
    /* 160 x 200 units, feet at 80,196. o: k = bigger head, r = tilted head, body = another picture below the neck, tint = colour over the head */
    const JCC=new WeakMap(),JF=(im,eq,key,fn,o={})=>{let C=JCC.get(im);if(!C)JCC.set(im,C={});if(C[key])return C[key];const z=o.z||1.7,cc=GFX.cvs(160*z,200*z),b=cc.getContext('2d',{willReadFrequently:true}),q=im.width/104,[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''],B=o.body||im,q2=B.width/104,k=o.k||1.22;b.imageSmoothingQuality='high';b.scale(z,z);
     b.translate(28,34);b.save();b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(-52,-nk);b.drawImage(im,0,0,104*q,(nk+1)*q,0,0,104,nk+1);if(o.tint){b.globalCompositeOperation='source-atop';b.fillStyle=o.tint;b.fillRect(-30,-40,170,nk+42)}b.restore();
     b.globalCompositeOperation='destination-over';b.drawImage(B,0,(nk-8)*q2,104*q2,(162*.966-nk+8)*q2,0,nk-8,104,162*.966-nk+8);b.globalCompositeOperation='source-over';
     b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(mx-52,my-nk);b.scale(s,s);b.lineCap=b.lineJoin='round';fn(b,JP(b),o.fur||'#6b4326');return C[key]=cc};
 const EY=(p,a,b,r=9.5,c=2.8)=>{for(const[x,q]of[[-6,a],[11,b]]){p.el(x,-18,r,r*1.12,'#fff',2.3);p.el(x+q[0],-18+q[1],c,c*1.1,'#1d1230')}},
 L=[
 /* cross-eyed, tongue out */(b,p)=>{EY(p,[4,2],[-4,2]);p.ph('M-9 0Q5 9 19-1Q16 10 5 10Q-6 10-9 0z','#5a0818',2.2);p.ph('M2 5Q1 21 7 22Q14 21 12 5z','#ff6f91',2,'#a82c40');p.ph('M7 8V16',0,1.3,'#a82c40')},
 /* a scream: tiny pupils, a huge mouth */(b,p)=>{EY(p,[0,0],[0,0],11,1.7);p.el(5,7,11,13.5,'#5a0818',2.6);p.ph('M-2-3H12V1H-2z','#fff',1);p.el(5,15,6,4.5,'#ff6f91');p.ph('M-15-35L-5-32M20-35L11-32',0,3)},
 /* crying */(b,p)=>{for(const x of[-6,11])p.ph(`M${x-8}-17Q${x}-25 ${x+8}-17`,0,3.4);for(const[x,d]of[[-9,-1],[15,1]])p.ph(`M${x-3}-15Q${x+d*9}-3 ${x+d*8} 20Q${x+d*13} 22 ${x+d*16} 17Q${x+d*17}-6 ${x+4}-15z`,'#7fd4ff',1.6,'#2f86c8');p.ph('M-6 9Q-2-1 5 0T16 9Q10 4 5 5T-6 9z','#5a0818',2.2);p.ph('M-14-29L-3-32M20-29L9-32',0,3)},
 /* cheeks full, holding it in */(b,p)=>{EY(p,[0,-4],[0,-4]);for(const x of[-11,21])p.el(x,4,9,8.5,'#ff9a7a',1.8);p.ph('M0 4Q5 0 10 4M0 4Q5 8 10 4',0,2.4);for(const[x,y]of[[-20,-34],[28,-30]])p.ph(`M${x} ${y}q-5 8 0 10q5-2 0-10z`,'#7fd4ff',1.4,'#2f86c8')},
 /* spirals */(b,p)=>{for(const x of[-6,11]){p.el(x,-18,10,11,'#fff',2.3);let d='';for(let i=0;i<26;i++){const a=i*.62,r=i*.33;d+=(i?'L':'M')+(x+Math.cos(a)*r).toFixed(1)+' '+(-18+Math.sin(a)*r*1.1).toFixed(1)}p.ph(d,0,1.8)}p.ph('M-9 4Q-4-2 1 4T11 4T20 2',0,3);p.ph('M12 4Q12 13 17 13Q21 11 19 3z','#ff6f91',1.8,'#a82c40')},
 /* all teeth, very sorry */(b,p)=>{EY(p,[5,0],[5,0]);p.ph('M-11-3Q5-7 21-3Q23 10 5 11Q-13 10-11-3z','#fff',2.4);p.ph('M-11 3Q5 5 22 3M-4-5V10M3-5V11M10-5V11M16-4V9',0,1.5);p.ph('M-15-31L-3-36M20-31L9-36',0,3);p.ph('M-21-26q-5 8 0 10q5-2 0-10z','#7fd4ff',1.4,'#2f86c8')},
 /* half asleep, drooling, two teeth */(b,p)=>{EY(p,[-1,4],[2,1]);p.ph('M-16-19Q-6-26 4-19L4-30H-16z','#c98f62',2);p.ph('M-8 1Q4 12 18 0',0,2.8);p.ph('M-1 5H4V11H-1zM8 5H13V10H8z','#fff',1.5);p.ph('M17 2q-3 12 1 17q6 0 4-7z','#bfeaff',1.4,'#2f86c8')},
 /* a snot bubble */(b,p)=>{p.ph('M-14-17Q-6-24 2-17M4-17Q11-24 19-17',0,3.2);p.el(5,10,6,5,'#5a0818',2.2);p.el(17,1,12,12,'#b8f07acc',1.8,'#5a9a2a');p.el(13,-4,3,4,'#ffffffcc');p.ph('M-14-28L-3-26M20-28L9-26',0,3)},
 /* eyes popping out */(b,p)=>{for(const[x,d]of[[-6,-1],[11,1]]){p.ph(`M${x-3}-14L${x+d*8-3}-34H${x+d*8+4}L${x+3}-14z`,'#ffd9c9',1.8);p.el(x+d*8,-39,10,11,'#fff',2.3);p.el(x+d*8+d,-38,2.6,3,'#1d1230');p.ph(`M${x+d*8-8}-43l4 2M${x+d*8+8}-34l-4-1`,0,1,'#ff5a5a')}p.el(5,5,6,8,'#5a0818',2.4)}];
 window.SHF=(eq,n,w,left)=>{const k=n%L.length,im=(GFX.sim||GFX.im)(eq,60,w||0)/* made in the background, so asked for early by SHM */;if(!im)return null;const c=JF(im,eq,'sh'+k,(b,p)=>L[k](b,p),{k:1.3});if(!left)return c;const f=GFX.cvs(c.width,c.height),x=f.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return f};SHF.N=L.length;/* large and with all details, for a monkey close to the camera */SHF.big=(eq,n)=>{if(window.MKFUN)return MKFUN(eq,n);const k=n%L.length,im=GFX.im(eq,60,0);return im?JF(im,eq,'sb'+k,(b,p)=>L[k](b,p),{k:1.3,z:3}):null};
 /* the winner of a photo finish: 0 mouth open for a long tongue, 1 eyes shut, for long lips; both are painted by shmFin */SHF.fin=(eq,v)=>{const im=GFX.im(eq,60,0),[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''];return im?{c:JF(im,eq,'sf'+v,(b,p)=>{if(v){for(const x of[-6,11])p.ph(`M${x-8}-15Q${x}-24 ${x+8}-15`,0,3.4);p.ph('M-15-29L-4-32M20-32L9-29',0,3);p.el(-12,-3,5,3.4,'#ff8a8acc')}else{EY(p,[5,1],[5,1],10.5,3);p.ph('M-15-36Q-6-42 2-35M5-35Q12-42 20-36',0,3);p.ph('M-10-3Q5-7 19-4Q21 13 5 15Q-9 13-10-3z','#5a0818',2.4);p.ph('M-6-3.6Q5-6 15-4V0H-6z','#fff',1)}},{k:1.3,z:3}),x:80+1.3*(mx-52+5*s),y:34+nk+1.3*(my-nk+5*s),s}:null}})();
