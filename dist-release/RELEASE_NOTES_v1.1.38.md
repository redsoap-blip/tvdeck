## 中文说明

### tvdeck 1.1.38

- **分享菜单内层容器圆角**：截图分享等菜单的内层深色容器（`ContainerGamepad`）原生为直角矩形，贴在 28px 圆角菜单面板里四角突兀；新增 r-s 圆角与面板同心协调。
- **新增 `Avatar Corners` 头像圆角滑杆**（默认 `Rounded`）：`Native` 不注入覆盖、走 Steam 原生；`Rounded` 使用 `Corner Size` 的小圆角；`Circle` 为圆形。头像规则统一为全局一套，覆盖好友列表、游戏详情好友区、QAM、动态流、好友悬浮弹窗、`+N` 方块以及右下角通知模板里的头像/小图；删除各处写死的头像圆角特例与 `:has(.avatarFrame)` / `:has(.miniprofile_Frame)` 方角判定。
- **新增 `Hide Avatar Frame` 开关**（默认 `Yes`）：隐藏 Steam 自定义头像框（含好友悬浮弹窗内的头像框），头像按 `Avatar Corners` 正常显示；`No` 显示头像框。同步删除顶栏 `.header_HeaderItem:has(.avatarFrame)` 的胶囊布局判定，顶栏头像胶囊统一 52px。
- **共享源维护**：头像规则抽到共享源 `shared/` 并由 `sync-shared.py` 生成到主题内独立文件（不运行时依赖外部文件，单独启用/单独打包 tvdeck 均正常）。

### Assets
- `tvdeck-1.1.38.zip`：tvdeck 1.1.38

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

### tvdeck 1.1.38

- **Rounded inner container in share menus**: the inner dark container (`ContainerGamepad`) of screenshot/share menus is a sharp rectangle inside the 28px rounded menu panel; it now gets an r-s radius matching the panel.
- **New `Avatar Corners` slider** (default `Rounded`): `Native` leaves Steam native styling untouched; `Rounded` uses the `Corner Size` small radius; `Circle` makes avatars round. Avatar styling is unified in one global rule covering friend lists, game details friends section, QAM, activity feed, friend hover popup, `+N` tiles and avatar/small images in bottom-right notifications; per-location hard-coded radii and the `:has(.avatarFrame)` / `:has(.miniprofile_Frame)` square-corner overrides are removed.
- **New `Hide Avatar Frame` toggle** (default `Yes`): hides Steam custom avatar frames (including in the friend hover popup) so avatars follow `Avatar Corners`; `No` shows the frames. The top-bar `.header_HeaderItem:has(.avatarFrame)` capsule layout override is removed, keeping the 52px capsule.
- **Shared source maintenance**: avatar rules live in the `shared/` source and are generated into self-contained files inside the theme by `sync-shared.py` (no runtime dependency; tvdeck works standalone and packs standalone).

### Assets
- `tvdeck-1.1.38.zip`: tvdeck 1.1.38

### Install
Extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
