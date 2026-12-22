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
const RAMP=[[255,244,215],[255,186,84],[255,118,30],[190,52,18],[70,34,26]],ramp=k=>{const f=Math.min(3.999,k*4),i=f|0,u=f-i,a=RAMP[i],b=RAMP[i+1];return((a[0]+(b[0]-a[0])*u)<<16)|((a[1]+(b[1]-a[1])*u)<<8)|(a[2]+(b[2]-a[2])*u)};

/* o: {A arena, cv game canvas, calm() = effects switched off, progs:{name:fragment source after HEAD}, amb:[r,g,b] light with no lamps (.5 = as painted)} */
function make(o){
 const {A,cv}=o,g=document.createElement('canvas');g.className='shgl';g.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 let gl=null;try{gl=g.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:!!window.__shKeep})}catch(e){}
 if(!gl)return null;
 const B0=base(),C=B0.C,calm=()=>!!(o.calm&&o.calm()),G={ok:true,why:'',q:0,stat:{n:0,ms:0,quads:0,calls:0},amb:o.amb||[.5,.5,.5],C,rn,hx,t:0,D:1,calm};
 const stop=why=>{G.ok=false;G.why=why;g.style.display='none'};
 const mk=(vs,fs)=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('gfx link '+gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join(' '));
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
 const tex=(src,w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};

 let prog,PR={},vao,vbo,ibo,atT,lmT,lmF,lw=0,lh=0,cw=0,ch=0,AW=0,AH=0,gen=0;const MAXQ=3200,ST=24,buf=new ArrayBuffer(MAXQ*4*ST),F=new Float32Array(buf),U=new Uint8Array(buf);let nq=0,bat=[],cur=null;
 /* one 2048 picture sheet: the small sprites above, and every picture a game asks for (monkeys, ships, weapons, texts) */
 let PC=new Map(),ax=2,ay=0,ash=0,full=false;
 const sheet=()=>{gl.bindTexture(gl.TEXTURE_2D,atT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,AT,AT,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,B0.c);PC.clear();ax=2;ay=Math.max(B0.h,640)+4;ash=0;full=false};
 const room=(w,h)=>{if(ax+w+2>AT){ax=2;ay+=ash+3;ash=0}if(ay+h+2>AT){full=true;return null}const r=[ax,ay];ax+=w+3;ash=Math.max(ash,h);return r};
 const upl=(c,at)=>{gl.bindTexture(gl.TEXTURE_2D,atT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,at[0],at[1],gl.RGBA,gl.UNSIGNED_BYTE,c)};
 /* pic: a w x h picture painted by fn(ctx) with 0,0 at px,py, kept in the sheet. res = pixels for each unit; ttl = paint again after so many seconds */
 G.pic=(key,w,h,px,py,res,fn,ttl)=>{let c=PC.get(key);if(c&&!(ttl&&G.t-c.t>ttl))return c;const pw=Math.max(1,Math.ceil(w*res)),ph=Math.max(1,Math.ceil(h*res));let at=c&&c.at;if(!at){at=room(pw,ph);if(!at)return C.none||(C.none={...C.px,w,h,px,py})}
  const cc=cvs(pw,ph),x=cc.getContext('2d');x.imageSmoothingQuality='high';x.scale(pw/w,ph/h);x.translate(px,py);fn(x);upl(cc,at);c={u:at[0]/AT,v:at[1]/AT,U:(at[0]+pw)/AT,V:(at[1]+ph)/AT,w,h,px,py,at,t:G.t};PC.set(key,c);return c};
 const last=[];
 /* a turned monkey picture (rotImg gives 104 x 162 units, feet at the bottom); K = size of one unit on the screen */
 G.monkey=(im,i,K)=>{if(!im)return last[i]||null;const r=Math.min(im.width/104,Math.max(.4,K*G.D*1.1));return last[i]=G.pic(im,104,162,52,162,r,x=>x.drawImage(im,-52,-162,104,162))};
 const init=()=>{prog=mk(VS,FS);PR={};for(const k in o.progs||{})PR[k]=mk(VS,HEAD+o.progs[k]);
  vao=gl.createVertexArray();gl.bindVertexArray(vao);vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,ST,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,ST,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,ST,16);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,true,ST,20);
  const ix=new Uint16Array(MAXQ*6);for(let i=0;i<MAXQ;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  atT=tex(null,AT,AT);sheet();last.length=0;lmT=null;lmF=gl.createFramebuffer();cw=0;gen++;gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)};
 /* big pictures (a painted arena): G.big(name,version,()=>canvas) uploads again only when the version changes */
 const BG={};G.big=(k,ver,fn)=>{ver=gen+'|'+ver;let b=BG[k];if(!b||b.v!==ver){if(b&&b.gen===gen)gl.deleteTexture(b.t);const c=fn();b=BG[k]={v:ver,gen,t:tex(c)}}return b.t};
 G.maxT=()=>Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)||4096);
 const size=()=>{const cap=[2,1.5,1.2][G.q],d=Math.min(cap,devicePixelRatio||1),w=Math.round(AW*d),h=Math.round(AH*d);if(w===cw&&h===ch)return;cw=g.width=w;ch=g.height=h;G.D=d;sheet();last.length=0;
  if(lmT)gl.deleteTexture(lmT);lw=Math.max(8,Math.round(AW/6));lh=Math.max(8,Math.round(AH/6));lmT=tex(null,lw,lh);gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,lmT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};

 /* ---------- placing: game units -> screen (scale, move, turn) ---------- */
 let ma=1,mb=0,mx=0,my=0,W0={S:1,OX:0,OY:0,r:0},shx=0,shy=0,sh=0;
 G.world=(S,OX,OY,r=0)=>{W0={S,OX,OY,r};ma=S*Math.cos(r);mb=S*Math.sin(r);mx=OX+shx;my=OY+shy};G.ui=()=>{ma=1;mb=0;mx=my=0};
 G.w2=(px,py)=>{const c=Math.cos(W0.r),s=Math.sin(W0.r),a=(px-W0.OX)/W0.S,b=(py-W0.OY)/W0.S;return[a*c+b*s,b*c-a*s]};
 const useT=(t,ex)=>{if(!cur||cur.t!==t||cur.ex||ex){cur={t,s:nq,n:0,ex};bat.push(cur)}};G.sheet=()=>useT(atT);
 const quad=(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl,col2)=>{if(nq>=MAXQ||a<=0)return;const D=G.xf;if(D){let t=x0;x0=t*D[0]+y0*D[2]+D[4];y0=t*D[1]+y0*D[3]+D[5];t=x1;x1=t*D[0]+y1*D[2]+D[4];y1=t*D[1]+y1*D[3]+D[5];t=x2;x2=t*D[0]+y2*D[2]+D[4];y2=t*D[1]+y2*D[3]+D[5];t=x3;x3=t*D[0]+y3*D[2]+D[4];y3=t*D[1]+y3*D[3]+D[5]}let i=nq*24,b=nq*4*ST;const l=(lit||0)*255|0,f=(fl||0)*255|0,al=add?0:a*255|0;
  let r=((col>>16)&255)*a|0,gg=((col>>8)&255)*a|0,bb=(col&255)*a|0;
  const V=(x,y,u,v)=>{F[i]=x*ma-y*mb+mx;F[i+1]=x*mb+y*ma+my;F[i+2]=u;F[i+3]=v;i+=6;U[b+16]=r;U[b+17]=gg;U[b+18]=bb;U[b+19]=al;U[b+20]=l;U[b+21]=f;b+=ST};
  V(x0,y0,c.u,c.v);V(x1,y1,c.U,c.v);if(col2!=null){r=((col2>>16)&255)*a|0;gg=((col2>>8)&255)*a|0;bb=(col2&255)*a|0}V(x2,y2,c.U,c.V);V(x3,y3,c.u,c.V);nq++;cur.n++};
 const spr=(k,x,y,w,h,rot,col,a,add,lit,fl)=>{const c=typeof k==='string'?C[k]:k;w/=2;h/=2;if(!rot){quad(c,x-w,y-h,x+w,y-h,x+w,y+h,x-w,y+h,col,a,add,lit,fl);return}const s=Math.sin(rot),q=Math.cos(rot),px=w*q,py=w*s,bx=-h*s,by=h*q;quad(c,x-px-bx,y-py-by,x+px-bx,y+py-by,x+px+bx,y+py+by,x-px+bx,y-py+by,col,a,add,lit,fl)};
 /* put: a pic with its 0,0 at x,y, stretched sx,sy (negative = mirrored) and turned */
 G.put=(c,x,y,sx=1,sy=1,rot=0,a=1,lit=0,fl=0,col=0xffffff,add=0)=>{const x0=-c.px*sx,x1=(c.w-c.px)*sx,y0=-c.py*sy,y1=(c.h-c.py)*sy,s=Math.sin(rot),q=Math.cos(rot);quad(c,x+x0*q-y0*s,y+x0*s+y0*q,x+x1*q-y0*s,y+x1*s+y0*q,x+x1*q-y1*s,y+x1*s+y1*q,x+x0*q-y1*s,y+x0*s+y1*q,col,a,add,lit,fl)};
 G.grad=(x,y,w,h,c0,c1,a=1,add=0,lit=0)=>quad(C.px,x,y,x+w,y,x+w,y+h,x,y+h,c0,a,add,lit,0,c1);
 const line=(x0,y0,x1,y1,w,col,a,add)=>spr('px',(x0+x1)/2,(y0+y1)/2,Math.hypot(x1-x0,y1-y0),w,Math.atan2(y1-y0,x1-x0),col,a,add);
 G.quad=quad;G.spr=spr;G.line=line;
 G.area=(name,x,y,w,h,u={},blend)=>{useT(u.t||atT,{p:name,r:[x,y,w,h],u,blend});quad(FULL,x,y,x+w,y,x+w,y+h,x,y+h,0xffffff,1);useT(atT)};
 /* back: a costly shader for the whole screen, drawn small (sc) and only every few frames, then stretched: saves battery */
 const LB={};let fno=0,pre=[];G.back=(name,u,sc=.5,every=3)=>{const w=Math.max(8,Math.round(cw*sc)),h=Math.max(8,Math.round(ch*sc));let b=LB[name];const nw=!b||b.gen!==gen||b.w!==w||b.h!==h;if(nw){if(b&&b.gen===gen){gl.deleteTexture(b.t);gl.deleteFramebuffer(b.f)}b=LB[name]={gen,w,h,t:tex(null,w,h),f:gl.createFramebuffer()};gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
  if(nw||fno%every===0){const e={t:atT,s:nq,n:0,b,ex:{p:name,r:[0,0,AW,AH],u}};cur=e;quad(FULL,0,0,AW,0,AW,AH,0,AH,0xffffff,1);pre.push(e)}useT(b.t);quad({u:0,v:1,U:1,V:0},0,0,AW,0,AW,AH,0,AH,0xffffff,1);useT(atT)};
 G.picture=(t,x,y,w,h,lit=0,a=1,col=0xffffff)=>{useT(t);quad(FULL,x,y,x+w,y,x+w,y+h,x,y+h,col,a,0,lit);useT(atT)};
 G.label=(s,x,y,sz,col,sw=3,sc=1,a=1,rtl)=>{const key='T'+s+'|'+sz+'|'+col+'|'+sw;let t=PC.get(key);if(!t){const f=`700 ${sz}px Fredoka,sans-serif`,m=cvs(4,4).getContext('2d');m.font=f;const w=Math.ceil(m.measureText(String(s)).width+sw*2+4),h=Math.ceil(sz*1.5+sw);t=G.pic(key,w,h,w/2,h/2,Math.max(1.5,W0.S*G.D*1.05),q=>{q.font=f;q.textAlign='center';q.textBaseline='middle';q.direction=rtl===0?'ltr':'inherit';q.lineJoin='round';if(sw){q.lineWidth=sw;q.strokeStyle='#0b0826';q.strokeText(s,0,0)}q.fillStyle=col;q.fillText(s,0,0)})}G.put(t,x,y,sc,sc,0,a);return t.w};

 /* ---------- lights, particles ---------- */
 let PT=[],LI=[],LN=[],FT=[];
 G.light=(x,y,r,c,a)=>LN.push([x*ma-y*mb+mx,x*mb+y*ma+my,r*Math.hypot(ma,mb),c,a]);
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
 G.begin=(w,h)=>{if(!G.ok)return 0;if(gl.isContextLost()){stop('lost');return 0}t0=performance.now();const raw=lt?t0-lt:16,dt=Math.min(.05,Math.max(.001,raw/1000));lt=t0;
  /* too slow for 4 s: draw fewer pixels, and in the end go back to the old drawing */
  if(!window.__shKeep&&raw>0&&raw<400){slow=slow*.98+raw*.02;okT+=raw;if(okT>4000&&slow>47){okT=0;slow=0;if(G.q<2)G.q++;else{stop('slow');return 0}}}
  AW=w;AH=h;size();if(full)sheet();G.t+=dt;upd(dt);nq=0;fno++;bat=[];pre=[];cur=null;LN=[];G.ui();useT(atT);return dt};
 G.end=()=>{/* the light map is small: every light adds up in it, so many lights cost the same as one */
  const l0=nq,Lb={n:0};cur=Lb;G.world(W0.S,W0.OX,W0.OY,W0.r);for(const l of LI){const k=1-l.t/l.d;spr('glow',l.x,l.y,l.r*2,l.r*2,0,l.c,Math.min(1,l.a*k*k),1)}G.ui();for(const l of LN)spr('glow',l[0],l[1],l[2]*2,l[2]*2,0,l[3],Math.min(1,l[4]),1);
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,F,0,nq*24);
  let pr=null,calls=0;const use=p=>{if(pr===p)return;pr=p;gl.useProgram(p.p);gl.uniform2f(p.u.uQ,AW,AH);if(p.u.uT)gl.uniform1i(p.u.uT,0);if(p.u.uM)gl.uniform1i(p.u.uM,1);if(p.u.uTm)gl.uniform1f(p.u.uTm,G.t%3600)};
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atT);
  const area=b=>{const p=PR[b.ex.p],e=b.ex;use(p);gl.uniform4f(p.u.uR,...e.r);for(const k of['uA','uB','uC'])if(p.u[k]&&e.u[k])gl.uniform4f(p.u[k],...e.u[k])};
  gl.disable(gl.BLEND);for(const b of pre){gl.bindFramebuffer(gl.FRAMEBUFFER,b.b.f);gl.viewport(0,0,b.b.w,b.b.h);area(b);gl.drawElements(gl.TRIANGLES,b.n*6,gl.UNSIGNED_SHORT,b.s*12);calls++}
  gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.viewport(0,0,lw,lh);gl.clearColor(...G.amb,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);use(prog);if(Lb.n){gl.drawElements(gl.TRIANGLES,Lb.n*6,gl.UNSIGNED_SHORT,l0*12);calls++}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,lmT);gl.activeTexture(gl.TEXTURE0);
  for(const b of bat){if(!b.n)continue;if(b.ex){area(b);if(b.ex.blend)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}else{use(prog);gl.enable(gl.BLEND)}
   gl.bindTexture(gl.TEXTURE_2D,b.t);gl.drawElements(gl.TRIANGLES,b.n*6,gl.UNSIGNED_SHORT,b.s*12);calls++}
  G.stat={n:G.stat.n+1,ms:G.stat.ms+performance.now()-t0,quads:nq,calls,pt:PT.length}};
 /* run(w,h,fn): one whole frame; an error in the drawing goes back to the 2D drawing instead of stopping the game */
 G.run=(w,h,fn)=>{try{const dt=G.begin(w,h);if(!dt)return false;fn(dt);G.end();return G.ok}catch(e){console.error(e);stop('error');return false}};
 let dead=false;G.free=()=>{if(dead)return;dead=true;G.ok=false;if(!G.why)G.why='free';const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()};
 g.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)stop('lost')});
 g.addEventListener('webglcontextrestored',()=>{if(dead)return;try{init();lt=0;G.ok=true;G.why='';g.style.display=''}catch(e){stop('error')}});
 try{init()}catch(e){console.error(e);return null}
 A.insertBefore(g,cv);G.canvas=g;G.gl=gl;window.__gfx=G;return G}
window.GFX={make,on:true,cvs,seeded};
})();
