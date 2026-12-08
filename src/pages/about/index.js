import createComponent from "../../lib/component.js"
import { text } from "../../lib/render.js"

import { ENTRIES } from "../../data/entries.js"

export default createComponent({
    render(h) {
        let currentYear = new Date().getFullYear()
        let openCount = ENTRIES.filter(function (entry) { return entry.type === "open-source" }).length

        let proseCard = h("div", { attr: { class: "prose-card" }, directive: [] }, [
            h("h2", { attr: {}, directive: [] }, [text("这是什么")]),
            h("p", { attr: {}, directive: [] }, [
                text("OxTndex 是一份长期维护的资源清单站点：把值得反复打开的开源项目、免费软件、在线工具与学习资料收在一处，并且只收真正免费可用的东西。")
            ]),
            h("p", { attr: {}, directive: [] }, [
                text("收录范围延续了作者自己的偏好——数学、物理、生物与神经科学、历史地理、全栈开发，以及树莓派和家庭自托管这一整套动手实践。")
            ]),

            h("h2", { attr: {}, directive: [] }, [text("收录标准")]),
            h("ul", { attr: {}, directive: [] }, [
                h("li", { attr: {}, directive: [] }, [text("必须免费可用：开源项目要能自建，免费闭源要没有强制付费墙。")]),
                h("li", { attr: {}, directive: [] }, [text("跨平台优先：同时支持 Windows、macOS、Linux 的条目优先收录。")]),
                h("li", { attr: {}, directive: [] }, [text("长期可用：只收仍在维护、社区活跃的项目，避免收录即失效。")]),
                h("li", { attr: {}, directive: [] }, [text("一句话能说清用途：说不清为什么要打开它的，就不收。")])
            ]),

            h("h2", { attr: {}, directive: [] }, [text("技术栈")]),
            h("p", { attr: {}, directive: [] }, [
                text("站点用 Zipaper + Webpack 5 搭建，打包产物直接发布到 docs 目录并托管在 GitHub Pages；所有图表都由 "),
                h("code", { attr: {}, directive: [] }, [text("vislite")]),
                text(" 的 Canvas 画笔绘制，没有引入任何第三方图表库。")
            ]),

            h("h2", { attr: {}, directive: [] }, [text("怎么贡献")]),
            h("p", { attr: {}, directive: [] }, [
                text("条目数据集中在 src/data/entries.js，一个对象就是一条资源；新增条目后统计页的分类分布、平台矩阵与增长曲线会自动更新。有问题或推荐直接开 Issue。")
            ])
        ])

        let infoCard = h("div", { attr: { class: "mini-card" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("站点信息")]),
            h("ul", { attr: { class: "mini-list" }, directive: [] }, [
                h("li", { attr: {}, directive: [] }, [
                    h("span", { attr: {}, directive: [] }, [text("收录条目")]),
                    h("span", { attr: {}, directive: [] }, [text(ENTRIES.length + " 项")])
                ]),
                h("li", { attr: {}, directive: [] }, [
                    h("span", { attr: {}, directive: [] }, [text("开源条目")]),
                    h("span", { attr: {}, directive: [] }, [text(openCount + " 项")])
                ]),
                h("li", { attr: {}, directive: [] }, [
                    h("span", { attr: {}, directive: [] }, [text("图表引擎")]),
                    h("span", { attr: {}, directive: [] }, [text("vislite 2.0")])
                ]),
                h("li", { attr: {}, directive: [] }, [
                    h("span", { attr: {}, directive: [] }, [text("前端框架")]),
                    h("span", { attr: {}, directive: [] }, [text("Zipaper")])
                ]),
                h("li", { attr: {}, directive: [] }, [
                    h("span", { attr: {}, directive: [] }, [text("托管")]),
                    h("span", { attr: {}, directive: [] }, [text("GitHub Pages")])
                ])
            ])
        ])

        let licenseCard = h("div", { attr: { class: "mini-card" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("许可证说明")]),
            h("p", { attr: { class: "footer-desc" }, directive: [] }, [
                text("条目里的许可证指项目自身的授权方式，与本站无关。本站内容以 MIT License 发布，转载注明出处即可。")
            ])
        ])

        let contribCard = h("div", { attr: { class: "mini-card" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("推荐一个新条目")]),
            h("a", {
                attr: {
                    class: "btn btn-primary",
                    href: "https://github.com/zxl20070701/OxTndex/issues",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    style: "height:38px;font-size:13px;margin-top:6px"
                },
                directive: []
            }, [text("去 GitHub 提 Issue")])
        ])

        let aboutGrid = h("div", { attr: { class: "container about-grid" }, directive: [] }, [
            proseCard,
            h("div", { attr: { class: "about-side" }, directive: [] }, [
                infoCard,
                licenseCard,
                contribCard
            ])
        ])

        let head = h("section", { attr: { class: "page-head" }, directive: [] }, [
            h("div", { attr: { class: "container" }, directive: [] }, [
                h("h1", { attr: {}, directive: [] }, [text("关于 OxTndex")]),
                h("p", { attr: {}, directive: [] }, [
                    text("一份从 " + currentYear + " 年持续更新的免费资源清单，欢迎一起往里添东西。")
                ])
            ])
        ])

        return [head, aboutGrid]
    }
})
