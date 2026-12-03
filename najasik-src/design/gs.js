
// expose lv0 room as roomL0 for the harness (same output)
(function(){var src=drawRoom.toString(),a=src.indexOf('if(lv===0){'),b=src.indexOf('else if(lv===1)');var body=src.slice(a+11,src.lastIndexOf('}',b));
  roomL0=eval('(function(c,L,R,t,eve,f,an,on,night,st,RM){'+body+'})');drawRoom=eval('('+src.slice(0,a)+'if(lv===0)roomL0(c,L,R,t,eve,f,an,on,night,st,RM);\n  '+src.slice(b)+')')})();
// ===== 0단계 고시원 시안 GA/GB/GC =====
function fluo(c,cx,y,eve){px(c,cx,0,1,y,OUT);px(c,cx-8,y,17,3,OUT);px(c,cx-7,y+1,15,1,eve?'#f4fff8':'#ffffff')}
function builtinDesk(c,x,w,top,wood,on,f,an){// upper cabinet + desk + under fridge
  shape(c,[[x,top-30,w,12,wood]]);px(c,x+(w>>1),top-30,1,12,dk(wood,.85));px(c,x+(w>>1)-3,top-24,2,1,dk(wood,.7));px(c,x+(w>>1)+2,top-24,2,1,dk(wood,.7));
  shape(c,[[x,top,w,2,wood]]);px(c,x,top+2,w,1,dk(wood,.8));
  if(window.GNF){[x+1,x+w-3].forEach(function(lx){px(c,lx-1,top+3,4,19,OUT);px(c,lx,top+3,2,18,dk(wood,.75))})}else{px(c,x+w-15,top+3,14,14,OUT);px(c,x+w-14,top+3,12,13,'#e8e8ec');px(c,x+w-4,top+6,1,4,'#8a8e98');
  px(c,x+1,top+2,2,18,dk(wood,.75))}rLaptop(c,x+3,top-9,on,f,an)}

// GA 상가 건물 고시원
PHX.GA={name:'상가 건물 고시원',
 out:function(c,x,base,night,blink){var W=18,H=30,F=night?'#6a6c78':'#a8aab4',S=night?'#5a5c68':'#9294a0',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-3,base-H,3,H,S);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#8a8c98':'#d0d2da');
  for(var j=0;j<3;j++){var y=base-H+3+j*7;for(var k=0;k<3;k++){var wx=x+2+k*5;px(c,wx-1,y-1,5,5,OUT);px(c,wx,y,3,3,litW(wx,y,night)?'#ffd96a':G)}}
  // vertical sign
  px(c,x+W,base-H+2,4,16,OUT);px(c,x+W+1,base-H+3,2,14,night?'#ffe680':'#f4f0e0');for(var y=base-H+5;y<base-H+16;y+=3)px(c,x+W+1,y,2,1,night?'#d8a020':'#c8b890');
  // 1F shop + awning
  px(c,x-1,base-10,W+2,2,OUT);for(var q=x;q<x+W;q+=3)px(c,q,base-10,2,1,night?'#4a6a8a':'#5a8ad0');px(c,x,base-8,W,8,night?'#3a3c48':'#5a5c68');px(c,x+1,base-7,9,6,night?'#ffd96a':'#cfe6f2');px(c,x+12,base-7,5,7,OUT);px(c,x+13,base-6,3,6,night?'#ffd96a':'#9fc6dc')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];
  px(c,L,0,R-L,70,'#f4f4f0');px(c,L,0,R-L,2,'#e2e2dc');rBase(c,L,R,'#d8d8d2');
  px(c,L,70,R-L,26,'#cdbfa6');for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#b9ab90');for(var x=L+(i%2?6:18);x<R;x+=24)px(c,x,y-5,1,5,'#b9ab90')}
  // tiny window above bed
  px(c,L+6,14,20,14,OUT);for(var y=0;y<12;y++)px(c,L+7,15+y,18,1,P[Math.min(3,y*4/12|0)]);px(c,L+16,15,1,12,'#ffffff');px(c,L+7,15,18,1,'#ffffff');if(night)[[L+10,18],[L+20,21]].forEach(function(s){px(c,s[0],s[1],1,1,'#f4ecd8')});
  // narrow bed
  px(c,L+1,64,30,13,OUT);px(c,L+2,65,28,4,'#ffffff');px(c,L+2,69,28,7,'#c8a070');px(c,L+2,69,28,1,'#dcbc8c');px(c,L+2,61,10,5,OUT);px(c,L+3,62,8,3,'#ffffff');px(c,L+13,64,17,5,'#8a9ab0');px(c,L+13,64,17,1,'#a8b8cc');px(c,L+2,77,2,5,OUT);px(c,L+28,77,2,5,OUT);
  builtinDesk(c,R-30,28,58,'#d2b088',on,f,an);px(c,R-12,52,5,6,OUT);px(c,R-11,53,3,5,'#ffffff');
  // hooks + towel, mirror
  px(c,L+36,30,10,14,OUT);px(c,L+37,31,8,12,'#cfe6f2');px(c,L+38,32,2,6,'#ffffff');
  [L+52,L+56].forEach(function(hx){px(c,hx,32,1,2,OUT)});px(c,L+51,34,7,10,OUT);px(c,L+52,34,5,9,'#8aa8c8');
  fluo(c,(L+R)>>1,6,eve);
  px(c,L+32,84,32,9,OUT);px(c,L+33,85,30,7,'#e8e4da')}};

// GB 리모델링 고시텔
PHX.GB={name:'리모델링 고시텔',
 out:function(c,x,base,night,blink){var W=18,H=28,F=night?'#a89a84':'#ecdcbc',G=night?'#3a4a6a':'#dce8ee';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#6a5a4a':'#a8865e');
  for(var j=0;j<3;j++){var y=base-H+3+j*7;[x+2,x+10].forEach(function(wx){px(c,wx-1,y-1,8,5,OUT);px(c,wx,y,6,3,litW(wx,y,night)?'#ffe8a8':G);px(c,wx,y,6,1,'#ffffff')})}
  px(c,x+4,base-8,10,8,OUT);px(c,x+5,base-7,8,7,night?'#ffd96a':'#bfe0f0');px(c,x+9,base-7,1,7,OUT);px(c,x+2,base-10,14,2,OUT);px(c,x+3,base-10,12,1,'#a8865e');
  if(night){c.fillStyle='rgba(255,220,140,.25)';c.fillRect(x+4,base-9,10,3)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',W='#d8b890';
  px(c,L,0,R-L,70,'#f6f0e6');for(var x=L;x<R;x+=8)px(c,x,40,1,25,'#e2d6c2');px(c,L,40,R-L,25,'#efe4d2');for(var x=L+7;x<R;x+=8)px(c,x,40,1,25,'#dccdb4');px(c,L,39,R-L,1,'#c8b490');
  rBase(c,L,R,'#c8b490');oakFloor(c,L,R,'#d8bc90','#c0a276');
  // storage bed
  px(c,L+1,62,30,18,OUT);px(c,L+2,63,28,4,'#ffffff');px(c,L+2,59,10,5,OUT);px(c,L+3,60,8,3,'#ffffff');px(c,L+13,62,17,5,'#e8dcc4');px(c,L+13,62,17,1,'#f4ecd8');
  px(c,L+2,67,28,12,W);px(c,L+2,73,28,1,dk(W,.8));px(c,L+14,69,4,1,dk(W,.65));px(c,L+14,75,4,1,dk(W,.65));
  // wall shelf + mirror + led
  px(c,L+4,30,26,2,OUT);px(c,L+5,30,24,1,W);[[L+6,'#5a8a6a',6],[L+9,'#c86a50',5],[L+12,'#4a7ac8',6]].forEach(function(b){px(c,b[0],30-b[2],2,b[2],b[1])});pot(c,L+20,23,'#ffffff');[[L+22,20],[L+24,18],[L+26,20]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  builtinDesk(c,R-30,28,58,W,on,f,an);if(eve){px(c,R-30,47,28,1,'#ffe8a8');c.fillStyle='rgba(255,220,140,.14)';c.fillRect(R-30,48,28,10)}
  px(c,R-14,50,1,8,OUT);px(c,R-16,48,5,2,OUT);px(c,R-15,48,3,1,eve?'#fff2c8':'#e8dcc4');
  px(c,(L+R)>>1,0,1,4,OUT);disc(c,(L+R)>>1,6,3,OUT);disc(c,(L+R)>>1,6,2,eve?'#fff2c8':'#ffffff');
  px(c,L+32,84,32,9,OUT);px(c,L+33,85,30,7,'#e8dcc4');for(var q=L+35;q<L+61;q+=4)px(c,q,88,2,1,'#c8a070')}};

// GC 아늑 고시원 · 타공판
PHX.GC={name:'아늑 고시원 · 타공판',
 out:function(c,x,base,night,blink){var W=18,H=28,F=night?'#7a4a40':'#b86048',J=night?'#5a3a34':'#9a4e3a',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);for(var y=base-H+2,i=0;y<base;y+=2,i++){px(c,x,y,W,1,J);for(var q=x+(i%2?2:0);q<x+W;q+=4)px(c,q,y-1,1,1,J)}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#9a9aa0':'#e8e6e0');
  for(var j=0;j<3;j++){var y=base-H+3+j*7;[x+2,x+10].forEach(function(wx){px(c,wx-1,y-1,7,5,OUT);px(c,wx,y,5,3,litW(wx,y,night)?'#ffd96a':G);px(c,wx-1,y+3,7,1,night?'#9a9aa0':'#e8e6e0')})}
  px(c,x+5,base-8,8,8,OUT);px(c,x+6,base-7,6,7,night?'#4a4a52':'#8a8e98');px(c,x+10,base-4,1,1,'#e0a84a');px(c,x+4,base-10,10,2,OUT);px(c,x+5,base-10,8,1,'#5a8a6a')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#efe8dc');px(c,L,0,R-L,2,'#ddd2c0');rBase(c,L,R,'#c8b490');
  px(c,L,70,R-L,26,'#c8a878');for(var y=76;y<96;y+=6)px(c,L,y,R-L,1,'#b0905e');
  // pegboard above bed
  px(c,L+3,14,30,24,OUT);px(c,L+4,15,28,22,'#d8bc90');for(var y=17;y<37;y+=3)for(var x=L+6;x<L+32;x+=3)px(c,x,y,1,1,'#b8986a');
  px(c,L+8,19,1,3,OUT);px(c,L+6,22,5,6,OUT);px(c,L+7,23,3,5,'#5a8ad0');px(c,L+16,18,8,1,OUT);[[L+16,'#c86a50'],[L+19,'#f2d27a'],[L+22,'#5a8a6a']].forEach(function(b){px(c,b[0],19,2,6,b[1])});px(c,L+26,22,1,4,OUT);disc(c,L+26,28,2,OUT);disc(c,L+26,28,1,'#f4ecd8');
  // bed with green blanket
  px(c,L+1,64,30,13,OUT);px(c,L+2,65,28,4,'#ffffff');px(c,L+2,69,28,7,'#a8784a');px(c,L+2,69,28,1,'#c8925a');px(c,L+2,61,10,5,OUT);px(c,L+3,62,8,3,'#ffffff');px(c,L+13,64,17,5,'#5a8a6a');px(c,L+13,64,17,1,'#7aa888');px(c,L+2,77,2,5,OUT);px(c,L+28,77,2,5,OUT);
  builtinDesk(c,R-30,28,58,'#b8865a',on,f,an);
  px(c,R-10,46,1,12,OUT);line(c,R-10,46,R-14,43,OUT);px(c,R-17,42,5,3,OUT);px(c,R-16,43,3,1,eve?'#fff2c8':'#5a8a6a');if(eve)warmGlow(c,R-24,46,20,12,.14);
  pot(c,R-26,20,'#c8764e');[[R-24,17],[R-22,15],[R-20,17]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  fluo(c,(L+R)>>1,6,eve);
  px(c,L+32,84,32,9,OUT);px(c,L+33,85,30,7,'#e8dcc4');for(var q=L+35;q<L+61;q+=5)px(c,q,87,2,3,'#5a8a6a')}};

PHX.GA2={name:'벽돌 상가 고시원',out:function(c,x,base,night,blink){var W=18,H=30,F=night?'#7a4a40':'#b86048',S=night?'#6a4038':'#a05440',J=night?'#5a3a34':'#9a4e3a',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-3,base-H,3,H,S);for(var y=base-H+2,i=0;y<base-10;y+=2,i++){px(c,x,y,W,1,J);for(var q=x+(i%2?2:0);q<x+W;q+=4)px(c,q,y-1,1,1,J)}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#8a8c98':'#d0d2da');
  for(var j=0;j<3;j++){var y=base-H+3+j*7;for(var k=0;k<3;k++){var wx=x+2+k*5;px(c,wx-1,y-1,5,5,OUT);px(c,wx,y,3,3,litW(wx,y,night)?'#ffd96a':G)}}
  // vertical sign
  px(c,x+W,base-H+2,4,16,OUT);px(c,x+W+1,base-H+3,2,14,night?'#ffe680':'#f4f0e0');for(var y=base-H+5;y<base-H+16;y+=3)px(c,x+W+1,y,2,1,night?'#d8a020':'#c8b890');
  // 1F shop + awning
  px(c,x-1,base-10,W+2,2,OUT);for(var q=x;q<x+W;q+=3)px(c,q,base-10,2,1,night?'#4a6a8a':'#5a8ad0');px(c,x,base-8,W,8,night?'#3a3c48':'#5a5c68');px(c,x+1,base-7,9,6,night?'#ffd96a':'#cfe6f2');px(c,x+12,base-7,5,7,OUT);px(c,x+13,base-6,3,6,night?'#ffd96a':'#9fc6dc')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',P=SKY[t];
  px(c,L,0,R-L,70,'#f4f4f0');px(c,L,0,R-L,2,'#e2e2dc');rBase(c,L,R,'#d8d8d2');
  px(c,L,70,R-L,26,'#cdbfa6');for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#b9ab90');for(var x=L+(i%2?6:18);x<R;x+=24)px(c,x,y-5,1,5,'#b9ab90')}
  // tiny window above bed
  px(c,L+6,14,20,14,OUT);for(var y=0;y<12;y++)px(c,L+7,15+y,18,1,P[Math.min(3,y*4/12|0)]);px(c,L+16,15,1,12,'#ffffff');px(c,L+7,15,18,1,'#ffffff');if(night)[[L+10,18],[L+20,21]].forEach(function(s){px(c,s[0],s[1],1,1,'#f4ecd8')});
  // narrow bed
  c.save();c.translate(0,-6);px(c,L+1,64,30,13,OUT);px(c,L+2,65,28,4,'#ffffff');px(c,L+2,69,28,7,'#c8a070');px(c,L+2,69,28,1,'#dcbc8c');px(c,L+2,61,10,5,OUT);px(c,L+3,62,8,3,'#ffffff');px(c,L+13,64,17,5,'#b8402e');px(c,L+13,64,17,1,'#d4604a');px(c,L+13,68,17,1,'#8a2e20');px(c,L+2,77,2,5,OUT);px(c,L+28,77,2,5,OUT);c.restore();
  window.GNF=1;builtinDesk(c,R-30,28,58,'#d2b088',on,f,an);window.GNF=null;px(c,R-12,52,5,6,OUT);px(c,R-11,53,3,5,'#ffffff');
  c.save();c.translate(0,-3);var SW='#b8865a';px(c,R-23,71,14,4,OUT);px(c,R-22,71,12,2,'#d2a070');px(c,R-22,71,12,1,'#e8c090');px(c,R-22,73,12,1,dk(SW,.8));[R-21,R-12].forEach(function(lx){px(c,lx-1,75,3,10,OUT);px(c,lx,75,1,9,SW)});px(c,R-20,80,8,1,SW);c.restore();
  fluo(c,(L+R)>>1,6,eve);
  px(c,L+32,84,32,9,OUT);px(c,L+33,85,30,7,'#e8e4da')}};

// GB 리모델링 고시텔;
