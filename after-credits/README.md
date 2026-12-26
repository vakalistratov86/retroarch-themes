# After Credits

A traveller in a red cloak follows the remains of an arcade through a forgotten valley. The main menu looks out toward the cabinet. Switch playlists to visit the ruins of each system.

**[Download After Credits 2.4.0](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/after-credits-standalone-2.4.0.zip)** · [Manual setup](../INSTALL.md)

**Build from source.** Follow the [build instructions](../README.md#catalog-and-builds) in this repository. Extract `out/standalone/after-credits-standalone-2.4.0.zip` on your computer. The local kit includes the six playlist backgrounds and the generator for all five media types. [INSTALL.md](../INSTALL.md) covers manual installation and rollback.

## XMB menu in 2.4.0

The main menu and settings share the arcade scene in `menu.png`. The time uses the local 24-hour clock. The transparent `clock.png` keeps the digits clear. Follow [the setup guide](SETUP.md) to enable **DD.MM.YYYY HH:MM** and select the correct backdrop.

![Main menu with the RetroArch mark and a processor for Load Core](main-preview.png)

![Settings with a worn brass gear and a glass CRT display](settings-preview.png)

![Close-ups of the weathered XMB icons and the date format](icons-preview.png)

The build renders these XMB previews from the exported PNGs and the included font. Your device controls menu spacing, scaling and language. The playlist examples use [fictional test games](../tests/README.md).

## Generate cards locally

From the extracted kit, install the Python 3.12 dependencies and run the generator. Replace the example paths with your own.

```sh
python -m pip install -r requirements.txt
python generate.py --playlists "/path/to/playlists" --art "/path/to/thumbnails" --output "/path/to/new-build"
```

Keep `theme.zip` and `cards.zip` together beside the script. The generator creates `new-build/thumbnails/` and leaves your original playlists and images untouched. Use a fresh output directory for each run. Omit `--art` to try game names alone.

## Optional installation from Retro Library

In [Retro Library 1.9.0 or later](https://github.com/vakalistratov86/retro-library/blob/main/docs/profiles.md#xmb-themes), open **Configurations → Theme catalog**, refresh the catalog, choose **After Credits** and confirm the transfer. For an existing installation choose **Check files**. Retro Library verifies the archives, transfers the backgrounds and enables dynamic wallpapers. Restart RetroArch once after verification. XMB changes scenes as you move between playlists.

The [published 2.4.0 resource pack](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/after-credits-2.4.0.zip) contains two 1920 × 1080 backgrounds, 120 menu icons, 107 transparent playlist logos, five content icons, five empty shells, the label coordinates, the font and credits. Use the standalone kit above to generate cards. The platform logos, cartridge and disc artwork and six playlist backgrounds are unchanged.

## Game artwork

![PlayStation playlist with the Lake Line jewel case and two sample frames](playlist-preview.png)

![NES playlist mockup with a gently turned cartridge](nes-preview.png)

All five media types turn 25° toward the game list by default. The case and fitted artwork share one perspective. On NES, PlayStation and DOS the camera is level. The top and bottom edges converge toward the far left, making the near right edge appear larger. Title screens and gameplay frames stay straight. XMB displays static PNGs.

![PC floppy and PlayStation jewel case at 25 degrees](pc-ps-preview.png)

The renderer scales the visible rim using the thickness and width of a [3.5-inch floppy](https://xemstudio.com/objects/3-5-inch-floppy-disk-90-mm/) (3.3 mm thick, 90 mm wide) and a [single CD case](https://www.deltamedia.com/collections/cd-jewel-cases/products/copy-of-10-4mm-cd-jewel-case-with-black-tray-holds-2) (10.4 mm thick, 142 mm wide). The floppy keeps its clipped corner. The case shows the clear lid, its catches and the black tray.

![The five media types with fictional games and locally composed previews](media-preview.png)

These synthetic examples originally used the [1.8.2 renderer](https://github.com/vakalistratov86/retro-library/blob/v1.8.2/cartridges.py). The [geometry compiler](geometry.py) now builds the body, shadows, mask and perspective in the theme. The [card reader](../card_engine.py) uses these layers to project the complete labelled face.

| System | Physical reference | Cover placement |
| --- | --- | --- |
| NES | Grey front-loading cartridge with a ribbed left grip | The recess adapts to portrait art. |
| SNES | Grey North American cartridge with moulded side grips | The cover is centred in the wide label area. |
| Mega Drive | Black cartridge with rounded shoulders | Portrait art retains its aspect ratio within the dark label recess. |
| PlayStation | Clear single-CD jewel case with a ribbed black spine | A square insert fills the front. Existing cover branding stays visible. |
| DOS | 3.5-inch floppy with a brushed metal shutter | Portrait art leaves space for the MS-DOS strip when it fits. |

The renderer tries the cover, title screen, gameplay image and finally the game name, in that order. With screenshots available, **Start** opens the full-screen view and **Search** (usually RetroPad **X**) cycles through the overview, gameplay and title views. With only a cover or name, the shell stays visible.

The original drawings use [NES cartridge measurements](https://www.nesdev.org/wiki/NES_cartridge_dimensions), [US SNES cartridge photos](https://www.tradergames.fr/fr/super-nintendo/328189-super-mario-world-super-nintendo-snes-ntsc-usa-cartridge-only.html), [Mega Drive dimensions](https://consolemods.org/wiki/Dimensions_for_Game_Cartridges), [jewel case proportions](https://orphiq.com/resources/what-is-the-size-of-a-cd-case) and the [90 mm diskette specification](https://ecma-international.org/publications-and-standards/standards/ecma-147/) as visual references.

## Playlist backgrounds

![Six illustrated ruins for native XMB playlists](wallpapers-preview.png)

The kit contains six scenes. The five systems above each have a dedicated background. The bonus scene appears if you already have a `Nintendo - Game Boy.lpl` playlist. Game Boy has a wallpaper and playlist logo only. For a playlist without a dedicated scene, copy the archway image from `playlist.png` under that playlist’s name. Keep the arcade as the default background.

### Standalone XMB setup

Use `wallpapers.zip` from the kit or [download the six published wallpapers](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.4.0/after-credits-wallpapers-2.4.0.zip).

1. Extract the PNGs into a separate directory outside Retro Library's managed files. Keep the originals if you already have custom backgrounds.
2. Select that directory under **Settings → Directory → Dynamic Backgrounds**.
3. Under **Settings → User Interface → Appearance**, enable **Dynamic Background** and turn **Shader Pipeline** off. To see cards over the scenery, enable the right thumbnail slot as described in [INSTALL.md](../INSTALL.md).
4. If a scene does not appear, use the full playlist filename with `.png` in place of `.lpl`. See the [XMB guide](https://docs.libretro.com/guides/xmb/#dynamic-backgrounds).

## Change a camera

After the first build, edit [media.json](media.json) in the source checkout. Set `angle` under `NES` to `35`, leaving the other systems at `25`. Run these commands from the repository root.

```sh
python package.py
python -m zipfile -e out/standalone/after-credits-standalone-2.4.0.zip out/kit-35
python out/kit-35/generate.py --playlists tests/fixtures/playlists --art tests/fixtures/thumbnails --output out/demo-35
```

Compare `out/demo-35/thumbnails/` with the [reference images](../tests/expected/thumbnails). Only the NES cards should change. No service update is needed. Restore the original camera and rerun `python package.py` before running the reference tests.

The angle ranges from 0° for a flat shell to 60°. Each model also has a pitch, camera distance in body widths, plastic colour and gloss setting. Cartridges use pixel depth. The floppy and CD case use physical dimensions in millimetres. [cards.json](../cards.json) controls the layout and label fitting. Label rectangles come from `labels.json` in the base pack.

## Artwork and build

The painted backgrounds are original illustrations generated with OpenAI image generation for this theme. The build scales the source art to 1080p, shades the text and logo areas, and renders the icons and shells procedurally. The demonstration cards use original test artwork. No ROMs, BIOS files or personal library assets are included. [Menu artwork credits](ATTRIBUTION.txt), [platform credits](../ATTRIBUTION.txt) and [font license](../fonts/after-credits/OFL.txt) apply.

The [local catalog](../README.md#maintaining-the-catalog) links the base, wallpaper and card archives by SHA-256, preserving the original 243 paths in the main ZIP.
