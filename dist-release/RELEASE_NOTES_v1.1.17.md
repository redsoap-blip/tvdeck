# Release Notes — v1.1.17

## Changes

### Fixed

- **Focused achievement card no longer wastes half the row.** Steam natively sets the expanded achievement card (`AchievementCarouselItem.Detailed`) to `width: 50%`, leaving a large empty area for short descriptions. The card now uses `width: fit-content` (the native `max-width: 50%` is kept, so long descriptions still wrap/clamp) and the remaining achievement icons move left into the freed space.
- **Power/context menu no longer clips at the bottom.** The 10-item power menu is about 563px tall, which exceeds the 541px available between Steam's 40px header and 42px footer; centering it clipped the bottom edge. Modal context menus now start 40px higher (`top: max(0px, calc(var(--basicui-header-height, 0px) - 40px))`), moving the title and panel up about 20px so the panel sits above the footer with a small gap.

### Changed (code health)

- **Main menu current-user avatar**: removed the stale `border-radius: 50% !important` rule in `css/mainmenu.css` that conflicted with the `--tvdeck-r-s` rule in `css/controls.css`; the main-menu avatar container is now rounded consistently with the top-bar avatar.
- **Top-bar avatar**: `css/shell.css` now only carries `margin-right: 0` for `.header_CurrentUserAvatar`; the radius/clipping comes from `css/controls.css`.
- **Dead code removed**: the no-op `.mainmenu_Menu.mainmenu_Collapsed { padding: 10px 0 }` rule, the `.mainmenu_ItemOuter` rule (CSS Loader maps that semantic name to the wrong module; the row-container rule already covers it) and the unused `--tvdeck-orange` / `--tvdeck-yellow` tokens.
- **Duplicates merged**: the two adjacent `.CarouselGameLabelWrapper` blocks in `css/home.css` are now one rule.
- **`css/no-home-tabs.css`**: switched from hard-coded Steam hash suffixes to CSS Loader–translatable semantic class names, matching the bundle's rule.

## Files changed

- `css/controls.css`
- `css/game.css`
- `css/home.css`
- `css/mainmenu.css`
- `css/no-home-tabs.css`
- `css/shell.css`
- `css/tokens.css`
- `theme.json` (version bump to 1.1.17)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.17.md`

## Package

- `tvdeck-1.1.17.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
