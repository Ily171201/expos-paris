var C='expos-v4',I='img-v1',A=['./','index.html','manifest.webmanifest','icon.svg','icon-180.png','data/expos.json','data/details.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!==I}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin){
    if(r.destination==='image'){
      e.respondWith(caches.open(I).then(function(c){return c.match(r).then(function(m){
        var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(function(){return m});
        return m||net;
      })}));
    }
    return;
  }
  e.respondWith(fetch(r).then(function(res){
    if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
    return res;
  }).catch(function(){
    return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')});
  }));
});

function pre(list){return caches.open(I).then(function(c){var keep={};list.forEach(function(u){keep[u]=1});
  return c.keys().then(function(ks){return Promise.all(ks.filter(function(k){return !keep[k.url]}).map(function(k){return c.delete(k)}))}).then(function(){
    var q=list.slice(),w=function(){var u=q.shift();if(!u)return Promise.resolve();return c.match(u).then(function(m){if(m)return;return fetch(new Request(u,{mode:'no-cors'})).then(function(res){if(res&&(res.ok||res.type==='opaque'))return c.put(u,res)}).catch(function(){})}).then(w)};
    return Promise.all([w(),w(),w(),w()]);
  })})}
self.addEventListener('message',function(e){var d=e.data;if(d&&d.imgs&&d.imgs.length)e.waitUntil(pre(d.imgs))});
