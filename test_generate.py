"""Exercise the local playlist reader and output boundaries without any live library."""
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from zipfile import ZipFile

import generate


class FakeEngine:
    systems = {'DOS', 'Sony - PlayStation'}

    def __init__(self, pack, recipe):
        self.payload = pack.read('test') + recipe.read('test')

    def render(self, db, title, paths):
        for kind in generate.KINDS:
            path = paths[kind]
            image = path.read_bytes() if path.is_file() else title.encode()
            yield kind, self.payload + image


class GeneratorTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.pack = self.root / 'theme.zip'
        self.recipe = self.root / 'cards.zip'
        for archive, token in ((self.pack, b'p'), (self.recipe, b'r')):
            with ZipFile(archive, 'w') as bundle:
                bundle.writestr('test', token)
        self.playlists = self.root / 'playlists'
        self.playlists.mkdir()
        self.art = self.root / 'art'
        self.art.mkdir()
        self.out = self.root / 'result'
        self.target = self.out / 'thumbnails'
        self.playlist = self.playlists / 'DOS.lpl'
        self.write_items([{'label': 'Game'}])
        engine = patch.dict('sys.modules', card_engine=SimpleNamespace(CardEngine=FakeEngine))
        engine.start()
        self.addCleanup(engine.stop)

    def write_items(self, items):
        self.playlist.write_text(json.dumps({'items': items}, ensure_ascii=False), 'utf-8-sig')

    def build(self):
        return generate.generate(self.pack, self.recipe, self.playlists, self.art, self.out)

    def test_directory_non_ascii_names_and_art_preserved(self):
        self.write_items([{'label': 'Игра: A/B & Я'}, {'path': r'C:\Группа\Друг.dosz'},
                          {'path': '/roms/Moon.zip', 'label': ''}])
        (self.playlists / 'other.lpl').write_text('ignored')
        (self.playlists / 'Sony - PlayStation.lpl').write_bytes(self.playlist.read_bytes())
        original = self.playlist.read_bytes()
        name = 'Игра_ A_B _ Я.png'
        cover = self.art / 'DOS' / 'Named_Boxarts' / name
        cover.parent.mkdir(parents=True)
        cover.write_bytes(b'cover')
        self.assertEqual(self.build(), 6)
        self.assertEqual(len(list(self.target.rglob('*.png'))), 18)
        self.assertEqual((self.target / cover.relative_to(self.art)).read_bytes(), b'prcover')
        for title in ('Друг', 'Moon'):
            path = self.target / 'Sony - PlayStation' / 'Named_Titles' / (title + '.png')
            self.assertEqual(path.read_bytes(), b'pr' + title.encode())
        self.assertEqual(cover.read_bytes(), b'cover')
        self.assertEqual(self.playlist.read_bytes(), original)

    def test_cli_defaults_single_file_without_art(self):
        with patch.object(generate, 'HERE', self.root), redirect_stdout(StringIO()) as log:
            generate.main(['--playlists', str(self.playlist), '--output', str(self.out)])
        self.assertIn('3 PNGs', log.getvalue())
        for path in self.target.rglob('*.png'):
            self.assertEqual(path.read_bytes(), b'prGame')

    def test_reject_invalid_entries_and_collisions_without_partial_files(self):
        for invalid in ({}, None, {'label': 4}, {'label': 'NUL'}, {'label': '../outside'},
                        {'label': 'a\n'}, {'label': 'я'*120}, {'label': 'a:b'}, {'label': 'a&b'}):
            with self.subTest(invalid=invalid):
                self.write_items([{'label': 'A_B'}, invalid])
                with self.assertRaises(ValueError):
                    self.build()
                self.assertEqual(list(self.out.iterdir()), [])

    def test_empty_unknown_and_malformed_playlists(self):
        for invalid in ('not JSON', '{}', '[]', '{"items":[]}', '{"items":"game"}'):
            self.playlist.write_text(invalid)
            with self.assertRaises(ValueError):
                self.build()
        self.playlist.rename(self.playlists / 'Unknown.lpl')
        with self.assertRaisesRegex(ValueError, 'No games'):
            self.build()

    def test_preserve_existing_tree_and_refuse_overlapping_inputs(self):
        self.target.mkdir(parents=True)
        personal = self.target / 'personal.png'
        personal.write_bytes(b'keep')
        with self.assertRaisesRegex(ValueError, 'Already exists'):
            self.build()
        self.assertEqual(personal.read_bytes(), b'keep')
        for self.out in (self.art, self.art / 'nested', self.playlists):
            with self.assertRaisesRegex(ValueError, 'outside'):
                self.build()
            self.assertFalse((self.out / 'thumbnails').exists())

    def test_refuse_linked_art_and_output(self):
        linked = self.art / 'DOS'
        try:
            linked.symlink_to(self.root, target_is_directory=True)
        except OSError as exc:
            self.skipTest(f'Symlinks unavailable: {exc}')
        with self.assertRaisesRegex(ValueError, 'Linked'):
            self.build()
        linked.unlink()
        self.target.symlink_to(self.art, target_is_directory=True)
        with self.assertRaisesRegex(ValueError, 'Linked'):
            self.build()
        self.assertEqual(list(self.art.iterdir()), [])


if __name__ == '__main__':
    unittest.main()
