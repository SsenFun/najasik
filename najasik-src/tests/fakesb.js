var supabase={createClient:function(url,key){var LS='fake_sess';function sess(){try{return JSON.parse(localStorage.getItem(LS))}catch(e){return null}}
 function api(path,body){return fetch('/mock/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({uid:(sess()||{}).user&&sess().user.id},body))}).then(function(r){return r.json()})}
 function Q(t){var q={t:t,f:{}};var o={select:function(c){q.sel=c;return o},eq:function(k,v){q.f[k]=v;return o},limit:function(){return o},
   maybeSingle:function(){return api('get',q).then(function(r){return{data:r.row||null,error:r.error||null}})},
   then:function(res,rej){return api('list',q).then(function(r){return{data:r.rows,error:r.error||null}}).then(res,rej)},
   upsert:function(row){return api('upsert',{t:t,row:row}).then(function(r){return{error:r.error||null}})},
   delete:function(){return{eq:function(k,v){return api('del',{t:t,id:v}).then(function(r){return{error:r.error||null}})}}}};return o}
 return{from:Q,auth:{getSession:function(){return Promise.resolve({data:{session:sess()}})},onAuthStateChange:function(){},
  signInWithIdToken:function(o){if(o.provider!=='kakao')return Promise.resolve({error:{message:'bad provider'}});var s={user:{id:'u-'+o.token}};localStorage.setItem(LS,JSON.stringify(s));return Promise.resolve({data:{session:s},error:null})},
  signOut:function(){localStorage.removeItem(LS);return Promise.resolve({})}}}}};
