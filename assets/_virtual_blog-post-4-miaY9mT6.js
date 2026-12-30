const e=`<p>About 区域的标题看起来只是四个叠在一起的「About」，但它其实是一个隐藏彩蛋的入口：3.5 秒内连点三次，整页会先被撕成横竖乱飞的故障条并真实闪变，0.65 秒后画面「碎开」成一块盖满视口的蓝粉马赛克，再从马赛克反向拼回那颗 3D 玻璃碎面球——球定格一拍后裂开自旋，点它即可重新进入网站。整个流程横跨 <code>About.vue</code>、<code>App.vue</code>、<code>GlitchStorm.vue</code> 与回归模式的 <code>ClusterIntro</code>，是一次把「自定义事件 + 状态互斥 + 时序对齐」串起来的完整练习。</p>

<h2>实现效果</h2>

<h3>彩蛋触发：连点三次</h3>
<p>About 标题的容器 <code>.header-container</code> 上绑定了 <code>@click="triggerFault"</code>，里面叠了四个 <code>.header</code> 元素，所以点击任意一层都会触发。第 1、2 次点击不会立刻发生大事：四个标题层在 550ms 内每 30ms 换一次随机位移与裁剪多边形，配合 <code>.header-fault</code> 样式表演一段局部故障闪烁，然后自动恢复原状。如果两次点击的间隔都在 <code>FAULT_WINDOW_MS = 3500</code> 内累计到 3 次，第 3 次点击的瞬间不再播放标题闪烁，而是派发 <code>window</code> 级事件 <code>glitch-storm</code>，把舞台交给 <code>App.vue</code>。</p>

<h3>第一阶段：全站故障风暴</h3>
<p>App 收到事件后立刻做三件事：把 <code>glitchStorm</code> 置为 true 挂载 <code>GlitchStorm.vue</code>、锁住页面滚动（不改变滚动位置）、然后等待。故障层由 <code>Teleport to="body"</code> 渲染成 <code>z-index: 9999</code> 的全屏固定层，<code>pointer-events: none</code> 不拦任何点击。画面里同时叠加五种效果：</p>
<ul>
  <li><strong>蓝粉基底</strong>：<code>linear-gradient(135deg, #87ceeb 0%, #dea3eb 100%)</code> 从透明在 1.3 秒内渐浓到完全不透明，既制造「逐渐闪烁成蓝粉背景」的观感，又顺便盖住后续回归版 <code>ClusterIntro</code> 初始化 WebGPU 时的黑屏空档。</li>
  <li><strong>撕裂条</strong>：14 个绝对定位的 div，每 55ms 全部重新随机一次：约 30% 被隐藏，55% 做全宽横条、45% 做全高竖条，颜色在深黑、半透明白、青、品红、绿之间随机；另有 8% 概率出现一条高 20%~55% 的巨型近黑条，像整块页面被撕掉。</li>
  <li><strong>扫描线</strong>：<code>repeating-linear-gradient</code> 每 4px 一条 1px 白线，以 0.5s 周期下移 16px 循环。</li>
  <li><strong>频闪</strong>：青色底色叠层以 <code>steps(1)</code> 的 0.42s 关键帧硬跳，间或闪成品红或白色。</li>
  <li><strong>页面本体闪变</strong>：前 600ms 内，直接给 <code>#app</code> 逐帧写 <code>filter</code>（<code>invert(1) hue-rotate(90deg)</code>、<code>hue-rotate(180deg) saturate(3)</code>、<code>contrast(2.2) brightness(1.4)</code>，且 <code>none</code> 占比最高防止连帧过曝），600ms 后清空。整页是真正的滤镜翻转，而不只是盖一层遮罩。</li>
  <li>最后再叠一层内发光的青色/品红暗角，让屏幕边缘有 CRT 管的味道。</li>
</ul>

<h3>第二阶段：碎开成马赛克</h3>
<p>故障开始 650ms 后，App 把 <code>introMode</code> 设为 <code>'return'</code> 并挂载 <code>ClusterIntro</code>。<code>clusterIntro.ts</code> 的回归模式在初始化时直接把 80 个碎面摆成铺满视口的网格，第一帧渲染出来就是一块蓝粉渐变的彩色马赛克，全屏固定层把整页盖住。首帧渲染完成触发 <code>ready</code>，App 在 <code>onIntroReady</code> 里检测到这是故障回归分支：把 <code>glitchLeaving</code> 置 true，故障层用 0.45s 的 opacity 过渡淡出，露出下层马赛克；同时执行 <code>window.scrollTo(0, 0)</code>——此刻视口被固定层全屏遮挡，回顶不可见，用户在故障期间停留的浏览位置也不会产生视觉跳动。480ms 后卸载故障层并复位 <code>glitchLeaving</code>。</p>

<h3>第三阶段：反向拼球与重新进入</h3>
<p>马赛克亮相 800ms 后开始反向补间（<code>FLATTEN_DURATION = 1.1s</code>）：80 个实例从网格矩阵飞回各自在球面上的面心，几何从平面三角恢复成外扩三棱柱，配色从蓝粉马赛克渐变回黑白玻璃，<code>assembleGain</code> 同步升到 1，抵达球位时恰好封合成完整球。随后定格 <code>RETURN_SEAL_HOLD = 0.35s</code>，再在 <code>RETURN_CRACK_DURATION = 0.55s</code> 内裂成自旋的碎片球。此时 <code>state</code> 回到 <code>'spin'</code>，悬停放大染色与点击交互全部恢复；点击小球后走的是普通开场的「拼球 → 平铺 → 揭幕」路径，首页内容本来就在下面，<code>onIntroDone</code> 卸载转场、解锁滚动、派发 <code>cluster-reset</code> 让 About 的连点计数重新武装。</p>

<h3>降级路径</h3>
<p>如果 <code>shouldSkipCluster()</code> 为真（无 <code>navigator.gpu</code>、移动端、<code>prefers-reduced-motion</code> 或窄视口），无法播放 WebGPU 回归动画：故障层照常闪烁，<code>startGlitchStorm</code> 在 <code>1100ms</code> 后直接 <code>window.location.reload()</code>，走一次正常的加载流程。整条彩蛋链路在移动端因此退化为「闪一下 → 刷新」，而不是卡死在黑屏。</p>

<h2>技术 / 设计 / 架构要点</h2>

<table>
  <thead><tr><th>阶段</th><th>负责方</th><th>关键机制</th><th>时序</th></tr></thead>
  <tbody>
    <tr><td>连点判定</td><td><code>src/components/About.vue</code></td><td><code>FAULT_WINDOW_MS = 3500</code> 滑动窗口计数；<code>stormFired</code> 防重复；派发 <code>glitch-storm</code></td><td>点击即时</td></tr>
    <tr><td>标题闪烁</td><td><code>About.vue</code></td><td><code>setInterval</code> 30ms 随机 <code>transform</code> + <code>clipPath</code>；550ms 后统一清除</td><td>前两次点击</td></tr>
    <tr><td>故障层</td><td><code>src/components/GlitchStorm.vue</code></td><td>Teleport 到 body；DOM + CSS 合成；<code>#app</code> 滤镜仅前 600ms；<code>leaving</code> 由宿主控制淡出</td><td>0 ~ 650ms+</td></tr>
    <tr><td>互斥与锁</td><td><code>src/App.vue</code> / <code>useScrollLock.ts</code></td><td><code>stormRunning</code> 模块级互斥；<code>lockScroll()</code> 补偿滚动条宽度</td><td>风暴开始即锁</td></tr>
    <tr><td>回归转场</td><td><code>ClusterIntro.vue</code> + <code>clusterIntro.ts</code></td><td><code>mode='return'</code>，首帧满屏马赛克</td><td>650ms 后挂载</td></tr>
    <tr><td>交接</td><td><code>App.vue</code> <code>onIntroReady</code></td><td>马赛克首帧就绪才淡出故障层 + 回顶</td><td>ready 事件</td></tr>
    <tr><td>收尾</td><td><code>App.vue</code> <code>onIntroDone</code></td><td>卸载转场、复位模式、解锁滚动、派发 <code>cluster-reset</code></td><td>用户点击小球并平铺完成后</td></tr>
  </tbody>
</table>

<h3>事件契约</h3>
<table>
  <thead><tr><th>事件</th><th>派发方 → 接收方</th><th>含义</th></tr></thead>
  <tbody>
    <tr><td><code>glitch-storm</code></td><td><code>About.vue</code> → <code>window</code> → <code>App.vue</code></td><td>连点满 3 次，请求开始全站故障回归</td></tr>
    <tr><td><code>cluster-reset</code></td><td><code>App.vue</code>（<code>onIntroDone</code>）→ <code>window</code> → <code>About.vue</code></td><td>回归流程结束，重置 <code>stormFired</code> 与 <code>faultClicks</code>，允许再次触发</td></tr>
    <tr><td><code>intro-ready</code></td><td><code>App.vue</code>（<code>notifyIntroReady</code>）→ <code>index.html</code> 加载脚本</td><td>通知淡出加载遮罩 <code>#loadback</code>（<code>revealSite</code> 幂等）</td></tr>
    <tr><td><code>cluster-ready</code> / <code>cluster-failed</code></td><td><code>App.vue</code> → <code>index.html</code></td><td>开场模式下驱动加载收尾；回归模式下不会派发 <code>cluster-ready</code>，而是走离线分支</td></tr>
  </tbody>
</table>

<h3>设计取舍</h3>
<ul>
  <li><strong>为什么故障层是 DOM/CSS 而不是 Canvas/WebGL。</strong>故障效果的核心是「整页被撕碎」，用不透明横竖条直接盖在真实页面之上最直接；同时 <code>#app</code> 的真实滤镜闪变让底下的页面内容本身在翻转，比在画布上重绘一张页面截图更真、也更省。14 个 div 每 55ms 改样式，一个 <code>setInterval</code> 就够，不需要 rAF 与画布合成。</li>
  <li><strong>为什么 <code>#app</code> 的滤镜只保留 600ms。</strong>给祖先元素加 <code>filter</code> 会让它成为后代 <code>position: fixed</code> 元素的包含块，回归版 <code>ClusterIntro</code> 在 650ms 后挂载，如果此时滤镜还留在 <code>#app</code> 上，转场层的 fixed 定位会被影响。600ms 与 650ms 之间留出 50ms 余量，同时组件卸载时也会再清一次 <code>appEl.style.filter = ''</code>。</li>
  <li><strong>为什么先锁滚动、后回顶。</strong>故障层是 fixed 全屏，直接盖在当前视口上闪烁即可，用户正看到的内容位置不跳变；回顶推迟到马赛克首帧已经盖满视口之后执行，才既保证重进网站时位于顶部，又不让人看到页面滚动。</li>
  <li><strong>为什么互斥用普通变量 <code>stormRunning</code> 而不是 <code>ref</code>。</strong>它不需要驱动渲染，只在事件回调里做同步判断；和 <code>showIntro.value</code> 一起组成两道闸：转场正在播时不会再叠加一次风暴，风暴进行中也不会被重复触发。</li>
  <li><strong>减少动态效果的处理方式。</strong><code>GlitchStorm.vue</code> 自身没有 <code>prefers-reduced-motion</code> 分支，偏好判断集中在前文提到的 <code>shouldSkipCluster()</code>：开启减少动态的用户触发彩蛋后只看到故障层闪烁，1.1 秒后刷新页面，不播放 3D 回归。</li>
</ul>

<h2>原理拆解</h2>

<h3>1. 连点判定：滑动窗口计数与一次性武装</h3>
<p><code>About.vue</code> 用三个模块级变量做判定：<code>faultClicks</code>、<code>lastFaultAt</code>、<code>stormFired</code>。每次点击先取 <code>now = Date.now()</code>，若 <code>now - lastFaultAt &lt;= FAULT_WINDOW_MS</code> 则累加，否则从 1 重新计数——这等价于「相邻两次点击间隔都不超过 3.5s」，而不是「第一次点击起 3.5s 内」，对连点多留了容错。<code>faultClicks &gt;= 3</code> 时置 <code>stormFired = true</code>、归零计数、派发事件并直接 <code>return</code>。注意 <code>triggerFault</code> 里那行注释写的是「2.5s 内连点 3 次」，和实际常量 3500ms 不一致，是早期迭代留下的陈述；真正生效的窗口以 <code>FAULT_WINDOW_MS</code> 为准，函数上方的注释也写明了「窗口取 3.5s：单击故障效果本身闪动约 0.6s，留足用户在两次闪烁之间落点的时间」。</p>
<p><code>stormFired</code> 的意义是「一次回归流程只触发一次」：从风暴开始到 <code>onIntroDone</code> 派发 <code>cluster-reset</code> 之前，后续点击全部被 <code>if (stormFired) return</code> 拦下，避免风暴正在播放或回归球已经挂载时再次派发事件。<code>onClusterReset</code> 把 <code>stormFired</code> 和 <code>faultClicks</code> 都清零；<code>lastFaultAt</code> 不清也无妨，因为 <code>faultClicks = 0</code> 后下一次点击必然从 1 重新开始。监听与移除分别在 <code>onMounted</code> / <code>onBeforeUnmount</code> 成对出现。</p>

<h3>2. 标题闪烁为什么要「收敛跳幅」</h3>
<p>前两次点击的反馈不能太夸张，否则标题元素跑出可点区域，用户连点会点空。<code>transform</code> 的位移被限制在 <code>translate(±12%, ±8%)</code> 内，<code>clipPath</code> 的裁剪矩形保证宽 30%~60%、高 60%~100%，文字始终留在原位附近。550ms 的定时器负责清掉 <code>header-fault</code> 类、内联 <code>transform</code> 与 <code>clipPath</code>；若用户在 550ms 内再次点击，旧的 <code>faultPlayer</code> 会被 <code>clearInterval</code> 并重新排定清理定时器，闪烁节奏不会叠加。</p>

<h3>3. GlitchStorm 的五层合成与性能</h3>
<p>GlitchStorm 的结构是纯 DOM：<code>.glitch-base</code>（渐变基底）、<code>.glitch-slices</code>（14 个运行时创建的 <code>.glitch-slice</code>）、<code>.glitch-scanlines</code>、<code>.glitch-flash</code>、<code>.glitch-vignette</code>。脚本里一个 <code>setInterval(…, 55)</code> 同时驱动撕裂条与 <code>#app</code> 滤镜。所有撕裂条都设了 <code>will-change: transform, opacity</code>，因为它们的位置、尺寸、透明度每 55ms 就要整体重排一次；只有 <code>transform</code> 的横条/竖条按 55% : 45% 的概率随机，配合 30% 隐藏概率，画面不会每帧都被条子糊满，仍能透出被滤镜翻转的页面底色。组件卸载时 <code>clearInterval(timer)</code> 并清空 <code>appEl.style.filter</code>，不留下任何全局副作用。</p>

<h3>4. 交接时序：650ms、<code>ready</code> 与 480ms 的对齐</h3>
<p>三个时间点是互相咬合的：<code>startGlitchStorm</code> 在 650ms 后挂载回归版 <code>ClusterIntro</code>；故障层基底的 <code>glitch-base-in</code> 动画时长 1.3s，到 650ms 左右已接近不透明，正好遮住新挂载 Canvas 的 WebGPU 初始化阶段；转场组件挂载后先动态 <code>import('./utils/clusterIntro')</code>（已在开场阶段预热过，所以这里几乎立即返回），再创建渲染器、等待 <code>renderer.init()</code>，第一帧 <code>renderPipeline.render()</code> 完成后才触发 <code>onReady</code>——所以故障层不会提前撤走露出黑屏，也不会滞后到盖住已成形的马赛克。宿主收到 <code>ready</code> 后把 <code>glitchLeaving</code> 置 true，CSS <code>transition: opacity 0.45s ease</code> 把 9999 层淡出，480ms 后（比 0.45s 略长一点以确保过渡结束）把 <code>glitchStorm</code> 与 <code>glitchLeaving</code> 都复位为 false 卸载组件。</p>

<h3>5. 回归模式的倒放：uniform 与矩阵同时归位</h3>
<p>回归模式并不是另写一套场景，而是把开场平铺的三条补间反向执行：<code>radialGain</code> 从 0 → 1（几何从平面三角长回外扩三棱柱）、<code>flattenMix</code> 从 1 → 0（配色从马赛克渐变回玻璃）、<code>assembleGain</code> 从 0 → 1（缩放收敛到 1 使碎面恰好封合），同时 <code>flattenProgress.p</code> 从 1 → 0 驱动 <code>applyFlatten</code> 让实例矩阵从网格插值回球面。三个 uniform 与矩阵插值使用同一时长 <code>FLATTEN_DURATION</code> 与同一条 <code>power2.inOut</code> 缓动，保证「抵达球位」与「几何/配色恢复」在同一帧完成。封合瞬间 <code>innerMesh.rotation.y</code> 为 0，所以球坐标系与世界坐标系一致，用球面 <code>centroids</code> 作为平铺起点是成立的。定格结束后 <code>state = 'spin'</code> 且 <code>assembleGain → 0</code>，碎面回到带噪声缩放的裂开状态；自旋由主循环里 <code>if (state === 'spin') innerMesh.rotation.y += dt * SPIN_SPEED</code> 接管，从 0 开始以 -0.4 rad/s 转动。</p>

<h3>6. 滚动锁与回顶：无视觉跳变的两个条件</h3>
<p><code>useScrollLock</code> 用模块级计数器 <code>lockedCount</code> 支持多处同时持锁（例如 About 抽牌飞行遮罩也用同一个组合式函数）：第一次 <code>lock()</code> 时测量 <code>window.innerWidth - document.documentElement.clientWidth</code> 作为滚动条宽度，给 <code>body</code> 加等宽 <code>padding-right</code> 并设 <code>overflow: hidden</code>，防止滚动条消失导致内容横向右跳；<code>unlock()</code> 只有在计数归零时才恢复样式。风暴开始时只调用 <code>lockScroll()</code>，并没有滚动页面；直到 <code>onIntroReady</code> 里马赛克首帧已经盖满视口，才执行 <code>window.scrollTo(0, 0)</code>。解锁发生在 <code>onIntroDone</code>：此时转场层已卸载、首页内容在顶部就位，滚动恢复时用户看到的正是网站顶部。若回归流程在 3D 路径里进行到一半就被路由切换打断，<code>App.vue</code> 的 <code>watch(route)</code> 会在进入博客路径时把 <code>showIntro</code> 置 false 卸载转场，<code>ClusterIntro.vue</code> 的 <code>onBeforeUnmount</code> 会调用 <code>handle?.dispose()</code> 释放渲染资源。</p>

<h3>7. 兜底：<code>onIntroDone</code> 的三条保险</h3>
<p><code>onIntroDone</code> 不只服务回归流程，也要兜住开场路径的降级与异常：<code>showIntro = false</code>、<code>introMode = 'intro'</code>、<code>stormRunning = false</code>、<code>unlockScroll()</code>、派发 <code>cluster-reset</code>；如果此时 <code>showContent</code> 仍为 false（转场初始化失败、组件直接 <code>emit('done')</code> 的路径），补一次 <code>revealContent()</code>；<code>initAOS()</code> 幂等调用保证动画已初始化；最后根据 <code>window.__loadingComplete</code> 决定派发 <code>cluster-failed</code>（让 <code>index.html</code> 的加载脚本优雅收尾）还是 <code>notifyIntroReady()</code>（确保加载遮罩淡出）。因为 <code>revealContent()</code> 在第一行就有 <code>if (showContent.value) return</code> 的守卫，回归流程里首页早已挂载时这一步不会触发第二次淡入。</p>

<h2>代码讲解</h2>

<h3>1. About.vue：连点计数、派发事件与标题闪烁</h3>
<p>这是彩蛋的入口。<code>triggerFault</code> 先做窗口计数，满 3 次就派发事件并提前返回，否则才播放标题闪烁并安排 550ms 后的清理。</p>
<pre><code class="language-js">const FAULT_WINDOW_MS = 3500
let faultClicks = 0
let lastFaultAt = 0
let stormFired = false

const triggerFault = () =&gt; {
  if (stormFired) return

  // 2.5s 内连点 3 次：触发全站故障 → 碎开 → 拼回 3D 小球（由 App.vue 接管）
  const now = Date.now()
  faultClicks = now - lastFaultAt &lt;= FAULT_WINDOW_MS ? faultClicks + 1 : 1
  lastFaultAt = now
  if (faultClicks &gt;= 3) {
    stormFired = true
    faultClicks = 0
    window.dispatchEvent(new Event('glitch-storm'))
    return
  }

  if (faultPlayer.value) {
    clearInterval(faultPlayer.value)
  }

  setTimeout(() =&gt; {
    if (faultPlayer.value) {
      clearInterval(faultPlayer.value)
    }
    headerRefs.value.forEach((header) =&gt; {
      if (header) {
        header.classList.remove("header-fault")
        header.style.transform = ''
        header.style.clipPath = ''
      }
    })
  }, 550)

  // 跳幅/裁剪收敛：文字保持在原位附近闪烁，保证连点时仍可命中（3 次触发全站故障）
  faultPlayer.value = setInterval(() =&gt; {
    headerRefs.value.forEach((header) =&gt; {
      if (header) {
        header.classList.add("header-fault")
        header.style.transform = \`translate(\${Math.random() * 24 - 12}%,\${Math.random() * 16 - 8}%)\`
        let x = Math.random() * 60
        let y = Math.random() * 30
        let h = Math.random() * 40 + 60
        let w = Math.random() * 30 + 30
        header.style.clipPath = \`polygon(\${x}% \${y}%, \${x + w}% \${y}%, \${x + w}% \${y + h}%, \${x}% \${y + h}%)\`
      }
    })
  }, 30)
}</code></pre>
<p>重置逻辑在同一个文件里：<code>const onClusterReset = () =&gt; { stormFired = false; faultClicks = 0 }</code>，<code>onMounted</code> 里 <code>window.addEventListener('cluster-reset', onClusterReset)</code>，<code>onBeforeUnmount</code> 里移除。模板侧只有一行 <code>&lt;div class="header-container" @click="triggerFault"&gt;</code>，四个 <code>.header</code> 用 <code>setHeaderRef</code> 收集进 <code>headerRefs</code>，闪烁时逐个改写内联样式。</p>

<h3>2. App.vue：<code>startGlitchStorm</code> 的互斥与两条分支</h3>
<p><code>window.addEventListener('glitch-storm', startGlitchStorm)</code> 在 <code>onMounted</code> 中注册。<code>startGlitchStorm</code> 开头的守卫 <code>if (stormRunning || showIntro.value) return</code> 同时挡住「风暴进行中」与「转场正在显示」两种情况；<code>lockScroll()</code> 在两条分支之前调用，因此无论是否支持 WebGPU，故障期间页面都不会被滚动。不支持 3D 的分支 1100ms 后刷新；支持时 650ms 后切到回归模式并预热/加载模块。</p>
<pre><code class="language-ts">function startGlitchStorm() {
  if (stormRunning || showIntro.value) return
  stormRunning = true
  glitchStorm.value = true
  // 只锁滚动（无视觉跳变），不回顶：故障层是 fixed 全屏，直接盖在当前视口上闪烁；
  // 回顶推迟到马赛克首帧盖满屏幕后（见 onIntroReady）
  lockScroll()
  if (shouldSkipCluster()) {
    // 不支持 WebGPU / 移动端：无法播 3D 回归动画，故障闪烁后直接刷新走加载流程
    window.setTimeout(() =&gt; window.location.reload(), 1100)
    return
  }
  // 故障闪烁约 0.65s 后挂载回归版转场：首帧满屏马赛克即「碎开」，
  // 其 ready 事件再淡出故障层（见 onIntroReady）
  window.setTimeout(() =&gt; {
    introMode.value = 'return'
    showIntro.value = true
    void import('./utils/clusterIntro').catch(() =&gt; {})
  }, 650)
}</code></pre>
<p>模板里两层的挂载顺序是：<code>&lt;ClusterIntro v-if="showIntro" :mode="introMode" @ready="onIntroReady" … /&gt;</code> 在前，<code>&lt;GlitchStorm v-if="glitchStorm" :leaving="glitchLeaving" /&gt;</code> 在后。GlitchStorm 渲染时 Teleport 到 body，z-index 9999 高于 <code>.cluster-intro</code> 的 9998，所以视觉上故障层始终在转场层之上，靠 <code>leaving</code> 淡出完成交接。</p>

<h3>3. App.vue：<code>onIntroReady</code> 与 <code>onIntroDone</code> 的回归分支</h3>
<p><code>onIntroReady</code> 通过 <code>glitchStorm.value</code> 区分当前是不是回归流程：开场模式只派发 <code>cluster-ready</code> 让 <code>index.html</code> 接管加载遮罩；回归模式则淡出故障层、回顶、480ms 后卸载故障层，并且在这里调用 <code>notifyIntroReady()</code> 幂等地确保加载遮罩已淡出（首屏加载阶段早已完成，这一步只是保险）。</p>
<pre><code class="language-ts">const onIntroReady = () =&gt; {
  // 回归流程：马赛克首帧已渲染且 fixed 全屏盖住视口，此刻回顶不可见
  // （小球重进网站时即处于顶部；闪烁期间不回顶，页面停在用户当前浏览位置）
  if (glitchStorm.value) {
    notifyIntroReady()
    window.scrollTo(0, 0)
    glitchLeaving.value = true
    window.setTimeout(() =&gt; {
      glitchStorm.value = false
      glitchLeaving.value = false
    }, 480)
    return
  }
  // 开场小球首帧已渲染：通知 index.html 等当前诗句展示完，再自然衔接欢迎语并淡出遮罩
  window.dispatchEvent(new Event('cluster-ready'))
}</code></pre>
<p><code>onIntroDone</code> 是开场与回归共用出口：卸载转场、复位模式、释放互斥与滚动锁、派发 <code>cluster-reset</code>，再按内容与加载完成状态做兜底。回归流程里用户点击小球后走的也是这条出口，因此彩蛋结束后 <code>stormRunning</code> 归零、滚动解锁、About 重新武装，整套系统回到可再次触发的初始状态。</p>
<pre><code class="language-ts">const onIntroDone = () =&gt; {
  showIntro.value = false
  introMode.value = 'intro'
  stormRunning = false
  unlockScroll()
  // 通知 About：回归流程结束，连点计数重新武装
  window.dispatchEvent(new Event('cluster-reset'))
  // 兜底：intro 中途失败/降级时也保证内容出现并播动画、遮罩淡出
  if (!showContent.value) revealContent()
  initAOS()
  if (!(window as unknown as { __loadingComplete?: boolean }).__loadingComplete) {
    // 小球初始化失败/异常，尚未完成加载收尾：让加载脚本走不突兀的优雅收尾
    window.dispatchEvent(new Event('cluster-failed'))
  } else {
    notifyIntroReady()
  }
}</code></pre>

<h3>4. GlitchStorm.vue：撕裂条与页面滤镜的同一个 55ms 节拍</h3>
<p>节选 <code>onMounted</code> 里的 <code>setInterval</code> 回调。这里所有随机数都走 <code>rand(n) = Math.random() * n</code> 与 <code>pick(arr)</code>；撕裂条的三条分支（30% 隐藏、55% 横条 / 45% 竖条、8% 巨型黑条）共用同一个 <code>el.style</code>，所以每次刷新都必须把上一次留下的定位与尺寸属性重置干净，例如竖条分支要把 <code>height</code> 和 <code>right</code> 设回空串。</p>
<pre><code class="language-ts">timer = window.setInterval(() =&gt; {
  for (const el of slices) {
    // 部分条随机隐藏，避免每帧满屏糊死
    if (Math.random() &lt; 0.3) {
      el.style.opacity = '0'
      continue
    }
    el.style.opacity = String(0.7 + rand(0.3))
    // 横竖不一：55% 全宽横条，45% 全高竖条
    if (Math.random() &lt; 0.55) {
      el.style.left = '0'
      el.style.right = '0'
      el.style.top = \`\${rand(98)}%\`
      el.style.bottom = ''
      el.style.width = ''
      el.style.height = \`\${1.5 + rand(8)}%\`
      el.style.transform = \`translateX(\${rand(40) - 20}px)\`
    } else {
      el.style.top = '0'
      el.style.bottom = '0'
      el.style.left = \`\${rand(98)}%\`
      el.style.right = ''
      el.style.height = ''
      el.style.width = \`\${0.5 + rand(3.5)}%\`
      el.style.transform = \`translateY(\${rand(40) - 20}px)\`
    }
    if (Math.random() &lt; 0.08) {
      el.style.left = '0'
      el.style.right = '0'
      el.style.top = \`\${rand(70)}%\`
      el.style.bottom = ''
      el.style.width = ''
      el.style.height = \`\${20 + rand(35)}%\`
      el.style.background = 'rgba(5, 5, 20, 0.95)'
      el.style.opacity = '1'
    } else {
      el.style.background = pick(SLICE_COLORS)
    }
  }
  // 页面本体滤镜闪变：仅前 600ms（ClusterIntro 650ms 才挂载，不破坏其 fixed 定位）
  if (appEl) {
    if (Date.now() - t0 &lt; 600) {
      appEl.style.filter = pick(APP_FILTERS)
    } else {
      appEl.style.filter = ''
    }
  }
}, 55)</code></pre>
<p>与之配套的是 <code>SLICE_COLORS</code>（黑 0.9 / 黑 0.65 / 白 0.65 / 青 0.3 / 品红 0.3 / 绿 0.2）与 <code>APP_FILTERS</code>（7 项里 3 项是 <code>'none'</code>）。卸载钩子 <code>onBeforeUnmount</code> 清掉 interval 并重置 <code>appEl.style.filter = ''</code>，这是唯一需要手动回收的副作用。</p>

<h3>5. GlitchStorm.vue：层叠样式与离开过渡</h3>
<p>故障层的五个子层全部是绝对定位铺满，真正产生「闪烁」节奏的是蓝粉基底的 1.3s 渐入与频闪层的 <code>steps(1)</code> 硬跳；离开态只改透明度，交给 CSS 过渡完成。</p>
<pre><code class="language-css">.glitch-storm {
  position: fixed;
  inset: 0;
  /* 比回归版 cluster-intro(9998) 高一层：马赛克首帧就绪后从上层淡出，完成「碎开」交接 */
  z-index: 9999;
  pointer-events: none;
  overflow: hidden;
  transition: opacity 0.45s ease;
}
.glitch-storm.glitch-leaving {
  opacity: 0;
}
.glitch-base {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #87ceeb 0%, #dea3eb 100%);
  opacity: 0;
  animation: glitch-base-in 1.3s ease-in forwards;
}</code></pre>
<p><code>glitch-base-in</code> 的关键帧是 0% 透明 → 40% 0.3 → 70% 0.75 → 100% 1；<code>glitch-flash-flicker</code> 以 0.42s <code>steps(1)</code> 在 0.55 / 0 / 0.8（品红 0.12）/ 0 / 0.5（白 0.08）/ 0 / 0.4 之间硬切；扫描线层背景是 <code>repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 4px)</code>，0.5s 下移 16px 无限循环。</p>

<h3>6. 回归版 ClusterIntro：同一套 uniform 倒放</h3>
<p>下面节选 <code>src/utils/clusterIntro.ts</code> 中 <code>opts.mode === 'return'</code> 的初始化块。初始化时 <code>radialGain.value = 0</code>、<code>flattenMix.value = 1</code>、<code>applyFlatten(1)</code> 直接铺出满屏马赛克；800ms 后 <code>flattenProgress.p</code> 从 1 补间到 0，同时 <code>radialGain → 1</code>、<code>flattenMix → 0</code>、<code>assembleGain → 1</code>，全部使用 <code>FLATTEN_DURATION</code>（1.1s）与 <code>power2.inOut</code>。矩阵补间的 <code>onComplete</code> 里再等 <code>RETURN_SEAL_HOLD</code>（0.35s）把 <code>state</code> 切回 <code>'spin'</code> 并让 <code>assembleGain → 0</code>（<code>RETURN_CRACK_DURATION = 0.55s</code>）裂开。</p>
<pre><code class="language-ts">if (opts.mode === 'return') {
  state = 'return'
  radialGain.value = 0
  flattenMix.value = 1
  innerMesh.rotation.y = 0
  buildGridTargets()
  applyFlatten(1)
  // 先以完整马赛克亮相（宿主此时淡出故障闪烁层），随后反向拼球
  returnTimer = window.setTimeout(() =&gt; {
    flattenProgress = { p: 1 }
    gsap.to(flattenProgress, {
      p: 0,
      duration: FLATTEN_DURATION,
      ease: 'power2.inOut',
      onUpdate: () =&gt; {
        if (flattenProgress) applyFlatten(flattenProgress.p)
      },
      onComplete: () =&gt; {
        // 碎片恰好封合成完整球：定格一拍，随后裂开成自旋的碎片球
        assembleTimer = window.setTimeout(() =&gt; {
          state = 'spin'
          gsap.to(assembleGain, { value: 0, duration: RETURN_CRACK_DURATION, ease: 'power2.inOut', overwrite: true })
        }, RETURN_SEAL_HOLD * 1000)
      },
    })
    gsap.to(radialGain, { value: 1, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
    gsap.to(flattenMix, { value: 0, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
    gsap.to(assembleGain, { value: 1, duration: FLATTEN_DURATION, ease: 'power2.inOut', overwrite: true })
  }, 800)
}</code></pre>
<p>回归期间 <code>state</code> 是 <code>'return'</code>，<code>onPointerMove</code>/<code>onPointerDown</code> 都会直接 return，悬停强度在 <code>updateHover</code> 里衰减到 0，用户无法打断倒放。等到 <code>state = 'spin'</code> 之后，点击判定 <code>d &lt;= HIT_RADIUS</code> 命中就调用 <code>startAssemble()</code>，走的是与开场完全相同的拼球、平铺与揭幕流程，宿主 <code>App.vue</code> 再次收到 <code>onReveal</code>（此时 <code>showContent</code> 已是 true，<code>revealContent</code> 幂等返回）与 <code>onIntroDone</code>，闭合成一个完整循环。<code>ClusterIntro</code> 卸载时其 <code>onBeforeUnmount</code> 会调用 <code>handle?.dispose()</code>，由 <code>clusterIntro.ts</code> 的 <code>dispose()</code> 完成 <code>gsap.killTweensOf</code> 与渲染资源释放，闭合成一个完整循环。</p>

<h3>7. useScrollLock：计数器与滚动条补偿</h3>
<p>这个组合式函数被 About 的抽牌遮罩与 App 的风暴流程共用，所以不能简单地「打开时加 hidden、关闭时去掉」，必须用计数器。模块级变量 <code>lockedCount</code> 让后持锁的一方不会覆盖前一方的状态，<code>scrollbarWidth</code> 记录首次持锁时测得的滚动条宽度。</p>
<pre><code class="language-ts">const lock = () =&gt; {
  if (lockedCount === 0) {
    scrollbarWidth = getScrollbarWidth()
    if (scrollbarWidth &gt; 0) {
      document.body.style.paddingRight = \`\${scrollbarWidth}px\`
    }
    document.body.style.overflow = 'hidden'
  }
  lockedCount++
}

const unlock = () =&gt; {
  lockedCount = Math.max(0, lockedCount - 1)
  if (lockedCount === 0) {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  }
}</code></pre>
<p>其中 <code>getScrollbarWidth = () =&gt; window.innerWidth - document.documentElement.clientWidth</code>。文件末尾的 <code>onBeforeUnmount</code> 会兜底把计数归零并恢复 body 样式，防止组件异常卸载时残留滚动锁。</p>`;export{e as default};
