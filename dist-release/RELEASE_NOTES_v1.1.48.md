## 中文说明

### tvdeck 1.1.48

- 选项重命名：`Main/QAM Dim` → `Main/QAM Background Dim`，`Main/QAM Blur` → `Main/QAM Background Blur`，明确它们控制的是主窗口背景层。旧配置里这两项的值不会自动迁移，升级后如需关闭请重新设置为 `No`。
- 圆角修复：截图筛选对话框等处的分段单选（媒体类型）容器与选项按钮改为胶囊圆角，与焦点环及其他按钮保持一致。

### Assets
- `tvdeck-1.1.48.zip`：CSS Loader 主题安装包（`theme.json` + `LICENSE` + 29 个 CSS）。

### Install
解压后将 `tvdeck` 文件夹放入 `~/homebrew/themes/`，在 CSS Loader 中启用。升级后请在 QAM 的 CSS Loader 设置里点一次 Reload 刷新选项列表。

## English

### tvdeck 1.1.48

- Renamed the options `Main/QAM Dim` → `Main/QAM Background Dim` and `Main/QAM Blur` → `Main/QAM Background Blur` to make clear they control the main-window background layer. Existing values for these two options are not migrated automatically; if you had them set to `No`, set them to `No` again after upgrading.
- Rounded corners fix: segmented radio groups such as the Screenshot Manager media type selector now use pill corners for both the container and the option buttons, matching the focus ring and the other buttons.

### Assets
- `tvdeck-1.1.48.zip`: CSS Loader theme package (`theme.json` + `LICENSE` + 29 CSS files).

### Install
Extract `tvdeck` into `~/homebrew/themes/` and enable it in CSS Loader. After upgrading, click **Reload** in Decky's CSS Loader settings to refresh the option list.
