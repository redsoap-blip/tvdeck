# tvdeck 1.1.18

## 中文说明（默认）

### 修复

- **Steam 头像框不再消失或被裁剪**
  - 移除顶栏与主菜单当前用户头像规则中的 `overflow: hidden`。Steam 头像框（`avatarFrame`）是超出 32px 头像盒子的绝对定位兄弟层，裁剪容器会把整个框隐藏。
  - 头像圆角规则由泛匹配 `img` 收窄为 `img.avatar`，避免把 `avatarFrame` 里的框图片也加上圆角、裁掉框的边角。
  - 新增自动检测：`.avatarHolder:has(.avatarFrame) img.avatar, .avatarHolder:has(.miniprofile_Frame) img.avatar { border-radius: 0 !important; }`。佩戴头像框的头像保持方角以贴合框内沿；未佩戴头像框的头像仍使用主题的 `--tvdeck-r-s` 圆角。覆盖顶栏、主菜单、QAM 好友列表、游戏详情好友区、动态流、好友悬浮资料弹窗（`miniprofile_Frame`）等 Steam 头像容器。

### 变更文件

- `css/controls.css`
- `theme.json`（版本号升至 1.1.18）
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.18.md`

### 安装包

- `tvdeck-1.1.18.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 22 个文件（`theme.json` + `LICENSE` + 20 个 CSS），不含 README、截图或字体资源。

## English

### Fixed

- **Steam avatar frames no longer disappear or get clipped.**
  - Removed `overflow: hidden` from the top-bar and main-menu current-user avatar rules (`header_CurrentUserAvatar` / `mainmenu_CurrentUserAvatar`). Steam's avatar frame (`avatarFrame`) is an absolutely positioned sibling layer that extends beyond the 32px avatar box; clipping the container hid the whole frame.
  - Restricted the avatar radius rules to `img.avatar` instead of the generic `img` selector. The generic selector also matched the frame image inside `avatarFrame`, rounding and clipping the frame's own corners.
  - Added automatic frame detection: `.avatarHolder:has(.avatarFrame) img.avatar, .avatarHolder:has(.miniprofile_Frame) img.avatar { border-radius: 0 !important; }`. Framed avatars keep square corners to fit the frame; unframed avatars keep the theme's `--tvdeck-r-s` rounded corners. Covers the top bar, main menu, QAM friend list, game details friend section, activity feed, friend hover popup (`miniprofile_Frame`) and other Steam avatar holders.

### Files changed

- `css/controls.css`
- `theme.json` (version bump to 1.1.18)
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.18.md`

### Package

- `tvdeck-1.1.18.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 22 files (`theme.json` + `LICENSE` + 20 CSS), no README, no screenshots, no font assets.
