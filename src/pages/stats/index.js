import createComponent from "../../lib/component.js"
import { text } from "../../lib/render.js"

import { CATEGORIES, PLATFORM_LABEL } from "../../data/categories.js"
import { ENTRIES } from "../../data/entries.js"

const PALETTE = [
    "#0e7490",
    "#0891b2",
    "#38bdf8",
    "#7dd3fc",
    "#f59e0b",
    "#fbbf24",
    "#94a3b8",
    "#0f766e"
]

const PLATFORM_KEYS = ["windows", "macos", "linux", "pi"]

const TYPE_COLOR = {
    "open-source": "#0e7490",
    "free": "#f59e0b",
    "online": "#94a3b8"
}

function categoryStats() {
    return CATEGORIES.map(function (category, index) {
        return {
            name: category.name,
            value: ENTRIES.filter(function (entry) { return entry.category === category.id }).length,
            color: PALETTE[index % PALETTE.length]
        }
    })
}

function platformStats() {
    return PLATFORM_KEYS.map(function (platform) {
        let matched = ENTRIES.filter(function (entry) {
            return entry.platforms.indexOf(platform) > -1
        })

        return {
            label: PLATFORM_LABEL[platform],
            segments: ["open-source", "free", "online"].map(function (type) {
                return {
                    value: matched.filter(function (entry) { return entry.type === type }).length,
                    color: TYPE_COLOR[type]
                }
            })
        }
    })
}

function growthStats() {
    let currentYear = new Date().getFullYear()
    let years = ENTRIES.map(function (entry) { return entry.since || currentYear })
    let start = Math.min.apply(null, years)
    let points = []

    for (let year = start; year <= currentYear; year++) {
        points.push({
            label: String(year),
            value: ENTRIES.filter(function (entry) { return (entry.since || currentYear) <= year }).length
        })
    }

    return { points: points }
}

function tagStats() {
    let counter = {}

    ENTRIES.forEach(function (entry) {
        (entry.tags || []).forEach(function (tag) {
            counter[tag] = (counter[tag] || 0) + 1
        })
    })

    return Object.keys(counter)
        .sort(function (a, b) { return counter[b] - counter[a] })
        .slice(0, 12)
        .map(function (tag) { return { tag: tag, count: counter[tag] } })
}

export default createComponent({
    render(h) {
        let total = ENTRIES.length
        let openCount = ENTRIES.filter(function (entry) { return entry.type === "open-source" }).length
        let openRate = Math.round((openCount / total) * 100)
        let tagCount = tagStats().length

        let kpi = function (label, value, unit, accent) {
            return h("div", { attr: { class: "kpi-card" }, directive: [] }, [
                h("div", { attr: { class: "kpi-label" }, directive: [] }, [
                    h("span", {
                        attr: { class: accent ? "kpi-dot is-accent" : "kpi-dot" },
                        directive: []
                    }, []),
                    h("span", { attr: {}, directive: [] }, [text(label)])
                ]),
                h("div", { attr: { class: "kpi-value" }, directive: [] }, [
                    text(value),
                    unit ? h("small", { attr: {}, directive: [] }, [text(unit)]) : h("span", { attr: {}, directive: [] }, [])
                ])
            ])
        }

        let kpiGrid = h("div", { attr: { class: "kpi-grid" }, directive: [] }, [
            kpi("已收录资源", total, "项"),
            kpi("开源占比", openRate, "%", true),
            kpi("覆盖平台", PLATFORM_KEYS.length, "个", true),
            kpi("热门标签", tagCount, "个")
        ])

        // 分类分布
        let ringData = categoryStats()
        let legendItems = ringData.map(function (item) {
            return h("div", { attr: { class: "legend-item" }, directive: [] }, [
                h("span", {
                    attr: { class: "legend-color", style: "background:" + item.color },
                    directive: []
                }, []),
                h("span", { attr: {}, directive: [] }, [text(item.name)]),
                h("span", { attr: { class: "legend-value" }, directive: [] }, [text(item.value)])
            ])
        })

        let ringCard = h("div", { attr: { class: "chart-card" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("分类分布")]),
            h("p", { attr: {}, directive: [] }, [text("按八个一级分类统计收录数量")]),
            h("chart-ring", {
                attr: { data: ringData, unit: "项资源" },
                directive: []
            }, []),
            h("div", { attr: { class: "legend" }, directive: [] }, legendItems)
        ])

        // 平台支持
        let barCard = h("div", { attr: { class: "chart-card" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("平台支持")]),
            h("p", { attr: {}, directive: [] }, [text("同一平台下按开源 / 免费 / 在线拆分")]),
            h("chart-bar", {
                attr: { data: platformStats() },
                directive: []
            }, []),
            h("div", { attr: { class: "legend" }, directive: [] }, [
                h("div", { attr: { class: "legend-item" }, directive: [] }, [
                    h("span", { attr: { class: "legend-color", style: "background:" + TYPE_COLOR["open-source"] }, directive: [] }, []),
                    h("span", { attr: {}, directive: [] }, [text("开源")])
                ]),
                h("div", { attr: { class: "legend-item" }, directive: [] }, [
                    h("span", { attr: { class: "legend-color", style: "background:" + TYPE_COLOR["free"] }, directive: [] }, []),
                    h("span", { attr: {}, directive: [] }, [text("免费")])
                ]),
                h("div", { attr: { class: "legend-item" }, directive: [] }, [
                    h("span", { attr: { class: "legend-color", style: "background:" + TYPE_COLOR["online"] }, directive: [] }, []),
                    h("span", { attr: {}, directive: [] }, [text("在线")])
                ])
            ])
        ])

        // 收录增长
        let lineCard = h("div", { attr: { class: "chart-card chart-wide" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("收录增长")]),
            h("p", { attr: {}, directive: [] }, [text("按项目公开上线年份累计，可见每一年的资源厚度")]),
            h("chart-line", {
                attr: { data: growthStats() },
                directive: []
            }, [])
        ])

        // 热门标签
        let tagItems = tagStats().map(function (item) {
            return h("span", { attr: { class: "tag-cloud-item" }, directive: [] }, [
                text(item.tag),
                h("span", { attr: { class: "num" }, directive: [] }, [text(item.count)])
            ])
        })

        let tagCard = h("div", { attr: { class: "chart-card chart-wide" }, directive: [] }, [
            h("h3", { attr: {}, directive: [] }, [text("热门标签")]),
            h("p", { attr: {}, directive: [] }, [text("标签频次越高，说明这个方向收录得越扎实")]),
            h("div", { attr: { class: "tag-cloud" }, directive: [] }, tagItems)
        ])

        let statsGrid = h("div", { attr: { class: "container stats-grid" }, directive: [] }, [
            ringCard,
            barCard,
            lineCard,
            tagCard
        ])

        let head = h("section", { attr: { class: "page-head" }, directive: [] }, [
            h("div", { attr: { class: "container" }, directive: [] }, [
                h("h1", { attr: {}, directive: [] }, [text("统计")]),
                h("p", { attr: {}, directive: [] }, [
                    text("所有图表都由 vislite 2.0 的 Canvas 画笔直接绘制，数据与资源库同源。")
                ])
            ])
        ])

        return [head, h("div", { attr: { class: "container" }, directive: [] }, [kpiGrid]), statsGrid]
    }
})
