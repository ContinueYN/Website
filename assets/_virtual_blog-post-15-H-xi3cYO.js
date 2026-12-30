const e=`<p>这个站点的博客没有 CMS、没有 Markdown 构建流水线，文章就是 <code>src/data/blogPosts.json</code> 里的一个个对象，正文以 HTML 字符串存放。全部数据访问逻辑收敛在一个五十多行的 <code>useBlogPosts</code> 里，却支撑起了分类筛选、分类配色、上下篇导航、自动目录与滚动高亮。这篇文章讲清楚这份 JSON 如何一路流到列表卡片与阅读页的每一个交互上。</p>

<h2>实现效果</h2>

<h3>列表页 <code>/#/blog</code></h3>
<ul>
<li><strong>Hero 区</strong>：顶部是「— BLOG · ブログ —」眉题、渐变文字标题「文 章」和一句副标题；下方的玻璃胶囊统计条直接读取数据长度：<code>blogPosts.length</code> 篇文章、<code>uniqueCategories.length</code> 个分类。按当前 JSON，显示为 18 篇文章、4 个分类。</li>
<li><strong>分类筛选</strong>：一排胶囊按钮「全部 / 架构 / 设计 / 性能 / 团队」，由 <code>['全部', ...uniqueCategories]</code> 渲染，当前选中项用渐变底色高亮；点击即切换 <code>selectedCategory</code>，下方卡片实时过滤，不需要任何请求。</li>
<li><strong>文章卡片</strong>：自适应网格（<code>grid-template-columns: repeat(auto-fill, minmax(330px, 1fr))</code>），桌面宽屏下为三列。每张卡包含日期（<code>2026-01-30</code> 显示为 <code>2026.01.30</code>）、阅读时长、标题、最多三行的摘要、最多 3 个标签和「阅读全文 →」。卡片顶部有一条 4px 渐变装饰条，颜色随分类变化，悬停时升高到 7px 并上浮 6px；右上角分类徽章、左上角 <code>✦</code> 星星同样消费分类色调。</li>
<li><strong>空状态</strong>：筛选结果为空时显示「暂无文章 / 该分类下还没有文章，敬请期待！」。</li>
<li><strong>进入文章</strong>：点击卡片执行 <code>router.push({ name: 'BlogPost', params: { id } })</code>，地址变为 <code>/#/blog/15</code>；页面切换带 <code>fade</code> 过渡（<code>mode="out-in"</code>）。</li>
</ul>

<h3>阅读页 <code>/#/blog/:id</code></h3>
<ul>
<li><strong>文章头</strong>：「← 返回文章列表」链接、分类徽章、日期、<code>readingTime</code> 分钟阅读、大标题、作者头像与「余诺 · 全栈开发者 · 记录成长」。整个 Hero 套用该文章分类的色调。</li>
<li><strong>正文</strong>：放在玻璃拟态卡片里，通过 <code>v-html</code> 渲染 <code>content</code>。二级标题左侧是渐变竖条，代码块是 macOS 窗口风格（左上角红黄绿三个圆点），行内代码使用当前分类的淡色底与主色。</li>
<li><strong>目录</strong>：桌面端右侧粘性定位（<code>position: sticky; top: 6rem</code>），列出正文中所有 <code>h2</code>；页面滚动时当前章节自动高亮（左侧出现主色竖线并加粗）。目录条目少于 2 条时不渲染。<strong>点击目录项平滑滚动</strong>到对应标题，并因标题上的 <code>scroll-margin-top: 90px</code> 而不会被固定导航栏遮住。</li>
<li><strong>底部</strong>：标签列表 + 三个分享按钮（微信 / 微博 / 知乎），点击都调用 <code>copyLink()</code> 复制当前链接；再往下是上一篇 / 下一篇卡片，没有则隐藏对应一侧。</li>
<li><strong>回到顶部</strong>：滚动超过 480px 时右下角浮出圆形按钮，点击平滑回到顶部。</li>
<li><strong>文章不存在</strong>：<code>currentPost</code> 为空时显示「文章未找到」与返回博客首页的按钮。</li>
<li><strong>响应式</strong>：视口 ≤ 1024px 时目录整列隐藏、布局变单列；≤ 768px 时上下篇导航也变单列。开启 <code>prefers-reduced-motion</code> 时星标与装饰动画全部停止。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<h3>模块分工</h3>
<table>
<thead>
<tr><th>层</th><th>位置</th><th>职责</th></tr>
</thead>
<tbody>
<tr><td>数据</td><td><code>src/data/blogPosts.json</code></td><td>文章数组，每项 8 个字段；构建时打进 bundle，运行时零请求</td></tr>
<tr><td>类型</td><td><code>src/types/index.ts</code></td><td><code>BlogPost</code> 接口描述文章结构</td></tr>
<tr><td>数据访问</td><td><code>src/composables/useBlogPosts.ts</code></td><td>分类去重、按 id 查询、上下篇、按分类筛选</td></tr>
<tr><td>列表页</td><td><code>src/views/Blog.vue</code></td><td>Hero 统计、分类胶囊、卡片网格、空状态、跳转</td></tr>
<tr><td>阅读页</td><td><code>src/views/BlogPost.vue</code></td><td>正文渲染、目录构建与高亮、分享、上下篇、回到顶部</td></tr>
<tr><td>路由</td><td><code>src/router/index.ts</code></td><td><code>/blog</code> 与 <code>/blog/:id</code> 懒加载，切换后回到顶部</td></tr>
<tr><td>宿主</td><td><code>src/App.vue</code></td><td>博客路径走 <code>router-view</code>；跳过 3D 开场；路由变化后刷新 AOS</td></tr>
</tbody>
</table>

<h3>设计决策</h3>
<ol>
<li><strong>正文存 HTML 而不是 Markdown。</strong> 站点没有构建期 Markdown 解析依赖，文章是手写或生成的 HTML 片段，带 <code>language-*</code> 类名，渲染时直接 <code>v-html</code>；排版规则全部由阅读页的 <code>:deep()</code> CSS 控制。</li>
<li><strong>分类配色写在 CSS 变量里。</strong> JS 只把分类名映射成一个类名（<code>tone-violet</code> 等），具体颜色由四个 CSS 变量驱动；同一张卡片的装饰条、光晕、徽章、标题 hover 全部读同一组变量。</li>
<li><strong>目录从 DOM 反推。</strong> 不在 JSON 里额外维护 toc 字段，而是渲染完成后 <code>querySelectorAll('h2')</code> 当场生成，标题文字与正文永远一致。</li>
<li><strong>文章数组的顺序就是上下篇顺序。</strong> <code>getPrevPost</code> / <code>getNextPost</code> 以 <code>findIndex</code> 定位后取相邻项，想调整顺序只需调整 JSON 数组。</li>
<li><strong>阅读页用路由参数的计算属性驱动。</strong> <code>currentPostId</code> 从 <code>route.params.id</code> 派生，上一篇 / 下一篇跳转时组件实例被复用，所有内容自动更新，只需在 <code>watch(currentPost)</code> 里重建一次目录。</li>
</ol>

<h2>原理拆解</h2>

<h3>数据流：JSON → ref → computed → 视图</h3>
<p><code>useBlogPosts()</code> 内部只有 <code>const blogPosts = ref(blogPostsData)</code> 一个响应式源：<code>uniqueCategories</code> 是由它派生的 <code>computed</code>（<code>Set</code> 去重后转数组，顺序等于各分类在数组中首次出现的顺序）；<code>getPostById</code>、<code>getPrevPost</code>、<code>getNextPost</code>、<code>filterByCategory</code> 是读取 <code>blogPosts.value</code> 的普通函数。列表页把 <code>filterByCategory(selectedCategory.value)</code> 包进 <code>computed</code>，所以只要 <code>selectedCategory</code> 变，<code>filteredPosts</code> 就重新计算；<code>useBlogPosts</code> 本身不持有任何全局状态，每个调用它的组件得到的是各自独立的一套闭包，但读的是同一份 JSON 数据。</p>
<p>注意 <code>useBlogPosts</code> 每次调用都会执行 <code>ref(blogPostsData)</code>，Blog.vue 和 BlogPost.vue 各自持有一份引用同一个底层数组的 ref。由于数据是只读的，这不会带来同步问题，反而避免了模块级单例带来的测试与热更新负担。</p>

<h3>分类色调：一个映射函数 + 两组 CSS 变量</h3>
<p>两个视图里都写了同一段 <code>CATEGORY_TONES</code> 映射：架构 → <code>tone-violet</code>、设计 → <code>tone-pink</code>、性能 → <code>tone-gold</code>、团队 → <code>tone-teal</code>，未知分类回退 <code>tone-teal</code>。每个色调类在浅色模式下声明四个变量：</p>
<table>
<thead>
<tr><th>类名</th><th><code>--card-grad</code></th><th><code>--card-glow</code></th><th><code>--cat-bg</code></th><th><code>--cat-color</code></th></tr>
</thead>
<tbody>
<tr><td><code>tone-violet</code>（架构）</td><td><code>#a78bfa → #ddd6fe</code></td><td><code>rgba(167,139,250,.4)</code></td><td><code>rgba(167,139,250,.09)</code></td><td><code>#8b5cf6</code></td></tr>
<tr><td><code>tone-pink</code>（设计）</td><td><code>#f9a8d4 → #fce7f3</code></td><td><code>rgba(249,168,212,.45)</code></td><td><code>rgba(249,168,212,.11)</code></td><td><code>#ec4899</code></td></tr>
<tr><td><code>tone-gold</code>（性能）</td><td><code>#fcd34d → #fef3c7</code></td><td><code>rgba(252,211,77,.45)</code></td><td><code>rgba(252,211,77,.11)</code></td><td><code>#d97706</code></td></tr>
<tr><td><code>tone-teal</code>（团队）</td><td><code>#2dd4bf → #99f6e4</code></td><td><code>rgba(45,212,191,.4)</code></td><td><code>rgba(45,212,191,.09)</code></td><td><code>#0d9488</code></td></tr>
</tbody>
</table>
<p>深色模式（<code>.dark .tone-*</code>）把四组值整体换成更饱和的版本，例如 <code>.dark .tone-violet</code> 的 <code>--cat-color</code> 变为 <code>#c4b5fd</code>、<code>--cat-bg</code> 变为 <code>rgba(139, 92, 246, 0.15)</code>，保证在深色星空背景上仍有足够的对比度。这种「JS 出类名、CSS 出变量」的做法让卡片组件不需要知道任何颜色值，也方便后续新增分类时只加一个类。</p>

<h3>目录高亮：IntersectionObserver 的窄带 rootMargin</h3>
<p><code>buildToc()</code> 为每个 <code>h2</code> 生成形如 <code>heading-\${postId}-\${i}</code> 的稳定 id——带上 <code>postId</code> 是因为上下篇切换时组件被复用，旧标题的 id 需要与新文章区分；带上序号 <code>i</code> 则保证了即使正文里出现两个同名的二级标题也不会冲突。</p>
<p>高亮用的是一个 IntersectionObserver：<code>rootMargin: '-15% 0px -75% 0px'</code>。rootMargin 的四个值分别是上、右、下、左的内缩量，负的上边距 15% 把判定区域顶部压到视口 15% 处，负的下边距 75% 把底部抬到视口 25% 处——也就是说，观察者只看视口上方 15%～25% 之间那条高度约为视口 10% 的水平窄带。某个 <code>h2</code> 滚入这条带时回调里 <code>entry.isIntersecting</code> 为真，就把 <code>activeHeading</code> 设为它的 id。这样做的好处是：标题在视口中间经过时不会反复触发，只有真正滚到「阅读焦点区」的那一个标题会成为当前章节；向上滚动时，上方的标题重新进入窄带，又会把高亮换回去。回调只写不清空，避免两个标题都离开窄带时高亮闪烁消失。</p>
<p>另一个关键参数是标题上的 <code>scroll-margin-top: 90px</code>：点击目录调用 <code>scrollIntoView({ behavior: 'smooth', block: 'start' })</code> 时，滚动会停在标题顶部距视口顶部 90px 的位置，既避开固定头部，又恰好让标题落在高亮判定区附近。</p>

<h3>为什么首次目录要在 onMounted 构建，而文章变化用 watch</h3>
<p>一个看似自然但错误的做法是 <code>watch(currentPost, buildToc, { immediate: true })</code>。Vue 的 <code>immediate</code> 回调在 setup 阶段同步执行，此时模板还没首次渲染，<code>bodyRef.value</code> 是 <code>null</code>，<code>v-html</code> 里的 <code>h2</code> 也还不存在，<code>buildToc</code> 会安静地直接返回，目录永远为空。所以首次构建放在 <code>onMounted</code> 里；而当用户在上一篇 / 下一篇之间跳转时，路由复用同一个 <code>BlogPost</code> 组件实例，<code>onMounted</code> 不会再次触发，但 <code>currentPost</code> 计算属性会变，于是 <code>watch(currentPost, buildToc)</code> 负责重建。两条路径最终都进入 <code>buildToc</code>，而它第一件事是 <code>await nextTick()</code>，确保 <code>v-html</code> 的新 DOM 已经挂到 <code>bodyRef</code> 下再查询。</p>
<p>重建前必须 <code>tocObserver.disconnect()</code> 并把引用置空：旧的观察者还盯着上一篇文章的 <code>h2</code> 节点，不先断开既浪费资源，也可能在节点被替换后触发陈旧回调。组件卸载时 <code>onUnmounted</code> 再断一次，并移除 <code>scroll</code> 监听。</p>

<h3>v-html 的安全边界</h3>
<p><code>content</code> 直接进 <code>v-html</code>，所以边界必须清晰：数据源是仓库内随代码一起评审、一起构建的 JSON，不接受任何用户输入；站点 CSP 的 <code>script-src</code> 只放行自身、内联加载脚本与诗词 SDK，即便正文里混入 <code>&lt;script&gt;</code> 或内联事件处理器也不会被执行（<code>'unsafe-inline'</code> 只作用于 <code>index.html</code> 里那段加载脚本的信任范围，仍不建议在正文写内联事件）。换句话说，这里把「可信内容」当作编译期资产对待，而不是运行时数据；一旦未来要支持用户投稿，就必须改成 DOMPurify 之类的净化流程。</p>

<h3>博客路径与宿主 App.vue 的配合</h3>
<p>博客分支不走首页的 3D 开场：<code>main.ts</code> 解析初始 hash 后对 <code>/blog</code> 开头的路径不设置 <code>__awaitCluster</code>；<code>App.vue</code> 用 <code>isBlogPath</code>（<code>route.path.startsWith('/blog')</code>）决定渲染 <code>&lt;router-view&gt;</code> 而不是首页区块，并在 <code>loading-complete</code> 时直接派发 <code>intro-ready</code> 让遮罩淡出。路由表用 <code>scrollBehavior</code> 保证站内跳转默认回到顶部、前进后退恢复位置；<code>App.vue</code> 的 <code>watch(route)</code> 在每次路由变化 300ms 后调用 <code>AOS.refresh()</code>，让新渲染的 <code>data-aos</code> 元素重新登记入场动画，如果跳到博客路径还会顺手把 <code>showIntro</code> 置假。</p>

<h3>阅读页排版细节</h3>
<p>正文的所有样式都写在 <code>.post-content</code> 的 <code>:deep()</code> 选择器下：<code>h2</code> 使用 <code>border-left: 4px solid</code> 加 <code>border-image: var(--gradient-primary) 1</code> 实现渐变竖条；<code>h3</code> 用 3px 主色竖条并降低一点透明度；<code>blockquote</code> 左侧主色边、玻璃底、斜体；行内代码通过 <code>:deep(:not(pre) &gt; code)</code> 命中，背景 <code>var(--cat-bg)</code>、文字 <code>var(--cat-color)</code>，让不同分类的文章连行内代码配色都跟着变。代码块 <code>pre</code> 的背景固定为 <code>#1e2330</code>，顶部预留 <code>padding: 2.6rem</code>，左上角 11px 高的 <code>::before</code> 用三个 <code>radial-gradient</code> 画出 macOS 窗口的红、黄、绿按钮。</p>

<h2>代码讲解</h2>

<h3>1. 文章类型：八个字段</h3>
<p><code>BlogPost</code> 接口定义在 <code>src/types/index.ts</code>，与 JSON 字段一一对应。</p>
<pre><code class="language-ts">export interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  category: string
  readingTime: number
  tags: string[]
  content: string
}</code></pre>

<h3>2. useBlogPosts：全部数据访问集中在一处</h3>
<p>分类去重、按 id 查找、上下篇、按分类筛选四个纯读取函数加一个 <code>computed</code>，就是整个博客的数据层。<code>filterByCategory</code> 对「全部」做了特判，直接返回原数组引用，不产生额外拷贝。</p>
<pre><code class="language-ts">import { ref, computed } from 'vue'
import blogPostsData from '../data/blogPosts.json'
export function useBlogPosts() {
  const blogPosts = ref(blogPostsData)
  // 计算属性：获取所有唯一的文章分类
  const uniqueCategories = computed(() =&gt; {
    const categories = new Set(blogPosts.value.map((post: { category: string }) =&gt; post.category))
    return Array.from(categories)
  })
  const getPostById = (id: number) =&gt; {
    return blogPosts.value.find((post: any) =&gt; post.id === id)
  }
  const getPrevPost = (currentId: number) =&gt; {
    const index = blogPosts.value.findIndex(post =&gt; post.id === currentId)
    // 如果不是第一篇，返回上一篇；否则返回 null
    return index &gt; 0 ? blogPosts.value[index - 1] : null
  }
  const getNextPost = (currentId: number) =&gt; {
    const index = blogPosts.value.findIndex(post =&gt; post.id === currentId)
    // 如果不是最后一篇，返回下一篇；否则返回 null
    return index &lt; blogPosts.value.length - 1 ? blogPosts.value[index + 1] : null
  }
  const filterByCategory = (category: string) =&gt; {
    if (category === '全部') {
      return blogPosts.value
    }
    return blogPosts.value.filter(post =&gt; post.category === category)
  }
  return { blogPosts, uniqueCategories, getPostById, getPrevPost, getNextPost, filterByCategory }
}</code></pre>

<h3>3. 列表页脚本：筛选、跳转与分类映射</h3>
<p>筛选状态 <code>selectedCategory</code> 初始为 <code>'全部'</code>，<code>filteredPosts</code> 是唯一派生的 <code>computed</code>；主题状态通过 <code>inject('theme')</code> 从 App.vue 取得。<code>formatDate</code> 把日期里的 <code>-</code> 全部替换为 <code>.</code>。<code>toneFor</code> 决定卡片挂哪个色调类，<code>CATEGORY_TONES</code> 没有命中时回退 <code>tone-teal</code>。</p>
<pre><code class="language-ts">const router = useRouter()
const selectedCategory = ref('全部')

const { isDark, toggleTheme } = inject&lt;any&gt;('theme')
const { blogPosts, uniqueCategories, filterByCategory } = useBlogPosts()

const filteredPosts = computed(() =&gt; filterByCategory(selectedCategory.value))

const navigateToPost = (id: number) =&gt; {
  router.push({ name: 'BlogPost', params: { id } })
}

/** 2026-01-30 → 2026.01.30 */
const formatDate = (date: string) =&gt; date.replace(/-/g, '.')

/** 每个分类映射一个主题色调，卡片装饰条 / 光晕随分类变色 */
const CATEGORY_TONES: Record&lt;string, string&gt; = {
  架构: 'tone-violet',
  设计: 'tone-pink',
  性能: 'tone-gold',
  团队: 'tone-teal'
}
const toneFor = (category: string) =&gt; CATEGORY_TONES[category] || 'tone-teal'</code></pre>
<p>模板里分类按钮直接遍历 <code>['全部', ...uniqueCategories]</code>，卡片上通过 <code>:class="toneFor(post.category)"</code> 挂上色调类，并给 AOS 设置错峰延迟 <code>:data-aos-delay="(index % 3) * 90"</code>，让卡片按 0 / 90 / 180ms 一组三张依次入场。</p>

<h3>4. 分类色调的 CSS 变量定义</h3>
<p>浅色模式下四个色调类各自声明一组变量，深色模式用 <code>.dark .tone-*</code> 覆盖（原理拆解里的表格列出的是浅色版本，深色数值见下方文字）。<code>--card-grad</code> 驱动顶部装饰条，<code>--card-glow</code> 驱动卡片悬停边框，<code>--cat-bg</code> 与 <code>--cat-color</code> 驱动徽章、星星、标题与标签悬停色。</p>
<pre><code class="language-css">/* 分类色调：浅色模式用淡雅水彩色调 */
.tone-teal {
  --card-grad: linear-gradient(90deg, #2dd4bf, #99f6e4);
  --card-glow: rgba(45, 212, 191, 0.4);
  --cat-bg: rgba(45, 212, 191, 0.09);
  --cat-color: #0d9488;
}
.tone-violet {
  --card-grad: linear-gradient(90deg, #a78bfa, #ddd6fe);
  --card-glow: rgba(167, 139, 250, 0.4);
  --cat-bg: rgba(167, 139, 250, 0.09);
  --cat-color: #8b5cf6;
}
.tone-pink {
  --card-grad: linear-gradient(90deg, #f9a8d4, #fce7f3);
  --card-glow: rgba(249, 168, 212, 0.45);
  --cat-bg: rgba(249, 168, 212, 0.11);
  --cat-color: #ec4899;
}
.tone-gold {
  --card-grad: linear-gradient(90deg, #fcd34d, #fef3c7);
  --card-glow: rgba(252, 211, 77, 0.45);
  --cat-bg: rgba(252, 211, 77, 0.11);
  --cat-color: #d97706;
}</code></pre>
<p>深色模式下（<code>.dark .tone-*</code>）四组值分别为：<code>teal</code> 用 <code>#14b8a6 → #5eead4</code>、<code>--cat-color: #5eead4</code>；<code>violet</code> 用 <code>#8b5cf6 → #c4b5fd</code>、<code>--cat-color: #c4b5fd</code>；<code>pink</code> 用 <code>#f472b6 → #fbcfe8</code>、<code>--cat-color: #f9a8d4</code>；<code>gold</code> 用 <code>#f59e0b → #fcd34d</code>、<code>--cat-color: #fcd34d</code>，对应的 <code>--cat-bg</code> 透明度提升到 0.15 左右、<code>--card-glow</code> 提到 0.6 上下。</p>

<h3>5. 阅读页：从路由参数派生的四个计算属性</h3>
<p><code>currentPost</code>、<code>prevPost</code>、<code>nextPost</code> 都由 <code>currentPostId</code> 派生，模板用 <code>v-if="currentPost"</code> 控制正文与「文章未找到」两种形态的切换。</p>
<pre><code class="language-ts">const route = useRoute()

const { isDark, toggleTheme } = inject&lt;any&gt;('theme')
const { getPostById, getPrevPost, getNextPost } = useBlogPosts()

const currentPostId = computed(() =&gt; Number(route.params.id))
const currentPost = computed(() =&gt; getPostById(currentPostId.value))
const prevPost = computed(() =&gt; getPrevPost(currentPostId.value))
const nextPost = computed(() =&gt; getNextPost(currentPostId.value))

/** 2026-01-30 → 2026.01.30 */
const formatDate = (date: string) =&gt; date.replace(/-/g, '.')</code></pre>

<h3>6. buildToc：生成目录、稳定 id 与滚动高亮</h3>
<p><code>buildToc</code> 是阅读页最核心的函数：等 DOM 更新 → 断开旧观察者 → 查询全部 <code>h2</code> → 赋 id 并写入 <code>toc</code> → 当目录超过 1 条且浏览器支持 <code>IntersectionObserver</code> 时，建立窄带观察。<code>scrollToHeading</code> 只用 <code>scrollIntoView</code>，配合 CSS 的 <code>scroll-margin-top</code> 完成偏移。</p>
<pre><code class="language-ts">const buildToc = async () =&gt; {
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
    tocObserver = new IntersectionObserver(
      (entries) =&gt; {
        entries.forEach((entry) =&gt; {
          if (entry.isIntersecting) activeHeading.value = entry.target.id
        })
      },
      { rootMargin: '-15% 0px -75% 0px' }
    )
    h2s.forEach((el) =&gt; tocObserver!.observe(el))
  }
}
const scrollToHeading = (id: string) =&gt; {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}</code></pre>

<h3>7. 生命周期：首次挂载构建、文章切换重建、卸载清理</h3>
<p>注释里解释了为什么首次构建不能交给 <code>immediate watch</code>：setup 阶段 <code>bodyRef</code> 与 <code>v-html</code> 内容都还没就绪。滚动监听以 <code>{ passive: true }</code> 注册，只判断 <code>window.scrollY &gt; 480</code> 来切换回到顶部按钮的显隐；分享按钮则调用 <code>copyLink()</code>，内部 <code>await navigator.clipboard.writeText(window.location.href)</code> 成功后 <code>alert('链接已复制，快去分享吧！')</code>，失败（如非安全上下文）回退为提示手动复制。</p>
<pre><code class="language-ts">// 组件复用（上一篇/下一篇导航）时，文章变化需重建目录
watch(currentPost, buildToc)

onMounted(() =&gt; {
  // 首次进入时在挂载后构建目录：immediate watch 在 setup 阶段执行时
  // bodyRef 及 v-html 内容尚未就绪，会导致目录静默丢失
  buildToc()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() =&gt; {
  window.removeEventListener('scroll', onScroll)
  if (tocObserver) tocObserver.disconnect()
})</code></pre>

<h3>8. 正文排版：渐变竖条与 macOS 代码窗口</h3>
<p>下面这段 <code>:deep()</code> 样式决定了文章读起来的质感：<code>h2</code> 用 4px 左边框叠加工具渐变并设置滚动偏移；<code>pre</code> 预留顶部空间给窗口按钮；<code>pre::before</code> 用三个 <code>radial-gradient</code> 在 44×11px 的区域内分别于 x=6、22、38px 处画出 <code>#ff5f57</code>、<code>#febc2e</code>、<code>#28c840</code> 三个 5.5px 半径的圆点。</p>
<pre><code class="language-css">.post-content :deep(h2) {
  border-left: 4px solid;
  border-image: var(--gradient-primary) 1;
  scroll-margin-top: 90px;
}

.post-content :deep(pre) {
  position: relative;
  padding: 2.6rem 1.4rem 1.4rem;
  border-radius: 0.9rem;
  background: #1e2330;
  overflow-x: auto;
}

.post-content :deep(pre)::before {
  content: '';
  position: absolute;
  top: 0.95rem;
  left: 1.1rem;
  width: 44px;
  height: 11px;
  background:
    radial-gradient(circle at 6px 6px, #ff5f57 0 5.5px, transparent 6px),
    radial-gradient(circle at 22px 6px, #febc2e 0 5.5px, transparent 6px),
    radial-gradient(circle at 38px 6px, #28c840 0 5.5px, transparent 6px);
}</code></pre>
<p>最后把响应式补上：<code>@media (max-width: 1024px)</code> 下 <code>.post-layout</code> 从「正文 + 230px 目录」两列变单列并隐藏 <code>.post-toc</code>；<code>@media (max-width: 768px)</code> 下文章卡片内边距收紧、上下篇改单列；<code>@media (prefers-reduced-motion: reduce)</code> 下关掉星星与空状态的 <code>floatY</code> 动画、简化按钮过渡。一份 JSON、一个 composable、两个视图，构成了这套不需要任何后端与构建插件的博客系统。</p>`;export{e as default};
