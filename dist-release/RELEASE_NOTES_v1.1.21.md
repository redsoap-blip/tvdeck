# tvdeck 1.1.21

## 中文说明

### 修复

- **主菜单运行中游戏下方的分隔线**（`css/mainmenu.css`）：Steam 原生分隔线带 `width: 90%` 与左右 `margin: auto`，只改 `margin` 时线条左侧空出 24px、右侧溢出贴到面板边缘，看起来左缺右满。现改为 `width: calc(100% - 48px)` 配合左右 24px 边距，展开态左右对称居中；收起态宽度不足时线条自动不显示。

### 变更文件

- `css/mainmenu.css`
- `theme.json`（版本号升至 1.1.21）
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.21.md`

### 安装包

- `tvdeck-1.1.21.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 22 个文件（`theme.json` + `LICENSE` + 20 个 CSS），不含 README、截图或字体资源。

## English

### Fixed

- **Main menu separator below the running game** (`css/mainmenu.css`): Steam's native separator uses `width: 90%` with auto horizontal margins. Overriding only `margin` left 24px empty on the left while the line overflowed against the panel edge on the right. It now uses `width: calc(100% - 48px)` with 24px margins on both sides, centered symmetrically when expanded and hidden automatically in the collapsed strip.

### Files changed

- `css/mainmenu.css`
- `theme.json` (version bump to 1.1.21)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.21.md`

### Package

- `tvdeck-1.1.21.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
