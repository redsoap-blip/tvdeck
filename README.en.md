# tvdeck

Apple TV / tvOS look for SteamOS Game Mode – Steam Machine (16:9, 4K), Steam Deck and Big Picture.
A theme for CSS Loader (Decky Loader).

Based on [**tvOS Deck**](https://github.com/zoyekerako/tvos-deck) by **K€YOZ** (MIT).

[简体中文说明](README.md)

## Screenshots

![Home screen: labels above the recent-games row](screenshots/home-titles-above.png)
![Quick Access: quick settings panel](screenshots/qam-quick-settings.png)
![Game detail page](screenshots/game-detail.png)

## Install

[Decky Loader](https://decky.xyz) with the **CSS Loader** plugin is required either way.

### From the latest release (recommended)

1. Download the theme archive from the [latest release](../../releases/latest).
2. Extract it and copy the resulting folder to `~/homebrew/themes/tvdeck`, so that the theme manifest ends up at `~/homebrew/themes/tvdeck/theme.json`.
3. Quick Access (…) → CSS Loader → enable **tvdeck**.
4. Recommended: Steam *Settings → Customization → Home → Big Art Mode* for the Apple TV Top Shelf layout.

### Manually

1. Copy this folder to `~/homebrew/themes/tvdeck`.
2. Quick Access (…) → CSS Loader → enable **tvdeck**.
3. Recommended: Steam *Settings → Customization → Home → Big Art Mode* for the Apple TV Top Shelf layout.

The folder name must stay `tvdeck`: CSS Loader serves theme files by folder name. The release archive already unpacks to a folder with that name.

## Options

| Option | Values | Default |
| --- | --- | --- |
| Focus Effect | Apple TV (Parallax) · Subtle · Off | Apple TV (Parallax) |
| Focus Sweep | Yes · No | Yes |
| Background | Graphite · Black (OLED) · Aurora (tvOS 26) | Graphite |
| Corner Size | Standard · Rounder · Squarer | Standard |
| Avatar Corners | Native · Rounded · Circle | Rounded |
| Footer | Steam Default · Minimal · Hidden | Steam Default |
| Keyboard Styling | Yes · No | Yes |
| Colors | Accent color, toggle color | `#0A84FF` / `#30D158` |
| Hide friends playing | Yes · No | Yes |
| Hide Avatar Frame | Yes · No | Yes |
| Home Card Lift | Yes · No | Yes |
| Main/QAM Panel Transparency | Yes · No | No |
| Context Menu Background | No Scrim · Native · Blur | Blur |
| Main/QAM Dim | Yes · No | Yes |
| Main/QAM Blur | Yes · No | Yes |
| Main/QAM Panel Blur | Yes · No | Yes |

## Notes

- The recent-games row is always docked at the bottom edge of the screen, and the focused game's label always sits above the card row with the "Recent Games" header hidden (neither has a switch).
- Home and Library cover cards always keep rounded corners and clipping (radius set by `Corner Size`). With `Home Card Lift` enabled, they get the lift styling (glass base, resting/focus shadow and focus brightness) with bright outlines removed (including Steam's native 2px focus outline); turning it off restores Steam's native border and focus outline. Focus scaling and parallax remain controlled by `Focus Effect`. The cover focus sweep is controlled by a separate `Focus Sweep` toggle: `Yes` (default) uses Steam's native sweep and `No` turns it off.
- `Corner Size` scales the interface corner radii globally: `Standard` keeps the default radii, `Rounder` makes them rounder and `Squarer` makes them squarer; it affects buttons, panels, menus, toggles, keyboard keys, cover cards and other elements that use the radius variables.
- `Avatar Corners` controls the corner radius of all avatars (friend lists, game details, QAM, activity feed, friend hover popup and bottom-right notifications): `Native` leaves Steam's native look untouched, `Rounded` uses the `Corner Size` small radius, `Circle` makes them round.
- `Hide Avatar Frame` defaults to `Yes` and hides Steam custom avatar frames (including those in the friend hover popup), with avatars following `Avatar Corners`; `No` shows the frames.
- `Main/QAM Panel Transparency` controls the panel surface opacity of the Main Menu, in-game navigation/App columns and QAM: `Yes` applies a semi-transparent grey background `rgba(52,52,58,0.62)` and `No` keeps the opaque panel surface. This toggle only changes the panel's own background opacity, without adding backdrop blur.
- `Main/QAM Dim` and `Main/QAM Blur` independently control the dim and blur of the main-window backdrop layer shown when opening the Main Menu or Quick Access Menu (both menus share it, pure CSS): both default to `Yes` (native `rgba(0,0,0,0.7)` dim + `blur(8px)`). Setting `Main/QAM Dim` to `No` removes the dim while keeping blur, setting `Main/QAM Blur` to `No` removes the blur while keeping dim, and setting both to `No` removes both. These two toggles only cover that CSS backdrop layer; the system-level blur behind the panels (gamescope blur) is controlled by `Main/QAM Panel Blur`.
- `Main/QAM Panel Blur` controls gamescope compositor blur behind the panels: with `Yes`, blur is kept on whenever the Main Menu or QAM is open (the toggle supplies it for QAM), and it is turned off again when both are closed; with `No`, blur is turned off immediately and native requests are intercepted so reopening the Main Menu cannot turn it back on. Blur is shared globally and shows through both Main and QAM; **it is only visible when a game is running and provides a game image to blur, not on the Big Picture home itself**.
- `Main/QAM Panel Blur` relies on the `panel-blur-hook.mjs` shipped with the theme: after installing it, open a terminal on the target device, enter the enabled theme folder (`~/homebrew/themes/tvdeck` or `~/homebrew/themes/tvdeck-home-bundle`), and run `node panel-blur-hook.mjs`. The hook injects once and exits; it does no background polling. Run it again after Steam restarts or the SP page reloads. Without the hook, the toggle does not take over and blur stays native.
- The hook is event-driven with no background polling: menu open/close is detected by wrapping `MenuStore`'s `OpenSideMenu` / `CloseSideMenus`, and the toggle by observing CSS Loader add/remove `<style class="css-loader-style">`. The `Yes` / `No` values each inject marker-only CSS (`:root { --tvdeck-panel-blur: 1 }` / `0`, no visual change) for the hook to read; if the marker is unavailable, the hook does not interfere.
- The Steam menu and Quick Access are separate overlay windows and cannot blur the game behind them, so they use
  opaque glass.
- The theme sets no font stacks; text keeps Steam's own fonts so font plugins stay in control.
- Unofficial fan theme, not affiliated with Apple or Valve.

## Credits

tvdeck is derived from [**tvOS Deck**](https://github.com/zoyekerako/tvos-deck) by **K€YOZ** (upstream version 1.1.0, MIT licence). The original
copyright line is retained in [LICENSE](LICENSE); modifications are by Honchane.

The tab-hiding rule follows [No Home Tabs by Sims](https://deckthemes.com/themes/view?themeId=1f13929d-cb5b-4ab9-985f-a69504e055fe) (v1.0, 2023).
This project also drew on [Switch Like Home by Sims](https://deckthemes.com/themes/view?themeId=9ac2bf60-66c5-4f50-aa6b-f897465ba328) (v1.4, 2024)
and [No Friend Playing Icon by Luna-Terra](https://deckthemes.com/themes/view?themeId=88363437-0fc3-44f7-9ae4-0ced63893aca) (2025).
All three are third-party DeckThemes themes not published by this repository's author.

## Deutsch

Ordner nach `~/homebrew/themes/tvdeck` kopieren, in CSS Loader einschalten und in Steam
*Einstellungen → Anpassung → Startseite → „Große Grafik“* aktivieren.
