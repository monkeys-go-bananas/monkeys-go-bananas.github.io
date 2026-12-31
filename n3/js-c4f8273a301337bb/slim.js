/* fewer triangles, the same look: a point of a mesh is drawn into a neighbour where the skin is nearly flat there (its normal and shade agree, and the skin moves by less than eps). Bends, edges and fine relief keep all their points.
   The painted details don't depend on it, they are drawn from the place on the shape */
export const slim=(P,N,A,T,h,eps=h*.09,turn=.975,da=.05,far=7)=>{const n=P.length/3,nt=T.length/3,adj=new Array(n),dead=new Uint8Array(nt),gone=new Uint8Array(n),err=new Float32Array(n),I=new Uint32Array(T);
 for(let i=0;i<n;i++)adj[i]=[];for(let t=0;t<nt;t++)for(let c=0;c<3;c++)adj[I[t*3+c]].push(t);
 const lk=new Uint8Array(n),mark=new Int32Array(n).fill(-1),M2=(far*h)**2;let left=nt;
 for(let pass=0;pass<9;pass++){lk.fill(0);let did=0;const lim=Math.min(M2,(1.8*h*1.45**pass)**2);
  for(let v=0;v<n;v++){if(gone[v]||lk[v])continue;const tv=adj[v];if(tv.length<3||tv.length>14)continue;const vx=P[v*3],vy=P[v*3+1],vz=P[v*3+2],nx=N[v*3],ny=N[v*3+1],nz=N[v*3+2];let nb=[],cnt=0,open=0;
   for(const t of tv)for(let c=0;c<3;c++){const u=I[t*3+c];if(u===v)continue;if(mark[u]!==v){mark[u]=v;nb.push(u)}}if(nb.length!==tv.length)continue;/* an open rim, or two skins that touch */
   let best=-1,bc=1e9,be=0;for(const u of nb){const dx=P[u*3]-vx,dy=P[u*3+1]-vy,dz=P[u*3+2]-vz,l=dx*dx+dy*dy+dz*dz;if(l>lim)continue;const nd=nx*N[u*3]+ny*N[u*3+1]+nz*N[u*3+2];if(nd<turn||Math.abs(A[u]-A[v])>da||adj[u].length+tv.length>18)continue;
    let ok=1,e=1e9,sh=0;for(const t of tv){let a=I[t*3],b=I[t*3+1],c=I[t*3+2];if(a===u||b===u||c===u){sh++;continue}if(b===v){const q=a;a=b;b=c;c=q}else if(c===v){const q=c;c=b;b=a;a=q}/* a is v now */
     const bx=P[b*3]-P[u*3],by=P[b*3+1]-P[u*3+1],bz=P[b*3+2]-P[u*3+2],cx=P[c*3]-P[u*3],cy=P[c*3+1]-P[u*3+1],cz=P[c*3+2]-P[u*3+2];let X=by*cz-bz*cy,Y=bz*cx-bx*cz,Z=bx*cy-by*cx;const L=Math.sqrt(X*X+Y*Y+Z*Z),m=Math.max(bx*bx+by*by+bz*bz,cx*cx+cy*cy+cz*cz,(bx-cx)**2+(by-cy)**2+(bz-cz)**2);if(L<m*.12){ok=0;break}X/=L;Y/=L;Z/=L;
     if(X*N[b*3]+Y*N[b*3+1]+Z*N[b*3+2]<.94||X*N[c*3]+Y*N[c*3+1]+Z*N[c*3+2]<.94||X*nx+Y*ny+Z*nz<.94){ok=0;break}const d=Math.abs(X*dx+Y*dy+Z*dz);if(d<e)e=d}
    if(!ok||sh!==2)continue;/* the skin must stay one skin */let com=0;const seen=[];for(const t of adj[u])for(let c=0;c<3;c++){const w=I[t*3+c];if(w!==u&&w!==v&&mark[w]===v&&!seen.includes(w)){seen.push(w);com++}}if(com!==2)continue;
    if(e>1e8)continue;e=Math.max(err[u],err[v]+e);if(e>eps)continue;const cst=e/eps+l/lim*.4+(1-nd)*12;if(cst<bc){bc=cst;best=u;be=e}}
   if(best<0)continue;const u=best;for(const t of tv){const o=t*3;if(I[o]===u||I[o+1]===u||I[o+2]===u){dead[t]=1;left--;for(let c=0;c<3;c++){const w=I[o+c];if(w!==v)adj[w]=adj[w].filter(q=>q!==t)}}else{for(let c=0;c<3;c++)if(I[o+c]===v)I[o+c]=u;adj[u].push(t)}}
   err[u]=be;gone[v]=1;adj[v]=[];lk[u]=1;for(const w of nb)lk[w]=1;did++}
  if(did<n*.004&&pass>4)break}
 const id=new Int32Array(n).fill(-1);let k=0;const O=new Uint32Array(left*3);let m=0;for(let t=0;t<nt;t++)if(!dead[t])for(let c=0;c<3;c++){const v=I[t*3+c];if(id[v]<0)id[v]=k++;O[m++]=id[v]}
 const p=new Float32Array(k*3),q=new Float32Array(k*3),a=new Float32Array(k);for(let v=0;v<n;v++){const i=id[v];if(i<0)continue;a[i]=A[v];for(let c=0;c<3;c++){p[i*3+c]=P[v*3+c];q[i*3+c]=N[v*3+c]}}return{P:p,N:q,A:a,T:k<65536?new Uint16Array(O):O}};
