const path = require("path")
const HtmlWebpackPlugin = require("html-webpack-plugin")

module.exports = (env, argv) => {
    const isProd = (argv && argv.mode) === "production"

    return {
        mode: isProd ? "production" : "development",

        context: path.resolve(__dirname, ".."),

        entry: {
            main: "./src/main.js"
        },

        output: {
            path: path.resolve(__dirname, "../docs"),
            filename: isProd ? "assets/[name].[contenthash:8].js" : "assets/[name].js",
            chunkFilename: isProd ? "assets/[name].[contenthash:8].js" : "assets/[name].js",

            // GitHub Pages 项目页（/OxTndex/）与本地 file:// 都要能跑，必须相对路径
            publicPath: isProd ? "./" : "/",
            clean: true
        },

        resolve: {
            extensions: [".js"]
        },

        module: {
            rules: [
                {
                    test: /\.css$/,
                    use: ["style-loader", "css-loader"]
                },
                {
                    test: /\.(png|jpg|jpeg|gif|svg|webp|woff2?|ttf)$/i,
                    type: "asset/resource",
                    generator: {
                        filename: "assets/media/[name].[contenthash:8][ext]"
                    }
                }
            ]
        },

        plugins: [
            new HtmlWebpackPlugin({
                filename: "index.html",
                template: path.resolve(__dirname, '../public/index.html'),
                chunks: ["main"],
            })
        ],

        optimization: {
            splitChunks: {
                chunks: "all",
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name: "vendor",
                        priority: 10
                    }
                }
            }
        },

        // 产物要提交进仓库，关掉 source map 控制体积
        devtool: false,

        devServer: {
            port: 20000,
            hot: true,
            open: true,
            historyApiFallback: true,
            // dev 下必须关掉静态目录，否则 public/index.html（模板）会盖掉 HtmlWebpackPlugin 生成的页面
            static: false
        }
    }
}

