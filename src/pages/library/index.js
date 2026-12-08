import createComponent from "../../lib/component.js"
import { renderEntryCard, text } from "../../lib/render.js"
import { getKeyword, setKeyword, onKeywordChange } from "../../lib/search.js"

import { CATEGORIES, CATEGORY_MAP, TYPE_LABEL, PLATFORM_LABEL } from "../../data/categories.js"
import { ENTRIES } from "../../data/entries.js"

const ENTRY_MAP = ENTRIES.reduce(function (result, entry) {
    result[entry.id] = entry
    return result
}, {})

const PLATFORM_FILTERS = ["windows", "macos", "linux", "pi"]
const TYPE_FILTERS = ["open-source", "free", "online"]

const SORT_OPTIONS = [
    { value: "default", label: "推荐顺序" },
    { value: "name", label: "按名称" },
    { value: "year", label: "按收录年份" }
]

function computeOrder(sortKey) {
    let list = ENTRIES.slice()

    if (sortKey === "name") {
        list.sort(function (a, b) { return a.name.localeCompare(b.name, "zh") })
    } else if (sortKey === "year") {
        list.sort(function (a, b) { return (b.since || 0) - (a.since || 0) })
    }

    return list.reduce(function (result, entry, index) {
        result[entry.id] = index
        return result
    }, {})
}

function countByType(type) {
    return ENTRIES.filter(function (entry) { return entry.type === type }).length
}

export default createComponent({
    data() {
        return {
            filters: {
                category: "all",
                types: [],
                platforms: [],
                keyword: getKeyword()
            },
            order: computeOrder("default")
        }
    },

    created() {
        // 首页分类卡片带过来的分类：只在这次进入时生效，用完即清，
        // 否则以后每次进资源库都会被上一次的分类偷偷过滤
        let category = sessionStorage.getItem("oxtndex:category")
        if (category) {
            sessionStorage.removeItem("oxtndex:category")
            if (CATEGORY_MAP[category]) this.filters.category = category
        }

        // 搜索词来自全局搜索状态（头部搜索框与这里共用）
        this.filters.keyword = getKeyword()
        if (this._ref.searchInput) this._ref.searchInput.value = this.filters.keyword

        let self = this

        // 头部搜索框输入/回车时，这里实时跟随
        this.__offSearch = onKeywordChange(function (word) {
            self.filters.keyword = word
            if (self._ref.searchInput && self._ref.searchInput.value !== word) {
                self._ref.searchInput.value = word
            }
            self.applyView()
        }, "library")

        this.applyView()
    },

    beforeDestroy() {
        if (this.__offSearch) this.__offSearch()
    },

    methods: {
        matchEntry(id) {
            let entry = ENTRY_MAP[id]
            if (!entry) return false

            let filters = this.filters

            if (filters.category !== "all" && entry.category !== filters.category) return false

            if (filters.types.length && filters.types.indexOf(entry.type) === -1) return false

            if (filters.platforms.length) {
                let hit = filters.platforms.some(function (platform) {
                    return entry.platforms.indexOf(platform) > -1
                })
                if (!hit) return false
            }

            let keyword = (filters.keyword || "").trim().toLowerCase()
            if (keyword) {
                let category = CATEGORY_MAP[entry.category] || { name: "" }
                let haystack = [
                    entry.name,
                    entry.note,
                    entry.license,
                    entry.tags.join(" "),
                    category.name
                ].join(" ").toLowerCase()

                if (haystack.indexOf(keyword) === -1) return false
            }

            return true
        },

        resultCount() {
            let self = this
            return ENTRIES.filter(function (entry) {
                return self.matchEntry(entry.id)
            }).length
        },

        /**
         * 把当前筛选状态同步到 DOM
         * 不用 z-show / z-text：eval-express 只支持取值与运算，不支持函数调用
         */
        applyView() {
            let self = this

            if (this._ref.grid) {
                Array.prototype.forEach.call(this._ref.grid.children, function (card) {
                    let id = card.getAttribute("data-id")
                    card.style.display = self.matchEntry(id) ? "" : "none"
                    card.style.order = String(self.order[id] === undefined ? 0 : self.order[id])
                })
            }

            if (this._ref.empty) {
                this._ref.empty.style.display = this.resultCount() ? "none" : ""
            }

            if (this._ref.countEl) {
                this._ref.countEl.textContent = String(this.resultCount())
            }

            if (this._ref.panel) {
                Array.prototype.forEach.call(
                    this._ref.panel.querySelectorAll("[data-filter]"),
                    function (item) {
                        let parts = item.getAttribute("data-filter").split(":")
                        let kind = parts[0]
                        let value = parts[1]
                        let checked = false

                        if (kind === "category") checked = self.filters.category === value
                        else if (kind === "type") checked = self.filters.types.indexOf(value) > -1
                        else if (kind === "platform") checked = self.filters.platforms.indexOf(value) > -1

                        item.classList.toggle("is-checked", checked)
                    }
                )
            }
        },

        pickCategory(id) {
            this.filters.category = id
            this.applyView()
        },

        toggleType(type) {
            let types = this.filters.types.slice()
            let index = types.indexOf(type)
            if (index > -1) types.splice(index, 1)
            else types.push(type)
            this.filters.types = types
            this.applyView()
        },

        togglePlatform(platform) {
            let platforms = this.filters.platforms.slice()
            let index = platforms.indexOf(platform)
            if (index > -1) platforms.splice(index, 1)
            else platforms.push(platform)
            this.filters.platforms = platforms
            this.applyView()
        },

        onKeyword(event) {
            let word = event.target.value
            this.filters.keyword = word
            this.applyView()

            // 同步给头部搜索框
            setKeyword(word, "library")
        },

        onSort(event) {
            this.order = computeOrder(event.target.value)
            this.applyView()
        },

        reset() {
            this.filters.category = "all"
            this.filters.types = []
            this.filters.platforms = []
            this.filters.keyword = ""
            this.order = computeOrder("default")

            if (this._ref.searchInput) this._ref.searchInput.value = ""
            if (this._ref.sortSelect) this._ref.sortSelect.value = "default"

            // 同时清掉头部搜索框，两边保持一致
            setKeyword("", "library")

            this.applyView()
        }
    },

    render(h) {
        let filterRow = function (kind, value, label, count) {
            return h("div", {
                attr: {
                    class: "filter-item",
                    "data-filter": kind + ":" + value,
                    "data-value": value
                },
                directive: [{
                    key: "z-on:click",
                    value: function () {
                        if (kind === "category") this.pickCategory(value)
                        else if (kind === "type") this.toggleType(value)
                        else this.togglePlatform(value)
                    }
                }]
            }, [
                h("span", { attr: { class: "filter-check" }, directive: [] }, []),
                h("span", { attr: {}, directive: [] }, [text(label)]),
                count === null
                    ? h("span", { attr: {}, directive: [] }, [])
                    : h("span", { attr: { class: "count" }, directive: [] }, [text(count)])
            ])
        }

        let categoryRows = [filterRow("category", "all", "全部", ENTRIES.length)]
        CATEGORIES.forEach(function (category) {
            let count = ENTRIES.filter(function (entry) { return entry.category === category.id }).length
            categoryRows.push(filterRow("category", category.id, category.name, count))
        })

        let platformRows = PLATFORM_FILTERS.map(function (platform) {
            let count = ENTRIES.filter(function (entry) {
                return entry.platforms.indexOf(platform) > -1
            }).length
            return filterRow("platform", platform, PLATFORM_LABEL[platform], count)
        })

        let typeRows = TYPE_FILTERS.map(function (type) {
            return filterRow("type", type, TYPE_LABEL[type], countByType(type))
        })

        let panel = h("aside", {
            attr: { class: "filter-panel", ref: "panel" },
            directive: []
        }, [
            h("div", { attr: { class: "filter-title" }, directive: [] }, [
                text("筛选"),
                h("a", {
                    attr: { class: "section-link", href: "javascript:;", style: "margin-left:auto;font-size:12px" },
                    directive: [{
                        key: "z-on:click",
                        value: function (event) {
                            event.preventDefault()
                            this.reset()
                        }
                    }]
                }, [text("重置")])
            ]),
            h("div", { attr: { class: "filter-group" }, directive: [] }, [
                h("div", { attr: { class: "filter-label" }, directive: [] }, [text("分类")]),
                ...categoryRows
            ]),
            h("div", { attr: { class: "filter-group" }, directive: [] }, [
                h("div", { attr: { class: "filter-label" }, directive: [] }, [text("平台")]),
                ...platformRows
            ]),
            h("div", { attr: { class: "filter-group" }, directive: [] }, [
                h("div", { attr: { class: "filter-label" }, directive: [] }, [text("类型")]),
                ...typeRows
            ])
        ])

        let sortOptions = SORT_OPTIONS.map(function (item) {
            return h("option", { attr: { value: item.value }, directive: [] }, [text(item.label)])
        })

        let toolbar = h("div", { attr: { class: "library-toolbar" }, directive: [] }, [
            h("span", { attr: { class: "toolbar-count" }, directive: [] }, [
                text("共 "),
                h("b", { attr: { ref: "countEl" }, directive: [] }, [text(String(ENTRIES.length))]),
                text(" 项")
            ]),
            h("div", { attr: { class: "toolbar-right" }, directive: [] }, [
                h("input", {
                    attr: {
                        class: "search-input",
                        ref: "searchInput",
                        type: "search",
                        placeholder: "按名称、标签、简介搜索"
                    },
                    directive: [{ key: "z-on:input", value: "onKeyword" }]
                }, []),
                h("select", {
                    attr: { class: "select", ref: "sortSelect" },
                    directive: [{ key: "z-on:change", value: "onSort" }]
                }, sortOptions)
            ])
        ])

        let cards = ENTRIES.map(function (entry) {
            return renderEntryCard(h, entry)
        })

        let grid = h("div", { attr: { class: "entry-grid", ref: "grid" }, directive: [] }, cards)

        let empty = h("div", {
            attr: { class: "empty", ref: "empty", style: "display:none" },
            directive: []
        }, [text("没有匹配的资源，换个关键词或点「重置」试试。")])

        let head = h("section", { attr: { class: "page-head" }, directive: [] }, [
            h("div", { attr: { class: "container" }, directive: [] }, [
                h("h1", { attr: {}, directive: [] }, [text("资源库")]),
                h("p", { attr: {}, directive: [] }, [
                    text("按分类、平台和类型筛选；全部条目都免费可用，可自建的开源项目会额外标注许可证。")
                ])
            ])
        ])

        let body = h("div", { attr: { class: "container library-layout" }, directive: [] }, [
            panel,
            h("div", { attr: { class: "library-main" }, directive: [] }, [toolbar, empty, grid])
        ])

        return [head, body]
    }
})
