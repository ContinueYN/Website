const e=`<p>加载遮罩还在慢条斯理地显示诗句时，一层纯黑的覆盖层后面已经有一颗由 80 块玻璃碎面组成的小球在缓慢自旋。它不是视频，也不是贴图序列，而是一段只在桌面端 WebGPU 环境里才会被动态加载的 three/webgpu 场景：悬停时指针附近的碎面会长大变蓝变粉，点击后碎面先严丝合缝拼成一颗完整球，再整体铺开成盖满视口的彩色马赛克，最后整层淡出，露出下面早已挂载好的首页。这篇文章把整套开场转场的渲染管线、数学细节和踩过的坑完整拆开。</p>

<h2>实现效果</h2>

<h3>开场：一颗静止的玻璃碎片球</h3>
<p>桌面端进入站点，加载遮罩淡出后露出的是一颗悬浮在屏幕中央的玻璃球。它由 <code>IcosahedronGeometry(1, 1)</code> 细分二十面体的 80 个三角面拆解而来，每个面都沿着「面心指向球心外侧」的方向拉伸成一个小三棱柱，因此看起来像 80 块散开的玻璃碎片。碎片的缩放由面心位置决定，取值落在 <code>[0.15, 0.75]</code> 之间，彼此之间留着缝隙——这颗球不是「拼好的」，而是「裂开又勉强维持球形」的。</p>
<p>整颗球只做一件事：以 <code>SPIN_SPEED = -0.4</code> 弧度/秒缓慢自旋。碎面的缩放是静态噪声，不随时间变化，等待点击时不会有「呼吸」动画，避免分散对交互的注意力。材质是黑白液态玻璃：正面偏亮、侧壁偏暗，掠射边缘叠菲涅尔亮边，一盏主光打出锐利高光与柔和反光，本体再叠一层随世界 Y 变化的纵向液面渐变。材质半透明且双面渲染，透过前面的碎片能看到后面的碎片，玻璃的层次感就来自这里。</p>

<h3>悬停：长大、贴连、染色</h3>
<p>指针移入球体范围后，指针附近的碎面会被逐渐「放大回原始大小」，局部几乎重新封合成球面；同时颜色从灰玻璃切换成以指针落点为原点的蓝粉渐变：沿世界 X 轴左侧是天蓝 <code>#87CEEB</code>，右侧是浅粉紫 <code>rgb(0.87, 0.64, 0.92)</code>，白色高光点保留，所以它仍然像一块被染色的玻璃而不是一张色纸。指针移出后一切平滑恢复原状。整个跟随过程没有任何逐事件的补间重启，快速晃动也不会抖。</p>

<h3>点击：拼球 → 平铺 → 揭幕</h3>
<p>在球内任意位置按下指针，会依次发生四段动画：</p>
<ol>
  <li><strong>拼合</strong>（<code>ASSEMBLE_DURATION = 0.55s</code>）：<code>assembleGain</code> 从 0 到 1，噪声缩放精确收敛到 1，80 个碎面回到细分二十面体的原始顶点位置，严丝合缝拼成完整球；同时自旋角先卷绕回 <code>(-π, π]</code> 再平滑归零，球停下来时与世界坐标系对齐。</li>
  <li><strong>定格</strong>（<code>ASSEMBLE_HOLD = 0.2s</code>）：让「它真的拼成了一颗球」被看清。</li>
  <li><strong>平铺</strong>（<code>FLATTEN_DURATION = 1.1s</code>）：每个碎面的几何被塌缩成一个标准半正方形三角，实例矩阵从球心位置/朝向插值到铺满视口的网格矩阵，<code>radialGain</code> 从 1 到 0、<code>flattenMix</code> 从 0 到 1，几何与配色同步变成彩色马赛克。网格是 40 个菱形 × 2 个三角 = 80 块，格子数按视口宽高比在 40 的因子里挑选。</li>
  <li><strong>揭幕</strong>：马赛克盖满屏幕时触发 <code>reveal</code>，宿主把首页内容挂载出来；500ms 后整层开始以 <code>opacity 0.8s ease</code> 淡出并触发 <code>fading</code>，再过 850ms 触发 <code>done</code> 卸载组件。</li>
</ol>

<h3>回归模式与降级</h3>
<p>同一个模块还支持 <code>mode: 'return'</code>：首帧直接就是盖满屏幕的马赛克（也就是「碎开的页面」），800ms 后反向拼回、恰好封合成完整球，定格 0.35s 后裂开成自旋的碎片球等待再次点击。触发链路见本系列另一篇《全站故障与回归》。</p>
<p>3D 转场不是所有设备都播。门控逻辑全部集中在零依赖的 <code>src/utils/clusterGate.ts</code>，满足任一条件即跳过并直接显示首页：</p>
<table>
  <thead><tr><th>条件</th><th>判断</th><th>结果</th></tr></thead>
  <tbody>
    <tr><td>无 WebGPU</td><td><code>navigator.gpu</code> 不存在</td><td>跳过转场</td></tr>
    <tr><td>移动端</td><td><code>(pointer: coarse)</code> 或 <code>window.innerWidth &lt; 768</code></td><td>跳过转场</td></tr>
    <tr><td>减少动态效果</td><td><code>prefers-reduced-motion: reduce</code></td><td>跳过转场</td></tr>
    <tr><td>初始化挂起</td><td><code>renderer.init()</code> 超过 8000ms</td><td>抛出异常 → 组件 <code>catch</code> → <code>emit('done')</code></td></tr>
  </tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<table>
  <thead><tr><th>关注点</th><th>做法</th><th>原因 / 取舍</th></tr></thead>
  <tbody>
    <tr><td>渲染后端</td><td><code>THREE.WebGPURenderer</code> + TSL 节点材质（three <code>^0.183.2</code>）</td><td>着色逻辑用 TSL 写一次即可在 WebGPU 管线中编译；不引入真实折射，用颜色 + 透明度近似液态玻璃</td></tr>
    <tr><td>加载策略</td><td><code>clusterGate.ts</code> 静态引用；<code>clusterIntro.ts</code>（内含 three/webgpu 与 gsap）只在 <code>import('../utils/clusterIntro')</code> 时进入</td><td>大 chunk 不占首屏关键路径；<code>App.vue</code> 在加载完成时预热，<code>ClusterIntro.vue</code> 挂载时再真正加载</td></tr>
    <tr><td>合批</td><td><code>BatchedMesh</code> 一次性容纳 80 个实例几何</td><td>80 块碎片一次 draw call；实例矩阵可在 CPU 侧逐帧改写</td></tr>
    <tr><td>节点材质</td><td><code>MeshBasicNodeMaterial</code> 的 <code>positionNode</code> / <code>colorNode</code> / <code>opacityNode</code></td><td>位移、染色、透明度共用同一组 uniform（<code>hoverPointWS</code>、<code>effectStrength</code>、<code>radialGain</code>、<code>assembleGain</code>、<code>flattenMix</code>）</td></tr>
    <tr><td>后处理</td><td><code>RenderPipeline</code> + <code>pass(scene, camera)</code> + 深度 Sobel 描边 + Bayer 抖动</td><td>给半透明玻璃加轮廓线，同时消除暗部渐变的色带</td></tr>
    <tr><td>交互</td><td>解析球面求交 + 滞回 + 逐帧指数阻尼 + 球面 slerp</td><td>不再用 Raycaster 打会自旋的棱角体，也不在事件里重启补间</td></tr>
    <tr><td>自适应</td><td><code>setPixelRatio(Math.min(dpr, 2))</code>；<code>ResizeObserver</code> 更新相机/渲染尺寸并重建平铺网格</td><td>控制高分屏开销；视口变化后马赛克不会露出黑底</td></tr>
    <tr><td>契约</td><td><code>ready</code> / <code>reveal</code> / <code>fading</code> / <code>done</code> 四个事件</td><td>组件不关心首页何时挂载、AOS 何时初始化，全部交给 <code>App.vue</code></td></tr>
    <tr><td>回收</td><td><code>dispose()</code> 清理定时器、监听、ResizeObserver、补间、材质、几何、渲染器与 DOM</td><td>组件卸载或路由切换时不残留 RAF 与 GPU 资源</td></tr>
  </tbody>
</table>

<h3>层级与事件契约</h3>
<p>转场层 <code>.cluster-intro</code> 是 <code>position: fixed; inset: 0; z-index: 9998; background: #000</code>，比 <code>index.html</code> 的加载遮罩 <code>#loadback</code>（9999）低一层，所以桌面端可以先把转场层挂在遮罩后面渲染小球，等首帧就绪再淡出遮罩，无缝露出已经在旋转的球。<code>App.vue</code> 里还有一条规则 <code>#app &gt; *:not(.particle-canvas):not(.header):not(.cluster-intro) { position: relative; z-index: 1 }</code>，把转场层排除在内容层之上。</p>
<table>
  <thead><tr><th>事件</th><th>触发时机</th><th>宿主 <code>App.vue</code> 的响应</th></tr></thead>
  <tbody>
    <tr><td><code>ready</code></td><td><code>setAnimationLoop</code> 第一次真正执行完 <code>renderPipeline.render()</code></td><td>开场：<code>window.dispatchEvent(new Event('cluster-ready'))</code>，由 <code>index.html</code> 等诗句展示完再淡出遮罩</td></tr>
    <tr><td><code>reveal</code></td><td>平铺补间完成、<code>state = 'done'</code></td><td><code>revealContent()</code> 挂载首页内容并下一帧打开 <code>content-ready</code> 淡入</td></tr>
    <tr><td><code>fading</code></td><td><code>reveal</code> 后 500ms，开始整层淡出</td><td><code>initAOS()</code>（幂等），让入场动画随遮罩揭起播放</td></tr>
    <tr><td><code>done</code></td><td>淡出后 850ms（或跳过/失败路径立即触发）</td><td>卸载 <code>ClusterIntro</code>、复位 <code>introMode</code>、释放滚动锁、派发 <code>cluster-reset</code>，并兜底挂载内容与通知加载脚本</td></tr>
  </tbody>
</table>

<h2>原理拆解</h2>

<h3>1. 几何：从二十面体到 80 个三棱柱面，再塞进一个 BatchedMesh</h3>
<p><code>IcosahedronGeometry(1, 1)</code> 有 80 个三角面、240 个顶点，position 数组长度是 <code>240 * 3 = 720</code>，所以代码里 <code>numVertices = positionAttribute.array.length = 720</code>、<code>numFaces = numVertices / 9 = 80</code>。遍历时每次读 9 个 float 得到一个面的三个顶点，面心取三者平均，外扩方向是 <code>faceCentroid - innerMesh.position</code> 归一化。沿该方向把三个顶点各自推出 <code>faceExtrusion = 0.45</code>，得到顶面三点 x4/x5/x6，再组装出 8 个三角：底面、顶面、三个侧面和两组封口——共 24 个顶点。这 24 个顶点就是该实例几何的 <code>position</code>。</p>
<p>每个实例几何还会做一次 <code>instanceGeometry.translate(-faceCentroid)</code>，把几何挪回以面心为原点的本地空间；然后 <code>facesMesh.addGeometry</code> + <code>addInstance</code>，实例矩阵设成面心的平移 <code>makeTranslation(faceCentroid)</code>。这样每个碎面绕自己的面心缩放/旋转，球心位置由实例矩阵负责。<code>BatchedMesh(numFaces, numVertices * 6, numVertices * 6, ClusterMaterial)</code> 给出的顶点与索引预算都是 4320，而 80 个实例实际只用到 <code>80 * 24 = 1920</code> 个顶点，绰绰有余。</p>
<p>之后 <code>facesMesh</code> 被 <code>innerMesh.add(facesMesh)</code> 挂成内球的子节点，内球自旋时整批碎面跟着转；<code>facesMesh.geometry.computeVertexNormals()</code> 为整批几何计算法线，供着色节点使用。</p>

<h3>2. 批处理矩阵与 <code>a_centroid</code>：一个只影响顶点阶段的执行顺序陷阱</h3>
<p>着色节点里需要「这个碎面的面心」来做三件事：噪声缩放、悬停距离、以及平铺时的对齐。最自然的写法是 <code>positionLocal - attribute('position')</code>，但它在这颗球上恒等于 0。原因是 <code>NodeMaterial.setupPosition()</code> 中 <code>batch(object).toStack()</code> 先于 <code>positionNode</code> 执行，<code>positionNode</code> 内部读到的 <code>positionLocal</code> 还没有应用批处理矩阵，和 <code>attribute('position')</code> 完全相同，差值恒为 0。于是 <code>centroidWS = modelWorldMatrix × 0 = 0</code>，<code>distance(0, hoverPointWS)</code> 恒为 1（悬停点在单位球面上），<code>smoothstep(0.2, 0.8)</code> 饱和到 1，<code>hover = 0</code>——顶点阶段的悬停缩放永远是 0。</p>
<p>之所以「只有染色、没有变大」，是因为 <code>colorNode</code> 在片元阶段求值，那里 <code>positionLocal</code> 是批处理之后的 varying，面心算得对；而位移发生在顶点阶段。修复办法是给每个实例几何加一个显式属性 <code>a_centroid</code>：24 个顶点都填同一个面心（球心坐标系、未平移），节点里用 <code>attribute('a_centroid', 'vec3')</code> 读取。配套还有一处容易忽略：<code>displaced</code> 只能是 <code>centered.mul(growScale)</code>，不能再把 <code>centroid</code> 加回去——<code>positionNode</code> 的输出之后还会经过一次批处理平移，加了就重复平移一次，碎面会整体飞离球面。</p>

<h3>3. 着色节点：玻璃、悬停渐变、平铺渐变的三层混合</h3>
<p>三个颜色常量定下基调：<code>glassDeep = vec3(0.012, 0.015, 0.022)</code>（深缝）、<code>glassBody = vec3(0.46, 0.5, 0.58)</code>（玻璃本体）、<code>glassRim = vec3(1, 1, 1)</code>（轮廓与高光）。<code>facing = |dot(normalWorld, viewDir)|</code> 表示正对相机的程度，<code>thickness = facing.smoothstep(0.05, 0.9)</code> 当作「玻璃厚度」：厚处用 <code>glassBody</code>，薄处用 <code>glassDeep</code>，再乘上随世界 Y 变化的纵向渐变 <code>liquidT</code>。边缘残光用 <code>fresnel = (1 - facing).pow(2.4)</code>，高光用主光方向 <code>vec3(0.35, 0.8, 0.5)</code> 归一化后的 <code>keyLight.pow(36)</code>，柔光用 <code>keyLight.pow(5) * 0.18</code>。玻璃里还叠了一份极淡的悬停色 <code>hoverGrad.mul(fresnel.pow(3) * 0.18)</code>，让边缘在未悬停时也带一点色散感。</p>
<p>悬停渐变不按方向算，而是按指针落点的 X 位移算：<code>relX = clamp((positionWorld.x - hoverPointWS.x) * 1.8, -1, 1)</code>，再 <code>mix(skyBlue, pinkPurple, relX * 0.5 + 0.5)</code>。用位移而不是 <code>normalize(direction)</code> 是为了避免落点处 <code>normalize(0)</code> 产生 NaN。悬停态 <code>hovered</code> 用渐变取代玻璃本色，但保留白色高光点与一层渐变边缘提亮；平铺态 <code>flatShade</code> 则按 <code>(x + y) * 0.075 + 0.5</code> 做屏幕对角渐变，每块马赛克采到不同的蓝粉色。最终返回 <code>mix(mix(glass, hovered, hover), flatShade, flattenMix)</code>。透明度节点 <code>opacityNode</code> 与之对应：<code>mix(mix(0.52, 0.8, thickness), 1, flattenMix)</code>，即厚处更实、边缘更透，平铺时全不透明。</p>
<p>悬停权重 <code>hoverEffectFn</code> 是 <code>1 - smoothstep(0.2, 0.8)(clamp(distance(p, hoverPointWS), 0, 1))</code> 再乘 <code>effectStrength</code>。注意顺序必须是「<code>1 - smoothstep(近, 远)</code>」，不能写成反向参数 <code>smoothstep(0.8, 0.2)</code>：后者在 WGSL/GLSL 里属于未定义行为。</p>

<h3>4. 从拼球到平铺：<code>a_base</code> 塌缩几何 + 实例矩阵插值</h3>
<p>平铺的难点是：80 个碎面原本是三棱柱，要变成盖满屏幕的平面彩色三角。做法分两头。几何侧，每个实例的 24 个顶点另存一份 <code>a_base</code> 属性，映射到标准半正方形三角的三个顶点 <code>B1 = [-0.5, -0.5, 0]</code>、<code>B2 = [0.5, -0.5, 0]</code>、<code>B3 = [-0.5, 0.5, 0]</code>（x1/x4→B1，x2/x5→B2，x3/x6→B3）。<code>positionNode</code> 末尾 <code>return mix(baseLocal, displaced, radialGain)</code>：<code>radialGain = 1</code> 时是外扩三棱柱，<code>radialGain → 0</code> 时所有顶点塌到 <code>a_base</code>，只剩前盖三角是有效的 +Z 面，其余 7 个三角退化为零面积三角形被光栅化剔除，正好渲染成一个平面三角。</p>
<p>朝向侧，标准半正方形三角只覆盖单位方格的上半部分，每个菱形格子需要两块：一块朝上（<code>UP_QUAT</code> 单位四元数），一块绕 Z 轴转 π（<code>DOWN_QUAT</code>）拼成下半部分。40 个菱形对应 80 个实例。格子划分时 <code>cols</code> 必须整除 <code>half = 40</code>，否则 <code>rows = half / cols</code> 除不尽会缺块——早期用 <code>ceil</code> 类方案时，宽高比约 2 的最大化浏览器窗口会算出 9×5 的格子，右下角缺 5 块露出覆盖层黑底。现在的做法是枚举 40 的因子，按 <code>|log(cols / rows / aspect)|</code> 打分选最接近视口宽高比的一组，<code>cellSize = max(cellW, cellH) * 1.06</code> 留 6% 余量盖住接缝。</p>
<p>位置与缩放侧，<code>buildGridTargets()</code> 按相机参数算世界平面尺寸：<code>worldH = 2 * tan(fov / 2) * camera.position.z</code>、<code>worldW = worldH * aspect</code>，每个 target 记录 <code>{ pos, quat, scale }</code>。<code>applyFlatten(progress)</code> 对每个实例做三件插值：位置在 <code>centroids[n]</code>（球面上的面心）与 <code>target.pos</code> 之间 lerp；朝向从单位四元数 slerp 到 <code>target.quat</code>；缩放标量 <code>s = 1 + (target.scale - 1) * progress</code>，写进 <code>tmpScale.set(s, s, 1)</code>（z 恒为 1，保持平面），最后 <code>compose</code> 后 <code>facesMesh.setMatrixAt(n, tmpMatrix)</code>。这里有一个隐含前提：<code>centroids</code> 是内球本地坐标，而 <code>target.pos</code> 是世界坐标；之所以能直接混用，是因为 <code>startAssemble()</code> 已经把 <code>innerMesh.rotation.y</code> 平滑归零，且 <code>facesMesh</code> 相对内球没有额外位移，球坐标系与世界坐标系在平铺开始时已经重合。如果直接用未归位的自旋角，碎面会从错误的方位飞向网格。</p>
<p>拼合阶段之前，悬停权重在 <code>updateHover</code> 里随 <code>effectStrength</code> 指数衰减到 0；悬停缩放公式 <code>mix(noise, 1, hover * 0.92)</code> 只会把碎面拉到接近 1（最多 92%），真正严丝合缝靠的是 <code>growScale = mix(hoveredScale, 1, assembleGain)</code>，由 <code>assembleGain → 1</code> 精确收敛到 1。</p>

<h3>5. 悬停：解析球面求交、滞回、指数阻尼、球面插值</h3>
<p>交互手感经过三轮真实故障才稳定下来，最终方案有四个要点。</p>
<ul>
  <li><strong>解析求交。</strong> 不再用 <code>Raycaster</code> 去撞会自旋的 80 面棱角体——同一屏幕位置在不同帧命中不同面，命中点深度来回跳。改为对半径 <code>HIT_RADIUS = 1.0</code> 的理想球做 <code>ray.intersectSphere(pickSphere, entry)</code>；没命中时取射线上离球心最近的点，再按 <code>HIT_RADIUS / d</code> 投影回球面，使指针滑出球缘时悬停点连续变化而不是突然跳变。点击判定用同一个函数：<code>d ≤ 1.0</code> 才触发拼合。</li>
  <li><strong>滞回。</strong> <code>isOverSphere(d)</code> 在未悬停时要求 <code>d ≤ HOVER_ENTER_R = 1.0</code>，已悬停时只要求 <code>d ≤ HOVER_EXIT_R = 1.3</code>。指针在球缘徘徊时不会反复开关。</li>
  <li><strong>事件只写目标值。</strong> <code>pointermove</code> 里只调用 <code>pickHover</code> 更新 <code>hoverTarget</code> 和 <code>hovering</code>，不碰任何补间；<code>updateHover(dt)</code> 每帧用 <code>1 - exp(-dt / tau)</code> 做帧率无关的指数阻尼。悬停点 <code>HOVER_POINT_TAU = 0.06</code>，强度进入 <code>HOVER_IN_TAU = 0.1</code>、退出 <code>HOVER_OUT_TAU = 0.18</code>。刚从完全未悬停进入（<code>effectStrength < 0.02</code>）时悬停点直接对位到目标，生长区不会从上一次的位置扫过来。</li>
  <li><strong>球面插值。</strong> 悬停点沿球面 slerp 而不是直线 lerp。直线走的是弦，快速横穿球体时中间点会陷进球内部——实测半径一度掉到 0.8463（陷深 15.4%），生长区跟着先缩后胀，这正是「快速晃动时颤抖」的来源。改成两方向归一化后求夹角 <code>θ = acos(dot)</code>，用 <code>sin((1-k)θ)/sinθ</code> 与 <code>sin(kθ)/sinθ</code> 加权，再乘回 <code>HIT_RADIUS</code> 加球心；<code>sinθ &lt; 1e-4</code>（几乎重合或反向）时直接落位到目标。实测横穿时悬停点半径恒为 1.0000。</li>
</ul>
<p>另外，<code>pointerleave</code> 会把 <code>hovering</code> 置 false，避免最后一次命中残留；<code>state !== 'spin'</code> 时 <code>updateHover</code> 强制 <code>hovering = false</code>，所以拼球开始时强度会自动衰减回零，不需要额外补间。</p>

<h3>6. 后处理：深度 Sobel 描边 + Bayer 抖动</h3>
<p>渲染走 <code>scenePass = pass(scene, camera)</code> 与 <code>new THREE.RenderPipeline(renderer, scenePass)</code>。从 <code>scenePass</code> 取出颜色纹理与 <code>'depth'</code> 深度纹理，<code>sobel(scenePassDepth)</code> 生成描边节点，<code>step(0.01)</code> 设定采样步长；<code>outputPass</code> 里把描边加到颜色上，再 <code>result.assign(bayerDither(result))</code> 做 Bayer 抖动，最后赋给 <code>renderPipeline.outputNode</code>。玻璃材质虽然半透明，但 <code>depthWrite: true</code> 保留了深度写入，否则深度 Sobel 拿不到碎面的轮廓。抖动的意义是打散暗部渐变（<code>glassDeep</code> 附近的深色、后处理叠加）在 8bit 输出下产生的色带。</p>

<h3>7. 状态机、超时与释放</h3>
<p><code>IntroState = 'spin' | 'assemble' | 'flatten' | 'return' | 'done'</code>。开场路径是 <code>spin → assemble → flatten → done</code>；回归路径初始化即 <code>return</code>，反向补间完成后再 <code>spin</code>，用户再次点击时走回 <code>assemble → flatten → done</code>。指针事件只在 <code>state === 'spin'</code> 时生效，所以过渡期间不会被打断。动画循环用 <code>renderer.setAnimationLoop</code>，<code>document.hidden</code> 时直接 return 省电，<code>dt</code> 上限 0.05s 防止切回标签页后一步跳太远；<code>state === 'spin'</code> 时才累加自旋角。<code>ResizeObserver</code> 在 <code>flatten</code> 或 <code>done</code> 状态收到尺寸变化时，会重建网格目标并按当前 <code>flattenProgress.p</code> 重铺一遍。</p>
<p>初始化用 <code>withTimeout('WebGPU renderer 初始化', renderer.init(), 8000)</code> 包住，避免无 WebGPU adapter 时 <code>requestAdapter</code> 永不返回导致黑屏卡死。这里的定时器必须在内部 promise 的 <code>.finally</code> 回调里清除，而不能写成 <code>try { ... } finally { clearTimeout }</code>——那样会在 <code>await</code> 之外同步清掉刚创建的定时器，超时永远不会触发。<code>dispose()</code> 用 <code>disposed.current</code> 保证幂等：清 <code>returnTimer</code>/<code>assembleTimer</code>、移除三个指针监听、断开 ResizeObserver、<code>gsap.killTweensOf</code> 四个 uniform 与 <code>innerMesh.rotation</code> 及 <code>flattenProgress</code>、<code>setAnimationLoop(null)</code>、依次 <code>dispose()</code> 两个材质、<code>facesMesh</code>、<code>innerGeometry</code> 与渲染器，最后移除 <code>renderer.domElement</code>。</p>

<h2>代码讲解</h2>

<h3>1. 零依赖门控：<code>src/utils/clusterGate.ts</code></h3>
<p>这个文件不 import 任何三方库，所以 <code>App.vue</code> 和 <code>ClusterIntro.vue</code> 可以静态引用它而不把 three 拖进首屏 bundle。SSR 环境下 <code>window</code>/<code>navigator</code> 缺失也会直接判定跳过。</p>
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
<p>注意它只检查 <code>navigator.gpu</code> 是否存在，不做 adapter 请求；真正的初始化失败由 <code>createClusterIntro</code> 里的 8 秒超时与组件的 <code>catch</code> 兜底，最终都会落到 <code>emit('done')</code>，宿主会把内容正常显示出来。编写 Playwright 脚本时如果不测 3D，需要 <code>addInitScript</code> 把 <code>navigator.gpu</code> 置为 undefined，否则页面会停在转场里。</p>

<h3>2. 批量碎面的创建：<code>src/utils/clusterIntro.ts</code></h3>
<p>节选外层循环里最关键的几句：面心与外扩方向的计算、<code>a_centroid</code> 的填充、把几何平移到面心本地坐标后再写入实例矩阵。完整代码里还有 8 个三角的顶点数组和 <code>a_base</code> 映射，结构相同，此处省略。</p>
<pre><code class="language-ts">const facesMesh = new THREE.BatchedMesh(numFaces, numVertices * 6, numVertices * 6, ClusterMaterial)
const centroids: any[] = []

for (i = 0; i &lt; numVertices; i += 9) {
  // x1..z3 为 positionAttribute.array[i..i+8]，即该三角面的三个顶点
  faceCentroid.set(x1 + x2 + x3, y1 + y2 + y3, z1 + z2 + z3).divideScalar(3)
  faceDirection.copy(faceCentroid).sub(meshPosition).normalize()
  centroids.push(faceCentroid.clone())

  const faceExtrusion = 0.45
  // ... 用 faceDirection 推出顶面 x4/x5/x6，再把 8 个三角写入 instanceGeometry 的 position

  const centroidArray = new Float32Array(24 * 3)
  for (let v = 0; v &lt; 24; v++) {
    centroidArray[v * 3 + 0] = faceCentroid.x
    centroidArray[v * 3 + 1] = faceCentroid.y
    centroidArray[v * 3 + 2] = faceCentroid.z
  }
  instanceGeometry.setAttribute('a_centroid', new THREE.Float32BufferAttribute(centroidArray, 3))
  instanceGeometry.translate(-faceCentroid.x, -faceCentroid.y, -faceCentroid.z)

  const instanceGeometryID = facesMesh.addGeometry(instanceGeometry)
  const instanceID = facesMesh.addInstance(instanceGeometryID)
  instanceMatrix.makeTranslation(faceCentroid.x, faceCentroid.y, faceCentroid.z)
  facesMesh.setMatrixAt(instanceID, instanceMatrix)
}</code></pre>
<p><code>centroids</code> 数组后面会被 <code>applyFlatten</code> 当作平铺起点；<code>instanceID</code> 与循环下标一致，所以 <code>setMatrixAt(n, tmpMatrix)</code> 能按 <code>targets[n]</code> 精确对应到每个碎面。</p>

<h3>3. 位移节点：噪声、悬停贴连、拼合收敛与平铺塌缩</h3>
<p>五个 uniform 像四个旋钮一样把「散开 / 悬停 / 拼合 / 平铺」压缩进同一个 <code>positionNode</code>：<code>radialGain</code> 在 1 和 0 之间切换几何形态，<code>assembleGain</code> 把缩放精确收束到 1，<code>hover</code> 提供局部放大。<code>mx_noise_float(centroid.yz)</code> 只依赖面心位置、不引入时间，所以静止时碎面形状不变。</p>
<pre><code class="language-ts">const centered = attribute('position', 'vec3')
const centroid = attribute('a_centroid', 'vec3')
const centroidWS = modelWorldMatrix.mul(centroid).xyz
const hover = hoverEffectFn(centroidWS)
const baseLocal = attribute('a_base', 'vec3')

ClusterMaterial.positionNode = Fn(() =&gt; {
  const noise = mx_noise_float(centroid.yz)
  noise.remapAssign(-1, 1, scaleMin, scaleMax)
  const hoveredScale = mix(noise, float(1), hover.clamp(0, 1).mul(0.92))
  const growScale = mix(hoveredScale, float(1), assembleGain)
  const displaced = centered.mul(growScale)
  return mix(baseLocal, displaced, radialGain)
})()</code></pre>

<h3>4. 颜色节点：三种配色状态一条表达式输出</h3>
<p>下面节选了 <code>hoverEffectFn</code> 与 <code>colorNode</code> 主体：<code>glassDeep</code>、<code>glassBody</code>、<code>glassRim</code>、<code>skyBlue</code>、<code>pinkPurple</code>、<code>facing</code>、<code>thickness</code> 已在前面定义。</p>
<pre><code class="language-ts">const hoverEffectFn = Fn(([p]: [unknown]) =&gt; {
  return float(1)
    .sub(distance(p, hoverPointWS).clamp(0, 1).smoothstep(0.2, 0.8))
    .mul(effectStrength)
})()

ClusterMaterial.colorNode = Fn(() =&gt; {
  const fresnel = float(1).sub(facing).pow(2.4)
  const keyLight = dot(normalWorld, vec3(0.35, 0.8, 0.5).normalize()).clamp(0, 1)
  const specular = keyLight.pow(36)
  const sheen = keyLight.pow(5).mul(0.18)
  const liquidT = positionWorld.y.mul(0.5).add(0.5).clamp(0, 1)

  const relX = positionWorld.x.sub(hoverPointWS.x).mul(1.8).clamp(-1, 1)
  const hoverGrad = mix(skyBlue, pinkPurple, relX.mul(0.5).add(0.5))

  const glass = mix(glassDeep, glassBody, thickness)
    .mul(float(0.8).add(liquidT.mul(0.34)))
    .add(glassRim.mul(fresnel.mul(0.9)))
    .add(glassRim.mul(specular))
    .add(glassRim.mul(sheen))
    .add(hoverGrad.mul(fresnel.pow(3).mul(0.18)))

  const hovered = hoverGrad
    .add(glassRim.mul(specular.mul(0.5)))
    .add(hoverGrad.mul(fresnel.mul(0.2)))

  const gradPos = positionWorld.x.add(positionWorld.y).mul(0.075).add(0.5)
  const flatShade = mix(skyBlue, pinkPurple, gradPos.clamp(0, 1))
  return mix(mix(glass, hovered, hover), flatShade, flattenMix)
})()</code></pre>
<p>这段里 <code>liquidT</code> 原本定义在 <code>Fn</code> 外层，这里为了节选完整并入函数体内；<code>skyBlue</code> 取 <code>vec3(0.529, 0.808, 0.922)</code>，<code>pinkPurple</code> 取 <code>vec3(0.87, 0.64, 0.92)</code>，与平铺 Mosaic 及 GlitchStorm 基底同色系。</p>

<h3>5. 解析球面求交与滞回</h3>
<p>拾取与点击共用 <code>pickHover</code>。内球 <code>innerMesh</code> 虽然有材质，但 <code>colorWrite: false</code>、<code>depthWrite: false</code>，只作为球心和坐标系锚点存在；<code>hoverEffectFn</code> 也被赋给它的 <code>colorNode</code>（不可见，不影响画面）。</p>
<pre><code class="language-ts">function pickHover(clientX: number, clientY: number): number {
  updateNdc(clientX, clientY)
  raycaster.setFromCamera(ndc, camera)
  const ray = raycaster.ray
  innerMesh.getWorldPosition(sphereCenter)
  pickSphere.center.copy(sphereCenter)
  const hit = ray.intersectSphere(pickSphere, entry)
  if (hit) {
    hoverTarget.copy(entry)
    return ray.distanceToPoint(sphereCenter)
  }
  ray.closestPointToPoint(sphereCenter, closest)
  const d = closest.distanceTo(sphereCenter)
  if (d &gt; 1e-5) {
    hoverTarget.copy(closest).sub(sphereCenter).multiplyScalar(HIT_RADIUS / d).add(sphereCenter)
  }
  return d
}

function isOverSphere(d: number): boolean {
  if (hovering) return d &lt;= HOVER_EXIT_R
  return d &lt;= HOVER_ENTER_R
}</code></pre>

<h3>6. 每帧阻尼：slerp 球面插值 + 指数强度</h3>
<p><code>updateHover(dt)</code> 里两段阻尼都使用 <code>k = 1 - exp(-dt / tau)</code> 的形式，与帧率无关：无论 30fps 还是 144fps，同样时间内的收敛程度一致。进入 <code>updateHover</code> 前若检测到 <code>hovering &amp;&amp; effectStrength.value &lt; 0.02</code>，会直接 <code>copy(hoverTarget)</code>。</p>
<pre><code class="language-ts">const k = 1 - Math.exp(-dt / HOVER_POINT_TAU)
dirA.copy(hoverPointWS.value).sub(sphereCenter)
dirB.copy(hoverTarget).sub(sphereCenter)
const la = dirA.length()
const lb = dirB.length()
if (la &gt; 1e-5 &amp;&amp; lb &gt; 1e-5) {
  dirA.divideScalar(la)
  dirB.divideScalar(lb)
  const cos = Math.min(1, Math.max(-1, dirA.dot(dirB)))
  const theta = Math.acos(cos)
  const sinT = Math.sin(theta)
  if (sinT &gt; 1e-4) {
    const wa = Math.sin((1 - k) * theta) / sinT
    const wb = Math.sin(k * theta) / sinT
    hoverPointWS.value
      .copy(dirA.multiplyScalar(wa).add(dirB.multiplyScalar(wb)))
      .multiplyScalar(HIT_RADIUS)
      .add(sphereCenter)
  } else {
    hoverPointWS.value.copy(hoverTarget)
  }
} else {
  hoverPointWS.value.copy(hoverTarget)
}

const target = hovering ? 1 : 0
const tau = hovering ? HOVER_IN_TAU : HOVER_OUT_TAU
effectStrength.value += (target - effectStrength.value) * (1 - Math.exp(-dt / tau))</code></pre>

<h3>7. 拼合与平铺的时间线</h3>
<p><code>startAssemble()</code> 先 <code>wrapAngle</code> 把自旋角卷到 <code>(-π, π]</code>，再并行两个 gsap 补间：<code>innerMesh.rotation.y → 0</code>（<code>power2.out</code>）与 <code>assembleGain → 1</code>（<code>power3.inOut</code>）。后者 <code>onComplete</code> 才设置 <code>assembleTimer</code> 调用 <code>startFlatten()</code>。平铺阶段用 <code>flattenProgress</code> 代理对象驱动 <code>applyFlatten</code>，同时把 <code>radialGain</code> 拉到 0、<code>flattenMix</code> 拉到 1，结束时 <code>state = 'done'</code> 并回调 <code>opts.onReveal()</code>。</p>
<pre><code class="language-ts">function startAssemble() {
  if (state !== 'spin') return
  state = 'assemble'
  hovering = false
  innerMesh.rotation.y = wrapAngle(innerMesh.rotation.y)
  gsap.to(innerMesh.rotation, { y: 0, duration: ASSEMBLE_DURATION, ease: 'power2.out', overwrite: true })
  gsap.to(assembleGain, {
    value: 1,
    duration: ASSEMBLE_DURATION,
    ease: 'power3.inOut',
    overwrite: true,
    onComplete: () =&gt; {
      assembleTimer = window.setTimeout(startFlatten, ASSEMBLE_HOLD * 1000)
    },
  })
}

function startFlatten() {
  state = 'flatten'
  buildGridTargets()
  flattenProgress = { p: 0 }
  gsap.to(flattenProgress, {
    p: 1,
    duration: FLATTEN_DURATION,
    ease: 'power2.inOut',
    onUpdate: () =&gt; {
      if (flattenProgress) applyFlatten(flattenProgress.p)
    },
    onComplete: () =&gt; {
      state = 'done'
      opts.onReveal()
    },
  })
  gsap.to(radialGain, { value: 0, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
  gsap.to(flattenMix, { value: 1, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
}</code></pre>
<p>宿主侧 <code>ClusterIntro.vue</code> 收到 <code>onReveal</code> 后立即 <code>emit('reveal')</code>，再用 <code>revealTimer = setTimeout(..., 500)</code> 触发 <code>fading</code> 并给 <code>root</code> 设置 <code>transition: opacity 0.8s ease; opacity: 0</code>，最后 <code>fadeTimer = setTimeout(..., 850)</code> 触发 <code>done</code>。两个定时器都在 <code>onBeforeUnmount</code> 里清理，<code>disposed</code> 标志防止卸载后继续 emit。</p>

<h3>8. 回归模式：同一套时间线倒着放</h3>
<p><code>mode === 'return'</code> 在初始化阶段就把 uniform 拨到平铺终态，并调用一次 <code>applyFlatten(1)</code> 把 80 个实例矩阵摆成满屏网格，所以第一帧渲染出来就是盖满视口的马赛克。<code>onReady</code> 在首帧渲染之后才触发，宿主正好在这一刻淡出上层的故障闪烁层，完成「碎开」交接。800ms 后同一组 uniform 反向补间，到位时 <code>assembleGain</code> 恰好为 1，碎片严丝合缝封成完整球；定格 <code>RETURN_SEAL_HOLD = 0.35s</code> 后 <code>state</code> 回到 <code>'spin'</code>，<code>assembleGain → 0</code>（<code>RETURN_CRACK_DURATION = 0.55s</code>）裂成自旋的碎片球等待点击。</p>
<pre><code class="language-ts">if (opts.mode === 'return') {
  state = 'return'
  radialGain.value = 0
  flattenMix.value = 1
  innerMesh.rotation.y = 0
  buildGridTargets()
  applyFlatten(1)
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
<p>整个模块对外只导出一个 <code>createClusterIntro(container, opts)</code> 异步函数和两个接口 <code>ClusterIntroOptions</code> / <code>ClusterIntroHandle</code>，宿主拿到 <code>{ dispose }</code> 后在 <code>onBeforeUnmount</code> 中调用。把 3D 的所有细节锁在这一个文件里，Vue 组件只负责挂载容器与转发事件，既方便懒加载，也让「回归模式」可以作为一个参数复用同一套渲染管线，而不是另写一份场景。</p>`;export{e as default};
