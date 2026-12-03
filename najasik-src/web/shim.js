/* 나자식키우기 웹판: 카카오 로그인 + Supabase 저장소. 앱 본체는 window.claude.use('db'|'user')로 저장소를 부르는데, 여기서 같은 모양으로 만들어 줘요. */
(function(){
  var CFG=null,sb=null,session=null,readyP=null,REDIRECT=location.origin+'/';
  function qs(o){return Object.keys(o).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(o[k])}).join('&')}
  function cleanUrl(){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
  function handleCallback(){var p=new URLSearchParams(location.search),code=p.get('code'),err=p.get('error');
    if(err){cleanUrl();window.__loginErr=p.get('error_description')||err;return Promise.resolve()}
    if(!code)return Promise.resolve();
    var st=p.get('state'),want='';try{want=sessionStorage.getItem('kk_state')||''}catch(e){}
    cleanUrl();if(!st||st!==want){window.__loginErr='로그인 확인 값이 맞지 않아요. 다시 눌러 주세요.';return Promise.resolve()}
    try{sessionStorage.removeItem('kk_state')}catch(e){}
    return fetch('/api/kakao?'+qs({code:code,redirect:REDIRECT})).then(function(r){return r.json()}).then(function(j){
      if(!j.id_token)throw new Error(j.error||'카카오 토큰을 받지 못했어요');
      return sb.auth.signInWithIdToken({provider:'kakao',token:j.id_token,access_token:j.access_token}).then(function(r){if(r.error)throw r.error;try{localStorage.setItem('najasik_login','1')}catch(e){}})
    }).catch(function(e){window.__loginErr=(e&&e.message)||'로그인에 실패했어요'})}
  function ready(){if(readyP)return readyP;
    readyP=fetch('/api/config').then(function(r){return r.json()}).then(function(c){CFG=c;
      sb=window.supabase.createClient(c.url,c.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
      return handleCallback()}).then(function(){return sb.auth.getSession()}).then(function(r){session=r.data&&r.data.session||null;
      sb.auth.onAuthStateChange(function(ev,s){session=s});return session}).catch(function(e){window.__loginErr=window.__loginErr||'서버에 연결하지 못했어요';return null});
    return readyP}
  window.najasikLogin=function(){ready().then(function(){if(!CFG)return;var st=Math.random().toString(36).slice(2)+Date.now().toString(36);try{sessionStorage.setItem('kk_state',st)}catch(e){}
    location.href='https://kauth.kakao.com/oauth/authorize?'+qs({client_id:CFG.kakao,redirect_uri:REDIRECT,response_type:'code',scope:'openid,profile_nickname',state:st})})};
  window.najasikLogout=function(){ready().then(function(){return sb&&sb.auth.signOut()}).then(function(){try{localStorage.removeItem('najasik_login')}catch(e){}location.reload()})};
  window.najasikSession=function(){return ready().then(function(){return session})};
  var TB={village:'village',cheers:'cheers'};
  function mapDoc(path){var p=path.split('/');if(p[0]==='data'&&p[1]==='users'&&p[3]==='state')return{t:'user_state',uid:p[2],col:'s',wrap:true};if(TB[p[0]]&&p.length===2)return{t:TB[p[0]],uid:p[1],col:'data'};return null}
  function err(e){var x=new Error((e&&e.message)||'db error');x.code=e&&(e.code==='42501'||/row-level security/i.test(e.message||''))?'invalid_argument':'unavailable';return x}
  var polls={};
  function pollNow(name){var P=polls[name];if(!P)return;sb.from(name).select('uid,data').limit(500).then(function(r){if(r.error){P.forEach(function(l){l.e&&l.e(err(r.error))});return}
    var docs=(r.data||[]).map(function(row){return{id:row.uid,data:function(){return row.data||{}}}});var snap={docs:docs,metadata:{fromCache:false}};P.forEach(function(l){try{l.cb(snap)}catch(e){}})})}
  var DB={doc:function(path){var m=mapDoc(path);return{
      get:function(){if(!m)return Promise.reject(err());return sb.from(m.t).select(m.col).eq('uid',m.uid).maybeSingle().then(function(r){if(r.error)throw err(r.error);var row=r.data;return{exists:!!row,data:function(){return m.wrap?{s:row&&row.s}:(row&&row.data)}}})},
      set:function(val){if(!m)return Promise.reject(err());var row={uid:m.uid,updated_at:new Date().toISOString()};if(m.wrap)row.s=val.s;else row.data=val;
        return sb.from(m.t).upsert(row).then(function(r){if(r.error)throw err(r.error);if(!m.wrap)setTimeout(function(){pollNow(m.t)},300)})},
      delete:function(){return sb.from(m.t).delete().eq('uid',m.uid).then(function(r){if(r.error)throw err(r.error)})}}},
    collection:function(name){return{onSnapshot:function(cb,e){var t=TB[name];if(!t){e&&e(err());return function(){}}
      if(!polls[t]){polls[t]=[];setInterval(function(){if(!document.hidden)pollNow(t)},20000);document.addEventListener('visibilitychange',function(){if(!document.hidden)pollNow(t)})}
      var l={cb:cb,e:e};polls[t].push(l);pollNow(t);return function(){var i=polls[t].indexOf(l);if(i>=0)polls[t].splice(i,1)}}}}};
  var USER={id:function(){return Promise.resolve(session&&session.user?session.user.id:null)},can:function(){return Promise.resolve(true)},isOwner:function(){return Promise.resolve(false)}};
  window.claude={use:function(name){return ready().then(function(){if(!session)return null;if(name==='db')return DB;if(name==='user')return USER;return null})}};
  /* 로그인 화면 */
  function gate(){ready().then(function(s){var box=document.getElementById('loginGate'),out=document.getElementById('logoutBtn'),msg=document.getElementById('lgMsg');
    if(out)out.hidden=!s;if(!box)return;var skip=false;try{skip=sessionStorage.getItem('najasik_skip')==='1'}catch(e){}
    if(msg)msg.textContent=window.__loginErr?('로그인하지 못했어요: '+window.__loginErr):'';
    box.hidden=!!s||(skip&&!window.__loginErr);document.body.classList.toggle('gated',!box.hidden)})}
  document.addEventListener('DOMContentLoaded',function(){
    var g=document.createElement('div');g.id='loginGate';g.hidden=true;g.innerHTML='<div class="lgin"><h1>나자식키우기</h1><p>루틴을 지키면 내 캐릭터가 자라는 습관 RPG예요.<br>카카오로 로그인하면 기록이 저장돼 폰과 컴퓨터에서 이어지고, 성장 마을에서 함께해요.</p><button type="button" class="kk" id="kkBtn">카카오로 시작하기</button><button type="button" class="lgskip" id="lgSkip">로그인 없이 이 기기에서만 써보기</button><p class="lgmsg" id="lgMsg"></p></div>';document.body.appendChild(g);
    document.getElementById('kkBtn').addEventListener('click',function(){this.disabled=true;this.textContent='카카오로 이동하는 중…';window.najasikLogin()});
    document.getElementById('lgSkip').addEventListener('click',function(){try{sessionStorage.setItem('najasik_skip','1')}catch(e){}g.hidden=true;document.body.classList.remove('gated')});
    var foot=document.querySelector('.foot');if(foot){var lo=document.createElement('button');lo.className='btn ghost';lo.type='button';lo.id='logoutBtn';lo.hidden=true;lo.textContent='로그아웃';lo.addEventListener('click',function(){var b=this;if(!b.dataset.c){b.dataset.c='1';b.textContent='정말 로그아웃할까요? 한 번 더';setTimeout(function(){b.dataset.c='';b.textContent='로그아웃'},3000);return}window.najasikLogout()});foot.appendChild(lo);
      var li=document.createElement('button');li.className='btn ghost';li.type='button';li.id='loginBtn2';li.textContent='카카오 로그인';li.addEventListener('click',function(){window.najasikLogin()});foot.appendChild(li);ready().then(function(s){li.hidden=!!s})}
    gate()});
})();
