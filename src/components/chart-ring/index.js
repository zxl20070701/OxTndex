import createComponent from "../../lib/component.js"
import { createPainter, watchResize } from "../../lib/chart.js"

const FONT = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'

/**
 * 环形分布图
 * 全部绘制基于 vislite 的 Canvas 画笔（fillArc）
 */
export default createComponent({
    props: {
        data: { type: Array, default: [] },
        unit: { type: String, default: "项资源" }
    },

    created() {
        let self = this

        this.__offResize = watchResize(function () { self.repaint() })

        this.repaint()
    },

    beforeDestroy() {
        if (this.__offResize) this.__offResize()
    },

    methods: {
        /** 按容器当前尺寸创建/重建画布并重绘 */
        repaint() {
            let container = this._ref.chart
            if (!container) return

            let width = Math.max(container.clientWidth, 260)
            let height = Math.max(container.clientHeight, 220)

            if (this.__width === width && this.__height === height) return

            this.__width = width
            this.__height = height

            this.painter = createPainter(container, width, height)
            this.draw(width, height)
        },

        draw(width, height) {
            let painter = this.painter
            let items = this._props.data || []

            painter.reset({})

            let total = items.reduce(function (sum, item) { return sum + item.value }, 0)
            if (!total) return

            let cx = width / 2
            let cy = height / 2
            let outer = Math.min(width, height) / 2 - 6
            let inner = outer * 0.62
            let begin = -Math.PI / 2

            items.forEach(function (item) {
                let deg = (item.value / total) * Math.PI * 2
                // 留一点缝隙，避免相邻色块粘连
                let gap = deg > 0.06 ? 0.012 : 0

                painter
                    .config({ fillStyle: item.color, arcStartCap: "butt", arcEndCap: "butt" })
                    .fillArc(cx, cy, inner, outer, begin + gap / 2, deg - gap)

                begin += deg
            })

            // 中心文字
            painter.config({
                fillStyle: "#16202e",
                fontSize: 26,
                fontWeight: 700,
                fontFamily: FONT,
                textAlign: "center",
                textBaseline: "middle"
            }).fillText(String(total), cx, cy - 8)

            painter.config({
                fillStyle: "#8a97a8",
                fontSize: 12,
                fontWeight: 400,
                textAlign: "center",
                textBaseline: "middle"
            }).fillText(this._props.unit || "项资源", cx, cy + 18)
        }
    },

    render(h) {
        return [
            h("div", { attr: { class: "chart-body", ref: "chart" }, directive: [] }, [])
        ]
    }
})

