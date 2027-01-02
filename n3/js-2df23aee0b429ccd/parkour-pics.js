/* the pictures of parkour in the new look: PKO orders them ahead (behind the explanation screen), PKN hands them to the game. L = the four outfits */
const PN=['far','p0','p1','p2','p3','p4','c0','c1','c2','c3','c4','fin','pad','spring','pole','3t0','3s0','3t1','3s1','3t2','3s2','3t3','3s3','3t4','3s4','3fs','3pt'],B=[-3,-.75,3,6.2];let ST=null;
const E=MK.EVIL,UP={smile:.9,teeth:.17,brow:.03},W={smile:.1,teeth:.05,lid:1,brow:.06};
/* cells: MV 0-7 run, 8 standing, 9 a blink, 10-12 going up, 13-14 coming down | FN 0-1 pancake, 2 spring back, 3 (spare: joy), 4-7 a tumble, 8-15 dance */
const MV=[...[0,1,2,3,4,5,6,7].map(k=>['run',k/8,1.02,{}]),['idle',0,.55,{}],['idle',0,.55,{lid:.12}],...[0,.5,1].map(t=>['parkour_up',t,.78,UP]),...[0,1].map(t=>['parkour_down',t,.72,{smile:.3,teeth:.08,lid:1,brow:.05}])],
 FN=[['parkour_flat',0,.42,W],['parkour_flat',1,.42,W],['parkour_boing',0,.45,{...UP,lid:1}],['idle',0,.35,E],...[0,.25,.5,.75].map(t=>['parkour_out',t,.6,{smile:.0,teeth:.12,lid:1,brow:.07}]),...[0,1,2,3,4,5,6,7].map(k=>['dance',k/8,.2,E])];
window.PKO=(L,sun)=>{const D=Math.min((window.TRY&&TRY.sharp)||1.5,devicePixelRatio||1),S=Math.max(innerWidth,innerHeight)/1100,o=ST={sun,mk:[],im:{},W:[]};for(const n of PN){const m=o.im[n]=new Image();PIC.set(m,'img/parkour/'+(sun?'sun':'day')+'/'+n+'.webp');o.W.push(m.decode().catch(()=>{}))}
 L.forEach((q,i)=>{o.mk[i]={i}});const K=Math.min(44,15.5*S*D*1.12),get=(k,cells)=>L.forEach((q,i)=>o.W.push(MK.prepSheet(q,{K,box:B,pit:window.V3===0?.05:.30,cols:4,cells}).then(v=>{o.mk[i][k]={im:v.o.pic,box:v.r.box,cols:4,rows:Math.ceil(cells.length/4)}})));
 get('mv',MV);get('fn',FN);return Promise.all(o.W)};
window.PKN=sun=>{if(!ST||ST.sun!==sun)return null;const t=performance.now();Promise.all(ST.W).then(()=>{if(window.TRY)TRY.lateMs=Math.max(1,performance.now()-t)});return ST};
