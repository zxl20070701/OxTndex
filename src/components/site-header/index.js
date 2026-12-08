import { ref } from "zipaper"

import createComponent from "../../lib/component.js"
import { getKeyword, setKeyword, onKeywordChange } from "../../lib/search.js"

const NAV = [
    { path: "/", label: "首页" },
    { path: "/library", label: "资源库" },
    { path: "/stats", label: "统计" },
    { path: "/about", label: "关于" }
]

/**
 * 站点头部
 * 注意：Zipaper 的 render 不在实例上下文执行，
 * 所有动态状态必须通过 z-* 指令表达式交给实例求值。
 */
export default createComponent({
    data() {
        return {
            active: ref("/"),
            keyword: getKeyword()
        }
    },

    created() {
        // 事件回调里的 this 不是实例，用闭包固定住
        let self = this
        this.__onHashChange = function () { self.syncActive() }
        this.__onScroll = function () { self.onScroll() }

        this.syncActive()
        window.addEventListener("hashchange", this.__onHashChange)
        window.addEventListener("scroll", this.__onScroll, { passive: true })

        // 输入框初始值 = 当前全局搜索词
        this.syncSearchInput(this.keyword)

        // 资源库页里重置/输入时，同步回头部输入框
        this.__offSearch = onKeywordChange(function (word) {
            self.syncSearchInput(word)
        }, "header")
    },

    beforeDestroy() {
        window.removeEventListener("hashchange", this.__onHashChange)
        window.removeEventListener("scroll", this.__onScroll)
        if (this.__offSearch) this.__offSearch()
    },

    methods: {
        syncActive() {
            if (!this || !this._ref) return

            let router = (location.hash.replace(/^#/, "") || "/").split("?")[0]
            let matched = NAV.filter(item => item.path !== "/" && router.indexOf(item.path) === 0)
            this.active = matched.length ? matched[0].path : "/"

            if (this._ref.nav) {
                Array.prototype.forEach.call(
                    this._ref.nav.querySelectorAll("a[data-path]"),
                    (link) => {
                        link.classList.toggle(
                            "is-active",
                            link.getAttribute("data-path") === this.active
                        )
                    }
                )
            }
        },

        onScroll() {
            let el = this._ref.header
            if (!el) return
            if (window.scrollY > 8) el.classList.add("is-scrolled")
            else el.classList.remove("is-scrolled")
        },

        go(path) {
            this.$goto(path)
        },

        syncSearchInput(word) {
            this.keyword = word
            if (this._ref.searchInput && this._ref.searchInput.value !== word) {
                this._ref.searchInput.value = word
            }
        },

        onKeywordInput(event) {
            this.keyword = event.target.value

            // 边输入边同步，已经在资源库页时列表会立刻跟着筛选
            setKeyword(this.keyword, "header")
        },

        doSearch(event) {
            if (event) event.preventDefault()

            setKeyword(this.keyword, "header")

            // 回车后就收起输入法/焦点，避免挡住结果
            if (this._ref.searchInput) this._ref.searchInput.blur()

            // 已经在资源库页时 $goto 不会重复渲染，但上面的 setKeyword 已让列表刷过了
            this.go("/library")
        }
    },

    render(h) {
        let navItems = NAV.map(item => {
            return h("a", {
                attr: {
                    class: "nav-link",
                    href: "#" + item.path,
                    "data-path": item.path
                },
                directive: [
                    {
                        key: "z-on:click",
                        value: function (event) {
                            event.preventDefault()
                            this.$goto(item.path)
                        }
                    }
                ]
            }, [document.createTextNode(item.label)])
        })

        let brand = h("a", {
            attr: { class: "brand", href: "#/" },
            directive: [{
                key: "z-on:click",
                value: function (event) {
                    event.preventDefault()
                    this.$goto("/")
                }
            }]
        }, [
            h("span", { attr: { class: "brand-mark" }, directive: [] }, [document.createTextNode("O")]),
            h("span", { attr: { class: "brand-text" }, directive: [] }, [document.createTextNode("OxTndex")])
        ])

        let searchBox = h("form", {
            attr: { class: "header-search", role: "search" },
            directive: [{
                key: "z-on:submit",
                value: function (event) {
                    event.preventDefault()
                    this.doSearch()
                }
            }]
        }, [
            h("span", { attr: { class: "header-search-icon" }, directive: [] }, []),
            h("input", {
                attr: {
                    class: "header-search-input",
                    ref: "searchInput",
                    type: "search",
                    placeholder: "搜索资源、工具或标签",
                    autocomplete: "off"
                },
                directive: [{
                    key: "z-on:input",
                    value: "onKeywordInput"
                }]
            }, [])
        ])

        return [
            h("header", {
                attr: { class: "site-header", ref: "header" },
                directive: []
            }, [
                h("div", { attr: { class: "container header-inner" }, directive: [] }, [
                    brand,
                    h("nav", { attr: { class: "nav", ref: "nav" }, directive: [] }, navItems),
                    searchBox
                ])
            ])
        ]
    }
})
