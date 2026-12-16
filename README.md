# Mindset · FrameCo 动态思维模式 — Remotion 复刻

用 [Remotion](https://www.remotion.dev/) 对一段 720×1280 竖屏动效短片（"our brains — operates in two distinct modes"，9.87 秒 / 60fps / 592 帧）的逐帧复刻。

> 本仓库为独立重写实现：所有动画元素均由 React 组件 + SVG + CSS 绘制，时间轴、字号、字距、位置与缓动曲线均通过对参考画面的逐帧测量标定。

## 快速开始

```bash
npm install        # 安装依赖（Remotion 4.0.550 / React 19 / TypeScript 5.6.3）
npm run dev        # 打开 Remotion Studio 实时预览（组合 id: Mindset）
npm run render     # 渲染成片到 out/mindset-frameco.mp4（720×1280, 60fps, 592 帧, 静音）
npm run still      # 渲染单帧预览 out/preview.png（默认第 180 帧）
npm run typecheck  # TypeScript 类型检查
```

渲染自定义帧区间或单帧：

```bash
npx remotion render Mindset out/clip.mp4 --frames=180-372
npx remotion still Mindset out/f300.png --frame=300
```

## 画面结构（时间轴，帧号 @60fps）

| 帧区间 | 内容 |
| --- | --- |
| 0 – 136 | Intro："our brains" 大字标题，单词中的 "a" 被一颗灰色小 3D 大脑占据；标题由灰 (#9e9e9e) 渐变为黑 (#0a0a0a)（f0→26）；漏斗三角 + 竖线；副标题逐词淡入 — operates (f43) / in (f59) / two (f70) / distinct (f83) / **modes**（粉色 #fc6977，f98，更大字号）；两条心电折线分别在 y=316 与 y=1060 横向穿行（Z1 自右向左穿过后减速停靠，Z2 减速停在 x=620 再加速离场） |
| 126 – 188 | 珊瑚红 3D 大脑从画面底部按指数曲线上升入画（带模糊/透明度过渡），随后下移 13px 微调 |
| 141 – 164 | 背景淡入：一条由两段大圆弧拼成的浅灰 (#e3e3e3) 宽条带 + 26×19 点阵（点阵自左向右渐显） |
| 136 – 160 | Intro 层整体淡出 |
| 188 – 212 | 第一次推近（easeOutQuart）：世界缩放/平移到 s=1.647, tx=-97.5, ty=-232.9 |
| 205 – 338 | 左上列表（Playfair Display Italic）：Fast (f205) / Automatic (f224) / Unconscious (f290)，每行 opacity + blur(10px→0) 入场；f338.5–344 整组淡出 |
| 339 – 372 | 第二次推近（easeOutQuint）：s=1.713, tx=-461.1, ty=-561.4；圆弧条带同步左移 25px，点阵平移 (-364,-90) 并切换为居中渐显分布 |
| 389 – 577 | 右下列表：Slow (f389) / Conscious (f429) / Effortfull (f481)；f577–591 渐隐到约 0.1 透明度 |
| 全片 | 右上角 @frameco 手柄固定在最上层；背景为固定的径向渐变 (#fbfbfb 中心 → #e5e5e5 四角) |

## 源码结构

```
src/
  index.ts        registerRoot 入口
  Root.tsx        <Composition id="Mindset" 720x1280 @60fps 592 帧>
  Mindset.tsx     图层编排：背景 → 弧线/点阵 → Intro → 大脑/列表 → 手柄
  Background.tsx  径向渐变底
  Backdrop.tsx    S 形双圆弧条带 + 点阵（含 zoom2 视差与两种渐显分布插值）
  IntroScene.tsx  标题字（逐字拟合）、灰色小脑、漏斗+竖线、副标题、心电折线
  ModeScene.tsx   3D 大脑入场/落定/两次推近，两列 Playfair 斜体列表
  Handle.tsx      @frameco 手柄
  FittedText.tsx  可平移/缩放的 SVG 文本封装（用于字形像素对齐）
  zigzag.ts       两条折线的关键帧位移函数
  constants.ts    全部尺寸、颜色、时间轴参数
  fonts.ts        本地 woff2 字体加载（FontFace API）
  lib.ts          缓动与插值小工具
public/
  brain.png       珊瑚红 3D 大脑（透明底 RGBA）
  fonts/          Inter Tight（拉丁子集可变字体）、Playfair Display Italic（拉丁子集可变字体）
```

## 说明与已知差异

- **大脑素材**：参考视频中的 3D 大脑渲染无法从成片中无损提取，本项目使用独立生成的透明底珊瑚红 3D 大脑素材（`public/brain.png`，调色到与参考相同的均值 ≈ RGB(220,102,90)），位置、尺寸、入场曲线、两次推近变换与参考逐帧对齐；大脑褶皱细节与原片存在固有差异。
- **音频**：复刻成片为**静音**（原片人声/配乐未复用）。
- **字体**：使用 Google Fonts 的开源字体 Inter Tight（ExtraBold/Bold）与 Playfair Display Italic（Medium），均已下载为本地 woff2 并随仓库打包（SIL Open Font License），渲染时无需联网。由于参考片原字体未公开，个别字形做了逐字横向/纵向微调以对齐像素位置。
- **文字**：保留参考原拼写 "Effortfull"（双 l）。
- **调试工具**：`out/` 为渲染产物目录（已 gitignore）。

## 许可

代码仅用于学习与作品复刻展示；字体遵循各自 SIL OFL 许可；素材 `public/brain.png` 为本项目自生成。