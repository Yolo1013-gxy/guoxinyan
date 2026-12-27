# 郭欣妍 · 个人作品集

使用 React 和 Vite 构建的单页作品集。包含全屏视频首页、个人经历、六组精选项目、能力展示和联系页。

## 本地预览

在项目目录运行

```sh
pnpm install
pnpm dev
```

打开终端中显示的本地地址。生产构建与预览可使用

```sh
pnpm build
pnpm preview
```

## 修改内容

- `src/App.jsx` 中的 `projects` 和 `strengths` 分别管理项目与能力卡片。
- 作品图片和首页视频位于 `public/assets/`。
- `src/styles.css` 管理颜色、版式和响应式样式。顶部变量可调整主色与版心宽度。
- 个人介绍及联系方式位于 `src/App.jsx` 的个人经历与联系模块。

首页使用本地循环视频，支持暂停。项目图片可点击打开详情并切换系列图片。

设计学院视觉识别系统收录了原始手册的全部 54 页。项目支持按基础与应用章节查阅、缩略图选页、翻页、放大，以及打开原始 PDF。可通过 `#identity/页码` 直接访问指定页面。

## 交互设计

首页使用遮罩与文字压缩位移完成开场。滚动时英文标题先揭示，卡片分批归位，项目图片带有遮罩揭示和桌面端轻微视差。项目卡片支持轻微倾斜和聚光，页面包含阅读进度。系统开启减少动态效果时会关闭相应动画。

交互灵感参考 [MotionSites 的作品集分类](https://motionsites.ai/templates/portfolio)、[21st.dev Spotlight Card](https://21st.dev/@infiniterraetincelle/components/spotlight-card) 与 [BeUI Tilt Card](https://21st.dev/@starc007/components/be-ui-tilt-card)。效果使用 React、CSS 和 GSAP 实现。

## 性能与资源

- 首屏优先加载约 132 KB 的 JPEG 封面，原 PNG 约 1.82 MB。约 2.05 MB 的视频在首屏停留约 1.8 秒后才加载，离开首屏或切换到后台时暂停。减少动态效果或节省流量模式默认使用静态封面。
- 项目列表使用约 28–276 KB 的预览图并按需加载。点击项目后仍可查看原图。未使用的原始素材保存在 `asset-archive/`，不会进入网站构建目录。
- 项目使用 GSAP 3.13.0 和 ScrollTrigger，源码保存在 `src/vendor/gsap/`，保留原版权与许可声明。许可见 [GSAP 标准许可](https://gsap.com/standard-license)。动画模块独立加载，滚动效果由 ScrollTrigger 管理。鼠标更新通过动画帧合并。
- 当前页面没有 WebGL 背景。动态背景使用视频与静态纹理。
- 视觉识别手册及其样式在打开时加载。约 65 MB 的原始 PDF 仅在点击原始 PDF 链接时请求，在线阅读使用单页图片。

动画参数位于 `src/scrollMotion.js`，首屏动画与遮罩样式位于 `src/styles.css`。构建体积可用 `pnpm build` 查看。实际帧率仍取决于设备与浏览器。
