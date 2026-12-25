// A front view of the standard single-disc 142 × 125 mm jewel case.
// Its square booklet already carries the publisher's spine and branding.
const { Path2D } = require("@napi-rs/canvas");

function playStation(g) {
  let seed = 1994;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  function grad(x, y, u, v, ...colors) {
    const p = g.createLinearGradient(x, y, u, v);
    colors.forEach((c, i) => p.addColorStop(i / (colors.length - 1), c));
    return p;
  }
  function box(x, y, w, h, radius, fill, stroke, width = 1) {
    const path = new Path2D();
    path.roundRect(x, y, w, h, radius);
    if (fill) {
      g.fillStyle = fill;
      g.fill(path);
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.stroke(path);
    }
  }
  function line(x, y, u, v, color, width) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }
  function ring(r, color, width) {
    g.beginPath();
    g.arc(16, -3, r, 0, 2 * Math.PI);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }

  // Warm edge light on the clear polystyrene lid and a recessed black tray.
  const edge = grad(-190, -190, 205, 182, "#ece6cf", "#635f58", "#d3d4d0", "#494c51", "#c6bfa7");
  g.save();
  g.shadowColor = "#030507cf";
  g.shadowBlur = 28;
  g.shadowOffsetY = 14;
  box(-218, -195, 436, 384, 4, "#121316");
  g.restore();
  box(-218, -195, 436, 384, 4, edge, "#242528", 1.7);
  box(-216, -193, 432, 380, 2, "#17181a", "#fff9e5ba");
  box(-212, -190, 423, 374, 2, grad(-70, -170, 90, 180, "#353639", "#151719", "#282728"));
  ring(182, "#0c0c0dcc", 4);
  ring(180, "#737470", 1.2);
  ring(176, "#131313", 1);
  ring(46, "#0e0e0e", 5);
  ring(45, "#5b5c5e", 0.8);
  ring(23, "#07070a", 8);
  for (let j = 0; j < 12; j++) {
    const a = Math.PI * j / 6;
    line(16 + 16 * Math.cos(a), -3 + 16 * Math.sin(a), 16 + 26 * Math.cos(a), -3 + 26 * Math.sin(a), "#484849", 3);
  }
  // Ridged binding on the left, next to the clear hinge.
  box(-214, -186, 39, 366, 0, "#111213");
  const ridges = grad(0, -186, 0, 180, "#aca99b", "#505151", "#82817b", "#3d3e3d", "#606465");
  for (let x = -212; x < -176; x += 2.25) {
    line(x, -185, x, 179, ridges, 0.8);
    line(x + 0.65, -185, x + 0.65, 179, "#292929", 0.6);
  }
  box(-176, -189, 8, 372, 1, grad(-176, 0, -168, 0, "#212426", "#908b7e", "#121316", "#060707"));
  box(-170, -189, 372, 372, 2, null, "#88847d", 0.9);
  box(-168.8, -187.8, 369.6, 369.6, 1, null, "#060609", 1);
  box(202, -189, 12, 372, 1, grad(202, 0, 214, 0, "#15171a", "#848685", "#2f3033", "#a79e8d", "#222224"));
  for (const y of [-128, 93]) {
    box(202, y, 10, 29, 2, "#0c0c0d", "#cdcabc7f");
    box(204, y + 2, 5, 25, 1, edge);
  }
  for (const sign of [-1, 1]) {
    g.save();
    g.translate(0, -3);
    g.scale(1, sign);
    const rail = grad(0, 184, 0, 191, "#323132", "#aba798", "#443f38", "#141416", "#898988", "#302f2e");
    box(-215, 185, 430, 6, 1, rail);
    line(-211, 190, 214, 190, sign < 0 ? "#fffbe1" : "#c7c5b1a6", 0.7);
    box(-215, 177, 39, 12, 2, "#c4beab40", "#ede8d4a6", 1);
    box(-211, 179, 6, 9, 1, rail, "#e1e0d2", 0.7);
    for (const x of [-121, 126]) {
      box(x, 183, 28, 6, 2, "#c0baa84d", "#f1eddf9c", 0.8);
      line(x + 3, 185, x + 25, 185, "#fffae6bf", 0.8);
    }
    g.restore();
  }

  // Fine scuffs, dust and cloudy abrasion concentrate around the exposed rim.
  // Everything sits under the cover that Retro Library inserts at run time.
  const glare = grad(-190, -190, 185, 140, "#fff9e326", "#fff6e405", "#0000000d", "#fdedc91c", "#ffffff07");
  box(-216, -193, 432, 380, 2, glare);
  for (let i = 0; i < 9500; i++) {
    const x = rand() * 428 - 214, y = rand() * 378 - 192;
    if (x > -170 && x < 200 && Math.abs(y + 3) < 180 && i % 7) continue;
    g.fillStyle = i % 3 ? "#e5dec936" : "#2d1a0b69";
    g.fillRect(x, y, 0.3 + rand() * 1.4, 0.4 + rand());
  }
  for (let i = 0; i < 400; i++) {
    const x = rand() * 428 - 214, y = rand() * 376 - 191;
    const u = Math.min(215, x + rand() * 31);
    const v = Math.min(186, Math.max(-192, y + (rand() - 0.62) * 38));
    line(x, y, u, v, i % 3 ? "#fff9e742" : "#0806054b", rand() * 0.6 + 0.2);
  }
  return [-168, -187, 368, 368];
}

module.exports = { playStation };
