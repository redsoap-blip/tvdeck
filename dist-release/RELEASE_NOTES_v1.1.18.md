# Release Notes — v1.1.18

## Changes

### Fixed

- **Steam avatar frames no longer disappear or get clipped.**
  - Removed `overflow: hidden` from the top-bar and main-menu current-user avatar rules (`header_CurrentUserAvatar` / `mainmenu_CurrentUserAvatar`). Steam's avatar frame (`avatarFrame`) is an absolutely positioned sibling layer that extends beyond the 32px avatar box; clipping the container hid the whole frame.
  - Restricted the avatar radius rules to `img.avatar` instead of the generic `img` selector. The generic selector also matched the frame image inside `avatarFrame`, rounding and clipping the frame's own corners.
  - Added automatic frame detection: `.avatarHolder:has(.avatarFrame) img.avatar, .avatarHolder:has(.miniprofile_Frame) img.avatar { border-radius: 0 !important; }`. Framed avatars keep square corners to fit the frame; unframed avatars keep the theme's `--tvdeck-r-s` rounded corners. This covers the top bar, main menu, QAM friend list, game details friend section, activity feed, friend hover popup (`miniprofile_Frame`) and other Steam avatar holders.

## Files changed

- `css/controls.css`
- `theme.json` (version bump to 1.1.18)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.18.md`

## Package

- `tvdeck-1.1.18.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
