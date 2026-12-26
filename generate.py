"""Build a new RetroArch thumbnails tree from local JSON playlists and artwork."""
import argparse
import json
from pathlib import Path, PureWindowsPath
import re
import tempfile
import unicodedata
from zipfile import BadZipFile, ZipFile


HERE = Path(__file__).resolve().parent
KINDS = ('Named_Boxarts', 'Named_Snaps', 'Named_Titles')
RESERVED = re.compile(r'(?:CON|PRN|AUX|NUL|CONIN\$|CONOUT\$|(?:COM|LPT)[1-9¹²³])', re.I)


def unlinked(path):
    """Do not follow links or Windows directory junctions in a library tree."""
    if path.is_symlink() or (hasattr(path, 'is_junction') and path.is_junction()):
        raise ValueError(f'Linked paths are not supported: {path}')
    return path


def thumbnail_name(title):
    # RetroArch replaces these characters individually, including the ampersand.
    name = re.sub(r'[&*/:`"<>?\\|]', '_', title) + '.png'
    if (name.startswith('.') or re.search(r'[\x00-\x1f]', name)
            or RESERVED.fullmatch(name.split('.')[0].rstrip())
            or len(name.encode('utf-8')) > 220):
        raise ValueError(f'Unsafe thumbnail name: {name!r}')
    return name


def games(playlists, systems):
    """Use canonical .lpl filenames, never a game path as a filesystem location."""
    files = sorted(playlists.iterdir()) if playlists.is_dir() else [playlists]
    seen = set()
    for path in files:
        db = path.stem
        if path.suffix.lower() != '.lpl' or db not in systems:
            continue
        if db.startswith('.') or re.search(r'[\\/:\x00-\x1f]', db):
            raise ValueError(f'Unsafe playlist name: {db!r}')
        data = json.loads(unlinked(path).read_text(encoding='utf-8-sig'))
        if not isinstance(data, dict) or not isinstance(data.get('items'), list):
            raise ValueError(f'Expected a JSON playlist with an items array: {path}')
        for i, item in enumerate(data['items'], 1):
            if not isinstance(item, dict):
                raise ValueError(f'Invalid item {i} in {path}')
            title = item.get('label')
            if title is None or (isinstance(title, str) and not title.strip()):
                rom = item.get('path')
                title = PureWindowsPath(rom).stem if isinstance(rom, str) else None
            if not isinstance(title, str) or not title.strip():
                raise ValueError(f'Missing game label and filename at item {i} in {path}')
            name = thumbnail_name(title)
            key = unicodedata.normalize('NFC', f'{db}/{name}').casefold()
            if key in seen:
                raise ValueError(f'Conflicting thumbnail names: {db}/{name}')
            seen.add(key)
            yield db, title, name
    if not seen:
        raise ValueError('No games found. Use a supported <system>.lpl with an items array.')


def generate(pack, recipe, playlists, art, output):
    """Return the game count. Publish only after every card has rendered."""
    from card_engine import CardEngine

    for path in (pack, recipe, playlists, art, output):
        if path is not None:
            unlinked(path)
    if art is not None and not art.is_dir():
        raise ValueError(f'Expected a thumbnails directory: {art}')
    for source in (playlists, art):
        if source and source.is_dir() and output.resolve().is_relative_to(source.resolve()):
            raise ValueError(f'Choose an output outside {source}')
    target = output / 'thumbnails'
    if unlinked(target).exists():
        raise ValueError(f'Already exists: {target}. Choose a fresh output directory.')

    with ZipFile(pack) as base, ZipFile(recipe) as cards:
        engine = CardEngine(base, cards)
        output.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix='.cards-', dir=output) as temp:
            tree = Path(temp) / 'thumbnails'
            source = art if art is not None else Path(temp) / 'no-art'
            count = 0
            for db, title, name in games(playlists, engine.systems):
                folder = unlinked(source / db)
                paths = {kind: unlinked(unlinked(folder / kind) / name) for kind in KINDS}
                for path in paths.values():
                    if path.exists() and not path.is_file():
                        raise ValueError(f'Expected an image file: {path}')
                pending = set(KINDS)
                for kind, png in engine.render(db, title, paths):
                    if kind not in pending:
                        raise ValueError(f'Unexpected thumbnail kind: {kind}')
                    pending.remove(kind)
                    dest = tree / db / kind
                    dest.mkdir(parents=True, exist_ok=True)
                    with (dest / name).open('xb') as f:
                        f.write(png)
                if pending:
                    raise ValueError(f'Incomplete card set: {db}/{name}')
                count += 1
            tree.rename(target)
    return count


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pack', type=Path, default=HERE / 'theme.zip',
                        help='XMB theme ZIP (default: theme.zip next to this script)')
    parser.add_argument('--recipe', type=Path, default=HERE / 'cards.zip',
                        help='matching card ZIP (default: cards.zip next to this script)')
    parser.add_argument('--playlists', type=Path, required=True,
                        help='one <system>.lpl or a directory of standard RetroArch playlists')
    parser.add_argument('--art', type=Path,
                        help='input thumbnails directory (omit for text labels only)')
    parser.add_argument('--output', type=Path, required=True,
                        help='destination outside inputs, with no existing thumbnails directory')
    args = parser.parse_args(argv)
    try:
        count = generate(**vars(args))
    except (BadZipFile, ImportError, OSError, ValueError) as exc:
        parser.error(str(exc))
    print(f'{count} games, {count * len(KINDS)} PNGs in {args.output / "thumbnails"}')


if __name__ == '__main__':
    main()
