# RetroArch themes • Night Air

![Night Air pixel artwork](night-air/preview.png)

**Ночной эфир** — оформление XMB с ночным городом, пятью палитрами, пиксельными консолями и шрифтом Pixelify Sans с поддержкой кириллицы. Сердца на фоне декоративные. Изображение выше показывает графику темы. Раскладкой меню управляет RetroArch.

## Retro Library

В [Retro Library](https://github.com/vakalistratov86/retro-library) откройте «Конфигурации» → «Тема меню», выберите «Ночной эфир» и примените тему. Понадобится перезапуск RetroArch. Вариант «Исходная» возвращает настройки оформления из снимка перед установкой. Изображения игр создаются только из своей локальной библиотеки.

## Manual setup

1. Save a copy of your configuration and any existing custom icon set. Extract the release archive. Copy the `png` folder into `assets/xmb/custom/` so that `assets/xmb/custom/png/subsetting.png` exists. Do not mix it with another custom set.
2. Select the XMB menu driver, Custom icon theme and the supplied `font.ttf`. Disable the menu shader pipeline.
3. Choose a default wallpaper from `wallpapers`. Enable dynamic backgrounds and point the Dynamic Backgrounds directory at that folder. File names must match your XMB playlist titles. Restart RetroArch.
4. Optional artwork template `frame.png` has an opening at (72, 52) with size 736 × 552. Your thumbnail renderer can place local title screens there. The image is a template, not an XMB widget.

[Libretro XMB guide](https://docs.libretro.com/guides/xmb/) · [Playlist naming](https://docs.libretro.com/guides/roms-playlists-thumbnails/)

## Build

Use Node.js with `npm install --no-save @napi-rs/canvas@1.2.1`, then run `node build.cjs`. Ready-to-use PNG files are included. `icons.json` lists the XMB filenames for RetroArch 1.22.2.

Original code and artwork are under the MIT license. [Pixelify Sans](https://github.com/google/fonts/tree/main/ofl/pixelifysans) is distributed unchanged with its [SIL Open Font License](night-air/OFL.txt). No ROMs, firmware, game screenshots or device configuration files are included. This project is independent of Libretro and Apple.
