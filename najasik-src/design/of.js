
// ===== 4단계 오피스텔 시안 OA/OB/OC =====
function monitor(c,x,y,on,f,an){px(c,x-1,y-1,17,12,OUT);px(c,x,y,15,10,on?(an&&f%4<2?'#8fe3ff':'#bfefff'):'#2a2a3a');if(on){px(c,x+2,y+3,8,1,'#2f8fd0');px(c,x+2,y+6,6,1,'#2f8fd0')}else px(c,x+1,y+1,4,1,'#4a4a5a');px(c,x+7,y+11,2,3,OUT);px(c,x+4,y+13,8,1,OUT)}
function kitchenette(c,x,w,top,body,ctr,tile){// upper cabinet + counter + tiles
  shape(c,[[x,12,w,14,top]]);for(var q=x+(w/3|0);q<x+w-1;q+=(w/3|0))px(c,q,12,1,14,dk(top,.9));for(var q=x+3;q<x+w;q+=(w/3|0))px(c,q+(w/3|0)-6,22,3,1,dk(top,.75));
  if(tile){px(c,x,26,w,30,tile);for(var y=29;y<56;y+=3)px(c,x,y,w,1,dk(tile,.93))}
  shape(c,[[x,56,w,2,ctr],[x,58,w,26,body]]);for(var q=x+(w/2|0);q<x+w-1;q+=(w/2|0))px(c,q,59,1,25,dk(body,.9));px(c,x+4,61,4,1,dk(body,.7));px(c,x+(w/2|0)+4,61,4,1,dk(body,.7));
  px(c,x+4,54,12,2,OUT);px(c,x+5,54,10,1,'#3a3a44');px(c,x+w-12,50,1,6,'#8a8e98');px(c,x+w-12,50,4,1,'#8a8e98')}

// OA 모던 그레이
PHX.OA={name:'모던 그레이 오피스텔',
 out:function(c,x,base,night,blink){var W=30,H=54,F=night?'#9a9aa0':'#e2e0dc',S=night?'#86868c':'#c8c6c0',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-4,base-H,4,H,S);px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,'#f4f4f2');
  [x+3,x+11,x+19].forEach(function(wx){px(c,wx-1,base-H+3,7,H-15,OUT);for(var y=base-H+3;y<base-12;y++)px(c,wx,y,5,1,(y-(base-H+3))%6===5?F:(litW(wx,(y/6|0),night)?'#ffd96a':G))});
  px(c,x+7,base-10,16,2,OUT);px(c,x+8,base-10,14,1,'#5a6070');px(c,x+10,base-8,10,8,OUT);px(c,x+11,base-7,8,7,night?'#ffd96a':'#bfe0f0');px(c,x+15,base-7,1,7,OUT)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2f2f0');px(c,0,0,160,2,'#e0e0dc');rBase(c,L,R,'#e0e0dc');
  px(c,L,70,R-L,26,'#cfc8bc');for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#bab2a4');for(var x=L+(i%2?10:30);x<R;x+=40)px(c,x,y-5,1,5,'#bab2a4')}
  kitchenette(c,2,40,'#ffffff','#ffffff','#9a9aa0','#e8e8e4');pot(c,30,48,'#ffffff');[[32,45],[34,43],[36,45]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  rvView(c,100,8,54,46,t,'#5a6070',18);
  shape(c,[[96,62,60,2,'#ffffff']]);px(c,98,64,2,20,'#5a6070');px(c,152,64,2,20,'#5a6070');monitor(c,104,47,on,f,an);monitor(c,122,47,on,f,an);px(c,142,57,6,5,OUT);px(c,143,58,4,4,'#c8925a');
  // chair
  shape(c,[[134,64,10,10,'#3a3e4a'],[132,74,14,3,'#3a3e4a']]);px(c,138,77,2,7,'#5a6070');px(c,134,84,10,1,OUT);
  px(c,76,0,1,6,OUT);px(c,72,6,9,2,OUT);px(c,73,6,7,1,eve?'#fff2c8':'#ffffff');if(eve)warmGlow(c,60,70,34,12,.10);
  px(c,58,82,40,11,OUT);px(c,59,83,38,9,'#d8dcE4');px(c,61,85,34,5,'#c8ccd8')}};

// OB 복층 오피스텔
PHX.OB={name:'복층 오피스텔',
 out:function(c,x,base,night,blink){var W=30,H=56,F=night?'#2e3444':'#4a5468',S=night?'#262c3a':'#3e4658',G=night?'#1e2a4a':'#9ac0dc';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-4,base-H,4,H,S);
  for(var j=0;j<5;j++){var y=base-H+3+j*9;px(c,x+2,y,W-6,7,G);for(var q=x+2;q<x+W-4;q+=3)if(litW(q,y,night))px(c,q,y+1,2,5,'#ffe6a0');px(c,x+2,y+3,W-6,1,F);px(c,x,y+7,W,2,night?'#8a92a8':'#e8e8ec')}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,'#8a92a8');
  px(c,x+9,base-8,12,8,OUT);px(c,x+10,base-7,10,7,night?'#ffd96a':'#bfe0f0');px(c,x+15,base-7,1,7,OUT);px(c,x+7,base-10,16,2,OUT);px(c,x+8,base-10,14,1,'#c89a4a')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f4f2ee');rBase(c,L,R,'#dcd8d0');oakFloor(c,L,R,'#d8b888','#c09e70');
  rvView(c,62,6,36,58,t,'#3e4658',18);
  // loft deck left (bed upstairs)
  px(c,0,30,58,4,OUT);px(c,0,30,57,3,'#c8925a');px(c,0,32,57,1,'#a8723e');
  px(c,2,22,30,8,OUT);px(c,3,23,28,6,'#ffffff');px(c,3,22,8,4,'#e8e4da');px(c,14,24,17,5,'#8aa8c8');px(c,14,24,17,1,'#a8c0dc');
  for(var q=1;q<36;q+=4)px(c,q,18,1,12,'#3a3e4a');px(c,0,17,36,1,'#3a3e4a');px(c,0,18,36,1,'#5a6070');
  // ladder stairs
  for(var y=34;y<84;y+=6){px(c,44,y,12,2,OUT);px(c,45,y,10,1,'#c8925a')}px(c,43,30,1,54,'#3a3e4a');
  // under-loft: kitchenette small
  px(c,0,34,42,32,'#ece8e0');shape(c,[[0,56,40,2,'#9a9aa0'],[0,58,40,26,'#ffffff']]);px(c,20,59,1,25,'#e4e0d8');px(c,4,61,4,1,'#b4b0a8');px(c,24,61,4,1,'#b4b0a8');px(c,4,54,12,2,OUT);px(c,26,50,1,6,'#8a8e98');px(c,26,50,4,1,'#8a8e98');
  if(eve){warmGlow(c,0,34,42,22,.14);px(c,8,34,24,1,'#fff2c8')}
  // desk right (quality)
  if(window.OBD){deskPro(c,104,on,f,an,eve)}else{
  shape(c,[[106,62,50,2,'#c8925a']]);px(c,108,64,2,20,'#a8723e');px(c,152,64,2,20,'#a8723e');monitor(c,116,47,on,f,an);px(c,136,55,8,7,OUT);px(c,137,56,6,6,'#ffffff');px(c,137,56,6,1,'#5a8a6a');
  px(c,146,48,1,14,OUT);px(c,143,46,7,3,OUT);px(c,144,47,5,1,eve?'#fff2c8':'#e8e4da');if(eve)warmGlow(c,138,49,18,13,.14);
  shape(c,[[124,66,10,8,'#efe4cc'],[122,74,14,3,'#efe4cc']]);px(c,128,77,2,7,'#a8723e');}
  px(c,60,82,40,11,OUT);px(c,61,83,38,9,'#e8e0cc');for(var q=63;q<97;q+=4)px(c,q,87,2,1,'#c8925a')}};

// OC 호텔식 스튜디오
PHX.OC={name:'호텔식 스튜디오',
 out:function(c,x,base,night,blink){var W=30,H=54,F=night?'#a8a4a0':'#f4f2ee',WD=night?'#6a4e38':'#b8865a',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);
  for(var j=0;j<6;j++){var y=base-H+3+j*8;for(var k=0;k<2;k++){var wx=x+3+k*13;px(c,wx-1,y-1,12,7,OUT);px(c,wx,y,10,5,litW(wx,y,night)?'#ffd96a':G);for(var q=wx+1;q<wx+10;q+=2)px(c,q,y,1,5,WD)}}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,WD);
  px(c,x+9,base-8,12,8,OUT);px(c,x+10,base-7,10,7,night?'#ffd96a':'#bfe0f0');px(c,x+15,base-7,1,7,OUT);px(c,x+7,base-10,16,2,OUT);px(c,x+8,base-10,14,1,WD)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#efe8dc');px(c,0,0,160,2,'#e0d6c6');rBase(c,L,R,'#d8ccb8');
  px(c,L,70,R-L,26,'#b8a48a');for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#a8947a');for(var x=L+(i%2?14:34);x<R;x+=40)px(c,x,y-5,1,5,'#a8947a')}
  // window with sheer
  rvView(c,56,8,46,40,t,'#ffffff',23);px(c,52,5,54,2,OUT);for(var y=7;y<52;y++){px(c,52,y,5,1,(y%3)?'#faf8f4':'#ece6dc');px(c,101,y,5,1,(y%3)?'#faf8f4':'#ece6dc')}
  // bed + headboard left
  px(c,0,36,44,30,OUT);px(c,1,37,42,29,'#c8a882');for(var x=3;x<42;x+=5)px(c,x,38,1,27,'#b8966e');
  shape(c,[[2,66,40,8,'#ffffff'],[2,74,40,6,'#a8906e']]);px(c,4,62,12,5,OUT);px(c,5,63,10,3,'#ffffff');px(c,18,67,24,7,'#7a8aa8');px(c,18,67,24,1,'#9aa8c4');px(c,2,80,2,4,OUT);px(c,40,80,2,4,OUT);
  // wall sconce
  px(c,22,22,5,6,OUT);px(c,23,23,3,4,eve?'#fff2c8':'#e8dcc4');if(eve)warmGlow(c,14,28,22,10,.14);
  // desk right
  shape(c,[[112,62,44,2,'#6a4a32']]);px(c,114,64,2,20,'#6a4a32');px(c,152,64,2,20,'#6a4a32');rLaptop(c,120,53,on,f,an);px(c,140,53,6,9,OUT);px(c,141,54,4,8,'#e8dcc4');px(c,140,50,6,3,OUT);px(c,141,51,4,1,eve?'#fff2c8':'#ffffff');
  shape(c,[[130,66,10,8,'#c8a882'],[128,74,14,3,'#c8a882']]);px(c,134,77,2,7,'#6a4a32');
  px(c,60,82,40,11,OUT);px(c,61,83,38,9,'#ece4d4');px(c,63,85,34,5,'#e0d6c2')}};

function deskPro(c,x,on,f,an,eve){var T='#d6a66e',TH='#ecc48e',TE='#b88650',TS='#9a6c3e',MT='#3a3e4a',MH='#5a6070',W='#f6f4f0',WS='#dcd8d0';
  px(c,x+2,31,46,3,OUT);px(c,x+3,31,44,1,TH);px(c,x+3,32,44,1,TE);px(c,x+6,34,2,3,MT);px(c,x+42,34,2,3,MT);
  [[x+6,'#4a6a9a',9],[x+9,'#e8dcc4',8],[x+12,'#c86a50',9],[x+15,'#5a8a6a',7]].forEach(function(b){px(c,b[0]-1,30-b[2],4,b[2]+1,OUT);px(c,b[0],31-b[2],2,b[2],b[1]);px(c,b[0],33-b[2],2,1,dk(b[1],.8))});px(c,x+18,24,1,7,OUT);line(c,x+18,24,x+22,30,OUT);px(c,x+19,25,1,5,'#e8dcc4');
  px(c,x+28,25,7,6,OUT);px(c,x+29,26,5,5,W);px(c,x+29,26,5,1,'#ffffff');[[x+29,22],[x+31,20],[x+33,22],[x+30,24],[x+34,24]].forEach(function(p){disc(c,p[0],p[1],2,OUT)});[[x+29,22],[x+31,20],[x+33,22],[x+30,24],[x+34,24]].forEach(function(p,i){disc(c,p[0],p[1],1,i%2?'#4e9a4a':'#6ac070')});
  px(c,x+39,27,5,4,OUT);px(c,x+40,28,3,3,'#c8764e');px(c,x+41,26,1,2,'#5fb86a');px(c,x+42,25,1,2,'#5fb86a');
  // top slab
  px(c,x-1,60,54,5,OUT);px(c,x,61,52,1,TH);px(c,x,62,52,1,T);px(c,x,63,52,1,TE);
  // left: black metal frame leg
  px(c,x+2,65,3,20,OUT);px(c,x+3,65,1,19,MH);px(c,x,84,8,2,OUT);
  // right: white drawer unit
  px(c,x+35,65,16,20,OUT);px(c,x+36,65,14,19,W);px(c,x+36,71,14,1,WS);px(c,x+36,77,14,1,WS);[68,74,80].forEach(function(y){px(c,x+41,y,4,1,'#8a8e98')});px(c,x+36,65,14,1,WS);
  // monitor on stand
  var mx=x+12,my=42;px(c,mx-1,my-1,23,15,OUT);px(c,mx,my,21,13,'#2a2a34');px(c,mx+1,my+1,19,11,on?(an&&f%4<2?'#8fe3ff':'#bfefff'):'#1e2030');
  if(on){px(c,mx+3,my+3,10,1,'#2f8fd0');px(c,mx+3,my+6,13,1,'#2f8fd0');px(c,mx+3,my+9,7,1,'#2f8fd0')}else{px(c,mx+2,my+2,6,1,'#3a3e50');px(c,mx+2,my+3,3,1,'#3a3e50')}
  px(c,mx+9,my+14,3,4,OUT);px(c,mx+10,my+14,1,3,MH);px(c,mx+5,my+17,11,2,OUT);px(c,mx+6,my+17,9,1,MH);
  // keyboard + mouse
  px(c,x+11,58,20,3,OUT);px(c,x+12,58,18,2,'#e8e8ec');for(var q=x+13;q<x+29;q+=2)px(c,q,58,1,1,'#c8c8d0');px(c,x+33,58,3,3,OUT);px(c,x+34,58,1,2,'#e8e8ec');
  // arch desk lamp
  px(c,x+46,59,5,2,OUT);px(c,x+48,46,1,13,OUT);line(c,x+48,46,x+42,42,OUT);px(c,x+39,41,6,3,OUT);px(c,x+40,42,4,1,eve?'#fff2c8':MH);if(eve)warmGlow(c,x+34,44,16,16,.15);
  // mug + small plant
  px(c,x+3,54,5,6,OUT);px(c,x+4,55,3,5,W);px(c,x+7,56,2,2,OUT);px(c,x+36,56,6,5,OUT);px(c,x+37,57,4,4,'#c8764e');px(c,x+37,57,4,1,'#e08a5e');[[x+37,54],[x+39,52],[x+41,54]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  // ergonomic chair
  var cx=x+22,C='#2e323e',CH='#4a5062',ME='#3e4454';
  px(c,cx-8,58,17,14,OUT);px(c,cx-7,59,15,12,ME);for(var q=cx-6;q<cx+7;q+=2)px(c,q,60,1,10,C);px(c,cx-7,59,15,1,CH);
  px(c,cx-3,55,7,4,OUT);px(c,cx-2,56,5,2,ME);px(c,cx-2,56,5,1,CH);
  px(c,cx-10,71,21,5,OUT);px(c,cx-9,72,19,3,C);px(c,cx-9,72,19,1,CH);
  [cx-11,cx+9].forEach(function(ax){px(c,ax,66,3,2,OUT);px(c,ax+1,67,1,5,OUT)});
  px(c,cx-1,76,3,6,OUT);px(c,cx,76,1,5,'#8a8e98');
  px(c,cx-8,82,17,2,OUT);px(c,cx-7,82,15,1,'#5a5e6a');[cx-8,cx,cx+8].forEach(function(wx){px(c,wx-1,84,3,2,OUT)})}
PHX.OB2={name:'복층 오피스텔 · 책상/의자 수정',out:PHX.OB.out,room:function(){window.OBD=1;PHX.OB.room.apply(this,arguments);window.OBD=null}};
