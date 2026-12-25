# After Credits

A traveller in a red cloak follows the remains of an arcade through a forgotten valley. The main menu looks out toward the cabinet. Switch playlists to visit the ruins of each system.

![PlayStation playlist mockup with a jewel case, title screen and gameplay](playlist-preview.png)

This mockup uses the actual theme assets with a fictional game. RetroArch controls the final positions and scaling.

## Install from Retro Library

In [Retro Library 1.8.0 or later](https://github.com/vakalistratov86/retro-library/blob/main/docs/profiles.md#xmb-themes), open **Configurations → Theme catalog**, refresh the catalog, choose **After Credits** and confirm the transfer. For an existing installation choose **Check files**. Retro Library downloads and verifies both archives, transfers the backgrounds and enables dynamic wallpapers. Restart RetroArch once after verification. XMB changes scenes as you move between playlists.

The [standard pack](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.2.0/after-credits-2.2.0.zip) contains two 1920 × 1080 backgrounds, 120 menu icons, 107 transparent playlist logos, five content icons, five empty shells, the label coordinates, the font and credits. Both the selection effect and the positions of text and icons depend on XMB.

## Game artwork

![NES playlist mockup with a gently turned cartridge](nes-preview.png)

With [Retro Library 1.8.2](https://github.com/vakalistratov86/retro-library/releases/tag/v1.8.2), all five media types turn 25° toward the game list. The case and fitted artwork share one perspective. On NES, PlayStation and DOS the camera is level. The top and bottom edges converge toward the far left, making the near right edge appear larger. Title screens and gameplay frames stay straight. XMB displays static PNGs.

![PC floppy and PlayStation jewel case at 25 degrees](pc-ps-preview.png)

The renderer scales the visible rim using the thickness and width of a [3.5-inch floppy](https://xemstudio.com/objects/3-5-inch-floppy-disk-90-mm/) (3.3 mm thick, 90 mm wide) and a [single CD case](https://www.deltamedia.com/collections/cd-jewel-cases/products/copy-of-10-4mm-cd-jewel-case-with-black-tray-holds-2) (10.4 mm thick, 142 mm wide). The floppy keeps its clipped corner. The case shows the clear lid, its catches and the black tray.

![The five media types with fictional games and locally composed previews](media-preview.png)

These examples use synthetic covers, title screens and game frames. They illustrate the output of [Retro Library's renderer](https://github.com/vakalistratov86/retro-library/blob/v1.8.2/cartridges.py). The original 2.2.0 ZIP contains empty templates. The NAS fills them from your own library for the games you select. After upgrading the app, sync your selected games or choose **Check files** to refresh the previews.

| System | Physical reference | Cover placement |
| --- | --- | --- |
| NES | Grey front-loading cartridge with a ribbed left grip | The recess adapts to portrait art. |
| SNES | Grey North American cartridge with moulded side grips | The cover is centred in the wide label area. |
| Mega Drive | Black cartridge with rounded shoulders | Portrait art retains its aspect ratio within the dark label recess. |
| PlayStation | Clear single-CD jewel case with a ribbed black spine | A square insert fills the front. Existing cover branding stays visible. |
| DOS | 3.5-inch floppy with a brushed metal shutter | Portrait art leaves space for the MS-DOS strip when it fits. |

The renderer tries the cover, title screen, gameplay image and finally the game name, in that order. With screenshots available, **Start** opens the full-screen view and **Search** (usually RetroPad **X**) cycles through the overview, gameplay and title views. With only a cover or name, the shell stays visible. See [Retro Library's XMB guide](https://github.com/vakalistratov86/retro-library/blob/main/docs/profiles.md#xmb-themes).

The original drawings use [NES cartridge measurements](https://www.nesdev.org/wiki/NES_cartridge_dimensions), [US SNES cartridge photos](https://www.tradergames.fr/fr/super-nintendo/328189-super-mario-world-super-nintendo-snes-ntsc-usa-cartridge-only.html), [Mega Drive dimensions](https://consolemods.org/wiki/Dimensions_for_Game_Cartridges), [jewel case proportions](https://orphiq.com/resources/what-is-the-size-of-a-cd-case) and the [90 mm diskette specification](https://ecma-international.org/publications-and-standards/standards/ecma-147/) as visual references.

## Playlist backgrounds

![Six illustrated ruins for native XMB playlists](wallpapers-preview.png)

Retro Library installs six scenes. The five systems above each have a dedicated background. The bonus scene appears if you already have a `Nintendo - Game Boy.lpl` playlist. Game Boy remains a wallpaper and a playlist logo only. The original archway scene is the shared fallback for supported systems without a dedicated image.

### Standalone XMB setup

If you use XMB without Retro Library, [download the six wallpapers](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.2.0/after-credits-wallpapers-2.2.0.zip).

1. Extract the PNGs into a separate directory outside Retro Library's managed files. Keep the originals if you already have custom backgrounds.
2. Select that directory under **Settings → Directory → Dynamic Backgrounds**.
3. Under **Settings → User Interface → Appearance**, enable **Dynamic Background** and turn **Shader Pipeline** off. The artwork is on the right, so these scenes work best with thumbnails off.
4. If a scene does not appear, use the full playlist filename with `.png` in place of `.lpl`. See the [XMB guide](https://docs.libretro.com/guides/xmb/#dynamic-backgrounds).

## Artwork and build

The painted backgrounds are original illustrations generated with OpenAI image generation for this theme. The build scales the source art to 1080p, shades the text and logo areas, and renders the icons and shells procedurally. The demonstration cards use original test artwork. No ROMs, BIOS files or personal library assets are included. [Platform credits](../ATTRIBUTION.txt) and [font license](../fonts/after-credits/OFL.txt) apply.

Follow the [build instructions](../README.md#catalog-and-builds) from the repository root. Both archives are written to `out/`. The catalog links the two SHA-256 digests, preserving the original 243 paths in the main ZIP.
