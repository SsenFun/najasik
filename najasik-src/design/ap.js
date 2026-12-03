
// ===== 5단계 아파트 시안 AA/AB/AC =====
function rvView(c,wx,wy,ww,wh,t,fc,mull){var P=SKY[t],n=t==='night',d=t==='dusk';px(c,wx-2,wy-2,ww+4,wh+4,OUT);
  for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(t==='day'){disc(c,wx+ww-10,wy+7,3,'#ffe06a');px(c,wx+8,wy+6,10,2,'#ffffff');px(c,wx+5,wy+8,15,1,'#ffffff')}else if(d)disc(c,wx+ww-12,wy+wh-20,4,'#ff9a4a');else{disc(c,wx+ww-10,wy+7,3,'#f4ecd8');for(var i=0;i<ww/9;i++)px(c,wx+((i*17+5)%(ww-4))+2,wy+((i*7+3)%14)+2,1,1,'#f4ecd8')}
  var rb=wy+wh-9;
  for(var i=0,x=wx;x<wx+ww;i++){var bw=Math.min(4+(i*5)%4,wx+ww-x),bh=6+((i*11)%Math.max(5,wh-22));px(c,x,rb-bh,bw,bh,n?'#262a5a':d?'#6a5a8a':'#a8b4cc');if(n)for(var yy=rb-bh+2;yy<rb-1;yy+=3)for(var xx=x+1;xx<x+bw-1;xx+=2)if((xx*7+yy*3)%5<2)px(c,xx,yy,1,1,'#ffd96a');x+=bw+1}
  px(c,wx,rb,ww,9,n?'#1e2a5a':d?'#8a6a9a':'#5a9ad8');for(var x=wx+3;x<wx+ww;x+=10)px(c,x,rb+3+(x%2)*2,Math.min(5,wx+ww-x),1,n?'#ffd96a':d?'#f2b26a':'#bfe6f5');
  // bridge
  px(c,wx,rb+1,ww,1,n?'#3a3f78':'#e8e8f0');for(var x=wx+6;x<wx+ww;x+=14){px(c,x,rb-4,1,6,n?'#3a3f78':'#e8e8f0');if(n)px(c,x,rb-5,1,1,'#ff9a7a')}
  px(c,wx-1,wy-1,ww+2,1,fc);px(c,wx-1,wy+wh,ww+2,1,fc);px(c,wx-1,wy,1,wh,fc);px(c,wx+ww,wy,1,wh,fc);if(mull)for(var x=wx+mull;x<wx+ww-1;x+=mull)px(c,x,wy,1,wh,fc)}
function litW(x,y,night,blink){return night&&((x*31+y*17)%7<5)}
function tvWall(c,x,y,w,on,f,an,night){px(c,x-1,y-1,w+2,22,OUT);px(c,x,y,w,20,night?(an&&f%6<3?'#3a4a8a':'#2a3a7a'):'#1a1a28');px(c,x+1,y+1,6,1,night?'#5a6aaa':'#3a3a4a')}

// AA 화이트 발코니
PHX.AA={name:'화이트 발코니 아파트',
 out:function(c,x,base,night,blink){var W=34,H=62,F='#f4f4f0',S='#dcdcd4',G=night?'#2a3a6a':'#a8d4ec';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-5,base-H,5,H,S);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,'#ffffff');px(c,x+22,base-H-8,8,5,OUT);px(c,x+23,base-H-7,6,4,S);
  for(var j=0;j<7;j++){var y=base-H+4+j*8;
    for(var k=0;k<3;k++){var wx=x+2+k*10;px(c,wx,y,8,5,OUT);px(c,wx+1,y,6,4,litW(wx,y,night)?'#ffd96a':G);px(c,wx+4,y,1,4,OUT)}
    px(c,x,y+5,W,1,OUT);px(c,x+1,y+4,W-6,1,night?'#6a7aa8':'#d8eef8');px(c,x,y+6,W,1,'#ffffff');
    if(j%3===1)px(c,x+3,y+3,2,1,'#5fb86a');if(j%3===2)px(c,x+24,y+3,2,1,'#ff8aa8')}
  px(c,x+11,base-10,12,2,OUT);px(c,x+10,base-11,14,1,'#c8925a');px(c,x+13,base-8,8,8,OUT);px(c,x+14,base-7,6,7,night?'#ffd96a':'#bfe0f0');px(c,x+17,base-7,1,7,OUT)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f8f8f5');px(c,0,0,160,2,'#e8e8e2');rBase(c,L,R,'#ffffff');if(window.APF)apFloor(c,L,R,window.APF);else oakFloor(c,L,R,'#e2c294','#ccaa7a');
  rvView(c,32,8,78,46,t,'#ffffff',26);px(c,26,4,90,2,OUT);px(c,27,5,88,1,'#d8d8d0');
  for(var y=6;y<60;y++){px(c,26,y,5,1,(y%3)?'#f4f2ec':'#e6e2d8');px(c,111,y,5,1,(y%3)?'#f4f2ec':'#e6e2d8')}
  // slat wall + TV right
  px(c,120,0,40,65,'#d8b88a');for(var x=121;x<160;x+=3)px(c,x,0,1,65,'#b8966a');
  px(c,121,16,38,2,OUT);px(c,122,16,36,1,'#f4f2ec');px(c,122,18,36,1,eve?'#ffd880':'#e8d8b8');if(eve){c.fillStyle='rgba(255,215,130,.28)';c.fillRect(121,19,38,3);c.fillStyle='rgba(255,215,130,.14)';c.fillRect(121,22,38,6)}
  tvWall(c,124,22,32,on,f,an,night);shape(c,[[122,58,36,7,'#ffffff']]);px(c,139,60,2,1,'#c8c8c0');if(window.APS){
    pot(c,125,51,'#ffffff');[[126,49],[128,47],[130,49],[124,52]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});px(c,125,57,1,3,'#4e9a4a');px(c,131,56,1,4,'#4e9a4a');
    shape(c,[[141,54,14,2,'#4a7ac8'],[142,51,12,2,'#e8dcc4'],[141,49,13,1,'#c8764e']])}
  // pendant
  px(c,0,0,120,4,'#fbfaf6');px(c,0,4,120,1,'#dcdad2');px(c,0,5,120,1,eve?'#ffd880':'#f0eee6');if(eve){c.fillStyle='rgba(255,220,140,.22)';c.fillRect(0,6,24,4);c.fillRect(116,6,4,4);c.fillStyle='rgba(255,220,140,.12)';c.fillRect(0,10,24,6)}
  [16,42,68,94].forEach(function(lx){px(c,lx-3,3,7,2,'#c8c6be');px(c,lx-2,4,5,1,eve?'#fff4cc':'#ffffff');if(eve){px(c,lx-1,5,3,1,'#ffe8a8')}});if(eve)warmGlow(c,40,70,80,14,.08);
  // sofa left + side table
  if(window.APS){c.save();c.translate(-141,-14);var PT='#f4f2ec';px(c,145,74,14,16,OUT);px(c,146,75,12,14,PT);px(c,146,75,12,1,'#ffffff');px(c,156,75,2,14,'#dcdad2');px(c,145,74,14,2,OUT);px(c,146,74,12,1,'#e8e6de');px(c,151,52,1,22,'#6b4a32');line(c,151,64,147,58,'#6b4a32');line(c,151,60,155,54,'#6b4a32');[[146,56,3],[150,50,4],[155,52,3],[153,58,3],[147,61,3],[151,45,3],[156,47,2]].forEach(function(p){disc(c,p[0],p[1],p[2]+1,OUT)});[[146,56,3],[150,50,4],[155,52,3],[153,58,3],[147,61,3],[151,45,3],[156,47,2]].forEach(function(p,i){disc(c,p[0],p[1],p[2],i%2?'#7a9a6a':'#8aac76');px(c,p[0]-1,p[1]-1,1,1,'#b4cc9a')});c.restore();leatherSofa2(c,8,60,34)}else if(window.APF){leatherSofa(c,4,60,34,'#a0582e');px(c,8,64,6,5,'#e8e4da');px(c,26,64,6,5,'#5a8ad0')}else{rSofa(c,4,60,34,'#c8c8c4');px(c,8,64,6,5,'#5a8ad0');px(c,26,64,6,5,'#f2d27a')}
  if(window.APS){if(1){var M='#c8ccd4';c.fillStyle='rgba(190,225,240,.45)';c.fillRect(10,83,32,3);px(c,9,82,34,1,'#5a7a8a');px(c,9,86,34,1,'#5a7a8a');px(c,9,83,1,3,'#5a7a8a');px(c,42,83,1,3,'#5a7a8a');px(c,11,83,10,1,'#ffffff');px(c,24,84,3,1,'#ffffff');
    [11,39].forEach(function(x){px(c,x,87,2,6,'#8a8e98');px(c,x,87,1,6,M)});px(c,11,92,30,1,'#8a8e98');px(c,13,91,26,1,M)}
  rLaptop(c,20,74,on,f,an);px(c,35,79,4,4,OUT);px(c,36,80,2,3,'#ffffff');px(c,38,80,1,2,OUT)}else{shape(c,[[14,82,22,2,'#ffffff']]);px(c,16,84,2,6,'#b4b4ac');px(c,32,84,2,6,'#b4b4ac');rLaptop(c,18,73,on,f,an);}
  // rug + plant
  if(window.APS){px(c,52,80,56,13,OUT);px(c,53,81,54,11,'#ece6da');px(c,55,83,50,7,'#e2dacb');px(c,56,84,48,5,'#ece6da')}else{px(c,44,80,72,13,OUT);px(c,45,81,70,11,'#ece6da');px(c,47,83,66,7,'#e2dacb');px(c,48,84,64,5,'#ece6da')};
}};

// AB 테라코타 & 그린
PHX.AB={name:'테라코타 & 그린 발코니',
 out:function(c,x,base,night,blink){var W=34,H=60,F=night?'#8a5a4a':'#d0886a',S=night?'#7a4e40':'#b8745a',B=night?'#a89488':'#f2e2d0',G=night?'#2a3a6a':'#a8d4ec';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-5,base-H,5,H,S);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,B);
  for(var j=0;j<7;j++){var y=base-H+3+j*8;px(c,x,y-1,W,1,B);
    for(var k=0;k<3;k++){var wx=x+3+k*10;px(c,wx-1,y,7,6,OUT);px(c,wx,y+1,5,4,litW(wx,y,night)?'#ffd96a':G);px(c,wx,y+3,5,1,B)}
    if(j%2===0){px(c,x+2,y+5,30,2,OUT);px(c,x+3,y+5,28,1,night?'#2a4a34':'#4e9a4a');for(var q=x+4;q<x+30;q+=4)px(c,q,y+4,2,1,night?'#3a5e40':'#72bc5e')}}
  px(c,x+10,base-11,14,3,OUT);px(c,x+11,base-10,12,1,'#3e8a4c');px(c,x+13,base-8,8,8,OUT);px(c,x+14,base-7,6,7,'#c8925a');px(c,x+15,base-6,4,3,night?'#ffd96a':'#bfe0f0')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2e8da');px(c,0,0,160,2,'#e2d4c0');rBase(c,L,R,'#e2d4c0');oakFloor(c,L,R,'#c89a68','#ae8252');
  rvView(c,44,8,64,42,t,'#f8f4ec',32);px(c,42,52,68,2,'#f8f4ec');px(c,42,54,68,1,'#d8ccb8');
  // oak open shelf left
  shape(c,[[4,10,30,2,'#c8925a'],[4,26,30,2,'#c8925a'],[4,42,30,2,'#c8925a']]);
  [[6,4,'#e8dcc4'],[10,6,'#5a8a6a'],[13,5,'#c86a50'],[20,6,'#f4ecd8'],[26,5,'#4a7ac8']].forEach(function(b){px(c,b[0],10-b[1],2,b[1],b[2])});
  pot(c,7,19,'#ffffff');[[9,16],[11,14],[13,16]].forEach(function(p){disc(c,p[0],p[1],2,'#5fb86a')});px(c,20,20,10,6,OUT);px(c,21,21,8,5,'#d8c8a8');px(c,22,22,6,3,'#7cc6ee');
  [[6,'#c8764e'],[14,'#f4ecd8'],[22,'#c8764e']].forEach(function(b){px(c,b[0],37,5,5,OUT);px(c,b[0]+1,38,3,4,b[1])});
  // rattan pendant
  px(c,76,0,1,12,OUT);px(c,71,12,11,7,OUT);for(var y=13;y<18;y++)px(c,72,y,9,1,(y%2)?'#d8b47a':'#b8925a');if(eve)warmGlow(c,62,19,30,40,.12);
  // cream sofa right
  rSofa(c,116,60,38,'#efe4cc');px(c,120,64,6,5,'#5e7a3e');px(c,144,64,6,5,'#c8764e');
  shape(c,[[96,80,18,2,'#c8925a']]);px(c,98,82,2,7,'#a8723e');px(c,110,82,2,7,'#a8723e');rLaptop(c,99,71,on,f,an);
  pot(c,38,76,'#c8764e');leafy(c,41,76,6);
  px(c,48,82,52,10,OUT);px(c,49,83,50,8,'#5e7a3e');px(c,51,85,46,4,'#7a9658');for(var q=52;q<96;q+=4)px(c,q,86,2,1,'#efe4cc')}};

// AC 그라파이트 한강뷰
PHX.AC={name:'그라파이트 한강뷰',
 out:function(c,x,base,night,blink){var W=34,H=64,F=night?'#2e3240':'#5a6070',S=night?'#262a36':'#4a505e',G=night?'#1e2a4a':'#8ab8d8',FN=night?'#4a5060':'#8a92a2';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);
  for(var j=0;j<8;j++){var y=base-H+4+j*7;px(c,x+1,y,W-2,5,G);for(var q=x+1;q<x+W-1;q+=2)if(litW(q,y,night))px(c,q,y+1,2,3,'#ffe6a0');px(c,x,y+5,W,2,F);if(night)px(c,x,y+6,W,1,'#8aa8ff')}
  for(var q=x+5;q<x+W;q+=6)px(c,q,base-H,1,H-8,FN);px(c,x+W-4,base-H,4,H,S);
  px(c,x-2,base-H-4,W+4,4,OUT);px(c,x-1,base-H-3,W+2,2,night?'#c8a060':'#8a92a2');if(night)px(c,x-1,base-H-3,W+2,1,'#ffd890');
  px(c,x+10,base-9,14,9,OUT);px(c,x+11,base-8,12,8,night?'#ffd96a':'#bfe0f0');px(c,x+17,base-8,1,8,OUT);px(c,x+8,base-10,18,1,'#c89a4a')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',G='#c89a4a';
  px(c,L,0,R-L,70,'#ecebe8');px(c,0,0,40,65,'#3e4250');px(c,0,0,160,2,'#d8d6d0');rBase(c,L,R,'#3e4250');
  px(c,L,70,R-L,26,'#b8a890');for(var y=74,i=0;y<96;y+=4,i++)for(var x=L+(i%2?0:6);x<R;x+=12){line(c,x,y,x+6,y-4,'#a89880')}
  rvView(c,46,6,66,54,t,'#2a2e38',22);
  // brass floor lamp + navy sofa on dark wall
  px(c,10,26,1,58,G);px(c,10,26,12,1,G);px(c,19,27,7,4,OUT);px(c,20,27,5,3,eve?'#fff2c8':G);px(c,7,84,7,2,OUT);
  rSofa(c,6,62,34,'#2f4a7a');px(c,10,66,6,5,'#e8dcc4');px(c,28,66,6,5,G);
  // marble console + tv on stand right
  shape(c,[[118,64,38,6,'#f2f0ec']]);line(c,120,65,128,69,'#d4d0c8');line(c,140,64,146,69,'#d4d0c8');px(c,118,70,2,8,G);px(c,154,70,2,8,G);
  tvWall(c,121,41,32,on,f,an,night);px(c,134,62,6,2,OUT);
  shape(c,[[46,82,20,2,'#2a2e38']]);px(c,48,84,1,6,G);px(c,63,84,1,6,G);rLaptop(c,49,73,on,f,an);
  px(c,60,84,48,10,OUT);px(c,61,85,46,8,'#d8d0c4');px(c,63,87,42,4,'#c8beae');}};

function leatherSofa(c,x,y,w,col){var d=dk(col,.78),h=dk(col,1.25);shape(c,[[x,y,w,9,d],[x,y+9,w,8,col],[x-3,y+4,4,13,d],[x+w-1,y+4,4,13,d]]);
  for(var q=x+4;q<x+w-2;q+=6){px(c,q,y+3,1,1,dk(col,.6));px(c,q+3,y+6,1,1,dk(col,.6))}px(c,x+1,y+1,w-2,1,h);
  var hw=w>>1;px(c,x+hw,y+9,1,8,d);px(c,x+2,y+10,hw-4,1,h);px(c,x+hw+2,y+10,hw-4,1,h);px(c,x-2,y+5,2,1,h);px(c,x+w,y+5,2,1,h);
  px(c,x+1,y+17,2,4,'#3a3a40');px(c,x+w-3,y+17,2,4,'#3a3a40')}
function apFloor(c,L,R,k){
  if(k==='tile'){px(c,L,70,R-L,26,'#d8d6d0');for(var y=78;y<96;y+=9)px(c,L,y,R-L,1,'#c4c2ba');for(var y=70,i=0;y<96;y+=9,i++)for(var x=L+(i%2?10:0);x<R;x+=20)px(c,x,y,1,9,'#c4c2ba');for(var x=L+3;x<R;x+=20)px(c,x,72,6,1,'#e6e4de')}
  else if(k==='walnut'){px(c,L,70,R-L,26,'#7a5238');for(var y=77,i=0;y<96;y+=7,i++){px(c,L,y,R-L,1,'#5e3e2a');for(var x=L+(i%2?12:34);x<R;x+=44)px(c,x,y-6,1,6,'#5e3e2a')}for(var x=L+6;x<R;x+=26)px(c,x,73,8,1,'#8a6248')}
  else if(k==='herr'){px(c,L,70,R-L,26,'#dcc29a');for(var y=70,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#c8ac82');for(var x=L+(i%2?6:0);x<R;x+=12){line(c,x,y+5,x+5,y+1,'#c8ac82')}}}}
PHX.AAt={name:'가죽 소파 · 포셀린 타일',out:PHX.AA.out,room:function(){window.APF='tile';PHX.AA.room.apply(this,arguments);window.APF=null}};
PHX.AAw={name:'가죽 소파 · 월넛 광폭 마루',out:PHX.AA.out,room:function(){window.APF='walnut';PHX.AA.room.apply(this,arguments);window.APF=null}};
PHX.AAh={name:'가죽 소파 · 헤링본 오크',out:PHX.AA.out,room:function(){window.APF='herr';PHX.AA.room.apply(this,arguments);window.APF=null}};

function leatherSofa2(c,x,y,w){var C='#a65a2e',L='#c27442',H='#dc9662',S='#86441f',D='#5e2c12',LG='#4a2a18';
  // back (rounded top)
  px(c,x,y-1,w,1,OUT);px(c,x-1,y,w+2,12,OUT);px(c,x,y,w,12,C);px(c,x,y,1,1,OUT);px(c,x+w-1,y,1,1,OUT);
  var hw=w>>1;[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0]+1,y+1,p[1]-2,2,L);px(c,p[0]+3,y+1,p[1]-7,1,H);px(c,p[0],y+9,p[1],3,S);if(i)px(c,p[0],y+1,1,11,D)});
  // seat cushions
  px(c,x-1,y+11,w+2,10,OUT);[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0],y+12,p[1],7,C);px(c,p[0]+1,y+12,p[1]-2,1,H);px(c,p[0],y+13,p[1],1,L);px(c,p[0],y+18,p[1],1,S);if(i)px(c,p[0],y+12,1,7,D)});
  px(c,x,y+19,w,2,D);
  // rolled arms (lower than back)
  [x-5,x+w].forEach(function(ax,i){px(c,ax-1,y+5,7,17,OUT);px(c,ax,y+6,5,15,C);px(c,ax,y+6,5,1,H);px(c,ax,y+7,5,2,L);px(c,ax,y+18,5,3,S);px(c,i?ax:ax+4,y+9,1,9,D);px(c,ax+1,y+5,3,1,OUT)});
  // tapered walnut legs
  [x-3,x+w+2].forEach(function(lx){px(c,lx-1,y+21,4,5,OUT);px(c,lx,y+21,2,3,LG);px(c,lx,y+24,1,1,LG)});
  // throw pillows (tilted)
  function pil(px0,col,dir){var hi=dk(col,1.15),lo=dk(col,.82);for(var r=0;r<6;r++){var o=dir*((r/2)|0);px(c,px0+o-1,y+3+r,8,1,OUT)}for(var r=0;r<6;r++){var o=dir*((r/2)|0);px(c,px0+o,y+3+r,6,1,r<2?hi:r>3?lo:col)}px(c,px0-1+(dir<0?2:0),y+2,7,1,OUT)}
}
PHX.AA3={name:'AA · 가죽 소파 + TV장 소품',out:PHX.AA.out,room:function(){window.APS=1;PHX.AA.room.apply(this,arguments);window.APS=null}};
