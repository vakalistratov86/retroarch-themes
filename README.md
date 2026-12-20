# RetroArch XMB · Пять тем для Apple TV

Каждая тема включает свои значки меню и консолей, кириллический шрифт, фоны главного меню и библиотеки, пять шаблонов для обложек. Обложка выбранной игры становится этикеткой на картридже. Личные изображения обрабатываются на NAS.

Откройте **Retro Library 1.6.2 → Конфигурации → Каталог тем**. Выберите тему, подтвердите передачу и после проверки файлов полностью перезапустите RetroArch. Для отката используйте **Вернуть исходную** рядом с каталогом. Положение элементов, выделение и размеры текста зависят от XMB. Ниже показаны макеты.

### Ночной эфир · Pixelify Sans

Пиксельный город, луна и цветные спрайты.

[![Ночной эфир](catalog/night-air/preview-f5615f86c16858fe570493dd48dd00b4443b73ce8b296d810e1c24f6bcb99d3d.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.0.1/night-air-2.0.1.zip)

### Сакура · Prata

Светлая бумага, цветущие ветви и значки в стиле печатей.

[![Сакура](catalog/sakura/preview-e33434e9b323a649f3cf799f9f131a3431e731ea39fe6b05be45f33f79136bb0.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.0.1/sakura-2.0.1.zip)

### Неоновый закат · Russo One

Неоновые контуры и яркие метки на тёмных корпусах.

[![Неоновый закат](catalog/neon-sunset/preview-0ed193500c513ee57b806f1e7ff1c3841db50e1c612a2bc7950396e0540bef32.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.0.1/neon-sunset-2.0.1.zip)

### Тихие вершины · Nunito

Горное озеро, эмалевые значки и лесные мотивы.

[![Тихие вершины](catalog/silent-peaks/preview-15cd20f6126bb987fb5a0c78079fe0ec432c37fd51b20a0c99c20d5442ddea83.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.0.1/silent-peaks-2.0.1.zip)

### Лунная база · IBM Plex Mono

Лунная станция и приборные пиктограммы.

[![Лунная база](catalog/moon-base/preview-a10b77fff3d2eb6c177758b915e8832559683a74c6936e3b59500a09e632395a.png)](https://github.com/vakalistratov86/retroarch-themes/releases/download/v2.0.1/moon-base-2.0.1.zip)

## Installation

Install through [Retro Library](https://github.com/vakalistratov86/retro-library) 1.6.2 or later, or download a [standalone ZIP](https://github.com/vakalistratov86/retroarch-themes/releases/tag/v2.0.1). Each pack includes 130 icons, a TrueType font with its OFL license, two wallpapers and five transparent shell templates. NES, SNES and Mega Drive use different cartridge outlines. The PlayStation design is a fictional cartridge with disc details. DOS uses a floppy disk.

For manual setup, back up your existing Custom icons and menu configuration. Copy the contents of the pack's `png/` into `assets/xmb/custom/png/`. Set the menu driver to XMB, choose Custom icons, select the supplied font and menu wallpaper, and disable the menu shader. For dynamic wallpapers copy `playlist.png` under each playlist's name in the configured wallpaper directory. Retro Library handles local cartridge composition and transfer automatically. Only the selected games receive generated thumbnails.

## Catalog and builds

[Catalog schema 2](catalog.json) lists stable ids, titles, styles, text colors, font names, release numbers and SHA-256 digests. The NAS reads the main branch on startup, at 15-minute intervals and on demand. Publish the release assets before making new catalog entries visible. Previews use `catalog/<id>/preview-<sha256>.png`. Archives use `releases/download/v<release>/<id>-<release>.zip`. Keep previous releases available for pinned installations.

Run from this directory with Node.js, Python 3 and the supplied fonts.

```sh
npm install --no-save @napi-rs/canvas@1.2.1
python -m pip install fonttools Pillow
node build.cjs
python package.py
```

Generated files go to `out/`. Check the generated manifest before publishing. The five 976 × 896 transparent PNG shells use pixel coordinates [x, y, width, height] in `labels.json` for their labels. The generator needs no ROMs or personal artwork. Font binaries under `fonts/` come from [Google Fonts](https://github.com/google/fonts) and include their respective OFL notices. Pixelify Sans and Nunito use static instances at weights 600 and 800. Night Air maps Cyrillic О (U+041E) and П (U+041F) to the font's O and Pi outlines. The packer checks all 66 Russian letters at three sizes with no system fallback. The source and original artwork use the [MIT license](LICENSE).
