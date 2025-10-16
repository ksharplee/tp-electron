import { fileURLToPath, resolve, URL } from 'node:url'

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
import AutoImport from 'unplugin-auto-import/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        '@vueuse/core',
        'pinia',
        {
          'naive-ui': ['useDialog', 'useMessage', 'useNotification', 'useLoadingBar'],
        },
      ],
      dirs: ['./src/stores/**/*', './src/lib/*', './src/plugins/*'],
      dts: './auto-imports.d.ts',
      vueTemplate: true,
    }),
    Components({
      resolvers: [NaiveUiResolver()],
      dirs: ['src/components'],
      dts: './components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    eval: 'window.eval',
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
  },
  build: {
    target: 'es2015',
    minify: 'esbuild', // 使用 esbuild 进行压缩
    cssMinify: 'esbuild', // CSS 也使用 esbuild 压缩
    // rollupOptions: {
    //   input: {
    //     main: resolve(__dirname, 'index.html'),
    //   },
    // external: ['vue-plugin-hiprint', 'socket.io-client'],
    //   output: {
    //     // 确保所有资源文件名包含内容哈希，便于缓存控制
    //     assetFileNames: 'assets/[name].[hash][extname]',
    //     chunkFileNames: 'js/[name].[hash].js',
    //     entryFileNames: 'js/[name].[hash].js',
    //     manualChunks(id) {
    //       // 1. 针对大体积第三方库单独分包
    //       if (id.includes('node_modules')) {
    //         if (id.includes('naive-ui')) return 'vendor-naive-ui'
    //         if (id.includes('date-fns')) return 'vendor-date-fns'
    //         if (id.includes('xlsx')) return 'vendor-xlsx'
    //         if (id.includes('echarts')) return 'vendor-echarts'
    //         if (id.includes('lodash')) return 'vendor-lodash'
    //         if (id.includes('jspdf')) return 'vendor-jspdf'
    //         if (id.includes('html2canvas')) return 'vendor-html2canvas'
    //         if (id.includes('bwip-js')) return 'vendor-bwip-js'
    //         if (id.includes('canvg')) return 'vendor-canvg'
    //         if (id.includes('jquery')) return 'vendor-jquery'
    //         if (id.includes('core-js')) return 'vendor-core-js'
    //         // 其余第三方库归为 vendor
    //         return 'vendor'
    //       }
    //       // 2. 业务模块分包：src/views/模块名
    //       const viewsMatch = id.replace(/\\/g, '/').match(/src\/views\/([^/]+)\//)
    //       if (viewsMatch) {
    //         return `views-${viewsMatch[1]}`
    //       }
    //       // 3. 组件分包：src/components/模块名
    //       const componentsMatch = id.replace(/\\/g, '/').match(/src\/components\/([^/]+)\//)
    //       if (componentsMatch) {
    //         return `components-${componentsMatch[1]}`
    //       }
    //       // 4. 其余 src 代码归 main
    //       if (id.includes('src/')) {
    //         return 'main'
    //       }
    //     },
    //   },
    // },
    // 启用 CSS 代码分割
    // cssCodeSplit: true,
    // 启用源码映射
    // sourcemap: false,
    // 启用 gzip 压缩
    // reportCompressedSize: true,
    // // 设置 chunk 大小警告的限制
    // chunkSizeWarningLimit: 2000,
  },
  base: './',
})
