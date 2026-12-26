// Keep the five original playlist content textures separate from the menu.
const { Path2D } = require("@napi-rs/canvas");
const ink = "#17192d",
  light = "#fff7da";
function content(g, n) {
  g.save();
  g.lineJoin = g.lineCap = "round";
  function glaze(...colors) {
    const grad = g.createLinearGradient(-8, -26, 9, 28);
    colors.forEach((c, j) => grad.addColorStop(j / (colors.length - 1), c));
    return grad;
  }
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
      path(
        "M-23 -18H23Q28 -18 28 -12V8Q28 12 24 12V18H-24V12Q-28 12 -28 8V-12Q-28 -18 -23 -18Z",
        black,
        edge,
        2.1,
      );
      box(-18, -17, 36, 29, 2, "#191a1c", "#868481", 1);
      for (const y of [-11, -8, -5]) line("M-26 " + y + "h5M21 " + y + "h5", "#b8b6b1", 1.4);
      line("M-23 13H23", "#767575", 1);
    } else if (n === 3) {
      box(-28, -24, 56, 48, 1, "#b7ccdc64", "#ebeef1", 2.4);
      box(-26, -22, 7, 44, 0, "#212228", null);
      for (let y = -19; y < 21; y += 4) line("M-25 " + y + "h4", "#85888c", 1);
      dot(3, 0, 20.5, glaze("#a4bfc8", "#ead3ca", "#b4b9b7", "#c0d0d8", "#b3a9bb"), "#332e32", 1.6);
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
  media(n);
  g.restore();
}
module.exports = { content };
