var PHX=window.PHX={};
function palm(c,x,base,h){for(var i=0;i<h;i++)px(c,x+(i>h/2?1:0),base-i,1,1,'#8a5a32');var tx=x+1,ty=base-h;[[-4,1],[-3,0],[3,0],[4,1],[-2,-1],[2,-1]].forEach(function(d){line(c,tx,ty,tx+d[0],ty+d[1]+1,'#3e9a4a')});px(c,tx-1,ty,3,1,'#5fd38d')}
function bOut(c,x,base,night,blink){
  var W=34,top=base-54,ST=night?'#4a4668':'#ece2cc',SD=night?'#3a3658':'#d6c8a8';
  box(c,x,top,W,54,ST);for(var j=0;j<9;j++){var yy=top+4+j*6;px(c,x,yy+4,W,1,SD);for(var k=0;k<3;k++){var lit=night&&((j+k*2)%3!==0);px(c,x+3+k*11,yy,7,3,OUT);px(c,x+4+k*11,yy,5,3,night?(lit?'#ffd96a':'#2a2d55'):'#9fd3ef');px(c,x+3+k*11,yy+3,7,1,night?'#6a6488':'#ffffff')}}
  var ry=top-6;px(c,x-3,ry,W+6,6,OUT);px(c,x-2,ry+1,W+4,4,night?'#6a5a48':'#c8a070');
  px(c,x-2,ry+1,22,3,night?'#2aa0d0':'#5ad0f4');for(var q=x;q<x+20;q+=5)px(c,q,ry+1+(q%2),2,1,'#e8fbff');
  px(c,x-3,ry-4,W+6,1,night?'#8fd8f4':'#d8f4ff');for(var q=x-3;q<x+W+3;q+=6)px(c,q,ry-4,1,4,night?'#8fd8f4':'#d8f4ff');
  palm(c,x+23,ry,10);palm(c,x+31,ry,7);
  px(c,x+5,ry-7,1,6,OUT);px(c,x+1,ry-8,9,2,night?'#c84a5a':'#ff7a8a');px(c,x+2,ry-9,7,1,night?'#c84a5a':'#ff7a8a');
  if(night){c.fillStyle='rgba(120,220,255,.18)';c.fillRect(x-2,ry-6,22,7)}
  px(c,x+12,base-8,10,8,OUT);px(c,x+13,base-7,8,7,night?'#ffd96a':'#9fd3ef');px(c,x+10,base-10,14,2,night?'#3a3658':'#8a6a4a')}
// pool-terrace view inside a glass wall
function poolView(c,wx,wy,ww,wh,t,f,an,fc,mull){var night=t==='night',P=SKY[t];px(c,wx-2,wy-2,ww+4,wh+4,OUT);var sh=wh-20;
  for(var y=0;y<sh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/sh|0)]);
  if(t==='day')disc(c,wx+ww-12,wy+8,4,'#ffe06a');else if(night){for(var i=0;i<12;i++)px(c,wx+(i*13%ww),wy+(i*7%(sh-6))+1,1,1,'#f4ecd8');disc(c,wx+ww-14,wy+9,3,'#f4ecd8')}else disc(c,wx+ww-12,wy+sh-6,5,'#ff9a4a');
  for(var x=0;x<ww;x+=9){var bh=3+(x*3%7);px(c,wx+x,wy+sh-bh,8,bh,night?'#262a5a':'#b8c4d8');if(night&&x%18===0)px(c,wx+x+3,wy+sh-bh+1,1,1,'#ffd96a')}
  px(c,wx,wy+sh,ww,9,night?'#1a7aa8':'#4ac4ee');for(var x=wx+3;x<wx+ww;x+=11)px(c,x+(an?(f>>1)%3:0),wy+sh+2+((x>>2)%3)*2,5,1,night?'#8fe3ff':'#e8fbff');if(night){c.fillStyle='rgba(120,220,255,.15)';c.fillRect(wx,wy+sh-4,ww,13)}
  px(c,wx,wy+sh+9,ww,11,night?'#8a8478':'#e8e2d4');for(var x=wx;x<wx+ww;x+=10)px(c,x,wy+sh+9,1,11,night?'#7a7468':'#d4ccbc');
  [wx+56,wx+82].forEach(function(x){px(c,x,wy+wh-7,18,3,OUT);px(c,x+1,wy+wh-7,16,2,'#ffffff');px(c,x+14,wy+wh-11,4,4,OUT);px(c,x+15,wy+wh-10,2,3,'#ffffff');px(c,x+4,wy+wh-8,6,1,'#7ad0f0')});
  px(c,wx+46,wy+wh-30,1,22,OUT);px(c,wx+38,wy+wh-32,17,3,'#f4ecd8');px(c,wx+38,wy+wh-29,17,1,'#d8c8a8');palm(c,wx+ww-14,wy+wh-8,16);
  for(var x=wx;x<=wx+ww;x+=mull)px(c,x,wy-1,1,wh+2,fc);px(c,wx-1,wy-1,ww+2,1,fc);px(c,wx-1,wy+wh,ww+2,1,fc)}
function chand(c,cx,eve,f,an,G){px(c,cx,0,1,6,G);px(c,cx-10,6,21,2,G);px(c,cx-7,8,15,1,G);for(var x=cx-10;x<=cx+10;x+=2){var tw=eve&&(!an||(x+f)%4);px(c,x,9,1,2+(x%4?0:1),tw?'#ffffff':'#e0f0fa')}px(c,cx-1,12,3,2,'#ffffff');if(eve){c.fillStyle='rgba(255,236,190,.10)';c.fillRect(cx-30,70,61,10);c.fillRect(cx-20,80,41,8)}}
function goldMarble(c,L,R,base,vein,seam){px(c,L,70,R-L,26,base);line(c,L+10,72,L+40,90,vein);line(c,L+70,74,L+100,94,vein);line(c,L+118,71,L+150,86,vein);line(c,L+50,80,L+62,95,vein);for(var x=L+40;x<R;x+=40)px(c,x,70,1,26,seam);px(c,L,82,R-L,1,seam)}
// B1 화이트 마블 & 골드
PHX.B1={name:'화이트 마블 & 골드',out:bOut,room:function(c,L,R,t,eve,f,an,on){var G='#d8a84a',night=t==='night';
  rWall(c,L,R,'#f6f0e4','none');for(var x=4;x<40;x+=12){px(c,x,24,9,34,'#e8dfcc');px(c,x,24,9,1,G);px(c,x,57,9,1,G)}px(c,0,0,160,2,G);px(c,0,4,160,1,'#e8dfcc');
  rBase(c,L,R,'#e8dfcc');px(c,0,64,160,1,G);goldMarble(c,L,R,'#f2eee8','#d8d0c4','#e0c070');
  poolView(c,44,6,112,56,t,f,an,G,28);
  chand(c,92,eve,f,an,G);
  // marble bar island + pendant
  shape(c,[[4,58,30,23,'#f4f0ea'],[2,55,34,3,'#ffffff']]);px(c,4,62,30,1,G);px(c,4,78,30,1,G);line(c,8,64,18,76,'#d8d0c4');
  [10,26].forEach(function(x){px(c,x,0,1,32,G);px(c,x-2,32,5,3,G);if(eve){c.fillStyle='rgba(255,230,170,.18)';c.fillRect(x-4,35,9,18)}});
  px(c,8,48,3,7,'#3a7a4a');px(c,8,46,3,2,'#ffd84a');px(c,14,50,6,5,'#c8c8d0');px(c,15,47,1,3,'#3a7a4a');px(c,18,47,1,3,'#f4ecd8');
  [8,24].forEach(function(x){px(c,x,82,8,2,G);px(c,x+3,84,2,8,G);px(c,x+1,92,6,1,G)});
  rLaptop(c,22,46,on,f,an);
  // curved cream sofa gold legs + rug
  px(c,96,86,58,6,OUT);px(c,97,87,56,4,'#e8dcc4');for(var x=100;x<152;x+=6)px(c,x,88,3,1,'#d8c8a8');
  rSofa(c,108,64,42,'#f2e6d0');px(c,106,81,2,4,G);px(c,150,81,2,4,G);px(c,112,68,6,5,'#d8a84a');px(c,140,68,6,5,'#c8a0c8');
  px(c,120,82,18,2,OUT);px(c,121,82,16,1,'#ffffff');px(c,124,84,1,5,G);px(c,133,84,1,5,G);px(c,126,79,2,3,'#ff9ab0');px(c,130,78,3,4,'#f4f4f8');
  px(c,40,74,8,8,OUT);px(c,41,75,6,6,'#f4f0ea');px(c,41,75,6,1,G);for(var i=0;i<5;i++)disc(c,40+i*2,66-(i%2)*4,3,i%2?'#4a8a52':'#6aa86a')}};
// B2 월넛 & 브라스 리조트
PHX.B2={name:'월넛 & 브라스 리조트',out:bOut,room:function(c,L,R,t,eve,f,an,on){var G='#c89a4a',night=t==='night';
  rWall(c,L,R,'#5a3a26','none');for(var x=0;x<44;x+=4)px(c,x,0,1,64,'#4a2e1e');px(c,0,0,160,2,G);
  rBase(c,L,R,'#3e2618');px(c,0,64,160,1,G);px(c,L,70,R-L,26,'#d8c8b0');for(var y=74;y<96;y+=6)px(c,L,y,R-L,1,'#c4b294');for(var x=L+8;x<R;x+=24)px(c,x,70,1,26,'#c4b294');
  poolView(c,46,6,110,56,t,f,an,G,22);
  // brass pendant cluster
  b2Lamp(c,window.B2L||'L1',eve,f,an,G);
  // walnut bar with brass + bottles shelf
  px(c,0,2,46,3,'#4a2e1e');px(c,0,5,46,1,eve?'#ffd890':'#b8986a');if(eve){c.fillStyle='rgba(255,210,130,.20)';c.fillRect(0,6,46,3);c.fillStyle='rgba(255,210,130,.10)';c.fillRect(0,9,46,4)}
  whiskyShelf(c,eve,G);
  barPro(c,G);
  wineGlass(c,20,54);
  barStool(c,10,G);barStool(c,28,G);
  // rattan lounge + plants
  sofaQ2(c,106,62,36,['#2a2a30','#3e3e46','#5e5e68','#1e1e24','#141418','#c89a4a']);
  c.save();c.translate(-4,1);c.fillStyle='rgba(200,230,240,.42)';c.fillRect(113,84,30,3);px(c,112,83,32,1,G);px(c,112,87,32,1,G);px(c,112,84,1,3,G);px(c,143,84,1,3,G);px(c,114,84,9,1,'#ffffff');px(c,130,85,3,1,'#ffffff');[113,142].forEach(function(lx){px(c,lx,88,1,6,G)});px(c,113,93,30,1,G);px(c,124,81,6,3,OUT);px(c,125,82,4,2,'#f4f0ea');px(c,134,80,3,4,OUT);px(c,135,81,1,3,'#c8782a');c.restore();
  fiddleLeaf(c,50,G);
}};

function b2Lamp(c,k,eve,f,an,G){var W='#ffe8a0',Wd='#e8d8b0';
 if(k==='L1'){ // 황동 글로브 샹들리에
  var cx=96,cy=12;px(c,cx,0,1,cy,G);px(c,cx-1,cy-1,3,3,G);
  [[-12,-2],[-8,3],[-4,-4],[0,5],[4,-4],[8,3],[12,-2],[-14,4],[14,4]].forEach(function(d){line(c,cx,cy,cx+d[0],cy+d[1],G);disc(c,cx+d[0],cy+d[1],1,eve?W:Wd);px(c,cx+d[0],cy+d[1]-1,1,1,'#ffffff')});
  if(eve){c.fillStyle='rgba(255,226,150,.12)';c.fillRect(cx-26,70,53,9);c.fillRect(cx-16,79,33,6);c.fillStyle='rgba(255,226,150,.18)';[[-12,-2],[-8,3],[-4,-4],[0,5],[4,-4],[8,3],[12,-2],[-14,4],[14,4]].forEach(function(d){c.fillRect(cx+d[0]-2,cy+d[1]-2,5,5)})}}
 else if(k==='L2'){ // 롱 리니어 펜던트 + 유리 전구
  var y=20,x0=104,x1=152;[x0+4,x1-4].forEach(function(x){px(c,x,0,1,y,'#3e2618')});px(c,x0-1,y-1,x1-x0+3,4,OUT);px(c,x0,y,x1-x0+1,2,G);px(c,x0,y,x1-x0+1,1,'#e8c070');
  for(var x=x0+3;x<x1;x+=8){px(c,x,y+2,1,3,G);disc(c,x,y+7,2,eve?(an&&((x+f)%5===0)?'#fff4c0':W):'#f4ecd8');px(c,x-1,y+6,1,1,'#ffffff');px(c,x-2,y+5,5,1,'rgba(0,0,0,0)')}
  if(eve){c.fillStyle='rgba(255,226,150,.14)';c.fillRect(x0-4,70,x1-x0+8,10);c.fillRect(x0+4,80,x1-x0-8,6)}}
 else { // 매입 스팟 + 간접 조명
  [62,96,130].forEach(function(x){px(c,x-3,0,7,2,OUT);px(c,x-2,0,5,1,eve?W:'#c8b090');px(c,x-1,2,3,1,eve?'#fff4c0':'#a8906a');if(eve){c.fillStyle='rgba(255,226,150,.16)';c.fillRect(x-10,72,21,6);c.fillRect(x-6,78,13,4)}});
  [25,37].forEach(function(y){px(c,2,y,40,1,eve?'#ffe8a0':'#a88050');if(eve){c.fillStyle='rgba(255,210,120,.10)';c.fillRect(2,y-4,40,4)}});
  px(c,4,81,34,1,eve?'#ffe8a0':'#a88050');if(eve){c.fillStyle='rgba(255,226,150,.18)';c.fillRect(4,82,34,4)}}}

// B3 네이비 & 골드 나이트 라운지
PHX.B3={name:'네이비 & 골드 라운지',out:bOut,room:function(c,L,R,t,eve,f,an,on){var G='#e0b050',night=t==='night';
  rWall(c,L,R,'#1e2440','none');for(var x=4;x<40;x+=12){px(c,x,22,9,36,'#262c4c');px(c,x,22,9,1,G);px(c,x,57,9,1,G);px(c,x,22,1,36,G);px(c,x+8,22,1,36,G)}px(c,0,0,160,2,G);
  rBase(c,L,R,'#161a30');px(c,0,64,160,1,G);goldMarble(c,L,R,'#2a2e44','#3a3f5a','#c89a40');
  poolView(c,44,6,112,56,t,f,an,G,28);
  chand(c,92,eve,f,an,G);
  // gold-trim bar
  shape(c,[[4,58,30,23,'#12162a'],[2,55,34,3,G]]);px(c,4,66,30,1,G);px(c,4,74,30,1,G);if(eve){c.fillStyle='rgba(255,200,110,.14)';c.fillRect(4,79,30,3)}
  [[8,'#ffd84a'],[12,'#e8e8f0'],[16,'#c83a5a']].forEach(function(b){px(c,b[0],48,2,7,b[1]);px(c,b[0],46,2,2,OUT)});px(c,20,51,5,4,'#c8c8d0');px(c,22,48,1,3,'#3a7a4a');
  [8,24].forEach(function(x){px(c,x,82,8,2,G);px(c,x+3,84,2,8,G);px(c,x+1,92,6,1,G)});
  rLaptop(c,24,46,on,f,an);
  // velvet emerald sofa + gold table + rug
  px(c,96,86,58,6,OUT);px(c,97,87,56,4,'#3a2e4a');for(var x=100;x<152;x+=6)px(c,x,88,3,1,G);
  rSofa(c,108,64,42,'#2a6a5a');px(c,106,81,2,4,G);px(c,150,81,2,4,G);px(c,112,68,6,5,G);px(c,140,68,6,5,'#c8a0c8');
  px(c,120,82,18,2,OUT);px(c,121,82,16,1,G);px(c,124,84,1,5,G);px(c,133,84,1,5,G);px(c,126,79,2,3,'#ff9ab0');
  px(c,40,74,8,8,OUT);px(c,41,75,6,6,'#1e2440');px(c,41,75,6,1,G);for(var i=0;i<5;i++)disc(c,40+i*2,66-(i%2)*4,3,i%2?'#3e8a4c':'#5ab848')}};

PHX.L1={name:'황동 글로브 샹들리에',out:bOut,room:function(){window.B2L='L1';return PHX.B2.room.apply(this,arguments)}};
PHX.L2={name:'롱 리니어 펜던트',out:bOut,room:function(){window.B2L='L2';return PHX.B2.room.apply(this,arguments)}};
PHX.L3={name:'매입 스팟 + 벽 조명',out:bOut,room:function(){window.B2L='L3';return PHX.B2.room.apply(this,arguments)}};
delete PHX.B1;delete PHX.B2_;delete PHX.B3;

function whisky(c,x,by,k,liq,cap,lab){var A=liq,AH=dk(liq,1.25),AD=dk(liq,.78),GL='#f4ecd8';
  if(k==='tall'){px(c,x-1,by-12,6,13,OUT);px(c,x,by-8,4,8,A);px(c,x,by-8,4,1,AH);px(c,x+1,by-11,2,3,OUT);px(c,x+1,by-11,2,1,cap);px(c,x,by-5,4,3,lab);px(c,x,by-4,4,1,'#c89a4a');px(c,x,by-7,1,6,'rgba(255,255,255,.45)');px(c,x+3,by-8,1,8,AD)}
  else if(k==='dec'){px(c,x-1,by-9,7,10,OUT);px(c,x,by-7,5,7,A);px(c,x,by-7,5,1,AH);px(c,x+1,by-10,3,3,OUT);px(c,x+2,by-11,1,1,OUT);px(c,x+1,by-9,3,1,GL);px(c,x,by-6,1,5,'rgba(255,255,255,.5)');px(c,x+4,by-7,1,7,AD);px(c,x+1,by-3,3,1,lab)}
  else if(k==='round'){px(c,x-1,by-10,7,11,OUT);px(c,x,by-7,5,7,A);px(c,x+1,by-8,3,1,A);px(c,x,by-7,5,1,AH);px(c,x+2,by-10,1,2,cap);px(c,x,by-4,5,2,lab);px(c,x,by-6,1,4,'rgba(255,255,255,.45)');px(c,x+4,by-6,1,6,AD)}
  else if(k==='glass'){px(c,x-1,by-4,5,5,OUT);px(c,x,by-3,3,3,'#e8f0f4');px(c,x,by-2,3,2,liq);px(c,x,by-3,1,3,'#ffffff')}}
function whiskyShelf(c,eve,G){
  // walnut niche + brass shelves
  px(c,1,8,42,32,OUT);px(c,2,9,40,30,'#3a2416');for(var x=6;x<42;x+=6)px(c,x,9,1,30,'#33200f');
  
  px(c,1,22,42,2,OUT);px(c,2,22,40,1,G);px(c,1,38,42,2,OUT);px(c,2,38,40,1,G);
  whisky(c,5,21,'tall','#c8782a','#1e1e22','#efe2c4');whisky(c,12,21,'dec','#a8521e','#c89a4a','#c89a4a');whisky(c,20,21,'round','#e0a040','#7a1e1e','#1e2a3a');whisky(c,28,21,'tall','#8a3e18','#c89a4a','#1e1e22');whisky(c,35,21,'dec','#d08a3a','#c89a4a','#efe2c4');
  wineBottle(c,5,37,'#1e3a26','#7a1e2a','#efe2c4');wineBottle(c,13,37,'#2a1a20','#c89a4a','#efe2c4');wineBottle(c,21,37,'#1e3a26','#1e1e22','#c89a4a');wineBottle(c,29,37,'#3a1a24','#7a1e2a','#efe2c4');wineBottle(c,37,37,'#1e3a26','#c89a4a','#1e1e22')}

function barPro(c,G){var W='#5e3a22',WH='#7a4e30',WD='#3e2414',M='#f4f0ea',MV='#d8d2c8';
  // fluted walnut front
  px(c,3,57,38,25,OUT);px(c,4,58,36,23,W);for(var x=5;x<40;x+=3){px(c,x,59,1,21,WH);px(c,x+1,59,1,21,WD)}
  px(c,4,58,36,1,WD);px(c,4,79,36,1,G);px(c,4,80,36,1,dk(G,.8));
  // marble top with veins
  px(c,1,54,42,4,OUT);px(c,2,54,40,3,M);px(c,2,54,40,1,'#ffffff');line(c,6,55,14,56,MV);line(c,20,54,28,56,MV);line(c,32,55,38,54,MV);px(c,2,57,40,1,G);
  // brass foot rail
  px(c,4,74,36,1,G);px(c,6,73,1,2,G);px(c,37,73,1,2,G)}
function barStool(c,x,G){var L='#3a2a24',LH='#5a4038';
  px(c,x-1,62,12,4,OUT);px(c,x,62,10,3,L);px(c,x+1,62,8,1,LH);px(c,x,65,10,1,G);
  px(c,x+1,66,1,22,OUT);px(c,x+8,66,1,22,OUT);px(c,x+2,66,1,21,G);px(c,x+7,66,1,21,G);line(c,x+2,66,x+1,87,G);line(c,x+7,66,x+8,87,G);
  px(c,x+1,78,8,1,G);px(c,x,87,3,1,OUT);px(c,x+7,87,3,1,OUT)}

function sofaQ2(c,x,y,w,P){var C=P[0],L=P[1],H=P[2],S=P[3],D=P[4],LG=P[5];
  px(c,x,y-1,w,1,OUT);px(c,x-1,y,w+2,12,OUT);px(c,x,y,w,12,C);px(c,x,y,1,1,OUT);px(c,x+w-1,y,1,1,OUT);
  var n=3,cw=(w/n)|0;for(var i=0;i<n;i++){var cx=x+i*cw,ww=i===n-1?w-i*cw:cw;px(c,cx+1,y+1,ww-2,2,L);px(c,cx+3,y+1,ww-7,1,H);px(c,cx,y+9,ww,3,S);if(i)px(c,cx,y+1,1,11,D)}
  px(c,x-1,y+11,w+2,10,OUT);for(var i=0;i<n;i++){var cx=x+i*cw,ww=i===n-1?w-i*cw:cw;px(c,cx,y+12,ww,7,C);px(c,cx+1,y+12,ww-2,1,H);px(c,cx,y+13,ww,1,L);px(c,cx,y+18,ww,1,S);if(i)px(c,cx,y+12,1,7,D)}
  px(c,x,y+19,w,2,D);
  [x-5,x+w].forEach(function(ax,i){px(c,ax-1,y+5,7,17,OUT);px(c,ax,y+6,5,15,C);px(c,ax,y+6,5,1,H);px(c,ax,y+7,5,2,L);px(c,ax,y+18,5,3,S);px(c,i?ax:ax+4,y+9,1,9,D);px(c,ax+1,y+5,3,1,OUT)});
  [x-3,x+w+2].forEach(function(lx){px(c,lx-1,y+21,4,4,OUT);px(c,lx,y+21,2,3,LG)})}

function birdParadise(c,cx,G){var GL='#2e7a4a',GH='#4e9a5e',GD='#1e5a36';
  // leaves (paddle shaped)
  [[-7,-26,-1],[-3,-32,0],[3,-30,1],[7,-22,1],[-9,-18,-1],[1,-20,0]].forEach(function(l){var tx=cx+l[0],ty=86+l[1]-10;line(c,cx,76,tx,ty+6,GD);
    px(c,tx-2,ty-1,5,9,OUT);px(c,tx-1,ty,3,7,GL);px(c,tx-1,ty,1,7,GH);px(c,tx,ty+1,1,5,GD)});
  // flower
  px(c,cx+4,47,5,1,'#ff8a2a');px(c,cx+6,45,2,2,'#4a5ab8');px(c,cx+3,48,3,1,'#2e7a4a');
  // black planter with brass rim
  px(c,cx-7,75,15,14,OUT);px(c,cx-6,76,13,12,'#1e1e24');px(c,cx-6,76,13,1,G);px(c,cx-6,77,2,10,'#2e2e36');px(c,cx-6,87,13,1,'#141418')}

function rocksGlass(c,x,by,G){px(c,x-1,by-6,8,7,OUT);px(c,x,by-5,6,5,'#e8f0f4');px(c,x,by-3,6,3,'#c8782a');px(c,x,by-3,6,1,'#e0a040');px(c,x+1,by-4,3,2,'#f4fbff');px(c,x+2,by-4,1,1,'#ffffff');px(c,x,by-5,1,5,'#ffffff');px(c,x,by,6,1,'#cfd8de')}
function snakePlant(c,cx,G){var GL='#3e7a4a',GH='#6aa86a',GE='#c8c070';
  [[-4,-16],[-1,-21],[2,-18],[5,-14]].forEach(function(l){var x=cx+l[0],top=69+l[1];px(c,x-1,top-1,4,69-top+1,OUT);px(c,x,top,2,69-top,GL);px(c,x,top,1,69-top,GH);px(c,x+1,top+2,1,69-top-2,GE)});
  px(c,cx-7,68,15,14,OUT);px(c,cx-6,69,13,12,'#1e1e24');px(c,cx-6,69,13,1,G);px(c,cx-6,70,2,10,'#2e2e36')}

function wineBottle(c,x,by,glass,foil,lab){px(c,x-1,by-13,5,14,OUT);px(c,x,by-8,3,8,glass);px(c,x+1,by-11,1,3,glass);px(c,x+1,by-12,1,2,foil);px(c,x,by-12,3,1,OUT);px(c,x,by-5,3,3,lab);px(c,x,by-4,3,1,dk(lab,.8));px(c,x,by-8,1,6,'rgba(255,255,255,.35)');px(c,x-1,by-10,1,2,OUT);px(c,x+3,by-10,1,2,OUT)}
function wineGlass(c,x,by){px(c,x-1,by-9,7,5,OUT);px(c,x,by-8,5,3,'#e8f0f4');px(c,x,by-6,5,2,'#8a1e2e');px(c,x,by-6,5,1,'#b03040');px(c,x,by-8,1,3,'#ffffff');px(c,x+1,by-4,3,1,OUT);px(c,x+2,by-4,1,3,OUT);px(c,x+2,by-4,1,3,'#e8f0f4');px(c,x,by-1,5,1,OUT);px(c,x+1,by-1,3,1,'#e8f0f4')}
function fiddleLeaf(c,cx,G){var GL='#2e6a3e',GH='#4e8a52',GV='#1e4a2a';
  px(c,cx,54,1,15,'#5a3a24');
  [[-5,56,-1],[4,52,1],[-4,48,-1],[3,45,1],[0,42,0]].forEach(function(l){var x=cx+l[0],y=l[1];px(c,x-2,y-1,6,7,OUT);px(c,x-1,y,4,5,GL);px(c,x-1,y,4,1,GH);px(c,x,y+1,1,3,GH);px(c,x+1,y+1,1,4,GV);line(c,cx,y+5,x+1,y+4,'#5a3a24')});
  px(c,cx-6,68,13,14,OUT);px(c,cx-5,69,11,12,'#e8e2d8');px(c,cx-5,69,11,1,G);px(c,cx-5,70,2,10,'#f8f4ee');px(c,cx+4,70,1,10,'#c8c0b4')}
