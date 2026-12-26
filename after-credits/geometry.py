"""Compile the After Credits models once, before any private artwork is available.

The compositor projects the complete labelled front with the inverse matrix,
then pastes through the mask onto the pre-rendered body and shadow.
"""
import json
import math
from pathlib import Path
import random

from PIL import Image, ImageChops, ImageDraw, ImageFilter


SIZE = (976, 896)
MEDIA = Path(__file__).with_name('media.json')

# Clockwise outlines in the coordinate system of the front texture. Thin
# shadows already present in the flat shells are outside these boundaries.
NES = ((146, 62), (830, 62), (834, 66), (834, 690), (794, 690),
       (794, 832), (182, 832), (182, 690), (142, 690), (142, 66))
SNES = ((50, 186), (56, 180), (182, 180), (186, 164), (790, 164),
        (794, 180), (920, 180), (926, 186), (926, 716), (920, 722),
        (56, 722), (50, 716))


def arc(x, y, r, start):
    for angle in range(start, start + 91, 5):
        a = math.radians(angle)
        yield x + r * math.cos(a), y + r * math.sin(a)


MD = (*arc(122, 232, 70, 180), *arc(854, 232, 70, 270),
      *arc(880, 578, 44, 0), (868, 626), (868, 716), (108, 716),
      (108, 626), *arc(96, 578, 44, 90))
FLOPPY = (*arc(144, 84, 16, 180), (784, 68), (848, 132),
          *arc(832, 804, 16, 0), *arc(144, 804, 16, 90))
JEWEL_CASE = (*arc(60, 66, 8, 180), *arc(916, 66, 8, 270),
              *arc(916, 818, 8, 0), *arc(60, 818, 8, 90))
SHAPES = {'NES': NES, 'SNES': SNES, 'Mega Drive': MD,
          'DOS': FLOPPY, 'PlayStation': JEWEL_CASE}


def compile_layers(path=MEDIA):
    """Yield (playlist, RGBA body, L mask, Pillow inverse) for each angled shell.

    Zero degrees selects the original flat template. Reload on every build so
    changing one model does not require restarting a process or clearing a cache.
    """
    specs = json.loads(Path(path).read_text('utf-8'))
    if not isinstance(specs, dict) or specs.keys() != SHAPES.keys():
        raise ValueError(f'{path}: expected models for {", ".join(SHAPES)}')
    seen = set()
    for system, spec in specs.items():
        if not isinstance(spec, dict):
            raise ValueError(f'{system}: expected model settings')
        db = spec.get('db')
        if (not isinstance(db, str) or not db.strip() or '/' in db or '\\' in db
                or db in ('.', '..') or db in seen):
            raise ValueError(f'{system}: invalid or repeated playlist name')
        seen.add(db)

        def number(key, low, high):
            value = spec.get(key)
            if type(value) not in (int, float) or not low <= value <= high:
                raise ValueError(f'{system}: {key} must be in [{low}, {high}]')
            return value

        angle = number('angle', 0, 60)
        pitch = number('pitch', 0, 30)
        xs = [x for x, _ in SHAPES[system]]
        width = max(xs) - min(xs)
        distance = number('distance_widths', 1, 16) * width
        # Scale thickness relative to the casing itself, excluding canvas margins.
        if 'depth_px' in spec:
            if 'thickness_mm' in spec or 'width_mm' in spec:
                raise ValueError(f'{system}: conflicting depth units')
            depth = round(number('depth_px', 2, 400))
        else:
            depth = round(width * number('thickness_mm', 0.1, 100) / number('width_mm', 1, 1000))
            if not 2 <= depth <= 400:
                raise ValueError(f'{system}: thickness out of range')
        base = spec.get('plastic_rgb')
        if (not isinstance(base, list) or len(base) != 3 or type(spec.get('glossy')) is not bool
                or any(type(c) is not int or not 0 <= c <= 255 for c in base)):
            raise ValueError(f'{system}: invalid material')
        if angle:
            yield (db, *model(system, depth, angle, pitch, distance, base, spec['glossy']))


def model(system, depth, angle, pitch, distance, base, glossy):
    """Project the extruded outline and its mould seam once per system."""
    outline = SHAPES[system]
    yaw = math.radians(angle)
    pitch = math.radians(pitch)
    sx, cx = math.sin(yaw), math.cos(yaw)
    sy, cy = math.sin(pitch), math.cos(pitch)

    def project(x, y, z):
        x, y = x - 488, y - 448
        k = distance / (distance - x*sx*cy + y*sy + z*cx*cy)
        return k*(x*cx + z*sx), k*(x*sx*sy + y*cy - z*cx*sy)

    xs, ys = zip(*(project(x, y, z) for x, y in outline for z in (0, depth)))
    scale = min(882 / (max(xs)-min(xs)), 766 / (max(ys)-min(ys)))
    tx = 488 - scale*(max(xs)+min(xs))/2
    ty = 442 - scale*(max(ys)+min(ys))/2

    def point(vertex, z=0):
        x, y = project(*vertex, z)
        return round(2*(tx+x*scale)), round(2*(ty+y*scale))

    plate = Image.new('RGBA', (SIZE[0]*2, SIZE[1]*2))
    draw = ImageDraw.Draw(plate)

    def tint(light):
        return tuple(min(255, max(0, round(c * light))) for c in base)

    # A closed solid behind the bands prevents cracks at concave shoulders.
    for z in range(depth, -1, -4):
        draw.polygon([point(v, z) for v in outline], fill=tint(.38))
    # Two halves of moulded plastic, a fine parting line, rear bevel and rim.
    bands = [(0, .025, 1.23), (.025, .051, .91), (.051, .46, 1),
             (.46, .48, .78), (.48, .512, .26), (.512, .525, 1.25),
             (.525, .92, .92), (.92, .967, .84), (.967, .989, 1.16), (.989, 1, .45)]
    if system == 'DOS':
        bands = [(0, .12, 1.85), (.12, .45, .91), (.45, .56, .26),
                 (.56, .72, 1.15), (.72, .91, .7), (.91, 1, 1.48)]
    elif system == 'PlayStation':
        # Clear lid, recessed black tray and the two reflective rear edges.
        bands = [(0, .06, 1.72), (.06, .16, .83), (.16, .2, .17), (.2, .28, 1.15),
                 (.28, .68, .25), (.68, .74, .54), (.74, .81, .13), (.81, .9, 1.08),
                 (.9, .95, .52), (.95, 1, 1.63)]
    edges = list(zip(outline, outline[1:]+outline[:1]))
    # Draw the back rings first, so that the near shoulder occludes the
    # narrower connector below it, including at the stepped NES corners.
    for a, b, strength in reversed(bands):
        for p, q in edges:
            dx, dy = q[0]-p[0], q[1]-p[1]
            if dy*(distance*sx*cy+488-p[0]) + dx*(distance*sy+p[1]-448) <= 0:
                continue
            up = dx / math.hypot(dx, dy)
            light = .65 + .45*up + .05*max(0, up)**8
            if glossy:
                light += .19*max(0, up)**8 + .55*math.exp(-((up-.86)/.13)**2)
            draw.polygon([point(p, a*depth), point(q, a*depth),
                          point(q, b*depth), point(p, b*depth)], tint(light*strength))

    def cut(p, q, start, end, tone):
        # Keep mould details on the solid if the designer chooses a thinner rim.
        if start >= depth:
            return
        end = min(end, depth)
        draw.polygon([point(p, start), point(q, start), point(q, end), point(p, end)], tint(tone))

    if system == 'SNES':
        for y in range(260, 630, 92):
            cut((926, y), (926, y+10), 0, 54, .29)
            cut((926, y+10), (926, y+13), 0, 54, .86)
    elif system == 'NES':
        cut((190, 62), (342, 62), 0, 48, .86)
        cut((193, 62), (338, 62), 4, 44, 1.12)
        cut((195, 62), (336, 62), 7, 10, .67)
    elif system == 'Mega Drive':
        for y in range(238, 307, 16):
            cut((924, y), (924, y+9), 0, 44, .24)
            cut((924, y+9), (924, y+11), 0, 44, 1.42)
    elif system == 'PlayStation':
        # Continue the lid catches around the corner from the front texture.
        for y in (192, 634):
            cut((924, y), (924, y+58), 0, 46, .08)
            cut((924, y+3), (924, y+55), 0, 36, .47)
            cut((924, y+3), (924, y+6), 0, 36, 1.09)
            cut((924, y+6), (924, y+55), 26, 32, .84)

    # Age only the moulding. Clip the marks at its silhouette.
    silhouette = plate.getchannel('A')
    rng = random.Random(system)
    faces = [(p, q) for p, q in edges if q[1]-p[1] > 70 or (sy > 0 and q[0]-p[0] > 90)]
    for _ in range(min(460, depth * 4 + 44)):
        z = rng.uniform(1, depth-1)
        a, b = rng.choice(faces)
        t = rng.random()
        u, v = point((a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t), z)
        draw.line((u, v, u+rng.randint(0, 5), v+rng.randint(-4, 4)),
                  fill=tint(rng.choice([.41, .57, .81, 1.13])), width=1)
    plate.putalpha(silhouette)
    front = [point(v) for v in outline]
    draw.polygon(front, fill=tint(.64))
    mask = Image.new('L', plate.size)
    ImageDraw.Draw(mask).polygon(front, fill=255)
    mask = mask.resize(SIZE, Image.Resampling.LANCZOS)
    plate = plate.resize(SIZE, Image.Resampling.LANCZOS)
    # Soft light from above and a fine grain in the plastic.
    grain = Image.frombytes('L', SIZE, rng.randbytes(SIZE[0]*SIZE[1]))
    falloff = Image.linear_gradient('L').resize(SIZE)
    light = ImageChops.subtract(grain.point(lambda x: 129 + x//24),
                                falloff.point(lambda y: y//16))
    plate = ImageChops.add(plate, Image.merge('RGBA', (light, light, light, Image.new('L', SIZE, 128))),
                           offset=-128)
    shadow = Image.new('RGBA', SIZE, (4, 5, 13))
    alpha = ImageChops.offset(plate.getchannel('A'), 5, 14)
    shadow.putalpha(alpha.filter(ImageFilter.GaussianBlur(10)).point(lambda x: x * .59))
    shadow.alpha_composite(plate)
    # Invert the projected front plane, keeping the fitted label and plastic
    # in a single coordinate system regardless of the user's cover ratio.
    a, e = 1/(scale*cx), 1/(scale*cy)
    d = -sx*sy*a/cy
    g, h = sx*a/(cy*distance), -sy*e/distance
    normal = 1 - g*tx - h*ty
    inverse = (a+488*g, 488*h, 488*normal-tx*a,
               d+448*g, e+448*h, 448*normal-ty*e-tx*d, g, h)
    return shadow, mask, tuple(value/normal for value in inverse)
