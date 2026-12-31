/* small sculpting kit: soft shapes as distance fields, turned into meshes (surface nets) with exact normals */
export const V=(a,b,c)=>[a,b,c],L=Math.hypot,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const sph=(c,r)=>(x,y,z)=>L(x-c[0],y-c[1],z-c[2])-r;
export const ell=(c,r)=>(x,y,z)=>{x-=c[0];y-=c[1];z-=c[2];const k=L(x/r[0],y/r[1],z/r[2]),q=L(x/r[0]/r[0],y/r[1]/r[1],z/r[2]/r[2]);return q<1e-6?-Math.min(...r):k*(k-1)/q};
export const cap=(a,b,ra,rb=ra)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],n=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]||1e-9;return(x,y,z)=>{const X=x-a[0],Y=y-a[1],Z=z-a[2],h=cl((X*d[0]+Y*d[1]+Z*d[2])/n);return L(X-d[0]*h,Y-d[1]*h,Z-d[2]*h)-(ra+(rb-ra)*h)}};
export const box=(c,h,r=.05)=>(x,y,z)=>{const X=Math.abs(x-c[0])-h[0]+r,Y=Math.abs(y-c[1])-h[1]+r,Z=Math.abs(z-c[2])-h[2]+r;return L(Math.max(X,0),Math.max(Y,0),Math.max(Z,0))+Math.min(Math.max(X,Y,Z),0)-r};
export const tor=(c,R,r,sx=1,sz=1)=>(x,y,z)=>{const q=L((x-c[0])/sx,(z-c[2])/sz)-R;return L(q,y-c[1])-r};
export const smin=(a,b,k)=>{if(k<1e-6)return Math.min(a,b);const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
export const U=(k,...f)=>(x,y,z)=>{let d=f[0](x,y,z);for(let i=1;i<f.length;i++)d=smin(d,f[i](x,y,z),k);return d};
export const SUB=(k,a,b)=>(x,y,z)=>-smin(-a(x,y,z),b(x,y,z),k);
export const INT=(k,a,b)=>(x,y,z)=>-smin(-a(x,y,z),-b(x,y,z),k);
export const OFF=(f,o)=>(x,y,z)=>f(x,y,z)-o;
export const SHELL=(f,o,t)=>(x,y,z)=>Math.abs(f(x,y,z)-o)-t;
export const MIR=f=>(x,y,z)=>f(Math.abs(x),y,z);
export const TR=(f,t,r=[0,0,0],s=1)=>{const[a,b,c]=r,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);return(x,y,z)=>{x-=t[0];y-=t[1];z-=t[2];let u=x*cc+y*sc,v=-x*sc+y*cc;x=u;y=v;u=x*cb-z*sb;v=x*sb+z*cb;x=u;z=v;u=y*ca+z*sa;v=-y*sa+z*ca;return f(x/s,u/s,v/s)*s}};
export const chain=(p,r)=>{const c=[];for(let i=1;i<p.length;i++)c.push(cap(p[i-1],p[i],r(( i-1)/(p.length-1)),r(i/(p.length-1))));return(x,y,z)=>{let d=9;for(const f of c)d=Math.min(d,f(x,y,z));return d}};
/* mesh */
export{mesh2 as mesh}from"./mesh2.js";/* the older one, kept to compare */export const mesh1=(f,B,h)=>{const[x0,y0,z0,x1,y1,z1]=B,nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1,g=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)g[I(i,j,k)]=f(x0+i*h,y0+j*h,z0+k*h);
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],N=[],T=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],e=h*.35;
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[];let m=0;for(let c=0;c<8;c++){v[c]=g[I(i+(c&1),j+(c>>1&1),k+(c>>2))];if(v[c]<0)m|=1<<c}if(!m||m===255)continue;let n=0,X=0,Y=0,Z=0;for(const[a,b]of E){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);X+=(a&1)+((b&1)-(a&1))*t;Y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;Z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
  let px=x0+(i+X/n)*h,py=y0+(j+Y/n)*h,pz=z0+(k+Z/n)*h,G;for(let q=0;q<3;q++){G=[f(px+e,py,pz)-f(px-e,py,pz),f(px,py+e,pz)-f(px,py-e,pz),f(px,py,pz+e)-f(px,py,pz-e)];const l=L(...G)||1;G=G.map(a=>a/l);if(q<2){const d=cl(f(px,py,pz),-h*.6,h*.6);px-=G[0]*d;py-=G[1]*d;pz-=G[2]*d}}
  id[I(i,j,k)]=P.length/3;P.push(px,py,pz);N.push(...G)}
 const Q=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?T.push(a,b,c,a,c,d):T.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=g[I(i,j,k)]<0;if(s!==(g[I(i+1,j,k)]<0))Q(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],s);if(s!==(g[I(i,j+1,k)]<0))Q(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],s);if(s!==(g[I(i,j,k+1)]<0))Q(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],s)}
 return{P:new Float32Array(P),N:new Float32Array(N),T:new Uint32Array(T)}};
