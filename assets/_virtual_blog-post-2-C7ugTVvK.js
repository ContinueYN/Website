const e=`<p>打开这个站点，最先出现的是一块纯黑遮罩：先是中英双语的「嗨,别来无恙啊! / Hi,terribly nice to meet you!」，随后切换成一句句中文诗句。普通环境下，遮罩在一段最短展示时间后淡出；而在支持 WebGPU 的桌面浏览器上，遮罩淡出时露出的不是一个静态页面，而是一颗已经在自旋的 3D 碎片球——它早在遮罩还盖着屏幕时就渲染完了第一帧。本文拆解这条由一段内联脚本、三个 window 标志和六个自定义事件串起来的首屏加载链路。</p>

<h2>实现效果</h2>

<h3>打开站点时看到的节奏</h3>
<ul>
<li><strong>0ms</strong>：<code>#loadback</code> 已经以 <code>position: fixed; inset: 0; z-index: 9999</code> 覆盖整个视口，背景纯黑 <code>#000</code>，文字白色。</li>
<li><strong>100ms</strong>：双语欢迎语淡入（<code>#loadbacktext</code> 与 <code>#loadbacktexteng</code> 各自有 0.8s 的 opacity 过渡）。</li>
<li><strong>2100ms</strong>：欢迎语开始淡出；<strong>3000ms</strong> 进入诗句轮播，800ms 后（约 3800ms）第一句出现，此后每句展示 3400ms、淡出 800ms，周期固定 4200ms。</li>
<li><strong>普通路径</strong>（博客页、移动端、无 WebGPU、开启「减少动态效果」）：页面 <code>load</code> 之后补足最长 2000ms 的最短展示，立即把文字切换为双语欢迎语（跳过 0.8s 淡入），然后遮罩用 1s 淡出，再过 1s 设为 <code>display: none</code>。</li>
<li><strong>桌面 WebGPU 路径</strong>：遮罩下方 <code>z-index: 9998</code> 的 3D 转场层已经挂载。小球首帧渲染完成的瞬间，若此刻正在展示诗句，遮罩<strong>不会硬切</strong>——等这句诗按原节拍走完、淡出，然后在同一节拍淡入欢迎语，停留 900ms，最后遮罩淡出，露出已在其后自旋的碎片球。点击小球后，碎片拼合成球、定格、再平铺成满屏马赛克，马赛克盖满视口时首页内容才挂载，随后整层淡出并播放 AOS 入场动画。</li>
<li><strong>异常兜底</strong>：3D 初始化失败会走与「首帧就绪」完全相同的收尾流程；非 3D 路径 8 秒、所有路径 30 秒各有一道强制收尾保险。</li>
</ul>

<h3>不同环境下的分支</h3>
<table>
<thead>
<tr><th>环境</th><th>是否等 3D</th><th>加载收尾方式</th><th>遮罩淡出触发</th></tr>
</thead>
<tbody>
<tr><td>桌面 + WebGPU + 精细指针 + 宽 ≥ 768 + 未减少动效，非博客路径</td><td>是（<code>__awaitCluster</code>）</td><td><code>cluster-ready</code> → <code>requestFinish()</code></td><td>诗句/欢迎语自然走完后 <code>revealSite()</code></td></tr>
<tr><td>博客路径（<code>/blog</code> 开头）</td><td>否</td><td><code>load</code> 后 2000ms 兜底 → <code>finishLoading()</code></td><td>App.vue 直接派发 <code>intro-ready</code> → <code>revealSite()</code></td></tr>
<tr><td>不满足 WebGPU 条件（移动端 / 无 <code>navigator.gpu</code> / 减少动效）</td><td>否</td><td><code>finishLoading()</code></td><td>App.vue 先挂内容与 AOS，650ms 后派发 <code>intro-ready</code></td></tr>
<tr><td>3D 挂载后初始化失败或超时</td><td>是</td><td><code>cluster-failed</code> → <code>requestFinish()</code></td><td>同第一行，走同一套优雅收尾</td></tr>
</tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<h3>角色分工表</h3>
<table>
<thead>
<tr><th>角色</th><th>位置</th><th>职责</th></tr>
</thead>
<tbody>
<tr><td><code>#loadback</code> + 内联脚本</td><td><code>index.html</code> 的 <code>&lt;body&gt;</code> 开头</td><td>首帧即存在的黑底遮罩；文字轮播、收尾状态机、兜底定时器</td></tr>
<tr><td><code>window.__awaitCluster</code></td><td><code>src/main.ts</code> 设置，内联脚本读取</td><td>告知加载脚本「这次要等 3D 小球首帧」，让 <code>load</code> 事件不直接收尾</td></tr>
<tr><td><code>window.__loadingComplete</code></td><td>内联脚本设置，App.vue 读取</td><td>标记加载已进入收尾（<code>finishLoading</code> 或 <code>requestFinish</code> 已发生）</td></tr>
<tr><td><code>window.__revealDone</code></td><td>内联脚本内部</td><td>遮罩淡出的幂等锁</td></tr>
<tr><td><code>loading-complete</code></td><td>内联脚本 → <code>App.vue</code></td><td>通知 Vue 侧决定走哪条内容挂载路径</td></tr>
<tr><td><code>cluster-ready</code> / <code>cluster-failed</code></td><td><code>App.vue</code> → 内联脚本</td><td>3D 首帧就绪或失败，请求收尾（都指向 <code>requestFinish</code>）</td></tr>
<tr><td><code>intro-ready</code></td><td><code>App.vue</code> → 内联脚本</td><td>非 3D 路径直接请求淡出遮罩</td></tr>
<tr><td><code>glitch-storm</code> / <code>cluster-reset</code></td><td>About.vue ↔ App.vue</td><td>回归流程（连点 About 标题 3 次）的触发与复位</td></tr>
<tr><td><code>shouldSkipCluster()</code></td><td><code>src/utils/clusterGate.ts</code></td><td>零依赖的硬件/偏好门控，main.ts、App.vue、ClusterIntro 三处共用</td></tr>
<tr><td><code>ClusterIntro.vue</code></td><td>3D 转场覆盖层（z-index 9998）</td><td>动态加载 <code>clusterIntro.ts</code>，把 ready / reveal / fading / done 转成组件事件</td></tr>
</tbody>
</table>

<h3>关键设计决策</h3>
<ol>
<li><strong>加载遮罩放在 Vue 之外。</strong> 内联脚本和 <code>#loadback</code> 直接写在 <code>index.html</code> 里，不依赖任何 JS 包下载完成，HTML 一到就能显示，避免白屏。</li>
<li><strong>状态挂在 <code>window</code> 上。</strong> 内联脚本是普通 <code>&lt;script&gt;</code>，Vue 侧是 <code>type="module"</code>，两者作用域天然隔离；window 上的布尔标志和 <code>Event</code> 是它们之间唯一、也最不容易出错的通信面。</li>
<li><strong>「首帧就绪」而不是「初始化完成」。</strong> <code>clusterIntro.ts</code> 在 <code>renderer.setAnimationLoop</code> 的回调里执行 <code>renderPipeline.render()</code> 之后才调用 <code>opts.onReady?.()</code>，保证通知到达时画面里真的已经有小球，而不是一片黑。</li>
<li><strong>收尾绝不打断正在展示的文字。</strong> 3D 就绪时若诗句正在显示，先按原节拍等它结束，再以同一节拍衔接欢迎语，最后才淡出遮罩。用户看到的始终是完整的一句话，而不是半截文字突然消失。</li>
<li><strong>每一层都有兜底。</strong> 初始化有 8s 超时（<code>withTimeout</code>），非 3D 路径有 8s 兜底，全局有 30s 强制揭示，App.vue 在 <code>onIntroDone</code> 里还会补一次 <code>revealContent()</code> 和 <code>initAOS()</code>。</li>
</ol>

<h2>原理拆解</h2>

<h3>为什么加载脚本必须内联并写在 module 脚本之前</h3>
<p>Vue 入口是 <code>&lt;script type="module" src="/src/main.ts"&gt;</code>，module 脚本天然延迟执行（等价于 defer），而内联的普通脚本在解析到它时就同步执行。这个顺序决定了三件事：第一，内联脚本先注册 <code>window</code> 的 <code>load</code> 监听和各种自定义事件监听；第二，等 main.ts 执行并设置 <code>window.__awaitCluster = true</code> 时，<code>load</code> 事件还没有触发，标志一定来得及被读到；第三，<code>load</code> 监听的回调里判断 <code>if (window.__awaitCluster) return</code>，把收尾权完全交给后续的 <code>cluster-ready</code> / <code>cluster-failed</code> 事件。</p>
<p>main.ts 里判断初始路径用的是 <code>router.resolve(window.location.hash.replace(/^#/, '') || '/').path</code>，而不是 <code>window.location.hash</code> 字符串匹配，这样 <code>#/blog</code>、<code>#/blog/15</code> 都解析成以 <code>/blog</code> 开头的 path，和 App.vue 的 <code>isBlogPath</code> 保持同一套语义。</p>

<h3>文字状态机：五个字段描述「此刻屏幕上是什么」</h3>
<table>
<thead>
<tr><th>字段</th><th>含义</th><th>何时写入</th></tr>
</thead>
<tbody>
<tr><td><code>currentKind</code></td><td>当前在展示什么：<code>'welcome'</code> / <code>'poem'</code> / <code>'none'</code></td><td>显示文字时置为对应值，开始淡出时置为 <code>'none'</code></td></tr>
<tr><td><code>lastHiddenKind</code></td><td>刚刚被淡出的是什么</td><td><code>fadeOutText(kind)</code> 里写入</td></tr>
<tr><td><code>currentShowTime</code></td><td>当前文字开始淡入的时间戳</td><td>每次显示文字时</td></tr>
<tr><td><code>currentHideAt</code></td><td>当前诗句计划开始淡出的时间戳</td><td><code>showNextPoem()</code>：<code>now + (4200 - 800)</code></td></tr>
<tr><td><code>fadeOutEndAt</code></td><td>正在进行的淡出结束的时间戳</td><td><code>fadeOutText()</code>：<code>Date.now() + 800</code></td></tr>
<tr><td><code>finishing</code></td><td>是否已经进入收尾</td><td><code>finishLoading()</code> / <code>requestFinish()</code> 首行</td></tr>
</tbody>
</table>
<p>这五个字段其实只在回答三个问题：<strong>现在屏幕上是哪种文字</strong>（<code>currentKind</code>）、<strong>它是什么时候出现的</strong>（<code>currentShowTime</code>）、<strong>它还要多久才会进入或离开淡出</strong>（<code>currentHideAt</code>、<code>fadeOutEndAt</code>）。<code>requestFinish()</code> 只需要读取这些字段和 <code>Date.now()</code>，就能算出「从当前这一刻到衔接欢迎语还差多少毫秒」，而不用维护第二套定时器。</p>

<h3>首屏时间线</h3>
<pre><code class="language-text">0ms      内联脚本执行：注册 load 监听 / 事件监听 / 8s 与 30s 兜底
100ms    welcomeShow   双语欢迎语淡入（0.8s 过渡）
2100ms   welcomeHide   欢迎语开始淡出（lastHiddenKind = 'welcome'）
2900ms   欢迎语淡出结束（fadeOutEndAt）
3000ms   poemsStart    清屏；800ms 后显示第一句
3800ms   poem #1 出现  currentHideAt = 3800 + 3400 = 7200
7200ms   poem #1 淡出（800ms）
8000ms   poem #2 出现  …… 每 4200ms 一循环
         │
         └─ 若此刻收到 cluster-ready：
              等 currentHideAt 到达 → 800ms 淡出 → 同一节拍 showWelcomeSmooth()
              → 欢迎语 0.8s 淡入 + 900ms 停留 → revealSite() 遮罩 1s 淡出
</code></pre>

<h3>三条收尾路径为什么能收敛到同一个终态</h3>
<p>收尾入口有两个，但终点只有一个。<code>finishLoading()</code> 是「立即收尾」：置 <code>finishing</code> 与 <code>__loadingComplete</code>，<code>clearAll()</code> 清掉所有轮播定时器，<code>showWelcomeSnap()</code> 把过渡临时设为 <code>none</code>、写入双语欢迎语、强制一次 <code>void lbt.offsetWidth</code> 回流后再恢复过渡，等于让欢迎语「瞬显」，然后派发 <code>loading-complete</code>。它解决的是普通路径下遮罩该走了、但用户应该先看到一句完整问候的问题。</p>
<p><code>requestFinish()</code> 是「优雅收尾」，面向 3D 路径，它按当前文字状态分四个分支：</p>
<ul>
<li><code>kind === 'poem'</code>：等待 <code>currentHideAt - now</code> 毫秒让诗句展示满 3400ms → 正常淡出 → 再等 <code>POEM_FADE</code> 后调用 <code>showWelcomeSmooth()</code>；</li>
<li><code>kind === 'welcome'</code>：开场欢迎语还在展示，不打断，按已展示时长 <code>elapsed = now - currentShowTime</code> 补足 <code>POEM_FADE + WELCOME_HOLD</code> 后直接 <code>revealSite()</code>；</li>
<li><code>lastHiddenKind === 'poem' &amp;&amp; fadeOutEndAt &gt; now</code>：诗句刚好在淡出中，等到 <code>fadeOutEndAt</code> 再接 <code>showWelcomeSmooth()</code>，避免文字半途突变；</li>
<li>其余情况（开场前、或欢迎语已在淡出）：直接 <code>showWelcomeSmooth()</code>，恢复过渡让欢迎语平滑淡入。</li>
</ul>
<p><code>showWelcomeSmooth()</code> 会把 <code>currentKind</code> 置回 <code>'welcome'</code>、<code>lastHiddenKind</code> 清空、记录 <code>currentShowTime</code>，并安排 <code>setT('finishReveal', revealSite, POEM_FADE + WELCOME_HOLD)</code>——也就是 800ms 淡入 + 900ms 停留之后揭幕。注意它在 <code>requestFinish()</code> 里调用，而 <code>finishing = true</code>、<code>clearAll()</code> 已经在前面执行过，所以通过 <code>setT('finishStep', ...)</code> 安排的等待不会被误清除。</p>

<h3>revealSite 的幂等与清理</h3>
<p><code>revealSite()</code> 首行检查 <code>window.__revealDone</code>，重复调用直接返回。它清空全部定时器后，只有当 <code>__loadingComplete</code> 仍为假（说明没经过任何正常收尾）时才补一次 <code>showWelcomeSnap()</code>；随后把遮罩 <code>opacity</code> 置 0、<code>pointerEvents</code> 置 <code>none</code>，1000ms 后 <code>display: none</code>，彻底让出交互。这个 1s 与 <code>#loadback</code> 的 <code>transition: opacity 1s ease</code> 对齐，避免淡出没结束就消失。</p>

<h3>为什么 fetch 预取不会拖长首屏</h3>
<p>main.ts 在模块顶部就调用 <code>preloadVrmModel()</code> 与 <code>prefetchViewerChunk()</code>：前者用 <code>fetch(VRM_URL, { priority: 'low' })</code> 把页脚 3D 模型下载成 <code>ArrayBuffer</code> 缓存，后者在 <code>requestIdleCallback</code>（不支持时 <code>setTimeout 1500</code>）里预取 <code>VRoidViewer.vue</code> 的 chunk。浏览器的 <code>window load</code> 事件等待的是文档及其静态资源（样式、脚本、图片等），不等待 JS 主动发起的 <code>fetch</code>，所以模型下载与首屏加载动画并行，却不会推迟 <code>load</code> 以及基于 <code>load</code> 的收尾定时器。</p>

<h3>3D 转场的门控与失败链路</h3>
<p><code>clusterGate.ts</code> 刻意不引入任何三方依赖，供 main.ts、App.vue、ClusterIntro.vue 三处静态引用，判断条件依次是：没有 <code>navigator.gpu</code>、粗指针（<code>(pointer: coarse)</code>）、视口宽度 &lt; 768、<code>prefers-reduced-motion: reduce</code>，命中任意一条就跳过 3D。真正加载 <code>three/webgpu</code> 的 <code>clusterIntro.ts</code> 只被动态 <code>import()</code>，并且 <code>renderer.init()</code> 被 <code>withTimeout(..., 8000)</code> 包裹——没有可用 adapter 时 <code>requestAdapter</code> 可能永不返回，超时直接 reject，由 ClusterIntro.vue 的 <code>catch</code> 触发 <code>emit('done')</code>，App.vue 的 <code>onIntroDone</code> 发现 <code>__loadingComplete</code> 尚未置位，就派发 <code>cluster-failed</code> 让加载脚本走优雅收尾。</p>

<h3>AOS、内容挂载与滚动锁的时序</h3>
<p><code>revealContent()</code> 用 <code>showContent</code> 做一次性守卫，置真后经 <code>nextTick</code> + <code>requestAnimationFrame</code> 再置 <code>contentReady = true</code>，让浏览器先完成布局再触发 <code>.home-content</code> 的 0.4s 淡入，避免过渡丢帧。<code>initAOS()</code> 用 <code>aosInited</code> 保证只初始化一次（<code>duration: 600, offset: 50, once: true, mirror: false, easing: 'ease-out', throttleDelay: 99</code>），而且不在内容挂载时立刻调用，而是等 <code>onIntroFading</code>（马赛克开始整层淡出）才播，防止入场动画在遮罩还盖着时被吞掉。滚动锁方面，回归流程 <code>startGlitchStorm()</code> 会调用 <code>lockScroll()</code> 锁住页面，开场路径本身靠 fixed 覆盖层挡住交互，最终都在 <code>onIntroDone</code> 里调用 <code>unlockScroll()</code> 释放。</p>

<h2>代码讲解</h2>

<h3>1. 常量与状态字段</h3>
<p>所有时长都是具名常量：诗句周期 4200ms、淡入淡出过渡 800ms、欢迎语完整淡入后的停留 900ms。状态字段全部是脚本顶层的闭包变量，只在同一个 IIFE 内读写。</p>
<pre><code class="language-js">var WELCOME = { zh: '嗨,别来无恙啊!', en: 'Hi,terribly nice to meet you!' };
// 诗句轮播仅中文（不含英文）
var POEMS = [
  '命不在我，时也命也',
  '妄念浮响，昨梦今语',
  '闲身翻为蜗争笑，世味聊从蝶梦看',
  '冷影共玄眠雨夜，暖辉同皓醒黎曦',
  '祸兮福之所倚，福兮祸之所伏',
  '林深见鹿，海蓝见鲸'
];
var POEM_INTERVAL = 4200;
var POEM_FADE = 800;
// 欢迎语完整淡入后再停留的时长，随后才淡出遮罩
var WELCOME_HOLD = 900;

var timers = {};
var poemIdx = 0;
// 当前展示的文字：welcome / poem / none（淡出或空档）
var currentKind = 'none';
var lastHiddenKind = '';
var currentShowTime = 0;
var currentHideAt = 0;
var fadeOutEndAt = 0;
var finishing = false;</code></pre>

<h3>2. 定时器工具与淡出函数</h3>
<p><code>setT(name, fn, ms)</code> 用一张 <code>timers</code> 表按名字管理定时器，同名任务先清后设；<code>clearAll()</code> 一次清空所有任务。所有收尾动作第一步都是 <code>clearAll()</code>，保证不会再有旧轮播回调在遮罩淡出后改动 DOM。</p>
<pre><code class="language-js">function setT(name, fn, ms) {
  if (timers[name]) clearTimeout(timers[name]);
  timers[name] = setTimeout(function() {
    timers[name] = 0;
    fn();
  }, ms);
}
function clearAll() {
  Object.keys(timers).forEach(function(k) {
    if (timers[k]) clearTimeout(timers[k]);
    timers[k] = 0;
  });
}
function fadeOutText(kind) {
  hideText();
  lastHiddenKind = kind;
  currentKind = 'none';
  fadeOutEndAt = Date.now() + POEM_FADE;
}</code></pre>

<h3>3. 诗句轮播：展示 3400ms + 淡出 800ms = 4200ms</h3>
<p><code>showNextPoem()</code> 在显示当前诗句的同时写下两个时间戳：<code>currentShowTime</code> 和 <code>currentHideAt = now + (POEM_INTERVAL - POEM_FADE)</code>，并安排 <code>poemHide</code> 在 3400ms 后淡出，淡出结束时再安排 <code>poemShow</code> 于 800ms 后展示下一句。<code>poemsStart</code> 在 3000ms 时清屏，若此刻欢迎语仍处于展示状态（<code>currentKind === 'welcome'</code>）则补记 <code>lastHiddenKind</code> 与 <code>fadeOutEndAt</code>，再安排 800ms 后展示下一句。</p>
<pre><code class="language-js">function showNextPoem() {
  var now = Date.now();
  showPoem(POEMS[poemIdx]);
  poemIdx = (poemIdx + 1) % POEMS.length;
  currentKind = 'poem';
  lastHiddenKind = '';
  currentShowTime = now;
  fadeOutEndAt = 0;
  currentHideAt = now + (POEM_INTERVAL - POEM_FADE);
  setT('poemHide', function() {
    fadeOutText('poem');
    setT('poemShow', showNextPoem, POEM_FADE);
  }, POEM_INTERVAL - POEM_FADE);
}

setT('poemsStart', function() {
  hideText();
  if (currentKind === 'welcome') {
    lastHiddenKind = 'welcome';
    currentKind = 'none';
    fadeOutEndAt = Date.now() + POEM_FADE;
  }
  setT('poemShow', showNextPoem, POEM_FADE);
}, 3000);</code></pre>

<h3>4. requestFinish：不打断文字的四分支收尾</h3>
<p>3D 路径的收尾全在这里。注意函数开头就保存了 <code>kind</code> 再 <code>clearAll()</code>，并且同步派发 <code>loading-complete</code>，让 App.vue 的 <code>onLoadComplete</code> 有机会做它那部分工作（此时 <code>isBlogPath</code> 为假、<code>shouldSkipCluster()</code> 为假，只会重复把 <code>showIntro</code> 置真并预热模块，没有副作用）。</p>
<pre><code class="language-js">function requestFinish() {
  if (window.__revealDone || finishing) return;
  finishing = true;
  window.__loadingComplete = true;
  var now = Date.now();
  var kind = currentKind;
  clearAll();
  window.dispatchEvent(new Event('loading-complete'));
  if (kind === 'poem') {
    // 等当前诗句的展示时间走完 → 正常淡出 → 同一节拍淡入欢迎语
    setT('finishStep', function() {
      fadeOutText('poem');
      setT('finishStep', showWelcomeSmooth, POEM_FADE);
    }, Math.max(0, currentHideAt - now));
    return;
  }
  if (kind === 'welcome') {
    // 开场欢迎语正在展示：不打断，保证完整淡入 + 停留后淡出遮罩
    var elapsed = now - currentShowTime;
    setT('finishReveal', revealSite, Math.max(0, POEM_FADE + WELCOME_HOLD - elapsed));
    return;
  }
  if (lastHiddenKind === 'poem' &amp;&amp; fadeOutEndAt &gt; now) {
    // 诗句刚结束正在淡出：等淡出完成再接欢迎语，避免文字半途突变
    setT('finishStep', showWelcomeSmooth, fadeOutEndAt - now);
    return;
  }
  // 开场前或欢迎语淡出中：直接平滑淡入/回升到欢迎语
  showWelcomeSmooth();
}</code></pre>

<h3>5. revealSite 与 finishLoading</h3>
<p>这两个函数分别代表「揭幕」与「立即收尾」。<code>finishLoading()</code> 里的 <code>showWelcomeSnap()</code> 会临时移除过渡、写入双语欢迎语并强制一次回流，让文字直接出现在屏幕中央，而不是从透明开始再淡入 0.8s。</p>
<pre><code class="language-js">// 淡出加载遮罩（幂等）
function revealSite() {
  if (window.__revealDone) return;
  window.__revealDone = true;
  clearAll();
  if (!window.__loadingComplete) {
    // 兜底：未经过正常收尾时也确保淡出前显示欢迎语
    showWelcomeSnap();
  }
  lb.style.opacity = 0;
  lb.style.pointerEvents = 'none';
  setTimeout(function() {
    lb.style.display = 'none';
  }, 1000);
}
// 非 3D 转场路径：立即结束加载（保持原有行为）
function finishLoading() {
  if (window.__loadingComplete) return;
  window.__loadingComplete = true;
  finishing = true;
  clearAll();
  showWelcomeSnap();
  currentKind = 'welcome';
  currentShowTime = Date.now();
  window.dispatchEvent(new Event('loading-complete'));
}</code></pre>

<h3>6. load 监听、事件绑定与两道兜底</h3>
<p>整个脚本的对外接口就是这里：四个 <code>window.addEventListener</code> 加上两个 <code>setTimeout</code>。最短展示 <code>minDisplayTime = 2000</code> 用 <code>Math.max(0, minDisplayTime - elapsed)</code> 计算剩余等待时间，页面加载本来就慢时不再额外等待。</p>
<pre><code class="language-js">var minDisplayTime = 2000;
var startTime = Date.now();
window.addEventListener('load', function() {
  if (window.__awaitCluster) {
    // 桌面 WebGPU 路径：由 3D 小球首帧就绪（cluster-ready / cluster-failed）驱动收尾
    return;
  }
  var elapsed = Date.now() - startTime;
  var remaining = Math.max(0, minDisplayTime - elapsed);
  setT('loadWait', finishLoading, remaining);
});
// Vue 侧就绪信号
window.addEventListener('intro-ready', revealSite);
window.addEventListener('cluster-ready', requestFinish);
window.addEventListener('cluster-failed', requestFinish);
// 兜底①：非 3D 路径最长 8 秒后收尾
setTimeout(function() {
  if (!window.__loadingComplete &amp;&amp; !window.__awaitCluster) {
    finishLoading();
  }
}, 8000);
// 兜底②：最长30秒，仅当 Vue 已挂载（#app 有子节点）但仍未淡出时强制揭示
setTimeout(function() {
  if (window.__revealDone) return;
  var app = document.getElementById('app');
  if (app &amp;&amp; app.childElementCount &gt; 0) {
    if (!window.__loadingComplete) finishLoading();
    revealSite();
  }
}, 30000);</code></pre>

<h3>7. main.ts 设置等待标志</h3>
<p>这段代码位于 <code>createApp(App)</code> 之前、模块顶层：解析 hash 得到初始路径，只有非博客路径且 <code>shouldSkipCluster()</code> 为假时才把 <code>__awaitCluster</code> 置真。紧随其后的 <code>preloadVrmModel()</code> 与 <code>prefetchViewerChunk()</code> 开始后台预取页脚模型与查看器 chunk，它们不参与 <code>load</code> 事件的等待。</p>
<pre><code class="language-ts">// 桌面首页（WebGPU 开场）在 window.load 前告知加载脚本：等待 3D 小球首帧就绪再收尾，
// 而不是按普通 load 直接结束加载动画。
{
  const hashPath = window.location.hash.replace(/^#/, '') || '/'
  const initialPath = router.resolve(hashPath).path
  if (!initialPath.startsWith('/blog') &amp;&amp; !shouldSkipCluster()) {
    ;(window as unknown as { __awaitCluster?: boolean }).__awaitCluster = true
  }
}

import { preloadVrmModel, prefetchViewerChunk } from './utils/vrmPreload'
preloadVrmModel()
prefetchViewerChunk()</code></pre>
<p>而 <code>shouldSkipCluster()</code> 只有十几行，条件一目了然：</p>
<pre><code class="language-ts">export function shouldSkipCluster(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return true
  }
  const nav = navigator as unknown as { gpu?: unknown }
  if (!nav.gpu) return true
  const mm = typeof window.matchMedia === 'function' ? window.matchMedia : null
  if (mm &amp;&amp; mm('(pointer: coarse)').matches) return true
  if (window.innerWidth &lt; 768) return true
  if (mm &amp;&amp; mm('(prefers-reduced-motion: reduce)').matches) return true
  return false
}</code></pre>

<h3>8. App.vue：接收 loading-complete，决定内容怎么挂载</h3>
<p><code>onMounted</code> 里如果看到 <code>win.__awaitCluster</code>，立刻把 <code>showIntro</code> 置真并 <code>import('./utils/clusterIntro')</code> 预热——此时遮罩还在，3D 层先在其后渲染。<code>onLoadComplete</code> 则按「博客路径 / 跳过 3D / WebGPU 开场」三路分流；被跳过的路径会先挂载内容并初始化 AOS，等 650ms 让遮罩上的欢迎语录停留片刻再派发 <code>intro-ready</code>，与桌面端首帧就绪前的观感对齐。</p>
<pre><code class="language-ts">const onLoadComplete = () =&gt; {
  if (isBlogPath.value) {
    // 博客路径不经 intro：直接让加载遮罩淡出
    notifyIntroReady()
    return
  }
  if (shouldSkipCluster()) {
    // 不支持 WebGPU / 移动端：跳过 3D 转场，直接显示内容
    revealContent()
    initAOS()
    window.setTimeout(notifyIntroReady, 650)
  } else {
    showIntro.value = true
    // 预热 three/webgpu 大 chunk，让转场尽快就绪
    void import('./utils/clusterIntro').catch(() =&gt; {})
  }
}

if (win.__loadingComplete) {
  onLoadComplete()
} else {
  window.addEventListener('loading-complete', onLoadComplete)
}</code></pre>
<p>当 3D 小球首帧渲染完成，<code>ClusterIntro</code> 触发 <code>ready</code> 事件，<code>onIntroReady</code> 派发 <code>cluster-ready</code>；此后 <code>requestFinish()</code> 在合适的节拍调用 <code>revealSite()</code>，遮罩淡出，露出下面已经就绪的小球。等用户点击小球、碎片完成拼合与平铺，<code>onIntroReveal</code> 才调用 <code>revealContent()</code> 挂载首页，<code>onIntroFading</code> 播 AOS，<code>onIntroDone</code> 卸载转场并解锁滚动。整条链路上任何一个环节缺失，都有对应的备用分支把用户送到「能看到内容」这个终态。</p>`;export{e as default};
