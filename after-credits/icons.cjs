// After Credits. Small enamel objects from the traveller's pack.
// All strokes, including the input labels, are independent of installed fonts.
const { Path2D } = require("@napi-rs/canvas");

const ink = "#17192d", pine = "#10393e", mint = "#7ae4cf", light = "#fff7da";
const amber = "#ffbc55", rust = "#ab4938", flame = "#ff6451";

function kit(g) {
  g.lineJoin = g.lineCap = "round";
  function glaze(...colors) {
    const grad = g.createLinearGradient(-8, -26, 9, 28);
    colors.forEach((c, j) => grad.addColorStop(j / (colors.length - 1), c));
    return grad;
  }
  const gold = glaze("#fffbd3", "#ffcc68", "#de8133");
  const enamel = glaze("#6cdcc7", "#248883", "#144250");
  const scarlet = glaze("#ffad68", "#fa5840", "#b92b33");
  const ivory = glaze("#fffbe2", "#ffe6ae", "#e4a15c");
  function paint(p, fill, stroke, weight) {
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = weight;
      g.stroke(p);
    }
  }
  function path(d, fill, stroke = ink, weight = 3) {
    paint(new Path2D(d), fill, stroke, weight);
  }
  function line(d, color = ink, weight = 3) {
    path(d, null, color, weight);
  }
  function box(x, y, w, h, radius, fill, stroke = ink, weight = 3) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, radius);
    paint(p, fill, stroke, weight);
  }
  function dot(x, y, r, fill, stroke = ink, weight = 3) {
    const p = new Path2D();
    p.arc(x, y, r, 0, Math.PI * 2);
    paint(p, fill, stroke, weight);
  }
  function place(x, y, scale, angle, fn) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.rotate(angle * Math.PI / 180);
    fn();
    g.restore();
  }
  // A dark keyline keeps pale tools legible on both rocks and open sky.
  function stroke(d, color = gold, width = 6) {
    line(d, ink, width + 5);
    line(d, color, width);
  }
  function star(x, y, r, c = light) {
    place(x, y, r / 10, 0, () => path("M0 -11Q2 -2 9 0Q2 2 0 11Q-2 2 -9 0Q-2 -2 0 -11Z", c, null));
  }
  function plus() {
    stroke("M0 -19V19M-19 0H19", gold, 9);
    star(0, 0, 7);
  }
  function dial() {
    dot(0, 0, 26, gold);
    dot(0, 0, 20.5, pine, ink, 2);
    for (let a = 0; a < 360; a += 45)
      place(0, 0, 1, a, () => line("M0 -18V-15", light, 2));
  }
  function pad() {
    path("M-28 13L-24 -8Q-22 -20 -11 -18L0 -16L11 -18Q22 -20 24 -8L28 13Q28 27 17 19L9 10H-9L-17 19Q-28 27 -28 13Z", ivory);
    path("M-23 13L-19 4L-10 6L-18 15Q-22 19 -23 13M23 13L19 4L10 6L18 15Q22 19 23 13", pine, null);
    line("M-18 -4H-6M-12 -10V2", ink, 5);
    dot(9, -1, 4, enamel, ink, 2);
    dot(17, -7, 4, scarlet, ink, 2);
    line("M-2 4H2", rust, 2.5);
  }
  function gear() {
    const p = new Path2D();
    for (let j = 0; j < 8; j++) {
      for (const [a, r] of [[-22.5, 21], [-14, 21], [-10, 28], [10, 28], [14, 21]]) {
        const t = (45 * j + a) * Math.PI / 180;
        p.lineTo(r * Math.cos(t), r * Math.sin(t));
      }
    }
    p.closePath();
    paint(p, gold, ink, 3);
    dot(0, 0, 15, pine, ink, 2);
    dot(0, 0, 10, enamel, light, 1.6);
    path("M0 -7L7 0L0 7L-7 0Z", light, null);
    for (let a = 0; a < 360; a += 90)
      place(0, 0, 1, a, () => dot(0, -21, 2.2, rust, null));
  }
  function badge(fn) {
    place(18, 16, 0.51, 0, () => {
      dot(0, 0, 28, pine, ink, 6);
      dot(0, 0, 28, null, light, 3);
      fn();
    });
  }
  function sliders(vertical) {
    place(0, 0, 1, vertical ? -90 : 0, () => {
      for (const [x, y] of [[-9, -17], [10, 0], [-3, 17]]) {
        stroke("M-24 " + y + "H24", ivory, 4);
        dot(x, y, 7.5, y ? enamel : scarlet, ink, 2.6);
        dot(x, y, 7, null, y ? mint : amber, 2);
      }
    });
  }
  function power() {
    stroke("M-12 -19A23 23 0 1 0 12 -19", ivory, 7);
    stroke("M0 -26V-3", scarlet, 8);
    line("M0 -23V-12", "#ffb082", 2);
  }
  function heart() {
    path("M0 25L-20 6C-39 -13 -15 -34 0 -16C15 -34 39 -13 20 6Z", scarlet, ink, 6);
    path("M0 25L-20 6C-39 -13 -15 -34 0 -16C15 -34 39 -13 20 6Z", null, gold, 2.8);
    path("M-21 0Q-22 -14 -11 -16L-5 -11Z", "#ffe4aa", null);
    path("M-13 7L13 1L0 19Z", "#ae3036", null);
    star(13, -10, 7);
  }
  function bag() {
    box(-12, -24, 24, 14, 5, pine, ink, 6);
    box(-12, -24, 24, 14, 5, null, ivory, 3);
    box(-25, -14, 50, 36, 6, enamel);
    path("M-27 -9V-13Q-27 -17 -23 -17H23Q27 -17 27 -13V-9L23 1L0 9L-23 1Z", gold);
    line("M-19 -13H18", light, 2);
    line("M-16 6V19M16 6V19", amber, 4);
    box(-6, -2, 12, 15, 3, rust, ink, 2);
    dot(0, 4, 3, light, null);
    path("M9 -17H19L17 -4L13 -8L8 -5Z", scarlet, ink, 1.5);
  }
  function device() {
    // The arcade cabinet in the canyon doubles as the main menu symbol.
    path("M-22 -27H21L19 -17L16 2L24 9V15H20V28H-20V15H-24V9L-16 2L-19 -17Z", gold);
    box(-17, -22, 34, 21, 3, pine, ink, 2);
    path("M-12 -17H-8V-14H8V-17H12V-5H-12Z", mint, null);
    box(-8, -12, 4, 4, 1, pine, null);
    box(4, -12, 4, 4, 1, pine, null);
    path("M-24 10H24V15H-24Z", rust, ink, 2);
    line("M-11 8V3", ink, 3);
    dot(-11, 2, 4.6, flame, ink, 1.6);
    dot(6, 5, 2.7, pine, null);
    dot(14, 5, 2.7, rust, null);
    box(-14, 17, 28, 8, 1, pine, null);
    line("M-2 21H2", amber, 2);
  }
  function chip() {
    for (let a = 0; a < 360; a += 90)
      place(0, 0, 1, a, () => stroke("M-10 -19V-26M0 -19V-26M10 -19V-26", gold, 4));
    box(-20, -20, 40, 40, 5, enamel);
    box(-18, -18, 36, 36, 4, null, mint, 2);
    box(-12, -12, 24, 24, 3, pine, ink, 2);
    star(0, 0, 10, gold);
  }
  function info(help) {
    dot(0, 0, 26, ivory);
    dot(0, 0, 20, pine, rust, 2);
    if (help) {
      line("M-8 -6C-8 -17 10 -16 8 -6C8 -1 0 -1 0 4", light, 5.5);
      dot(0, 12, 3, flame, null);
    } else {
      line("M-4 -2H0V11M-6 11H6", light, 5.5);
      dot(0, -11, 4, flame, null);
    }
  }
  function compass() {
    dot(0, -25, 6, pine, ink, 6);
    dot(0, -25, 6, null, amber, 3);
    place(0, 3, 1, 0, dial);
    place(0, 3, 1, 32, () => {
      path("M0 -21L7 0L0 21L-7 0Z", light, ink, 2);
      path("M0 -21L7 0H-7Z", flame, null);
      dot(0, 0, 3.4, gold, ink, 2);
    });
  }
  function media(n) {
    // Small, unprinted counterparts of the real media. A pale silhouette
    // separates the two black housings from the playlist's shaded wall.
    const plastic = glaze("#f5efdd", "#b9b8b0", "#7d7b78");
    const black = glaze("#5a5b5c", "#26282b", "#121315");
    const silver = glaze("#b2aea3", "#fff9ea", "#8d9397", "#dedbcf");
    const edge = "#d9d3c6";
    if (n === 0) {
      path("M-21 -25H17L21 -21V17H18V25H-18V17H-21Z", plastic);
      box(-5, -24, 21, 35, 1, black, ink, 1.3);
      for (let y = -20; y < 13; y += 5) line("M-16 " + y + "h6", "#494846", 2.7);
      path("M-6 17H6L0 22Z", "#464648", null);
    } else if (n === 1) {
      path("M-24 -20H24L27 -17V12H23V20H-23V12H-27V-17Z", plastic);
      box(-15, -19, 30, 25, 2, black, ink, 1);
      for (let y = -13; y < 7; y += 5) line("M-24 " + y + "h5M19 " + y + "h5", "#504f4c", 2);
      box(-17, 9, 34, 8, 1, "#939492", "#dad7cc", 1);
      path("M-5 11H5L0 15Z", "#464648", null);
    } else if (n === 2) {
      path("M-23 -18H23Q28 -18 28 -12V8Q28 12 24 12V18H-24V12Q-28 12 -28 8V-12Q-28 -18 -23 -18Z", black, edge, 2.1);
      box(-18, -17, 36, 29, 2, "#191a1c", "#868481", 1);
      for (const y of [-11, -8, -5]) line("M-26 " + y + "h5M21 " + y + "h5", "#b8b6b1", 1.4);
      line("M-23 13H23", "#767575", 1);
    } else if (n === 3) {
      box(-28, -24, 56, 48, 1, "#b7ccdc64", "#ebeef1", 2.4);
      box(-26, -22, 7, 44, 0, "#212228", null);
      for (let y = -19; y < 21; y += 4) line("M-25 " + y + "h4", "#85888c", 1);
      dot(3, 0, 20.5, glaze("#a4bfc8","#ead3ca","#b4b9b7","#c0d0d8","#b3a9bb"), "#332e32", 1.6);
      path("M-15 -6L-9 -14L-1 -5L-4 -1Z M21 6L15 14L7 5L10 1Z", "#ffffff94", null);
      dot(3, 0, 5, "#282b30", "#f0ece6", 1.6);
    } else if (n === 4) {
      path("M-24 -25H19L24 -20V25H-24Z", black, edge, 2.1);
      box(-13, -25, 26, 15, 1, silver, null);
      box(5, -23, 5, 11, 0, "#151618", null);
      box(-16, -7, 32, 31, 1, "#d8d3bf", null);
      line("M-12 1H12M-12 7H12M-12 13H12", "#94928b", 1);
      for (const x of [-21, 18]) box(x, 18, 3, 3, 0, "#9b9994", null);
    } else throw new Error("Unknown After Credits platform: " + n);
  }
  function disc() {
    dot(0, 0, 25, ivory);
    path("M-21 -6Q-19 -14 -12 -18L-6 -7L-9 -3Z M21 6Q19 14 12 18L6 7L9 3Z", enamel, null);
    path("M6 -21L2 -10L6 -9L13 -18Z M-6 21L-2 10L-6 9L-13 18Z", light, null);
    dot(0, 0, 11, pine, ink, 2);
    dot(0, 0, 5, mint, null);
    star(12, -13, 6, light);
  }
  function floppy() {
    path("M-22 -24H15L23 -16V23H-22Z", enamel);
    box(-13, -23, 25, 15, 2, ivory);
    box(3, -21, 5, 10, 1, ink, null);
    box(-16, -2, 32, 24, 2, ivory, ink, 2);
    line("M-9 6H9M-9 13H2", rust, 2.6);
  }
  function sheet() {
    path("M-19 -26H6L20 -12V26H-19Z", ivory);
    path("M6 -26V-12H20Z", enamel, ink, 2.3);
  }
  function globe() {
    dot(0, 0, 25, enamel, ink, 6);
    dot(0, 0, 25, null, ivory, 3.4);
    line("M-23 0H23M-19 -13H19M-19 13H19M0 -24C-14 -12 -14 12 0 24C14 12 14 -12 0 -24", light, 2.8);
  }
  function screen() {
    box(-26, -21, 52, 37, 6, gold);
    box(-21, -16, 42, 27, 3, pine, null);
    stroke("M-12 22H12", gold, 4);
  }
  function author() {
    path("M-22 22Q-21 3 0 3Q21 3 22 22Q0 31 -22 22Z", scarlet);
    dot(0, -10, 13, ivory);
    path("M-9 6L0 19L9 6L0 9Z", pine, null);
  }
  function check() {
    stroke("M-21 -1L-6 14L22 -16", mint, 8);
  }
  function sound() {
    path("M-25 -9H-16L-1 -21V21L-16 9H-25Z", ivory);
    stroke("M9 -10Q17 0 9 10M18 -18Q33 0 18 18", mint, 4);
  }
  function page(lines) {
    sheet();
    line(lines, pine);
  }
  function direction(id) {
    const angle = { U: 0, R: 90, D: 180, L: 270, P: 0 }[id.at(-1)];
    place(0, 0, 1, angle, () => {
      if (id.startsWith("input_BTN")) {
        for (let a = 0; a < 360; a += 90)
          place(0, 0, 1, a, () => {
            dot(0, -17, 11, a ? pine : scarlet, ink, 5);
            dot(0, -17, 10, null, a ? ivory : amber, 3);
          });
      } else if (id.startsWith("input_DPAD")) {
        path("M-10 -26H10V-10H26V10H10V26H-10V10H-26V-10H-10Z", ivory);
        path("M-9 0H9V-21H-9Z", flame, null);
        path("M-5 -9L0 -16L5 -9Z", ink, null);
        dot(0, 1, 4, pine, null);
      } else {
        const push = id.endsWith("-P");
        dot(0, 0, 25, pine, ink, 6);
        dot(0, 0, 25, null, ivory, 3);
        dot(0, push ? 0 : -9, 14, push ? scarlet : enamel);
        if (push) line("M0 -7V7M-5 2L0 7L5 2", light, 3);
        else path("M-7 -6L0 -15L7 -6Z", light, null);
      }
    });
  }
  function shoulder(id) {
    const left = id[6] === "L", trigger = id[7] === "T";
    // Custom letter strokes keep L/R bindings unambiguous across fonts.
    g.save();
    if (!left) g.scale(-1, 1);
    path(trigger ? "M-13 -21Q-20 -17 -16 3L-10 21Q0 30 15 21L20 -17Q11 -26 -13 -21Z"
      : "M-27 15Q-27 -14 -12 -16H25V15Z", trigger ? enamel : ivory);
    g.restore();
    line(left ? "M-5 -8V8H6" : "M-5 8V-8H1C9 -8 9 1 1 1H-5M0 1L7 8", trigger ? light : ink, 4.4);
  }
  function battery(id) {
    const charging = id === "battery-charging";
    const level = charging ? 0 : id === "battery-full" ? 100 : Number(id.slice(8));
    box(20, -7, 9, 14, 3, gold);
    box(-27, -14, 51, 28, 5, ivory);
    box(-22, -9, 41, 18, 2, pine, null);
    if (charging) path("M4 -22L-12 3H-4L-7 22L11 -3H2Z", gold, ink, 2);
    else box(-20, -7, 37 * level / 100, 14, 1, level < 40 ? flame : mint, null);
  }
  function menu(id) {
    if (id.startsWith("battery-")) return battery(id);
    if (/^input_(BTN|DPAD|STCK)-[UDLRP]$/.test(id)) return direction(id);
    switch (id) {
      case "retroarch": return device();
      case "settings": return gear();
      case "favorites": return heart();
      case "history": return compass();
      case "Libretro - Pad": return pad();
      case "folder": return bag();
      case "core": return chip();
      case "menu_info": return info(false);
      case "menu_override": return sliders(false);
      case "menu_power": return power();
      case "lakka":
        path("M-25 -13L0 1L25 -13L0 23Z", ivory);
        path("M-25 -13L0 -23L25 -13L0 1Z", enamel);
        return star(0, -12, 7);
      case "menu_exit":
        box(-22, -25, 32, 50, 3, enamel, amber, 3);
        return stroke("M-5 0H25M14 -11L25 0L14 11", ivory, 5);
      case "menu_shutdown":
        dot(0, 0, 26, scarlet);
        return place(0, 0, .67, 0, power);
      case "menu_help": return info(true);
      case "menu_apply_cog": gear(); return badge(check);
      case "menu_apply_toggle":
        box(-27, -14, 54, 28, 14, enamel);
        dot(-12, 0, 9, ivory);
        return badge(check);
      case "menu_mixer": return sliders(true);
      case "setting": return place(0, 0, .84, 22.5, gear);
      case "subsetting": return place(0, 0, .80, 0, () => sliders(false));
      case "core-options": chip(); return badge(gear);
      case "core-infos": chip(); return badge(() => info(false));
      case "core-disk-options": disc(); return badge(gear);
      case "core-input-remapping-options": pad(); return badge(gear);
      case "core-shader-options": screen(); star(-4, -3, 11, mint); return badge(gear);
      case "core-cheat-options":
        stroke("M-19 21L8 -6", ivory, 7);
        star(12, -12, 17, amber);
        star(-13, -17, 7, mint);
        return star(17, 9, 7);
      case "menu_drivers":
        stroke("M0 -16V-25M-10 -16V-25M10 -16V-25M0 6V24", amber, 4);
        path("M-19 -16H19V-6Q19 9 0 10Q-19 9 -19 -6Z", ivory);
        return line("M-10 -9H10", rust, 3);
      case "default":
        place(-4, -3, .9, -12, pad);
        return star(18, 15, 10);
      case "default-content":
        path("M-21 -23H21V23H-21Z", gold);
        box(-16, -22, 32, 30, 2, pine, null);
        star(0, -7, 11, mint);
        return line("M-7 16H7", rust, 4);
      case "favorites-content": return place(0, 0, .85, -9, heart);
      case "add-favorite": heart(); return badge(plus);
      case "add": return plus();
      case "menu_add": bag(); return badge(plus);
      case "menu_check": return check();
      case "close": return stroke("M-16 -16L16 16M16 -16L-16 16", scarlet, 8);
      case "arrow": return stroke("M10 -19L-10 0L10 19", ivory, 8);
      case "undo": return stroke("M-23 -6H6Q22 -6 22 10V18M-10 -19L-23 -6L-10 7", gold, 6);
      case "reload":
        stroke("M19 -13A23 23 0 1 0 22 4", ivory, 6);
        return path("M7 -11L23 -9L21 -25Z", scarlet, ink, 2);
      case "pointer": return path("M-18 -28L23 5L5 7L16 23L5 29L-6 11L-18 24Z", ivory);
      case "cursor":
        dot(0, 0, 15, null, gold, 4);
        return stroke("M0 -26V-10M-26 0H-10M10 0H26M0 10V26", ivory, 4);
      case "clock":
        dial();
        line("M0 -12V0L9 6", light, 4);
        return dot(0, 0, 3, flame, null);
      case "menu_latency":
        line("M-6 -28H6", amber, 6);
        place(0, 3, .94, 0, dial);
        return path("M-1 7L-4 1L14 -9Z", flame, null);
      case "menu_user": return author();
      case "menu_achievements":
        path("M-17 -4L-20 27L-3 18L0 2L3 18L20 27L17 -4Z", scarlet);
        dot(0, -6, 20, gold);
        dot(0, -6, 14, pine, rust, 2);
        return star(0, -6, 11, ivory);
      case "achievement-list":
        stroke("M-16 -13H-26Q-26 4 -11 4M16 -13H26Q26 4 11 4M0 4V22M-11 23H11", amber, 4);
        path("M-19 -21H19Q18 8 0 12Q-18 8 -19 -21Z", ivory);
        return star(0, -7, 10, rust);
      case "menu_brightness":
        dot(0, 0, 14, gold);
        for (let a = 0; a < 360; a += 45)
          place(0, 0, 1, a, () => stroke("M0 -26V-19", light, 4));
        return;
      case "menu_privacy":
        stroke("M-14 -5V-13C-14 -30 14 -30 14 -13V-5", ivory, 6);
        box(-21, -7, 42, 31, 5, gold);
        dot(0, 5, 5, pine, null);
        return line("M0 5V15", pine, 5);
      case "menu_notifications":
        dot(0, 18, 7, scarlet);
        path("M-24 14Q-17 6 -17 -3Q-17 -20 0 -20Q17 -20 17 -3Q17 6 24 14Z", gold);
        dot(0, -22, 4, amber, null);
        return line("M-11 3Q-12 -7 -8 -10", light, 3);
      case "menu_playlist":
        line("M-9 -16H22M-9 0H22M-9 16H22", light, 5);
        for (const y of [-16, 0, 16]) dot(-21, y, 5, y ? gold : scarlet);
        return;
      case "file": return page("M-10 -6H10M-10 3H10M-10 12H4");
      case "menu_log": return page("M-11 -11L-6 -6L-11 -1M0 -1H10M-10 9H6");
      case "zip":
        sheet();
        for (let i = 0; i < 6; i++) box(-8 + i % 2 * 6, -25 + 5 * i, 7, 5, 0, pine, null);
        return box(-7, 6, 11, 12, 2, flame, ink, 2);
      case "rename":
        sheet();
        return path("M-5 18L-3 6L19 -16L28 -7L6 15Z", scarlet);
      case "database":
        for (const y of [9, -5, -19])
          place(0, y, 1, 0, () => path("M-22 0Q0 -12 22 0V11Q0 23 -22 11Z", y < -5 ? gold : enamel));
        return line("M-18 -17Q0 -10 18 -17", rust, 2);
      case "menu_saving": return floppy();
      case "savestate": floppy(); return badge(() => stroke("M0 -16V15M-12 4L0 16L12 4", gold, 7));
      case "loadstate": floppy(); return badge(() => stroke("M0 -15V16M-12 -4L0 -16L12 -4", mint, 7));
      case "disc": return disc();
      case "run": return path("M-15 -24L24 0L-15 24Z", gold);
      case "resume":
        path("M-23 -21L8 0L-23 21Z", ivory);
        return stroke("M16 -16V16", mint, 7);
      case "menu_pause":
        box(-18, -20, 13, 40, 3, ivory);
        return box(5, -20, 13, 40, 3, ivory);
      case "menu_record":
        dot(0, 0, 24, ivory);
        return dot(0, 0, 16, scarlet, ink, 2);
      case "menu_frameskip": case "menu_rewind":
        return place(0, 0, 1, id === "menu_rewind" ? 180 : 0,
          () => path("M-24 -17L0 0L-24 17Z M0 -17L24 0L0 17Z", ivory));
      case "menu_video": screen(); return path("M-7 -12L11 -3L-7 6Z", mint, null);
      case "menu_osd": screen(); return line("M-14 -8H2M-14 1H14", light, 3.5);
      case "menu_ui": screen(); return line("M-9 -16V10M-9 -6H20", mint, 3);
      case "menu_overlay": screen(); return badge(pad);
      case "menu_quickmenu":
        pad();
        return badge(() => path("M4 -22L-14 4H-5L-8 22L14 -3H4Z", gold, null));
      case "screenshot":
        path("M-26 -14H-13L-8 -21H9L14 -14H26V19H-26Z", ivory);
        dot(0, 2, 12, enamel);
        return star(-2, 0, 6);
      case "image": case "images":
        if (id === "images") place(-2, -3, 1, -14, () => box(-23, -18, 46, 36, 3, gold));
        box(-24, -18, 48, 38, 3, ivory);
        box(-19, -13, 38, 28, 1, pine, null);
        dot(9, -5, 5, amber, null);
        return path("M-19 12L-8 -5L2 9L9 3L19 13Z", mint, null);
      case "movie": case "movies":
        if (id === "movies") place(-2, -3, 1, -12, () => box(-23, -18, 46, 36, 3, gold));
        box(-26, -19, 52, 38, 2, ivory);
        box(-16, -15, 32, 30, 2, pine, null);
        for (let y = -15; y < 15; y += 8)
          for (const x of [-23, 19]) box(x, y, 4, 5, 0, ink, null);
        return path("M-7 -10L11 0L-7 10Z", mint, null);
      case "music": case "musics":
        if (id === "musics") {
          stroke("M-10 14V-13L19 -20V9", gold, 6);
          dot(-17, 14, 9, ivory);
          return dot(12, 9, 9, ivory);
        }
        stroke("M0 14V-22L16 -11", ivory, 7);
        return dot(-8, 14, 10, gold);
      case "menu_audio": return sound();
      case "netplay": globe(); return badge(pad);
      case "menu_network": return globe();
      case "menu_room": author(); return badge(plus);
      case "menu_room_lan":
        stroke("M-18 9V1H18V9M0 0V-12", gold, 4);
        for (const [x, y] of [[0, -16], [-17, 15], [17, 15]]) place(x, y, .48, 0, screen);
        return;
      case "menu_room_relay": globe(); return badge(plus);
      case "menu_updater": globe(); return badge(() => stroke("M0 -16V15M-12 4L0 16L12 4", mint, 7));
      case "wifi":
        stroke("M-25 -8Q0 -30 25 -8M-16 2Q0 -12 16 2M-8 12Q0 4 8 12", ivory, 5);
        return dot(0, 21, 5, mint, ink, 2);
      case "menu_stream":
        for (const a of [0, 180])
          place(0, 0, 1, a, () => stroke("M10 -10Q19 0 10 10M18 -18Q34 0 18 18", ivory, 4));
        return dot(0, 0, 6, scarlet, ink, 2);
      case "bluetooth": return stroke("M-14 -13L14 12L-2 25V-25L14 -12L-14 13", mint, 4.5);
      case "on": case "off":
        box(-28, -15, 56, 30, 15, id === "on" ? enamel : rust);
        return dot(id === "on" ? 13 : -13, 0, 11, ivory, ink, 2);
      case "dialog-slice": return box(-36, -36, 72, 72, 0, "#221f38", null);
      case "key": case "key-hover": return box(-36, -36, 72, 72, 5, id === "key" ? pine : rust, amber, 3);
      case "input_ADC":
        dial();
        return line("M-13 0H-7L-3 -10L3 10L7 0H13", mint, 3.6);
      case "input_BIND_ALL": pad(); return badge(check);
      case "input_LB": case "input_RB": case "input_LT": case "input_RT": return shoulder(id);
      case "input_SELECT":
        box(-27, -14, 54, 28, 14, ivory);
        return line("M-10 0H10", ink, 5);
      case "input_START":
        box(-27, -14, 54, 28, 14, ivory);
        return path("M-5 -8L10 0L-5 8Z", pine, null);
      case "input_LGUN":
        path("M-26 -15H27V-1H-7L-13 19H-26L-20 -4H-26Z", ivory);
        line("M1 0V6H-7M-20 5L-22 14", rust, 3);
        return line("M17 -12V-4", flame, 6);
      case "input_TURBO":
        return path("M6 -26L-18 4H-5L-10 26L19 -4H6Z", gold);
      case "input_MOUSE":
        box(-18, -26, 36, 52, 17, ivory);
        line("M-17 -4H17M0 -26V-5", ink, 3);
        return box(-3, -19, 6, 12, 3, flame, ink, 2);
      default: throw new Error("Unknown After Credits menu icon: " + id);
    }
  }
  return { menu, media };
}

function icon(g, id) {
  g.save();
  kit(g).menu(id);
  g.restore();
}

function content(g, n) {
  g.save();
  kit(g).media(n);
  g.restore();
}

module.exports = { icon, content };
