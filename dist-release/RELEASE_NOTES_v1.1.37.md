## 中文说明

### tvdeck 1.1.37

- **焦点环交还 Steam 原生**：删除 tvdeck 全局 `.focusring_FocusRing` 覆盖（粗细、颜色、外扩、圆角、阴影与 `animation: none` 全部不再覆写），焦点环由 Steam 原生规则与原生动画接管。
- **游戏属性「游戏版本及测试版」圆角卡片与焦点环贴合**：为 Beta 说明框补内边距（`padding: 10px 14px`）、Beta 表去边框色与内阴影并加 6px 行间距、表头与每行改为圆角卡片并裁剪行首聚焦竖条；焦点落在 Beta 行时焦点环外扩归 0 并与行同圆角贴合。
- **游戏属性页聚焦弹性放大裁切修复**：属性页设置行聚焦 `scale(1.015)` 沿用原生 `transform-origin: 12% center` 向右放大，行宽等于 `DialogBody`（`overflow: auto`）内容宽，放大后右侧溢出约 8px 被裁、贴右的开关/下拉箭头被切。为属性页 `DialogBody` 增加按宽度自适应的水平余量（`padding-left: 0.3%; padding-right: 1.5%`），任意窗口宽度下放大后左右边缘都留在容器内；属性页内按钮/下拉行聚焦缩放由全局 `1.06` 改为与普通行一致的 `1.015`（`--tvdeck-row-scale`），保留弹性放大且不溢出。
- 属性页圆角卡片聚焦改用贴合圆角的轻阴影：`0 3px 8px -2px rgba(0, 0, 0, 0.45), 0 1px 2px rgba(0, 0, 0, 0.25)`（小偏移、小模糊、负 spread 仅 -2px，保留约 10px 圆角弧度），替代全局 `--tvdeck-focus-shadow` 在宽圆角卡片上形成的矩形黑带。

### Assets
- `tvdeck-1.1.37.zip`：tvdeck 1.1.37

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

### tvdeck 1.1.37

- **Focus ring returned to Steam native**: the global `.focusring_FocusRing` override in tvdeck has been removed (thickness, color, offset, radius, shadow and `animation: none` are no longer overridden), leaving focus rings to Steam's native rules and animations.
- **Game Properties "Betas" rounded cards and focus ring fit**: the beta notice field gets padding (`padding: 10px 14px`), the beta table drops its border color and inset shadow and adds 6px row gaps, the header and rows become rounded cards with the leading focus bar clipped; when focus lands on a beta row the focus ring offset becomes 0 and matches the row radius.
- **Game Properties focus-scale clipping fix**: focused settings rows scale to 1.015 using the native `transform-origin: 12% center`, expanding to the right; because the row width equals the `DialogBody` (`overflow: auto`) content width, the right edge overflowed by ~8px and clipped the right-aligned toggle/dropdown arrow. The properties `DialogBody` now reserves width-adaptive horizontal padding (`padding-left: 0.3%; padding-right: 1.5%`), so the scaled row stays inside the container at any window width; buttons/dropdown rows inside Game Properties now use the row scale `1.015` (`--tvdeck-row-scale`) instead of the global `1.06`, keeping the spring scale without overflow.
- Focused rounded cards in Game Properties use a corner-following light shadow: `0 3px 8px -2px rgba(0, 0, 0, 0.45), 0 1px 2px rgba(0, 0, 0, 0.25)` (small offset, small blur, only -2px spread, preserving the ~10px corner arc) instead of the global `--tvdeck-focus-shadow`, which looked like a rectangular band on wide rounded cards.

### Assets
- `tvdeck-1.1.37.zip`: tvdeck 1.1.37

### Install
Extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
