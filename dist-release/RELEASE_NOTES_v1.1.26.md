# tvdeck 1.1.26

## 中文说明

### 移除

- **`Tabular Numbers` 选项**：删除该开关与 `css/options/tabular-nums.css`。该选项只给顶栏时钟、电量百分比、滑杆数值等启用等宽数字防跳动，视觉差异极小，不再保留。

### 变更文件

- 删除 `css/options/tabular-nums.css`
- `theme.json`（版本号升至 1.1.26，移除 `Tabular Numbers`）
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.26.md`

### 安装包

- `tvdeck-1.1.26.zip` — 按 `PACKAGING.md` 构建的安装专用包：单一顶层 `tvdeck/` 文件夹，共 23 个文件（`theme.json` + `LICENSE` + 21 个 CSS），不含 README、截图或字体资源。

## English

### Removed

- **`Tabular Numbers` option**: the toggle and `css/options/tabular-nums.css` were removed. It only applied `tabular-nums` to the clock, battery percentage and slider values to stop digit shifting, with a barely visible effect, so it is no longer kept.

### Files changed

- removed `css/options/tabular-nums.css`
- `theme.json` (version bump to 1.1.26, `Tabular Numbers` removed)
- `README.md` / `README.en.md`
- `dist-release/README.md`
- `dist-release/PACKAGING.md`
- `dist-release/RELEASE_NOTES_v1.1.26.md`

### Package

- `tvdeck-1.1.26.zip` — install-only package per `PACKAGING.md`: single top-level `tvdeck/` folder, 23 files (`theme.json` + `LICENSE` + 21 CSS), no README, no screenshots, no font assets.
