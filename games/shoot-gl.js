/* Banana battle drawn by the graphics card (WebGL2). Trial, 2026-12-22.
   The game rules stay in index.html; this file only draws. SHGL.make(o) returns {ok, draw(state), fx, free()} or null when WebGL2 is missing,
   and sets ok=false when the context is lost or the phone is too slow, so the game goes back to the Canvas 2D drawing. No library. */
(()=>{
const VS=`#version 300 es
layout(location=0) in vec2 aP;layout(location=1) in vec2 aT;layout(location=2) in vec4 aC;layout(location=3) in vec4 aK;
uniform vec4 uV;out vec2 vT;out vec4 vC;out vec2 vK;out vec2 vL;
void main(){vec2 p=aP*uV.xy+uV.zw;gl_Position=vec4(p,0.,1.);vT=aT;vC=aC;vK=aK.xy;vL=p*.5+.5;}`;
/* sprites: colour is premultiplied; alpha 0 in the colour = additive light. vK.x how much the light map counts, vK.y white flash */
const FS=`#version 300 es
precision mediump float;uniform sampler2D uT,uM;in highp vec2 vT;in vec4 vC;in vec2 vK;in vec2 vL;out vec4 o;
void main(){vec4 c=texture(uT,vT)*vC;vec3 l=min(texture(uM,vL).rgb*2.,vec3(1.42));c.rgb*=mix(vec3(1.),l,vK.x);c.rgb=mix(c.rgb,vec3(c.a),vK.y);o=c;}`;
/* ground: baked picture * light map, bent by shock waves and (sun) warm air */
const GFS=`#version 300 es
precision highp float;uniform sampler2D uT,uM;uniform vec4 uW[3];uniform vec2 uQ;uniform vec2 uH;in vec2 vT;in vec2 vL;out vec4 o;
void main(){vec2 px=vec2(vL.x,1.-vL.y)*uQ,d=vec2(0.);vec3 l=texture(uM,vL).rgb*2.;l/=1.+max(l-1.,0.)*.45;
for(int i=0;i<3;i++){vec4 w=uW[i];if(w.w>0.){vec2 e=px-w.xy;float r=length(e)+.001,k=(r-w.z)/16.;d+=e/r*exp(-k*k)*w.w;}}
d+=uH.x*vec2(sin(px.y*.045+uH.y*3.)+sin(px.y*.11-uH.y*4.3),cos(px.x*.05+uH.y*2.6));
vec2 g=vec2(dFdx(vT.x),-dFdy(vT.y));
o=vec4(texture(uT,vT-d*uH2_).rgb*l,1.);}`.replace('uniform vec2 uH;','uniform vec2 uH;uniform vec2 uH2_;').replace('vec2 g=vec2(dFdx(vT.x),-dFdy(vT.y));\n','');
const PFS=`#version 300 es
precision mediump float;uniform sampler2D uT,uM;in highp vec2 vT;in vec2 vL;out vec4 o;
void main(){vec3 l=texture(uM,vL).rgb*2.;l/=1.+max(l-1.,0.)*.45;o=vec4(texture(uT,vT).rgb*l,1.);}`;
/* the Sun ground with its trembling heat while no shock wave is on: the same picture as GFS without the three wave tests a pixel */const SFS=`#version 300 es
precision highp float;uniform sampler2D uT,uM;uniform vec2 uQ;uniform vec2 uH;uniform vec2 uH2_;in vec2 vT;in vec2 vL;out vec4 o;
void main(){vec2 px=vec2(vL.x,1.-vL.y)*uQ;vec3 l=texture(uM,vL).rgb*2.;l/=1.+max(l-1.,0.)*.45;
vec2 d=uH.x*vec2(sin(px.y*.045+uH.y*3.)+sin(px.y*.11-uH.y*4.3),cos(px.x*.05+uH.y*2.6));o=vec4(texture(uT,vT-d*uH2_).rgb*l,1.);}`;
/* water: moving waves, light net, glints and foam along the bank */
const WFS=`#version 300 es
precision highp float;uniform sampler2D uM;uniform vec4 uR;uniform float uTm;in vec2 vT;in vec2 vL;out vec4 o;
float net(vec2 p,float t){float a=sin(p.x+t+sin(p.y*1.3+t*.7)*1.4),b=sin(p.y*1.1-t*.8+sin(p.x*.9-t*.5)*1.6);return pow(1.-abs(a+b)*.5,5.);}
void main(){vec2 p=vT*uR.zw,q=uR.xy+p;vec2 e=min(p,uR.zw-p);vec2 rc=max(10.-e,0.);float ed=min(e.x,e.y);if(rc.x>0.&&rc.y>0.)ed=10.-length(rc);
float cov=clamp(ed*1.6,0.,1.);float t=uTm;
vec3 c=mix(vec3(.24,.66,.98),vec3(.10,.40,.86),smoothstep(0.,46.,ed));
float n=net(q*.075,t*1.1),n2=net(q.yx*.12+4.,t*.8);c+=vec3(.55,.8,.9)*(n*.34+n2*.16);
float w=sin(q.x*.05+sin(q.y*.07+t)*2.+t*1.5);c+=.05*w;
c+=pow(net(q*.19+vec2(t*.5,-t*.3),t*1.7)*n,2.)*1.1;
float fo=smoothstep(6.5+2.*sin(q.x*.13+q.y*.17+t*2.),1.5,ed);c=mix(c,vec3(.95,1.,1.),fo*.8);
vec3 l=min(texture(uM,vL).rgb*2.,vec3(1.6));c=c*l+max(l-1.1,0.)*(.1+n*.7);o=vec4(c*cov,cov);}`;
const TAU=6.28318,R=Math.random,rn=(a,b)=>a+R()*(b-a),hx=h=>typeof h==='number'?h:parseInt(h.slice(1).length===3?h.slice(1).replace(/./g,'$&$&'):h.slice(1,7),16);
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function make(o){
 const {A,cv,W,H,B,GM,P,WP,WSV,WIM,GL:GLEN,IT,GR,GRR,SUN,PR,me}=o;
 const g=document.createElement('canvas');g.className='shgl';g.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 let gl=null;try{gl=g.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:!!window.__shKeep})}catch(e){}
 if(!gl)return null;const kill=window.GLK?GLK(gl,g):()=>{};
 const api={ok:true,why:'',q:GQ.start(gl),stat:{n:0,ms:0,quads:0,calls:0}};
 const stop=why=>{api.ok=false;api.why=why;g.style.display='none';cv.style.opacity=''};
 const mk=(vs,fs)=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('shgl link '+gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join(' '));
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
 const tex=(src,w,h)=>{if(window.TRY&&src)TRY.up=(TRY.up||0)+1;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};

 /* ---------- pictures: small sprites, drawn once in code ---------- */
 /* wide, high: with every weapon's own shots the sheet needs up to 1096 */const AT=1024,AV=1280,atC=cvs(AT,AV),ax=atC.getContext('2d'),C={};let sx0=2,sy0=2,sh0=0;
 const CL=[],cellP=(k,fn)=>{const q=C[k];ax.save();ax.beginPath();ax.rect(q.x,q.y,q.w,q.h);ax.clip();ax.translate(q.x,q.y);fn(ax,q.w,q.h);ax.restore()},cell=(k,w,h,fn)=>{if(fn)CL.push([k,fn]);if(sx0+w+2>AT){sx0=2;sy0+=sh0+4;sh0=0}if(sy0+h>AV)console.error('shoot-gl: the picture sheet is full, '+k);ax.save();ax.beginPath();ax.rect(sx0,sy0,w,h);ax.clip();ax.translate(sx0,sy0);fn&&fn(ax,w,h);ax.restore();C[k]={u:sx0/AT,v:sy0/AV,U:(sx0+w)/AT,V:(sy0+h)/AV,x:sx0,y:sy0,w,h};sx0+=w+4;sh0=Math.max(sh0,h)};
 const rad=(x,r,st,cx=r,cy=r)=>{const q=x.createRadialGradient(cx,cy,0,cx,cy,r);for(const [a,c] of st)q.addColorStop(a,c);x.fillStyle=q;x.fillRect(cx-r,cy-r,r*2,r*2)};
 cell('px',8,8,x=>{x.fillStyle='#fff';x.fillRect(0,0,8,8)});{const c=C.px;c.u=c.U=(c.x+4)/AT;c.v=c.V=(c.y+4)/AV}
 cell('glow',128,128,x=>rad(x,64,[[0,'#fff'],[.18,'#ffffffb0'],[.45,'#ffffff40'],[.75,'#ffffff0c'],[1,'#fff0']]));
 cell('disc',96,96,x=>{x.fillStyle='#fff';x.beginPath();x.arc(48,48,46,0,7);x.fill()});
 cell('soft',96,96,x=>rad(x,48,[[0,'#fff'],[.4,'#ffffffc0'],[.75,'#ffffff40'],[1,'#fff0']]));
 cell('puff',128,128,x=>{const r=seeded(77);for(let i=0;i<26;i++){const a=r()*TAU,d=r()*30,q=16+r()*18;rad(x,q,[[0,'#ffffff55'],[.6,'#ffffff30'],[1,'#fff0']],64+Math.cos(a)*d,64+Math.sin(a)*d)}});
 cell('fire',128,128,x=>{const r=seeded(31);rad(x,46,[[0,'#fff'],[.5,'#ffffffa0'],[1,'#fff0']],64,64);for(let i=0;i<18;i++){const a=r()*TAU,d=18+r()*22,q=9+r()*13;rad(x,q,[[0,'#ffffffb0'],[.7,'#ffffff50'],[1,'#fff0']],64+Math.cos(a)*d,64+Math.sin(a)*d)}});
 cell('ring',128,128,x=>{const q=x.createRadialGradient(64,64,40,64,64,63);q.addColorStop(0,'#fff0');q.addColorStop(.55,'#ffffff60');q.addColorStop(.82,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,128,128)});
 cell('thin',128,128,x=>{x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(64,64,59,0,7);x.stroke()});
 cell('streak',128,24,x=>{for(let y=0;y<24;y++){const f=Math.pow(1-Math.abs(y-11.5)/12,2),q=x.createLinearGradient(0,0,128,0);q.addColorStop(0,'#fff0');q.addColorStop(.85,`rgba(255,255,255,${f})`);q.addColorStop(1,`rgba(255,255,255,${f*.4})`);x.fillStyle=q;x.fillRect(0,y,128,1)}});
 cell('flash',128,96,x=>{x.translate(20,48);const q=x.createRadialGradient(0,0,0,0,0,104);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ffffffd0');q.addColorStop(1,'#fff0');x.fillStyle=q;for(const [a,l,w] of[[0,104,13],[.42,62,9],[-.42,62,9],[.95,38,8],[-.95,38,8]]){x.save();x.rotate(a);x.beginPath();x.moveTo(0,-w);x.quadraticCurveTo(l*.5,-w*.8,l,0);x.quadraticCurveTo(l*.5,w*.8,0,w);x.fill();x.restore()}x.beginPath();x.arc(0,0,17,0,7);x.fill()});
 cell('ban',64,48,x=>{if(window.AI){x.drawImage(AI.ban,2,2,60,60*AI.ban.height/AI.ban.width);return}x.lineJoin='round';x.fillStyle='#ffd83a';x.strokeStyle='#8a6200';x.lineWidth=4;x.beginPath();x.moveTo(6,12);x.quadraticCurveTo(12,42,40,40);x.quadraticCurveTo(54,38,58,26);x.quadraticCurveTo(38,32,26,20);x.quadraticCurveTo(18,12,14,6);x.closePath();x.stroke();x.fill();x.strokeStyle='#fff3a0';x.lineWidth=3;x.beginPath();x.moveTo(14,18);x.quadraticCurveTo(22,34,42,35);x.stroke();x.fillStyle='#6b4a10';x.fillRect(5,5,9,7)});
 cell('chunk',40,40,x=>{x.fillStyle='#fff0b0';x.strokeStyle='#c99a1a';x.lineWidth=4;x.beginPath();x.arc(20,20,14,0,7);x.fill();x.stroke();x.fillStyle='#b98a2a';for(const a of[0,2.1,4.2]){x.beginPath();x.ellipse(20+Math.cos(a)*5,20+Math.sin(a)*5,2.4,1.3,a,0,7);x.fill()}});
 cell('leaf',40,24,x=>{x.fillStyle='#4cbf55';x.strokeStyle='#1f6b2c';x.lineWidth=2;x.beginPath();x.moveTo(3,12);x.quadraticCurveTo(18,-2,37,12);x.quadraticCurveTo(18,26,3,12);x.fill();x.stroke();x.beginPath();x.moveTo(5,12);x.lineTo(33,12);x.stroke()});
 cell('case',24,12,x=>{x.fillStyle='#e0a82e';x.fillRect(2,2,20,8);x.fillStyle='#fff0a8';x.fillRect(2,3,20,2);x.fillStyle='#8a5a10';x.fillRect(2,2,3,8)});
 cell('scorch',160,160,x=>{const r=seeded(5);rad(x,78,[[0,'#120a04f0'],[.45,'#1c1007b0'],[.8,'#1c100740'],[1,'#1c100700']],80,80);x.fillStyle='#160c05';for(let i=0;i<44;i++){const a=r()*TAU,l=44+r()*32;x.globalAlpha=.08+r()*.16;x.save();x.translate(80,80);x.rotate(a);x.beginPath();x.moveTo(18,-4-r()*4);x.lineTo(l,0);x.lineTo(18,4+r()*4);x.fill();x.restore()}});
 cell('bub',160,160,x=>{const q=x.createRadialGradient(80,80,30,80,80,78);q.addColorStop(0,'#ffffff08');q.addColorStop(.7,'#ffffff1c');q.addColorStop(.93,'#ffffffc0');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,160,160);x.beginPath();x.arc(80,80,72,0,7);x.clip();x.strokeStyle='#ffffff38';x.lineWidth=2;const s=15;for(let j=-6;j<7;j++)for(let i=-6;i<7;i++){const cx=80+(i+(j&1)/2)*s*1.732,cy=80+j*s*1.5;x.beginPath();for(let k=0;k<6;k++){const a=k*TAU/6+TAU/12;x.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s)}x.closePath();x.stroke()}});
 cell('bul',48,28,x=>{if(window.AI){const h=27,w=h*AI.ban.width/AI.ban.height;x.drawImage(AI.ban,24-w/2,.5,w,h);return}x.fillStyle='#ffd23f';x.strokeStyle='#8a6200';x.lineWidth=4;x.beginPath();x.ellipse(24,14,20,10,0,0,7);x.stroke();x.fill();x.fillStyle='#fffbe0';x.beginPath();x.ellipse(28,10.5,11,3.6,0,0,7);x.fill()});
 cell('rkt',96,48,x=>{x.translate(40,24);x.lineJoin='round';x.strokeStyle='#22280f';x.lineWidth=4;const S=q=>{x.stroke();x.fill()};x.fillStyle='#7a1010';x.beginPath();x.moveTo(-34,-18);x.lineTo(-14,-9);x.lineTo(-14,9);x.lineTo(-34,18);x.closePath();S();x.fillStyle='#5a6b3a';x.beginPath();x.rect(-30,-10,48,20);S();x.fillStyle='#8a9c62';x.fillRect(-28,-8,44,5);x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(18,-11);x.quadraticCurveTo(42,-8,48,0);x.quadraticCurveTo(42,8,18,11);x.closePath();S();x.fillStyle='#ffb0a0';x.beginPath();x.ellipse(28,-4,8,2,.15,0,7);x.fill()});
 for(const[k,f]of o.crArt||[])cell(k,128,128,f);for(const k of['twA','twB','twg'])if(o.twArt&&!o.noTw)cell(k,k==='twg'?48:128,k==='twg'?16:128,x=>o.twArt(x,k));
 /* the chicken's things (user 2026-12-26): an egg, a piece of shell, a feather, a broken egg on the ground */
 cell('egg',52,40,x=>{x.fillStyle='#fffaf0';x.strokeStyle='#5a3a1c';x.lineWidth=4;x.beginPath();x.moveTo(5,20);x.bezierCurveTo(5,8,18,4,28,5);x.bezierCurveTo(40,7,47,13,47,20);x.bezierCurveTo(47,27,40,33,28,35);x.bezierCurveTo(18,36,5,32,5,20);x.stroke();x.fill();x.fillStyle='#e8d5b4';x.beginPath();x.moveTo(8,25);x.quadraticCurveTo(24,33,44,25);x.quadraticCurveTo(38,33,28,33.500);x.quadraticCurveTo(14,34,8,25);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(22,13,8,3.500,-.1,0,7);x.fill()});
 /* ---------- every weapon has its own shot, flash at the barrel and shell (user 2027-01-02; game-src/guns). Painted once in code into the sheet, pointing right ---------- */
 const GUN=!window.GUNOFF;if(GUN){const LG=(x,x0,y0,x1,y1,...c)=>{const q=x.createLinearGradient(x0,y0,x1,y1);c.forEach((a,i)=>q.addColorStop(i/(c.length-1),a));return q},PA=(x,p)=>{x.beginPath();p(x);x.closePath()},
  INK=(x,p,f,o='#2b1a12',w=3)=>{PA(x,p);x.lineJoin='round';x.strokeStyle=o;x.lineWidth=w*2;x.stroke();x.fillStyle=f;x.fill()};
  /* a bullet: brass behind, copper nose; n = how pointed */
  const BUL=(x,w,h,L,n,tip)=>{const y=h/2,r=y-4,a=5,b=w-5,m=a+L;INK(x,x=>{x.moveTo(a,y-r);x.lineTo(m,y-r);x.bezierCurveTo(m+(b-m)*n,y-r,b-(b-m)*.12,y-r*.4,b,y);x.bezierCurveTo(b-(b-m)*.12,y+r*.4,m+(b-m)*n,y+r,m,y+r);x.lineTo(a,y+r)},LG(x,0,y-r,0,y+r,'#ffe9a8','#f0b83c','#b57416','#7c4a0c'));
   x.save();x.clip();x.fillStyle=LG(x,0,y-r,0,y+r,...tip);x.fillRect(m,0,w,h);x.fillStyle='#5a340c80';x.fillRect(a+4,0,2.5,h);x.fillStyle='#00000038';x.fillRect(m-1,0,2,h);x.fillStyle='#ffffffb0';x.beginPath();x.ellipse((a+b)/2-2,y-r*.52,(b-a)*.36,r*.17,0,0,7);x.fill();x.restore()};
  cell('b_pst',60,34,x=>BUL(x,60,34,21,.55,['#ffd9b8','#e08a4c','#a04f1e','#6e300e']));
  cell('b_smg',66,26,x=>BUL(x,66,26,24,.4,['#ffb6a0','#f0532c','#a82310','#6a1206']));
  cell('b_snp',112,30,x=>BUL(x,112,30,46,.3,['#eef4fb','#9fb0c4','#56657a','#2b3546']));
  cell('b_shot',30,30,x=>{INK(x,x=>x.arc(15,15,10.5,0,7),'#6c7480','#1c2028',2.4);x.save();x.clip();rad(x,16,[[0,'#f4f8ff'],[.35,'#aab4c4'],[1,'#3c434f']],11,10);x.restore()});
  cell('b_rpg',150,64,x=>{const y=32;for(const s of[-1,1])INK(x,x=>{x.moveTo(8,y+s*25);x.lineTo(20,y+s*26);x.lineTo(44,y+s*8);x.lineTo(16,y+s*7)},s<0?'#8b9a5c':'#47522c','#1c220f');INK(x,x=>{x.moveTo(6,y-6);x.lineTo(16,y-8);x.lineTo(16,y+8);x.lineTo(6,y+6)},LG(x,0,y-8,0,y+8,'#aab','#556','#223'),'#15171c');
   INK(x,x=>x.rect(16,y-8,58,16),LG(x,0,y-8,0,y+8,'#a9b87a','#6b7a42','#3c4722'),'#1c220f');INK(x,x=>{x.moveTo(70,y-8);x.lineTo(84,y-19);x.lineTo(98,y-20);x.quadraticCurveTo(128,y-13,138,y-3.5);x.lineTo(144,y-3);x.lineTo(144,y+3);x.lineTo(138,y+3.5);x.quadraticCurveTo(128,y+13,98,y+20);x.lineTo(84,y+19);x.lineTo(70,y+8)},LG(x,0,y-20,0,y+20,'#b9c98a','#7c8c4c','#4c5a2b','#2e381a'),'#1c220f');
   x.save();x.clip();x.fillStyle='#ffcf3a';x.fillRect(86,0,7,64);x.fillStyle='#d6301c';x.fillRect(124,0,26,64);x.fillStyle='#00000030';x.fillRect(84,y+6,66,30);x.fillStyle='#ffffff90';x.beginPath();x.ellipse(108,y-12,17,2.6,.1,0,7);x.fill();x.restore();x.fillStyle='#ffffff70';x.fillRect(20,y-5.5,48,2.4);x.fillStyle='#1c220f90';x.fillRect(40,y-8,2.5,16);x.fillRect(56,y-8,2.5,16)});
  cell('b_egg',56,44,x=>{const E=x=>{x.moveTo(5,22);x.bezierCurveTo(5,8,18,4,30,5);x.bezierCurveTo(43,7,51,14,51,22);x.bezierCurveTo(51,30,43,37,30,39);x.bezierCurveTo(18,40,5,36,5,22)};INK(x,E,LG(x,0,4,0,40,'#fffaf0','#f6dfc0','#d9ab7c'),'#5a3a1c',2.4);x.save();x.clip();x.fillStyle='#a8683a90';for(const[a,b,r]of[[16,24,1.7],[24,14,1.3],[31,27,2],[39,18,1.5],[22,33,1.5],[42,28,1.2],[12,17,1.1]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}x.fillStyle='#ffffffd0';x.beginPath();x.ellipse(21,12,8,3,-.25,0,7);x.fill();x.restore()});
  /* the red shell of the shotgun */
  cell('caseR',40,22,x=>{INK(x,x=>x.rect(12,4,24,14),LG(x,0,4,0,18,'#ff8a70','#d8281c','#8a120c'),'#2b0d08',2);INK(x,x=>x.rect(4,3,9,16),LG(x,0,3,0,19,'#ffe9a8','#e0a52e','#8a5a10'),'#2b1a12',2)});
  /* flame: tongues [angle, length, width] out of one point, dark orange line, orange, yellow, white */
  const FLM=(x,ox,oy,L,R)=>{x.translate(ox,oy);for(const[k,w,c]of[[1,5,'#9a2f0c'],[1,0,'#ff7a1c'],[.8,0,'#ffb52e'],[.6,0,'#ffe67a'],[.38,0,'#fffdf0']]){x.fillStyle=x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';const D=w?()=>{x.stroke();x.fill()}:()=>x.fill();for(const[a,l,b]of L){x.save();x.rotate(a);x.beginPath();x.moveTo(-2,-b*k*.5);x.bezierCurveTo(l*k*.3,-b*k*1.15,l*k*.62,-b*k*.5,l*k,0);x.bezierCurveTo(l*k*.62,b*k*.5,l*k*.3,b*k*1.15,-2,b*k*.5);x.closePath();D();x.restore()}x.beginPath();x.arc(0,0,R*k,0,7);D()}};
  const F2=(k,w,h,ox,a,ra,b,rb)=>{cell('f_'+k+0,w,h,x=>FLM(x,ox,h/2,a,ra));cell('f_'+k+1,w,h,x=>FLM(x,ox,h/2,b,rb))};
  F2('pst',100,84,20,[[0,72,12],[.75,36,8],[-.75,36,8]],12,[[.06,48,9],[1,24,6],[-.9,28,6]],8);
  F2('smg',92,50,14,[[0,72,8],[.5,28,6],[-.5,28,6]],8,[[-.08,50,7],[.7,20,5],[-.6,24,5]],7);
  F2('shot',132,128,24,[[0,100,17],[.3,90,13],[-.3,90,13],[.62,68,11],[-.62,68,11],[1,42,9],[-1,42,9]],20,[[.1,76,12],[-.2,82,11],[.45,62,10],[-.5,56,9],[.85,36,7]],15);
  F2('snp',140,116,44,[[0,90,11],[1.9,52,9],[-1.9,52,9],[1.25,44,8],[-1.25,44,8]],12,[[0,60,8],[2,40,7],[-2,40,7]],8);
  F2('rpg',120,104,26,[[0,84,20],[.5,62,15],[-.5,62,15],[1.1,38,12],[-1.1,38,12]],22,[[.15,58,14],[-.3,60,13],[.8,40,11],[-.9,38,10]],17);
  for(const i of[0,1])cell('jet'+i,110,46,x=>{x.translate(110,0);x.scale(-1,1);FLM(x,12,23,i?[[0,92,13],[.16,64,8],[-.2,52,8]]:[[.03,74,15],[-.17,70,8],[.24,50,8]],11)})}
 cell('shel',28,24,x=>{x.fillStyle='#fff6e2';x.strokeStyle='#8a6a48';x.lineWidth=2.500;x.lineJoin='round';x.beginPath();x.moveTo(3,8);x.lineTo(8,12);x.lineTo(12,6);x.lineTo(17,12);x.lineTo(21,6);x.lineTo(25,9);x.quadraticCurveTo(24,21,14,21);x.quadraticCurveTo(4,20,3,8);x.stroke();x.fill()});
 cell('fth',40,20,x=>{x.fillStyle='#fff';x.strokeStyle='#a89878';x.lineWidth=2;x.beginPath();x.moveTo(3,11);x.quadraticCurveTo(14,-1,36,7);x.quadraticCurveTo(28,19,3,11);x.stroke();x.fill();x.beginPath();x.moveTo(3,11);x.quadraticCurveTo(18,9,30,8);x.stroke()});
 for(const n of[0,1])cell('spl'+n,96,96,x=>{const r=seeded(n?771:313),B=(k,c)=>{x.fillStyle=c;const q=seeded(n?55:21);x.beginPath();for(let i=0;i<9;i++){const a=i/9*TAU,d=(q()*12+22)*k;x.moveTo(48,48);x.ellipse(48+Math.cos(a)*d*.62,48+Math.sin(a)*d*.62,d*.55,d*.34,a,0,7)}x.fill()};x.translate(1.500,2.500);B(1.07,'#7a4f2480');x.translate(-1.500,-2.500);B(1,'#fffdf4');for(let i=0;i<5;i++){const a=r()*TAU,d=36+r()*7;x.beginPath();x.arc(48+Math.cos(a)*d,48+Math.sin(a)*d,1.500+r()*2.500,0,7);x.fill()}
  x.fillStyle='#e08a10';x.beginPath();x.ellipse(47,48,12.500,11.500,0,0,7);x.fill();x.fillStyle='#ffc42e';x.beginPath();x.ellipse(47,47,11,10,0,0,7);x.fill();x.fillStyle='#fff3b0';x.beginPath();x.ellipse(43,43,4,2.500,-.5,0,7);x.fill()});
 cell('tri',32,20,x=>{x.fillStyle='#fff';x.strokeStyle='#0008';x.lineWidth=2;x.beginPath();x.moveTo(3,2);x.lineTo(29,2);x.lineTo(16,18);x.closePath();x.stroke();x.fill()});
 /* a clump of leaves for the bushes, two greens as today */
 for(const [k,d,m,l,sd] of[['bshD','#1f6b2c','#2f8a3a','#3a9c46',3],['bshL','#2f8a3a','#4cbf55','#7fe07a',9]])cell(k,150,150,x=>{if(window.AI){MAPR.clump(x,k==='bshL'?1:0);return}const r=seeded(sd*991);x.fillStyle=d;x.beginPath();x.arc(75,75,50,0,7);x.fill();for(let i=0;i<64;i++){const u=i/64,a=r()*TAU,q=(1-u)*50+6*r(),px=75+Math.cos(a)*q,py=75+Math.sin(a)*q,L=17+r()*7;x.save();x.translate(px,py);x.rotate(a+(r()-.5)*.9);x.fillStyle=u<.35?d:u<.75?m:l;x.strokeStyle='#17501f';x.lineWidth=1.4;x.beginPath();x.moveTo(-L*.6,0);x.quadraticCurveTo(0,-L*.62,L,0);x.quadraticCurveTo(0,L*.62,-L*.6,0);x.fill();x.stroke();x.strokeStyle='#ffffff30';x.beginPath();x.moveTo(-L*.4,0);x.lineTo(L*.7,0);x.stroke();x.restore()}});
 for(const[k,c]of[['fl0','#ff7a5a'],['fl1','#6fa8ff'],['fl2','#e07af0'],['fl3','#ffc23a']])cell(k,64,64,x=>MAPR.flw(x,c));
 /* the user's jokes: the flat print of a knocked-out monkey, seen from above; white, so that it takes the monkey's colour */
 cell('jsq',168,116,x=>{x.lineCap=x.lineJoin='round';const st=(d,w,c)=>{const p=new Path2D(d);x.strokeStyle=c;x.lineWidth=w;x.stroke(p)},
   el=(a,b,rx,ry,c,w,s)=>{x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);if(c){x.fillStyle=c;x.fill()}if(w){x.strokeStyle=s;x.lineWidth=w;x.stroke()}},
   L=['M62 58Q40 40 20 44','M106 58Q128 40 148 44','M66 80Q48 98 34 98','M102 80Q120 98 134 98'],F=[[20,44],[148,44],[34,98],[134,98]],D='#4a4a4a';
  /* one dark outline round everything, then the light inside */
  for(const[g,c]of[[7,D],[0,'#fff']]){for(const d of L)st(d,13+g,c);for(const[a,b]of F)for(let i=0;i<4;i++){const q=(a<84?Math.PI:0)+(i-1.5)*.55;x.strokeStyle=c;x.lineWidth=7+g;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(q)*12,b+Math.sin(q)*10);x.stroke()}
   el(84,70,34+g/2,24+g/2,c);el(84,36,29+g/2,22+g/2,c);el(53,34,10+g/2,9+g/2,c);el(115,34,10+g/2,9+g/2,c)}
  el(84,73,20,13,'#d8d8d8');el(53,34,5,4.500,'#bdbdbd');el(115,34,5,4.500,'#bdbdbd');el(84,43,19,12,'#dedede');
  for(const a of[73,95])st(`M${a-5} 25l10 9M${a+5} 25l-10 9`,4,D);st('M73 45q5-5 11 0t11 0',3.500,D);x.fillStyle='#8a8a8a';x.strokeStyle=D;x.lineWidth=2.500;x.beginPath();x.moveTo(86,46);x.quadraticCurveTo(84,60,91,60);x.quadraticCurveTo(98,59,94,46);x.fill();x.stroke()});
 const FLK={grn:'gr',shd:'sh',bolt:'rf',hen:'ch'};for(const k in FLK){const col={gr:'#3bd16f',sh:'#4aa8ff',rf:'#ffd23f',ch:'#ff9a3c'}[FLK[k]];cell('pl_'+k,132,84,x=>{x.scale(2,2);const E=(cx,cy,w,h,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(cx,cy,w/2,h/2,0,0,7);x.fill()};x.save();x.translate(35,23.5);x.scale(1,.55);rad(x,31,[[0,'#140a04'],[.45,'#140a04a0'],[.75,'#140a0440'],[1,'#140a0400']],0,0);x.restore();E(33,22,48,27,'#1d1410');E(33,19.5,46,25,col);E(33,19.5,39,20,'#2b211c');x.beginPath();x.ellipse(33,19.5,23,12.5,0,0,7);x.clip();x.globalCompositeOperation='lighter';x.globalAlpha=.55;x.translate(33,19);x.scale(1,.56);rad(x,23,[[0,col],[.4,col+'80'],[1,col+'00']],0,0)});cell('it_'+k,96,96)}
 const gunPad=6,flkC=cvs(96,96),flkIn=(k,im)=>{const c=C['it_'+k];if(!c)return;const t=flkC.getContext('2d'),d=x=>x.drawImage(im,12,12,72,72);t.globalCompositeOperation='source-over';t.clearRect(0,0,96,96);d(t);t.globalCompositeOperation='source-in';t.fillStyle='#120a06';t.fillRect(0,0,96,96);ax.save();ax.translate(c.x,c.y);for(let i=0;i<12;i++)ax.drawImage(flkC,Math.cos(i*TAU/12)*3.6,Math.sin(i*TAU/12)*3.6);d(ax);ax.restore()};for(const k in WSV){const q=WSV[k];cell('w_'+k,q.w*3+gunPad*2,(q.h||24)*3+gunPad*2)}
 let gunsLeft=new Set(Object.keys(WSV)),atDirty=false;
 picsOn(()=>!dead,()=>{picsHeal(cv,()=>!dead,()=>api.ok);ax.setTransform(1,0,0,1,0,0);ax.clearRect(0,0,AT,AV);for(const[k,fn]of CL)cellP(k,fn);gunsLeft=new Set(Object.keys(WSV));gunsIn();atDirty=true},()=>{flkC.width=flkC.height=0;ax.canvas.width=ax.canvas.height=0;mkCv.width=mkCv.height=0;mkMap.clear()});
 const gunsIn=()=>{for(const k of gunsLeft){const im=WIM[k];if(!im||!im.complete||!im.naturalWidth)continue;const c=C['w_'+k];ax.drawImage(im,c.x+gunPad,c.y+gunPad,c.w-gunPad*2,c.h-gunPad*2);flkIn(k,im);gunsLeft.delete(k);atDirty=true}};gunsIn();

 /* ---------- the arena, painted once: ground (with soft shadows) and the standing things ---------- */
 const LX=.62,LY=.78,Z=window.AI?25:13;/* light comes from the top left; Z = how tall crates and rocks look */
 const FLOW=o.map?MART.flow(o.map):null;
 const solid=B.filter(b=>b[4]==='c'||b[4]==='r'),water=B.filter(b=>b[4]==='w'),bush=B.filter(b=>b[4]==='g');
 const crates=b=>{const [x,y,w,h]=b,L=Math.max(w,h),s=Math.min(w,h),n=Math.max(1,Math.round(L/(s*1.25))),r=[];for(let i=0;i<n;i++)r.push(w>=h?[x+w*i/n,y,w/n,h]:[x,y+h*i/n,w,h/n]);return r};
 const FLC={c:['#7560b4','#6350a2','#4e3f87'],d:'#2a1c4e22',l:'#a58fd826',m:'#3a2a6622',h:'#b9a4e62e',k:'#2a1c4e66',p:'#9583c4'};
 const paint=K=>{
  const gc=cvs(W*K,H*K),x=gc.getContext('2d'),r=seeded(4242);x.setTransform(K,0,0,K,0,0);
  const q=x.createRadialGradient(W/2,H/2,60,W/2,H/2,600);q.addColorStop(0,'#eec981');q.addColorStop(.55,'#d6a662');q.addColorStop(1,'#b8834a');x.fillStyle=q;x.fillRect(0,0,W,H);if(window.AI){MAPR.floor(x,0,0,W,H);const g=x.createRadialGradient(W*.46,H*.44,80,W*.5,H*.5,W*.62);const TM=window.MAPR&&MAPR.T,V=TM?TM.vig:['#ffe9a83a','#ffe9a812','#0a122e58'];g.addColorStop(0,V[0]);g.addColorStop(.5,V[1]);g.addColorStop(1,V[2]);x.fillStyle=g;x.fillRect(0,0,W,H);if(o.map)MART.ground(x,K,o.map,Z)}else{
  for(let i=0;i<70;i++){const px=r()*W,py=r()*H,R0=30+r()*90;const e=x.createRadialGradient(px,py,0,px,py,R0);e.addColorStop(0,i%2?'#fff0c818':'#6b3a1018');e.addColorStop(1,i%2?'#fff0c800':'#6b3a1000');x.fillStyle=e;x.fillRect(px-R0,py-R0,R0*2,R0*2)}
  x.strokeStyle='#ffffff20';x.lineWidth=10;for(let k=1;k<4;k++){x.beginPath();x.ellipse(W/2,H/2,140*k*W/960,60*k*H/540,0,0,7);x.stroke()}
  for(let i=0;i<1500;i++){const px=r()*W,py=r()*H,s=.6+r()*1.5;x.fillStyle=i%3?'#6b3a1030':'#fff3d040';x.beginPath();x.ellipse(px,py,s*1.5,s,r()*3,0,7);x.fill()}
  for(let i=0;i<26;i++){let px=r()*W,py=r()*H,a=r()*TAU;const pts=[[px,py]];for(let k=0;k<5;k++){a+=(r()-.5)*1.4;px+=Math.cos(a)*(8+r()*12);py+=Math.sin(a)*(6+r()*8);pts.push([px,py])}for(const [c,d,lw] of[['#fff0c850',1.2,1.6],['#7a481c80',0,1.7]]){x.strokeStyle=c;x.lineWidth=lw;x.beginPath();pts.forEach((p,k)=>k?x.lineTo(p[0]+d,p[1]+d):x.moveTo(p[0]+d,p[1]+d));x.stroke()}}
  for(let i=0;i<60;i++){const px=r()*W,py=r()*H,s=2+r()*3.6;x.fillStyle='#4a280c40';x.beginPath();x.ellipse(px+s*.6,py+s*.7,s*1.3,s*.8,0,0,7);x.fill();x.fillStyle=i%2?'#a98256':'#b9956c';x.beginPath();x.ellipse(px,py,s*1.2,s*.85,0,0,7);x.fill();x.fillStyle='#ffe9c070';x.beginPath();x.ellipse(px-s*.3,py-s*.3,s*.5,s*.28,0,0,7);x.fill()}
  for(let i=0;i<44;i++){const px=r()*W,py=r()*H;x.lineCap='round';for(let f=0;f<6;f++){const a=-2.3+f*.3+r()*.1,l=7+r()*6;x.strokeStyle=f%2?'#8ea04a':'#6f8438';x.lineWidth=1.8;x.beginPath();x.moveTo(px+f-2.5,py);x.quadraticCurveTo(px+f-2.5+Math.cos(a)*l*.4,py-l*.7,px+f-2.5+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}}
  }
  for(const b of water){x.save();x.shadowColor='#5a340fd0';x.shadowBlur=9*K;x.fillStyle='#8a5a2c';x.beginPath();x.roundRect(b[0]-5,b[1]-5,b[2]+10,b[3]+10,14);x.fill();x.restore();x.strokeStyle='#caa06a';x.lineWidth=2.5;x.beginPath();x.roundRect(b[0]-5,b[1]-5,b[2]+10,b[3]+10,14);x.stroke();x.fillStyle='#1d5fc0';x.beginPath();x.roundRect(b[0],b[1],b[2],b[3],10);x.fill()}
  /* soft shadows: drawn far outside the picture, only their blur lands in it (canvas filter is not in every Safari) */
  const FAR=W*3,shade=(L,dx,dy,bl,al,rr)=>{x.save();x.shadowColor=`rgba(${window.AI?window.MAPR&&MAPR.T?MAPR.T.sh:'8,16,40':'46,20,4'},${al})`;x.shadowBlur=bl*K;x.shadowOffsetX=(FAR+dx)*K;x.shadowOffsetY=dy*K;x.fillStyle='#000';x.beginPath();for(const b of L)x.roundRect(b[0]-FAR,b[1],b[2],b[3],rr);x.fill();x.restore()};
  if(window.AI){shade(bush,9,9,5,.5,14);shade(solid,13,9,3,.5,7);shade(solid,2,3,8,.45,7)}else{shade(bush,5,8,14,.55,18);shade(solid,LX*20,LY*20,13,.5,8);shade(solid,3,5,5,.6,6)}
  const oc=cvs(W*K,H*K),z=oc.getContext('2d');z.setTransform(K,0,0,K,0,0);
  const S2=solid.slice().sort((a,b)=>a[1]+a[3]-b[1]-b[3]);
  for(const kind of['r','c'])for(const st of kind==='r'?[0,1,2,3]:[0])for(const b of S2){if(b[4]!==kind)continue;const [bx,by,bw,bh]=b;
   if(window.AI){if(st===0)MAPR.wall(z,b,Z,Math.round(bx*3+by*7)%97);continue}
   if(kind==='c'){for(const [cx,cy,w,h] of crates(b)){const y=cy-Z;z.lineJoin='round';
     /* front */z.fillStyle='#4f2d10';z.beginPath();z.roundRect(cx,y,w,h+Z,4);z.fill();const f=z.createLinearGradient(0,cy+h-Z,0,cy+h);f.addColorStop(0,'#99602b');f.addColorStop(1,'#6f4119');z.fillStyle=f;z.fillRect(cx+1.8,cy+h-Z,w-3.6,Z-1.8);z.strokeStyle='#4f2d10aa';z.lineWidth=1.2;for(let k=1;k<Math.round(w/15);k++){const lx=cx+w*k/Math.round(w/15);z.beginPath();z.moveTo(lx,cy+h-Z);z.lineTo(lx,cy+h-2);z.stroke()}
     /* top */z.save();z.beginPath();z.roundRect(cx+1.8,y+1.8,w-3.6,h-2.4,3);z.clip();const t=z.createLinearGradient(cx,y,cx+w,y+h);t.addColorStop(0,'#d99c57');t.addColorStop(1,'#b27236');z.fillStyle=t;z.fillRect(cx,y,w,h);
     const n=Math.max(3,Math.round(h/13));for(let k=0;k<n;k++){const ly=y+h*k/n;z.fillStyle=k%2?'#00000012':'#ffffff10';z.fillRect(cx,ly,w,h/n);z.fillStyle='#5a341370';z.fillRect(cx,ly,w,1.3);z.strokeStyle='#7a481c50';z.lineWidth=.8;for(let j=0;j<2;j++){const gy=ly+h/n*(.35+j*.35),gx=cx+r()*w*.5;z.beginPath();z.moveTo(gx,gy);z.quadraticCurveTo(gx+w*.2,gy+(r()-.5)*3,gx+w*.45,gy);z.stroke()}}
     const fr=Math.min(8,w*.15,h*.15);const plank=(x0,y0,x1,y1)=>{z.lineCap='butt';z.strokeStyle='#4a280c70';z.lineWidth=fr+2;z.beginPath();z.moveTo(x0+1.2,y0+1.8);z.lineTo(x1+1.2,y1+1.8);z.stroke();z.strokeStyle='#8a5524';z.lineWidth=fr;z.beginPath();z.moveTo(x0,y0);z.lineTo(x1,y1);z.stroke();z.strokeStyle='#c58746';z.lineWidth=fr-2.2;z.beginPath();z.moveTo(x0,y0);z.lineTo(x1,y1);z.stroke()};
     plank(cx,y,cx+w,y+h);plank(cx+w,y,cx,y+h);
     z.strokeStyle='#8a5524';z.lineWidth=fr*2+2;z.strokeRect(cx,y,w,h);z.strokeStyle='#cf9250';z.lineWidth=fr*2-1;z.strokeRect(cx,y,w,h);
     z.strokeStyle='#ffe0a8b0';z.lineWidth=1.6;z.beginPath();z.moveTo(cx+3,y+h-4);z.lineTo(cx+3,y+3);z.lineTo(cx+w-4,y+3);z.stroke();
     for(const [nx,ny] of[[fr*.7,fr*.7],[w-fr*.7,fr*.7],[fr*.7,h-fr*.7],[w-fr*.7,h-fr*.7]]){z.fillStyle='#4a3420';z.beginPath();z.arc(cx+nx,y+ny,1.8,0,7);z.fill();z.fillStyle='#e8d8c0';z.beginPath();z.arc(cx+nx-.5,y+ny-.5,.8,0,7);z.fill()}z.restore()}continue}
   /* rocks: every stage for all rocks before the next, so walls that touch join into one */
   const y=by-Z,rr=Math.min(11,bw/2,bh/2);
   if(st===0){z.fillStyle='#3d394a';z.beginPath();z.roundRect(bx-1,y-1,bw+2,bh+Z+2,rr+1);z.fill()}
   else if(st===1){const f=z.createLinearGradient(0,by+bh-Z,0,by+bh);f.addColorStop(0,'#77738a');f.addColorStop(1,'#56526a');z.fillStyle=f;z.beginPath();z.roundRect(bx+1,y+1,bw-2,bh+Z-2.4,rr);z.fill()}
   else if(st===2){const t=z.createLinearGradient(bx,y,bx+Math.min(bw,160),y+Math.min(bh,160));t.addColorStop(0,'#b7b4c4');t.addColorStop(1,'#918ea0');z.fillStyle=t;z.beginPath();z.roundRect(bx+1,y+1,bw-2,bh-1.5,rr);z.fill()}
   else{z.save();z.beginPath();z.roundRect(bx+1,y+1,bw-2,bh-1.5,rr);z.clip();
    const hz=bw>=bh,L=hz?bw:bh,n=Math.max(1,Math.round(L/46));for(let k=1;k<n;k++){const u=L*(k+(r()-.5)*.25)/n;for(const [c,d,lw] of[['#ffffff50',1.4,1.4],['#55516680',0,2]]){z.strokeStyle=c;z.lineWidth=lw;z.beginPath();if(hz){z.moveTo(bx+u+d,y);z.quadraticCurveTo(bx+u+5+d,y+bh/2,bx+u-2+d,y+bh)}else{z.moveTo(bx,y+u+d);z.quadraticCurveTo(bx+bw/2,y+u+5+d,bx+bw,y+u-2+d)}z.stroke()}}
    for(let k=0;k<bw*bh/160;k++){z.fillStyle=k%2?'#ffffff28':'#4a466028';z.beginPath();z.ellipse(bx+r()*bw,y+r()*bh,1+r()*3,.8+r()*2,r()*3,0,7);z.fill()}
    for(let k=0;k<bw*bh/2600;k++){const mx=bx+r()*bw,my=y+r()*bh;z.fillStyle='#6f8a4a90';for(let j=0;j<6;j++){z.beginPath();z.ellipse(mx+(r()-.5)*12,my+(r()-.5)*7,2+r()*4,1.5+r()*2,0,0,7);z.fill()}}
    z.restore();z.strokeStyle='#ffffff70';z.lineWidth=2;z.beginPath();z.moveTo(bx+3,y+bh-rr);z.lineTo(bx+3,y+rr);z.quadraticCurveTo(bx+3,y+3,bx+rr,y+3);z.lineTo(bx+bw-rr,y+3);z.stroke()}}
  return{gc,oc}};

 let prog,gprog,pprog,sprog,wprog,vao,vbo,ibo,atT,gT,oT,outT,lmT,lmF,mkT,miT,lw=0,lh=0,K=0,D=1,cw=0,ch=0;const MKS=2048;let mkMap=new Map(),mkN=0,mkCols=1,mkRows=1,mkCv=null,TX=new Map();
 const MAXQ=3600,ST=24,buf=new ArrayBuffer(MAXQ*4*ST),F=new Float32Array(buf),U=new Uint8Array(buf);let nq=0,bat=[],cur=null;
 const init=()=>{prog=mk(VS,FS);gprog=mk(VS,GFS);pprog=mk(VS,PFS);sprog=SUN?mk(VS,SFS):null;wprog=mk(VS,WFS);
  vao=gl.createVertexArray();gl.bindVertexArray(vao);vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,ST,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,ST,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,ST,16);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,true,ST,20);
  const ix=new Uint16Array(MAXQ*6);for(let i=0;i<MAXQ;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  fxS=null;atT=tex(atC);atDirty=false;outT=tex(o.out());lmT=null;lmF=gl.createFramebuffer();K=0;cw=0;TX.clear();miT=null;mkMap=new Map();mkN=0;gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  /* every program is used once on nothing, so none is made ready in the middle of the game */gl.bindTexture(gl.TEXTURE_2D,atT);gl.viewport(0,0,1,1);for(const p of[prog,gprog,pprog,wprog]){gl.useProgram(p.p);if(p.u.uQ)gl.uniform2f(p.u.uQ,1,1);for(const b of[0,1]){if(b)gl.enable(gl.BLEND);else gl.disable(gl.BLEND);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}}};
 /* EDGE: strips outside the arena, see gfx.js */const E={l:0,t:0,r:0,b:0};let eN=0;const edge=()=>{if(eN++%20)return;const e=window.EDGE?EDGE(A):null,l=e?e[0]:0,t=e?e[1]:0,r=e?e[2]:0,b=e?e[3]:0;if(l===E.l&&t===E.t&&r===E.r&&b===E.b)return;E.l=window.EDL=l;E.t=window.EDT=t;E.r=window.EDR=r;E.b=window.EDB=b;window.EDV&&EDV(A,E);const z=g.style;z.inset='auto';z.left=-l+'px';z.top=-t+'px';z.width=`calc(100% + ${l+r}px)`;z.height=`calc(100% + ${t+b}px)`};
 let szW=0,szH=0,szS=0;const size=(AW,AH,S)=>{edge();AW+=E.l+E.r;AH+=E.t+E.b;const cap=GQ.cap(api.q),d=Math.min(cap,devicePixelRatio||1),w=Math.round(AW*d),h=Math.round(AH*d);if(w===cw&&h===ch)return;const less=cw&&AW===szW&&AH===szH&&S===szS&&d<D;szW=AW;szH=AH;szS=S;cw=g.width=w;ch=g.height=h;D=d;if(less)return;
  if(lmT)gl.deleteTexture(lmT);lw=Math.max(8,Math.round(AW/6));lh=Math.max(8,Math.round(AH/6));lmT=tex(null,lw,lh);gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,lmT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const k=Math.min(2,Math.max(1,S*d),(gl.getParameter(gl.MAX_TEXTURE_SIZE)||4096)/W);if(!K||Math.abs(k-K)>.12){K=k;const p=paint(K);if(gT){gl.deleteTexture(gT);gl.deleteTexture(oT)}gT=tex(p.gc);oT=tex(p.oc);p.gc.width=p.gc.height=p.oc.width=p.oc.height=0;
   if(mkT)gl.deleteTexture(mkT);const c=Math.min(400,Math.ceil(58.8*K*(window.MKR||1))),r=Math.ceil(c*162/104);mkCv=cvs(c,r);mkCols=Math.floor(MKS/(c+2));mkRows=Math.floor(MKS/(r+2));mkT=window.MK?tex(null,4,4):tex(null,MKS,MKS);mkMap=new Map();mkN=0;if(window.MK)mkBake()}
  for(const t of TX.values())gl.deleteTexture(t.t);TX.clear()};

 /* ---------- batching: every frame is one buffer upload ---------- */
 let ts=1,tx0=0,ty0=0;
 const useT=(t,kind,ex)=>{if(!cur||cur.t!==t||cur.kind!==kind||ex){cur={t,kind:kind||0,s:nq,n:0,ex};bat.push(cur)}};
 let xf=null;/* victory dance matrix */
 const quad=(c,x0,y0,x1,y1,x2,y2,x3,y3,col,a,add,lit,fl)=>{if(nq>=MAXQ)return;const D=xf;if(D&&D.dn){D.dn(g,ts,0,tx0,ty0);return}if(D){let t=x0;x0=t*D[0]+y0*D[2]+D[4];y0=t*D[1]+y0*D[3]+D[5];t=x1;x1=t*D[0]+y1*D[2]+D[4];y1=t*D[1]+y1*D[3]+D[5];t=x2;x2=t*D[0]+y2*D[2]+D[4];y2=t*D[1]+y2*D[3]+D[5];t=x3;x3=t*D[0]+y3*D[2]+D[4];y3=t*D[1]+y3*D[3]+D[5]}let i=nq*4*6,b=nq*4*ST;const r=((col>>16)&255)*a|0,gg=((col>>8)&255)*a|0,bb=(col&255)*a|0,al=add?0:a*255|0,l=(lit||0)*255|0,f=(fl||0)*255|0;
  const V=(x,y,u,v)=>{F[i]=x*ts+tx0;F[i+1]=y*ts+ty0;F[i+2]=u;F[i+3]=v;i+=6;U[b+16]=r;U[b+17]=gg;U[b+18]=bb;U[b+19]=al;U[b+20]=l;U[b+21]=f;b+=ST};
  V(x0,y0,c.u,c.v);V(x1,y1,c.U,c.v);V(x2,y2,c.U,c.V);V(x3,y3,c.u,c.V);nq++;cur.n++};
 const spr=(k,x,y,w,h,rot,col,a,add,lit,fl)=>{const c=typeof k==='string'?C[k]:k;w/=2;h/=2;if(!rot){quad(c,x-w,y-h,x+w,y-h,x+w,y+h,x-w,y+h,col,a,add,lit,fl);return}const s=Math.sin(rot),q=Math.cos(rot),ax2=w*q,ay=w*s,bx=-h*s,by=h*q;quad(c,x-ax2-bx,y-ay-by,x+ax2-bx,y+ay-by,x+ax2+bx,y+ay+by,x-ax2+bx,y-ay+by,col,a,add,lit,fl)};
 const line=(x0,y0,x1,y1,w,col,a,add)=>{const l=Math.hypot(x1-x0,y1-y0);spr('px',(x0+x1)/2,(y0+y1)/2,l,w,Math.atan2(y1-y0,x1-x0),col,a,add)};
 const dash=(x0,y0,x1,y1,on,off,ph,w,col,a)=>{const l=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/l,uy=(y1-y0)/l;for(let s=-((ph%(on+off))+(on+off))%(on+off);s<l;s+=on+off){const p=Math.max(0,s),e=Math.min(l,s+on);if(e>p)line(x0+ux*p,y0+uy*p,x0+ux*e,y0+uy*e,w,col,a)}};
 const world=s=>{ts=s.S;tx0=s.OX+shx;ty0=s.OY+shy},ui=()=>{ts=1;tx0=0;ty0=0};
 const FULL={u:0,v:0,U:1,V:1};let fno=0;
 const text=(s,sz,col,sw,rtl)=>{const k=s+'|'+sz+'|'+col+'|'+sw;let t=TX.get(k);if(!t){const f=`700 ${sz}px GalG,GalSans,sans-serif`,m=cvs(4,4).getContext('2d');m.font=f;const w=Math.ceil(m.measureText(s).width+sw*2+4),h=Math.ceil(sz*1.5+sw),q=Math.max(2,D),c=cvs(w*q,h*q),x=c.getContext('2d');x.scale(q,q);x.font=f;x.textAlign='center';x.textBaseline='middle';x.direction=rtl?'rtl':'ltr';x.lineJoin='round';if(sw){x.lineWidth=sw;x.strokeStyle='rgba(20,10,4,.72)';x.strokeText(s,w/2,h/2)}x.fillStyle=col;x.fillText(s,w/2,h/2);t={t:tex(c),w,h};TX.set(k,t)}t.f=fno;return t};
 const label=(s,x,y,sz,col,sw,rtl,sc=1,a=1)=>{const t=text(s,sz,col,sw,rtl);useT(t.t);spr(FULL,x,y,t.w*sc,t.h*sc,0,0xffffff,a);useT(atT);return t.w};

 /* ---------- monkeys: each turned picture goes once into one shared texture ---------- */
 const last=[null,null,null,null];
 /* the new monkeys (sprites.js): MA[i] = sheets of player i */
 const MA=[],GR3=SUN?['none','shot','smg','snp','rpg','rpgL','egg','eggF']:['pst'],mkGen=[0],gunsOf=p=>SUN&&p.i?(p.w==='rpg'?['rpg','rpgL']:[p.w]):SUN?GR3.slice(0,6):GR3,mkBake=()=>{/* the pictures were ordered while the explanation stood; each goes to the graphics card when it is ready. First what the match can't start without, then the funny faces, the dance and the eggs */const G=++mkGen[0],k=K*1.06;TRY.t0=performance.now();TRY.lateMs=0;TRY.px=0;let left=0;const get=(n,q,part,gun,must)=>{left++;MK.prep(q,k,gun?[gun]:0,part).then(v=>{if(G!==mkGen[0]||gl.isContextLost())return;for(const z in v.o){const t=tex(v.o[z]);if(gun)n.a[gun]=t;else n[z]=t}if(gun)n.tips[gun]=v.r.tips[gun];if(v.r.laugh)n.lh=v.r.laugh;if(v.r.z)n.DU=MK.dims.DU*v.r.z;TRY.px+=v.r.px[0]+v.r.px[1];if(must&&!--n.need){n.ok=1;TRY.lateMs=performance.now()-TRY.t0}if(!--left){TRY.allMs=performance.now()-TRY.t0;MK.prepDrop()}})};
  P.forEach((p,i)=>{const o=MA[i];if(o){for(const z of['body','face','dance','laugh'])if(o[z])gl.deleteTexture(o[z]);for(const z in o.a)gl.deleteTexture(o.a[z])}const L=gunsOf(p);MA[i]={...MK.dims,a:{},tips:{},need:1+L.length,L}});
  P.forEach((p,i)=>{const n=MA[i],q=TRY.outfit(i);get(n,q,'body',0,1);for(const w of n.L)get(n,q,'arms',w,1)});P.forEach((p,i)=>{const n=MA[i],q=TRY.outfit(i);get(n,q,'laugh');get(n,q,'fun');if(SUN)for(const w of['egg','eggF'])get(n,q,'arms',w)})},
 mkDir=p=>{let y=Math.PI/2-p.a;y=Math.atan2(Math.sin(y),Math.cos(y));return[Math.min(8,Math.round(Math.abs(y)/(Math.PI/8))),y<0?-1:1]},
 mkRow=(n,p,m)=>{const w=p.w||(SUN?'none':'pst'),k=w==='rpg'&&p.rl>0?'rpg':w==='rpg'?'rpgL':w==='egg'&&m.hq>0?'eggF':w;return n.a[k]?k:n.L[0]},
 /* one cell with its feet at x,y; f = mirrored, sx,sy = stretched, le = leaning */
 mkQ=(t,b,D,cols,rows,c,r,x,y,f,sx,sy,le,col,al,lit,fl)=>{useT(t);const X0=b[0]*D*f*sx,X1=b[2]*D*f*sx,y0=-b[3]*D*sy,y1=-b[1]*D*sy,l0=le*-y0/91,l1=le*-y1/91;quad({u:c/cols,v:r/rows,U:(c+1)/cols,V:(r+1)/rows},x+X0+l0,y+y0,x+X1+l0,y+y0,x+X1+l1,y+y1,x+X0+l1,y+y1,col,al,0,lit,fl)},
 /* where the shots leave the weapon */
 mkTip=p=>{const n=MA[p.i],[j,f]=mkDir(p),T=n&&n.ok&&n.tips[mkRow(n,p,M[p.i])];return T&&T[j]?[p.x+T[j][0]*f,p.y+16+T[j][1]]:[p.x+Math.cos(p.a)*30,p.y-24+Math.sin(p.a)*20]},
 mkBody=(p,al)=>{const n=MA[p.i],m=M[p.i];if(!n||!n.ok)return;/* the winner puts the weapon away and dances */if(p.win&&n.dance){p.dt=p.dt||tt;const f=Math.floor((tt-p.dt)/.075)%10;mkQ(n.dance,n.BC,n.DU,5,2,f%5,f/5|0,p.x,p.y+16,1,1.12,1.12,0,0xffffff,al,1,0);useT(atT);return}/* a streak: it laughs on top of whatever it does. Only the head is another picture, the weapon, the aim and the run go on */const lv=p.vl>0&&!p.dead?2-p.vl:-1,lb=lv<0?0:Math.abs(Math.sin(lv*19));if(lv>=0){useT(atT);spr('glow',p.x,p.y-26,130,130,0,0x9a2aff,.55*al*Math.min(1,p.vl*3),1)}const[j,f]=mkDir(p),mv=Math.min(1,Math.hypot(p.vx,p.vy)/120),ph=((p.ph||0)/6.2832)%1,bk=(p.vx*Math.cos(p.a)+p.vy*Math.sin(p.a))<-20,fr=mv<.15?0:1+Math.floor((bk?1-ph:ph)*7.999),sw=Math.sin((p.ph||0)*2)*mv,y=p.y+16-Math.abs(sw)*2.4,sy=1+Math.abs(sw)*.025+lb*.022+(mv<.15?Math.sin(tt*3+p.i*2)*.010:0),le=p.vx*.022;
  mkQ(n.body,n.BC,n.DU,n.ND,n.NF,j,fr,p.x,y,f,1,sy,le,0xffffff,al,.85,0);if(lv>=0&&n.laugh&&j<n.lh.LD){const L=n.lh,rw=(fr?2:0)+(lb>.45?1:0),[ax,ay]=L.n[rw][j],[tx,ty]=L.p[j][fr],k=1.07+.05*Math.min(1,lv*6,p.vl*4);mkQ(n.laugh,L.box,n.DU,L.LD,4,j,rw,p.x+f*(tx-ax*k)+le*-ty/91*0,y+(ty-ay*k)*sy-lb*2.6,f,k,k*sy,le,0xffffff,al,.9,0)}const rc=m.rc*4;mkQ(n.a[mkRow(n,p,m)],n.AC,n.DU,n.ND,1,j,0,p.x-Math.cos(p.a)*rc,y-Math.sin(p.a)*rc*.6,f,1,sy,le,0xffffff,al,.85,0);useT(atT);
  if(lv>=0&&lb>.45){for(let i=0;i<3;i++){const b=-2.3+i*.75,o=lv*60%8;line(p.x+Math.cos(b)*50,y-72+Math.sin(b)*38,p.x+Math.cos(b)*(60+o),y-72+Math.sin(b)*(46+o),2.6,0xffe27a,al)}}
  if(m.fl>0&&GUN){const[mx,my]=mkTip(p);gunFlash(p,m,mx,my)}else if(m.fl>0){const k=m.fl/.075,[mx,my]=mkTip(p),sz=37*m.big*(.7+.5*k),c=Math.cos(p.a),s=Math.sin(p.a);spr('flash',mx+c*sz*.3,my+s*sz*.3,sz,sz*.75,p.a+m.fa,0xffd060,k,1);spr('flash',mx+c*sz*.3,my+s*sz*.3,sz*.62,sz*.45,p.a+m.fa,0xffffff,k,1);spr('glow',mx,my,sz*1.7,sz*1.7,0,0xffb040,.65*k,1)}},
 mkFace=(p,x,y,c,k,f,sx,sy,al)=>{const n=MA[p.i];if(n&&n.face)mkQ(n.face,n.BC,n.DU*k,2,1,c,0,x,y,f,sx,sy,0,0xffffff,al,.9,0);useT(atT)};
 const AMK={},mkI=p=>{if(window.MK)return 1;if(window.AI){const c=hx(p.col),R0=c>>16,G0=c>>8&255,B0=c&255;let b=null,bd=1e9;for(const [k,r,g,l] of[['mkg',40,190,100],['mkb',50,120,230],['mky',250,205,60],['mkr',235,70,60]]){const d=(r-R0)**2+(g-G0)**2+(l-B0)**2;if(d<bd){bd=d;b=k}}const f=Math.cos(p.a)<0,k=b+f;if(!AMK[k]){const m=AI[b],q=cvs(416,648),x=q.getContext('2d'),s=Math.min(636/m.height,412/m.width),h=s*m.height,w=s*m.width;x.imageSmoothingQuality='high';if(f){x.translate(416,0);x.scale(-1,1)}x.drawImage(m,208-w/2,648-h-4,w,h);AMK[k]=q}return AMK[k]}const im=window.rotImg&&(window.MINI?MINI.rot:window.rotImg)(p.eq,p.col,90-p.a*180/Math.PI,0);return im},mkCell=(p,im0)=>{if(window.MK)return 0;const im=im0||mkI(p);let key=im;if(!im){if(last[p.i])return last[p.i];key='fb'+p.i+p.col}
  let c=mkMap.get(key);if(!c){const w=mkCv.width,h=mkCv.height,x=mkCv.getContext('2d');if(mkN>=mkCols*mkRows){mkMap.clear();mkN=0;last.fill(null)}x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';if(im){x.drawImage(im,0,0,w,h);/* sharpened once, when the picture is prepared: makes up for the phone's 1.5 sharpness at no cost per frame */if(window.AI){const I=x.getImageData(0,0,w,h),d=I.data,q=new Float32Array(d.length);for(let i=0;i<d.length;i+=4){const A=d[i+3]/255;q[i]=d[i]*A;q[i+1]=d[i+1]*A;q[i+2]=d[i+2]*A;q[i+3]=d[i+3]}const W4=w*4,z=.85;for(let y=1;y<h-1;y++)for(let i=y*W4+4;i<(y+1)*W4-4;i+=4){if(!q[i+3])continue;const A=q[i+3]/255;for(let k=0;k<3;k++){const j=i+k,m=(q[j-4]+q[j+4]+q[j-W4]+q[j+W4])*.18+(q[j-4-W4]+q[j+4-W4]+q[j-4+W4]+q[j+4+W4])*.07,ma=(q[i-1]+q[i+7]+q[i+3-W4]+q[i+3+W4])*.18+(q[i-1-W4]+q[i+7-W4]+q[i-1+W4]+q[i+7+W4])*.07;d[j]=Math.max(0,Math.min(255,q[j]/A+(q[j]/A-(ma>8?m/ma*255:q[j]/A))*z))}}x.putImageData(I,0,0)}}else{x.save();x.scale(w/104,h/162);x.fillStyle=p.col;x.beginPath();x.ellipse(52,118,26,32,0,0,7);x.fill();x.restore();o.head(x,w/2,h*.4,w*.34,p.col,p.eq)}
   const cx=(mkN%mkCols)*(w+2),cy=Math.floor(mkN/mkCols)*(h+2);mkN++;gl.bindTexture(gl.TEXTURE_2D,mkT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,cx,cy,gl.RGBA,gl.UNSIGNED_BYTE,mkCv);c={u:cx/MKS,v:cy/MKS,U:(cx+w)/MKS,V:(cy+h)/MKS};mkMap.set(key,c)}
  if(im)last[p.i]=c;return c};

 /* ---------- effects ---------- */
 /* q = a shot on its way */
 const gunShot=(q,a,ca,sa,run)=>{const k=q.k;/* it leaves the barrel itself and slides onto its real line within the first steps (only the drawing) */if(window.MK&&k!=='egg'){const p=P[q.o];if(q.on==null)q.on=p&&run<60?(t=>(t[1]-(p.y-6-SZH))*ca-(t[0]-p.x)*sa)(mkTip(p)):0;const n=q.on*Math.max(0,1-run/150);if(n){q={k,x:q.x-sa*n,y:q.y+ca*n,sx:q.sx}}}const B=(L,w,c,al,add)=>{L=Math.min(run+6,L);spr('streak',q.x-ca*L/2,q.y-sa*L/2,L,w,a,c,al,add)};
  if(k==='egg'){spr('soft',q.x+4,q.y+13+SZH,13,6,0,0x2a1404,.35);B(26,8,0xffffff,.45);spr('b_egg',q.x,q.y,16,12.6,a+run*.07+q.sx,0xffffff,1,0,.35);return}
  if(k==='rpg'){const f=Math.floor(tt*24)&1,z=34+5*Math.sin(tt*50);spr('glow',q.x-ca*26,q.y-sa*26,64,64,0,0xff8a2a,.85,1);spr('jet'+f,q.x-ca*(19+z/2),q.y-sa*(19+z/2),z,15,a,0xffffff,1);spr('b_rpg',q.x,q.y,44,18.8,a,0xffffff,1);return}
  if(k==='snp'){B(210,11,0xdcebff,.38);B(150,5,0x9ad0ff,.9,1);B(70,2.6,0xffffff,1,1);spr('glow',q.x,q.y,30,30,0,0x9ad0ff,.6,1);spr('b_snp',q.x,q.y,30,8,a,0xffffff,1);return}
  if(k==='shot'){B(30,6,0xffd090,.9,1);spr('glow',q.x,q.y,26,26,0,0xffb040,.6,1);spr('b_shot',q.x,q.y,10,10,0,0xffffff,1);return}
  if(k==='smg'){B(78,6,0xff6a1c,.95,1);B(48,2.8,0xfff0b0,1,1);spr('glow',q.x,q.y,22,22,0,0xff7a2a,.7,1);spr('b_smg',q.x,q.y,18,7.1,a,0xffffff,1);return}
  B(44,5.5,0xffc060,.8,1);B(24,2.4,0xffffff,.8,1);spr('glow',q.x,q.y,26,26,0,0xffb83a,.7,1);spr('b_pst',q.x,q.y,18,10.2,a,0xffffff,1)},
 /* the flash: two pictures, width in units and how far its root is from its middle */
 GFL={pst:[40,100,84,20],smg:[35,92,50,14],shot:[62,132,128,24],snp:[64,140,116,44],rpg:[56,120,104,26]},
 gunFlash=(p,m,mx,my)=>{const k=m.fl/.1,g=GFL[p.w||'pst']||GFL.pst,W0=g[0]*(k>.55?1:.94),H0=W0*g[2]/g[1],d=W0*(.5-g[3]/g[1]),a=p.a+m.fa*.5;spr('glow',mx,my,W0*2,W0*2,0,0xffa040,.6*k,1);spr('f_'+(GFL[p.w]?p.w:'pst')+(k>.55?0:1),mx+Math.cos(a)*d,my+Math.sin(a)*d,W0,H0*(m.ff||1),a,0xffffff,Math.min(1,k*2.2))};
 const calm=()=>!!(o.calm&&o.calm());/* the settings switch for effects and shaking is off */let PT=[],LI=[],DC=[],WV=[],FT=[],sh=0,shx=0,shy=0,shs=[],sc={S:1,OX:0,OY:0};const M=P.map(()=>({fc:0,rc:0,dust:0,hit:0,x:0,y:0}));
 const add=q=>{if(PT.length<340){q.t=0;q.r=q.r||0;q.vr=q.vr||0;q.z=q.z||0;q.vz=q.vz||0;q.g=q.g||0;q.dr=q.dr||0;PT.push(q)}};
 const light=(x,y,r,c,a,d)=>LI.push({x,y,r,c,a,d,t:0});
 let fxS=null;const clip=(k,x,y,s,d,q)=>add({clip:k,x,y,s,d,a:1,...q});
 const SZH=window.MK?18:0,HM=[],HHT=.34,EG=[],HN=[],fths=(x,y,n)=>{for(let i=0;i<n;i++){const a=R()*TAU,v=rn(15,60);add({k:'fth',x:x+rn(-6,6),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,dr:1.5,z:rn(8,18),vz:rn(30,85),g:110,s:rn(9,14),ar:.5,d:rn(.7,1.2),a:1,lit:1,r:R()*6,vr:rn(-6,6)})}};
 const fx={
  /* an egg breaks: white and yolk fly, pieces of shell jump, a broken egg stays on the ground for a while */
  egg(x,y){HM.push([x,y,tt,'egg',52]);if(!(o.map&&o.map.wet(x,y+5)<6&&o.map.onb(x,y+5)<0)&&!water.some(b=>x>b[0]&&x<b[0]+b[2]&&y>b[1]&&y<b[1]+b[3])){EG.push({x,y:y+5,k:'spl'+(R()<.5?0:1),r:R()*6,s:rn(30,40),t:0});if(EG.length>40)EG.shift()}if(fxS){clip('egg',x,y,78,.5,{r:rn(-.5,.5),f:R()<.5?-1:1});return}add({k:'ring',x,y,s:10,s1:74,d:.2,c:0xfff6dc,a:.4,add:1});add({k:'puff',x,y,s:14,s1:40,d:.3,c:0xffffff,a:.5,lit:.8,r:R()*6});
   for(let i=0;i<7;i++){const a=R()*TAU,v=rn(40,130);add({k:'disc',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75,dr:1.6,z:6,vz:rn(40,130),g:460,s:i<2?6:rn(3,5),d:rn(.3,.5),c:i<2?0xffc42e:0xfffdf4,a:1,lit:.8})}
   for(let i=0;i<3;i++){const a=R()*TAU,v=rn(40,110);add({k:'shel',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75,dr:1.4,z:6,vz:rn(70,160),g:430,s:rn(7,10),ar:.86,d:rn(.45,.75),a:1,lit:1,r:R()*6,vr:rn(-14,14)})}},
  explode(x,y,r){light(x,y,r*4.2,0xffa850,1,.6);light(x,y,r*2,0xfff0c0,1,.18);if(fxS){clip('boom',x,y-r*.12,r*2.6,.58,{r:rn(-.25,.25),f:R()<.5?-1:1});
   for(let i=0;i<6;i++){const a=R()*TAU,v=rn(220,420);add({k:'streak',spark:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:2.4,s:rn(3,5),d:rn(.25,.5),c:0xffd070,a:1,add:1})}
   DC.push({x,y,r:r*1.45,a:R()*6,t:0});if(DC.length>14)DC.shift();if(!calm())WV.push({x,y,r,t:0,d:.45});if(WV.length>3)WV.shift();sh=Math.min(1,sh+.75);return}add({k:'glow',x,y,s:r*3.4,s1:r*3.8,d:.16,c:0xfff2c8,a:1,add:1});
   for(let i=0;i<16;i++){const a=R()*TAU,d=Math.sqrt(R())*r*.5,v=rn(.3,1.5)*r;add({k:'fire',ramp:1,x:x+Math.cos(a)*d*.4,y:y+Math.sin(a)*d*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v-10,dr:3.6,s:r*rn(.4,.6),s1:r*rn(.8,1.1),d:rn(.28,.52),a:.95,r:R()*6,vr:rn(-2,2)})}
   for(let i=0;i<11;i++){const a=R()*TAU,v=rn(.2,.8)*r;add({k:'puff',x:x+Math.cos(a)*r*.25,y:y+Math.sin(a)*r*.25,vx:Math.cos(a)*v,vy:Math.sin(a)*v-22,dr:2,s:r*.5,s1:r*rn(1,1.4),d:rn(.7,1.25),dl:.1,c:i%2?0x4a4038:0x7a6a5a,a:.42,lit:.6,r:R()*6,vr:rn(-.7,.7)})}
   for(let i=0;i<20;i++){const a=R()*TAU,v=rn(180,460);add({k:'streak',spark:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:2.4,s:rn(3,5),d:rn(.25,.6),c:i%3?0xffb03a:0xfff0b0,a:1,add:1})}
   for(let i=0;i<9;i++){const a=R()*TAU,v=rn(50,170);add({k:'px',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,dr:.8,z:4,vz:rn(90,210),g:480,s:rn(2.5,5),d:rn(.5,.9),c:0x5a3a1c,a:1,lit:1,r:R()*6,vr:rn(-12,12)})}
   add({k:'ring',x,y,s:r*.4,s1:r*2.5,d:.34,c:0xffcf90,a:.6,add:1});DC.push({x,y,r:r*1.45,a:R()*6,t:0});if(DC.length>14)DC.shift();if(!calm())WV.push({x,y,r,t:0,d:.45});if(WV.length>3)WV.shift();sh=Math.min(1,sh+.75)},
  boom(px,py,q={}){const [x,y]=w2(px,py);HM.push([x,y,tt,'soot',135]);fx.explode(x,y,(q.r||70)/sc.S/1.1)},
  /* a shot meets a wall: sparks fly back the way it came */
  sparks(px,py){let [x,y]=w2(px,py);if(window.MK)y-=SZH;let s=null,b=900;for(const q of shs){const d=(q.x-x)**2+(q.y-SZH-y)**2;if(d<b){b=d;s=q}}const back=s?Math.atan2(-s.vy,-s.vx):0;light(x,y,70,0xffd070,.5,.14);if(fxS){clip('spark',x,y,62,.26,{r:R()*6});return}add({k:'glow',x,y,s:26,s1:34,d:.1,c:0xffe9a0,a:.9,add:1});
   for(let i=0;i<7;i++){const a=s?back+rn(-1,1):R()*TAU,v=rn(90,290);add({k:'streak',spark:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:3,s:rn(2,3.4),d:rn(.12,.3),c:i%2?0xffc64a:0xfff6c0,a:1,add:1})}
   for(let i=0;i<2;i++)add({k:'puff',x,y,vx:Math.cos(back)*22+rn(-9,9),vy:Math.sin(back)*22-9,s:8,s1:22,d:.42,c:0xc9a87a,a:.4,lit:.8,r:R()*6})},
  /* a monkey is hit: short flash and pieces of banana */
  burst(px,py){let [x,y]=w2(px,py);if(window.MK)y-=SZH;light(x,y,170,0xffe27a,.7,.25);if(fxS){clip('hit',x,y-4,136,.5,{r:rn(-.4,.4),f:R()<.5?-1:1});return}add({k:'glow',x,y:y-6,s:90,s1:60,d:.12,c:0xffffff,a:.9,add:1});add({k:'ring',x,y,s:16,s1:84,d:.28,c:0xfff0a0,a:.85,add:1});
   for(let i=0;i<13;i++){const a=R()*TAU,v=rn(40,150);add({k:i<5?'ban':'chunk',x,y:y+4,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75,dr:1,z:14,vz:rn(80,210),g:430,s:i<5?rn(13,18):rn(6,10),d:rn(.6,1),a:1,lit:.8,r:R()*6,vr:rn(-10,10)})}
   for(let i=0;i<4;i++)add({k:'puff',x:x+rn(-8,8),y:y+rn(-6,10),vx:rn(-26,26),vy:rn(-30,-6),s:16,s1:38,d:.5,c:0xfff3d8,a:.35,lit:.7,r:R()*6})},
  ring(px,py,q={}){const [x,y]=w2(px,py),c=hx(q.c||'#fff'),r=(q.r||40)*1.25;add({k:'ring',x,y,s:8,s1:r*2,d:(q.d||.4),c,a:.95,add:1});light(x,y,r*2.4,c,.4,.3);for(let i=0;i<8;i++){const a=i/8*TAU;add({k:'streak',spark:1,x:x+Math.cos(a)*8,y:y+Math.sin(a)*8,vx:Math.cos(a)*120,vy:Math.sin(a)*120,dr:3,s:2.6,d:.3,c,a:.9,add:1})}},
  text(px,py,s,q={}){const [x,y]=w2(px,py);FT.push({x,y,s:String(s),c:q.c||'#ffd23f',t:0});if(FT.length>8)FT.shift()},
  shake(a){sh=Math.min(1,Math.max(sh,a||.4))},
  confetti(px,py){const [x,y]=w2(px,py);for(let i=0;i<44;i++){const a=R()*TAU,v=rn(30,170);add({k:i%5?'px':'ban',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,dr:.8,z:20,vz:rn(140,320),g:300,s:i%5?rn(4,7):16,d:rn(1,1.8),c:i%5?[0xff3b3b,0xffd23f,0x22e06b,0x3b9bff,0xff6bd6][i%5]:0xffffff,a:1,r:R()*6,vr:rn(-9,9)})}}};
 const w2=(px,py)=>[(px-sc.OX)/sc.S,(py-sc.OY)/sc.S];
 const RAMP=[[255,244,215],[255,186,84],[255,118,30],[190,52,18],[70,34,26]],ramp=k=>{const f=Math.min(3.999,k*4),i=f|0,u=f-i,a=RAMP[i],b=RAMP[i+1];return((a[0]+(b[0]-a[0])*u)<<16)|((a[1]+(b[1]-a[1])*u)<<8)|(a[2]+(b[2]-a[2])*u)};
 const upd=(s,dt)=>{for(const q of PT){if(q.dl>0){q.dl-=dt;continue}q.t+=dt;const f=Math.max(0,1-q.dr*dt);q.vx=(q.vx||0)*f;q.vy=(q.vy||0)*f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;if(q.g){q.vz-=q.g*dt;q.z+=q.vz*dt;if(q.z<0){q.z=0;q.vz*=-.35;q.vx*=.5;q.vy*=.5;q.vr*=.4}}}
  let n=0;for(const q of PT)if(q.t<q.d)PT[n++]=q;PT.length=n;for(const L of[LI,WV])for(let i=L.length;i--;)if((L[i].t+=dt)>=L[i].d)L.splice(i,1);for(let i=DC.length;i--;)if((DC[i].t+=dt)>22)DC.splice(i,1);for(let i=EG.length;i--;)if((EG[i].t+=dt)>7)EG.splice(i,1);for(let i=HN.length;i--;){const h=HN[i];if((h.t+=dt)>1.6){HN.splice(i,1);continue}const v=h.t<.3?40:88;h.x+=Math.cos(h.a)*v*dt;h.y+=Math.sin(h.a)*v*dt;if(R()<dt*5)fths(h.x,h.y-6,1)}for(let i=FT.length;i--;)if((FT[i].t+=dt)>.95)FT.splice(i,1);
  sh=Math.max(0,sh-dt*2.8);const m=calm()?0:sh*sh*13;shx=(R()*2-1)*m;shy=(R()*2-1)*m;
  for(const p of P){const m=M[p.i],hidn=p.i&&o.hid(p,me);m.rc=Math.max(0,m.rc-dt*9);
   /* the chicken leaves the hands (time is up or its monkey is out): it hops down and runs off, round nothing: only where the way is free */
   if(p.w==='egg'&&!p.dead){m.eg=1;m.en=0}else if(m.eg&&(p.dead||(m.en+=dt)>.2)){m.eg=0;if(!hidn){let a=0;for(let n=0;n<24;n++){a=R()*TAU;const ok=[30,55,80,105,130].every(d=>{const X=p.x+Math.cos(a)*d,Y=p.y+10+Math.sin(a)*d;return X>16&&Y>16&&X<W-16&&Y<H-10&&!B.some(b=>b[4]&&b[4]!=='g'&&X>b[0]-12&&X<b[0]+b[2]+12&&Y>b[1]-10&&Y<b[1]+b[3]+20)});if(ok)break}
     HN.push({x:p.x+Math.cos(a)*14,y:p.y+10,a,t:0});fths(p.x,p.y,7)}}
   m.hq=Math.max(0,(m.hq||0)-dt);
   if((p.fc||0)!==m.fc){m.fc=p.fc||0;if(p.w==='egg'){if(!p.dead){m.rc=.8;m.hq=.09;if(GUN)add({k:'puff',x:p.x+Math.cos(p.a)*30,y:p.y-14+Math.sin(p.a)*24,vx:Math.cos(p.a)*50,vy:Math.sin(p.a)*50,dr:3,s:8,s1:22,d:.28,c:0xffffff,a:.6,lit:.8,r:R()*6});if(R()<.35)fths(p.x+Math.cos(p.a)*22,p.y-8+Math.sin(p.a)*22,1)}}else if(!p.dead){const L=GLEN[p.w]+8,ca=Math.cos(p.a),sa=Math.sin(p.a),TP=window.MK?mkTip(p):null,fxx=TP?TP[0]:p.x+ca*L,fy=TP?TP[1]:p.y-6+sa*L,big=p.w==='shot'||p.w==='rpg'?1.5:p.w==='snp'?1.3:p.w==='smg'?.8:1;m.rc=big;m.fl=GUN?.1:.075;m.ff=R()<.5?-1:1;m.big=big;m.fa=rn(-.12,.12);light(fxx,fy,180*big,0xffb860,.6,.11);if(!p.i)sh=Math.max(sh,.16*big);
     if(p.w!=='rpg')add({k:GUN&&p.w==='shot'?'caseR':'case',x:p.x+ca*6,y:p.y-(window.MK?22:2),vx:-sa*rn(30,60)*(ca<0?-1:1)-ca*20,vy:rn(-6,26),dr:1,z:10,vz:rn(70,120),g:420,s:!GUN?5:p.w==='shot'?8:p.w==='snp'?8:5,ar:.5,d:.8,a:1,lit:1,r:R()*6,vr:rn(-16,16)});
     if(GUN&&p.w==='rpg'&&fxS)for(let i=0;i<3;i++)clip('smk',p.x-ca*(30+i*15)+rn(-4,4),p.y-20-sa*(30+i*15)+rn(-4,4),40+i*9,.5+i*.08,{r:R()*6,vx:-ca*50,vy:-sa*50-8});
     for(let i=0;i<3;i++)add({k:'puff',x:fxx,y:fy,vx:ca*rn(10,50),vy:sa*rn(10,50)-10,dr:2,s:8,s1:24*big,d:rn(.25,.5),c:0xe8dcc8,a:.3,lit:.7,r:R()*6})}}
   if(p.vl>0)p.vl-=dt;if(p.dead&&!m.wd){const im=mkI(p);p.vl=0;m.pe=im?0:9;m.px=p.x;m.py=p.y;sqAdd(p);/* hit by an egg or a rocket: for a third of a second it stands there with the egg or the soot on its face, then it is squashed */m.hk=null;for(const h of HM)if(tt-h[2]<.15&&Math.hypot(h[0]-p.x,h[1]-p.y)<h[4])m.hk=h[3];m.hh=m.hk&&im?HHT:0;if(m.hh)m.pe=0;if(m.hh&&window.SHM)SHM(m.hk,p.i,.1,()=>[m.px*sc.S+sc.OX,m.py*sc.S+sc.OY-19*sc.S,86*sc.S],api);if(m.hh)SQ[SQ.length-1].t=-HHT}m.wd=p.dead>0;if(!p.dead)m.hh=0;if(m.hh>0)m.hh-=dt;else if(m.pe<PEE)m.pe+=dt;while(HM.length&&tt-HM[0][2]>.3)HM.shift();
   m.fl=Math.max(0,(m.fl||0)-dt);if(p.dead||hidn)continue;
   const v=Math.hypot(p.vx,p.vy);if(v>70){m.dust-=dt*v/200;if(m.dust<=0){m.dust=.17;add({k:'puff',x:p.x+rn(-4,4)-p.vx*.03,y:p.y+16,vx:-p.vx*.1+rn(-6,6),vy:-p.vy*.1-8,s:6,s1:20,d:.5,c:0xd8b480,a:.42,lit:1,r:R()*6});
     if(o.inBush(p))for(let i=0;i<2;i++)add({k:'leaf',x:p.x+rn(-10,10),y:p.y+rn(-8,8),vx:rn(-50,50),vy:rn(-40,20),dr:1.5,z:14,vz:rn(30,90),g:180,s:9,ar:.6,d:.9,a:1,lit:1,r:R()*6,vr:rn(-7,7)})}}
   if(p.rf>0&&R()<dt*14){const a=R()*TAU;add({k:'streak',spark:1,x:p.x+Math.cos(a)*20,y:p.y+Math.sin(a)*20,vx:-Math.sin(a)*90,vy:Math.cos(a)*90-40,dr:2,s:2.6,d:.28,c:0xffe14a,a:1,add:1})}}
  /* the tumbleweed's dust: a gust when it starts, a puff at each bounce, twigs when it falls apart at the fence */
  {const w=s.tw,T=api.tw||(api.tw={});if(w){const pf=(n,sp,sz,a)=>{for(let i=0;i<n;i++)add({k:'puff',x:w.x+rn(-9,9),y:w.y+rn(-5,2),vx:w.dir*rn(-.1,1)*sp+rn(-14,14),vy:rn(-22,-3),dr:1.6,s:sz*.45,s1:sz*rn(.9,1.3),d:rn(.45,.85),c:0xd8b480,a,lit:1,r:R()*6})},tg=(n,v)=>{for(let i=0;i<n;i++){const a=R()*TAU;add({k:'twg',x:w.x+rn(-8,8),y:w.y,vx:Math.cos(a)*rn(.3,1)*v-w.dir*v*.35,vy:Math.sin(a)*rn(.3,1)*v*.7,dr:1.2,z:rn(8,26),vz:rn(40,150),g:380,s:rn(9,15),ar:.33,d:rn(.7,1.2),a:1,lit:1,r:R()*6,vr:rn(-12,12)})}};
   if(T.id!==w.id){T.id=w.id;T.e=0;if(w.u<.5)pf(9,110,34,.5)}if(w.gd&&!T.g){pf(2,30,20,.45);if(R()<.4)tg(1,30)}T.g=w.gd;if(w.end&&!T.e){T.e=1;pf(8,-60,36,.55);tg(15,120)}}}
  for(const q of s.shots)if(q.k==='rpg'){q._e=(q._e||0)+dt;if(fxS){while(q._e>.05){q._e-=.05;const c=Math.hypot(q.vx,q.vy);const n=GUN&&q.on?q.on*Math.max(0,1-Math.hypot(q.x-q.sx,q.y-q.sy)/150):0;clip('smk',q.x-q.vx/c*(GUN?34:20)-q.vy/c*n,q.y-q.vy/c*(GUN?34:20)-SZH+q.vx/c*n,rn(38,50),.55,{r:R()*6,vy:-10})}}else while(q._e>.02){q._e-=.02;const c=Math.hypot(q.vx,q.vy),bx=q.x-q.vx/c*15,by=q.y-q.vy/c*15-SZH;add({k:'fire',ramp:1,x:bx,y:by,vx:-q.vx*.15,vy:-q.vy*.15,s:13,s1:5,d:.16,a:.9,r:R()*6});add({k:'puff',x:bx,y:by,vx:rn(-9,9),vy:rn(-16,0),s:9,s1:30,d:rn(.5,.85),c:0x9a9088,a:.34,lit:.7,r:R()*6})}}};
 const clips=()=>{if(!fxS||!PT.some(q=>q.clip))return;useT(fxS.t);for(const q of PT)if(q.clip){const k=q.t/q.d,c=fxS.cell(q.clip,k);spr(c,q.x,q.y,q.s*(q.f||1)*c.w,q.s*c.h,q.r,0xffffff,q.clip==='boom'?k<.25?1:Math.max(.5,1-(k-.25)*2):q.a)}useT(atT)};
 const parts=()=>{for(const q of PT){if(q.dl>0||q.clip)continue;const k=q.t/q.d,s=q.s+((q.s1==null?q.s:q.s1)-q.s)*(1-(1-k)*(1-k)),a=q.a*(q.k==='puff'?Math.min(1,k*6)*(1-k):k<.6?1:(1-k)/.4);
   if(q.z>1)spr('soft',q.x+q.z*.3,q.y+2,s*1.1,s*.55,0,0x2a1404,.3*a);
   if(q.spark){const v=Math.hypot(q.vx,q.vy);spr('streak',q.x-q.vx*.02,q.y-q.vy*.02,Math.max(6,v*.075),q.s*1.5,Math.atan2(q.vy,q.vx),q.c,a,1)}
   else spr(q.k,q.x,q.y-q.z,s,s*(q.ar||(q.k==='ban'?.75:1)),q.r,q.ramp?ramp(k):q.c==null?0xffffff:q.c,a,q.add||(q.ramp&&k<.45),q.lit)}};

 const bushes=bush.map(b=>{if(window.AI){const L=[],ny=Math.max(2,Math.round(b[3]/25)),nx=Math.max(2,Math.round(b[2]/40));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)L.push({k:(i+j)&1?'bshD':'bshL',x:b[0]+(i+.5+(j&1?.22:-.22))*b[2]/nx,y:b[1]+(j+.35)*b[3]/ny-8,s:b[2]/nx*1.95,p:((i*7+j*3)*2.4)%6.28,q:0});for(let i=0;i<(MAPR.T&&MAPR.T.nofl?0:Math.round(b[2]*b[3]/1500));i++)L.push({k:'fl'+i%4,x:b[0]+b[2]*(.16+.68*((i*.618+.31)%1)),y:b[1]-8+b[3]*(.16+.72*((i*.38+.55)%1)),s:15,p:i*2,q:0});return L}const r=Math.min(b[2],b[3])/3,L=[];let n=0;for(const [k,o0,sz,lim] of[['bshD',.8,2.9,0],['bshL',.6,1.9,.3]])for(let y=b[1]+r*o0;y<b[1]+b[3]-r*lim;y+=r*1.1)for(let x=b[0]+r*o0;x<b[0]+b[2]-r*lim;x+=r*1.1)L.push({k,x,y,s:r*sz,p:(n++*2.4)%6.28,q:0});return L});
 const objs=solid.map(b=>({y:b[1]+1,b,c:{u:(b[0]-1.5)/W,v:(b[1]-Z-1.5)/H,U:(b[0]+b[2]+1.5)/W,V:(b[1]+b[3]+1.5)/H}}));

 const gun=(p,m,al)=>{return;const w=p.w||'pst',k=w==='rpg'&&!p.rl?'rpgL':w==='egg'&&m.hq>0?'eggF':w,q=WSV[k],c=C['w_'+k],s=.55,ca=Math.cos(p.a),sa=Math.sin(p.a),fy=ca<0?-1:1,rc=m.rc*4,ox=p.x-ca*rc,oy=p.y+(window.AI?2:-6)-sa*rc;
  const T=(x,y)=>[ox+x*ca-y*fy*sa,oy+x*sa+y*fy*ca],pd=gunPad/3*s;const [ex,ey]=T(8,1);line(ox,oy,ex,ey,4.4,hx(p.col),al);
  const x0=(w==='egg'?14:8)-q.gx*s-pd,y0=-q.gy*s-pd,x1=x0+q.w*s+pd*2,y1=y0+(q.h||24)*s+pd*2,a=T(x0,y0),b=T(x1,y0),d=T(x1,y1),e=T(x0,y1);quad(c,...a,...b,...d,...e,0xffffff,al,0,.75);
  /* both hands hold the chicken: one on its back, one under it */if(w==='egg'){const h=hx(p.col);for(const[x,y,X,Y,n]of[[0,0,20,-6,0],[-1,5,15,9,1]]){const s0=T(x,y),s1=T(X,Y);if(n)line(...s0,...s1,6,0x2a1a10,al);spr('disc',...s1,8,8,0,0x2a1a10,al);if(n)line(...s0,...s1,4.2,h,al);spr('disc',...s1,6.2,6.2,0,h,al,0,.6)}}
  if(m.fl>0&&GUN){const[mx,my]=T(GLEN[w]+6,-1);gunFlash(p,m,mx,my)}else if(m.fl>0){const f=m.fl/.075,[mx,my]=T(GLEN[w]+6,-1),sz=46*m.big*(.7+.5*f);const L=T(GLEN[w]+6+sz*.34,-1);spr('flash',L[0],L[1],sz,sz*.75,p.a+m.fa,0xffd060,f,1);spr('flash',L[0],L[1],sz*.62,sz*.45,p.a+m.fa,0xffffff,f,1);spr('glow',mx,my,sz*1.7,sz*1.7,0,0xffb040,.65*f,1)}};
 const body=(p,al)=>{if(window.MK)return mkBody(p,al);if(p.vl>0&&viDraw(p,al))return;const m=M[p.i],c=mkCell(p),k=window.AI?.565:.31,mv=Math.min(1,Math.hypot(p.vx,p.vy)/120),sw=Math.sin(p.ph||0)*mv,bob=-Math.abs(sw)*3,sq=1+Math.abs(sw)*.035-.018*mv,lean=p.vx*.013,up=Math.sin(p.a)<-.35,hw=52*k,ht=162*k*sq,fy=p.y+16+bob;
  if(up){useT(atT);gun(p,m,al)}useT(mkT);const fl=m.hitT>0?.7:p.i?0:0;quad(c,p.x-hw+lean,fy-ht,p.x+hw+lean,fy-ht,p.x+hw,fy,p.x-hw,fy,0xffffff,al,0,.85,fl);if(!up){useT(atT);gun(p,m,al)}};
 const shadow=p=>{if(window.MK){const n=MA[p.i];if(!n||!n.ok)return;const[j,f]=mkDir(p),b=n.BC,D=n.DU;useT(n.body);quad({u:j/n.ND,v:0,U:(j+1)/n.ND,V:1/n.NF},p.x+b[0]*D*f+26,p.y+16+23,p.x+b[2]*D*f+26,p.y+16+23,p.x+b[2]*D*f-4,p.y+11,p.x+b[0]*D*f-4,p.y+11,0,.26);return}const c=mkCell(p),hw=52*(window.AI?.565:.31);quad(c,p.x-hw+27,p.y+16+24,p.x+hw+27,p.y+16+24,p.x+hw,p.y+13,p.x-hw,p.y+13,0,.30)};

 /* ---------- jokes (user 2026-12-26): squashed flat on the floor when knocked out, the laugh of a villain on a streak ---------- */
 /* a funny face painted on the real monkey picture (the user's jokes, 2026-12-26). Everything is a kept picture: painted once, then only moved. YF = mouth x, mouth y, size and neck height of every kind in the picture turned 60 degrees (104 x 162 units); in the face's own units the eyes are at -5,-17 and 9,-17 and the mouth at 0,0 */
 const YF={'':[69,93,1,105],chimp:[72,91,1,102],golden:[70,94,1,105],gorilla:[72,92,1.05,100],tarsier:[65,109,.8,117],baboon:[74,94,1,105],mandrill:[77,95,1,102],snowmac:[73,91,1,108],pygmy:[68,107,.8,116],proboscis:[72,98,.9,103],tamarin:[65,98,.8,114],uakari:[69,97,1,105],gelada:[71,97,1,102],howler:[71,90,1,104],gibbon:[66,98,.9,108],douc:[70,98,.9,107],liontail:[72,98,1,105],marmoset:[63,114,.7,120],ayeaye:[65,103,.85,113],orangutan:[80,86,1.15,100],goldsnub:[72,96,1,105],cyborg:[76,90,1,103]};
 const JP=(b,I='#1d1230')=>({el:(x,y,rx,ry,f,w=0,s=I,r=0)=>{b.beginPath();b.ellipse(x,y,rx,ry,r,0,6.2832);if(f){b.fillStyle=f;b.fill()}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke()}},ph:(d,f,w=0,s=I)=>{const p=new Path2D(d);if(f){b.fillStyle=f;b.fill(p)}if(w){b.strokeStyle=s;b.lineWidth=w;b.stroke(p)}}});
 const JIM=eq=>window.GFX&&(GFX.sim||GFX.im)(eq,60,0),JK=(eq,K)=>K*(GFX.PK[(eq||{}).kind]||1);
 /* 160 x 200 units, feet at 80,196. o: k = bigger head, r = tilted head, body = another picture below the neck, tint = colour over the head */
 const JCC=new WeakMap(),JF=(im,eq,key,fn,o={})=>{let C=JCC.get(im);if(!C)JCC.set(im,C={});if(C[key])return C[key];const z=1.7,cc=GFX.cvs(160*z,200*z),b=cc.getContext('2d',{willReadFrequently:true}),q=im.width/104,[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''],B=o.body||im,q2=B.width/104,k=o.k||1.22;b.imageSmoothingQuality='high';b.scale(z,z);
  b.translate(28,34);b.save();b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(-52,-nk);b.drawImage(im,0,0,104*q,(nk+1)*q,0,0,104,nk+1);if(o.tint){b.globalCompositeOperation='source-atop';b.fillStyle=o.tint;b.fillRect(-30,-40,170,nk+42)}b.restore();
  b.globalCompositeOperation='destination-over';b.drawImage(B,0,(nk-8)*q2,104*q2,(162*.966-nk+8)*q2,0,nk-8,104,162*.966-nk+8);b.globalCompositeOperation='source-over';
  b.translate(52,nk);b.rotate(o.r||0);b.scale(k,k);b.translate(mx-52,my-nk);b.scale(s,s);b.lineCap=b.lineJoin='round';fn(b,JP(b),o.fur||'#6b4326');return C[key]=cc};
 /* the mouth (plus dx,dy in face units) on the screen */
 const JM=(eq,X,Y,k,o={},fx=1,rot=0,dx=0,dy=0)=>{const[mx,my,s,nk]=YF[(eq||{}).kind||'']||YF[''],K=o.k||1.22,c=Math.cos(o.r||0),n=Math.sin(o.r||0),u=((mx-52)+dx*s)*K,v=((my-nk)+dy*s)*K,x=(u*c-v*n)*k*fx,y=(u*n+v*c+nk-162)*k,C=Math.cos(rot),N=Math.sin(rot);return[X+x*C-y*N,Y+2*k+x*N+y*C]};
 const JPUT=(Q,pc,X,Y,k,res,fx=1,fy=1,rot=0,a=1,lit=.4)=>Q.put(Q.pic(pc,160,200,80,196,Math.max(.4,Math.min(1.7,res*k*1.1)),b=>b.drawImage(pc,-80,-196,160,200)),X,Y+2*k,k*fx,k*fy,rot,a,lit);
 const viC=new WeakMap(),viIm=(p,f)=>{const im=mkI({eq:p.eq,col:p.col,a:Math.PI/6});if(!im)return null;const pc=JF(im,p.eq,'vi'+f,(b,{el,ph})=>{
   ph(f?'M-15-1Q4 9 22-3Q22 17 5 18Q-13 17-15-1z':'M-14 0Q4 7 20-2Q19 9 5 10Q-10 9-14 0z','#5a0818',2.4);ph(f?'M-13 1Q4 10 20-1L18 5Q4 13-11 6z':'M-12 1Q4 8 18-1L17 4Q4 10-10 5z','#fff',1.2);if(f)el(5,13.500,7,3.600,'#ff5f86');
   /* one eye huge, one small, rings and red veins */
   for(const[x,y,r]of[[-9,-18,11],[12,-18,8]]){el(x,y,r,r*1.08,'#fffbe0',2.200);for(let i=0;i<6;i++){const a=i*1.05+.4;ph(`M${x+Math.cos(a)*r*.95} ${y+Math.sin(a)*r}L${x+Math.cos(a+.2)*r*.55} ${y+Math.sin(a+.2)*r*.55}`,0,1.100,'#ff2a2a')}el(x,y,r*.42,r*.42,0,1.300,'#ff2a2a');el(x+(f?1:-1),y+(f?-1:1),r*.2,r*.2,'#1d1230')}
   ph('M-23-35Q-12-35-1-23M23-34Q14-33 6-24',0,5)},{k:1.12,tint:'rgba(150,30,255,.16)'});let q=viC.get(pc);if(!q){q=document.createElement('canvas');q.width=208;q.height=324;q.getContext('2d').drawImage(pc,28*1.7,34*1.7,104*1.7,162*1.7,0,0,208,324);viC.set(pc,q)}return q};
 const viDraw=(p,al)=>{const v=2-p.vl,f=v<.05?0:(v/.3|0)<4?v/.3%1<.6?1:0:v*5&1,im=viIm(p,f);if(!im)return false;const c=mkCell(p,im),k=.31*(1.35+.12*Math.min(1,v*6,p.vl*4)),fx=Math.cos(p.a)<0?-1:1,j=Math.sin(v*42)*1.300*(f?1:.4),hw=52*k*fx,ht=162*k*(f?1.050:.98),y=p.y+16;
  useT(atT);spr('glow',p.x,p.y-20,120,110,0,0x9a2aff,.55*al,1);useT(mkT);quad(c,p.x-hw+j,y-ht,p.x+hw+j,y-ht,p.x+hw,y,p.x-hw,y,0xffffff,al,0,.9);useT(atT);gun(p,M[p.i],al);
  if(f){const a=v*2.200;for(let i=0;i<3;i++){const b=-2.300+i*.75;line(p.x+Math.cos(b)*44,y-46+Math.sin(b)*32,p.x+Math.cos(b)*(54+(v*60%8)),y-46+Math.sin(b)*(40+(v*60%8)),2.600,0xffe27a,al)}}return true};
 const hhIm=(p,k)=>{const im=mkI({eq:p.eq,col:p.col,a:Math.PI/6});if(!im)return null;const pc=JF(im,p.eq,'hh'+k,(b,{el,ph})=>{
   if(k==='egg'){/* one eye shut, one wide open, tongue out, an egg running down the head */
    ph('M-10 3Q-5-3 0 2T10 1T18 2','#fff0',5,'#fff');ph('M-10 3Q-5-3 0 2T10 1T18 2',0,2.8);ph('M6 2Q5 15 10 16Q16 15 14 2z','#ff6f91',2,'#a82c40');ph('M-17-15Q-10-21-3-14M-16-10L-12-13',0,3);el(12,-18,9.500,10.500,'#fff',2.400);el(13,-20,2.800,3.200,'#1d1230');
    ph('M-30-29Q-33-50-8-53Q16-57 28-46Q36-38 30-27Q30-13 25-13T20-26Q14-31 9-25Q8-14 4-16T-1-27Q-8-32-13-24Q-13 0-19-1T-23-21Q-29-22-30-29z','#fffdf4',2,'#b9ab86');el(4,-43,14,10,'#ffb400',2,'#b06a00');ph('M-3-37Q-4-22-8-21T-9-39z','#ffb400',1.400,'#b06a00');el(0,-47,4,2.200,'#fff',0,0,-.3)}
   else{/* black with soot: only the eyes and the teeth shine */
    for(const[x,o]of[[-8,1],[13,-1]]){el(x,-18,10.500,11.500,'#fff',2.400);el(x+o,-17,2.600,3,'#1d1230')}ph('M-12-1Q4 6 20-2Q21 11 5 12Q-12 11-12-1z','#fff',2.400);ph('M-11 4Q4 10 20 3M-5 2V10M3 3V12M11 2V11',0,1.500);ph('M3.500 3H10.500V7H3.500z','#1d1230');
    for(const x of[-14,2,17])ph(`M${x}-46Q${x-6}-54 ${x+2}-60T${x}-70`,0,5,'#6b6f7c')}
   },{k:1.2,tint:k==='soot'?'rgba(20,15,18,.8)':0});let q=viC.get(pc);if(!q){q=document.createElement('canvas');q.width=272;q.height=340;q.getContext('2d').drawImage(pc,0,0);viC.set(pc,q)}return q},
  /* its own picture: the shared small ones are blurry in a photo */hhT=new Map(),hhDraw=(p,m)=>{if(window.MK){const u=1-m.hh/HHT,w=1+Math.exp(-u*7)*Math.sin(u*26)*.16,j=Math.sin(tt*70)*1.2*(1-u);mkFace(p,m.px+j,m.py+16,m.hk==='egg'?0:1,1.12,Math.cos(p.a)<0?-1:1,w,2-w,1);return}const im=hhIm(p,m.hk);if(!im)return;let ht=hhT.get(im);if(!ht)hhT.set(im,ht=tex(im));const c=FULL,u=1-m.hh/HHT,k=.31*1.42,fx=Math.cos(p.a)<0?-1:1,w=1+Math.exp(-u*7)*Math.sin(u*26)*.16,j=Math.sin(tt*70)*1.2*(1-u),x0=m.px-80*k*fx*w+j,x1=m.px+80*k*fx*w+j,y=m.py+16,y0=y-196*k*(2-w);useT(ht);quad(c,x0,y0,x1,y0,x1,y+2,x0,y+2,0xffffff,1,0,.85);useT(atT)};
 /* the squash: the monkey is pressed flat in a moment (PEE), then only a faint print in its colour stays on the floor, under everyone's feet, and fades away (SQE seconds, SQA = how strong at first) */
 const PEE=.15,SQE=5,SQA=.38,SQ=[],sqAdd=p=>{SQ.push({x:p.x,y:p.y+12,t:0,c:hx(p.col),f:Math.cos(p.a)<0?-1:1,r:Math.random()*.5-.25});if(SQ.length>16)SQ.shift()},
  sqDraw=dt=>{for(let i=SQ.length;i--;){const q=SQ[i];q.t+=dt;if(q.t>=SQE){SQ.splice(i,1);continue}if(q.t<PEE*.6)continue;const z=1+.22*Math.exp(-(q.t-PEE*.6)*13)*Math.cos((q.t-PEE*.6)*34),u=q.t/SQE;spr('jsq',q.x,q.y,84*z*q.f,58*(2-z),q.r,q.c,SQA*(1-u)*(1-u*.35))}},
  peDraw=(p,m)=>{if(window.MK){const e=Math.min(1,m.pe/PEE)**2;mkFace(p,m.px,m.py+16,0,1,1,1+e*.9,1-e*.86,1-e*.35);return}const u=Math.min(1,m.pe/PEE),e=u*u,c=mkCell(p),hw=52*.31*(1+e*1.1),h=162*.31*(1-e*.86),y=m.py+16;useT(mkT);quad(c,m.px-hw,y-h,m.px+hw,y-h,m.px+hw,y,m.px-hw,y,0xffffff,1-e*.35,0,.85);useT(atT)};
 /* ---------- one frame ---------- */
 let lt=0,tt=0,slow=0,okT=0;
 const draw=s=>{if(gl.isContextLost()){stop('lost');return}const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-(lt||now))/1000)),raw=lt?now-lt:0;lt=now;tt+=dt;fno++;
  /* too slow for 3 s in a row: draw fewer pixels, and in the end go back to the old drawing */
  if(raw>0&&raw<400){GQ.tick(raw);if(window.PHONE&&!window.__shKeep){slow=slow*.98+Math.min(raw,90)*.02;/* a few single stops are not a slow phone, see game-src/calmdrop */okT+=raw;if(okT>4000&&slow>47&&api.q<2){okT=0;slow=0;api.q++}}}
  if(window.TRY){TRY.lastDraw=now;TRY.tick&&TRY.tick(now,api.stat.ms,WV.length,TRY.up);TRY.up=0}sc=s;shs=s.shots;size(s.AW,s.AH,s.S);if(gunsLeft.size)gunsIn();if(atDirty){gl.bindTexture(gl.TEXTURE_2D,atT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atC);atDirty=false}
  if(!fxS&&window.FXS)fxS=FXS.tex(tex,gl);upd(s,dt);nq=0;bat=[];cur=null;const see0=p=>!(p.i&&o.hid(p,me)),seen=p=>see0(p)&&!(!p.i&&window.DNC&&!window.MK&&DNC.out),VW=(s.AW+E.l+E.r)/s.S,VH=(s.AH+E.t+E.b)/s.S,vx0=(-s.OX-E.l)/s.S,vy0=(-s.OY-E.t)/s.S,on=(x,y,r)=>x>vx0-r&&x<vx0+VW+r&&y>vy0-r&&y<vy0+VH+r;
  /* 1. light map (small): every light adds up here, so many lights cost the same as one */
  world(s);useT(atT,1);const lt1=(x,y,r,c,a)=>{if(on(x,y,r))spr('glow',x,y,r*2,r*2,0,c,Math.min(1,a),1)};
  for(const l of LI){const k=1-l.t/l.d;lt1(l.x,l.y,l.r,l.c,l.a*k*k)}
  for(const q of s.shots)if(q.k!=='egg')lt1(q.x,q.y,q.k==='rpg'?130:q.k==='snp'?75:56,q.k==='rpg'?0xff9a40:0xffc860,q.k==='rpg'?.6:.24);
  for(const it of s.items)lt1(it.x,it.y,74,hx(IT[it.k].c),.3+.08*Math.sin(tt*4+it.b));
  for(const p of P)if(!p.dead&&seen(p)&&p.sh>0)lt1(p.x,p.y,80,0x3090ff,.22);
  /* 2. ground */
  const gq=(t,x,y,w,h,px)=>{useT(t,2,{h:[1/px[0],1/px[1]]});quad(FULL,x,y,x+w,y,x+w,y+h,x,y+h,0xffffff,1);cur=null};
  {const OW=W+2*GM,OH=H+2*GM,e=1.5,MI=(cx,cy)=>{const x=-GM+cx*OW,y=-GM+cy*OH;useT(outT,2,{h:[1/(OW*s.S),1/(OH*s.S)]});quad({u:cx?1:0,v:cy?1:0,U:cx?0:1,V:cy?0:1},x,y,x+OW,y,x+OW,y+OH,x,y+OH,0xffffff,1);cur=null},st=(x0,y0,x1,y1)=>{x0=Math.max(x0,vx0-24);y0=Math.max(y0,vy0-24);x1=Math.min(x1,vx0+VW+24);y1=Math.min(y1,vy0+VH+24);if(x1<=x0||y1<=y0)return;useT(outT,2,{h:[1/(OW*s.S),1/(OH*s.S)]});quad({u:(x0+GM)/OW,v:(y0+GM)/OH,U:(x1+GM)/OW,V:(y1+GM)/OH},x0,y0,x1,y0,x1,y1,x0,y1,0xffffff,1);cur=null};{const a=vx0<-GM?-1:vx0+VW>W+GM?1:0,b=vy0<-GM?-1:vy0+VH>H+GM?1:0;if(a)MI(a,0);if(b)MI(0,b);if(a&&b)MI(a,b)}if(window.NOSAVE)gq(outT,-GM,-GM,OW,OH,[OW*s.S,OH*s.S]);else{st(-GM,-GM,W+GM,e);st(-GM,H-e,W+GM,H+GM);st(-GM,e,e,H-e);st(W-e,e,W+GM,H-e)}}gq(gT,0,0,W,H,[W*s.S,H*s.S]);
  for(const b of water)if(on(b[0]+b[2]/2,b[1]+b[3]/2,Math.max(b[2],b[3]))){useT(atT,3,{r:b});quad(FULL,b[0],b[1],b[0]+b[2],b[1],b[0]+b[2],b[1]+b[3],b[0],b[1]+b[3],0xffffff,1);cur=null}
  /* the stream: a few glints drift along the rivers, nothing else of them is drawn during the match */
  if(FLOW){useT(atT);for(const f of FLOW.o){const L=f.L,n=L.length-1,s=(f.s+tt*f.v)%n,i=s|0,u=s-i,a=L[i],b=L[i+1],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,e=f.f*a[2],px=a[0]+dx*u-dy/d*e,py=a[1]+dy*u+dx/d*e+5;if(!on(px,py,20)||o.map.onb(px,py)>-14)continue;const k=.5+.5*Math.sin(tt*1.7+f.s);if(FLOW.glow)spr('glow',px,py,20+10*k,15+7*k,0,FLOW.c,.35+.4*k,1);else spr('soft',px,py,26,3.6,Math.atan2(dy,dx),FLOW.c,.25+.5*k)}}
  /* 3. marks and shadows */
  useT(atT);for(const d of DC)spr('scorch',d.x,d.y,d.r,d.r*.86,d.a,0xffffff,.5*Math.min(1,(22-d.t)/4,d.t*12));
  for(const e of EG){const z=e.s*(e.t<.12?.5+e.t/.24:1);spr(e.k,e.x,e.y,z,z*.72,0,0xffffff,Math.min(1,(7-e.t)/1.5),0,1)}for(const h of HN)spr('soft',h.x,h.y+3,24,9,0,0x2a1404,.4*Math.min(1,(1.6-h.t)/.3));
  for(const it of s.items){const c=hx(IT[it.k].c);spr('pl_'+{gr:'grn',sh:'shd',rf:'bolt',ch:'hen'}[it.k],it.x,it.y+14,66,42,0,0xffffff,1)}
  for(const n of s.nades){const u=Math.min(1,n.t/n.T),pu=.5+.5*Math.sin(tt*22);spr('disc',n.x1,n.y1,GR*2,GR*2,0,0xff2a1a,.10+.07*pu);for(let k=0;k<26;k++){const a=k/26*TAU+tt*.8;spr('px',n.x1+Math.cos(a)*GR,n.y1+Math.sin(a)*GR,18,3,a+Math.PI/2,0xff4a3a,.75)}spr('soft',n.x0+(n.x1-n.x0)*u,n.y0+(n.y1-n.y0)*u+10,18,8,0,0x2a1404,.45)}
  for(const p of P)if(!p.dead&&seen(p))if(window.AI){const c=p.i?0xff5a4a:0xc8ff5a;spr('soft',p.x+6,p.y+17,46,18,0,0x060c20,.6);if(!p.i){spr('glow',p.x,p.y+12,112,82,0,0xb8ff6a,.42,1);spr('disc',p.x,p.y+14,50,32,0,0xc8ff5a,.16)}spr('ring',p.x,p.y+14,window.MK?48:56,window.MK?30:36,0,c,p.i?.55:.95,1)}else spr('soft',p.x+1,p.y+16,30,11,0,0x2a1404,.5);
  /* small animals (user 2026-12-30): what lies on the ground, the shadow, and a few grains when one comes out of the ground or slides */
  const CN=s.cr,CA=CN&&CN.a&&on(CN.a.x,CN.a.y,50)?CN.a:null;if(CN){useT(atT);for(const q of CN.g)if(on(q.x,q.y,40))spr(q.k,q.x,q.y,q.w,q.h,q.rot||0,q.c||0xffffff,q.a||1,0,q.c?0:1);
   if(CA){const h=CA.z,a=(CA.al==null?1:CA.al)*CA.v;if(CN.id!=='lava'){spr('soft',CA.x+1+h*.25,CA.y+h*.2,CA.s*(.95-h*.008),CA.s*.3,0,CN.id==='jungle'?0x0a3040:0x2a1404,.5*a);if(CA.x2)spr('soft',CA.x2.x+1,CA.x2.y+1,CA.x2.s*1.1,CA.x2.s*.4,0,0x2a1404,.45*a)}
    const CK=CN.id,gr=CK==='reef'?0xe6c27c:CK==='ice'?0xffffff:CK==='lava'?0xff9a4a:0x9a8cc4;if((CK==='reef'||CK==='rocks'||CK==='ice')&&CA.v<1&&R()<dt*22)add({k:'puff',x:CA.x+rn(-15,15),y:CA.y+rn(-3,2),vx:rn(-26,26),vy:rn(-20,-4),dr:2,s:5,s1:11,d:rn(.3,.55),c:gr,a:.8,lit:1,r:R()*6});if(CA.e===2&&R()<dt*20)add({k:'puff',x:CA.x-CA.fl*rn(12,22),y:CA.y-rn(0,4),vx:-CA.fl*rn(10,50),vy:rn(-24,-6),dr:2,s:4,s1:10,d:rn(.3,.5),c:gr,a:.8,lit:1,r:R()*6})}
   if(CA){const a=CA,c0=C[a.k],al=a.al==null?1:a.al,w=a.s*a.sx*a.fl,h=a.s*a.sy,F=114/128,f=a.v>=1?1:Math.max(.02,F-(1-a.v)*.86),y0=a.y-a.z-(f===1?F*h:f*h);useT(atT);if(a.v>=1)spr(a.k,a.x,y0+h/2,w,h,a.rot,0xffffff,al,0,1);else spr({u:c0.u,v:c0.v,U:c0.U,V:c0.v+(c0.V-c0.v)*f},a.x,y0+f*h/2,w,f*h,0,0xffffff,al,0,1);if(a.x2&&a.x2.s>3)spr('ban',a.x2.x,a.x2.y-a.x2.s*.42,a.x2.s,a.x2.s*.78,a.x2.r,0xc8b088,1,0,1)}}
  if(s.tw){const w=s.tw,h=w.z;spr('soft',w.x+2+h*.3,w.y+1+h*.35,w.r*2.1*w.k,w.r*.8*w.k,0,0x2a1404,.5*w.a*(1-h/120));spr('soft',w.x+w.r*.9+h*.6,w.y+w.r*.55+h*.6,w.r*2.2*w.k,w.r*1.1*w.k,.5,0x2a1404,.22*w.a)}
  if(s.tw){const w=s.tw,d=w.r*2.3*w.k,y=w.y-w.r*w.k-w.z;useT(atT);spr('twA',w.x,y,d,d*w.sq,w.rot,0xffffff,w.a,0,1);spr('twB',w.x,y-.6,d*.98,d*w.sq*.98,w.rot*1.12+1,0xffffff,w.a,0,1)}
  useT(mkT);for(const p of P)if(!p.dead&&seen(p))shadow(p);
  useT(atT);sqDraw(dt);
  /* 4. crates, rocks and monkeys, back to front */
  const ord=objs.filter(q=>on(q.b[0]+q.b[2]/2,q.b[1]+q.b[3]/2,Math.max(q.b[2],q.b[3])/2+20)).slice();for(const p of P)if(!p.dead&&see0(p))ord.push({y:p.y+14,p});for(const it of s.items)ord.push({y:it.y+12,it});for(const h of HN)ord.push({y:h.y,hn:h});ord.sort((a,b)=>a.y-b.y);
  for(const q of ord){if(q.b){useT(oT);const b=q.b;quad(q.c,b[0]-1.5,b[1]-Z-1.5,b[0]+b[2]+1.5,b[1]-Z-1.5,b[0]+b[2]+1.5,b[1]+b[3]+1.5,b[0]-1.5,b[1]+b[3]+1.5,0xffffff,1,0,1)}
   else if(q.hn){const h=q.hn,b=Math.abs(Math.sin(h.t*20)),z=h.t<.3?Math.sin(h.t/.3*Math.PI)*16:b*4;useT(atT);spr('w_hen',h.x,h.y-13-z,34*(Math.cos(h.a)<0?-1:1),34,Math.sin(h.t*20)*.16,0xffffff,Math.min(1,(1.6-h.t)/.3),0,.8)}
   else if(q.p){xf=!q.p.i&&window.DNC&&!window.MK?DNCT(q.p.x,q.p.y+16,50):null;body(q.p,1);xf=null}
   else{useT(atT);const it=q.it,c=hx(IT[it.k].c),y=it.y-6-Math.sin(tt*3+it.b)*3,k={gr:'grn',sh:'shd',rf:'bolt',ch:'hen'}[it.k],pu=1+.05*Math.sin(tt*5+it.b);spr('glow',it.x,y-9,76,92,0,c,.62,1);{const Z=32*(k==='hen'?1.95:1.7)*pu;spr('it_'+k,it.x,y-9,Z,Z,Math.sin(tt*2+it.b)*.1,0xffffff,1)}}}
  /* 5. bushes: leaves sway and part around whoever walks in (never around a hidden rival, that would give the place away) */
  useT(atT);const vis=P.filter(p=>!p.dead&&seen(p));bushes.forEach((L,i)=>{const b=bush[i];if(!on(b[0]+b[2]/2,b[1]+b[3]/2,Math.max(b[2],b[3])))return;for(const q of L){let dx=Math.sin(tt*1.4+q.p)*1.3,dy=Math.cos(tt*1.1+q.p*1.7)*.8;for(const p of vis){const ex=q.x-p.x,ey=q.y-p.y,d=Math.hypot(ex,ey)+.1;if(d<44){const f=(1-d/44)*(7+Math.min(5,Math.hypot(p.vx,p.vy)*.03));dx+=ex/d*f;dy+=ey/d*f}}q.dx=(q.dx||0)+(dx-(q.dx||0))*Math.min(1,dt*9);q.dy=(q.dy||0)+(dy-(q.dy||0))*Math.min(1,dt*9);spr(q.k,q.x+q.dx,q.y+q.dy-(q.k==='bshL'?3:0),q.s,q.s,window.AI?Math.sin(tt*1.2+q.p)*.05:q.p+Math.sin(tt*1.2+q.p)*.05,0xffffff,window.AI?1:.96,0,1)}});
  for(const p of vis)if(o.inBush(p))body(p,.55);
  useT(atT);for(const p of P){const m=M[p.i];if(p.dead&&m.hh>0)continue;if(p.dead&&m.pe<PEE)peDraw(p,m)}
  /* 6. shields, shots and particles */
  useT(atT);for(const p of vis){if(p.sh>0){const f=Math.min(1,p.sh*3),s2=62+2*Math.sin(tt*6);spr('bub',p.x,p.y-5,s2,s2*1.06,tt*.35,0x4aa8ff,.95*f);spr('bub',p.x,p.y-5,s2,s2*1.06,-tt*.2,0x2060ff,.5*f,1);spr('soft',p.x-10,p.y-22,18,10,-.6,0xffffff,.5*f,1)}if(p.rf>0)spr('ring',p.x,p.y+12,56+Math.sin(tt*12)*4,26,0,0xffd23f,.7,1)}
  for(const n of s.nades){const u=Math.min(1,n.t/n.T),x=n.x0+(n.x1-n.x0)*u,y=n.y0+(n.y1-n.y0)*u-Math.sin(u*Math.PI)*70;spr('w_grn',x,y,24,24,tt*11,0xffffff,1);spr('glow',x,y,34,34,0,0xff4a2a,.4+.4*Math.sin(tt*30),1)}
  ty0-=SZH*ts;for(const q of s.shots){const a=Math.atan2(q.vy,q.vx),ca=Math.cos(a),sa=Math.sin(a);if(q.sx==null){q.sx=q.x;q.sy=q.y}const run=Math.hypot(q.x-q.sx,q.y-q.sy);
   if(GUN&&q.k==='egg'){gunShot(q,a,ca,sa,run);continue}
   if(q.k==='egg'){spr('soft',q.x+4,q.y+13+SZH,13,6,0,0x2a1404,.35);spr('streak',q.x-ca*9,q.y-sa*9,Math.min(run+4,24),7,a,0xffffff,.4);spr('egg',q.x,q.y,14,10.8,run*.07+q.sx,0xffffff,1,0,.4);continue}
   if(!window.FXOFF)spr('soft',q.x+5,q.y+12+SZH,q.k==='rpg'?40:22,q.k==='rpg'?15:8,a,0x060c20,.45);if(GUN){gunShot(q,a,ca,sa,run);continue}if(q.k==='rpg'){spr('glow',q.x-ca*16,q.y-sa*16,50,50,0,0xff8a2a,.9,1);spr('rkt',q.x,q.y,34,17,a,0xffffff,1);continue}
   const sn=q.k==='snp',L=Math.min(run+6,sn?190:q.k==='shot'?34:62),w=sn?9:9;spr('streak',q.x-ca*L/2,q.y-sa*L/2,L,w,a,sn?0xa8dcff:0xffa52a,.95,1);spr('streak',q.x-ca*L*.3,q.y-sa*L*.3,L*.6,w*.45,a,0xffffff,.9,1);spr('glow',q.x,q.y,30,30,0,sn?0x9ad0ff:0xffb83a,.75,1);spr('bul',q.x,q.y,window.AI?22:sn?17:15,window.AI?12.8:sn?6:8.4,a,sn?0xe8f6ff:0xffffff,1)}
  ty0+=SZH*ts;parts();clips();for(const p of P){const m=M[p.i];if(p.dead&&m.hh>0)hhDraw(p,m)}
  /* 7. names, ammo, hearts of the match */
  for(const p of P){if(p.dead&&(M[p.i].pe<PEE||M[p.i].hh>0))continue;if(p.dead){label(String(Math.ceil(p.dead)),p.x,p.y-20,16,'#fff',4,0,1,.85);continue}if(!seen(p))continue;
   const y=p.y-(window.MK?TRY.top(p.i):window.AI?86:PR+30),sw2=SUN&&p.w&&s.pick<=0,tw=text(`${p.nm} · ${p.k}`,12,'#fff',3).w;label(`${p.nm} · ${p.k}`,p.x-(sw2?11:0),y,12,'#fff',3);
   if(sw2){const q=WSV[p.w];spr('w_'+p.w,p.x-11+tw/2+q.w*.15,y,(q.w+4)*.3,((q.h||24)+4)*.3,0,0xffffff,1)}
   if(p.w&&s.pick<=0){const w=WP[p.w],by=p.y+PR+8;if(p.rl>0){spr('px',p.x,by,34,7,0,0x1a0c04,.6);const f=1-p.rl/w.rl;spr('px',p.x-16+16*f,by,32*f,5,0,0xffd23f,1)}else for(let k=0;k<w.mag;k++){const bx=p.x-w.mag*3.5+k*7+2.5;spr('px',bx,by,6.4,7.4,0,0x1a0c04,.6);if(k<p.am)spr('px',bx,by,5,6,0,0xffd23f,1)}}
   if(!p.i)spr('tri',p.x,p.y-(window.MK?TRY.top(p.i)+13:window.AI?99:PR+43),12,7.5,0,0xffffff,1)}
  for(const f of FT){const k=f.t/.95;label(f.s,f.x,f.y-k*34,22,f.c,5,0,k<.15?.6+k*3:1.05,k<.7?1:(1-k)/.3)}
  if(s.aim){ty0-=SZH*ts;const a=s.aim,c=a.rpg?0xff5a28:0xffffff,m=a.L.length>1,r=a.rpg?14:m?5:8;for(const q of a.L){dash(q[0],q[1],q[2],q[3],10,8,-tt*40,m?4:6,0x2a1404,a.al*.45);dash(q[0],q[1],q[2],q[3],10,8,-tt*40,m?2:3,c,a.al);spr('disc',q[2],q[3],r,r,0,c,a.al)}ty0+=SZH*ts}
  if(!s.touch&&s.mouse.used&&!me.dead){const q=s.mouse;spr('thin',q.x,q.y,20,20,0,0xffffff,1);for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]])line(q.x+dx*5,q.y+dy*5,q.x+dx*14,q.y+dy*14,2,0xffffff,1)}
  /* 8. on-screen things */
  const J=s.J;if(s.gb){const j=J.g,gx=s.gb[0]+(j?j.dx*20:0),gy=s.gb[1]+(j?j.dy*20:0);if(j){const tx=me.x+j.dx*GRR,ty=me.y+j.dy*GRR;dash(me.x,me.y,tx,ty,8,6,0,3,0xff3b3b,.8);for(let k=0;k<30;k++){const a=k/30*TAU;spr('px',tx+Math.cos(a)*GR,ty+Math.sin(a)*GR,16,3,a+Math.PI/2,0xff3b3b,.8)}}ui();spr('disc',gx,gy,58,58,0,0x3bd16f,.85);spr('w_grn',gx,gy,45,45,0,0xffffff,1)}
  ui();label(`🔥 רצף הריגות: ${s.streak}`,s.AW/2,18,15,s.streak?'#ffb02e':'#fff',4,1);
  if(SUN){const L=[];if(me.sh>0)L.push(['shd',String(Math.ceil(me.sh))]);if(me.rf>0)L.push(['bolt',String(Math.ceil(me.rf))]);if(me.gr)L.push(['grn','×'+me.gr]);if(me.w==='egg')L.push(['hen',String(Math.ceil(me.egT))]);let cx=s.AW/2-(L.length-1)*24;for(const [k,t] of L){spr('w_'+k,cx-9,38,22,22,0,0xffffff,1);label(t,cx+11,38,15,'#fff',4);cx+=48}}
  /* no small map in the new look (user 2026-12-29) */if(!window.MK){const mw=Math.min(96,s.AW*.12),k=mw/W,mh=H*k,mx=s.AW/2-mw/2,my=s.AH-mh-8;if(!miT){const c=cvs(W/3,H/3),x=c.getContext('2d');x.scale(1/3,1/3);x.fillStyle=window.AI?'#5b4b8e':'#c99a5a';x.fillRect(0,0,W,H);for(const b of B){x.fillStyle=b[4]==='w'?'#2f86ff':b[4]==='g'?(window.AI?'#8fe04a':'#2f8a3a'):window.AI?(b[4]==='c'?'#ffc53a':'#ff9a72'):'#6b5a4a';x.fillRect(b[0],b[1],b[2],b[3])}miT=tex(c)}
   spr('px',s.AW/2,my+mh/2,mw+6,mh+6,0,0x24140a,.65);useT(miT);spr(FULL,s.AW/2,my+mh/2,mw,mh,0,0xffffff,.7);useT(atT);
   const x0=mx+Math.max(0,vx0)*k,y0=my+Math.max(0,vy0)*k,x1=mx+Math.min(W,vx0+VW)*k,y1=my+Math.min(H,vy0+VH)*k;for(const l of[[x0,y0,x1,y0],[x1,y0,x1,y1],[x1,y1,x0,y1],[x0,y1,x0,y0]])line(...l,1,0xffffff,.55);
   for(const p of P)if(!p.dead&&seen(p))spr('disc',mx+p.x*k,my+p.y*k,p.i?5.4:7,p.i?5.4:7,0,p.i?0xff4d4d:0xffffff,.9)}
  if(s.touch)for(const [n,bx] of[['m',80],['a',s.AW-80]]){const j=J[n],ox=j?j.ox:bx,oy=j?j.oy:s.AH-80;spr('disc',ox,oy,100,100,0,0xffffff,j?.3:.15);spr('thin',ox,oy,104,104,0,0xffffff,j?.6:.3);spr('disc',ox+(j?j.dx*50:0),oy+(j?j.dy*50:0),44,44,0,n==='a'?0xff5d5d:0xffffff,j?.88:.42)}
  if(s.msg)label(s.msg,s.AW/2,s.AH*.2+14,22,'#fff',5,1);

  /* ---------- send to the graphics card ---------- */
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,F,0,nq*24);
  const eW=s.AW+E.l+E.r,eH=s.AH+E.t+E.b,sxy=[2/eW,-2/eH,-1+2*E.l/eW,1-2*E.t/eH];let pr=null,calls=0;gl.activeTexture(gl.TEXTURE0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,lmF);gl.viewport(0,0,lw,lh);const am=window.MAPR&&MAPR.T&&MAPR.T.am||(SUN?[.525,.485,.435]:[.475,.465,.455]);gl.clearColor(am[0],am[1],am[2],1);gl.clear(gl.COLOR_BUFFER_BIT);
  let scr=false,shotTo=null;const toScreen=()=>{scr=true;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cw,ch);if(shotTo)shotTo();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,lmT);gl.activeTexture(gl.TEXTURE0)};
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atT);gl.activeTexture(gl.TEXTURE0);
  const all=()=>{for(const b of bat){if(shotTo&&b.kind===1)continue;if(b.kind!==1&&!scr)toScreen();if(!b.n)continue;const want=b.kind===2?(!window.NOSAVE&&!WV.length?(SUN?sprog:pprog):gprog):b.kind===3?wprog:prog;
   if(pr!==want){pr=want;gl.useProgram(pr.p);gl.uniform4fv(pr.u.uV,sxy);if(pr.u.uT)gl.uniform1i(pr.u.uT,0);if(pr.u.uM)gl.uniform1i(pr.u.uM,1);
    if(b.kind===2&&want===gprog){const w=new Float32Array(12);WV.forEach((q,i)=>{const k=q.t/q.d;w.set([q.x*s.S+s.OX+shx+E.l,q.y*s.S+s.OY+shy+E.t,q.r*2.6*(1-(1-k)*(1-k))*s.S,(1-k)*9],i*4)});gl.uniform4fv(pr.u.uW,w);gl.uniform2f(pr.u.uQ,eW,eH);gl.uniform2f(pr.u.uH,SUN?.42:0,tt)}
    if(b.kind===2&&want===sprog){gl.uniform2f(pr.u.uQ,eW,eH);gl.uniform2f(pr.u.uH,.42,tt)}
    if(b.kind===3)gl.uniform1f(pr.u.uTm,tt)}
   if(b.kind===2){gl.disable(gl.BLEND);if(pr!==pprog)gl.uniform2f(pr.u.uH2_,b.ex.h[0],b.ex.h[1])}else gl.enable(gl.BLEND);if(b.kind===3)gl.uniform4f(pr.u.uR,b.ex.r[0],b.ex.r[1],b.ex.r[2],b.ex.r[3]);
   gl.bindTexture(gl.TEXTURE_2D,b.t);gl.drawElements(gl.TRIANGLES,b.n*6,gl.UNSIGNED_SHORT,b.s*12);calls++}};all();if(api.shot){const q=api.shot;api.shot=null;GSNAP(gl,q,s.AW,s.AH,E)}
  if(fno%120===0)for(const [k,t] of TX)if(fno-t.f>300){gl.deleteTexture(t.t);TX.delete(k)}
  api.stat={n:api.stat.n+1,ms:api.stat.ms+performance.now()-now,quads:nq,calls}};

 g.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead){stop('lost');window.picsLost&&picsLost()}});
 g.addEventListener('webglcontextrestored',()=>{if(dead)return;try{window.picsLost&&picsLost();init();lt=0;api.ok=true;api.why='';g.style.display='';cv.style.opacity='0'}catch(e){stop('error')}});
 let dead=false;api.free=()=>{if(dead)return;dead=true;api.ok=false;kill();const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();g.width=g.height=1;setTimeout(()=>{try{if(!cv.isConnected)cv.width=cv.height=0}catch(e){}},1500);window.picsEnd&&picsEnd()};
 try{init()}catch(e){console.error(e);return null}
 A.insertBefore(g,cv);cv.style.opacity='0';api.fx=fx;api.canvas=g;api.gl=gl;
 api.draw=s=>{try{draw(s)}catch(e){console.error(e);stop('error')}};if(window.SHT)SHT(api);return api}
window.SHGL={make,on:true};
})();
