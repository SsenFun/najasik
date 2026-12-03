
// ===== 1단계 원룸 시안 RA/RB/RC =====
function acUnit(c,x,y,night){px(c,x-1,y-1,9,7,OUT);px(c,x,y,7,5,night?'#9a9aa0':'#e8e8e4');disc(c,x+2,y+2,1,night?'#6a6a72':'#8a8e98');px(c,x+5,y+1,1,3,night?'#7a7a82':'#b4b4b0');px(c,x,y+5,1,1,OUT);px(c,x+6,y+5,1,1,OUT)}
function blinds(c,wx,wy,ww,wh,col,down){for(var y=wy;y<wy+down;y+=2)px(c,wx,y,ww,1,col);px(c,wx,wy+down,ww,1,dk(col,.8))}
function miniFridge(c,x,y,col){px(c,x-1,y-1,16,26,OUT);px(c,x,y,14,24,col);px(c,x,y+9,14,1,dk(col,.8));px(c,x+11,y+3,1,4,'#8a8e98');px(c,x+11,y+12,1,6,'#8a8e98');px(c,x,y,14,1,dk(col,1.1))}
function hanger(c,x,y,w,night){px(c,x,y,1,30,OUT);px(c,x+w,y,1,30,OUT);px(c,x,y,w+1,1,OUT);
  [[x+3,'#4a7ac8',12],[x+8,'#e8dcc4',14],[x+13,'#3a3a40',11],[x+18,'#c86a50',13]].forEach(function(p){if(p[0]+4<x+w){px(c,p[0]+1,y+1,1,2,OUT);px(c,p[0]-1,y+3,6,p[2],OUT);px(c,p[0],y+4,4,p[2]-1,p[1])}});px(c,x-2,y+30,5,1,OUT);px(c,x+w-2,y+30,5,1,OUT)}

// RA 다가구 화이트 + 외부 계단
PHX.RA={name:'다가구 원룸 · 외부 계단',
 out:function(c,x,base,night,blink){var W=24,H=24,F=night?'#a8a8ac':'#f2f0ea',S=night?'#949498':'#dcd8d0',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x,base-12,W,1,S);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#6a5a4a':'#a8784a');
  [[x+3,base-21],[x+12,base-21],[x+3,base-9]].forEach(function(p){px(c,p[0]-1,p[1]-1,7,6,OUT);px(c,p[0],p[1],5,4,litW(p[0],p[1],night)?'#ffd96a':G);px(c,p[0]+2,p[1],1,4,OUT)});
  acUnit(c,x+12,base-9,night);
  px(c,x+19,base-22,4,10,OUT);px(c,x+20,base-21,2,9,night?'#5a3a28':'#6b4226');
  // outdoor stair
  for(var i=0;i<6;i++){px(c,x+W+5-i*2-2,base-2-i*2,5,2,OUT);px(c,x+W+5-i*2-1,base-2-i*2,3,1,night?'#8a8a90':'#c8c8c4')}
  line(c,x+W+6,base-14,x+W+6,base,'#3a3a40');line(c,x+W,base-14,x+W+6,base-2,'#3a3a40');px(c,x+W,base-14,7,1,'#3a3a40')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f6f4ee');px(c,L,0,R-L,2,'#e4e0d6');rBase(c,L,R,'#e4e0d6');
  px(c,L,70,R-L,26,'#d6c4a4');for(var y=76,i=0;y<96;y+=6,i++){px(c,L,y,R-L,1,'#c2ae8a');for(var x=L+(i%2?8:24);x<R;x+=30)px(c,x,y-5,1,5,'#c2ae8a')}
  // window + blinds
  rWindow(c,66,10,30,24,t,'roofs','#ffffff');blinds(c,66,10,30,24,'#f4f2ec',9);
  // mini kitchen: fridge + 1-burner counter
  c.save();c.translate(0,-2);  miniFridge(c,L+2,48,'#e8e8ec');px(c,L+1,47,18,30,OUT);px(c,L+2,48,16,28,'#e8e8ec');px(c,L+2,48,16,1,'#f6f6f8');px(c,L+2,58,16,1,'#c8c8d0');px(c,L+15,51,1,4,'#8a8e98');px(c,L+15,61,1,7,'#8a8e98');shape(c,[[L+20,56,26,2,'#c8c8cc'],[L+20,58,26,18,'#ffffff']]);px(c,L+33,59,1,17,'#e4e0d6');px(c,L+24,62,5,1,'#b4b0a8');px(c,L+37,62,5,1,'#b4b0a8');px(c,L+23,54,9,2,OUT);px(c,L+24,54,7,1,'#3a3a44');px(c,L+40,49,1,7,'#8a8e98');px(c,L+40,49,3,1,'#8a8e98');px(c,L+1,38,18,9,OUT);px(c,L+2,39,16,7,'#f4f4f6');px(c,L+2,39,16,1,'#ffffff');px(c,L+3,40,9,5,OUT);px(c,L+4,41,7,3,'#3a3e48');px(c,L+5,41,2,1,'#5a6070');px(c,L+14,40,2,1,'#8a8e98');px(c,L+14,42,2,1,'#8a8e98');px(c,L+14,44,2,1,'#5fb86a');c.restore();
  c.save();c.translate(72,0);  px(c,L+18,30,22,2,OUT);px(c,L+19,30,20,1,'#c8925a');[[L+20,'#ffffff',5],[L+26,'#4a7ac8',4],[L+31,'#e8dcc4',5]].forEach(function(j){px(c,j[0],30-j[2],4,j[2],OUT);px(c,j[0]+1,31-j[2],2,j[2]-1,j[1])});c.restore();
  // bed right
  px(c,R-42,60,40,12,OUT);px(c,R-41,61,38,4,'#ffffff');px(c,R-41,65,38,6,'#c8a070');px(c,R-41,65,38,1,'#dcbc8c');px(c,R-14,57,11,5,OUT);px(c,R-13,58,9,3,'#ffffff');px(c,R-41,60,26,5,'#b8402e');px(c,R-41,60,26,1,'#d4604a');px(c,R-41,64,26,1,'#8a2e20');px(c,R-40,72,2,3,OUT);px(c,R-6,72,2,3,OUT);
  // small desk shelf w/ laptop above bed? -> floor tray table
  c.save();c.translate(4,0);  shape(c,[[R-38,80,24,3,'#c8925a']]);px(c,R-37,80,22,1,'#e0b07a');px(c,R-37,82,22,1,'#a8723e');[R-36,R-18].forEach(function(lx){px(c,lx-1,83,4,8,OUT);px(c,lx,83,2,7,'#a8723e')});rLaptop(c,R-33,73,on,f,an);px(c,R-19,77,3,4,OUT);px(c,R-18,78,1,3,'#ffffff');c.restore();
  px(c,L+102,0,1,14,OUT);px(c,L+98,14,9,3,OUT);px(c,L+99,14,7,2,eve?'#fff2c8':'#ffffff');
  px(c,L+40,84,40,9,OUT);px(c,L+41,85,38,7,'#e8e4da');px(c,L+43,87,34,3,'#dcd6c8')}};

// RB 벽돌 원룸 + 실외기 + 행거
PHX.RB={name:'벽돌 원룸 · 행거',
 out:function(c,x,base,night,blink){var W=26,H=26,F=night?'#7a4a40':'#b86048',J=night?'#5a3a34':'#9a4e3a',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);for(var y=base-H+2,i=0;y<base;y+=2,i++){px(c,x,y,W,1,J);for(var q=x+(i%2?2:0);q<x+W;q+=4)px(c,q,y-1,1,1,J)}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#9a9aa0':'#e8e6e0');
  [[x+3,base-22],[x+16,base-22],[x+3,base-11]].forEach(function(p){px(c,p[0]-2,p[1]-1,9,6,OUT);px(c,p[0]-1,p[1],7,4,litW(p[0],p[1],night)?'#ffd96a':G);px(c,p[0]-2,p[1]+5,9,1,night?'#9a9aa0':'#e8e6e0')});
  acUnit(c,x+17,base-14,night);
  px(c,x+15,base-8,7,8,OUT);px(c,x+16,base-7,5,7,night?'#4a4a52':'#8a8e98');px(c,x+20,base-4,1,1,'#e0a84a')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#efe8dc');px(c,L,0,R-L,2,'#ddd2c0');rBase(c,L,R,'#c8b490');oakFloor(c,L,R,'#c89a68','#ae8252');
  rWindow(c,58,12,30,22,t,'roofs','#ffffff');rCurtain(c,58,12,30,22,'#d8aa4a');
  hanger(c,L+4,30,24,night);
  // bed (mustard)
  px(c,R-44,64,42,14,OUT);px(c,R-43,65,40,4,'#ffffff');px(c,R-43,69,40,8,'#a8784a');px(c,R-43,69,40,1,'#c8925a');px(c,R-14,61,11,5,OUT);px(c,R-13,62,9,3,'#ffffff');px(c,R-43,64,28,6,'#d8aa4a');px(c,R-43,64,28,1,'#ecc870');px(c,R-42,78,2,5,OUT);px(c,R-6,78,2,5,OUT);
  shape(c,[[R-38,44,30,2,'#c8925a']]);px(c,R-34,46,2,3,OUT);px(c,R-12,46,2,3,OUT);[[R-36,'#c86a50',7],[R-33,'#4a7ac8',6],[R-30,'#e8dcc4',7]].forEach(function(b){px(c,b[0],44-b[2],2,b[2],b[1])});pot(c,R-22,37,'#ffffff');[[R-20,34],[R-18,32],[R-16,34]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  miniFridge(c,L+30,46,'#5a8ad0');px(c,L+32,40,10,6,OUT);px(c,L+33,41,8,5,'#ffffff');
  rLaptop(c,R-38,56,on,f,an);
  px(c,L+44,84,40,9,OUT);px(c,L+45,85,38,7,'#e8dcc4');for(var q=L+47;q<L+81;q+=4)px(c,q,88,2,1,'#d8aa4a')}};

// RC 아늑 베이지 + 화분 + 초록 문
PHX.RC={name:'아늑 원룸 · 초록 문',
 out:function(c,x,base,night,blink){var W=24,H=22,F=night?'#a89a84':'#ecdcbc',G=night?'#22305a':'#a8cce4',GD=night?'#2a5a44':'#3e8a5e';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);for(var q=x+2;q<x+W;q+=5)px(c,q,base-H+3+(q%3),1,1,dk(F,.9));
  px(c,x-3,base-H-4,W+6,4,OUT);px(c,x-2,base-H-3,W+4,2,night?'#5a3a2a':'#8a5a3a');
  [[x+3,base-17],[x+3,base-8]].forEach(function(p){px(c,p[0]-1,p[1]-1,8,6,OUT);px(c,p[0],p[1],6,4,litW(p[0],p[1],night)?'#ffd96a':G);px(c,p[0]+3,p[1],1,4,OUT);px(c,p[0]-1,p[1]+5,8,1,'#8a5a3a')});
  px(c,x+14,base-14,8,14,OUT);px(c,x+15,base-13,6,13,GD);px(c,x+16,base-11,4,3,night?'#ffd96a':'#a8cce4');px(c,x+20,base-6,1,1,'#e0a84a');px(c,x+13,base-16,10,2,OUT);px(c,x+14,base-16,8,1,'#8a5a3a');
  if(night){px(c,x+12,base-14,1,1,'#ffd96a');c.fillStyle='rgba(255,220,140,.25)';c.fillRect(x+10,base-15,4,4)}
  pot(c,x+W+1,base-6,'#c8764e');disc(c,x+W+5,base-8,2,'#5fb86a');disc(c,x+W+3,base-9,1,'#4e9a4a')},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2e8d8');px(c,L,0,R-L,2,'#e2d4bc');rBase(c,L,R,'#d8c4a4');oakFloor(c,L,R,'#d4b080','#bc9666');
  rWindow(c,62,10,30,24,t,'roofs','#ffffff');px(c,58,6,38,2,OUT);px(c,59,6,36,1,'#8a5a3a');curtainF(c,59,1,8,40,22,'#f4ecd8');curtainF(c,95,-1,8,40,22,'#f4ecd8');
  // bed with green blanket left
  px(c,L+2,64,42,14,OUT);px(c,L+3,65,40,4,'#ffffff');px(c,L+3,69,40,8,'#c8a070');px(c,L+3,69,40,1,'#dcbc8c');px(c,L+3,61,11,5,OUT);px(c,L+4,62,9,3,'#ffffff');px(c,L+16,64,27,6,'#3e8a5e');px(c,L+16,64,27,1,'#5aa878');px(c,L+4,78,2,5,OUT);px(c,L+40,78,2,5,OUT);
  // small shelf + plant + string lamp
  px(c,L+4,40,30,2,OUT);px(c,L+5,40,28,1,'#c8925a');[[L+7,'#c86a50',7],[L+10,'#f2d27a',6],[L+13,'#4a7ac8',7]].forEach(function(b){px(c,b[0],40-b[2],2,b[2],b[1])});pot(c,L+22,33,'#ffffff');leafy(c,L+25,33,4);
  // desk right + chair
  shape(c,[[R-38,60,34,2,'#c8925a']]);px(c,R-36,62,2,22,'#a8723e');px(c,R-8,62,2,22,'#a8723e');rLaptop(c,R-32,51,on,f,an);px(c,R-16,54,5,6,OUT);px(c,R-15,55,3,5,'#ffffff');
  px(c,R-10,40,1,20,OUT);line(c,R-10,40,R-15,37,OUT);px(c,R-18,36,5,3,OUT);px(c,R-17,37,3,1,eve?'#fff2c8':'#3e8a5e');if(eve)warmGlow(c,R-26,40,20,20,.13);
  shape(c,[[R-26,66,10,8,'#e8dcc4'],[R-28,74,14,3,'#e8dcc4']]);px(c,R-22,77,2,7,'#a8723e');
  px(c,L+40,84,44,9,OUT);px(c,L+41,85,42,7,'#e8dcc4');for(var q=L+43;q<L+81;q+=5)px(c,q,87,2,3,'#3e8a5e')}};

function barWin(c,x,y,w,h,night,G){px(c,x-1,y-1,w+2,h+2,OUT);px(c,x,y,w,h,litW(x,y,night)?'#ffd96a':G);px(c,x+(w>>1),y,1,h,'#e8e6e0');for(var q=x;q<x+w;q+=2)px(c,q,y,1,h,night?'#5a5e68':'#7a7e88');px(c,x-1,y+h+1,w+2,1,night?'#8a8a90':'#d8d4cc')}
PHX.RA2={name:'다가구 원룸 · 외부 계단 (다시)',room:PHX.RA.room,
 out:function(c,x,base,night,blink){var W=26,H=27,F=night?'#a8a6a2':'#f2eee4',S=night?'#96948f':'#e0dacd',BD=night?'#7a7068':'#c8b8a0',G=night?'#22305a':'#a8cce4',ST=night?'#4a4e58':'#5a5e68',TR=night?'#8a8a90':'#b4b8c0';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);px(c,x+W-3,base-H,3,H,S);
  px(c,x,base-14,W,2,BD);
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,night?'#8a6a50':'#b8885a');
  // 2F: two barred windows + door right
  barWin(c,x+2,base-24,6,5,night,G);barWin(c,x+10,base-24,6,5,night,G);
  px(c,x+19,base-25,6,11,OUT);px(c,x+20,base-24,4,10,night?'#3a3e48':'#6a7080');px(c,x+23,base-19,1,1,'#e0a84a');px(c,x+18,base-27,8,2,OUT);px(c,x+19,base-27,6,1,BD);
  // 1F: barred window left + AC on ground + door right under landing
  barWin(c,x+2,base-11,6,4,night,G);px(c,x-5,base-11,5,7,OUT);px(c,x-4,base-10,3,5,night?'#9a9aa0':'#e8e8e4');px(c,x-4,base-10,3,1,night?'#b4b4b8':'#f6f6f4');for(var y=base-8;y<base-5;y+=2)px(c,x-4,y,3,1,night?'#7a7a82':'#b4b4b0');line(c,x-4,base-4,x-1,base-2,OUT);px(c,x-4,base-4,1,1,OUT);
  px(c,x+19,base-10,6,10,OUT);px(c,x+20,base-9,4,9,night?'#5a3a28':'#7a5a3a');px(c,x+20,base-5,1,1,'#e0a84a');if(night){c.fillStyle='rgba(255,220,140,.22)';c.fillRect(x+19,base-11,6,2)}
  // landing
  px(c,x+17,base-14,W-16,2,OUT);px(c,x+18,base-14,W-18,1,TR);
  // stair (solid stringer + treads)
  var x0=x+8,x1=x+17;for(var q=x0;q<=x1;q++){var ty=Math.round(base-1-(q-x0)*12/(x1-x0));px(c,q,ty,1,3,ST);if(((q-x0)&1)===0)px(c,q,ty-1,2,1,TR)}
  // railing
  for(var q=x0;q<=x1;q++){var ry=Math.round(base-7-(q-x0)*12/(x1-x0));px(c,q,ry,1,1,ST)}px(c,x0,base-7,1,6,ST);px(c,x1,base-19,1,6,ST);px(c,x1,base-19,W-16,1,ST);px(c,x+W-1,base-19,1,5,ST)}};
