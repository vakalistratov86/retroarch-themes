# After Credits

A traveller in a red cloak follows the remains of an arcade through a forgotten valley. The main menu looks out toward the cabinet. In the playlist, the traveller moves to the left edge so that the game list and right-hand artwork have room.

![PlayStation playlist mockup with a jewel case, title screen and gameplay](playlist-preview.png)

This mockup uses the actual theme assets with a fictional game. RetroArch controls the final positions and scaling.

## Install from Retro Library

Open **Configurations → Theme catalog**, refresh the catalog, choose **After Credits** and confirm the transfer. Restart RetroArch after the verified transfer. The catalog entry is in English. The bundled Alegreya Sans Bold includes both Latin and Cyrillic letters.

The [standard pack](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.2.0/after-credits-2.2.0.zip) contains two 1920 × 1080 backgrounds, 120 menu icons, 107 transparent playlist logos, five content icons, five empty shells, the label coordinates, the font and credits. Both the selection effect and the positions of text and icons depend on XMB.

## Game artwork

![The five media types with fictional games and locally composed previews](media-preview.png)

These examples use synthetic covers, title screens and game frames. They illustrate the output of [Retro Library's renderer](https://github.com/vakalistratov86/retro-library/blob/d49d9300d36703bf6373e62d0fcc943506c1a0a2/themes.py). The ZIP contains empty templates. The NAS fills them from your own library for the games you select.

| System | Physical reference | Cover placement |
| --- | --- | --- |
| NES | Grey front-loading cartridge with a ribbed left grip | The recess adapts to portrait art. |
| SNES | Grey North American cartridge with moulded side grips | The cover is centred in the wide label area. |
| Mega Drive | Black cartridge with rounded shoulders | Portrait art retains its aspect ratio within the dark label recess. |
| PlayStation | Clear single-CD jewel case with a ribbed black spine | A square insert fills the front. Existing cover branding stays visible. |
| DOS | 3.5-inch floppy with a brushed metal shutter | Portrait art leaves space for the MS-DOS strip when it fits. |

The renderer tries the cover, title screen, gameplay image and finally the game name, in that order. With screenshots available, **Start** opens the full-screen view and **Search** (usually RetroPad **X**) cycles through the overview, gameplay and title views. With only a cover or name, the shell stays visible. See [Retro Library's XMB guide](https://github.com/vakalistratov86/retro-library/blob/main/docs/profiles.md#xmb-themes).

The original drawings use [NES cartridge measurements](https://www.nesdev.org/wiki/NES_cartridge_dimensions), [US SNES cartridge photos](https://www.tradergames.fr/fr/super-nintendo/328189-super-mario-world-super-nintendo-snes-ntsc-usa-cartridge-only.html), [Mega Drive dimensions](https://consolemods.org/wiki/Dimensions_for_Game_Cartridges), [jewel case proportions](https://orphiq.com/resources/what-is-the-size-of-a-cd-case) and the [90 mm diskette specification](https://ecma-international.org/publications-and-standards/standards/ecma-147/) as visual references.

## Optional scenic wallpapers

![Six illustrated ruins for native XMB playlists](wallpapers-preview.png)

[Download the six wallpapers](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.2.0/after-credits-wallpapers-2.2.0.zip) for manual XMB setups. The set covers the five systems above and adds Game Boy from the original concept. Game Boy is a wallpaper and a playlist logo only. This set does not add emulation or transfer support.

1. Extract the PNGs into a separate directory outside Retro Library's managed files. Keep the originals if you already have custom backgrounds.
2. Select that directory under **Settings → Directory → Dynamic Backgrounds**.
3. Under **Settings → User Interface → Appearance**, enable **Dynamic Background** and turn **Shader Pipeline** off. The artwork is on the right, so these scenes work best with thumbnails off.
4. If a scene does not appear, match its filename to the tab title shown in the upper left, followed by `.png`. See the [XMB guide](https://docs.libretro.com/guides/xmb/#dynamic-backgrounds).

The automatic installer uses the shared playlist scene. Reapplying a managed theme can reset the wallpaper directory. The optional ZIP is independent of the theme catalog.

## Artwork and build

The painted backgrounds are original illustrations generated with OpenAI image generation for this theme. The build scales the source art to 1080p, shades the text and logo areas, and renders the icons and shells procedurally. The demonstration cards use original test artwork. No ROMs, BIOS files or personal library assets are included. [Platform credits](../ATTRIBUTION.txt) and [font license](../fonts/after-credits/OFL.txt) apply.

Follow the [build instructions](../README.md#catalog-and-builds) from the repository root. Both archives are written to `out/`. The separately downloadable wallpapers stay outside the Retro Library ZIP, which has a fixed set of 243 paths.
