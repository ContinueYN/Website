const e=`<p>在项目根目录敲下 <code>npm run dev</code>，终端里几行绿色输出之后本地地址 <code>http://localhost:5173/</code> 就可用了；改一行 <code>About.vue</code> 里的文案再保存，页面没有整页刷新，内容已经换了。这条每天都会走的链路其实分三段：npm 把 <code>vite</code> 这个裸命令变成进程，Vite 作为按需编译服务器把源码变成浏览器能执行的 ESM，最后一条常驻 WebSocket 把文件变更推回页面。这篇就用本仓库 <code>website_3.0</code> 的真实配置，把这三段逐层拆开。</p>

<h2>实现效果</h2>

<h3>终端里的启动输出</h3>
<p>执行 <code>npm run dev</code> 后，Vite 7.1.10 在本机约 1.2 秒就绪（启动日志里的 <code>ready in 1201 ms</code>），打印本地地址 <code>http://localhost:5173/</code>、一个局域网 Network 地址，以及两行 Vue DevTools 提示：可以另开窗口访问 <code>/__devtools__/</code>，或者在页面里按 <code>Alt(⌥)+Shift+D</code> 唤出面板。Network 地址能出现，是因为 <code>vite.config.ts</code> 把 <code>server.host</code> 显式设成了 <code>'0.0.0.0'</code>；端口固定为 <code>5173</code>，与 <code>preview</code> 的配置保持一致。</p>

<h3>浏览器里实际发生的四步</h3>
<ol>
<li>浏览器请求 <code>/</code>，拿到的是 <code>index.html</code> 本身：内容安全策略的 meta、加载遮罩的内联样式与内联脚本都照常执行，黑底白字的开场问候与诗句轮播先跑起来。</li>
<li>页面末尾的 <code>&lt;div id="app"&gt;&lt;/div&gt;</code> 后面只有一行模块脚本，指向 <code>/src/main.ts</code>。浏览器把它当作原生 ES 模块请求出去，Vite 返回转译后的 JS，脚本里再依次请求 <code>App.vue</code>、<code>router/index.ts</code> 等模块。</li>
<li>四个视图都是路由懒加载，只有路由命中时浏览器才去请求对应的 <code>/src/views/*.vue</code>。页脚的 3D 角色则不等路由：<code>main.ts</code> 一开始就调用 <code>preloadVrmModel()</code> 与 <code>prefetchViewerChunk()</code>，用低优先级把 <code>loli_web.glb</code> 与 Viewer chunk 提前拉下来。</li>
<li><code>createApp(App).use(router).mount('#app')</code> 执行后 Vue 接管 <code>#app</code>，首屏进入正常交互。</li>
</ol>

<h3>Network 面板里的请求形态</h3>
<p>dev 模式下的请求数明显多于“只有一个 bundle”，但每一条都能对得上源码：</p>
<table>
<thead>
<tr><th>请求 URL</th><th>返回内容</th><th>说明</th></tr>
</thead>
<tbody>
<tr><td><code>/src/main.ts</code></td><td>转译后的 JS，<code>Content-Type: text/javascript</code></td><td>裸依赖说明符已被改写成可访问的 URL</td></tr>
<tr><td><code>/node_modules/.vite/deps/vue.js?v=6b6c254c</code></td><td>预构建的 Vue 单文件 ESM</td><td><code>v</code> 是元数据里的 <code>browserHash</code></td></tr>
<tr><td><code>/src/views/NotFound.vue</code></td><td>组件主模块：脚本、内联 render、HMR 尾代码</td><td>路由懒加载命中时才请求</td></tr>
<tr><td><code>/src/views/NotFound.vue?vue&amp;type=style&amp;index=0&amp;scoped=58703ab4&amp;lang.css</code></td><td>样式模块</td><td>scoped id 与组件上的 <code>data-v-58703ab4</code> 对应</td></tr>
<tr><td><code>/@vite/client</code></td><td>HMR 客户端</td><td>Vite 自动注入，负责建立 WebSocket</td></tr>
<tr><td><code>/node_modules/aos/dist/aos.css</code></td><td>原样 CSS</td><td>CSS 文件不参与依赖预构建</td></tr>
</tbody>
</table>

<h3>改一行代码之后</h3>
<ul>
<li>只改 <code>&lt;template&gt;</code> 里的文字：Vite 把新的 render 函数推给浏览器，Vue 的 HMR 运行时调用 <code>rerender</code>，组件实例、滚动位置和其他组件的状态全部保留。</li>
<li>改 <code>&lt;script setup&gt;</code> 里的逻辑：走 <code>reload</code> 分支，该组件的定义被重新加载，但页面不整页刷新。</li>
<li>改 <code>src/styles/globals.css</code> 之类的样式：CSS 更新被直接应用，不会重新执行任何 JS。</li>
<li>改 <code>src/main.ts</code> 或 <code>index.html</code>：没有模块接受这次变更，Vite 退化成 <code>full-reload</code>，整页刷新。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<table>
<thead>
<tr><th>层面</th><th>真实配置 / 文件</th><th>作用</th></tr>
</thead>
<tbody>
<tr><td>包描述</td><td><code>"type": "module"</code>，<code>engines.node</code> 为 <code>^20.19.0 || &gt;=22.12.0</code></td><td>项目按 ESM 解释；Node 版本下限与 Vite 7 的要求一致</td></tr>
<tr><td>启动脚本</td><td><code>"dev": "vite"</code></td><td>解析到 devDependencies 中的 vite（声明 <code>^7.1.7</code>，实际安装 7.1.10）</td></tr>
<tr><td>框架插件</td><td><code>@vitejs/plugin-vue</code> 6.0.1</td><td>编译 <code>.vue</code> 单文件组件，dev 下注入 HMR 接受逻辑</td></tr>
<tr><td>调试插件</td><td><code>vite-plugin-vue-devtools</code> 8.0.3</td><td>插件内部固定 <code>apply: "serve"</code>，只在 dev 生效，构建时自动跳过</td></tr>
<tr><td>路径</td><td><code>base: '/'</code>、<code>resolve.alias['@']</code></td><td>自定义域名部署在根路径；<code>@</code> 指向 <code>./src</code></td></tr>
<tr><td>静态资源</td><td><code>assetsInclude: ['&#42;&#42;/*.vroid', '&#42;&#42;/*.vrm']</code></td><td>历史遗留的 VRM 扩展名；现在的 <code>.glb</code> 本就是 Vite 内置类型（<code>model/gltf-binary</code>）</td></tr>
<tr><td>服务地址</td><td><code>server</code> 与 <code>preview</code> 均为 <code>host: '0.0.0.0'</code>、<code>port: 5173</code></td><td>局域网可访问，Docker 端口映射也能通</td></tr>
</tbody>
</table>

<ul>
<li><strong>三条命令对应三种形态</strong>：<code>dev</code> 是按需编译服务器，产物只存在于开发服务器与内存里；<code>build</code> 才把 Rollup 产物写进 <code>dist/</code>；<code>preview</code> 只是把 <code>dist/</code> 当静态目录起一个本地服务，用来验证构建结果。所以 <code>preview</code> 与 <code>server</code> 共用 5173 端口和 <code>0.0.0.0</code>，而 <code>Dockerfile</code> 的 <code>CMD</code> 正好是 <code>npm run preview</code>。</li>
<li><strong>alias 与 tsconfig 的 paths 必须成对维护</strong>：<code>vite.config.ts</code> 里 <code>'@'</code> 指向 <code>./src</code>，<code>tsconfig.app.json</code> 里 <code>"@/*": ["./src/*"]</code>。少写一边，dev 能跑但编辑器或 <code>vue-tsc</code> 会报找不到模块，反之亦然。</li>
<li><strong>devtools 不需要按 mode 包一层条件</strong>：由插件自己的 <code>apply: "serve"</code> 控制生命周期，配置文件里直接写 <code>vueDevTools()</code> 即可。</li>
<li><strong>不配 <code>server.hmr</code></strong>：WebSocket 默认沿用页面的 host 和端口，配合 <code>host: '0.0.0.0'</code>，同一局域网里的手机访问 Network 地址时也能收到热更新。</li>
</ul>

<blockquote>dev 模式的核心取舍是把“编译”从启动时挪到请求时：冷启动几乎只付出一次依赖预构建的代价，首次打开某个页面时再付出该页面模块的编译代价。代价是浏览器发出的请求数增多，收益是启动与更新速度不再随项目规模线性增长。</blockquote>

<h2>原理拆解</h2>

<h3>第一步：npm 如何把 <code>vite</code> 变成可执行命令</h3>
<p><code>npm run dev</code> 的执行模型可以概括成三件事：读取 <code>package.json</code> 里 <code>scripts.dev</code> 的字符串；把当前项目及逐级父目录的 <code>node_modules/.bin</code> 前置进子进程的 <code>PATH</code>；再用 shell 执行这段命令字符串。所以 <code>vite</code> 并不是全局命令，它解析到了 <code>node_modules/.bin/vite</code>。</p>
<p>npm 安装依赖时会为每个包的 <code>bin</code> 字段生成启动垫片。本项目在 Windows 上，<code>node_modules/.bin</code> 里同时有 <code>vite</code>（sh 脚本，供 Git Bash 使用）、<code>vite.cmd</code> 与 <code>vite.ps1</code> 三份；sh 版本只做一件事：算出自脚本所在目录，然后 <code>exec node "$basedir/../vite/bin/vite.js" "$@"</code>。</p>
<p>同理，<code>npm run build</code> 里的 <code>run-p</code>、<code>type-check</code> 里的 <code>vue-tsc</code>，也都是靠这份 <code>.bin</code> 目录被找到，它们分别来自 devDependencies 中的 <code>npm-run-all2</code> 与 <code>vue-tsc</code>。真正被执行的 <code>node_modules/vite/bin/vite.js</code> 第一件事是记录 <code>global.__vite_start_time = performance.now()</code>，终端里的 <code>ready in 1201 ms</code> 就是拿它算的差值；不带子命令时默认走 <code>dev</code>。</p>

<h3>第二步：配置文件如何被加载</h3>
<p><code>vite.config.ts</code> 里的 <code>defineConfig</code> 只是返回原对象的类型辅助函数，不产生任何运行时魔法。加载过程是：Vite 用 esbuild 把配置文件及其相对依赖打成一个 ESM 包再 <code>import</code>，打包时会保留 <code>import.meta.url</code> 的原始语义，所以配置里可以放心写 <code>fileURLToPath(new URL('./src', import.meta.url))</code>。用 <code>import.meta.url</code> 而不是 <code>process.cwd()</code> 的好处是路径相对配置文件自身解析，从任何目录启动都得到同一个绝对路径。也因为 <code>package.json</code> 声明了 <code>"type": "module"</code>，配置以 ESM 输出，与 Node 的模块规则一致。</p>

<h3>第三步：dev 服务器不是打包器，而是“按需编译 + 改写 import”</h3>
<p>传统打包器在启动阶段就把整个依赖图打完包，改一个文件的重新打包成本与项目规模成正比。Vite 反过来：启动时只把 <code>index.html</code> 当入口扫描一遍（顺便发现需要预构建的依赖），再起一个 HTTP 服务器与文件监听；编译推迟到浏览器真正发出请求的那一刻。这也解释了为什么 three.js、GSAP、1 MB 的博客数据不会拖慢冷启动——首屏根本没请求它们。</p>
<p>但浏览器原生 ESM 有两个限制，必须由 dev 服务器在返回每个模块时补齐：</p>
<ol>
<li><strong>裸模块名无法解析</strong>。浏览器只认相对 URL、绝对路径 URL 与完整 URL，<code>import { createApp } from 'vue'</code> 这种写法在浏览器里直接报错。Vite 在转译时把说明符重写成可访问的 URL。</li>
<li><strong>TypeScript 与 <code>.vue</code> 浏览器读不懂</strong>。TS 由 esbuild 擦除类型后输出 ESM，<code>.vue</code> 由插件编译成 JS。这两步都只做转译、不做类型检查，所以类型错误不会拦住 dev 服务器（构建时如何兜住，下一篇再讲）。</li>
</ol>
<p>具体改写规则很简单：裸依赖指向 <code>node_modules/.vite/deps</code> 里的预构建文件并带 <code>?v=browserHash</code>；相对路径补全为以 <code>/src</code> 开头的绝对路径并补上扩展名（<code>./router</code> 会变成 <code>/src/router/index.ts</code>）；<code>@/</code> 别名先按 alias 替换；CSS 这类非 JS 依赖则保持在 <code>node_modules</code> 下的原路径。</p>

<h3>依赖预构建：为什么会有 <code>node_modules/.vite/deps</code></h3>
<p>不少依赖是 CommonJS 或有大量内部模块（three 就是典型），如果让浏览器逐个请求，会瞬间产生成百上千个请求，还会撞上 CJS 互操作问题。Vite 的做法是预构建：首次启动或依赖变化时用 esbuild 把每个依赖入口打成单个 ESM 文件，写到项目内的 <code>node_modules/.vite/deps</code>。</p>
<p>本机缓存目录的 <code>_metadata.json</code> 里，<code>optimized</code> 字段正好列了 15 个条目，与项目实际用到的依赖一一对应：<code>vue</code>、<code>vue-router</code>、<code>lucide-vue-next</code>、<code>aos</code>、<code>gsap</code> 及其 <code>ScrollTrigger</code>、<code>MotionPathPlugin</code>，<code>three</code> 与 <code>three/webgpu</code>、<code>three/tsl</code>、<code>three/addons/...</code> 子路径，<code>@pixiv/three-vrm</code>，以及 Contact 里按需加载的 <code>@techglint/liquid-glass-vue</code>。其中 <code>aos</code> 的 <code>needsInterop: true</code> 就是“这是 CJS 包、被包了一层 ESM 互操作”的标记。</p>
<p>元数据还记录了 <code>hash</code>、<code>configHash</code>、<code>lockfileHash</code>、<code>browserHash</code>。依赖 URL 上的 <code>?v=6b6c254c</code> 正是 <code>browserHash</code>：依赖没变，URL 不变，浏览器可以放心缓存；依赖或配置变了，hash 随之变化，旧页面手里的旧 URL 会得到 <code>504 Outdated Optimize Dep</code>（我实测请求 <code>vue.js?v=deadbeef</code> 返回的就是 504），客户端据此整页刷新去拿新的依赖图。</p>

<h3>源码模块的缓存：no-cache + ETag</h3>
<p>源码模块不能像依赖那样用长期缓存，否则改了代码浏览器还拿旧的。dev 服务器对 <code>/src/&#42;&#42;</code> 的响应带 <code>Cache-Control: no-cache</code> 和一个按内容生成的弱 ETag（例如 <code>W/"135b-…"</code>）。浏览器再次请求时带上 <code>If-None-Match</code>，内容没变就返回 304 且不带响应体。我实测对同一个 URL 带上该 ETag 再请求，返回的正是 304：既省掉重复传输，又保证改动立刻可见。</p>

<h3>第四步：<code>.vue</code> 被拆成主模块与样式子请求</h3>
<p><code>@vitejs/plugin-vue</code> 把单文件组件拆成若干虚拟模块按请求分别编译：主请求（<code>/src/views/NotFound.vue</code>）里是 <code>&lt;script setup&gt;</code> 编译出的 <code>_sfc_main</code> 加模板编译出的 render 函数。<code>&lt;style scoped&gt;</code> 则被转成一个子请求 <code>...?vue&amp;type=style&amp;index=0&amp;scoped=58703ab4&amp;lang.css</code>，由浏览器当模块导回；Vite 以 JS 模块形式返回样式，所以样式也能单独热更新。主模块尾部会挂上 <code>__scopeId: "data-v-58703ab4"</code> 与 <code>__file</code>，对应模板节点上的 scoped 属性。</p>
<p>同时，devtools 插件通过 <code>vite-plugin-vue-inspector</code> 往模板节点注入 <code>data-v-inspector="src/views/NotFound.vue:4:5"</code> 这样的属性，点页面元素就能定位到源码行列，这就是 DevTools 点选定位能工作的原因。</p>

<h3>第五步：HMR 的完整回路</h3>
<p>HMR 的物理通道是一条 WebSocket：<code>/@vite/client</code> 被注入到页面，建立 <code>ws://主机:端口/?token=…</code> 连接，子协议名是 <code>vite-hmr</code>。本项目没有配置 <code>server.hmr</code>，连接地址默认取页面的 host 与端口。</p>
<ol>
<li><strong>文件被保存</strong>：文件监听触发，Vite 在模块图里定位被修改的模块 id。</li>
<li><strong>向上寻找边界</strong>：沿着 import 的反向关系找“接受更新”的模块——自接受模块（<code>isSelfAccepting</code>），或其导入者调用了 <code>import.meta.hot.accept</code>。Vue 组件是典型的自接受模块，<code>main.ts</code> 和 <code>index.html</code> 不是。</li>
<li><strong>服务端推送</strong>：找到边界就广播 <code>{ type: "update", updates }</code>，每条 update 含 <code>path</code>、<code>acceptedPath</code>、<code>timestamp</code>、<code>firstInvalidatedBy</code>，终端同时打印 <code>hmr update /src/components/About.vue</code>；找不到边界则广播 <code>{ type: "full-reload" }</code>。</li>
<li><strong>客户端拉取新模块</strong>：<code>fetchUpdate</code> 以 <code>acceptedPath?t=timestamp</code> 的形状重新导入模块，时间戳保证绕过浏览器缓存，拿到新导出后执行 accept 回调。</li>
<li><strong>Vue 运行时接管</strong>：回调里区分 <code>_rerender_only</code>，只有模板变化时调 <code>rerender</code> 更换 render 函数，否则调 <code>reload</code> 重载组件定义。</li>
</ol>
<p>至于为什么热更新后全局状态还在：主题监听（<code>window.matchMedia</code>）、路由守卫（<code>router.beforeEach/afterEach</code>）都写在 <code>src/main.ts</code> 顶层，而 <code>main.ts</code> 不是自接受模块。改组件文件时更新在组件处被接受，<code>main.ts</code> 不会重新执行，所以路由实例、主题状态以及 <code>page-loading</code> 类都不受影响。</p>

<h2>代码讲解</h2>

<h3>package.json：脚本与版本约束</h3>
<pre><code class="language-json">{
  "name": "website",
  "private": true,
  "type": "module",
  "engines": {
    "node": "^20.19.0 || &gt;=22.12.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "run-p type-check \\"build-only {@}\\" --",
    "preview": "vite preview"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^6.0.1",
    "vite": "^7.1.7",
    "vite-plugin-vue-devtools": "^8.0.2"
  }
}</code></pre>
<p><code>"type": "module"</code> 让整个包的 JS 文件按 ESM 解释，这正是 <code>vite.config.ts</code> 里能用 <code>import.meta.url</code> 的前提。<code>engines.node</code> 写的是 Vite 7 的准入范围，README 里“Node.js ≥ 20.19 或 ≥ 22.12”就是从这里来的。<code>"dev": "vite"</code> 之所以能直接写出包名，靠的是下面这个垫片。</p>

<h3>node_modules/.bin/vite：把包名变成命令的垫片</h3>
<pre><code class="language-bash">basedir=$(dirname "$(echo "$0" | sed -e 's,\\\\,/,g')")
# 中间是通过 cygpath 做的路径转换（Git Bash 下把 /c/... 换成 C:/...，此处略）

if [ -x "$basedir/node" ]; then
  exec "$basedir/node"  "$basedir/../vite/bin/vite.js" "$@"
else 
  exec node  "$basedir/../vite/bin/vite.js" "$@"
fi</code></pre>
<p>这就是 <code>node_modules/.bin/vite</code> 去掉首行 <code>#!/bin/sh</code> 后的主体。它先定位自身目录（同目录没有 <code>node</code> 时回退到 <code>PATH</code> 上的 <code>node</code>），再以 <code>exec</code> 把参数原样交给 <code>vite/bin/vite.js</code>。所以 <code>npm run dev -- --port 3000</code> 附加的参数，最终会出现在 <code>vite.js</code> 的 <code>process.argv</code> 里。</p>

<h3>vite.config.ts：与 dev 服务器相关的全部配置</h3>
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
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  preview: {
    host: '0.0.0.0',
    port: 5173
  },
})</code></pre>
<p><code>base: '/'</code> 同时作用于 dev 与 build：dev 下资源 URL 以 <code>/</code> 为前缀，构建后 HTML 里的资源路径也是 <code>/assets/...</code>。<code>plugins</code> 里两个插件各管一件事：<code>vue()</code> 负责 SFC 编译与 HMR accept 代码生成，<code>vueDevTools()</code> 在 dev 下挂载 <code>/__devtools__/</code> 中间件并往页面注入调试客户端；它带 <code>apply: "serve"</code>，所以 <code>npm run build</code> 时自动不生效，配置文件里不需要再写 <code>mode</code> 判断。原文件在 <code>preview</code> 之后还有 <code>build.rollupOptions.output.manualChunks</code>，那部分留到构建篇再讲。<code>assetsInclude</code> 是给 VRM 扩展名补的“静态资源”声明——现在仓库里是自建的 <code>loli_web.glb</code>，而 <code>.glb</code> 属于 Vite 内置的资源类型，所以这里已经只是兼容保留。</p>

<h3>index.html：真正的入口只是两行</h3>
<pre><code class="language-html">&lt;body&gt;
    &lt;!-- 加载动画覆盖层（黑底白字）与内联脚本：在模块脚本之前同步执行 --&gt;
    &lt;div id="loadback"&gt;
        ...
    &lt;/div&gt;
    &lt;div id="app"&gt;&lt;/div&gt;
    &lt;script type="module" src="/src/main.ts"&gt;&lt;/script&gt;
&lt;/body&gt;</code></pre>
<p>Vite 把 <code>index.html</code> 当入口：dev 下会在返回 HTML 时注入 <code>/@vite/client</code> 的模块脚本，并把这里指向 <code>/src/main.ts</code> 的模块请求交给编译管线。内联的加载遮罩脚本位于模块脚本之前且是同步脚本，所以开场欢迎语一定先于 Vue 应用出现；<code>type="module"</code> 自带 defer 语义，不会阻塞解析。</p>

<h3>src/main.ts：启动顺序决定了什么能热更新</h3>
<pre><code class="language-ts">import '@/styles/layers.css'
import '@/styles/globals.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { shouldSkipCluster } from './utils/clusterGate'
import 'aos/dist/aos.css'

const app = createApp(App)

const rootEl = document.documentElement
const clearLoadingCursor = () =&gt; rootEl.classList.remove('page-loading')
router.beforeEach(() =&gt; {
  rootEl.classList.add('page-loading')
})
router.afterEach(() =&gt; {
  window.setTimeout(clearLoadingCursor, 400)
})
router.onError(clearLoadingCursor)

app.use(router)
app.mount('#app')</code></pre>
<p>两条 CSS 的导入顺序是刻意的：<code>layers.css</code> 先声明 <code>@layer</code> 次序，<code>globals.css</code> 排在最后。<code>main.ts</code> 里还有主题初始化：用 <code>window.matchMedia('(prefers-color-scheme: dark)')</code> 取系统主题并监听 <code>change</code>，给 <code>documentElement</code> 挂 <code>theme-night</code> 或 <code>theme-day</code>。路由钩子则给 <code>&lt;html&gt;</code> 加 <code>page-loading</code> 类切换全站加载指针，<code>afterEach</code> 延迟 400ms 移除，盖住异步组件加载与淡入淡出的空档。这些逻辑都写在模块顶层，也解释了为什么热更新组件时它们不会被重跑。</p>

<h3>一个单文件组件：三个块，三条请求</h3>
<pre><code class="language-html">&lt;template&gt;
  &lt;div class="not-found" :class="{ 'dark': isDark }"&gt;
    ...
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { useTheme } from '../composables/useTheme'
const { isDark, toggleTheme } = useTheme()
&lt;/script&gt;

&lt;style scoped&gt;
.not-found { min-height: 100vh; background: var(--bg-primary); transition: background-color 0.3s ease; }
&lt;/style&gt;</code></pre>
<p><code>src/views/NotFound.vue</code> 是结构最干净的例子：没有 <code>lang="ts"</code>，模板在 dev 下内联编译进主模块，样式块变成前面提到的那条 <code>?vue&amp;type=style…</code> 子请求。如果你打开 <code>/src/views/NotFound.vue</code> 的响应，会看到 <code>_sfc_main</code>、<code>_sfc_render</code>、<code>__scopeId</code>、<code>__file</code> 和一段 HMR 尾代码。</p>

<h3>说明符改写：源码与 dev 响应对照</h3>
<pre><code class="language-ts">// 源码 src/main.ts（节选）
import '@/styles/layers.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'aos/dist/aos.css'
import { preloadVrmModel, prefetchViewerChunk } from './utils/vrmPreload'

// dev server 实际返回（节选）
import "/src/styles/layers.css";
import { createApp } from "/node_modules/.vite/deps/vue.js?v=6b6c254c";
import App from "/src/App.vue";
import router from "/src/router/index.ts";
import "/node_modules/aos/dist/aos.css";
import { preloadVrmModel, prefetchViewerChunk } from "/src/utils/vrmPreload.ts";</code></pre>
<p>六行 import 覆盖了全部四类改写：<code>@/</code> 别名被替换并以 <code>/src</code> 开头；裸依赖 <code>vue</code> 指向预构建文件并带 <code>browserHash</code>；相对路径 <code>./App.vue</code> 被规范成项目绝对路径，<code>./router</code> 还补上了目录下的 <code>index.ts</code>；<code>aos/dist/aos.css</code> 不是 JS 依赖，保留在 <code>node_modules</code> 原路径下由浏览器直接作为 CSS 模块导入。</p>

<h3>dev 响应里的 HMR 尾代码</h3>
<pre><code class="language-ts">import "/src/views/NotFound.vue?vue&amp;type=style&amp;index=0&amp;scoped=58703ab4&amp;lang.css"

_sfc_main.__hmrId = "58703ab4"
typeof __VUE_HMR_RUNTIME__ !== 'undefined' &amp;&amp; __VUE_HMR_RUNTIME__.createRecord(_sfc_main.__hmrId, _sfc_main)
import.meta.hot.on('file-changed', ({ file }) =&gt; {
  __VUE_HMR_RUNTIME__.CHANGED_FILE = file
})
import.meta.hot.accept(mod =&gt; {
  if (!mod) return
  const { default: updated, _rerender_only } = mod
  if (_rerender_only) {
    __VUE_HMR_RUNTIME__.rerender(updated.__hmrId, updated.render)
  } else {
    __VUE_HMR_RUNTIME__.reload(updated.__hmrId, updated)
  }
})</code></pre>
<p>这段是 dev server 返回 <code>NotFound.vue</code> 时末尾的真实代码（省略了 source map 与导出包装）。它把三件事串了起来：样式块作为子模块导入；用 <code>__hmrId</code> 在 Vue 运行时里登记组件记录；调用 <code>import.meta.hot.accept</code> 声明“这个模块自己接受更新”。因为声明了自接受，client 收到 <code>update</code> 消息后拉开新模块、执行这个回调，Vue 就能在不刷新页面的前提下换上新的 render 或组件定义——整条链路到这里闭环。</p>`;export{e as default};
