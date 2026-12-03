var PHX=window.PHX={};
function giwa(c,x,y,w,col,hi,lift){ // curved tile roof: x..x+w, eave line y
  for(var r=0;r<7;r++){var inset=Math.round(r*1.6)+2,yy=y-r;px(c,x+inset-1,yy,w-inset*2+2,1,OUT);px(c,x+inset,yy,w-inset*2,1,r%2?col:hi)}
  px(c,x-1,y+1,w+2,2,OUT);px(c,x,y+1,w,1,col);
  for(var i=0;i<lift;i++){px(c,x-1-i,y-i,2,1,OUT);px(c,x+w-1+i,y-i,2,1,OUT)}
  px(c,x+6,y-7,w-12,1,OUT);px(c,x+5,y-8,3,1,OUT);px(c,x+w-8,y-8,3,1,OUT);
  for(var q=x+3;q<x+w-2;q+=3)px(c,q,y+2,1,1,'#e8e0d0')}
function hanji(c,x,y,w,h,night,lat){px(c,x-1,y-1,w+2,h+2,'#5a3a22');px(c,x,y,w,h,night?'#ffe3a0':'#f6efdc');var lc=night?'#c89048':'#b08858',st=w<14?3:4;if(lat){for(var q=x+st-1;q<x+w;q+=st)px(c,q,y,1,h,lc);for(var q=y+st-1;q<y+h;q+=st)px(c,x,q,w,1,lc)}}
function stonebase(c,x,base,w){px(c,x-1,base-5,w+2,5,OUT);px(c,x,base-4,w,4,'#b8b4a8');for(var q=x+2;q<x+w;q+=7)px(c,q,base-4,1,4,'#8a867a');px(c,x,base-2,w,1,'#a09c90')}
// A 기와 한옥 + 감나무
PHX.A={name:'기와집 사랑채',out:function(c,x,base,night){var W=40;
  stonebase(c,x+2,base,W-4);
  px(c,x+4,base-22,W-8,17,'#6a4228');px(c,x+4,base-22,W-8,1,OUT);
  [x+4,x+15,x+25,x+34].forEach(function(q){px(c,q,base-22,2,17,'#3a2414')});
  hanji(c,x+7,base-19,7,11,night,1);hanji(c,x+18,base-19,6,13,night,1);hanji(c,x+27,base-19,6,11,night,1);
  px(c,x+3,base-24,W-6,2,'#3a2414');for(var q=x+5;q<x+W-4;q+=4){px(c,q,base-23,2,1,'#2e8a6a');px(c,q+2,base-23,1,1,'#c83a3a')}
  giwa(c,x-2,base-26,W+4,'#3a3f58','#4a5070',3);
  if(night){c.fillStyle='rgba(255,220,140,.14)';c.fillRect(x+4,base-5,W-8,5)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,0,0,160,70,'#f2e8d0');px(c,0,0,160,5,'#5a3a22');px(c,0,5,160,1,OUT);for(var x=0;x<160;x+=10)px(c,x,0,2,5,'#3a2414');
  [0,56,104,157].forEach(function(x){px(c,x,6,3,64,'#6b4226')});px(c,0,40,160,2,'#6b4226');
  // hanji sliding doors with lattice glowing to outside
  hanji(c,62,10,38,28,eve,1);
  // byeongpung screen with plum blossoms
  px(c,6,12,46,50,OUT);for(var i=0;i<4;i++){px(c,7+i*11,13,10,48,'#f4ead4');px(c,7+i*11,13,10,1,'#c8983a');px(c,7+i*11,60,10,1,'#c8983a')}
  line(c,10,54,22,30,'#5a3a22');line(c,22,30,34,24,'#5a3a22');line(c,28,27,40,40,'#5a3a22');[[14,48],[18,40],[23,31],[30,25],[36,34],[40,40],[26,28]].forEach(function(p){px(c,p[0],p[1],2,2,'#ff8aa0');px(c,p[0],p[1],1,1,'#ffc4d0')});
  // najeon cabinet (자개장)
  px(c,108,22,46,44,OUT);px(c,109,23,44,42,'#1a1420');px(c,130,23,1,42,'#3a3048');px(c,109,44,44,1,'#3a3048');
  [[114,28],[120,34],[138,30],[145,36],[116,50],[140,54],[126,58],[148,50]].forEach(function(p,i){var sh=an?((f+i)%6<2):i%2;px(c,p[0],p[1],2,1,sh?'#c8f0ff':'#8ac8e8');px(c,p[0]+1,p[1]+1,1,1,sh?'#ffd8f0':'#c89ad8')});
  px(c,127,40,2,3,'#d8a84a');px(c,132,40,2,3,'#d8a84a');px(c,110,65,3,3,OUT);px(c,149,65,3,3,OUT);
  rFloor(c,L,R,'jangpan');
  // soban + tea set + cushions
  shape(c,[[96,78,28,3,'#8a4a2a']]);px(c,99,81,2,8,'#6a3a1a');px(c,119,81,2,8,'#6a3a1a');px(c,104,74,6,4,'#f4f4f8');px(c,110,75,2,1,'#f4f4f8');px(c,114,75,3,3,'#e8f0f0');px(c,104,74,6,1,'#5a8fd0');
  rLaptop(c,96,69,on,f,an);
  px(c,90,88,14,4,OUT);px(c,91,88,12,3,'#c83a3a');px(c,118,88,14,4,OUT);px(c,119,88,12,3,'#2e6aa8');
  // hanging lantern
  px(c,80,6,1,8,OUT);px(c,77,14,7,9,OUT);px(c,78,15,5,7,eve?(an&&f%6<3?'#ffd060':'#ffc94a'):'#e8d8a0');px(c,76,14,9,1,'#c83a3a');px(c,76,22,9,1,'#c83a3a');px(c,80,23,1,3,'#c83a3a');
  if(eve){c.fillStyle='rgba(255,210,120,.10)';c.fillRect(66,24,30,46)}}};
// B 대청마루 한옥
PHX.B={name:'대청마루 한옥',out:function(c,x,base,night){var W=44;
  stonebase(c,x,base,W);
  px(c,x+2,base-9,W-4,4,'#c8945a');for(var q=x+3;q<x+W-2;q+=3)px(c,q,base-9,1,4,'#a8784a');px(c,x+2,base-10,W-4,1,'#5a3a22');
  px(c,x+2,base-25,W-4,15,'#3a2414');px(c,x+14,base-24,16,14,night?'#ffd890':'#6a4a30');
  [x+2,x+13,x+30,x+W-4].forEach(function(q){px(c,q,base-25,3,16,'#8a2a1a')});
  hanji(c,x+6,base-22,6,9,night,1);hanji(c,x+33,base-22,6,9,night,1);
  px(c,x+20,base-24,4,4,'#c83a3a');px(c,x+21,base-20,2,2,night?'#ffe8a0':'#ffd84a');
  px(c,x+1,base-28,W-2,3,'#2e8a6a');for(var q=x+2;q<x+W-2;q+=4){px(c,q,base-27,2,1,'#c83a3a');px(c,q+2,base-28,1,1,'#ffd84a')}
  giwa(c,x-3,base-29,W+6,'#3a3f58','#4a5070',4);
  if(night){c.fillStyle='rgba(255,220,140,.16)';c.fillRect(x+12,base-26,20,18)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];
  px(c,0,0,160,70,'#e8dcc0');px(c,0,0,160,8,'#6b4226');for(var x=4;x<160;x+=8)px(c,x,0,2,8,'#4a2e18');px(c,0,8,160,1,OUT);
  // open doors to courtyard
  var wx=48,wy=12,ww=64,wh=52;px(c,wx-2,wy-2,ww+4,wh+4,'#3a2414');for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(t==='day')disc(c,wx+ww-10,wy+8,3,'#ffe06a');else if(night){for(var i=0;i<6;i++)px(c,wx+(i*11%ww),wy+(i*7%20)+1,1,1,'#f4ecd8');disc(c,wx+ww-10,wy+8,3,'#f4ecd8')}
  px(c,wx,wy+wh-18,ww,10,night?'#6a5a48':'#c8a878');px(c,wx,wy+wh-20,ww,2,'#3a3f58');px(c,wx,wy+wh-21,ww,1,OUT);
  line(c,wx+16,wy+wh-8,wx+20,wy+10,'#5a3a22');line(c,wx+17,wy+wh-8,wx+21,wy+10,'#5a3a22');disc(c,wx+22,wy+14,9,night?'#2e5a3a':'#4a9a4a');[[16,10],[26,8],[22,18],[28,16],[18,20]].forEach(function(p){disc(c,wx+p[0],wy+p[1],1,'#ff8a3a')});
  px(c,wx,wy+wh-8,ww,8,night?'#8a7a68':'#d8c8a8');
  [[wx-14,wy],[wx+ww+2,wy]].forEach(function(d){hanji(c,d[0],d[1],12,wh,eve,1)});
  [0,30,128,157].forEach(function(x){px(c,x,9,3,61,'#6b4226')});
  // maru floor
  px(c,L,70,R-L,26,'#c8945a');for(var x=L;x<R;x+=8)px(c,x,70,1,26,'#a8784a');for(var y=78;y<96;y+=8)px(c,L,y,R-L,1,'#b4844e');
  // bandaji chest + calligraphy + lantern
  px(c,4,44,24,26,OUT);px(c,5,45,22,24,'#8a4a2a');px(c,5,54,22,1,'#5a2a1a');px(c,14,49,4,3,'#d8a84a');[[6,46],[24,46],[6,66],[24,66]].forEach(function(p){px(c,p[0],p[1],2,2,'#d8a84a')});
  px(c,8,14,14,24,OUT);px(c,9,15,12,22,'#f6efdc');px(c,14,18,2,4,OUT);px(c,12,24,6,1,OUT);px(c,14,26,2,6,OUT);px(c,17,33,2,2,'#c83a3a');
  px(c,140,14,1,6,OUT);px(c,137,20,7,10,OUT);px(c,138,21,5,8,eve?(an&&f%6<3?'#ffd060':'#ffc94a'):'#e8d8a0');px(c,136,20,9,1,'#c83a3a');px(c,136,29,9,1,'#c83a3a');px(c,140,30,1,3,'#c83a3a');
  shape(c,[[132,76,24,3,'#6a3a1a']]);px(c,135,79,2,8,'#4a2a12');px(c,151,79,2,8,'#4a2a12');rLaptop(c,136,67,on,f,an);px(c,128,88,12,4,OUT);px(c,129,88,10,3,'#2e8a6a')}};
// C 모던 한옥
PHX.C={name:'모던 한옥',out:function(c,x,base,night){var W=42;
  px(c,x+1,base-3,W-2,3,OUT);px(c,x+2,base-2,W-4,2,'#d0ccc4');
  px(c,x+3,base-21,W-6,18,OUT);px(c,x+4,base-20,W-8,17,night?'#ffe0a0':'#a8d4ea');for(var q=x+12;q<x+W-4;q+=8)px(c,q,base-20,1,17,'#3a2414');px(c,x+4,base-12,W-8,1,'#3a2414');
  if(!night){px(c,x+6,base-19,3,6,'#ffffff')}else{c.fillStyle='rgba(255,220,140,.18)';c.fillRect(x,base-6,W,6)}
  px(c,x+2,base-22,W-4,2,'#8a5a32');
  giwa(c,x-2,base-24,W+4,'#2a2c38','#3a3c4a',3);
  px(c,x+W-2,base-12,6,12,OUT);px(c,x+W-1,base-11,4,11,'#8a5a32');disc(c,x+W+1,base-16,4,night?'#2e5a3a':'#3e8a4c')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,0,0,160,70,'#efe8dc');
  for(var x=0;x<160;x+=6){px(c,x,0,3,10,'#8a5a32');px(c,x,10,3,1,OUT)}px(c,0,0,160,3,'#5a3a22');px(c,0,10,160,2,'#6b4226');
  // big glass to garden with pine and stone wall
  var wx=60,wy=16,ww=96,wh=48,P=SKY[t];px(c,wx-2,wy-2,ww+4,wh+4,'#3a2414');for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(night){for(var i=0;i<8;i++)px(c,wx+(i*13%ww),wy+(i*7%20)+1,1,1,'#f4ecd8');disc(c,wx+ww-12,wy+8,3,'#f4ecd8')}else disc(c,wx+ww-12,wy+8,3,'#ffe06a');
  px(c,wx,wy+wh-16,ww,6,night?'#5a5868':'#c8c4b8');for(var q=wx;q<wx+ww;q+=6)px(c,q,wy+wh-16,5,2,night?'#4a4858':'#b0aca0');px(c,wx,wy+wh-17,ww,1,'#3a3f58');
  px(c,wx,wy+wh-10,ww,10,night?'#2e4a3a':'#6aa860');
  line(c,wx+30,wy+wh-10,wx+34,wy+14,'#5a3a22');line(c,wx+31,wy+wh-10,wx+35,wy+14,'#5a3a22');[[24,16,8],[40,20,7],[34,10,6],[28,24,5]].forEach(function(p){px(c,wx+p[0]-p[2],wy+p[1],p[2]*2,3,night?'#1e4a2e':'#2e7a3e');px(c,wx+p[0]-p[2]+2,wy+p[1]-1,p[2]*2-4,1,night?'#2e5a3a':'#3e9a4c')});
  for(var q=wx+24;q<wx+ww;q+=24)px(c,q,wy,2,wh,'#3a2414');
  px(c,0,12,4,58,'#6b4226');px(c,56,12,4,58,'#6b4226');
  px(c,L,70,R-L,26,'#d8c4a0');for(var x=L;x<R;x+=20)px(c,x,70,1,26,'#c4ac84');
  // moon jar on low shelf
  px(c,6,56,46,3,OUT);px(c,7,56,44,2,'#8a5a32');px(c,10,59,2,11,'#6a4228');px(c,46,59,2,11,'#6a4228');
  disc(c,20,48,7,OUT);disc(c,20,48,6,'#f6f2ea');px(c,17,40,6,2,OUT);px(c,18,41,4,1,'#f6f2ea');px(c,16,45,2,3,'#ffffff');
  px(c,34,46,10,10,OUT);px(c,35,47,8,8,'#2e4a6a');px(c,36,48,6,1,'#c8d8e8');
  // floor lamp + low sofa
  px(c,58,40,1,30,'#3a2414');px(c,52,32,13,8,OUT);px(c,53,33,11,6,eve?'#ffe8b0':'#f6efdc');if(eve){c.fillStyle='rgba(255,220,150,.12)';c.fillRect(44,42,14,28)}
  shape(c,[[104,74,48,8,'#c8b898'],[104,70,48,4,'#d8ccb0']]);px(c,106,82,2,4,'#5a3a22');px(c,148,82,2,4,'#5a3a22');px(c,110,71,6,3,'#5a8a6a');px(c,138,71,6,3,'#c86a4a');
  shape(c,[[118,86,20,3,'#6b4226']]);rLaptop(c,121,77,on,f,an)}};
function damjang(c,x0,x1,base,night){var h=9;px(c,x0-1,base-h-1,x1-x0+2,h+1,OUT);for(var y=base-h;y<base;y++)px(c,x0,y,x1-x0,1,night?'#7a7468':'#c8bca4');
  for(var r=0;r<3;r++)for(var q=x0+(r%2?2:0);q<x1;q+=5){px(c,q,base-h+1+r*3,4,2,night?'#8a8478':'#ddd2bc');px(c,q+4,base-h+1+r*3,1,2,night?'#5a5448':'#a89c84')}
  px(c,x0-2,base-h-3,x1-x0+4,2,OUT);px(c,x0-1,base-h-2,x1-x0+2,1,'#4a5070');px(c,x0-2,base-h-1,x1-x0+4,1,'#3a3f58');for(var q=x0;q<x1;q+=3)px(c,q,base-h-2,1,1,'#3a3f58')}
PHX.A2={name:'기와집 사랑채 (크게 + 돌담)',out:function(c,x,base,night){var hx=x+6,W=48;
  damjang(c,x-6,hx+2,base,night);damjang(c,hx+W-2,hx+W+8,base,night);
  stonebase(c,hx+1,base,W-2);
  px(c,hx+3,base-27,W-6,22,'#6a4228');px(c,hx+3,base-27,W-6,1,OUT);
  [hx+3,hx+14,hx+23,hx+32,hx+W-5].forEach(function(q){px(c,q,base-27,2,22,'#3a2414')});
  hanji(c,hx+6,base-23,7,13,night,1);hanji(c,hx+16,base-24,6,16,night,1);hanji(c,hx+25,base-24,6,16,night,1);hanji(c,hx+35,base-23,7,13,night,1);
  px(c,hx+15,base-8,18,3,'#c8945a');px(c,hx+15,base-9,18,1,'#5a3a22');
  px(c,hx+2,base-29,W-4,2,'#3a2414');for(var q=hx+4;q<hx+W-4;q+=4){px(c,q,base-28,2,1,'#2e8a6a');px(c,q+2,base-28,1,1,'#c83a3a')}
  giwa(c,hx-4,base-31,W+8,'#3a3f58','#4a5070',4);
  for(var r=7;r<10;r++){var inset=Math.round(r*1.6)+2,yy=base-31-r;px(c,hx-4+inset-1,yy,W+8-inset*2+2,1,OUT);px(c,hx-4+inset,yy,W+8-inset*2,1,r%2?'#3a3f58':'#4a5070')}
  if(night){c.fillStyle='rgba(255,220,140,.14)';c.fillRect(hx+3,base-5,W-6,5)}},room:PHX.A.room};
function frontWall(c,x0,x1,base,night,gx,gw){var h=10,S=night?'#7a7468':'#c8bca4',T=night?'#8a8478':'#ddd2bc',D=night?'#5a5448':'#a89c84';
  function seg(a,b){px(c,a-1,base-h-1,b-a+2,h+1,OUT);px(c,a,base-h,b-a,h,S);for(var r=0;r<3;r++)for(var q=a+(r%2?2:0);q<b;q+=5){px(c,q,base-h+1+r*3,Math.min(4,b-q),2,T);if(q+4<b)px(c,q+4,base-h+1+r*3,1,2,D)}
    px(c,a-2,base-h-3,b-a+4,2,OUT);px(c,a-1,base-h-2,b-a+2,1,'#4a5070');px(c,a-2,base-h-1,b-a+4,1,'#3a3f58');for(var q=a;q<b;q+=3)px(c,q,base-h-2,1,1,'#3a3f58')}
  seg(x0,gx);seg(gx+gw,x1);
  // gate: posts, doors ajar, small tiled roof
  px(c,gx-1,base-14,2,14,'#3a2414');px(c,gx+gw-1,base-14,2,14,'#3a2414');
  px(c,gx+1,base-12,3,12,'#7a4a2a');px(c,gx+gw-4,base-12,3,12,'#7a4a2a');px(c,gx+1,base-12,3,1,OUT);px(c,gx+gw-4,base-12,3,1,OUT);px(c,gx+3,base-7,1,1,'#d8a84a');px(c,gx+gw-4,base-7,1,1,'#d8a84a');
  px(c,gx+4,base-12,gw-8,12,night?'#ffe3a0':'#e8dcc0');px(c,gx+4,base-3,gw-8,3,night?'#c8b890':'#c8b898');
  giwa(c,gx-4,base-15,gw+8,'#3a3f58','#4a5070',2)}
PHX.A3={name:'2층 기와집 & 돌담 대문',out:function(c,x,base,night){var W=40;
  stonebase(c,x+2,base,W-4);
  // upper floor first (so eave overlaps its foot -> no gap)
  px(c,x+7,base-35,W-14,16,OUT);px(c,x+8,base-34,W-16,15,'#6a4228');[x+8,x+19,x+W-10].forEach(function(q){px(c,q,base-34,2,15,'#3a2414')});
  hanji(c,x+11,base-32,6,7,night,1);hanji(c,x+22,base-32,6,7,night,1);
  px(c,x+6,base-25,W-12,4,OUT);px(c,x+7,base-24,W-14,2,'#8a5a32');for(var q=x+8;q<x+W-7;q+=3)px(c,q,base-24,1,2,'#5a3a22');px(c,x+6,base-25,W-12,1,'#a8784a');
  // ground floor
  px(c,x+4,base-19,W-8,14,'#6a4228');px(c,x+4,base-19,W-8,1,OUT);[x+4,x+15,x+25,x+34].forEach(function(q){px(c,q,base-19,2,14,'#3a2414')});
  hanji(c,x+7,base-17,7,10,night,1);hanji(c,x+18,base-17,6,11,night,1);hanji(c,x+27,base-17,6,10,night,1);
  // middle eave roof (sits on top of ground floor, covers upper floor foot)
  for(var r=0;r<3;r++){var ins=r*2+1,yy=base-20-r;px(c,x-1+ins,yy,W+2-ins*2,1,OUT);px(c,x+ins,yy,W-ins*2,1,r%2?'#3a3f58':'#4a5070')}px(c,x-2,base-19,W+4,1,OUT);px(c,x-3,base-20,2,1,OUT);px(c,x+W+1,base-20,2,1,OUT);
  px(c,x+7,base-36,W-14,2,'#3a2414');for(var q=x+9;q<x+W-8;q+=4){px(c,q,base-35,2,1,'#2e8a6a');px(c,q+2,base-35,1,1,'#c83a3a')}
  giwa(c,x+2,base-37,W-4,'#3a3f58','#4a5070',3);
  if(night){c.fillStyle='rgba(255,220,140,.14)';c.fillRect(x+4,base-6,W-8,6)}
  frontWall(c,x-2,x+W+2,base,night,x+W/2-6,12)},room:PHX.A.room};
function hkWall(c,eve){px(c,0,0,160,70,'#f2e8d0');px(c,0,0,160,5,'#5a3a22');px(c,0,5,160,1,OUT);for(var x=0;x<160;x+=10)px(c,x,0,2,5,'#3a2414')}
// D 누마루 서재
PHX.D={name:'누마루 서재',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];hkWall(c,eve);
  // open window to bamboo grove
  var wx=58,wy=12,ww=60,wh=44;px(c,wx-3,wy-3,ww+6,wh+6,'#3a2414');for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);if(night){disc(c,wx+ww-10,wy+8,3,'#f4ecd8');for(var i=0;i<5;i++)px(c,wx+(i*13%ww),wy+(i*7%16)+2,1,1,'#f4ecd8')}else disc(c,wx+ww-10,wy+8,3,'#ffe06a');
  for(var b=0;b<9;b++){var bx=wx+3+b*7,bc=night?(b%2?'#1e4a2e':'#2a5a3a'):(b%2?'#4a9a4a':'#6ab85a');px(c,bx,wy+8+(b%3)*3,2,wh-8-(b%3)*3,bc);for(var y=wy+12+(b%3)*3;y<wy+wh;y+=7)px(c,bx,y,2,1,night?'#16301e':'#3a7a3a');px(c,bx+2,wy+10+(b*5%14),3,1,bc);px(c,bx-3,wy+16+(b*3%12),3,1,bc)}
  [[wx-14,wy-3],[wx+ww+3,wy-3]].forEach(function(d){hanji(c,d[0],d[1],11,wh+6,eve,1)});
  [0,40,128,157].forEach(function(x){px(c,x,6,3,64,'#6b4226')});px(c,0,44,40,2,'#6b4226');px(c,131,44,26,2,'#6b4226');
  // bookshelf left
  px(c,4,14,34,50,OUT);px(c,5,15,32,48,'#7a4a2a');[24,36,48].forEach(function(y){px(c,5,y,32,2,'#5a3a1a')});var BC=['#c83a3a','#2e6aa8','#e8c070','#2e8a6a','#8a5ad0','#f4ecd8'];for(var r=0;r<4;r++)for(var k=0;k<7;k++){var h=7+((r+k)%3);px(c,6+k*4,(r===0?15:r===1?26:r===2?38:50)+9-h+(r===0?0:0),3,h,BC[(r*3+k)%6])}
  // scroll painting
  px(c,134,12,20,30,OUT);px(c,135,13,18,28,'#f6efdc');px(c,133,12,22,2,'#6b4226');px(c,133,40,22,2,'#6b4226');line(c,138,36,144,22,'#3a3a3a');line(c,144,22,150,30,'#3a3a3a');px(c,147,18,3,3,'#c83a3a');
  // floor maru
  px(c,L,70,R-L,26,'#c8945a');for(var x=L;x<R;x+=8)px(c,x,70,1,26,'#a8784a');
  // low desk with 문방사우
  shape(c,[[98,72,42,3,'#5a2e18']]);px(c,101,75,2,10,'#3a1e0e');px(c,135,75,2,10,'#3a1e0e');px(c,104,68,14,4,'#f6efdc');px(c,106,69,10,1,'#3a3a3a');px(c,122,69,5,3,'#2a2a2a');px(c,124,64,1,5,'#8a5a32');px(c,124,63,1,1,'#2a2a2a');
  rLaptop(c,128,63,on,f,an);px(c,106,88,16,4,OUT);px(c,107,88,14,3,'#6a2a4a');
  // standing paper lamp
  px(c,148,58,10,12,OUT);px(c,149,59,8,10,eve?'#ffe3a0':'#f6efdc');px(c,152,70,2,16,'#3a2414');if(eve){c.fillStyle='rgba(255,220,150,.12)';c.fillRect(140,70,20,20)}}};
// E 안방 (원앙금침)
PHX.E={name:'안방 · 원앙금침',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){var night=t==='night';hkWall(c,eve);
  [0,50,108,157].forEach(function(x){px(c,x,6,3,64,'#6b4226')});px(c,0,40,160,2,'#6b4226');
  // jogakbo patchwork window
  px(c,62,10,40,28,OUT);var JC=night?['#ffd890','#ffc4a0','#ffe8b0','#f8c0c8','#c8e8b0','#c8d8f8']:['#f8e0a0','#f4b8a8','#fff0c8','#f0c4cc','#c4e0a8','#bcd0f0'];var cells=[[63,11,10,8],[73,11,14,12],[87,11,14,8],[63,19,10,18],[73,23,8,14],[81,23,6,6],[87,19,14,10],[81,29,20,8]];cells.forEach(function(q,i){px(c,q[0],q[1],q[2],q[3],JC[i%6]);px(c,q[0]+q[2]-1,q[1],1,q[3],'#a8784a');px(c,q[0],q[1]+q[3]-1,q[2],1,'#a8784a')});
  // bedding cabinet with folded colorful quilts
  px(c,112,16,44,52,OUT);px(c,113,17,42,50,'#6a3a1a');px(c,113,40,42,1,'#4a2a12');
  [['#c83a5a',20],['#2e6aa8',25],['#e8a04a',30],['#2e8a6a',35]].forEach(function(b){px(c,115,b[1],38,5,OUT);px(c,116,b[1]+1,36,3,b[0]);px(c,116,b[1]+1,36,1,dk(b[0],1.25))});
  [[120,48],[138,48]].forEach(function(p){px(c,p[0],p[1],12,14,'#7a4a2a');px(c,p[0]+5,p[1]+6,2,2,'#d8a84a')});
  // 보료 cushion + armrest + fan
  rFloor(c,L,R,'jangpan');px(c,8,64,44,8,OUT);px(c,9,65,42,6,'#c83a3a');for(var x=11;x<50;x+=5)px(c,x,67,2,2,'#ffd84a');px(c,6,52,8,14,OUT);px(c,7,53,6,12,'#2e6aa8');px(c,10,56,1,6,'#ffd84a');
  px(c,20,46,14,2,'#e8c070');for(var i=0;i<7;i++)line(c,27,54,20+i*2,46,'#c8983a');px(c,26,54,2,4,'#5a3a22');
  // folding table + tea
  shape(c,[[70,78,26,3,'#8a4a2a']]);px(c,73,81,2,8,'#6a3a1a');px(c,91,81,2,8,'#6a3a1a');px(c,76,74,5,4,'#f4f4f8');px(c,84,75,3,3,'#e8f0f0');rLaptop(c,94,69,on,f,an);
  px(c,88,6,1,10,OUT);px(c,85,16,7,9,OUT);px(c,86,17,5,7,eve?(an&&f%6<3?'#ffd060':'#ffc94a'):'#e8d8a0');px(c,84,16,9,1,'#c83a3a');px(c,84,24,9,1,'#2e6aa8');px(c,88,25,1,3,'#c83a3a');
  if(eve){c.fillStyle='rgba(255,210,120,.10)';c.fillRect(70,26,36,44)}}};
// F 다실 (연못 정원)
PHX.F={name:'다실 · 연못 정원',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];hkWall(c,eve);
  var wx=36,wy=10,ww=92,wh=54;px(c,wx-3,wy-3,ww+6,wh+6,'#3a2414');for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);if(night){disc(c,wx+ww-12,wy+9,4,'#f4ecd8');for(var i=0;i<8;i++)px(c,wx+(i*13%ww),wy+(i*7%18)+2,1,1,'#f4ecd8')}else disc(c,wx+ww-12,wy+9,4,'#ffe06a');
  px(c,wx,wy+wh-28,ww,6,night?'#2e4a3a':'#5aa050');px(c,wx,wy+wh-29,ww,1,night?'#3a5a48':'#7ac070');
  // pavilion far + willow
  px(c,wx+60,wy+wh-38,16,10,night?'#3a2a20':'#8a5a32');for(var r=0;r<3;r++)px(c,wx+57+r,wy+wh-40-r,22-r*2,1,'#3a3f58');px(c,wx+62,wy+wh-36,12,6,night?'#ffd890':'#f6efdc');
  line(c,wx+18,wy+wh-22,wx+20,wy+8,'#5a3a22');for(var k=0;k<9;k++)line(c,wx+20,wy+8+k,wx+10+k*2,wy+22+k*2,night?'#2e5a3a':'#6ab85a');
  // pond with lotus
  px(c,wx,wy+wh-22,ww,22,night?'#1e3a6a':'#4aa0d8');for(var x=wx+4;x<wx+ww;x+=13)px(c,x+(an?(f>>1)%3:0),wy+wh-16+((x>>2)%3)*3,6,1,night?'#4a6aa8':'#a8d8f4');
  [[wx+12,wy+wh-10],[wx+40,wy+wh-6],[wx+72,wy+wh-12],[wx+84,wy+wh-4]].forEach(function(p,i){disc(c,p[0],p[1],3,night?'#1e5a3a':'#3e9a4c');if(i%2===0){px(c,p[0]-1,p[1]-4,3,3,'#ff9ab0');px(c,p[0],p[1]-5,1,1,'#ffd4de')}});
  if(night){c.fillStyle='rgba(255,236,190,.10)';c.fillRect(wx,wy+wh-22,ww,4)}
  [[wx-30,wy-3],[wx+ww+3,wy-3]].forEach(function(d){hanji(c,d[0],d[1],26,wh+6,eve,1)});
  [0,31,129,157].forEach(function(x){px(c,x,6,3,64,'#6b4226')});
  px(c,L,70,R-L,26,'#c8945a');for(var x=L;x<R;x+=8)px(c,x,70,1,26,'#a8784a');
  // tea table + white porcelain + incense
  shape(c,[[96,76,38,3,'#3a2414']]);px(c,99,79,2,8,'#2a1a0e');px(c,129,79,2,8,'#2a1a0e');
  disc(c,104,72,3,OUT);disc(c,104,72,2,'#f6f2ea');px(c,106,71,2,1,'#f6f2ea');px(c,110,73,3,3,'#f6f2ea');px(c,115,73,3,3,'#f6f2ea');px(c,124,72,2,4,'#8a6a3a');px(c,125,66+(an?(f%3):0),1,5,'rgba(200,200,210,.6)');
  rLaptop(c,6,62,on,f,an);px(c,4,71,18,2,'#6b4226');
  px(c,100,88,14,4,OUT);px(c,101,88,12,3,'#6a5a3a');px(c,118,88,14,4,OUT);px(c,119,88,12,3,'#6a5a3a');
  // moon jar corner
  disc(c,146,60,7,OUT);disc(c,146,60,6,'#f6f2ea');px(c,143,52,6,2,OUT);px(c,144,53,4,1,'#f6f2ea');px(c,142,57,2,3,'#ffffff');px(c,138,68,16,3,OUT);px(c,139,68,14,2,'#6b4226')}};
delete PHX.A;delete PHX.A2;delete PHX.B;delete PHX.C;

delete PHX.D;delete PHX.E;delete PHX.F;
function gardenView(c,wx,wy,ww,wh,t,f,an,frame){var night=t==='night',P=SKY[t];px(c,wx-2,wy-2,ww+4,wh+4,frame||'#3a2414');for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(night){disc(c,wx+ww-10,wy+8,3,'#f4ecd8');for(var i=0;i<6;i++)px(c,wx+(i*13%ww),wy+(i*7%16)+2,1,1,'#f4ecd8')}else disc(c,wx+ww-10,wy+8,3,'#ffe06a');
  px(c,wx,wy+wh-16,ww,7,night?'#5a5868':'#cfc8b8');for(var q=wx;q<wx+ww;q+=6)px(c,q,wy+wh-16,5,2,night?'#4a4858':'#b8b0a0');px(c,wx,wy+wh-18,ww,2,'#3a3f58');px(c,wx,wy+wh-9,ww,9,night?'#2e4a3a':'#7ab868');
  var tx=wx+ww*0.35|0;line(c,tx,wy+wh-9,tx+4,wy+14,'#5a3a22');line(c,tx+1,wy+wh-9,tx+5,wy+14,'#5a3a22');[[-6,14,7],[8,18,6],[2,9,5],[-2,22,5]].forEach(function(p){px(c,tx+p[0]-p[2],wy+p[1],p[2]*2,3,night?'#1e4a2e':'#2e7a3e');px(c,tx+p[0]-p[2]+2,wy+p[1]-1,p[2]*2-4,1,night?'#2e5a3a':'#3e9a4c')})}
function hanjiPend(c,cx,y,w,eve){px(c,cx,0,1,y,'#3a2414');px(c,cx-w/2-1,y,w+2,6,OUT);px(c,cx-w/2,y+1,w,4,eve?'#ffe8b8':'#f8f2e4');for(var q=cx-w/2+3;q<cx+w/2;q+=4)px(c,q,y+1,1,4,eve?'#f0c880':'#e4d8c0');if(eve){c.fillStyle='rgba(255,226,160,.12)';c.fillRect(cx-w/2-6,70,w+12,10)}}
// G 화이트 & 오크
PHX.G={name:'화이트 & 오크',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,0,0,160,70,'#f6f4ee');for(var x=0;x<160;x+=16)px(c,x,0,3,8,'#c8a070');px(c,0,8,160,2,'#c8a070');px(c,0,10,160,1,'#a8804e');
  gardenView(c,54,18,70,44,t,f,an,'#c8a070');
  px(c,L,64,R-L,6,'#e8e2d6');px(c,L,69,R-L,1,'#c8a070');px(c,L,70,R-L,26,'#e0c8a0');for(var x=L;x<R;x+=12)px(c,x,70,1,26,'#ccb088');
  hanjiPend(c,90,14,20,eve);
  // oak shelf niche with moon jar + book
  px(c,6,20,40,40,'#ece8e0');px(c,6,20,40,1,'#c8a070');px(c,6,40,40,2,'#c8a070');px(c,6,58,40,2,'#c8a070');
  disc(c,18,32,6,OUT);disc(c,18,32,5,'#f8f6f0');px(c,15,25,6,2,OUT);px(c,16,26,4,1,'#f8f6f0');px(c,14,29,2,3,'#ffffff');
  px(c,30,30,10,9,OUT);px(c,31,31,8,8,'#3a5a7a');px(c,30,50,14,7,OUT);[['#e8dcc4',31],['#a8784a',35],['#5a7a6a',39]].forEach(function(b){px(c,b[1],51,3,6,b[0])});
  // low oak sofa with jogakbo cushion
  shape(c,[[104,72,50,6,'#d8b888'],[104,66,50,6,'#f2ece0']]);px(c,106,78,3,6,'#a8804e');px(c,149,78,3,6,'#a8804e');
  px(c,110,62,10,8,OUT);px(c,111,63,4,3,'#f0b8a8');px(c,115,63,4,3,'#bcd0f0');px(c,111,66,8,3,'#f8e0a0');px(c,138,63,9,7,OUT);px(c,139,64,7,5,'#6a8a7a');
  // soban coffee table
  shape(c,[[118,84,22,2,'#a8804e']]);px(c,120,86,2,5,'#8a6a3a');px(c,136,86,2,5,'#8a6a3a');px(c,124,81,4,3,'#f8f6f0');rLaptop(c,128,75,on,f,an)}};
// H 먹색 & 한지 빛
var HQS={ink:{wall:'#3a3a40',beam:'#1e1e24',base:'#2a2a30',floor:'#8a6a4a',line:'#7a5a3a',sofa:'#4a4a52',bench:'#2a1e16',leg:'#1e140e'},
 indigo:{wall:'#2c3654',beam:'#161c30',base:'#222a44',floor:'#7a5a40',line:'#6a4a32',sofa:'#3e5078',bench:'#1e1a24',leg:'#141018'},
 ochre:{top:'#a8744a',wall:'#7a5638',beam:'#3a2416',base:'#5a3e28',floor:'#c8a070',line:'#a88050',sofa:'#6a7448',bench:'#3a2416',leg:'#2a1a0e'},
 pine:{wall:'#2e3c34',beam:'#18221c',base:'#26322a',floor:'#8a6a4a',line:'#7a5a3a',sofa:'#566a58',bench:'#1e1a14',leg:'#14100c'}};
function hLantern(c,cx,eve,Q){var WB=Q.top||Q.beam,WD=dk(WB,.75),HJ=eve?'#ffe6a8':'#f4ecd8',HL=eve?'#fff4d0':'#fbf6ea';
  px(c,cx,6,1,12,'#3a2a1e');px(c,cx-2,17,5,2,OUT);px(c,cx-1,17,3,1,WB);
  px(c,cx-6,19,13,16,OUT);px(c,cx-5,20,11,14,HJ);px(c,cx-5,20,11,1,WB);px(c,cx-5,33,11,1,WB);px(c,cx-5,20,1,14,WB);px(c,cx+5,20,1,14,WB);px(c,cx,21,1,12,WD);px(c,cx-4,26,9,1,WD);
  px(c,cx-3,22,2,3,HL);px(c,cx+2,28,2,4,HL);px(c,cx-7,19,15,1,OUT);px(c,cx-7,34,15,1,OUT);px(c,cx-1,35,3,2,OUT);px(c,cx,35,1,1,'#c89a4a');px(c,cx,37,1,4,'#b8402e');px(c,cx-1,40,3,2,'#b8402e');
  if(eve){var e=Math.min(cx+10,82);c.fillStyle='rgba(255,215,140,.20)';c.fillRect(cx-9,18,e-(cx-9),20);c.fillStyle='rgba(255,215,140,.10)';c.fillRect(cx-14,14,e-(cx-14),28)}}
function bandaji(c,x,Q){var W=Q.bench,WH=dk(W,1.25),WD=dk(W,.72),BR='#c89a4a',BRD='#9a7430';
  // 반닫이 chest
  px(c,x-1,57,34,27,OUT);px(c,x,58,32,22,W);px(c,x,58,32,1,WH);px(c,x,66,32,1,WD);px(c,x,79,32,1,WD);
  for(var q=x+3;q<x+30;q+=7)px(c,q,67,1,12,dk(W,.88));
  [[x+3,60],[x+25,60],[x+3,72],[x+25,72]].forEach(function(p){px(c,p[0],p[1],4,4,BR);px(c,p[0],p[1],4,1,'#e8c070');px(c,p[0]+1,p[1]+1,2,2,BRD)});
  px(c,x+12,62,8,7,OUT);px(c,x+13,63,6,5,BR);px(c,x+13,63,6,1,'#e8c070');disc(c,x+16,66,1,BRD);px(c,x+16,68,1,3,BRD);
  px(c,x+1,80,4,4,OUT);px(c,x+2,80,2,3,WD);px(c,x+27,80,4,4,OUT);px(c,x+28,80,2,3,WD);
  // 달항아리 (moon jar)
  disc(c,x+9,49,7,OUT);disc(c,x+9,49,6,'#f4efe2');px(c,x+6,41,7,2,OUT);px(c,x+7,41,5,1,'#f4efe2');px(c,x+5,56,9,1,OUT);px(c,x+4,44,2,3,'#ffffff');px(c,x+12,51,2,3,'#e2dccb');px(c,x+11,47,3,1,'#ebe5d6');
  // 벚꽃 분재 in celadon pot
  var px0=x+22;px(c,px0-1,51,10,6,OUT);px(c,px0,52,8,4,'#8ac0a8');px(c,px0,52,8,1,'#a8d4c0');
  line(c,px0+4,51,px0+5,45,'#4a2e1e');line(c,px0+5,45,px0+1,41,'#4a2e1e');line(c,px0+5,45,px0+9,40,'#4a2e1e');
  [[px0,40,2],[px0+4,37,3],[px0+9,38,2],[px0+7,42,2],[px0+1,44,2]].forEach(function(p){disc(c,p[0],p[1],p[2]+1,OUT)});[[px0,40,2],[px0+4,37,3],[px0+9,38,2],[px0+7,42,2],[px0+1,44,2]].forEach(function(p,i){disc(c,p[0],p[1],p[2],['#ffb8cc','#ff9ab8','#ffc8d8'][i%3]);px(c,p[0]-1,p[1]-1,1,1,'#ffe4ec')});px(c,px0-2,55,1,1,'#ffb8cc')}
function hanjiDeco(c,Q,eve){var BR='#c89a4a',BD='#9a7430';
  // brass ring pulls on inner edges of both panels
  [[33,37],[41,37]].forEach(function(p){px(c,p[0],p[1]-2,2,2,BR);disc(c,p[0]+1,p[1]+2,2,OUT);disc(c,p[0]+1,p[1]+2,1,BR);px(c,p[0]+1,p[1]+2,1,1,BD)});
  // dried flower bundle hung on left frame
  px(c,9,11,1,4,'#3a2a1e');px(c,7,15,5,2,OUT);px(c,8,15,3,1,'#c8a070');line(c,9,17,7,25,'#8a6a3a');line(c,9,17,11,25,'#8a6a3a');line(c,9,17,9,26,'#8a6a3a');[[7,25,'#d8a0b0'],[9,26,'#efe2c4'],[11,25,'#c8a0d0'],[8,22,'#e8c070']].forEach(function(p){px(c,p[0]-1,p[1]-1,3,3,OUT);px(c,p[0],p[1],1,1,p[2])})}
function moonJar(c,cx){disc(c,cx,61,8,OUT);disc(c,cx,61,7,'#f4efe2');px(c,cx-4,52,9,2,OUT);px(c,cx-3,52,7,1,'#f4efe2');px(c,cx-3,53,7,1,'#ebe4d2');px(c,cx-5,69,11,1,OUT);px(c,cx-5,56,2,4,'#ffffff');px(c,cx-4,55,1,1,'#ffffff');px(c,cx+3,63,3,3,'#e2dccb');px(c,cx+5,60,1,3,'#e2dccb');px(c,cx-1,66,5,1,'#ebe5d6')}
function kotatsu(c,Q,eve){var RG='#c8b088',RD='#a8906a',T=Q.bench,TH=dk(T,1.3),TD=dk(T,.72),QL='#3e5a7a',QH='#5a7898',QD='#2e4460',CR='#efe2c4';
  // woven rug
  px(c,1,78,58,17,OUT);px(c,2,79,56,15,RG);px(c,3,80,54,13,RD);px(c,4,81,52,11,RG);for(var y=82;y<92;y+=2)for(var x=5+(y%4?0:2);x<56;x+=4)px(c,x,y,2,1,RD);c.save();c.translate(9,0);
  // quilt (이불) draped
  px(c,4,73,36,13,OUT);px(c,5,73,34,12,QL);px(c,5,73,34,1,QH);for(var x=9;x<38;x+=7)px(c,x,74,1,11,QD);px(c,3,84,38,3,OUT);px(c,4,84,36,2,QL);px(c,4,85,36,1,QD);
  [[8,77],[15,80],[22,76],[29,79],[35,77],[12,83],[26,83]].forEach(function(p){px(c,p[0],p[1],1,1,CR);px(c,p[0]-1,p[1],1,1,QH)});
  // wooden top slab
  px(c,2,68,40,6,OUT);px(c,3,69,38,1,TH);px(c,3,70,38,2,T);px(c,3,72,38,1,TD);
  // tea set
  px(c,10,63,8,6,OUT);px(c,11,64,6,4,'#8ac0a8');px(c,11,64,6,1,'#a8d4c0');px(c,13,62,2,2,OUT);px(c,17,65,3,1,OUT);px(c,8,65,2,2,OUT);
  [24,29].forEach(function(x){px(c,x,65,4,4,OUT);px(c,x+1,66,2,2,'#f4efe2')});px(c,33,66,6,3,OUT);px(c,34,67,4,1,TD);
  if(eve){c.fillStyle='rgba(255,180,100,.16)';c.fillRect(5,86,34,4)}c.restore()}
function sofaH(c,x,y,w,C){var L=dk(C,1.12),H=dk(C,1.3),S=dk(C,.84),D=dk(C,.68),LG='#3a2a1e';
  px(c,x,y-1,w,1,OUT);px(c,x-1,y,w+2,12,OUT);px(c,x,y,w,12,C);px(c,x,y,1,1,OUT);px(c,x+w-1,y,1,1,OUT);
  var hw=w>>1;[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0]+1,y+1,p[1]-2,2,L);px(c,p[0]+3,y+1,p[1]-7,1,H);px(c,p[0],y+9,p[1],3,S);if(i)px(c,p[0],y+1,1,11,D)});
  px(c,x-1,y+11,w+2,10,OUT);[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0],y+12,p[1],7,C);px(c,p[0]+1,y+12,p[1]-2,1,H);px(c,p[0],y+13,p[1],1,L);px(c,p[0],y+18,p[1],1,S);if(i)px(c,p[0],y+12,1,7,D)});
  px(c,x,y+19,w,2,D);
  [x-5,x+w].forEach(function(ax,i){px(c,ax-1,y+5,7,17,OUT);px(c,ax,y+6,5,15,C);px(c,ax,y+6,5,1,H);px(c,ax,y+7,5,2,L);px(c,ax,y+18,5,3,S);px(c,i?ax:ax+4,y+9,1,9,D);px(c,ax+1,y+5,3,1,OUT)});
  [x-3,x+w+2].forEach(function(lx){px(c,lx-1,y+21,4,4,OUT);px(c,lx,y+21,2,3,LG)})}
PHX.H={name:'먹색 & 한지 빛',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){var Q=window.HQ||HQS.ink;
  px(c,0,0,160,70,Q.wall);var TB=Q.top||Q.beam;px(c,0,0,160,5,TB);px(c,0,1,160,1,dk(TB,1.18));px(c,0,5,160,1,dk(TB,.7));px(c,0,6,160,1,OUT);
  // backlit hanji panels
  [[6,12,30,50],[40,12,30,50]].forEach(function(p){px(c,p[0]-1,p[1]-1,p[2]+2,p[3]+2,Q.beam);px(c,p[0],p[1],p[2],p[3],eve?'#ffe8b8':'#f2eadc');for(var q=p[0]+6;q<p[0]+p[2];q+=6)px(c,q,p[1],1,p[3],eve?'#d8b070':'#c8b8a0');for(var q=p[1]+10;q<p[1]+p[3];q+=10)px(c,p[0],q,p[2],1,eve?'#d8b070':'#c8b8a0')});
  if(eve){c.fillStyle='rgba(255,220,150,.10)';c.fillRect(0,62,76,10)}
  gardenView(c,84,12,70,50,t,f,an,Q.beam);
  px(c,L,64,R-L,6,Q.base);px(c,L,69,R-L,1,'#5a4a3a');px(c,L,70,R-L,26,Q.floor);for(var x=L;x<R;x+=10)px(c,x,70,1,26,Q.line);
  // long low bench + bonsai + celadon
  kotatsu(c,Q,eve);hanjiDeco(c,Q,eve);
  // (bandaji items drawn in bandaji())
  // charcoal sofa
  sofaH(c,109,60,38,Q.sofa);
  var TB=Q.bench,TH=dk(TB,1.3),TD=dk(TB,.72);px(c,110,82,36,5,OUT);px(c,111,83,34,1,TH);px(c,111,84,34,1,TB);px(c,111,85,34,1,TD);[113,141].forEach(function(lx){px(c,lx-1,87,4,7,OUT);px(c,lx,87,2,6,Q.leg);px(c,lx-1,93,4,1,Q.leg)});px(c,115,89,26,1,Q.leg);px(c,115,77,10,5,OUT);px(c,116,77,8,4,'#f4efe2');px(c,116,77,8,1,'#ffffff');[[117,75],[120,74],[123,75],[119,76],[122,76]].forEach(function(p){disc(c,p[0],p[1],1,OUT)});[[117,75],[120,74],[123,75],[119,76],[122,76]].forEach(function(p){px(c,p[0],p[1],1,1,'#f08a2a');px(c,p[0]-1,p[1],1,1,'#e07820')});px(c,120,72,1,1,'#3e8a4c');c.save();c.translate(-7,0);px(c,141,74,4,8,OUT);px(c,142,75,2,7,'#8ac0a8');line(c,143,74,140,68,'#4a2e1e');line(c,143,74,146,69,'#4a2e1e');[[140,68],[146,69],[142,70]].forEach(function(p){px(c,p[0],p[1],1,1,'#ff9ab8')});c.restore()}};
// I 대청 리빙
PHX.I={name:'대청 리빙',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){
  px(c,0,0,160,70,'#f2ece2');for(var x=0;x<160;x+=6){px(c,x,0,3,9,'#8a5a32')}px(c,0,0,160,3,'#5a3a22');px(c,0,9,160,2,'#6b4226');
  [0,46,154].forEach(function(x){px(c,x,11,6,59,'#6b4226')});
  gardenView(c,54,16,98,46,t,f,an,'#3a2414');for(var q=54+32;q<152;q+=33)px(c,q,16,2,46,'#3a2414');
  px(c,L,70,R-L,26,'#c8945a');for(var x=L;x<R;x+=8)px(c,x,70,1,26,'#a8784a');for(var y=78;y<96;y+=9)px(c,L,y,R-L,1,'#b4844e');
  // linear hanji pendant
  px(c,96,0,1,14,'#3a2414');px(c,124,0,1,14,'#3a2414');px(c,92,14,38,4,OUT);px(c,93,15,36,2,eve?'#ffe8b8':'#f8f2e4');if(eve){c.fillStyle='rgba(255,226,160,.12)';c.fillRect(88,70,46,10)}
  // wall shelf with baekja
  px(c,8,40,34,2,'#8a5a32');disc(c,16,34,5,OUT);disc(c,16,34,4,'#f8f6f0');px(c,28,30,5,10,OUT);px(c,29,31,3,9,'#f8f6f0');px(c,36,34,4,6,OUT);px(c,37,35,2,5,'#8ac0a8');
  px(c,10,14,26,20,OUT);px(c,11,15,24,18,'#f6efdc');line(c,14,30,22,20,'#3a3a3a');line(c,22,20,30,28,'#3a3a3a');px(c,28,18,2,2,'#c83a3a');
  // modern sofa + jogakbo cushions + soban table
  rSofa(c,98,66,52,'#e8e0d0');px(c,104,62,9,8,OUT);px(c,105,63,4,3,'#c83a3a');px(c,109,63,3,3,'#2e6aa8');px(c,105,66,7,3,'#ffd84a');px(c,136,62,9,8,OUT);px(c,137,63,7,6,'#2e8a6a');
  shape(c,[[112,84,26,3,'#8a4a2a']]);px(c,115,87,2,6,'#6a3a1a');px(c,133,87,2,6,'#6a3a1a');px(c,118,80,4,4,'#f8f6f0');rLaptop(c,124,75,on,f,an);
  px(c,10,72,30,8,OUT);px(c,11,73,28,6,'#c83a3a');for(var x=13;x<38;x+=5)px(c,x,75,2,2,'#ffd84a')}};
function gardenRich(c,wx,wy,ww,wh,t,f,an,frame){var night=t==='night',dusk=t==='dusk',P=SKY[t];px(c,wx-2,wy-2,ww+4,wh+4,frame);for(var y=0;y<wh;y++)px(c,wx,wy+y,ww,1,P[Math.min(3,y*4/wh|0)]);
  if(night){disc(c,wx+ww-11,wy+8,3,'#f4ecd8');for(var i=0;i<9;i++)px(c,wx+(i*17%ww),wy+(i*7%14)+2,1,1,'#f4ecd8')}else if(dusk)disc(c,wx+ww-12,wy+16,4,'#ff9a4a');else{disc(c,wx+ww-11,wy+8,3,'#ffe06a');[[10,8],[16,6]].forEach(function(b,i){var bx=wx+b[0]+(an?((f>>1)+i*7)%30:0);if(bx<wx+ww-3){px(c,bx,wy+b[1],1,1,OUT);px(c,bx+1,wy+b[1]-1,1,1,OUT);px(c,bx+2,wy+b[1],1,1,OUT)}})}
  // far mountains (2 layers)
  for(var x=0;x<ww;x++){var h1=6+Math.round(Math.sin(x/9)*3+Math.sin(x/4)*1.2);px(c,wx+x,wy+22-h1,1,h1,night?'#2a3058':'#9ab0d0')}
  for(var x=0;x<ww;x++){var h2=4+Math.round(Math.sin(x/6+1)*2+1);px(c,wx+x,wy+26-h2,1,h2,night?'#24304a':'#7a9ab8')}
  // stone wall with tile cap
  px(c,wx,wy+26,ww,6,night?'#5a5868':'#cfc8b8');for(var q=wx;q<wx+ww;q+=6)px(c,q,wy+27,5,2,night?'#4a4858':'#b8b0a0');px(c,wx,wy+25,ww,2,'#3a3f58');
  // lawn + pond + stepping stones
  px(c,wx,wy+32,ww,wh-32,night?'#2e4a3a':'#7ab868');
  var pdx=wx+ww-17,pdy=wy+36;for(var y=0;y<10;y++){var hw=Math.round(16*Math.sqrt(Math.max(0,1-Math.pow((y-4.5)/5.2,2))));px(c,pdx-hw-1,pdy+y,hw*2+2,1,night?'#4a4858':'#a8a498');px(c,pdx-hw,pdy+y,hw*2,1,night?'#1e3a6a':'#4aa0d8')}for(var x=pdx-10;x<pdx+12;x+=7)px(c,x+(an?(f>>1)%3:0),pdy+3+((x>>2)%2)*3,4,1,night?'#4a6aa8':'#a8d8f4');[[pdx-8,pdy+7],[pdx+9,pdy+2]].forEach(function(p){disc(c,p[0],p[1],2,night?'#1e5a3a':'#3e9a4c')})
  var kx=pdx-8+(an?((f>>1)%14):0);px(c,kx,pdy+4,4,1,'#ff8a3a');px(c,kx+4,pdy+4,1,1,'#ffffff');var k2=pdx+6-(an?((f>>2)%10):0);px(c,k2,pdy+6,3,1,'#ffffff');px(c,k2-1,pdy+6,1,1,'#ff8a3a');
  [[8,46],[16,44],[24,47],[33,45]].forEach(function(s){px(c,wx+s[0],wy+s[1],5,2,night?'#6a6878':'#c8c4b8');px(c,wx+s[0],wy+s[1],5,1,night?'#7a7888':'#dcd8cc')});
  // stone lantern
  var lx=wx+6,ly=wy+28;px(c,lx+2,ly+8,3,8,night?'#6a6878':'#a8a498');px(c,lx,ly+4,7,4,night?'#6a6878':'#b8b4a8');px(c,lx+2,ly+5,3,2,night?'#ffd060':'#5a5848');px(c,lx-1,ly+2,9,2,night?'#5a5868':'#9a968a');px(c,lx+3,ly,1,2,night?'#5a5868':'#9a968a');if(night){c.fillStyle='rgba(255,210,110,.25)';c.fillRect(lx-3,ly+2,13,9)}
  // pine (centre) + red maple (right) + azalea bushes
  var tx=wx+ww*0.42|0;line(c,tx,wy+44,tx+4,wy+12,'#5a3a22');line(c,tx+1,wy+44,tx+5,wy+12,'#5a3a22');[[-6,14,7],[8,18,6],[2,9,5],[-2,22,5]].forEach(function(p){px(c,tx+p[0]-p[2],wy+p[1],p[2]*2,3,night?'#1e4a2e':'#2e7a3e');px(c,tx+p[0]-p[2]+2,wy+p[1]-1,p[2]*2-4,1,night?'#2e5a3a':'#3e9a4c')});
}
var __Hroom=PHX.H.room;
PHX.H2={name:'먹색 & 한지 빛 (풍경 강화)',out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){__Hroom(c,L,R,t,eve,f,an,on);gardenRich(c,84,12,70,50,t,f,an,'#1e1e24');hLantern(c,76,eve,window.HQ||HQS.ink)}};
delete PHX.G;delete PHX.I;

function hvar(k,name){return{name:name,out:PHX.A3.out,room:function(c,L,R,t,eve,f,an,on){window.HQ=HQS[k];PHX.H2.room(c,L,R,t,eve,f,an,on);window.HQ=null}}}
PHX.Q1=hvar('indigo','쪽빛');PHX.Q2=hvar('ochre','황토');PHX.Q3=hvar('pine','솔빛');PHX.Q0=hvar('ink','먹색 (지금 시안)');
delete PHX.H;
