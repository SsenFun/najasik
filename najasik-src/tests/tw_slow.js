const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
async function dev(){const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.route('https://kauth.kakao.com/**',r=>{const u=new URL(r.request().url());const who=globalThis.WHO;r.fulfill({status:302,headers:{location:u.searchParams.get('redirect_uri')+'?code='+who+'&state='+u.searchParams.get('state')}})});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});return p}
const base='http://localhost:8790/';
// device A: alice
globalThis.WHO='alice';let A=await dev();await A.goto(base);await A.waitForTimeout(800);
console.log('gate visible',await A.isVisible('#loginGate'));await A.screenshot({path:'g1.png'});
await A.click('#kkBtn');await A.waitForTimeout(1500);console.log('url',A.url(),'gate',await A.isVisible('#loginGate'),'logout',await A.isVisible('#logoutBtn'),'login2',await A.isVisible('#loginBtn2'));
// setup char
if(await A.isVisible('#gdm')){await A.click('#gdm');await A.fill('#rn','앨리스');await A.click('#setF [type=submit]');await A.waitForTimeout(400)}
for(let i=0;i<3;i++){if(await A.isVisible('#attBtn'))await A.click('#attBtn');await A.waitForTimeout(150)}
if(!(await A.isVisible('#nn')))await A.click('#addTog');await A.fill('#nn','일찍 일어나기');await A.click('#addBtn');await A.waitForTimeout(200);await A.locator('#list .q .chk').first().click();await A.waitForTimeout(2500);
let dump=await (await fetch(base+'mock/dump')).json();console.log('server state alice xp',dump.user_state['u-alice']&&dump.user_state['u-alice'].s.xp, 'name',dump.user_state['u-alice']&&dump.user_state['u-alice'].s.name);
// device B same alice fresh
let B=await dev();await B.goto(base);await B.waitForTimeout(800);await B.click('#kkBtn');await B.waitForTimeout(2000);
const sB=await B.evaluate(()=>JSON.parse(localStorage.getItem('najasik_v1')));console.log('device B name',sB.name,'xp',sB.xp,'form visible',await B.isVisible('#setF'));
// bob joins village
globalThis.WHO='bob';let C=await dev();const tk=(()=>{const x=new Date();return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()})();await C.addInitScript(s=>{if(!localStorage.getItem('najasik_v1'))localStorage.setItem('najasik_v1',s)},JSON.stringify({ob:{done:1},balV:1,ttV:1,lookV:1,pcV:1,roomV:1,lifeV:1,homeV:2,name:'밥',gender:'m',hair:'m3',date:tk,att:{claimed:tk,last:tk,n:1},xp:500,routines:[{id:1,n:'운동',d:1,c:'fit'}]}));await C.goto(base);await C.waitForTimeout(800);await C.click('#kkBtn');await C.waitForTimeout(1500);
if(await C.isVisible('#gdm')){await C.click('#gdm');await C.fill('#rn','밥');await C.click('#setF [type=submit]');await C.waitForTimeout(400)}
await C.goto(base+'#village');await C.waitForTimeout(1200);const jb=C.locator('#v-village button',{hasText:'집'}).first();console.log('join btn',await jb.count());if(await jb.count()){await jb.click();await C.waitForTimeout(1200)}
dump=await (await fetch(base+'mock/dump')).json();console.log('village',Object.keys(dump.village));
await A.goto(base+'#village');await A.waitForTimeout(5000);await A.screenshot({path:'g_vil.png',fullPage:true});console.log('alice sees bob',(await A.textContent('#v-village')).includes('밥'));
// skip path
globalThis.WHO='x';let D=await dev();await D.goto(base);await D.waitForTimeout(700);await D.click('#lgSkip');await D.waitForTimeout(300);console.log('skip gate',await D.isVisible('#loginGate'),'login2 btn',await D.isVisible('#loginBtn2'));
console.log(errs.slice(0,5));await b.close();process.exit(0)})();
