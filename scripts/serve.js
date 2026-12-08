/**
 * 本地预览：node scripts/serve.js [port]
 * 仅用于开发阶段检查 docs 产物
 */
const http = require("http")
const fs = require("fs")
const path = require("path")

const root = path.resolve(__dirname, "../docs")
const port = Number(process.argv[2] || 21000)

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".ico": "image/x-icon"
}

http.createServer(function (req, res) {
    let urlPath = decodeURIComponent(req.url.split("?")[0])
    let filePath = path.join(root, urlPath === "/" ? "index.html" : urlPath)

    if (!filePath.startsWith(root)) {
        res.writeHead(403)
        res.end("forbidden")
        return
    }

    fs.readFile(filePath, function (error, content) {
        if (error) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
            res.end("not found")
            return
        }

        res.writeHead(200, {
            "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream",
            "Cache-Control": "no-store"
        })
        res.end(content)
    })
}).listen(port, function () {
    console.log("preview: http://localhost:" + port + "/")
})
