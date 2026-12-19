# Release Notes — v1.1.13

## Changes

### Fixed

- **Main Menu after the 2026-12-16/17 Steam update**: replaced every hard-coded old class hash with semantic class names (`mainmenu_ViewPlaceholder`, `mainmenu_Collapsed`, `mainmenu_Active`, `mainmenu_Blocked`, `mainmenu_Unselectable`, `mainmenu_VR`, `mainmenu_FooterBoxShadow`, `mainmenu_ItemOuter`, `mainmenu_ItemLabel`) so CSS Loader can translate them to the current Steam hashes. Removed the redundant hard-coded `mainmenuapprunning` navigation-column selector.
- **Quick Access panel classes**: switched the four stale `quickaccessmenu_*` selectors (`Label`, `LowBattery`, `PanelSectionTitle`, `QuickAccessNotifications`) to the current `quickaccesscontrols_*` semantic names, which resolve to the active Steam UI classes.

### Notes

- No single-quoted or hard-coded old hash selectors remain in `css/`.
- CSS Loader's translation table must be up to date for semantic classes to resolve to the current Steam build.

## Files changed

- `css/mainmenu.css`
- `css/qam.css`
- `theme.json` (version bump to 1.1.13)
- `dist-release/README.md`

## Package

- `tvdeck-1.1.13.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
