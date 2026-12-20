"""Verify every Russian letter in each pack. Requires fonttools and Pillow."""
from io import BytesIO
from pathlib import Path
from fontTools.ttLib import TTFont
from PIL import ImageFont

LETTERS = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
LETTERS += LETTERS.lower()


def verify(raw):
    font = TTFont(BytesIO(raw))
    for table in font['cmap'].tables:
        if table.isUnicode() and table.format in (4, 12):
            for char in LETTERS:
                glyph = table.cmap[ord(char)]
                assert font['glyf'][glyph].numberOfContours, char
    for size in (20, 36, 64):
        face = ImageFont.truetype(BytesIO(raw), size)
        def raster(char):
            mask = face.getmask(char)
            return mask.size, bytes(mask)
        missing = raster(chr(0x10ffff))
        for char in LETTERS:
            assert face.getmask(char).getbbox() and raster(char) != missing, char
        assert raster('П') != raster('О')


if __name__ == '__main__':
    for source in sorted(Path('fonts').glob('*/font.ttf')):
        verify(source.read_bytes())
        print(source.parent.name, len(LETTERS), 'letters OK')
