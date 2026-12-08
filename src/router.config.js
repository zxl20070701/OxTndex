import { defineRouter } from "zipaper"

export default defineRouter({
    routers: [
        {
            path: "/",
            component: () => import("./pages/home/index.js")
        },
        {
            path: "/library",
            component: () => import("./pages/library/index.js")
        },
        {
            path: "/stats",
            component: () => import("./pages/stats/index.js")
        },
        {
            path: "/about",
            component: () => import("./pages/about/index.js")
        },
        // 兜底：未知路径回首页
        {
            path: "/404",
            component: () => import("./pages/home/index.js")
        }
    ]
})
