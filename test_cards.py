"""Offline end-to-end checks. Run node build.cjs and python package.py first."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

from PIL import Image

from generate import generate, KINDS


ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'out'
FIXTURES = ROOT / 'tests' / 'fixtures'
PLAYLISTS = FIXTURES / 'playlists'
ART = FIXTURES / 'thumbnails'
EXPECTED = ROOT / 'tests' / 'expected' / 'thumbnails'


def digest(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()


def snapshot(folder):
    return {p.relative_to(folder): digest(p) for p in folder.rglob('*') if p.is_file()}


def pixels(path):
    # Lossless recompression is allowed, but even the transparent pixels must match.
    with Image.open(path) as image:
        return image.size, image.mode, hashlib.sha256(image.tobytes()).hexdigest()


class StandaloneCards(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        catalog = json.loads((OUT / 'catalog.json').read_text('utf-8'))
        cls.packs = {}
        for row in catalog['themes']:
            pack = OUT / f"{row['id']}-{row['release']}.zip"
            cards = OUT / 'catalog' / 'cards' / (catalog['cards'][row['pack']] + '.zip')
            cls.packs[row['id']] = (pack, cards, row['pack'])

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.pack, self.cards, _ = self.packs['after-credits']

    def test_menu_textures_and_clock(self):
        names = set(json.loads((ROOT / "icons.json").read_bytes()))
        self.assertEqual(len(names), 120)
        with ZipFile(self.pack) as theme:
            for name in sorted(names):
                with self.subTest(name=name), theme.open(f'png/{name}.png') as member:
                    with Image.open(member) as icon:
                        self.assertEqual(icon.size, (192, 192))
                        bounds = icon.getchannel('A').point(lambda alpha: 255 if alpha > 38 else 0).getbbox()
                        if name == 'clock':
                            self.assertIsNone(icon.getchannel('A').getbbox())
                        elif name != 'dialog-slice':
                            self.assertIsNotNone(bounds)
                            self.assertGreater(min(bounds), 0)
                            self.assertLess(max(bounds), icon.width)

    def test_all_packs_and_reference_images(self):
        before = snapshot(FIXTURES)
        expected = {p.relative_to(EXPECTED) for p in EXPECTED.rglob('*.png')}
        self.assertEqual(len(expected), 15)
        self.assertTrue({'after-credits', 'night-air', 'sakura', 'neon-sunset',
                         'silent-peaks', 'moon-base'} <= self.packs.keys())
        for key, (pack, cards, sha) in self.packs.items():
            with self.subTest(theme=key):
                self.assertEqual(digest(pack), sha)
                self.assertEqual(digest(cards), cards.stem)
                dest = self.root / key
                self.assertEqual(generate(pack, cards, PLAYLISTS, ART, dest), 5)
                tree = dest / 'thumbnails'
                self.assertEqual({p.relative_to(tree) for p in tree.rglob('*.png')}, expected)
                for rel in sorted(expected):
                    rendered = pixels(tree / rel)
                    self.assertEqual(rendered[:2], ((1000, 1152), 'RGBA'), str(rel))
                    if key == 'after-credits':
                        self.assertEqual(rendered, pixels(EXPECTED / rel), str(rel))
        self.assertEqual(snapshot(FIXTURES), before)

    def test_text_fallback_produces_three_identical_views_for_each_name(self):
        playlist = self.root / 'DOS.lpl'
        titles = ['Восход', 'Закат']
        playlist.write_text(json.dumps({'items': [{'label': t} for t in titles]}), 'utf-8')
        self.assertEqual(generate(self.pack, self.cards, playlist, None, self.root), 2)
        tree = self.root / 'thumbnails' / 'DOS'
        labels = []
        for title in titles:
            pages = [pixels(tree / kind / (title + '.png')) for kind in KINDS]
            self.assertEqual(pages[0][:2], ((976, 896), 'RGBA'))
            self.assertEqual(len(set(pages)), 1)
            labels.append(pages[0])
        self.assertNotEqual(*labels)

    def test_label_source_priority(self):
        # Sample the centre of a square insert. The three colours identify which
        # input was fitted to the case, independently of the upright frames.
        db = 'Sony - PlayStation'
        source = self.root / 'art'
        name = 'Lake Line.png'
        colors = {'Named_Snaps': 'red', 'Named_Titles': 'blue', 'Named_Boxarts': 'lime'}
        for kind, color in colors.items():
            with self.subTest(preferred=kind):
                image = Image.new('RGB', (80, 80), color)
                path = source / db / kind / name
                path.parent.mkdir(parents=True)
                image.save(path)
                dest = self.root / kind
                generate(self.pack, self.cards, PLAYLISTS / (db + '.lpl'), source, dest)
                with Image.open(dest / 'thumbnails' / db / 'Named_Boxarts' / name) as result:
                    self.assertEqual(result.getpixel((500, 399))[:3], image.getpixel((0, 0)))

    def test_mismatched_recipe_is_rejected_before_output(self):
        wrong_cards = self.packs['sakura'][1]
        with self.assertRaises(ValueError):
            generate(self.pack, wrong_cards, PLAYLISTS, ART, self.root)
        self.assertFalse((self.root / 'thumbnails').exists())

    def test_offline_store_only_contains_declared_data(self):
        prefix = 'theme-store/'
        with ZipFile(OUT / 'theme-store.zip') as store:
            manifest = store.read(prefix + 'catalog.json')
            self.assertEqual(manifest, (OUT / 'catalog.json').read_bytes())
            doc = json.loads(manifest)
            expected = {prefix + 'catalog.json'}
            for row in doc['themes']:
                key, version = row['id'], row['release']
                card_hash = doc['cards'][row['pack']]
                assets = {f'{key}-{version}.zip': row['pack'],
                          f"catalog/{key}/preview-{row['preview']}.png": row['preview'],
                          f'catalog/cards/{card_hash}.zip': card_hash}
                if row['pack'] in doc['wallpapers']:
                    assets[f'{key}-wallpapers-{version}.zip'] = doc['wallpapers'][row['pack']]
                for name, sha in assets.items():
                    data = store.read(prefix + name)
                    self.assertEqual(hashlib.sha256(data).hexdigest(), sha)
                    expected.add(prefix + name)
            self.assertCountEqual(store.namelist(), expected)

    def test_unpacked_kit_works_outside_checkout_without_explicit_zip_paths(self):
        kit = self.root / 'kit'
        kit.mkdir()
        # Older kits can coexist in out/ after a release build.
        row = next(item for item in json.loads((OUT / 'catalog.json').read_bytes())['themes']
                   if item['id'] == 'after-credits')
        bundle = OUT / 'standalone' / f"after-credits-standalone-{row['release']}.zip"
        with ZipFile(bundle) as archive:
            for name in ('generate.py', 'card_engine.py'):
                self.assertEqual(archive.read(name), (ROOT / name).read_bytes())
            for name in ('generate.py', 'card_engine.py', 'theme.zip', 'cards.zip',
                         'INSTALL.md', 'requirements.txt', 'wallpapers.zip'):
                (kit / name).write_bytes(archive.read(name))
        dest = self.root / 'output'
        subprocess.run([sys.executable, '-E', '-B', str(kit / 'generate.py'),
                        '--playlists', str(PLAYLISTS / 'DOS.lpl'), '--art', str(ART),
                        '--output', str(dest)], cwd=self.root, check=True, stdout=subprocess.PIPE)
        for path in (EXPECTED / 'DOS').rglob('*.png'):
            rel = path.relative_to(EXPECTED)
            self.assertEqual(pixels(dest / 'thumbnails' / rel), pixels(path), str(rel))

    def test_an_angle_change_is_local_to_one_system(self):
        from compile_cards import compile_recipe

        config = json.loads((ROOT / 'after-credits' / 'media.json').read_text('utf-8'))
        config['NES']['angle'] = 35
        media = self.root / 'media.json'
        media.write_text(json.dumps(config), 'utf-8')
        recipe = self.root / 'turned.zip'
        recipe.write_bytes(compile_recipe('after-credits', self.pack, media=media))
        self.assertEqual(generate(self.pack, recipe, PLAYLISTS, ART, self.root), 5)
        tree = self.root / 'thumbnails'
        for path in EXPECTED.rglob('*.png'):
            rel = path.relative_to(EXPECTED)
            self.assertEqual(pixels(tree / rel) != pixels(path),
                             rel.parts[0] == config['NES']['db'], str(rel))


if __name__ == '__main__':
    unittest.main()
