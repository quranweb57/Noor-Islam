/* منهاج المسلم: تشغيل من غير نت + فتح القسم من التنبيه */
const SHELL='menhag-shell-v8',DATA='menhag-data-v1';
const FILES=['./','manifest.json','minhaj-192.png','privacy.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('menhag-shell')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>clients.claim())));
/* نصوص وصور ثابتة: بتتحفظ أول مرة تتفتح وبعدها تشتغل من غير نت */
const FIXED=/^https:\/\/(cdn\.jsdelivr\.net\/gh\/(SakinaDevGroup|fawazahmed0)\/|api\.alquran\.cloud\/v1\/)/;
async function fixed(req){
 let c=await caches.open(DATA),hit=await c.match(req.url);if(hit)return hit;
 let r;try{r=await fetch(req.url)}catch(e){return fetch(req)}
 if(r.ok)c.put(req.url,r.clone()).catch(()=>{});
 return r}
async function shell(req){
 let c=await caches.open(SHELL),key=req.mode==='navigate'&&!/privacy/.test(req.url)?'./':req;
 try{let r=await fetch(req);if(r.ok)c.put(key,r.clone()).catch(()=>{});return r}
 catch(e){let hit=await c.match(key,{ignoreSearch:true});if(hit)return hit;throw e}}
self.addEventListener('fetch',e=>{let q=e.request;if(q.method!=='GET'||/hadith\.bin/.test(q.url))return;
 if(FIXED.test(q.url))e.respondWith(fixed(q));
 else if(new URL(q.url).origin===location.origin)e.respondWith(shell(q))});
self.addEventListener('push',e=>{
 let d={title:'منهاج المسلم',body:'تذكير من منهاج المسلم',go:'azkar'};
 try{d=Object.assign(d,e.data.json())}catch(x){if(e.data)d.body=e.data.text()}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'minhaj-192.png',badge:'minhaj-192.png',data:{go:d.go},vibrate:[300,150,300]}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 let go=(e.notification.data&&e.notification.data.go)||'azkar';
 let url=new URL('./?go='+go,self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  for(let c of cs){if('focus' in c){c.navigate(url);return c.focus()}}
  return clients.openWindow(url);
 }));
});
