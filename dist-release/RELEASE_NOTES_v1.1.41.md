## 中文说明

### tvdeck 1.1.41

- **新增 `Main/QAM Panel Blur` 开关**（`Yes` / `No`，默认 `Yes`）：控制 Main 或 QAM 打开时的全局 gamescope 合成器模糊。`Yes` 时任一菜单打开即确保 blur 开启，两者都关闭时恢复关闭；`No` 时立即关闭并拦截 Steam 原生重新开启请求。
- 该开关的两档会注入只用于传递状态的标记 CSS，不改变外观。钩子监听 CSS Loader 的样式变更以及 Main/QAM 开合事件，**不做后台轮询**。
- 模糊是全局共享的，Main 和 QAM 都会透出。gamescope 只能模糊正在运行的游戏画面，因此大屏主页没有可见 blur。
- zip 内附 `panel-blur-hook.mjs`。在目标设备上进入已启用的主题目录运行 `node panel-blur-hook.mjs`；Steam 重启或 SP 页面重载后需重新运行。该脚本一次性注入后退出，不常驻。

### Assets
- `tvdeck-1.1.41.zip`：CSS Loader 主题与手动运行的钩子注入脚本。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。启用后，在目标设备终端进入 `~/homebrew/themes/tvdeck/` 并运行 `node panel-blur-hook.mjs`。

## English

### tvdeck 1.1.41

- **Added the `Main/QAM Panel Blur` toggle** (`Yes` / `No`, default `Yes`) to control global gamescope compositor blur while Main or QAM is open. `Yes` ensures blur is on while either menu is open and turns it off when both close; `No` turns it off immediately and blocks Steam's native requests from enabling it again.
- Both values inject marker-only CSS used to communicate the toggle state; it does not change the appearance. The hook reacts to CSS Loader style changes and Main/QAM open/close events, with **no background polling**.
- Blur is shared globally and shows through both Main and QAM. Gamescope can only blur a running game's image, so there is no visible blur on the Big Picture home.
- The zip includes `panel-blur-hook.mjs`. On the target device, run `node panel-blur-hook.mjs` from the enabled theme folder; run it again after Steam restarts or the SP page reloads. The script injects once and exits; it does not stay resident.

### Assets
- `tvdeck-1.1.41.zip`: CSS Loader theme and one-shot hook injector.

### Install
Extract the `tvdeck` folder into `~/homebrew/themes/` and enable it in CSS Loader. Then open a terminal on the target device, enter `~/homebrew/themes/tvdeck/`, and run `node panel-blur-hook.mjs`.
