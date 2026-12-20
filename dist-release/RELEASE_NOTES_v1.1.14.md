# Release Notes — v1.1.14

## Changes

### Changed

- **Recent Games At Bottom is now always on.** The bottom-docked recent-games row is a fixed part of the theme instead of a checkbox option.
- **Titles Above Cards is now always on.** The focused game label sits above the card row and the "Recent Games" header is hidden; the checkbox option is removed.
- **Home Card Lift is now always on.** Home/Library cards use the rounded, clipped, lifted style; the checkbox option is removed.
- Moved `css/options/recent-at-bottom.css`, `css/options/titles-above-cards.css` and `css/options/home-card-lift.css` to `css/` and injected them unconditionally on the `sp` tab.
- Removed the three patches from `theme.json`; existing user configs can drop the stale keys safely.
- Updated README and packaging documentation to reflect the removed switches.

## Files changed

- `css/recent-at-bottom.css` (moved from `css/options/`)
- `css/titles-above-cards.css` (moved from `css/options/`)
- `css/home-card-lift.css` (moved from `css/options/`)
- `css/home.css`
- `theme.json` (version bump to 1.1.14, options removed, CSS injected by default)
- `README.md`
- `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`

## Package

- `tvdeck-1.1.14.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
