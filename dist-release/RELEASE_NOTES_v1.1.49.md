## 中文说明

### tvdeck 1.1.49

- `Main/QAM Panel Blur` 开关默认值改为 `No`（关闭）；此前已在配置中保存该项的用户值不受影响。
- 文档明确：`Main/QAM Panel Blur` 只写入标记 CSS，需要自行安装独立仓库 [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) 的 **A 版**（关联主题开关）脚本后才会接管 `Gamescope.SetBlurParams#1`。安装命令：`curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`。未安装脚本时开关不生效，模糊维持 Steam 原生行为；同一仓库的 B 版是独立方案，不关联主题开关。

### Assets
- `tvdeck-1.1.49.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 31 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。升级后请在 QAM 的 CSS Loader 设置里点一次 Reload 刷新选项列表。

## English

### tvdeck 1.1.49

- The default of the `Main/QAM Panel Blur` toggle is now `No` (off); values already saved in existing user configs are unaffected.
- The documentation now states clearly that `Main/QAM Panel Blur` only writes marker CSS and requires installing the **A version** (linked to the theme switch) from the separate [redsoap-blip/tvdeck-panel-blur](https://github.com/redsoap-blip/tvdeck-panel-blur) repository before it controls `Gamescope.SetBlurParams#1`. Install command: `curl -fsSL https://raw.githubusercontent.com/redsoap-blip/tvdeck-panel-blur/main/a/install.sh | bash`. Without that script the toggle has no effect and blur stays native; the B version in the same repository is standalone and not linked to the theme switch.

### Assets
- `tvdeck-1.1.49.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 31 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. After upgrading, click **Reload** in Decky's CSS Loader settings to refresh the option list.
