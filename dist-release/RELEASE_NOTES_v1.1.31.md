## 中文说明

- **`Focus Sweep`（聚焦扫光）改为独立开关（Yes / No），默认 `Yes`**：
  - `Yes`：不注入任何卡片 `::after` 规则，使用 Steam 原生斜向亮带扫光。
  - `No`：注入 `focus-sweep-off.css` 关闭封面扫光，不影响缩放、视差和阴影。
- 移除 `Soft` 柔光档及 `css/options/focus-sweep-soft.css`；打包文件数为 24 个（`theme.json` + `LICENSE` + 22 个 CSS）。
- 本地升级到本版时，若旧配置中存有 `Focus Sweep` 的滑杆旧值（`Native` / `Soft` / `Off`），请手动在 CSS Loader 中重新拨动一次该开关（或写为 `Yes`/`No`）以匹配开关类型。

## English

- **`Focus Sweep` is now a standalone toggle (Yes / No), default `Yes`**:
  - `Yes`: injects no card `::after` rules, using Steam's native diagonal sheen sweep.
  - `No`: injects `focus-sweep-off.css` to disable the cover focus sweep without affecting scale, parallax or shadows.
- Removed the `Soft` glow mode and `css/options/focus-sweep-soft.css`. Archive now contains 24 files (`theme.json` + `LICENSE` + 22 CSS).
- If upgrading over a config that stored the old slider values (`Native` / `Soft` / `Off`), toggle `Focus Sweep` once in CSS Loader so the saved value is rewritten as `Yes`/`No`.
