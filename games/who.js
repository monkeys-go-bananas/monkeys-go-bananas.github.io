/* WHO (Shelly, 2026-12-26): which monkey is mine, and who runs away in tag. The same marks in every game that uses them:
   mine = white outline + bouncing arrow in my colour, seen only on my own screen; at the start the arrow is bigger and rings close in on my monkey.
   the runner in tag = gold outline + a round gold badge with a running figure, seen by everyone.
   Everything is a picture made once and kept. Q = the graphics-card renderer (games/gfx.js) or null for the 2D canvas x. */
(()=>{
const PAD=15,R=1.5,OL=new WeakMap(),PIC={},INK='#1a1030',MODES={me:[[9.5,INK],[7.4,'#ffffff']],run:[[10.5,INK],[8.4,'#ffc814']],both:[[14.5,INK],[12.6,'#ffc814'],[6.4,'#ffffff']]};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
/* the outline of any picture of w x h units with PAD units around it */
const outline=(im,w,h,mode='me')=>{let m=OL.get(im);if(!m)OL.set(im,m={});if(m[mode])return m[mode];const W=(w+PAD*2)*R,H=(h+PAD*2)*R,c=cvs(W,H),x=c.getContext('2d'),s=cvs(W,H),b=s.getContext('2d');
 for(const[r,col]of MODES[mode]){b.globalCompositeOperation='source-over';b.clearRect(0,0,s.width,s.height);b.drawImage(im,PAD*R,PAD*R,w*R,h*R);b.globalCompositeOperation='source-in';b.fillStyle=col;b.fillRect(0,0,s.width,s.height);const n=r>8?20:14;for(let i=0;i<n;i++){const a=i/n*6.2832;x.drawImage(s,Math.cos(a)*r*R,Math.sin(a)*r*R)}}
 return m[mode]=c};
/* behind the monkey, with the same place, size and turn as the monkey itself (feet at X,Y) */
const put=(Q,x,im,X,Y,kx,ky,r=0,a=1,mode='me')=>{if(!im||Q&&Q.shot&&Q.shot.fin)return;const w=im.W||104,h=im.W?im.H:162,o=outline(im,w,h,mode),w2=w+PAD*2,h2=h+PAD*2;
 if(Q)Q.put(Q.pic(o,w2,h2,w2/2,h+PAD,Math.min(R,Math.max(.4,Math.max(Math.abs(kx),Math.abs(ky))*Q.D*1.1)),q=>q.drawImage(o,-w2/2,-h-PAD,w2,h2)),X,Y,kx,ky,r,a,0);
 else{x.save();x.globalAlpha*=a;x.translate(X,Y);if(r)x.rotate(r);x.scale(kx,ky);x.drawImage(o,-w2/2,-h-PAD,w2,h2);x.restore()}};
addEventListener('picslost',()=>{for(const k in PIC)delete PIC[k]});
const stamp=(Q,x,key,fn,X,Y,s)=>{if(Q&&Q.shot&&Q.shot.fin)return;const c=PIC[key]||(PIC[key]=(()=>{const c=cvs(144,144),b=c.getContext('2d');b.scale(3,3);b.translate(24,24);b.lineJoin=b.lineCap='round';fn(b);return c})());
 if(Q)Q.put(Q.pic(c,48,48,24,24,2,q=>q.drawImage(c,-24,-24,48,48)),X,Y,s,s,0,1,0);else x.drawImage(c,X-24*s,Y-24*s,48*s,48*s)};
const shape=b=>{b.beginPath();b.moveTo(0,13);b.lineTo(-15,-3);b.lineTo(-6.5,-3);b.lineTo(-6.5,-13);b.lineTo(6.5,-13);b.lineTo(6.5,-3);b.lineTo(15,-3);b.closePath()};
/* the arrow: its tip bounces just above X,Y. s = size of one unit, big 0..1 = the highlight at the start, T seconds, cy = the middle of the monkey (for the rings) */
const arrow=(Q,x,col,X,Y,s,T,big=0,cy=null)=>{if(Q&&Q.shot&&Q.shot.fin)return;
 if(big>0&&cy!=null)for(let k=0;k<2;k++){const u=(T*.9+k/2)%1,d=(150-u*84)*s,a=Math.min(1,u*2.5)*(1-u*u*u)*big;if(Q)Q.spr('thin',X,cy,d,d,0,0xffffff,a,0);else{x.save();x.globalAlpha*=a;x.strokeStyle='#fff';x.lineWidth=3*s;x.beginPath();x.arc(X,cy,d/2,0,7);x.stroke();x.restore()}}
 const z=s*(.92+.55*big);stamp(Q,x,'a'+col,b=>{shape(b);b.strokeStyle=INK;b.lineWidth=9;b.stroke();b.strokeStyle='#fff';b.lineWidth=5.6;b.stroke();b.fillStyle=col;b.fill()},X,Y-(15*z+(3+Math.sin(T*6)*3)*s),z)};
const man=b=>{b.strokeStyle=b.fillStyle=INK;b.lineWidth=3.6;b.beginPath();b.arc(3.6,-8,3.3,0,7);b.fill();b.beginPath();b.moveTo(1.6,-3.4);b.lineTo(-1.2,3);b.lineTo(4,6);b.lineTo(2.6,11);b.moveTo(-1.2,3);b.lineTo(-4.4,7.4);b.lineTo(-9.6,7);b.moveTo(1.4,-2.8);b.lineTo(-5,-3.4);b.lineTo(-7.6,.6);b.moveTo(1.6,-2.8);b.lineTo(5.6,.8);b.lineTo(9.4,-1.4);b.stroke()};
/* the runner's badge, its point at X,Y; tip=0 = the round part alone, centred */
const badge=(Q,x,X,Y,s,tip=1)=>stamp(Q,x,'r'+tip,b=>{b.beginPath();if(tip){b.moveTo(0,22);b.lineTo(-8,12);b.arc(0,-2,16,2.2,.94);b.closePath()}else b.arc(0,0,16,0,7);b.strokeStyle=INK;b.lineWidth=7;b.stroke();b.strokeStyle='#fff';b.lineWidth=3.6;b.stroke();const g=b.createLinearGradient(0,-18,0,16);g.addColorStop(0,'#ffe98a');g.addColorStop(1,'#ffb400');b.fillStyle=g;b.fill();if(tip)b.translate(0,-2.4);man(b)},X,Y-(tip?22*s:0),s);
window.WHO={put,arrow,badge,outline,RIVAL:.78,ease:t=>Math.max(0,Math.min(1,1-t/1.2))};
})();
