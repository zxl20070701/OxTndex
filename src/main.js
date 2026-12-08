import { createApp } from "zipaper"

import App, { SiteHeader, SiteFooter } from "./App/index.js"
import router from "./router.config.js"

import ChartRing from "./components/chart-ring/index.js"
import ChartBar from "./components/chart-bar/index.js"
import ChartLine from "./components/chart-line/index.js"

import "./assets/styles/base.css"

createApp(App)
    .use(router)
    .component("site-header", SiteHeader)
    .component("site-footer", SiteFooter)
    .component("chart-ring", ChartRing)
    .component("chart-bar", ChartBar)
    .component("chart-line", ChartLine)
    .mount(document.getElementById("root"))
