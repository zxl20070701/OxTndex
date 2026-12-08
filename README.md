# [OxTndex](https://github.com/zxl20070701/OxTndex)

不错的开源项目、工具、网站或资源等共享平台。

<p>
    <a href="https://github.com/zxl20070701/OxTndex" target='_blank'>
        <img alt="GitHub repo stars" src="https://img.shields.io/github/stars/zxl20070701/OxTndex">
    </a>
    <a href="https://github.com/zxl20070701/OxTndex/issues">
        <img src="https://img.shields.io/github/issues/zxl20070701/OxTndex" alt="issues">
    </a>
    <a href="https://gitee.com/zxl20070701/OxTndex" target='_blank'>
        <img alt="Gitee repo stars" src="https://gitee.com/zxl20070701/OxTndex/badge/star.svg">
    </a>
</p>

**在线站点：** <https://zxl20070701.github.io/OxTndex/>

## 这是什么

OxTndex 是一个静态站点，把值得反复打开的开源项目、免费软件、在线工具与学习资料收在一处。只收真正免费可用的东西：开源项目要能自建，免费闭源要没有强制付费墙。

收录方向延续作者自己的使用偏好——数学、物理、生物与神经科学、历史地理、全栈开发，以及树莓派和家庭自托管这一整套动手实践。

## 收录分类

| 分类 | 说明 |
| --- | --- |
| AI 与神经网络 | 本地大模型、生成式 AI、推理与模型可视化 |
| 在线工具 | 浏览器即用的绘图、公式、转换与调试工具 |
| 学习资源 | 数学、物理、生物与神经科学、历史地理 |
| 数据与素材 | 开放数据集、地图数据、模型仓库 |
| 硬件与创客 | 树莓派、嵌入式、CAD 与 3D 打印 |
| 自托管 | 在家用服务器上跑自己的云服务 |
| 快速查询 | 协议、规范与开发速查入口 |
| 免费软件 | 跨 Windows / macOS / Linux 的桌面工具 |

## 站点能力

- **首页**：分类导航 + 主编推荐，八宫格直达各分类
- **资源库**：按分类、平台（Windows / macOS / Linux / 树莓派）、类型（开源 / 免费 / 在线）组合筛选，支持关键词搜索与排序
- **统计**：分类分布环形图、平台支持堆叠条、收录增长折线、热门标签，全部由 `vislite` 的 Canvas 画笔直接绘制

## 技术栈

- **框架**：Zipaper（`createApp` + hash 路由 + `render(h)` 组件）
- **构建**：Webpack 5，产物直接输出到 `docs/`
- **图表**：`vislite`（`Canvas` 画笔 + `fillArc` / `fillRect` / `fillText`），未引入任何第三方图表库
- **托管**：GitHub Pages（`docs/` 目录），附 `.nojekyll` 与 `404.html`

## 目录结构

```
config/          Webpack 配置（output → ../docs，publicPath "./"）
public/          index.html 模板
scripts/         post-build（写 .nojekyll、404.html）、本地预览服务
src/
  App/           根组件（Header + router + Footer）
  components/    site-header、site-footer、chart-ring、chart-bar、chart-line
  data/          categories.js、entries.js —— 全部资源数据
  lib/           组件工厂与卡片渲染函数
  pages/         home、library、stats、about
  router.config.js
  main.js
docs/            打包产物（提交进仓库，供 GitHub Pages 发布）
```

## 本地开发

```bash
npm install
npm run dev                   # 开发服务器 http://localhost:20000
npm run build                 # 生产构建，产物进 docs/
node scripts/serve.js 21000   # 直接预览 docs 产物
```

## 新增一条资源

编辑 `src/data/entries.js`，追加一个对象即可，统计页的分类分布、平台矩阵和增长曲线会自动更新：

```js
{
    id: "example",
    name: "示例项目",
    category: "ai",                             // 见 src/data/categories.js
    type: "open-source",                        // open-source | free | online
    platforms: ["windows", "macos", "linux"],   // 可加 pi / web
    license: "MIT",
    url: "https://example.com",
    note: "一句话说清它解决什么问题",
    tags: ["标签一", "标签二"],
    since: 2024                                 // 项目公开上线年份
}
```

## 部署

`docs/` 就是完整站点。GitHub 仓库设置里把 Pages 的来源指向 `main` 分支的 `/docs` 目录即可，无需额外构建步骤。

> 项目页地址是 `https://<user>.github.io/OxTndex/`，站内全部资源使用相对路径，刷新与直链由 `404.html` 回到 hash 首页。

## 版权

MIT License

Copyright (c) [zxl20070701](https://zxl20070701.github.io/notebook/home.html) 走一步，再走一步
