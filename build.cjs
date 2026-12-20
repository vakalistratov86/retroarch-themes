// Rebuild the PNG pack with Node and @napi-rs/canvas. No network or library required.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),draw=require('./scene.cjs');
const dir='night-air/',names=['Nintendo - Nintendo Entertainment System','Nintendo - Super Nintendo Entertainment System','Sega - Mega Drive - Genesis','Sony - PlayStation','DOS'];
GlobalFonts.registerFromPath(dir+'font.ttf','Pix');
for(const folder of ['png','wallpapers'])fs.mkdirSync(dir+folder,{recursive:true});
function render(name,w,h,scale,fn){
 const c=createCanvas(w*scale,h*scale),g=c.getContext('2d');g.scale(scale,scale);fn(g);
 fs.writeFileSync(dir+name+'.png',c.toBuffer('image/png'));
}
render('frame',224,184,4,g=>{g.translate(-351,-125);draw(g,0,'frame')});
render('preview',640,360,1,g=>{
 draw(g,0,'wall');
 g.font='20px Pix';g.fillStyle='#ffcb4e';g.fillText('RETROARCH    /    XMB',40,62);
 g.font='48px Pix';g.fillStyle='#fff5cf';g.fillText('Ночной эфир',38,136,310);
 g.font='22px Pix';g.fillStyle='#c6c4ff';g.fillText('NIGHT AIR     01',41,176);
 for(let i=0;i<5;i++){g.save();g.translate(34+i*62,195);draw(g,i,'icon');g.restore()}
 g.translate(-2,-30);draw(g,0,'frame');g.translate(351,125);g.translate(112,82);g.scale(2,2);g.translate(-32,-32);draw(g,0,'icon')
});
names.forEach((name,i)=>{
 render('wallpapers/'+name,640,360,3,g=>draw(g,i,'wall'));
 render('png/'+name,64,64,4,g=>draw(g,i,'icon'))
});
const glyphs={
 alien:'10000000001/01000000010/00111111100/01111111110/11001110011/11111111111/10111111101/10100000101/00011011000',
 heart:'022202220/233222222/232222222/222222222/022222220/002222200/000222000/000020000',
 gear:'000111000/010111010/111111111/011000110/111030111/011000110/111111111/010111010/000111000',
 star:'000030000/000333000/000333000/333333333/033333330/003333300/003333300/033303330/033000330',
 clock:'001111100/010000010/100030001/100030001/100033301/100000001/100000001/010000010/001111100',
 arrow:'000030/000330/003300/033000/330000/033000/003300/000330/000030',
 run:'3300000/3333000/3333330/3333333/3333330/3333000/3300000',
 plus:'00033000/00033000/00033000/33333333/33333333/00033000/00033000/00033000',
 cross:'2200022/2220222/0222220/0022200/0222220/2220222/2200022',
 cart:'111111111/141333311/111333311/141444411/111111111/141131111/111333111/011111110/014444410',
 disc:'001111100/011111110/115111111/111444111/111404111/111444111/111111511/011111110/001111100',
 save:'111111110/144441111/144141111/144441111/111111111/155555551/144444441/155555551/144444441',
 folder:'111100000/133311111/133333331/111111111/155555551/155555551/155555551/111111111',
 sound:'000010000/000110010/001110001/111110101/111110101/111110101/001110001/000110010/000010000',
 screen:'111111111/144444441/144555441/145544441/144444441/111111111/000111000/011111110',
 pad:'01111111110/11111111111/11411111211/14441113111/11411111111/11100000111/11000000011',
 battery:'111111111100/100000000100/105555550111/105555550111/105555550111/100000000100/111111111100',
 net:'001111100/011010110/111111111/101010101/101010101/101010101/111111111/011010110/001111100',
 check:'000000055/000000550/000005500/550055000/055550000/005500000'
};
const groups={
 alien:'retroarch lakka',gear:'settings setting subsetting core-options menu_apply_cog menu_drivers',
 heart:'favorites favorites-content add-favorite',clock:'history clock menu_latency',star:'achievement-list menu_achievements menu_brightness',
 run:'run resume menu_quickmenu cursor pointer',arrow:'arrow undo menu_rewind',plus:'add menu_add',cross:'close menu_exit',save:'savestate loadstate menu_saving',
 pad:'pad core-input-remapping-options',cart:'default default-content core',disc:'core-disk-options disc',folder:'folder',sound:'musics music menu_audio menu_mixer',
 screen:'menu_video images movies movie image screenshot menu_ui menu_osd menu_overlay core-shader-options',net:'netplay menu_room menu_room_lan menu_room_relay menu_network wifi menu_stream',check:'menu_check menu_apply_toggle'
};
const labels={on:'ON',off:'OFF',reload:'R',bluetooth:'BT','menu_info':'i','menu_help':'?','menu_pause':'II','menu_record':'REC',menu_user:'1P',menu_updater:'UP',menu_playlist:'LIST',menu_log:'LOG',menu_notifications:'!',menu_privacy:'KEY',menu_shutdown:'OFF',menu_power:'OFF',menu_override:'CFG',database:'DB',rename:'Aa','core-infos':'i','core-cheat-options':'HP',file:'TXT',zip:'ZIP'};
for(const id of [...require('./icons.json'),...names.map(n=>n+'-content')]){
 const key=id==='Libretro - Pad'?'pad':id.startsWith('battery-')?'battery':id.endsWith('-content')&&id!=='favorites-content'?id.startsWith('Sony')?'disc':id.startsWith('DOS')?'save':'cart':Object.keys(groups).find(k=>groups[k].split(' ').includes(id));
 render('png/'+id,32,32,8,g=>{
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  if(key){
   const rows=glyphs[key].split('/'),palette=['','#fff2d6','#ff5765','#ffcf54','#363355','#73e4e0'];
   rows.forEach((s,y)=>[...s].forEach((a,x)=>{
    if(a==='0')return;
    if(key==='battery'&&a==='5'&&x>=2+Math.round(6*(parseInt(id.split('-')[1])||100)/100))return;
    rect(16-s.length+2*x,16-rows.length+2*y,2,2,palette[a])
   }));return
  }
  if(['key','key-hover','dialog-slice'].includes(id)){
   rect(0,0,32,32,id==='key-hover'?'#ffcd55':'#565387');rect(1,1,30,30,id==='key-hover'?'#864742':'#1c1d42');return
  }
  const label=labels[id]||id.split('_').at(-1).replace('STCK','S').replace('DPAD','D').replace('BTN','B').slice(0,4);
  rect(3,6,26,20,'#a8a2df');rect(5,4,22,24,'#a8a2df');rect(5,6,22,20,'#24244c');
  g.fillStyle=id==='off'?'#ff697d':'#ffda67';g.font='14px Pix';g.textAlign='center';g.textBaseline='middle';g.fillText(label,16,16,20)
 })
}
