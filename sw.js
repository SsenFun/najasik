/* 나자식키우기 서비스 워커: 앱 화면을 빨리 열고, 인터넷이 끊겨도 마지막 화면을 보여줘요. */
var V='najasik-v2';
var CORE=['/','/sb.js','/manifest.json','/icon-192.png','/icon-512.png','/apple-touch-icon.png','/favicon-32.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(u.origin!==self.location.origin||u.pathname.indexOf('/api/')===0||u.pathname==='/version.json')return;
  if(r.mode==='navigate'&&u.pathname!=='/'&&u.pathname!=='/index.html')return; /* 운영실 같은 다른 화면은 저장하지 않아요 */
  if(r.mode==='navigate'){
    /* 앱 화면은 항상 최신 버전을 먼저 받아요. 인터넷이 안 되면 저장해 둔 화면을 보여줘요. */
    e.respondWith(fetch(r).then(function(res){if(res.ok&&!u.search){var cp=res.clone();caches.open(V).then(function(c){c.put('/',cp)})}return res}).catch(function(){return caches.match('/')}));return}
  /* 아이콘·라이브러리는 저장해 둔 걸 바로 쓰고, 뒤에서 새로 받아 둬요. */
  e.respondWith(caches.match(r).then(function(hit){var net=fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return hit});return hit||net}))});
