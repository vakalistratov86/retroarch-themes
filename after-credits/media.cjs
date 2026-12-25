// Straight-on moulded media for the 976 × 896 Retro Library shell canvas.
// Measurements in this file use the same half-size coordinate system as build.cjs.
const { Path2D } = require("@napi-rs/canvas");

function workshop(g, seed) {
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function gradient(x, y, u, v, ...stops) {
    const fill = g.createLinearGradient(x, y, u, v);
    stops.forEach((c, i) => fill.addColorStop(i / (stops.length - 1), c));
    return fill;
  }
  function draw(path, fill, stroke, width = 1) {
    const p = typeof path === "string" ? new Path2D(path) : path;
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.stroke(p);
    }
  }
  function box(x, y, w, h, r, ...paints) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    draw(p, ...paints);
    return p;
  }
  function film(x, y, r, color) {
    const bloom = g.createRadialGradient(x, y, 0, x, y, r);
    bloom.addColorStop(0, color);
    bloom.addColorStop(1, color.slice(0, 7) + "00");
    g.fillStyle = bloom;
    g.fillRect(x-r, y-r, 2*r, 2*r);
  }
  function shell(d, depth, fill) {
    const p = new Path2D(d);
    g.save();
    g.translate(0, depth);
    g.shadowColor = "#00030ab0";
    g.shadowBlur = 15;
    g.shadowOffsetY = 10;
    draw(p, "#08070a", "#09090b", 1.8);
    g.shadowColor = "transparent";
    draw(p, gradient(-212, 0, 200, 0, "#222326", "#454545", "#18191a", "#202022", "#07080a", "#312e2b"), "#100f10");
    g.translate(0, -depth / 2);
    draw(p, "#0b0a09", "#696766", 0.55);
    g.restore();
    draw(p, fill, "#0a0b0c", 2);
    g.save();
    g.clip(p);
    // A rounded shoulder catches a narrow glint and a much softer roll-off.
    draw(p, null, gradient(-90, -145, 80, 145, "#fff5db65", "#c8c8ce3c", "#00000060"), 5);
    draw(p, null, gradient(-130, -160, 200, 120, "#fff6db80", "#cccaca54", "#908d8357"), 1.4);
  }
  function scratches(x, y, w, h, count, metal = false) {
    for (let i = 0; i < count; i++) {
      const a = x + rnd()*w, b = y + rnd()*h;
      const angle = metal ? (rnd() - .5) * .33 : rnd() * Math.PI;
      const len = 1.2 + (metal ? 52 : 24) * rnd() ** 5;
      const dx = len * Math.cos(angle), dy = len * Math.sin(angle);
      const width = .18 + rnd() ** 3 * .75;
      const path = new Path2D();
      path.moveTo(a, b);
      path.quadraticCurveTo(a+dx*.55, b+dy*.55 + rnd()-.5, a+dx, b+dy);
      draw(path, null, metal ? "#322e2738" : "#07030161", width);
      g.translate(0, .57);
      draw(path, null, i % 5 ? "#fff4da42" : "#fff9e982", width * .75);
      g.translate(0, -.57);
    }
  }
  function dirt(x, y, w, h, n) {
    // Specks collect in corners and along the bottom lip, in irregular clusters.
    for (let j = 0; j < n; j++) {
      const u = x + w*rnd(), v = y + h*rnd();
      film(u, v, 1 + 7*rnd(), "#aa835229");
      for (let i = 0; i < 10; i++) {
        const a = u + rnd()*7-3.5, b = v + rnd()*6-3;
        g.fillStyle = i % 3 ? "#d8bd9962" : "#5e4939a6";
        g.fillRect(a, b, rnd() * 1.4, .4 + rnd()*.7);
      }
    }
  }
  function age(w, h) {
    const x = -w/2, y = -h/2;
    for (let k = 0; k < 54; k++)
      film(x + w*rnd(), y + h*rnd(), 8 + 45*rnd(), k%2 ? "#09030030" : "#c6b89416");
    scratches(x, y, w, h, 350);
    dirt(x, y, w, h, 56);
  }
  function grain() {
    // Correlated colour channels give fine ABS grain without RGB confetti.
    const { width, height } = g.canvas;
    const pixels = g.getImageData(0, 0, width, height);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i+3] < 255) continue;
      const delta = Math.round((rnd() + rnd() - 1) * 10);
      for (let c = 0; c < 3; c++) data[i+c] += delta;
    }
    g.putImageData(pixels, 0, 0);
  }
  return { rnd, gradient, draw, box, film, shell, scratches, dirt, age, grain };
}

// US/PAL Genesis mould, 109 × 70 mm, 95 mm foot. The 74 × 67 mm label
// wraps across a 7 mm spine. See consolemods.org/wiki/Cart_Labels.
function megaDrive(g) {
  const { rnd, gradient, draw, box, film, shell, scratches, dirt, age, grain } = workshop(g, 1990);
  const body = "M-183 -143Q-216 -142 -218 -108V65Q-218 83 -198 87L-190 89V134H190V89L198 87Q218 83 218 65V-108Q216 -142 183 -143Z";
  shell(body, 5, gradient(-167, -138, 53, 165, "#545453", "#323334", "#1f2021", "#171819"));
  // The contact end is narrower and has long polished rubs from the slot.
  box(-194, 95, 388, 40, 0, gradient(0, 94, 0, 135, "#202122", "#404142", "#2a2b2d", "#131313"));
  for (let j = 0; j < 160; j++) {
    g.fillStyle = j % 3 ? "#ffffff0b" : "#00000029";
    g.fillRect(rnd()*376-188, 102 + rnd()*28, .3 + rnd()*1.2, 3 + rnd()*27);
  }
  draw("M-190 93H190", null, "#100f0f", 2.4);
  draw("M-190 95H190M-187 131H187", null, "#b9b6a960");
  for (const side of [-1,1]) {
    g.save();
    g.scale(side, 1);
    const cheek = "M152 -143H183Q216 -142 218 -108V65Q218 83 198 87L190 89H152Z";
    draw(cheek, gradient(151, 0, 218, 0, "#111214", "#303133", "#353738", "#26282b", "#424346", "#252527", "#121315"));
    draw(cheek, gradient(0, -142, 0, 88, side<0?"#ffffff40":"#ffffff12", "#ffffff00", "#00000058"));
    draw("M154 -141H183Q214 -140 216 -106V66Q215 81 194 85", null, "#cecbc17e", 1.4);
    draw("M214 -99V65", null, side<0?"#e6e1d556":"#00000040", 1.6);
    // Short ribbed grip bands follow the rounded ends of the US/EU casing.
    for (let j = 0; j < 5; j++) {
      const y = -105 + j * 8.2;
      box(159, y, 56, 5, 2, gradient(0, y, 0, y+5, "#030405", "#101113", "#27292a", "#83827c"));
      box(162, y-.7, 49, .7, .3, "#aaa99e6f");
      dirt(160, y+2, 52, .5, 2);
    }
    film(183, 28, 47, "#05000054");
    scratches(155, -40, 52, 113, 58);
    dirt(162, 79, 29, 3, 4);
    g.restore();
  }
  age(436, 286);
  box(-152,-148,304,247,10,"#101113","#aaa5948c",1.3);
  box(-150,-148,300,244,9,"#080808","#232424",1.1);
  // Retro Library centres portrait box art. Keep the exposed sides as
  // rubbed, dark label stock, without a fabricated graphic or crop.
  const label = box(-148,-149,296,243,8,gradient(-150,-139,141,90,"#323234","#1e1c1b","#0f1010","#252322"),"#887f70",.75);
  g.clip(label);
  box(-148,-143,296,15,0,gradient(0,-143,0,-128,"#d4cbb9aa","#8381794d","#81796810","#c7b98b00"));
  for (const side of [-1, 1]) {
    const x = side * 146;
    dirt(x,-140,1,232,25);
    scratches(side<0?-147:103,-132,36,214,38);
    film(x,90,20,"#dac29932");
  }
  dirt(-143,93,283,1,18);
  g.restore();
  grain();
  return [-145, -135, 290, 226];
}

// ECMA-147, 90 × 94 mm high density floppy disk. Label side up.
function floppy(g) {
  const { rnd, gradient, draw, box, film, shell, scratches, dirt, age, grain } = workshop(g, 1987);
  const body = "M-172 -190H148L180 -158V178Q180 186 172 186H-172Q-180 186 -180 178V-182Q-180 -190 -172 -190Z";
  shell(body, 4, gradient(-175,-189,121,184,"#434548","#303237","#252729","#16171a"));
  box(-133, -195, 263, 113, 6, gradient(-126, -185, 130, -83, "#141516", "#444546", "#1a1a1b", "#28292b"), "#99958c", 1.2);
  box(-132,-195,261,112,5,null,"#060709",1.7);
  for (let i = 0; i < 86; i++) {
    g.fillStyle = i % 2 ? "#0000004a" : "#b1afa937";
    g.fillRect(-132+rnd()*70, -184+rnd()*96, 10+rnd()*40, rnd()*.8);
  }
  // Shallow moulded insertion arrow and HD density mark.
  const arrow = "M-166 -139L-155 -154L-144 -139H-150V-122H-160V-139Z";
  const hd = "M138 -131L144 -148H149L147 -142H151L153 -148H158L152 -131H147L149 -138H145L143 -131Z M155 -131L161 -148H167Q175 -148 171 -139Q168 -131 161 -131Z M161 -135H163Q166 -135 167 -140Q168 -144 165 -144H164Z";
  for (const mark of [arrow, hd]) {
    g.save();
    g.translate(.55, 1.2);
    draw(mark, "#adaca699");
    g.translate(-.55,-1.2);
    draw(mark, "#1b1d20", "#101011", .7);
    g.restore();
  }
  box(-126, -69, 252, 259, 6, "#171718", "#636464", 1.2);
  box(-124, -67, 248, 257, 5, gradient(-70,-61,125,172,"#242427","#2e3031","#151517"), "#0e1011");
  for (const side of [-1,1]) {
    const x = side * 156;
    box(x-12, 139, 24, 25, 1, "#08090b", "#676669", 1.4);
    box(x-11, 139, 22, 24, 1, "#050507", "#060505", 1);
    if (side < 0) {
      // Write protect slider in the closed position.
      box(x-10.2, 140, 20.4, 19.2, 1, gradient(x-9, 140, x+8, 159, "#3a3a39","#1c1c1d","#101111"));
      for (let k = 143; k < 159; k += 4) box(x-8, k, 16, 1.1, 0, "#73736c56");
    }
    box(x-5, -73, 10, 4, .9, "#090a0b", "#6d6c6a", .7);
    scratches(x-12, -69, 22, 193, 77);
    dirt(x-10,137,21,2,3);
    dirt(side*124,-66,1,240,18);
  }
  age(360, 378);
  // The sliding steel shutter sits over the dark plastic access channel.
  box(-98, -193, 201, 109, 5, "#040507", "#0f0e0c", 2);
  const metal = gradient(-99,-144,100,-123,"#888782","#c6c4bb","#dddcd7","#b9b7b0","#888885","#c4c3bd","#96968f");
  const cover = box(-98,-192,198,105,4,metal,"#f5efdc",1.25);
  g.save();
  g.clip(cover);
  box(-98,-190,198,104,0,gradient(-95,-189,-96,-88,"#30281b59","#ffffff18","#7f7e7330","#392b1d4f"));
  for (let i = 0; i < 335; i++) {
    g.fillStyle = i%2 ? "#28241a2a" : "#fffcec35";
    g.fillRect(rnd()*200-144, -188+rnd()*102, 2+rnd()*182, .12+rnd()*.34);
  }
  scratches(-95,-187,191,97,122,true);
  scratches(-95,-187,191,97,47);
  for (let i = 0; i < 35; i++) film(-95 + rnd()*190, -188 + rnd()*100, 3 + rnd()*28, "#4f331419");
  box(-98,-190,198,6,0,gradient(0,-190,0,-184,"#565349","#ebebdf","#babab3","#ffffff00"));
  box(-98,-90,198,4,0,gradient(0,-90,0,-86,"#00000018","#fefce8a6","#000000b0"));
  g.restore();
  box(36,-178,44,79,1.6,"#090a0b","#e8e4dc",1.5);
  box(36,-179,44,79,1.6,gradient(37,-146,80,-135,"#0a0b0c","#222325","#303031","#1e1f20"),"#292927",1.2);
  dirt(37,-103,41,2,5);
  dirt(-99,-85,198,1,19);
  g.restore();
  grain();
  // Exact preset required by Retro Library fit_window() and dos_label().
  return [-120, -63, 240, 236];
}

module.exports = { megaDrive, floppy };
