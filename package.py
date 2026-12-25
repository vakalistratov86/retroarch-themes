"""Package generated assets, never a game library. Run after node build.cjs."""
import hashlib
import json
from pathlib import Path
import zipfile

from check_fonts import verify

RELEASES = {
    'night-air': '2.1.0',
    'sakura': '2.1.0',
    'neon-sunset': '2.1.0',
    'silent-peaks': '2.1.0',
    'moon-base': '2.1.0',
    'after-credits': '2.2.0',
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
for key, version in RELEASES.items():
    root = Path('out') / key
    font = Path('fonts') / key
    verify((font / 'font.ttf').read_bytes())
    dest = Path('catalog') / key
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
    assert len(entries) == 243
    assert sum(p.stat().st_size for p in entries.values()) <= 32 * 1024**2, key
    write_archive(archive, entries)
    assert archive.stat().st_size <= 16 * 1024**2, key
    (dest / f'preview-{digest}.png').write_bytes(preview)
    catalog.append(dict(metadata, release=version, preview=digest, pack=hashlib.sha256(archive.read_bytes()).hexdigest()))

    if key == 'after-credits':
        # Leave the main ZIP and each schema 2 row readable by older clients.
        names = systems | {'Nintendo - Game Boy'}
        scenes = {f'{name}.png': root / 'wallpapers' / f'{name}.png' for name in names}
        companion = root.parent / f'{key}-wallpapers-{version}.zip'
        assert sum(p.stat().st_size for p in scenes.values()) <= 32 * 1024**2, key
        write_archive(companion, scenes)
        assert companion.stat().st_size <= 16 * 1024**2, key
        wallpapers[catalog[-1]['pack']] = hashlib.sha256(companion.read_bytes()).hexdigest()

manifest = json.dumps(dict(schema=2, themes=catalog, wallpapers=wallpapers), ensure_ascii=False, indent=2)
Path('catalog.json').write_bytes((manifest + '\n').encode('utf-8'))
