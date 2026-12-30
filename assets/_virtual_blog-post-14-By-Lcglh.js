const e=`<p>这是一个没有后端、没有 CDN、也没有服务端渲染的纯静态作品集：一次 <code>npm run build</code> 得到 <code>dist/</code>，push 到 <code>main</code> 就由 GitHub Pages 发布。没有边缘节点帮忙做按需拼装，也没有响应头可以配置，于是「首屏只加载此刻真正需要的字节」「不可见时不做绘制」「卸载时把循环、监听、上下文全部收干净」这些事只能逐条写进构建配置和组件代码。下面复盘我在这套站点里落下的四层治理：按需拆包、资源调度、渲染循环与生命周期回收，以及静态托管下的交付与安全。</p>

<h2>实现效果</h2>
<h3>首屏更轻：一笔可以对账的体积变化</h3>
<p>最有代表性的一次改动，是把只服务联系区一个发送按钮的液态玻璃组件库 <code>@techglint/liquid-glass-vue</code> 从首屏关键路径上拿掉。它是 npm 上的非官方 Vue 3 移植版，体积对「一个按钮」来说完全不成比例：</p>
<table>
  <thead>
    <tr><th>项目</th><th>同步进主入口时</th><th>改为按需加载后</th></tr>
  </thead>
  <tbody>
    <tr><td>组件库 JS</td><td>主入口 +190 kB（gzip +70.4 kB）</td><td>独立异步 chunk，首屏不请求</td></tr>
    <tr><td>组件库 CSS</td><td>主入口 +42.6 kB（gzip +7.6 kB）</td><td>随组件 chunk 一起拆分，<code>main.ts</code> 不再静态导入</td></tr>
    <tr><td>首屏 JS（gzip）</td><td>181.9 kB</td><td>114.4 kB</td></tr>
    <tr><td>3D 开场模块 three/webgpu</td><td>—</td><td>动态 <code>import()</code>，约 1.4 MB 的 3D chunk，只有桌面 WebGPU 路径才下载</td></tr>
    <tr><td>页脚 3D 角色模型</td><td>—</td><td>当时记录约 18.5 MB 的 VRM，低优先级并行预取，不参与 <code>load</code> 事件</td></tr>
  </tbody>
</table>
<p>后续页脚角色换成了自建的 GLB。在仓库现有的 <code>dist/</code> 里可以直接复查这些痕迹：入口 <code>index-*.js</code> 原始约 312.9 kB；组件库被拆成独立的 <code>index-*.js</code> 与 <code>style-*.css</code>（42.6 kB）；<code>dist/index.html</code> 只对 <code>vendor</code>、<code>lucide</code>、<code>aos</code> 三个 chunk 生成 <code>modulepreload</code>，里面找不到组件库；模型 <code>loli_web-&lt;hash&gt;.glb</code> 原始 14.37 MB，文件名带内容哈希；博客文章数据被拆成单独的 <code>useBlogPosts-*.js</code>（约 68 kB），只有进入博客路由的视图才会引用它。</p>

<h3>用户能感知到的加载时序</h3>
<ul>
  <li><strong>桌面且支持 WebGPU</strong>：加载遮罩（<code>#loadback</code>，z-index 9999）还盖在屏幕上时，3D 碎片球转场（z-index 9998）已经在遮罩后面渲染；首帧就绪后派发 <code>cluster-ready</code>，加载脚本等当前诗句展示完，再衔接欢迎语并淡出遮罩。</li>
  <li><strong>移动端 / 不支持 WebGPU / 开启「减少动态效果」</strong>：<code>shouldSkipCluster()</code> 直接返回 <code>true</code>，不下载 3D 模块；内容先在遮罩后挂载，欢迎语录停留 650 ms 后遮罩淡出。</li>
  <li><strong>滚动到页脚之前</strong>：页脚角色所需的模型二进制在 <code>main.ts</code> 一执行就开始以低优先级下载，Viewer chunk 在浏览器空闲时预取；页面滚动到页脚前 400 px 才真正挂载 WebGL 场景，到达时通常无需等待下载。</li>
  <li><strong>联系区发送按钮</strong>：页面 <code>load</code> 之后在 <code>requestIdleCallback</code>（最长等 2.5 s）里才挂载；模板里的 <code>.btn-slot</code> 用 <code>min-height: calc(48px + 0.4rem)</code> 预留了按钮高度，按钮到货前后卡片不会跳版。</li>
  <li><strong>主题切换</strong>：浅色模式下空闲 1.6 s 后，深色银河的静态层就以很小的时间片预算在后台烘焙完毕；之后首次切到深色直接命中缓存，没有等待。</li>
  <li><strong>后台与离屏</strong>：联系区液体、页脚友情链接跑马灯、页脚 3D 角色、技能终端字符雨、背景画布在离开视口或页面隐藏时停止有副作用的绘制。</li>
</ul>

<h3>无头环境里量到的相对开销</h3>
<p>下面几个数字是在没有 GPU 的 headless Chromium 里逐帧采样得到的，只用于比较「开 / 关某一项」的相对成本，不代表真实设备上的帧率：</p>
<ul>
  <li>联系区液体 Canvas（一个 56 列的液池 + 四个 18 列的小液面）：p95 帧间隔 16.7 ms。</li>
  <li>联系区空间扭曲滤镜 <code>feDisplacementMap</code>：开启 23.1 ms/帧，关闭 19.7 ms/帧（修「重影」之前用百分比滤镜区域的早期版本是 29.7 ms 对 23.5 ms）。接近 20% 的额外开销，是我把滤镜做成「只在蓄力与震荡进行时挂到 <code>.contact-card.warping</code> 上，结束立即摘掉」的直接理由。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>
<p>把整个仓库里与性能、生命周期相关的决定按层次列成一张表：</p>
<table>
  <thead>
    <tr><th>层次</th><th>手段</th><th>落点</th></tr>
  </thead>
  <tbody>
    <tr><td>构建层</td><td><code>manualChunks</code> 固定 vendor / lucide / aos 三个三方包边界；组件库样式不再在入口静态导入</td><td><code>vite.config.ts</code>、<code>src/main.ts</code></td></tr>
    <tr><td>路由层</td><td>每个视图都是 <code>() =&gt; import()</code>；博客视图与文章数据不跟首页同批加载</td><td><code>src/router/index.ts</code></td></tr>
    <tr><td>组件层</td><td><code>defineAsyncComponent</code> 懒加载 <code>VRoidViewer</code> 与 <code>GlassActionButton</code>；Viewer 再由 IntersectionObserver 懒挂载</td><td><code>Footer.vue</code>、<code>Contact.vue</code></td></tr>
    <tr><td>资源层</td><td><code>fetch(..., { priority: 'low' })</code> + <code>ArrayBuffer</code> Promise 缓存；<code>requestIdleCallback</code> 预取 Viewer chunk；模型 URL 走 Vite 哈希</td><td><code>src/utils/vrmPreload.ts</code></td></tr>
    <tr><td>运行时层</td><td>rAF 循环按可见性启停与卸载销毁；IntersectionObserver 懒初始化 / 暂停；ResizeObserver、MutationObserver、matchMedia 监听在卸载时全部断开；GSAP 用 <code>matchMedia</code> 上下文回收；WebGL 场景完整 dispose</td><td>Contact / Footer / Skills / Hero / Projects / ArtBackground / VRoidViewer / clusterIntro</td></tr>
    <tr><td>交付层</td><td>CSP meta、GitHub Actions（Node 20 + <code>npm ci</code>）、图片压缩脚本、Docker 备选方案</td><td><code>index.html</code>、<code>.github/workflows/deploy.yml</code>、<code>scripts/optimize-images.js</code></td></tr>
  </tbody>
</table>

<h3>几个关键取舍</h3>
<ul>
  <li><strong>拆「库 + 它的 CSS」，而不是只懒加载组件。</strong>组件的异步 import 和 <code>import('@techglint/liquid-glass-vue/style.css')</code> 放在同一个 <code>Promise.all</code> 里，Rollup 才会把样式和组件归到同一个异步 chunk；<code>src/main.ts</code> 里只保留 <code>layers.css</code>、<code>globals.css</code> 与 AOS 样式，注释明确写着「液态玻璃组件库的样式表由 Contact.vue 随按钮一起按需加载（不进首屏）」。前提是 <code>layers.css</code> 先声明 <code>@layer</code> 顺序，否则项目重置样式会压过组件库的 <code>@layer utilities</code>，按钮内边距失效。</li>
  <li><strong>把门控拆成零依赖模块。</strong><code>App.vue</code> 必须在首屏就知道「要不要等 3D 小球」，如果它直接引用 <code>clusterIntro.ts</code> 里的判断，three/webgpu 就会被拉回主入口。门控因此单独放在 <code>src/utils/clusterGate.ts</code>，不依赖任何三方包，被 <code>App.vue</code>、<code>ClusterIntro.vue</code>、<code>main.ts</code> 静态引用；大模块只在真正需要时 <code>import('./utils/clusterIntro')</code>。</li>
  <li><strong>占位高度代替骨架屏。</strong>按钮高度固定 48 px，槽位只需要 <code>display: flex</code> 加一个 <code>min-height</code>，不需要维护一份假的按钮 DOM，也不会有骨架屏与真实组件之间的样式漂移。</li>
  <li><strong>预取全部发生在 <code>load</code> 之后或空闲时段，并且都有超时兜底。</strong><code>requestIdleCallback</code> 配 <code>timeout</code>（按钮 2500 ms、Viewer chunk 3000 ms），不支持时退回 <code>setTimeout</code>（1200 ms / 1500 ms），避免空闲回调迟迟不触发导致按钮或 Viewer 永远不到。</li>
  <li><strong>不追求一次到位的帧率数字。</strong>无头测量只是 A/B 依据；真正的产品取舍是让昂贵的图层只在需要的一小段时间存在，例如 <code>warping</code> 类只在波前存活期间挂上，液体在地震结束后回到普通 Canvas 绘制。</li>
</ul>

<h3>交付与安全：纯静态站点的补链路</h3>
<ul>
  <li><strong>CSP 只能写进 meta。</strong>GitHub Pages 无法设置 HTTP 响应头，<code>index.html</code> 用 <code>&lt;meta http-equiv="Content-Security-Policy"&gt;</code> 声明：<code>default-src 'self'</code>；<code>script-src 'self' 'unsafe-inline' https://sdk.jinrishici.com</code>（加载动画是内联脚本，并要加载今日诗词 SDK）；<code>style-src 'self' 'unsafe-inline'</code>（Vite 产物与 Vue 内联样式绑定）；<code>img-src 'self' data: blob:</code> 与 <code>connect-src 'self' blob: https://api.web3forms.com https://v2.jinrishici.com</code>；<code>media-src 'self'</code>、<code>font-src 'self' data:</code>；<code>object-src 'none'</code>、<code>base-uri 'self'</code>、<code>form-action 'self'</code>、<code>upgrade-insecure-requests</code>。其中 <code>blob:</code> 不是可选项：GLTFLoader 会把 GLB 内嵌贴图转成 blob URL 再解码，缺了会直接报「模型加载失败」。</li>
  <li><strong>构建即校验。</strong><code>package.json</code> 的 <code>build</code> 是 <code>run-p type-check "build-only {@}" --</code>，即 <code>vue-tsc --build</code> 与 <code>vite build</code> 并行执行，类型不过构建就失败；<code>engines</code> 要求 <code>^20.19.0 || &gt;=22.12.0</code>。</li>
  <li><strong>GitHub Actions 发布。</strong><code>deploy.yml</code> 监听 <code>main</code> 的 push，<code>actions/setup-node@v4</code> 指定 Node 20 并开启 npm 缓存，用 <code>npm ci</code> 严格按 lockfile 安装，再 <code>npm run build</code>，最后由 <code>peaceiris/actions-gh-pages@v4</code> 把 <code>./dist</code> 推到 gh-pages 分支（<code>permissions: contents: write</code>，使用 <code>GITHUB_TOKEN</code>）。<code>vite.config.ts</code> 的 <code>base: '/'</code> 对应自定义域名部署在站点根路径。</li>
  <li><strong>图片压缩脚本。</strong><code>scripts/optimize-images.js</code> 用 imagemin 处理 <code>src/assets/images</code> 下的 png/jpg：pngquant（quality 0.6–0.8）、jpegtran（quality 80）、并转出 WebP（quality 80），输出覆盖原目录，按 README 说明需要时手动运行。头像本身是 <code>user.webp</code>（构建产物约 61 kB），在 Hero 里带 <code>fetchpriority="high"</code>。</li>
  <li><strong>Docker 备选。</strong><code>Dockerfile</code> 用 <code>node:22-alpine</code>，<code>npm install</code> + <code>npm run build</code>，<code>npm run preview</code> 暴露 5173；<code>docker-compose.yml</code> 则挂载 <code>./src</code>、<code>./public</code> 直接跑 <code>npm run dev</code>；<code>DOCKER_DEPLOY.md</code> 记录了 WSL2 + 1panel + frp 的自托管流程。主路径仍然是 Actions + Pages 的静态托管。</li>
</ul>

<h2>原理拆解</h2>
<h3>load 事件、fetch 优先级与 Promise 缓存</h3>
<p>浏览器的 <code>load</code> 事件等待的是解析器在文档里发现的子资源：CSS、同步与模块脚本、图片、iframe 等。脚本执行之后才发起的 <code>fetch</code> 不在其中。因此 <code>main.ts</code> 顶层直接调用 <code>preloadVrmModel()</code> 并不会让加载遮罩多等模型下载，首屏加载动画的时长也不会被它拖长。再配合 Fetch Priority API 的 <code>{ priority: 'low' }</code>，浏览器把带宽优先分给 CSS、入口 JS 和首屏头像图，十几 MB 的模型只用空闲带宽慢慢下。</p>
<p>缓存的是 <code>Promise&lt;ArrayBuffer&gt;</code> 而不是已经下载完的 buffer：所有调用方共享同一次进行中的下载（类似请求合并）；失败路径在 <code>catch</code> 里把 <code>bufferPromise</code> 置回 <code>null</code>，否则一次网络抖动会永久缓存一个 rejected Promise，之后 Viewer 挂载时再也无法重试。模型地址通过 <code>new URL('/src/assets/3D/loli_web.glb', import.meta.url).href</code> 取得，构建时被改写成带内容哈希的 <code>/assets/loli_web-&lt;hash&gt;.glb</code>，文件名随内容变化，可以放心给长缓存。</p>

<h3>动态 import 之后浏览器究竟下载了什么</h3>
<p>Rollup 把液态玻璃库和它的 CSS 组成一个异步 chunk。入口 JS 里用 <code>__vite__mapDeps</code> 记录这个 chunk 以及它依赖的 CSS 文件名，运行时执行到动态 <code>import()</code> 时才插入对应的 <code>&lt;link rel="stylesheet"&gt;</code> 并加载脚本。入口 <code>index.html</code> 只为静态依赖生成 <code>modulepreload</code>，所以异步 chunk 在按钮被挂载之前一个字节都不会下载。</p>
<p>一个可以自己做的验证：打开 <code>dist/index.html</code>，只能看到入口脚本与 <code>vendor</code>、<code>lucide</code>、<code>aos</code> 三个 <code>modulepreload</code>，以及入口 CSS；组件库本体只存在于独立的 <code>index-*.js</code> 里，入口中仅有 Contact 里那段按需加载它的包装代码与 chunk 依赖映射。同样地，博客视图（<code>Blog-*.js</code>、<code>BlogPost-*.js</code>）引用文章数据 chunk，首页入口并不直接包含它。</p>

<h3>渲染循环的可见性不变量</h3>
<p>站点里所有常驻的 <code>requestAnimationFrame</code> 循环大体遵循同一条不变量：不可见就不做有副作用的绘制，卸载就彻底停止。具体实现各有取舍：</p>
<ul>
  <li><strong>Contact 液体</strong>：<code>tick</code> 先排下一帧再判断 <code>inView</code>，离开视口（<code>rootMargin: '200px'</code> 之外）直接 <code>return</code>；rAF 本身保持挂起，回到视口时不需要重新启动。系统开启「减少动态效果」时更彻底：<code>applyReducedMotion</code> 把每个 <code>Liquid</code> 切到静态、清空震荡、取消 rAF，只重绘一帧。</li>
  <li><strong>VRoidViewer</strong>：<code>isActive</code> 由 <code>rootMargin: '120px 0px'</code> 的 IntersectionObserver 驱动，<code>animate</code> 在 <code>!isActive || document.hidden</code> 时直接返回；状态切换时把 <code>previousFrameTime</code> 归零，避免恢复的第一帧用巨大的 <code>dt</code> 积分。</li>
  <li><strong>Footer 跑马灯</strong>：<code>offset</code> 以 45 px/s 累加后对单组宽度取模，再用 <code>translate3d</code> 写入轨道，循环点没有跳变；鼠标移入 <code>pauseMarquee()</code> 暂停累加并清零时间戳，移出恢复；<code>prefers-reduced-motion</code> 下 <code>setupMarquee()</code> 提前返回，根本不启动 rAF，CSS 把容器改成可手动横向滚动。</li>
  <li><strong>Skills 字符雨</strong>：<code>watch(terminalVisible)</code> 决定 <code>startRain()</code> 或 <code>stopRain()</code>；终端关闭时 <code>stop()</code> 置 <code>running = false</code>、<code>cancelAnimationFrame</code>、断开 ResizeObserver（或移除 resize 监听）并 <code>clearRect</code> 清屏；减少动态效果偏好下不创建。</li>
  <li><strong>ArtBackground</strong>：<code>animate</code> 在 <code>document.hidden</code> 时只排帧不绘制；指针平滑用的是 <code>Math.min(1, 7 * dt)</code> 这类帧率无关系数；深色银河的两个低分辨率像素场按行分片烘焙，<code>pumpDarkJob</code> 每片用 7 ms 预算，超时就把剩余行交给 <code>setTimeout(..., 0)</code>，切主题不卡主线程；尺寸变化后若烘焙中途发现 <code>w</code>/<code>h</code> 过期就 <code>abortDarkJob</code>。</li>
</ul>
<p>所有带积分的循环都给 <code>dt</code> 设了上限：字符雨 0.05 s、卡片碎裂 0.1 s、摆锤 0.033 s、clusterIntro 0.05 s、ArtBackground 50 ms。标签页切回、调试器断点恢复或掉帧时，没有上限的 <code>dt</code> 会让弹簧、进度和位移一步跳飞。</p>

<h3>生命周期：谁创建谁销毁，不要误杀别人</h3>
<ul>
  <li><strong>GSAP 用上下文回收。</strong><code>Projects.vue</code> 不用 <code>ScrollTrigger.getAll().forEach(t =&gt; t.kill())</code>——那会连同其他组件的触发器一起清掉。改用 <code>gsap.matchMedia()</code>：<code>mm.add('(min-width: 769px)', fn)</code> 只在桌面断点创建横向 pin，断点切换或组件卸载时 <code>mm.revert()</code> 精确撤销该上下文里的 tween、pin 和行内样式；两个无限滚动的装饰文字单独 <code>gsap.killTweensOf</code>。</li>
  <li><strong>音频只初始化一次，也一定关闭。</strong>Hero 的 <code>ensureAudioInited()</code> 把 <code>initAudio</code> 包成单例 Promise（失败清空缓存允许重试），拖拽摆锤时不会因为并发的播放请求重复 <code>new Audio()</code> / <code>new AudioContext()</code> 而互相覆盖泄漏；<code>onBeforeUnmount</code> 依次暂停音频元素、断开 <code>source</code> 与 <code>analyser</code>、<code>audioContext.close()</code>，并取消书法、碎裂、摆锤与声纹四个 rAF。</li>
  <li><strong>WebGL 场景完整释放。</strong>VRoidViewer 卸载时遍历 <code>modelRoot</code>，对每个 mesh 释放 geometry、material 以及 <code>mat.map</code>，再释放阴影网格，最后 <code>renderer.dispose()</code>、<code>renderer.forceContextLoss()</code>、移除 canvas；<code>clusterIntro.ts</code> 的 <code>dispose()</code> 额外调用 <code>renderer.setAnimationLoop(null)</code>、对 <code>radialGain</code> / <code>assembleGain</code> / <code>flattenMix</code> / <code>innerMesh.rotation</code> / <code>flattenProgress</code> 逐个 <code>gsap.killTweensOf</code>，再释放两个材质、碎面网格、内球几何与 renderer，并断开 ResizeObserver 与三个指针监听、清掉两个定时器。</li>
  <li><strong>滚动锁带滚动条补偿。</strong><code>useScrollLock</code> 用模块级 <code>lockedCount</code> 允许多个弹层同时加锁；首次上锁时量出 <code>window.innerWidth - document.documentElement.clientWidth</code>，把差值写进 <code>body.paddingRight</code> 再设 <code>overflow: hidden</code>，解锁时清零；组件卸载时兜底复位，避免残留锁死滚动。</li>
</ul>

<h3>失败模式与兜底</h3>
<ul>
  <li><strong>模型下载失败</strong>：清空 <code>bufferPromise</code>，<code>VRoidViewer.loadModel()</code> 再次调用 <code>preloadVrmModel()</code> 时会重新发起请求，最终失败则走 <code>handleModelError</code> 的降级界面。</li>
  <li><strong>3D 开场初始化异常</strong>：<code>ClusterIntro.vue</code> 捕获异常后 <code>emit('done')</code>；<code>App.vue</code> 的 <code>onIntroDone</code> 兜底调用 <code>revealContent()</code> 与 <code>initAOS()</code>，若加载尚未收尾则派发 <code>cluster-failed</code>，让 <code>index.html</code> 走平滑收尾。</li>
  <li><strong>加载遮罩卡死</strong>：非 3D 路径在 <code>load</code> 之后按最短展示 2000 ms 收尾，8 s 兜底；Vue 已挂载但 30 s 仍未揭示时强制 <code>revealSite()</code>。</li>
  <li><strong>路由切换</strong>：<code>router.beforeEach</code> 给 <code>&lt;html&gt;</code> 加 <code>page-loading</code> 类切换加载指针，<code>afterEach</code> 延迟 400 ms 移除以盖住异步组件与过渡的空档，<code>router.onError</code> 立即移除，避免卡在加载指针上。</li>
</ul>

<h2>代码讲解</h2>
<h3>1. 构建层：manualChunks 固定三方依赖边界</h3>
<p><code>vite.config.ts</code> 把最稳定的三个三方依赖各自成块，业务代码改动时它们的文件名哈希不变，用户缓存可以长期命中：</p>
<pre><code class="language-ts">// vite.config.ts（节选）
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
},</code></pre>
<p>同一文件里还有 <code>base: '/'</code>（自定义域名部署在站点根路径）和 <code>assetsInclude: ['**/*.vroid', '**/*.vrm']</code>。three 与液态玻璃库没有写进 <code>manualChunks</code>：它们分别被异步边界（<code>clusterIntro</code>、<code>VRoidViewer</code>，以及 Contact 的动态 import）自然带走，交给 Rollup 按引用关系分块比手工指定更不容易把大库误拖进入口。GSAP 则是另一个方向的决定：它被 <code>Projects.vue</code>、<code>About.vue</code> 静态引用，最终随首页入口一起加载（在现有 <code>dist</code> 的入口 JS 里能搜到 <code>ScrollTrigger</code>），没有再人为拆出去多一次往返请求。</p>

<h3>2. 路由层：每个视图都是动态 import</h3>
<pre><code class="language-ts">// src/router/index.ts（节选）
const routes = [
  { path: '/', name: 'Home', component: () =&gt; import('../views/Home.vue') },
  { path: '/blog', name: 'Blog', component: () =&gt; import('../views/Blog.vue') },
  { path: '/blog/:id', name: 'BlogPost', component: () =&gt; import('../views/BlogPost.vue'), props: true },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () =&gt; import('../views/NotFound.vue') }
]</code></pre>
<p>路由用 <code>createWebHashHistory()</code>，所以 GitHub Pages 上不需要 404 回退配置；<code>scrollBehavior</code> 优先恢复 <code>savedPosition</code>，否则回到顶部。需要说明的是，首页的区块其实由 <code>App.vue</code> 直接组合渲染（只有 <code>/blog</code> 开头的路径才挂 <code>&lt;router-view&gt;</code>），但路由级懒加载依然把博客视图和文章数据挡在了首屏之外，这也是构建产物里 <code>useBlogPosts-*.js</code> 只被博客 chunk 引用的原因。</p>

<h3>3. 组件层：defineAsyncComponent 把组件和它的 style.css 一起拆走</h3>
<pre><code class="language-ts">// src/components/Contact.vue
// 液态玻璃按钮库有 190 kB（gzip 70 kB）且只服务页面最底部的一个按钮，
// 所以按需加载：组件与它的样式表一起拆成独立 chunk，不进首屏关键路径。
const GlassActionButton = defineAsyncComponent(async () =&gt; {
  const [mod] = await Promise.all([
    import('@techglint/liquid-glass-vue'),
    import('@techglint/liquid-glass-vue/style.css'),
  ])
  return mod.GlassActionButton
})</code></pre>
<p>样式表不能写成 <code>main.ts</code> 里的静态 import，否则它会被抽进入口 CSS，即使 JS 延迟了，样式仍然阻塞首屏渲染。放进 <code>Promise.all</code> 之后，两个请求并行发出，并且 Rollup 把它们归入同一个异步 chunk 的依赖列表。模板侧用 <code>v-if="btnReady"</code> 控制挂载，外层 <code>.btn-slot</code> 先占位。</p>

<h3>4. 组件层：load 之后的空闲预取与占位槽</h3>
<pre><code class="language-ts">// src/components/Contact.vue（onMounted 内）
// 按钮的 chunk：首屏渲染完就预取（不等滚到联系区，用的时候才不用等）
const startPreload = () =&gt; {
  const run = () =&gt; { btnReady.value = true }
  if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 2500 })
  else window.setTimeout(run, 1200)
}
if (document.readyState === 'complete') startPreload()
else window.addEventListener('load', startPreload, { once: true })</code></pre>
<p><code>btnReady</code> 变真后 <code>GlassActionButton</code> 才被挂载，async component 随之执行上面的动态 import。此时首屏早已可交互，空闲回调不会和关键渲染抢主线程；<code>timeout: 2500</code> 保证页面一直繁忙时 2.5 s 后也会预取。对应样式是 <code>.btn-slot { display: flex; justify-content: center; min-height: calc(48px + 0.4rem); margin-top: 0.4rem; }</code>，按钮自身高度 48 px，到货前后占位一致。</p>

<h3>5. 资源层：低优先级 fetch 单例与空闲预取 Viewer chunk</h3>
<pre><code class="language-ts">// src/utils/vrmPreload.ts（节选）
export const VRM_URL = new URL('/src/assets/3D/loli_web.glb', import.meta.url).href
let bufferPromise: Promise&lt;ArrayBuffer&gt; | null = null

export function preloadVrmModel(): Promise&lt;ArrayBuffer&gt; {
  if (!bufferPromise) {
    bufferPromise = fetch(VRM_URL, { priority: 'low' } as RequestInit).then((res) =&gt; {
      if (!res.ok) throw new Error(\`模型下载失败：HTTP \${res.status}\`)
      return res.arrayBuffer()
    })
    // 失败时清空缓存，允许后续（如 Viewer 挂载时）重新尝试下载
    bufferPromise.catch(() =&gt; { bufferPromise = null })
  }
  return bufferPromise
}

export function prefetchViewerChunk(): void {
  const schedule = (cb: () =&gt; void) =&gt; {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(cb, { timeout: 3000 })
    } else {
      window.setTimeout(cb, 1500)
    }
  }
  schedule(() =&gt; { import('../components/VRoidViewer.vue').catch(() =&gt; {}) })
}</code></pre>
<p><code>main.ts</code> 里只写两行：<code>preloadVrmModel()</code> 与 <code>prefetchViewerChunk()</code>。预取的是 <code>VRoidViewer.vue</code> 这个组件文件而不是直接 import 它的依赖——动态 import 同一个模块会命中模块缓存，稍后 Footer 懒挂载组件时不会重复下载，甚至已经开始解析 three.js。文件头部注释同时说明：早期的 <code>loi.vrm</code> 与 <code>character.glb</code> 已不再随仓库分发，这里只加载当前自建的 <code>loli_web.glb</code>。</p>

<h3>6. 懒挂载：IntersectionObserver 决定 WebGL 何时初始化</h3>
<pre><code class="language-ts">// src/components/Footer.vue（节选）
const VRoidViewer = defineAsyncComponent(() =&gt; import('./VRoidViewer.vue'))
const viewerZone = ref(null)
const showViewer = ref(false)
let viewerObserver = null

onMounted(() =&gt; {
  viewerObserver = new IntersectionObserver((entries) =&gt; {
    entries.forEach((entry) =&gt; {
      if (entry.isIntersecting) {
        showViewer.value = true
        viewerObserver?.disconnect()
      }
    })
  }, { rootMargin: '400px 0px' })
  viewerObserver.observe(viewerZone.value)
})

onBeforeUnmount(() =&gt; {
  viewerObserver?.disconnect()
  viewerObserver = null
  marquee.running = false
  if (marquee.raf) cancelAnimationFrame(marquee.raf)
})</code></pre>
<p><code>400px</code> 的提前量让场景在页脚进入视口前就开始初始化：模型二进制和组件 chunk 都已在缓存里，剩下的是 <code>GLTFLoader.parse</code> 与上传贴图。触发一次后立即 <code>disconnect()</code>，之后不再回调。同一生命周期里，跑马灯的 <code>running</code> 标志、rAF、<code>mouseenter</code>/<code>mouseleave</code> 与 <code>resize</code> 监听也都在 <code>onBeforeUnmount</code> 里一并撤销；组件内部另有自己的 IntersectionObserver，把「是否真正渲染」与「是否挂载」分开。</p>

<h3>7. 循环与清理：可见性暂停 + 卸载时一次性收干净</h3>
<pre><code class="language-ts">// src/components/Contact.vue（节选）
const tick = (now: number) =&gt; {
  rafId = requestAnimationFrame(tick)
  const dt = (now - lastT) / 1000
  lastT = now
  if (!inView) return            // 离开视口：不做任何绘制
  for (const l of allLiquids()) {
    l.step(dt)
    l.draw()
  }
  if (shock?.active) {
    shock.step(dt)
    shock.draw()
    if (updateWarp()) warping.value = true   // 滤镜只在震荡进行时挂上
  } else if (warping.value) {
    warping.value = false
  }
  stepPush(dt)
}

onBeforeUnmount(() =&gt; {
  window.removeEventListener('resize', onResize)
  reducedMotion?.removeEventListener('change', applyReducedMotion)
  if (rafId) cancelAnimationFrame(rafId)
  sizeObserver?.disconnect()
  viewObserver?.disconnect()
  themeObserver?.disconnect()
})</code></pre>
<p>三个 Observer 各司其职：<code>sizeObserver</code> 在卡片或胶囊尺寸变化时重建液面尺寸，<code>viewObserver</code> 维护 <code>inView</code>，<code>themeObserver</code> 监听 <code>&lt;html&gt;</code> 的 <code>class</code> 变化以刷新液体配色。这些观察器与两个全局监听（<code>resize</code>、<code>reducedMotion</code> 的 <code>change</code>）都在 <code>onBeforeUnmount</code> 中一并释放。Skills 的清理思路相同但粒度更细：<code>createTermRain</code> 返回一个 <code>stop()</code>，内部负责 <code>cancelAnimationFrame</code>、断开 ResizeObserver、清屏；组件卸载时再额外 <code>clearTimers()</code>、移除 <code>keydown</code>、断开舞台的 IntersectionObserver。</p>

<h3>8. GSAP：用 matchMedia 上下文回收 pin 与 tween</h3>
<pre><code class="language-ts">// src/components/Projects.vue（节选）
mm = gsap.matchMedia()
mm.add('(min-width: 769px)', () =&gt; {
  const track = horizontalTrackRef.value
  const section = horizontalSectionRef.value
  if (!track || !section) return
  const distance = () =&gt; Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
  gsap.to(track, {
    x: () =&gt; -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () =&gt; \`+=\${distance()}\`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  })
})

onBeforeUnmount(() =&gt; {
  // 只回收本组件的上下文；mm.revert 同时撤销 pin、触发器与行内样式
  mm?.revert()
  mm = null
  gsap.killTweensOf([scrollingTextLeftRef.value, scrollingTextRightRef.value])
})</code></pre>
<p>两个细节值得强调：<code>start</code> / <code>end</code> / <code>x</code> 都用函数形式，配合 <code>invalidateOnRefresh: true</code>，在跨断点 resize 后重新测量；如果捕获挂载时的常量，桌面切到移动端会残留上千像素的固定区。移动端（宽度 ≤ 768 px）根本不创建这个上下文，不产生无意义的 pin 包裹与假滚动，同时两个 20 秒无限循环的文字 tween 在离开首页时被 <code>killTweensOf</code> 精准停掉，不在后台空转。</p>`;export{e as default};
