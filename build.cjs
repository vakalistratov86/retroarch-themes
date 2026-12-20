const { createCanvas, Path2D, GlobalFonts } = require("@napi-rs/canvas"),
  fs = require("fs"),
  path = require("path");
const city = require(".//scene.cjs");
const rows = [
  ["night-air", "Ночной эфир", "Pixelify Sans", 600, "Объёмные пиксельные спрайты", "#ffdb63", "#f8efff"],
  ["sakura", "Сакура", "Prata", 400, "Тушь и киноварные печати", "#a6322a", "#352632"],
  ["neon-sunset", "Неоновый закат", "Russo One", 400, "Двухцветные неоновые трубки", "#6bfdff", "#fff3ff"],
  ["silent-peaks", "Тихие вершины", "Nunito", 800, "Эмалевые походные значки", "#ffcb6b", "#f4f4d7"],
  ["moon-base", "Лунная база", "IBM Plex Mono", 500, "Приборные пиктограммы", "#ff8144", "#e6f4ff"],
];
let playing = false,
  g,
  seed = 98;
const pi = Math.PI,
  tau = 2 * pi,
  R = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  pick = (a) => a[Math.floor(R() * a.length)];
function paint(p, c, s, w) {
  if (c) {
    g.fillStyle = c;
    g.fill(p);
  }
  if (s) {
    g.lineWidth = w;
    g.strokeStyle = s;
    g.stroke(p);
  }
}
function line(d, s, w = 1) {
  paint(new Path2D(d), null, s, w);
}
function draw(d, c, s, w) {
  paint(new Path2D(d), c, s, w);
}
function r(x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function oval(x, y, a, b, c, s, w) {
  let p = new Path2D();
  p.ellipse(x, y, a, b, 0, 0, tau);
  paint(p, c, s, w);
}
function o(x, y, a, c, s, w) {
  oval(x, y, a, a, c, s, w);
}
function grad(x, y, u, v, ...cols) {
  let a = g.createLinearGradient(x, y, u, v);
  cols.forEach((c, i) => a.addColorStop(i / (cols.length - 1), c));
  return a;
}
function sky(...a) {
  r(0, 0, 1280, 720, grad(0, 0, 0, 720, ...a));
}
function halo(x, y, radius, c) {
  let a = g.createRadialGradient(x, y, 0, x, y, radius);
  a.addColorStop(0, c);
  a.addColorStop(1, c.slice(0, 7) + "00");
  o(x, y, radius, a);
}
function loc(x, y, k, fn, angle = 0) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.rotate(angle);
  fn();
  g.restore();
}
function stars(n, w = 1280, h = 450) {
  for (let j = 0; j < n; j++) {
    let x = R() * w,
      y = R() * h,
      a = 0.3 + R() ** 6 * 1.55;
    o(x, y, a, pick(["#ffffff9a", "#ffffffcc", "#9be9ff99", "#ffd2c9b0"]));
    if (j % 35 === 1) {
      halo(x, y, 13, "#b0c1ff7f");
      r(x - 0.5, y - 5, 1, 10, "#ffffffaa");
      r(x - 4, y - 0.5, 8, 1, "#ffffffaa");
    }
  }
}
function grain(n) {
  const k = g.canvas.width,
    h = g.canvas.height,
    I = g.getImageData(0, 0, k, h),
    D = I.data;
  for (let i = 0; i < D.length; i += 4) {
    let v = (R() + R() - 1) * n;
    D[i] += v;
    D[i + 1] += v;
    D[i + 2] += v;
  }
  g.putImageData(I, 0, 0);
}
function night() {
  loc(0, 0, 2, () => city(g, 0, "wall"));
  let x = 942,
    y = 238;
  halo(x, y, 218, "#ffb8d756");
  for (let i = -38; i <= 38; i++) {
    let b = Math.round(Math.sqrt(38.45 ** 2 - i * i));
    r(x - b * 3, y + 3 * i, 6 * b, 3.55, i < 0 ? "#fff5ce" : i < 22 ? "#ffe9b7" : "#ffc99e");
  }
  for (let a = 0; a < 27; a++) {
    let X = x + Math.round(R() * 44 - 22) * 3,
      Y = y + Math.round(R() * 46 - 23) * 3,
      v = 3 * Math.floor(2 + R() * 5);
    r(X, Y, v, 6, "#ffd7af");
    r(X - 3, Y + 3, v + 6, 3, "#ffd7af");
  }
  for (let i = 0; i < 20; i++) {
    let x = 730 + R() * 430,
      y = 258 + R() * 110;
    r(
      2 * Math.round(x / 2),
      2 * Math.round(y / 2),
      2 * Math.round(12 + R() * 64),
      4,
      pick(["#fc97ad99", "#fcadac99", "#ffe5bd99", "#684299aa"]),
    );
  }
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 39; j++)
      r(
        690 + i * 400 + j * 3,
        229 - i * 82 - Math.floor(j / 2) * 3,
        3,
        3,
        "rgba(169,203,255," + (1 - j / 39) + ")",
      );
  }
  for (let [x, y] of [
    [692, 225],
    [1093, 142],
    [1194, 233],
    [772, 288],
    [819, 147],
  ]) {
    r(x - 8, y, 19, 3, "#fff6b8");
    r(x, y - 8, 3, 19, "#fff6b8");
  }

  const kitty = [
    ".a.......a.........",
    ".ba.....ab.........",
    ".bbaaaaabb.........",
    ".bbbbbbbbb.........",
    "abbbbbbbbba........",
    "abyybbbbyyb........",
    ".bbbbbbbbb.........",
    "..rrrrrrr..........",
    "..bbbybbb..........",
    "..bbbbbbba.........",
    "..bbbbbbbba........",
    "..bbbbbbbbba.......",
    ".abbbbbbbbbba....aa.",
    ".bbbbbbbbbbbba...ab.",
    ".bbbbbbbbbbbbba..ab.",
    ".bbbbbbbbbbbbbb..bb.",
    "bbbbbbbbbbbbbbbbbbb.",
    "bbbbbbbbbbbbbbbbbb..",
    "bbbbbbbbbbbbbbbb....",
  ];
  kitty.forEach((s, j) =>
    [...s].forEach((a, i) => {
      if (a !== ".")
        r(1167 + i * 5, 568 + j * 5, 5, 5.5, { a: "#614779", b: "#080922", y: "#ffdb63", r: "#f76383" }[a]);
    }),
  );
  for (let i = 0; i < 72; i++) {
    let x = 710 + Math.floor(R() * 560);
    r(x, 669 + Math.floor(R() * 10), 2 + Math.floor(R() * 8), 2, pick(["#33265a", "#382c51", "#533a68"]));
  }
}
function sakura() {
  sky("#f4e3cd", "#fff1db", "#fae0cb", "#f5c2b5");
  o(953, 287, 154, grad(0, 126, 0, 414, "#d63732", "#ee6151", "#f39971"));
  for (let i = 0; i < 60; i++) {
    let y = 223 + R() * 240,
      x = 592 + R() * 600;
    oval(x, y, 12 + R() * 130, R() * 3, "#fff0d964");
  }
  draw("M390 552 Q733 442 923 280 L937 283 L961 278 Q1093 385 1310 436 V600Z", "#81727a");
  draw(
    "M651 441 Q820 372 923 280 L937 283 L961 278 Q1034 335 1111 367 L1033 337 L1056 358 L990 324 L998 343 L964 317 L973 330 L939 308 L888 366 L902 335 L831 379 L860 347Z",
    "#fff2dd",
  );
  for (let j = 0; j < 68; j++) {
    let x = 916 + R() * 56,
      u = x + (x - 946) * R() * 6;
    line("M" + x + " " + (299 + R() * 17) + " L" + u + " " + (353 + R() * 93), "#fce5d251", R() * 3);
  }
  function hill(y, a, f, c) {
    let p = "M0 720";
    for (let x = 0; x < 1290; x += 3)
      p += " L" + x + " " + (y + Math.sin(x / 87 + f) * a + Math.cos(x / 37 + f) * a * 0.3 + R() * 5);
    draw(p + "V720Z", c);
  }
  hill(477, 38, 7, "#ad777b");
  hill(492, 42, 2, "#815165");
  r(0, 455, 1280, 108, grad(0, 455, 0, 563, "#ffe5cf00", "#ffe5cf", "#ffe5cf"));
  hill(555, 38, 4, "#593e53");
  r(0, 552, 1280, 168, grad(0, 552, 0, 720, "#f8d7c0", "#f3ab9d"));
  for (let i = 0; i < 310; i++)
    oval(400 + R() * 890, 555 + R() * 170, 1 + R() * 55, 0.3 + R() * 1.8, pick(["#fff9de82", "#bd77744c"]));
  const ink = "#392332";
  draw("M780 720 Q866 654 927 659 Q960 622 1016 631 L1078 567 L1178 553 L1280 487 V720Z", ink);
  for (let i = 0; i < 350; i++) {
    let x = 860 + R() * 441;
    o(
      x,
      657 - (x - 880) * 0.37 + Math.sin(x / 18) * 9 + R() * 30,
      3 + R() * 14,
      pick([ink, "#4e2d3e", "#642d41"]),
    );
  }
  loc(...(playing ? [1213, 575, 0.62] : [1094, 598, 1]), () => {
    r(-62, -170, 124, 171, ink);
    r(-3, -348, 6, 150, ink);
    for (let i = 0; i < 8; i++) oval(0, -321 + 7 * i, 4 + i, 3, ink);
    for (let j = 0; j < 4; j++)
      loc(0, -54 * j, 1 - j * 0.1, () => {
        r(-73, -61, 146, 69, ink);
        for (let l = -3; l <= 3; l++) {
          r(l * 20 - 6, -46, 12, 30, "#ce5141");
          r(l * 20 - 6, -41, 12, 11, "#ffd694");
        }
        r(-87, -16, 174, 4, "#b44536");
        r(-80, -10, 160, 6, ink);
        draw("M-127 -80 Q-80 -65 0 -125 Q75 -65 127 -80 Q110 -56 75 -54 H-75 Q-110 -56 -127 -80", ink);
        line("M-122 -78 Q-68 -62 0 -122 Q72 -62 122 -78", "#92343a", 3);
      });
  });
  r(0, 0, 815, 720, grad(0, 0, 815, 0, "#fff2dc", "#fff1defa", "#ffefdfef", "#ffeedbba", "#ffeedb00"));
  function bloom(x, y, k) {
    loc(
      x,
      y,
      k,
      () => {
        let col = pick(["#f69598", "#f9b9af", "#e06472", "#ffded0", "#cf4351"]);
        for (let j = 0; j < 5; j++) {
          g.rotate(tau / 5);
          draw("M0 0 Q-13 -6 -6 -14 L-2 -13 L0 -17 Q10 -9 0 0", col);
        }
        o(0, 0, 3, "#962d40");
        o(0, 0, 1.3, "#ffe7ba");
      },
      R() * 6,
    );
  }
  function branch(x, y, angle, l, w, n) {
    const xx = x + Math.cos(angle) * l,
      yy = y + Math.sin(angle) * l;
    line("M" + x + " " + y + " L" + xx + " " + yy, ink, w);
    if (n < 3) for (let k = 0; k < 8; k++) bloom(xx + R() * 61 - 30, yy + R() * 36 - 18, 0.33 + R() * 0.65);
    if (n > 0) {
      branch(xx, yy, angle + R() * 0.72 - 0.5, l * 0.82, w * 0.68, n - 1);
      branch(xx, yy, angle + R() * 1.4 - 0.54, l * 0.66, w * 0.51, n - 1);
    }
  }
  draw("M1304 141L1192 103L1083 65L974 70L868 46L975 59L1084 54L1200 87L1308 115Z", ink);
  branch(1005, 65, 3.2, 66, 9, 4);
  branch(1005, 65, 2.6, 50, 5, 3);
  branch(1320, 116, 2.53, 79, 12, 4);
  branch(1395, 695, 3.34, 90, 23, 4);
  branch(-127, 784, -0.62, 82, 17, 4);
  for (let j = 0; j < 76; j++) {
    let x = 644 + R() * 684,
      y = 80 + R() * 650;
    loc(
      x,
      y,
      0.3 + R(),
      () => draw("M0 0Q-10 -5 1 -18L3 -15 L6 -16 Q11 -8 0 0", pick(["#e44755ae", "#ee9594", "#ffc0b0"])),
      R() * tau,
    );
  }
  for (let i = 0; i < 3500; i++) {
    let x = R() * 1280,
      y = R() * 720;
    line("M" + x + " " + y + "l" + (R() * 10 - 5) + " " + R() * 5, "#86603b16", 0.7);
  }
  grain(10);
}
function neon() {
  sky("#090728", "#340c58", "#c72589", "#ff946e", "#280544");
  stars(338);
  halo(951, 322, 435, "#ff497bbc");
  let gg = grad(0, 122, 0, 500, "#fff895", "#ffb54d", "#ff477e", "#e110cd");
  g.save();
  g.beginPath();
  g.arc(950, 323, 192, 0, tau);
  g.clip();
  r(726, 122, 433, 165, gg);
  for (let j = 0; j < 13; j++) r(717, 290 + j * 19, 460, 17 - j * 1.45, gg);
  g.restore();
  for (let side of [-1, 1]) {
    let prev = [949, 488];
    for (let j = 0; j < 25; j++) {
      let x = 950 + side * (j + 1) * 29,
        y = 488 - (j + 1) * (R() * 7 + 7);
      draw(
        "M" + prev.join(" ") + "L" + x + " " + y + " L" + (x + side * 40) + " 498 H" + prev[0] + "Z",
        "#321052",
        "#ce32c0",
        1.4,
      );
      prev = [x, y];
    }
  }
  for (let x = 510; x < 1290;) {
    let w = 8 + R() * 28,
      h = 13 + R() * 96 * Math.abs((x - 960) / 320);
    r(x, 494 - h, w, h, "#120d38");
    r(x, 494 - h, w, 1, "#ff63d4");
    for (let j = 0; j < h - 9; j += 7) if (R() > 0.52) r(x + 3, 496 - h + j, w * 0.52, 2, "#9020af");
    x += w + 1;
  }
  r(0, 494, 1280, 226, grad(0, 494, 0, 720, "#691385", "#15104c", "#130e32"));
  r(0, 492, 1280, 4, "#ffcbf0");
  for (let i = -21; i <= 23; i++) line("M946 461L" + (947 + i * 180) + " 720", "#fd36e0", 1.5);
  for (let j = 0; j < 12; j++) r(0, 497 + 1.85 * j * j, 1280, 1.3 + j * 0.11, "#fc46df");
  function palm(x, y, k, t) {
    loc(
      x,
      y,
      k,
      () => {
        const c = "#120832";
        draw("M-16 0 Q14 -120 0 -256 Q31 -125 12 0", c);
        for (let j = 0; j < 11; j++) {
          loc(
            3,
            -251,
            0.65 + R() * 0.58,
            () => {
              draw("M0 0 Q81 -110 157 -14 Q103 -63 0 0", c);
              for (let i = 1; i <= 16; i++) {
                let x = i * 9,
                  y = -Math.sin((i / 17) * pi) * 47;
                draw("M" + x + " " + (y - 5) + "q7 13 3 " + (20 + R() * 23) + "l-12 -35Z", c);
              }
            },
            (j * tau) / 11,
          );
        }
      },
      t,
    );
  }
  palm(1210, 540, 1.07, -0.12);
  palm(1280, 531, 0.79, -0.08);
  palm(...(playing ? [750, 515, 0.46, 0.12] : [665, 505, 0.55, 0.12]));
  r(0, 0, 819, 720, grad(0, 0, 819, 0, "#080726ff", "#100731fd", "#120733ed", "#140730a5", "#13052b00"));
  halo(playing ? 995 : 958, playing ? 621 : 571, playing ? 153 : 230, "#00cbff7a");
  oval(...(playing ? [995, 654, 165, 13] : [947, 608, 261, 23]), "#0e0933");
  loc(...(playing ? [994, 615, 0.6] : [944, 540, 1]), () => {
    let a = "#10092d",
      b = "#ff5bdc",
      c = "#60f9ff";
    for (let x of [-203, 152]) {
      r(x, -14, 51, 78, a);
      r(x + 5, 7, 41, 58, "#060626");
    }
    draw(
      "M-216 8 L-204 -39 L-155 -61 L-104 -105 Q0 -117 104 -105 L155 -61 L204 -39 L216 8 L203 47 L-203 47Z",
      grad(0, -100, 0, 50, "#661071", "#e420aa", "#240b41", "#10072e"),
      b,
      3,
    );
    draw(
      "M-140 -62 L-98 -100 Q0 -111 98 -100L140 -62Z",
      grad(0, -105, 0, -59, "#19b7e5", "#25175d", "#160b41"),
      b,
      2,
    );
    for (let j = 0; j < 8; j++) {
      let w = 130 + j * 7;
      r(-w, -55 + j * 4, 2 * w, 1.9, "#300838");
    }
    draw("M-213 -25 L213 -25 L210 24 L-210 24Z", a, b, 2);
    for (let j of [-1, 1]) {
      g.save();
      g.scale(j, 1);
      draw("M132 -74L203 -82L211 -74L154 -59Z", a, b, 2);
      g.shadowColor = "#ff2448";
      g.shadowBlur = 22;
      for (let i = 0; i < 5; i++) {
        r(72 + i * 25, -14, 22, 24, "#fe2351");
        r(72 + i * 25, -12, 22, 7, "#ffdf95");
      }
      g.shadowBlur = 0;
      line("M24 38L190 38L206 26", c, 4);
      r(150, 47, 28, 8, "#875da3");
      g.restore();
    }
    r(-35, -13, 70, 23, "#422654");
    r(-31, -10, 62, 17, "#ffe0c5");
    r(-25, -4, 50, 5, "#2c2141");
    line("M-201 47L201 47", c, 2);
  });
  grain(6);
}
function peaks() {
  sky("#044b58", "#38a297", "#f4be69", "#f9d881");
  o(954, 297, 144, "#ffdc83");
  for (let j = 0; j < 34; j++) {
    let x = R() * 1300,
      y = 120 + R() * 246;
    oval(x, y, 26 + R() * 95, 2 + R() * 6, "#ffe3928a");
  }
  for (let j = 0; j < 5; j++)
    loc(713 + j * 26, 186 - Math.sin(j * 0.73) * 23, 0.7 + R() * 0.41, () =>
      line("M-10 -4Q-4 -5 0 1 Q4 -8 12 -9", "#124d50", 2),
    );
  draw("M420 446L713 264L749 284L864 218L1110 386L1245 254L1280 291V572H410Z", "#d58d56");
  draw(
    "M380 482L706 355L762 311L806 316L849 273L863 285L948 193L983 255L1005 248L1109 390L1176 344L1312 405V530Z",
    "#386867",
  );
  draw("M538 472L819 320L948 193L908 285L909 313L852 344L775 408Z", "#f4ab63");
  draw(
    "M788 342L849 273L863 285L948 193L983 255L1005 248L1064 331L1006 287L1018 311L981 281L963 289L943 249L914 292L898 291L869 322L847 307Z",
    "#fff2c6",
  );
  draw("M551 523L834 358L915 337L1012 305L1041 350L1230 253L1280 260V545Z", "#265759");
  draw("M700 513L997 322L1014 307L974 380L950 389L951 412Z", "#be9259");
  draw("M973 466L1183 324L1230 253L1280 260V480Z", "#094652");
  function fir(x, y, h, c) {
    loc(x, y, h / 100, () =>
      draw(
        "M-2 0V-12H-24L-10 -35L-18 -32L-8 -55L-14 -53L-5 -74L-10 -72L0 -100L10 -72L5 -73L14 -53L8 -54L19 -32L11 -35L24 -12H2V0Z",
        c,
      ),
    );
  }
  for (let side of [-1, 1])
    for (let x = 0; x < 650; x += 2) fir(938 + x * side, 490, x * 0.36 + 12 + R() * 34, "#0d4545");
  r(0, 472, 1280, 248, grad(0, 472, 0, 720, "#fdd479", "#4aae92", "#075663"));
  for (let j = 0; j < 340; j++) {
    let y = 475 + R() * 230,
      x = 946 + (R() - 0.5) * (y - 398) * 1.77;
    oval(x, y, R() * 31 + 1, R() * 2, pick(["#ffd173", "#ffe99a", "#25978c"]));
  }
  for (let side of [-1, 1]) {
    for (let x = 0; x < 550; x += 3) {
      let y = 497 + x * 0.43,
        h = 13 + R() * x * 0.62;
      fir(939 + side * (123 + x), y, h, "#073c3b");
      r(939 + side * (123 + x), y - 15, 4, 22, "#073c3b");
    }
    draw("M410 441L690 464L825 497L714 514L803 547L1201 675L1280 721H440Z", "#073c3b");
    draw("M1060 497L1280 476V720H1100L1074 621L1146 529Z", "#073c3b");
    for (let i = 0; i < 46; i++) {
      let x = R() * 168 + 664;
      fir(x, 565, 45 + (833 - x) * R() * 1.25, "#063735");
    }
  }
  for (let i = 0; i < 22; i++) fir(1210 + R() * 120, 684, 110 + R() * 185, "#052e34");
  for (let [x, h] of [
    [1210, 333],
    [1259, 470],
    [1147, 204],
    [1187, 167],
  ]) {
    fir(x, 648, h, "#052e34");
    for (let j = 0; j < 68; j++) {
      let v = R(),
        b = v * h * 0.19 * (0.6 + R() * 0.38);
      draw("M" + x + " " + (647 - h + v * h * 0.83) + "l" + b + " " + b * 0.65 + "l-" + b * 2 + " 0Z", "#052e34");
    }
  }
  draw("M600 533L759 562L886 564L902 579L950 587L936 601L1008 616L1049 650L1194 601L1280 554V720H0Z", "#062e31");
  loc(...(playing ? [824, 608, 0.65] : [810, 571, 0.84]), () => {
    draw("M-107 0L-56 -91H49L110 0Z", "#de6335");
    draw("M-5 0L49 -91L110 0Z", "#f5a53f");
    draw("M18 0L49 -76L82 0Z", "#ffe697");
    line("M-120 12L-55 -95L49 -95L123 14", "#ffcc75", 3);
    r(-119, 0, 240, 6, "#442e29");
  });
  for (let j = 0; j < 100; j++) {
    let x = 660 + R() * 235;
    oval(x, (playing ? 611 : 578) + R() * 11, 2 + R() * 8, 1, pick(["#15392a", "#3e5931", "#895939"]));
  }
  halo(976, 640, 87, "#ffaf346e");
  draw("M959 642Q949 635 960 613Q963 622 968 621Q979 615 973 599Q994 615 989 641Z", "#fa6d33");
  draw("M966 643L977 619L983 643Z", "#ffe077");
  line("M953 644L993 640", "#291d1b", 7);
  for (let j = 0; j < 18; j++) o(975 + R() * 27, 594 + R() * 40, R() * 2, "#f7b347");
  r(0, 0, 837, 720, grad(0, 0, 837, 0, "#042d31", "#043539", "#043c3de9", "#063d4190", "#053e4100"));
  grain(9);
}
function moon() {
  sky("#040912", "#0b1c2a", "#24405c");
  halo(991, 319, 540, "#598fbd8b");
  stars(890, 1280, 655);
  const X = 963,
    Y = 341;
  loc(X, Y, 1, () => {
    o(0, 0, 222, grad(-164, -124, 165, 101, "#fcfdfe", "#acbfcf", "#728c9f", "#32435a", "#0d1724"));
    g.save();
    g.beginPath();
    g.arc(0, 0, 221, 0, tau);
    g.clip();
    for (let i = 0; i < 19000; i++) {
      let x = R() * 456 - 228,
        y = R() * 456 - 228,
        q = x + 7 * Math.sin(y / 7),
        p = y + 4 * Math.sin(x / 6);
      let v = Math.sin(q / 22) + Math.sin(p / 19) + Math.sin((q + p) / 17) + Math.cos(q / 58);
      o(x, y, R() ** 3 * 10 + 0.6, v > 0.76 ? "#1e2b4029" : "#f6fdff11");
    }
    for (let j = 0; j < 3100; j++) {
      let x = R() * 456 - 228,
        y = R() * 456 - 228,
        q = R() ** 9 * 7 + 0.35 + (j < 19 ? R() * 20 : 0);
      if (x * x + y * y > 215 * 215) continue;
      loc(
        x,
        y,
        q,
        () => {
          g.scale(Math.sqrt(1 - (x * x + y * y) / 50000), 1);
          o(0.095, 0.09, 1, "#2433514d");
          o(-0.07, -0.09, 1, "#feffff52");
          o(0, 0, 0.92, "#18243969");
          o(0.13, 0.14, 0.79, "#c7d8e23f");
        },
        Math.atan2(y, x),
      );
    }
    let a = g.createRadialGradient(122, 98, 133, 122, 98, 264);
    a.addColorStop(0, "#07101dff");
    a.addColorStop(0.58, "#091625ee");
    a.addColorStop(1, "#0c172800");
    r(-222, -222, 444, 444, a);
    g.restore();
    o(0, 0, 222, null, "#d7f0ff88", 1);
    for (let i = 0; i < 100; i++) {
      g.rotate(tau / 100);
      r(-0.6, -244, 1.2, i % 5 === 0 ? 10 : 4, "#e8f4ff9d");
    }
  });
  loc(
    X,
    Y,
    1,
    () => {
      oval(0, 0, 428, 114, null, "#91d5fa63", 1.3);
      o(-416, -26, 5, "#ff8144");
      o(-416, -26, 11, null, "#ff8144", 1);
    },
    -0.49,
  );
  for (let j = 0; j < 4; j++) {
    const y = 542 + j * 71,
      p = [];
    let v = 0;
    let d = "M0 735";
    for (let x = 0; x <= 1283; x += 2) {
      v = v * 0.92 + R() * 7 - 3.5;
      let h = y + Math.sin(x / 91 + j * 2) * 29 + Math.sin(x / 40) * 9 + v;
      d += "L" + x + " " + h;
      p.push(h);
    }
    draw(d + "V735Z", ["#576977", "#354452", "#202e3a", "#0a121c"][j]);
    for (let i = 0; i < 4200; i++) {
      let x = Math.floor(R() * 639);
      r(x * 2, p[x] + R() ** 3 * 79, R() * 4 + 0.4, R() * 1.7 + 0.3, p[x] > p[x + 2] ? "#dceaff4a" : "#10172274");
    }
  }
  loc(...(playing ? [785, 648, 0.46] : [1007, 625, 0.94]), () => {
    let w = "#d7e3ed",
      d = "#0a111d",
      m = "#748ba0",
      a = "#ff712e";
    for (let j of [-1, 1]) {
      g.save();
      g.scale(j, 1);
      line("M16 -80L91 -2H106M60 -11L53 -69L97 -1H73L16 -80", d, 8);
      line("M18 -80L91 -2H106M60 -11L53 -69L97 -1H73", w, 2);
      g.restore();
    }
    r(-61, -80, 122, 37, d);
    r(-61, -80, 63, 29, a);
    r(-55, -78, 9, 24, "#ffb666");
    r(-50, -118, 100, 36, m);
    r(34, -222, 3, 121, w);
    r(39, -191, 2, 70, m);
    o(35, -222, 4, a);
    halo(35, -222, 17, "#ffaa6690");
    line("M-25 -110L-43 -182", m, 7);
    loc(
      -44,
      -180,
      1,
      () => {
        draw("M-42 0 Q0 44 42 0Z", m);
        oval(0, 0, 42, 10, w);
        line("M-35 2L0 -22L35 2", d, 2);
        o(0, -22, 4, w);
      },
      0.5,
    );
    draw("M-52 -88V-130L-32 -150H24L54 -127V-88Z", w);
    draw("M4 -147H26L54 -127V-88H11Z", m);
    r(-38, -128, 37, 18, d);
    r(-34, -126, 24, 5, "#86cded");
    r(25, -121, 17, 6, a);
    for (let j = 0; j < 6; j++) r(-38, -42 + j * 7, 23, 2, m);
    r(-38, -45, 2, 48, w);
    r(-17, -45, 2, 48, w);
    r(-68, -86, 136, 6, d);
    r(-70, -86, 135, 2, w);
  });
  r(0, 0, 761, 720, grad(0, 0, 761, 0, "#040c16fa", "#06101ee0", "#06121ece", "#07162500"));
  grain(12);
}
const glyph = [
  ["M-23 -2L0 -22L23 -2L17 -2V19H6V4H-6V19H-17V-2Z", "M-16 -12V-19H-11V-16", "M-17 -2L0 -16L17 -2"],
  [
    "M-5 -22H5L7 -15L12 -13L19 -15L23 -7L17 -2V3L22 8L17 16L11 14L6 17L4 22H-5L-7 16L-12 13L-19 15L-23 7L-17 2V-3L-22 -8L-17 -16L-11 -14L-6 -17Z",
    "M0 -8A8 8 0 1 1 -.01 -8Z",
    "",
  ],
  ["M0 21L-20 1Q-28 -10 -18 -17Q-10 -24 0 -12Q11 -24 19 -17Q27 -10 20 1Z", "", "M-15 -7Q-14 -11 -10 -11"],
  ["M0 -21A21 21 0 1 1 -.01 -21Z", "M0 -13V1L10 7", "M-19 -15L-20 -6L-11 -8"],
  [
    "M-23 -7 Q-22 -17 -11 -16H11 Q22 -17 23 -7L27 12Q26 23 16 16L10 9H-10L-16 16Q-26 23 -27 12Z",
    "M-16 -3H-5M-10.5 -8.5V2.5 M9 0h.4 M16 -6h.4",
    "",
  ],
  ["M-23 16V-18H-6L-1 -12H20V16Z", "M-22 16L-16 -5H24L19 16Z", ""],
  [
    "M-16 -16H16V16H-16Z",
    "M-7 -7H7V7H-7Z",
    "M-9 -16V-22M0 -16V-22M9 -16V-22M-9 16V22M0 16V22M9 16V22M-16 -9H-22M-16 0H-22M-16 9H-22M16 -9H22M16 0H22M16 9H22",
  ],
  ["M0 -21A21 21 0 1 1 -.01 -21Z", "M0 -10v1M-4 -1H0V11M-5 11H5", ""],
  ["M-21 -12H21M-21 0H21M-21 12H21", "M-11 -16V-8M10 -4V4M-6 8V16", ""],
  ["M-8 -18A20 20 0 1 0 8 -18", "M0 -22V-2", ""],
];
function sym(i, n, focus) {
  const [p, d, e] = glyph[n],
    active = rows[i][5],
    c = rows[i][6];
  if (i === 0) {
    let G = g,
      C = createCanvas(32, 32);
    g = C.getContext("2d");
    g.translate(16, 16);
    g.scale(0.51, 0.51);
    g.lineCap = "square";
    g.lineJoin = "round";
    let color = focus
      ? active
      : ["", "#96b5ff", "#ff697d", "#77edda", "#bb9efb", "#e89053", "#95e6d9", "#82baff", "#e9d8fa", "#f89cbc"][n];
    let ink = "#100e2d";
    for (let j = 2; j >= 0; j--) {
      g.save();
      g.translate(0, j * 3);
      let f = j === 2 ? ink : j ? "#675075" : color;
      if (n !== 0) line(e, f, 6);
      draw(p, n < 8 ? f : null, f, n >= 8 ? 5 : 3);
      g.restore();
    }
    if (d) {
      if (n === 5) draw(d, "#ffec92", ink, 3);
      else line(d, n === 8 ? active : ink, n === 8 ? 8 : 5);
    }
    if (n === 0) {
      r(-5, -6, 9, 7, ink);
      r(-3, -5, 5, 4, "#ffe8af");
    }
    if (n !== 8 && n !== 9) r(-12, -13, 7, 3, "#ffffffcd");
    let I = g.getImageData(0, 0, 32, 32),
      D = I.data;
    for (let b = 3; b < D.length; b += 4) D[b] = D[b] > 112 ? 255 : 0;
    g.putImageData(I, 0, 0);
    g = G;
    g.imageSmoothingEnabled = false;
    g.drawImage(C, -32, -32, 64, 64);
    g.imageSmoothingEnabled = true;
  } else if (i === 1) {
    let ink = focus ? active : c,
      paper = "#ffeeda";
    g.lineCap = "round";
    g.lineJoin = "round";
    if (n === 0) {
      draw(
        "M-25 -5Q-16 -5 0 -21Q11 -8 25 -5L18 -2H-18Z M-21 5Q-8 3 0 -6Q8 3 21 5L17 8H-17Z M-13 9H13V21H4V12H-4V21H-13Z",
        ink,
      );
      line("M0 -26V-18M-19 22H19", ink, 2.4);
    } else if (n === 1) {
      for (let j = 0; j < 5; j++) {
        g.rotate(tau / 5);
        draw("M0 -3Q-18 -14 -6 -23L0 -20L5 -23Q16 -16 0 -3", ink);
      }
      o(0, 0, 6, paper);
      o(0, 0, 3, ink);
    } else if (n === 2) {
      draw("M0 22C-5 14 -27 4 -22 -12 Q-20 -23 -9 -19 Q-3 -18 0 -12 Q9 -25 19 -17 Q29 -7 12 11 L4 18 L14 5Z", ink);
      for (let j = 0; j < 5; j++) loc(10, -8, 0.9, () => oval(0, -4, 1.9, 3.8, paper), (j * tau) / 5);
    } else if (n === 3) {
      draw(
        "M-16 -10 C-2 -34 26 -18 23 3 C20 32 -22 31 -24 1 C-25 -9 -15 -19 -7 -19 Q-28 -5 -12 12 C5 30 26 5 13 -10 Q4 -18 -16 -10",
        ink,
      );
      draw("M-3 -9L2 -12V-1L10 6L9 8L-3 2Z", ink);
    } else if (n === 5) {
      draw("M-22 16V-17H-6L0 -11H19V-7H-18Z M-20 17L-15 -4H25L20 17Z", ink);
      for (let j = 0; j < 5; j++) loc(4, 6, 1, () => oval(0, -4, 1.9, 3.8, paper), (j * tau) / 5);
    } else {
      paint(new Path2D(p), n < 8 ? ink : null, ink, n < 8 ? 1.7 : 4);
      line(d, n === 8 ? active : n === 9 ? ink : paper, n === 8 ? 7 : 4.6);
      line(e, ink, 3.6);
    }
  } else if (i === 2) {
    g.lineJoin = "round";
    g.lineCap = "round";
    let a = focus ? "#51ffff" : "#ff49c7",
      b = focus ? "#ff4bb9" : "#62edff";
    for (let [shape, col] of [
      [p, a],
      [d, b],
      [e, b],
    ])
      if (shape) {
        g.shadowBlur = 17;
        g.shadowColor = col;
        line(shape, col, 5.2);
        g.shadowBlur = 6;
        line(shape, col, 4.1);
        g.shadowBlur = 0;
        line(shape, "#fffcfa", 1.45);
      }
  } else if (i === 3) {
    const a = [
        "#ef733d",
        "#328078",
        "#dc5537",
        "#406981",
        "#d79d49",
        "#df6836",
        "#27937d",
        "#46728a",
        "#ae6f3a",
        "#b64d39",
      ][n],
      w = "#fff0c1",
      k = "#133d3e";
    g.lineJoin = "round";
    g.lineCap = "round";
    let edge = "M0 -30Q7 -30 24 -22L26 3Q27 21 0 31Q-27 21 -26 3L-24 -22Q-7 -30 0 -30Z";
    if (n % 2 === 0) draw(edge, a, w, 3.8);
    else o(0, 0, 28, a, w, 3.8);
    if (n === 0) {
      draw("M-22 -1L-10 -20L-5 -12L4 -24L22 -1Z", w);
      draw("M-21 3L-6 -13L1 -4L8 -10L22 4V9L0 25L-20 11Z", k);
      draw("M-14 3L-1 -8L13 3H10V14H2V5H-3V14H-10V3Z", w);
    } else
      loc(0, 0, 0.73, () => {
        draw(p, n < 8 ? w : null, w, n < 8 ? 1 : 6);
        line(d, n === 8 ? k : a, n === 8 ? 9 : 5);
        line(e, w, 4);
      });
  } else {
    let a = focus ? active : c;
    g.lineJoin = "miter";
    g.lineCap = "square";
    let u =
      [
        "M-21 18V-4L-6 -19H6L21 -4V18H6V2H-6V18Z",
        "M-20 -10L0 -22L20 -10V10L0 22L-20 10Z",
        "M0 21L-21 0V-12L-14 -19H-6L0 -13L6 -19H14L21 -12V0Z",
        "M-17 -14A21 21 0 1 1 -21 0M-17 -22V-13H-8",
        "M-24 15V-8L-17 -15H17L24 -8V15H16L8 7H-8L-16 15Z",
        "M-22 17V-17H-5L0 -12H21V10L14 17Z",
      ][n] || p;
    if (n === 1) {
      for (let j = 0; j < 6; j++) loc(0, 0, 1, () => r(-3, -25, 6, 6, a), (j * pi) / 3);
    }
    line(u, a, 3);
    line(n === 5 ? "M-14 -4H13M-14 4H3" : d, n === 8 ? active : a, n === 8 ? 7 : 3.4);
    if (n === 6) line(e, c, 2);
    if (n === 0 || n === 5) {
      r(-3, -8, 6, 4, focus ? c : active);
    }
    if (n < 5) {
      line("M-28 -16V-27H-18M17 27H28V17", focus ? a : "#95b8ce", 1.5);
    }
  }
}
function menu(i) {
  const [, name, face, , , hi, fg] = rows[i];
  function txt(s, x, y, size, color, align = "left") {
    g.save();
    g.font = size + 'px "Face' + i + '"';
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "middle";
    if (i === 0) {
      g.shadowColor = "#080c22";
      g.shadowOffsetY = 3;
    }
    if (i === 2) {
      g.shadowBlur = 14;
      g.shadowColor = color === hi ? "#10c6ff8c" : "#f225c26a";
    }
    g.fillText(s, x, y);
    g.restore();
  }
  txt("Главное меню", 71, 57, i === 0 ? 37 : 30, fg);
  txt("21:08", 1206, 57, 28, fg, "right");
  for (let n = 0; n < 5; n++) {
    let x = 159 + 111 * n,
      y = 182;
    loc(x, y, n === 0 ? 1.54 : 1, () => sym(i, n, n === 0));
  }
  if (i === 0) r(128, 244, 62, 5, hi);
  if (i === 1) draw("M123 245Q158 239 193 244L174 246L186 247L133 248Z", hi);
  if (i === 2) {
    g.shadowColor = "#fe26b5";
    g.shadowBlur = 12;
    r(130, 245, 58, 4, "#ff50d7");
    g.shadowBlur = 0;
  }
  if (i === 3) draw("M150 245L159 238L168 245L159 252Z", hi);
  if (i === 4) for (let k = 0; k < 8; k++) r(128 + 8 * k, 245, k < 5 ? 6 : 3, 4, hi);
  for (const [j, label] of ["Загрузить игру", "Загрузить ядро", "Информация", "Конфигурации", "Выход"].entries()) {
    let y = 322 + j * 77;
    loc(159, y, j === 0 ? 1.07 : 0.74, () => sym(i, 5 + j, !j));
    txt(label, 222, y - 1, j === 0 ? [49, 40, 43, 47, 40][i] : [36, 30, 31, 34, 30][i], j === 0 ? hi : fg);
  }
}
const palettes = [
  ["#e8e5f4", "#aba9c4", "#696584", "#393753", "#1f193c", "#ff5765", "#ffdb62"],
  ["#fff8e4", "#f8dec8", "#d7a095", "#91514c", "#562e37", "#b12f37", "#ff9b9f"],
  ["#534678", "#211436", "#130f28", "#0c0620", "#0b051c", "#ff32bd", "#6bffff"],
  ["#5b9982", "#32685e", "#20473f", "#0f3437", "#0a2527", "#ffab48", "#ffefb7"],
  ["#dfeef2", "#94a7ba", "#455869", "#29384b", "#0e1821", "#fc702d", "#f2f4ee"],
];
function rr(x, y, w, h, t, c, s, l) {
  const p = new Path2D();
  p.roundRect(x, y, w, h, t);
  paint(p, c, s, l);
}
function consoleIcon(i, n, focus) {
  if (i === 0) {
    g.imageSmoothingEnabled = false;
    loc(-64, -65, 2, () => city(g, n, "icon"));
    return;
  }
  let [white, a, b, d, ink, hot, alt] = palettes[i],
    main = i === 1 ? (focus ? hot : ink) : i === 2 ? "#ff3cc4" : i === 3 ? "#ffeac3" : focus ? hot : "#d9e8ef";
  let sub = i === 1 ? "#fff0d9" : i === 2 ? alt : i === 3 ? "#16433e" : "#101d2d",
    edge = i === 4 ? "#d9e8ef" : main;
  if (i === 3) {
    draw(
      "M-54 -19L-44 -32H44L54 -19V19L42 32H-42L-54 19Z",
      focus ? "#dc5c24" : ["#bf6340", "#307675", "#d38641", "#4b6986", "#a78050"][n],
      main,
      3,
    );
    g.scale(0.86, 0.86);
  }
  g.lineWidth = 2;
  g.lineCap = "round";
  g.lineJoin = i === 4 ? "miter" : "round";
  if (i === 4) {
    line("M-48 -15V-28H-35M35 28H48V15", focus ? hot : "#7996a7", 2);
  }
  function shape(p) {
    if (i === 2) {
      g.shadowBlur = 14;
      g.shadowColor = main;
      draw(p, "#1c0c36", main, 4.2);
      g.shadowBlur = 0;
      line(p, "#ffeaff", 1.2);
    } else draw(p, i === 4 ? "#102333" : main, main, i === 4 ? 3 : 2);
  }
  function detail(p, w = 3, other = false) {
    let col = i === 4 ? (other ? hot : edge) : i === 2 ? (other ? "#fb72ed" : sub) : sub;
    if (i === 2) {
      g.shadowBlur = 9;
      g.shadowColor = col;
      line(p, col, w + 1.5);
      g.shadowBlur = 0;
      line(p, "#f9ffff", 1);
    } else line(p, col, w);
  }
  if (n === 0) {
    shape("M-40 -21H40V22H-40Z");
    detail("M-40 5H40 M14 -21V22 M29 -21V22 M-32 -13H5V-2H-32Z", 2.4);
    detail("M-32 13h3 M-22 13h8 M-8 13h8", 4, true);
    for (let y = -15; y < 4; y += 5) detail("M18 " + y + "h7", 2);
  } else if (n === 1) {
    shape("M-40 -8L-31 -21H31L40 -8V16L34 21H-34L-40 16Z");
    detail("M-34 7H34 M-23 -13H23 M-12 -2H12", 3);
    detail("M-25 0v-6 M25 0v-6", 6, true);
    detail("M-25 14h17M8 14h17", 5);
  } else if (n === 2) {
    shape("M-41 -6Q-41 -13 -26 -13Q-19 -23 0 -23Q19 -23 26 -13Q41 -13 41 -6V11L35 20H-35L-41 11Z");
    detail("M-26 -11 C-34 12 34 12 26 -11 M-15 -8H15", 2.8);
    detail("M-24 13H-10M10 13H24", 4);
    detail("M-33 -2V2", 4, true);
  } else if (n === 3) {
    shape("M-39 -14L-34 -21H34L39 -14V17L35 21H-35L-39 17Z");
    detail("M-34 9H34 M-23 15h13M10 15h13", 3);
    detail("M-18 -6A18 12 0 1 1 18 -6A18 12 0 1 1 -18 -6Z", 2.8);
    detail("M-30 1h2 M28 1h2", 5, true);
    detail("M0 -9V-3 M-3 -6H3", 2, true);
  } else {
    shape("M-29 -27H29V14H-29Z M-34 14H34V24H-34Z");
    detail("M-22 -20H22V6H-22Z M7 19H22", 3);
    detail("M-14 -13L-9 -9L-14 -5 M-3 -5H5", 2.5, true);
  }
}
function stamp(i, x, y, s, c) {
  loc(x, y, s, () => {
    if (i === 0) {
      for (let [n, d] of ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"].entries())
        for (let j = 0; j < 8; j++) if (d[j] === "1") r(j * 3 - 12, n * 3 - 9, 3, 3, c);
    }
    if (i === 1) {
      for (let j = 0; j < 5; j++) {
        g.rotate(tau / 5);
        draw("M0 0Q-8 -7 -3 -12L0 -10L3 -12Q8 -7 0 0", c);
      }
      o(0, 0, 2, "#ffcbba");
    }
    if (i === 2) {
      draw("M-15 -9H15L1 12Z", null, c, 2);
      line("M-16 -2H17 M-12 3H11", "#ff4dc8", 2.4);
    }
    if (i === 3) {
      draw("M-17 10L-7 -6L-3 -1L4 -11L17 10Z", c);
      line("M-4 8L3 -2L8 4", "#32685e", 2.6);
    }
    if (i === 4) {
      o(0, 0, 7, null, c, 2);
      loc(0, 0, 1, () => oval(0, 0, 15, 3, null, c, 1.8), -0.54);
      o(10, -10, 2, c);
    }
  });
}
const dimensions = [
  [328, 379],
  [432, 300],
  [427, 313],
  [363, 368],
  [344, 365],
];
function cart(i, n) {
  const [w, h] = dimensions[n];
  let [white, base, shade, rim, black, accent, alt] = palettes[i];
  const dark = i === 2 || i === 3,
    mark = dark ? alt : rim,
    cream = i === 1 ? "#fff6e3" : "#fcfdff";
  const paths = [
    "M-152 -190H152L164 -178V138H152V177L143 189H-143L-152 177V138H-164V-178Z",
    "M-201 -150H201L216 -132V95L198 103V139L184 150H-184L-198 139V103L-216 95V-132Z",
    "M-213 -100Q-208 -139 -153 -145Q0 -170 153 -145Q208 -139 213 -100V104Q209 124 181 124H160V148H-160V124H-181Q-209 124 -213 104Z",
    "M-181 -161L-160 -184H160L181 -161V128L161 148H129V179H-129V148H-161L-181 128Z",
    "M-172 -173Q-172 -182 -162 -182H135L172 -145V171Q172 182 161 182H-161Q-172 182 -172 171Z",
  ];
  const p = paths[n],
    plastic = grad(-w / 2, -h / 2, w / 2, h / 2, white, base, base, base, shade);
  g.save();
  g.shadowBlur = i === 2 ? 58 : 45;
  g.shadowColor = i === 2 ? "#fd27c6cc" : "#0a05258f";
  g.shadowOffsetY = 20;
  draw(p, black, black, 6);
  g.restore();
  loc(0, 8, 1, () => draw(p, rim, black, 4));
  loc(0, 4, 1, () => draw(p, shade, rim, 3));
  draw(p, plastic, i === 2 ? accent : white, 3);
  g.save();
  g.clip(new Path2D(p));
  loc(0, 0, 0.98, () => line(p, i === 2 ? alt : "#ffffff62", 1.6));
  for (let j = 0; j < 6200; j++) r(R() * w - w / 2, R() * h - h / 2, 1.1, 1.1, j % 2 ? "#00000012" : "#ffffff21");
  function groove(x, y, v, t) {
    rr(x, y + 1.6, v, t, 1.6, "#ffffff50");
    rr(x, y, v, t, 1.6, grad(0, y, 0, y + t, rim, shade));
  }
  function screw(x, y) {
    o(x, y, 6, "#00000022", "#ffffff70", 1);
    o(x, y, 4.4, grad(x, y - 5, x, y + 5, white, rim));
    line("M" + (x - 2) + " " + y + "h4m-2 -2v4", black, 1.25);
  }
  function recess(x, y, w, h, t = 5) {
    rr(x - 1, y + 1, w + 2, h + 2, t, white);
    rr(x, y, w, h, t, grad(x, y, x + w, y + h, rim, shade, base), rim, 2);
  }
  function strip(x, y, v) {
    for (let k = 0; k < 3; k++) r(x, y + k * 5, v, 2.4, [accent, mark, accent][k]);
  }
  function pattern(x, y, b) {
    loc(x, y, b, () => {
      if (i === 0) {
        for (let j = 0; j < 4; j++) stamp(i, 0, j * 25, 0.62, j === 0 ? accent : rim);
      }
      if (i === 1) {
        line("M-12 96Q-4 30 9 -9M-2 42L-12 21", rim, 1.7);
        for (let z = 0; z < 4; z++) stamp(i, z % 2 ? 7 : -6, z * 22, 0.69 + R() * 0.38, z % 2 ? accent : shade);
      }
      if (i === 2) {
        o(0, 8, 17, grad(0, -9, 0, 25, "#ffc347", accent));
        for (let j = 0; j < 5; j++) r(-17, 5 + j * 4, 34, j * 0.6 + 1, base);
        for (let j = 0; j < 4; j++) line("M-12 " + (33 + 13 * j) + "l12 9l12 -9", j % 2 ? accent : alt, 2.7);
      }
      if (i === 3) {
        o(5, 6, 9, accent);
        for (let j = 0; j < 4; j++) {
          let v = 30 + j * 12;
          draw("M0 " + (v - 22) + "l-14 23h28Z", j % 2 ? mark : "#87baa0");
        }
        r(-2, 64, 4, 11, alt);
      }
      if (i === 4) {
        stamp(i, 0, 8, 1, black);
        for (let j = 0; j < 12; j++)
          r(-10, 30 + j * 4, j % 3 === 0 ? 19 : 10, j % 3 === 0 ? 3 : 1.6, j % 3 ? rim : accent);
      }
    });
  }
  let inset;
  if (n === 0) {
    recess(-134, -194, 62, 326, 3);
    for (let y = -169; y <= 111; y += 10) groove(-127, y, 48, 5);
    recess(-59, -194, 194, 327, 5);
    inset = [-53, -178, 182, 285];
    r(-51, 111, 178, 15, accent);
    stamp(i, -101, 157, 1.06, accent);
    draw("M-21 149H21L0 169Z", shade, white, 1.5);
    draw("M-12 153H12L0 164Z", rim);
    for (let j of [-1, 1]) screw(136 * j, 157);
  } else if (n === 1) {
    recess(-145, -154, 290, 222);
    inset = [-138, -142, 276, 202];
    for (let j of [-1, 1]) {
      let x = j < 0 ? -207 : 154;
      for (let y = -111; y < 55; y += 11) groove(x, y, 53, 6);
      screw(177 * j, 83);
      groove(x + 5, -131, 44, 7);
    }
    recess(-153, 81, 306, 55, 7);
    r(-139, 92, 278, 34, base);
    for (let k = 0; k < 4; k++) o(-104 + k * 15, 108, 5.6, ["#de4a4b", "#f2c646", "#429c89", "#446acf"][k]);
    stamp(i, 104, 108, 1.21, accent);
    draw("M-17 99H17L0 118Z", rim, white, 1.2);
  } else if (n === 2) {
    r(-215, -174, 430, 45, black);
    r(-215, -137, 430, 4, accent);
    for (let j of [-1, 1]) {
      for (let y = -104; y < 99; y += 10) groove(j < 0 ? -206 : 153, y, 53, 4);
      pattern(j * 116, -41, 1);
      screw(116 * j, 91);
    }
    recess(-96, -136, 192, 259, 10);
    inset = [-89, -129, 178, 244];
    r(-161, 129, 322, 13, black);
    strip(-46, 132, 92);
  } else if (n === 3) {
    o(0, -16, 165, shade, white, 2.3);
    o(0, -16, 158, base, rim, 3);
    o(0, -16, 149, null, "#ffffff9c", 1.6);
    for (let j of [-1, 1]) {
      screw(152 * j, -151);
      screw(152 * j, 119);
      for (let k = 0; k < 12; k++) groove(j < 0 ? -175 : 153, -67 + k * 9, 22, 4);
    }
    recess(-126, -142, 252, 252, 9);
    inset = [-119, -135, 238, 238];
    rr(-124, 117, 248, 27, 6, black);
    let P = ["#5feac3", "#ff645e", "#79acff", "#ff9ac4"];
    loc(-44, 130, 1, () => {
      line("M-7 6L0 -6L7 6Z", P[0], 2);
      o(29, 0, 6, null, P[1], 2);
      line("M52 -6L64 6 M52 6L64 -6", P[2], 2);
      r(82, -6, 12, 12, P[3]);
      r(84, -4, 8, 8, black);
    });
    stamp(i, -150, -107, 0.8, accent);
    stamp(i, 150, -107, 0.8, accent);
    for (let x = -106; x < 110; x += 14) rr(x, 155, 8, 25, 1, "#d09747", "#ffe5ae", 1);
  } else {
    recess(-122, -190, 247, 110, 5);
    rr(
      -96,
      -185,
      192,
      101,
      5,
      grad(-86, -182, 79, -99, "#737e88", "#f7f5de", "#8b9196", "#dce0db", "#69777f"),
      rim,
      2,
    );
    rr(39, -173, 39, 75, 3, black, cream, 1.4);
    stamp(i, -64, -136, 1.42, black);
    strip(-28, -158, 45);
    recess(-127, -70, 254, 262, 6);
    inset = [-120, -63, 240, 236];
    for (let j of [-1, 1]) {
      rr(148 * j - 9, 139, 18, 22, 2, black, shade, 2);
      pattern(148 * j, -31, 0.8);
    }
    draw("M-156 -136L-145 -150L-134 -136H-140V-123H-150V-136Z", rim);
  }
  g.restore();
  return inset;
}
const systems = [
  "Nintendo - Nintendo Entertainment System",
  "Nintendo - Super Nintendo Entertainment System",
  "Sega - Mega Drive - Genesis",
  "Sony - PlayStation",
  "DOS",
];
const styles = ["Пиксельная", "Японская", "Ретровейв", "Природа", "Космос"];
const groups = [
  "retroarch lakka",
  "settings setting subsetting core-options menu_apply_cog menu_drivers",
  "favorites favorites-content add-favorite",
  "history clock menu_latency",
  "pad core-input-remapping-options Libretro - Pad",
  "folder menu_playlist",
  "core",
  "menu_info core-infos",
  "menu_override menu_ui",
  "close menu_exit menu_power menu_shutdown",
];
const lines = {
  run: "M-14 -20L19 0L-14 20Z",
  arrow: "M10 -19L-10 0L10 19",
  plus: "M0 -19V19M-19 0H19",
  check: "M-19 0L-5 14L20 -15",
  save: "M-20 -20H13L20 -13V20H-20Z M-10 -20V-6H10V-20M-12 18V5H12V18",
  disc: "M0 -20A20 20 0 1 1 -.01 -20M0 -6A6 6 0 1 1 -.01 -6",
  sound: "M-21 -7H-12L0 -18V18L-12 7H-21Z M8 -10Q16 0 8 10 M15 -16Q28 0 15 16",
  screen: "M-22 -16H22V12H-22ZM-11 20H11M0 12V20",
  net: "M0 -21A21 21 0 1 1 -.01 -21M0 -21Q-20 0 0 21Q20 0 0 -21M-20 0H20",
  star: "M0 -22L7 -7L23 -6L11 5L14 21L0 13L-14 21L-11 5L-23 -6L-7 -7Z",
};
const tags = {
  on: "ON",
  off: "OFF",
  reload: "R",
  bluetooth: "BT",
  menu_help: "?",
  menu_pause: "II",
  menu_record: "REC",
  menu_user: "1P",
  menu_updater: "UP",
  menu_log: "LOG",
  menu_notifications: "!",
  menu_privacy: "KEY",
  database: "DB",
  rename: "Aa",
  "core-cheat-options": "HP",
  file: "TXT",
  zip: "ZIP",
  menu_frameskip: ">>",
  menu_brightness: "☼",
};
function extra(i, id) {
  const [, , , , , hot, fg] = rows[i],
    [white, base, shade, rim, black, accent, alt] = palettes[i];
  const n = groups.findIndex((l) => (" " + l + " ").includes(" " + id + " "));
  if (n >= 0) {
    sym(i, n, n === 0 || n === 5);
    return;
  }

  const kind = Object.entries({
    run: "run resume menu_quickmenu cursor pointer",
    arrow: "arrow undo menu_rewind",
    plus: "add menu_add",
    save: "savestate loadstate menu_saving",
    disc: "disc core-disk-options",
    sound: "music musics menu_audio menu_mixer",
    screen: "menu_video images movies movie image screenshot menu_osd menu_overlay core-shader-options",
    net: "netplay menu_room menu_room_lan menu_room_relay menu_network wifi menu_stream",
    check: "menu_check menu_apply_toggle",
    star: "achievement-list menu_achievements menu_brightness",
  }).find(([_, ids]) => ids.split(" ").includes(id))?.[0];
  if (["key", "key-hover", "dialog-slice"].includes(id)) {
    r(-36, -36, 72, 72, id === "key-hover" ? hot : i === 1 ? white : black);
    return;
  }
  if (id.startsWith("battery-")) {
    let level = Number(id.split("-")[1]) || 100;
    rr(-24, -12, 43, 24, 3, null, fg, 3);
    r(21, -5, 4, 10, fg);
    r(-20, -8, (35 * level) / 100, 16, hot);
    return;
  }
  if (i === 2) {
    g.shadowColor = accent;
    g.shadowBlur = 15;
  }
  if (i === 3) {
    o(0, 0, 29, "#275e59", fg, 3);
    g.scale(0.83, 0.83);
  }
  if (kind) {
    if (i === 0) {
      let dest = g;
      let c = createCanvas(28, 28);
      g = c.getContext("2d");
      g.translate(14, 14);
      g.scale(0.5, 0.5);
      line(lines[kind], hot, 6);
      g = dest;
      g.imageSmoothingEnabled = false;
      g.drawImage(c, -28, -28, 56, 56);
    } else {
      line(lines[kind], i === 2 ? accent : i === 4 ? fg : hot, 4.2);
      if (i === 2) line(lines[kind], fg, 1.3);
    }
    return;
  }
  const label =
    tags[id] || id.split("_").at(-1).replace("STCK", "S").replace("DPAD", "D").replace("BTN", "B").slice(0, 4);
  if (i !== 3) rr(-27, -20, 54, 40, [0, 8, 7, 9, 1][i], i === 1 ? white : black, hot, 3);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "24px Face" + i;
  g.fillStyle = fg;
  g.fillText(label, 0, 0, 46);
}
function generate(i) {
  const hi = rows[i][5],
    fg = rows[i][6];
  function rect(x, y, w, h, r, c, s, l) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    if (c) {
      g.fillStyle = c;
      g.fill();
    }
    if (s) {
      g.lineWidth = l;
      g.strokeStyle = s;
      g.stroke();
    }
  }
  function mini(x, y, k, on, n) {
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    const bg = ["#171533", "#fff0d9", "#170423", "#0d3a37", "#061627"][i],
      c = on ? hi : fg;
    if (i === 2) {
      g.shadowBlur = 11;
      g.shadowColor = on ? hi : "#e524bd";
    }
    let w = [31, 42, 42, 35, 34][n],
      h = [36, 29, 30, 35, 36][n];
    rect(-w / 2, -h / 2, w, h, n === 2 ? 7 : 2, c);
    if (n === 0) {
      rect(-6, -16, 16, 24, 1, bg);
      for (let y = -13; y < 9; y += 4) rect(-13, y, 5, 1.8, 0, bg);
    }
    if (n === 1) {
      rect(-12, -13, 24, 17, 1, bg);
      for (let y = -11; y < 4; y += 4) for (let s of [-1, 1]) rect(s * 17 - 2, y, 4, 1, 0, bg);
    }
    if (n === 2) {
      rect(-10, -12, 20, 22, 2, bg);
      rect(-16, 14, 32, 3, 1, c);
      for (let y = -8; y < 9; y += 4) for (let s of [-1, 1]) rect(s * 16 - 2, y, 4, 1.8, 0, bg);
    }
    if (n === 3) {
      rect(-13, -15, 26, 25, 2, bg);
      rect(-12, 16, 24, 4, 1, c);
      for (let u = -6; u < 10; u += 4) rect(u, 12, 2, 2, 1, bg);
    }
    if (n === 4) {
      rect(-11, -18, 22, 11, 1, bg);
      rect(4, -16, 4, 7, 0, c);
      rect(-12, -4, 24, 20, 1, bg);
    }
    if (n <= 2) {
      g.fillStyle = bg;
      g.beginPath();
      g.moveTo(-4, h / 2 - 6);
      g.lineTo(4, h / 2 - 6);
      g.lineTo(0, h / 2 - 2);
      g.fill();
    }
    g.restore();
  }

  let [id, name, font] = rows[i],
    dir = "out/" + id + "/";
  fs.mkdirSync(dir + "png", { recursive: true });
  fs.mkdirSync(dir + "shells", { recursive: true });
  GlobalFonts.registerFromPath("fonts/" + id + "/font.ttf", "Face" + i);
  function surface(w, h, s = 1) {
    let cv = createCanvas(w * s, h * s);
    g = cv.getContext("2d");
    g.scale(s, s);
    g.lineJoin = "round";
    g.lineCap = "round";
    return cv;
  }
  function save(p, c) {
    fs.writeFileSync(dir + p + ".png", c.toBuffer("image/png"));
  }
  for (let playlist of [false, true]) {
    let cv = surface(1280, 720, 1.5);
    seed = 4089 + i;
    playing = playlist;
    [night, sakura, neon, peaks, moon][i]();
    if (playlist) {
      let fade = g.createLinearGradient(380, 0, 800, 0),
        tone = ["#100e30", "#fff0df", "#16082d", "#053438", "#0b1525"][i];
      fade.addColorStop(0, tone + "00");
      fade.addColorStop(0.76, tone + "77");
      fade.addColorStop(1, tone + "00");
      r(380, 0, 420, 720, fade);
      save("playlist", cv);
    } else {
      save("menu", cv);
      menu(i);
      let small = surface(960, 540);
      g.drawImage(cv, 0, 0, 960, 540);
      save("preview", small);
    }
  }
  let inserts = {};
  systems.forEach((system, n) => {
    let cv = surface(112, 112, 2);
    g.translate(56, 56);
    consoleIcon(i, n, true);
    save("png/" + system, cv);
    cv = surface(64, 64, 4);
    g.translate(32, 32);
    mini(0, 0, 1.3, true, n);
    save("png/" + system + "-content", cv);
    cv = surface(488, 448, 2);
    g.translate(244, 224);
    const [x, y, w, h] = cart(i, n);
    inserts[system] = [(x + 244) * 2, (y + 224) * 2, w * 2, h * 2];
    save("shells/" + system, cv);
  });
  fs.writeFileSync(dir + "labels.json", JSON.stringify(inserts, null, 2) + "\n");
  for (let id of require("./icons.json")) {
    const c = surface(72, 72, 3);
    g.translate(36, 36);
    if (id === "default" || id === "default-content") miniDefault();
    else extra(i, id);
    function miniDefault() {
      sym(i, 4, false);
    }
    save("png/" + id, c);
  }
  fs.writeFileSync(
    dir + "meta.json",
    JSON.stringify({ id, name, style: styles[i], color: rows[i][6].slice(1), font }),
  );
  console.log(name);
}
for (let i = 0; i < rows.length; i++) generate(i);
