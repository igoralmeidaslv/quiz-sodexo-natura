// Versão de desligamento: quando o celular atualizar o service worker antigo, ele se remove, apaga o cache e leva a página ao endereço novo.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url);
})())});
