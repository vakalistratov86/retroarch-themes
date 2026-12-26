"""Rebuild the five fictitious playlist entries and their original pixel art."""
import json
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).parent / "fixtures"
# Booklet sizes deliberately vary to exercise the label fit and floppy spine.
GAMES = [
    ("Nintendo - Nintendo Entertainment System", "Pine Relay", "nes", (96, 144),
     "102634 1c525e 309384 87d299 f3f7b0"),
    ("Nintendo - Super Nintendo Entertainment System", "Sun Ferry", "sfc", (160, 90),
     "331d41 853056 c65253 ff9d51 fff8be"),
    ("Sega - Mega Drive - Genesis", "Iron Rain", "md", (96, 132),
     "171733 38245e 823685 e883a7 fff7dc"),
    ("Sony - PlayStation", "Lake Line", "chd", (128, 128),
     "121c46 243e85 3488b4 65dce8 fff8e4"),
    ("DOS", "Nova Rift", "dosz", (96, 144),
     "271b38 553263 af505e fe915d fcede4"),
]

# One octal digit per row of a three-pixel-wide glyph. No system font needed.
GLYPHS = {
    " ": "00000", "A": "25755", "E": "74747", "F": "74744", "I": "72227",
    "K": "55655", "L": "44447", "N": "57555", "O": "75557", "P": "75744",
    "R": "75655", "S": "74717", "T": "72222", "U": "55557", "V": "55552",
    "Y": "55222",
}


def illustration(number, title, size, colors, kind):
    w, h = size
    ink, shadow, hill, sky, light = ["#" + c for c in colors.split()]
    image = Image.new("RGB", size, sky)
    pen = ImageDraw.Draw(image)
    horizon = h * 3 // 4
    x, y = w * (3 + number) // 10, h // 2
    r = min(size) // 5
    pen.ellipse((x - r, y - r, x + r, y + r), light)
    for level, tone in enumerate((hill, shadow, ink)):
        for i in range(-1, w // 29 + 1):
            left = i * 29
            tip = h * (43 + 11 * level + (7 * i + number + level) % 10) // 100
            pen.polygon([(left, horizon), (left + 20, tip), (left + 56, horizon)], tone)
    pen.rectangle((0, horizon, w, h), shadow)
    for row in range(1, h - horizon, 3):
        spread = 5 + row // 4
        shift = (row * 13 + number) % 7 - 3
        pen.line((x - spread + shift, horizon + row, x + spread + shift, horizon + row), sky)
    pen.rectangle((x - 3, y, x + 3, horizon), ink)
    pen.rectangle((x - 5, y - 2, x + 5, y + 5), ink)
    pen.rectangle((x - 3, y, x + 3, y + 2), light)
    pen.polygon([(x - 5, y - 3), (x, y - 8), (x + 5, y - 3)], ink)

    def caption(text, top, scale):
        left = (w - (len(text) * 4 - 1) * scale) // 2
        for char in text.upper():
            for j, bits in enumerate(GLYPHS[char]):
                for i in range(3):
                    if int(bits) & (4 >> i):
                        a, b = left + i * scale, top + j * scale
                        pen.rectangle((a, b, a + scale - 1, b + scale - 1), light)
            left += scale * 4

    if kind == "Named_Snaps":
        pen.rectangle((0, 0, w, 10), ink)
        for i in range(3):
            pen.rectangle((4 + i * 8, 3, 8 + i * 8, 7), light)
        pen.rectangle((w - 44, 4, w - 5, 6), sky)
        pen.rectangle((w - 44, 4, w - 15 - number * 4, 6), light)
        pen.polygon([(15, horizon + 6), (38, horizon + 6), (33, horizon + 11),
                     (20, horizon + 11)], ink)
        pen.polygon([(25, horizon - 11), (25, horizon + 4), (37, horizon + 4)], light)
    else:
        pen.rectangle((0, 0, w, 20), ink)
        caption(title, 5, 2)
        if kind == "Named_Titles":
            pen.rectangle((0, h - 15, w, h), ink)
            caption("START", h - 10, 1)
        else:
            pen.rectangle((2, 2, w - 3, h - 3), outline=light)
    return image


def main():
    (ROOT / "playlists").mkdir(parents=True, exist_ok=True)
    for number, (db, title, extension, size, colors) in enumerate(GAMES):
        item = dict(path=f"examples/{title}.{extension}", label=title, db_name=db + ".lpl",
                    core_path="DETECT", core_name="DETECT", crc32="00000000|cut")
        playlist = dict(version="1.5", items=[item])
        path = ROOT / "playlists" / (db + ".lpl")
        path.write_text(json.dumps(playlist, indent=2) + "\n", encoding="utf-8", newline="\n")
        for kind in ("Named_Boxarts", "Named_Snaps", "Named_Titles"):
            directory = ROOT / "thumbnails" / db / kind
            directory.mkdir(parents=True, exist_ok=True)
            dimensions = size if kind == "Named_Boxarts" else (160, 120)
            img = illustration(number, title, dimensions, colors, kind)
            img.save(directory / (title + ".png"), optimize=True)


if __name__ == "__main__":
    main()
