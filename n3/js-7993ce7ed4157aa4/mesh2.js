/* the same surface nets as mesh() in sdf.js, but only where the skin passes: the box is cut into blocks of 4 cells, a block whose middle is far from the skin is skipped, and from every block that has skin the work spreads to its neighbours, so nothing that hangs together is lost.
   The place and the normal of a point take 9 looks at the shape instead of 20 */
const L=Math.hypot,EDGE=.16;
export const mesh2=(f,B,h)=>{const[x0,y0,z0,x1,y1,z1]=B,nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1,g=new Float32Array(nx*ny*nz).fill(NaN),sx=nx,sz=nx*ny,N=4,edge=!globalThis.NOEDGE;
 const bx=Math.ceil((nx-1)/N),by=Math.ceil((ny-1)/N),bz=Math.ceil((nz-1)/N),st=new Uint8Array(bx*by*bz),R=N/2*h*1.7321*1.35,Q=[];
 for(let c=0;c<bz;c++)for(let b=0;b<by;b++)for(let a=0;a<bx;a++)if(Math.abs(f(x0+(a*N+2)*h,y0+(b*N+2)*h,z0+(c*N+2)*h))<=R){const q=a+bx*(b+by*c);st[q]=1;Q.push(q)}
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],W=[],T=[],F=[],v=new Float64Array(8),e=h*.35,
 mixed=(i0,i1,j0,j1,k0,k1)=>{const s=g[i0+sx*j0+sz*k0]<0;for(let k=k0;k<=k1;k++)for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if((g[i+sx*j+sz*k]<0)!==s)return true;return false};
 for(let n=0;n<Q.length;n++){const q=Q[n],a=q%bx,b=(q/bx|0)%by,c=q/(bx*by)|0,i0=a*N,j0=b*N,k0=c*N,i1=Math.min(nx-1,i0+N),j1=Math.min(ny-1,j0+N),k1=Math.min(nz-1,k0+N);let neg=0,all=0;
  for(let k=k0;k<=k1;k++)for(let j=j0;j<=j1;j++){let o=i0+sx*j+sz*k;for(let i=i0;i<=i1;i++,o++){let u=g[o];if(u!==u)u=g[o]=f(x0+i*h,y0+j*h,z0+k*h);all++;if(u<0)neg++}}
  if(!neg||neg===all)continue;F.push(i0,i1,j0,j1,k0,k1);
  const go=(d,o)=>{if(!st[o]&&d){st[o]=1;Q.push(o)}};if(a>0&&!st[q-1])go(mixed(i0,i0,j0,j1,k0,k1),q-1);if(a<bx-1&&!st[q+1])go(mixed(i1,i1,j0,j1,k0,k1),q+1);if(b>0&&!st[q-bx])go(mixed(i0,i1,j0,j0,k0,k1),q-bx);if(b<by-1&&!st[q+bx])go(mixed(i0,i1,j1,j1,k0,k1),q+bx);if(c>0&&!st[q-bx*by])go(mixed(i0,i1,j0,j1,k0,k0),q-bx*by);if(c<bz-1&&!st[q+bx*by])go(mixed(i0,i1,j0,j1,k1,k1),q+bx*by)}
 for(let n=0;n<F.length;n+=6)for(let k=F[n+4];k<F[n+5];k++)for(let j=F[n+2];j<F[n+3];j++)for(let i=F[n];i<F[n+1];i++){const o=i+sx*j+sz*k;let m=0;v[0]=g[o];v[1]=g[o+1];v[2]=g[o+sx];v[3]=g[o+sx+1];v[4]=g[o+sz];v[5]=g[o+sz+1];v[6]=g[o+sz+sx];v[7]=g[o+sz+sx+1];for(let c=0;c<8;c++)if(v[c]<0)m|=1<<c;if(!m||m===255)continue;
  let c=0,X=0,Y=0,Z=0;for(let a=0;a<8;a++)for(let q=1;q<8;q<<=1){if(a&q)continue;const b=a|q;if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);X+=(a&1)+(q===1?t:0);Y+=(a>>1&1)+(q===2?t:0);Z+=(a>>2)+(q===4?t:0);c++}
  let px=x0+(i+X/c)*h,py=y0+(j+Y/c)*h,pz=z0+(k+Z/c)*h,gx=v[1]-v[0]+v[3]-v[2]+v[5]-v[4]+v[7]-v[6],gy=v[2]-v[0]+v[3]-v[1]+v[6]-v[4]+v[7]-v[5],gz=v[4]-v[0]+v[5]-v[1]+v[6]-v[2]+v[7]-v[3];
  for(let r=0;r<2;r++){const l=L(gx,gy,gz)||1;if(r===0){let d=f(px,py,pz);const M=h*.6;d=d<-M?-M:d>M?M:d;px-=gx/l*d;py-=gy/l*d;pz-=gz/l*d;
    /* four looks round the point: the slope, and their mean is the distance that is left */const a=f(px+e,py-e,pz-e),b=f(px-e,py-e,pz+e),q=f(px-e,py+e,pz-e),w=f(px+e,py+e,pz+e);gx=a-b-q+w;gy=-a-b+q+w;gz=-a+b-q+w}
   else{let d=f(px,py,pz);const M=h*.6;d=d<-M?-M:d>M?M:d;px-=gx/l*d;py-=gy/l*d;pz-=gz/l*d;const E=e*.58,a=f(px+E,py-E,pz-E),b=f(px-E,py-E,pz+E),q=f(px-E,py+E,pz-E),w=f(px+E,py+E,pz+E);gx=a-b-q+w;gy=-a-b+q+w;gz=-a+b-q+w}}
  const l=L(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;
  /* a sharp edge passes here (some of the crossings lie far from the plane of the point): the point goes where the planes of all the crossings meet, so the edge stays one straight line at low detail. Thrown to one side or the other it became a saw */
  if(edge){let far=0;for(let a=0;a<8;a++)for(let q=1;q<8;q<<=1){if(a&q)continue;const b=a|q;if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]),D=Math.abs((x0+(i+(a&1)+(q===1?t:0))*h-px)*gx+(y0+(j+(a>>1&1)+(q===2?t:0))*h-py)*gy+(z0+(k+(a>>2)+(q===4?t:0))*h-pz)*gz);if(D>far)far=D}
   if(far>h*EDGE){const mx=x0+(i+X/c)*h,my=y0+(j+Y/c)*h,mz=z0+(k+Z/c)*h,E=h*.06,w=.04;let a0=w,a1=0,a2=0,a3=w,a4=0,a5=w,r0=0,r1=0,r2=0,s0=0,s1=0,s2=0;
    for(let a=0;a<8;a++)for(let q=1;q<8;q<<=1){if(a&q)continue;const b=a|q;if((v[a]<0)===(v[b]<0))continue;let lo=0,hi=1,fl=v[a],fh=v[b],t=fl/(fl-fh);const bx=x0+(i+(a&1))*h,by=y0+(j+(a>>1&1))*h,bz=z0+(k+(a>>2))*h,dx=q===1?h:0,dy=q===2?h:0,dz=q===4?h:0;
     for(let r=0;r<2;r++){const u=f(bx+dx*t,by+dy*t,bz+dz*t);if((u<0)===(fl<0)){lo=t;fl=u}else{hi=t;fh=u}t=lo+(hi-lo)*(fl===fh?.5:fl/(fl-fh))}
     const qx=bx+dx*t,qy=by+dy*t,qz=bz+dz*t,A=f(qx+E,qy-E,qz-E),B=f(qx-E,qy-E,qz+E),C=f(qx-E,qy+E,qz-E),G=f(qx+E,qy+E,qz+E);let nx=A-B-C+G,ny=-A-B+C+G,nz=-A+B-C+G;const m=L(nx,ny,nz)||1;nx/=m;ny/=m;nz/=m;const d=nx*(qx-mx)+ny*(qy-my)+nz*(qz-mz);
     a0+=nx*nx;a1+=nx*ny;a2+=nx*nz;a3+=ny*ny;a4+=ny*nz;a5+=nz*nz;r0+=nx*d;r1+=ny*d;r2+=nz*d;s0+=nx;s1+=ny;s2+=nz}
    const c0=a3*a5-a4*a4,c1=a2*a4-a1*a5,c2=a1*a4-a2*a3,de=a0*c0+a1*c1+a2*c2;if(de>1e-9){const M=h*.75,K=u=>u<-M?-M:u>M?M:u;px=mx+K((c0*r0+c1*r1+c2*r2)/de);py=my+K((c1*r0+(a0*a5-a2*a2)*r1+(a1*a2-a0*a4)*r2)/de);pz=mz+K((c2*r0+(a1*a2-a0*a4)*r1+(a0*a3-a1*a1)*r2)/de);const m=L(s0,s1,s2);if(m>.3){gx=s0/m;gy=s1/m;gz=s2/m}}}}
  id[o]=P.length/3;P.push(px,py,pz);W.push(gx,gy,gz)}
 const A=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?T.push(a,b,c,a,c,d):T.push(a,c,b,a,d,c)};
 for(let n=0;n<F.length;n+=6)for(let k=Math.max(1,F[n+4]);k<F[n+5];k++)for(let j=Math.max(1,F[n+2]);j<F[n+3];j++)for(let i=Math.max(1,F[n]);i<F[n+1];i++){const o=i+sx*j+sz*k,s=g[o]<0;if(s!==(g[o+1]<0))A(id[o-sx-sz],id[o-sz],id[o],id[o-sx],s);if(s!==(g[o+sx]<0))A(id[o-1-sz],id[o-1],id[o],id[o-sz],s);if(s!==(g[o+sz]<0))A(id[o-1-sx],id[o-sx],id[o],id[o-1],s)}
 return{P:new Float32Array(P),N:new Float32Array(W),T:new Uint32Array(T)}};
