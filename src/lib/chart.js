import { Canvas } from "vislite"

/**
 * 创建画布
 * vislite 会把 canvas 的 CSS 宽高写成创建时的像素值，
 * 卡片变宽/变窄时 canvas 反过来把卡片撑住（统计页窄屏会横向溢出），
 * 所以创建完把宽度改成 100%，让画布跟着容器走，重绘时按新尺寸重新测量。
 */
export function createPainter(container, width, height) {
    const painter = new Canvas(container, {}, width, height)

    Array.prototype.forEach.call(container.querySelectorAll("canvas"), function (canvas) {
        canvas.style.width = "100%"
    })

    return painter
}

/**
 * 监听窗口尺寸变化（防抖），返回取消监听的函数
 * 用于窗口缩放后按新宽度重绘图表
 */
export function watchResize(handler, delay) {
    let timer = null

    const onResize = function () {
        if (timer) clearTimeout(timer)
        timer = setTimeout(function () {
            timer = null
            handler()
        }, delay === undefined ? 150 : delay)
    }

    window.addEventListener("resize", onResize)

    return function () {
        window.removeEventListener("resize", onResize)
        if (timer) {
            clearTimeout(timer)
            timer = null
        }
    }
}
