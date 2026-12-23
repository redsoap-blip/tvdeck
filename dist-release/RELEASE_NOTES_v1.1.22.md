# tvdeck 1.1.22

## 中文说明

### 新增

- **播放按钮与下拉箭头拆成两个独立按钮**（`css/game.css`）：外层不再作为共同胶囊，两个子按钮各自圆角、各自聚焦，中间留 12px 间距；箭头沿用 Steam 原生 24×48 窄条尺寸并补 `--tvdeck-r-s` 圆角，聚焦与播放按钮同为白底深色内容。
- **新增 `Context Menu Style` 滑杆**：`Native` / `tvdeck` / `Highlight`，控制呼出菜单面板样式（默认 `tvdeck` 保留原有磨砂玻璃）。
- **新增 `Main/QAM Panel Style` 滑杆**：`tvdeck` / `Frosted` / `Gradient` / `Edgelit` / `Slate`，控制主菜单、游戏内导航列/App 列与 QAM 面板底色（默认 `tvdeck` 保留原有 sheen 玻璃）。
- **新增 `Context Menu Background` 滑杆**：`No Scrim` / `Native` / `Blur`，控制呼出菜单时整个大背景的遮罩与模糊（默认 `Blur` 保持原有全屏模糊；`Native` 恢复 Steam 原生 `rgba(0,0,0,.85)` + `blur(3px)`；`No Scrim` 去掉遮罩与模糊）。

### 移除

- **`Play Caret Focus` 选项**：播放按钮与箭头已拆分为独立按钮，不再需要原来的深色箭头块高亮；删除对应选项与 `css/options/play-caret-focus.css`。

### 变更文件

- `css/game.css`
- `css/options/context-menu-native.css`
- `css/options/context-menu-highlight.css`
- `css/options/context-menu-bg-native.css`
- `css/options/context-menu-bg-no-scrim.css`
- `css/options/panel-frosted-glass.css`
- `css/options/panel-dark-gradient.css`
- `css/options/panel-edge-lit.css`
- `css/options/panel-translucent-slate.css`
- 删除 `css/options/play-caret-focus.css`
- `theme.json`（版本号升至 1.1.22，新增 3 个滑杆，移除 `Play Caret Focus`）
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.22.md`

### 安装包

- `tvdeck-1.1.22.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 29 个文件（`theme.json` + `LICENSE` + 27 个 CSS），不含 README、截图或字体资源。

## English

### Added

- **Play button and dropdown arrow split into two separate buttons** (`css/game.css`): the wrapper is no longer a shared pill; both child buttons have their own rounded shape and focus state with a 12px gap. The arrow keeps Steam's native 24×48 strip size with a `--tvdeck-r-s` radius, and focuses to white with dark content like the Play button.
- **New `Context Menu Style` slider**: `Native` / `tvdeck` / `Highlight` for the context-menu panel surface (default `tvdeck` keeps the existing frosted glass).
- **New `Main/QAM Panel Style` slider**: `tvdeck` / `Frosted` / `Gradient` / `Edgelit` / `Slate` for the Main Menu, in-game navigation/App columns and QAM panel surface (default `tvdeck` keeps the original sheen glass).
- **New `Context Menu Background` slider**: `No Scrim` / `Native` / `Blur` for the full-screen modal backdrop behind context menus (default `Blur` keeps the theme's full-screen blur; `Native` restores Steam's `rgba(0,0,0,.85)` + `blur(3px)`; `No Scrim` removes dim and blur).

### Removed

- **`Play Caret Focus` option**: with the Play button and arrow now separate buttons, the old dark arrow-block highlight is no longer needed; the option and `css/options/play-caret-focus.css` were removed.

### Files changed

- `css/game.css`
- `css/options/context-menu-native.css`
- `css/options/context-menu-highlight.css`
- `css/options/context-menu-bg-native.css`
- `css/options/context-menu-bg-no-scrim.css`
- `css/options/panel-frosted-glass.css`
- `css/options/panel-dark-gradient.css`
- `css/options/panel-edge-lit.css`
- `css/options/panel-translucent-slate.css`
- removed `css/options/play-caret-focus.css`
- `theme.json` (version bump to 1.1.22, 3 new sliders, `Play Caret Focus` removed)
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.22.md`

### Package

- `tvdeck-1.1.22.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 29 files (`theme.json` + `LICENSE` + 27 CSS), no README, no screenshots, no font assets.
