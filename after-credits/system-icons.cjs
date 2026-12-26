"use strict";

// Secondary XMB icons use the same material and projection as the main tabs.
// All geometry is in the renderer's 100-unit square, including the small badges.
module.exports = function systemIcons(id, kit) {
  const {
    g,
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
    block,
    wear,
    inset,
    stud,
    ball,
    M,
    gear,
    ring,
    vine,
    cog,
    cpu,
    controller,
    cinema,
    monitor,
    hardware,
    update,
  } = kit;

  function star(x, y, radius) {
    return pol(
      Array.from({ length: 10 }, (_, j) => {
        const t = (Math.PI * j) / 5;
        const r = j % 2 ? radius * 0.51 : radius;
        return [x + r * Math.sin(t), y - r * Math.cos(t)];
      }),
    );
  }

  function smaller(draw, x, y, scale) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    draw();
    g.restore();
  }

  function options(draw, detail = "gear") {
    smaller(draw, 1, 2, 0.9);
    if (detail === "gear") {
      const teeth = gear(70, 69, 20);
      teeth.addPath(circle(70, 69, 8));
      block(circle(70, 69, 17), "dark", 4, 1.4);
      block(teeth, "gold", 2.4, 1.65, 0, "evenodd");
      line(circle(70, 69, 8.6), "#fff0bc", 1.35);
    } else {
      block(circle(70, 69, 19.5), "chalk", 4, 1.75);
      inset(circle(70, 69, 15.8));
      fill(circle(70, 69, 15.6), grad(70, 53, 70, 84, "#246eaa", "#102442"));
      block(circle(69, 59.8, 2.7), "chalk", 1.2, 0.8);
      block("M64 65H72V75H75V78H63V75H66V69H64Z", "chalk", 1.2, 0.8);
    }
  }

  function trophy() {
    block("M25 21H8Q9 48 32 49L30 42Q17 41 16 28H26Z M67 21H84Q83 48 60 49L62 42Q75 41 76 28H66Z", "gold", 4);
    block("M41 49H51V62L63 70H29L41 62Z", "gold", 5);
    block(rect(23, 68, 46, 13, 2), "dark", 6);
    block(rect(30, 71, 32, 7, 1), "brass", 1.4, 1);
    const cup = "M22 14H70C69 43 62 56 46 56C30 56 23 43 22 14Z";
    block(cup, "gold", 6.5, 2.6);
    wear(cup, 0.72);
    block(rect(19, 12, 54, 7, 1.6), "gold", 2.5, 1);
    block(star(46, 35, 12.6), "red", 2, 1.2);
    vine(28, 13, 14, 14);
    M(63, 80, 14, 5);
  }

  function favorite() {
    const heart = "M46 81L16 51C-6 28 24 0 46 24C68 0 98 28 76 51Z";
    block(heart, "brass", 8.1, 1.7, 2);
    block(heart, "red", 2, 3.65);
    wear(heart, 0.84);
    line("M15 37Q14 25 25 22", "#ffcb89", 2.4);
    vine(66, 17, 15, 13, 0.24);
    M(27, 62, 10, 5, 0.89);
    if (id === "add-favorite") {
      block(circle(71, 67, 19), "teal", 5);
      block("M67 54H74V63H83V70H74V79H67V70H58V63H67Z", "chalk", 2.2, 1.05);
    }
  }

  function battery(level) {
    block(rect(77, 36, 11, 21, 2), "steel", 4, 1.4);
    block(rect(7, 25, 72, 43, 5.5), "chalk", 6, 2.2);
    inset(rect(13, 31, 60, 31, 2));
    if (level === "charging") {
      block("M44 21H61L47 41H61L32 74L39 52H26Z", "gold", 2.3, 1.68);
    } else {
      const count = level === "full" ? 5 : Number(level) / 20;
      const color = count === 1 ? "red" : count === 2 ? "gold" : "mint";
      const cells = rect(16, 34, 8.5, 24.5, 1.2);
      for (let j = 1; j < count; ++j) cells.addPath(rect(16 + j * 11.4, 34, 8.5, 24.5, 1.2));
      block(cells, color, 1.8, 1.6, 0, "nonzero", 0.28);
    }
    vine(17, 26, 13, 8);
    M(68, 68, 12, 4);
  }

  function bluetooth() {
    block(rect(18, 8, 57, 78, 28), "blue", 7.3, 3.6);
    const rune = "M28 29L61 59L43 75V18L61 34L28 64";
    shift(2, 2, () => line(rune, ink, 7));
    line(rune, "#bddde7", 6);
    line(rune, "#fff6d5", 3);
    vine(29, 15, 12, 14, -0.57);
    M(62, 81, 11, 6, -0.66);
  }

  function cheat() {
    block("M10 73L54 29L63 38L19 82Z", "steel", 5, 1.8);
    block("M10 73L25 58L34 67L19 82Z", "red", 2, 1.6);
    block(star(60, 31, 24), "gold", 5.7, 2);
    block(star(21, 26, 10), "teal", 3, 1.2);
    block(star(72, 66, 12), "chalk", 3.7, 1.4);
    vine(47, 26, 10, 7, -0.35);
    M(20, 66, 10, 5, -0.9);
  }

  function shader() {
    monitor(false);
    inset(rect(13, 20, 65, 38, 4), true);
    for (let i = 0; i < 3; ++i) {
      block(rect(22 + i * 16, 26, 11, 25, 1.5), ["red", "mint", "blue"][i], 1.4, 1.44);
    }
    for (let y = 28; y < 52; y += 3) box(20, y, 50, 0.7, "#1c203c99");
  }

  function database() {
    for (let j = 2; j >= 0; --j) {
      const y = 20 + j * 19;
      const row = pathOf("M16 " + y + "c0 -14 60 -14 60 0v15c0 14 -60 14 -60 0Z");
      block(row, j === 0 ? "gold" : "teal", 5.2, 2);
      wear(row, 0.48);
      ball(24, y + 13, 1.98, j === 0 ? "red" : "gold");
      for (let x = 56; x <= 68; x += 4) line("M" + x + " " + (y + 22 - (x - 56) * 0.36) + "v-6", ink, 1.25);
    }
    block("M16 20C16 6 76 6 76 20C76 34 16 34 16 20Z", "gold", 1.82, 1.24);
    vine(28, 12.5, 16, 17, -0.24);
    M(69, 80, 13, 7, -0.45);
  }

  function cartridge() {
    const shell = "M19 11H72L79 18V82H13V17Z";
    block(shell, "steel", 7.5, 2.7);
    wear(shell, 0.79);
    inset(rect(21, 18, 50, 42, 3), true);
    smaller(hardware, 22, 16.8, 0.49);
    for (let j = 0; j < 3; j++) box(31, 65 + 4 * j, 30, 1.92, "#242132", 0.83);
    stud(19, 75, 2.1, "iron");
    stud(73, 75, 2.1, "iron");
    vine(28, 12, 15, 13);
    M(66, 82, 14, 5);
  }

  function disc() {
    block(ring(46, 46, 37, 8.2), "steel", 5.54, 2.3, 0, "evenodd");
    const reflection = ring(46, 46, 34.8, 13);
    g.save();
    g.clip(reflection, "evenodd");
    fill(reflection, grad(13, 13, 82, 84, "#bbb2b4", "#a9e3ed", "#71849d", "#dbc3be", "#9eb2c7"));
    for (let j = 0; j < 2; ++j) {
      g.save();
      g.translate(46, 46);
      g.rotate(Math.PI * j);
      fill("M0 0L-39 -24L-16 -38Z", grad(-36, -21, -19, -38, "#f7b487", "#f7ea9f", "#93dfd4", "#d699cc"));
      fill("M0 0L28 -37L39 -26Z", "#effffa9f");
      g.restore();
    }
    for (let r = 15; r < 35; r += 1.35) line(circle(46, 46, r), "#24405f44", 0.28);
    g.restore();
    block(ring(46, 46, 14, 7.76), "brass", 1.2, 1.2, 0, "evenodd");
    vine(24, 17, 14, 12, -0.67);
    M(71, 72, 14, 6, -0.77);
  }

  function folder() {
    block("M10 74V19Q10 15 14 15H36L44 24H78Q83 24 83 29V74Z", "brass", 6.1, 2);
    block(rect(16, 29, 61, 43, 3), "chalk", 2, 1.25);
    const flap = "M7 39Q7 36 11 36H82Q86 36 86 39L80 76H13Z";
    block(flap, "gold", 5, 2.45);
    wear(flap, 1);
    inset(rect(19, 45, 28, 10, 1.25));
    box(20, 46, 26, 8, "#fbe3af", 0.81);
    line("M24 50H42", "#8e6445", 1.3);
    vine(21, 16, 13, 12);
    vine(72, 37, 16, 17);
    M(26, 76, 11, 5);
  }

  function history() {
    block(circle(47, 47, 33), "brass", 6.8, 2.1);
    inset(circle(47, 47, 28), true);
    for (let j = 0; j < 12; ++j) {
      const a = (j * Math.PI) / 6;
      dot(47 + 23 * Math.cos(a), 47 + 23 * Math.sin(a), j % 3 ? 1 : 1.78, "#ffda8d");
    }
    block("M44 27H49V46L61 53L58 58L44 49Z", "chalk", 2.44, 1.13);
    block("M77 34A32 32 0 0 0 20 30L29 32L8 46L7 22L14 26A40 40 0 0 1 85 32Z", "gold", 3.2, 1.4);
    ball(46.5, 47, 3.49);
    M(67, 73, 13, 8, -0.72);
    vine(31, 13.7, 13, 7, -0.36);
  }

  function landscape() {
    if (id === "images") block("M8 23L72 8L85 61L21 76Z", "gold", 4.2, 2);
    const print = rect(11, 21, 70, 56, 2.55);
    block(print, "chalk", 5.5, 2.1);
    wear(print, 0.68);
    const scene = rect(17, 27, 58, 39, 1.5);
    inset(scene);
    clip(scene, () => {
      fill(scene, grad(45, 27, 45, 66, "#183a73", "#8480ac", "#ffd293"));
      dot(59, 39, 6.64, "#ffe193");
      fill("M16 61L34 35L56 61L69 45L78 62V67H16Z", "#314464");
      fill("M26 47L34 35L45 48L35 44L33 47L30 44Z", "#f6dec1");
      fill("M15 52L35 63L56 49L76 61V67H15Z", "#217674");
      fill("M16 59L31 54L50 64L66 59L77 65V68H16Z", "#174655");
    });
    vine(21, 22, 16, 14);
    M(71, 77, 13, 5);
  }

  function lakka() {
    block("M8 30L46 13L84 30L46 80Z", "chalk", 7.35, 2.18);
    block("M8 30L46 13L84 30L46 52Z", "teal", 1.4, 1.47);
    block(star(46, 31, 12), "gold", 1.74, 1.31);
    vine(24, 24, 13, 9, -0.46);
    M(64, 56, 11, 7, -1.2);
  }

  function state(save) {
    const disk = "M13 11H64L75 22V78H13Z";
    block(disk, save ? "blue" : "teal", 6.55, 2.26);
    wear(disk, 0.8);
    block(rect(26, 11, 33, 25, 1.77), "steel", 1.6, 1.12);
    inset(rect(46, 14, 8, 18, 0.76));
    inset(rect(20, 43, 48, 34, 1.6));
    box(21, 44, 46, 32, "#ffe6b7", 1.2);
    box(21, 44, 46, 6, "#bb563e");
    for (let j = 0; j < 3; j++) box(25, 55 + j * 7, 23, 1.7, "#967962");
    vine(19, 12, 12, 15);
    M(27, 78, 14, 4);
    block(circle(69, 65, 20.25), "dark", 4, 2.34);
    line(circle(69, 65, 18.37), "#d69d64", 1.2);
    const arrow = save ? "M64 51H73V65H81L68.5 79L56 65H64Z" : "M64 79H73V65H81L68.5 51L56 65H64Z";
    block(arrow, save ? "gold" : "mint", 2.34, 1.53);
  }

  function music(pair) {
    if (pair) {
      block("M27 67V21L77 10V57H68V29L36 36V67Z", "gold", 6, 1.64);
      block("M35 64C38 77 14 87 9 74C5 61 30 51 35 64Z", "chalk", 5.4, 2.2);
      block("M76 54C80 67 55 77 51 64C47 51 72 41 76 54Z", "teal", 5.4, 2.2);
      vine(36, 20, 14, 13, -0.22);
      M(66, 68, 11, 6, -0.28);
    } else {
      block("M41 69V11H52C54 24 83 21 73 50C71 38 62 37 52 34V69Z", "teal", 6.8, 2.2);
      block("M51 64C58 81 20 94 17 74C14 57 45 49 51 64Z", "gold", 6, 2.43);
      vine(47, 13, 11, 16, 0.14);
      M(26, 61, 10, 5, -0.58);
    }
  }

  function netplay() {
    smaller(update, 0, 0, 0.91);
    smaller(controller, 43, 43, 0.54);
  }

  function reload() {
    block("M62 23A28 28 0 1 0 73 50L83 50A38 38 0 1 1 69 15L78 7L81 35L53 32Z", "teal", 7.5, 2.3);
    block("M78 7L81 35L53 32Z", "gold", 2.2, 1.67);
    vine(25, 16, 14, 12, -0.63);
    M(54, 82, 13, 6, -0.24);
  }

  function paper(rename) {
    const sheet = "M19 11H54L73 29V81H19Z";
    block(sheet, "chalk", 6.3, 1.91);
    wear(sheet, 0.76);
    block("M53 11L73 30H53Z", "steel", 2.38, 1.1);
    if (rename) {
      for (let j = 0; j < 4; ++j) box(29, 34 + 8.7 * j, 29 - j * 4, 3.3, "#816252", 0.69);
      block("M38 61L72 27L85 40L51 74L34 78Z", "gold", 3.77, 1.47);
      block("M67 32L75 24L88 37L80 45Z", "red", 2.51, 1.44);
      block("M62 37L67 32L80 45L75 50Z", "steel", 1.69, 0.86);
      fill("M38 61L51 74L34 78Z", "#ffe4b2");
      fill("M36 70L42 76L34 78Z", ink);
      line("M44 65L67 42", "#ffffc3", 1.37);
    } else {
      inset(rect(32, 13, 17, 47, 1));
      const teeth = rect(33, 14, 8.53, 4.8, 0.54);
      for (let j = 1; j < 8; ++j) teeth.addPath(rect(33 + (j % 2) * 6.49, 14 + j * 5, 8.53, 4.8, 0.54));
      block(teeth, "gold", 0.9, 0.89);
      block(rect(31, 51, 19, 11, 2), "steel", 2.45, 1.4);
      block(rect(34, 57, 13, 16, 2.19), "red", 2.3, 1.4);
      inset(rect(37, 64, 7, 5.4, 1));
    }
    vine(24, 12, 11, 17);
    M(66, 81, 11, 6);
  }

  function camera() {
    block(rect(16, 20, 13, 8, 1.8), "red", 2.42, 1.14);
    const body = "M9 27H30L35 17H57L62 27H83V75H9Z";
    block(body, "chalk", 7.31, 2.64);
    wear(body, 0.86);
    block(rect(9, 37, 74, 30, 2.2), "dark", 2, 1.85);
    for (let x = 14; x < 24; x += 3) box(x, 41, 1.13, 20, "#837565", 0.5);
    block(circle(46, 50, 20), "steel", 3.41, 2.12);
    inset(circle(46, 50, 15.58));
    dot(46, 50, 13.95, grad(39, 38, 53, 62, "#69d9d3", "#103b60", "#141733"));
    dot(46, 50, 7.87, ink);
    dot(40, 43, 3.8, "#e5fffecd");
    dot(50, 55, 1.87, "#60b8cd");
    ball(73, 32, 2.17);
    vine(42, 18, 12, 9);
    M(70, 75, 15, 5);
  }

  function undo() {
    block("M36 32H53Q83 32 83 62V74H68V62Q68 46 53 46H36V62L9 39L36 16Z", "gold", 7.56, 2.1);
    vine(47, 32, 13, 7);
    M(75, 74, 13, 6);
  }

  function wifi() {
    block("M7 32Q46 -2 85 32L78 41Q46 14 14 41Z", "chalk", 5.77, 1.67);
    block("M20 47Q46 24 72 47L65 56Q46 40 27 56Z", "teal", 5.77, 1.67);
    block("M32 62Q46 49 60 62L53 70Q46 65 39 70Z", "chalk", 4.7, 1.53);
    block(circle(46, 79, 6.65), "teal", 4.32, 2.18);
    vine(27, 20, 14, 10, -0.4);
    M(66, 46, 10, 4, 0.66);
  }

  switch (id) {
    case "achievement-list":
      trophy();
      break;
    case "add-favorite":
    case "favorites":
      favorite();
      break;
    case "favorites-content":
      smaller(favorite, 5, 5, 0.89);
      break;
    case "battery-20":
    case "battery-40":
    case "battery-60":
    case "battery-80":
    case "battery-full":
    case "battery-charging":
      battery(id.slice(8));
      break;
    case "bluetooth":
      bluetooth();
      break;
    case "core-cheat-options":
      cheat();
      break;
    case "core-disk-options":
      options(disc);
      break;
    case "core-infos":
      options(cpu, "info");
      break;
    case "core-input-remapping-options":
      options(controller);
      break;
    case "core-options":
      options(cpu);
      break;
    case "core-shader-options":
      options(shader);
      break;
    case "database":
      database();
      break;
    case "default":
      controller();
      break;
    case "default-content":
      cartridge();
      break;
    case "disc":
      disc();
      break;
    case "folder":
      folder();
      break;
    case "history":
      history();
      break;
    case "image":
    case "images":
      landscape();
      break;
    case "lakka":
      lakka();
      break;
    case "loadstate":
      state(false);
      break;
    case "movie":
      cinema();
      break;
    case "music":
      music(false);
      break;
    case "musics":
      music(true);
      break;
    case "netplay":
      netplay();
      break;
    case "reload":
      reload();
      break;
    case "rename":
      paper(true);
      break;
    case "savestate":
      state(true);
      break;
    case "screenshot":
      camera();
      break;
    case "subsetting":
      smaller(cog, 6, 6, 0.88);
      break;
    case "undo":
      undo();
      break;
    case "wifi":
      wifi();
      break;
    case "zip":
      paper(false);
      break;
    default:
      return false;
  }
  return true;
};
