// Input binding glyphs for XMB. The highlighted control must remain legible
// at passive zoom, even if the player cannot distinguish the button colours.
module.exports = function controls(id, kit) {
  const {
    ink,
    circle,
    rect,
    pol,
    fill,
    line,
    box,
    dot,
    grad,
    block,
    wear,
    inset,
    stud,
    arrow,
    ring,
    vine,
    M,
  } = kit;

  const directions = { U: [0, -1], R: [1, 0], D: [0, 1], L: [-1, 0] };
  const raised = (p, metal, depth = 6, bevel = 2) => {
    block(p, metal, depth, bevel);
    wear(p, 0.68);
  };
  const band = (x, y, outer, inner, metal, depth = 3) =>
    block(ring(x, y, outer, inner), metal, depth, 1.52, 0, "evenodd");

  function faceButtons(which) {
    // The active button sits high and has an ivory collar. The other three
    // are recessed, so position is unambiguous in greyscale.
    for (const [direction, [dx, dy]] of Object.entries(directions)) {
      const x = 46 + dx * 22,
        y = 46 + dy * 22;
      const active = direction === which;
      block(circle(x, y, 14.8), active ? "chalk" : "steel", 5.2, 1.9);
      inset(circle(x, y, 11.6));
      block(
        circle(x - 0.5, y - 0.5, 10.1),
        active ? "red" : "dark",
        active ? 2.8 : 1,
        3.5,
        0,
        "nonzero",
        0.5,
      );
    }
    M(19, 34, 9, 8, -0.38);
    M(54, 80, 9, 4, -0.53);
  }

  function dpad(which) {
    raised("M33 10H59V33H82V59H59V82H33V59H10V33H33Z", "steel", 7.3);
    for (const [direction, [dx, dy]] of Object.entries(directions)) {
      const rotate = (coords) => pol(coords.map(([u, v]) => [46 + u * dx - v * dy, 46 + u * dy + v * dx]));
      const active = direction === which;
      const key = rotate([
        [12, -9],
        [32, -9],
        [32, 9],
        [12, 9],
        [7, 0],
      ]);
      block(key, active ? "red" : "dark", active ? 2.3 : 1.1, 1.24);
      fill(
        rotate([
          [17, -6.3],
          [27, 0],
          [17, 6.3],
        ]),
        active ? "#fff5ce" : "#899aae",
      );
    }
    stud(46, 46, 3.5, "iron");
    vine(19, 34, 13, 9, -0.06, 3.5);
    M(75, 59, 9, 5);
  }

  function stick(which) {
    const press = which === "P";
    const [dx, dy] = press ? [0, 0] : directions[which];
    const x = 46 + dx * 13,
      y = 46 + dy * 13;
    raised(circle(46, 46, 35.6), "steel", 6.4);
    inset(circle(46, 46, 30));
    band(46, 46, 28.5, 25.7, "brass", 1);
    block(circle(x, y, 18.5), press ? "red" : "teal", 4.3, 3.5);
    if (press) {
      line("M46 35V55M38 47L46 55L54 47", "#fff5d5", 5);
    } else {
      fill(
        pol([
          [x + 10 * dx, y + 10 * dy],
          [x - 6 * dx - 9 * dy, y - 6 * dy + 9 * dx],
          [x - 6 * dx + 9 * dy, y - 6 * dy - 9 * dx],
        ]),
        "#fff4cb",
      );
    }
    vine(24, 19, 12, 8, -0.7, 4.1);
    M(70, 72, 10, 4, -0.91);
  }

  function shoulder(code) {
    const left = code[0] === "L",
      trigger = code[1] === "T";
    const shell = trigger
      ? "M17 25Q17 14 29 14H63Q75 14 75 25L70 68Q69 80 46 80Q23 80 22 68Z"
      : left
        ? "M9 65Q9 25 31 25H84V65Z"
        : "M8 25H61Q83 25 83 65H8Z";
    raised(shell, trigger ? "teal" : "chalk", 7.6, 2.7);
    if (trigger) {
      for (let i = 0; i < 3; i++) line("M33 " + (62 + i * 4) + "h26", "#124053", 1.85);
    }
    // Draw the two-letter code as strokes, including the trigger/bumper.
    const first = left ? "M29 34V54H41" : "M29 54V34H35C45 34 45 45 35 45H29M35 45L42 54";
    const second = trigger
      ? "M49 34H65M57 34V54"
      : "M51 34V54H58C67 54 67 44 58 44H51M51 34H58C66 34 66 44 58 44";
    line(first + second, trigger ? "#143040" : "#fff1bb", 6.6);
    line(first + second, trigger ? "#fff5d2" : ink, 4.6);
    if (trigger) {
      vine(26, 16, 13, 13, -0.28, 4);
      M(66, 75, 8, 0, -0.54);
    } else {
      vine(left ? 71 : 20, 26, 15, 8, 0, 4);
      M(left ? 17 : 75, 65, 10, 4);
    }
  }

  function startSelect(start) {
    raised(rect(8, 25, 77, 41, 20.5), "steel", 7.2);
    block(rect(13, 30, 66, 30, 15), start ? "green" : "chalk", 2, 2.15);
    if (start) block(arrow(45, 44, 16), "chalk", 1.5, 0.99);
    else box(33, 41, 26, 6.8, ink, 2);
    vine(23, 27, 12, 9, -0.31, 4);
    M(72, 65, 11, 6, -0.31);
  }

  function stickToDpad() {
    // Analog to digital mode.
    block(circle(25, 44, 17.4), "steel", 5, 2);
    inset(circle(25, 44, 13.1));
    block(circle(21, 43, 9.5), "teal", 3, 2);
    block("M41 39H47V33L57 45L47 57V51H41Z", "gold", 3, 1.2);
    raised("M65 28H77V39H88V51H77V62H65V51H54V39H65Z", "chalk", 5.4, 1.4);
    dot(71, 45, 2.35, ink);
    M(16, 30, 11, 6, -0.47);
    M(80, 51, 10, 4);
  }

  function bindAll() {
    const shell = "M8 65L14 34Q18 20 33 21H60Q76 20 81 35L87 66Q88 80 76 77L59 60H35L19 77Q5 81 8 65Z";
    raised(shell, "chalk", 7.5, 3.1);
    block("M24 28H32V36H40V44H32V52H24V44H16V36H24Z", "dark", 2, 1.1);
    for (const [x, y, k] of [
      [58, 38, "teal"],
      [69, 32, "red"],
    ])
      block(circle(x, y, 5.1), k, 1.8, 1.6);
    vine(22, 24, 14, 8, -0.27, 4.3);
    block(circle(68, 65, 19.3), "green", 4.4, 2);
    line("M57 65L65 73L79 57", ink, 8);
    line("M57 65L65 73L79 57", "#fdf9cb", 5.6);
  }

  function mouse() {
    raised(rect(20, 10, 51, 72, 25.5), "chalk", 7.9, 2.95);
    line("M21 39H70M45 11V39", ink, 3.1);
    inset(rect(39, 20, 12, 19, 5.5));
    block(rect(41, 21, 8, 15, 3.8), "red", 1.8, 1.2);
    vine(29, 17, 13, 15, -0.75, 4.2);
    M(61, 77, 11, 5, -0.8);
  }

  function lightGun() {
    line("M33 62H48V44", ink, 6.25);
    line("M33 62H48V44", "#e3b165", 3.6);
    raised("M11 24H84V45H39L27 77H9L19 44H11Z", "chalk", 6.7);
    block("M20 50H33L25 72H13Z", "steel", 2.4, 1.38);
    block(rect(71, 24, 14, 21, 1.3), "red", 3, 1.51);
    box(22, 31, 42, 4.34, "#354258", 1.1);
    vine(20, 25, 15, 12, 0.02, 4.1);
    M(54, 45, 10, 6);
  }

  function toggle(on) {
    raised(rect(7, 25, 79, 42, 21), "steel", 6.4);
    block(rect(11, 29, 70, 33, 16.5), on ? "green" : "dark", 1.7, 1.5);
    if (on) line("M23 45L29 51L39 39", "#fff6cf", 4.2);
    else line("M57 39L69 51M69 39L57 51", "#ff784c", 4.2);
    block(circle(on ? 63.5 : 28, 44.8, 13.8), "chalk", 2.75, 2.35);
    M(48, 26, 11, 2);
  }

  function keycap(hover) {
    // White keyboard legends are drawn later by RetroArch.
    const cap = rect(4, 4, 87, 87, 10);
    block(cap, hover ? "gold" : "steel", 5.7, 2.3);
    inset(rect(10, 10, 75, 75, 6.2));
    box(
      11,
      11,
      73,
      73,
      hover ? grad(35, 10, 49, 88, "#975034", "#61233b") : grad(35, 10, 49, 88, "#285460", "#18213c"),
      5.8,
    );
    M(77, 86, 11, 3);
  }

  function dialog() {
    // XMB draws #444 text and cuts its 256-unit nine-slice at 16 units.
    // Keep the 6.25% borders uniform and the centre free of ornaments.
    box(0, 0, 100, 100, "#32263a", 5.6);
    box(1, 1, 98, 98, "#ca8d50", 4.6);
    box(2, 2, 96, 96, "#ffe2a6", 3.8);
    box(3, 3, 94, 94, "#85513e", 2.8);
    box(3.9, 3.9, 92.2, 92.2, "#fff0cf", 1.8);
    for (const x of [3.77, 96.23]) for (const y of [3.77, 96.23]) stud(x, y, 1.28, "gold");
  }

  if (/^input_BTN-[UDLR]$/.test(id)) faceButtons(id.at(-1));
  else if (/^input_DPAD-[UDLR]$/.test(id)) dpad(id.at(-1));
  else if (/^input_STCK-[UDLRP]$/.test(id)) stick(id.at(-1));
  else if (/^input_[LR][BT]$/.test(id)) shoulder(id.slice(6));
  else
    switch (id) {
      case "input_SELECT":
      case "input_START":
        startSelect(id === "input_START");
        break;
      case "input_ADC":
        stickToDpad();
        break;
      case "input_BIND_ALL":
        bindAll();
        break;
      case "input_MOUSE":
        mouse();
        break;
      case "input_LGUN":
        lightGun();
        break;
      case "input_TURBO":
        raised("M57 8L17 53H38L29 86L78 36H55Z", "gold", 7.85, 2.47);
        vine(37, 32, 11, 10, -1, 4);
        M(66, 37, 12, 4);
        break;
      case "on":
      case "off":
        toggle(id === "on");
        break;
      case "key":
      case "key-hover":
        keycap(id === "key-hover");
        break;
      case "dialog-slice":
        dialog();
        break;
      case "arrow":
        raised("M55 12L66 23L42 46L66 69L55 80L20 46Z", "gold", 7.4, 2.15);
        vine(35, 32, 12, 9, -0.96, 4);
        M(59, 74, 9, 3, -0.9);
        break;
      case "pointer":
        // gfx_display_draw_cursor centres the texture on the hardware hotspot.
        block("M50 50L87 74L72 76L81 90L72 95L63 80L53 91Z", "chalk", 2.6, 1.7);
        break;
      case "cursor":
        band(50, 50, 26, 20.2, "gold");
        for (const p of [
          [47, 10, 6, 25],
          [47, 65, 6, 25],
          [10, 47, 25, 6],
          [65, 47, 25, 6],
        ])
          block(rect(...p, 1.4), "chalk", 3, 1);
        dot(50, 50, 4.44, "#f05331");
        M(33, 31, 10, 6, -0.7);
        break;
      default:
        return false;
    }
  return true;
};
