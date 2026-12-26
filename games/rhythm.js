/* mini-game "rhythm": play() moved out of index.html (split 2026-12). Shared core names come from window.__KX. */
(()=>{const __K=window.__KX;const {frRng,rnd,FX,STG,OUT,SFX,state,pinfo}=__K;
window.__GP['rhythm']=function(c){
    const A=c.arena,LANES=[{k:'z',col:'#9b5cff',n:261.6},{k:'x',col:'#3b7bff',n:329.6},{k:'c',col:'#22b35e',n:392},{k:'v',col:'#ff9f1c',n:523.3}];
    // user 2026-12-09: the notes play a real melody. 5 public-domain tunes, one drawn per play; each tune has its own chart.
    // notes as 'name+octave:beats'; lanes follow pitch (lowest pitches left, highest right); every hit plays that note
    // user: rock feel. Two public-domain classics in a rock arrangement + three original riffs written for this game (no real rock songs)
    const SONGS=[
     {n:'בהיכל מלך ההרים (רוק)',q:.5,root:'E2',m:'E3:.5 F#3:.5 G3:.5 A3:.5 B3:.5 G3:.5 B3:1 A#3:.5 F#3:.5 A#3:1 A3:.5 F3:.5 A3:1 E3:.5 F#3:.5 G3:.5 A3:.5 B3:.5 G3:.5 B3:.5 E4:.5 D4:.5 B3:.5 G3:.5 B3:.5 D4:2',b:'B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:1 F4:.5 C#4:.5 F4:1 E4:.5 C4:.5 E4:1 B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:.5 B4:.5 A4:.5 F#4:.5 D4:.5 F#4:.5 B4:2',c:'E4:.5 D4:.5 B3:.5 G3:.5 E3:.5 G3:.5 B3:1 C4:.5 B3:.5 A3:.5 G3:.5 F#3:1 G3:.5 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F#4:.5 G4:.5 F#4:.5 E4:.5 D#4:.5 F#4:.5 E4:2'},
     {n:'דהירת הוולקירות (רוק)',q:.55,root:'B1',m:'F#3:.75 B3:.75 D4:.5 B3:1 B3:.75 D4:.75 F#4:.5 D4:1 D4:.75 F#4:.75 A4:.5 F#4:1 A3:.75 D4:.75 F#4:.5 D4:1.5',b:'D4:.75 F#4:.75 A4:.5 F#4:1 F#4:.75 A4:.75 C#5:.5 A4:1 C#4:.75 F#4:.75 A#4:.5 F#4:1 F#4:.75 B4:.75 D5:.5 B4:1.5',c:'B3:.5 B3:.5 D4:.5 F#4:.5 E4:1 D4:.5 C#4:.5 B3:.5 B3:.5 D4:.5 F#4:.5 A4:1 G4:.5 F#4:.5 E4:.5 E4:.5 G4:.5 B4:.5 A4:1 F#4:.5 D4:.5 C#4:.5 D4:.5 E4:.5 C#4:.5 B3:2'},
     {n:'ריף הקוף',q:.5,root:'E2',m:'E3:.5 E3:.5 G3:.5 E3:.5 A3:1 G3:.5 E3:.5 E3:.5 E3:.5 G3:.5 E3:.5 B3:.5 A3:.5 G3:1 D4:.5 B3:.5 A3:.5 G3:.5 A3:1 E3:1 G3:.5 A3:.5 B3:.5 D4:.5 E4:2',b:'B3:.5 B3:.5 D4:.5 B3:.5 E4:1 D4:.5 B3:.5 A3:.5 A3:.5 B3:.5 A3:.5 G3:1 E3:1 G3:.5 G3:.5 A3:.5 G3:.5 B3:1 A3:.5 G3:.5 E3:.5 G3:.5 A3:.5 B3:.5 E3:2',c:'E4:1 D4:.5 B3:.5 D4:1 B3:.5 A3:.5 B3:1 A3:.5 G3:.5 A3:1 G3:.5 E3:.5 G3:.5 A3:.5 B3:.5 D4:.5 E4:.5 D4:.5 B3:.5 D4:.5 E4:2'},
     {n:'טיל לירח',q:.5,root:'A1',m:'A3:1 C4:.5 D4:1 A3:.5 C4:.5 D#4:.5 D4:1 C4:.5 A3:1 G3:.5 A3:2 E4:.5 E4:.5 D4:.5 C4:.5 D4:1 A3:1 C4:.5 D4:.5 E4:.5 G4:.5 A4:2',b:'E4:1 G4:.5 A4:1 E4:.5 G4:.5 A4:.5 G4:1 E4:.5 D4:1 C4:.5 D4:2 A3:.5 C4:.5 D4:.5 E4:.5 G4:1 E4:1 D4:.5 C4:.5 A3:.5 G3:.5 A3:2',c:'A3:.5 A3:.5 C4:.5 A3:.5 D4:1 C4:.5 A3:.5 E4:1 D4:.5 C4:.5 D4:1 A3:1 G3:.5 A3:.5 C4:.5 D4:.5 E4:.5 D4:.5 C4:.5 D4:.5 A3:2'},
     {n:'גלגל אש',q:.48,root:'D2',m:'D3:.5 D3:.5 F3:.5 D3:.5 G3:.5 D3:.5 G#3:.5 G3:.5 D3:.5 D3:.5 F3:.5 D3:.5 C4:1 A3:1 F3:.5 G3:.5 A3:.5 C4:.5 D4:1 C4:.5 A3:.5 G3:.5 F3:.5 D3:.5 F3:.5 D3:2',b:'A3:.5 A3:.5 C4:.5 A3:.5 D4:.5 A3:.5 D#4:.5 D4:.5 A3:.5 A3:.5 C4:.5 A3:.5 F4:1 D4:1 C4:.5 D4:.5 F4:.5 G4:.5 A4:1 G4:.5 F4:.5 D4:.5 C4:.5 A3:.5 C4:.5 D4:2',c:'F4:.5 E4:.5 D4:.5 A3:.5 F3:.5 A3:.5 D4:1 C4:.5 A#3:.5 A3:.5 G3:.5 F3:1 D3:1 F3:.5 G3:.5 A3:.5 A#3:.5 C4:.5 D4:.5 E4:.5 F4:.5 E4:.5 C4:.5 D4:2'}];
    let lastS=__K.M&&__K.M.room?-1:+(localStorage.getItem('minigames.lastSong')??-1),si;if(__K.M&&__K.M.room)si=Math.floor(frRng((__K.M.room.seed^(__K.M.k+17)*48271)>>>0)()*SONGS.length);else{do si=Math.floor(Math.random()*SONGS.length);while(si===lastS);localStorage.setItem('minigames.lastSong',si)}
    const SGN=SONGS[si],SEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
    const toMidi=nm=>{const mm=nm.match(/^([A-G]#?)(\d)$/);return 12*(+mm[2]+1)+SEMI[mm[1]]},hz=m=>440*Math.pow(2,(m-69)/12),ROOT=hz(toMidi(SGN.root));
    // user 2026-12-09: songs were too repetitive (sun = same phrase ~5 times). Each song now has 3 parts, A (m) B (b) C (c), played A B A C A B ...; B and C written for this game (Grieg/Wagner parts are public domain)
    const prs=t=>t.split(' ').map(tk=>{const[nm,b]=tk.split(':'),midi=toMidi(nm);return{midi,f:hz(midi),b:b?+b:1}}),PARTS=[prs(SGN.m),prs(SGN.b||SGN.m),prs(SGN.c||SGN.m)],FORM=[0,1,0,2],mel=PARTS.flat();
    // lane by pitch, spread so each lane gets about a quarter of the notes (low notes left, high right)
    const pitches=[...new Set(mel.map(n=>n.midi))].sort((a,b)=>a-b),LN={};{let cum=0;for(const pm of pitches){const k=mel.filter(n=>n.midi===pm).length;LN[pm]=Math.min(3,Math.floor((cum+k/2)/mel.length*4));cum+=k}}
    const laneOfP=m=>LN[m];
    const SUN=!!c.sun,BEAT=SGN.q,SONG=SUN?60:30,TRAVEL=1.7;let fl=[],ft=0;const BT={kick:-9,snare:-9,hat:-9,crash:-9,tom:-9,tomN:0,bass:-9,bN:0,chug:-9};let PERF=.08,GOOD=.2;
    // chart: the melody from 2s on, looped (2 beats of rest between rounds) until the song time is up
    // hold notes (user 2026-12-09: press and keep holding, like a long note on one string): every note of 1.5+ beats; the last note of a part also holds into the rest after it
    const HT=.25;const notes=[];{let t=2,fi=0;while(t<SONG){const pt=PARTS[FORM[fi++%FORM.length]];pt.forEach((n,j)=>{if(t>=SONG)return;const d=n.b>=1.5?(j===pt.length-1?(n.b+1.5)*BEAT:(n.b-.3)*BEAT):0;notes.push({t,l:laneOfP(n.midi),f:n.f,d:0}); /* user 2026-12-10: hold notes removed (didn't work well); every note is a normal tap again */t+=n.b*BEAT});t+=2*BEAT}}
    this.max=notes.reduce((a,n)=>a+3+(n.d?Math.floor(n.d/HT)+3:0),0);
    /* user 2026-12-10 (bug: 100% hit and still 4th, rivals over 100%): rivals were drawn before the song was picked, against another song's max. Now every rival plays THIS song's notes: per-note hit chance + perfect chance (mine: hit 55-93%, perfect 30-65% of hits), same combo multipliers in the sun, so nobody can pass 100% */
    if(c.bots)for(let i=1;i<4;i++){const hr=rnd(.55,.93),pr=rnd(.3,.65);let sc=0,cb=0,hn=0;for(const n of notes){if(Math.random()<hr){hn++;cb++;const mul=SUN?(cb>25?5:cb>5?2:1):1;sc+=(Math.random()<pr?3:1)*mul}else cb=0}c.bots[i]={sc,hit:hn,n:notes.length}}
    A.style.background='#151a33';A.style.direction='ltr';
    A.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas>';
    let SG=null;const FY={};for(const k of['burst','ring','sparks','boom','text','stars','confetti','smoke'])FY[k]=(...a)=>SG&&SG.ok?SG.fx[k](...a):FX[k]&&FX[k](...a);FY.flash=(...a)=>FX.flash(...a);FY.shake=(a=.5,el)=>{if(!(SG&&SG.ok))return FX.shake(a,el);if(window.STG&&STG().vib&&navigator.vibrate&&a>=.3)try{navigator.vibrate(Math.round(15+a*45))}catch(e){}SG.shake(a)};const cv=A.firstChild,x=cv.getContext('2d'),dpr=Math.min(window.LITE?1.5:2,devicePixelRatio||1);let W=0,H=0,FW=0,OX=0;
    const fit=()=>{W=A.clientWidth;H=A.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);FW=W>H*1.3?Math.round(Math.min(W,Math.max(H*1.15,W*.52))):W;OX=(W-FW)/2};fit();
    /* side stages: a musician and two fans on each side, heads banging on the beat */
    const sides=(tn,lvl)=>{if(OX<8)return;const rate=[1,1,2,4][lvl],ph=(tn/BEAT)*rate,wild=lvl===3,fire=lvl>=2;
     for(const sd of [0,1]){const X0=sd?W-OX:0,cx=X0+OX/2,S=Math.min(OX/150,H/300)*1.05;
      const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120c2a');g.addColorStop(1,wild?'#0c2a5a':fire?'#3a1608':'#1d1240');x.fillStyle=g;x.fillRect(X0,0,OX,H);
      /* spotlight */const sp=x.createRadialGradient(cx,H*.42,4,cx,H*.42,OX*.75);sp.addColorStop(0,(wild?'#7ec8ff':fire?'#ff9a3c':'#ffd23f')+(wild?'66':'44'));sp.addColorStop(1,'#0000');x.fillStyle=sp;x.fillRect(X0,0,OX,H);
      if(wild&&Math.sin(tn*18+sd*2)>.6){x.fillStyle='#7ec8ff22';x.fillRect(X0,0,OX,H)}
      /* stage floor */x.fillStyle='#2a1c3e';x.fillRect(X0,H*.7,OX,H*.3);x.fillStyle='#ffffff14';x.fillRect(X0,H*.7,OX,3);
      const bob=o=>{const q=(ph+o)%1;return Math.pow(1-q,2)},tilt=o=>wild?Math.sin(tn*rate*Math.PI*2/BEAT*.5+o*5)*.45:(sd?1:-1)*.06*lvl*Math.sin((ph+o)*Math.PI*2);
      const mk=(mx,my,sc,o,inst)=>{const b=bob(o),amp=[0,5,9,13][lvl]*sc,jy=wild?-Math.abs(Math.sin((ph+o)*Math.PI))*10*sc:0;
       x.save();x.translate(mx,my+jy);
       /* body */x.fillStyle=inst==='g'?'#ff9f1c':inst==='b'?'#22b35e':['#9b5cff','#3b7bff','#ff5fd2','#22b35e'][Math.floor(o*7)%4];x.beginPath();x.ellipse(0,18*sc,14*sc,19*sc,0,0,7);x.fill();
       if(inst){x.save();x.translate(0,22*sc);x.rotate((sd?1:-1)*(-.5-.08*lvl*Math.sin(tn*Math.PI*2*rate/BEAT)));x.fillStyle=inst==='g'?'#ff3b3b':'#8a4dd6';x.beginPath();x.ellipse(0,0,15*sc,10*sc,0,0,7);x.fill();x.fillStyle='#1d2340';x.beginPath();x.arc(0,0,3.5*sc,0,7);x.fill();x.fillStyle='#5a3418';x.fillRect(10*sc,-2.5*sc,40*sc,5*sc);x.fillStyle='#1d2340';x.fillRect(48*sc,-5*sc,8*sc,10*sc);x.restore();
        const st=Math.max(0,1-(tn-(BT[inst==='g'?'chug':'bass']||-9))/.12);x.strokeStyle='#7a4a24';x.lineWidth=5*sc;x.lineCap='round';x.beginPath();x.moveTo(-8*sc,8*sc);x.lineTo(-2*sc,(24+st*7)*sc);x.moveTo(8*sc,8*sc);x.lineTo((sd?-1:1)*-28*sc+(sd?0:0),14*sc);x.stroke()}
       else{/* fans: arms up, rock hands when the streak is hot */const up=fire?1:.4+.3*b;x.strokeStyle='#7a4a24';x.lineWidth=5*sc;x.lineCap='round';x.beginPath();x.moveTo(-10*sc,8*sc);x.lineTo(-20*sc,(8-26*up)*sc);x.moveTo(10*sc,8*sc);x.lineTo(20*sc,(8-26*up)*sc);x.stroke();
        if(fire){x.fillStyle='#7a4a24';x.beginPath();x.arc(-20*sc,(6-26*up)*sc,4*sc,0,7);x.arc(20*sc,(6-26*up)*sc,4*sc,0,7);x.fill()}}
       /* head: nods down on every beat (twice as often on fire, 4x on blue fire) */
       x.translate(0,-6*sc+b*amp);x.rotate(tilt(o));
       x.fillStyle='#7a4a24';x.beginPath();x.arc(-15*sc,-2*sc,6*sc,0,7);x.arc(15*sc,-2*sc,6*sc,0,7);x.arc(0,0,15*sc,0,7);x.fill();
       if(wild){/* wild hair flying */x.strokeStyle='#5a3418';x.lineWidth=3*sc;x.beginPath();for(let h=0;h<5;h++){const a=-Math.PI/2+(h-2)*.35,f=Math.sin(tn*30+h+o*9)*5*sc;x.moveTo(Math.cos(a)*13*sc,Math.sin(a)*13*sc);x.lineTo(Math.cos(a)*24*sc+f,Math.sin(a)*24*sc)}x.stroke()}
       x.fillStyle='#e8b98a';x.beginPath();x.ellipse(0,4*sc,10*sc,9*sc,0,0,7);x.fill();x.strokeStyle='#1d2340';x.fillStyle='#1d2340';x.lineWidth=2*sc;
       if(wild){/* crazy eyes + big shout */for(const ex of [-4.5,4.5]){x.beginPath();x.arc(ex*sc,0,2.8*sc,0,7);x.stroke();x.beginPath();x.arc(ex*sc,0,1*sc,0,7);x.fill()}x.beginPath();x.ellipse(0,8*sc,4.5*sc,3.5*sc+1.5*sc*Math.abs(Math.sin(tn*20)),0,0,7);x.fill()}
       else if(fire){x.beginPath();x.arc(-4.5*sc,0,2.6*sc,Math.PI*1.1,Math.PI*1.9);x.moveTo(7*sc,0);x.arc(4.5*sc,0,2.6*sc,Math.PI*1.1,Math.PI*1.9);x.stroke();x.beginPath();x.ellipse(0,8*sc,3.5*sc,3*sc,0,0,7);x.fill()}
       else{x.beginPath();x.arc(-4.5*sc,0,1.9*sc,0,7);x.arc(4.5*sc,0,1.9*sc,0,7);x.fill();x.beginPath();x.arc(0,5*sc,3*sc,.2,2.9);x.stroke()}
       x.restore()};
      mk(cx,H*.4,S*1.25,sd*.5,sd?'g':'b');
      mk(X0+OX*.27,H*.8,S*.95,.25+sd*.1,null);mk(X0+OX*.73,H*.82,S*.95,.6+sd*.13,null);
      /* music notes / sparks flying off on a hot streak */
      if(fire){x.fillStyle=wild?'#bff4ff':'#ffd23f';x.font=`700 ${Math.round(16*S)}px GalG,GalSans,sans-serif`;x.textAlign='center';for(let n=0;n<(wild?4:2);n++){const u=(tn*(wild?1.6:1)+n/(wild?4:2)+sd*.3)%1;x.globalAlpha=1-u;x.fillText(n%2?'♫':'♪',cx+Math.sin(u*9+n)*OX*.3,H*.32-u*H*.28)}x.globalAlpha=1}}
     /* fretboard: dark wood, frets sliding down with the notes, inlay dots */
     {const g=x.createLinearGradient(OX,0,OX+FW,0);g.addColorStop(0,'#2a170c');g.addColorStop(.5,'#3d2414');g.addColorStop(1,'#2a170c');x.fillStyle=g;x.fillRect(OX,0,FW,H);
      const LY=H-92,sp=LY/TRAVEL*BEAT*2,off=(tn*LY/TRAVEL)%sp;x.fillStyle='#c9c2b066';for(let y=off-sp;y<H;y+=sp)x.fillRect(OX+4,y,FW-8,3);
      x.fillStyle='#e8e0cc33';for(let y=off-sp;y<H;y+=sp){x.beginPath();x.arc(OX+FW/2,y+sp/2,7,0,7);x.fill()}
      x.fillStyle='#d8cfb8';x.fillRect(OX-4,0,4,H);x.fillRect(OX+FW,0,4,H)}};

    let ac=null;const audio=()=>{try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}};
    const tone=(f,dur,type,vol)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);o.connect(g).connect(OUT(ac));o.start();o.stop(ac.currentTime+dur)}catch(e){}};
    // rock sound: distorted power chord (root + fifth + octave) for every hit, drums and a palm-muted bass chug on the beat
    // electric guitar (user 2026-12-10: must sound like a real electric guitar): plucked-string model (Karplus-Strong, rendered once per pitch
    // and cached) -> pick EQ -> amp distortion (soft asymmetric clip, 4x oversampled) -> speaker-cabinet EQ -> a little room reverb
    let dist=null,noise=null,KS={};const GT='crunch',GTB={clean:.5,crunch:.45,mellow:.3}[GT],GTL=GT==='mellow'?.998:.9975;const rig=()=>{if(!ac)return false;if(!dist){const sr=ac.sampleRate,F=(t,f,q,gn)=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=f;if(q!=null)b.Q.value=q;if(gn!=null)b.gain.value=gn;return b};
      // user 2026-12-10 (too loud and harsh): tone picked from previews; GT = clean | crunch | mellow
      dist=ac.createGain();dist.gain.value=1;const out=ac.createGain(),sh=(a,o)=>{const w=ac.createWaveShaper(),c=new Float32Array(2048);for(let k=0;k<2048;k++){const x=k/1023.5-1;c[k]=Math.tanh(a*(x+o))-Math.tanh(a*o)}w.curve=c;w.oversample='4x';return w},g=v=>{const n=ac.createGain();n.gain.value=v;return n};
      const CH=GT==='crunch'?[F('highpass',100,.7),F('lowpass',1600,.7),g(1.8),sh(1.4,.05),F('peaking',160,.9,2),F('peaking',700,1,-2),F('peaking',1800,1,-5),F('lowpass',2100,.6),F('lowpass',3200,.7)]:GT==='mellow'?[F('highpass',70,.7),F('peaking',300,.8,2),F('lowpass',1700,.5),g(1.2),sh(.9,0)]:[F('highpass',85,.7),F('peaking',220,.9,3),F('peaking',2600,1,-4),F('lowpass',3000,.6)];
      out.gain.value=GT==='crunch'?.44:GT==='mellow'?.77:.96;let nd=dist;for(const c of CH)nd=nd.connect(c);nd.connect(out).connect(OUT(ac));
      try{const n=Math.floor(sr*1.1),ir=ac.createBuffer(2,n,sr);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let k=0;k<n;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/n,3.2)}const cv=ac.createConvolver();cv.buffer=ir;const wet=ac.createGain();wet.gain.value=GT==='crunch'?.2:GT==='mellow'?.25:.22;out.connect(cv).connect(wet).connect(OUT(ac))}catch(e){}
      noise=ac.createBuffer(1,sr*.3,sr);const d=noise.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1}return true};
    // one plucked string at frequency f, dur seconds (cached): noise burst through a fractional delay loop with averaging + slow loss
    const ksBuf=(f,dur,mute)=>{const key=Math.round(f*10)+':'+dur+':'+(mute?1:0);if(KS[key])return KS[key];const sr=ac.sampleRate,n=Math.floor(sr*dur),b=ac.createBuffer(1,n,sr),y=b.getChannelData(0);
      const p=sr/f-.5,P=Math.max(2,Math.floor(p)),fr=p-P,loss=mute?.985:GTL-Math.min(.004,f/400000);let lp=0,dp=0;
      for(let k=0;k<n;k++){let v;if(k<=P+1){const r=Math.random()*2-1;lp+=(r-lp)*(mute?.35:GTB);v=lp}else{const dd=(1-fr)*y[k-P]+fr*y[k-P-1];v=loss*.5*(dd+dp);dp=dd}y[k]=v}
      let mx=0;for(let k=0;k<n;k++)mx=Math.max(mx,Math.abs(y[k]));if(mx>0)for(let k=0;k<n;k++)y[k]/=mx;return KS[key]=b};
    const pluck=(f,v,dur,T,mute,det)=>{const s2=ac.createBufferSource(),g=ac.createGain();s2.buffer=ksBuf(f,dur,mute);if(det)s2.detune.value=det;g.gain.setValueAtTime(v,T);g.gain.setValueAtTime(v,T+dur*.75);g.gain.linearRampToValueAtTime(0,T+dur);s2.connect(g).connect(dist);s2.start(T);s2.stop(T+dur);return[s2,g]};
    // power chord in the low register (user 2026-12-09 wanted it lower): root an octave down + fifth + octave, tiny strum delay
    const guit=(f,v,dur)=>{if(!rig())return;try{const T=ac.currentTime,mute=dur<.2,L=Math.min(2.2,Math.max(.25,dur*2.2));
      if(GT==='clean'){pluck(f*.5,v,L,T,mute,-5);if(!mute)pluck(f*.5,v*.6,L,T+.014,false,6)}else if(GT==='crunch'){pluck(f*.5,v,L,T,mute,rnd(-4,4));if(!mute)pluck(f*.75,v*.6,L,T+.015,false,rnd(-5,5))}else pluck(f*.5,v,L,T,mute,0)}catch(e){}};
    // sustained voice for hold notes (holds are off for now; kept working): long pluck, stops on release
    const sus=f=>{if(!rig())return()=>{};try{const T=ac.currentTime,v=[pluck(f*.5,.5,3,T,false,0),pluck(f*.75,.38,3,T+.012,false,3)];let off=false;
      return()=>{if(off)return;off=true;const U=ac.currentTime;for(const [s2,g] of v){g.gain.cancelScheduledValues(U);g.gain.setValueAtTime(g.gain.value||.3,U);g.gain.linearRampToValueAtTime(0,U+.12);try{s2.stop(U+.14)}catch(e){}}}}catch(e){return()=>{}}};
    const dtone=(f0,f1,v,dur,tp)=>{const T=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=tp||'sine';o.frequency.setValueAtTime(f0,T);o.frequency.exponentialRampToValueAtTime(f1,T+dur*.7);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.001,T+dur);o.connect(g).connect(OUT(ac));o.start(T);o.stop(T+dur+.02)};
    // bass guitar (user 2026-12-09: more rhythm, feel like a rock star): saw + sub through a low-pass, one note per eighth
    const bass=(f,dur)=>{if(!rig())return;try{const T=ac.currentTime,lp=ac.createBiquadFilter(),g=ac.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(900,T);lp.frequency.exponentialRampToValueAtTime(220,T+dur);g.gain.setValueAtTime(.32,T);g.gain.exponentialRampToValueAtTime(.001,T+dur);lp.connect(g).connect(OUT(ac));
     for(const [m,tp,v] of [[1,'sawtooth',1],[.5,'sine',1.4]]){const o=ac.createOscillator(),og=ac.createGain();og.gain.value=v;o.type=tp;o.frequency.value=f*m;o.connect(og).connect(lp);o.start(T);o.stop(T+dur+.02)}}catch(e){}};
    const drum=(k,f)=>{if(!rig())return;try{const T=ac.currentTime;
       if(k==='tom'){dtone(f,f*.55,.8,.3);return}
       if(k==='crash'){const src=ac.createBufferSource();src.buffer=noise;const hp=ac.createBiquadFilter(),g=ac.createGain();hp.type='highpass';hp.frequency.value=4500;g.gain.setValueAtTime(.4,T);g.gain.exponentialRampToValueAtTime(.001,T+1.3);src.connect(hp).connect(g).connect(OUT(ac));src.start(T);src.stop(T+1.35);return}
       if(k==='snare')dtone(200,150,.35,.1,'triangle');
      if(k==='kick'){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,T);o.frequency.exponentialRampToValueAtTime(42,T+.12);g.gain.setValueAtTime(1.1,T);g.gain.exponentialRampToValueAtTime(.001,T+.25);o.connect(g).connect(OUT(ac));o.start(T);o.stop(T+.28);return}
      const src=ac.createBufferSource();src.buffer=noise;const f=ac.createBiquadFilter(),g=ac.createGain();
      if(k==='snare'){f.type='bandpass';f.frequency.value=1900;f.Q.value=.7;g.gain.setValueAtTime(.75,T);g.gain.exponentialRampToValueAtTime(.001,T+.16)}
      else{f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(.16,T);g.gain.exponentialRampToValueAtTime(.001,T+.04)}
      src.connect(f).connect(g).connect(OUT(ac));src.start(T);src.stop(T+.2)}catch(e){}};
    {const pl=document.getElementById('info');if(pl)pl.style.display='none'}/* the text still feeds my score on the card */
    const KEYS=!window.PHONE;let stN=0,stF=0,stK=0;audio();
    const t0=performance.now()/1000;let hold=null,blueN=0,vib=[0,0,0,0],score=0,combo=0,best=0,flash=[0,0,0,0],fb=null,ended=false,lastBeat=-1,press=[0,0,0,0];
    const now=()=>performance.now()/1000-t0;
    const hit=l=>{if(ended)return;audio();press[l]=.15;const tn=now();let bestN=null,bd=1;
     for(const n of notes)if(!n.done&&n.l===l){const d=Math.abs(n.t-tn);if(d<bd){bd=d;bestN=n}}
     if(bestN&&bd<=GOOD){bestN.done=true;const pf=bd<=PERF;combo++;if(SUN&&combo===25&&window.unlockAch){blueN++;unlockAch('rhythm_sun_blue');if(blueN>=3)unlockAch('rhythm_sun_blue3');if(blueN>=5)unlockAch('rhythm_sun_blue5')}const mul=SUN?(combo>25?5:combo>5?2:1):1;score+=(pf?3:1)*mul;best=Math.max(best,combo);flash[l]=1;fb={s:(pf?'מושלם!':'טוב')+(mul>1?' ×'+mul:''),col:pf?'#ffd23f':'#fff',life:.6,l};
      vib[l]=pf?1:.7;if(bestN.d){endHold(true);hold={n:bestN,l,end:bestN.t+bestN.d,nt:tn+HT,mul,stop:sus(bestN.f),held:true};fb={s:'החזיקו!',col:'#7ef0ff',life:.7,l}}else guit(bestN.f,pf?.5:.35,Math.max(.25,Math.min(.9,BEAT*1.4)));
      {const fx=OX+FW/4*(l+.5),fy=H-92,cl=['#ff5fd2','#7ef0ff','#ffd23f','#7dff8a'][l];FY.ring(fx,fy,{r:pf?52:36,c:pf?'#fff':cl,lw:pf?7:4,d:.35});FY.sparks(fx,fy,{n:pf?12:5,c:['#fff',cl],sp:pf?360:220,dir:-Math.PI/2,spread:2});
       if(combo%10===0&&combo>=10){FY.confetti(W/2,OX?H*.55:H*.32,{n:18})}}}
     else{if(combo>=5)FY.shake(.25);if(SUN&&combo){combo=0;SFX.whoosh()}fb={s:SUN?'לא במקום · הרצף נשבר':'מוקדם מדי',col:'#ff8a8a',life:.5,l}}};
    const endHold=ok=>{if(!hold)return;const h=hold;hold=null;h.stop();h.n.hd=true;const fx=OX+FW/4*(h.l+.5),fy=H-92;
      if(ok){score+=3*h.mul;fb={s:'החזקה מושלמת! +'+3*h.mul,col:'#7ef0ff',life:.8,l:h.l};FY.ring(fx,fy,{r:60,c:'#7ef0ff',lw:7,d:.45});FY.stars(fx,fy,{n:8})}
      else fb={s:'שחררתם מוקדם',col:'#ff8a8a',life:.6,l:h.l}};
    const rel=l=>{if(hold&&hold.l===l)endHold(now()>=hold.end-.2)};
    const laneOf=e=>{const r=cv.getBoundingClientRect();return Math.max(0,Math.min(3,Math.floor(((e.clientX-r.left)/r.width*W-OX)/FW*4)))};
    const ptr={};cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const l=laneOf(e);ptr[e.pointerId]=l;hit(l)};
    cv.onpointerup=cv.onpointercancel=e=>{const l=ptr[e.pointerId];delete ptr[e.pointerId];if(l!=null)rel(l)};
    const key=e=>{if(!c.alive()){removeEventListener('keydown',key);return}const l=Math.max(['KeyZ','KeyX','KeyC','KeyV'].indexOf(e.code),'zxcv'.indexOf((e.key||'').toLowerCase()),'זסבה'.indexOf(e.key||'-'));if(l>=0&&!e.repeat){e.preventDefault();hit(l)}};
    addEventListener('keydown',key);
    const keyU=e=>{if(!c.alive()){removeEventListener('keyup',keyU);return}const l=Math.max(['KeyZ','KeyX','KeyC','KeyV'].indexOf(e.code),'zxcv'.indexOf((e.key||'').toLowerCase()),'זסבה'.indexOf(e.key||'-'));if(l>=0)rel(l)};
    addEventListener('keyup',keyU);
    /* ---------- the same picture drawn by the graphics card (games/gfx.js); texts stay on the 2D canvas ---------- */
    if(window.GFX&&GFX.on&&GFX.SKY&&!(window.STG&&STG().gl0))SG=GFX.make({A,cv,calm:()=>!!(window.STG&&!STG().fx),progs:{sky:SUN?GFX.SKY:GFX.NIGHT},amb:[.42,.40,.48]});
    const gb=(k,w,h,px,py,fn,z=1)=>SG.pic(k,w,h,px,py,SG.D*1.05*z,fn),GK=window.GFX&&GFX.P,LC2=LANES.map(L=>GFX.hex(L.col)),BANDEQ=[state.eq].concat([1,2,3].map(i=>{try{return(pinfo(i)||{}).eq||{}}catch(e){return{}}}));
    /* one side of the stage: truss, speakers, floor */
    const gSide=sd=>{const z=Math.min(2,SG.D),w=OX+8,cc=GFX.cvs(Math.max(4,w*z),H*z),b=cc.getContext('2d'),q=GFX.seeded(3+sd);b.scale(z,z);const fy=H*.62;
     b.fillStyle=GK.gr(b,0,fy,0,H,SUN?'#7a3d26':'#3a2358',SUN?'#2e130e':'#120a24');b.fillRect(0,fy,w,H-fy);b.strokeStyle='#00000055';b.lineWidth=1.5;for(let i=1;i<7;i++){const y=fy+(H-fy)*Math.pow(i/7,1.5);b.beginPath();b.moveTo(0,y);b.lineTo(w,y);b.stroke()}for(let i=-6;i<16;i++){b.beginPath();b.moveTo(w*i/8+w*.2,fy);b.lineTo(w/2+(w*i/8-w/2)*2.2,H);b.stroke()}b.fillStyle=SUN?'#ffd08a':'#c79bff';b.fillRect(0,fy-2,w,3);
     const spk=(X,Y,W2,H2)=>{b.fillStyle=GK.gr(b,X,0,X+W2,0,'#15131f','#2f2b42','#15131f');b.strokeStyle='#000';b.lineWidth=2;b.beginPath();b.roundRect(X,Y,W2,H2,4);b.fill();b.stroke();b.strokeStyle='#ffffff22';b.lineWidth=1;b.strokeRect(X+3,Y+3,W2-6,H2-6);const R=Math.min(W2*.36,H2*.3);for(const[u,r]of[[.66,R],[.24,R*.55]]){const cx=X+W2/2,cy=Y+H2*u;b.fillStyle='#08070d';b.beginPath();b.arc(cx,cy,r,0,7);b.fill();b.strokeStyle='#5a5670';b.lineWidth=2;b.stroke();b.fillStyle=GK.rg(b,cx,cy,r*.75,'#4a465e','#1d1a28','#0c0b12');b.beginPath();b.arc(cx,cy,r*.75,0,7);b.fill();b.fillStyle='#6a6580';b.beginPath();b.arc(cx,cy,r*.26,0,7);b.fill()}};
     const sw=Math.min(w*.30,78),sh=sw*1.35,X=sd?w-sw-2:2;for(let i=0;i<3;i++)spk(X,fy-sh*(i+1)+8,sw,sh-3);
     /* lamps on a truss */b.strokeStyle='#8a88a0';b.lineWidth=3;b.beginPath();b.moveTo(0,8);b.lineTo(w,8);b.moveTo(0,22);b.lineTo(w,22);b.stroke();b.lineWidth=1.6;b.beginPath();for(let u=0;u<w;u+=14){b.moveTo(u,8);b.lineTo(u+7,22);b.lineTo(u+14,8)}b.stroke();return cc};
    const gNeck=()=>{const z=Math.min(2,SG.D),cc=GFX.cvs(FW*z,H*z),b=cc.getContext('2d'),q=GFX.seeded(5);b.scale(z,z);b.fillStyle=GK.gr(b,0,0,FW,0,'#1c0e07','#4a2b17','#58341d','#4a2b17','#1c0e07');b.fillRect(0,0,FW,H);for(let i=0;i<220;i++){const X=q()*FW,Y=q()*H,l=60+q()*220;b.strokeStyle=q()<.55?'#1a0c0555':'#8a562c40';b.lineWidth=.6+q()*1.5;b.beginPath();b.moveTo(X,Y);b.bezierCurveTo(X+(q()-.5)*9,Y+l*.3,X+(q()-.5)*9,Y+l*.7,X+(q()-.5)*6,Y+l);b.stroke()}
     for(let i=0;i<4;i++){b.fillStyle=GK.gr(b,i*FW/4,0,(i+1)*FW/4,0,'#00000055','#00000000','#00000055');b.fillRect(i*FW/4,0,FW/4,H)}b.fillStyle=GK.gr(b,0,0,0,H,'#0b0826ee','#0b082600','#0b082600','#0b082600','#0b082666');b.fillRect(0,0,FW,H);return cc};
    const guitar=(kind)=>gb('gt'+kind,130,54,34,27,b=>{const C=kind?['#c79bff','#8a4dd6','#4a1f86']:['#ff8a7a','#ff3b3b','#96121c'];b.fillStyle=GK.gr(b,0,-3,0,3,'#a8743d','#6b421c');b.fillRect(16,-3.4,66,6.8);b.fillStyle='#e8e0cc';for(let i=0;i<9;i++)b.fillRect(24+i*6.4,-3.4,1,6.8);b.fillStyle='#1d1a28';b.beginPath();b.roundRect(80,-7,14,13,4);b.fill();b.fillStyle='#e8ecf4';for(let i=0;i<4;i++){b.beginPath();b.arc(83+i*3.2,-9,1.6,0,7);b.fill()}
      b.fillStyle=GK.rg(b,0,0,24,...C);b.strokeStyle='#1a0a14';b.lineWidth=2;b.beginPath();b.moveTo(20,-7);b.bezierCurveTo(24,-22,8,-20,2,-14);b.bezierCurveTo(-6,-10,-10,-20,-22,-17);b.bezierCurveTo(-34,-12,-32,14,-20,18);b.bezierCurveTo(-8,20,-4,11,4,13);b.bezierCurveTo(12,18,24,18,19,7);b.closePath();b.fill();b.stroke();b.fillStyle='#f4f0e6';b.beginPath();b.ellipse(-3,0,13,7,0,0,7);b.fill();b.fillStyle='#1d1a28';for(const X of[-8,-1,6])b.fillRect(X,-5,3,10);b.strokeStyle='#ffffffcc';b.lineWidth=.6;for(let i=0;i<4;i++){b.beginPath();b.moveTo(-16,-2.4+i*1.6);b.lineTo(82,-2.4+i*1.6);b.stroke()}b.fillStyle='#ffffff66';b.beginPath();b.ellipse(-20,-9,5,3,-.6,0,7);b.fill()});
    let gHeat=0,gF=0,gBt=0;const seen=new WeakSet();
    const gDraw=tn=>SG.run(W,H,dt=>{const Q=SG,TT=Q.t,CLF=Q.calm(),LY=H-92,lw=FW/4,lvl=combo>=25?3:combo>=5?2:1,rate=[1,1,2,4][lvl],ph=(tn/BEAT)*rate,beat=Math.pow(1-((tn/BEAT)%1+1)%1,2),blue=lvl===3,fire=lvl===2,hc=blue?0x5ac8ff:fire?0xff8a2a:SUN?0xffc060:0xb07cff;gHeat+=((lvl-1)/2-gHeat)*Math.min(1,dt*4);Q.world(1,0,0);
     if(OX>0){Q.back('sky',SUN?{uA:[.42,.24,.50,.8],uB:[1,.62,.34,.62],uC:[.12,.30,1,0]}:{uA:[.05,.03,.17,1],uB:[.36,.14,.52,.8],uC:[.93,.14,.8,1.2]},.5,4);
      for(const sd of[0,1]){const X0=sd?W-OX:0,cx=X0+OX/2,fy=H*.62;
       /* moving light beams */
       for(let i=0;i<3;i++){const lx=X0+OX*(.2+.3*i),a=Math.sin(TT*(.7+.25*i)*(1+lvl*.4)+i*2+sd*3)*.35,L=H*.95,cl=[0xff5fd2,0x5ad8ff,0xffd23f][(i+sd)%3],al=(.16+.10*beat+.12*gHeat);const x1=lx+Math.sin(a)*L,y1=18+Math.cos(a)*L,w2=OX*.17;Q.quad(Q.C.px,lx-3,18,lx+3,18,x1+w2,y1,x1-w2,y1,blue?0x7ec8ff:fire?0xffa050:cl,al,1,0,0,0x000000);Q.spr('glow',lx,20,60,60,0,cl,.6+.4*beat,1);Q.spr('disc',lx,20,9,9,0,0xffffff,1)}
       Q.picture(Q.big('sd'+sd,W+'x'+H+'x'+OX,()=>gSide(sd)),X0-(sd?0:8),0,OX+8,H,.6);
       Q.light(cx,H*.5,OX*.8,hc,.35+.35*beat);
       const s=Math.min(OX/150,H/300)*1.05,play=(i,x,y,K,o,kind)=>{const p=((ph+o)%1+1)%1,b=Math.pow(1-p,2),jy=(blue?Math.abs(Math.sin((ph+o)*Math.PI))*14:b*[0,3,6,9][lvl])*s,tl=(blue?Math.sin((ph+o)*Math.PI)*.16:Math.sin((ph+o)*Math.PI)*.05*lvl);
        Q.spr('soft',x,y+2,86*K,20*K,0,0,.5);GFX.mon(Q,{i,eq:BANDEQ[i],x,y:y-jy,K,yaw:sd?315:45,w:blue&&p<.5?24:0,rot:tl,lit:.55});
        if(kind!=null){const st=Math.max(0,1-(tn-(BT[kind?'bass':'chug']||-9))/.12),gx=x,gy=y-jy-44*K,gr=(sd?-1:1)*(-.42-.05*lvl*Math.sin(ph*Math.PI)),fl=sd?-1:1;Q.put(guitar(kind),gx,gy,K*1.05*fl,K*1.05,gr,1,.5);const fc=GFX.fur(GFX.im(BANDEQ[i],45,0));Q.spr('disc',gx-fl*2*K,gy+(st*9-3)*K,15*K,14*K,0,fc,1);Q.spr('disc',gx+fl*Math.cos(gr*fl)*52*K,gy+Math.sin(gr*fl)*52*K*1,14*K,13*K,0,fc,1);if(st>.8&&!CLF)Q.add({k:'glow',x:gx,y:gy,vx:Q.rn(-60,60),vy:Q.rn(-120,-40),s:12,s1:3,d:.4,c:hc,a:.8,add:1})}
        else if(lvl>1)for(const e of[-1,1])Q.spr('star',x+e*40*K,y-jy-104*K-8*b,14*K,14*K,TT*3,hc,.9,1)};
       play(sd?1:0,cx+(sd?-1:1)*OX*.06,H*.655,s*.92,sd*.5,sd);
       play(sd?3:2,X0+OX*(sd?.72:.28),H*.9,s*.62,.25+sd*.1,null);
       /* the crowd */
       const cw=Math.max(150,OX+20),cr=gb('cr'+Math.round(cw),cw,70,cw/2,70,b=>{const q=GFX.seeded(8);for(let r=0;r<2;r++){b.fillStyle=r?'#07040f':SUN?'#2e130e':'#170d2b';for(let i=0;i<9;i++){const x=-cw/2+(i+.5+(r?.4:0))*cw/9+q()*6,y=-28+r*14+q()*6;b.beginPath();b.arc(x,y,11,0,7);b.arc(x-11,y-2,4.4,0,7);b.arc(x+11,y-2,4.4,0,7);b.fill();b.fillRect(x-13,y+8,26,40);if(q()<.55){const e=q()<.5?-1:1;b.lineWidth=5;b.lineCap='round';b.strokeStyle=b.fillStyle;b.beginPath();b.moveTo(x+e*11,y+12);b.lineTo(x+e*(15+q()*5),y-18-q()*10);b.stroke()}}}});
       Q.put(cr,cx,H+14-Math.pow(1-((ph%1)+1)%1,2)*[0,5,9,13][lvl],1.04,1.15,0,1,.35);
       if(lvl>1&&!CLF&&Math.random()<dt*(blue?9:4))Q.add({k:'star',x:cx+Q.rn(-OX*.4,OX*.4),y:H*.75,vx:Q.rn(-20,20),vy:Q.rn(-160,-80),s:Q.rn(7,13),d:1.4,c:hc,a:.9,add:1,vr:3})}}
     /* the guitar neck */
     Q.picture(Q.big('nk',FW+'x'+H,gNeck),OX,0,FW,H,.35);
     {const sp=LY/TRAVEL*BEAT*2,off=((tn*LY/TRAVEL)%sp+sp)%sp;for(let y=off-sp;y<H;y+=sp){Q.grad(OX,y-1,FW,2,0xfff6e0,0xe8dcc0,.9);Q.grad(OX,y+1,FW,2.4,0x9a8a6a,0x5a4a30,.9);Q.grad(OX,y+3.4,FW,8,0x000000,0x000000,.22);Q.spr('disc',OX+FW/2,y+sp/2,17,17,0,0x0c0603,.6);Q.spr('disc',OX+FW/2,y+sp/2,14,14,0,0xe8f0ea,.5);Q.spr('disc',OX+FW/2-2,y+sp/2-2,6,6,0,0xffffff,.5)}}
     if(OX>0)for(const e of[OX,OX+FW]){Q.grad(e-4,0,8,H,0x5a4a3a,0x2a2018);Q.grad(e-2.5,0,2,H,0xfff0d0,0xc9b48a,.8);Q.spr('beam',e,H/2,H,16+22*gHeat,Math.PI/2,hc,.35+.35*beat+.3*gHeat,1)}
     for(let i=0;i<4;i++){const sx=OX+i*lw+lw/2,col=LC2[i],pr=press[i]>0?1:0;
      if(pr){Q.grad(sx-lw/2+2,LY-H*.75,lw-4,H*.75,0x000000,col,.5,1);press[i]-=dt}
      /* the string */
      const amp=vib[i]*Math.min(10,lw*.12),n=amp>.2?22:1,yb=H-46;let px=sx,py=0;for(let k=1;k<=n;k++){const u=k/n,X=sx+amp*Math.sin(u*Math.PI)*Math.sin(tn*95+u*3),Y=u*yb;Q.line(px+3,py,X+3,Y,2.5,0,.35);Q.line(px,py,X,Y,3.6+vib[i]*2,0x2a2018,.9);Q.line(px,py,X,Y,2.4+vib[i]*1.4,col,1);Q.line(px-.6,py,X-.6,Y,.9,0xffffff,.8);if(vib[i]>.05)Q.line(px,py,X,Y,14,col,.45*vib[i],1);px=X;py=Y}vib[i]=Math.max(0,vib[i]-dt*1.6);
      /* the ring at the bottom */
      const R=Math.min(lw*.36,34),f=Math.max(0,flash[i]),k=1+.10*pr+.14*f;Q.light(sx,LY,lw*.9,col,.35+.9*f);Q.spr('glow',sx,LY,R*4,R*4,0,col,.28+.16*beat+f*.6,1);
      Q.put(gb('rg'+i+Math.round(R),R*2+16,R*2+16,R+8,R+8,b=>{b.fillStyle='#07050fd0';b.beginPath();b.arc(0,0,R,0,7);b.fill();b.lineWidth=9;b.strokeStyle=GK.gr(b,0,-R,0,R,'#f4f6ff','#7a7e96','#2c2e3e','#9a9eb4');b.beginPath();b.arc(0,0,R,0,7);b.stroke();b.lineWidth=4;b.strokeStyle=LANES[i].col;b.beginPath();b.arc(0,0,R,0,7);b.stroke();b.lineWidth=2;b.strokeStyle=LANES[i].col+'88';b.beginPath();b.arc(0,0,R*.55,0,7);b.stroke()}),sx,LY,k,k,0,1,.2);
      if(f>0){Q.spr('ring',sx,LY,R*2.2+70*(1-f),R*2.2+70*(1-f),0,0xffffff,f*.9,1);Q.grad(sx-lw*.3,LY-H*.6*(1.2-f*.4),lw*.6,H*.6*(1.2-f*.4),0x000000,col,f*.75,1);Q.spr('star',sx,LY,R*3.4*f,R*3.4*f,TT*2,0xffffff,f*.7,1);Q.spr('glow',sx,LY,R*3,R*3,0,0xffffff,f*.7,1);flash[i]-=dt*3}}
     /* the notes: glowing gems */
     const R=Math.min(lw*.33,30);for(const n of notes){if(n.done)continue;const y=LY-(n.t-tn)/TRAVEL*LY;if(y<-R*2||y>H+R)continue;const X=OX+n.l*lw+lw/2,col=LC2[n.l],a=n.miss?.3:1,near=Math.max(0,1-Math.abs(y-LY)/(LY*.35));Q.grad(X-R*.62,y-R*3.4,R*1.24,R*3.4,0x000000,col,.42*a,1);Q.spr('soft',X+4,y+7,R*2.5,R*2.3,0,0,.5*a);Q.spr('glow',X,y,R*(3.4+near),R*(3.4+near),0,col,(.45+.35*near)*a,1);
      Q.put(gb('nt'+n.l+Math.round(R),R*2+8,R*2+8,R+4,R+4,b=>{const C=LANES[n.l].col;b.fillStyle='#fff';b.beginPath();b.arc(0,0,R+2,0,7);b.fill();b.fillStyle=C;b.beginPath();b.arc(0,0,R,0,7);b.fill();b.fillStyle=GK.gr(b,0,-R,0,R,'#ffffff88','#ffffff00','#00000066');b.beginPath();b.arc(0,0,R,0,7);b.fill();b.fillStyle=C;b.strokeStyle='#ffffffdd';b.lineWidth=2.6;b.beginPath();b.arc(0,0,R*.6,0,7);b.fill();b.stroke();b.fillStyle=GK.rg(b,0,0,R*.55,'#ffffffaa','#ffffff22','#00000033');b.beginPath();b.arc(0,0,R*.55,0,7);b.fill();b.fillStyle='#ffffffdd';b.beginPath();b.ellipse(-R*.34,-R*.52,R*.34,R*.17,-.6,0,7);b.fill()}),X,y,1+near*.06,1+near*.06,0,a,0)}
     /* streak fire around the whole picture */
     if(lvl>1){const c0=blue?0x3fb8ff:0xff7a1f,c1=blue?0xd8f6ff:0xffe08a,e=.5+.2*Math.sin(TT*9);for(const X of[0,W])Q.spr('glow',X,H/2,H*.34,H*1.5,0,c0,.55*e+.2,1);Q.spr('glow',W/2,H+10,W*1.2,H*.36,0,c0,.5*e+.2,1);if(!CLF){gF-=dt;if(gF<0){gF=.03;for(let j=0;j<(blue?4:3);j++){const s=Math.random(),X=s<.3?Q.rn(-4,16):s<.6?W-Q.rn(-4,16):Q.rn(0,W),Y=s<.6?Q.rn(H*.1,H):H+6;Q.add({k:'fire',ramp:blue?0:1,x:X,y:Y,vx:(X<W/2?1:-1)*Q.rn(4,24),vy:-Q.rn(70,170),s:Q.rn(26,46)*(blue?1.2:1),s1:6,d:Q.rn(.45,.85),c:blue?(Math.random()<.4?0x8fe0ff:0x2f8bff):0xffffff,a:.9,r:Math.random()*6,vr:Q.rn(-2,2),add:blue?1:0})}}}}
     Q.parts();Q.texts()});
    const frame=()=>{if(!c.alive()){removeEventListener('keydown',key);if(SG)SG.free();if(hold){hold.stop();hold=null}return}if(A.clientWidth>0&&A.clientHeight>0&&(Math.round(A.clientWidth*dpr)!==cv.width||Math.round(A.clientHeight*dpr)!==cv.height))fit();/* height too: a stale canvas height stretched the picture, so touches and joysticks were off (user) */
     const tn=now(),dt=1/60,LY=H-92,lw=FW/4,RR=Math.min(lw*.33,30);if(c.tut&&!ended)c.tut.ev('tick',{notes,tn,W:FW,OX,H,laneOf});
     // forgiving windows measured on screen: perfect if the note is within 0.6 radius of the ring, good while it still mostly overlaps it
     {const pps=LY/TRAVEL;PERF=RR*.6/pps;GOOD=RR*1.7/pps}
     if(hold){vib[hold.l]=1;press[hold.l]=.05;while(hold&&tn>=hold.nt&&hold.nt<=hold.end){score+=hold.mul;hold.nt+=HT;const fx=OX+FW/4*(hold.l+.5),pr=Math.min(1,(tn-hold.n.t)/hold.n.d);FY.sparks(fx,LY-pr*hold.n.d/TRAVEL*LY,{n:4,c:['#fff',LANES[hold.l].col],sp:200,dir:-Math.PI/2,spread:1.2})}if(hold&&tn>=hold.end)endHold(true)}
     for(const n of notes)if(!n.done&&!n.miss&&tn-n.t>GOOD){n.miss=true;combo=0;fb={s:'פספוס',col:'#ff8a8a',life:.5,l:n.l}}
     const b=Math.floor(tn*2/BEAT);if(b!==lastBeat&&tn>0&&tn<SONG+1){lastBeat=b;
       // full rock band (user): 8th-note rock beat, crash every 4 bars, tom fill at the end of each 4-bar phrase, bass line and rhythm-guitar chugs
       const pos=b%8,bar=Math.floor(b/8),fill=bar%4===3&&pos>=4;
       if(pos===0&&bar%4===0){drum('crash');BT.crash=tn}
       if(fill){drum('tom',[260,220,170,130][pos-4]);BT.tom=tn;BT.tomN=pos-4}
       else{drum('hat');BT.hat=tn;if(pos===0||pos===4||pos===5){drum('kick');BT.kick=tn}if(pos===2||pos===6){drum('snare');BT.snare=tn}}
       if(pos===7&&fill){drum('snare');BT.snare=tn}
       bass(ROOT*[1,1,1,1,1,1,2,1.5][pos],BEAT*.45);BT.bass=tn;BT.bN=pos;
       if(tn>1.9&&pos%2===0){guit(ROOT,.09,.12);BT.chug=tn}}
     if(!ended){c.info(`🎵 ${SGN.n} · ניקוד: ${score} · רצף: ${combo}`);if(tn>SONG+1){ended=true;c.stop();
      // user 2026-12-10: 100% of the notes hit = achievement (normal / sun)
      if(notes.length&&notes.every(n=>n.done)&&window.unlockAch)unlockAch(SUN?'rhythm_sun_full':'rhythm_full');
      c.info(`סוף השיר! ${score} נק׳ · רצף שיא ${best}`);c.after(1300,()=>{removeEventListener('keydown',key);c.done({sc:score,hit:notes.filter(n=>n.done).length,n:notes.length})})}}
     const OLD=!(SG&&SG.ok&&gDraw(tn));x.clearRect(0,0,W,H);if(OLD)sides(tn,combo>=25?3:combo>=5?2:1);x.save();x.translate(OX,0);{const W=FW;
     if(!OLD){if(KEYS)LANES.forEach((L,i)=>{x.fillStyle=L.col;x.strokeStyle='#0b0826';x.lineWidth=4;x.font='700 20px GalG,GalSans,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(L.k.toUpperCase(),i*lw+lw/2,H-26);x.fillText(L.k.toUpperCase(),i*lw+lw/2,H-26)})}else LANES.forEach((L,i)=>{if(!OX){x.fillStyle=i%2?'#1b2142':'#181d3a';x.fillRect(i*lw,0,lw,H)}
      if(press[i]>0){x.fillStyle=L.col+'33';x.fillRect(i*lw,0,lw,H);press[i]-=dt}
      {const sx=i*lw+lw/2,amp=vib[i]*Math.min(10,lw*.12);x.strokeStyle=L.col;x.globalAlpha=.55+.45*vib[i];x.lineWidth=2.5+vib[i]*1.5;x.beginPath();
       for(let yy=0;yy<=H-46;yy+=6){const u=yy/(H-46),off=amp*Math.sin(u*Math.PI)*Math.sin(tn*95+u*3)*(1);yy?x.lineTo(sx+off,yy):x.moveTo(sx+off,yy)}x.stroke();x.globalAlpha=1;vib[i]=Math.max(0,vib[i]-dt*1.6)}
      if(flash[i]>0){x.fillStyle=L.col;x.globalAlpha=flash[i]*.5;x.beginPath();x.arc(i*lw+lw/2,LY,lw*.42+18*(1-flash[i]),0,7);x.fill();x.globalAlpha=1;flash[i]-=dt*3}
      x.strokeStyle=L.col;x.lineWidth=4;x.beginPath();x.arc(i*lw+lw/2,LY,Math.min(lw*.36,34),0,7);x.stroke();
      x.fillStyle=L.col;x.font='700 20px GalG,GalSans,sans-serif';x.textAlign='center';x.textBaseline='middle';if(KEYS)x.fillText(L.k.toUpperCase(),i*lw+lw/2,H-26)});
     if(OLD){x.fillStyle='#ffffff22';x.fillRect(0,LY-1,W,2)}

     // monkey band behind the lanes (user 2026-12-09): drummer, bassist and guitarist play on the real beat and nod their heads;
     // hotter streak = they rock harder (streak 5+ = fire level, 25+ = blue fire level, in both versions)
     if(OLD){const lvl=combo>=25?3:combo>=5?2:1,since=k=>tn-BT[k],hitA=k=>Math.max(0,1-since(k)/.12),ph=(tn/BEAT)%1,nod=Math.pow(1-ph,2)*[0,4,8,13][lvl],S=Math.min(W/3.6,H*.2,120)/60,by=H*.3;
      x.save();x.globalAlpha=.62;
      // stage lights
      for(let i=0;i<3;i++){const lx=W*(.2+.3*i),g2=x.createLinearGradient(lx,0,lx,by+60*S);g2.addColorStop(0,['#ff5fd2','#7ef0ff','#ffd23f'][i]+'55');g2.addColorStop(1,'#ffffff00');x.fillStyle=g2;x.beginPath();x.moveTo(lx-6,0);x.lineTo(lx+6,0);x.lineTo(lx+40*S+lvl*8,by+60*S);x.lineTo(lx-40*S-lvl*8,by+60*S);x.fill()}
      const head=(hx,hy,tilt)=>{x.save();x.translate(hx,hy);x.rotate(tilt);x.fillStyle='#7a4a24';x.beginPath();x.arc(-13*S,-2*S,5*S,0,7);x.arc(13*S,-2*S,5*S,0,7);x.arc(0,0,13*S,0,7);x.fill();
       x.fillStyle='#e8b98a';x.beginPath();x.ellipse(0,3*S,9*S,8*S,0,0,7);x.fill();x.fillStyle='#1d2340';
       if(lvl>=2){/* eyes shut, rocking */x.lineWidth=2*S;x.strokeStyle='#1d2340';x.beginPath();x.arc(-4*S,0,2.5*S,Math.PI*1.1,Math.PI*1.9);x.moveTo(6.5*S,0);x.arc(4*S,0,2.5*S,Math.PI*1.1,Math.PI*1.9);x.stroke();x.beginPath();x.ellipse(0,7*S,3.5*S,2.5*S+lvl*.6*S,0,0,7);x.fill()}
       else{x.beginPath();x.arc(-4*S,0,1.8*S,0,7);x.arc(4*S,0,1.8*S,0,7);x.fill();x.lineWidth=1.6*S;x.strokeStyle='#1d2340';x.beginPath();x.arc(0,5*S,3*S,.2,2.9);x.stroke()}
       x.restore()};
      const body=(bx,byy,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(bx,byy,11*S,15*S,0,0,7);x.fill()};
      const arm=(x0,y0,x1,y1)=>{x.strokeStyle='#7a4a24';x.lineWidth=4.5*S;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke()};
      const jump=lvl===3?Math.abs(Math.sin(tn*Math.PI/BEAT))*7*S:0;
      // drummer (middle): kit, sticks on hat / snare / toms / crash, kick drum shakes
      {const dx=W/2,dy=by;body(dx,dy,'#3b7bff');head(dx,dy-24*S+nod,Math.sin(tn*Math.PI/BEAT)*.05*lvl);
       const kk=hitA('kick');x.fillStyle='#ff3b3b';x.strokeStyle='#ddd';x.lineWidth=2*S;x.beginPath();x.arc(dx,dy+22*S,(16+kk*2)*S,0,7);x.fill();x.stroke();x.fillStyle='#ffd23f';x.beginPath();x.arc(dx,dy+22*S,6*S,0,7);x.fill();
       x.fillStyle='#c3c9d9';x.fillRect(dx-34*S,dy+6*S,18*S,5*S);x.fillRect(dx+16*S,dy+6*S,18*S,5*S);
       const cr=hitA('crash');x.save();x.translate(dx+34*S,dy-20*S);x.rotate(-.2+cr*.35);x.fillStyle='#ffd23f';x.beginPath();x.ellipse(0,0,15*S,3*S,0,0,7);x.fill();x.restore();
       const sn=Math.max(hitA('snare'),BT.tomN<2?hitA('tom'):0),ht=Math.max(hitA('hat'),BT.tomN>=2?hitA('tom'):0);
       arm(dx-8*S,dy-4*S,dx-26*S,dy+(cr>0?-4:0)*S-(1-sn)*10*S+4*S);arm(dx+8*S,dy-4*S,cr>.1?dx+32*S:dx+25*S,cr>.1?dy-20*S:dy+4*S-(1-ht)*9*S)}
      // bassist (left) and guitarist (right): strum on every 8th, guitar neck bounces
      for(const [gx,col,gc,key] of (OX>0?[]:[[W*.17,'#22b35e','#8a4dd6','bass'],[W*.83,'#ff9f1c','#ff3b3b','chug']])){const gy=by+6*S-jump,st=hitA(key);
       body(gx,gy,col);head(gx,gy-24*S+nod*1.1,(gx<W/2?-1:1)*(.08+.06*lvl)*Math.sin(tn*Math.PI/BEAT));
       x.save();x.translate(gx,gy+4*S);x.rotate((gx<W/2?-1:1)*(-.45-.05*lvl*Math.sin(tn*Math.PI*2/BEAT)));x.fillStyle=gc;x.beginPath();x.ellipse(0,0,12*S,8*S,0,0,7);x.fill();x.fillStyle='#5a3418';x.fillRect(8*S,-2*S,30*S,4*S);x.fillStyle='#1d2340';x.fillRect(36*S,-4*S,6*S,8*S);x.restore();
       arm(gx-6*S,gy-6*S,gx+(gx<W/2?-2:2)*S,gy+(2+st*6)*S);arm(gx+6*S,gy-6*S,gx+(gx<W/2?22:-22)*S,gy-6*S)}
      x.restore()}
     const R=Math.min(lw*.33,30);
     // hold note (user 2026-12-09): one long capsule (note head at the bottom, body as long as the hold). Once tapped it stops at the ring
     // and the note head climbs up inside it to the top while held, filling it behind
     for(const n of notes){if(!n.d||n.hd)continue;const hd=hold&&hold.n===n;if(n.done&&!hd)continue;const len=n.d/TRAVEL*LY,yb=hd?LY:LY-(n.t-tn)/TRAVEL*LY,yt=yb-len;if(yt>H+R||yb<-R)continue;
      const cx=n.l*lw+lw/2,L=LANES[n.l],cap=(y0,y1,r)=>{x.beginPath();x.arc(cx,y1,r,Math.PI,0);x.lineTo(cx+r,y0);x.arc(cx,y0,r,0,Math.PI);x.closePath()};
      x.globalAlpha=n.miss?.25:1;x.fillStyle=L.col+'55';cap(yb,yt,R);x.fill();x.strokeStyle=L.col;x.lineWidth=3;x.stroke();
      x.strokeStyle='#ffffff55';x.lineWidth=2;x.setLineDash([6,8]);x.beginPath();x.moveTo(cx,yb-R);x.lineTo(cx,yt);x.stroke();x.setLineDash([]);
      if(hd){const pr=Math.max(0,Math.min(1,(tn-n.t)/n.d)),my=yb-pr*len;x.fillStyle=L.col;cap(yb,my,R);x.fill();x.fillStyle='#ffffff55';cap(yb,my,R*.45);x.fill();
       x.fillStyle=L.col;x.beginPath();x.arc(cx,my,R*1.08,0,7);x.fill();x.fillStyle='#ffffffaa';x.beginPath();x.arc(cx-R*.3,my-R*.3,R*.3,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(cx,my,R*.55+2*Math.sin(tn*30),0,7);x.stroke()}
      x.globalAlpha=1}
     if(OLD)for(const n of notes){if(n.done)continue;const y=LY-(n.t-tn)/TRAVEL*LY;if(y<-R||y>H+R)continue;const cx=n.l*lw+lw/2,L=LANES[n.l];
      x.globalAlpha=n.miss?.3:1;x.fillStyle=L.col;x.beginPath();x.arc(cx,y,R,0,7);x.fill();x.fillStyle='#ffffff66';x.beginPath();x.arc(cx-R*.3,y-R*.3,R*.3,0,7);x.fill();
      x.strokeStyle='#ffffff';x.lineWidth=2.5;x.beginPath();x.arc(cx,y,R*.55,0,7);x.stroke();x.globalAlpha=1}
     if(fb&&fb.life>0){if(fb.col==='#ff8a8a'&&!fb.sh)FY.ring(OX+fb.l*lw+lw/2,LY,{r:40,c:'#ff5a5a',lw:5,d:.35});fb.sh=1;fb.life-=dt}/* a miss = red ring, no words */
     // sun streak fire (user): from 5 hits in a row the next hits count double and the guitar is wrapped in flames
     {const on=combo>=5,blue=combo>=25;if(on){ft+=dt;const n=Math.min(18,(6+combo/3)*(1+OX/Math.max(1,W)));if(OLD)for(let k=0;k<n;k++){const side=Math.random();let px,py;
        if(side<.32){px=-OX+rnd(0,14);py=rnd(0,H)}else if(side<.64){px=W+OX-rnd(0,14);py=rnd(0,H)}else if(side<.86){px=rnd(-OX,W+OX);py=H-rnd(0,10)}else{px=rnd(-OX,W+OX);py=rnd(0,10)}
        fl.push({x:px,y:py,vx:(px<W/2?1:-1)*rnd(5,30),vy:-rnd(60,150),r:rnd(8,18)*(blue?1.25:1),life:rnd(.4,.8),m:0,b:blue})}}
      for(const f of fl){f.m+=dt;f.x+=f.vx*dt+Math.sin(f.m*14+f.y)*.6;f.y+=f.vy*dt}fl=fl.filter(f=>f.m<f.life);
      if(fl.length){x.save();x.globalCompositeOperation='lighter';for(const f of fl){const u=f.m/f.life,r=f.r*(1-u*.7),gr=x.createRadialGradient(f.x,f.y,0,f.x,f.y,r);
        if(f.b){gr.addColorStop(0,u<.3?'#ffffff':'#bff4ff');gr.addColorStop(.45,u<.5?'#3fc8ffcc':'#2f6bffaa');gr.addColorStop(1,'#1f3bff00')}
        else{gr.addColorStop(0,u<.3?'#fff6c4':'#ffd23f');gr.addColorStop(.45,u<.5?'#ff9a1fcc':'#ff5d1faa');gr.addColorStop(1,'#ff1f0000')}x.globalAlpha=1-u;x.fillStyle=gr;x.beginPath();x.arc(f.x,f.y,r,0,7);x.fill()}
       x.restore();x.globalAlpha=1}
      if(on){const gl=.55+.25*Math.sin(ft*9);x.strokeStyle=blue?`rgba(63,200,255,${gl})`:`rgba(255,122,31,${gl})`;x.lineWidth=6;if(OLD)x.strokeRect(3-OX,3,W+2*OX-6,H-6);
      }}
     /* the streak number */
     {const lv=combo>=25?3:combo>=5?2:1,go=combo>=3;if(go){if(combo>stN)stK=1;stN=combo;stF=0}else if(stN){stF+=dt*2.2;if(stF>=1)stN=0}stK=Math.max(0,stK-dt*6);
      if(stN){const ph=((tn/BEAT)%1+1)%1,up=go?Math.abs(Math.sin(ph*Math.PI)):0,fs=Math.min(64,H*.15)*(go?[0,.8,.95,1.12][lv]:.9),yy=(OX?H*.33:H*.2)-up*[0,9,14,20][lv]+(go?0:stF*stF*H*.3),k=1+.10*up+.14*stK,m=go&&SUN?(combo>=25?5:combo>=5?2:0):0;
       x.save();x.globalAlpha=go?1:1-stF;x.translate(W/2,yy);x.scale(k,k);if(!go)x.rotate(stF*.5);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.font=`700 ${fs}px GalG,GalSans,sans-serif`;x.lineWidth=fs*.17;x.strokeStyle=lv===3?'#0a1f6a':lv===2?'#5a1600':'#1a0f33';x.strokeText(stN,0,0);
       const gr=x.createLinearGradient(0,-fs*.45,0,fs*.45),C=!go?['#ffb0b0','#e04848']:lv===3?['#ffffff','#4fc3ff']:lv===2?['#fff3a8','#ff8a1f']:['#ffffff','#d9c6ff'];gr.addColorStop(0,C[0]);gr.addColorStop(1,C[1]);x.fillStyle=gr;x.fillText(stN,0,0);
       if(m){const w=x.measureText(stN).width/2;x.font=`700 ${fs*.45}px GalG,GalSans,sans-serif`;x.textAlign='left';x.lineWidth=fs*.1;x.direction='ltr';x.strokeText('×'+m,w+fs*.14,fs*.12);x.fillText('×'+m,w+fs*.14,fs*.12)}x.restore()}}
     }x.restore();requestAnimationFrame(frame)};
    requestAnimationFrame(frame)};
})();
