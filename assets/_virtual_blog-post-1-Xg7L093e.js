const e=`<p>这个作品集与博客站点（<code>www.continueyn.site</code>，仓库 <code>ContinueYN/Website</code>）没有服务器、没有数据库，也没有任何常驻后端进程：构建产物就是一组静态文件，托管在 GitHub Pages 上，push 到 <code>main</code> 就自动发布。砍掉后端之后，路由形态、主题持久化、表单提交、安全策略乃至滚动锁，都要在「纯静态」这个约束下重新设计。这篇文章沿着「一次访问」和「一次构建」两条线，把这套架构完整拆开。</p>

<h2>实现效果</h2>

<h3>访问者在站点里看到什么</h3>
<ul>
<li><strong>单页应用</strong>：Vue 3 + vue-router 5 运行在 hash 模式下，地址形态是 <code>/#/</code>、<code>/#/blog</code>、<code>/#/blog/15</code>。刷新、复制链接、直接粘贴到地址栏，都不会出现 404。</li>
<li><strong>首页</strong>：由 <code>src/App.vue</code> 直接编排 Header 与五个 section（Hero / About / Skills / Projects / Contact）加 Footer；滚动叙事由 GSAP ScrollTrigger 驱动，背景是生成艺术画布，页脚驻留一位可拖拽的 3D 角色，深浅色主题实时切换。</li>
<li><strong>博客</strong>：<code>/#/blog</code> 列表页按分类筛选，文章页带目录高亮、上下篇导航和返回顶部。所有文章都来自同一份 <code>src/data/blogPosts.json</code>，没有任何远端请求。</li>
<li><strong>联系表单</strong>：没有自建后端，表单直接提交到 Web3Forms；用一个名为 <code>botcheck</code> 的隐藏字段做 honeypot 拦截机器人，成功与否都不需要刷新页面。</li>
<li><strong>主题</strong>：首次访问时，主脚本在挂载前就按 <code>prefers-color-scheme</code> 给 <code>&lt;html&gt;</code> 挂上 <code>theme-day</code> 或 <code>theme-night</code>；用户点击切换后，状态写入 localStorage 的 <code>theme</code> 键，并以 <code>dark</code> 类驱动全站样式，刷新后保持。</li>
<li><strong>发布</strong>：<code>git push origin main</code> 触发 GitHub Actions，依次执行 <code>npm ci</code>、<code>npm run build</code>，把 <code>dist/</code> 发布到 <code>gh-pages</code> 分支；自定义域名由 <code>public/CNAME</code> 固定为 <code>www.continueyn.site</code>。</li>
</ul>

<h3>两条交付通道</h3>
<p>主通道是 GitHub Pages 自动化发布；备选通道是 Docker。<code>Dockerfile</code> 基于 <code>node:22-alpine</code>，拷贝源码、<code>npm install</code>、<code>npm run build</code>，默认命令 <code>npm run preview</code> 并暴露 5173 端口；<code>docker-compose.yml</code> 则把 <code>src/</code>、<code>public/</code> 挂载进容器，把命令覆盖为 <code>npm run dev</code>，用于 WSL2 + 1Panel 环境里起一个可热更新的开发/预发实例。<code>DOCKER_DEPLOY.md</code> 记录了从检查 Docker 环境到配置 frp 的完整步骤。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>技术选型总表</h3>
<table>
<thead>
<tr><th>关注点</th><th>选择</th><th>原因 / 约束</th></tr>
</thead>
<tbody>
<tr><td>应用形态</td><td>纯静态 SPA（Vue 3.5 + TypeScript + Vite 7）</td><td>无后端、无数据库；全部内容随构建产物一起分发</td></tr>
<tr><td>路由</td><td><code>createWebHashHistory</code></td><td>GitHub Pages 无法配置服务端重写，hash 不会上送到服务器</td></tr>
<tr><td>部署</td><td>GitHub Actions → <code>gh-pages</code>；备选 Docker</td><td>push 即发布；Docker 作为自托管/内网预览的替代</td></tr>
<tr><td>安全策略</td><td><code>&lt;meta http-equiv="Content-Security-Policy"&gt;</code></td><td>GitHub Pages 不能设置 HTTP 响应头，只能用 meta 方案</td></tr>
<tr><td>表单</td><td>Web3Forms + <code>botcheck</code> honeypot</td><td>静态部署不引入任何自有后端</td></tr>
<tr><td>主题</td><td><code>provide('theme', ...)</code> + <code>useTheme</code> + localStorage</td><td>根组件统一提供状态，视图组件按需注入</td></tr>
<tr><td>存储</td><td><code>utils/storage.ts</code> + <code>STORAGE_KEYS</code></td><td>统一 JSON 序列化与异常处理，避免魔法字符串</td></tr>
<tr><td>滚动锁</td><td><code>useScrollLock</code> 模块级计数器</td><td>多模态框并存时全部关闭才解锁，并补偿滚动条宽度</td></tr>
<tr><td>代码分割</td><td>路由懒加载 + <code>manualChunks</code> + 动态 <code>import()</code></td><td>首屏只加载必要 JS；three/webgpu 等大模块独立成块</td></tr>
<tr><td>图片</td><td><code>scripts/optimize-images.js</code> 手动执行</td><td>pngquant / jpegtran / WebP 离线压缩，不进入构建流水线</td></tr>
</tbody>
</table>

<h3>设计原则</h3>
<ol>
<li><strong>能交给平台和第三方托管服务的，就不自建。</strong> 托管交给 GitHub Pages，表单交给 Web3Forms，域名解析交给 CNAME，代码里不出现任何服务端代码。</li>
<li><strong>所有状态收敛在少数几个入口。</strong> 主题状态只由 <code>useTheme</code> 读写，存储键只在 <code>STORAGE_KEYS</code> 里声明，滚动锁只在 <code>useScrollLock</code> 里计数。</li>
<li><strong>大体积模块永远动态加载。</strong> 路由组件、three/webgpu 转场、液态玻璃组件库、页脚 3D Viewer 都是 <code>import()</code> 出来的独立 chunk，不拖慢首屏。</li>
</ol>

<h3>源码目录分工</h3>
<ul>
<li><code>src/components/</code>：Header、Hero、About、Skills、Projects、Contact、Footer、ArtBackground、ClusterIntro、GlitchStorm、VRoidViewer 等页面区块与特效组件。</li>
<li><code>src/views/</code>：Home、Blog、BlogPost、NotFound 四个视图，其中只有博客分支通过 <code>&lt;router-view&gt;</code> 渲染。</li>
<li><code>src/composables/</code>：<code>useTheme</code>、<code>useScrollLock</code>、<code>useBlogPosts</code>。</li>
<li><code>src/utils/</code>：<code>storage</code>、<code>clusterGate</code>、<code>clusterIntro</code>、<code>vrmPreload</code> 等纯函数与重型模块。</li>
<li><code>src/constants/</code>：<code>STORAGE_KEYS</code>；<code>src/types/</code>：<code>BlogPost</code>、<code>HeaderProps</code> 等类型；<code>src/data/</code>：<code>blogPosts.json</code>。</li>
</ul>

<h2>原理拆解</h2>

<h3>为什么是 hash 路由而不是 History 路由</h3>
<p>History 路由（<code>createWebHistory</code>）依赖一条服务端规则：任意未知路径都回退到 <code>index.html</code>。GitHub Pages 是纯静态文件服务器，只会按路径找文件，直接访问 <code>/blog/15</code> 会拿到 404 页面。hash 路由把所有路由信息放在 <code>#</code> 之后，浏览器不会把它发给服务器，服务器只需要返回根目录的 <code>index.html</code>，剩下的事情由前端路由器解析——这就是「刷新不 404」的全部原理。</p>
<p>另一个容易出错的点是 <code>base</code>。仓库如果以项目页形式发布在 <code>continueyn.github.io/website_3.0</code>，Vite 的 <code>base</code> 必须是 <code>'/website_3.0/'</code>；而绑定自定义域名后站点根路径就是 <code>/</code>，所以 <code>vite.config.ts</code> 里写的是 <code>base: '/'</code>，配置注释也特意保留了这个区别的说明。域名映射本身由 <code>public/CNAME</code> 里的一行 <code>www.continueyn.site</code> 完成，Vite 构建时会把它原样拷贝进 <code>dist/</code>。</p>
<blockquote>判断标准很简单：站点挂在 <code>用户名.github.io/仓库名/</code> 下，<code>base</code> 就是 <code>'/仓库名/'</code>；挂在自定义域名根路径下，<code>base</code> 就是 <code>'/'</code>。两者不能混用，否则资源路径会整体错位。</blockquote>

<h3>为什么首页不走 router-view</h3>
<p>路由表里明明有 <code>/</code> → <code>Home.vue</code>，但真正访问首页时 <code>App.vue</code> 只对 <code>/blog</code> 开头的路径渲染 <code>&lt;router-view&gt;</code>，其余路径直接挂载 Header、五个 section 与 Footer。原因是首页内容的出现时机被加载遮罩和 3D 开场转场严格约束：<code>showContent</code> 为真之前整个首页都不渲染，要等遮罩淡出或马赛克转场把内容「揭开」。把这些 section 放在 App.vue 内部，才能和 <code>revealContent()</code>、<code>onIntroFading</code> 这类时序钩子放在同一作用域里；博客页面则不需要这套开场，走普通的 <code>&lt;router-view&gt;</code> 加 <code>fade</code> 过渡即可。</p>
<p>对应地，<code>main.ts</code> 在挂载前用 <code>router.resolve(hashPath).path</code> 判断初始路径，只有非 <code>/blog</code> 开头且硬件条件满足时才会设置 <code>window.__awaitCluster = true</code>，让 index.html 里的加载脚本等待 3D 小球首帧。</p>

<h3>主题状态：provide / inject 与存储封装</h3>
<p>主题状态在 <code>App.vue</code> 的 setup 里创建一次：<code>const { isDark, toggleTheme } = useTheme()</code>，随后 <code>provide('theme', { isDark, toggleTheme })</code>。首页的 <code>Header</code> 通过 props 接收 <code>isDark</code> 并 <code>emit('toggle-theme')</code>，博客的 <code>Blog.vue</code>、<code>BlogPost.vue</code> 则用 <code>inject('theme')</code> 直接取用同一份响应式状态，保证 Header 图标、卡片风格、页面背景永远同步；<code>NotFound.vue</code> 独立调用 <code>useTheme()</code>，注释里写明了原因——直接读写 localStorage 会因序列化格式不一致导致主题判断失效。</p>
<p><code>useTheme</code> 在组件 <code>onMounted</code> 时执行 <code>initTheme()</code>：优先读 <code>storage.get(STORAGE_KEYS.THEME, null)</code>，读不到就回退到 <code>matchMedia('(prefers-color-scheme: dark)')</code>；切换时写入 <code>'dark'</code> / <code>'light'</code> 并 <code>classList.toggle('dark', ...)</code>。<code>storage</code> 封装了 <code>localStorage</code> 的 <code>get / set / remove</code>，<code>get</code> 内部 <code>JSON.parse</code> 并带 <code>try/catch</code> 返回默认值，这样即使存储里是脏数据或浏览器禁用存储，也不会让初始化崩溃。键名集中在 <code>STORAGE_KEYS</code> 里，目前只有 <code>THEME: 'theme'</code> 一项。</p>
<p>值得注意的是 <code>main.ts</code> 里还有另一份「贴屏前」的主题逻辑：在 Vue 挂载之前就根据系统偏好给 <code>&lt;html&gt;</code> 维护 <code>theme-day</code> / <code>theme-night</code> 类并监听系统变化，覆盖首屏到挂载之间的空档。实际驱动视觉的是 <code>useTheme</code> 维护的 <code>dark</code> 类。</p>

<h3>滚动锁为什么要计数并补偿滚动条</h3>
<p><code>useScrollLock</code> 把 <code>lockedCount</code> 和 <code>scrollbarWidth</code> 放在模块作用域而不是函数体内：多个组件（About 的抽牌查看、Skills 的终端弹层、App 的回归流程）可能同时各自声明了 <code>useScrollLock</code>，但它们操作的是同一把锁。第一次 <code>lock()</code> 时才把 <code>body.style.overflow</code> 设为 <code>hidden</code>，并测量 <code>window.innerWidth - document.documentElement.clientWidth</code> 作为滚动条宽度补到 <code>paddingRight</code> 上，避免隐藏滚动条后内容向右跳动；<code>unlock()</code> 递减计数，归零才恢复。每个调用方还在 <code>onBeforeUnmount</code> 里兜底把计数清零，防止组件异常卸载导致页面永久锁死。</p>

<h3>CSP 用 meta 标签的取舍</h3>
<p>GitHub Pages 不提供自定义响应头的入口，所以内容安全策略只能写进 <code>index.html</code> 的 <code>&lt;meta http-equiv="Content-Security-Policy"&gt;</code>。这种方案有三个必须接受的代价：第一，<code>frame-ancestors</code>、<code>sandbox</code>、<code>report-uri</code> 这类指令在 meta 中不生效（规范如此）；第二，策略在解析到 meta 标签之后才生效，对标签之前的内容无能为力；第三，所有内联脚本和内联样式都需要显式放行。具体到指令：</p>
<ul>
<li><code>script-src 'self' 'unsafe-inline' https://sdk.jinrishici.com</code>：放行自身脚本、index.html 里的加载动画内联脚本，以及今日诗词 SDK；</li>
<li><code>style-src 'self' 'unsafe-inline'</code>：Vite 构建产物注入的样式与 Vue 的内联样式绑定都需要它；</li>
<li><code>img-src 'self' data: blob:</code> 与 <code>connect-src 'self' blob: ...</code>：<code>blob:</code> 是必须的，three.js 的 GLTFLoader 会把模型内嵌贴图转成 blob URL 再解码，漏掉就会报模型加载失败；</li>
<li><code>connect-src</code> 还要放行 <code>https://api.web3forms.com</code>（表单提交）和 <code>https://v2.jinrishici.com</code>（诗句接口）；</li>
<li><code>object-src 'none'</code>、<code>base-uri 'self'</code>、<code>form-action 'self'</code>、<code>upgrade-insecure-requests</code> 收窄剩余攻击面。</li>
</ul>
<blockquote>meta 方案是「有比没有强」的折中：它防不住内联注入以外的少数场景，但确实把默认来源收紧到了 <code>'self'</code>，并且把第三方域名显式列了出来，本身就是一份可审计的依赖清单。</blockquote>

<h3>代码分割与首屏体积</h3>
<p>路由表里四个视图全部是 <code>() =&gt; import(...)</code> 的形式；<code>vite.config.ts</code> 的 <code>manualChunks</code> 又把 <code>vue</code>、<code>lucide-vue-next</code>、<code>aos</code> 拆成 <code>vendor</code>、<code>lucide</code>、<code>aos</code> 三个长期缓存块。体积最大的 three.js 系模块从不做静态 import：<code>clusterIntro.ts</code>（含 <code>three/webgpu</code>）由 <code>ClusterIntro.vue</code> 和 <code>App.vue</code> 动态 <code>import('./utils/clusterIntro')</code> 预热线；页脚查看器由 <code>vrmPreload.ts</code> 在 <code>requestIdleCallback</code>（不支持时 <code>setTimeout 1500</code>）里预取 <code>VRoidViewer.vue</code> chunk；液态玻璃组件库的 JS 与样式在 <code>Contact.vue</code> 里按需加载，不进首屏。</p>

<h3>构建流水线与部署</h3>
<p><code>npm run build</code> 实际是 <code>run-p type-check "build-only {@}" --</code>：<code>vue-tsc --build</code> 与 <code>vite build</code> 并行执行，类型错误会让 CI 构建失败，相当于把类型检查作为发布门禁。工作流在 <code>ubuntu-latest</code> 上使用 Node 20 并开启 npm 缓存（package.json 的 <code>engines</code> 要求 <code>^20.19.0 || &gt;=22.12.0</code>），<code>permissions: contents: write</code> 是 <code>peaceiris/actions-gh-pages@v4</code> 推送 <code>gh-pages</code> 分支所需的权限，<code>publish_dir: ./dist</code> 指定发布目录。</p>
<p>Docker 方案是同一份构建逻辑的另一种封装：<code>Dockerfile</code> 只做「装依赖 → 构建 → preview」，镜像里保留完整 Node 环境；<code>docker-compose.yml</code> 在此基础上加挂载卷和开发命令，并声明了一个独立 bridge 网络 <code>website_net</code>。</p>

<h3>图片优化脚本</h3>
<p><code>scripts/optimize-images.js</code> 不参与 <code>npm run build</code>，而是手动运行的离线工具：读取 <code>src/assets/images</code> 下的 <code>*.png</code>、<code>*.jpg</code>，先用 <code>imageminPngquant({ quality: [0.6, 0.8] })</code> 与 <code>imageminJpegtran({ quality: 80 })</code> 压缩同名文件，再以 <code>imageminWebp({ quality: 80 })</code> 在同一目录生成 WebP。注意脚本依赖的 imagemin 系列包并不在 package.json 的依赖里，所以 README 也写明「需要时手动运行」，避免给常规构建增加体积和耗时。</p>

<h2>代码讲解</h2>

<h3>1. Vite 配置：base、别名、资源类型与分包</h3>
<p><code>vite.config.ts</code> 是整套交付的起点。除了标准的 Vue 插件外，<code>assetsInclude</code> 让 <code>.vroid</code> / <code>.vrm</code> 被当作静态资源处理（供模型预取时的 URL 重写使用），<code>server</code> 与 <code>preview</code> 都绑定 <code>0.0.0.0:5173</code>，这是 Docker 容器内能通过端口映射访问开发服务器的前提。</p>
<pre><code class="language-ts">import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  // 使用自定义域名时部署在站点根路径，base 必须为 '/'
  base: '/',
  plugins: [vue(), vueDevTools()],
  assetsInclude: ['**/*.vroid', '**/*.vrm'],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: { host: '0.0.0.0', port: 5173 },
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
})</code></pre>

<h3>2. 路由表：四条路由全部懒加载</h3>
<p><code>src/router/index.ts</code> 使用 <code>createWebHashHistory()</code>，<code>/blog/:id</code> 声明了 <code>props: true</code>，而 BlogPost.vue 实际通过 <code>route.params.id</code> 读取文章 id。<code>scrollBehavior</code> 让浏览器前进/后退恢复原位置，其余情况回到顶部。</p>
<pre><code class="language-ts">import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () =&gt; import('../views/Home.vue') },
  { path: '/blog', name: 'Blog', component: () =&gt; import('../views/Blog.vue') },
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: () =&gt; import('../views/BlogPost.vue'),
    props: true
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () =&gt; import('../views/NotFound.vue') }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router</code></pre>

<h3>3. App.vue 的分支结构：博客与首页各走各的</h3>
<p><code>App.vue</code> 模板里有三层条件：最外层是全局的 <code>ArtBackground</code>、条件渲染的 <code>ClusterIntro</code> 与 <code>GlitchStorm</code>；中间层用 <code>isBlogPath</code> 把博客交给 <code>&lt;router-view&gt;</code>；最后一层 <code>showContent</code> 控制首页区块何时挂载。<code>isBlogPath</code> 来自 <code>route.path.startsWith('/blog')</code>，会随路由响应式变化。</p>
<pre><code class="language-html">&lt;!-- 博客相关页面 --&gt;
&lt;template v-if="isBlogPath"&gt;
  &lt;router-view v-slot="{ Component }"&gt;
    &lt;transition name="fade" mode="out-in"&gt;
      &lt;component :is="Component" /&gt;
    &lt;/transition&gt;
  &lt;/router-view&gt;
&lt;/template&gt;

&lt;!-- 首页内容 - 等待加载动画完成后才渲染，带淡入过渡 --&gt;
&lt;template v-else-if="showContent"&gt;
  &lt;div class="home-content" :class="{ 'content-ready': contentReady }"&gt;
    &lt;Header :isDark="isDark" @toggle-theme="toggleTheme" /&gt;
    &lt;main&gt;
      &lt;Hero /&gt;
      &lt;About /&gt;
      &lt;Skills /&gt;
      &lt;Projects /&gt;
      &lt;Contact /&gt;
    &lt;/main&gt;
    &lt;Footer /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;!-- 加载中：显示空白（loadback 覆盖层正在播放动画） --&gt;
&lt;template v-else&gt;
&lt;/template&gt;</code></pre>

<h3>4. useTheme：状态、持久化与 DOM 类</h3>
<p>这个组合式函数非常薄：一个 <code>isDark</code> ref、一个读写存储的 <code>toggleTheme</code>、一个在 <code>onMounted</code> 里执行的 <code>initTheme</code>。它没有把状态放到模块级单例，而是由调用它的组件各自持有——首页只在 App.vue 调用一次，再通过 <code>provide('theme', { isDark, toggleTheme })</code> 共享给子树。</p>
<pre><code class="language-ts">import { ref, onMounted } from 'vue'
import { storage } from '../utils/storage'
import { STORAGE_KEYS } from '../constants'

export function useTheme() {
  const isDark = ref(false)

  const toggleTheme = () =&gt; {
    isDark.value = !isDark.value
    storage.set(STORAGE_KEYS.THEME, isDark.value ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  const initTheme = () =&gt; {
    const savedTheme = storage.get&lt;string&gt;(STORAGE_KEYS.THEME, null)
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    isDark.value = savedTheme ? savedTheme === 'dark' : systemPrefersDark
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  onMounted(() =&gt; {
    initTheme()
  })

  return { isDark, toggleTheme }
}</code></pre>
<p>与之配合的 <code>src/utils/storage.ts</code> 里，<code>storage.get&lt;T&gt;(key, defaultValue)</code> 用 <code>try { return item ? JSON.parse(item) : defaultValue } catch { return defaultValue }</code> 统一处理「键不存在」和「内容损坏」两种情况；<code>storage.set</code> 则始终 <code>JSON.stringify</code>，所以存储里的 <code>'dark'</code> 实际是带引号的 JSON 字符串，这也是 <code>NotFound.vue</code> 注释里强调「不能直接读写 localStorage」的原因——绕过封装会导致序列化格式不一致。</p>

<h3>5. main.ts：挂载前的主题类与路由加载指针</h3>
<p><code>main.ts</code> 在 <code>createApp</code> 之前做了几件全局初始化。顶部先 import <code>@/styles/layers.css</code> 再 import <code>@/styles/globals.css</code>：前者用 <code>@layer reset, components, properties, theme, base, utilities;</code> 声明层顺序，后者把 <code>* { margin: 0; padding: 0 }</code> 放进最低层的 <code>@layer reset</code>，防止未分层规则压过液态玻璃组件库的 <code>@layer utilities</code>。随后用 <code>window.matchMedia</code> 给 <code>&lt;html&gt;</code> 切换 <code>theme-day</code> / <code>theme-night</code>（不支持 <code>matchMedia</code> 时回退浅色），最后接入路由切换时的「旋涡」指针：<code>beforeEach</code> 给 <code>html</code> 加 <code>page-loading</code> 类，<code>afterEach</code> 延迟 400ms 移除，<code>router.onError</code> 立即清除。</p>
<pre><code class="language-ts">function applyThemeClass(isDark: boolean) {
  const root = document.documentElement
  root.classList.remove('theme-day', 'theme-night')
  root.classList.add(isDark ? 'theme-night' : 'theme-day')
}

if (window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  applyThemeClass(mq.matches)
  const onChange = (e: MediaQueryListEvent | MediaQueryList) =&gt;
    applyThemeClass('matches' in e ? e.matches : mq.matches)
  if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange as EventListener)
  else if (typeof mq.addListener === 'function') mq.addListener(onChange as any)
} else {
  applyThemeClass(false)
}

const app = createApp(App)

const clearLoadingCursor = () =&gt; document.documentElement.classList.remove('page-loading')
router.beforeEach(() =&gt; document.documentElement.classList.add('page-loading'))
router.afterEach(() =&gt; window.setTimeout(clearLoadingCursor, 400))
router.onError(clearLoadingCursor)</code></pre>

<h3>6. index.html 的 CSP 与 SEO</h3>
<p>安全策略是一行 meta，同时 <code>index.html</code> 还承担了静态 SEO：<code>description</code>、<code>keywords</code>、<code>canonical</code>（<code>https://www.continueyn.site</code>）、Open Graph、Twitter Card、<code>theme-color</code> 与 <code>color-scheme</code>，以及页面底部一段 <code>application/ld+json</code> 的 <code>Person</code> 结构化数据（含 <code>jobTitle</code>、<code>skills</code>、<code>knowsAbout</code> 和 <code>sameAs</code> 外链）。这些内容对爬虫是「首屏即可见」的，不需要等 JS 执行。</p>
<pre><code class="language-html">&lt;!--
  内容安全策略（GitHub Pages 无法设置 HTTP 响应头，只能用 meta 标签）：
  - script-src 限制为自身 + 加载动画内联脚本 + 诗词 SDK 的 CDN
  - connect-src 限制为自身 + Web3Forms / 今日诗词 API
  - img-src / connect-src 里的 blob: 是必须的：
    three.js GLTFLoader 会把 VRM 模型的内嵌贴图转成 blob: URL 再解码，缺了会报"模型加载失败"
  - style-src 需要 'unsafe-inline'（Vite 构建产物与 Vue 内联样式绑定）
--&gt;
&lt;meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://sdk.jinrishici.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; font-src 'self' data:; connect-src 'self' blob: https://api.web3forms.com https://v2.jinrishici.com; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests"&gt;</code></pre>

<h3>7. GitHub Actions 发布工作流</h3>
<p><code>.github/workflows/deploy.yml</code> 只有 <code>push main</code> 一个触发条件，单个 job 顺序执行检出、安装 Node、npm ci、构建、发布五步。<code>cache: npm</code> 复用 npm 下载缓存；发布步骤用内置的 <code>GITHUB_TOKEN</code> 推送到 <code>gh-pages</code> 分支，无需在仓库里配置任何额外 secret。</p>
<pre><code class="language-yaml">name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist</code></pre>

<h3>8. Docker 备选方案与图片压缩脚本</h3>
<p>Docker 侧的两份文件各司其职：<code>Dockerfile</code> 生成可独立运行的 preview 镜像；<code>docker-compose.yml</code> 覆盖 <code>command</code> 为 <code>npm run dev</code> 并挂载 <code>./src:/app/src</code>、<code>./public:/app/public</code>，同时设置 <code>NODE_ENV=development</code> 与 <code>CHICKID_INSECT=false</code>，容器名 <code>web_frontend</code>，端口映射 <code>5173:5173</code>，<code>restart: unless-stopped</code>。</p>
<pre><code class="language-dockerfile">FROM node:22-alpine

WORKDIR /app

COPY . .
RUN npm install
RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview"]</code></pre>
<p>图片脚本的核心是两趟 <code>imagemin</code> 处理：第一趟对 <code>*.png</code> / <code>*.jpg</code> 做有损压缩并写回同目录，第二趟把同一批源图转成 WebP；整个流程包在 <code>try/catch</code> 里，失败时只打印错误而不抛异常。</p>
<pre><code class="language-js">const imagesDir = path.join(process.cwd(), 'src', 'assets', 'images');
const outputDir = path.join(process.cwd(), 'src', 'assets', 'images');

async function optimizeImages() {
  try {
    const compressedImages = await imagemin([\`\${imagesDir}/*.{png,jpg}\`], {
      destination: outputDir,
      plugins: [
        imageminPngquant({ quality: [0.6, 0.8] }),
        imageminJpegtran({ quality: 80 })
      ]
    });
    console.log(\`已压缩 \${compressedImages.length} 张图片\`);

    const webpImages = await imagemin([\`\${imagesDir}/*.{png,jpg}\`], {
      destination: outputDir,
      plugins: [imageminWebp({ quality: 80 })]
    });
    console.log(\`已转换 \${webpImages.length} 张图片为WebP格式\`);
  } catch (error) {
    console.error('图片优化失败:', error);
  }
}

optimizeImages();</code></pre>
<p>至此整条链路闭环：源文件 → Vite 构建（类型检查 + 分包）→ 静态 <code>dist/</code> → GitHub Actions 发布到 <code>gh-pages</code> → 自定义域名 + CSP + hash 路由在浏览器里跑起来。没有一台服务器需要维护，所有「后端该做的事」都被拆解成了构建配置、托管平台能力和第三方服务。</p>`;export{e as default};
