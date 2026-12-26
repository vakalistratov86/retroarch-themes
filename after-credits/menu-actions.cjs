// After Credits action and settings pictograms. Leave a margin for the
// extruded edge, including when a badge sits over the lower right corner.
module.exports = function menuActions(id, kit) {
  const {
    g,
    ink,
    circle,
    rect,
    pathOf,
    line,
    box,
    block,
    wear,
    inset,
    stud,
    ball,
    M,
    arrow,
    ring,
    vine,
    cog,
    controller,
    update,
  } = kit;

  function cast(path, material, depth = 7, bevel = 2, aging = 0.9) {
    block(path, material, depth, bevel);
    wear(path, aging);
  }

  // Widen open paths before shading so both sides of the stroke have a bevel.
  function bar(path, width, material, depth = 4) {
    block(pathOf(path).stroke({ width, cap: 1, join: 1 }), material, depth, Math.min(2, width / 4));
  }

  function smaller(x, y, scale, paint) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    paint();
    g.restore();
  }

  function disc(material, rim) {
    cast(circle(46, 46, 35), material, 8, 2.85);
    block(ring(46, 46, 35, 29.5), rim, 1.8, 1.32, 0, "evenodd");
    vine(24, 21, 14, 14, -0.75, 4);
    M(68, 73, 12, 6, -0.72);
  }

  function badge(mark) {
    const color = { check: "green", plus: "red", bolt: "blue" }[mark];
    block(circle(69, 68, 19.5), "brass", 4.5, 1.55);
    block(circle(69, 68, 17), color, 1.7, 1.7);
    if (mark === "check") {
      bar("M58 67L66 74L79 60", 5.3, "chalk", 1.35);
    } else if (mark === "plus") {
      block("M66 56H72V65H81V71H72V80H66V71H57V65H66Z", "chalk", 1.4, 1);
    } else {
      block("M71 53L57 70H66L64 82L81 64H72L75 53Z", "gold", 1.4, 1);
    }
  }

  function person() {
    cast("M13 78Q12 56 32 49Q46 60 60 49Q80 56 79 78Q46 87 13 78Z", "red");
    block("M31 50Q46 60 61 50L46 65Z", "steel", 1.6, 1);
    cast(circle(46, 28, 19), "chalk", 6, 3.3, 0.42);
    vine(24, 55, 13, 14, -0.72, 4);
    M(68, 79, 10, 5, -0.12);
  }

  function terminalDisplay() {
    block(rect(38, 63, 16, 16, 2), "steel", 4);
    block(rect(24, 76, 44, 6, 2), "chalk", 4, 1.3);
    cast(rect(7, 14, 77, 54, 6), "chalk", 8, 2.8);
    inset(rect(13, 20, 65, 38, 3.5), true);
    for (let j = 0; j < 5; j++) box(19 + j * 3.4, 61, 1.6, 3.8, ink, 0.75);
    ball(72, 63, 1.48);
    vine(21, 15, 19, 16, -0.07);
    M(73, 68, 12, 7, -0.14);
  }

  function powerSymbol() {
    bar("M31 22A30 30 0 1 0 61 22", 11, "chalk", 7);
    cast(rect(40, 8, 12, 41, 5.5), "red", 5.2, 2.4, 0.5);
    vine(22, 31, 12, 11, -0.82, 4);
    M(68, 70, 13, 8, -0.67);
  }

  function networkNode(x, y, color) {
    block(rect(x - 15, y - 10, 30, 20, 2.3), "chalk", 4.2, 1.4);
    block(rect(x - 12, y - 7, 24, 13, 1.6), color, 1.3, 1.2);
    block(rect(x - 9, y + 12, 18, 3.7, 0.9), "steel", 1.7, 0.86);
  }

  switch (id) {
    case "menu_achievements": {
      cast("M24 45L15 82L29 75L38 85L46 50L55 85L64 75L77 82L68 45Z", "red", 5);
      cast(circle(46, 36, 28), "gold", 6.7, 2.25);
      inset(circle(46, 36, 21), true);
      block("M46 17L51 29L65 30L54 39L58 53L46 46L34 53L38 39L27 30L41 29Z", "gold", 3.2, 1.28);
      vine(27, 16, 13, 16, -0.68, 4);
      M(66, 55, 11, 6, -0.84);
      break;
    }
    case "menu_add":
      cast("M9 22Q9 18 13 18H36L43 26H78Q82 26 82 30V72H9Z", "brass", 5);
      block(rect(15, 31, 60, 33, 1), "chalk", 2);
      cast("M8 38H84L77 76H14Z", "gold", 5);
      vine(22, 19, 15, 14);
      M(28, 75, 10, 5);
      badge("plus");
      break;
    case "menu_apply_cog":
      smaller(0, 0, 0.91, cog);
      badge("check");
      break;
    case "menu_apply_toggle":
      cast(rect(8, 22, 75, 41, 20.5), "steel", 7, 2.5);
      inset(rect(13, 27, 65, 31, 15.5), true);
      block(circle(29, 42, 13.3), "chalk", 3, 2.65);
      vine(23, 24, 15, 11, -0.31, 4);
      badge("check");
      break;
    case "menu_brightness":
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4;
        const ray = rect(-3.9, -38, 7.8, 13, 3);
        block(
          ray.transform({
            a: Math.cos(a),
            b: Math.sin(a),
            c: -Math.sin(a),
            d: Math.cos(a),
            e: 46,
            f: 46,
          }),
          "chalk",
          4,
          1.52,
        );
      }
      cast(circle(46, 46, 20.6), "gold", 6, 3.46);
      vine(35, 30, 11, 9, -0.51, 4);
      M(59, 62, 9, 3, -0.5);
      break;
    case "menu_check": {
      const tick = pathOf("M14 47L36 68L78 23").stroke({ width: 15, cap: 1, join: 1 });
      cast(tick, "mint", 7.5, 2.35);
      vine(20, 43, 13, 9, 0.68, 4);
      M(54, 59, 12, 6, -0.9);
      break;
    }
    case "menu_exit":
      cast(rect(12, 11, 44, 70, 3), "chalk", 6, 1.95);
      inset(rect(18, 17, 33, 58, 1));
      block("M18 17L41 22V72L18 76Z", "teal", 2.4, 1.85);
      ball(33, 49, 2.5, "gold");
      block("M40 39H64V26L86 45L64 65V52H40Z", "red", 5, 1.75);
      vine(24, 12, 16, 19);
      M(46, 81, 12, 5);
      break;
    case "menu_help":
      disc("blue", "chalk");
      bar("M34 36C34 18 62 19 58 36C56 44 45 42 45 52", 8.3, "chalk", 2.4);
      block(circle(45, 64, 4.8), "chalk", 2.25, 1.43);
      break;
    case "menu_log":
      cast("M17 10H55L75 29V82H17Z", "chalk");
      block("M54 10L75 30H54Z", "steel", 2.33, 1.1);
      bar("M29 30L39 40L29 50", 5, "blue", 1.35);
      block(rect(45, 46, 17, 5, 1), "teal", 1.7, 0.9);
      for (const [y, w] of [
        [58, 36],
        [67, 25],
      ])
        box(27, y, w, 3, "#73544a", 1);
      vine(25, 12, 13, 17, 0.04);
      M(67, 81, 13, 6);
      break;
    case "menu_mixer":
      for (const [x, y, color] of [
        [22, 58, "teal"],
        [46, 28, "red"],
        [70, 49, "gold"],
      ]) {
        block(rect(x - 3.7, 12, 7.4, 68, 2), "steel", 5, 1.53);
        block(circle(x, y, 10.6), "chalk", 4, 1.6);
        block(circle(x, y, 7.3), color, 1.5, 2.14);
      }
      vine(23, 14, 10, 10, 0, 4);
      M(65, 43, 10, 6, -0.49);
      break;
    case "menu_network":
      bar("M12 32Q46 0 80 32", 10.3, "teal", 6);
      bar("M23 47Q46 25 69 47", 10.3, "chalk", 5);
      bar("M34 61Q46 50 58 61", 9.5, "teal", 5);
      block(circle(46, 75, 6.8), "gold", 4, 2.4);
      vine(28, 18, 14, 10, -0.52, 4);
      M(65, 46, 9, 5, 0.43);
      break;
    case "menu_notifications":
      block(circle(46, 70, 10), "red", 4, 2.34);
      block(ring(46, 17, 9.5, 4.8), "brass", 3, 1.2, 0, "evenodd");
      cast("M13 68Q22 57 22 44C22 8 70 8 70 44Q70 57 79 68Z", "gold", 8, 2.66);
      block(rect(12, 62, 68, 8, 3), "brass", 2, 1.55);
      line("M30 46Q30 34 36 30", "#fff7b4", 2.33);
      vine(31, 26, 13, 14, -0.84, 4);
      M(68, 68, 12, 6);
      break;
    case "menu_osd":
      terminalDisplay();
      for (const [y, w, c] of [
        [27, 25, "#ffd377"],
        [37, 46, "#ffefce"],
        [47, 36, "#ffefce"],
      ]) {
        box(21, y + 1, w, 5, ink, 1);
        box(21, y, w, 4, c, 1);
      }
      break;
    case "menu_overlay":
      terminalDisplay();
      smaller(37, 45, 0.6, controller);
      break;
    case "menu_override":
      cast(rect(12, 14, 69, 24, 4), "steel", 6, 1.7);
      cast(rect(12, 53, 69, 24, 4), "steel", 6, 1.7);
      for (const [x, y, color] of [
        [26, 26, "red"],
        [64, 65, "teal"],
      ]) {
        inset(rect(17, y - 7, 58, 14, 6.5));
        block(circle(x, y, 9.4), color, 2.67, 2);
      }
      vine(65, 15, 14, 11);
      M(26, 77, 13, 5);
      break;
    case "menu_pause":
      cast(rect(17, 15, 21, 62, 3.2), "chalk", 8, 2.45);
      cast(rect(54, 15, 21, 62, 3.2), "chalk", 8, 2.45);
      vine(25, 16, 15, 18);
      M(66, 77, 12, 6);
      break;
    case "menu_power":
      powerSymbol();
      break;
    case "menu_privacy":
      bar("M26 42V31C26 6 66 6 66 31V42", 9.5, "steel", 6.5);
      cast(rect(15, 35, 62, 44, 5), "gold", 8, 2.75);
      inset("M42 59A8 8 0 1 1 50 59L51 69H41Z");
      for (const x of [22, 70]) for (const y of [42, 72]) stud(x, y, 1.52, "iron");
      vine(28, 36, 18, 19, -0.07);
      M(66, 79, 11, 6);
      break;
    case "menu_quickmenu":
      smaller(1, -3, 0.94, controller);
      badge("bolt");
      break;
    case "menu_record":
      disc("steel", "chalk");
      block(circle(46, 46, 21.3), "red", 4.2, 4.7);
      line("M32 43Q33 35 41 32", "#ffd590", 2);
      break;
    case "menu_rewind":
      for (const [x, color] of [
        [11, "chalk"],
        [41, "teal"],
      ]) {
        cast("M" + x + " 45l45 -27v54Z", color, 7, 2.24);
      }
      vine(76, 25, 14, 14, -0.55, 4);
      M(34, 58, 12, 7, 0.54);
      break;
    case "menu_room":
      smaller(0, 0, 0.92, person);
      badge("plus");
      break;
    case "menu_room_lan":
      bar("M24 64V47H69V64M46 47V30", 5.2, "gold", 3.42);
      networkNode(46, 20, "blue");
      networkNode(23, 66, "teal");
      networkNode(69, 66, "teal");
      vine(17, 57, 14, 12);
      M(75, 76, 12, 4);
      break;
    case "menu_room_relay":
      smaller(-1, -1, 0.93, update);
      badge("plus");
      break;
    case "menu_saving":
      cast("M12 12H70L81 23V80H12Z", "blue", 7.5, 2.11);
      block(rect(26, 12, 40, 26, 2), "steel", 2, 1.53);
      inset(rect(51, 15, 9.5, 18, 0.8));
      block(rect(23, 46, 47, 34, 2), "chalk", 1.6, 1.32);
      box(24, 47, 45, 7, "#c5482d", 1);
      for (const y of [60, 67, 74]) line("M29 " + y + "h34", "#8e8176", 1.15);
      for (const x of [16, 73]) box(x, 71, 4, 4, ink, 0.6);
      vine(22, 13, 16, 19, -0.06);
      M(66, 80, 14, 6);
      break;
    case "menu_shutdown":
      disc("red", "brass");
      bar("M36 31A18 18 0 1 0 56 31", 6.5, "chalk", 2.7);
      block(rect(42.4, 22, 7.2, 26, 3.5), "chalk", 2.5, 1.15);
      break;
    case "menu_stream":
      for (const x of [1, -1]) {
        const far = 46 + x * 25;
        const near = 46 + x * 13;
        bar("M" + far + " 20q" + x * 20 + " 26 0 52", 8.3, "steel", 5);
        bar("M" + near + " 31q" + x * 12 + " 15 0 30", 7.6, "chalk", 4);
      }
      block(circle(46, 46, 9.2), "red", 4, 3.24);
      vine(18, 19, 10, 12, -0.52, 4.3);
      M(74, 69, 10, 6, -0.8);
      break;
    case "menu_user":
      person();
      break;
    case "close":
      cast("M14 25L25 14L46 35L67 14L78 25L57 46L78 67L67 78L46 57L25 78L14 67L35 46Z", "red", 8.4, 2.58);
      vine(24, 19, 11, 11, -0.62, 4);
      M(68, 73, 10, 5, -0.57);
      break;
    case "resume":
      cast(arrow(36, 46, 51), "chalk", 6.6, 2.17);
      cast(rect(71, 19, 11, 54, 3), "teal", 6, 1.65);
      vine(25, 22, 13, 19, 0.57);
      M(77, 73, 9, 6);
      break;
    case "run":
      cast(arrow(43, 46, 58), "gold", 8, 2.63, 1.12);
      vine(32, 19, 15, 18, 0.54);
      M(52, 62, 13, 7, -0.62);
      break;
    default:
      return false;
  }
  return true;
};
