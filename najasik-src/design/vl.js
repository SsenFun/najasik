
// ===== 3단계 투룸 빌라 시안 VA/VB/VC =====
function bedDoor(c,x,y,w,h,frame,night,bedCol){// open door showing bedroom
  px(c,x-2,y-2,w+4,h+2,OUT);px(c,x-1,y-1,w+2,h+1,frame);px(c,x,y,w,h,night?'#2a2d4a':'#e8e2f0');px(c,x,y+h-8,w,8,night?'#3a3550':'#d8c8b0');
  px(c,x+2,y+h-16,4,10,'#8a5a32');px(c,x+6,y+h-12,w-6,4,'#ffffff');px(c,x+6,y+h-10,w-6,2,bedCol);px(c,x+7,y+h-14,5,2,'#ffffff');
  px(c,x+w-6,y+5,5,7,OUT);px(c,x+w-5,y+6,3,5,night?'#3a4a8a':'#bfe0f0');
  px(c,x+w+1,y-1,4,h+1,OUT);px(c,x+w+2,y,2,h,dk(frame,.85));px(c,x+w+2,y+(h>>1),1,2,'#e0a84a')}
function smallSofa(c,x,y,w,col){var d=dk(col,.8),h=dk(col,1.15);shape(c,[[x,y,w,8,d],[x,y+8,w,7,col],[x-3,y+4,4,12,d],[x+w-1,y+4,4,12,d]]);px(c,x+1,y+1,w-2,1,h);px(c,x+1,y+8,w-2,1,h);px(c,x+(w>>1),y+8,1,7,d);px(c,x-2,y+16,2,3,'#5a3a1a');px(c,x+w,y+16,2,3,'#5a3a1a')}

// VA 필로티 베이지 빌라
PHX.VA={name:'필로티 베이지 빌라',
 out:function(c,x,base,night,blink){var W=30,H=40,F=night?'#a89880':'#e6d4b4',B=night?'#988870':'#d4c09c',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H-9,OUT);px(c,x,base-H,W,H-10,F);for(var y=base-H+2;y<base-10;y+=3)px(c,x,y,W,1,B);
  for(var j=0;j<3;j++){var y=base-H+2+j*9;[x+3,x+17].forEach(function(wx){px(c,wx-1,y-1,12,7,OUT);px(c,wx,y,10,5,litW(wx,y,night)?'#ffd96a':G);px(c,wx+5,y,1,5,OUT);px(c,wx-1,y+6,12,1,'#5a5a62');for(var q=wx;q<wx+10;q+=2)px(c,q,y+4,1,2,'#5a5a62')})}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,'#8a5a3a');
  // pilotis
  px(c,x-1,base-11,W+2,1,OUT);px(c,x,base-10,W,10,night?'#3a3a42':'#9a9690');px(c,x,base-10,W,1,night?'#4a4a52':'#b4b0a8');
  [x,x+W-3].forEach(function(cx){px(c,cx-1,base-10,4,10,OUT);px(c,cx,base-10,2,10,F)});
  px(c,x+20,base-8,6,8,OUT);px(c,x+21,base-7,4,7,night?'#ffd96a':'#bfe0f0');if(night){c.fillStyle='rgba(255,220,140,.25)';c.fillRect(x+3,base-9,24,9)}},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#f2ebe0');px(c,0,0,160,2,'#e0d4c0');rBase(c,L,R,'#e0d4c0');oakFloor(c,L,R,'#d4a670','#ba8c58');
  bedDoor(c,6,20,26,50,'#ffffff',night,'#8aa8c8');
  rWindow(c,98,12,40,28,t,'roofs','#ffffff');rCurtain(c,98,12,40,28,'#c8a882');
  smallSofa(c,44,58,40,'#8a9a7a');
  shape(c,[[118,70,34,10,'#c8925a']]);px(c,134,72,1,8,'#a8723e');tvWall(c,120,48,30,on,f,an,night);px(c,133,68,4,2,OUT);
  shape(c,[[90,82,22,2,'#ffffff']]);px(c,92,84,2,6,'#c8c4bc');px(c,108,84,2,6,'#c8c4bc');rLaptop(c,94,73,on,f,an);
  px(c,52,84,52,9,OUT);px(c,53,85,50,7,'#e8dcc4');for(var q=55;q<101;q+=5)px(c,q,88,2,1,'#c8a882')}};

// VB 화이트 & 민트
PHX.VB={name:'화이트 & 민트 신축 빌라',
 out:function(c,x,base,night,blink){var W=30,H=40,F=night?'#a8a8b0':'#f6f6f2',M=night?'#4a8a7a':'#8ad0bc',G=night?'#22305a':'#a8cce4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);
  for(var j=0;j<4;j++){var y=base-H+3+j*9;if(j<3)[x+3,x+17].forEach(function(wx){px(c,wx-1,y-1,11,7,OUT);px(c,wx,y,9,5,litW(wx,y,night)?'#ffd96a':G)});px(c,x,y+7,W,1,M)}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,M);
  px(c,x+10,base-9,10,9,OUT);px(c,x+11,base-8,8,8,night?'#ffd96a':'#5a6070');px(c,x+15,base-8,1,8,OUT);px(c,x+8,base-11,14,2,OUT);px(c,x+9,base-11,12,1,M)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night',M='#8ad0bc';
  px(c,L,0,R-L,70,'#f8f8f4');px(c,0,0,160,2,'#e4e4de');rBase(c,L,R,'#e4e4de');
  px(c,L,70,R-L,26,'#e0dcd2');for(var y=78;y<96;y+=8)px(c,L,y,R-L,1,'#ccc8bc');for(var y=70,i=0;y<96;y+=8,i++)for(var x=L+(i%2?8:0);x<R;x+=16)px(c,x,y,1,8,'#ccc8bc');
  bedDoor(c,6,20,26,50,'#ffffff',night,M);
  rWindow(c,58,10,40,30,t,'roofs','#ffffff');px(c,56,42,44,2,'#ffffff');
  // kitchen counter + dining for two right
  px(c,110,30,46,2,OUT);px(c,111,30,44,1,'#c8925a');[[114,'#ffffff'],[120,M],[126,'#f2d27a'],[142,'#ffffff']].forEach(function(j){px(c,j[0],25,4,5,OUT);px(c,j[0]+1,26,2,4,j[1])});
  shape(c,[[110,64,46,3,'#c8925a']]);px(c,132,67,3,17,'#a8723e');px(c,126,84,15,2,'#a8723e');
  [[104,0],[150,1]].forEach(function(p){var x=p[0],bk=p[1]?x+6:x;shape(c,[[bk,52,2,34,'#c8925a'],[x,70,8,2,'#c8925a'],[p[1]?x:x+6,72,2,14,'#a8723e']]);px(c,bk,54,2,1,M);px(c,bk,60,2,1,M)});
  rLaptop(c,114,55,on,f,an);px(c,140,58,6,6,OUT);px(c,141,59,4,5,'#ffffff');[[141,55],[143,54],[145,56]].forEach(function(p){px(c,p[0],p[1],1,4,'#5a8a6a');disc(c,p[0],p[1],1,'#ff8aa8')});
  px(c,124,0,1,16,OUT);px(c,120,16,9,1,OUT);px(c,119,17,11,4,OUT);px(c,120,17,9,3,eve?'#fff2c8':M);if(eve)warmGlow(c,112,64,40,14,.12);
  smallSofa(c,40,60,34,'#c8ccd4');
  px(c,50,84,50,9,OUT);px(c,51,85,48,7,'#e6f2ee');px(c,53,87,44,3,'#c8e6dc')}};

// VC 붉은 벽돌 빌라
PHX.VC={name:'붉은 벽돌 빌라',
 out:function(c,x,base,night,blink){var W=30,H=38,F=night?'#7a4a40':'#b85a44',J=night?'#5a3a34':'#9a4a38',G=night?'#22305a':'#a8cce4',T=night?'#a89a8a':'#f0e6d4';
  px(c,x-1,base-H-1,W+2,H+1,OUT);px(c,x,base-H,W,H,F);for(var y=base-H+2,i=0;y<base;y+=2,i++){px(c,x,y,W,1,J);for(var q=x+(i%2?2:0);q<x+W;q+=4)px(c,q,y-1,1,1,J)}
  for(var j=0;j<3;j++){var y=base-H+3+j*11;if(j<2)[x+3,x+18].forEach(function(wx){px(c,wx-2,y-2,13,10,OUT);px(c,wx-1,y-1,11,8,T);px(c,wx,y,9,6,litW(wx,y,night)?'#ffd96a':G);px(c,wx+4,y,1,6,T);px(c,wx-2,y+8,13,2,OUT);px(c,wx-1,y+8,11,1,T)})}
  px(c,x-2,base-H-3,W+4,3,OUT);px(c,x-1,base-H-2,W+2,1,T);px(c,x+2,base-H-7,1,4,OUT);px(c,x+2,base-H-7,26,1,OUT);for(var q=x+5;q<x+28;q+=4)px(c,q,base-H-6,1,3,OUT);
  px(c,x+11,base-11,10,11,OUT);px(c,x+12,base-10,8,10,night?'#5a3a28':'#6b4226');px(c,x+13,base-9,6,3,night?'#ffd96a':'#bfe0f0');px(c,x+18,base-5,1,1,'#e0a84a');px(c,x+9,base-13,14,2,OUT);px(c,x+10,base-13,12,1,T)},
 room:function(c,L,R,t,eve,f,an,on){var night=t==='night';
  px(c,L,0,R-L,70,'#efe2cc');px(c,L,44,R-L,21,'#c8925a');for(var x=L+6;x<R;x+=8)px(c,x,44,1,21,'#b07e4c');px(c,L,43,R-L,1,'#8a5a32');px(c,0,0,160,2,'#d8c4a4');
  rBase(c,L,R,'#8a5a32');rFloor(c,L,R,'jangpan');
  // sliding door (미닫이) to bedroom
  px(c,4,14,32,56,OUT);px(c,5,15,30,55,'#a8784a');for(var gx=0;gx<2;gx++){var dx=5+gx*15;for(var y=17;y<66;y+=7)for(var x=dx+1;x<dx+14;x+=4)px(c,x,y,3,5,'#f8f2e4')}px(c,20,15,1,55,'#8a5a32');
  // window + curtain
  rWindow(c,62,10,38,26,t,'roofs','#f4ecd8');rCurtain(c,62,10,38,26,'#5e7a3e');
  // bookshelf right
  shape(c,[[134,14,22,56,'#8a5a32']]);for(var s=0;s<4;s++){var y=26+s*12;px(c,135,y,20,1,'#6b4226');var BK=['#c86a50','#e8dcc4','#4a7ac8','#f2d27a','#5a8a6a'];for(var b=0,xx=136;xx<153;b++){var w=2+(b+s)%2,h=8-((b+s)%3);px(c,xx,y-h,w,h,BK[(b+s)%5]);xx+=w+1}}
  // 좌식 low table + floor cushions
  shape(c,[[94,78,30,3,'#a8784a']]);px(c,96,81,2,5,'#8a5a32');px(c,120,81,2,5,'#8a5a32');rLaptop(c,102,69,on,f,an);px(c,116,74,4,4,OUT);px(c,117,75,2,3,'#ffffff');
  px(c,126,86,14,5,OUT);px(c,127,87,12,3,'#c86a50');px(c,127,87,12,1,'#e08a6e');
  px(c,48,84,44,9,OUT);px(c,49,85,42,7,'#d8c098');for(var q=51;q<89;q+=4)px(c,q,88,2,1,'#a8784a')}};

function sofaQ(c,x,y,w,P){var C=P[0],L=P[1],H=P[2],S=P[3],D=P[4],LG=P[5];
  px(c,x,y-1,w,1,OUT);px(c,x-1,y,w+2,12,OUT);px(c,x,y,w,12,C);px(c,x,y,1,1,OUT);px(c,x+w-1,y,1,1,OUT);
  var hw=w>>1;[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0]+1,y+1,p[1]-2,2,L);px(c,p[0]+3,y+1,p[1]-7,1,H);px(c,p[0],y+9,p[1],3,S);if(i)px(c,p[0],y+1,1,11,D)});
  px(c,x-1,y+11,w+2,10,OUT);[[x,hw],[x+hw,w-hw]].forEach(function(p,i){px(c,p[0],y+12,p[1],7,C);px(c,p[0]+1,y+12,p[1]-2,1,H);px(c,p[0],y+13,p[1],1,L);px(c,p[0],y+18,p[1],1,S);if(i)px(c,p[0],y+12,1,7,D)});
  px(c,x,y+19,w,2,D);
  [x-5,x+w].forEach(function(ax,i){px(c,ax-1,y+5,7,17,OUT);px(c,ax,y+6,5,15,C);px(c,ax,y+6,5,1,H);px(c,ax,y+7,5,2,L);px(c,ax,y+18,5,3,S);px(c,i?ax:ax+4,y+9,1,9,D);px(c,ax+1,y+5,3,1,OUT)});
  [x-3,x+w+2].forEach(function(lx){px(c,lx-1,y+21,4,5,OUT);px(c,lx,y+21,2,3,LG);px(c,lx,y+24,1,1,LG)})}
function windsor(c,x,dir,M){var W='#c8925a',WD='#a8723e',bk=dir>0?x+7:x;// side-view spindle chair
  px(c,bk-1,48,4,38,OUT);px(c,bk,49,2,36,W);px(c,bk,49,2,1,'#e0b07a');
  var sx=dir>0?x:x+1;px(c,sx-1,69,10,4,OUT);px(c,sx,70,8,2,W);px(c,sx,69,8,1,M);px(c,sx,68,8,1,OUT);
  var fl=dir>0?x:x+7;px(c,fl-1,73,4,13,OUT);px(c,fl,73,2,12,WD);px(c,Math.min(fl,bk)+1,79,6,1,WD);
  for(var y=53;y<66;y+=4)px(c,dir>0?bk-1:bk+2,y,1,2,WD)}
PHX.VB2={name:'화이트 & 민트 · 다듬은 안',out:PHX.VA.out,room:function(c,L,R,t,eve,f,an,on){var night=t==='night',M=window.VBM||'#8ad0bc',MD=dk(M,.8),MH=dk(M,1.25),ML=dk(M,1.6);
  px(c,L,0,R-L,70,'#f9f8f4');px(c,0,0,160,3,'#ffffff');px(c,0,3,160,1,'#e4e2da');rBase(c,L,R,'#ffffff');px(c,L,64,R-L,1,'#e4e2da');
  if(window.VBF){px(c,L,70,R-L,26,'#e6e0d4');px(c,L,70,R-L,1,'#d6cfc0')}else{px(c,L,70,R-L,26,'#e8e4da');for(var y=79;y<96;y+=9)px(c,L,y,R-L,1,'#d4d0c4');for(var y=70,i=0;y<96;y+=9,i++)for(var x=L+(i%2?9:0);x<R;x+=18){px(c,x,y,1,9,'#d4d0c4');px(c,x+2,y+1,5,1,'#f2efe8')}}
  // bedroom door, open inward
  px(c,4,16,32,54,OUT);px(c,5,17,30,53,'#ffffff');px(c,7,19,26,51,OUT);
  px(c,8,20,24,50,night?'#2e3050':'#eef0f4');px(c,8,58,24,12,night?'#3a3a52':'#e2d6c2');for(var y=61;y<70;y+=3)px(c,8,y,24,1,night?'#34344a':'#d6c8b0');
  px(c,10,26,9,8,OUT);px(c,11,27,7,6,night?'#3a4a8a':'#cfe6f2');px(c,14,27,1,6,'#ffffff');
  px(c,8,50,3,14,'#b8865a');px(c,8,50,3,1,'#d8a878');px(c,11,55,18,6,OUT);px(c,11,56,18,4,'#ffffff');px(c,11,58,18,2,M);px(c,11,58,18,1,MH);px(c,12,53,6,3,OUT);px(c,13,54,4,1,'#ffffff');
  px(c,26,52,5,4,OUT);px(c,27,53,3,3,'#c8925a');px(c,28,50,1,3,OUT);px(c,26,49,5,2,OUT);px(c,27,49,3,1,eve?'#fff2c8':'#f4ecd8');
  // door leaf swung (perspective) on right side
  px(c,31,19,6,51,OUT);px(c,32,20,4,49,'#f4f2ec');px(c,32,20,1,49,'#ffffff');px(c,33,44,2,2,'#c89a4a');
  // window + roman shade
  rWindow(c,56,12,42,28,t,'roofs','#ffffff');px(c,54,9,46,2,OUT);px(c,55,10,44,1,'#ffffff');
  px(c,55,11,44,8,OUT);px(c,56,11,42,7,M);px(c,56,14,42,1,MD);px(c,56,17,42,1,MD);px(c,56,11,42,1,MH);px(c,76,18,2,2,OUT);
  px(c,52,42,50,3,OUT);px(c,53,42,48,2,'#ffffff');px(c,90,37,6,5,OUT);px(c,91,38,4,4,'#ffffff');[[91,35],[93,33],[95,35]].forEach(function(p){disc(c,p[0],p[1],1,'#5fb86a')});
  // floating oak shelf + dishes
  px(c,110,30,46,3,OUT);px(c,111,30,44,1,'#e0b07a');px(c,111,31,44,1,'#c8925a');px(c,114,33,2,3,OUT);px(c,150,33,2,3,OUT);
  disc(c,117,25,4,OUT);disc(c,117,25,3,'#ffffff');disc(c,117,25,1,M);px(c,124,24,5,6,OUT);px(c,125,25,3,5,M);px(c,128,26,2,2,OUT);
  px(c,132,24,5,6,OUT);px(c,133,25,3,5,'#ffffff');px(c,136,26,2,2,OUT);px(c,141,21,3,9,OUT);px(c,142,22,1,8,ML);px(c,147,24,6,6,OUT);px(c,148,25,4,5,'#f2d27a');
  // mint dome pendant
  px(c,131,0,1,14,OUT);px(c,127,14,9,1,OUT);px(c,125,15,13,5,OUT);px(c,126,15,11,4,M);px(c,126,15,11,1,MH);px(c,129,19,5,1,eve?'#fff2c8':'#ffffff');if(eve)warmGlow(c,110,62,44,18,.13);
  // dining table (oak, pedestal) + windsor chairs
  windsor(c,104,0,M);windsor(c,150,1,M);
  px(c,109,62,44,4,OUT);px(c,110,63,42,1,'#e0b07a');px(c,110,64,42,1,'#c8925a');px(c,129,66,4,16,OUT);px(c,130,66,2,15,'#a8723e');px(c,123,82,16,3,OUT);px(c,124,82,14,2,'#a8723e');
  rLaptop(c,114,54,on,f,an);px(c,135,57,4,5,OUT);px(c,136,58,2,4,'#ffffff');px(c,138,59,1,2,OUT);px(c,143,56,5,6,OUT);px(c,144,57,3,5,'#ffffff');[[144,53],[146,52],[147,54]].forEach(function(p){px(c,p[0],p[1],1,4,'#5a8a6a');disc(c,p[0],p[1]-1,1,'#ff8aa8')});
  // fabric sofa
  var SC=window.VBS||'#c8ccd4';sofaQ(c,44,54,32,[SC,dk(SC,1.1),dk(SC,1.25),dk(SC,.85),dk(SC,.7),'#a8723e']);
  // rug
  c.save();c.translate(-15,0);px(c,46,84,58,10,OUT);px(c,47,85,56,8,'#f4f2ec');for(var q=49;q<101;q+=6)px(c,q,85,3,8,ML);px(c,47,85,56,1,'#ffffff');for(var yy=85;yy<93;yy+=2){px(c,45,yy,1,1,'#e4e0d8');px(c,104,yy,1,1,'#e4e0d8')};c.restore()}};

PHX.VBt={name:'테라코타',out:PHX.VA.out,room:function(){window.VBM='#d08a64';PHX.VB2.room.apply(this,arguments);window.VBM=null}};
PHX.VBm={name:'머스타드',out:PHX.VA.out,room:function(){window.VBM='#d8aa4a';PHX.VB2.room.apply(this,arguments);window.VBM=null}};
PHX.VBg={name:'웜 브라운',out:PHX.VA.out,room:function(){window.VBM='#b08a64';PHX.VB2.room.apply(this,arguments);window.VBM=null}};

function vbv(m,sc){return function(){window.VBM=m;window.VBS=sc;PHX.VB2.room.apply(this,arguments);window.VBM=null;window.VBS=null}}
PHX.VS1={name:'오트밀',out:PHX.VA.out,room:vbv('#d08a64','#e2d6c0')};
PHX.VS2={name:'차콜',out:PHX.VA.out,room:vbv('#d08a64','#5e5e64')};
PHX.VS3={name:'딥 네이비',out:PHX.VA.out,room:vbv('#d08a64','#3a4a6e')};

PHX.VBF={name:'테라코타 · 오트밀 소파 · 민무늬 바닥',out:PHX.VA.out,room:function(){window.VBF=1;window.VBM='#d08a64';window.VBS='#e2d6c0';PHX.VB2.room.apply(this,arguments);window.VBM=null;window.VBS=null;window.VBF=null}};
