// Network first: always try to get the newest game; use the saved copy only when offline.
const V='20261229215119';const C='gal-'+V;
// Songs stay on the phone between app versions. The page asks for songs/x.mp3?v=<start of the file's sha-256>, so a changed song has a new address and is always fetched anew.
const SC='gal-songs';
// The page says 'songs-stop' when a mini-game starts: song downloads on their way stop at once.
const SA=new Set();self.addEventListener('message',e=>{if(e.data==='songs-stop'){for(const a of SA)a.abort();SA.clear()}});
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const song=async(e,u,v)=>{const c=await caches.open(SC).catch(()=>null),m=c&&await c.match(u.href).catch(()=>null);if(m)return m;
  const a=new AbortController();if(u.pathname.includes('/songs/'))SA.add(a);  // never the main music
  const res=await fetch(e.request,{cache:'no-cache',signal:a.signal}).catch(async x=>{const o=await caches.match(u.href,{ignoreSearch:true});if(o)return o;throw x});
  // kept only when the file is exactly the one asked for (for some minutes after an update the server can still give the old one)
  if(c&&res.status===200){const cp=res.clone();e.waitUntil(cp.arrayBuffer().then(async b=>{if(!(await sha(b)).startsWith(v))return;await c.put(u.href,new Response(b,{headers:{'content-type':'audio/mpeg','content-length':String(b.byteLength)}}));for(const q of await c.keys()){const w=new URL(q.url);if(w.pathname===u.pathname&&w.search!==u.search)await c.delete(q)}}).catch(()=>{}))}
  return res};
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==SC).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const u=new URL(r.url),v=u.pathname.endsWith('.mp3')&&u.searchParams.get('v');if(v&&!r.headers.has('range')){e.respondWith(song(e,u,v));return}
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res&&res.ok&&(res.type==='basic'||res.type==='cors')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}
    return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
// Push notifications (user 2026-12-11): wheel waiting, new missions, friend request / new friend, party invite.
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Monkeys Go Bananas',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Monkeys Go Bananas',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined,lang:'he',dir:'rtl',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return clients.openWindow(u)}))});
