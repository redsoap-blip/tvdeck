## 中文说明

本版在「更多选项」两页级联菜单的基础上做两处修正：

- **恢复原生「更多选项」标题**：移除上一版隐藏子菜单展开时顶部标题栏的规则，标题按 Steam 原生样式显示，不再额外改写。
- **自适应页菜单项不自动换行**：对放宽了 280px 项宽下限的自适应页菜单项加 `white-space: nowrap`，使较长可断行文字保持单行、宽度仍按最长项贴合，避免选项折行。

Assets: `tvdeck-1.1.34.zip`

Install: 解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

This release makes two refinements to the cascading “More Options” two-page menu:

- **Restore the native “More Options” header**: removes the rule that hid the top header when a submenu opens, so the header now displays in Steam's native style without extra overrides.
- **No automatic line wrapping in fit-to-content pages**: adds `white-space: nowrap` to menu items whose native 280px minimum width was relaxed, keeping longer breakable labels on a single line while the width still fits the widest item.

Assets: `tvdeck-1.1.34.zip`

Install: extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
