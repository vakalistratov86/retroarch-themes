# After Credits reference images

The five fictional games use original pixel art drawn by [make_fixtures.py](make_fixtures.py).
The fixtures and artwork are available under the repository's [MIT license](../LICENSE).
Each playlist contains a placeholder path. No game, BIOS, real library or system font
is needed to generate the images.

Run `python tests/make_fixtures.py` from the repository root with Pillow installed
to rebuild `fixtures/playlists` and `fixtures/thumbnails`. The two vertical booklets,
wide label, square insert and narrow DOS cover test different fits. A small boat
marks the gameplay image. The title image has a START prompt.

The fifteen PNGs in `expected/thumbnails` capture the output before the move to
standalone rendering. They use the [published After Credits 2.2.0 pack](https://github.com/vakalistratov86/retroarch-themes/releases/tag/v2.2.0)
and the [1.8.2 reference implementation](https://github.com/vakalistratov86/retro-library/blob/6d942862148f9dd6f787a4ca878a38a31d3cf494/themes.py#L416-L429)
with Python 3.12.10 and Pillow 13.0.0. All five games had the cover, title screen
and gameplay image available. The archive SHA-256 was
`79bfbc4efa1319acde5b60cca76fe8e5b3fb9f25fe16c3c0ad9fd1eaae893d38`.

Compare decoded RGBA pixels at 1000 × 1152. Lossless PNG compression can differ.
Regenerating the inputs leaves these reference images untouched. Review any
intentional visual change before updating them.
