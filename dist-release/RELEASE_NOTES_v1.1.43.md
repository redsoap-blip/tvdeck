## 中文说明

### tvdeck 1.1.43

- **`Main/QAM Panel Transparency` 由开关改为 11 档无文字刻度滑杆**：最左端保持 Steam 原生不透明面板底色，向右逐档线性增加透明度，最右端为原 `Yes` 的 `rgba(52,52,58,0.62)`（alpha 从 `0.962` 到 `0.62`）。滑杆不显示档位文字，主菜单、游戏内导航列/App 列与 QAM 面板同步生效。旧配置映射：`Yes` → 最右端，`No` → 最左端。

### Assets
- `tvdeck-1.1.43.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 27 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。升级后请在 QAM 的 CSS Loader 设置里点一次 Reload 刷新选项列表。

## English

### tvdeck 1.1.43

- **Replaced the `Main/QAM Panel Transparency` toggle with an 11-step unlabeled slider**: the leftmost position keeps Steam's native opaque panel surface, and moving right increases transparency linearly to `rgba(52,52,58,0.62)` (the former `Yes`), with alpha stepping from `0.962` to `0.62`. No step labels are shown; it applies to the Main Menu, in-game navigation/App columns and QAM. Config mapping: `Yes` → rightmost position, `No` → leftmost position.

### Assets
- `tvdeck-1.1.43.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 27 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. After upgrading, click **Reload** in Decky's CSS Loader settings to refresh the option list.
