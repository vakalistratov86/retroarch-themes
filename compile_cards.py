"""Compile original media, camera and label artwork into a data-only ZIP."""
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import zipfile

from PIL import Image, ImageDraw, ImageFont

from card_engine import CardEngine

ROOT = Path(__file__).resolve().parent


def spine(gap, h, accent):
    """The printed area varies with the available space beside portrait art."""
    w = gap
    paper, ink = '#f6efdb', '#161c31'
    label = Image.new('RGBA', (w, h), paper)
    draw = ImageDraw.Draw(label)
    draw.rectangle((gap-5, 0, w-1, h-1), fill=ink)
    draw.rectangle((0, 0, gap-6, 16), fill=accent)
    draw.rectangle((0, h-14, gap-6, h-1), fill=accent)
    for j, color in enumerate(('#eb4329', '#edaa22', '#178f78', '#1974b4')):
        draw.rectangle((9, 36+j*9, gap-15, 44+j*9), fill=color)
    mid = (gap-5)//2
    # Pillow bundles this scalable face for offline builds.
    face = ImageFont.load_default(size=min(77, round((gap-16)*.96)))
    text = 'MS-DOS'
    bounds = face.getbbox(text, stroke_width=1)
    mark = Image.new('RGBA', (bounds[2]-bounds[0], bounds[3]-bounds[1]))
    ImageDraw.Draw(mark).text((-bounds[0], -bounds[1]), text, font=face,
                              fill=ink, stroke_width=1, stroke_fill=ink)
    mark = mark.transpose(Image.Transpose.ROTATE_270)
    label.alpha_composite(mark, (mid-mark.width//2, (h//2-11)-mark.height//2))
    cx, cy = mid, h-65
    draw.rounded_rectangle((cx-28, cy-28, cx+28, cy+28), 5, outline=ink, width=4)
    draw.rectangle((cx-16, cy-28, cx+16, cy-11), fill=ink)
    draw.rectangle((cx+5, cy-25, cx+11, cy-15), fill=paper)
    draw.rectangle((cx-18, cy, cx+18, cy+27), fill=ink)
    for offset in (6, 13):
        draw.rectangle((cx-13, cy+offset, cx+13, cy+offset+2), fill=paper)
    return label


def put(archive, name, data):
    entry = zipfile.ZipInfo(name)
    entry.create_system = 3
    entry.external_attr = 0o100644 << 16
    archive.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED)


def picture(archive, name, image):
    output = io.BytesIO()
    image.save(output, 'PNG')
    put(archive, name, output.getvalue())


def compile_recipe(key, pack, media=None):
    """Build only from checked-out sources. No Python modules go inside cards.zip."""
    settings = json.loads((ROOT / 'cards.json').read_text('utf-8'))
    theme = settings['themes'][key]
    layout = theme.pop('layout', settings['layout'])
    fit = theme.pop('fit', settings['fit'])
    accent = theme.pop('strip')
    result = io.BytesIO()
    with zipfile.ZipFile(pack) as base, zipfile.ZipFile(result, 'w') as archive:
        labels = json.loads(base.read('labels.json'))
        systems = {db: dict(fit=fit.get(db, 'contain')) for db in labels}
        for db, rule in systems.items():
            if rule['fit'] == 'extend-top':
                w, h = labels[db][2:]
                for gap in range(64, w - round((h+14)*.45) + 1):
                    picture(archive, f'strips/{db}/{gap}.png', spine(gap, h+14, accent))

        geometry = ROOT / key / 'geometry.py'
        if geometry.is_file():
            spec = importlib.util.spec_from_file_location('geometry', geometry)
            compiler = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(compiler)
            layers = compiler.compile_layers(media) if media is not None else compiler.compile_layers()
            for db, body, mask, inverse in layers:
                # The fitted front fully replaces these pixels. Retain the antialiased edge.
                opaque = mask.point(lambda p: 255 if p == 255 else 0)
                body.paste((0, 0, 0, 0), (0, 0, *body.size), opaque)
                picture(archive, f'body/{db}.png', body)
                picture(archive, f'mask/{db}.png', mask)
                systems[db]['inverse'] = inverse
        digest = hashlib.sha256(Path(pack).read_bytes()).hexdigest()
        doc = dict(schema=1, pack=digest, systems=systems, style=theme, layout=layout)
        put(archive, 'cards.json', json.dumps(doc, sort_keys=True, indent=2).encode())
    with zipfile.ZipFile(pack) as base, zipfile.ZipFile(result) as cards:
        CardEngine(base, cards)
    return result.getvalue()
