## 中文说明

- **还原 Steam 原生聚焦扫光**：移除卡片 `::after` 上的替代柔光覆盖（原 `tvdeck-glare` 径向柔光在亮封面上几乎不可见），恢复 Steam 原生 `-45deg` 斜向亮带一次性扫过动画（`.gpfocus::after`）。
- 清理不再使用的 `--tvdeck-gloss` 变量、`tvdeck-glare` 关键帧及 `Focus Effect` 各档里的 `gloss` 补丁项；`LowPerfMode` 下也不再单独关闭 `::after` 扫光动画。
- `Focus Effect` 现在只控制缩放、视差与焦点位移；原生扫光在所有档位（含 `Off`）下均由 Steam 原生规则触发。缩放、视差、阴影、圆角与 `Home Card Lift` 逻辑不变。

## English

- **Restored Steam's native focus sheen sweep**: removed the custom `::after` gloss override (the former `tvdeck-glare` radial glow was barely visible on bright covers) so Steam's native `-45deg` diagonal band sweep runs once on focus (`.gpfocus::after`).
- Removed the unused `--tvdeck-gloss` variable, `tvdeck-glare` keyframes and `gloss` patch entries in `Focus Effect`, and stopped disabling `::after` animations under `LowPerfMode`.
- `Focus Effect` now controls only scaling, parallax and focus gap; the native sweep is handled by Steam's own rules in every mode (including `Off`). Scaling, parallax, shadows, corner radius and `Home Card Lift` behavior are unchanged.
