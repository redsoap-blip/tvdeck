## 中文说明

- **新增独立滑杆 `Focus Sweep`（聚焦扫光）**，默认 `Native`，与 `Focus Effect`（缩放/视差/位移）完全解耦：
  - `Native`：不注入任何卡片 `::after` 规则，完整使用 Steam 原生斜向亮带扫光。
  - `Soft`：tvdeck 顶部柔光缓慢漂移；相比旧版柔光把峰值透明度从 0.4 提到 0.55、混合模式改为 `overlay`，在明亮封面上也能看清。
  - `Off`：关闭封面扫光（含原生扫光），不影响缩放、视差和阴影。
- 打包文件数由 23 个增至 25 个（新增 `css/options/focus-sweep-soft.css` 与 `css/options/focus-sweep-off.css`）。

## English

- **Added a standalone `Focus Sweep` slider** (default `Native`), decoupled from `Focus Effect` (scaling/parallax/motion):
  - `Native`: injects no `::after` rules on cards, using Steam's native diagonal sheen sweep.
  - `Soft`: tvdeck's top radial glow with a slow drift, brightened from 0.4 to 0.55 peak alpha and switched from `soft-light` to `overlay` blending so it stays visible on bright covers.
  - `Off`: turns off the cover focus sweep (including Steam's native one) without affecting scale, parallax or shadows.
- Archive file count increases from 23 to 25 (new `css/options/focus-sweep-soft.css` and `css/options/focus-sweep-off.css`).
