// XMB 1.22.2 PS3 layout. Render only from the exported menu, font and PNGs.
const fs = require("node:fs"),
  path = require("node:path");
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
module.exports = async function previews(dir) {
  GlobalFonts.registerFromPath(path.join(__dirname, "../fonts/after-credits/font.ttf"), "After");
  const logos = [
    "DOS",
    "Nintendo - Nintendo Entertainment System",
    "Nintendo - Super Nintendo Entertainment System",
    "Sega - Mega Drive - Genesis",
    "Sony - PlayStation",
  ];
  const imgs = {};
  function type(g, x, y, text, size = 32, align = "left", alpha = 1, color = "#fff5d5", font = "After") {
    g.save();
    g.textAlign = align;
    g.font = size + 'px "' + font + '"';
    g.globalAlpha = alpha;
    g.fillStyle = "#0a081ad9";
    g.fillText(text, x + 2, y + 2);
    g.fillStyle = color;
    g.fillText(text, x, y);
    g.restore();
  }
  function place(g, k, x, y, w, a = 1) {
    const f = imgs[k];
    g.save();
    g.globalAlpha = a;
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";
    g.shadowColor = "#080514be";
    g.shadowBlur = 2;
    g.shadowOffsetX = 2;
    g.shadowOffsetY = 3;
    g.drawImage(f, x - w / 2, y - w / 2, w, w);
    g.restore();
  }
  const items = [
    [
      ["core", "Загрузить ядро", "Выберите ядро для запуска."],
      ["file", "Загрузить контент"],
      ["menu_updater", "Онлайн-обновления"],
      ["menu_info", "Информация"],
      ["setting", "Конфигурации"],
    ],
    [
      ["menu_ui", "Интерфейс", "Настройки пользовательского интерфейса."],
      ["menu_video", "Видео"],
      ["menu_audio", "Аудио"],
      ["Libretro - Pad", "Ввод"],
      ["menu_latency", "Задержка"],
      ["menu_frameskip", "Частота кадров"],
      ["menu_drivers", "Драйверы"],
      ["menu_playlist", "Плейлисты"],
    ],
  ];
  const tabs = ["retroarch", "settings", "movies", "add", ...logos];
  const demos = new Map();
  function screen(tab) {
    const c = createCanvas(1920, 1080),
      g = c.getContext("2d");
    const example = demos.get(tabs[tab]);
    g.drawImage(example?.wall || imgs.menu, 0, 0, 1920, 1080);
    type(g, 54, 77, example ? tabs[tab] : ["Главное меню", "Настройки"][tab]);
    type(g, 1834, 77, "26.12.2026 17:39", 32, "right");
    tabs.forEach((k, j) =>
      place(g, k, 528 + 192 * (j - tab), 272, j === tab ? 128 : 64, j === tab ? 1 : 0.75),
    );
    if (example) {
      place(g, tabs[tab] + "-content", 528, 464, 128);
      type(g, 613, 475, example.label);
      g.imageSmoothingQuality = "high";
      g.drawImage(example.art, 1196, 221, 680, 783);
    } else
      items[tab].forEach(([k, label, sub], i) => {
        let y = i === 0 ? 464 : 592 + 64 * i,
          a = i === 0 ? 1 : Math.min(0.75, (1144 - y) / 270);
        place(g, k, 528, y, i === 0 ? 128 : 64, a);
        type(g, 613, y + (i === 0 ? -10.67 : 10.67), label, 32, "left", a);
        if (sub) type(g, 613, y + 37.33, sub, 22);
      });
    type(g, 54, 1026, "Ядро не загружено");
    return c;
  }
  function line(g, x, y, w, col = "#51435b") {
    g.fillStyle = col;
    g.fillRect(x, y, w, 1);
  }
  function closeups() {
    const c = createCanvas(1640, 852),
      g = c.getContext("2d");
    let b = g.createLinearGradient(0, 0, c.width, 640);
    b.addColorStop(0, "#100e20");
    b.addColorStop(0.64, "#21192e");
    b.addColorStop(1, "#36243a");
    g.fillStyle = b;
    g.fillRect(0, 0, c.width, c.height);
    type(g, 60, 65, "After Credits", 42);
    type(g, 1580, 63, "RetroArch  /  XMB", 24, "right", 1, "#e4cbb8");
    line(g, 60, 92, 1520);
    let marks = [
      ["retroarch", "settings", "movies", "add", "core", "file"],
      ["menu_ui", "menu_video", "menu_audio", "Libretro - Pad", "menu_latency", "menu_frameskip"],
      ["menu_drivers", "menu_playlist", "menu_updater", "menu_info", "setting"],
    ];
    let txt = [
      ["Главное меню", "Настройки", "Видео", "Импорт", "Загрузить ядро", "Загрузить контент"],
      ["Интерфейс", "Видео", "Аудио", "Ввод", "Задержка", "Частота кадров"],
      ["Драйверы", "Плейлисты", "Обновления", "Информация", "Конфигурации"],
    ];
    for (let i = 0; i < marks.length; i++)
      for (let j = 0; j < marks[i].length; j++) {
        let x = 170 + j * 260,
          y = 202 + i * 240;
        place(g, marks[i][j], x, y, 205);
        type(g, x, y + 125, txt[i][j], 24, "center", 1, "#ebdcca");
      }
    type(g, 1470, 690, "26.12.2026 17:39", 31, "center");
    type(g, 1470, 807, "Дата и время", 24, "center", 1, "#ebdcca");
    return c;
  }
  const keys = new Set([
    "retroarch",
    "settings",
    "movies",
    "add",
    ...logos,
    ...items.flat().map((row) => row[0]),
  ]);
  for (const key of keys) imgs[key] = await loadImage(fs.readFileSync(path.join(dir, "png", key + ".png")));
  imgs.menu = await loadImage(fs.readFileSync(path.join(dir, "menu.png")));
  function save(key, c) {
    fs.writeFileSync(path.join(dir, key + ".png"), c.toBuffer("image/png"));
  }
  const main = screen(0);
  save("main-preview", main);
  save("settings-preview", screen(1));
  save("icons-preview", closeups());
  const small = createCanvas(960, 540),
    g = small.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(main, 0, 0, 960, 540);
  save("preview", small);
  // The same fictional games and reference images used by the offline suite.
  for (const [file, system] of [
    ["nes-preview", logos[1]],
    ["playlist-preview", logos[4]],
  ]) {
    const tests = path.join(__dirname, "../tests");
    const { items } = JSON.parse(fs.readFileSync(path.join(tests, "fixtures/playlists", system + ".lpl")));
    const label = items[0].label;
    const png = (...parts) => loadImage(fs.readFileSync(path.join(...parts)));
    imgs[system + "-content"] = await png(dir, "png", system + "-content.png");
    demos.set(system, {
      label,
      wall: await png(dir, "wallpapers", system + ".png"),
      art: await png(tests, "expected/thumbnails", system, "Named_Boxarts", label + ".png"),
    });
    save(file, screen(tabs.indexOf(system)));
  }
};
