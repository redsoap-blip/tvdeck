# tvdeck 1.1.20

## 中文说明

### 修复

- **设置页“减少以下游戏的新闻显示量”列表圆角**（`css/controls.css`）：该列表行紧贴无间隙，之前每行单独套 `r-s` 会在行与行之间露出圆角缺口。现在整组只圆最外圈：首行上圆角、末行下圆角、中间行方角、单行四角全圆。
- **设置 → 家庭 → 家庭成员头像**（`css/controls.css`）：72px 大头像此前被全局 `img.avatar` 的 50% 规则变成圆形，现改为 `r-m`（标准 16px）圆角，与好友悬浮弹窗等大头像一致；佩戴头像框时仍保持方角贴合头像框。

### 变更文件

- `css/controls.css`
- `theme.json`（版本号升至 1.1.20）
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.20.md`

### 安装包

- `tvdeck-1.1.20.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 22 个文件（`theme.json` + `LICENSE` + 20 个 CSS），不含 README、截图或字体资源。

## English

### Fixed

- **Settings → “Reduce news from these games” list corners** (`css/controls.css`): the rows sit flush with no gap, so applying `r-s` to every row left rounded notches between adjacent rows. The group now rounds only its outer corners: top corners on the first row, bottom corners on the last row, square middle rows, full radius for a single-row list.
- **Settings → Family → family member avatars** (`css/controls.css`): the 72px avatars were turned into circles by the global `img.avatar` 50% rule. They now use `r-m` (16px standard) rounded corners to match other large avatars such as the friend hover popup; avatars with a Steam frame still stay square to fit the frame.

### Files changed

- `css/controls.css`
- `theme.json` (version bump to 1.1.20)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.20.md`

### Package

- `tvdeck-1.1.20.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
