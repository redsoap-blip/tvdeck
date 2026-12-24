## 中文说明

- 封面卡片去掉四边亮光：移除顶棱高光与 1px 描边，并关闭 Steam 原生聚焦的 2px 白框（由 `home.css` 统一处理，无论是否开启 Home Card Lift 均生效，`home-card-lift.css` 不再重复声明描边）。
- 保留卡片圆角裁剪、放大/视差动效、聚焦提亮与外阴影。

## English

- Removed the bright outline around Home and Library cover cards: no top-edge highlight or 1px contour, and Steam's native 2px focus outline is suppressed via `home.css` whether or not Home Card Lift is enabled (no duplicated border rules in `home-card-lift.css`).
- Rounded clipping, scale/parallax motion, focus brightness and outer drop shadows are unchanged.
