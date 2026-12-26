"""Run with python -m unittest discover -s after-credits."""
import json
from pathlib import Path
import tempfile
import unittest

import geometry


def layers(path=geometry.MEDIA):
    return {db: (body, mask, inverse) for db, body, mask, inverse in geometry.compile_layers(path)}


class MediaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.original = layers()

    def setUp(self):
        self.specs = json.loads(geometry.MEDIA.read_bytes())

    def rebuild(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'media.json'
            path.write_text(json.dumps(self.specs), 'utf-8')
            return layers(path)

    def test_alignment_at_25_degrees(self):
        # Four points on the original 25° renders, mapped back into the flat
        # shell. Check geometry independently of Pillow's PNG encoder.
        points = [(280, 280), (660, 280), (280, 590), (660, 590)]
        expected = {
            'NES': [(268.63, 255.25), (726.57, 277.87), (268.63, 617.28), (726.57, 597.42)],
            'SNES': [(315.85, 308.77), (711.38, 288.85), (312.27, 620.47), (715.72, 580.20)],
            'Mega Drive': [(318.16, 300.80), (711.77, 281.51), (314.63, 610.89), (716.12, 571.36)],
            'PlayStation': [(274.81, 253.94), (733.56, 272.27), (274.81, 612.06), (733.56, 596.56)],
            'DOS': [(267.73, 262.89), (714.62, 283.29), (267.73, 614.05), (714.62, 595.75)],
        }
        self.assertEqual(len(self.original), 5)
        for system, source in expected.items():
            with self.subTest(system=system):
                body, mask, inverse = self.original[self.specs[system]['db']]
                self.assertEqual((body.mode, body.size), ('RGBA', (976, 896)))
                self.assertEqual((mask.mode, mask.size), ('L', body.size))
                self.assertEqual(body.getpixel((0, 0))[3], 0)
                a, b, c, d, e, f, g, h = inverse
                for (x, y), (u, v) in zip(points, source):
                    self.assertEqual(mask.getpixel((x, y)), 255)
                    w = g*x + h*y + 1
                    self.assertAlmostEqual((a*x+b*y+c)/w, u, delta=.01)
                    self.assertAlmostEqual((d*x+e*y+f)/w, v, delta=.01)

    def test_right_edge_is_nearer_and_floppy_is_thinner_than_cd(self):
        rims = {}
        for system, left, right in [('NES', 251, 685), ('SNES', 90, 837), ('Mega Drive', 178, 792),
                                    ('PlayStation', 170, 780), ('DOS', 235, 735)]:
            with self.subTest(system=system):
                plate, mask, _ = self.original[self.specs[system]['db']]
                body = plate.getchannel('A').point(lambda v: 255 if v >= 220 else 0)
                face = mask.point(lambda v: 255 if v >= 128 else 0)
                far = face.crop((left, 0, left+1, mask.height)).getbbox()
                near = face.crop((right, 0, right+1, mask.height)).getbbox()
                self.assertGreater(near[3] - near[1], 1.08 * (far[3] - far[1]))
                if self.specs[system]['pitch'] == 0:
                    self.assertGreater(far[1], near[1])
                    self.assertLess(far[3], near[3])
                row = (0, 448, mask.width, 449)
                rim = body.crop(row).getbbox()[2] - face.crop(row).getbbox()[2]
                self.assertGreater(rim, 3)
                rims[system] = rim
        self.assertEqual(sorted(rims, key=rims.get)[:2], ['DOS', 'PlayStation'])

    def test_editing_one_camera_preserves_the_other_four(self):
        self.specs['NES']['angle'] = 35
        updated = self.rebuild()
        db = self.specs['NES']['db']
        self.assertEqual(updated.keys(), self.original.keys())
        for key in updated:
            if key == db:
                self.assertNotEqual(updated[key][2], self.original[key][2])
            else:
                self.assertEqual(updated[key], self.original[key])

    def test_flat_shells_have_no_extra_layers(self):
        for spec in self.specs.values():
            spec['angle'] = 0
        self.assertEqual(self.rebuild(), {})

    def test_malformed_model_is_not_silently_flattened(self):
        for key, invalid in [('pitch', 90), ('angle', None), ('distance_widths', 0),
                             ('depth_px', -5), ('plastic_rgb', [300, 0, 0])]:
            with self.subTest(key=key):
                spec = self.specs['NES']
                previous = spec[key]
                spec[key] = invalid
                with self.assertRaisesRegex(ValueError, 'NES'):
                    self.rebuild()
                spec[key] = previous
