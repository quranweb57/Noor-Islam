self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{
 let d={title:'مِنهاج',body:'تذكير من منهاج',go:'azkar'};
 try{d=Object.assign(d,e.data.json())}catch(x){if(e.data)d.body=e.data.text()}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icon-192.png',badge:'icon-192.png',data:{go:d.go},vibrate:[300,150,300]}));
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
