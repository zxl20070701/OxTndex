import {
    CATEGORY_MAP,
    TYPE_LABEL,
    PLATFORM_LABEL,
    PLATFORM_SHORT
} from "../data/categories.js"

/** 创建文本节点 */
export function text(value) {
    return document.createTextNode(String(value))
}

/** 类型标签的样式类 */
export function typeClass(type) {
    if (type === "open-source") return "tag is-open"
    if (type === "online") return "tag is-online"
    return "tag"
}

/**
 * 条目卡片
 * 整张卡就是外链，点击直接去官网/仓库
 */
export function renderEntryCard(h, entry, directives) {
    let category = CATEGORY_MAP[entry.category] || { name: "" }

    let tagNodes = [
        h("span", { attr: { class: typeClass(entry.type) }, directive: [] }, [
            text(TYPE_LABEL[entry.type])
        ])
    ]

    ;(entry.tags || []).slice(0, 2).forEach(function (tag) {
        tagNodes.push(h("span", { attr: { class: "tag" }, directive: [] }, [text(tag)]))
    })

    let platformNodes = (entry.platforms || []).map(function (platform) {
        return h("span", {
            attr: {
                class: "platform-dot",
                "data-p": platform,
                title: PLATFORM_LABEL[platform] || platform
            },
            directive: []
        }, [text(PLATFORM_SHORT[platform] || platform.charAt(0).toUpperCase())])
    })

    let head = h("div", { attr: { class: "entry-head" }, directive: [] }, [
        h("span", { attr: { class: "entry-logo" }, directive: [] }, [
            text(entry.name.slice(0, 1).toUpperCase())
        ]),
        h("div", { attr: {}, directive: [] }, [
            h("div", { attr: { class: "entry-title" }, directive: [] }, [text(entry.name)]),
            h("div", { attr: { class: "entry-meta" }, directive: [] }, [
                text(category.name + " · " + entry.license)
            ])
        ])
    ])

    let foot = h("div", { attr: { class: "entry-foot" }, directive: [] }, [
        ...tagNodes,
        h("div", { attr: { class: "platform-dots" }, directive: [] }, platformNodes)
    ])

    return h("a", {
        attr: {
            class: "entry-card",
            "data-id": entry.id,
            href: entry.url,
            target: "_blank",
            rel: "noopener noreferrer"
        },
        directive: directives || []
    }, [
        head,
        h("p", { attr: { class: "entry-note" }, directive: [] }, [text(entry.note)]),
        foot
    ])
}

/** 分类卡片（首页八宫格） */
export function renderCategoryCard(h, category, count) {
    return h("a", {
        attr: {
            class: "category-card",
            href: "#/library",
            "data-category": category.id
        },
        directive: [{
            key: "z-on:click",
            value: function (event) {
                event.preventDefault()
                sessionStorage.setItem("oxtndex:category", category.id)
                this.$goto("/library")
            }
        }]
    }, [
        h("span", { attr: { class: "category-icon" }, directive: [] }, [text(category.icon)]),
        h("div", { attr: { class: "category-name" }, directive: [] }, [text(category.name)]),
        h("p", { attr: { class: "category-desc" }, directive: [] }, [text(category.desc)]),
        h("span", { attr: { class: "category-count" }, directive: [] }, [text(count + " 项")])
    ])
}
