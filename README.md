# RetroArch Themes for Apple TV

Six XMB themes with custom menu icons, fonts with Latin and Cyrillic support, and color wordmarks on transparent backgrounds. Each theme ZIP contains **107 transparent playlist logos**, 120 menu icons, five content icons and two 1080p wallpapers.

[Download the packs](https://github.com/vakalistratov86/retroarch-themes/releases) · [Platform credits](ATTRIBUTION.txt) · [Retro Library](https://github.com/vakalistratov86/retro-library)

## Gallery

Select an English preview to download its ZIP. These previews are rendered from the theme assets. RetroArch controls the final layout, text size, language and selection effects.

### After Credits · Alegreya Sans Bold

A traveller in a red cloak discovers an abandoned arcade at sunset. Each playlist takes the traveller to a different ruin, from an autumn forest to a frozen lake.

[![After Credits main menu with five playlist logos](catalog/after-credits/preview-ee28f9bf40cb50139d1c30c19d9a27c93fa61302df67f1c09869d02c06838ad8.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.2.0/after-credits-2.2.0.zip)

[See the five aged media templates and six automatic playlist backgrounds](after-credits/README.md)

### Night Air · Pixelify Sans

A pixel skyline under a full moon, with bright sprite icons.

[![Night Air main menu with five playlist logos](catalog/night-air/preview-df1a5e0e7302f7692690e949b117c9fbe49c95df71498dc9621d708b77600744.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.1.0/night-air-2.1.0.zip)

### Sakura · Prata

Cherry blossoms, warm paper tones and ink silhouettes.

[![Sakura main menu with five playlist logos](catalog/sakura/preview-02baedda8d6d83b48351fc9a56ad6a52f9b97e0ed4b8c163e44169058e7dd894.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.1.0/sakura-2.1.0.zip)

### Neon Sunset · Russo One

A glowing horizon with neon outlines in pink and cyan.

[![Neon Sunset main menu with five playlist logos](catalog/neon-sunset/preview-f8be10ec0281aed2104ca96127eac356892e429773c0aba8c85a98bfa72598c8.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.1.0/neon-sunset-2.1.0.zip)

### Silent Peaks · Nunito

A mountain lake framed by trees, with enamel-style icons.

[![Silent Peaks main menu with five playlist logos](catalog/silent-peaks/preview-a201d6ef94e96386f6b138fa038e91095cff001a852f533272e87c7d836cdbdc.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.1.0/silent-peaks-2.1.0.zip)

### Moon Base · IBM Plex Mono

A lunar station with fine instrument markings and orange highlights.

[![Moon Base main menu with five playlist logos](catalog/moon-base/preview-900019f1651811b6138fad4e78c14022225ae1fe0cb5fbcb9cfd1661bba8e184.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.1.0/moon-base-2.1.0.zip)

## Install with Retro Library

1. Use [Retro Library 1.8.0 or later](https://github.com/vakalistratov86/retro-library) for automatic playlist backgrounds. Open RetroArch on Apple TV and keep its file server available.
2. Open **Configurations → Theme catalog** in Retro Library. Choose a theme, review its preview and confirm the transfer.
3. After verification, fully quit and reopen RetroArch to reload cached textures. To switch back, choose **Restore original** in the catalog.

For an existing After Credits installation, refresh the catalog and choose **Check files** once after upgrading Retro Library. XMB switches scenes locally when you change playlists. Versions 1.7.1 and 1.7.2 use the shared playlist background.

Retro Library matches logos to RetroArch playlist names. For example, the PlayStation playlist uses `Sony - PlayStation.png`. Four systems have custom lettering or a composite mark. See [the full list](ATTRIBUTION.txt) for sources and adjustments.

### Game artwork

Retro Library builds three thumbnail views locally from your covers, title screens and gameplay images. NES, SNES and Mega Drive each have a distinct cartridge shape. PlayStation uses a CD jewel case in After Credits and a stylized shell with disc details in the other themes. DOS uses a floppy disk. Use **Start** to open the full-screen preview, then **Search** (RetroPad X) to cycle through the available views.

Logo coverage is independent of upload and emulator support. The five systems above have dedicated shell templates. The ZIP files contain no games, BIOS files, game screenshots or personal artwork.

## Manual installation

Back up your existing Custom icons and menu configuration. Copy the contents of the pack's `png/` into `assets/xmb/custom/png/`. Set the menu driver to XMB, choose Custom icons, select the supplied font and menu wallpaper, and disable the menu shader. For dynamic wallpapers copy `playlist.png` under each playlist's name in the configured wallpaper directory. Retro Library handles local cartridge composition and transfer automatically. Only the selected games receive generated thumbnails.

## Catalog and builds

[Catalog schema 2](catalog.json) lists stable ids, titles, styles, text colors, font names, release numbers and SHA-256 digests. The NAS reads the main branch on startup, at 15-minute intervals and on demand. Publish the release assets before making new catalog entries visible. Previews use `catalog/<id>/preview-<sha256>.png`. Archives use `releases/download/v<release>/<id>-<release>.zip`. Keep previous releases available for pinned installations.

Run from this directory with Node.js, Python 3 and the supplied fonts.

```sh
npm install --no-save @napi-rs/canvas@1.2.1
python -m pip install fonttools Pillow
node build.cjs
python package.py
```

The release map in `package.py` keeps unchanged themes on their existing versions. The optional top-level `wallpapers` map in schema 2 links a theme ZIP's SHA-256 to the SHA-256 of `<id>-wallpapers-<release>.zip` in the same release. Older clients ignore the map. Publish both archives before updating the catalog. Each companion contains static 16:9 PNGs named after RetroArch playlists at the ZIP root. Retro Library uses `playlist.png` for supported systems without a dedicated image.

Generated files go to `out/`. Check the generated manifest before publishing. The five 976 × 896 transparent PNG shells use pixel coordinates [x, y, width, height] in `labels.json` for their labels. The generator needs no ROMs or personal artwork. Font binaries under `fonts/` come from [Google Fonts](https://github.com/google/fonts) and include their respective OFL notices. Pixelify Sans and Nunito use static instances at weights 600 and 800. Night Air maps Cyrillic O (U+041E) and Pe (U+041F) to the font's O and Pi outlines. The packer checks all 66 Russian letters at three sizes with no system fallback. The build tools and original artwork use the [MIT license](LICENSE). Third-party logos and fonts retain their respective rights. See [credits](ATTRIBUTION.txt).
