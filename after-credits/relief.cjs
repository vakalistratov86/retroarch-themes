// After Credits XMB. Deterministic material shading and small-scale relief.
const { createCanvas, Path2D } = require("@napi-rs/canvas");
// Adapted Monochrome paths, CC BY 4.0. See ATTRIBUTION.txt for provenance.
const silhouettes = require("./silhouettes.json");
const controls = require("./controls.cjs");
const systemIcons = require("./system-icons.cjs");
const menuActions = require("./menu-actions.cjs");
const PI = Math.PI,
  TAU = 2 * PI;
function random(seed) {
  let i = seed | 0;
  return () => ((i = (Math.imul(1664525, i) + 1013904223) | 0) >>> 0) / 4294967296;
}
function noise(seed) {
  const r = random(seed),
    v = Float32Array.from({ length: 65536 }, () => r() - 0.5);
  function f(x, y) {
    let i = Math.floor(x),
      j = Math.floor(y);
    x -= i;
    y -= j;
    let a = (j * 256 + i) & 65535;
    return (
      (1 - y) * ((1 - x) * v[a] + x * v[(a + 1) & 65535]) +
      y * ((1 - x) * v[(a + 256) & 65535] + x * v[(a + 257) & 65535])
    );
  }
  return f;
}
const circle = (x, y, r) => {
  const a = new Path2D();
  a.arc(x, y, r, 0, TAU);
  a.closePath();
  return a;
};
const rect = (x, y, w, h, r = 0) => {
  const a = new Path2D();
  a.roundRect(x, y, w, h, r);
  return a;
};
const pathOf = (s) => (typeof s === "string" ? new Path2D(s) : s);
const pol = (pts) => pathOf("M" + pts.map((a) => a.join(" ")).join("L") + "Z");
const n = noise(32963);
const cols = {
  gold: ["#fff0b5", "#dfa24f", "#824134", "#ffd789", "#b66a36", "#643434"],
  bronze: ["#ffe9a8", "#d49152", "#965039", "#e2a35a", "#824234", "#513044"],
  stone: ["#fff2cd", "#e5c595", "#ae907b", "#f4ddb3", "#bd9a7f", "#80615a"],
  jade: ["#a7d7b6", "#428b83", "#174c5c", "#5c9b8e", "#285967", "#1f2c46"],
  red: ["#ffd380", "#ff7038", "#c13924", "#ef5622", "#a63028", "#63233c"],
  dark: ["#635666", "#4a3945", "#2a2136", "#49374a", "#34273e", "#241c32"],
  iron: ["#c9d2cd", "#939799", "#636171", "#abb0ab", "#6c646e", "#46415a"],
  ivory: ["#fffad1", "#ffeaa4", "#f2be69", "#ffe9b0", "#f4bc68", "#ba7542"],
};
function render(id, S = 4) {
  // The transparent texture keeps the date visible without a dial over the last digits.
  if (id === "clock") return createCanvas(100 * S, 100 * S);
  if (id === "Libretro - Pad") id = "pad";
  let seed = [...id].reduce((i, c) => (Math.imul(i, 31) + c.charCodeAt(0)) | 0, 84);
  const rnd = random(seed),
    canvas = createCanvas(100 * S, 100 * S),
    g = canvas.getContext("2d");
  const ink = "#161328";
  g.scale(S, S);
  g.lineCap = "round";
  g.lineJoin = "round";
  function shift(x, y, fn) {
    g.save();
    g.translate(x, y);
    fn();
    g.restore();
  }
  function clip(p, fn) {
    g.save();
    g.clip(pathOf(p));
    fn();
    g.restore();
  }
  function fill(p, c) {
    g.fillStyle = c;
    g.fill(pathOf(p));
  }
  function line(p, c, w = 1) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke(pathOf(p));
  }
  function box(x, y, w, h, c, r = 0) {
    fill(rect(x, y, w, h, r), c);
  }
  function dot(x, y, r, c) {
    fill(circle(x, y, r), c);
  }
  function grad(x, y, a, b, ...colors) {
    let l = g.createLinearGradient(x, y, a, b);
    colors.forEach((v, i) => l.addColorStop(i / (colors.length - 1), v));
    return l;
  }
  function glow(x, y, r, c = "#ffb34277") {
    const l = g.createRadialGradient(x, y, 0, x, y, r);
    l.addColorStop(0, c);
    l.addColorStop(1, "#ffb55900");
    dot(x, y, r, l);
  }
  const W = 100 * S,
    mat = {
      chalk: "453141 897062 b89570 e6c69a fce5bb fff4d7 fffff5",
      red: "350f26 691938 a12b29 e14a2a fe6a37 ffb85c fff5ce",
      gold: "341829 813125 b15322 e69332 fbc958 ffe686 fffad5",
      brass: "311732 6d3133 a75c39 c98144 edaa5a ffd585 fff6c5",
      blue: "10172e 192a54 204574 3068a0 60aad7 99dff7 f0fbff",
      teal: "101d32 10394b 18606c 209796 56c7bb a3efd3 ffffd4",
      mint: "14304a 1b6557 38a87f 69d597 a4f1a4 e1ffbb ffffe2",
      dark: "0a0a1c 161628 1d2131 343648 595e68 8797a0 d9dfd9",
      steel: "141629 262945 40536b 657e97 97acbd d5ded7 fff7dc",
      green: "14252f 134638 256249 439064 80c375 c9e798 fffff0",
    };
  for (let k in mat)
    mat[k] = mat[k].split(" ").map((v) => [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)));
  const clamp = (t, b = 1) => Math.max(0, Math.min(b, t));
  // All geometry uses a 100-unit square. Measure the distance to the outline
  // for a curved bevel, then extrude the side wall towards the lower right.
  function block(q, k = "chalk", d = 6, b = 1.8, w = 0, mode = "nonzero", weather = 1) {
    let p = pathOf(q),
      mask = createCanvas(W, W),
      a = mask.getContext("2d");
    a.scale(S, S);
    a.fillStyle = "white";
    a.lineJoin = "round";
    a.lineCap = "round";
    if (w) {
      a.lineWidth = w;
      a.strokeStyle = "white";
      a.stroke(p);
    }
    a.fill(p, mode);
    let frame = a.getImageData(0, 0, W, W),
      src = frame.data,
      df = new Float32Array(W * W),
      f = 1.414214;
    let l = W,
      r = 0,
      t = W,
      u = 0;
    for (let i = 0; i < df.length; i++)
      if (src[4 * i + 3] > 64) {
        df[i] = 900;
        let x = i % W,
          y = (i - x) / W;
        if (l > x) l = x;
        if (r < x) r = x;
        if (t > y) t = y;
        if (u < y) u = y;
      }
    // Forward and reverse chamfer passes. Include a virtual outside pixel at each border.
    for (let j = t; j <= u; j++)
      for (let i = l + j * W, h = r + j * W; i <= h; i++)
        if (df[i])
          df[i] =
            !j || i % W === 0 || i % W === W - 1
              ? 1
              : Math.min(df[i - W] + 1, df[i - 1] + 1, df[i - W - 1] + f, df[i - W + 1] + f);
    for (let j = u; j >= t; j--)
      for (let i = r + j * W, h = l + j * W; i >= h; i--)
        if (df[i])
          df[i] =
            j === W - 1 || i % W === 0 || i % W === W - 1
              ? 1
              : Math.min(df[i], df[i + W] + 1, df[i + 1] + 1, df[i + W - 1] + f, df[i + W + 1] + f);
    let pa = mat[k],
      edge = mat.brass,
      side = createCanvas(W, W),
      sc = side.getContext("2d"),
      surface = sc.createImageData(W, W),
      sd = surface.data;
    let normstep = Math.max(2, Math.round(S * 0.82)),
      isMetal = ["brass", "gold", "steel", "blue", "teal", "dark"].includes(k),
      seed0 = rnd() * 88;
    function color(data, i, p, amount, v = 0) {
      let a = clamp(amount, 5.999),
        h = a | 0,
        s = a - h;
      data[4 * i] = p[h][0] * (1 - s) + p[h + 1][0] * s + v;
      data[4 * i + 1] = p[h][1] * (1 - s) + p[h + 1][1] * s + v;
      data[4 * i + 2] = p[h][2] * (1 - s) + p[h + 1][2] * s + v;
    }
    for (let j = t; j <= u; j++)
      for (let i = l + j * W, h = r + j * W; i <= h; i++) {
        let depth = df[i] / S;
        if (!depth) continue;
        let x = (i - j * W) / S,
          y = j / S;
        let A = n(x * 0.095, y * 0.097 + seed0),
          B = n(x * 0.34, y * 0.34 + seed0),
          C = n(x * 0.88, y * 0.81),
          D = rnd() - 0.5;
        let rough = A * 0.83 + B * 0.58 + C * 0.62 + D * 0.51,
          stain = A * 0.77 - B * 0.65 - C * 0.51 - D * 0.32;
        let nx = (df[i + normstep] || 0) - (df[i - normstep] || 0),
          ny = (df[i + W * normstep] || 0) - (df[i - W * normstep] || 0),
          inv = 1 / (Math.sqrt(nx * nx + ny * ny) || 1);
        nx *= inv;
        ny *= inv;
        let light = nx * 0.57 + ny * 0.82;
        let rel = clamp((depth + rough * 0.36 * weather) / b),
          bevel = Math.pow(1 - rel, 0.74);
        let pos = x * 0.53 + y * 0.88,
          sine = Math.sin(pos * 0.14 + seed0) * 0.36 + Math.sin(pos * 0.42) * 0.12;
        let face =
          (k === "chalk" ? 3.76 : 3.58) +
          (53 - pos) * 0.018 +
          sine * (isMetal ? 1 : 0.6) +
          rough * 1.03 * weather;
        let glint = Math.max(0, Math.sin(pos * 0.22 + 0.09)) ** 10;
        let lit =
          face +
          (2.6 * light - 1.6) * Math.sqrt(bevel) +
          glint * (isMetal ? 1.13 : 0.4) +
          Math.sin(rel * 3.14) * 1.24 * light;
        if (depth < 0.39) lit = light > 0.12 ? 5.95 : 2.33;
        let pat = stain + Math.max(0, 1.3 - depth) * 0.15;
        let hit = pat * weather > 0.42 && depth > 0.27;
        let pal = hit ? (k === "gold" || k === "brass" ? mat.teal : edge) : pa;
        color(
          src,
          i,
          pal,
          hit ? 2.5 - pat * 0.5 + rough + 1.6 * light * bevel : lit,
          weather * (C * 13 + D * 26),
        );
        let retro = clamp(
          1.67 -
            0.44 * nx +
            0.78 * ny +
            Math.sin(x * 0.45 - y * 0.57) * 0.22 +
            rough * 0.43 +
            Math.max(0, -nx - 0.66) * 1.87,
          4,
        );
        color(sd, i, pa, retro);
        sd[4 * i + 3] = src[4 * i + 3];
      }
    a.putImageData(frame, 0, 0);
    sc.putImageData(surface, 0, 0);
    let ex = d * 0.84,
      ey = d * 0.83;
    g.save();
    g.shadowBlur = S * (1.15 + 0.09 * d);
    g.shadowOffsetX = S * 0.8;
    g.shadowOffsetY = S * 1.26;
    g.shadowColor = "#08041aee";
    g.drawImage(side, ex, ey, 100, 100);
    g.restore();
    g.save();
    g.strokeStyle = "#151324";
    g.lineWidth = w + 1.25;
    g.lineJoin = "round";
    g.lineCap = "round";
    shift(ex, ey, () => g.stroke(p));
    g.stroke(p);
    for (let z = Math.ceil(d * S); z > 0; z -= 2) {
      let part = Math.min(1, z / (d * S));
      g.drawImage(side, ex * part, ey * part, 100, 100);
      if (d > 4.5 && Math.abs(z - d * S * 0.64) < 1) {
        shift(ex * part, ey * part, () => {
          line(p, "#1d0e25b5", 0.65);
          shift(0.5, 0.53, () => line(p, "#ffe7aa80", 0.37));
        });
      }
    }
    g.drawImage(mask, 0, 0, 100, 100);
    g.restore();
  }
  function wear(p, amt = 1) {
    clip(p, () => {
      for (let i = 0; i < 230 * amt; i++) {
        let x = rnd() * 100,
          y = rnd() * 100,
          l = rnd() * 2.9 + 0.3,
          w = rnd() * 0.55 + 0.08;
        let q = "M" + x + " " + y + "l" + l + " " + -l * (0.1 + rnd() * 0.5);
        shift(0.2, 0.37, () => line(q, "#fff6b877", w));
        line(q, "#2d173470", w);
      }
      for (let i = 0; i < 47 * amt; i++) {
        let x = rnd() * 98,
          y = rnd() * 98,
          k = 0.4 + rnd() * 1.7;
        fill(
          pol([
            [x, y],
            [x + k, y - 0.8 * k],
            [x + 2.2 * k, y + 0.1 * k],
            [x + 1.6 * k, y + 0.8 * k],
            [x + 0.8 * k, y + 1.5 * k],
          ]),
          rnd() < 0.6 ? "#38243856" : "#ffd59366",
        );
      }
      for (let i = 0; i < 16 * amt; i++) {
        let x = rnd() * 100,
          y = rnd() * 94,
          t = rnd() * TAU;
        let q = "M" + x + " " + y;
        for (let j = 0; j < 5; j++) {
          let a = t + rnd() * 1.95 - 1;
          x += Math.cos(a) * (1 + rnd() * 3.4);
          y += Math.sin(a) * (1 + rnd() * 3.4);
          q += "L" + x + " " + y;
          if (j == 2) q += "l" + (rnd() * 5 - 2.5) + " 3M" + x + " " + y;
        }
        shift(0.53, 0.43, () => line(q, "#ffdf9a8c", 0.48));
        line(q, "#302236b7", rnd() * 0.47 + 0.22);
      }
    });
  }
  function inset(p, glass = false) {
    shift(0.45, 1.05, () => line(p, "#ffdd8a", 2.2));
    line(p, ink, 2.1);
    fill(
      p,
      glass
        ? grad(32, 27, 42, 69, "#1b2435", "#18424f", "#266864", "#4c8b7b")
        : grad(30, 20, 50, 80, "#160f24", "#45303c", "#22192a"),
    );
    clip(p, () => {
      shift(1.05, 1.75, () => line(p, "#0e122caa", 1.8));
      if (glass) {
        for (let y = 10; y < 90; y += 1.36) box(7, y, 85, 0.28, "#0c182b60");
        fill("M10 19L50 17L15 69H10Z M53 16H57L14 76H10Z", "#f6ede01a");
      }
    });
  }
  function stud(x, y, r = 1.75, k = "gold") {
    dot(x + 0.45, y + 0.85, r + 0.65, "#311e30");
    dot(x, y, r + 0.38, "#2e2031");
    dot(x, y, r, grad(x, y - r, x + 0.5, y + r, ...cols[k].slice(0, 3)));
    line("M" + (x - r * 0.5) + " " + (y + r * 0.4) + "l" + r + " " + -r * 0.8, "#352535", r * 0.36);
  }
  function ball(x, y, r, k = "red") {
    const l = g.createRadialGradient(x - r * 0.28, y - r * 0.49, 0.01, x, y, r);
    [0, 0.28, 0.7, 1].forEach((a, i) => l.addColorStop(a, cols[k][[0, 1, 2, 5][i]]));
    dot(x + 0.5, y + 0.9, r + 0.9, "#231727");
    dot(x, y, r, l);
    dot(x - r * 0.32, y - r * 0.49, r * 0.18, "#fff5b4");
  }
  function light(p, x, y, r) {
    glow(x, y, r, "#ffac345c");
    g.save();
    g.shadowColor = "#ff882b";
    g.shadowBlur = S * 1.9;
    fill(p, "#fff1a7");
    g.restore();
    line(p, "#fffbd9", 0.48);
  }
  function leaf(x, y, l, a, kind = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.scale(l / 6, l / 6);
    let dark = ["#173738", "#39401d", "#702a27", "#133b35"][kind],
      mid = ["#557a37", "#88912e", "#d65626", "#397963"][kind],
      hi = ["#bbc84f", "#f4c65c", "#ffae3c", "#76c893"][kind];
    let p = "M0 0Q-3.6 .8 -1.7 3.75L-1.6 3.2L0 6.7Q3.9 1.8 0 0";
    shift(0.45, 0.55, () => fill(p, "#11101dc0"));
    line(p, dark, 0.5);
    fill(p, mid);
    fill("M0 .2Q-3.4 1 -1.65 3.6L-1.7 3L0 6.5Q-1.2 2.8 0 .2", hi);
    fill("M0 .2Q1.5 2 0 6.7Q3.3 2.6 0 .2", dark);
    g.restore();
  }
  function ivy(x, y, h, dir = 1) {
    let p = "M" + x + " " + y;
    let stems = [];
    for (let j = 0; j <= h; j += 1.7) {
      let a = x + dir * (Math.sin(j * 0.39) * 1.45 + Math.sin(j * 0.15) * 1.24);
      p += "L" + a + " " + (y + j);
      if (j > 2 && rnd() < 0.72)
        stems.push([
          a,
          y + j,
          Math.max(1.8, (1 - (j / h) * 0.6) * (4.1 + rnd() * 3.2)),
          (rnd() > 0.5 ? 1 : -1) * (0.5 + rnd() * 0.96),
          rnd() < 0.29 ? 1 : rnd() < 0.42 ? 3 : 0,
        ]);
    }
    shift(0.4, 0.7, () => line(p, "#181628bb", 1.25));
    line(p, "#81742d", 0.63);
    stems.forEach((a) => leaf(...a));
  }
  function moss(x, y, w, hang = 0, sl = 0) {
    if (hang) {
      ivy(x - w * 0.27, y + 0.7, hang, 1);
      ivy(x + w * 0.16, y, hang * 0.59, -1);
    }
    let m = 1.18;
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < w * 1.48; i++) {
        let a = rnd() - 0.5,
          dx = a * w,
          dy = (0.9 - Math.abs(a) * 1.26) * (1 + Math.sin(a * 15) * 1.3 + rnd() * 2.5);
        let cy = y + sl * dx + (2.2 - j) * m - dy * 0.74 * m,
          sz = (0.38 + rnd() * (j == 0 ? 1.74 : 1.16)) * m;
        dot(
          x + dx,
          cy,
          sz,
          [
            ["#202328", "#30272b"],
            ["#374527", "#2a3c2c"],
            ["#53722c", "#77812b"],
            ["#c8af39", "#98a735", "#dade5c"],
          ][j][Math.floor(rnd() * (j == 3 ? 3 : 2))],
        );
      }
    for (let i = 0; i < w * 0.3; i++) {
      let dx = (rnd() - 0.5) * w * 0.86;
      leaf(x + dx, y + sl * dx - 0.2, (2.3 + rnd() * 3.8) * m, 2 + rnd() * 2.4, rnd() < 0.56 ? 0 : 1);
    }
    if (w > 12) {
      leaf(x - w * 0.26, y - 1, 4.7, 2.51, 2);
      leaf(x - w * 0.26, y - 2, 3.8, 3.46, 2);
    }
  }
  const M = (x, y, w, h = 0, sl = 0) => moss(x, y, w * 1.1, h * 1.1, sl);
  function gear(x, y, rr, teeth = 8) {
    let pts = [];
    for (let i = 0; i < teeth; i++)
      for (let [f, r] of [
        [-0.5, 0.75],
        [-0.275, 0.78],
        [-0.194, 0.97],
        [-0.144, 1],
        [0.144, 1],
        [0.194, 0.97],
        [0.275, 0.78],
      ]) {
        let a = ((i + f) * TAU) / teeth;
        pts.push([x + rr * r * Math.sin(a), y - rr * r * Math.cos(a)]);
      }
    return pol(pts);
  }
  function arrow(x, y, l) {
    return pol([
      [x - l * 0.37, y - l * 0.59],
      [x + l * 0.62, y],
      [x - l * 0.37, y + l * 0.59],
    ]);
  }
  function shape(f, x, y, width, tilt = 0) {
    const p = pathOf(silhouettes[f]);
    let [l, t, r, b] = p.computeTightBounds(),
      m = width / (r - l),
      a = Math.cos(tilt) * m,
      v = Math.sin(tilt) * m;
    return p.transform({
      a,
      b: v,
      c: -v,
      d: a,
      e: x - (a * (l + r) - v * (t + b)) / 2,
      f: y - (v * (l + r) + a * (t + b)) / 2,
    });
  }
  function ring(x, y, r, h) {
    let q = circle(x, y, r);
    q.addPath(circle(x, y, h));
    return q;
  }
  function grass(x, y, z, lean = 0) {
    for (let j = 0; j < 20; j++) {
      let l = (0.27 + rnd() * 0.8) * z,
        u = (rnd() - 0.5) * z * 1.85 + lean,
        v = (rnd() - 0.5) * z * 0.85,
        mid = x + v + u * 0.36,
        tip = x + v + u;
      fill(
        "M" +
          (x + v - 1) +
          " " +
          y +
          "Q" +
          mid +
          " " +
          (y - l * 0.87) +
          " " +
          tip +
          " " +
          (y - l) +
          "Q" +
          mid +
          " " +
          (y - l * 0.74) +
          " " +
          (x + v + 0.6) +
          " " +
          (y + 0.5) +
          "Z",
        grad(
          x,
          y,
          x,
          y - l,
          ["#182d28", "#1e3425", "#393623"][j % 3],
          ["#75ad34", "#b1c84f", "#d4a541", "#71944a"][j % 4],
        ),
      );
    }
  }
  function vine(x, y, w, h, ang = 0, tuft = 5) {
    M(x, y, w, h, ang);
    grass(x + w * 0.14, y - 1.42, tuft, 1);
  }
  function hardware() {
    const p = shape("menu_quickmenu", 46, 45.6, 81, -0.042);
    block(p, "teal", 8.9, 2, 1.9);
    block(p, "chalk", 1.8, 1.73);
    wear(p, 0.69);
    vine(21.3, 52.4, 11, 8, -0.05, 4.1);
    vine(62.5, 34.8, 11, 5, 0.05, 4.1);
    M(72, 54, 9, 5);
  }
  function cog() {
    let p = shape("subsetting", 45.8, 45.3, 76.8, -0.138);
    block(p, "gold", 9.4, 2.4, 0, "evenodd");
    g.save();
    g.clip(p, "evenodd");
    wear(rect(0, 0, 100, 100), 1.2);
    g.restore();
    block(ring(45.8, 45.3, 20, 13.4), "steel", 2.4, 1.75, 0, "evenodd");
    line(circle(45.8, 45.3, 14.4), "#f5cb91", 0.59);
    for (let j = 0; j < 4; j++) {
      let a = (j * PI) / 2 - 0.138;
      stud(45.8 + 25.7 * Math.cos(a), 45.3 + 25.7 * Math.sin(a), 1.76, "iron");
    }
    vine(25, 21, 17, 17, -0.55, 5.1);
    vine(71, 73, 14, 10, -0.62, 4.3);
  }
  function cinema() {
    g.save();
    g.translate(46, 45);
    g.rotate(-0.07);
    g.translate(-46, -45);
    let p = rect(7, 18, 78, 53, 4);
    for (let i = 0; i < 5; i++) for (let x of [10.5, 74.5]) p.addPath(rect(x, 22 + i * 9.7, 7, 6, 1));
    block(p, "steel", 7.72, 1.45, 0, "evenodd");
    block(rect(21, 19.5, 50, 50, 1), "teal", 1.3, 1.5);
    inset(rect(24, 22.5, 44, 43.5, 1.7), true);
    let tri = arrow(44, 43.6, 22);
    block(tri, "gold", 3.3, 1.35);
    line(tri, "#ffeeb1", 0.57);
    wear(tri, 0.59);
    for (let i = 0; i < 3; i++) line("M10 " + (27 + i * 10) + "h7", "#ffdfab", 0.55);
    vine(19, 19, 18, 24, 0, 5.3);
    vine(71, 71, 13, 9, 0.03, 4.8);
    g.restore();
  }
  function cross() {
    let p =
      "M38 10H54Q57 10 57 13V35H80Q83 35 83 38V54Q83 57 80 57H57V79Q57 82 54 82H38Q35 82 35 79V57H12Q9 57 9 54V38Q9 35 12 35H35V13Q35 10 38 10Z";
    block(p, "brass", 8, 1.3, 2);
    block(p, "red", 2, 2.53);
    wear(p, 1.11);
    vine(27, 37, 14, 12, 0, 6);
    vine(76, 36, 13, 9, -0.08, 4.9);
    M(47, 81, 12, 3);
  }
  function monitor(ui) {
    // Thick curved bezel, a recessed CRT and a separate foot.
    block(rect(38, 64, 16, 16, 1.5), "steel", 5, 1.6);
    block(rect(25, 76, 44, 6, 2.5), "chalk", 4, 1.43);
    let p = rect(6.6, 14, 78, 54, 6);
    block(p, ui ? "chalk" : "steel", 9.6, 3);
    wear(p, 1.2);
    inset(rect(12, 19, 67, 40, 4.2));
    let tube = rect(14, 20.7, 63.4, 36.8, 4);
    fill(tube, grad(25, 16, 36, 63, "#071a35", "#124076", "#13618e", "#3076a1"));
    clip(tube, () => {
      let lg = g.createRadialGradient(42, 40, 2, 44, 40, 34);
      lg.addColorStop(0, "#1da5d5");
      lg.addColorStop(1, "#0c294d");
      fill(tube, lg);
      if (ui) {
        fill("M15 21H76V30H15Z", "#70d4ee");
        fill("M15 30H30V57H15Z", "#1b7698");
        line("M15 30H78M30 30V57", "#052745", 2);
        line("M15 29H78M29 30V57", "#dbf3dd", 1);
        for (let j = 0; j < 3; j++) box(18, 34 + j * 6, 7, 2.85, j === 0 ? "#ffd27a" : "#aff7ea", 0.4);
        for (let j = 0; j < 3; j++) dot(20 + j * 4.65, 25.6, 1.45, ["#e35735", "#ffd076", "#469f54"][j]);
      } else {
        glow(45, 40, 16, "#3bc9c999");
        block(arrow(44, 39, 19.9), "chalk", 1.8, 1.22);
      }
      for (let j = 0; j < 25; j++) box(12, 21 + j * 1.51, 67, 0.4, "#0a1a3782");
      fill("M9 10H47L15 66H9Z M52 10H58L24 66H18Z", "#e7f8ff2c");
      line("M17 53V26Q17 23 23 23H74", "#defcff82", 0.92);
    });
    for (let j = 0; j < 6; j++) box(19 + j * 3.54, 61.28, 1.77, 3.56, "#392b39", 0.8);
    ball(73, 62.94, 1.5, "red");
    box(56, 62, 9, 2, "#483642", 1);
    if (ui) {
      vine(20, 15, 20, 19, -0.09, 6);
      vine(76, 68, 16, 10, -0.11, 4.8);
      M(36, 78, 9, 0);
    } else {
      vine(72, 15, 19, 17, 0.04, 5);
      M(17, 68, 14, 11, 0.05);
    }
  }
  function controller() {
    let q = "M8 65L13 34Q18 20 33 21L60 21Q77 19 81 35L87 66Q88 80 76 77L59 60H35L19 77Q5 81 8 65Z";
    block(rect(15, 18, 18, 9, 3), "dark", 3, 1);
    block(rect(59, 18, 18, 9, 3), "dark", 3, 1);
    block(q, "chalk", 8.4, 3.36);
    wear(q, 0.83);
    inset(circle(28.3, 40, 13.55));
    block("M24 29H32V36H39V44H32V51H24V44H17V36H24Z", "dark", 2.2, 1.02);
    inset(circle(64.6, 40, 13.42));
    for (let j = 0; j < 4; j++) {
      const u = (j * PI) / 2,
        x = 64 + Math.sin(u) * 7.35,
        y = 39.48 - Math.cos(u) * 7.35;
      block(circle(x, y, 4.37), ["gold", "red", "green", "blue"][j], 1.53, 1.72, 0, "nonzero", 0.36);
    }
    for (let j = 0; j < 2; j++) box(41 + j * 6.2, 47.5, 4.68, 2.4, ink, 1.03);
    vine(23, 23, 16, 11, -0.23, 4.4);
    M(70, 23, 11, 0, 0.24);
    M(80, 74, 9, 4, 0.1);
  }
  function sound() {
    let p = "M8 34H20L44 14H51V76H44L20 56H8Z";
    block(p, "gold", 7.9, 2.4);
    wear(p, 0.95);
    block(rect(7, 33, 16, 24, 2.3), "steel", 3, 1.52);
    line("M27 29L27 61", "#6b342f", 1.64);
    for (let j = 0; j < 3; j++) line("M" + (11 + j * 3.7) + " 39v12", "#201727", 1.1);
    for (let i = 0; i < 2; i++) {
      let p = i ? "M72 21Q97 45 72 69L66 63Q85 45 66 27Z" : "M61 32Q76 45 61 58L55 52Q64 45 55 38Z";
      block(p, "teal", 4, 1.28);
    }
    vine(35, 23, 16, 9, -0.76, 4);
    M(16, 57, 11, 7);
  }
  function stopwatch() {
    block(rect(39, 7, 13, 11, 1), "steel", 3, 1.44);
    block(rect(35, 6.6, 21, 6, 1.7), "red", 1.8, 1.3);
    block("M66 23L72 16L80 24L73 30Z", "steel", 2.45, 1.1);
    let q = circle(46, 50, 34.4);
    block(q, "gold", 7.6, 2.11);
    wear(q);
    block(circle(46, 50, 29.3), "steel", 1.47, 1.19);
    inset(circle(46, 50, 26.8));
    fill(circle(46, 50, 25.9), grad(35, 22, 57, 80, "#111f3d", "#134b70", "#0e244c"));
    for (let j = 0; j < 12; j++) {
      g.save();
      g.translate(46, 50);
      g.rotate((j * PI) / 6);
      box(-0.95, -24.4, 1.9, j % 3 ? 3.7 : 5.7, "#ffecb8", 0.4);
      g.restore();
    }
    line("M46 35V50L34 56", ink, 5.5);
    line("M46 35V50L34 56", "#fff4cc", 3.65);
    line("M42 54L61 34", "#ff5e3b", 2.4);
    ball(46, 50, 3.45);
    clip(circle(46, 50, 26.25), () => fill("M29 17H52L16 76H5Z M55 18H59L20 75H16Z", "#a5dcee24"));
    vine(69, 26, 14, 16, 0.72, 4.11);
    M(26, 78, 13, 6, 0.68);
  }
  function skip() {
    for (let j of [1, 0]) {
      let p = arrow(29 + 30 * j, 45, 46);
      block(p, j ? "teal" : "chalk", 7, 2.24);
      wear(p, 0.85);
    }
    vine(21, 24, 16, 18, 0.54, 5.1);
    M(68, 59, 11, 7, -0.53);
  }
  function drivers() {
    for (let x of [30, 55]) block(rect(x, 10, 9, 26, 2), "steel", 4, 1.42);
    block(rect(41, 58, 12, 26, 2), "dark", 3, 1.79);
    let p = "M16 30H77L74 52Q72 66 56 67V73H37V67Q20 65 19 52Z";
    block(p, "chalk", 7.56, 2.23);
    wear(p, 0.89);
    block(rect(13, 28, 67, 10, 2), "red", 3.44, 1.35);
    for (let j = 0; j < 3; j++) box(33, 43 + j * 5.58, 27, 2.34, "#5e412f", 0.78);
    vine(22, 29, 17, 15, 0, 4.75);
    M(66, 64, 14, 6, -0.54);
  }
  function list() {
    for (let j = 0; j < 3; j++) {
      let y = 21 + j * 24;
      block(circle(16, y + 2, 6.7), ["red", "gold", "teal"][j], 5, 2.1);
      let p = rect(30, y - 3, 52, 11, 1.8);
      block(p, "chalk", 6, 1.97);
      wear(p, 0.9);
    }
    vine(41, 19, 17, 16, 0, 4.33);
    M(75, 43, 15, 10);
  }
  function cpu() {
    for (let j = 0; j < 4; j++) {
      for (let x = -19; x <= 20; x += 9.5) {
        let r = rect(x - 2.64, -40, 5.28, 14, 0.9),
          a = (j * PI) / 2;
        block(
          r.transform({ a: Math.cos(a), b: Math.sin(a), c: -Math.sin(a), d: Math.cos(a), e: 48.2, f: 47.5 }),
          "gold",
          2.55,
          0.93,
        );
      }
    }
    let p = rect(16, 16, 60, 60, 4);
    block(p, "green", 7.7, 2.32);
    wear(p, 0.88);
    for (let j = 0; j < 4; j++) {
      g.save();
      g.translate(46, 46);
      g.rotate((j * PI) / 2);
      for (let i = -1; i <= 1; i++) {
        line("M" + i * 9.5 + " -29v11", "#d4ab66", 1.1);
        dot(i * 9.5, -26, 1.2, "#ede290");
      }
      g.restore();
    }
    block(rect(24.4, 24.4, 42, 42, 2.75), "dark", 4, 1.78);
    block(rect(26.5, 26.5, 37, 37, 2.75), "steel", 2.1, 2.24);
    let q = shape("menu_quickmenu", 45, 45.1, 28, 0);
    shift(0.1, 0.77, () => line(q, "#dbf2ed", 0.71));
    fill(q, "#172a39");
    for (let x of [20.4, 71.5]) for (let y of [20.4, 71.5]) stud(x, y, 1.4);
    vine(24, 16, 18, 18, -0.13, 4.23);
    vine(67, 75, 15, 8, -0.15, 4.6);
  }
  function file() {
    let p = "M20 10H54L73 28V81H20Z";
    block(p, "chalk", 7, 1.81);
    wear(p, 0.83);
    block("M53 10L73 30H53Z", "steel", 2.33, 1.1);
    block(arrow(44, 49, 22), "teal", 2.74, 1.83);
    box(30, 68, 31, 2.5, "#78656b", 1.3);
    vine(28, 11, 16, 23, 0, 4.5);
    M(65, 80, 13, 5);
  }
  function update() {
    block(circle(45.8, 46, 34), "blue", 7.82, 2.64);
    block(ring(45.8, 46, 34.7, 30.9), "steel", 2.52, 1.08, 0, "evenodd");
    let lo = "M15 46H77M19 31H72M19 61H72M46 15C24 28 24 64 46 77C68 64 68 28 46 15Z";
    shift(1, 1, () => line(lo, "#192341", 4));
    line(lo, "#ffda89", 3.3);
    vine(24, 23, 13, 13, -0.7, 4.21);
    M(69, 70, 12, 4, -0.78);
  }
  function info() {
    block(circle(46, 46, 34), "blue", 8.4, 2.8);
    block(ring(46, 46, 34, 29.7), "chalk", 1.48, 1.42, 0, "evenodd");
    block(circle(45, 28, 5.36), "chalk", 2.51, 1.21);
    block("M36 37H50V58H57V65H34V58H40V44H36Z", "chalk", 3, 1.22);
    vine(23, 22, 15, 17, -0.74, 4.25);
    M(67, 73, 11, 5, -0.75);
  }
  function sliders() {
    for (let j = 0; j < 3; j++) {
      let x = [29, 62, 41][j],
        y = 21 + 24 * j;
      block(rect(12, y - 3.5, 68, 7, 2), "steel", 4.2, 1.48);
      block(circle(x, y, 10.6), "chalk", 3.72, 1.52);
      block(circle(x, y, 7.21), ["gold", "red", "teal"][j], 1.3, 2.21);
    }
    vine(72, 18, 15, 11);
    M(20, 66, 11);
  }

  const draw = {
    retroarch: hardware,
    settings: cog,
    movies: cinema,
    add: cross,
    menu_ui: () => monitor(true),
    menu_video: () => monitor(false),
    pad: controller,
    menu_audio: sound,
    menu_latency: stopwatch,
    menu_frameskip: skip,
    menu_drivers: drivers,
    menu_playlist: list,
    core: cpu,
    file,
    menu_updater: update,
    menu_info: info,
    setting: sliders,
  };
  if (Object.hasOwn(draw, id)) draw[id]();
  else {
    const kit = {
      g,
      S,
      rnd,
      ink,
      circle,
      rect,
      pathOf,
      pol,
      shift,
      clip,
      fill,
      line,
      box,
      dot,
      grad,
      glow,
      block,
      wear,
      inset,
      stud,
      ball,
      light,
      leaf,
      ivy,
      moss,
      M,
      gear,
      arrow,
      ring,
      grass,
      vine,
      cog,
      cpu,
      controller,
      cinema,
      monitor,
      hardware,
      info,
      sliders,
      file,
      update,
      stopwatch,
      cross,
      skip,
      list,
    };
    if (!controls(id, kit) && !systemIcons(id, kit) && !menuActions(id, kit))
      throw new Error("Missing XMB icon: " + id);
  }
  return canvas;
}
function icon(g, id) {
  const c = render(id);
  g.save();
  g.imageSmoothingQuality = "high";
  g.drawImage(c, -36, -36, 72, 72);
  g.restore();
}
module.exports = { icon, render };
