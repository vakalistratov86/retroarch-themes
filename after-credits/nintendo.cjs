// North American Game Paks. Geometry is in half pixels about the canvas
// centre. The label areas stay empty until Retro Library supplies the art.
const { Path2D } = require("@napi-rs/canvas");

function tools(g) {
  function ramp(x, y, u, v, ...stops) {
    const gradient = g.createLinearGradient(x, y, u, v);
    stops.forEach((c, i) => gradient.addColorStop(i / (stops.length - 1), c));
    return gradient;
  }
  const vertical = (y, h, ...colors) => ramp(0, y, 0, y + h, ...colors);
  const horizontal = (x, w, ...colors) => ramp(x, 0, x + w, 0, ...colors);

  function paint(shape, fill, stroke, width = 1) {
    const path = typeof shape === "string" ? new Path2D(shape) : shape;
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
  function rect(x, y, w, h, radius, ...ink) {
    const path = new Path2D();
    path.roundRect(x, y, w, h, radius);
    paint(path, ...ink);
  }
  function dot(x, y, r, ...ink) {
    const path = new Path2D();
    path.arc(x, y, r, 0, 2 * Math.PI);
    paint(path, ...ink);
  }

  function casting(outline, w, h, base) {
    const body = new Path2D(outline);
    g.save();
    g.translate(0.5, 4);
    g.shadowColor = "#010316b0";
    g.shadowOffsetX = 6;
    g.shadowOffsetY = 10;
    g.shadowBlur = 23;
    paint(body, "#383733", "#292725", 1.6);
    g.restore();
    // The mould line follows the tabs all the way to the step at the foot.
    g.save();
    g.translate(0, 2.8);
    paint(body, "#625d55", "#494540");
    g.restore();
    paint(body, ramp(-w, -h, w, h, ...base), "#5a5850", 1.8);
    g.clip(body);
    const rim = ramp(-w, -h, w, h, "#f0f1e8", "#d7d3c5", "#937f6d", "#645b50", "#3b3737");
    paint(body, null, rim, 5);
    paint(body, null, "#46434381", 1.1);
    // A narrow highlight only along the upper and left-facing facets.
    g.save();
    g.translate(1.2, 1.35);
    paint(body, null, "#fffee9aa", 1.2);
    g.restore();
  }

  function label(x, y, w, h, top) {
    const l = x - 3.8, r = x + w + 3.8, b = y + h + 3.7;
    const path = `M${l} ${top}V${b - 6}q0 6 6 6H${r - 6}q6 0 6 -6V${top}`;
    // Open at the spine where the paper label folds over the top edge.
    g.save();
    g.translate(0.45, 0.8);
    paint(path, null, "#f4efe2", 2.2);
    g.restore();
    paint(path, ramp(l, top, r, b, "#99968d", "#bab6aa", "#9c9a95"), "#716758", 1.4);
    rect(l + 0.2, top, 3, b - top - 5, 0, horizontal(l, 3, "#665a47a5", "#665a4700"));
    rect(l + 4, top, w, 8, 0, vertical(top, 8, "#f9f6ef82", "#ffffff00"));
    return [x, y, w, h];
  }

  // Steel security fastener at the bottom of a moulded counterbore.
  function gamebit(x, y) {
    dot(x, y + 0.55, 8.4, "#dedacf");
    dot(x, y, 8.2, vertical(y - 8, 16, "#27221c", "#3e3934", "#6e675c"));
    dot(x, y + 0.55, 6.5, "#201e1b");
    const metal = ramp(x - 4, y - 6, x + 4, y + 7, "#a29d83", "#f2e4c2", "#898170", "#635e51", "#d4caac");
    dot(x, y + 0.45, 5.6, metal);
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3 + x / 67;
      dot(x + 5 * Math.cos(a), y + 0.5 + 5 * Math.sin(a), 0.94, "#29261f");
    }
    dot(x, y + 0.5, 3.55, metal, "#615747", 0.7);
  }

  return { horizontal, vertical, paint, rect, casting, label, gamebit };
}

// A deterministic, multi-scale surface treatment. The fine grain follows
// the light on the moulding. Larger patches mark discoloured and worn ABS.
function age(g, isNes) {
  let seed = isNes ? 1985 : 1991;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const field = new Float32Array(256 * 256);
  for (let i = 0; i < field.length; i++) field[i] = random() - 0.5;
  function noise(x, y) {
    const a = x | 0, b = y | 0;
    const v = (b & 255) << 8, w = ((b + 1) & 255) << 8, l = a & 255, r = (a + 1) & 255;
    const u = x - a, t = y - b;
    return (field[v + l] * (1 - u) + field[v + r] * u) * (1 - t)
      + (field[w + l] * (1 - u) + field[w + r] * u) * t;
  }
  const pixels = g.getImageData(0, 0, 976, 896), data = pixels.data;
  for (let y = 0; y < pixels.height; y++) {
    for (let x = 0; x < pixels.width; x++) {
      const i = (y * pixels.width + x) * 4;
      if (data[i + 3] < 248) continue;
      const grain = (random() + random() - 1) * 11;
      const pits = noise(x / 3, y / 3), dust = noise(x / 8, y / 8);
      const mottling = noise(x / 29, y / 29) + noise(x / 86, y / 86) * 0.71;
      const stain = Math.max(0, mottling * 0.87 + dust * 0.54 + pits * 0.22 - 0.25);
      const yellow = Math.max(0, 0.2 + noise(x / 137, y / 137) + stain);
      const tone = grain + pits * 5 + dust * 4 - stain * 58 - mottling * 7;
      data[i] += tone + yellow * 4;
      data[i + 1] += tone - yellow * 3;
      data[i + 2] += tone - yellow * 19;
    }
  }
  g.putImageData(pixels, 0, 0);
  for (let j = 0; j < 2300; j++) {
    const x = random() * 440 - 220, y = random() * 400 - 200;
    // The NES fitter samples a narrow strip between the grip and the label.
    if (isNes && x > -76 && x < -54) continue;
    g.fillStyle = j % 3 ? "#35220e3d" : "#fff7e55a";
    const radius = random() ** 3 * 1.48 + 0.2;
    g.fillRect(x, y, radius, radius * 0.75);
    if (j % 12) continue;
    g.save();
    g.translate(x, y);
    g.rotate(random() * Math.PI);
    const length = 1.5 + random() ** 2 * 24;
    const scratch = new Path2D(`M0 0L${length} -0.45L${length * 0.3} 0.54Z`);
    g.fillStyle = "#3f2e2347";
    g.fill(scratch);
    g.translate(0, 0.44);
    g.fillStyle = "#fffdf3a1";
    g.fill(scratch);
    g.restore();
  }
}

// NES. The screws sit on the reverse. Only the stepped shoulders, vertical
// ribbed grip and recessed direction marker are visible on the front.
function nes(g) {
  const { horizontal, vertical, paint, rect, casting, label } = tools(g);
  g.save();
  casting(
    "M-171 -193H171Q173 -193 173 -191V121H153V192H-153V121H-173V-191Q-173 -193 -171 -193Z",
    173, 193, ["#cac8be", "#b1b0a8", "#b6b5ac", "#9f9e98", "#93928c"]
  );
  const inset = label(-53, -178, 182, 285, -193);
  rect(-147, -194, 74, 388, 0, horizontal(-147, 74, "#948f83", "#aaa9a1", "#a4a49c"));
  rect(-149, -194, 5, 388, 0, horizontal(-149, 5, "#c9c7bf", "#777267", "#4c473e", "#7e7b73", "#9c978d"));
  rect(-78, -194, 5, 388, 0, horizontal(-78, 5, "#a09c90", "#928776", "#716757", "#cecabc", "#d6d3c8"));
  for (let i = 0; i < 24; i++) {
    const y = -184 + i * 14.35;
    rect(-145.5, y, 69.7, 7.6, 0.35, vertical(y, 7.6, "#585349", "#8c877e", "#9d9c96", "#a4a29a", "#827f77", "#d8d6ca"));
    rect(-145.4, y + 7.2, 69.6, 0.85, 0.2, "#f1ece1ae");
    rect(-145.4, y, 69.5, 0.9, 0.3, "#463b3185");
  }
  // The adaptive label patch in Retro Library ends at local y=137.
  paint("M-14 144H14L0 167Z", "#a19e96", "#e5e0d5", 1.45);
  paint("M-14 144H14L11 147H-9L0 165Z", "#655e54");
  paint("M-12 144H14L12 145H-12Z", "#463f36");
  age(g, true);
  g.restore();
  return inset;
}

// Early US Super NES housing with a lock recess and two front fasteners.
function snes(g) {
  const { horizontal, vertical, paint, rect, casting, label, gamebit } = tools(g);
  g.save();
  casting(
    "M-151 -142H151L153 -134H216Q219 -134 219 -131V134Q219 137 216 137H-216Q-219 137 -219 134V-131Q-219 -134 -216 -134H-153Z",
    219, 141, ["#deddd6", "#bcbcb9", "#c8c9c3", "#b1b2b0", "#92918e"]
  );
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    rect(150, -134, 13, 270, 0, horizontal(150, 13, "#494238a0", "#332c2288", "#30252028", "#33281600"));
    rect(151, -134, 1.55, 269, 0, "#3f3a34a0");
    rect(148, -137, 3, 271, 0, side === 1 ? "#33333765" : "#ffffee8a");
    for (let i = 0; i < 5; i++) {
      const y = -94 + i * 46;
      // These are grooves across the two narrow shoulders, not air vents.
      rect(152, y, 67, 7, 0, vertical(y, 7, "#5a554fac", "#39352f", "#635d53", "#a5a39c", "#dbd9d0", "#f1efe77a"));
      rect(152, y, 67, 4, 0, horizontal(152, 67, "#251e189e", "#30241745", "#191a2200"));
    }
    rect(131, 23, 4.2, 113, 0, horizontal(131, 4.2, "#6a675d", "#777065", "#f6f1e5", "#efeddb00"));
    gamebit(179, 118);
    g.restore();
  }
  const inset = label(-132, -139, 264, 148, -142);
  // A lip above the rectangular power-switch interlock, below the paper.
  rect(-134, 20, 268, 17, 0.9, vertical(20, 17, "#dbd8cd", "#746f66", "#5d554b", "#7d766c", "#9e9a91", "#bebbb300"));
  rect(-41.5, 25, 83, 41, 1.7, "#e2e2d9");
  rect(-41.5, 24.4, 82, 40, 1.7, vertical(24, 40, "#343331", "#58554f", "#827f79", "#9c9a91", "#bcbdb7"));
  rect(-41.5, 24, 82, 40, 1.7, horizontal(-41.5, 82, "#2521198a", "#39332b08", "#13222200", "#fffff313"));
  paint("M-41 63V25H40", null, "#4c443e", 1.5);
  paint("M-40 65H41V26", null, "#fffced", 1.25);
  age(g, false);
  g.restore();
  return inset;
}

module.exports = { nes, snes };
