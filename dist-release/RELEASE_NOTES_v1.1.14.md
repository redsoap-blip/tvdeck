# Release Notes — v1.1.14

## Changes

### Changed

- **Recent Games At Bottom is now always on.** The bottom-docked recent-games row is a fixed part of the theme instead of a checkbox option.
- Moved `css/options/recent-at-bottom.css` to `css/recent-at-bottom.css` and injected it unconditionally on the `sp` tab.
- Removed the `Recent Games At Bottom` patch from `theme.json`; existing user configs can drop the stale key safely.
- Updated README and packaging documentation to reflect the removed switch.

## Files changed

- `css/recent-at-bottom.css` (moved from `css/options/recent-at-bottom.css`)
- `theme.json` (version bump to 1.1.14, option removed, CSS injected by default)
- `README.md`
- `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`

## Package

- `tvdeck-1.1.14.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
