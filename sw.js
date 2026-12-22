const cacheName='vamos-b88816ba9312';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(["apple.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","art/boss0.png","art/boss1.png","art/boss2.png","art/boss3.png","art/boss4.png","art/boss5.png","art/boss6.png","art/boss7.png","art/chest.png","art/coin.png","art/fire.png","art/flag.png","art/fox0.png","art/fox1.png","art/fox2.png","art/fox3.png","art/fox4.png","art/head.png","art/ledge0.png","art/ledge1.png","art/ledge2.png","art/ledge3.png","art/ledge4.png","art/ledge5.png","art/ledge6.png","art/ledge7.png","art/lock.png","art/map.png","art/road0.png","art/road1.png","art/road2.png","art/road3.png","art/road4.png","art/road5.png","art/road6.png","art/road7.png","art/sky0.png","art/sky1.png","art/sky2.png","art/sky3.png","art/sky4.png","art/sky5.png","art/sky6.png","art/sky7.png","assets/index-BXSbQ_uA.css","assets/index-C12DxcjH.js","assets/jersey-10-latin-400-normal-B8YT2i2g.woff","assets/jersey-10-latin-400-normal-DrL73VYW.woff2","assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","art/ropa/coat0.png","art/ropa/coat1.png","art/ropa/coat2.png","art/ropa/coat3.png","art/ropa/coat4.png","art/ropa/coat5.png","art/ropa/face1.png","art/ropa/face2.png","art/ropa/face3.png","art/ropa/face4.png","art/ropa/face5.png","art/ropa/hat1.png","art/ropa/hat2.png","art/ropa/hat3.png","art/ropa/hat4.png","art/ropa/hat5.png","art/ropa/scarf0.png","art/ropa/scarf1.png","art/ropa/scarf2.png","art/ropa/scarf3.png","art/ropa/scarf4.png","art/ropa/scarf5.png"]))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const name of await caches.keys()) if(name.startsWith('vamos-')&&name!==cacheName) await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method==='GET'&&req.url.startsWith(self.registration.scope))event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    return (await cache.match(req.mode==='navigate'?'index.html':req,{ignoreVary:true})) || fetch(req)
  })())
})