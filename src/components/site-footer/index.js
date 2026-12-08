import createComponent from "../../lib/component.js"

const YEAR = new Date().getFullYear()

export default createComponent({
    render(h) {
        return [
            h("footer", { attr: { class: "site-footer" }, directive: [] }, [
                h("div", { attr: { class: "container footer-inner" }, directive: [] }, [
                    h("div", { attr: { class: "footer-brand" }, directive: [] }, [
                        h("strong", { attr: {}, directive: [] }, [document.createTextNode("OxTndex")]),
                        h("p", { attr: { class: "footer-desc" }, directive: [] }, [
                            document.createTextNode("不错的开源项目、工具、网站或资源，一处收齐。")
                        ])
                    ]),
                    h("div", { attr: { class: "footer-meta" }, directive: [] }, [
                        h("span", { attr: {}, directive: [] }, [
                            document.createTextNode("MIT License · zxl20070701")
                        ]),
                        h("span", { attr: { class: "footer-year" }, directive: [] }, [
                            document.createTextNode("© " + YEAR)
                        ])
                    ])
                ])
            ])
        ]
    }
})
