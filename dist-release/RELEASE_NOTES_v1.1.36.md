## 中文说明

本版为长下拉呼出菜单（≥12 项，如 设置→显示→分辨率）加入纯平铺限高与自适应宽度：

- **限高 82%**：纯平铺长下拉容器高度上限为弹层可用高度的 82%（与同页「最大游戏分辨率」下拉的自然高度约 533px 对齐，两者观感统一），由 Steam 原生自动垂直居中并保留内部滚动。
- **自适应宽度**：同时去掉菜单项原生 `min-width: 280px` 与固定宽度，强制单行不折行，面板宽度贴合最长文本；普通短右键菜单及带「更多选项」的级联菜单不受影响，既有的级联双页与右箭头列保持不变。

Assets: `tvdeck-1.1.36.zip`

Install: 解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

This release adds an 82% height cap and fit-to-content width to long flat context menus (12+ items, such as Settings → Display → Resolution):

- **82% height cap**: flat long dropdowns are capped at 82% of the available modal height (matching the natural height ~533px of the sibling "Maximum Game Resolution" dropdown on the same page), vertically centered natively with internal scrolling.
- **Adaptive width**: overrides both the native `min-width: 280px` and fixed item width, keeps items on a single line, and sizes the panel to the longest label. Regular short context menus and menus with a "More Options" submenu are unaffected; the existing cascading submenu and dedicated right-arrow column remain intact.

Assets: `tvdeck-1.1.36.zip`

Install: extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
