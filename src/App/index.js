import createComponent from "../lib/component.js"

import SiteHeader from "../components/site-header/index.js"
import SiteFooter from "../components/site-footer/index.js"

/**
 * 应用根组件：Header + 路由出口 + Footer
 */
export default createComponent({
    render(h) {
        return [
            h("site-header", { attr: {}, directive: [] }, []),

            h("main", { attr: { class: "page-main" }, directive: [] }, [
                h("router", { attr: {}, directive: [] }, [])
            ]),

            h("site-footer", { attr: {}, directive: [] }, [])
        ]
    }
})

export { SiteHeader, SiteFooter }
