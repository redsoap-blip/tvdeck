## 中文说明

- `Home Card Lift` 开关恢复原语义：去四边亮光与 Steam 原生 2px 聚焦白框的 `border: 0` / `outline: none` 从常驻 `home.css` 移回 `home-card-lift.css`。
- 开启 `Home Card Lift`：四边干净无光，叠加玻璃底、休止/聚焦外阴影与聚焦提亮；关闭后：恢复 Steam 原生描边与聚焦白框，仅保留圆角裁剪与焦点缩放/视差。
- 去光与去描边声明只保留在 `home-card-lift.css` 一处，不与常驻样式重复。

## English

- Restored the original `Home Card Lift` toggle semantics: `border: 0` and `outline: none` (removing the four-side bright outline and suppressing Steam's native 2px focus outline) moved from the always-injected `home.css` back into `home-card-lift.css`.
- With `Home Card Lift` on: clean borderless cards with glass base, resting/focus shadows and focus brightness. With it off: Steam's native border and focus outline return, while rounded clipping and focus scale/parallax remain.
- Border/outline removal lives only in `home-card-lift.css` with no duplicate declarations.
