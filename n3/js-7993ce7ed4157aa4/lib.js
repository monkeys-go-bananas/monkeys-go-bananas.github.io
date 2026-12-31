/* shared bricks for items. Owner: the graphics thread; ask for a new brick instead of changing this file */
import{put}from'./monkey.js';import{ell,INT,TR,tor}from'./sdf.js';import{banF}from'./guns.js';
export const gold='#ffb81c';
/* a small banana badge on node p, size s, mesh step z */
export const ban=(p,k,s,z)=>put(p,k,TR(banF([0,0,0],.62,Math.PI*1.14,Math.PI*1.86,.19),[0,.2*s,0],[0,1.5708,0],s),[-.8*s,-.6*s,-.25*s,.8*s,.35*s,.25*s],z,'#ffd02e',{g:.3,o:.010});
/* a dome that covers the skull: r=[wide,tall,deep], y0 = where it is cut below */
export const dome=(r,y0)=>INT(.04,ell([0,.10,0],r),(x,y,z)=>y0-y);
/* a turned shape round y (hat, bell, cup): P = [[radius,height],...] from bottom to top, filled */
export const lathe=(P,k=.9)=>(x,y,z)=>{const r=Math.hypot(x,z);let d=9,s=1;const n=P.length,Q=[[0,P[0][1]],...P,[0,P[n-1][1]]];for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],b=Q[j],ex=b[0]-a[0],ey=b[1]-a[1],wx=r-a[0],wy=y-a[1],t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey||1e-9)));d=Math.min(d,Math.hypot(wx-ex*t,wy-ey*t));const c1=y>=a[1],c2=y<b[1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s}return s*d*k};
/* a ring round y at height h: R = radius, r = thickness, sx/sz = stretch */
export const ring=(h,R,r,sx=1,sz=1)=>tor([0,h,0],R,r,sx,sz);
