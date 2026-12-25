const { loadImage } = require("@napi-rs/canvas");
const fs = require("node:fs");
const path = require("node:path");
const { icon, content } = require("./icons.cjs");
const { nes, snes } = require("./nintendo.cjs");
const { megaDrive, floppy } = require("./media.cjs");
const { playStation } = require("./jewel-case.cjs");

const id = "after-credits";
const menuIcons = [
  "retroarch", "settings", "favorites", "history", "Libretro - Pad",
  "folder", "core", "menu_info", "menu_override", "menu_power",
];

// Match the order of the five cartridge slots in build.cjs.
const media = [
  ["nes", nes],
  ["snes", snes],
  ["mega-drive", megaDrive],
  ["playstation", playStation],
  ["dos", floppy],
];
function shell(g, n) {
  return media[n][1](g);
}

// Keep the scenic pack separate from the quiet background behind the carousel.
function wallpapers(systems) {
  return [...systems.map((system, i) => [system, media[i][0]]), ["Nintendo - Game Boy", "game-boy"]];
}

async function wallpaper(g, name) {
  const art = await loadImage(fs.readFileSync(path.join(__dirname, "art", name + ".png")));
  g.save();
  g.imageSmoothingQuality = "high";
  g.drawImage(art, 0, 0, 1280, 720);
  // Reserve the label column and the horizontal logo row without baking
  // text, a selection indicator or any game art into the image.
  function shade(x, y, stops) {
    const fade = g.createLinearGradient(0, 0, x, y);
    for (const [offset, color] of stops) fade.addColorStop(offset, color);
    g.fillStyle = fade;
    g.fillRect(0, 0, 1280, 720);
  }
  if (name !== "passage") {
    shade(1280, 0, [[0, "#100f2008"], [0.36, "#110f234d"], [0.48, "#100e2478"], [0.67, "#130f2400"]]);
  }
  shade(0, 720, [[0, "#0c0b1d72"], [0.25, "#0c0b1d4c"], [0.42, "#0c0b1d00"]]);
  g.restore();
}

module.exports = { id, icon, content, shell, menuIcons, wallpaper, wallpapers };
