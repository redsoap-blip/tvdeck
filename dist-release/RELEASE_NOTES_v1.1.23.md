# tvdeck 1.1.23

## 中文说明

### 移除

- **`Context Menu Style` 去掉 `Highlight` 档**：它与 `tvdeck` 档仅差极小的背景透明度与顶部内高光，肉眼几乎看不出区别；现在只保留 `Native`（Steam 原生不透明灰底）与 `tvdeck`（默认磨砂玻璃），删除 `css/options/context-menu-highlight.css`。
- **`Main/QAM Panel Style` 去掉 `Gradient` 与 `Edgelit` 档**：现在只保留 `tvdeck`（默认）、`Frosted`、`Slate`，删除 `css/options/panel-dark-gradient.css` 与 `css/options/panel-edge-lit.css`。

### 变更文件

- 删除 `css/options/context-menu-highlight.css`
- 删除 `css/options/panel-dark-gradient.css`
- 删除 `css/options/panel-edge-lit.css`
- `theme.json`（版本号升至 1.1.23，移除上述 3 个档位）
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.23.md`

### 安装包

- `tvdeck-1.1.23.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 26 个文件（`theme.json` + `LICENSE` + 24 个 CSS），不含 README、截图或字体资源。

## English

### Removed

- **`Highlight` option removed from `Context Menu Style`**: it differed from `tvdeck` only by a tiny background-alpha and top-edge highlight change, visually indistinguishable. The slider now offers `Native` (Steam's opaque grey) and `tvdeck` (default frosted glass); `css/options/context-menu-highlight.css` was removed.
- **`Gradient` and `Edgelit` options removed from `Main/QAM Panel Style`**: the slider now offers `tvdeck` (default), `Frosted` and `Slate`; `css/options/panel-dark-gradient.css` and `css/options/panel-edge-lit.css` were removed.

### Files changed

- removed `css/options/context-menu-highlight.css`
- removed `css/options/panel-dark-gradient.css`
- removed `css/options/panel-edge-lit.css`
- `theme.json` (version bump to 1.1.23, 3 options removed)
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.23.md`

### Package

- `tvdeck-1.1.23.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 26 files (`theme.json` + `LICENSE` + 24 CSS), no README, no screenshots, no font assets.
