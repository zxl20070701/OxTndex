import createComponent from "../../lib/component.js"
import { renderCategoryCard, renderEntryCard, text } from "../../lib/render.js"

import { CATEGORIES } from "../../data/categories.js"
import { ENTRIES, FEATURED_IDS } from "../../data/entries.js"

function countByCategory(categoryId) {
    return ENTRIES.filter(function (entry) {
        return entry.category === categoryId
    }).length
}

function featuredEntries() {
    return FEATURED_IDS.map(function (id) {
        return ENTRIES.filter(function (entry) { return entry.id === id })[0]
    }).filter(Boolean)
}

export default createComponent({
    render(h) {
        let total = ENTRIES.length
        let openCount = ENTRIES.filter(function (entry) { return entry.type === "open-source" }).length
        let openRate = Math.round((openCount / total) * 100)

        let statBlock = function (value, label) {
            return h("div", { attr: { class: "hero-stat" }, directive: [] }, [
                h("strong", { attr: {}, directive: [] }, [text(value)]),
                h("span", { attr: {}, directive: [] }, [text(label)])
            ])
        }

        let hero = h("section", { attr: { class: "hero" }, directive: [] }, [
            h("div", { attr: { class: "container hero-inner" }, directive: [] }, [
                h("div", { attr: { class: "hero-copy" }, directive: [] }, [
                    h("p", { attr: { class: "hero-eyebrow" }, directive: [] }, [
                        text("开源 · 免费 · 跨平台")
                    ]),
                    h("h1", { attr: { class: "hero-title" }, directive: [] }, [text("OxTndex")]),
                    h("p", { attr: { class: "hero-sub" }, directive: [] }, [
                        text("不错的开源项目、工具、网站或资源，一处收齐。")
                    ]),
                    h("div", { attr: { class: "hero-actions" }, directive: [] }, [
                        h("a", {
                            attr: { class: "btn btn-primary", href: "#/library" },
                            directive: [{
                                key: "z-on:click",
                                value: function (event) {
                                    event.preventDefault()
                                    this.$goto("/library")
                                }
                            }]
                        }, [text("浏览资源库")]),
                        h("a", {
                            attr: {
                                class: "btn btn-ghost",
                                href: "https://github.com/zxl20070701/OxTndex/issues",
                                target: "_blank",
                                rel: "noopener noreferrer"
                            },
                            directive: []
                        }, [text("提交资源")])
                    ])
                ]),

                h("div", { attr: { class: "hero-stats" }, directive: [] }, [
                    statBlock(total, "已收录"),
                    statBlock(CATEGORIES.length, "分类"),
                    statBlock(openRate + "%", "开源占比")
                ])
            ])
        ])

        let categoryCards = CATEGORIES.map(function (category) {
            return renderCategoryCard(h, category, countByCategory(category.id))
        })

        let categorySection = h("section", { attr: { class: "section" }, directive: [] }, [
            h("div", { attr: { class: "container" }, directive: [] }, [
                h("div", { attr: { class: "section-head" }, directive: [] }, [
                    h("h2", { attr: {}, directive: [] }, [text("按分类浏览")]),
                    h("a", {
                        attr: { class: "section-link", href: "#/library" },
                        directive: [{
                            key: "z-on:click",
                            value: function (event) {
                                event.preventDefault()
                                sessionStorage.removeItem("oxtndex:category")
                                this.$goto("/library")
                            }
                        }]
                    }, [text("查看全部 " + total + " 项")])
                ]),

                h("div", { attr: { class: "category-grid" }, directive: [] }, categoryCards)
            ])
        ])

        let featuredCards = featuredEntries().map(function (entry) {
            return renderEntryCard(h, entry)
        })

        let featuredSection = h("section", { attr: { class: "section" }, directive: [] }, [
            h("div", { attr: { class: "container" }, directive: [] }, [
                h("div", { attr: { class: "section-head" }, directive: [] }, [
                    h("h2", { attr: {}, directive: [] }, [text("值得先看的几项")]),
                    h("span", { attr: { class: "section-note" }, directive: [] }, [
                        text("按上手难度与实用性挑选")
                    ])
                ]),
                h("div", { attr: { class: "entry-grid" }, directive: [] }, featuredCards)
            ])
        ])

        return [hero, categorySection, featuredSection]
    }
})
