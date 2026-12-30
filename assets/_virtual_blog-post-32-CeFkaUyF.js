const e=`<p>打开开发者工具看这个站点的 Network 面板，会发现同一份代码在不同设备上下载的东西完全不一样：桌面端会多出一个六百多 KB 的开场转场脚本，移动端连它带 three.js 一起省掉；页脚的 3D 角色要等浏览器空闲才下载，联系表单底部的液态玻璃按钮更是首屏渲染完才预取。这些不是某段手写的加载逻辑在指挥打包器，而是 import 的写法本身决定的。下面把 <code>package.json</code> 里那几个第三方库逐一放回源码，看它们各自是怎么进入页面的。</p>

<h2>实现效果</h2>

<h3>首屏与后台：谁在什么时候下载</h3>
<p>用户打开首页时的实际顺序是：<code>index.html</code> 的加载遮罩先出现，入口 JS 执行 <code>main.ts</code>，里面顺手发起一次低优先级的模型下载（<code>loli_web.glb</code>，构建产物中为 14,372,420 字节）和一次空闲预取；随后 <code>App.vue</code> 挂载。桌面端（WebGPU 可用、非移动端、未开启减少动态效果）在加载完成时会主动预热 <code>clusterIntro</code> 这个 chunk（产物 <code>clusterIntro-iND51qUw.js</code>，624,224 字节），用户看到的 3D 碎片球就来自它；移动端或不支持 WebGPU 的设备根本不请求这份大文件，遮罩停留 650ms 后直接露出首页。</p>
<p>往下滚，页脚区域的 <code>VRoidViewer</code> 组件在进入视口前 400px 才挂载，但它对应的 chunk（<code>VRoidViewer-DGmvY-h9.js</code>，409,340 字节）以及它依赖的共享 <code>three.core-DfasspJs.js</code>（245,767 字节）早已在浏览器空闲时被预取，挂载时只剩解析和首帧渲染。首页里的 GSAP 动画（About 抽牌、Projects 横向滚动）则没有单独的 chunk——它们随入口 <code>index-RCx7sUbx.js</code>（312,880 字节）一起在首屏加载，因为这两个组件是 <code>App.vue</code> 静态导入的。</p>

<h3>图标、动画与按钮：小库的三种待遇</h3>
<ul>
<li>图标库 lucide-vue-next 在整个站点只被三个文件用到：<code>BlogPost.vue</code> 的 <code>Clock3</code>，<code>Footer.vue</code> 的 <code>Mail</code>、<code>Phone</code>、<code>MapPin</code>，以及 <code>VRoidViewer.vue</code> 动作转盘上的 <code>ArrowDown</code>、<code>Smile</code>、<code>RotateCw</code>、<code>Footprints</code>、<code>Heart</code>、<code>PawPrint</code>。尽管这个包导出上千个图标，最终的 <code>lucide-DwW-B9o2.js</code> 只有 6,718 字节。</li>
<li>AOS 负责博客列表、文章页与 404 页的入场动画（模板里的 <code>data-aos</code> 属性），<code>AOS.init</code> 的参数是 duration 600、offset 50、once true、mirror false、easing 'ease-out'、delay 0、throttleDelay 99，被单独归进 <code>aos-B5LL9sPA.js</code>（14,509 字节）。</li>
<li>联系表单的发送按钮来自 <code>@techglint/liquid-glass-vue</code>，整个库（源码注释记的是 190 kB、gzip 70 kB）只服务这一个按钮，所以组件与它的样式表被拆进 <code>index-DO1pxBzh.js</code>（331,275 字节）与 <code>style-JARD439b.css</code>（42,629 字节），首屏完全不碰，等页面 load 后的空闲回调再把它们取回来。</li>
</ul>

<h3>一个不再使用的依赖</h3>
<p>依赖清单里还有 <code>@pixiv/three-vrm</code>（^3.5.1）。在 <code>src/</code> 下搜索不到任何对它的 import：页脚角色已经从 VRM 换成了自建 GLB 模型（<code>src/assets/3D/loli_web.glb</code>，27 根骨骼蒙皮），<code>vrmPreload.ts</code> 的注释也写明早期模型 <code>loi.vrm</code> 与 <code>character.glb</code> 不再随仓库分发、不会加载。<code>src/assets/3D/</code> 目录里虽然还留着 <code>character.glb</code>，但它没被任何代码引用，构建产物里也没有它。换言之 <code>@pixiv/three-vrm</code> 只存在于 package.json 与 lock 文件，Rollup 的模块图从不触及它，产物里自然没有它的代码，也不影响首屏。</p>

<table>
<thead><tr><th>第三方库</th><th>源码里的真实导入位置</th><th>进入页面的方式</th><th>构建产物</th></tr></thead>
<tbody>
<tr><td><code>three</code> ^0.183.2</td><td><code>VRoidViewer.vue</code> 的 <code>three</code> 与 <code>GLTFLoader</code>；<code>clusterIntro.ts</code> 的 <code>three/webgpu</code>、<code>three/tsl</code> 与两个 addons</td><td>动态 import / 异步组件</td><td><code>clusterIntro-iND51qUw.js</code> 624,224 字节、<code>VRoidViewer-DGmvY-h9.js</code> 409,340 字节、<code>three.core-DfasspJs.js</code> 245,767 字节</td></tr>
<tr><td><code>gsap</code> ^3.14.2</td><td><code>About.vue</code>（MotionPathPlugin）、<code>Projects.vue</code>（ScrollTrigger）、<code>clusterIntro.ts</code>（具名 <code>gsap</code>）</td><td>静态 import 进入口；也是转场 chunk 的依赖</td><td>并入 <code>index-RCx7sUbx.js</code></td></tr>
<tr><td><code>lucide-vue-next</code> ^0.574.0</td><td><code>BlogPost.vue</code>、<code>Footer.vue</code>、<code>VRoidViewer.vue</code> 的具名导入</td><td>静态具名 import + manualChunks</td><td><code>lucide-DwW-B9o2.js</code> 6,718 字节</td></tr>
<tr><td><code>aos</code> ^2.3.4（<code>@types/aos</code> 在 devDependencies）</td><td><code>App.vue</code> 的 <code>AOS.init / refresh</code>、<code>main.ts</code> 的 <code>aos/dist/aos.css</code></td><td>静态 import + manualChunks</td><td><code>aos-B5LL9sPA.js</code> 14,509 字节</td></tr>
<tr><td><code>@techglint/liquid-glass-vue</code> ^0.1.0</td><td><code>Contact.vue</code> 的 <code>defineAsyncComponent</code></td><td>动态 import 组件与样式</td><td><code>index-DO1pxBzh.js</code> 331,275 字节 + <code>style-JARD439b.css</code> 42,629 字节</td></tr>
<tr><td><code>vue</code> ^3.5.22、<code>vue-router</code> ^5.0.2</td><td>全站</td><td>静态 import + manualChunks vendor</td><td><code>vendor-1DyqL0BI.js</code> 77,478 字节</td></tr>
<tr><td><code>@pixiv/three-vrm</code> ^3.5.1</td><td>无</td><td>不进入构建</td><td>无</td></tr>
</tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<h3>构建期：打包配置与类型声明</h3>
<ul>
<li><strong>打包配置只有三行 manualChunks</strong>：<code>vite.config.ts</code> 把 <code>vue</code>、<code>lucide-vue-next</code>、<code>aos</code> 各分成 vendor、lucide、aos 三个 chunk，其余交给 Rollup 按动态 import 自动切分。</li>
<li><strong>重库一律动态加载</strong>：three（两套入口：WebGL 的 <code>'three'</code> 与 WebGPU 的 <code>'three/webgpu'</code>）只出现在被动态 import 的模块里；<code>clusterGate.ts</code> 故意零三方依赖，让入口能安全地静态 import 判断函数而不把 three 拖进首屏。</li>
<li><strong>资产与类型各补一处声明</strong>：<code>assetsInclude: ['**/*.vroid', '**/*.vrm']</code> 让 Vite 把模型扩展名当静态资产；因为没装 <code>@types/three</code>，<code>env.d.ts</code> 为 <code>three/webgpu</code>、<code>three/tsl</code> 和两个 addons 子路径写了 <code>declare module</code>。</li>
<li><strong>插件必须显式注册</strong>：GSAP 核心包不引用任何插件，<code>MotionPathPlugin</code> 与 <code>ScrollTrigger</code> 都是从子路径单独 import 后再 <code>gsap.registerPlugin(...)</code>；不用插件的页面不会把插件带进来。</li>
</ul>

<h3>运行期：预取、样式与降级</h3>
<ul>
<li><strong>预取与挂载分离</strong>：模型用 <code>fetch(..., { priority: 'low' })</code> 预先拿到 ArrayBuffer 并缓存；VRoidViewer 的 chunk 用 <code>requestIdleCallback</code>（超时 3000ms）预取，组件本身由 <code>IntersectionObserver</code> 在接近视口时才挂载。</li>
<li><strong>样式分首屏与按需</strong>：<code>aos/dist/aos.css</code> 在 <code>main.ts</code> 顶部静态导入，随入口 CSS 下发；液态玻璃的 <code>style.css</code> 用 <code>import()</code> 加载，产物是独立的异步 CSS。</li>
<li><strong>失败要有降级出口</strong>：三处预热 <code>clusterIntro</code> 都写成 <code>void import('./utils/clusterIntro').catch(() =&gt; {})</code>，失败不抛到控制台之外，由 <code>shouldSkipCluster()</code> 与转场内部的超时兜底。</li>
</ul>

<h2>原理拆解</h2>

<h3>裸模块说明符与 Vite 的依赖处理</h3>
<p>源码里的 <code>import { Clock3 } from 'lucide-vue-next'</code>、<code>import AOS from 'aos'</code> 用的都是「裸模块说明符」，浏览器无法直接解析。开发模式下由 Vite 解析 node_modules 的入口并做依赖预构建：把散落在包里的多个小模块合并成一个 ESM 文件、把 CommonJS 包转成 ESM，避免成百上千个请求；生产构建时由 Rollup 完成解析与打包（Vite 提供解析插件，把裸模块定位到 node_modules 里的具体文件），从入口开始静态分析整张模块图，最后输出带内容哈希的 ESM 文件。开发服务器怎么处理不影响结论：决定「代码进不进包」的是 import 的写法和 Rollup 的静态分析。</p>

<h3>静态 import 与 tree-shaking</h3>
<p>ESM 的 import/export 是静态语法，构建期就能知道每个模块导出了哪些名字、哪里引用了哪个导出。lucide-vue-next 的入口重新导出了上千个图标组件，每个图标是一个独立模块；<code>import { Clock3 } from 'lucide-vue-next'</code> 只对 Clock3 建立引用，Rollup 从入口出发标记可达语句时，只有 Clock3 及其内部依赖被纳入，其余图标的声明没有任何可达引用，就被删掉。这就是三处文件共 10 个图标最终只占 6,718 字节的原因。这个机制有两个前提：模块是 ESM 且能被判断为无副作用（包里的 <code>sideEffects</code> 标记决定「没有被引用的模块能否直接丢弃」），以及导入方式利于分析。</p>
<p>不同写法效果差别很大。具名导入的信息最直接；<code>import * as THREE from 'three'</code> 虽然也能让 Rollup 分析成员访问，但 three 的类之间互相引用紧密，真正能删的不多，所以 three 相关 chunk 仍是几百 KB 级。而 <code>import AOS from 'aos'</code> 是默认导入，AOS 的整套初始化逻辑都要保留——它本来就是一个完整运行时库，不是可拆分的数据。GSAP 是第三种情况：核心包不包含任何插件代码，插件是从子路径单独 import 的独立模块。<code>About.vue</code> 引 <code>MotionPathPlugin</code>，<code>Projects.vue</code> 引 <code>ScrollTrigger</code>，通过 <code>gsap.registerPlugin</code> 把自己注册进核心，核心才知道它们存在。这也是 GSAP 插件必须显式注册的原因：只 import 不注册，插件会被打包但不会被调用；根本不 import，它就不会进包。</p>

<h3>动态 import() 与自动分包</h3>
<p><code>() =&gt; import('../views/Blog.vue')</code>、<code>await import('../utils/clusterIntro')</code>、<code>import('@techglint/liquid-glass-vue')</code> 都是动态导入。对 Rollup 来说它们是「动态入口」：被导入的模块从这里开始成为一张新的子图，独占部分拆成新 chunk；多个动态 chunk 共享的依赖被提升为公共 chunk 只保留一份。产物里 <code>VRoidViewer</code> 与 <code>clusterIntro</code> 都要用 three 的核心部分，Rollup 就把它抽成 <code>three.core-DfasspJs.js</code>，两个入口各自 import 它而不重复打包。</p>
<p>运行时动态 import 返回 Promise，浏览器在函数被调用时才发出请求。Vite 会为每个动态 import 生成一段预加载逻辑：把所有可能用到的依赖 URL 收进 <code>__vite__mapDeps</code> 数组，调用时先插入 <code>modulepreload</code> 链接再 import，动态 chunk 及其依赖就能并行下载，不会形成「拿到 chunk 才知道依赖、再去请求依赖」的瀑布。CSS 同理，动态模块里的样式被拆成独立 CSS 文件（<code>VRoidViewer-BVCKte1t.css</code>、<code>Blog-D1-bYk-C.css</code>、<code>Home-CZpUf_nm.css</code>、<code>style-JARD439b.css</code>），随对应 chunk 加载。</p>

<h3>manualChunks 与内容哈希长期缓存</h3>
<p><code>manualChunks</code> 是 Rollup 输出阶段的选项，接收「chunk 名 → 模块数组」，把指定模块强制归入某个 chunk，其余仍按静态/动态关系自动划分：<code>vue</code> 进 vendor，<code>lucide-vue-next</code> 进 lucide，<code>aos</code> 进 aos。效果是这三个库不落入入口 chunk。入口 <code>index-RCx7sUbx.js</code> 装的是业务代码（<code>App.vue</code>、首页各组件、GSAP 等），改一行业务，入口内容和文件名里的哈希都会变、需要重新下载；而 vendor、lucide、aos 的内容没变，哈希不变，浏览器缓存直接命中。文件名里的短哈希（如 <code>aos-B5LL9sPA.js</code> 里的 <code>B5LL9sPA</code>）由 Rollup 根据 chunk 最终内容算出。它和路由用的 hash history 是两回事：前者是构建产物的文件名指纹，后者是浏览器地址里的 <code>#</code>。</p>
<p>需要说明边界：手动分组并非越细越好，粒度过细会让共享依赖无法被提升、产生重复代码。这里的三个库都出现在首屏依赖链上，分成独立 chunk 只是为了让它们的哈希不随业务改动，而不是为了延迟加载——想延迟加载，靠的是动态 import，而不是 manualChunks。</p>

<h3>预取：把「下载」与「使用」拆开</h3>
<p><code>src/utils/vrmPreload.ts</code> 做了两件互不依赖的事。第一件是下载模型二进制：<code>fetch(VRM_URL, { priority: 'low' })</code> 拿到 ArrayBuffer 后缓存在模块级的 <code>bufferPromise</code> 里，多处调用共享同一次下载；<code>fetch</code> 不参与 <code>window</code> 的 <code>load</code> 事件计算，不会拖长加载动画，失败时清空缓存以便后续重试。第二件是取回组件代码：<code>prefetchViewerChunk()</code> 在 <code>requestIdleCallback(cb, { timeout: 3000 })</code>（不支持时退回 <code>setTimeout(cb, 1500)</code>）里执行 <code>import('../components/VRoidViewer.vue')</code>，让浏览器在空闲带宽上把 <code>VRoidViewer</code> 以及它依赖的 three 核心取回来。</p>
<p>触发使用的时机在 <code>Footer.vue</code>：<code>VRoidViewer</code> 用 <code>defineAsyncComponent(() =&gt; import('./VRoidViewer.vue'))</code> 声明，组件本体只在 <code>IntersectionObserver</code>（<code>rootMargin: '400px 0px'</code>）报告页脚区域接近视口时才挂载，此时二进制和 chunk 通常已经到手，挂载只需初始化场景。<code>App.vue</code> 对 <code>clusterIntro</code> 是同一思路：加载完成时 <code>void import('./utils/clusterIntro').catch(() =&gt; {})</code> 预热，<code>ClusterIntro.vue</code> 的 <code>onMounted</code> 里再 <code>await import('../utils/clusterIntro')</code> 正式取模块。失败被 <code>.catch</code> 吞掉，降级由 <code>shouldSkipCluster()</code> 与 <code>clusterIntro.ts</code> 里的 <code>withTimeout</code> 兜底。</p>

<h3>为什么 clusterGate 是零依赖文件</h3>
<p><code>main.ts</code> 在创建应用之前就要判断「要不要等 3D 开场」，<code>App.vue</code> 在生命周期里也要判断「是否跳过转场」，两处都 <code>import { shouldSkipCluster } from './utils/clusterGate'</code>。如果这个判断函数写在含 three 的模块里，入口的静态 import 就会把整份 WebGPU 构建拖进首屏。把它单独拆成一个只检查 <code>navigator.gpu</code>、<code>(pointer: coarse)</code>、<code>window.innerWidth</code> 与 <code>(prefers-reduced-motion: reduce)</code> 的文件，入口拿到的是十行纯 JS；真正的 three 代码只在 <code>clusterIntro.ts</code> 里，由动态 import 按需加载。这是一条很实际的架构约束：<strong>任何会被入口静态引用的模块，都要保证它的静态依赖足够轻</strong>。</p>

<h3>样式进入构建的两条路径与加载顺序</h3>
<p>样式在 Vite 里有两种截然不同的进入方式。<code>main.ts</code> 顶部的 <code>import 'aos/dist/aos.css'</code> 是静态导入，合并进入口 CSS（产物 <code>index-D-aPl2Ib.css</code>，106,907 字节），随页面一起下发；<code>Contact.vue</code> 里的 <code>import('@techglint/liquid-glass-vue/style.css')</code> 是动态导入，产物是独立的 <code>style-JARD439b.css</code>，只有按钮 chunk 被加载时才注入。<code>main.ts</code> 还专门先导入 <code>@/styles/layers.css</code> 再导入 <code>@/styles/globals.css</code>，因为 layers.css 要先声明 <code>@layer</code> 的顺序，避免项目自己的重置样式压过组件库的 <code>@layer utilities</code>——即使组件库样式是后加载的异步 CSS，层级顺序在首个样式表里就定下来了。</p>

<h3>用构建产物核对一遍</h3>
<p>把上面的说法放到 <code>dist/assets</code> 里核对：<code>clusterIntro-iND51qUw.js</code> 内能搜到 34 处 <code>WebGPURenderer</code>，说明 three/webgpu 确实整体落在这个动态 chunk；入口 <code>index-RCx7sUbx.js</code> 能搜到 <code>MotionPathPlugin</code> 与 <code>ScrollTrigger</code>，印证 GSAP 随首屏组件进入入口包；<code>aos-B5LL9sPA.js</code>、<code>lucide-DwW-B9o2.js</code>、<code>vendor-1DyqL0BI.js</code> 三个手动分组各自独立；<code>index-DO1pxBzh.js</code> 里带着 <code>GlassActionButton</code>，对应 Contact.vue 的异步组件。至于页脚模型 <code>loli_web-BiLnyolo.glb</code>（14,372,420 字节），它是资产文件不参与 JS 打包，只在运行时由 <code>fetch</code> 取回。</p>

<h2>代码讲解</h2>

<h3>构建配置与 three 子路径</h3>
<p>先看打包配置。真正影响第三方库归属的只有两行：<code>assetsInclude</code> 让 <code>.vrm</code>/<code>.vroid</code> 按静态资产处理，<code>manualChunks</code> 把 vue、lucide-vue-next、aos 各归一组。其余像 <code>Blog.vue</code>、<code>clusterIntro.ts</code> 的拆分不需要任何配置，Rollup 看到动态 import 就会自动做。</p>

<pre><code class="language-ts">export default defineConfig({
  base: '/',
  plugins: [vue(), vueDevTools()],
  // 让 .vrm / .vroid 模型被当成静态资产处理
  assetsInclude: ['**/*.vroid', '**/*.vrm'],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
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

<p>最重的依赖集中在 <code>src/utils/clusterIntro.ts</code> 顶部。它用的是 three 的 WebGPU 入口 <code>three/webgpu</code>，节点材质从 <code>three/tsl</code> 具名导入，后处理的两个算子从 <code>three/addons</code> 子路径导入，动画复用 <code>gsap</code> 的具名导出。这个文件没有被任何入口静态引用：<code>App.vue</code> 里三处都是 <code>void import('./utils/clusterIntro').catch(() =&gt; {})</code>，<code>ClusterIntro.vue</code> 里是 <code>await import('../utils/clusterIntro')</code>，所以这些 import 全部落在 <code>clusterIntro</code> chunk 里。</p>

<pre><code class="language-ts">import * as THREE from 'three/webgpu'
import {
  pass,
  Fn,
  attribute,
  positionLocal,
  float,
  mx_noise_float,
  vec3,
  normalWorld,
  positionWorld,
  mix,
  dot,
  modelWorldMatrix,
  uniform,
  cameraPosition,
  distance,
} from 'three/tsl'
import { sobel } from 'three/addons/tsl/display/SobelOperatorNode.js'
import { bayerDither } from 'three/addons/tsl/math/Bayer.js'
import { gsap } from 'gsap'</code></pre>

<p>项目没有安装 <code>@types/three</code>，而 <code>three/webgpu</code>、<code>three/tsl</code> 这些子路径更不在 three 自带类型的覆盖里，于是 <code>env.d.ts</code> 用 <code>declare module</code> 把它们统一声明为 <code>any</code>。这不影响打包，只影响 <code>vue-tsc</code> 的检查：声明存在时 TS 不再报「找不到模块」，代价是这些符号失去了类型保护。下面摘录了其中的入口声明与两个 addons（<code>three/tsl</code> 实际声明了 16 个节点名，这里列前 6 个）。</p>

<pre><code class="language-ts">// three 无内置类型（@types/three 未安装），子路径模块按 any 处理
declare module 'three/webgpu' {
  const three: any
  export = three
}
declare module 'three/tsl' {
  export const pass: any
  export const Fn: any
  export const attribute: any
  export const positionLocal: any
  export const mx_noise_float: any
  export const vec3: any
}
declare module 'three/addons/tsl/display/SobelOperatorNode.js' {
  export const sobel: any
}
declare module 'three/addons/tsl/math/Bayer.js' {
  export const bayerDither: any
}</code></pre>

<h3>GSAP：注册、时间线与 matchMedia</h3>
<p>GSAP 在 About 抽牌里的用法是「默认导入核心 + 子路径导入插件 + 注册」。需要如实说明的是：<code>MotionPathPlugin</code> 的 import 与注册仍留在 <code>About.vue</code> 里，但当前抽牌时间线用的是 <code>x</code>、<code>y</code>、<code>rotation</code>、<code>rotationY</code>、<code>scaleX/scaleY</code> 这些属性补间，并没有调用 <code>motionPath</code>——这是早期版本的遗留，插件会被打进入口包，但自身体量不大。真正的动画主体是 <code>gsap.set</code> 把克隆牌摆到与原牌一致的位置和姿态，再用 <code>gsap.timeline</code> 串起收窄、升空、下降展开翻面，<code>onUpdate</code> 里按时钟越过过顶时刻切 <code>zIndex</code>，<code>onReverseComplete</code> 负责收尾，点任意处调 <code>flightTl.reverse()</code> 从当前进度原路倒放。</p>

<pre><code class="language-js">import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useScrollLock } from '../composables/useScrollLock'

gsap.registerPlugin(MotionPathPlugin)

// 克隆牌起点与原牌的包围盒中心、旋转角完全一致
gsap.set(flightClone, {
  x: startX,
  y: startY,
  rotation: startAngle,
  rotationY: 0,
  scaleX: 1,
  scaleY: 1,
  transformPerspective: 1200,
  transformOrigin: '50% 50%'
})

flightTl = gsap.timeline({
  defaults: { ease: 'power1.inOut' },
  onUpdate: updateLayer,
  onReverseComplete: restoreCard
})
// 点击任意处：时间线从当前进度原路倒放
flightTl.reverse()</code></pre>

<p>Projects 的横向滚动则展示了 <code>ScrollTrigger</code> 与 <code>gsap.matchMedia()</code> 的配合。插件先注册，随后 <code>mm.add('(min-width: 769px)', callback)</code> 只在桌面断点下创建 tween；回调里返回的任何 tween 与 ScrollTrigger 都归属于这次 matchMedia 的上下文，断点不再匹配时 GSAP 自动回滚它们，再次匹配时重新执行回调。距离用函数 <code>() =&gt; -distance()</code> 而不是挂载时算好的常量，配合 <code>invalidateOnRefresh: true</code>，窗口尺寸变化后重新测量、<code>pin</code> 的滚动距离不会停在旧值。组件卸载时只回收自己的上下文：<code>mm?.revert()</code> 撤销 pin、触发器和行内样式，<code>gsap.killTweensOf</code> 停掉两条跑马灯的无限 tween。</p>

<pre><code class="language-js">import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// 横向滚动仅 ≥769px 创建；断点切换时上下文自动创建 / 撤销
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
})</code></pre>

<h3>预取与首屏之外的加载</h3>
<p>首屏之外的下载由 <code>src/utils/vrmPreload.ts</code> 安排。注意两个函数的分工：<code>preloadVrmModel</code> 只下载二进制、用 <code>priority: 'low'</code> 让浏览器把关键带宽留给 CSS/JS/首屏图，失败时把 <code>bufferPromise</code> 置空以允许重试；<code>prefetchViewerChunk</code> 用 <code>requestIdleCallback</code> 预取组件 chunk，这一步才会把 <code>VRoidViewer</code> 和 three 核心拉下来。<code>main.ts</code> 在应用挂载前就同时调用了两者，等于把「下载」提前到空闲时段，把「使用」留给页脚真正出现在视口附近的那一刻。</p>

<pre><code class="language-ts">// Vite 会将此 URL 重写为带 hash 的构建产物路径
export const VRM_URL = new URL('/src/assets/3D/loli_web.glb', import.meta.url).href

let bufferPromise: Promise&lt;ArrayBuffer&gt; | null = null

export function preloadVrmModel(): Promise&lt;ArrayBuffer&gt; {
  if (!bufferPromise) {
    bufferPromise = fetch(VRM_URL, { priority: 'low' } as RequestInit).then((res) =&gt; {
      if (!res.ok) throw new Error(\`模型下载失败：HTTP \${res.status}\`)
      return res.arrayBuffer()
    })
    bufferPromise.catch(() =&gt; {
      bufferPromise = null
    })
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
  schedule(() =&gt; {
    import('../components/VRoidViewer.vue').catch(() =&gt; {})
  })
}</code></pre>

<p>图标与 AOS 都在入口侧：三处组件分别写着 <code>import { Clock3 } from 'lucide-vue-next'</code>、<code>import { Mail, Phone, MapPin } from 'lucide-vue-next'</code>、<code>import { ArrowDown, Smile, RotateCw, Footprints, Heart, PawPrint } from 'lucide-vue-next'</code>，这些具名导入加上 <code>manualChunks</code> 的 lucide 分组，共同决定了那个 6,718 字节的图标 chunk。AOS 方面，<code>main.ts</code> 只导入样式 <code>import 'aos/dist/aos.css'</code>，逻辑在 <code>App.vue</code>：<code>initAOS</code> 用 <code>aosInited</code> 保证只执行一次（intro 正常结束与降级兜底两条路径都会走到它），并被安排在 <code>onIntroFading</code>（马赛克开始淡出）时才调用，让入场动画随遮罩揭起播放，而不是在遮罩后面提前跑完。</p>

<pre><code class="language-ts">import AOS from 'aos'
// AOS 只初始化一次（intro 正常/降级两条路径都会走到）
let aosInited = false

function initAOS() {
  if (aosInited) return
  aosInited = true
  AOS.init({
    duration: 600,
    offset: 50,
    once: true,
    mirror: false,
    easing: 'ease-out',
    delay: 0,
    throttleDelay: 99
  })
}

// 监听路由变化，刷新 AOS；intro 期间跳到博客则卸载转场
watch(route, () =&gt; {
  if (isBlogPath.value) showIntro.value = false
  setTimeout(() =&gt; {
    AOS.refresh()
  }, 300)
})</code></pre>

<p>最后是液态玻璃按钮，它是全站唯一一个把「组件 + 样式表」一起动态导入的地方。<code>defineAsyncComponent</code> 接收一个返回 Promise 的工厂，<code>Promise.all</code> 里的两个 <code>import()</code> 并行发起：一个是组件库本体，一个是它的 <code>style.css</code>，两者都被 Rollup 拆成独立产物；等到 <code>btnReady</code> 被置为 true、模板里的 <code>v-if</code> 放行时，组件和样式已经在浏览器缓存里，挂载不会再触发网络等待。<code>btnReady</code> 的置位刻意放在页面 <code>load</code> 之后的 <code>requestIdleCallback</code> 里，不抢首屏资源。</p>

<pre><code class="language-ts">// 液态玻璃按钮库有 190 kB（gzip 70 kB）且只服务页面最底部的一个按钮，
// 所以按需加载：组件与它的样式表一起拆成独立 chunk，不进首屏关键路径。
const GlassActionButton = defineAsyncComponent(async () =&gt; {
  const [mod] = await Promise.all([
    import('@techglint/liquid-glass-vue'),
    import('@techglint/liquid-glass-vue/style.css'),
  ])
  return mod.GlassActionButton
})

// 液态玻璃按钮的 chunk：滚到联系区附近才加载（不看的访客完全不用下载）
const btnReady = ref(false)

// onMounted 内：首屏渲染完就预取按钮 chunk
const startPreload = () =&gt; {
  const run = () =&gt; { btnReady.value = true }
  if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 2500 })
  else window.setTimeout(run, 1200)
}
if (document.readyState === 'complete') startPreload()
else window.addEventListener('load', startPreload, { once: true })</code></pre>

<blockquote>把这一篇压缩成三句话：静态 import 决定「哪些代码必须跟入口一起走」，具名导入让 Rollup 能删掉没用到的导出；动态 <code>import()</code> 决定「哪些代码可以晚一点、单独走」，Rollup 自动为它分包、抽出共享 chunk；<code>manualChunks</code> 决定「哪些库单独成文件、哈希不随业务波动」，用来换长期缓存。三种手段各管一件事，剩下的预取（<code>fetch</code> 低优先级、<code>requestIdleCallback</code> 预热 chunk）只是把下载时机从「用到时」提前到「空闲时」。</blockquote>`;export{e as default};
