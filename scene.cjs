module.exports = function draw(g,sys,layer){
g.save();g.imageSmoothingEnabled=false;
const dark='#090b25',cream='#fff5d5',white='#fffcf4',gold='#ffd454',ink='#201437',pale='#cdc9fd',blue='#7377c1';
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h)}
function box(x,y,w,h,b,c){r(x+b,y,w-2*b,h,c);r(x,y+b,w,h-2*b,c);if(b>2){r(x+1,y+2,w-2,h-4,c);r(x+2,y+1,w-4,h-2,c)}}
function sprite(x,y,rows,colors,scale=1){rows.forEach((s,j)=>[...s].forEach((a,i)=>{if(colors[a])r(x+i*scale,y+j*scale,scale,scale,colors[a])}))}
let seed=90210;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function star(x,y,c,s=2){r(x-s,y,2*s+1,1,c);r(x,y-s,1,2*s+1,c);r(x,y,1,1,white)}
function ramp(stops,t){let j=1;while(j<stops.length-1&&t>stops[j][0])j++;
 let [a,ca]=stops[j-1],[b,cb]=stops[j];return mix(ca,cb,(t-a)/(b-a))}
function mix(c,d,t){let a=parseInt(c.slice(1),16),b=parseInt(d.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((a>>k)&255)*(1-t)+((b>>k)&255)*t).toString(16).padStart(2,'0')).join('')}
if(layer==='frame'){monitor();g.restore();return} if(layer==='icon'){consoleArt(sys,32,20);g.restore();return}
const palettes=[['#101133','#212057','#59378b','#e5638c','#ffab69'],['#0b1936','#21386d','#3982a6','#51d9c1','#ffdd89'],['#0e143d','#17296d','#365ac7','#aa72dc','#ed9bb7'],['#141331','#272452','#754296','#e1649a','#ffbd99'],['#0d1535','#222059','#6a3874','#ed704d','#ffcb67']];
let p=palettes[sys];
for(let y=0;y<320;y+=2)r(0,y,640,2,ramp([[0,p[0]],[116,p[1]],[192,p[2]],[248,p[3]],[282,p[4]],[320,p[1]]],y));
for(let i=0;i<300;i++){
 let x=rand(640),y=rand(221),c=[blue,'#585599','#46447f','#dcd4fa','#6865a7'][rand(5)];
 if(i%20===0)star(x,y,c,1);else r(x,y,1,1,c)
}
for(const [x,y] of [[15,89],[187,34],[357,26],[615,57],[580,116],[334,155],[30,45],[117,117],[273,63],[487,91]])star(x,y,'#b4ceff');
function cloud(x,y,w,c,l){
 let h=0;
 for(let i=0;i<w;i+=3){
 h=Math.min(Math.round(Math.sin(Math.PI*i/w)*16),Math.max(1,h+rand(7)-3));
 r(x+i,y-h,3,h,c);r(x+i,y,3,1,l)
 }
 r(x-6,y+3,Math.floor(w*.56),1,l);r(x+w-12,y-3,23,1,c)
}
for(let i=0;i<24;i++){
 let x=rand(700)-80,y=155+rand(103);
 cloud(x,y,rand(90)+22,mix(p[1],p[3],(y-146)/148),mix(p[2],p[4],(y-146)/145))
}
for(let i=0;i<38;i++)r(rand(640),220+rand(53),rand(29)+4,1,mix(p[3],p[4],rand(8)/10));
function city(y,lo,hi,w,col,light,trim){
 for(let x=-3;x<640;){
 let width=5+rand(w),h=lo+rand(hi),t=y-h;
 r(x,t,width,h,col);r(x,t,width,1,trim);
 if(rand(3)){let b=rand(6)+2;r(x+2,t-b,width-4,b,col);if(rand(4)===1){r(x+3,t-b-7,1,7,col);r(x+3,t-b-8,1,1,'#ff616b')}}
 for(let yy=t+4;yy<y;yy+=4)for(let xx=x+2;xx<x+width-2;xx+=4)if(rand(4)===0)r(xx,yy,2,2,light[rand(light.length)]);
 x+=width+rand(3)
 }}
city(303,26,34,11,mix(p[2],p[3],.38),[p[3],p[4]],p[3]);
city(314,21,40,17,'#392665',['#95509e','#dd678d','#8555ab'],'#734293');
city(319,10,35,23,'#191943',['#664f99','#ff9b67','#fc6079','#3a3272'],'#372964');
function tower(x,y){
 r(x,y,18,318-y,'#19193d');r(x+2,y-5,14,5,'#211d4d');r(x+5,y-10,8,5,'#292357');
 r(x+8,y-28,2,20,'#251d52');r(x+8,y-30,2,2,'#ff6458');r(x,y,2,318-y,'#5e4183');
 for(let i=y+4;i<316;i+=5){r(x+4,i,11,2,'#49397a');r(x+4+rand(3)*4,i,3,2,i%3===0?gold:'#f0839a')}
}
tower(609,227);tower(337,258);tower(3,236);
// A dark western sky keeps the playlist readable.
for(let x=0;x<390;x+=2){
 let fade=g.createLinearGradient(0,104,0,320),strength=Math.min(1,(390-x)/105);
 for(let [t,a] of [[0,0],[.24,.61],[.64,.89],[.82,.81],[1,.08]])fade.addColorStop(t,'rgba(9,11,40,'+(a*strength)+')');
 r(x,104,2,216,fade)
}
for(const [x,y] of [[593,155],[346,200],[559,35],[324,61],[27,194],[320,280]])star(x,y,'#ffdcac',2);
if(layer==='wall'){
 for(let i=0;i<3;i++)sprite(492+15*i,13,['.rrr.rrr.','rwwrrrrrr','rwrrrrrrr','rrrrrrrrs','.rrrrrrs.','..rrrrs..','...rrs...','....s....'],{r:'#ff5968',w:'#ffb195',s:'#bc3259'});
 r(0,318,640,42,'#171333');
 city(360,31,24,34,'#0e0e29',['#48326e','#664276','#a74e74'],'#30255d');
 g.translate(0,24);balcony();r(336,319,304,17,dark);g.restore();return
}
function consoleArt(which,cx,y){
 const x=cx-22;
 g.save();g.translate(x,y);
 const light='#e1dded',mid='#a19dba',shade='#777496',d='#312e51',edge='#0a0925',hot='#ed4559';
 box(1,21,44,5,2,'#0e0e29');
 if(which===0){
 box(0,1,44,23,2,edge);r(2,2,40,20,light);r(2,15,40,7,mid);r(3,3,38,1,white);
 r(5,6,23,8,shade);r(6,6,21,6,light);r(7,11,19,1,mid);r(7,8,8,1,hot);
 r(30,2,9,20,d);r(30,15,9,7,edge);
 for(let i=3;i<14;i+=2)r(31,i,7,1,shade);
 r(2,14,28,1,d);r(4,17,2,2,hot);r(8,17,6,3,d);r(16,17,6,3,d);r(9,17,4,2,light);r(17,17,4,2,light);
 r(31,17,3,2,mid);r(35,17,3,2,mid)
 }else if(which===1){
 box(1,3,42,21,3,edge);box(2,4,40,18,3,mid);box(4,2,36,16,3,light);box(7,3,30,9,2,mid);
 r(10,6,24,2,edge);r(9,5,26,1,shade);r(5,14,34,2,shade);r(8,12,6,5,'#8559d4');r(30,12,6,5,'#8559d4');r(17,13,10,3,mid);
 r(8,19,11,3,d);r(25,19,11,3,d);
 for(let i=0;i<4;i++)r(29+i*2,9,2,2,[hot,gold,'#49be86','#627bde'][i])
 }else if(which===2){
 box(0,5,44,19,3,edge);box(2,5,40,16,3,'#454164');box(7,1,30,18,4,shade);box(8,2,28,16,4,d);box(10,3,24,13,4,edge);
 r(11,7,22,3,shade);r(12,8,20,1,edge);r(18,12,8,1,gold);r(4,14,4,3,hot);r(36,13,4,3,mid);
 r(2,20,40,2,d);r(9,20,9,3,edge);r(26,20,9,3,edge)
 }else if(which===3){
 box(1,2,42,22,2,edge);box(2,3,40,19,2,mid);box(2,3,40,15,2,light);box(10,3,24,15,4,shade);box(11,3,22,14,4,'#c6c1d9');
 r(21,6,2,6,hot);r(23,7,2,2,hot);r(18,11,3,1,gold);r(23,11,4,1,'#369995');
 box(4,11,5,4,1,shade);box(35,11,5,4,1,shade);r(5,12,3,1,'#7bff83');r(9,18,11,4,d);r(24,18,11,4,d);r(10,19,9,1,mid);r(25,19,9,1,mid)
 }else{
 box(7,-3,30,22,2,edge);box(8,-2,28,20,2,'#e1d6c6');box(10,0,24,15,2,shade);box(11,1,22,13,2,dark);
 r(14,4,1,1,'#72ffac');r(15,5,1,1,'#72ffac');r(14,6,1,1,'#72ffac');r(17,7,4,1,'#72ffac');r(30,16,3,1,'#62cb8d');
 r(5,19,34,5,edge);r(6,19,32,4,mid);r(7,19,30,1,light);r(23,21,11,1,d);r(8,21,2,1,hot)
 }
 g.restore()
}
function monitor(){
// Monitor with bevels, speaker grille, LED and buttons
box(366,299,194,10,3,dark);r(372,299,182,6,'#393354');r(377,300,172,3,'#615479');
box(351,125,224,177,6,dark);box(353,127,220,172,5,'#4e466d');box(353,126,217,169,5,'#9186ae');box(354,126,214,166,5,'#c4b8d5');
r(359,126,204,2,'#fff1da');r(354,130,2,157,'#f9ded8');r(568,131,2,160,'#736286');
box(360,132,202,152,5,'#eee0de');box(360,131,202,151,5,'#7a6d88');box(362,133,198,149,5,'#322c4a');box(365,135,192,145,5,dark);
for(let i=0;i<13;i++)r(363+i*3,286,1,5,'#645773');
r(515,286,17,5,'#837a96');r(516,286,6,3,'#efe0dd');r(525,286,6,3,'#efe0dd');r(537,286,4,4,dark);r(538,287,2,2,'#9bff94');r(546,285,13,6,'#756680');r(547,285,11,4,'#ef7a73');
r(447,287,29,3,'#635975');r(450,288,23,1,'#bfb4cf');
}
function balcony(){
r(336,307,304,13,dark);r(338,307,302,2,'#7662a0');r(338,309,302,2,'#3f356d');
for(let i=0;i<11;i++)r(342+rand(295),307,rand(14)+3,1,'#ec91a3');
sprite(584,268,[
'.a.......a.........',
'.ba.....ab.........',
'.bbaaaaabb.........',
'.bbbbbbbbb.........',
'abbbbbbbbba........',
'abyybbbbyyb........',
'.bbbbbbbbb.........',
'..bbbbbbb..........',
'..rrrrrrr..........',
'..bbbybbb..........',
'..bbbbbbba.........',
'..bbbbbbbba........',
'.abbbbbbbba.....aa.',
'.bbbbbbbbbba....ab.',
'.bbbbbbbbbba....bb.',
'.bbbbbbbbbbb....bb.',
'.bbbbbbbbbbb...bb..',
'bbbbbbbbbbbbbbbbb..',
'bbbbbbbbbbbbbbb....',
'bbbbbbbbbbbb.......'],{a:'#563969',b:dark,y:gold,r:'#ff6864'},2);
}
}
