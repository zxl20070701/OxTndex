import createComponent from "../../lib/component.js"
import { createPainter, watchResize } from "../../lib/chart.js"

const FONT = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'

/**
 * 横向堆叠条
 * 用于「平台支持」：每个平台由开源 / 免费 / 在线三种类型组成
 */
export default createComponent({
    props: {
        data: { type: Array, default: [] }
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
            let rows = this._props.data || []

            painter.reset({})

            if (!rows.length) return

            let labelWidth = 58
            let rightSpace = 30
            let barWidth = width - labelWidth - rightSpace
            let rowHeight = Math.min(42, (height - 12) / rows.length)
            let barHeight = Math.min(14, rowHeight * 0.38)

            let maxTotal = rows.reduce(function (max, row) {
                let total = row.segments.reduce(function (sum, seg) { return sum + seg.value }, 0)
                return Math.max(max, total)
            }, 1)

            rows.forEach(function (row, index) {
                let total = row.segments.reduce(function (sum, seg) { return sum + seg.value }, 0)
                let top = 14 + index * rowHeight

                // 行标签
                painter.config({
                    fillStyle: "#5b6a7f",
                    fontSize: 11.5,
                    fontFamily: FONT,
                    textAlign: "left",
                    textBaseline: "middle"
                }).fillText(row.label, 0, top + barHeight / 2)

                // 堆叠段
                let cursor = labelWidth
                row.segments.forEach(function (seg) {
                    if (!seg.value) return
                    let segWidth = (seg.value / maxTotal) * barWidth

                    painter.config({
                        fillStyle: seg.color,
                        rectRadius: [3]
                    }).fillRect(cursor, top, Math.max(segWidth, 1), barHeight)

                    cursor += segWidth
                })

                // 行合计
                painter.config({
                    fillStyle: "#8a97a8",
                    fontSize: 11,
                    textAlign: "left",
                    textBaseline: "middle"
                }).fillText(String(total), cursor + 8, top + barHeight / 2)
            })
        }
    },

    render(h) {
        return [
            h("div", { attr: { class: "chart-body", ref: "chart" }, directive: [] }, [])
        ]
    }
})

