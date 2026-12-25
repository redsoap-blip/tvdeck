## 中文说明

### tvdeck 1.1.36

本次为跨越式更新（上一发布版为 1.1.32），集中修复了分辨率呼出菜单（设置 → 显示 → 分辨率）的裁切、级联与长下拉排版问题，累积 1.1.33–1.1.36 的改进：

- **修复容器裁切（1.1.33）**：`.gamepadcontextmenu_BasicContextMenuContainer` 为保留外阴影使用 `overflow: visible`，覆盖原生 `overflow:hidden` 后失去 flex 收缩，带「更多选项」的长列表把容器顶出屏幕上缘；补 `min-height: 0; max-height: 100%` 后容器收缩回弹层内，长列表恢复内部滚动。
- **「更多选项」两页级联排布与层级动效（1.1.33）**：含子菜单的一级菜单去掉原生 `min-width: 280px` 下限、按内容自适应宽度；右页绝对定位叠放在左页右缘内侧，左页缩至 0.96 并压暗后退、右页提亮并带左投影与轻滑淡入；多列时关闭外层矩形阴影。
- **恢复原生标题 + 自适应页禁止换行（1.1.34）**：标题按 Steam 原生显示，不做自定义覆盖；对放宽宽度下限的自适应页菜单项加 `white-space: nowrap`，使较长文字保持单行、宽度仍贴合最长项。
- **独立右箭头列（1.1.35）**：含子菜单的一级菜单为普通项预留 `padding-inline-end: 40px`、子菜单项保留原生 `2px`，使右箭头恒定落在最长文本右侧约 34px、右对齐成一列，随文本长度自适应；不含箭头的普通右键菜单不受影响。
- **纯平铺长下拉限高 82% + 自适应宽度（1.1.36）**：≥12 项的纯平铺长下拉（如 21 项分辨率列表）限高为弹层可用高度的 82%（与同页「最大游戏分辨率」下拉的自然高度约 533px 对齐），同时覆盖原生 `min-width: 280px` 与固定宽度并强制单行，宽度贴合最长文本；带「更多选项」的级联菜单和普通短右键菜单不受影响。

### Assets
- `tvdeck-1.1.36.zip`：tvdeck 1.1.36

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

### tvdeck 1.1.36

This is a cumulative update (previous release: 1.1.32) that fixes clipping, cascading, and long-dropdown layout for the resolution context menu (Settings → Display → Resolution), accumulating the improvements from 1.1.33–1.1.36:

- **Container clipping fix (1.1.33)**: `.gamepadcontextmenu_BasicContextMenuContainer` uses `overflow: visible` to preserve its outer shadow, overriding native `overflow:hidden` and losing flex shrink, which pushed long "More Options" lists off the top of the screen. Adding `min-height: 0; max-height: 100%` keeps the container inside the modal and restores internal scrolling.
- **Two-page cascading layout and depth motion for "More Options" (1.1.33)**: first-level menus containing a submenu drop the native `min-width: 280px` limit and size to content; the right page is absolutely positioned overlapping the left page's right edge, the left page scales to 0.96 and dims back, and the right page brightens with a left shadow and a subtle slide-in fade. The outer rectangular shadow is disabled in multi-column state.
- **Native header restored and no wrapping on adaptive pages (1.1.34)**: the header displays in Steam's native style without custom overrides; menu items on fit-to-content pages get `white-space: nowrap`, keeping longer labels on a single line while the width still fits the longest item.
- **Dedicated right-arrow column (1.1.35)**: first-level menus with a submenu reserve `padding-inline-end: 40px` on regular items while keeping native `2px` on the submenu item, so the right arrow consistently sits ~34px past the longest label, right-aligned in its own adaptive column. Regular context menus without arrows are unaffected.
- **82% height cap and adaptive width for long flat dropdowns (1.1.36)**: flat long dropdowns with 12+ items (such as the 21-item resolution list) are capped at 82% of the available modal height (matching the natural height ~533px of the sibling "Maximum Game Resolution" dropdown on the same page), while overriding both the native `min-width: 280px` and fixed item width and keeping items on one line so the panel fits the longest label. Cascading menus with "More Options" and regular short context menus are unaffected.

### Assets
- `tvdeck-1.1.36.zip`: tvdeck 1.1.36

### Install
Extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
