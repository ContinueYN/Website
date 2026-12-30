const e=`<p>「墨阅」是一个我给自己做的现代文学阅读器：没有后端、没有账号、运行时零网络请求，19 篇公版经典直接编进 JavaScript 包，断网、飞行模式、甚至把 <code>dist/</code> 拷到 U 盘里双击都能读。它同时是 PWA 和 Capacitor 应用，同一份 Vite 产物分别装进浏览器、Android WebView 与 iOS WKWebView。这篇文章复盘三件事：内容如何组织，全文搜索与阅读状态如何实现，以及一套纯前端工程怎样被封装成三端安装包。</p>

<h2>实现效果</h2>

<h3>开箱即用的书库</h3>
<p>首屏是 460px 宽的手机画幅（<code>.app-shell</code>，居中、两侧以 <code>#cfc6b4</code> 底色托底）：顶部“墨阅 / 现代文学 · 离线阅读”，下面是搜索框和五个体裁标签（全部 / 小说 / 散文 / 诗歌 / 戏剧），再往下是书卡列表。卡片左侧一条 8px 的“书脊”渐变（<code>--accent</code> → <code>--accent-soft</code>），右侧依次是书名、体裁徽标、作者、年份（有则显示）和最多两行的简介（<code>-webkit-line-clamp: 2</code>）。点卡片进入详情页：标题、体裁、作者、年份、简介、“开始阅读 / 继续阅读”主按钮和完整目录，目录每行带圆形序号。</p>
<p>书库现有 19 部作品、9 位作者、31 章、186 个段落，正文合计约 2.07 万字：鲁迅《狂人日记》《孔乙己》《故乡》《祝福》与老舍《断魂枪》是小说；朱自清《背影》《荷塘月色》《春》《匆匆》、周作人《故乡的野菜》、郁达夫《故都的秋》、许地山《落花生》是散文；徐志摩《再别康桥》《偶然》《沙扬娜拉——赠日本女郎》、胡适《蝴蝶》《希望》、闻一多《死水》《红烛》是诗歌。<code>Genre</code> 联合类型里保留了“戏剧”，标签栏也有入口，但目前尚未收录戏剧作品，点进去是空网格。</p>
<table>
<thead><tr><th>体裁</th><th>作品数</th><th>章节数</th><th>说明</th></tr></thead>
<tbody>
<tr><td>小说</td><td>5</td><td>17</td><td>鲁迅四篇各 3–4 章；《断魂枪》3 章</td></tr>
<tr><td>散文</td><td>7</td><td>7</td><td>每篇单章，按自然段切分</td></tr>
<tr><td>诗歌</td><td>7</td><td>7</td><td>每篇单章，每一行诗是 <code>paragraphs</code> 里的一个元素</td></tr>
<tr><td>戏剧</td><td>0</td><td>0</td><td>类型已预留</td></tr>
</tbody>
</table>

<h3>搜索：边打字边出结果</h3>
<p>搜索框输入即触发（没有防抖），<code>useMemo</code> 依赖 <code>q</code> 调用 <code>searchBooks(q)</code>，体裁标签随之隐藏，结果区先显示“找到 N 处匹配”，再逐条列出“《书名》 · 作者 · 章节名”和一段命中上下文摘要，无结果时显示“没有匹配的内容”。点任意结果直接跳到 <code>#/reader/{bookId}?ch={chapterIndex}</code> 并定位到该章。</p>

<h3>阅读器：可控的排版与自动续读</h3>
<p>阅读页是全屏单栏：顶栏（返回 / “《书名》 · 章名” / 目录 / Aa / ＋🔖），中间滚动区，底栏（上一章 · “当前章 / 总章数” · 下一章）。顶部“Aa”弹出的设置面板，与底部导航“设置”页共用同一组控件，共 5 组：主题（日间 / 护眼 / 夜间）、字号（小 / 中 / 大 / 特大 → 16 / 18 / 21 / 24px）、行距（紧凑 / 舒适 / 宽松 → 1.7 / 1.95 / 2.2）、正文字体（宋体 / 楷体 / 系统）、阅读宽度（窄 / 适中 / 宽 → 32 / 36 / 42rem）。任何一项改动立刻作用于整个应用并写入 localStorage，没有“保存”按钮；三种主题、四种字号、三种行距、三种字体、三种宽度的全部组合都会自动生效。</p>
<p>续读体验：从详情页点“继续阅读”会带上记住的章节序号；进入阅读器后按上次保存的滚动比例把 <code>scrollTop</code> 恢复到原处。滚动过程中进度以 400ms 节流写入，切章时除“待恢复的那一章”之外都回到顶部。诗歌体裁段落不缩进（由 <code>data-poem</code> 控制），散文小说段落首行缩进 2em。目录以左侧抽屉滑出（宽 78%、上限 320px），点击遮罩或关闭按钮收起。</p>

<h3>书签与设置</h3>
<p>阅读页点“＋🔖”立刻弹出“已添加书签”的 toast（1.5 秒后自动消失），书签保存书名、章节序号和该章第一个非空段落的前 40 个字作为摘要。书签页按创建时间倒序列出“《书名》 · 章名”与“摘要”，点击回到对应章节，右侧“删除”按钮就地移除。设置页底部有“恢复默认阅读设置”，两段“关于”文字说明公版来源与“书签与进度只存本机、卸载即清”的存储策略。</p>

<h3>三端交付</h3>
<p><code>npm run build</code> 产出带 Service Worker 的 <code>dist/</code>；同一份产物经 <code>npx cap sync</code> 进入 <code>android/</code> 或 <code>ios/</code> 原生工程。安卓可以用 Android Studio 走 <code>Build APK(s)</code>，也可以命令行 <code>./gradlew assembleDebug</code> 出免签名 debug APK，还可以由 GitHub Actions 自动构建并上传产物；iOS 因为必须苹果签名，由仓库根目录的 <code>codemagic.yaml</code> 在云端 Mac 上做 Ad-Hoc 签名导出 IPA。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>技术栈与目录</h3>
<p>Vite 5 + React 18 + TypeScript 5，路由用 react-router-dom 6 的 <code>HashRouter</code>，PWA 用 vite-plugin-pwa 0.20（Workbox），原生封装用 Capacitor 5。运行时依赖只有 <code>react</code>、<code>react-dom</code>、<code>react-router-dom</code> 三个包，没有任何 UI 库、状态库、搜索库或字体包；开发依赖里多出的 <code>jsdom</code> 只服务于冒烟脚本。</p>
<pre><code class="language-text">Literature/
├── index.html  package.json  vite.config.ts  capacitor.config.ts  codemagic.yaml
├── .github/workflows/build.yml       GitHub Actions：自动出安卓 debug APK
├── docs/        BuildGuide.md · AndroidAPK.md · CloudBuild.md
├── scripts/     _searchtest.ts · run-search-test.mjs · smoke.mjs · make_icons.py
└── src/
    ├── main.tsx            HashRouter &gt; SettingsProvider &gt; LibraryProvider &gt; App
    ├── App.tsx             五条路由 + 底栏显隐 + ReaderRoute 的 key 重挂载
    ├── data/books.ts       内容源：类型定义与 19 部作品（约 74KB）
    ├── lib/storage.ts      localStorage 封装（moyue: 前缀）
    ├── lib/search.ts       全文搜索与摘要窗口
    ├── store/SettingsContext.tsx   阅读设置 Context + dataset 同步
    ├── store/LibraryContext.tsx    书签与进度 Context（reducer 内落盘）
    ├── components/         BookCard · BottomNav · ChapterDrawer · SettingsControls
    ├── pages/              Library · BookDetail · Reader · Bookmarks · Settings
    └── index.css           三套主题变量、五组排版变量与全部样式（约 14KB）
</code></pre>

<h3>内容模型：Book / Chapter / paragraphs 三层结构</h3>
<blockquote><p>设计原则：数据只描述“阅读需要什么”，不描述“界面长什么样”。因此没有 HTML 字符串、没有分页信息、没有富文本标记，只有纯文本段落数组。</p></blockquote>
<table>
<thead><tr><th>类型</th><th>字段</th><th>说明</th></tr></thead>
<tbody>
<tr><td rowspan="8"><code>Book</code></td><td><code>id</code></td><td>短横线小写，如 <code>luxun-kuangren-riji</code>，用于路由与进度键</td></tr>
<tr><td><code>title</code> / <code>author</code></td><td>展示与搜索用；作者是中文名</td></tr>
<tr><td><code>authorId</code></td><td>作者归并预留字段，如 <code>luxun</code>，当前界面未使用</td></tr>
<tr><td><code>year?</code></td><td>可选年份；《故乡的野菜》《落花生》未填，所有展示处都做条件渲染</td></tr>
<tr><td><code>genre</code></td><td><code>'小说' | '散文' | '诗歌' | '戏剧'</code></td></tr>
<tr><td><code>intro</code></td><td>23–39 字简介，用于卡片两行截断与搜索“书级命中”摘要</td></tr>
<tr><td><code>chapters</code></td><td><code>Chapter[]</code>，至少 1 章</td></tr>
<tr><td><code>Chapter.id / title / paragraphs</code></td><td>章节 id 为“书名 id + 序号”，段落为 <code>string[]</code></td></tr>
</tbody>
</table>
<p>章节 id 形如 <code>luxun-kuangren-riji-0</code>、<code>xuzhimo-zai-bie-kangqiao-1</code>，仅作 React <code>key</code> 与数据定位，不参与路由；路由统一用章节下标（<code>?ch=0</code>），因为搜索、书签、进度存的都是下标。按自然段（诗歌按行）切分的好处是渲染极简——<code>chapter.paragraphs.map</code> 直接出 <code>&lt;p&gt;</code>，缩进、行距、字号全部交给 CSS；搜索结果天然对齐到段，摘要窗口取段落子串即可。代价是没有段内格式（加粗、注释、脚注）的表达能力。当前最短的一章 48 字，最长 1921 字，这个长度区间也决定了阅读器选择滚动而非分页。</p>

<h3>为什么把正文塞进 JS，而不是 <code>fetch</code> JSON</h3>
<ul>
<li><strong>离线一致</strong>：没有“内容请求”这一步，就不存在首屏失败、缓存版本错配、<code>file://</code> 下 <code>fetch</code> 被 CORS 拦截的问题。</li>
<li><strong>同步可用</strong>：<code>import { books } from '../data/books'</code> 是静态导入，搜索、续读、书签解析在首次渲染时同步完成，不需要 loading 态与空窗期，也不需要额外的一次水合。</li>
<li><strong>代价是包体与更新粒度</strong>：<code>books.ts</code> 源码约 74KB（UTF-8，每个汉字 3 字节），压缩后仍是首包的大头，改一个字就要重新构建整包；Vite 默认 500KB 的 chunk 警告阈值因此被调到 <code>chunkSizeWarningLimit: 1500</code>。作品规模涨到几百篇时，应改为按书动态 <code>import()</code> 或产出一份轻索引。</li>
</ul>

<h3>路由与外壳：HashRouter + 手机画幅</h3>
<p>路由表五条：<code>/</code> 书库、<code>/book/:bookId</code> 详情、<code>/reader/:bookId</code> 阅读、<code>/bookmarks</code> 书签、<code>/settings</code> 设置，通配 <code>*</code> 回落书库。<code>App</code> 用 <code>useLocation().pathname.startsWith('/reader')</code> 决定是否显示底部导航——阅读页要全屏沉浸，其余页面保留三栏标签（书库 / 书签 / 设置）。<code>ReaderRoute</code> 是包在 <code>Reader</code> 外的一层小组件：<code>&lt;Reader key={bookId} /&gt;</code>，换书时强制完整重挂载，避免章节下标、<code>restored</code> ref、滚动位置在书与书之间串用。</p>
<p>选 Hash 而不是 History 路由的原因与 Capacitor / 文件协议直接相关：原生 WebView 与 <code>file://</code> 没有服务器做 URL 重写，<code>navigateFallback</code> 也只在 Service Worker 激活后才接管导航；<code>#/book/luxun-kongyiji</code> 这种形式无论从哪个入口打开、是否刷新，路由都能在纯客户端还原。Vite 的 <code>base: './'</code> 同理，保证所有资源走相对路径，构建产物放到任意子目录或打包进 WebView 都能找到 JS / CSS / 图标。</p>

<h3>状态分层</h3>
<table>
<thead><tr><th>状态</th><th>位置</th><th>持久化</th><th>说明</th></tr></thead>
<tbody>
<tr><td>阅读设置（主题、字号、行距、字体、宽度）</td><td><code>SettingsContext</code></td><td><code>moyue:settings</code></td><td>全局唯一；变更同步写入 <code>documentElement.dataset</code></td></tr>
<tr><td>书签列表、每本书的阅读进度</td><td><code>LibraryContext</code></td><td><code>moyue:bookmarks</code>、<code>moyue:progress</code></td><td>全局唯一；reducer 内同步落盘</td></tr>
<tr><td>搜索词、体裁筛选</td><td><code>Library</code> 组件 <code>useState</code></td><td>不持久化</td><td>离开书库即重置</td></tr>
<tr><td>当前章节、抽屉 / 设置弹层 / toast</td><td><code>Reader</code> 组件 <code>useState</code></td><td>不持久化</td><td>起始章节可由 <code>?ch=</code> 还原</td></tr>
<tr><td>书签页展示数据</td><td>由 <code>bookmarks</code> 派生</td><td>—</td><td>渲染时 join <code>books</code> 取书名与章名，再按 <code>createdAt</code> 倒序</td></tr>
</tbody>
</table>

<h3>主题与排版：全部走 CSS 自定义属性</h3>
<p>样式只有一个 <code>src/index.css</code>。开头定义三套主题变量（<code>[data-theme='day' | 'sepia' | 'night']</code>）和五组排版变量（<code>[data-fontsize]</code>、<code>[data-lh]</code>、<code>[data-ff]</code>、<code>[data-width]</code>），其余规则一律 <code>var()</code> 引用。组件完全不感知当前主题，只负责把设置写到 <code>document.documentElement.dataset</code>，样式层通过属性选择器联动；新增一套主题只需要再加一段变量块。</p>
<table>
<thead><tr><th>令牌</th><th>day</th><th>sepia</th><th>night</th></tr></thead>
<tbody>
<tr><td><code>--bg</code></td><td><code>#f3ede1</code></td><td><code>#e9dcc0</code></td><td><code>#15161a</code></td></tr>
<tr><td><code>--surface</code></td><td><code>#fffdf8</code></td><td><code>#f3e9d2</code></td><td><code>#1e1f24</code></td></tr>
<tr><td><code>--text</code></td><td><code>#2a2620</code></td><td><code>#43381f</code></td><td><code>#cfd2d6</code></td></tr>
<tr><td><code>--muted</code></td><td><code>#8a8170</code></td><td><code>#8c7a52</code></td><td><code>#7c8088</code></td></tr>
<tr><td><code>--accent</code> / <code>--accent-soft</code></td><td><code>#9c3b2e</code> / <code>#c9604f</code></td><td><code>#a9552b</code> / <code>#c47b4a</code></td><td><code>#e09483</code> / <code>#cf7d6a</code></td></tr>
<tr><td><code>--border</code> / <code>--chip</code></td><td><code>#e6ddc9</code> / <code>#efe7d6</code></td><td><code>#d8c69c</code> / <code>#e1d2b0</code></td><td><code>#2c2e34</code> / <code>#26282e</code></td></tr>
</tbody>
</table>
<p>阅读区的排版公式：<code>.reader-text</code> 设 <code>max-width: var(--reading-width)</code> 并 <code>margin: 0 auto</code>，再设 <code>font-family: var(--reading-font)</code>、<code>font-size: var(--reading-font-size)</code>、<code>line-height: var(--reading-lh)</code>；章节标题用 <code>1.15em</code> 相对字号随正文缩放，段落 <code>margin-bottom: 0.85em</code>、<code>text-indent: 2em</code>，诗歌通过 <code>.reader-text[data-poem='true'] .reader-paragraph</code> 覆盖为不缩进、<code>0.5em</code> 间距。字体栈全部是系统字体：宋体 <code>'Songti SC', 'SimSun', 'Noto Serif CJK SC', serif</code>，楷体 <code>'Kaiti SC', 'KaiTi', 'STKaiti', serif</code>，系统 <code>system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif</code>，因此没有任何 webfont 网络请求。外壳尺寸用 <code>100dvh</code> 加 <code>env(safe-area-inset-*)</code> 适配刘海屏与手势条：顶栏 <code>padding-top</code>、页面底部、底栏 <code>padding-bottom</code>、抽屉头部都留了安全区。</p>

<h3>交付配置一览</h3>
<table>
<thead><tr><th>环节</th><th>文件</th><th>关键配置</th></tr></thead>
<tbody>
<tr><td>PWA 清单与注册</td><td><code>vite.config.ts</code></td><td><code>registerType: 'autoUpdate'</code>；manifest <code>name: '墨阅 · 现代文学离线阅读'</code>、<code>short_name: '墨阅'</code>、<code>theme_color: '#1f1b16'</code>、<code>background_color: '#f5f0e6'</code>、<code>display: 'standalone'</code>、<code>orientation: 'portrait'</code>、<code>start_url/scope: './'</code>、192/512 图标加一张 <code>maskable</code></td></tr>
<tr><td>预缓存策略</td><td><code>vite.config.ts</code>（workbox）</td><td><code>globPatterns: ['**/*.{js,css,html,svg,png,woff2}']</code>、<code>navigateFallback: 'index.html'</code>、<code>cleanupOutdatedCaches: true</code>、<code>clientsClaim: true</code>、<code>devOptions.enabled: false</code></td></tr>
<tr><td>构建目标</td><td><code>vite.config.ts</code></td><td><code>base: './'</code>、<code>build.target: 'es2018'</code>、<code>chunkSizeWarningLimit: 1500</code></td></tr>
<tr><td>原生壳</td><td><code>capacitor.config.ts</code></td><td><code>appId: 'com.moyue.literature'</code>、<code>appName: '墨阅'</code>、<code>webDir: 'dist'</code>、<code>server.androidScheme: 'https'</code></td></tr>
<tr><td>安卓 CI</td><td><code>.github/workflows/build.yml</code></td><td>push main 或手动触发；ubuntu-latest + Node 20；<code>npm install → npm run build → npx cap sync android → chmod +x ./gradlew → ./gradlew assembleDebug</code>；上传 <code>app-debug-apk</code>（<code>android/app/build/outputs/**/*.apk</code>）</td></tr>
<tr><td>双端云构建</td><td><code>codemagic.yaml</code></td><td><code>android-build</code>（linux、Node 20、Java 17）与 <code>ios-build</code>（mac_mini、Xcode latest、CocoaPods；<code>ios_signing.distribution_type: ad_hoc</code>、<code>bundle_identifier: com.moyue.literature</code>；<code>pod install</code> 后 <code>xcodebuild</code> archive + <code>exportArchive</code>）</td></tr>
<tr><td>本机命令</td><td><code>package.json</code></td><td><code>build: "tsc &amp;&amp; vite build"</code>、<code>cap:sync: "npm run build &amp;&amp; npx cap sync"</code></td></tr>
</tbody>
</table>

<h3>验证脚本：没有测试框架的两个脚本</h3>
<p><code>scripts/_searchtest.ts</code> 是针对搜索的断言集：<code>books</code> 非空；空串与纯空格查询返回 <code>[]</code>；按作者“鲁迅”有结果且每条结果 <code>author</code> 都是“鲁迅”；书名“狂人”的结果里包含《狂人日记》；正文“吃人”有结果；乱码词返回空。<code>scripts/run-search-test.mjs</code> 用 esbuild 把它打包成临时 ESM 再在 Node 里执行。<code>scripts/smoke.mjs</code> 则是产物级冒烟：在 jsdom 里补齐 <code>window / document / localStorage / requestAnimationFrame</code> 等全局后，直接 <code>import</code> 构建出来的 <code>dist/assets/index-*.js</code>，等 400ms 检查 <code>#root</code> 的 HTML——长度大于 50、包含“墨阅”“搜索”与书卡或“鲁迅”，通过则输出 <code>SMOKE_OK</code>。图标同样由脚本产出：<code>scripts/make_icons.py</code> 只用标准库 <code>zlib / struct / math</code> 手写 PNG 编码，画 512 与 192 的“翻开的书”几何图标和 <code>favicon.svg</code>，输出到 <code>public/icons</code>。</p>

<h2>原理拆解</h2>

<h3>离线优先：把“网络”从架构里删掉</h3>
<p>常见 PWA 是“在线优先 + 缓存兜底”，这里反过来：构建期就把全部内容编进代码，运行时没有任何 <code>fetch</code>、没有 API 基址、没有环境变量。<strong>不变式</strong>是：应用的任一条读路径（书库、详情、阅读、搜索、书签）都只依赖 <code>books</code> 常量与 localStorage。Service Worker 的职责因此被弱化为“让 <code>index.html</code> 与静态资源在断网时也能打开”，不再需要复杂的缓存策略、过期时间、后台同步，也不需要处理“内容接口挂了但壳还在”的半可用状态——这种状态在架构上就不存在。代价同样清楚：更新内容是“发新版”而不是“改 CMS”，每改一个字都要重新构建安装包；这也解释了为什么作品都是公版经典，内容稳定、一次录入长期可用。</p>

<h3>全文搜索：逐段子串匹配 + 固定窗口摘要</h3>
<p><code>searchBooks(query)</code> 的算法可以精确写出来：</p>
<ol>
<li><strong>归一化</strong>：只做 <code>query.trim()</code>；空串或纯空白直接返回 <code>[]</code>。中文没有大小写，因此不做大小写折叠，也没有繁简转换、全角半角归一或拼音。</li>
<li><strong>书级命中</strong>：若 <code>book.title.includes(q)</code> 或 <code>book.author.includes(q)</code>，产出一条 <code>chapterIndex: 0</code> 的命中，<code>chapterTitle</code> 取首章标题，摘要是“（书名 / 作者命中）”加 <code>intro</code>。搜索“鲁迅”时他的四部作品各贡献一条书级结果，再加上正文里出现“鲁迅”的段落命中。</li>
<li><strong>章级正文命中</strong>：对每本书的每一章，按顺序扫描 <code>paragraphs</code>；一旦某段 <code>indexOf(q) &gt;= 0</code>，取上下文窗口 <code>[max(0, idx − 14), min(len, idx + q.length + 20)]</code>，开头被截断时前置“…”、结尾被截断时后置“…”，然后 <code>return</code> 结束这一章——即<strong>每章最多一个命中</strong>，取段落顺序上的第一个。</li>
<li><strong>结果顺序</strong>即“书在数组中的顺序 → 章的先后”，<strong>没有相关度评分</strong>，也<strong>不做高亮切片</strong>：摘要是一整段纯文本，界面直接渲染。</li>
</ol>
<p>复杂度是 O(全部正文字符数)，当前 2 万字量级每次按键约两万次字符比较，主线程无感；代价是每个字符输入都完整扫一遍（无防抖、无倒排索引），数据涨到百万字量级时需要加 150ms 防抖或预建摘要索引。失效模式：单字查询（如“的”）会命中大量章节，结果条数上界等于总章数 31；查询词跨越分段时不会命中（匹配发生在单个段落内部）。这些边界在 <code>_searchtest.ts</code> 里都有对应断言。</p>
<p>“固定窗口摘要”的好处是可预期：无论段落多长，都只截三十几个字加查询词，卡片高度稳定；两个条件 <code>start &gt; 0</code> 与 <code>end &lt; para.length</code> 分别决定前后省略号，避免在段首 / 段尾出现孤立的“…”。若查询词本身比窗口宽，终点 <code>idx + q.length + 20</code> 会随 <code>q.length</code> 自动撑开，保证命中词完整可读。相对地，这里选择了“每章只保留第一条命中”，让一部《狂人日记》不会用几十条“吃人”淹没搜索结果——想找该章的所有命中，点进结果后正文就在同一页。</p>

<h3>续读进度：章节序号 + 滚动比例</h3>
<p>进度模型不是“第几页”，而是二元组 <code>{ chapterIndex, ratio }</code>，<code>ratio ∈ [0, 1]</code> 定义为 <code>scrollTop / (scrollHeight − clientHeight)</code>，内容不足一屏（分母 ≤ 0）时取 0。选择比例而非像素值的原因：字号、行距、阅读宽度、主题、窗口尺寸都会改变 <code>scrollHeight</code>，像素偏移在重排后会漂移，比例近似不变。</p>
<p>进入阅读器时起始状态由 URL 与存档共同决定，优先级是 <strong>URL 的 <code>?ch=</code> &gt; 存档章节 &gt; 0</strong>：<code>rawCh = chParam ? parseInt(chParam, 10) : NaN</code>，<code>clampedCh</code> 夹到 <code>[0, chapters.length − 1]</code>；只有没有 <code>?ch=</code>（或解析出 NaN）时才回退到 <code>progress.chapterIndex</code>。滚动比例只在“起始章恰好等于存档章”时恢复（<code>startChapter === progress.chapterIndex</code>），否则为 0——所以从目录点其他章节一定从顶部开始，而详情页“继续阅读”带的正是存档章，可连位置一并恢复。</p>
<p>恢复时机在布局之后：<code>useEffect</code> 里用 <code>requestAnimationFrame</code> 回调读取 <code>scrollHeight</code> 并写 <code>scrollTop</code>；<code>restored</code> ref 记录“待恢复的章节与比例”，恢复一次后把章节置为 -1，之后同章内的重渲染不会再把用户滚走。切章走 <code>setChapterIndex</code>，既不更新 URL 也不重新挂载，同一个 effect 监听 <code>chapterIndex</code>，发现不是待恢复章就把 <code>scrollTop</code> 归零。</p>
<p>写入端在 <code>onScroll</code> 里计算比例，用 <code>lastSave</code> ref 做 <strong>400ms 节流</strong>（<code>now − lastSave &gt; 400</code> 才 dispatch）。节流而非防抖，保证长滚动过程中持续落盘，突然关闭应用最多丢 400ms 的位置。每次 <code>setProgress</code> 都会让 Provider 重渲染，但只有消费 <code>useLibrary</code> 的组件参与，正文渲染成本仅仅是重新执行一次 <code>Reader</code> 函数体。</p>

<h3>书签：章节级锚点 + 首段摘要</h3>
<p>书签记录是 <code>{ id, bookId, chapterIndex, snippet, createdAt }</code>，粒度是<strong>章</strong>而不是段落：没有保存段落下标或字符偏移。添加时取当前章 <code>paragraphs.find((p) =&gt; p.trim())</code>（第一个非空段）的前 40 个字，满 40 字补“…”；取不到则退回章标题。点击书签跳到 <code>?ch={chapterIndex}</code>，落在章首；<code>id</code> 由 <code>Date.now().toString(36) + Math.random().toString(36).slice(2, 8)</code> 生成，<code>addBookmark</code> 里先按 id 去重再头插，书签页再按 <code>createdAt</code> 倒序。</p>
<p>为什么不做段落级锚定？首版每章平均 6 段，章内位置已经由进度比例恢复；将来要精确到段落，可以低成本扩展为 <code>{ paragraphIndex }</code>，渲染时按 <code>key={i}</code> 与 <code>scrollIntoView</code> 定位。现在的分工是：<strong>进度精确到章内比例，书签精确到章并附带可读摘要</strong>，两者互不覆盖——加书签不会改动阅读进度，滚回原处也不会删掉书签。</p>

<h3>无闪烁的主题水合与 reducer 里的副作用</h3>
<p>主题闪白（FOUC）的来源是“先渲染默认主题、再读存储改正”。这里的做法是把读取提前到 Provider 的首次渲染：<code>SettingsProvider</code> 在函数体里同步调用 <code>load&lt;Partial&lt;Settings&gt;&gt;('settings', {})</code>，与 <code>DEFAULT</code> 合并后作为 <code>useReducer</code> 的初始值。模块静态导入、<code>books</code> 与 localStorage 都是同步的，所以第一帧提交时 <code>settings</code> 已是存档值；随后 <code>useEffect</code> 把五个字段写到 <code>document.documentElement.dataset</code>（<code>theme / fontsize / lh / ff / width</code>），CSS 属性选择器切换变量，同时把 <code>meta[name="theme-color"]</code> 改成 <code>#16171a</code>（夜间）或 <code>#1f1b16</code>（其余），让原生状态栏跟上。将 dataset 赋值放在 effect 而不是渲染体中，是为了避免渲染阶段的副作用；同一帧内 effect 先于浏览器绘制执行，所以视觉上无闪。</p>
<p>合并用 <code>{ ...DEFAULT, ...stored }</code>，后续版本新增设置字段时老存档会自动补齐。细节上，<code>load</code> 在每次 Provider 渲染都会执行，但 <code>useReducer</code> 只取第一次的初始值，不会覆盖运行中修改；若在意这点开销，可包进懒初始化。另一个值得说明的取舍：两个 Context 的 <code>reducer</code> 内部都直接调用 <code>save()</code> 落盘。<code>reducer</code> 理论上是纯函数，这里靠 <code>save</code> 的幂等性（同一状态写同一份 JSON）保证 <code>React.StrictMode</code> 双次调用与重放都不会产生错误结果；换成“在组件 effect 里监听状态再保存”的写法，反而要处理首次挂载时用默认值覆盖存档的竞态。</p>

<h3>滚动而非分页</h3>
<p>阅读器是 <code>overflow-y: auto</code> 的 <code>.reader-scroll</code> 加段落流，而不是按屏分页。理由：①比例进度天然跨字号 / 宽度重排；②没有“下一页”的测量与重排成本（分页需要按容器高度累加段落、处理跨页断行）；③原生惯性滚动在 WebView 里手感最稳。代价是进度只能表示章内比例，显示不了“第几页 / 共几页”；超长章也要靠目录抽屉或底栏“下一章”跳转，所以阅读区尾部固定“—— 本章结束 ——”提示，底栏常驻前后章按钮与“当前章 / 总章数”。字号与宽度调整时文字重排，<code>scrollTop</code> 由浏览器按像素维持，比例会略有变化，下一次滚动时自动按新布局重算。</p>

<h3>Service Worker 预缓存与更新</h3>
<p><code>VitePWA</code> 的配置非常克制：<code>registerType: 'autoUpdate'</code> 表示新版本的 Service Worker 安装后自动跳过等待并接管；<code>clientsClaim: true</code> 让新 SW 立即控制当前页面；<code>cleanupOutdatedCaches: true</code> 清掉旧版本 precache；<code>workbox.globPatterns</code> 为 <code>**/*.{js,css,html,svg,png,woff2}</code>，构建时把整个 <code>dist/</code> 预缓存进 Cache Storage，离线首次打开也能拿到全部资源；<code>navigateFallback: 'index.html'</code> 兜住导航请求；<code>devOptions.enabled: false</code> 确保开发模式不被 SW 缓存干扰，只有 <code>vite build</code> 的产物才注册 SW。由于没有运行时接口请求，不需要任何 <code>runtimeCaching</code> 规则。更新路径上 <code>autoUpdate</code> 的代价是新版本激活瞬间页面会自动刷新，阅读位置靠 400ms 节流落盘的进度来恢复，所以更新基本无感。</p>

<h3>原生封装：Capacitor WebView 桥</h3>
<p><code>capacitor.config.ts</code> 只有四个字段：<code>appId: 'com.moyue.literature'</code>、<code>appName: '墨阅'</code>、<code>webDir: 'dist'</code>、<code>server.androidScheme: 'https'</code>。安卓端 WebView 用 https 方案加载本地资源，localStorage 等特性与浏览器一致；Hash 路由让本地文件的任意入口都能还原页面状态。<code>npx cap add android / ios</code> 只做一次，之后每次发版：<code>npm run build</code> → <code>npx cap sync</code>（等价于 copy + update，<code>package.json</code> 里的 <code>cap:sync</code> 脚本把它与构建串在一起）。</p>
<p>安卓工程基于 AGP 8.0 + Gradle 8.0.2，<code>docs/AndroidAPK.md</code> 特意写明必须用 JDK 17（更高版本的系统 Java 会让 <code>gradlew</code> 报 “Unsupported class file major version”），最省事的路径是用自带 JDK 17 的 Android Studio 打开 <code>android</code> 文件夹，<code>Build APK(s)</code> 后取 <code>android\\app\\build\\outputs\\apk\\debug\\app-debug.apk</code>。<code>.github/workflows/build.yml</code> 则把这一步放到 ubuntu-latest、Node 20 上：<code>npm install → npm run build → npx cap sync android → chmod +x ./gradlew → ./gradlew assembleDebug</code>，把 <code>android/app/build/outputs/**/*.apk</code> 作为 artifact 上传，产物免签名可直接装。iOS 因为必须 Apple 签名，放在 <code>codemagic.yaml</code> 的 <code>ios-build</code> 里：mac_mini、<code>xcode: latest</code>、<code>ios_signing.distribution_type: ad_hoc</code>、<code>bundle_identifier: com.moyue.literature</code>，<code>pod install</code> 后 <code>xcodebuild</code> archive 再 <code>exportArchive</code> 成 IPA。<code>docs/CloudBuild.md</code> 也写明了现实约束：iOS 真机安装需要 99 美元/年的开发者账号并登记设备 UDID，不想折腾的用户可以走 PWA“添加到主屏幕”。</p>

<h2>代码讲解</h2>

<h3>1. 内容模型与一篇诗歌的完整数据（<code>src/data/books.ts</code>）</h3>
<p>文件顶部先用三个类型把契约固定下来，再导出一个 <code>Book[]</code> 常量。诗歌的每一行是独立段落，所以渲染时无需处理行内换行；章节 <code>title</code> 在只有一章的散文 / 诗歌里通常与书名相同。</p>
<pre><code class="language-ts">// 本文件所收录作品均为公版（public domain）中国现代文学经典，作者均已逝世逾五十年，仅供离线阅读与学习之用。
export type Genre = '小说' | '散文' | '诗歌' | '戏剧';
export interface Chapter {
  id: string;
  title: string;
  paragraphs: string[];
}
export interface Book {
  id: string;
  title: string;
  author: string;
  authorId: string;
  year?: number;
  genre: Genre;
  intro: string;
  chapters: Chapter[];
}
export const books: Book[] = [
  {
    id: "xuzhimo-zai-bie-kangqiao", title: "再别康桥", author: "徐志摩", authorId: "xuzhimo",
    year: 1928, genre: "诗歌", intro: "徐志摩重游剑桥的离别诗，意境柔美，惜别而不伤感。",
    chapters: [{
      id: "xuzhimo-zai-bie-kangqiao-1", title: "再别康桥",
      paragraphs: [
        "轻轻的我走了，", "正如我轻轻的来；", "我轻轻的招手，", "作别西天的云彩。",
        // 以下各诗节与此同构，每行一个字符串元素
      ]
    }]
  }
];</code></pre>

<h3>2. 全文搜索（<code>src/lib/search.ts</code>）</h3>
<p>整个模块 52 行：一个 <code>SearchHit</code> 接口加一个函数。<code>SearchHit</code> 里没有“书对象引用”也没有“段落下标”，只带展示与跳转所需的最小字段（<code>bookId</code>、<code>bookTitle</code>、<code>author</code>、<code>chapterIndex</code>、<code>chapterTitle</code>、<code>snippet</code>），所以结果可以直接写进组件状态，不必持有大对象。正文命中用 <code>forEach</code> + 内部 <code>return</code> 实现“每章只取第一条”，<code>Array.prototype.forEach</code> 的回调 <code>return</code> 只相当于 <code>continue</code>，恰好是这里想要的语义。</p>
<pre><code class="language-ts">import { books } from '../data/books';
export interface SearchHit {
  bookId: string; bookTitle: string; author: string; chapterIndex: number; // 第几章（从0开始）
  chapterTitle: string; // 章节名
  snippet: string; // 命中上下文片段
}
export function searchBooks(query: string): SearchHit[] {
  const q = query.trim(); if (!q) return [];
  const hits: SearchHit[] = [];
  for (const book of books) {
    // 书名 / 作者 命中：整本书只产出一条，摘要附 intro
    if (book.title.includes(q) || book.author.includes(q)) {
      hits.push({ bookId: book.id, bookTitle: book.title, author: book.author, chapterIndex: 0,
        chapterTitle: book.chapters[0]?.title ?? '', snippet: '（书名 / 作者命中）' + book.intro });
    }
    // 正文命中：每章最多一条
    book.chapters.forEach((ch, ci) =&gt; {
      for (const para of ch.paragraphs) {
        const idx = para.indexOf(q); if (idx &gt;= 0) {
          const start = Math.max(0, idx - 14), end = Math.min(para.length, idx + q.length + 20);
          const snippet = (start &gt; 0 ? '…' : '') + para.slice(start, end) + (end &lt; para.length ? '…' : '');
          hits.push({ bookId: book.id, bookTitle: book.title, author: book.author,
            chapterIndex: ci, chapterTitle: ch.title, snippet });
          return; // 每章最多一个命中，控制结果规模
        }
      }
    });
  }
  return hits;
}</code></pre>

<h3>3. 存储封装与设置水合（<code>src/lib/storage.ts</code> + <code>src/store/SettingsContext.tsx</code>）</h3>
<p><code>storage.ts</code> 只有两个泛型函数：<code>load&lt;T&gt;(key, fallback)</code> 与 <code>save&lt;T&gt;(key, value)</code>，统一加 <code>moyue:</code> 前缀，<code>JSON.parse</code> 与 <code>localStorage</code> 访问都包在 <code>try/catch</code> 里——读失败（损坏的 JSON、隐私模式禁用存储）返回兜底值，写失败（配额满）静默忽略，阅读本身不受影响。下面是 <code>SettingsProvider</code> 的初始化段落，可以看到“同步 load → 合并 DEFAULT → useReducer 初始值 → effect 写 dataset”的完整顺序。</p>
<pre><code class="language-ts">// src/lib/storage.ts
const PREFIX = 'moyue:';

export function load&lt;T&gt;(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

export function save&lt;T&gt;(key: string, value: T): void {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); }
  catch { /* 隐私模式 / 配额满：静默失败，不影响阅读 */ }
}

// src/store/SettingsContext.tsx
export function SettingsProvider({ children }: { children: ReactNode }) {
  const stored = load&lt;Partial&lt;Settings&gt;&gt;('settings', {});
  const [state, dispatch] = useReducer(reducer, { settings: { ...DEFAULT, ...stored } });
  useEffect(() =&gt; {
    const d = document.documentElement;
    d.dataset.theme = state.settings.theme;
    d.dataset.fontsize = state.settings.fontSize;
    d.dataset.lh = state.settings.lineHeight;
    d.dataset.ff = state.settings.fontFamily;
    d.dataset.width = state.settings.width;
    // 另外同步 meta[name="theme-color"]：night 为 #16171a，其余 #1f1b16
  }, [state.settings]);
  // …构造 value（settings / update / reset）并返回 Provider
}</code></pre>

<h3>4. 书签与进度（<code>src/store/LibraryContext.tsx</code>）</h3>
<p>书签和进度放在同一个 Context、同一个 reducer 里，因为它们都是“随读随写、必须落盘”的小状态；三个 action 分支在返回新状态之前同步调用 <code>save</code>，保证内存与存储永远一致。注意 <code>setProgress</code> 用 <code>{ ...s.progress, [a.p.bookId]: a.p }</code> 按书 id 建索引，<code>getProgress(bookId)</code> 就是一次 O(1) 查表；<code>addBookmark</code> 先过滤同 id 再头插，实现“重复添加只保留一条”。</p>
<pre><code class="language-ts">type Action =
  | { type: 'addBookmark'; b: Bookmark }
  | { type: 'removeBookmark'; id: string }
  | { type: 'setProgress'; p: ReadingProgress };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'addBookmark': {
      const bookmarks = [a.b, ...s.bookmarks.filter((x) =&gt; x.id !== a.b.id)];
      save('bookmarks', bookmarks);
      return { ...s, bookmarks };
    }
    case 'removeBookmark': {
      const bookmarks = s.bookmarks.filter((x) =&gt; x.id !== a.id);
      save('bookmarks', bookmarks);
      return { ...s, bookmarks };
    }
    case 'setProgress': {
      const progress = { ...s.progress, [a.p.bookId]: a.p };
      save('progress', progress);
      return { ...s, progress };
    }
  }
}
// Provider 中的初始状态
const [state, dispatch] = useReducer(reducer, {
  bookmarks: load('bookmarks', [] as Bookmark[]),
  progress: load('progress', {} as Record&lt;string, ReadingProgress&gt;)
});
// …value：uid() 生成 id，addBookmark 补 createdAt，setProgress 补 updatedAt</code></pre>

<h3>5. 阅读器：起始章节与续读位置恢复（<code>src/pages/Reader.tsx</code>）</h3>
<p>这几行是续读逻辑的全部入口。先把 URL 的 <code>?ch=</code> 解析成 <code>rawCh</code> 并夹紧为 <code>clampedCh</code>；URL 没带时回退到存档章节。随后用 <code>useState(startChapter)</code> 初始化当前章，用 <code>restored</code> ref 记住“开局要恢复哪一章的哪个比例”。恢复 effect 监听 <code>chapterIndex</code>，在 <code>requestAnimationFrame</code> 里等布局稳定后计算 <code>max = scrollHeight − clientHeight</code> 并写回，然后立刻把 <code>restored.ch</code> 置为 -1，保证只恢复一次。</p>
<pre><code class="language-ts">const chParam = params.get('ch');
const rawCh = chParam ? parseInt(chParam, 10) : NaN;
const clampedCh = book
  ? Math.min(Math.max(0, Number.isNaN(rawCh) ? 0 : rawCh), book.chapters.length - 1)
  : 0;
const startChapter = Number.isNaN(rawCh) ? (progress ? progress.chapterIndex : 0) : clampedCh;
const startRatio = progress &amp;&amp; startChapter === progress.chapterIndex ? progress.ratio : 0;
const [chapterIndex, setChapterIndex] = useState(startChapter);
const scrollRef = useRef&lt;HTMLDivElement&gt;(null);
const restored = useRef({ ch: startChapter, ratio: startRatio });
// 切章时定位滚动位置（首次进入按续读比例恢复，其余回到顶部）
useEffect(() =&gt; {
  const el = scrollRef.current;
  if (!el) return;
  const raf = requestAnimationFrame(() =&gt; {
    if (restored.current.ch === chapterIndex) {
      const max = el.scrollHeight - el.clientHeight;
      el.scrollTop = restored.current.ratio * max;
      restored.current = { ch: -1, ratio: 0 };
    } else {
      el.scrollTop = 0;
    }
  });
  return () =&gt; cancelAnimationFrame(raf);
}, [chapterIndex]);</code></pre>

<h3>6. 阅读器：滚动节流与添加书签（<code>src/pages/Reader.tsx</code>）</h3>
<p><code>handleScroll</code> 绑定在 <code>.reader-scroll</code> 的 <code>onScroll</code> 上，比例公式与 400ms 节流都在这里；<code>handleAddBookmark</code> 取当前章第一个非空段落的前 40 字做摘要，满 40 字补省略号，空章退回章标题，再通过 <code>addBookmark</code> 交给 Context 生成 id 与时间戳。</p>
<pre><code class="language-ts">const lastSave = useRef(0);

function handleScroll() {
  const el = scrollRef.current;
  if (!el || !book) return;
  const max = el.scrollHeight - el.clientHeight;
  const ratio = max &gt; 0 ? el.scrollTop / max : 0;
  const now = Date.now();
  if (now - lastSave.current &gt; 400) {
    lastSave.current = now;
    setProgress({ bookId: book.id, chapterIndex, ratio });
  }
}

function handleAddBookmark() {
  if (!book) return;
  const ch = book.chapters[chapterIndex];
  const first = (ch.paragraphs.find((p) =&gt; p.trim()) || '').slice(0, 40);
  const snippet = first + (first.length &gt;= 40 ? '…' : '');
  addBookmark({ bookId: book.id, chapterIndex, snippet: snippet || ch.title });
  setToast('已添加书签');
}</code></pre>
<p>书签跳转和搜索跳转都只拼 URL：<code>nav(\`/reader/\${b.bookId}?ch=\${b.chapterIndex}\`)</code>、<code>nav(\`/reader/\${hit.bookId}?ch=\${hit.chapterIndex}\`)</code>。因为 <code>ReaderRoute</code> 用 <code>bookId</code> 做 key，换书必然重挂载，起始章与比例的计算对“首次进入”“从书签进入”“从搜索进入”是同一条路径；同一本书内只改查询串不会触发重挂载，读者被带回顶部只是因为起始章与服务端无关的那一次渲染。</p>

<h3>7. 主题与阅读排版令牌（<code>src/index.css</code>）</h3>
<p>三段代码展示了“主题→变量→排版”的链路：主题块只重定义颜色令牌；排版块把设置值翻译成尺寸 / 行高 / 字体 / 宽度四类变量；<code>.reader-text</code> 消费这些变量。文本层面没有任何根据主题或设置分支的 JSX，<code>Reader.tsx</code> 只需要 <code>&lt;article className="reader-text" data-poem={isPoem}&gt;</code> 一行。</p>
<pre><code class="language-css">:root,
[data-theme='day'] {
  --bg: #f3ede1;
  --surface: #fffdf8;
  --text: #2a2620;
  --muted: #8a8170;
  --accent: #9c3b2e;
  --accent-soft: #c9604f;
}
[data-theme='night'] {
  --bg: #15161a;
  --surface: #1e1f24;
  --text: #cfd2d6;
  --accent: #e09483;
}
[data-fontsize='md'] { --reading-font-size: 18px; }
[data-lh='loose'] { --reading-lh: 1.95; }
[data-width='normal'] { --reading-width: 36rem; }

.reader-text {
  max-width: var(--reading-width);
  margin: 0 auto;
  font-family: var(--reading-font);
  font-size: var(--reading-font-size);
  line-height: var(--reading-lh);
  color: var(--text);
}</code></pre>

<h3>8. PWA 与构建配置（<code>vite.config.ts</code>）</h3>
<p>整个 Vite 配置的核心是 <code>VitePWA</code> 插件的一段对象：清单字段决定安装到主屏后的名字、主题色与方向；<code>workbox</code> 段的四个键决定离线能力——预缓存全部产物、导航回退到 <code>index.html</code>、清理旧缓存、新 SW 立即接管；<code>devOptions.enabled: false</code> 让开发服务器不注册 Service Worker。其余两行是 <code>base: './'</code>（相对资源路径，适配 <code>file://</code> 与 Capacitor）以及 <code>build.target: 'es2018'</code>、<code>chunkSizeWarningLimit: 1500</code>。</p>
<pre><code class="language-ts">VitePWA({
  registerType: 'autoUpdate',
  includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'favicon.svg'],
  manifest: {
    name: '墨阅 · 现代文学离线阅读',
    short_name: '墨阅',
    description: '纯前端、离线可用、零联网的现代文学精品阅读应用',
    theme_color: '#1f1b16',
    background_color: '#f5f0e6',
    display: 'standalone',
    orientation: 'portrait',
    start_url: './',
    scope: './',
    icons: [
      { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
    navigateFallback: 'index.html',
    cleanupOutdatedCaches: true,
    clientsClaim: true
  },
  devOptions: { enabled: false }
})</code></pre>
<p>最后交代 Capacitor 侧的两个衔接点：<code>capacitor.config.ts</code> 里的 <code>webDir: 'dist'</code> 与 Vite 输出目录一致，<code>npx cap sync</code> 把这份产物拷进 <code>android/app/src/main/assets/public</code> 与 iOS 的 <code>App/App/public</code>，<code>server.androidScheme: 'https'</code> 让 Android WebView 以 https 源加载本地页面；原生工程本身（<code>android/</code>、<code>ios/</code>）由 <code>npx cap add</code> 生成、不随源码维护，CI 里的 <code>build.yml</code> 与 <code>codemagic.yaml</code> 分别承担安卓免签名 debug 包与 iOS Ad-Hoc 签名包。从“把内容写进 TS”到“手机上点开就能读”，整条链路没有一处运行时服务端依赖——这正是「墨阅」这个名字想表达的：离线，但不将就。</p>`;export{e as default};
