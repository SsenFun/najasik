var PHX=window.PHX={};
function gable(c,x,y,w,h,col,hi){for(var r=0;r<h;r++){var hw=Math.round(w/2*r/h);px(c,x+w/2-hw-1,y+r,hw*2+2,1,OUT);px(c,x+w/2-hw,y+r,hw*2,1,r%3===0?hi:col)}px(c,x-2,y+h,w+4,2,OUT)}
function win4(c,x,y,w,h,night,col){px(c,x-1,y-1,w+2,h+2,col||OUT);px(c,x,y,w,h,night?'#ffd96a':'#9fd3ef');px(c,x+(w>>1),y,1,h,col||OUT);px(c,x,y+(h>>1),w,1,col||OUT);if(!night)px(c,x,y,1,1,'#ffffff')}
function picket(c,x0,x1,base){for(var x=x0;x<x1;x+=3){px(c,x,base-7,2,7,OUT);px(c,x,base-6,1,6,'#f8f6f0');px(c,x,base-7,1,1,OUT)}px(c,x0,base-5,x1-x0,1,'#d8d4c8');px(c,x0,base-3,x1-x0,1,'#d8d4c8')}
function flowers(c,x0,x1,base){for(var x=x0;x<x1;x+=3){px(c,x,base-3,1,3,'#3e8a4c');px(c,x,base-4,1,1,['#ff6a8a','#ffd84a','#ffffff','#c88aff'][(x>>1)%4])}}
// A 하얀 목조 2층 주택
PHX.A={name:'하얀 목조 2층집',out:function(c,x,base,night){var W=36,WD=night?'#b8b4c8':'#f6f2e8',SD=night?'#a8a4b8':'#e2dccc';
  box(c,x+2,base-26,W-4,26,WD);for(var y=base-24;y<base;y+=3)px(c,x+2,y,W-4,1,SD);
  gable(c,x,base-40,W,14,'#3e5a8a','#4e6a9a');px(c,x+W-10,base-44,4,8,OUT);px(c,x+W-9,base-43,2,7,'#8a5a3a');
  win4(c,x+13,base-37,8,6,night);win4(c,x+5,base-22,8,7,night);win4(c,x+23,base-22,8,7,night);
  px(c,x+15,base-12,7,12,OUT);px(c,x+16,base-11,5,11,'#3e5a8a');px(c,x+20,base-6,1,1,'#ffd84a');
  px(c,x-1,base-14,W+2,2,OUT);px(c,x,base-14,W,1,'#8a5a3a');[x+1,x+W-3].forEach(function(q){px(c,q,base-12,2,12,'#f8f6f0')});
  flowers(c,x+3,x+13,base);flowers(c,x+24,x+W-2,base);picket(c,x-4,x+13,base);picket(c,x+23,x+W+4,base)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f6f2e8');for(var x=L;x<R;x+=6)px(c,x,0,1,64,'#e6e0d0');px(c,0,0,160,3,'#c8a070');
  rBase(c,L,R,'#e6e0d0');rFloor(c,L,R,'wood2');
  rWindow(c,56,10,60,36,t,'hills','#f8f6f0');px(c,52,7,68,3,'#c8a070');[[48,7],[118,7]].forEach(function(p){px(c,p[0],p[1],6,44,'#f0d8a0');px(c,p[0],p[1],6,1,OUT)});
  // fireplace white brick right
  px(c,124,22,34,48,OUT);px(c,125,23,32,47,'#f2eee6');for(var y=26;y<68;y+=4)for(var x=126+((y>>2)%2)*3;x<156;x+=6)px(c,x,y,5,1,'#ddd6c8');px(c,122,20,38,3,'#c8a070');
  px(c,132,44,18,24,OUT);px(c,133,45,16,22,'#2a1e18');var fl=an?f%3:0;[[136,58,5],[141,55,7],[146,58,4]].forEach(function(p,i){var h=p[2]+((fl+i)%2);px(c,p[0],p[1]+8-h,3,h,'#ff7a3a');px(c,p[0]+1,p[1]+10-h,1,h-2,'#ffd84a')});
  px(c,130,14,4,6,'#f8f6f0');px(c,131,12,2,2,'#ffd84a');px(c,146,12,8,8,OUT);px(c,147,13,6,6,'#9fd3ef');
  // rocking chair + sunflower + side table
  line(c,8,58,10,84,'#8a5a32');line(c,30,58,28,84,'#8a5a32');shape(c,[[10,70,20,4,'#c86a5a'],[12,58,16,12,'#e8d0a8']]);line(c,6,86,32,86,'#8a5a32');line(c,6,85,8,86,'#8a5a32');
  px(c,36,64,14,2,'#c8a070');px(c,42,66,2,18,'#a8804e');px(c,40,56,6,8,OUT);px(c,41,57,4,7,'#5a8fd0');[[42,48],[38,52],[46,51]].forEach(function(p){disc(c,p[0],p[1],2,'#ffc94a');px(c,p[0],p[1],1,1,'#8a5a32')});
  rLaptop(c,96,72,on,f,an);shape(c,[[92,81,22,2,'#c8a070']]);px(c,94,83,2,8,'#a8804e');px(c,110,83,2,8,'#a8804e');
  rRug(c,56,86,60,'#c8d8a8','#ffffff')}};
// B 벽돌 코티지
PHX.B={name:'담쟁이 벽돌 코티지',out:function(c,x,base,night){var W=38,BR=night?'#7a4a4a':'#c86a50',BL=night?'#6a3e3e':'#a8543e';
  box(c,x+2,base-24,W-4,24,BR);for(var y=base-22;y<base;y+=3)for(var q=x+3+((y>>1)%2)*2;q<x+W-2;q+=5)px(c,q,y,4,1,BL);
  gable(c,x-1,base-38,W+2,14,'#4a4a5a','#5a5a6a');px(c,x+6,base-44,5,10,OUT);px(c,x+7,base-43,3,9,BR);
  if(!night)[0,1,2].forEach(function(i){disc(c,x+8+i*2,base-48-i*3,1+i%2,'#e8ecf4')});
  disc(c,x+W/2,base-32,3,OUT);disc(c,x+W/2,base-32,2,night?'#ffd96a':'#9fd3ef');
  win4(c,x+5,base-19,8,8,night,'#f8f6f0');win4(c,x+W-13,base-19,8,8,night,'#f8f6f0');
  px(c,x+5,base-11,8,2,'#8a5a32');px(c,x+W-13,base-11,8,2,'#8a5a32');flowers(c,x+5,x+13,base-10);flowers(c,x+W-13,x+W-5,base-10);
  px(c,x+15,base-15,9,15,OUT);for(var r=0;r<4;r++)px(c,x+16+(r>1?0:1)-(r>2?0:0),base-15+r,7-(r<2?2-r:0)*0,1,OUT);px(c,x+16,base-13,7,13,'#2e6a4a');px(c,x+22,base-7,1,1,'#ffd84a');px(c,x+17,base-15,5,1,'#2e6a4a');
  [[x+2,base-24,8],[x+W-6,base-20,10],[x+3,base-10,6]].forEach(function(v,i){for(var k=0;k<v[2];k++){px(c,v[0]+((k*3+i)%3),v[1]+k*2,2,2,night?'#2e5a3a':'#4a9a4a')}})},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2e4d0');for(var x=L+4;x<R;x+=12)for(var y=4;y<62;y+=10){px(c,x+((y/10|0)%2)*6,y,2,2,'#e8a0a8');px(c,x+1+((y/10|0)%2)*6,y+2,1,2,'#7ab07a')}
  px(c,L,46,R-L,24,'#7a9a7a');px(c,L,46,R-L,2,'#f8f6f0');for(var x=L;x<R;x+=8)px(c,x,48,1,22,'#6a8a6a');
  rBase(c,L,R,'#5a7a5a');rFloor(c,L,R,'wood');
  rWindow(c,60,8,40,30,t,'hills','#f8f6f0');rCurtain(c,60,8,40,30,'#e8b0b8');
  // brick fireplace
  px(c,112,26,44,44,OUT);px(c,113,27,42,43,'#c86a50');for(var y=29;y<68;y+=3)for(var x=114+((y)%2)*2;x<154;x+=5)px(c,x,y,4,1,'#a8543e');px(c,110,24,48,3,'#8a5a32');
  px(c,122,46,24,22,OUT);px(c,123,47,22,21,'#2a1e18');var fl=an?f%3:0;[[127,60,5],[133,57,7],[139,60,4]].forEach(function(p,i){var h=p[2]+((fl+i)%2);px(c,p[0],p[1]+8-h,4,h,'#ff7a3a');px(c,p[0]+1,p[1]+10-h,2,h-2,'#ffd84a')});
  px(c,118,16,6,8,'#f8f6f0');px(c,144,14,8,10,OUT);px(c,145,15,6,8,'#ffd84a');px(c,146,17,4,4,'#c86a50');
  // bookshelf + armchair + teapot
  px(c,4,20,26,46,OUT);px(c,5,21,24,44,'#8a5a32');[32,44,56].forEach(function(y){px(c,5,y,24,2,'#5a3a1a')});var BC=['#c83a3a','#2e6aa8','#e8c070','#2e8a6a','#8a5ad0'];for(var r=0;r<4;r++)for(var k=0;k<5;k++){var h=7+((r+k)%3);px(c,6+k*5,[21,34,46,58][r]+10-h-(r===3?3:0),4,h-(r===3?3:0),BC[(r*2+k)%5])}
  shape(c,[[36,62,24,8,'#c85a6a'],[34,70,28,10,'#c85a6a']]);px(c,36,62,24,2,'#e87a8a');px(c,36,80,2,6,'#5a3a1a');px(c,58,80,2,6,'#5a3a1a');
  shape(c,[[88,80,22,2,'#8a5a32']]);px(c,90,82,2,8,'#5a3a1a');px(c,106,82,2,8,'#5a3a1a');disc(c,96,77,3,OUT);disc(c,96,77,2,'#f8f6f0');px(c,99,76,2,1,'#f8f6f0');rLaptop(c,74,70,on,f,an);px(c,70,79,22,2,'#8a5a32')}};
// C 북유럽 박공 주택
PHX.C={name:'북유럽 박공 주택',out:function(c,x,base,night){var W=36;
  for(var r=0;r<36;r++){var hw=Math.round(W/2*Math.min(1,r/22));px(c,x+W/2-hw-1,base-36+r,hw*2+2,1,OUT);px(c,x+W/2-hw,base-36+r,hw*2,1,night?'#26242e':'#2e2c36')}
  for(var r=6;r<36;r++){var hw=Math.round((W/2-4)*Math.min(1,(r-6)/18));if(hw>0){px(c,x+W/2-hw,base-36+r,hw*2,1,night?'#ffd890':'#a8d4ea')}}
  for(var q=x+8;q<x+W-6;q+=6)px(c,q,base-24,1,24,'#2e2c36');px(c,x+4,base-12,W-8,1,'#2e2c36');
  if(!night)px(c,x+12,base-22,2,6,'#ffffff');else{c.fillStyle='rgba(255,220,140,.16)';c.fillRect(x,base-6,W,6)}
  px(c,x-4,base-3,W+8,3,OUT);px(c,x-3,base-3,W+6,2,'#c8a070');for(var q=x-2;q<x+W+3;q+=4)px(c,q,base-3,1,2,'#a8804e');
  px(c,x+W+2,base-14,2,11,'#5a3a22');disc(c,x+W+3,base-16,4,night?'#1e4a2e':'#2e6a3e');disc(c,x+W+3,base-21,3,night?'#1e4a2e':'#2e6a3e');px(c,x-6,base-10,2,7,'#5a3a22');disc(c,x-5,base-12,3,night?'#1e4a2e':'#2e6a3e')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];
  px(c,L,0,R-L,70,'#f4f2ee');
  // gable glass wall
  var cx=96;for(var r=0;r<58;r++){var hw=Math.round(Math.min(40,r*1.4));px(c,cx-hw-2,6+r,hw*2+4,1,'#2e2c36');px(c,cx-hw,6+r,hw*2,1,P[Math.min(3,r*4/58|0)])}
  if(night){for(var i=0;i<10;i++)px(c,cx-30+(i*13%60),26+(i*7%24),1,1,'#f4ecd8');disc(c,cx+18,22,3,'#f4ecd8')}else disc(c,cx+18,22,3,'#ffe06a');
  for(var x=cx-40;x<cx+40;x++){var hh=6+Math.round(Math.sin(x/5)*2);px(c,x,64-hh-6,1,hh+6,night?'#1e3a2e':'#3e7a4c')}for(var k=-36;k<40;k+=9){var tx=cx+k,th=12+(k*7%5);for(var y=0;y<th;y++){var w=Math.max(1,Math.round(y/3));px(c,tx-w,64-14-th+y,w*2+1,1,night?'#16301e':'#2a5a3a')}}
  for(var q=cx-30;q<cx+40;q+=14)px(c,q,30,1,34,'#2e2c36');px(c,cx-40,46,80,1,'#2e2c36');
  rBase(c,L,R,'#e6e2da');px(c,L,70,R-L,26,'#e8dcc4');for(var x=L;x<R;x+=10)px(c,x,70,1,26,'#d8caac');
  // wood stove + firewood
  px(c,14,40,1,30,OUT);px(c,8,52,14,4,OUT);px(c,9,52,12,3,'#2e2c36');px(c,6,56,18,18,OUT);px(c,7,57,16,16,'#2e2c36');px(c,10,60,10,8,'#1a1820');var fl=an?f%3:0;px(c,12,64-fl,2,4+fl,'#ff7a3a');px(c,15,63+fl%2,2,5-fl%2,'#ffd84a');px(c,7,74,16,2,OUT);
  for(var k=0;k<3;k++)for(var j=0;j<4-k;j++){disc(c,30+j*4+k*2,82-k*4,2,'#a8784a');px(c,30+j*4+k*2,82-k*4,1,1,'#d8b07a')}
  // grey sofa + knit throw + lamp + plant
  rSofa(c,108,66,44,'#c8c8cc');px(c,140,66,10,14,'#f2e6d0');for(var y=67;y<80;y+=3)px(c,141,y,8,1,'#e0d0b4');px(c,112,70,6,5,'#e8a070');
  px(c,154,40,1,30,OUT);px(c,150,34,9,6,OUT);px(c,151,35,7,4,eve?'#ffe8b0':'#f2eee6');
  rRug(c,56,86,60,'#d8d0c4','#a8a49c');shape(c,[[118,84,22,2,'#c8a070']]);px(c,120,86,2,6,'#a8804e');px(c,136,86,2,6,'#a8804e');rLaptop(c,122,75,on,f,an);
  px(c,46,74,8,8,OUT);px(c,47,75,6,6,'#f4f2ee');for(var i=0;i<5;i++)disc(c,46+i*2,66-(i%2)*4,3,i%2?'#3e8a4c':'#5ab848')}};
function picketW(c,x0,x1,base,night){var W=night?'#4a3424':'#6b4a32',H=night?'#5a4230':'#8a6244';for(var x=x0;x<x1;x+=3){px(c,x,base-7,2,7,OUT);px(c,x,base-6,1,6,H);px(c,x,base-7,1,1,OUT)}px(c,x0,base-5,x1-x0,1,W);px(c,x0,base-3,x1-x0,1,W)}
function stoneLow(c,x0,x1,base,night){var h=7,M=night?'#5a5650':'#8a8274',C=night?['#8a8478','#7a756a','#9a9488']:['#e2dac8','#cfc4ae','#bdb29a'];px(c,x0-1,base-h-1,x1-x0+2,h+1,OUT);px(c,x0,base-h,x1-x0,h,M);
  var rows=[[base-h,3],[base-h+3,4]];rows.forEach(function(r,ri){for(var q=x0+(ri?2:0),k=0;q<x1;k++){var w=3+((k*7+ri*3)%3);w=Math.min(w,x1-q);if(w<=0)break;px(c,q,r[0],w,r[1]-1,C[(k+ri)%3]);px(c,q,r[0],w,1,night?'#a8a294':'#f2ecdc');q+=w+1}});
  for(var q=x0+1;q<x1;q+=5)px(c,q,base-h,2,1,night?'#3e5a3e':'#6aa060');px(c,x0-1,base-h-1,x1-x0+2,1,OUT)}
function blockWall(c,a0,a1,b0,b1,base,night){var h=10,B=night?'#8a8a90':'#d8d6d0',J=night?'#6a6a72':'#b4b2aa',CP=night?'#9a9aa2':'#ecebe6';
  function seg(x0,x1){px(c,x0-1,base-h-1,x1-x0+2,h+1,OUT);px(c,x0,base-h,x1-x0,h,B);for(var y=base-h+3;y<base;y+=3)px(c,x0,y,x1-x0,1,J);for(var r=0;r<3;r++)for(var q=x0+(r%2?3:0)+5;q<x1;q+=6)px(c,q,base-h+1+r*3,1,2,J);px(c,x0-1,base-h-2,x1-x0+2,2,OUT);px(c,x0,base-h-2,x1-x0,1,CP)}
  seg(a0,a1);seg(b0,b1);
  [a1,b0-3].forEach(function(px0){px(c,px0-1,base-h-4,5,h+4,OUT);px(c,px0,base-h-3,3,h+3,CP);px(c,px0,base-h-3,3,1,'#ffffff')});
  px(c,a1+1,base-h-7,1,3,OUT);px(c,a1,base-h-9,3,2,OUT);px(c,a1,base-h-9,3,1,night?'#ffd060':'#f4ecd8');if(night){c.fillStyle='rgba(255,220,120,.25)';c.fillRect(a1-3,base-h-12,9,8)}
  for(var q=a1+4;q<b0-3;q+=2)px(c,q,base-7,1,7,night?'#5a5a62':'#7a7a82');px(c,a1+3,base-8,b0-a1-6,1,night?'#6a6a72':'#8a8a92');px(c,a1+3,base-4,b0-a1-6,1,night?'#6a6a72':'#8a8a92')}
function hedgeWall(c,a0,a1,b0,b1,base,night){var hs=3,ht=7,
  SM=night?'#5a5650':'#8a8274',SC=night?['#8a8478','#7a756a','#9a9488']:['#e2dac8','#cfc4ae','#bdb29a'],SH=night?'#a8a294':'#f2ecdc',
  G0=night?'#1e3a2a':'#3a7a3e',G1=night?'#2a4a34':'#4e9a4a',G2=night?'#3a5e40':'#72bc5e',LF=night?'#4a6a4a':'#a2d880';
  function seg(x0,x1){var w=x1-x0;
    // stone base
    px(c,x0-1,base-hs-1,w+2,hs+1,OUT);px(c,x0,base-hs,w,hs,SM);for(var q=x0,k=0;q<x1;k++){var sw=Math.min(3+(k*7%3),x1-q);px(c,q,base-hs,sw,hs-1,SC[k%3]);px(c,q,base-hs,sw,1,SH);q+=sw+1}
    // vine hedge on top
    var top=base-ht;px(c,x0-1,top,w+2,ht-hs,OUT);px(c,x0,top+1,w,ht-hs-1,G0);
    for(var q=x0;q<x1;q+=4){var bw=Math.min(5,x1-q);px(c,q,top-1,bw,1,OUT);px(c,q,top,bw,2,G1);px(c,q+1,top,Math.max(1,bw-2),1,G2)}
    px(c,x0,top+2,w,1,G1);for(var q=x0+1;q<x1;q+=3)px(c,q,top+((q>>1)%2)+1,1,1,LF);
    // vines draping onto stone
    for(var q=x0+2;q<x1-1;q+=6){px(c,q,base-hs,1,2,G1);px(c,q+1,base-hs+1,1,1,G2)}}
  seg(a0,a1);seg(b0,b1);
  var pw=window.PILW||2;[a0,a1-pw,b0,b1-pw].forEach(function(q,i){var t=base-ht,up=ht-hs;
    px(c,q-1,t-1,pw+2,up+1,OUT);px(c,q,t,pw,ht,SM);
    for(var y=t,k=i;y<base-1;y+=3,k++){px(c,q,y,pw,2,SC[k%3]);px(c,q,y,pw,1,SH)}
    var side=(i%2)?-1:pw;px(c,q+side,base-hs,1,hs-1,SC[(i+1)%3]);px(c,q+side,base-hs,1,1,SH)});
  // light-brown wooden gate, same height
  var W0=night?'#8a6a48':'#d2a26a',W1=night?'#a07e58':'#e6c08a',W2=night?'#6a4e34':'#a8784a',gx=a1+1,gw=b0-a1-2,gt=base-ht;
  px(c,gx-1,gt-1,gw+2,ht+1,OUT);px(c,gx,gt,gw,ht,W2);
  for(var q=gx;q<gx+gw;q+=2){px(c,q,gt,1,ht,W0);px(c,q,gt,1,1,W1)}
  px(c,gx,gt+1,gw,1,W2);px(c,gx,base-2,gw,1,W2);
  var mid=gx+(gw>>1);px(c,mid,gt,1,ht,OUT);
  px(c,mid-2,gt+3,1,1,night?'#c8b060':'#f0d070');px(c,mid+2,gt+3,1,1,night?'#c8b060':'#f0d070')}
PHX.A2={name:'하얀 목조 2층집 · 빨간 지붕과 문',out:function(c,x,base,night){var W=36,WD=night?'#b8b4c8':'#f6f2e8',SD=night?'#a8a4b8':'#e2dccc',RD=night?'#9a3038':'#d8434a',RH=night?'#b04048':'#e8636a',RS=night?'#7a2028':'#b02e36';
  // chimney (behind roof, on right slope)
  px(c,x+W-11,base-44,6,16,OUT);px(c,x+W-10,base-43,4,15,night?'#c8c4d4':'#f2eee4');px(c,x+W-12,base-45,8,2,OUT);px(c,x+W-11,base-45,6,1,night?'#4a3424':'#6b4a32');
  // body
  box(c,x+2,base-26,W-4,26,WD);for(var y=base-24;y<base;y+=3)px(c,x+2,y,W-4,1,SD);
  // roof
  for(var r=0;r<14;r++){var hw=Math.round(W/2*(r+1)/14)+1;px(c,x+W/2-hw-1,base-40+r,hw*2+2,1,OUT);px(c,x+W/2-hw,base-40+r,hw*2,1,r%3===2?RS:RD)}px(c,x-3,base-26,W+6,2,OUT);px(c,x-2,base-26,W+4,1,RH);
  // dormer (centred, sits on slope)
  var dx=x+W/2-5;px(c,dx-1,base-34,12,7,OUT);px(c,dx,base-33,10,6,WD);px(c,dx+3,base-32,4,4,OUT);px(c,dx+3,base-32,4,4,night?'#ffd96a':'#9fd3ef');px(c,dx+5,base-32,1,4,'#f8f6f0');px(c,dx+3,base-30,4,1,'#f8f6f0');
  for(var r=0;r<4;r++){var hw=r+3;px(c,dx+5-hw-1,base-38+r,hw*2+2,1,OUT);px(c,dx+5-hw,base-38+r,hw*2,1,RD)}
  // windows with red shutters
  [[x+5,base-22],[x+W-13,base-22]].forEach(function(p){px(c,p[0]-1,p[1]-1,10,9,OUT);px(c,p[0],p[1],8,7,night?'#ffd96a':'#9fd3ef');px(c,p[0]+4,p[1],1,7,'#f8f6f0');px(c,p[0],p[1]+3,8,1,'#f8f6f0');if(!night)px(c,p[0],p[1],1,1,'#ffffff');px(c,p[0]-1,p[1]+8,10,1,OUT);px(c,p[0],p[1]+7,8,1,'#f8f6f0')});
  // porch roof + red door
  px(c,x+12,base-15,12,2,OUT);px(c,x+13,base-15,10,1,night?'#5a4230':'#8a6244');px(c,x+12,base-14,12,1,night?'#4a3424':'#6b4a32');px(c,x+13,base-13,1,13,'#f8f6f0');px(c,x+22,base-13,1,13,'#f8f6f0');
  px(c,x+15,base-12,6,12,OUT);px(c,x+16,base-11,4,11,night?'#2a4a80':'#3a6ac0');px(c,x+16,base-11,4,1,night?'#3a5a98':'#5a8ae0');px(c,x+19,base-6,1,1,'#ffd84a');px(c,x+14,base-1,8,1,OUT);
  // flowers red & white + picket
  for(var q=x+3;q<x+12;q+=3){px(c,q,base-3,1,3,'#3e8a4c');px(c,q,base-4,1,1,['#ffd84a','#ffffff','#c8a0e8'][(q>>1)%3])}for(var q=x+24;q<x+W-2;q+=3){px(c,q,base-3,1,3,'#3e8a4c');px(c,q,base-4,1,1,['#ffffff','#ffd84a','#c8a0e8'][(q>>1)%3])}
  hedgeWall(c,x-4,x+12,x+24,x+W+4,base,night)},room:PHX.A.room};
delete PHX.B;delete PHX.C;

PHX.A2t={name:'A2t',out:function(){window.PILW=1;var r=PHX.A2.out.apply(this,arguments);window.PILW=0;return r},room:PHX.A.room};
