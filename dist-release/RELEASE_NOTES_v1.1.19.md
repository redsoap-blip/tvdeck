# tvdeck 1.1.19

## 中文说明

### 修复

- **顶栏头像项佩戴头像框时的悬停/聚焦胶囊**：`css/shell.css` 新增针对带框头像项的规则：
  - 高度恢复 40px（原固定 32px 会让 38px 的头像框上下露出去）。
  - 左右 padding 改为左 7px / 右 9px，胶囊宽 48px；右侧多留 2px 抵消头像右侧 3px 宽的在线状态蓝条，让视觉留白左右平衡。
  - 圆角上限 6px（方角头像框下不用 999px 椭圆/大圆角），右边距 5px，避免贴着屏幕右缘在聚焦放大时被裁切。
  - 未佩戴头像框的头像仍保持原有胶囊样式。

### 变更文件

- `css/shell.css`
- `theme.json`（版本号升至 1.1.19）
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.19.md`

### 安装包

- `tvdeck-1.1.19.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 22 个文件（`theme.json` + `LICENSE` + 20 个 CSS），不含 README、截图或字体资源。

## English

### Fixed

- **Top-bar avatar hover/focus capsule when a Steam avatar frame is equipped**: `css/shell.css` adds rules for the framed avatar header item:
  - Restores the 40px height (the fixed 32px height let the 38px avatar frame stick out vertically).
  - Asymmetric padding: 7px left / 9px right (48px capsule). The extra 2px on the right balances the 3px online-status bar at the avatar's right edge so the visual spacing looks even.
  - Capsule corner radius capped at 6px (no 999px pill / large radius against a square frame), with a 5px right margin so focus scaling does not clip it at the screen edge.
  - Unframed avatars keep their original capsule styling.

### Files changed

- `css/shell.css`
- `theme.json` (version bump to 1.1.19)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.19.md`

### Package

- `tvdeck-1.1.19.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
