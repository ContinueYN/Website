const e=`<p>本地敲下 <code>npm run build</code>，<code>dist/</code> 里多出一份带 hash 的静态站点；把改动 push 到 <code>main</code>，GitHub Actions 在云端再跑一遍同样的命令，然后把 <code>./dist</code> 推到 <code>gh-pages</code> 分支，<code>https://www.continueyn.site</code> 随之更新。本地与线上的分界其实是三段：把类型错误拦下来的 <code>vue-tsc --build</code>、把模块图切成 chunk 并加上内容 hash 的 Rollup 打包、以及把产物交给静态托管并把域名、缓存、回退路径都对齐的交付环节。这篇按这三段讲清 <code>website_3.0</code> 的构建与发布链路。</p>

<h2>实现效果</h2>

<h3>一条命令，两个任务并行</h3>
<p><code>npm run build</code> 实际执行的是 <code>run-p type-check "build-only {@}" --</code>，于是终端里同时出现两路输出：一路是 <code>vue-tsc --build</code>，通过时安静无输出，有错时按文件列出行号与错误码；另一路是 <code>vite build</code>，依次打印 <code>transforming</code>、<code>rendering chunks</code>、<code>computing gzip size</code>，最后列出每个产物的体积并以 <code>built in …</code> 收尾。任何一路非零退出，整条命令就以非零码结束。想只做其中一件事也很方便：<code>npm run build-only</code> 只打包，<code>npm run type-check</code> 只查类型。</p>

<h3>dist 目录里有什么</h3>
<p>当前产物根目录只有四样东西：<code>index.html</code>（约 14.3 KB，保留源 HTML 的 SEO 与加载遮罩，只替换资源引用）、<code>assets/</code>（31 个文件）、<code>favicon.ico</code>，以及从 <code>public/</code> 原样复制过来的 <code>CNAME</code>（内容为 <code>www.continueyn.site</code>）。<code>dist/index.html</code> 中对入口与公共库的引用长这样：入口脚本 <code>&lt;script type="module" crossorigin src="/assets/index-RCx7sUbx.js"&gt;</code>，三行 <code>&lt;link rel="modulepreload"&gt;</code> 指向 <code>vendor</code>、<code>lucide</code>、<code>aos</code>，以及一行 <code>&lt;link rel="stylesheet"&gt;</code> 指向提取出的入口 CSS。modulepreload 让浏览器在入口执行之前就并行下载这三个库，不必等 JS 解析到 <code>import</code> 才发现它们。</p>
<table>
<thead>
<tr><th>产物文件</th><th>未压缩大小</th><th>来自哪里</th></tr>
</thead>
<tbody>
<tr><td><code>index-RCx7sUbx.js</code></td><td>305.5 KB</td><td>入口：<code>main.ts</code> 与 <code>App.vue</code> 静态引入的首页各组件</td></tr>
<tr><td><code>vendor-1DyqL0BI.js</code></td><td>75.7 KB</td><td><code>manualChunks.vendor</code>：<code>vue</code></td></tr>
<tr><td><code>lucide-DwW-B9o2.js</code></td><td>6.6 KB</td><td><code>manualChunks.lucide</code>：只含实际 import 的那几个图标</td></tr>
<tr><td><code>aos-B5LL9sPA.js</code></td><td>14.2 KB</td><td><code>manualChunks.aos</code></td></tr>
<tr><td><code>index-D-aPl2Ib.css</code></td><td>104.4 KB</td><td>入口样式：<code>layers.css</code>、<code>globals.css</code>、<code>aos.css</code> 与首屏组件样式</td></tr>
<tr><td><code>Home-*.js</code> / <code>Blog-*.js</code> / <code>BlogPost-*.js</code> / <code>NotFound-*.js</code></td><td>1.0 / 4.0 / 7.4 / 1.0 KB</td><td>四条路由懒加载产生的视图 chunk，各自带同名 CSS</td></tr>
<tr><td><code>useBlogPosts-DqaxpXMn.js</code></td><td>1062.3 KB</td><td>Blog 与 BlogPost 共享，内含约 1.07 MB 的 <code>blogPosts.json</code></td></tr>
<tr><td><code>clusterIntro-iND51qUw.js</code></td><td>609.6 KB</td><td><code>ClusterIntro.vue</code> 里 <code>await import('../utils/clusterIntro')</code>，含 <code>three/webgpu</code> 与 <code>three/tsl</code></td></tr>
<tr><td><code>VRoidViewer-DGmvY-h9.js</code> / <code>.css</code></td><td>399.7 KB / 8.9 KB</td><td><code>Footer.vue</code> 的 <code>defineAsyncComponent(() =&gt; import('./VRoidViewer.vue'))</code></td></tr>
<tr><td><code>index-DO1pxBzh.js</code> / <code>style-JARD439b.css</code></td><td>323.5 KB / 41.6 KB</td><td><code>Contact.vue</code> 动态 import 的液态玻璃组件库与样式（后者首行即 <code>--liquid-glass-css:1</code>）</td></tr>
<tr><td><code>three.core-DfasspJs.js</code> / <code>runtime-Dk2EXLjt-B8ay6LG2.js</code></td><td>240.0 KB / 20.8 KB</td><td>3D 与动态 import 相关的共享块</td></tr>
</tbody>
</table>
<p>这些数字背后是两条规律：入口 chunk 里只有首屏真正用到的代码，其余都被动态 import 切成按需加载的块；共享模块不会重复进两份，比如 <code>useBlogPosts.ts</code> 里 <code>import blogPostsData from '../data/blogPosts.json'</code> 被 Blog 与 BlogPost 同时引用，最终只落在一个 1 MB 的共享块里，而且 JSON 被输出成 <code>JSON.parse(…)</code> 形式的字面量（文件开头就是 <code>const a=JSON.parse(…)</code>），解析比对象字面量更快。</p>

<h3>push 之后发生的事</h3>
<p>把提交推到 <code>main</code> 后，工作流 <code>Deploy to GitHub Pages</code> 被触发：检出代码 → 装 Node 20 并恢复 npm 缓存 → <code>npm ci</code> → <code>npm run build</code> → 用 <code>peaceiris/actions-gh-pages@v4</code> 把 <code>./dist</code> 发布到 <code>gh-pages</code> 分支。整个过程约几分钟，不需要本地开着任何东西。因为 <code>public/CNAME</code> 被复制进 <code>dist</code>，<code>gh-pages</code> 分支根目录同样带着这份 CNAME，GitHub Pages 据此把站点绑定到自定义域名，并从根路径提供 <code>/assets/…</code>。</p>

<h3>备选的 Docker 交付</h3>
<p>仓库里还有一套不依赖 Pages 的容器方案。<code>Dockerfile</code> 基于 <code>node:22-alpine</code>，<code>COPY . .</code> 之后执行 <code>npm install</code> 与 <code>npm run build</code>，暴露 5173 端口，默认命令是 <code>npm run preview</code>，也就是把镜像内已构建好的 <code>dist/</code> 用静态服务跑起来。<code>docker-compose.yml</code> 则在构建镜像后覆盖了启动命令：<code>command: npm run dev</code>，并把 <code>./src</code>、<code>./public</code> 挂进容器，设 <code>NODE_ENV=development</code> 与 <code>CHICKID_INSECT=false</code>，容器名 <code>web_frontend</code>、端口映射 <code>5173:5173</code>、<code>restart: unless-stopped</code>、自建 bridge 网络 <code>website_net</code>。这是给“在自己服务器上开发或临时演示”准备的一套，真正上线仍以 Pages 为主。两套方式能共用一个端口，靠的正是 <code>server</code>/<code>preview</code> 都监听 <code>0.0.0.0:5173</code>。</p>

<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead>
<tr><th>阶段</th><th>工具与版本</th><th>输入 → 输出</th><th>是否检查类型</th></tr>
</thead>
<tbody>
<tr><td>类型检查</td><td><code>vue-tsc</code> 3.1.1（<code>typescript</code> ~5.9.0）</td><td><code>src/</code>、<code>env.d.ts</code>、三份 tsconfig → 不产出文件，只写 tsbuildinfo</td><td>是</td></tr>
<tr><td>打包</td><td><code>vite</code> 7.1.10（Rollup + esbuild）</td><td><code>index.html</code> + <code>src/</code> + <code>public/</code> → <code>dist/</code></td><td>否</td></tr>
<tr><td>本地预览</td><td><code>vite preview</code></td><td><code>dist/</code> → <code>http://localhost:5173/</code></td><td>否</td></tr>
<tr><td>CI 发布</td><td>Actions + <code>peaceiris/actions-gh-pages@v4</code></td><td><code>main</code> → <code>gh-pages</code> 分支</td><td>由 <code>npm run build</code> 决定</td></tr>
<tr><td>容器交付</td><td>Docker（<code>node:22-alpine</code>）</td><td>仓库 → 镜像；compose 下跑 dev，单独 run 镜像跑 preview</td><td>构建时由 <code>npm run build</code> 决定</td></tr>
</tbody>
</table>
<ul>
<li><strong>类型检查与打包并行，因为互不写对方要读的东西</strong>：<code>vue-tsc</code> 只读源码、tsconfig 与 <code>node_modules</code> 里的类型声明，写出的 tsbuildinfo 在 <code>node_modules/.tmp</code>；<code>vite build</code> 读同样的源码却只写 <code>dist/</code>。两者没有写冲突，串行执行只会让等待时间相加，所以用 <code>npm-run-all2</code> 的 <code>run-p</code> 并行启动。</li>
<li><strong>并行不改变失败语义</strong>：<code>run-p</code> 默认在任一子任务以非零码结束时终止其余子任务（POSIX 下发 <code>SIGTERM</code>，Windows 下用 <code>taskkill /F /T</code>），并且自身也以非零码退出。项目没有加 <code>--continue-on-error</code>，所以类型错了构建就会被中断，npm 退出码非零 → CI 的 Build 步骤失败 → 后续 Deploy 步骤不会执行。</li>
<li><strong><code>build</code> 与 <code>build-only</code> 拆成两个脚本</strong>：<code>build</code> 是带类型检查的完整构建，CI 用它；<code>build-only</code> 只跑 <code>vite build</code>，本地改样式时快速出包用。<code>{@}</code> 是 npm-run-all 的参数占位符，会把 <code>npm run build</code> 后面附加的参数转发给它，末尾的 <code>--</code> 表示选项到此结束。</li>
<li><strong>分块策略是“静态归入口、公用归 manualChunks、异步归动态 import”</strong>：三组人工分组只覆盖最稳定、复用最多的库；其余切分全部由 Rollup 依据 import 关系自动完成，不需要手工维护清单。</li>
<li><strong>CI 用 <code>npm ci</code> 而不是 <code>npm install</code></strong>：前者严格按 <code>package-lock.json</code> 安装、拒绝改动 lock、lock 与 <code>package.json</code> 不一致时直接失败；后者会按 semver 范围解析并可能改写 lock。CI 需要的是可复现。</li>
</ul>

<h2>原理拆解</h2>

<h3>为什么必须有 vue-tsc：打包器只转译，不检查</h3>
<p>Vite 在 build 阶段用 esbuild 把 TypeScript 与 <code>.vue</code> 转成 JS，这一步的本质是“逐文件擦除类型”：<code>interface</code>、类型标注、泛型参数在输出里全部消失，esbuild 不会跨文件推断类型是否匹配，也不会检查模板里的绑定是否存在。速度正来自这种“不检查”，但代价是类型错误不会被 <code>vite build</code> 发现，可能一路带到线上才炸。所以类型把关必须由独立进程完成：<code>vue-tsc</code> 在 TypeScript 编译器之上加了 <code>.vue</code> 支持，把 SFC 的脚本与模板一起纳入类型系统，<code>--build</code> 则对应 <code>tsc --build</code> 的项目引用模式。</p>

<h3>三个 tsconfig 的分工</h3>
<p>根目录的 <code>tsconfig.json</code> 是一份“解决方案”文件：<code>"files": []</code> 表示它自己不编译任何文件，只用 <code>references</code> 指向两个子项目。这种结构把同一仓库里的两类运行环境隔开：</p>
<ul>
<li><code>tsconfig.app.json</code> 管应用代码。它继承 <code>@vue/tsconfig/tsconfig.dom.json</code>（那套配置开启 <code>strict</code>、<code>noEmit</code>、<code>verbatimModuleSyntax</code>、<code>noUncheckedIndexedAccess</code>、<code>moduleResolution: "bundler"</code>、<code>resolveJsonModule</code>，并把 <code>lib</code> 限定为 ES2020 + DOM、<code>types</code> 设为空数组，避免 Node 的全局类型污染浏览器代码）。<code>include</code> 是 <code>env.d.ts</code> 加 <code>src</code> 下的所有文件，<code>paths</code> 里把 <code>@/*</code> 映射到 <code>./src/*</code>，与 Vite 的 alias 保持一致。</li>
<li><code>tsconfig.node.json</code> 管在 Node 里运行的文件：<code>vite.config.*</code>、<code>vitest.config.*</code>、<code>cypress.config.*</code>、<code>eslint.config.*</code> 等。它继承 <code>@tsconfig/node22</code>，<code>types</code> 只留 <code>node</code>，模块解析同样是 Bundler，这样 <code>vite.config.ts</code> 里 <code>import { fileURLToPath, URL } from 'node:url'</code> 才有类型。</li>
</ul>
<p>两个子项目都把 <code>tsBuildInfoFile</code> 指向 <code>node_modules/.tmp/</code> 下的 <code>tsconfig.app.tsbuildinfo</code> 与 <code>tsconfig.node.tsbuildinfo</code>（构建后这两个文件确实存在）。<code>--build</code> 模式据此做增量：第二次执行时只重新检查受影响的文件，这也是为什么本地 <code>npm run build</code> 里的类型检查通常几乎瞬间完成。把 tsbuildinfo 放进 <code>node_modules</code> 的好处是不会污染仓库，<code>.gitignore</code> 里另有一行 <code>*.tsbuildinfo</code> 兜底。</p>

<h3>env.d.ts：给类型系统和打包器搭桥</h3>
<p><code>src</code> 里到处是 <code>import App from './App.vue'</code>，但 TypeScript 只认识 <code>.ts</code>，所以 <code>env.d.ts</code> 用 <code>declare module '*.vue'</code> 把任意 <code>.vue</code> 文件声明成一个 <code>DefineComponent</code>，让这些导入有类型可依。文件后半段是几组 <code>declare module</code>：<code>three/webgpu</code>、<code>three/tsl</code> 与两个 <code>three/addons/…</code> 子路径，因为项目没有安装 <code>@types/three</code>，这些子路径一律按 <code>any</code> 处理，与 <code>import * as THREE from 'three'</code> 的既有行为保持一致。最后是 <code>ImportMetaEnv</code> 扩展，声明了一个可选的 <code>VITE_WEB3FORMS_ACCESS_KEY</code>（<code>Contact.vue</code> 通过 <code>import.meta.env</code> 读取它；这里只声明变量名与类型，真实值放在本地环境变量里，不写进仓库）。<code>tsconfig.app.json</code> 把 <code>env.d.ts</code> 列进 <code>include</code> 是必要的，否则这些声明不生效。</p>

<h3>Rollup 如何把模块图切成这些 chunk</h3>
<p><code>vite build</code> 以 <code>index.html</code> 为入口：Vite 解析 HTML 里的模块脚本与样式链接，把 <code>src/main.ts</code> 交给 Rollup 作为 JS 入口，然后沿 import 关系建图。切分规则可以用本项目的产物验证：</p>
<ol>
<li><strong>静态 import 进入口或手动分组</strong>。<code>main.ts</code> 与 <code>App.vue</code> 静态引入的组件落进入口 chunk；<code>manualChunks</code> 里的 <code>vue</code>、<code>lucide-vue-next</code>、<code>aos</code> 被强制拆成独立文件。它们既被入口引用也被异步块引用，单独成块后只需下载一次，内容不变时 hash 不变，可以长期缓存。lucide 只有 6.6 KB，说明未被 import 的图标已被 tree-shaking 去掉。</li>
<li><strong>动态 import 自动成块</strong>。<code>router/index.ts</code> 里四个 <code>() =&gt; import('../views/X.vue')</code> 让每个视图成为独立 chunk；<code>Footer.vue</code> 的 <code>defineAsyncComponent</code> 拆出 <code>VRoidViewer</code>；<code>ClusterIntro.vue</code> 的 <code>await import('../utils/clusterIntro')</code> 拆出 609.6 KB 的 <code>clusterIntro</code>。其中 <code>Home.vue</code> 只有 1.0 KB，因为它只是对 Header、Hero、About 等组件的组合，而这些组件同时被 <code>App.vue</code> 静态引入，真正的大头都落在入口 chunk 里。</li>
<li><strong>被多个异步块共享的模块单独成块</strong>。<code>useBlogPosts.ts</code> 同时被 Blog 与 BlogPost 引用，Rollup 不会复制两份，而是提升为共享 chunk <code>useBlogPosts-*.js</code>，由两边各自 import。</li>
<li><strong>CSS 按 chunk 提取</strong>。入口 CSS 汇总为 <code>index-D-aPl2Ib.css</code>；每个异步视图带自己的 CSS（如 <code>BlogPost-DCHlR5j7.css</code>），借助 Rollup 的 CSS 加载映射在 chunk 加载时一并注入，未访问的页面不会下载它们的样式。</li>
<li><strong>文件名带内容 hash</strong>。<code>index-RCx7sUbx.js</code> 里的 <code>RCx7sUbx</code> 由内容计算：文件内容不变名字就不变，浏览器可放心缓存；内容一变 URL 就变，旧缓存自然失效。<code>dist/index.html</code> 每次构建都会重写，引用永远指向最新文件名。顺带一提，GitHub Pages 给静态文件的默认缓存只有 <code>max-age=600</code>，十分钟，配合内容 hash 已经足够。</li>
</ol>

<h3>base、hash 路由与 CNAME：静态托管的三处约定</h3>
<ul>
<li><strong><code>base: '/'</code></strong>：<code>vite.config.ts</code> 的注释写得很直白——原值 <code>'/website_3.0/'</code> 只适用于 <code>continueyn.github.io/website_3.0</code> 这种项目页，换成自定义域名后站点位于根路径，<code>base</code> 必须是 <code>'/'</code>。构建时所有资源 URL（HTML 里的 <code>src</code>/<code>href</code>、CSS 里的 <code>url()</code>、动态 import 的 chunk 路径）都会带上这个前缀，前缀错了就是大片 404、页面白屏。</li>
<li><strong><code>createWebHashHistory()</code></strong>：<code>src/router/index.ts</code> 用的是 hash 路由（<code>#/blog/29</code>）。静态托管没有服务器重写规则，history 模式下用户在 <code>/blog/29</code> 直接刷新会拿到 404；hash 永远回落到同一个 <code>index.html</code>，所以纯静态托管里它最省心。这也是“砍掉后端”之后整个交付链路能保持简单的原因之一。</li>
<li><strong><code>public/CNAME</code></strong>：<code>public/</code> 目录内容会原样复制到 <code>dist/</code> 根，所以 <code>CNAME</code> 与 <code>favicon.ico</code> 都出现在产物里。发布到 <code>gh-pages</code> 后，Pages 读 CNAME 绑定自定义域名。</li>
</ul>

<h3>CI 链路里的两个关键决定</h3>
<p><strong>触发与权限</strong>：工作流只监听 <code>push</code> 到 <code>main</code>，功能分支上的提交不会触发发布；<code>permissions: contents: write</code> 是必须写的，因为发布插件要用 <code>GITHUB_TOKEN</code> 向 <code>gh-pages</code> 分支推送内容，而新仓库的 token 默认只有只读权限。</p>
<p><strong>Node 与缓存</strong>：<code>actions/setup-node@v4</code> 写 <code>node-version: 20</code>，会装 20.x 的最新小版本，正好落在 <code>engines</code> 的 <code>^20.19.0</code> 区间内；<code>cache: npm</code> 会按 <code>package-lock.json</code> 的哈希缓存 npm 全局下载目录，lock 不变时 <code>npm ci</code> 只做本地链接、不再走网络。</p>

<h2>代码讲解</h2>

<h3>package.json：一条 build 串起两件事</h3>
<pre><code class="language-json">"scripts": {
  "dev": "vite",
  "build": "run-p type-check \\"build-only {@}\\" --",
  "preview": "vite preview",
  "build-only": "vite build",
  "type-check": "vue-tsc --build"
},
"devDependencies": {
  "@tsconfig/node22": "^22.0.2",
  "@vue/tsconfig": "^0.8.1",
  "npm-run-all2": "^8.0.4",
  "typescript": "~5.9.0",
  "vite": "^7.1.7",
  "vue-tsc": "^3.1.1"
}</code></pre>
<p><code>run-p</code> 来自 devDependencies 的 <code>npm-run-all2</code>，它和 <code>vite</code>、<code>vue-tsc</code> 一样通过 <code>node_modules/.bin</code> 被执行。<code>type-check</code> 就是 <code>vue-tsc --build</code>：<code>--build</code> 会沿着根 tsconfig 的 <code>references</code> 依次检查两个子项目，并读写各自的 tsbuildinfo 做增量。注意 <code>typescript</code> 用的是 <code>~5.9.0</code> 而不是 <code>^</code>，锁定补丁版本避免编译器行为随小版本漂移。</p>

<h3>tsconfig.json：只做引用，不编译任何文件</h3>
<pre><code class="language-json">{
  "files": [],
  "references": [
    { "path": "./tsconfig.node.json" },
    { "path": "./tsconfig.app.json" }
  ]
}</code></pre>
<p><code>"files": []</code> 让根项目自身是空的，所有工作都交给被引用的子项目。IDE 与 <code>vue-tsc --build</code> 都按这份引用关系找配置，所以平时在编辑器里打开 <code>src/</code> 下的文件用的是 <code>tsconfig.app.json</code>，打开 <code>vite.config.ts</code> 用的是 <code>tsconfig.node.json</code>。</p>

<h3>tsconfig.app.json：应用代码的类型边界</h3>
<pre><code class="language-json">{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "include": ["env.d.ts", "src/**/*", "src/**/*.vue"],
  "exclude": ["src/**/__tests__/*"],
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}</code></pre>
<p>三行关键配置各有职责：<code>include</code> 里的 <code>env.d.ts</code> 让 <code>*.vue</code> 与 <code>three/webgpu</code> 的声明进入工程；<code>src/&#42;&#42;/*.vue</code> 显式列出组件文件；<code>paths</code> 让 <code>import { useTheme } from '@/composables/useTheme'</code> 这类写法通过检查，必须与 <code>vite.config.ts</code> 里 <code>'@'</code> 的 alias 同步修改。<code>tsconfig.node.json</code> 的结构类似，只是 <code>include</code> 换成了 <code>vite.config.*</code> 等配置文件、<code>types</code> 写 <code>["node"]</code>、<code>tsBuildInfoFile</code> 指向 <code>tsconfig.node.tsbuildinfo</code>。</p>

<h3>env.d.ts：模块声明与 import.meta.env 类型</h3>
<pre><code class="language-ts">declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent&lt;{}, {}, any&gt;
  export default component
}

// three 无内置类型（@types/three 未安装），子路径模块按 any 处理
declare module 'three/webgpu' {
  const three: any
  export = three
}

interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}</code></pre>
<p>没有第一段，所有 <code>import X from './X.vue'</code> 在 <code>vue-tsc</code> 眼里都是“找不到模块”。中间是对 <code>three/webgpu</code>、<code>three/tsl</code> 与两个 addons 子路径的 <code>any</code> 声明，只服务于 <code>clusterIntro.ts</code> 的 WebGPU 场景。最后两段扩展了 <code>import.meta.env</code> 的类型，让 <code>Contact.vue</code> 读取 <code>VITE_WEB3FORMS_ACCESS_KEY</code> 时是 <code>string | undefined</code>，不会报属性不存在。</p>

<h3>vite.config.ts：base 与手动分块</h3>
<pre><code class="language-ts">export default defineConfig({
  // 使用自定义域名时部署在站点根路径，base 必须为 '/'
  // （原 '/website_3.0/' 仅适用于 continueyn.github.io/website_3.0 项目页）
  base: '/',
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
<p>这里只保留与构建相关的部分（插件、alias、dev/preview 配置在开发篇讲过）。<code>manualChunks</code> 的对象写法是“chunk 名 → 模块列表”，映射到的模块及其私有依赖会被放进同一个文件，产物里就是带原名前缀的 <code>vendor-…js</code>、<code>lucide-…js</code>、<code>aos-…js</code>。把 <code>vue</code> 单独拆出的收益最直接：入口与多个异步 chunk 都依赖它，独立成块后命中一次缓存即可全局复用。</p>

<h3>src/router/index.ts：路由懒加载是分块的源头</h3>
<pre><code class="language-ts">const routes = [
  { path: '/', name: 'Home', component: () =&gt; import('../views/Home.vue') },
  { path: '/blog', name: 'Blog', component: () =&gt; import('../views/Blog.vue') },
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: () =&gt; import('../views/BlogPost.vue'),
    props: true
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () =&gt; import('../views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,</code></pre>
<p>Rollup 看到 <code>import()</code> 就创建一个新的 chunk 入口，这四个箭头函数直接对应 <code>Home-*</code>、<code>Blog-*</code>、<code>BlogPost-*</code>、<code>NotFound-*</code> 四个 JS 文件与它们各自的 CSS。同时，因为两个博客视图写操作的是同一套 <code>useBlogPosts</code> 与 1 MB 的文章 JSON，Rollup 把这份共享依赖提升成 <code>useBlogPosts-*</code> 共享块，避免两处重复打包。这也是为什么博客文章再多，首页的入口 chunk 体积都不会跟着涨。</p>

<h3>.github/workflows/deploy.yml：从 main 到 gh-pages</h3>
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
<p>文件去掉了空行，内容与仓库一致。几个细节值得留意：<code>branches: [main]</code> 限定只有主分支推送才发布；<code>contents: write</code> 是让 <code>GITHUB_TOKEN</code> 有权限向 <code>gh-pages</code> 分支推送；<code>cache: npm</code> 依赖仓库里的 <code>package-lock.json</code>；Build 这一步跑的就是本地那条 <code>npm run build</code>，所以 <code>vue-tsc</code> 的类型错误在这里会直接让 workflow 变红，Deploy 步骤根本不会开始。最后一步把 <code>./dist</code> 整个目录推到 <code>gh-pages</code> 分支，Pages 从那里提供服务。</p>

<h3>Dockerfile：同一份构建的另一种交付</h3>
<pre><code class="language-dockerfile">FROM node:22-alpine

WORKDIR /app

COPY . .
RUN npm install
RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview"]</code></pre>
<p>镜像构建时同样执行 <code>npm run build</code>，所以类型检查与打包在这条路径上一样会跑；区别是依赖用 <code>npm install</code>（镜像构建场景允许按 semver 解析）。<code>CMD</code> 选择 <code>preview</code>，因为镜像里已有 <code>dist/</code>，预览模式不需要再编译任何东西；配合 <code>vite.config.ts</code> 的 <code>preview: { host: '0.0.0.0', port: 5173 }</code>，容器外的 <code>5173:5173</code> 映射才能访问到。而 <code>docker-compose.yml</code> 把 <code>command</code> 覆盖成 <code>npm run dev</code> 并挂载源码目录，得到的是一个可热更新的开发容器——同一份配置、同一个端口，只换了一个子命令。</p>`;export{e as default};
