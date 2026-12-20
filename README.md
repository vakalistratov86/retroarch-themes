# RetroArch themes • Каталог Retro Library

![Night Air pixel artwork](night-air/preview.png)

**Ночной эфир** — оформление XMB с ночным городом, пятью палитрами, пиксельными консолями и шрифтом Pixelify Sans с поддержкой кириллицы. Сердца на фоне декоративные. Изображение выше показывает графику темы. Раскладкой меню управляет RetroArch.

## Retro Library

В [Retro Library](https://github.com/vakalistratov86/retro-library) версии 1.5.0 и выше откройте «Конфигурации» → «Каталог тем». Выберите оформление и подтвердите установку. После передачи перезапустите RetroArch. Вариант «Исходная» возвращает параметры оформления из снимка перед установкой. Изображения игр создаются только из своей локальной библиотеки.

Каталог включает исходное оформление, «Ночной эфир» с пятью фонами по системам и 12 вариантов с собственным фоном и цветом текста. Варианты используют общие значки, шрифт и рамку телевизора из [Night Air 1.0.0](https://github.com/vakalistratov86/retroarch-themes/releases/tag/v1.0.0). Превью иллюстрируют стиль. Положение элементов зависит от версии XMB и настроек приставки.

## Publishing new looks

Retro Library reads [catalog.json](catalog.json) from the main branch at startup, every 15 minutes and on manual refresh. New looks do not require a Retro Library release.

1. Add a unique lowercase slug to `ids` and a matching design to `list` in [catalog.cjs](catalog.cjs). Keep existing IDs stable. The IDs `original` and `night-air` are reserved.
2. With the canvas dependency below installed, run `node catalog.cjs`. Commit the manifest and the new PNG files together. Keep the previous files available for older cached manifests.
3. Alternatively, supply your own 16:9 PNG preview and wallpaper. Place them in `catalog/<id>/` as `preview-<sha256>.png` and `wallpaper-<sha256>.png`. Use lowercase SHA-256 of each file. Include `id`, `name`, `style`, `preview`, `wallpaper` and `color` (six hex digits for the XMB text color) in the schema 1 manifest. Limit previews to 2 MiB and wallpapers to 8 MiB. A 1920 × 1080 wallpaper and 640 × 360 preview are recommended.

Catalog entries contain artwork and text only. They cannot select external download URLs, supply device paths or run code. Do not include game files, screenshots from a private library or device settings.

## Manual setup

1. Save a copy of your configuration and any existing custom icon set. Extract the release archive. Copy the `png` folder into `assets/xmb/custom/` so that `assets/xmb/custom/png/subsetting.png` exists. Do not mix it with another custom set.
2. Select the XMB menu driver, Custom icon theme and the supplied `font.ttf`. Disable the menu shader pipeline.
3. Choose a default wallpaper from `wallpapers`. Enable dynamic backgrounds and point the Dynamic Backgrounds directory at that folder. File names must match your XMB playlist titles. Restart RetroArch.
4. Optional artwork template `frame.png` has an opening at (72, 52) with size 736 × 552. Your thumbnail renderer can place local title screens there. The image is a template, not an XMB widget.

[Libretro XMB guide](https://docs.libretro.com/guides/xmb/) · [Playlist naming](https://docs.libretro.com/guides/roms-playlists-thumbnails/)

## Build

Use Node.js with `npm install --no-save @napi-rs/canvas@1.2.1`, then run `node build.cjs`. Ready-to-use PNG files are included. `icons.json` lists the XMB filenames for RetroArch 1.22.2.

Original code and artwork are under the MIT license. [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) is distributed unchanged with its [SIL Open Font License](night-air/OFL.txt). No ROMs, firmware, game screenshots or device configuration files are included. This project is independent of Libretro and Apple.
