"""Build a self-contained catalog in out/. Never modify a released pack in place."""
import argparse
import hashlib
import json
from pathlib import Path
import zipfile

from check_fonts import verify
from compile_cards import compile_recipe

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--stage-catalog', action='store_true',
                    help='also copy the catalog and its public resources into the working tree')
args = parser.parse_args()

KIT_VERSION = '2.4.0'
RELEASES = {
    'night-air': '2.1.0',
    'sakura': '2.1.0',
    'neon-sunset': '2.1.0',
    'silent-peaks': '2.1.0',
    'moon-base': '2.1.0',
    'after-credits': KIT_VERSION,
}


def write_archive(archive, entries):
    with zipfile.ZipFile(archive, 'w') as bundle:
        for name, path in sorted(entries.items()):
            entry = zipfile.ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)


platforms = sorted(Path('platforms').glob('*.png'))
assert len(platforms) == 107
menu_icons = set(json.loads(Path('icons.json').read_bytes()))
assert len(menu_icons) == 120
Path('out/platforms.json').write_text(json.dumps([p.stem for p in platforms], indent=2) + '\n')

catalog = []
wallpapers = {}
cards = {}
output = Path('out')
standalone = output / 'standalone'
standalone.mkdir(exist_ok=True)
(output / 'catalog' / 'cards').mkdir(exist_ok=True, parents=True)
for key, version in RELEASES.items():
    root = Path('out') / key
    font = Path('fonts') / key
    verify((font / 'font.ttf').read_bytes())
    dest = output / 'catalog' / key
    dest.mkdir(exist_ok=True, parents=True)
    metadata = json.loads((root / 'meta.json').read_text('utf-8'))
    preview = (root / 'preview.png').read_bytes()
    assert len(preview) <= 2 * 1024**2, key
    digest = hashlib.sha256(preview).hexdigest()
    archive = root.parent / f'{key}-{version}.zip'
    entries = {name: root / name for name in ('menu.png', 'playlist.png', 'labels.json')}
    entries.update({name: font / name for name in ('font.ttf', 'OFL.txt')})
    systems = set(json.loads((root / 'labels.json').read_bytes()))
    assert len(systems) == 5 and systems <= {p.stem for p in platforms}
    icons = menu_icons | {p.stem for p in platforms} | {name + '-content' for name in systems}
    for folder, names in (('png', icons), ('shells', systems)):
        for name in names:
            filename = f'{folder}/{name}.png'
            entries[filename] = root / filename
    entries['ATTRIBUTION.txt'] = Path('ATTRIBUTION.txt')
    if key == 'after-credits':
        credits = root / 'ATTRIBUTION.txt'
        credits.write_bytes(entries['ATTRIBUTION.txt'].read_bytes().rstrip() + b'\n\n' +
                            Path('after-credits/ATTRIBUTION.txt').read_bytes())
        entries['ATTRIBUTION.txt'] = credits
    assert len(entries) == 243
    assert sum(p.stat().st_size for p in entries.values()) <= 32 * 1024**2, key
    write_archive(archive, entries)
    assert archive.stat().st_size <= 16 * 1024**2, key
    (dest / f'preview-{digest}.png').write_bytes(preview)
    catalog.append(dict(metadata, release=version, preview=digest, pack=hashlib.sha256(archive.read_bytes()).hexdigest()))
    recipe = compile_recipe(key, archive)
    if len(recipe) > 16 * 1024**2:
        raise ValueError('Card ZIP exceeds 16 MiB')
    card_hash = hashlib.sha256(recipe).hexdigest()
    card_file = output / 'catalog' / 'cards' / f'{card_hash}.zip'
    card_file.write_bytes(recipe)
    cards[catalog[-1]['pack']] = card_hash
    kit = {name: Path(name) for name in ('generate.py', 'card_engine.py', 'INSTALL.md', 'LICENSE')}
    kit.update({'theme.zip': archive, 'cards.zip': card_file, 'preview.png': root / 'preview.png',
                'requirements.txt': Path('requirements-cards.txt')})

    if key == 'after-credits':
        # Leave the main ZIP and each schema 2 row readable by older clients.
        names = systems | {'Nintendo - Game Boy'}
        scenes = {f'{name}.png': root / 'wallpapers' / f'{name}.png' for name in names}
        companion = root.parent / f'{key}-wallpapers-{version}.zip'
        assert sum(p.stat().st_size for p in scenes.values()) <= 32 * 1024**2, key
        write_archive(companion, scenes)
        assert companion.stat().st_size <= 16 * 1024**2, key
        wallpapers[catalog[-1]['pack']] = hashlib.sha256(companion.read_bytes()).hexdigest()
        kit['wallpapers.zip'] = companion
        kit['AFTER-CREDITS.md'] = Path('after-credits/SETUP.md')
    write_archive(standalone / f'{key}-standalone-{KIT_VERSION}.zip', kit)
    print(key, card_hash)

manifest = dict(schema=2, themes=catalog, wallpapers=wallpapers, cards=cards)
raw = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode('utf-8')
(output / 'catalog.json').write_bytes(raw)
# A separate data-only distribution for offline clients. Include only files
# listed in this build, even if out/ contains private tests or older releases.
store = {'catalog.json': output / 'catalog.json'}
for row in catalog:
    key, version = row['id'], row['release']
    relative = [f'{key}-{version}.zip', f"catalog/{key}/preview-{row['preview']}.png",
                f"catalog/cards/{cards[row['pack']]}.zip"]
    if row['pack'] in wallpapers:
        relative.append(f'{key}-wallpapers-{version}.zip')
    for name in relative:
        store[name] = output / name
write_archive(output / 'theme-store.zip', {'theme-store/' + name: path for name, path in store.items()})

if args.stage_catalog:
    # Local experiments or different native rendering libraries must not repoint
    # a published release to a digest that its GitHub assets do not have.
    current = json.loads(Path('catalog.json').read_bytes())
    for row in current['themes']:
        if RELEASES.get(row['id']) != row['release']:
            continue
        if row not in catalog or current.get('wallpapers', {}).get(row['pack']) != wallpapers.get(row['pack']):
            raise SystemExit('Existing release changed. Use a new version for ' + row['id'])
    for row in catalog:
        for path in (Path('catalog', row['id'], f"preview-{row['preview']}.png"),
                     Path('catalog', 'cards', cards[row['pack']] + '.zip')):
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes((output / path).read_bytes())
    Path('catalog.json').write_bytes(raw)
    for view in ('main', 'settings', 'icons', 'nes', 'playlist'):
        filename = Path('after-credits', f'{view}-preview.png')
        filename.write_bytes((output / filename).read_bytes())
