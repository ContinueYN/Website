import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

import { defineConfig, normalizePath, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { footerModel } from './scripts/modelPack'
import { seo } from './scripts/seo'

// 先让内联开场可绘制，再应用站点样式。样式仍由浏览器并行发现和下载，
// 保持原来的级联顺序，window.load 也仍会等待它们加载完毕。
function inlineOpening(): Plugin {
  return {
    name: 'inline-opening',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const links: string[] = []
        const page = html.replace(/<link rel="stylesheet"[^>]*>/g, link => {
          links.push(link)
          return ''
        })
        return page.replace('</body>', links.join('\n') + '\n</body>')
      }
    }
  }
}

// 写作仍只维护一份 JSON。目录不携带正文，每个正文模块由 Vite 单独计算内容哈希。
function blogCatalog(): Plugin {
  const file = normalizePath(fileURLToPath(new URL('./src/data/blogPosts.json', import.meta.url)))
  const catalog = 'virtual:blog-catalog'
  const prefix = 'virtual:blog-post-'
  type Post = { id: number; content: string }
  let posts: Map<number, Post> | undefined
  function readPosts() {
    if (posts) return posts
    const entries: Post[] = JSON.parse(readFileSync(file, 'utf8'))
    const indexed = new Map<number, Post>()
    for (const post of entries) {
      if (!Number.isSafeInteger(post.id) || indexed.has(post.id) || typeof post.content !== 'string') {
        throw new Error(`无效的博客文章或重复的 ID ${post.id}`)
      }
      indexed.set(post.id, post)
    }
    return posts = indexed
  }
  return {
    name: 'blog-catalog',
    resolveId(id) {
      if (id === catalog || id.startsWith(prefix)) return '\0' + id
    },
    load(id) {
      if (id !== '\0' + catalog && !id.startsWith('\0' + prefix)) return
      this.addWatchFile(file)
      const entries = readPosts()
      if (id === '\0' + catalog) {
        const rows = Array.from(entries.values(), ({ content, ...meta }) =>
          `{ ...${JSON.stringify(meta)}, load: () => import("${prefix}${meta.id}") }`)
        return `export default [${rows.join(',\n')}]`
      }
      const post = entries.get(Number(id.slice(prefix.length + 1)))
      if (!post) throw new Error(`无法找到正文 ${id}`)
      return `export default ${JSON.stringify(post.content)}`
    },
    watchChange(id) {
      if (normalizePath(id) === file) posts = undefined
    },
    handleHotUpdate({ file: changed, server }) {
      if (normalizePath(changed) !== file) return
      posts = undefined
      for (const [id, mod] of server.moduleGraph.idToModuleMap) {
        if (id === '\0' + catalog || id.startsWith('\0' + prefix)) server.moduleGraph.invalidateModule(mod)
      }
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // 使用自定义域名时部署在站点根路径，base 必须为 '/'
  // （原 '/website_3.0/' 仅适用于 continueyn.github.io/website_3.0 项目页）
  base: '/',
  plugins: [
    footerModel(),
    blogCatalog(),
    inlineOpening(),
    seo(),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  preview: {
    host: '0.0.0.0',
    port: 5173
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue'],
          lucide: ['lucide-vue-next'],
          aos: ['aos'],
        },
      },
    },
  },
})
