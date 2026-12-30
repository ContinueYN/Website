const e=`<p>如果只看截图，这个网站大概会被归成「浅色小清新 + 深色星空」两套皮肤；但真正把两套皮肤、玻璃卡片、自绘光标和顶部那枚会展开的导航圆钮串起来的，是一套 475 行的 CSS 令牌文件 <code>globals.css</code>，加上 <code>Header.vue</code> 里两百多行的模板、脚本与配套样式。浅色我称作「晨曦湖岸」，深色叫「银河夜」，同一套变量名在 <code>:root</code> 与 <code>.dark</code> 下各写一份，组件只认语义、不认颜色值。这篇梳理这套设计系统如何落地，以及导航 dock 的展开状态机、滚动进度环与今日诗词面板里的几个小机关。</p>

<h2>实现效果</h2>

<h3>两套主题皮肤：晨曦湖岸与银河夜</h3>
<p><code>src/styles/globals.css</code> 开头的注释就写着艺术方向：浅色 = 晨曦湖岸（奶油白 → 雾青 → 桃色地平线），深色 = 银河夜（深蓝夜穹 → 靛紫 → 山脚暖灯村落）。落到肉眼可见的层面：</p>
<ul>
  <li><strong>主色</strong>：浅色是晨光青碧（<code>#14b8a6</code> / 深 <code>#0f766e</code> / 浅 <code>#5eead4</code>），深色整体换成紫罗兰（<code>#a78bfa</code> / <code>#8b5cf6</code> / <code>#c4b5fd</code>），强调色则保留金色系（浅色 <code>#f59e0b</code>，深色 <code>#fbbf24</code>）。</li>
  <li><strong>页面底色</strong>：浅色 <code>--bg-primary</code> 是从 <code>#fdf9f0</code> 到 <code>#ffe9d6</code> 的三段竖向渐变，深色换成 <code>#0a0f26 → #141a3c → #241f52</code>。背景画布 <code>ArtBackground.vue</code> 会跟着主题切换为湖畔笔触或写实银河，主题色的联动则发生在别处。</li>
  <li><strong>切换按钮</strong>：导航圆钮点击后，当前图标缩小淡出、下一个图标放大淡入（约 300ms），全站令牌即时换血；<code>body</code> 上有一条 <code>transition: all 0.3s ease</code> 让底色过渡不突兀。</li>
  <li><strong>记忆与跟随系统</strong>：首次访问跟随 <code>prefers-color-scheme</code>，手动切换后写入 <code>localStorage</code>（键名 <code>theme</code>，值为 <code>'dark'</code> / <code>'light'</code>），下次打开以存档为准。</li>
</ul>

<h3>顶部 dock：一枚圆钮长成整条导航</h3>
<p>首页的导航不是传统横条，而是一个居中悬浮的 dock（<code>Header.vue</code> 里的 <code>.nav-dock</code>）：</p>
<ol>
  <li><strong>收起态</strong>：页面最顶部只看到一枚装着 36px 图标的主题圆钮，外面套一圈极淡的进度环轨道，完全无背景。</li>
  <li><strong>指针进入</strong>：<code>.dock-bar</code> 的玻璃底在 0.45s 内浮现，内边距从 <code>0.3rem</code> 过渡到 <code>0.35rem 1.05rem</code>，两侧共六个标签（左：首页 / 关于 / 技能，右：项目 / 联系 / 文章）从宽度 0 展开到 <code>max-width: 6rem</code>，并按紧邻圆钮先出现、最外侧最后的节奏错峰弹出（延迟 0.05s / 0.12s / 0.19s）。</li>
  <li><strong>桌面端的「重模糊」</strong>：在 <code>@media (hover: hover)</code> 下，展开后的标签默认 <code>filter: blur(5px)</code> 糊成一个光点，指针扫过或键盘聚焦到哪一项才 <code>blur(0)</code> 对焦。触屏设备没有 hover，标签保持清晰。</li>
  <li><strong>滚动进度环</strong>：一圈 <code>r=46</code> 的圆环绕在圆钮外 6px，从 12 点方向顺时针随页面滚动填充，浅色用「青碧 → 鎏金」渐变，深色用「紫罗兰 → 鎏金」渐变。</li>
  <li><strong>诗句面板</strong>：dock 下方通过 <code>grid-template-rows: 0fr → 1fr</code> 垂下一张玻璃卡片，显示今日诗词 SDK 返回的一句诗，带书名号样式的「」角标；SDK 未就绪或加载失败时显示默认文案「行到水穷处，坐看云起时」。</li>
  <li><strong>滚动后的可读性</strong>：页面滚动超过 10px 后 <code>.header</code> 加上 <code>scrolled</code> 类，收起态的圆钮背后会保留一层 40% 不透明度的淡玻璃，避免悬在内容上看不清。</li>
  <li><strong>移动端</strong>：<code>max-width: 768px</code> 时 dock 改为纵向堆叠——圆钮置顶，两组标签各占一行居中换行；触屏是「点按展开」模型：首次点圆钮只展开，展开后再点才切主题，点 dock 外部或任一链接自动收起。</li>
</ol>

<h3>全站细节：指针、选区、滚动条与加载态</h3>
<ul>
  <li><strong>定制光标</strong>：<code>:root</code> 与 <code>.dark</code> 各定义七套 32×32 的 SVG data-URI 指针（<code>--cursor-default / pointer / text / grab / grabbing / progress / not-allowed</code>），浅色是「白瓷箭头 + 青脊线 + 鎏金珠」，深色是「靛蓝箭头 + 紫脊线 + 金珠」。<code>html</code> 强制 <code>cursor: var(--cursor-default) !important</code>，所有元素 <code>cursor: inherit !important</code>，再由统一的规则表按角色分发——链接按钮用 pointer，输入框用 text，Hero 音量胶囊与页脚 3D 角色用 grab / grabbing，路由切换期间给 <code>html</code> 加 <code>page-loading</code> 后全站变成带青色旋涡的进度指针。</li>
  <li><strong>滚动条全局隐藏</strong>：保留滚动能力但视觉上不占布局宽度，打开模态框锁滚动时页面不会左右跳动，圆环也因此成为唯一的位置反馈。</li>
  <li><strong>文本选区</strong>：<code>::selection</code> 浅色为 25% 透明度的青色、深色为紫色，文字色用 <code>--text-main</code>。</li>
  <li><strong>减少动态</strong>：Header 的 <code>prefers-reduced-motion: reduce</code> 把 dock 相关过渡全部压到 0.01ms 并取消延迟。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<h3>令牌对照表（浅色 vs 深色）</h3>
<table>
  <thead>
    <tr><th>令牌</th><th>浅色 · 晨曦湖岸</th><th>深色 · 银河夜</th></tr>
  </thead>
  <tbody>
    <tr><td><code>--primary-color</code></td><td><code>#14b8a6</code></td><td><code>#a78bfa</code></td></tr>
    <tr><td><code>--accent-color</code></td><td><code>#f59e0b</code></td><td><code>#fbbf24</code></td></tr>
    <tr><td><code>--text-primary</code></td><td><code>#23303c</code></td><td><code>#e8ebf7</code></td></tr>
    <tr><td><code>--bg-primary</code></td><td><code>#fdf9f0 → #e9f4f2 → #ffe9d6</code></td><td><code>#0a0f26 → #141a3c → #241f52</code></td></tr>
    <tr><td><code>--bg-card</code></td><td><code>rgba(255,255,255,0.68)</code></td><td><code>rgba(18,23,52,0.66)</code></td></tr>
    <tr><td><code>--glass-bg</code></td><td><code>rgba(255,255,255,0.5)</code></td><td><code>rgba(17,22,50,0.5)</code></td></tr>
    <tr><td><code>--glass-border</code></td><td><code>rgba(255,255,255,0.6)</code></td><td><code>rgba(255,255,255,0.12)</code></td></tr>
    <tr><td><code>--gradient-primary</code></td><td><code>#0e9f8e → #22c3a6 → #f6b93b</code></td><td><code>#8b5cf6 → #a78bfa → #fbbf24</code></td></tr>
    <tr><td><code>--shadow</code></td><td><code>0 8px 30px rgba(30,64,60,0.1)</code></td><td><code>0 8px 30px rgba(0,0,0,0.35)</code></td></tr>
  </tbody>
</table>

<h3>文件分工</h3>
<ul>
  <li><code>src/styles/layers.css</code>：只有一行 <code>@layer</code> 顺序声明，但在 <code>main.ts</code> 中必须排在 <code>globals.css</code> 之前导入。</li>
  <li><code>src/styles/globals.css</code>：全部设计令牌、基础重置、通用组件（<code>.container</code>、<code>.text-gradient</code>、<code>.section-title</code>、<code>.glass-card</code>、<code>.btn / .btn-outline</code>）、响应式修正、滚动条隐藏与整套指针系统。</li>
  <li><code>src/composables/useTheme.ts</code>：主题状态唯一来源，输出 <code>isDark</code> 与 <code>toggleTheme</code>。</li>
  <li><code>src/App.vue</code>：在 <code>#app</code> 上绑定 <code>:class="{ dark: isDark }"</code> 并把 <code>{ isDark, toggleTheme }</code> 通过 <code>provide('theme', …)</code> 下发，再以 <code>@toggle-theme</code> 把事件接回 Header。</li>
  <li><code>src/main.ts</code>：挂载前按系统偏好给 <code>html</code> 打上 <code>theme-day</code> / <code>theme-night</code> 标记；路由切换时切换 <code>html.page-loading</code>。</li>
  <li><code>src/components/Header.vue</code>：dock 的全部模板、交互状态机、进度环、诗词加载与响应式样式。</li>
  <li><code>index.html</code>：<code>theme-color</code> 为 <code>#a7fed7</code>，<code>color-scheme</code> 为 <code>light dark</code>；CSP 的 <code>script-src</code> 放行 <code>https://sdk.jinrishici.com</code>、<code>connect-src</code> 放行 <code>https://v2.jinrishici.com</code>，这是诗词 SDK 能动态注入的前提。</li>
  <li><code>src/views/Blog.vue</code> 与 <code>BlogPost.vue</code> 复用同一批令牌（<code>--font-display</code>、<code>--gradient-primary</code>、<code>--glass-bg</code>、<code>backdrop-filter</code>）与分类色（架构青、设计紫、性能粉、工程琥珀），所以博客区与首页观感一致。</li>
</ul>

<h3>关键设计决策</h3>
<ul>
  <li><strong>只有一条主题通路</strong>：所有颜色走变量，组件不写死色值，切主题不需要任何 JS 逐组件改样式，只切一个类名。</li>
  <li><strong>滚动进度环用 SVG <code>stroke-dashoffset</code>，不用 conic-gradient</strong>：圆角和渐变描边跨浏览器更稳，且与主题渐变天然兼容。</li>
  <li><strong>面板展开用 <code>grid 0fr→1fr</code>，不用 <code>height: auto</code></strong>：无需写死高度、无需 JS 量尺寸，过渡可插值。</li>
  <li><strong>hover 与触屏分成两套模型</strong>：用 <code>matchMedia('(hover: hover)')</code> 一次性判定，而不是在事件里反复猜设备类型。</li>
  <li><strong>Header 不拦截页面点击</strong>：<code>.header</code> 宽 100% 但 <code>pointer-events: none</code>，只在 <code>.nav-dock</code> 恢复，顶部透明留白不会挡住 Hero 的交互。</li>
  <li><strong>没有滚动高亮（scroll-spy）</strong>：Header 只维护 <code>isScrolled</code> 与 <code>scrollProgress</code> 两个状态，当前所在区块不会被高亮——这是有意的取舍，首页是整屏滚动叙事，不需要传统导航的「当前位置」语义。</li>
  <li><strong>视觉入场动画交给别处</strong>：AOS 的 <code>AOS.init({ duration: 600, offset: 50, once: true, mirror: false, easing: 'ease-out', throttleDelay: 99 })</code> 与路由切换后的 <code>AOS.refresh()</code> 都在 <code>App.vue</code>，且只在开场遮罩揭开的时点初始化一次，Header 不掺和。</li>
</ul>

<h2>原理拆解</h2>

<h3>令牌层叠：一个类名换一整套变量</h3>
<p><code>:root</code> 与 <code>.dark</code> 的优先级并不相同：<code>:root</code> 是伪类（0,1,0），<code>.dark</code> 是类选择器（0,1,0），两者打平，后写的赢。globals.css 里 <code>.dark</code> 块紧跟在 <code>:root</code> 之后，所以只要 <code>html</code> 上有 <code>.dark</code>，<code>var(--bg-primary)</code> 等取值全部切到夜空版本。但变量是「就近继承」的：<code>App.vue</code> 又在 <code>#app</code> 上绑了一颗 <code>dark</code> 类，这样即便某个子树脱离 <code>html</code> 继承链（比如被 teleport 出来的节点），只要在 <code>#app</code> 内依然能拿到正确的变量。两处同时打标记看起来冗余，代价只是类名切换，收益是任何选择器写法下都不出错。</p>
<p>主题变色时并没有给每个元素写过渡，只给 <code>body</code> 加了 <code>transition: all 0.3s ease</code>；卡片、玻璃底这些带 <code>rgba</code> 背景的组件会随变量生效瞬间换色，靠背景画布与 <code>body</code> 的渐变过渡盖住突变感。变量名里还留了几个「主题之外」的专属色：联系页液体用 <code>--liquid-*</code>，浅色浅蓝、深色深粉，完全独立于主色替换。</p>

<h3>@layer 层序：为什么重置一定要放进层里</h3>
<p>项目里用了液态玻璃组件库，它的样式把工具类放在 <code>@layer utilities</code> 中。CSS 级联层规范有一条铁律：<strong>未分层（unlayered）的规则永远压过任何 <code>@layer</code> 里的规则</strong>，与优先级无关。如果 <code>globals.css</code> 里 <code>* { margin: 0; padding: 0 }</code> 是未分层的，它会直接清掉组件库按钮内部的 <code>.pl-6</code> / <code>.p-4</code> / <code>.-m-4</code> 留白，表现为标签贴边、液滴挤在一起分不开。修法分两步：</p>
<ol>
  <li><code>layers.css</code> 在一切样式表之前声明 <code>@layer reset, components, properties, theme, base, utilities;</code>，顺序与组件库样式表内部的层顺序保持一致。</li>
  <li><code>globals.css</code> 把 <code>*</code> 重置包进 <code>@layer reset { … }</code>，让它落到最低层；项目其余规则保持未分层，天然压过组件库的层。</li>
</ol>
<p>顺带一提，导入顺序写在 <code>main.ts</code> 顶部，因为 Vite 按 import 顺序注入样式，<code>layers.css</code> 必须在 <code>globals.css</code> 与组件库样式加载之前就完成 <code>@layer</code> 顺序声明，否则层顺序由「首次出现」决定，reset 可能反而排到 utilities 后面。</p>

<h3>主题初始化的时序：先标记、后覆盖</h3>
<p>主题分两步生效，顺序很讲究：</p>
<ol>
  <li><strong><code>main.ts</code> 同步阶段</strong>：读 <code>matchMedia('(prefers-color-scheme: dark)')</code>，通过 <code>applyThemeClass(isDark)</code> 移除旧的 <code>theme-day</code> / <code>theme-night</code> 再补上新的，同时监听系统主题变化。它不会读 <code>localStorage</code>，也不碰 <code>.dark</code> 类。目前这两个 <code>theme-*</code> 类名只是标记，样式表里没有任何规则消费它们——真正决定皮肤的是 <code>.dark</code>。</li>
  <li><strong><code>useTheme</code> 的 <code>onMounted</code></strong>：<code>initTheme()</code> 读存档，有存档以存档为准，没有才回落到系统偏好，然后调用 <code>document.documentElement.classList.toggle('dark', isDark.value)</code>。</li>
  <li><strong>偏好落袋</strong>：<code>toggleTheme()</code> 翻转 <code>isDark</code>、把新值写入 <code>storage.set(STORAGE_KEYS.THEME, …)</code>、同步切换 <code>html.dark</code>。</li>
</ol>
<p>所以「手动选深色之后，即使系统切到浅色也不跟随」——<code>main.ts</code> 的监听只更新标记类，不再覆盖玩家选择。代价是：如果用户手动选了与系统相反的主题，首帧会先以系统偏好的标记类呈现、挂载后再切到存档主题，靠加载遮罩盖住这段时间。这是一个真实存在的小瑕疵，而不是「跟随系统」的 bug。</p>

<h3>滚动进度环的几何与边界</h3>
<p>圆环是 SVG <code>viewBox="0 0 100 100"</code> 里半径 <code>r=46</code> 的圆，周长 <code>RING_C = 2π × 46 ≈ 289.03</code>。两个圆叠在一起：底轨 <code>.ring-track</code> 取主色、14% 不透明度；进度弧 <code>.ring-fill</code> 用 <code>stroke-dasharray: RING_C</code> 把虚线拉成整整一圈，然后让 <code>stroke-dashoffset</code> 等于「还没滚过的弧长」<code>RING_C × (1 − p / 100)</code>：</p>
<ul>
  <li><code>p = 0</code> 时偏移等于整圈，实线被推到起点之后，一像素也不露；</li>
  <li><code>p = 100</code> 时偏移为 0，整圈画满；</li>
  <li>SVG 圆心在 (50, 50)，圆从 3 点钟方向起笔，所以 <code>.progress-ring</code> 用 <code>transform: rotate(-90deg)</code> 把起点拧到 12 点；<code>stroke-linecap: round</code> 保证弧线头尾圆润。</li>
</ul>
<p>进度值由 <code>onScroll</code> 直接计算：<code>(scrollY / (scrollHeight − clientHeight)) × 100</code>，再用 <code>Math.min(100, Math.max(0, …))</code> 钳制，避免移动端橡皮筋回弹把进度推到负数或超过 100%。一个没处理的边界：当页面不可滚动时 <code>scrollHeight === clientHeight</code>，分母为 0，<code>0 / 0</code> 得到 <code>NaN</code>，<code>strokeDashoffset</code> 会写出无效值——SVG 会忽略非法值，圆环保持上一次的样子，首页内容远高于视口，实际不会触及。滚动监听以 <code>{ passive: true }</code> 注册，不阻塞合成线程，组件卸载时成对移除。</p>

<h3>dock 状态机：hover、焦点与触屏三条输入</h3>
<p><code>dockOpen</code> 是唯一开关，但喂给它的输入有三类，且必须互不打架：</p>
<ul>
  <li><strong>指针</strong>：<code>pointerenter</code> / <code>pointerleave</code> 仅在 <code>e.pointerType !== 'touch'</code> 时改状态。触摸抬手指也会合成 pointerleave，不检查类型就会一点就关。</li>
  <li><strong>键盘</strong>：<code>@focusin</code> 直接展开；<code>@focusout</code> 只在焦点真正离开容器时关闭（<code>e.currentTarget.contains(e.relatedTarget)</code> 为假），容器内 Tab 移动不会误收。Esc 无需处理——失焦自然收起。</li>
  <li><strong>触屏点按</strong>：这台设备没有 hover，所以「点圆钮」既要能展开又要能切主题。一次点按会依次触发 <code>pointerdown</code> → <code>focusin</code> → <code>click</code>：<code>focusin</code> 已经把 dock 打开，如果 <code>click</code> 照常切主题，用户第一次点按就会直接换肤。解法是 <code>onThemePointerDown</code> 里用 <code>suppressThemeOnce</code> 记下「这次点按只负责展开」，<code>onThemeClick</code> 先消费这个标记并提前返回；展开之后再点，标记为假，正常走 <code>handleThemeToggle</code>。点 dock 之外或点任意链接则收起并清掉标记。</li>
</ul>
<p><code>handleThemeToggle</code> 另设 300ms 的 <code>isAnimating</code> 锁，与 CSS 里图标 <code>transition: all 0.3s ease</code> 对齐，防止连点导致两个图标同时处于半透明态。还有一个站点级细节：点击「首页」时若已在首页则 <code>preventDefault</code> 后 <code>window.scrollTo({ top: 0, behavior: 'smooth' })</code> 兼作回顶；从博客页点「关于」这类锚点，<code>scrollToSection</code> 判断 <code>pathname !== '/'</code> 后改为整页跳转 <code>/#about</code>，由浏览器原生锚点定位。</p>

<h3>玻璃拟态的配方与「玻璃底为什么先透明再浮现」</h3>
<p>所有玻璃构件其实是同一副配方在调参数：背景用当前主题的 <code>--glass-bg</code>（浅色 50% 白、深色 50% 半透明深蓝），<code>backdrop-filter: blur(18px) saturate(1.6)</code> 把身后背景模糊并提饱和，再压一圈 1px 的 <code>--glass-border</code> 和一条 <code>inset 0 1px 0 rgba(255,255,255,0.35)</code> 的内顶高光。dock 的玻璃底挂在 <code>.dock-bar::before</code> 上而不是元素本身，就是为了让 <code>opacity</code> 从 0 过渡到 1——如果直接写 <code>background</code> 到 <code>transparent</code>，<code>backdrop-filter</code> 也会跟着消失，没有「浮现」的过程。<code>.dock-bar::after</code> 再加一条只占顶部 34% 高度的镜面反光条，深色下把反光降到 26% 白，避免夜空背景上过曝。</p>

<h3>诗句面板：0fr → 1fr 与「指针穿越」</h3>
<p>折叠面板的经典难题是「过渡结束瞬间高度从 0 跳到 auto」。这里用的是 grid 技巧：外层 <code>.dock-panel</code> 设 <code>display: grid; grid-template-rows: 0fr</code>，展开态切到 <code>1fr</code>；内层 <code>.dock-panel-inner</code> 必须写 <code>min-height: 0; overflow: hidden</code>，否则网格轨道的最小尺寸会被内容撑开，0fr 根本收不住。面板卡片自己的 <code>margin-top: 0.6rem</code> 空隙留在 hover 容器内部，这样指针从横条滑到卡片上时不会离开 <code>.nav-dock</code>，dock 不会中途收起。卡片还有 <code>transform-origin: 50% 0</code> 的缩放位移与 <code>filter: blur(5px)</code> 解焦，并延迟 0.18s 配合横条的展开。</p>
<p>诗词内容来自今日诗词的浏览器 SDK。不能静态写 <code>&lt;script&gt;</code>：它只在一个页面上用得到，还会拖慢首屏。所以 Header 在 <code>onMounted</code> 时动态创建脚本标签，用 <code>script.dataset.poemSdk = ''</code> 做去重标记——组件因路由切换重挂载时，先查 <code>window.jinrishici</code> 或已存在的标签，有就直接调用，没有才注入。加载成功回调里取 <code>result.data.content</code> 填入 <code>poemContent</code>；<code>onerror</code> 刻意留空，模板里的 <code>{{ poemContent || '行到水穷处，坐看云起时' }}</code> 会一直兜底，导航栏永远不会因为第三方服务不可用而空白或报错。外链脚本与 API 请求都依赖 <code>index.html</code> 里 CSP 的显式放行。</p>

<h2>代码讲解</h2>

<h3>1. 浅色令牌：<code>:root</code> 里的一份「调色板」</h3>
<p><code>src/styles/globals.css</code> 的 <code>:root</code> 块按语义分组：主色、液体、博客、辅助色、强调色、文字、背景、玻璃、阴影、渐变、滚动条、字体。下面是节选，可以看出一套颜色是如何被拆成「用途」而不是「数值」的。</p>
<pre><code class="language-css">:root {
  /* 主色：晨光青碧 */
  --primary-color: #14b8a6;
  --primary-dark: #0f766e;
  --primary-light: #5eead4;

  /* 背景渐变：晨光（自上而下 = 天空 → 湖面） */
  --bg-primary: linear-gradient(180deg, #fdf9f0 0%, #e9f4f2 55%, #ffe9d6 100%);
  --bg-secondary: linear-gradient(180deg, #ffffff 0%, #f0f8f6 50%, #fdf3df 100%);
  --bg-card: rgba(255, 255, 255, 0.68);

  /* 玻璃拟态 */
  --glass-bg: rgba(255, 255, 255, 0.5);
  --glass-border: rgba(255, 255, 255, 0.6);
  --glass-blur: blur(18px);

  /* 边框与阴影 */
  --shadow: 0 8px 30px rgba(30, 64, 60, 0.1);
  --shadow-lg: 0 20px 60px rgba(30, 64, 60, 0.16);

  /* 渐变：晨曦 → 鎏金 */
  --gradient-primary: linear-gradient(120deg, #0e9f8e 0%, #22c3a6 45%, #f6b93b 100%);

  /* 字体 */
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-display: 'Georgia', 'Noto Serif SC', 'Songti SC', 'SimSun', 'Times New Roman', serif;
}</code></pre>
<p>注意字体：正文字体栈以系统字体 <code>Inter</code> 起头，标题字体用衬线 <code>Georgia</code> 接中文宋体系，<code>index.html</code> 里也留了注释「无需加载 Google Fonts」——没有外部字体请求，也就没有 FOUT 闪烁。</p>

<h3>2. 深色令牌：同名覆盖，外加几组专属变量</h3>
<p>紧接着的 <code>.dark</code> 块与 <code>:root</code> 一一对应，但并非简单换色：强调色保持金色系以维持「夜景里的暖灯」，阴影从带青色调改为纯黑半透明，主渐变从青→金改成紫罗兰→金，向梵高夜空的配色靠拢。</p>
<pre><code class="language-css">/* 深色模式 —— 银河夜 */
.dark {
  --primary-color: #a78bfa;
  --primary-dark: #8b5cf6;
  --primary-light: #c4b5fd;

  --text-primary: #e8ebf7;
  --text-secondary: #a9b1d2;
  --text-muted: #7d86ac;

  /* 夜空：深蓝 → 靛紫 */
  --bg-primary: linear-gradient(180deg, #0a0f26 0%, #141a3c 60%, #241f52 100%);
  --bg-card: rgba(18, 23, 52, 0.66);
  --glass-bg: rgba(17, 22, 50, 0.5);
  --glass-border: rgba(255, 255, 255, 0.12);

  --shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
  /* 渐变：紫罗兰 → 鎏金（梵高的夜空） */
  --gradient-primary: linear-gradient(120deg, #8b5cf6 0%, #a78bfa 45%, #fbbf24 100%);
}</code></pre>
<p>深色下为了在暗底上保持玻璃边缘可辨，<code>--glass-border</code> 从 60% 白降到 12% 白；卡片底色从 68% 白改成 66% 不透明度的深蓝，使 <code>backdrop-filter</code> 模糊后的星空仍能透出层次。</p>

<h3>3. 层序声明与基础重置</h3>
<p><code>src/styles/layers.css</code> 全文只有一条注释和一行声明，作用见前文「@layer 层序」；<code>globals.css</code> 里 <code>*</code> 重置被关进最低层。随后 <code>html</code> 开启平滑滚动，<code>body</code> 统一字体、行高、前景/背景色并挂上 0.3s 过渡。</p>
<pre><code class="language-css">/* src/styles/layers.css —— 必须最先加载 */
@layer reset, components, properties, theme, base, utilities;

/* src/styles/globals.css */
@layer reset {
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  line-height: 1.6;
  color: var(--text-primary);
  background: var(--bg-primary);
  transition: all 0.3s ease;
  min-height: 100vh;
  overflow-x: hidden;
}</code></pre>
<p><code>html { user-select: none }</code> 也在附近：整站按「应用」而非「文档」的交互来设计，需要选中复制的博客正文再单独放开。移动端媒体查询里还有两条踩坑注释值得保留：不要用 <code>overflow-x: clip</code>（会让 <code>body</code> 变成滚动容器，fixed 导航栏被藏起），以及移动端必须取消 <code>.home-content</code> 的 opacity 过渡（过渡会让 <code>header</code> 的包含块从视口变成该容器，导航栏滚动时会被顶走）。</p>

<h3>4. 主题状态：<code>useTheme</code> 里的读写两函数</h3>
<p><code>src/composables/useTheme.ts</code> 只有两个动作：<code>toggleTheme</code> 翻转并持久化，<code>initTheme</code> 在挂载时读存档或系统偏好。存档经过 <code>src/utils/storage.ts</code> 的 JSON 包装，并带 <code>try/catch</code>，隐私模式下写入失败也不抛错。</p>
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
<p><code>main.ts</code> 里另有一个较早执行的 <code>applyThemeClass(isDark)</code>，它只在 <code>html</code> 上切换 <code>theme-day</code> / <code>theme-night</code> 并监听系统变化，不接触 <code>.dark</code>。两者职责故意错开：<code>main.ts</code> 保证挂载前就有一个可读标记，<code>useTheme</code> 才是皮肤的真正决定者，这样如果以后要做「跟随系统」选项，只需在 <code>initTheme</code> 里多一个分支。</p>

<h3>5. 进度环：周长常量 + 计算样式 + 滚动采样</h3>
<p><code>Header.vue</code> 里圆环的数学只有三行：周长常量 <code>RING_C</code>、绑定到 <code>:style</code> 的 <code>ringStyle</code>，以及 <code>onScroll</code> 中把滚动比例钳制到 0–100 的逻辑。模板里两个圆共用 <code>r=46</code>，与常量里的半径保持一致。</p>
<pre><code class="language-ts">// 滚动进度圆环：绕主题圆钮一圈，dashoffset 随进度缩短
const RING_C = 2 * Math.PI * 46
const ringStyle = computed(() =&gt; ({
  strokeDasharray: \`\${RING_C}\`,
  strokeDashoffset: \`\${RING_C * (1 - scrollProgress.value / 100)}\`
}))

const onScroll = () =&gt; {
  isScrolled.value = window.scrollY &gt; 10

  // 计算滚动进度（圆环绕主题圆钮绘制）
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrolled = (window.scrollY / windowHeight) * 100
  scrollProgress.value = Math.min(100, Math.max(0, scrolled))
}</code></pre>
<p>这里刻意用 <code>scrollY</code> 而不用 <code>scrollTop</code>：<code>document.documentElement</code> 才是标准滚动容器。SVG 上还挂了 <code>transition: stroke-dashoffset 0.15s linear</code>，让 60fps 的采样看起来像连续流动而非阶跃。</p>

<h3>6. 诗句 SDK：动态注入与去重</h3>
<p>诗词面板的全部逻辑就是两个函数：<code>loadPoem</code> 调 SDK 的 <code>load</code> 回调写值，<code>loadPoemSDK</code> 确保脚本只被注入一次。去重条件同时检查全局对象和标签存在性，覆盖「脚本已在加载中」与「已加载完成」两种情况。</p>
<pre><code class="language-ts">// 加载诗词
const loadPoem = () =&gt; {
  if (window.jinrishici) {
    window.jinrishici.load(result =&gt; {
      poemContent.value = result.data.content
    })
  }
}

// 动态加载诗词SDK
const loadPoemSDK = () =&gt; {
  // 防止组件重复挂载时重复注入脚本
  if (window.jinrishici || document.querySelector('script[data-poem-sdk]')) {
    loadPoem()
    return
  }

  const script = document.createElement('script')
  script.src = 'https://sdk.jinrishici.com/v2/browser/jinrishici.js'
  script.charset = 'utf-8'
  script.dataset.poemSdk = ''
  script.onload = () =&gt; {
    loadPoem()
  }
  script.onerror = () =&gt; {
    // 加载失败时保持默认文案，不阻塞导航栏
  }
  document.head.appendChild(script)
}</code></pre>
<p><code>script.dataset.poemSdk = ''</code> 会生成属性 <code>data-poem-sdk</code>，正是选择器 <code>script[data-poem-sdk]</code> 匹配的依据。若脚本已注入但还没加载完，<code>window.jinrishici</code> 尚不存在，<code>loadPoem()</code> 什么都不做直接返回——原先那次注入的 <code>onload</code> 仍会回调并写值，不会丢结果。</p>

<h3>7. dock 交互：一次点按的两种含义</h3>
<p>下面这段是 Header 里最能体现「同一控件在两种输入设备上语义不同」的代码：<code>onThemeClick</code> 先判断设备是否支持 hover，触屏且未展开时只展开；再用 <code>suppressThemeOnce</code> 吞掉紧随 <code>focusin</code> 之后那一次 <code>click</code>；指针进入/离开与焦点移出都比较 <code>pointerType</code> 或 <code>relatedTarget</code>。</p>
<pre><code class="language-ts">// 指针设备：圆钮点击 = 切主题，展开交给 hover / 键盘焦点；
// 触屏设备：首次点按圆钮 = 展开，展开后再点 = 切主题，点外部 / 点链接 = 收起
const onThemeClick = () =&gt; {
  if (!canHover.value &amp;&amp; !dockOpen.value) {
    dockOpen.value = true
    suppressThemeOnce = false
    return
  }
  if (suppressThemeOnce) {
    suppressThemeOnce = false
    return
  }
  handleThemeToggle()
}

const onThemePointerDown = (e) =&gt; {
  if (!canHover.value &amp;&amp; !dockOpen.value &amp;&amp; e.pointerType === 'touch') {
    suppressThemeOnce = true
  }
}

const onDockPointerEnter = (e) =&gt; {
  if (e.pointerType !== 'touch') dockOpen.value = true
}

const onDockFocusOut = (e) =&gt; {
  if (!e.currentTarget.contains(e.relatedTarget)) dockOpen.value = false
}</code></pre>
<p>配套的监听器注册在 <code>onMounted</code>：<code>canHover.value = window.matchMedia('(hover: hover)').matches</code>、<code>dockEl = document.querySelector('.nav-dock')</code>，然后挂上 <code>window</code> 的 <code>scroll</code>（<code>passive: true</code>）与 <code>document</code> 的 <code>pointerdown</code>（用于点外部收起），并立刻调用一次 <code>onScroll()</code> 处理刷新后仍停留在页面中部的场景。<code>onBeforeUnmount</code> 里两个监听器都被成对移除，这是单页应用切到博客后 Header 卸载时唯一的清理工作——SDK 脚本与全局 <code>window.jinrishici</code> 保留，下次回到首页直接复用。</p>

<h3>8. dock 的玻璃底与面板展开</h3>
<p>最后看两段 CSS。玻璃底挂在伪元素上以获得 <code>opacity</code> 过渡；诗句面板用 grid 行轨道做高度动画。两者都只依赖 <code>.nav-dock.open</code> 这一个类，状态机在 JS 里改一个布尔值，视觉全部交给 CSS。</p>
<pre><code class="language-css">/* 液态玻璃底：磨砂 + 半透明渐变边 + 高光描边，透明度渐入即"浮现" */
.dock-bar::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(18px) saturate(1.6);
  backdrop-filter: blur(18px) saturate(1.6);
  border: 1px solid var(--glass-border);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08),
              inset 0 1px 0 rgba(255, 255, 255, 0.35);
  opacity: 0;
  transition: opacity 0.45s ease;
  pointer-events: none;
}

.dock-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.14s;
}

.nav-dock.open .dock-panel {
  grid-template-rows: 1fr;
}</code></pre>
<p>面板内层 <code>.dock-panel-inner</code> 的 <code>min-height: 0; overflow: hidden</code> 是整套动画成立的关键；卡片本身另有 <code>opacity / transform / filter</code> 三条过渡，全部带 0.18s 延迟，正好在横条展开过半时接上。深色模式下只覆写了两处阴影与反光条亮度，其余全部跟着 <code>--glass-bg</code>、<code>--glass-border</code> 变量走，这也是设计系统最省心的地方：新加一个玻璃组件，只需要写结构，不必再为两种主题各调一遍颜色。</p>`;export{e as default};
