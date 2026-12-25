## 中文说明

本版修复设置页分辨率等带子菜单的呼出菜单顶部裁切问题，并改善「更多选项」子菜单的两页排布、阴影与过渡效果：

- **修复长列表裁切**：修复 `.gamepadcontextmenu_BasicContextMenuContainer` 因 `overflow: visible` 失去 flex 收缩能力、33 项子菜单把容器撑出屏幕上方的问题；容器保持收缩在弹层内，长列表由子菜单自身滚动。
- **子菜单两页级联排布**：左页宽度按内容自适应（仅针对含「更多选项」子菜单项的菜单，放宽原生 280px 项宽下限，普通右键菜单不受影响），展开「更多选项」时左页位置保持不动；右页叠放在左页右缘外侧并避开「更多选项」文字与箭头。
- **层级强调与过渡**：展开子菜单时左页轻微缩小并压暗退到后景，右页提亮并带柔和左侧投影；隐藏子菜单展开时顶部重复的「更多选项」标题栏，呼出带轻滑淡入、回退带平滑还原过渡。

Assets: `tvdeck-1.1.33.zip`

Install: 解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

This release fixes top clipping in context menus with submenus (such as Settings → Display → Resolution) and improves the two-page layout, shadow and transitions when opening “More Options”:

- **Fix long-list clipping**: fixes `.gamepadcontextmenu_BasicContextMenuContainer` losing flex shrink ability due to `overflow: visible`, which let a 33-item submenu push the container off the top of the screen. The container now stays inside the modal and long lists scroll internally.
- **Cascading two-page layout**: for menus containing a `SubMenu` entry, item width is fit to content (removing the native 280px item minimum without affecting regular context menus) so the left page keeps its exact position when opening the submenu. The right page overlaps slightly outside the left page's right edge while staying clear of the “More Options” label and arrow.
- **Hierarchy and motion**: when a submenu opens, the left page scales down slightly and dims into the background while the right page is brightened and lifted with a soft left drop shadow. The redundant top “More Options” header shown by Steam on submenu open is hidden; opening has a gentle slide/fade entrance and returning transitions smoothly.

Assets: `tvdeck-1.1.33.zip`

Install: extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
