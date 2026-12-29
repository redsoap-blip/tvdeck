## 中文说明

### tvdeck 1.1.42

- **新增 `Main/QAM Dim` 与 `Main/QAM Blur` 开关**（`Yes`/`No`，出厂均为 `Yes`）：取代上一 GitHub 发布版（1.1.39）的 `Main/QAM Scrim` 四档滑杆。两个开关分别独立控制呼出主菜单或快捷访问时主窗口背景遮罩的暗化（`rgba(0,0,0,0.7)`）与模糊（`blur(8px)`），纯 CSS 实现，两者同时生效。旧配置映射：`Native` → `Dim Yes + Blur Yes`，`No Blur` → `Dim Yes + Blur No`，`No Dim` → `Dim No + Blur Yes`，`Off` → `Dim No + Blur No`。
- **`Main/QAM Panel Style` 滑杆改为 `Main/QAM Panel Transparency` 开关**（`Yes`/`No`，出厂为 `No`）：`Yes` 让主菜单、游戏内导航列/App 列与 QAM 面板使用 `rgba(52,52,58,0.62)` 半透明底色；`No` 保持面板原生不透明底色。此开关只改面板自身底色透明度，不含背景模糊。
- 主题保持纯 CSS 外观，压缩包内不含任何 gamescope blur 注入脚本。

### Assets
- `tvdeck-1.1.42.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 27 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。若从带 `Main/QAM Scrim` 滑杆的旧版升级，请在 QAM 的 CSS Loader 设置里点一次 Reload（或重载主题）刷新选项列表。

## English

### tvdeck 1.1.42

- **Added `Main/QAM Dim` and `Main/QAM Blur` toggles** (`Yes`/`No`, both set to `Yes` out of the box): they replace the four-step `Main/QAM Scrim` slider from the previous GitHub release (1.1.39) and independently control the dim (`rgba(0,0,0,0.7)`) and blur (`blur(8px)`) of the main-window backdrop when opening Main Menu or Quick Access, in pure CSS and affecting both menus. Config mapping: `Native` → `Dim Yes + Blur Yes`, `No Blur` → `Dim Yes + Blur No`, `No Dim` → `Dim No + Blur Yes`, `Off` → `Dim No + Blur No`.
- **Replaced the `Main/QAM Panel Style` slider with the `Main/QAM Panel Transparency` toggle** (`Yes`/`No`, set to `No` out of the box): `Yes` gives the Main Menu, in-game navigation/App columns and QAM a semi-transparent `rgba(52,52,58,0.62)` surface; `No` keeps their native opaque background. This toggle changes panel surface opacity only, without backdrop blur.
- The theme is pure CSS styling and ships no gamescope blur injector scripts.

### Assets
- `tvdeck-1.1.42.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 27 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. When upgrading from a build with the `Main/QAM Scrim` slider, click **Reload** in Decky's CSS Loader settings (or reload the theme) to refresh the option list.
