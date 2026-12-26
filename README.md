# RetroArch Themes for Apple TV

Six XMB themes with custom menu icons, fonts with Latin and Cyrillic support, and color wordmarks on transparent backgrounds. Each theme ZIP contains **107 transparent playlist logos**, 120 menu icons, five content icons and two 1080p wallpapers.

**[Download the 2.4.0 standalone kits](https://github.com/vakalistratov86/retroarch-themes/releases/tag/v2.4.0)** · [After Credits ZIP](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/after-credits-standalone-2.4.0.zip) · [Offline catalog for NAS](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/theme-store.zip)

Choose any of the six kits to generate cards from your own playlists and artwork without a NAS or Retro Library. Extract the kit, install Python 3.12 and run these commands inside the extracted folder. Replace the three paths with your own.

```sh
python -m pip install -r requirements.txt
python generate.py --playlists "/path/to/playlists" --art "/path/to/thumbnails" --output "/path/to/new-build"
```

The generator writes three PNGs per game into a new thumbnails tree. Once the dependencies are installed you can disconnect from the network. The [manual setup guide](INSTALL.md) covers XMB, backgrounds and thumbnail slots.

[Gallery](#gallery) · [Build a standalone kit](#catalog-and-builds) · [Установка на русском](INSTALL.md) · [Published resource packs](https://github.com/vakalistratov86/retroarch-themes/releases) · [Platform credits](ATTRIBUTION.txt)

## Catalog and builds

Start with this repository, Node.js and Python 3.12. Install the dependencies from the repository root.

```sh
npm install --no-save @napi-rs/canvas@1.2.1
python -m pip install -r requirements.txt
```

Build the artwork, then package the six themes locally.

```sh
node build.cjs
python package.py
```

Each `out/standalone/<id>-standalone-2.4.0.zip` contains the XMB assets in `theme.zip`, the matching `cards.zip`, a preview, a Python generator with its dependency list, installation instructions and license. After Credits also includes `wallpapers.zip`. The standalone version is **2.4.0**. After Credits includes the **2.4.0** menu, six original backgrounds and [clock settings](after-credits/SETUP.md). The other five kits retain their original **2.1.0** resource packs.

### Try the five demo games

From the repository root, extract one kit into a fresh directory. This example generates fifteen PNGs from the [included fictional games](tests/README.md).

```sh
python -m zipfile -e out/standalone/after-credits-standalone-2.4.0.zip out/demo-kit
python out/demo-kit/generate.py --playlists tests/fixtures/playlists --art tests/fixtures/thumbnails --output out/demo
```

Look in `out/demo/thumbnails/<system>/` for `Named_Boxarts`, `Named_Snaps` and `Named_Titles`. Use a fresh output directory for each run. Omit `--art` to print the game names on the labels. The generator never needs ROMs, a NAS or a second checkout.

### Manual installation

An extracted kit works on its own with Python 3.12 and Pillow. On a different computer, run `python -m pip install -r requirements.txt` from the extracted kit first. Use your own playlist directory or a single JSON `.lpl` file for `--playlists` and your original thumbnail directory for `--art`. Keep the output separate from both inputs.

Back up existing XMB settings, playlists and Custom icons. Transfer the generated thumbnails and theme assets following [INSTALL.md](INSTALL.md), including the dynamic background directory and the two playlist thumbnail settings. Only the finished images and XMB resources go on the device.

### Check a build

Run both test suites after packaging with the default artwork and camera settings.

```sh
python -m unittest -v
python -m unittest discover -s after-credits -v
```

The tests cover all six themes, compare the fifteen After Credits images with [reference PNGs](tests/README.md), exercise missing artwork and check that changing one camera leaves the other systems unchanged. Verify wallpaper changes and thumbnail cycling separately in RetroArch on the target device.

## Gallery

Select any preview to download its complete 2.4.0 kit. Verify downloads against [SHA256SUMS.txt](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/SHA256SUMS.txt). RetroArch controls the final layout, text size, language and selection effects.

### After Credits · Alegreya Sans Bold

The arcade at sunset is the background for the main menu and settings. Select a console to reveal its own landscape. The new icons use worn enamel, metal, glass and tufts of grass. The clock shows the local date and time as **26.12.2026 17:39**. See [the XMB setup guide](after-credits/SETUP.md).

[![After Credits 2.4 main menu on the arcade background](catalog/after-credits/preview-10c19fb6b092a7bc2c1de88337a36a624108f49e11aaa2478c9dcc46e68f42a2.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/after-credits-standalone-2.4.0.zip)

[![After Credits settings with the brass gear and CRT monitor](after-credits/settings-preview.png)](after-credits/README.md)

[Menu icons in detail](after-credits/icons-preview.png) · [1080p main menu](after-credits/main-preview.png) · [Five media types and six playlist backgrounds](after-credits/README.md)

### Night Air · Pixelify Sans

A pixel skyline under a full moon, with bright sprite icons.

[![Night Air main menu with five playlist logos](catalog/night-air/preview-df1a5e0e7302f7692690e949b117c9fbe49c95df71498dc9621d708b77600744.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/night-air-standalone-2.4.0.zip)

### Sakura · Prata

Cherry blossoms, warm paper tones and ink silhouettes.

[![Sakura main menu with five playlist logos](catalog/sakura/preview-02baedda8d6d83b48351fc9a56ad6a52f9b97e0ed4b8c163e44169058e7dd894.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/sakura-standalone-2.4.0.zip)

### Neon Sunset · Russo One

A glowing horizon with neon outlines in pink and cyan.

[![Neon Sunset main menu with five playlist logos](catalog/neon-sunset/preview-f8be10ec0281aed2104ca96127eac356892e429773c0aba8c85a98bfa72598c8.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/neon-sunset-standalone-2.4.0.zip)

### Silent Peaks · Nunito

A mountain lake framed by trees, with enamel-style icons.

[![Silent Peaks main menu with five playlist logos](catalog/silent-peaks/preview-a201d6ef94e96386f6b138fa038e91095cff001a852f533272e87c7d836cdbdc.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/silent-peaks-standalone-2.4.0.zip)

### Moon Base · IBM Plex Mono

A lunar station with fine instrument markings and orange highlights.

[![Moon Base main menu with five playlist logos](catalog/moon-base/preview-900019f1651811b6138fad4e78c14022225ae1fe0cb5fbcb9cfd1661bba8e184.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/moon-base-standalone-2.4.0.zip)

## Game artwork

NES, SNES and Mega Drive each have a distinct cartridge shape. PlayStation uses a CD jewel case in After Credits and a stylized shell with disc details in the other themes. DOS uses a floppy disk. The 107 logos cover more systems than these five custom shells.

The generator fits the cover to the label. If the cover is missing it tries the title screen, gameplay image and finally the game name. With screenshots available, use **Start** to open the full-screen preview, then **Search** (usually RetroPad **X**) to cycle through the overview, gameplay and title views. If there are no title or gameplay frames, the same labelled shell appears in all three views.

## Optional installation with Retro Library

1. Use [Retro Library 1.9.0 or later](https://github.com/vakalistratov86/retro-library) for automatic card generation and playlist backgrounds. Open RetroArch on Apple TV and keep its file server available.
2. Open **Configurations → Theme catalog** in Retro Library. Choose a theme, review its preview and confirm the transfer.
3. After verification, fully quit and reopen RetroArch to reload cached textures. To switch back, choose **Restore original** in the catalog.

For an existing After Credits installation, refresh the catalog and choose **Check files**. Confirm that the menu background points to the arcade scene in `menu.png`. Set the date format in [Appearance](after-credits/SETUP.md). XMB switches scenes locally when you change playlists. Versions 1.7.1 and 1.7.2 use the shared playlist background.

Clients with support for the `cards` catalog field can use their own copy of the generic [card reader](card_engine.py). No theme scripts run in the service. For offline use, extract [theme-store.zip](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/theme-store.zip) into a staging directory. Move the complete `theme-store/` directory under the service state directory and refresh the catalog. Keep a backup of any previous store. The archive contains only the catalog, previews and verified data packs.

Retro Library matches logos to RetroArch playlist names. For example, the PlayStation playlist uses `Sony - PlayStation.png`. Four systems have custom lettering or a composite mark. See [the full list](ATTRIBUTION.txt) for sources and adjustments.

## Maintaining the catalog

The default build writes to `out/`. The schema 2 manifest in `out/catalog.json` keeps the stable theme rows and links each base ZIP's SHA-256 to its optional `wallpapers` and `cards` digests. Older clients can ignore these maps. The 243 files in each base pack include five transparent 976 × 896 shells and a single source of label rectangles, `labels.json`, with pixel coordinates `[x, y, width, height]`.

| Asset | Local build path |
| --- | --- |
| Base pack | `out/<id>-<release>.zip` |
| Playlist backgrounds | `out/<id>-wallpapers-<release>.zip` |
| Menu preview | `out/catalog/<id>/preview-<sha256>.png` |
| Card data | `out/catalog/cards/<sha256>.zip` |

[cards.json](cards.json) defines the colours, frame positions and fitting rules. [compile_cards.py](compile_cards.py) combines them with any theme-specific geometry. Each card archive holds only JSON and PNG data. Its own schema 1 manifest pins the exact base ZIP by SHA-256. The reader rejects mismatched pairs. See [After Credits](after-credits/README.md#change-a-camera) for a per-system angle change.

For maintainers, `python package.py --stage-catalog` also copies the manifest, previews and card data into the working tree. This checks that rows and wallpaper digests for existing release versions still match [catalog.json](catalog.json). It does not publish or commit files. Give changed base or wallpaper assets a new release version in [package.py](package.py). Make those archives available at `releases/download/v<release>/` before publishing a catalog that references them. Retain the previous releases and card archives for pinned installations.

## Credits

Font binaries under `fonts/` come from [Google Fonts](https://github.com/google/fonts) and include their respective OFL notices. Pixelify Sans and Nunito use static instances at weights 600 and 800. Night Air maps Cyrillic O (U+041E) and Pe (U+041F) to the font's O and Pi outlines. The packer checks all 66 Russian letters at three sizes with no system fallback. The build tools and original artwork use the [MIT license](LICENSE). Third-party logos and fonts retain their respective rights. See [credits](ATTRIBUTION.txt).
