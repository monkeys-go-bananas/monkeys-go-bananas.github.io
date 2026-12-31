/* the pictures of the new look of the slicing game: SLO(sun) orders them (behind the explanation screen), SLN(sun) hands them to the game; ok = everything the playing needs is there. The film's two pictures may come later */
let ST=null;const load=src=>{const m=new Image();PIC.set(m,src);return m.decode().then(()=>m)};
window.SLO=sun=>{if(ST&&ST.sun===!!sun&&!ST.bad)return ST.all;const o=ST={sun:!!sun,im:{},ok:false},d='img/slice/',v=d+(sun?'sun/':'day/'),get=(k,f)=>load(f).then(m=>{o.im[k]=m});
 const film=Promise.all([get('master',d+'master.webp'),get('parts',d+'film-parts.webp')]).catch(()=>{});
 return o.all=Promise.all([get('bg',v+'bg.webp'),get('l',v+'l.webp'),get('r',v+'r.webp'),get('fruit',d+'fruit.webp'),...(sun?[get('sun',d+'fruit-sun.webp')]:[])]).then(()=>{o.ok=true;return film}).catch(()=>{o.bad=1})};
window.SLN=sun=>{if(window.TRY&&TRY.old)return null;SLO(sun);return ST};
/* the game is over: the phone may forget the pictures */
window.SLX=o=>{if(o){o.ok=false;o.im={}}if(ST===o)ST=null};
