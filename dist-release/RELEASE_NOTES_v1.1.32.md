## 中文说明

本版为代码清理版，界面外观与 1.1.31 保持一致：

- 移除仅剩单一档位的 `Context Menu Style` 选项及 `css/options/context-menu-native.css`，呼出菜单固定使用 tvdeck 磨砂玻璃样式。
- 移除 `Main/QAM Panel Style → Frosted` 中无效的 `backdrop-filter`（主菜单、QAM 与游戏内菜单均为独立窗口，无法对后方画面做背景模糊），保留半透明灰色底。
- 清理未使用的 `tvdeck-slide-up` 关键帧，以及被常驻规则覆盖或隐藏的 Recent Games / TabbedContent 等无效样式规则。

Assets: `tvdeck-1.1.32.zip`

Install: 解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用即可。

## English

This is a code-cleanup release; the visible appearance stays the same as 1.1.31:

- Removed the single-value `Context Menu Style` option and `css/options/context-menu-native.css`; the context menu now always uses the tvdeck frosted-glass style.
- Removed the ineffective `backdrop-filter` from `Main/QAM Panel Style → Frosted` (the Main Menu, QAM and in-game menus are separate windows and cannot blur the content behind them), keeping the translucent grey background.
- Removed the unused `tvdeck-slide-up` keyframes and dead Recent Games / TabbedContent rules that were overridden or hidden by always-on styles.

Assets: `tvdeck-1.1.32.zip`

Install: extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader.
