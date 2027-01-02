/* the pictures of the banana battle, ordered behind the explanation screen: SHO(L, sun). L = the four outfits */
window.SHO=(L,sun)=>{const TR=window.TRY,d=Math.min(TR.sharp,devicePixelRatio||1),K=Math.min(2,Math.max(1,Math.min(innerWidth,innerHeight)/433*d))*1.06,W=[];
 TR.wp=sun?[0,1,2,3].map(i=>i?['shot','smg','snp','rpg'][Math.random()*4|0]:0):null;const gn=i=>!sun?['pst']:!i?['none','shot','smg','snp','rpg','rpgL']:TR.wp[i]==='rpg'?['rpg','rpgL']:[TR.wp[i]];
 /* how high the name stands: the top of the standing monkey with its hat, seen in its own first pictures */
 TR.tops=[];const top=(i,v)=>{const c=v.o.body,D=MK.dims,w=Math.round(c.width/D.ND),h=Math.round(c.height/D.NF),k=document.createElement('canvas');k.width=40;k.height=100;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,w,h,0,0,40,100);const a=x.getImageData(0,0,40,100).data;let y=0;for(;y<100;y++){let n=0;for(let j=12;j<28;j++)if(a[(y*40+j)*4+3]>90)n++;if(n>1)break}TR.tops[i]=Math.min(84,((D.BC[3]-(D.BC[3]-D.BC[1])*y/100)*D.DU*(v.r.z||1))-13)};
 for(let i=0;i<4;i++){W.push(MK.prep(L[i],K,0,'body').then(v=>top(i,v)));for(const w of gn(i))W.push(MK.prep(L[i],K,[w],'arms'))}
 for(let i=0;i<4;i++)W.push(MK.prep(L[i],K,0,'laugh'));for(let i=0;i<4;i++){W.push(MK.prep(L[i],K,0,'fun'));if(sun)for(const w of['egg','eggF'])W.push(MK.prep(L[i],K,[w],'arms'))}return Promise.all(W)};
