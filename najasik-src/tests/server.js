const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','dist');const DB={user_state:{},village:{},cheers:{}};
http.createServer((req,res)=>{const u=new URL(req.url,'http://x');
 if(u.pathname==='/api/config'){res.end(JSON.stringify({url:'x',key:'y',kakao:'KAKAOKEY',owner:''}));return}
 if(u.pathname==='/api/kakao'){res.end(JSON.stringify({id_token:u.searchParams.get('code'),access_token:'a'}));return}
 if(u.pathname==='/sb.js'){res.setHeader('Content-Type','text/javascript');res.end(fs.readFileSync(__dirname+'/fakesb.js'));return}
 if(u.pathname==='/mock/dump'){res.end(JSON.stringify(DB));return}
 if(u.pathname.startsWith('/mock/')){let b='';req.on('data',d=>b+=d);req.on('end',()=>{const q=JSON.parse(b),op=u.pathname.slice(6),T=DB[q.t];let out={};
   if(op==='get'){const r=T[q.f.uid];if(q.t==='user_state'&&q.uid!==q.f.uid)out={row:null};else out={row:r||null}}
   else if(op==='list'){out={rows:Object.values(T)}}
   else if(op==='upsert'){if(q.row.uid!==q.uid)out={error:{code:'42501',message:'row-level security'}};else{T[q.row.uid]=q.row;out={}}}
   else if(op==='del'){if(q.id===q.uid)delete T[q.id];out={}}
   res.end(JSON.stringify(out))});return}
 let f=path.join(ROOT,u.pathname==='/'?'index.html':u.pathname);if(!fs.existsSync(f)){res.statusCode=404;res.end();return}
 res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':'text/javascript');res.end(fs.readFileSync(f))}).listen(8790);
