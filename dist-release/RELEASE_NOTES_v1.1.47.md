## 中文说明

### tvdeck 1.1.47

- 新增 `Home Background Zoom` 滑杆（50%–150%，每档 10%，11 档无文字）：缩放主页背景大图所在层，不改变布局、遮罩与图片切换动画。
- 新增 `Home Background Vertical Offset` 滑杆（-25% 到 +25%，每档 5%，11 档无文字）：上下移动主页背景大图，按屏幕高度计算。
- 新增 `Home Background Alignment` 滑杆：`Native` 保持 Steam 原生裁切，`Contain` 完整显示整张图，`Stretch` 拉伸铺满。
- 主页背景大图改为随卡片簇高度自适应：从视口顶部延伸到卡片行上方，遮罩渐变始终按卡片位置收束，任意 UI 缩放与分辨率下不出现空白带。

### Assets
- `tvdeck-1.1.47.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 29 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。升级后请在 QAM 的 CSS Loader 设置里点一次 Reload 刷新选项列表。

## English

### tvdeck 1.1.47

- Added the `Home Background Zoom` slider (50%–150% in 10% steps, 11 unlabeled steps): scales the large home background artwork layer without affecting layout, masks or the image transition animation.
- Added the `Home Background Vertical Offset` slider (-25% to +25% in 5% steps, 11 unlabeled steps): moves the large home background artwork up or down relative to screen height.
- Added the `Home Background Alignment` slider: `Native` keeps Steam's native cropping, `Contain` shows the whole image, and `Stretch` fills the screen without preserving aspect ratio.
- The large home background artwork now adapts to the card cluster height: it runs from the top of the viewport down to the card row, with its mask gradient always fading out at the card row, so no empty band appears at any UI scale or resolution.

### Assets
- `tvdeck-1.1.47.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 29 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. After upgrading, click **Reload** in Decky's CSS Loader settings to refresh the option list.
