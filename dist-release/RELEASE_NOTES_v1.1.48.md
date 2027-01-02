## 中文说明

### tvdeck 1.1.48

- 选项重命名：`Main/QAM Dim` → `Main/QAM Background Dim`，`Main/QAM Blur` → `Main/QAM Background Blur`，明确它们控制的是主窗口背景层。旧配置里这两项的值不会自动迁移，升级后如需关闭请重新设置为 `No`。
- 圆角修复：截图筛选对话框等处的分段单选（媒体类型）容器与选项按钮改为胶囊圆角，与焦点环及其他按钮保持一致。
- 新增 `Main/QAM Panel Blur` 开关（checkbox，默认 `Yes`）：控制面板后方的 gamescope 合成器模糊，`Yes` 时 blur 常驻 mode 1，`No` 时发送 mode 0 并拦截原生 mode 1 请求。开关只写入标记变量，实际注入由独立打包、不随主题 zip 发布的 `panel-blur` 脚本完成；未部署该脚本时维持 Steam 原生行为。

### Assets
- `tvdeck-1.1.48.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 31 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。升级后请在 QAM 的 CSS Loader 设置里点一次 Reload 刷新选项列表。

## English

### tvdeck 1.1.48

- Renamed the options `Main/QAM Dim` → `Main/QAM Background Dim` and `Main/QAM Blur` → `Main/QAM Background Blur` to make clear they control the main-window background layer. Existing values for these two options are not migrated automatically; if you had them set to `No`, set them to `No` again after upgrading.
- Rounded corners fix: segmented radio groups such as the Screenshot Manager media type selector now use pill corners for both the container and the option buttons, matching the focus ring and the other buttons.
- Added the `Main/QAM Panel Blur` toggle (checkbox, default `Yes`): it controls the gamescope compositor blur behind the panels; `Yes` keeps blur at mode 1, `No` sends mode 0 and blocks native mode 1 requests. The option only writes the marker variable; the actual injection is done by the `panel-blur` script, which is packaged and shipped separately from the theme zip. Without that script deployed, blur stays native.

### Assets
- `tvdeck-1.1.48.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 31 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. After upgrading, click **Reload** in Decky's CSS Loader settings to refresh the option list.
