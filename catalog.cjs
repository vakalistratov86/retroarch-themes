const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs');
const consoleSprite=require('./scene.cjs');
GlobalFonts.registerFromPath('./night-air/font.ttf','Pixels');
const list=[
 ['Исходная','Стандартная','blue','#102885','#2979ed','#82c7ff','#b7f4ff'],
 ['Ночной эфир','Пиксельная','night','#101133','#212057','#e5638c','#ffd454'],
 ['Неоновый закат','Ретровейв','sun','#190e49','#b02986','#ff7b78','#ffda7c'],
 ['Тихие вершины','Пиксельная','mount','#0a3540','#4bb4aa','#ffddaa','#a5ffde'],
 ['Лунная база','Космос','planet','#070f2e','#172970','#9d8feb','#9dc9ff'],
 ['Сакура','Светлая','sakura','#ffb3af','#ffd6c3','#fff4d8','#fff3cd'],
 ['Северное сияние','Космос','lights','#061732','#164d6f','#22bfa8','#bfff9d'],
 ['Янтарь','Ретровейв','sun','#2d0b14','#a32f28','#eb6c29','#fff68e'],
 ['Чернильные горы','Светлая','mount','#a6c1dc','#dae6ee','#f7eed8','#fff7cd'],
 ['Красная планета','Космос','planet','#1a0e30','#5c235b','#da634e','#ffc983'],
 ['Мята','Светлая','blue','#9ddcde','#dbf8e6','#a2d4d8','#ffffff'],
 ['Лавандовый лес','Пиксельная','mount','#15154b','#7662bd','#ffbeab','#ffe4f2'],
 ['Электроника','Ретровейв','sun','#091038','#245ab4','#17dce0','#97fbff'],
 ['Полярная ночь','Космос','lights','#080d25','#33247b','#9089ed','#81dfff']
];
function render(i,wallpaper=false){
 const [name,style,type,a,b,c,d]=list[i], light=style==='Светлая';
 const scale=wallpaper?3:1,cv=createCanvas(640*scale,360*scale),g=cv.getContext('2d');g.scale(scale,scale);g.imageSmoothingEnabled=false;
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),w,h)};
 function grad(y,h,cols){let gr=g.createLinearGradient(0,y,0,y+h);cols.forEach((v,j)=>gr.addColorStop(j/(cols.length-1),v));return gr}
 function circle(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function poly(pts,col){g.fillStyle=col;g.beginPath();for(let j=0;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);g.closePath();g.fill()}
 let seed=123+i;function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 rect(0,0,640,360,grad(0,302,[a,b,c]));
 if(!light&&type!=='blue')for(let j=0;j<188;j++){let x=random(640),y=random(248);rect(x,y,random(3)+1,1,'#eee8ffab');if(j%15===0)rect(x+1,y-2,1,5,d)}
 function mountains(y,amp,col,k){
  for(let x=0;x<640;x+=3){let yy=y-amp*(.5+.25*Math.sin((x+k)/47)+.14*Math.sin((x+k)/11)+.34*Math.cos((x+3*k)/69))+random(4);rect(x,yy,3,368-yy,col)}
 }
 if(type==='blue'){
  rect(0,180,640,180,grad(180,180,[b,a]));
  for(let j=0;j<28;j++){g.beginPath();g.moveTo(-50,150+j*4);g.bezierCurveTo(270,360+j,340,26+j*2,720,135+j*5);g.strokeStyle=j%10===0?'#ffffffb0':'#ffffff21';g.lineWidth=j%10===0?2:1;g.stroke()}
 }else if(type==='sun'){
  circle(453,158,105,grad(55,207,[d,c,b]));
  for(let j=0;j<12;j++)rect(338,130+j*12,232,1+j*.8,b);
  mountains(268,50,a,7);rect(0,252,640,108,grad(252,108,[b,a,a]));
  for(let x=-1600;x<2100;x+=114)poly([434,250,x,360,x+3,360],c);
  for(let k=0;k<11;k++)rect(0,253+k*k*1.12,640,2,c);
  rect(0,250,640,3,d);
 }else if(type==='planet'){
  g.save();g.translate(467,157);g.rotate(-.27);
  g.lineWidth=12;g.strokeStyle=c;g.beginPath();g.ellipse(0,0,158,27,0,0,2*Math.PI);g.stroke();
  circle(0,0,93,grad(-95,180,[d,c,b,a]));
  g.beginPath();g.ellipse(0,0,158,27,0,0,Math.PI);g.strokeStyle=d;g.stroke();
  g.lineWidth=2;g.beginPath();g.ellipse(0,0,172,34,0,0,Math.PI*2);g.stroke();g.restore();
  circle(341,65,13,d);circle(347,62,11,b);mountains(335,62,b,166);mountains(366,50,a,134);
 }else if(type==='sakura'){
  circle(461,128,76,'#fff6d8');poly([160,300,450,102,614,239,640,237,640,360,0,360],'#aa7296');
  poly([374,154,450,102,501,146,469,135,463,147,435,132,410,151,408,141],'#fff4e5');
  mountains(318,75,'#773d6d',77);mountains(330,40,'#432749',0);
  poly([640,10,511,28,377,86,522,44,640,35],'#69324b');
  for(let k=0;k<162;k++){let x=380+random(285),y=(640-x)*.24+random(64)-22;circle(x,y,random(9)+3,['#fa668f','#ff93ab','#ffc1c8','#f87890'][random(4)])}
  for(let k=0;k<72;k++)rect(random(620),random(298),5,3,'#ff778f')
 }else{
  if(type==='lights')for(let x=0;x<640;x+=2){let y=106+44*Math.sin(x/93)+15*Math.sin(x/39);rect(x,y-120,2,160,grad(y-120,160,[a+'00',d+'76',c+'00']))}
  else {circle(462,137,49,d);for(let n=0;n<21;n++)rect(291+random(348),104+random(86),random(79)+5,3,'#ffffff82')}
  mountains(241,76,light?'#8aacc4':b,43);mountains(265,57,light?'#557391':a,154);
  rect(0,248,640,112,grad(248,112,[c,b,a]));
  for(let n=0;n<170;n++)rect(random(640),249+random(110),4+random(47),2,'#ffffff42');
  const dark=light?'#284364':'#081e2f';
  for(let x=0;x<640;x+=8){if(x>272&&x<551)continue;let y=270+22*Math.sin(x/31)+random(28),h=24+random(59);rect(x,y,9,360-y,dark);for(let k=0;k<3;k++)poly([x,y-h+k*h*.21,x-13,y-h*.51+k*h*.26,x+13,y-h*.51+k*h*.26],dark)}
 }
 const fg=light?'#252448':'#ffffff';
 if(type!=='blue') {let left=g.createLinearGradient(0,0,520,0);left.addColorStop(0,light?'#fff5edcb':'#091225be');left.addColorStop(.52,light?'#fff5ed88':'#09122570');left.addColorStop(1,'#10102000');rect(0,0,520,360,left)}
 if(wallpaper)return cv.toBuffer('image/png');
 if(type==='night'){
  consoleSprite(g,0,'wall');
  consoleSprite(g,0,'frame');
  g.save();g.translate(397,151);g.scale(2,2);consoleSprite(g,0,'icon');g.restore();
 }
 function word(s,x,y,size,color=fg){g.fillStyle=color;g.font=size+'px '+'Pixels';g.fillText(s,x,y)}
 word('RetroArch',31,39,22);word('21:08',557,39,17);
 for(let j=0;j<5;j++){g.save();g.translate(61+j*59,60);consoleSprite(g,j,'icon');g.restore()}
 const selected=light?'#61294c':type==='blue'?'#ffffff':d;
 rect(72,127,44,3,selected);
 for(const [j,label] of ['Избранное','История','Загрузить игру','Настройки'].entries()){
  const y=176+j*40;
  if(!j)poly([80,y-15,80,y+2,94,y-6],selected);else{rect(81,y-10,10,10,fg);rect(84,y-7,4,4,light?'#fff':a)}
  word(label,112,y,j?20:25,j?fg:selected)
 }
 return cv.toBuffer('image/png')
}
const ids=['original','night-air','neon-sunset','silent-peaks','moon-base','sakura','aurora','amber','ink-hills','red-planet','mint','lavender-forest','electric','polar-night'];
const sha=bytes=>require('node:crypto').createHash('sha256').update(bytes).digest('hex');
const themes=list.map(([name,style],i)=>{
 const id=ids[i],folder='catalog/'+id;
 fs.mkdirSync(folder,{recursive:true});
 function write(kind,buf){
  const hash=sha(buf);
  fs.writeFileSync(folder+'/'+kind+'-'+hash+'.png',buf);
  return hash;
 }
 const entry={id,name,style,preview:write('preview',render(i))};
 if(i>1){
  entry.wallpaper=write('wallpaper',render(i,true));
  entry.color=style==='Светлая'?'252448':'fff5dd';
 }
 return entry;
});
fs.writeFileSync('catalog.json',JSON.stringify({schema:1,themes},null,2)+'\n');
