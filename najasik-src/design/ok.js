
// ===== 2단계 옥탑방 시안 KA/KB/KC =====
function okBuilding(c,x,base,night,F,J,brick,Wd){var W=Wd||26,H=30,G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);
  if(brick)for(var y=base-H+2,i=0;y<base;y+=2,i++){px(c,x,y,W,1,J);for(var q=x+(i%2?2:0);q<x+W;q+=4)px(c,q,y-1,1,1,J)}
  for(var j=0;j<3;j++){var y=base-H+3+j*9;var ws=W>26?[x+4,x+19]:[x+3,x+16];ws.forEach(function(wx){if(j===2&&wx>x+10)return;px(c,wx-1,y-1,9,7,OUT);px(c,wx,y,7,5,litW(wx,y,night)?'#ffd96a':G);px(c,wx+3,y,1,5,OUT)})}
  var dx0=W>26?x+19:x+16;px(c,dx0,base-8,7,8,OUT);px(c,dx0+1,base-7,5,7,night?'#5a3a28':'#6b4226');px(c,dx0+5,base-4,1,1,'#e0a84a');
  // parapet
  var ov=W>26?1:2;px(c,x-ov,base-H-3,W+ov*2,3,OUT);px(c,x-ov+1,base-H-2,W+ov*2-2,1,night?'#9a9aa0':'#e8e6e0')}
function okTank(c,x,y,night){px(c,x-1,y-1,8,9,OUT);px(c,x,y,6,8,night?'#3a5a9a':'#4a8ad8');px(c,x,y,6,1,night?'#5a7aba':'#7ab0f0');px(c,x+1,y+3,4,1,night?'#2a4a8a':'#3a7ac8');px(c,x+2,y-2,2,1,OUT);px(c,x,y+8,1,2,OUT);px(c,x+5,y+8,1,2,OUT)}
function okLights(c,x0,x1,y,sag,eve,an,f){var bc=['#ffd96a','#ff9a7a','#fff2c8'];for(var x=x0,i=0;x<=x1;x++,i++){var yy=y+Math.round(Math.sin((x-x0)/(x1-x0)*Math.PI)*sag);px(c,x,yy,1,1,OUT);if(i%4===2){var lit=eve&&(!an||((i>>2)+f)%4!==0);px(c,x,yy+1,1,1,lit?bc[(i>>2)%3]:'#c8c0b0')}}}
function okLaundry(c,x0,x1,y,night){px(c,x0,y-6,1,8,OUT);px(c,x1,y-6,1,8,OUT);px(c,x0,y-6,x1-x0+1,1,night?'#8a8a90':'#c8c8c4');
  [[x0+2,'#ffffff',4],[x0+7,'#e8a04a',3],[x0+11,'#8aa8c8',4]].forEach(function(p){if(p[0]+p[2]<x1){px(c,p[0]-1,y-5,p[2]+2,p[2]+1,OUT);px(c,p[0],y-5,p[2],p[2],night?dk(p[1],.6):p[1])}})}
function okHut(c,x,base,w,h,wall,roof,night,door){px(c,x-1,base-h-1,w+2,h+1,OUT);px(c,x,base-h,w,h,wall);for(var q=x+3;q<x+w;q+=3)px(c,q,base-h,1,h,dk(wall,.92));
  px(c,x-2,base-h-3,w+4,3,OUT);px(c,x-1,base-h-2,w+2,1,roof);px(c,x+2,base-h+2,5,4,OUT);px(c,x+3,base-h+3,3,2,night?'#ffd96a':'#a8cce4');
  if(door){px(c,x+w-6,base-7,5,7,OUT);px(c,x+w-5,base-6,3,6,door)}}

// 공통: 옥상 방수 초록 바닥 (외관 꼭대기)
function okDeck(c,x,w,y,night){px(c,x,y,w,1,night?'#2a5a44':'#4aa878')}

// KA 붉은 벽돌 + 초록 옥상 + 빨래줄
PHX.KA={name:'초록 옥상 · 빨래줄',
 out:function(c,x,base,night,blink){var top=base-33;
  okBuilding(c,x,base,night,night?'#7a4a40':'#b85a44',night?'#5a3a34':'#9a4a38',true);
  okHut(c,x+1,top,15,11,night?'#a8a8ac':'#f2f2ee',night?'#3a5a8a':'#4a7ac8',night,night?'#5a5a62':'#8a8e98');
  okTank(c,x+19,top-9,night);okLaundry(c,x+17,x+25,top-1,night);
  if(night){okLights(c,x-1,x+27,top-14,3,true,true,0)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  // slanted ceiling sides
  px(c,L,0,R-L,70,'#f6f1e8');for(var y=0;y<26;y++){var a=26-y;px(c,0,y,a,1,'#e8dfd0');px(c,160-a,y,a,1,'#e8dfd0')}line(c,0,26,26,0,'#c8a882');line(c,134,0,160,26,'#c8a882');
  px(c,26,0,108,2,'#c8a882');for(var x=40;x<134;x+=24)px(c,x,0,3,4,'#b8966e');
  rBase(c,L,R,'#e2d6c0');oakFloor(c,L,R,'#cfa070','#b48652');
  okLights(c,28,132,8,5,eve,an,f);
  // aluminum sliding window (옥탑 특유)
  rWindow(c,62,16,40,26,t,'roofs','#c8ccd4');px(c,82,16,1,26,'#9aa0ac');px(c,60,43,44,2,OUT);px(c,61,43,42,1,'#d8dce4');
  // low bed left
  px(c,2,66,40,12,OUT);px(c,3,67,38,4,'#ffffff');px(c,3,71,38,6,'#c8a882');px(c,3,71,38,1,'#e0c4a0');px(c,4,63,11,5,OUT);px(c,5,64,9,3,'#ffffff');px(c,18,66,23,5,'#e8a04a');px(c,18,66,23,1,'#f4c07a');px(c,3,77,38,1,'#a8865e');
  px(c,6,30,14,18,OUT);px(c,7,31,12,16,'#f4ecd8');px(c,8,34,10,8,'#7cc6ee');px(c,8,40,10,2,'#5fb86a');
  // guitar
  disc(c,46,80,4,OUT);disc(c,46,80,3,'#d08a4a');disc(c,46,74,3,OUT);disc(c,46,74,2,'#d08a4a');disc(c,46,79,1,OUT);px(c,45,56,2,16,'#6b4226');px(c,44,54,4,3,OUT);
  // desk right
  shape(c,[[114,62,40,2,'#c8925a']]);px(c,116,64,2,20,'#a8723e');px(c,150,64,2,20,'#a8723e');rLaptop(c,120,53,on,f,an);px(c,138,57,5,5,OUT);px(c,139,58,3,4,'#ffffff');
  px(c,146,48,1,14,OUT);line(c,146,48,142,45,OUT);px(c,140,44,5,3,OUT);px(c,141,45,3,1,eve?'#fff2c8':'#e8a04a');if(eve)warmGlow(c,134,48,18,14,.15);
  pot(c,110,76,'#c8764e');[[112,72],[114,70],[116,72],[113,73]].forEach(function(p){disc(c,p[0],p[1],2,'#5fb86a')});
  px(c,52,84,48,9,OUT);px(c,53,85,46,7,'#e8a04a');px(c,55,87,42,3,'#f4c07a');for(var q=56;q<96;q+=4)px(c,q,88,2,1,'#c86a3a')}};

// KB 화이트 패널 옥탑 + 텃밭 + 문 너머 옥상
PHX.KB={name:'옥상 문 · 평상 감성',
 out:function(c,x,base,night,blink){var top=base-33;
  okBuilding(c,x-2,base,night,night?'#a89a88':'#e8dcc4',null,false,30);
  okHut(c,x+1,top,16,11,night?'#a8a8ac':'#f4f4f0',night?'#2a6a5a':'#3a9a7a',night,'#6b4226');
  okTank(c,x+19,top-9,night);
  [[x+19,'#5fb86a'],[x+23,'#ff6a5a']].forEach(function(p){px(c,p[0]-1,top-4,4,4,OUT);px(c,p[0],top-3,2,3,'#c8764e');disc(c,p[0]+1,top-5,1,p[1]==='#ff6a5a'?'#5fb86a':'#4e9a4a');if(p[1]==='#ff6a5a')px(c,p[0]+1,top-5,1,1,p[1])});
  okRail(c,x-2,x+28,top,night);if(night)okLights(c,x-1,x+27,top-14,3,true,true,0)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];
  px(c,L,0,R-L,70,'#f8f6f0');px(c,0,0,160,3,'#e4ddd0');px(c,0,3,160,1,'#d4ccbc');rBase(c,L,R,'#e4ddd0');
  px(c,L,70,R-L,26,'#d8c8a8');for(var y=78;y<96;y+=8)px(c,L,y,R-L,1,'#c8b896');
  // glass door to rooftop (right): sky + green deck + railing + tank + pyeongsang
  var dx=108,dw=46,dy=8,dh=62;px(c,dx-2,dy-2,dw+4,dh+2,OUT);for(var y=0;y<dh;y++)px(c,dx,dy+y,dw,1,P[Math.min(3,y*4/40|0)]);
  if(t==='day')disc(c,dx+dw-8,dy+7,3,'#ffe06a');else if(t==='dusk')disc(c,dx+dw-10,dy+30,4,'#ff9a4a');else{disc(c,dx+dw-8,dy+7,3,'#f4ecd8');[[4,6],[14,12],[24,4],[34,16]].forEach(function(s){px(c,dx+s[0],dy+s[1],1,1,'#f4ecd8')})}
  for(var i=0,x=dx;x<dx+dw;i++){var bw=Math.min(5+(i%3),dx+dw-x),bh=8+(i*7)%10;px(c,x,dy+40-bh,bw,bh,night?'#262a5a':'#b4bccc');if(night&&bw>2)px(c,x+1,dy+42-bh,1,1,'#ffd96a');x+=bw+1}
  px(c,dx,dy+40,dw,dh-40,night?'#24503e':'#4aa878');px(c,dx,dy+40,dw,1,night?'#2e6a50':'#6ac890');
  for(var q=dx;q<dx+dw;q+=4)px(c,q,dy+33,1,7,night?'#6a6a72':'#c8c8cc');px(c,dx,dy+33,dw,1,night?'#6a6a72':'#c8c8cc');
  okTank(c,dx+34,dy+28,night);
  px(c,dx+4,dy+48,22,3,OUT);px(c,dx+5,dy+48,20,2,'#c8925a');px(c,dx+6,dy+51,2,5,OUT);px(c,dx+22,dy+51,2,5,OUT);
  okLights(c,dx,dx+dw-1,dy+14,4,eve,an,f);
  px(c,dx+(dw>>1),dy,1,dh,'#c8ccd4');px(c,dx-1,dy-1,dw+2,1,'#c8ccd4');px(c,dx+(dw>>1)-3,dy+30,2,4,'#8a8e98');
  // bed + shelf left
  px(c,2,64,44,14,OUT);px(c,3,65,42,4,'#ffffff');px(c,3,69,42,8,'#c8925a');px(c,3,69,42,1,'#e0b07a');px(c,4,61,12,5,OUT);px(c,5,62,10,3,'#ffffff');px(c,19,64,26,5,'#3a9a7a');px(c,19,64,26,1,'#6ac0a0');
  px(c,4,30,40,2,OUT);px(c,5,30,38,1,'#c8925a');[[7,'#e8dcc4',6],[10,'#c86a50',5],[13,'#4a7ac8',6]].forEach(function(b){px(c,b[0],30-b[2],2,b[2],b[1])});pot(c,30,22,'#ffffff');[[32,19],[34,17],[36,19]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  rWindow(c,56,14,34,22,t,'roofs','#ffffff');
  // low table with laptop
  shape(c,[[66,80,26,2,'#c8925a']]);px(c,68,82,2,6,'#a8723e');px(c,88,82,2,6,'#a8723e');rLaptop(c,72,71,on,f,an);
  px(c,48,84,60,9,OUT);px(c,49,85,58,7,'#e8dcc4');for(var q=51;q<105;q+=6)px(c,q,87,3,3,'#3a9a7a')}};

// KC 노을 감성 큰 창
PHX.KC={name:'노을 창 · 다락 감성',
 out:function(c,x,base,night,blink){var top=base-33;
  okBuilding(c,x,base,night,night?'#6a6a72':'#a8a8a8',night?'#5a5a62':'#949494',false);
  for(var y=base-28;y<base;y+=6)px(c,x,y,26,1,night?'#5a5a62':'#949494');
  okHut(c,x+3,top,18,12,night?'#8a6a50':'#c8a070',night?'#4a3a2a':'#6b4226',night,'#5a3a28');
  okTank(c,x-1,top-9,night);
  if(night){okLights(c,x+1,x+25,top-15,3,true,true,0);c.fillStyle='rgba(255,220,140,.25)';c.fillRect(x+4,top-11,6,5)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2e8d8');for(var y=0;y<30;y++){var a=30-y;px(c,160-a*2,y,a*2,1,'#e4d4bc')}line(c,100,0,160,30,'#a8784a');line(c,101,0,160,29,'#a8784a');
  rBase(c,L,R,'#c8a882');oakFloor(c,L,R,'#b8865a','#9a6c42');
  rvView(c,12,10,62,40,t,'#a8784a',31);px(c,10,51,66,3,OUT);px(c,11,51,64,2,'#c8925a');
  pot(c,14,43,'#c8764e');leafy(c,17,43,4);
  // floor mattress + cushions
  px(c,4,74,44,9,OUT);px(c,5,75,42,3,'#ffffff');px(c,5,78,42,4,'#e8dcc4');px(c,6,71,12,5,OUT);px(c,7,72,10,3,'#f4ecd8');px(c,22,74,25,4,'#c86a50');px(c,22,74,25,1,'#e08a6e');
  // record player on low cabinet right
  shape(c,[[112,60,42,24,'#c8925a']]);px(c,133,61,1,23,'#a8723e');px(c,120,70,6,1,'#a8723e');px(c,140,70,6,1,'#a8723e');
  px(c,116,54,22,6,OUT);px(c,117,55,20,4,'#3a2a20');disc(c,124,56,3,OUT);disc(c,124,56,2,'#2a2a2a');px(c,124,56,1,1,'#c86a50');line(c,134,55,128,57,'#c8c8cc');
  [[141,'#f2d27a',7],[144,'#c86a50',6],[147,'#4a7ac8',7],[150,'#e8dcc4',5]].forEach(function(b){px(c,b[0],60-b[2],2,b[2],b[1])});
  px(c,96,0,1,22,OUT);disc(c,96,25,3,OUT);disc(c,96,25,2,eve?'#fff2c8':'#e8dcc4');if(eve)warmGlow(c,84,30,26,40,.10);
  rLaptop(c,30,66,on,f,an);
  px(c,52,85,40,8,OUT);px(c,53,86,38,6,'#d8c098');for(var q=55;q<89;q+=4)px(c,q,88,2,1,'#a8784a')}};

function okRail(c,x0,x1,top,night){var B=window.OKR||'#9aa0aa',M=night?dk(B,.7):B,H=night?dk(B,.9):dk(B,1.3);
  px(c,x0,top-5,x1-x0,1,OUT);px(c,x0,top-4,x1-x0,1,H);
  for(var q=x0;q<x1;q+=4)px(c,q,top-3,1,3,M);px(c,x0,top-5,1,5,OUT);px(c,x1-1,top-5,1,5,OUT)}

function okv(col){return {name:'',out:function(){window.OKR=col;PHX.KB.out.apply(this,arguments);window.OKR=null},room:PHX.KB.room}}
PHX.KR1=okv('#3a8a6a');PHX.KR1.name='그린';
PHX.KR2=okv('#3a3a40');PHX.KR2.name='블랙';
PHX.KR3=okv('#a8724a');PHX.KR3.name='브라운';

PHX.KB2={name:'KB · 빈티지 집 안',out:PHX.KR2.out,room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t],WD='#7a4a2a',WH='#9a6a42',MU='#c89a3a',RD='#a8503a',TE='#4a8080';
  // wallpaper + wainscot
  px(c,L,0,R-L,70,'#efe2c4');
  px(c,L,46,R-L,19,WH);for(var x=L+10;x<R;x+=12)px(c,x,48,1,16,WD);px(c,L,45,R-L,1,WD);px(c,L,46,R-L,1,'#b8885a');
  px(c,0,0,160,3,'#d8c49a');px(c,0,3,160,1,WD);rBase(c,L,R,WD);
  px(c,L,70,R-L,26,'#a87848');for(var y=75,i=0;y<96;y+=5,i++){px(c,L,y,R-L,1,'#8a5c34');for(var x=L+(i%2?6:20);x<R;x+=28)px(c,x,y-4,1,4,'#8a5c34')}for(var x=L+12;x<R;x+=40)px(c,x,72,10,1,'#b88a58');
  // wooden french door to rooftop (right)
  var dx=110,dw=44,dy=8,dh=62;px(c,dx-4,dy-4,dw+8,dh+4,OUT);px(c,dx-3,dy-3,dw+6,dh+3,WD);px(c,dx-3,dy-3,dw+6,1,WH);
  for(var y=0;y<dh;y++)px(c,dx,dy+y,dw,1,P[Math.min(3,y*4/40|0)]);
  if(t==='day')disc(c,dx+dw-8,dy+7,3,'#ffe06a');else if(t==='dusk')disc(c,dx+dw-10,dy+30,4,'#ff9a4a');else{disc(c,dx+dw-8,dy+7,3,'#f4ecd8');[[4,6],[14,12],[26,4],[34,16]].forEach(function(s){px(c,dx+s[0],dy+s[1],1,1,'#f4ecd8')})}
  for(var i=0,x=dx;x<dx+dw;i++){var bw=Math.min(5+(i%3),dx+dw-x),bh=8+(i*7)%10;px(c,x,dy+40-bh,bw,bh,night?'#262a5a':'#b4bccc');if(night&&bw>2)px(c,x+1,dy+42-bh,1,1,'#ffd96a');x+=bw+1}
  px(c,dx,dy+40,dw,dh-40,night?'#24503e':'#4aa878');px(c,dx,dy+40,dw,1,night?'#2e6a50':'#6ac890');
  for(var q=dx;q<dx+dw;q+=4)px(c,q,dy+34,1,6,'#3a3a40');px(c,dx,dy+33,dw,1,'#3a3a40');okTank(c,dx+32,dy+27,night);
  px(c,dx+4,dy+48,20,3,OUT);px(c,dx+5,dy+48,18,2,'#c8925a');px(c,dx+6,dy+51,2,5,OUT);px(c,dx+20,dy+51,2,5,OUT);
  okLights(c,dx,dx+dw-1,dy+14,4,eve,an,f);
  for(var q=dx+11;q<dx+dw;q+=11)px(c,q,dy,1,dh,WD);px(c,dx+21,dy,2,dh,WD);for(var y=dy+15;y<dy+dh;y+=15)px(c,dx,y,dw,1,WD);px(c,dx+18,dy+32,2,3,MU);px(c,dx+24,dy+32,2,3,MU);
  // small window: sky only, tucked under ceiling
  var wy=10;px(c,58,wy,34,26,OUT);for(var y=0;y<22;y++)px(c,60,wy+2+y,30,1,P[Math.min(3,y*4/22|0)]);if(t==='day'){px(c,64,wy+5,8,2,'#ffffff');px(c,62,wy+7,12,1,'#ffffff');px(c,78,wy+11,7,2,'#ffffff')}else if(night){[[63,wy+4],[70,wy+9],[80,wy+5],[86,wy+12],[75,wy+3]].forEach(function(q){px(c,q[0],wy+2+q[1],1,1,'#f4ecd8')})}
  px(c,59,wy+1,32,1,'#f4ecd8');px(c,59,wy+24,32,1,'#f4ecd8');px(c,59,wy+1,1,24,'#f4ecd8');px(c,90,wy+1,1,24,'#f4ecd8');px(c,75,wy+2,1,22,'#f4ecd8');px(c,57,wy+26,36,2,OUT);px(c,58,wy+26,34,1,WH);
  px(c,54,wy-3,42,2,OUT);px(c,55,wy-3,40,1,WD);var CU=window.OKC||MU;curtainF(c,55,1,wy-1,wy+28,wy+14,CU);curtainF(c,94,-1,wy-1,wy+28,wy+14,CU);
  // wall shelf with clock + books
  c.save();c.translate(-10,0);  px(c,16,30,38,3,OUT);px(c,17,30,36,1,WH);px(c,17,31,36,1,WD);px(c,20,33,2,4,OUT);px(c,48,33,2,4,OUT);
  px(c,21,20,11,10,OUT);px(c,22,21,9,9,'#b8885a');disc(c,26,25,3,'#f4ecd8');px(c,26,23,1,3,OUT);px(c,26,25,2,1,OUT);px(c,22,29,2,1,OUT);px(c,29,29,2,1,OUT);px(c,25,19,3,1,OUT);
  [[36,RD,9],[39,MU,8],[42,TE,9],[45,'#f2e6c8',7]].forEach(function(bk){px(c,bk[0]-1,30-bk[2]-1,4,bk[2]+1,OUT);px(c,bk[0],30-bk[2],2,bk[2],bk[1]);px(c,bk[0],30-bk[2]+2,2,1,dk(bk[1],.8))});c.restore();
  // clean wooden bed
  c.save();c.translate(2,-6);
  px(c,1,56,5,28,OUT);var BF=window.OKB||WH;px(c,2,57,3,26,BF);px(c,2,57,3,1,dk(BF,1.2));
  px(c,3,64,41,15,OUT);px(c,4,65,39,4,'#faf6ec');px(c,5,61,12,5,OUT);px(c,6,62,10,3,'#ffffff');px(c,18,64,25,6,'#b8402e');px(c,18,64,25,1,'#d4604a');px(c,18,69,25,1,'#8a2e20');
  px(c,4,70,39,8,BF);px(c,4,70,39,1,dk(BF,1.2));px(c,4,77,39,1,dk(BF,.75));px(c,5,79,2,5,OUT);px(c,40,79,2,5,OUT);c.restore();
  // suitcase stack + fringe lamp
  c.save();c.translate(24,-8);shape(c,[[46,74,12,8,'#8a5232'],[47,67,10,7,'#c8925a']]);px(c,46,77,12,1,'#5a3420');px(c,51,73,2,1,MU);px(c,47,70,10,1,'#a8723e');px(c,51,66,2,1,MU);
  px(c,51,58,2,9,OUT);px(c,47,54,10,5,OUT);px(c,48,54,8,4,eve?'#ffe8a8':MU);for(var x=48;x<56;x+=2)px(c,x,58,1,2,eve?'#e8c070':'#a87a2a');c.restore();
  // vintage round tripod side table
  px(c,83,57,26,3,OUT);px(c,84,57,24,1,'#c8925a');px(c,84,58,24,1,WH);px(c,95,60,2,8,OUT);px(c,95,60,1,7,WH);line(c,95,67,89,71,OUT);line(c,96,67,102,71,OUT);px(c,95,68,2,3,OUT);
  rLaptop(c,88,48,on,f,an);px(c,103,52,4,5,OUT);px(c,104,53,2,4,'#ffffff');
  // kilim rug
  px(c,46,85,62,8,OUT);px(c,47,86,60,6,RD);px(c,47,86,60,1,'#c86a4a');for(var q=49;q<105;q+=8){px(c,q,88,4,2,MU);px(c,q+4,87,2,4,TE)}for(var yy=86;yy<92;yy+=2){px(c,45,yy,1,1,'#f2e6c8');px(c,108,yy,1,1,'#f2e6c8')}}};

function okb(col,n){return {name:n,out:PHX.KR2.out,room:function(){window.OKB=col;PHX.KB2.room.apply(this,arguments);window.OKB=null}}}
PHX.KB3=okb('#e8dcc0','아이보리');PHX.KB4=okb('#d0a066','허니 오크');PHX.KB5=okb('#3a3a40','차콜 블랙');

function okc(col,n){return {name:n,out:PHX.KR2.out,room:function(){window.OKB='#e8dcc0';window.OKC=col;PHX.KB2.room.apply(this,arguments);window.OKB=null;window.OKC=null}}}
PHX.KC0=okc(null,'머스타드');PHX.KC1=okc('#8a9a6a','세이지 그린');PHX.KC2=okc('#6a88a8','더스티 블루');PHX.KC3=okc('#c87a5a','테라코타');

PHX.KF={name:'옥탑방 최종',out:PHX.KR2.out,room:function(){window.OKB='#e8dcc0';window.OKC='#6a88a8';PHX.KB2.room.apply(this,arguments);window.OKB=null;window.OKC=null}};
