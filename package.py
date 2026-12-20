"""Package generated assets, never a game library. Run after node build.cjs."""
import hashlib
import json
from pathlib import Path
import zipfile

from check_fonts import verify

VERSION = '2.1.0'
platforms = sorted(Path('platforms').glob('*.png'))
assert len(platforms) == 107
Path('out/platforms.json').write_text(json.dumps([p.stem for p in platforms], indent=2) + '\n')

catalog = []
for key in ('night-air', 'sakura', 'neon-sunset', 'silent-peaks', 'moon-base'):
    root = Path('out') / key
    font = Path('fonts') / key
    verify((font / 'font.ttf').read_bytes())
    dest = Path('catalog') / key
    dest.mkdir(exist_ok=True, parents=True)
    metadata = json.loads((root / 'meta.json').read_text('utf-8'))
    preview = (root / 'preview.png').read_bytes()
    digest = hashlib.sha256(preview).hexdigest()
    (dest / f'preview-{digest}.png').write_bytes(preview)
    archive = root.parent / f'{key}-{VERSION}.zip'
    entries = {name: root / name for name in ('menu.png', 'playlist.png', 'labels.json')}
    entries.update({name: font / name for name in ('font.ttf', 'OFL.txt')})
    for folder in ('png', 'shells'):
        entries.update({p.relative_to(root).as_posix(): p for p in (root / folder).glob('*.png')})
    entries['ATTRIBUTION.txt'] = Path('ATTRIBUTION.txt')
    assert all(('png/' + p.name) in entries for p in platforms)
    assert len(entries) == 140 + len(platforms) - 5 + 1
    with zipfile.ZipFile(archive, 'w') as bundle:
        for name, path in sorted(entries.items()):
            entry = zipfile.ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
    catalog.append(dict(metadata, release=VERSION, preview=digest, pack=hashlib.sha256(archive.read_bytes()).hexdigest()))
Path('catalog.json').write_text(json.dumps(dict(schema=2, themes=catalog), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
