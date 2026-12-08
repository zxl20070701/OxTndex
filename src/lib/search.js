/**
 * 全局搜索词
 * 头部搜索框和资源库页内的搜索框共用这一份状态：
 * - 头部输入/回车 -> 资源库立即重新筛选（即使当前已经在资源库页）
 * - 资源库里输入/重置 -> 头部输入框同步显示
 * 同时写进 sessionStorage，刷新页面后还能接着上次的搜索。
 */

const STORAGE_KEY = "oxtndex:search"

let keyword = ""

try {
    keyword = sessionStorage.getItem(STORAGE_KEY) || ""
} catch (e) {
    keyword = ""
}

const listeners = []

export function getKeyword() {
    return keyword
}

/**
 * 更新搜索词并广播给其他订阅者
 * origin 用来标记来源，避免自己触发自己造成的死循环
 */
export function setKeyword(word, origin) {
    keyword = String(word == null ? "" : word).trim()

    try {
        if (keyword) sessionStorage.setItem(STORAGE_KEY, keyword)
        else sessionStorage.removeItem(STORAGE_KEY)
    } catch (e) {
        // 隐私模式下 sessionStorage 可能不可用，忽略即可
    }

    listeners.slice().forEach(function (item) {
        if (item.origin !== origin) item.fn(keyword)
    })
}

/**
 * 订阅搜索词变化，返回取消订阅的函数
 * 只广播后续变化，不立刻回调（调用方自己用 getKeyword() 取初值）
 */
export function onKeywordChange(fn, origin) {
    const item = { fn: fn, origin: origin }
    listeners.push(item)

    return function () {
        const index = listeners.indexOf(item)
        if (index > -1) listeners.splice(index, 1)
    }
}
