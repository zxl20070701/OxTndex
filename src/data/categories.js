/**
 * 分类定义
 * 站点所有页面、统计图表的分类口径都以这里为准
 */
export const CATEGORIES = [
    {
        id: "ai",
        name: "AI 与神经网络",
        icon: "◈",
        desc: "本地大模型、生成式 AI 与推理引擎"
    },
    {
        id: "online",
        name: "在线工具",
        icon: "◎",
        desc: "打开浏览器就能用的绘图、公式与转换"
    },
    {
        id: "learn",
        name: "学习资源",
        icon: "▷",
        desc: "数学、物理、生物、神经科学、历史地理"
    },
    {
        id: "data",
        name: "数据与素材",
        icon: "▤",
        desc: "开放数据集、地图数据与免费素材"
    },
    {
        id: "hardware",
        name: "硬件与创客",
        icon: "⚙",
        desc: "树莓派、嵌入式、CAD 与 3D 打印"
    },
    {
        id: "selfhost",
        name: "自托管",
        icon: "⌂",
        desc: "在家用服务器上跑自己的云服务"
    },
    {
        id: "query",
        name: "快速查询",
        icon: "⌕",
        desc: "规范、协议与开发速查入口"
    },
    {
        id: "free",
        name: "免费软件",
        icon: "✦",
        desc: "跨 Windows / macOS / Linux 的免费桌面工具"
    }
]

export const CATEGORY_MAP = CATEGORIES.reduce(function (result, item) {
    result[item.id] = item
    return result
}, {})

export const TYPE_LABEL = {
    "open-source": "开源",
    "free": "免费",
    "online": "在线"
}

export const PLATFORM_LABEL = {
    windows: "Windows",
    macos: "macOS",
    linux: "Linux",
    pi: "树莓派",
    web: "浏览器"
}

export const PLATFORM_SHORT = {
    windows: "W",
    macos: "M",
    linux: "L",
    pi: "π",
    web: "W"
}
