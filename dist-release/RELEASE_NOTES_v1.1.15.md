# Release Notes — v1.1.15

## Changes

### Fixed

- **Context menu: focused "Play" item lost its rounded corners.** Steam's updated UI gives the primary action item (Play / Stop / Update, etc.) an extra `library_ContextMenuAction` class and ships a rule `.BasicUIContextMenu .OTYVuJUC6q4- { border-radius: 0 }` whose specificity (0,2,0) beat the theme's `.gamepadcontextmenu_contextMenuItem` (0,1,0), so only the first item rendered as a sharp white rectangle. The item's `border-radius` now uses `!important`, matching the other declarations in the same rule block (`background`, `color`, `padding`, `transition`).

### Notes

- No Steam hash or wrapper class is referenced by the fix; it keeps working if Steam renames its classes or restructures the menu.

## Files changed

- `css/controls.css`
- `theme.json` (version bump to 1.1.15)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.15.md`

## Package

- `tvdeck-1.1.15.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
