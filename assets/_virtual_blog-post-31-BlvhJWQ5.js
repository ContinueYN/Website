const e=`<p>这个网站的用户能看到的动作并不多：打开后等一小会儿 3D 小球、在首页一路滚下去、点进博客切到文章页、右上角切主题、点分类按钮筛文章。但把这些动作串起来的代码分布在 <code>src/main.ts</code>、<code>src/App.vue</code>、<code>src/router/index.ts</code> 和两个 composable 里。我想按「入口 → 根组件 → 响应式 → 路由 → 数据」的顺序，把它们和 Vue 3 运行时里真正发生的事一一对上。</p>

<h2>实现效果</h2>

<h3>两条启动路径</h3>
<p>直接打开站点根路径时，页面先显示 <code>index.html</code> 里的加载遮罩。桌面端（支持 WebGPU、非移动端、没有开启减少动态效果）会在遮罩后面先挂载 3D 碎片球转场，球的第一帧渲染完成、加载遮罩淡出之后，用户点一下小球，80 块碎面拼合再铺满屏幕，首页内容这时才被挂载并淡入；如果设备不满足条件，<code>shouldSkipCluster()</code> 返回 true，遮罩停留 650ms 后淡出，首页内容直接出现，整个过程不加载 three.js。</p>
<p>直接打开 <code>#/blog</code> 或 <code>#/blog/1</code> 则是另一条路：加载遮罩一结束就淡出，博客页不做 3D 开场。这个差异完全由 <code>main.ts</code> 在 <code>mount</code> 之前打的一个标记决定：只有当初始路径不以 <code>/blog</code> 开头、且不需要跳过 3D 时，才把 <code>window.__awaitCluster</code> 设为 true；<code>App.vue</code> 在 <code>onMounted</code> 里读到它，就把 <code>showIntro</code> 置为 true 并动态加载转场逻辑。模板里 <code>v-if="isBlogPath"</code>、<code>v-else-if="showContent"</code>、<code>v-else</code> 三个分支，分别对应博客、首页、以及加载期间的空白。</p>

<h3>路由切换时的反馈</h3>
<ul>
<li>点博客卡片调用 <code>router.push({ name: 'BlogPost', params: { id } })</code>，地址栏变成 <code>#/blog/7</code>；路由表里 <code>/blog/:id</code> 配了 <code>props: true</code>，但文章组件实际读取的是 <code>route.params.id</code>。</li>
<li>每次导航开始，<code>router.beforeEach</code> 给 <code>html</code> 加上 <code>page-loading</code> 类，全站指针切成旋涡样式，盖住目标组件异步加载和淡入淡出之间的空档；<code>afterEach</code> 后延迟 400ms 移除，导航出错则由 <code>onError</code> 立刻清掉。</li>
<li>博客视图外层是 <code>&lt;router-view v-slot="{ Component }"&gt;</code> 包着 <code>&lt;transition name="fade" mode="out-in"&gt;</code>，列表和文章之间先淡出再淡入，同一时间只有一个页面在 DOM 里。</li>
<li>文章页的目录只在正文 h2 多于一个时出现；滚动时当前阅读位置对应的条目会高亮；底部的上一篇、下一篇按 <code>blogPosts.json</code> 的数组顺序给出。</li>
</ul>

<h3>主题与筛选</h3>
<ul>
<li>点导航栏的主题按钮：<code>isDark</code> 取反，写入 <code>localStorage</code> 的 <code>theme</code> 键，同时给 <code>html</code> 切换 <code>dark</code> 类；根节点 <code>#app</code> 的 <code>dark</code> 类跟着变，粒子背景的 <code>particle-count</code> 在 120（深色）与 60（浅色）之间切换，<code>connect-distance</code> 在 150 与 100 之间切换。</li>
<li>刷新页面后，<code>useTheme</code> 在 <code>onMounted</code> 里从 <code>localStorage</code> 读回 <code>theme</code>，没有记录就跟随系统 <code>prefers-color-scheme</code>。入口脚本一执行，<code>main.ts</code> 还会按系统偏好给 <code>html</code> 加上 <code>theme-day</code> 或 <code>theme-night</code> 类，避免主题闪烁。</li>
<li>博客页点「性能」分类按钮，卡片网格立刻只剩性能类文章；把分类切回「全部」，<code>filterByCategory</code> 直接返回整个数组。顶部统计里的文章数与分类数分别来自 <code>blogPosts.length</code> 与 <code>uniqueCategories.length</code>。</li>
</ul>

<table>
<thead><tr><th>用户看到的现象</th><th>对应代码位置</th><th>背后的 Vue 能力</th></tr></thead>
<tbody>
<tr><td>根路径等 3D 开场后才出现首页</td><td><code>main.ts</code> 的 <code>__awaitCluster</code> 与 <code>App.vue</code> 的 <code>v-else-if="showContent"</code></td><td>条件渲染由响应式状态驱动</td></tr>
<tr><td>地址变了但页面不刷新</td><td><code>router/index.ts</code> 的 <code>createWebHashHistory()</code></td><td>hashchange 监听与路由匹配</td></tr>
<tr><td>点分类只重算列表</td><td><code>Blog.vue</code> 的 <code>filteredPosts</code></td><td>computed 的惰性与缓存</td></tr>
<tr><td>主题在首页与博客页之间保持一致</td><td><code>App.vue</code> 的 <code>provide('theme', …)</code></td><td>依赖注入共享同一份 ref</td></tr>
<tr><td>切文章时右侧目录跟着换</td><td><code>BlogPost.vue</code> 的 <code>watch(currentPost, buildToc)</code></td><td>watch 回调与 nextTick</td></tr>
</tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<h3>五层职责划分</h3>
<p>项目是 Vue 3.5 + TypeScript + Vite 7 的纯静态 SPA，没有后端，文章数据直接打进 JS。按职责分成五层：</p>

<table>
<thead><tr><th>层</th><th>文件</th><th>职责</th></tr></thead>
<tbody>
<tr><td>入口</td><td><code>src/main.ts</code></td><td>样式加载顺序、加载协调标记、模型预取、主题初值、全局错误处理、createApp/use/mount</td></tr>
<tr><td>根组件</td><td><code>src/App.vue</code></td><td>背景、3D 转场、博客 router-view、首页内容、provide 主题</td></tr>
<tr><td>路由</td><td><code>src/router/index.ts</code></td><td>四条路由、hash history、滚动恢复</td></tr>
<tr><td>状态与数据</td><td><code>src/composables/useTheme.ts</code>、<code>src/composables/useBlogPosts.ts</code></td><td>主题 ref、文章数组与派生查询</td></tr>
<tr><td>内容</td><td><code>src/data/blogPosts.json</code></td><td>文章元数据与 HTML 正文</td></tr>
</tbody>
</table>

<h3>关键取舍</h3>
<ul>
<li><strong>不用全局状态库</strong>：需要跨组件共享的只有主题一份状态，<code>App.vue</code> 调用一次 <code>useTheme()</code> 后 <code>provide('theme', …)</code>，博客页用 <code>inject</code> 取同一份。若每个组件都自己调 <code>useTheme()</code>，会各自新建一个 <code>ref</code>，彼此不同步——<code>src/views/Home.vue</code> 里还是这种早期写法，所以它现在不参与首页渲染。</li>
<li><strong>首页不走 router-view</strong>：<code>/</code> 虽然还指向 <code>views/Home.vue</code>，但 <code>App.vue</code> 对非 <code>/blog</code> 路径直接渲染 Header/Hero/About/Skills/Projects/Contact/Footer，这样内容才能等 3D 开场结束后再挂载，而不是随路由立刻出现。</li>
<li><strong>数据只有一份</strong>：列表、筛选、详情、上下篇全部读 <code>useBlogPosts()</code> 里那一个 <code>ref(blogPostsData)</code>，没有第二处拷贝。</li>
<li><strong>页面级代码分割</strong>：四个视图都用 <code>() =&gt; import(...)</code> 动态导入，只有访问到对应页面时才下载它的 chunk。</li>
<li><strong>hash 路由</strong>：部署在 GitHub Pages 这类只能托管静态文件的环境，不需要服务端回退规则。</li>
<li><strong>宽松类型处如实保留</strong>：<code>getPostById</code> 里的 <code>(post: any)</code>、博客页的 <code>inject&lt;any&gt;('theme')</code>，因为 JSON 导入的数组元素类型较宽，没有单独定义文章接口。</li>
</ul>

<h2>原理拆解</h2>

<h3>createApp、use 与 mount 各自做了什么</h3>
<p><code>createApp(App)</code> 返回的不是 DOM 也不是组件，而是一个应用实例：它持有根组件、应用级上下文（全局组件、指令、provide 表、<code>config</code>）。<code>app.use(router)</code> 调用插件的 <code>install(app)</code>，并把插件记进已安装集合防止重复安装；Vue Router 的 <code>install</code> 注册全局的 <code>RouterLink</code>、<code>RouterView</code>，provide 出 <code>router</code> 实例，并在浏览器环境下直接对当前地址发起首次路由解析。这些动作都发生在 <code>install</code> 阶段，所以 <code>app.use(router)</code> 必须写在 <code>app.mount('#app')</code> 之前，否则根组件渲染时拿不到路由提供的能力；而 <code>router.beforeEach/afterEach/onError</code> 只是往路由器的钩子数组里追加函数，注册早晚都不影响，只要赶在首次导航完成前即可。</p>
<p><code>app.mount('#app')</code> 把根组件变成一个 vnode，交给渲染器的 <code>render</code> 做首次 patch：创建真实 DOM 节点、执行组件的 <code>setup()</code>、把渲染函数包成一个渲染 effect 并立即运行一次。从这一刻起，这个 effect 读过的每个响应式数据都记下了它。挂在 <code>app.config.errorHandler</code> 上的处理器会由渲染器在调用组件渲染、生命周期钩子、watch 回调和事件处理时统一兜底，所以渲染或生命周期里抛出的错误会带着出错实例和阶段信息（第三个参数 <code>info</code>）进到日志里，而不是静默中断整棵树。</p>

<h3>script setup 到底编译成了什么</h3>
<p><code>@vitejs/plugin-vue</code> 在构建期就把 <code>.vue</code> 拆开：<code>&lt;template&gt;</code> 编译成一个 render 函数，里面是 <code>createElementBlock</code>、<code>createElementVNode</code>、<code>toDisplayString</code> 这类运行时辅助调用；<code>&lt;script setup lang="ts"&gt;</code> 的顶层绑定被编译进组件的 <code>setup()</code>，同时生成一份绑定信息让模板编译结果直接按变量名访问它们。因此我不用像 Options API 那样把数据 <code>return</code> 出来，代码里也没有 <code>this</code>。</p>
<p>模板里的几个语法同样是编译期消解的：</p>
<ul>
<li><code>v-if</code> / <code>v-else-if</code> / <code>v-else</code> 编译成连续的三元表达式，一次渲染只执行命中的分支，其余分支连 vnode 都不会创建——这就是 <code>showContent</code> 为 false 时首页组件根本没挂载，而不是 display:none 的原因。</li>
<li><code>:class="{ 'dark': isDark }"</code> 编译成 <code>normalizeClass</code> 调用，与静态 class 合并成一个结果。</li>
<li><code>&lt;component :is="Component" /&gt;</code> 编译成 <code>resolveDynamicComponent(Component)</code>，交给外层 <code>&lt;transition&gt;</code> 后由它负责给进出场元素挂上 <code>fade-enter-from</code> 这类过渡类。</li>
<li>模板里写 <code>isDark</code> 而不写 <code>.value</code>，是因为模板编译产物会对 <code>setup</code> 暴露的 ref 自动解包；回到 <code>.ts</code> 代码里就必须显式 <code>isDark.value</code>，<code>useTheme.ts</code> 里每一处赋值都遵守了这一点。</li>
</ul>
<p>因为这些工作都在构建期完成，浏览器运行时没有模板解析器，只剩纯 JS 的 render 函数。代价是：首屏必须等入口 JS 下载执行完才可能出现任何组件内容，这也是路由视图必须拆包、加载动画必须写在 <code>index.html</code> 内联脚本里的根本原因。</p>

<h3>响应式：Proxy 上的 get 与 set</h3>
<p><code>ref(false)</code> 对基本值把它存在内部字段上，通过 <code>value</code> 访问器读写；如果传入对象（比如文章数组），内部会再包一层 <code>Proxy</code>。读 <code>isDark.value</code> 时，<code>track</code> 把当前的 <code>activeEffect</code>——对组件来说就是那个渲染 effect——记录到该属性的依赖集合里；写 <code>isDark.value = !isDark.value</code> 时，比较新旧值不同后调用 <code>trigger</code>，把依赖集合里的 effect 取出来交给调度器。</p>
<p>调度器并不会同步重渲染，而是 <code>queueJob</code> 把组件的更新函数放进一个按实例 id 排序的队列，再用一个已 resolve 的 Promise 的 <code>.then</code> 把 <code>flushJobs</code> 推到微任务里。这样同一次事件里连续改多个 ref，组件也只重渲染一次；父组件的 id 小于子组件，所以父先更新、子后更新，子组件拿到的 props 是父已经算好的新值。flush 时对每个排队的实例重新执行渲染 effect，生成新 vnode，再与旧 vnode 做 patch 得到 DOM 差异。</p>
<p>在这个网站里，<code>isDark</code> 被根节点 <code>#app</code> 的 class、传给 <code>ArtBackground</code> 与 <code>Header</code> 的 props、博客页两个视图里的 <code>isDark</code> 同时读取；一次 <code>toggleTheme</code> 让它们在同一帧里一起更新，靠的就是「一次触发、微任务里合并 flush」这条路径，而不是每个组件各挂一个监听器。</p>

<h3>computed 的惰性与缓存</h3>
<p><code>Blog.vue</code> 里的 <code>filteredPosts = computed(() =&gt; filterByCategory(selectedCategory.value))</code> 返回一个带 <code>.value</code> 的 computed ref。它内部也持有一个 effect，但被标记为惰性：只有读取 <code>.value</code> 时才检查自己是否「脏」，脏了才重新执行回调并缓存结果；它的依赖是 <code>selectedCategory</code>，以及回调中间接读到的 <code>blogPosts</code>。当 <code>selectedCategory</code> 被写入时，触发流程只会把 computed 标脏，并通知真正订阅了 <code>filteredPosts</code> 的渲染 effect 去重渲染，重渲染时再读 <code>.value</code> 才真正执行过滤。所以模板里无论读几次 <code>filteredPosts</code>，一轮渲染只过滤一次；没点过分类按钮时，这个 <code>filter</code> 一次都不会跑。</p>
<p><code>useBlogPosts.ts</code> 的 <code>uniqueCategories</code> 同理：依赖 <code>blogPosts</code>，而整个应用里它一直是同一份 JSON 数组，不会变，所以 <code>Set</code> 去重只执行一次，之后一直命中缓存。两个 computed 都不会在每次路由切换时重复计算。</p>

<h3>provide / inject 与 props 的边界</h3>
<p><code>App.vue</code> 的 <code>provide('theme', { isDark, toggleTheme })</code> 把键和值存在当前组件实例的 <code>provides</code> 对象上；子组件的 <code>inject('theme')</code> 沿父链逐级向上查找这个键，拿到的是同一个对象，其中的 <code>isDark</code> 也是同一个 ref。因为 <code>Blog.vue</code>、<code>BlogPost.vue</code> 是 <code>App.vue</code> 的后代（中间隔着 <code>router-view</code> 与动态 <code>&lt;component&gt;</code>），<code>inject</code> 不需要任何中间层配合就能拿到主题。</p>
<p>如果换成 props：<code>&lt;router-view v-slot="{ Component }"&gt;</code> 拿到的是动态组件，没法预先声明它的 props，主题就得写成 <code>&lt;component :is="Component" :is-dark="isDark" /&gt;</code>，并在每个视图里接着往下传。反过来，<code>Header</code> 的 <code>:isDark</code> 与 <code>@toggle-theme</code>、<code>ClusterIntro</code> 的 <code>:mode</code> 是典型的「父给子一个参数或要一个事件」，用 props/emit 更直观，数据流向在模板上一眼可见。取舍是：<strong>跨多层的共享服务用 provide/inject，明确的一对一传参用 props</strong>。代价是注入源不出现在模板里、类型也弱，所以两处都写了 <code>inject&lt;any&gt;('theme')</code>。</p>

<h3>hash 模式、懒加载与滚动恢复</h3>
<p><code>createWebHashHistory()</code> 把路由位置存在 <code>location.hash</code> 里。当地址是 <code>https://www.continueyn.site/#/blog/1</code> 时，浏览器发给服务器的只是根路径 <code>/</code>，片段不参与请求；从 <code>#/blog/1</code> 切到 <code>#/blog/2</code> 也只是改 hash，不产生网络请求，路由器监听的 <code>hashchange</code> 事件驱动它解析新路由并切换 <code>RouterView</code> 的组件。刷新时服务器要的仍然是 <code>index.html</code>，路由器读出 hash 还原页面，所以在 GitHub Pages 上刷新文章页不会 404——这是纯静态托管选 hash 模式的全部原因。若用 <code>createWebHistory</code>，<code>pushState</code> 改出来的路径在刷新时会真的向服务器请求，需要服务端把所有路径回退到 <code>index.html</code>。</p>
<p>路由组件写成 <code>() =&gt; import('../views/Blog.vue')</code> 后，这个函数在构建期被 Rollup 识别为动态入口：<code>Blog.vue</code> 及其独占依赖被拆成独立 chunk，四个视图各一份，只在首次访问时加载。产物里能看到对应的 <code>Blog-Cf8htjKH.js</code>（4,063 字节）、<code>BlogPost-BFPdNHWa.js</code>（7,591 字节）、<code>Home-DKBIWHcy.js</code>（1,060 字节）与 <code>NotFound-KEHrzpoa.js</code>（1,024 字节）。导航进入时 <code>RouterView</code> 调用这个工厂拿到 Promise，等组件解析完才挂载，这段时间就是 <code>page-loading</code> 指针要盖住的空档。<code>scrollBehavior(to, from, savedPosition)</code> 里，浏览器前进/后退时路由会还原记录的位置 <code>savedPosition</code>，新进入页面则返回 <code>{ top: 0 }</code> 回到顶部。</p>

<h3>JSON 直接导入与「数组顺序就是上下篇顺序」</h3>
<p><code>useBlogPosts.ts</code> 第一句就是 <code>import blogPostsData from '../data/blogPosts.json'</code>。Vite 内置 JSON 插件，会把 <code>.json</code> 转成一个 ES 模块，默认导出整个对象，因此不需要自己写 <code>fetch</code> 与解析；构建产物里这段数据被内联进 <code>useBlogPosts-DqaxpXMn.js</code>，这就是它达到 1,087,808 字节的原因——所有文章的正文 HTML 都在里面。</p>
<p><code>ref(blogPostsData)</code> 之后，<code>blogPosts.value</code> 是一个深层响应式代理。但 <code>getPrevPost</code> 和 <code>getNextPost</code> 的写法是先用 <code>findIndex</code> 找到当前文章在数组里的下标，再取 <code>index - 1</code> 或 <code>index + 1</code>，所以上一篇/下一篇完全取决于 <code>blogPosts.json</code> 里的排列顺序，与日期、id 大小都无关。列表顺序、分类筛选结果、上下篇导航读的是同一个数组，因此只要重排这个 JSON 的条目，这三处会同时改变——把新文章插到数组中间，相邻两篇文章的「上一篇/下一篇」也会跟着换。</p>

<h3>watch、nextTick 与文章目录的重建</h3>
<p><code>BlogPost.vue</code> 的 <code>currentPost</code> 是由 <code>route.params.id</code> 算出的 computed。在 <code>#/blog/5</code> 与 <code>#/blog/6</code> 之间切换时命中的是同一条路由记录，Vue Router 会复用 <code>BlogPost</code> 组件实例，不会重新走 <code>onMounted</code>；所以目录重建放在 <code>watch(currentPost, buildToc)</code> 里，文章一变就重新扫描正文。</p>
<p><code>buildToc</code> 第一句是 <code>await nextTick()</code>：此时 <code>v-html</code> 的新正文还没写进 DOM，组件渲染 effect 在等待本轮 flush，而 <code>nextTick</code> 返回的 Promise 恰好在该次 flush 的微任务之后 resolve，<code>bodyRef</code> 里的 h2 才是新文章的内容。之后给每个 h2 写 id、生成 <code>toc</code> 数组，再用 <code>IntersectionObserver</code> 观察；<code>rootMargin: '-15% 0px -75% 0px'</code> 把视口收缩成从顶部 15% 到 25% 的一条横带，h2 进入这条带时把它的 id 写进 <code>activeHeading</code>，目录高亮随之更新。<code>onMounted</code> 里也主动调了一次 <code>buildToc()</code>，源码注释写明了不能改成 immediate watch 的原因：setup 阶段回调执行时 DOM 尚未挂载，目录会静默为空。</p>

<h2>代码讲解</h2>

<h3>入口与路由表</h3>
<p>先看入口。前面的注释块只做一件事：从 hash 里读出初始路径（默认 <code>/</code>），用 <code>router.resolve</code> 得到规整后的路径，只要不是博客且 <code>shouldSkipCluster()</code> 为假，就设置 <code>window.__awaitCluster = true</code>。注意这段代码位于 <code>createApp</code> 之前，此时路由器对象已经创建，但还没有安装、也没有开始导航，<code>resolve</code> 只是纯匹配，不触发组件加载。后半段是全局钩子和应用装配：<code>beforeEach</code> 加类、<code>afterEach</code> 延时移除、<code>onError</code> 兜底，最后 <code>app.use(router)</code> 再 <code>app.mount('#app')</code>。</p>

<pre><code class="language-ts">// 只读 hash 判断初始路径：直达博客时不等 3D 开场
{
  const hashPath = window.location.hash.replace(/^#/, '') || '/'
  const initialPath = router.resolve(hashPath).path
  if (!initialPath.startsWith('/blog') &amp;&amp; !shouldSkipCluster()) {
    ;(window as unknown as { __awaitCluster?: boolean }).__awaitCluster = true
  }
}

const app = createApp(App)
const rootEl = document.documentElement
const clearLoadingCursor = () =&gt; rootEl.classList.remove('page-loading')
router.beforeEach(() =&gt; rootEl.classList.add('page-loading'))
router.afterEach(() =&gt; { window.setTimeout(clearLoadingCursor, 400) })
router.onError(clearLoadingCursor)

app.config.errorHandler = (err, instance, info) =&gt; {
  console.error('Global error:', err)
  console.error('Error info:', info)
}
app.use(router)
app.mount('#app')</code></pre>

<p>路由表非常短，却能看出三个关键点：四条路由的 <code>component</code> 全是工厂函数，Rollup 会为每个 <code>import()</code> 生成独立 chunk；<code>/blog/:id</code> 开了 <code>props: true</code>，把动态段作为 prop 交给组件；<code>scrollBehavior</code> 优先采用 <code>savedPosition</code>，否则回顶。<code>history</code> 用的是 <code>createWebHashHistory()</code>，所以所有地址都以 <code>#/</code> 开头。</p>

<pre><code class="language-ts">const routes = [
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
})</code></pre>

<h3>根组件与模板</h3>
<p>根组件的模板是整站的路由中枢。博客分支里 <code>router-view</code> 用作用域插槽把当前匹配到的组件拿到手，再交给 <code>transition</code> 与动态 <code>&lt;component&gt;</code>；首页分支不带任何路由出口，而是把五个区块直接写在 <code>v-else-if="showContent"</code> 下面。这样加载期间 <code>v-else</code> 分支渲染的是空内容，等 <code>revealContent()</code> 把 <code>showContent</code> 写成 true，首页才第一次挂载。</p>

<pre><code class="language-html">&lt;!-- 博客相关页面：router-view + 过渡 --&gt;
&lt;template v-if="isBlogPath"&gt;
  &lt;router-view v-slot="{ Component }"&gt;
    &lt;transition name="fade" mode="out-in"&gt;
      &lt;component :is="Component" /&gt;
    &lt;/transition&gt;
  &lt;/router-view&gt;
&lt;/template&gt;

&lt;!-- 首页内容：等待加载动画完成后才渲染 --&gt;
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

&lt;!-- 加载中：空白，index.html 的遮罩正在播放动画 --&gt;
&lt;template v-else&gt;&lt;/template&gt;</code></pre>

<p>对应的脚本部分只有几行，却是全站状态流的源头：<code>useTheme()</code> 只在这里调用一次，得到 <code>isDark</code> 与 <code>toggleTheme</code>；<code>isBlogPath</code> 用 computed 从当前路由派生；<code>provide</code> 把主题对象下发。由于 <code>isDark</code> 是 ref，放进对象传给子组件后仍然是响应式的，子组件读写它都会连通到根节点的渲染。</p>

<pre><code class="language-ts">const { isDark, toggleTheme } = useTheme()
const route = useRoute()
const showContent = ref(false)

// 计算是否是博客相关路径
const isBlogPath = computed(() =&gt; {
  return route.path.startsWith('/blog')
})

// 提供主题状态和切换函数给所有子组件
provide('theme', {
  isDark,
  toggleTheme
})</code></pre>

<h3>主题与文章数据</h3>
<p><code>useTheme</code> 把「系统偏好 + 用户选择」两个来源收在一处：<code>toggleTheme</code> 改 ref、写 <code>localStorage</code>、切 <code>html</code> 的 <code>dark</code> 类；<code>initTheme</code> 在 <code>onMounted</code> 时执行，优先用存储值，其次用 <code>matchMedia('(prefers-color-scheme: dark)').matches</code>。注意 <code>storage.get&lt;string&gt;(…)</code> 与 <code>isDark.value</code> 的写法：在 <code>.ts</code> 里必须显式访问 <code>.value</code>，模板里才自动解包。</p>

<pre><code class="language-ts">export function useTheme() {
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

<p>文章数据层是一个没有副作用的 composable。JSON 被静态导入后直接交给 <code>ref</code>，<code>uniqueCategories</code> 用 computed 去重，<code>getPostById</code> 用 <code>find</code>，<code>getNextPost</code> 依赖 <code>findIndex</code> 加下标偏移。值得留意 <code>getPostById</code> 中的 <code>(post: any)</code>：JSON 导入无法推断文章结构，这里没有额外定义接口，类型检查在这一点上是放开的，但运行时行为就是普通的对象查找。</p>

<pre><code class="language-ts">import { ref, computed } from 'vue'
import blogPostsData from '../data/blogPosts.json'

export function useBlogPosts() {
  const blogPosts = ref(blogPostsData)

  // 所有唯一分类：Set 去重后转数组
  const uniqueCategories = computed(() =&gt; {
    const categories = new Set(blogPosts.value.map((post: { category: string }) =&gt; post.category))
    return Array.from(categories)
  })

  // 根据 ID 获取单篇文章（JSON 数据未声明接口，这里如实用 any）
  const getPostById = (id: number) =&gt; {
    return blogPosts.value.find((post: any) =&gt; post.id === id)
  }

  // 下一篇：取数组中的下一个元素
  const getNextPost = (currentId: number) =&gt; {
    const index = blogPosts.value.findIndex(post =&gt; post.id === currentId)
    return index &lt; blogPosts.value.length - 1 ? blogPosts.value[index + 1] : null
  }
}</code></pre>

<h3>列表筛选与详情目录</h3>
<p>博客列表页把「注入主题 + 组合数据 + 计算筛选结果」三件事并排写好。<code>selectedCategory</code> 是一个本地 ref，初始值「全部」；模板里的分类按钮带 <code>@click="selectedCategory = category"</code>，点击即是给这个 ref 赋值，随后上面的 <code>filteredPosts</code> 被标脏、组件重渲染、列表更新，全程没有手动操作 DOM。</p>

<pre><code class="language-ts">import { ref, computed, inject } from 'vue'
import { useBlogPosts } from '../composables/useBlogPosts'

const router = useRouter()
const selectedCategory = ref('全部')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { isDark, toggleTheme } = inject&lt;any&gt;('theme')
const { blogPosts, uniqueCategories, filterByCategory } = useBlogPosts()

const filteredPosts = computed(() =&gt; filterByCategory(selectedCategory.value))

const navigateToPost = (id: number) =&gt; {
  router.push({ name: 'BlogPost', params: { id } })
}</code></pre>

<p>最后是文章详情页里与生命周期配合最紧的一段。<code>buildToc</code> 先断开旧的观察器，避免上一篇的 h2 继续触发回调；再 <code>await nextTick()</code> 等 <code>v-html</code> 的 DOM 更新完成，然后从 <code>bodyRef</code> 里查 h2、写 id、生成目录并挂上观察器。用 <code>watch(currentPost, buildToc)</code> 而不是 watch 路由，是因为「当前文章」本身就是路由参数的 computed 派生值，这样只要文章对象变了就重建，同一路由复用组件实例时也不会漏掉。</p>

<pre><code class="language-ts">const currentPostId = computed(() =&gt; Number(route.params.id))
const currentPost = computed(() =&gt; getPostById(currentPostId.value))

const buildToc = async () =&gt; {
  await nextTick()
  if (tocObserver) {
    tocObserver.disconnect()
    tocObserver = null
  }
  const root = bodyRef.value
  if (!root) return
  const h2s = Array.from(root.querySelectorAll&lt;HTMLElement&gt;('h2'))
  toc.value = h2s.map((el, i) =&gt; {
    const id = \`heading-\${currentPostId.value}-\${i}\`
    el.id = id
    return { id, text: el.textContent || '' }
  })
  if (toc.value.length &gt; 1 &amp;&amp; 'IntersectionObserver' in window) {
    tocObserver = new IntersectionObserver((entries) =&gt; {
      entries.forEach((entry) =&gt; {
        if (entry.isIntersecting) activeHeading.value = entry.target.id
      })
    }, { rootMargin: '-15% 0px -75% 0px' })
    h2s.forEach((el) =&gt; tocObserver!.observe(el))
  }
}

// 组件复用（上一篇/下一篇导航）时，文章变化需重建目录
watch(currentPost, buildToc)</code></pre>

<blockquote>把整条链路串起来看：entry 里的 <code>createApp</code> 建实例、<code>app.use</code> 装路由、<code>mount</code> 起渲染 effect；模板在构建期就变成了 render 函数；ref 与 computed 通过 Proxy 的 track / trigger 通知渲染 effect，更新被合并进一个微任务队列；路由用动态 import 把页面切成按需 chunk，hash 模式让静态托管刷新不 404；数据则只有 <code>blogPosts.json</code> 一个来源，顺序即内容。</blockquote>`;export{e as default};
