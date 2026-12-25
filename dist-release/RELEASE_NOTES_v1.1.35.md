## 中文说明

本版优化带子菜单箭头的一级呼出菜单的右箭头排布：

- **独立右箭头列**：为含子菜单项的菜单里普通选项右侧预留一段「箭头列」宽度，带箭头的子菜单项保持原生内边距，使右箭头恒定落在菜单最长文本右侧约 34px、右对齐成一列，不再贴着短文本或菜单边缘显得局促；宽度完全自适应文本长度，不含箭头的普通右键菜单不受影响。

（同时保留 1.1.34 的恢复原生「更多选项」标题与自适应页禁止换行。）

Assets: `tvdeck-1.1.35.zip`

Install: 解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

This release refines the right-arrow layout of top-level context menus that contain submenus:

- **Dedicated right-arrow column**: in menus containing a submenu entry, a fixed "arrow column" is reserved on the right of regular items while submenu items keep their native padding. The right arrow now consistently sits about 34px beyond the longest label, aligned in a single right column instead of hugging short labels or the menu edge. The width still adapts to text length, and regular context menus without arrows are unaffected.

(Also retains 1.1.34's native "More Options" header and no-wrap on fit-to-content pages.)

Assets: `tvdeck-1.1.35.zip`

Install: extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
