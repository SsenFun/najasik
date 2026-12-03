
// ===== 전원주택 집 안 시안 J1~J5 =====
function gView(c,wx,wy,ww,wh,t,fc,mull,hz){var P=SKY[t],n=t==='night';px(c,wx-2,wy-2,ww+4,wh+4,OUT);
  for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(t==='day'){disc(c,wx+ww-9,wy+6,3,'#ffe06a');px(c,wx+6,wy+5,8,2,'#ffffff');px(c,wx+4,wy+7,12,1,'#ffffff')}
  else if(t==='dusk')disc(c,wx+ww-9,wy+wh-12,4,'#ff9a4a');
  else{disc(c,wx+ww-9,wy+6,3,'#f4ecd8');px(c,wx+ww-10,wy+5,1,1,'#d8d0c0');for(var i=0;i<Math.max(4,ww/8|0);i++)px(c,wx+((i*13+5)%(ww-4))+2,wy+((i*7+3)%Math.max(3,wh-16))+2,1,1,'#f4ecd8')}
  for(var x=0;x<ww;x++){var hh=9+Math.round(Math.sin((x+3)/7)*2);px(c,wx+x,wy+wh-hh,1,hh,n?'#24463a':t==='dusk'?'#6a8a5a':'#8ccc72')}
  [0.18,0.8].forEach(function(r,i){var tx=wx+Math.round(ww*r);if(tx>wx+3&&tx<wx+ww-3){px(c,tx,wy+wh-10,1,5,n?'#3a2a1e':'#6b4226');disc(c,tx,wy+wh-12,3+i%2,n?'#2a5a3a':'#3e8a4c')}});
  px(c,wx,wy+wh-5,ww,5,n?'#1e3a2a':'#3a7a3e');for(var q=wx;q<wx+ww;q+=4)px(c,q,wy+wh-6,3,1,n?'#2a4a34':'#4e9a4a');
  if(!n)for(var q=wx+2;q<wx+ww-1;q+=5)px(c,q,wy+wh-4+(q%2),1,1,['#ff8aa8','#ffd84a','#ffffff','#c8a0ff'][(q>>2)%4]);
  px(c,wx-1,wy-1,ww+2,1,fc);px(c,wx-1,wy+wh,ww+2,1,fc);px(c,wx-1,wy,1,wh,fc);px(c,wx+ww,wy,1,wh,fc);
  if(mull)for(var x=wx+mull;x<wx+ww-1;x+=mull)px(c,x,wy,1,wh,fc);if(hz)px(c,wx,wy+hz,ww,1,fc)}
function oakFloor(c,L,R,a,b){px(c,L,70,R-L,26,a);for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,b);for(var x=L+(i%2?8:22);x<R;x+=30)px(c,x,y-5,1,5,b)}}
function warmGlow(c,x,y,w,h,a){c.fillStyle='rgba(255,220,140,'+(a||.14)+')';c.fillRect(x,y,w,h)}
function floorLamp(c,x,eve,sh){px(c,x,40,1,44,OUT);px(c,x-3,84,7,2,OUT);px(c,x-5,32,11,1,OUT);px(c,x-6,33,13,7,OUT);px(c,x-5,33,11,6,eve?'#fff2c8':sh);px(c,x-4,33,9,1,eve?'#ffffff':dk(sh,1.15));if(eve)warmGlow(c,x-10,40,21,46,.10)}
function pot(c,x,y,col){px(c,x-1,y-1,10,9,OUT);px(c,x,y,8,7,col);px(c,x,y,8,1,dk(col,1.2))}
function leafy(c,x,y,n){var pts=[];for(var i=0;i<n;i++){var a=(i/(n-1)-.5)*2.2,lx=x+3+Math.round(Math.sin(a)*8),ly=y-3-Math.round(Math.cos(a)*9)-((i%2)*3);pts.push([lx,ly])}
  pts.forEach(function(p){line(c,x+3,y-1,p[0],p[1]+2,'#2f6e3c');line(c,x+4,y-1,p[0],p[1]+2,'#2f6e3c')});
  pts.forEach(function(p){disc(c,p[0],p[1],3,OUT)});pts.forEach(function(p,i){disc(c,p[0],p[1],2,i%2?'#4e9a4a':'#5fb86a');px(c,p[0]-1,p[1]-1,1,1,'#8ad07a')})}
function armchair(c,x,y,col,leg){var d=dk(col,.8);shape(c,[[x,y,18,9,d],[x,y+9,18,7,col],[x-2,y+6,3,10,d],[x+17,y+6,3,10,d]]);px(c,x+1,y+9,16,1,dk(col,1.2));px(c,x,y+17,2,4,leg||OUT);px(c,x+16,y+17,2,4,leg||OUT)}
function fireplaceW(c,x,y,w,h,an,f,body,mantle){px(c,x-1,y-1,w+2,h+1,OUT);px(c,x,y,w,h,body);px(c,x-3,y-3,w+6,3,OUT);px(c,x-2,y-2,w+4,1,mantle);
  var bx=x+5,bw=w-10,by=y+12,bh=h-12;px(c,bx-1,by-1,bw+2,bh+1,OUT);px(c,bx,by,bw,bh,'#2a1e18');px(c,bx,by,bw,1,dk(body,.85));
  var fl=an?f%3:0;[[bx+3,4],[bx+(bw>>1)-1,6],[bx+bw-6,4]].forEach(function(p,i){var hh=p[1]+((fl+i)%2);px(c,p[0],by+bh-hh,3,hh,'#ff7a3a');px(c,p[0]+1,by+bh-hh+2,1,hh-2,'#ffd84a')});px(c,bx+2,by+bh-1,bw-4,1,'#6b4226')}

// J1 화이트 웨인스코팅 거실
PHX.J1={name:'화이트 웨인스코팅 거실',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,L,0,R-L,70,'#f7f4ec');px(c,0,0,160,2,'#e4ddcc');px(c,L,40,R-L,25,'#ffffff');px(c,L,40,R-L,1,'#d8d0bc');px(c,L,41,R-L,1,'#ffffff');
  for(var x=L+4;x<R-14;x+=20){px(c,x,45,16,16,'#ece6d6');px(c,x+1,46,14,14,'#ffffff')}
  rBase(c,L,R,'#ffffff');oakFloor(c,L,R,'#d6a86e','#bc8c56');
  gView(c,48,8,58,28,t,'#ffffff',29,null);px(c,44,5,66,2,'#c8b8a0');px(c,44,7,5,34,'#e8dcc4');px(c,105,7,5,34,'#e8dcc4');px(c,44,7,1,34,'#d4c6aa');px(c,109,7,1,34,'#d4c6aa');
  fireplaceW(c,122,40,32,25,an,f,'#ffffff','#e4ddcc');
  px(c,131,20,14,12,OUT);px(c,132,21,12,10,'#c8b8a0');px(c,133,22,10,8,'#bfe0f0');px(c,133,27,10,3,'#8ccc72');px(c,127,30,2,6,'#f4ecd8');px(c,127,29,2,1,eve?'#ffd84a':'#e8dcc4');px(c,147,30,2,6,'#f4ecd8');px(c,147,29,2,1,eve?'#ffd84a':'#e8dcc4');
  armchair(c,8,64,'#4a7ac8','#8a5a32');floorLamp(c,34,eve,'#f4ecd8');
  rRug(c,48,86,66,'#e6edf4','#a8c0dc');
  shape(c,[[94,78,24,2,'#c8925a']]);px(c,96,80,2,8,'#a8723e');px(c,114,80,2,8,'#a8723e');rLaptop(c,99,69,on,f,an);
  if(eve)warmGlow(c,122,66,34,8,.12)}};

// J2 세이지 & 오크 서재
PHX.J2={name:'세이지 그린 & 오크',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,L,0,R-L,70,'#b4c8aa');for(var x=L+6;x<R;x+=8)px(c,x,38,1,27,'#a2b898');px(c,L,37,R-L,1,'#ffffff');px(c,0,0,160,2,'#ffffff');
  rBase(c,L,R,'#ffffff');oakFloor(c,L,R,'#d8b07a','#c09462');
  // arched window
  gView(c,52,10,44,32,t,'#ffffff',22,null);px(c,50,6,48,2,OUT);px(c,52,7,44,3,'#ffffff');
  // built-in oak shelf left
  shape(c,[[4,8,34,57,'#c8925a']]);for(var s=0;s<4;s++){var y=20+s*12;px(c,5,y,32,2,'#a8723e')}
  var BK=['#e8dcc4','#5a8a6a','#c86a50','#4a7ac8','#f2d27a','#8a6a9a'];for(var s=0;s<4;s++)for(var b=0,x=7;x<34;b++){var w=2+(b+s)%2,h=8-((b*3+s)%3);if(s===3&&b>3)break;px(c,x,20+s*12-h,w,h,BK[(b+s*2)%6]);x+=w+1}

  // desk right + pendant
  shape(c,[[110,60,42,3,'#c8925a']]);px(c,112,63,2,24,'#a8723e');px(c,148,63,2,24,'#a8723e');px(c,140,63,9,10,OUT);px(c,141,64,7,8,'#c8925a');px(c,141,68,7,1,'#a8723e');
  rLaptop(c,116,51,on,f,an);px(c,133,54,5,6,OUT);px(c,134,55,3,5,'#ffffff');px(c,134,55,3,1,'#5a8a6a');
  px(c,130,0,1,16,OUT);px(c,125,16,11,1,OUT);px(c,124,17,13,5,OUT);px(c,125,17,11,4,eve?'#fff2c8':'#ffffff');if(eve)warmGlow(c,116,22,30,38,.12);
  pot(c,146,78,'#ffffff');leafy(c,147,78,5);
  rRug(c,46,86,60,'#e8e0cc','#b4c8aa')}};

// J3 다락 경사천장
PHX.J3={name:'다락방 경사 천장',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){var n=t==='night';
  px(c,L,0,R-L,70,'#f8f5ee');
  for(var y=0;y<40;y++){var a=Math.round(48-y*1.2);px(c,0,y,a,1,'#ece4d4');px(c,160-a,y,a,1,'#ece4d4')}
  for(var y=0;y<40;y+=6){var a=Math.round(48-y*1.2);px(c,0,y,a,1,'#ddd2bc');px(c,160-a,y,a,1,'#ddd2bc')}
  line(c,0,40,48,0,'#a8784a');line(c,0,41,49,0,'#a8784a');line(c,112,0,160,40,'#a8784a');line(c,111,0,160,41,'#a8784a');
  px(c,48,0,64,3,'#a8784a');px(c,48,3,64,1,'#8a5a36');
  // round gable window
  var cx=80,cy=22;disc(c,cx,cy,15,OUT);for(var y=-14;y<=14;y++)for(var x=-14;x<=14;x++)if(x*x+y*y<=200){var P=SKY[t];px(c,cx+x,cy+y,1,1,P[Math.min(3,(y+14)*4/29|0)])}
  for(var x=-14;x<=14;x++){var hh=6+Math.round(Math.sin((x+20)/5)*2);for(var y=14-hh;y<=14;y++)if(x*x+y*y<=200)px(c,cx+x,cy+y,1,1,y>10?(n?'#1e3a2a':'#3a7a3e'):(n?'#24463a':'#8ccc72'))}
  if(t==='day')disc(c,cx+6,cy-6,2,'#ffe06a');else if(n){disc(c,cx+6,cy-6,2,'#f4ecd8');px(c,cx-7,cy-8,1,1,'#f4ecd8');px(c,cx-2,cy-11,1,1,'#f4ecd8')}
  for(var a=0;a<360;a+=3){var r=a*Math.PI/180;px(c,cx+Math.round(Math.cos(r)*14),cy+Math.round(Math.sin(r)*14),1,1,'#ffffff')}px(c,cx,cy-14,1,29,'#ffffff');px(c,cx-14,cy,29,1,'#ffffff');
  rBase(c,L,R,'#e4d8c2');oakFloor(c,L,R,'#e0bc88','#c89e6a');
  // daybed left under slope
  shape(c,[[4,66,40,10,'#c8925a']]);px(c,5,62,38,4,'#ffffff');px(c,5,62,38,1,'#e8e0d0');px(c,6,57,12,6,OUT);px(c,7,58,10,4,'#a8c0dc');px(c,20,58,10,5,OUT);px(c,21,59,8,3,'#f2d27a');px(c,26,63,17,3,'#4a7ac8');px(c,26,63,17,1,'#7aa0e0');px(c,6,77,2,6,'#a8723e');px(c,40,77,2,6,'#a8723e');
  // low shelf right + laptop
  shape(c,[[118,62,36,22,'#ffffff']]);px(c,119,72,34,1,'#e4ddcc');px(c,135,63,1,21,'#e4ddcc');[[121,'#c86a50'],[124,'#4a7ac8'],[127,'#f2d27a'],[130,'#5a8a6a']].forEach(function(b){px(c,b[0],64,2,7,b[1])});pot(c,140,74,'#e8dcc4');leafy(c,144,74,4);
  rLaptop(c,124,53,on,f,an);
  // pendant

  px(c,104,3,1,26,OUT);px(c,100,29,9,1,OUT);px(c,99,30,11,5,OUT);px(c,100,30,9,4,eve?'#fff2c8':'#a8784a');px(c,100,30,9,1,eve?'#ffffff':'#c8925a');if(eve)warmGlow(c,92,35,26,34,.12);
  rRug(c,48,86,60,'#f2ead8','#a8c0dc')}};

// J4 키친 다이닝
PHX.J4={name:'패밀리 키친 & 다이닝',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,L,0,R-L,70,'#faf7f0');px(c,0,0,160,2,'#e4ddcc');
  rBase(c,L,R,'#ffffff');oakFloor(c,L,R,'#d6a86e','#bc8c56');
  // kitchen left: subway tile + counter
  px(c,0,36,50,20,'#dfe9f4');for(var y=39;y<56;y+=3)px(c,0,y,50,1,'#c4d4e6');for(var y=36,i=0;y<56;y+=3,i++)for(var x=(i%2?3:0);x<50;x+=6)px(c,x,y,1,3,'#c4d4e6');
  px(c,0,10,50,2,'#c8925a');px(c,0,12,50,1,OUT);[[4,'#ffffff',5,7],[12,'#e8dcc4',4,6],[20,'#4a7ac8',5,6],[30,'#ffffff',4,7],[38,'#5a8a6a',5,5]].forEach(function(j){px(c,j[0],10-j[3],j[2],j[3],OUT);px(c,j[0]+1,11-j[3],j[2]-2,j[3]-1,j[1])});
  px(c,0,22,50,2,'#c8925a');px(c,0,24,50,1,OUT);px(c,6,17,8,5,OUT);px(c,7,18,6,4,'#ffffff');px(c,28,16,3,6,OUT);px(c,29,15,1,1,OUT);px(c,34,17,8,5,OUT);px(c,35,18,6,4,'#4a7ac8');
  shape(c,[[0,56,50,3,'#c8925a'],[0,59,50,27,'#ffffff']]);for(var x=16;x<50;x+=16)px(c,x,60,1,26,'#e4ddcc');[8,24,40].forEach(function(x){px(c,x-2,64,4,1,'#b4ac9c')});px(c,0,84,50,2,'#e4ddcc');
  px(c,18,50,12,6,OUT);px(c,19,51,10,5,'#c8c8d4');px(c,23,47,2,4,OUT);px(c,25,47,3,1,OUT);
  // window center
  gView(c,58,10,44,28,t,'#ffffff',22,null);px(c,56,40,48,2,'#ffffff');px(c,56,42,48,1,'#e4ddcc');px(c,90,34,7,6,OUT);px(c,91,35,5,5,'#ffffff');[[91,31],[93,29],[95,31]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  // dining right
  px(c,132,0,1,20,OUT);px(c,126,20,13,1,OUT);px(c,125,21,15,5,OUT);px(c,126,21,13,4,eve?'#fff2c8':'#4a7ac8');px(c,126,21,13,1,eve?'#ffffff':'#7aa0e0');if(eve)warmGlow(c,114,26,38,40,.12);
  shape(c,[[114,64,38,3,'#c8925a']]);px(c,131,67,4,18,'#a8723e');px(c,126,85,14,2,'#a8723e');
  [[104,0],[150,1]].forEach(function(p){var x=p[0],bk=p[1]?x+6:x;shape(c,[[bk,50,2,36,'#a8723e'],[x,70,8,2,'#c8925a'],[p[1]?x:x+6,72,2,14,'#a8723e']]);px(c,bk,52,2,1,'#c8925a');px(c,bk,58,2,1,'#c8925a')});
  rLaptop(c,118,55,on,f,an);px(c,140,58,6,6,OUT);px(c,141,59,4,5,'#ffffff');[[141,55],[143,54],[145,56]].forEach(function(p){px(c,p[0],p[1],1,4,'#5a8a6a');disc(c,p[0],p[1],1,'#ffd84a')});
  rRug(c,52,86,52,'#e6edf4','#a8c0dc')}};

// J5 선룸 가든 리빙
PHX.J5={name:'선룸 가든 리빙',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,L,0,R-L,70,'#ffffff');gView(c,6,6,148,44,t,'#ffffff',37,null);for(var x=6+37;x<154;x+=37)px(c,x-1,4,3,48,'#ffffff');
  px(c,0,0,160,4,'#ffffff');px(c,0,4,160,1,'#e4ddcc');px(c,L,52,R-L,13,'#f6f2ea');px(c,L,52,R-L,1,'#e4ddcc');
  rBase(c,L,R,'#e4ddcc');
  px(c,L,70,R-L,26,'#d89a72');for(var y=76;y<96;y+=7)px(c,L,y,R-L,1,'#c4865e');for(var y=70,i=0;y<96;y+=7,i++)for(var x=L+(i%2?6:0);x<R;x+=12)px(c,x,y,1,7,'#c4865e');
  // rattan armchair left
  var RT='#d8b47a',RD='#b8925a';shape(c,[[8,60,20,12,RT]]);for(var x=10;x<28;x+=3)px(c,x,61,1,11,RD);shape(c,[[6,70,24,6,RT]]);px(c,8,71,20,3,'#f4ecd8');px(c,8,76,2,8,RD);px(c,26,76,2,8,RD);px(c,12,64,8,6,OUT);px(c,13,65,6,4,'#4a7ac8');
  // big plants
  pot(c,34,76,'#c8764e');leafy(c,38,76,6);
  pot(c,146,76,'#c8764e');leafy(c,150,76,6);
  // rattan side table + laptop
  shape(c,[[110,74,26,2,RT]]);px(c,112,76,2,10,RD);px(c,132,76,2,10,RD);px(c,114,82,18,1,RD);rLaptop(c,114,65,on,f,an);px(c,128,69,5,5,OUT);px(c,129,70,3,4,'#ffffff');px(c,128,67,1,2,'#ff8aa8');px(c,131,66,1,3,'#ffd84a');
  if(eve){for(var x=10;x<150;x+=12){px(c,x,6,1,1,'#ffe8a0');px(c,x+6,8,1,1,'#ffe8a0')}warmGlow(c,6,6,148,4,.15)}
  rRug(c,46,86,60,'#f4ecd8','#d8b47a')}};

function curtainF(c,x,dir,y0,y1,tie,col){var D=dk(col,.86),H=dk(col,1.08);for(var y=y0;y<y1;y++){var w=y<tie?Math.round(10-(y-y0)*5/(tie-y0)):Math.round(5+(y-tie)*5/(y1-tie));
    var a=dir>0?x:x-w+1;px(c,a-1,y,w+2,1,OUT);for(var i=0;i<w;i++)px(c,a+i,y,1,1,((i+(y<tie?0:1))%3===1)?D:(i%3===0?H:col))}
  var tw=5;px(c,dir>0?x-1:x-tw,tie-1,tw+2,3,OUT);px(c,dir>0?x:x-tw+1,tie,tw,1,'#c8925a')}
function persianRug(c,x,y,w,h){var B='#7a1e24',F='#b8323a',C='#f0dcc0',N='#24345a',G='#e0a84a';
  for(var yy=y+1;yy<y+h-1;yy+=2){px(c,x-2,yy,2,1,C);px(c,x+w,yy,2,1,C)}
  px(c,x-1,y-1,w+2,h+2,OUT);px(c,x,y,w,h,B);px(c,x+2,y+2,w-4,h-4,C);px(c,x+3,y+3,w-6,h-6,F);
  for(var q=x+1;q<x+w-1;q+=3){px(c,q,y+1,1,1,G);px(c,q,y+h-2,1,1,G)}
  for(var yy=y+5;yy<y+h-4;yy+=3)for(var q=x+6+((yy-y)%2)*2;q<x+w-5;q+=5)px(c,q,yy,1,1,dk(F,.82));
  var cx=x+(w>>1),cy=y+(h>>1),r=Math.min(5,(h>>1)-3);for(var d=-r;d<=r;d++){var k=r-Math.abs(d);px(c,cx-k*2,cy+d,k*4+1,1,N)}
  for(var d=-r+2;d<=r-2;d++){var k=r-2-Math.abs(d);px(c,cx-k*2,cy+d,k*4+1,1,G)}px(c,cx-1,cy,3,1,F);
  [[x+6,y+5],[x+w-7,y+5],[x+6,y+h-6],[x+w-7,y+h-6]].forEach(function(p){px(c,p[0]-1,p[1],3,1,N);px(c,p[0],p[1]-1,1,3,N);px(c,p[0],p[1],1,1,G)})}
PHX.J1b={name:'화이트 웨인스코팅 거실 (수정)',out:PHX.A2t.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,L,0,R-L,70,'#f7f4ec');px(c,0,0,160,2,'#e4ddcc');px(c,L,40,R-L,25,'#ffffff');px(c,L,40,R-L,1,'#d8d0bc');px(c,L,41,R-L,1,'#ffffff');
  for(var x=L+4;x<R-14;x+=20){px(c,x,45,16,16,'#ece6d6');px(c,x+1,46,14,14,'#ffffff')}
  rBase(c,L,R,'#ffffff');oakFloor(c,L,R,'#d6a86e','#bc8c56');
  gView(c,50,9,54,28,t,'#ffffff',27,null);px(c,48,38,58,2,'#ffffff');px(c,48,40,58,1,'#d8d0bc');
  px(c,38,4,80,2,OUT);px(c,39,4,78,1,'#8a5a32');px(c,36,3,3,4,OUT);px(c,117,3,3,4,OUT);
  var CC=window.J1C||'#2f4f8a';curtainF(c,40,1,6,46,26,CC);curtainF(c,115,-1,6,46,26,CC);
  // fireplace down to floor
  fireplaceW(c,122,40,32,30,an,f,'#b86048','#e4ddcc');for(var y=42,i=0;y<70;y+=3,i++){var inFb=y>=51;for(var x=122;x<154;x++){if(inFb&&x>=126&&x<=149)continue;px(c,x,y,1,1,'#9a4a38')}for(var x=122+(i%2?2:5);x<154;x+=6){if(inFb&&x>=126&&x<=149)continue;px(c,x,y-2,1,2,'#9a4a38')}}px(c,122,40,32,1,'#c87058');px(c,119,70,38,4,OUT);px(c,120,70,36,3,'#ece6da');px(c,120,70,36,1,'#ffffff');
  px(c,127,30,2,6,'#f4ecd8');px(c,127,29,2,1,eve?'#ffd84a':'#e8dcc4');px(c,147,30,2,6,'#f4ecd8');px(c,147,29,2,1,eve?'#ffd84a':'#e8dcc4');[[131,'#5e7a3e',7],[133,'#c86a50',8],[135,'#e8dcc4',6]].forEach(function(b){px(c,b[0],37-b[2],2,b[2],b[1]);px(c,b[0],37-b[2],2,1,dk(b[1],1.2))});px(c,130,36,8,1,OUT);px(c,139,32,6,5,OUT);px(c,140,33,4,4,'#c8764e');px(c,140,33,4,1,'#e08a5e');[[140,30],[142,28],[144,30],[141,31]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  c.save();c.translate(0,-8);floorLamp(c,9,eve,'#f4ecd8');c.restore();sofaQ(c,23,50,28,['#4a7ac8','#5e8cd6','#7aa4e4','#3e68b0','#2e5490','#8a5a32']);
  persianRug(c,10,76,56,15);
  var T='#8a5a36',TH='#b07a4e',TD='#5e3a22';px(c,23,77,30,5,OUT);px(c,24,78,28,1,TH);px(c,24,79,28,1,T);px(c,24,80,28,1,TD);[25,49].forEach(function(lx){px(c,lx-1,82,4,7,OUT);px(c,lx,82,2,6,T);px(c,lx,82,1,6,TH)});px(c,27,85,22,2,OUT);px(c,28,85,20,1,T);[30,34,38].forEach(function(bx,i){px(c,bx,84,3,1,['#c86a50','#e8dcc4','#5e7a3e'][i])});
  rLaptop(c,31,68,on,f,an);px(c,46,72,4,5,OUT);px(c,47,73,2,4,'#ffffff');px(c,49,74,1,2,OUT);
  if(eve)warmGlow(c,122,66,34,8,.12)}};

PHX.J1c={name:'커튼 네이비',out:PHX.A2t.out,room:function(){window.J1C='#2f4f8a';PHX.J1b.room.apply(this,arguments);window.J1C=null}};
PHX.J1d={name:'커튼 올리브 그린',out:PHX.A2t.out,room:function(){window.J1C='#5e7a3e';PHX.J1b.room.apply(this,arguments);window.J1C=null}};
PHX.J1e={name:'커튼 머스타드',out:PHX.A2t.out,room:function(){window.J1C='#d09a2e';PHX.J1b.room.apply(this,arguments);window.J1C=null}};

PHX.J1f={name:'화이트 웨인스코팅 거실 · 올리브 커튼',out:PHX.A2t.out,room:PHX.J1d.room};
