// Network first: always try to get the newest game; use the saved copy only when offline.
const V='20261222174834';const C='gal-'+V;
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res&&res.ok&&(res.type==='basic'||res.type==='cors')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}
    return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
// Push notifications (user 2026-12-11): wheel waiting, new missions, friend request / new friend, party invite.
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Monkeys Go Bananas',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Monkeys Go Bananas',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined,lang:'he',dir:'rtl',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return clients.openWindow(u)}))});
