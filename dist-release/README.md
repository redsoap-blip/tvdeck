# tvdeck

An Apple TV / tvOS-inspired look for SteamOS Game Mode — Steam Deck, Big Picture and other 16:9 setups.

tvdeck is a fan-made theme for **CSS Loader** (Decky Loader). It keeps Steam's layout and behaviour and restyles it with tvOS-like spacing, glass surfaces, focus motion and a small set of optional layout tweaks.

All CSS Loader option labels in this build are in English.

For game detail pages it pairs well with the **Clean Gameview** CSS Loader theme: Clean Gameview keeps those pages clean, while tvdeck handles the Home and Library look. The two do not conflict.

## Screenshots

![Home screen: labels above the recent-games row](screenshots/home-titles-above.png)

![Quick Access: quick settings panel](screenshots/qam-quick-settings.png)

![Game detail page](screenshots/game-detail.png)

Shots taken at 3840×2160 with default options on a 16:9 setup. They live in the repository only and are not part of the release zip.

## Features

- tvOS-style card sizing, focus scaling and parallax focus effect.
- Glass/blur styling for Game Mode surfaces, with an option to reduce transparency.
- Home screen reduced to a single Top Shelf-like row: the tabbed content area under the hero artwork is hidden, and its items are removed from gamepad focus. **Enable `Enable Nav Patch` in CSS Loader settings** to keep the card row as the bottom-most home layer and prevent Down from entering the hidden section.
- Recent-games row docked to the bottom edge of the screen while keeping the artwork full-bleed (always on, no switch).
- Focused game label above the card row with the "Recent Games" header hidden (always on, no switch).
- Rounded, clipped and lifted Home/Library cards (always on, no switch).
- Optional switch to hide friend avatars on game cards ("Hide friends playing").
- Play button and its dropdown arrow are rendered as two separate buttons (12px gap; arrow keeps its native 24×48 strip with rounded corners), each focusing independently.
- Multi-step opacity slider for Main/QAM panel surface (`Main/QAM Panel Transparency`) and a style slider for the context menu background dim/blur (`Context Menu Background`).
- Optional switch for tabular figures, so clock, battery and download numbers stop shifting.
- Custom styling for the Main Menu, Quick Access, notifications/toasts, keyboard and settings screens.
- Selectable background (Graphite, OLED black, Aurora gradient) and footer style.
- Accent and toggle colours can be changed from CSS Loader.
- Text keeps Steam's own fonts: the theme sets no font stacks, so font plugins stay in control.

## Requirements

- A Steam client running Game Mode / Big Picture (Steam Deck, Steam Machine or a desktop Big Picture session).
- [Decky Loader](https://decky.xyz) with the **CSS Loader** plugin installed.
- No fixed Steam client version is claimed. Class names in Steam's UI change between updates, so verify the theme on your own device.

## Installation

1. Install **Decky Loader** and then the **CSS Loader** plugin from Decky's plugin store.
2. Download the release archive (`tvdeck-1.1.49.zip`) and extract it so that the folder is named `tvdeck`.
   The archive is an install-only package (`theme.json`, `LICENSE`, `css/`); it contains no README or screenshots.
3. Copy that folder to `~/homebrew/themes/tvdeck`.
   The final path should be `~/homebrew/themes/tvdeck/theme.json`.
4. Open Quick Access (`…`) → **CSS Loader** → **Themes** → enable **tvdeck**.
5. Optional but recommended: in Steam, open **Settings → Customization → Home** and select **Big Art Mode** for the Top Shelf-style hero layout.

Keep the extracted folder named `tvdeck`, because theme assets are served by folder name and renaming it is not supported.

## Options

| Patch name | Values | Default | Effect |
| --- | --- | --- | --- |
| Focus Effect | Apple TV (Parallax) · Subtle · Off | Apple TV (Parallax) | Controls card/focus scaling and parallax. `Subtle` reduces the scale and removes parallax; `Off` disables scaling and parallax. |
| Focus Sweep | Yes · No | Yes | Toggle for the cover focus sheen. `Yes` uses Steam's native diagonal sweep (no CSS override); `No` disables the sweep while keeping scale, parallax and shadows. |
| Background | Graphite · Black (OLED) · Aurora (tvOS 26) | Graphite | `Black (OLED)` uses pure black; `Aurora` adds layered blue/green radial gradients over a near-black base. |
| Home Background Zoom | 50% · 60% · 70% · 80% · 90% · 100% · 110% · 120% · 130% · 140% · 150% | 100% | Scales the large home background artwork (11 unlabeled steps). Only the background image layer is scaled (layout, mask and the image transition animation stay untouched); zooming in crops around the centre of the screen, zooming out exposes the background around the edges. |
| Home Background Vertical Offset | -25% · -20% · -15% · -10% · -5% · 0% · +5% · +10% · +15% · +20% · +25% | 0% | Moves the large home background artwork up or down (11 unlabeled steps; negative = up, positive = down, relative to screen height). Use together with zoom to avoid exposing empty edges at 100%. |
| Home Background Alignment | Native · Contain · Stretch | Native | Controls how the large home background artwork is fitted: `Native` leaves it untouched (Steam's native cover cropping), `Contain` shows the whole image with possible bars, and `Stretch` fills without preserving aspect ratio. |
| Footer | Steam Default · Minimal · Hidden | Steam Default | `Minimal` applies the compact footer styling; `Hidden` additionally hides the footer. |
| Keyboard Styling | Yes · No | Yes | Applies the themed on-screen keyboard when enabled. |
| Corner Size | Standard · Rounder · Squarer | Standard | Scales interface corner radii globally (buttons, panels, menus, toggles, keyboard keys, cover cards and other elements using the radius variables). `Rounder` uses larger radii, `Squarer` smaller ones. |
| Colors | Accent Color · Toggle Color (colour pickers) | `#0A84FF` / `#30D158` | Sets the accent colour and the switch/toggle colour via CSS variables. |
| Hide friends playing | Yes · No | Yes | Hides the friend-avatar bar on portrait game cards (recent games, library grid, game details and similar). |
| Avatar Corners | Native · Rounded · Circle | Rounded | Controls the corner radius of all avatars (friend lists, game details, QAM, activity feed, friend hover popup and bottom-right notifications). `Native` leaves Steam native styling untouched; `Rounded` uses the `Corner Size` small radius; `Circle` makes avatars round. |
| Hide Avatar Frame | Yes · No | Yes | Hides Steam custom avatar frames (including in the friend hover popup) so avatars follow `Avatar Corners`; `No` shows the frames. |
| Home Card Lift | Yes · No | Yes | Adds the lift styling to Home and Library cover cards (glass base, resting and focus shadows, focus brightness) and removes bright border outlines including Steam's native 2px focus outline. With `No`, those lift effects are removed and Steam's native border/focus outline returns. Rounded corners and clipping always stay on the cards (radius set by `Corner Size`). Focus scaling and parallax remain controlled by `Focus Effect`, and the sweep by `Focus Sweep`. |
| Main/QAM Panel Transparency | 11 unlabeled steps (Native → `rgba(52,52,58,0.62)`) | Leftmost (Native) | Controls the Main Menu, in-game navigation/App columns and QAM panel surface opacity with an unlabeled 11-step slider: leftmost keeps the opaque tvdeck panel surface, moving right increases transparency linearly to `rgba(52,52,58,0.62)` (the former `Yes`). Panel background opacity only, no backdrop blur. |
| Context Menu Background | No Scrim · Native · Blur | Blur | Controls the full-screen modal backdrop behind context menus. `No Scrim` removes dim and blur; `Native` restores Steam's `rgba(0,0,0,.85)` + `blur(3px)`; `Blur` applies the theme's `rgba(0,0,0,.52)` + `blur(26px) saturate(140%)`. |
| Main/QAM Background Dim | Yes · No | Yes | Toggle the main-window backdrop dim (`rgba(0,0,0,0.7)`); `No` makes it transparent while keeping blur. Applies to both Main Menu and Quick Access (pure CSS). |
| Main/QAM Background Blur | Yes · No | Yes | Toggle the main-window backdrop blur (`blur(8px)`); `No` removes blur while keeping dim. Applies to both Main Menu and Quick Access (pure CSS). |
| Main/QAM Panel Blur | Yes · No | No | Toggle the gamescope compositor blur behind the panels. `Yes` keeps mode 1 on (native mode 0 requests are corrected back to 1); `No` sends mode 0 and blocks native mode 1 requests. Visible only while a game is running; the Big Picture home has no game image to blur. The option only writes marker-only CSS (`--tvdeck-panel-blur`); the injection is done by the separately packaged **A version** of the [tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) script, which must be installed separately. |

**`Main/QAM Panel Blur` requires installing a script yourself**: install the **A version** (linked to this theme switch) from [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur): `curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`. Without that script the toggle has no effect and blur stays native; the same repository also offers a B version that is standalone and not linked to the theme switch.

The recent-games row is always docked at the bottom, and the focused game's label always sits above the card row with the "Recent Games" header hidden; neither has a switch. Home/Library cards always keep rounded corners and clipping; `Home Card Lift` toggles the lift styling and borderless finish layered on top.

## Differences from tvOS Deck

tvdeck is derived from [**tvOS Deck**](https://github.com/zoyekerako/tvos-deck) by **K€YOZ** (upstream version 1.1.0). The main differences in this build:

| Area | tvOS Deck (upstream) | tvdeck 1.1.49 |
| --- | --- | --- |
| Option labels | Partly Chinese (`跟随系统字体`, `隐藏好友正在游玩`) | All labels in English |
| Font control | Bundled SF Pro / Inter | No font stacks; text keeps Steam's fonts |
| Footer default | Minimal | Steam Default |
| Recent Games At Bottom | Not available | New fixed bottom-docked mode (no switch) |
| Titles Above Cards | Not available | New fixed above-card label mode (no switch) |
| Home Card Lift | Not available | New optional lift styling on top of always-on rounded/clipped cards, on by default |
| Corner Size | Not available | New optional corner-radius scale (Standard / Rounder / Squarer) |
| Fullscreen recent background | Optional switch | Removed |
| Tabular figures | Not available | New optional switch, on by default |
| Home layout | Tabbed content hidden via `no-home-tabs.css` | Same rule, kept intentionally |
| Friend avatar toggle | Present under a Chinese label, default Yes | Present as "Hide friends playing", default Yes |
| Label spacing | — | Extra offset between card and game label, used by the bottom-docked mode |
| Version / author | 1.1.0, K€YOZ | 1.1.44, Honchane |

The rest of the styling, including most CSS rules and token values, comes from upstream. See the licence section below.

## Known limitations

- **The bottom-docked recent-games row is a trade-off.** The recent-games row is fixed to the bottom of the viewport, while its background layer is stretched over the whole window. On some layouts the artwork crop or the label area may look different from the default home screen; check it on your own display.
- **Steam UI updates can break selectors.** The theme targets hashed Steam class names. A Steam client update may rename them and cause parts of the theme to stop applying until the theme is updated. No specific Steam version is guaranteed.
- **Main Menu and Quick Access are separate overlay windows.** They cannot blur the game behind them, so they use opaque glass instead of a true backdrop blur.
- **No font stacks are set.** The theme deliberately leaves typography to Steam and to font plugins such as Decky's font plugin; nothing here overrides `font-family`.
- **Unofficial theme.** It is not endorsed by Valve, Apple or the tvOS Deck maintainers.

## Credits and licence

Derived from [**tvOS Deck**](https://github.com/zoyekerako/tvos-deck) by **K€YOZ**, originally released under the MIT licence.

```
Copyright (c) 2026 tvOS Deck contributors
```

The full MIT text is in [LICENSE](LICENSE), which retains the upstream copyright notice shown above. Modifications are by **Honchane**; that modification statement is documented here, not inside `LICENSE`.

The tab-hiding rule follows [No Home Tabs by Sims](https://deckthemes.com/themes/view?themeId=1f13929d-cb5b-4ab9-985f-a69504e055fe) (v1.0, 2023). This project also drew on [Switch Like Home by Sims](https://deckthemes.com/themes/view?themeId=9ac2bf60-66c5-4f50-aa6b-f897465ba328) (v1.4, 2024) and [No Friend Playing Icon by Luna-Terra](https://deckthemes.com/themes/view?themeId=88363437-0fc3-44f7-9ae4-0ced63893aca) (2025). All three are third-party DeckThemes themes not published by this repository's author.

## Disclaimer

This is an unofficial fan project. It is not affiliated with, endorsed by or sponsored by Valve Corporation, Steam, Apple Inc. or tvOS. "Steam", "Steam Deck", "SteamOS" and "Valve" are trademarks of Valve Corporation. "Apple TV" and "tvOS" are trademarks of Apple Inc. All trademarks belong to their respective owners.
