import createComponent from "../../lib/component.js"
import { createPainter, watchResize } from "../../lib/chart.js"

const FONT = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'

/**
 * 收录增长折线
 * points: [{ label, value }]
 */
export default createComponent({
    props: {
        data: { type: Object, default: { points: [] } }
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

            let width = Math.max(container.clientWidth, 320)
            let height = Math.max(container.clientHeight, 220)

            if (this.__width === width && this.__height === height) return

            this.__width = width
            this.__height = height

            this.painter = createPainter(container, width, height)
            this.draw(width, height)
        },

        draw(width, height) {
            let painter = this.painter
            let config = this._props.data || { points: [] }
            let points = config.points || []

            painter.reset({})

            if (points.length < 2) return

            let left = 34
            let right = 14
            let top = 16
            let bottom = 28

            let plotWidth = width - left - right
            let plotHeight = height - top - bottom

            let maxValue = Math.max.apply(null, points.map(function (item) { return item.value }))
            let ceiling = Math.ceil(maxValue * 1.15 / 10) * 10

            let toX = function (index) {
                return left + (index / (points.length - 1)) * plotWidth
            }
            let toY = function (value) {
                return top + plotHeight - (value / ceiling) * plotHeight
            }

            // 水平网格
            for (let i = 0; i <= 4; i++) {
                let y = top + (plotHeight / 4) * i
                painter.config({
                    strokeStyle: i === 4 ? "#e4e9f2" : "#f0f3f8",
                    lineWidth: 1
                }).beginPath().moveTo(left, y).lineTo(width - right, y).stroke()

                painter.config({
                    fillStyle: "#a7b2c2",
                    fontSize: 10,
                    fontFamily: FONT,
                    textAlign: "right",
                    textBaseline: "middle"
                }).fillText(String(Math.round(ceiling - (ceiling / 4) * i)), left - 6, y)
            }

            // 面积
            painter.config({ fillStyle: "rgba(14,116,144,0.08)" }).beginPath()
            painter.moveTo(toX(0), top + plotHeight)
            points.forEach(function (item, index) {
                painter.lineTo(toX(index), toY(item.value))
            })
            painter.lineTo(toX(points.length - 1), top + plotHeight).closePath().fill()

            // 折线
            painter.config({
                strokeStyle: "#0e7490",
                lineWidth: 2,
                lineCap: "round",
                lineJoin: "round"
            }).beginPath()

            points.forEach(function (item, index) {
                if (index === 0) painter.moveTo(toX(index), toY(item.value))
                else painter.lineTo(toX(index), toY(item.value))
            })
            painter.stroke()

            // 数据点与横轴标签
            let labelStep = Math.ceil(points.length / 6)

            points.forEach(function (item, index) {
                painter
                    .config({ fillStyle: "#ffffff" })
                    .fillCircle(toX(index), toY(item.value), 4)
                    .config({ fillStyle: "#f59e0b" })
                    .fillCircle(toX(index), toY(item.value), 2.4)

                if (index % labelStep === 0 || index === points.length - 1) {
                    painter.config({
                        fillStyle: "#8a97a8",
                        fontSize: 10.5,
                        textAlign: "center",
                        textBaseline: "top"
                    }).fillText(item.label, toX(index), top + plotHeight + 8)
                }
            })
        }
    },

    render(h) {
        return [
            h("div", { attr: { class: "chart-body", ref: "chart" }, directive: [] }, [])
        ]
    }
})

