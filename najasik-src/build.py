# 나자식키우기 빌드: src/app.html -> dist/ (웹 배포용 index.html 등)
# 사용법: python3 build.py
import base64,os,re,shutil,glob
H=os.path.dirname(os.path.abspath(__file__))
def P(*a):return os.path.join(H,*a)
t=open(P('src','app.html'),encoding='utf-8').read()
t=t.replace('__F1__',base64.b64encode(open(P('fonts','Galmuri11-sub.woff2'),'rb').read()).decode()).replace('__F2__',base64.b64encode(open(P('fonts','Galmuri11-Bold-sub.woff2'),'rb').read()).decode())
assert t.count('/*TRIAL*/false')==1
src=t
shim=open(P('web','shim.js'),encoding='utf-8').read();css=open(P('web','gate.css'),encoding='utf-8').read()
src=src.replace('<meta name="claude:viewport-fit-sides" content="cover">\n','')
rep=[('<p class="note">claude.ai에 로그인해서 열면 기록이 계정에 저장돼 폰과 컴퓨터에서 이어져요.</p>','<p class="note">카카오로 로그인하면 기록이 저장돼 폰과 컴퓨터에서 이어져요.</p>'),
     ("'마을은 claude.ai에 로그인해서 이 페이지를 열어야 보여요. 혼자 쓰는 기능은 지금처럼 그대로 쓸 수 있어요.'","'마을은 카카오로 로그인해야 보여요. 맨 아래 [카카오 로그인]을 눌러 주세요. 혼자 쓰는 기능은 지금처럼 그대로 쓸 수 있어요.'")]
for a,b in rep:
    assert src.count(a)==1,a[:40];src=src.replace(a,b)
i=src.index('</style>');src=src[:i]+css+src[i:]
i=src.index('<script>');src=src[:i]+'<script src="/sb.js"></script>\n<script>'+shim+'</script>\n'+src[i:]
head='<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#1b1d3a">\n<link rel="icon" type="image/png" href="/favicon-32.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/manifest.json">\n<script>if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})})</script>\n<meta property="og:title" content="나자식키우기">\n<meta property="og:description" content="루틴을 지키면 내 캐릭터가 자라요. 카카오로 시작하기">\n<meta property="og:image" content="https://najasik.vercel.app/og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:url" content="https://najasik.vercel.app/">\n<meta property="og:type" content="website">\n<style>:root{color-scheme:dark;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px/1.5 system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>\n</head>\n<body>\n'
exec(open(P('src','splash_parts.py'),encoding='utf-8').read())
splash_js='<script>(function(){var t0=Date.now(),done=false,T=["작은 습관이 나를 키워요","오늘의 퀘스트를 준비하는 중…","마을 사람들을 깨우는 중…","밤하늘에 별을 켜는 중…"],i=0,iv=setInterval(function(){var e=document.getElementById("spTip");if(e){i=(i+1)%T.length;e.textContent=T[i]}},650);function hide(){if(done)return;done=true;clearInterval(iv);var s=document.getElementById("splash");if(!s)return;s.classList.add("out");setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},400)}function later(){setTimeout(hide,Math.max(0,1500-(Date.now()-t0))+200)}if(document.readyState==="complete")later();else addEventListener("load",later);setTimeout(hide,6000)})()</script>'
out=head+'<style>'+CSS+'</style>'+HTML+splash_js+src+'\n</body>\n</html>\n'
d=P('dist');shutil.rmtree(d,ignore_errors=True);os.makedirs(d+'/api')
open(d+'/index.html','w',encoding='utf-8').write(out)
for f in ['kakao.js','config.js']:shutil.copy(P('web','api',f),d+'/api/'+f)
shutil.copy(P('web','sb.umd.js'),d+'/sb.js');shutil.copy(P('web','sw.js'),d+'/sw.js');
import glob
for f in glob.glob(P('web','icons','*.png')):shutil.copy(f,d+'/'+os.path.basename(f))
open(d+'/manifest.json','w',encoding='utf-8').write('{"id":"/","name":"나자식키우기","short_name":"나자식키우기","description":"습관을 지키면 내 캐릭터가 자라는 루틴 RPG","lang":"ko","start_url":"/","scope":"/","display":"standalone","background_color":"#1b1d3a","theme_color":"#1b1d3a","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png"}]}')
print('빌드 완료:',d,len(out),'bytes')
