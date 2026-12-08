/**
 * 构建后处理：GitHub Pages 需要的两个补充文件
 * - .nojekyll：关掉 Jekyll，避免以 _ 开头的产物被忽略
 * - 404.html：项目页刷新/直链时回到 hash 首页
 */
const fs = require("fs")
const path = require("path")

const docsDir = path.resolve(__dirname, "../docs")

if (!fs.existsSync(docsDir)) {
    throw new Error("docs 目录不存在，请先执行 webpack 构建")
}

fs.writeFileSync(path.join(docsDir, ".nojekyll"), "")

fs.writeFileSync(
    path.join(docsDir, "404.html"),
    [
        "<!DOCTYPE html>",
        '<html lang="zh-CN">',
        "<head>",
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        "<title>OxTndex</title>",
        "</head>",
        "<body>",
        "<script>",
        'location.replace("./index.html" + (location.hash || "#/"));',
        "</script>",
        "</body>",
        "</html>"
    ].join("\n")
)

console.log("[post-build] .nojekyll 与 404.html 已写入 docs/")
