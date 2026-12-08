/**
 * 组件/页面工厂
 * Zipaper 的 defineElement 只支持 template(JSON)，这里统一用 render(h) 写视图，
 * 并补齐 createElement 需要的最小结构。
 */
export default function createComponent(option = {}) {
    let props = {}
    if (option.props) {
        for (let key in option.props) {
            let item = option.props[key]
            props[key] = {
                isValid(value) {
                    if (item.type) return value.constructor === item.type
                    return true
                },
                default: item.default,
                required: item.required || false
            }
        }
    }

    return {
        attr: {
            hadMounted: false
        },
        methods: option.methods || {},
        emits: option.emits || [],
        props,
        data: option.data || function () { return {} },
        render: option.render || function () { return [] },
        style: option.style || "",
        lifecycle: {
            created: option.created,
            beforeDestroy: option.beforeDestroy
        }
    }
}
