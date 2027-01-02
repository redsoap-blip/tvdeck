# tvdeck

为 SteamOS 游戏模式（Steam Machine，16:9 / 4K）、Steam Deck 与大屏幕模式提供 Apple TV / tvOS 风格外观。
适用于 CSS Loader（Decky Loader）的主题。

基于 [**K€YOZ** 的 **tvOS Deck**](https://github.com/zoyekerako/tvos-deck)（MIT 许可）。

[English README](README.en.md)

## 截图

![主界面：标题位于最近游戏卡片上方](screenshots/home-titles-above.png)
![快捷访问：快速设置面板](screenshots/qam-quick-settings.png)
![游戏详情页](screenshots/game-detail.png)

## 安装

两种方式都需要先安装 [Decky Loader](https://decky.xyz) 以及 **CSS Loader** 插件。

### 用最新 Release（推荐）

1. 从[最新 Release](../../releases/latest) 下载主题压缩包。
2. 解压后把得到的文件夹复制到 `~/homebrew/themes/tvdeck`，最终主题清单应位于 `~/homebrew/themes/tvdeck/theme.json`。
3. 快捷访问（…）→ CSS Loader → 启用 **tvdeck**。
4. 推荐：在 Steam *设置 → 自定义 → 主页 → 大画幅模式（Big Art Mode）* 下使用，以获得 Apple TV 顶栏式主界面。

### 手动安装

1. 把本文件夹复制到 `~/homebrew/themes/tvdeck`。
2. 快捷访问（…）→ CSS Loader → 启用 **tvdeck**。
3. 推荐：在 Steam *设置 → 自定义 → 主页 → 大画幅模式（Big Art Mode）* 下使用，以获得 Apple TV 顶栏式主界面。

文件夹名必须保持 `tvdeck`：CSS Loader 按文件夹名提供主题文件。Release 压缩包解压后本身就是这个文件夹名。

## 选项

| 选项 | 可选值 | 默认值 |
| --- | --- | --- |
| Focus Effect（焦点效果） | Apple TV (Parallax) · Subtle · Off | Apple TV (Parallax) |
| Focus Sweep（聚焦扫光） | Yes · No | Yes |
| Background（背景） | Graphite · Black (OLED) · Aurora (tvOS 26) | Graphite |
| Home Background Zoom（主页背景缩放） | 50% · 60% · 70% · 80% · 90% · 100% · 110% · 120% · 130% · 140% · 150% | 100% |
| Home Background Vertical Offset（主页背景上下位置） | -25% · -20% · -15% · -10% · -5% · 0% · +5% · +10% · +15% · +20% · +25% | 0% |
| Home Background Alignment（主页背景对齐方式） | Native · Contain · Stretch | Native |
| Corner Size（圆角大小） | Standard · Rounder · Squarer | Standard |
| Avatar Corners（头像圆角） | Native · Rounded · Circle | Rounded |
| Footer（底栏） | Steam Default · Minimal · Hidden | Steam Default |
| Keyboard Styling（键盘样式） | Yes · No | Yes |
| Colors（配色） | 强调色、开关色 | `#0A84FF` / `#30D158` |
| Hide friends playing（隐藏好友动态） | Yes · No | Yes |
| Hide Avatar Frame（隐藏自定义头像框） | Yes · No | Yes |
| Home Card Lift（封面圆角裁剪与浮起） | Yes · No | Yes |
| Main/QAM Panel Transparency（主菜单/QAM 面板透明度） | 11 档无文字滑杆（Native → 最透明） | 最左端 Native |
| Context Menu Background（呼出菜单背景） | No Scrim · Native · Blur | Blur |
| Main/QAM Background Dim（主菜单/QAM 背景暗化） | Yes · No | Yes |
| Main/QAM Background Blur（主菜单/QAM 背景模糊） | Yes · No | Yes |
| Main/QAM Panel Blur（面板后方系统级模糊，需自行安装 A 版脚本） | Yes · No | No |

> **`Main/QAM Panel Blur` 需要自行安装脚本**：该开关默认 `No`，只写入纯标记 CSS；需自行安装独立仓库 [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) 的 **A 版**（关联主题开关）脚本后才会生效。安装命令：`curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`。未安装脚本时开关不接管，模糊维持 Steam 原生行为。

## 说明

- 最近游戏卡片行固定停靠在屏幕最下方，主页背景大图从视口顶部延伸到卡片行上方并按卡片簇高度自适应（任意 UI 缩放下渐变都收在卡片上方，不留空白带），当前聚焦游戏的标签固定显示在卡片上方并隐藏「Recent Games」页头；CSS 隐藏其下方的主页 TabbedContent，并屏蔽其中项目的手柄焦点。**要让卡片成为主页最下层并避免按「下」进入隐藏栏目，必须在 CSS Loader 设置中开启 `Enable Nav Patch`。**
- `Home Background Zoom` 调整主页背景大图的缩放（50%–150%，每档 10%，共 11 档，默认 100%）：只缩放背景图所在层，不改变布局、遮罩与图片切换动画；放大后以画面中心为基准裁切，缩小后四周会露出底色。滑杆不显示档位文字，按刻度位置调节。
- `Home Background Vertical Offset` 调整主页背景大图的上下位置（-25% 到 +25%，每档 5%，共 11 档，默认 0%；负值上移、正值下移，按屏幕高度计算）。滑杆不显示档位文字，按刻度位置调节。建议配合放大使用，避免 100% 时边缘露出空隙。
- `Home Background Alignment` 控制主页背景大图的填充方式：`Native` 不做任何处理（默认，走 Steam 原生等比铺满裁切），`Contain` 完整显示整张图（可能上下或左右留边），`Stretch` 拉伸铺满（不保持比例）。
- Steam 在部分详情页控件外单独绘制焦点环。tvdeck 会让该轮廓沿用主题圆角，同时保留 Steam 原生描边与动画。
- 封面卡片始终保留圆角与裁剪（半径由 `Corner Size` 控制）；`Home Card Lift` 开启时叠加浮起外观（玻璃底、休止/聚焦阴影与聚焦提亮）并去掉四边亮光（含 Steam 原生聚焦 2px 白框），关闭后恢复 Steam 原生描边与聚焦白框；焦点缩放与视差由 `Focus Effect` 控制；封面聚焦扫光由独立开关 `Focus Sweep` 控制：`Yes`（默认）为 Steam 原生扫光，`No` 为关闭扫光。
- `Corner Size` 统一缩放界面圆角：`Standard` 为默认半径，`Rounder` 更圆，`Squarer` 更方；影响按钮、面板、菜单、开关、键盘按键、封面卡片等使用圆角变量的元素。
- `Avatar Corners` 统一控制所有头像圆角（含好友列表、详情页、QAM、动态流、好友悬浮弹窗与右下角通知）：`Native` 不覆盖、走 Steam 原生；`Rounded` 为 `Corner Size` 的小圆角；`Circle` 为圆形。
- `Hide Avatar Frame` 默认 `Yes` 隐藏 Steam 自定义头像框（含好友悬浮弹窗内的头像框），头像按 `Avatar Corners` 正常显示；`No` 显示头像框。
- `Main/QAM Panel Transparency` 以 11 档无文字滑杆（与 Steam 音量滑杆同样不显示档位文字）控制主菜单、游戏内导航列/App 列与 QAM 面板的底色透明度：最左端保留 Steam 原生不透明底色（默认），向右逐档线性递增透明度，最右端为原 `Yes` 的 `rgba(52,52,58,0.62)`（alpha 从 0.962 到 0.62）。本滑杆只管面板自身底色透明度，不含背景模糊。
- `Main/QAM Background Dim` 与 `Main/QAM Background Blur` 分别独立控制呼出主菜单（Main）或快捷访问（QAM）时主窗口背景遮罩的暗化与模糊（两个菜单同时生效、纯 CSS 实现）：默认均为 `Yes`（原生 `rgba(0,0,0,0.7)` 暗化 + `blur(8px)`）；`Main/QAM Background Dim` 设为 `No` 去暗化留模糊，`Main/QAM Background Blur` 设为 `No` 去模糊留暗化，两者都设为 `No` 则暗化与模糊皆无。这两个开关只管主窗口遮罩这一层 CSS。
- `Main/QAM Panel Blur` 是面板后方 gamescope 合成器模糊的开关（默认 `No`）：`Yes` 时主窗口 blur 常驻为 mode 1（不随菜单开合撤销，原生请求 mode 0 会被校正回 1）；`No` 时发送 mode 0 并拦截原生 mode 1 请求。模糊为全局共享，Main 与 QAM 都会透出；**只有游戏运行、有可模糊的游戏画面时才可见，大屏主页本身看不到这层模糊**。
- **该开关需要自行安装 A 版脚本后才生效**：开关本身只写入一段纯标记 CSS（`:root { --tvdeck-panel-blur: 1 }` / `0`，无视觉变化）；真正的注入由独立仓库 [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) 的 **A 版（关联主题开关）**脚本完成（不随主题 zip 发布）：在 SP 页面用 MutationObserver 读该变量，经 BroadcastChannel 通知 SharedJSContext 调 `Gamescope.SetBlurParams#1`，事件驱动、零轮询。安装 A 版：`curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`。未安装脚本时开关不接管，模糊维持 Steam 原生行为；该仓库的 B 版为不关联主题开关的独立方案。
- Steam 菜单与快捷访问是独立的覆盖窗口，无法模糊其后的游戏画面，因此使用不透明玻璃底色。
- 主题不设置任何字体栈，文字沿用 Steam 自身字体，把字体控制权留给字体插件。
- 非官方粉丝主题，与 Apple、Valve 无关联。

## 致谢

tvdeck 派生自 [**K€YOZ** 的 **tvOS Deck**](https://github.com/zoyekerako/tvos-deck)（上游版本 1.1.0，MIT 许可）。上游版权声明保留在
[LICENSE](LICENSE) 中，修改部分由 Honchane 完成。

隐藏 tab 的做法沿用 [No Home Tabs by Sims](https://deckthemes.com/themes/view?themeId=1f13929d-cb5b-4ab9-985f-a69504e055fe)（v1.0，2023 年）。
本项目还参考了 [Switch Like Home by Sims](https://deckthemes.com/themes/view?themeId=9ac2bf60-66c5-4f50-aa6b-f897465ba328)（v1.4，2024 年）
与 [No Friend Playing Icon by Luna-Terra](https://deckthemes.com/themes/view?themeId=88363437-0fc3-44f7-9ae4-0ced63893aca)（2025 年）。
三者均为第三方 DeckThemes 主题，均非本仓库作者发布。

## Deutsch

Ordner nach `~/homebrew/themes/tvdeck` kopieren, in CSS Loader einschalten und in Steam
*Einstellungen → Anpassung → Startseite → „Große Grafik“* aktivieren.
