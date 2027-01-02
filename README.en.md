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
| Home Background Zoom | 50% · 60% · 70% · 80% · 90% · 100% · 110% · 120% · 130% · 140% · 150% | 100% |
| Home Background Vertical Offset | -25% · -20% · -15% · -10% · -5% · 0% · +5% · +10% · +15% · +20% · +25% | 0% |
| Home Background Alignment | Native · Contain · Stretch | Native |
| Corner Size | Standard · Rounder · Squarer | Standard |
| Avatar Corners | Native · Rounded · Circle | Rounded |
| Footer | Steam Default · Minimal · Hidden | Steam Default |
| Keyboard Styling | Yes · No | Yes |
| Colors | Accent color, toggle color | `#0A84FF` / `#30D158` |
| Hide friends playing | Yes · No | Yes |
| Hide Avatar Frame | Yes · No | Yes |
| Home Card Lift | Yes · No | Yes |
| Main/QAM Panel Transparency | 11 unlabeled steps (Native → most transparent) | Leftmost (Native) |
| Context Menu Background | No Scrim · Native · Blur | Blur |
| Main/QAM Background Dim | Yes · No | Yes |
| Main/QAM Background Blur | Yes · No | Yes |
| Main/QAM Panel Blur (requires the separate A-version script) | Yes · No | No |

> **`Main/QAM Panel Blur` requires installing a script yourself**: the toggle defaults to `No` and only writes marker-only CSS. Install the **A version** (linked to the theme switch) from [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) for it to take effect: `curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`. Without that script the toggle does not take over and blur stays native.

## Notes

- The recent-games row is docked at the bottom edge of the home screen. The large home background artwork runs from the top of the viewport down to the card row and adapts to the card cluster height (so its fade always ends above the cards without an empty band at any UI scale), with the focused game's label above the cards and the "Recent Games" header hidden. CSS hides the tabbed content below and removes its items from gamepad focus. **To keep the card row as the bottom-most home layer and prevent Down from entering the hidden section, enable `Enable Nav Patch` in CSS Loader settings.**
- `Home Background Zoom` scales the large home background artwork (50%–150% in 10% steps, 11 steps total, default 100%). It only scales the background image layer, leaving layout, masks and the image transition animation untouched; zooming in crops around the centre of the screen, while zooming out exposes the background around the edges. The slider has no step labels; use the notch positions.
- `Home Background Vertical Offset` moves the large home background artwork up or down (-25% to +25% in 5% steps, 11 steps total, default 0%; negative moves up, positive moves down, relative to screen height). The slider has no step labels; use the notch positions. Use it together with zoom to avoid exposing empty edges at 100%.
- `Home Background Alignment` controls how the large home background artwork is fitted: `Native` leaves it untouched (default, Steam's native cover cropping), `Contain` shows the whole image (with possible bars at the sides or top/bottom), and `Stretch` fills the screen without preserving aspect ratio.
- Steam draws a separate focus ring around some detail-page controls. tvdeck rounds that outline to match the theme while leaving Steam's native stroke and animation intact.
- Home and Library cover cards always keep rounded corners and clipping (radius set by `Corner Size`). With `Home Card Lift` enabled, they get the lift styling (glass base, resting/focus shadow and focus brightness) with bright outlines removed (including Steam's native 2px focus outline); turning it off restores Steam's native border and focus outline. Focus scaling and parallax remain controlled by `Focus Effect`. The cover focus sweep is controlled by a separate `Focus Sweep` toggle: `Yes` (default) uses Steam's native sweep and `No` turns it off.
- `Corner Size` scales the interface corner radii globally: `Standard` keeps the default radii, `Rounder` makes them rounder and `Squarer` makes them squarer; it affects buttons, panels, menus, toggles, keyboard keys, cover cards and other elements that use the radius variables.
- `Avatar Corners` controls the corner radius of all avatars (friend lists, game details, QAM, activity feed, friend hover popup and bottom-right notifications): `Native` leaves Steam's native look untouched, `Rounded` uses the `Corner Size` small radius, `Circle` makes them round.
- `Hide Avatar Frame` defaults to `Yes` and hides Steam custom avatar frames (including those in the friend hover popup), with avatars following `Avatar Corners`; `No` shows the frames.
- `Main/QAM Panel Transparency` controls the panel surface opacity of the Main Menu, in-game navigation/App columns and QAM with an 11-step unlabeled slider (like Steam's volume slider, with no step text): the leftmost position (default) keeps Steam's opaque panel surface, and moving right increases transparency linearly from `rgba(52,52,58,0.962)` to `rgba(52,52,58,0.62)` (the former `Yes`). This slider only changes the panel's own background opacity, without adding backdrop blur.
- `Main/QAM Background Dim` and `Main/QAM Background Blur` independently control the dim and blur of the main-window backdrop layer shown when opening the Main Menu or Quick Access Menu (both menus share it, pure CSS): both default to `Yes` (native `rgba(0,0,0,0.7)` dim + `blur(8px)`). Setting `Main/QAM Background Dim` to `No` removes the dim while keeping blur, setting `Main/QAM Background Blur` to `No` removes the blur while keeping dim, and setting both to `No` removes both. These two toggles only cover that CSS backdrop layer.
- `Main/QAM Panel Blur` toggles the gamescope compositor blur behind the panels (default `No`): with `Yes` the main-window blur stays at mode 1 (not revoked when menus close; native mode 0 requests are corrected back to 1); with `No` it sends mode 0 and blocks native mode 1 requests. The blur is shared globally and shows through both Main and QAM; **it is only visible while a game is running and provides a game image to blur, not on the Big Picture home itself**.
- **This toggle requires installing the A-version script yourself**: the option itself only writes marker-only CSS (`:root { --tvdeck-panel-blur: 1 }` / `0`, no visual change). The actual injection is done by the **A version (linked to the theme switch)** from [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur), which is published separately from the theme zip: it reads the variable in SP via a MutationObserver, notifies SharedJSContext over a BroadcastChannel and calls `Gamescope.SetBlurParams#1`, event-driven with no polling. Install the A version: `curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`. Without that script the toggle does not take over and blur stays native; the same repository also offers a B version that is standalone and not linked to the theme switch.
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
