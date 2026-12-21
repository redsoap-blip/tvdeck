# Release Notes — v1.1.16

## Changes

### Added

- **Home Card Lift** option (checkbox, default `Yes`). `css/home-card-lift.css` is no longer part of the base inject; the `Yes` value injects it on `sp`. Turning it off keeps the cover tile rounding/clipping (still driven by `Corner Size`) and restores Steam's default focus outline instead of the lifted glass look.
- **Corner Size** option (slider, default `Standard`): `Squarer` → `Standard` → `Rounder`. It overrides `--tvdeck-r-xs/s/m/l/xl/card-r/key` (Standard 8/12/16/22/28/12/10; Rounder 12/16/22/28/36/16/14; Squarer 4/6/10/14/18/6/6).

### Rounded-corner fixes (ported from tvdeck Home Bundle 1.3.0)

- **Friend avatars unified**: all `img.avatar` default to circles; the game details friend section, Quick Access friend list and activity feed avatars use `--tvdeck-r-s`, the friend hover popup avatar uses `--tvdeck-r-m`.
- **Current-user avatar**: the top bar and main menu current-user avatars use `--tvdeck-r-s` rounded-square corners instead of a 50% circle.
- **Game details friend section**: friend cards/containers get `--tvdeck-r-m` with clipping; the `+N` remainder tile in the "friends recently played" grid gets `--tvdeck-r-s`.
- **Friend hover popup**: popup panel `--tvdeck-r-l`; avatar and `avatarHolder` `--tvdeck-r-m`; the image's own box-shadow is removed (rounded clipping + image shadow could leave a repeated-image strip beside the avatar).
- **Activity feed**: shared-screenshot thumbnails (`appactivityday_CarouselThumb` / `ImageWrapper`) get `--tvdeck-r-s` with clipping.
- **Achievements / reviews / box art**: achievement icons (`CarouselIcon`) and the game info portrait box art get `--tvdeck-r-m`; the review recommendation icon gets `--tvdeck-r-s`; the "Details" button gets `--tvdeck-r-s`.
- **Achievement carousel fix**: `AchievementCarouselItem` no longer gets `overflow: hidden` (small achievement cards are flex items and were squeezed into thin strips); it now only carries the corner radius.
- **Main menu**: the menu row container now carries the same corner radius as the menu item (`--tvdeck-r-m`, collapsed `--tvdeck-r-s`), so the focused highlight keeps its rounded corners instead of being clipped square.


### Changed

- **Focus Effect**, **Background**, **Footer** and **Corner Size** are now sliders instead of dropdowns (CSS Loader `type: "slider"`), with reordered value keys: Focus Effect `Off` → `Subtle` → `Apple TV (Parallax)`; Footer `Steam Default` → `Minimal` → `Hidden`. Keys themselves are unchanged, so existing `config_USER.json` values keep working.
- **Cover tile geometry** (border radius, clipping, `box-sizing`) now always lives in `css/home.css` and is controlled by `Corner Size`; `css/home-card-lift.css` only carries the lifted appearance (glass fill, top highlight, 1px outline, resting/focus shadows, focus brightening, transitions).
- Rounded-corner values that were hard-coded now use the shared tokens: `DialogCheckbox` (7px → `--tvdeck-r-xs`), Quick Access tabs (20px → `--tvdeck-r-l`), virtual keyboard keys (10px → `--tvdeck-r-key`, `Touched::after` inherits), collapsed main-menu active item (10px → `--tvdeck-r-s`). Added `--tvdeck-r-key: 10px` to `css/tokens.css`.
- The CSS Loader theme panel's slider notch labels no longer clip at the edges (first label left-aligned, last label right-aligned with centered multi-line text).

### Docs

- `README.md`, `README.en.md`, `dist-release/README.md` and `dist-release/PACKAGING.md` updated for the new `Home Card Lift` and `Corner Size` options and their behaviour.

## Files changed

- `theme.json` (version bump to 1.1.16)
- `css/controls.css`
- `css/game.css`
- `css/home-card-lift.css`
- `css/home.css`
- `css/keyboard.css`
- `css/mainmenu.css`
- `css/qam.css`
- `css/tokens.css`
- `README.md`
- `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.16.md`

## Package

- `tvdeck-1.1.16.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
