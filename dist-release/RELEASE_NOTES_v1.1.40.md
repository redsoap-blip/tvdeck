## 中文说明

- **新增 `Main/QAM Dim` 与 `Main/QAM Blur` 开关**（`Yes`/`No`，出厂均为 `Yes`）：取代原 `Main/QAM Scrim` 四档滑杆。两个开关分别独立控制呼出主菜单或快捷访问时主窗口遮罩的暗化与模糊（纯 CSS 作用于 `sp`）：`Main/QAM Dim` 设为 `No` 去掉 `rgba(0,0,0,0.7)` 黑色暗化并保留模糊；`Main/QAM Blur` 设为 `No` 去掉遮罩自带的 `blur(8px)` 模糊并保留暗化；两者都设为 `No` 则暗化与模糊一并关闭。
- **`Main/QAM Panel Style` 滑杆改为 `Main/QAM Panel Transparency` 开关**（`Yes`/`No`，出厂为 `No`）：`Yes` 让主菜单、游戏内导航列/App 列与 QAM 面板使用 `rgba(52,52,58,0.62)` 半透明底色；`No` 保持不透明面板样式。此开关只改面板自身底色透明度，不含背景模糊。
- 旧版配置中 `Main/QAM Scrim` 的 `Native` / `No Blur` / `No Dim` / `Off` 可分别对应为：`Dim Yes + Blur Yes`、`Dim Yes + Blur No`、`Dim No + Blur Yes`、`Dim No + Blur No`。
- 游戏内面板后方的系统级模糊（gamescope blur）不受上述纯 CSS 开关控制，维持原生行为。

## Assets

- `tvdeck-1.1.40.zip`：解压后得到 `tvdeck/` 文件夹，复制到 `~/homebrew/themes/` 即可。

## English

- **New `Main/QAM Dim` and `Main/QAM Blur` toggles** (`Yes`/`No`, both set to `Yes` out of the box): replace the old `Main/QAM Scrim` four-position slider. They independently control the dim and blur of the main-window backdrop layer shown when opening the Main Menu or Quick Access Menu (pure CSS on `sp`). Setting `Main/QAM Dim` to `No` removes the `rgba(0,0,0,0.7)` dim while keeping blur; setting `Main/QAM Blur` to `No` removes the scrim's own `blur(8px)` while keeping dim; setting both to `No` removes both.
- **`Main/QAM Panel Style` slider replaced by `Main/QAM Panel Transparency` toggle** (`Yes`/`No`, set to `No` out of the box): `Yes` gives the Main Menu, in-game navigation/App columns and QAM a semi-transparent `rgba(52,52,58,0.62)` surface; `No` keeps the opaque panel surface. This toggle changes panel surface opacity only, without backdrop blur.
- Mapping for existing configs: old `Main/QAM Scrim` `Native` / `No Blur` / `No Dim` / `Off` correspond to `Dim Yes + Blur Yes` / `Dim Yes + Blur No` / `Dim No + Blur Yes` / `Dim No + Blur No`.
- System-level in-game blur (gamescope blur) behind panels is not affected by these pure CSS toggles and stays native.

## Assets

- `tvdeck-1.1.40.zip`: extract to get the `tvdeck/` folder and copy it into `~/homebrew/themes/`.
