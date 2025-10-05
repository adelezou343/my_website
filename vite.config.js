import { defineConfig } from 'vite'

// Vite配置文件
// 用于配置开发服务器、构建选项等
// 参考文档：https://vitejs.dev/config/
export default defineConfig({
  // 项目根目录
  root: '.',
  // 构建输出目录
  build: {
    outDir: 'dist',
    // 确保静态资源路径正确
    assetsDir: 'assets',
    // 压缩代码
    minify: 'esbuild',
    // 输出静态资源哈希值，避免缓存问题
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[hash].[ext]',
        chunkFileNames: 'assets/[name].[hash].js',
        entryFileNames: 'assets/[name].[hash].js'
      }
    }
  },
  // 开发服务器配置
  server: {
    // 启动端口
    port: 3000,
    // 自动打开浏览器
    open: true,
    // 允许外部访问
    host: true
  },
  // 解析配置
  resolve: {
    // 别名配置，方便模块导入
    alias: {
      '@': '/',
      '@css': '/css',
      '@js': '/js',
      '@assets': '/assets'
    }
  }
});