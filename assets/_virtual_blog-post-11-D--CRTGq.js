const e=`<p>页脚原本只是一个静态的版权区，直到我把 Blender 里搭出来的 Q 版兽耳少女搬进网页：一块 280×320 像素的透明画布，角色会呼吸、眨眼、抖耳朵、跟着鼠标转头，点一下弹出五片磨砂玻璃扇区的动作转盘，拖拽还能带着惯性甩着转圈。模型是自建的 <code>loli_web.glb</code>——199,951 个三角形、27 根骨骼、0 段动画剪辑，所有动作都是运行时算出来的。这篇拆解它从「页面一打开就预取」到「滚出视口就停表」的整条链路，以及骨骼上那套程序化动画系统的写法。</p>

<h2>实现效果</h2>

<h3>页脚里的 Q 版角色</h3>
<p>角色位于 <code>src/components/Footer.vue</code> 左侧栏的 <code>.footer-description-wrapper</code> 里，由 <code>src/components/VRoidViewer.vue</code> 渲染。它并不会随页面一起初始化：<code>Footer.vue</code> 用 <code>IntersectionObserver</code> 监听占位容器，只有当页脚距离视口 400px 以内时才把 <code>showViewer</code> 置为 <code>true</code>，然后一次性断开观察。此时才挂载异步组件、创建 WebGL 上下文。</p>
<ul>
  <li>尺寸：桌面 <code>280×320</code>，<code>max-width: 768px</code> 时 <code>220×260</code>（<code>--ws: 0.80</code>），<code>max-width: 480px</code> 时 <code>180×220</code>（<code>--ws: 0.66</code>），转盘整体跟着 <code>--ws</code> 等比缩放。</li>
  <li>加载态：半透明白底 + 毛玻璃的覆盖层，32px 旋转环 + 「加载模型中...」；失败态显示「模型加载失败」和固定文案「角色模型加载失败，请刷新重试」，仅在 <code>import.meta.env.DEV</code> 下往控制台打一条 <code>[VRoidViewer] 模型加载失败</code>。</li>
  <li>就绪后光标从 <code>default</code> 变为 <code>grab</code> / <code>grabbing</code>（全局样式里对应自绘的水珠抓取指针），悬停时顶部浮出「点我互动 · 拖拽旋转」提示。</li>
</ul>
<p>模型本身的体量：<code>loli_web.glb</code> 共 14,372,420 字节，单个网格 <code>Mesh_0</code>、单个材质 <code>Material_0</code>，210,675 个顶点、199,951 个三角形、1 个图元；内嵌两张 JPEG 贴图——2048×2048 的基础色（784,508 字节）和 1024×1024 的法线（76,298 字节）；<code>Rig</code> 骨架 27 个关节，带 <code>blink</code>、<code>smile</code> 两个形态键，<code>animations</code> 为空。</p>

<h3>常驻的空闲动画：它一直在「活着」</h3>
<p>没有动作播放时，角色跑的是 <code>sampleIdle</code> 这层常驻姿态，全部由时间函数生成：</p>
<ul>
  <li><strong>呼吸</strong>：约 4 秒一个周期，吸气略快、呼气略慢（<code>breathingCurve</code> 用 <code>Math.pow(Math.abs((primary + 1) / 2), 0.7) * 2 - 1</code> 扭曲正弦），驱动脊柱、胸腔、颈、头以及双臂的细微外摆；整体上下位移只有 <code>br * 0.0035</code> 量级。</li>
  <li><strong>重心</strong>：两条不同频率的正弦叠加（<code>0.62</code> 与 <code>0.37</code> rad/s）在脊柱、胸腔、裙摆上做左右轻摆；空闲层完全不驱动腿部骨骼，双脚始终贴地。</li>
  <li><strong>视线跟随</strong>：鼠标在画布上移动时，指针相对画布中心的偏移被钳制到 <code>[-1, 1]</code>，经指数阻尼（<code>1 - Math.exp(-9 * dt)</code>）平滑成 <code>lookX / lookY</code>，再按 <code>yaw = slowYaw + lookX * 0.24</code>、<code>pitch = slowPitch - lookY * 0.13</code> 分给颈和头。</li>
  <li><strong>眨眼</strong>：每 2.4~5.6 秒一次，单次 0.17 秒；有 16% 概率在 0.24 秒后补一次「连眨」。实测为形态键 <code>blink</code>，常驻偏移 <code>LID_REST = 0</code>（当前模型 0=睁眼、1=闭眼，不需要额外眼睑偏移）。</li>
  <li><strong>抖耳朵</strong>：每 4~9 秒触发一次 0.5 秒的衰减振荡 <code>Math.sin(p * Math.PI * 4) * (1 - p) * (1 - p) * 0.16</code>，左右耳幅度不同（右耳乘 0.75）。</li>
  <li><strong>尾巴</strong>：<code>tail1</code>~<code>tail5</code> 五节骨链按每节 <code>0.55</code> rad 的相位滞后做行波，振幅随节数递增（<code>0.045 + k * 0.020</code>）。</li>
  <li><strong>次级摆动</strong>：<code>hairL / hairR / ribbon / skirt</code> 各自带相位差的小幅摆动，丝带还带一个约 <code>-0.05</code> rad 的静息抬角。</li>
</ul>
<p>当用户系统开启「减少动态效果」时，<code>MOTION</code> 被设为 <code>0.3</code>，上述乘了 <code>m</code> 的幅度统统缩到三成；指针跟随、转盘兴奋度这类交互反馈不受影响。CSS 里另有一条 <code>@media (prefers-reduced-motion: reduce)</code>，把转盘和扇区的过渡压到 <code>0.18s</code> 并去掉旋转与错峰延时。</p>

<h3>拖拽旋转与五扇区动作转盘</h3>
<ul>
  <li><strong>拖拽</strong>：在画布上按下并移动，每像素横移折算 <code>dx * 0.007</code> rad 的角速度并立刻累加到 <code>targetRotation</code>；松手后角速度按每 1/60 秒乘 <code>0.88</code> 衰减，低于 <code>0.0004</code> 直接归零，旋转角度本身再经一层 <code>1 - Math.exp(-6 * dt)</code> 的平滑跟随。</li>
  <li><strong>轻点判定</strong>：按下到抬起的总位移 <code>dragDistance &lt; 7</code> 且耗时小于 500ms，视为「点我」而非拖拽，切换转盘开合。</li>
  <li><strong>转盘布局</strong>：逻辑尺寸 268×268，五个扇区围绕中心每隔 72° 一片，扇面夹角 <code>72 - 5.2 = 66.8°</code>，外半径 124、内半径 46，中心是一枚 82px 的圆形「爪印」按钮（显示当前悬停的动作名，点击关闭）。扇区是叠加在同一位置的整块按钮，用 <code>clip-path: polygon(...)</code> 裁成环形楔片，每片都带 <code>backdrop-filter: blur(14px) saturate(150%)</code>，再叠一层斜向高光带和 SVG 描边 <code>.wheel-rim</code>。</li>
  <li><strong>五个动作</strong>（顺序即扇区顺时针顺序，从 12 点方向起）：点头 <code>bow</code>（3.5s，「点点头，你好呀～」）、微笑 <code>smile</code>（3.4s，「嘿嘿，心情不错～」）、转圈 <code>spin</code>（2.75s，「转个圈圈～」）、踢腿 <code>kick</code>（3.3s，「踢踢腿，活动一下～」）、卖萌 <code>tilt</code>（3.4s，「歪头看着你～」）。</li>
  <li><strong>悬停联动</strong>：指针进入某片扇区（或键盘聚焦）时 <code>hoverIndex</code> 更新，角色把视线目标切到该扇区中线的极角方向，同时 <code>wheelEnv</code> 从 0 指数升到 1——耳朵竖起、手臂略张开、尾巴摆得更快更大。转盘打开时按 Esc 关闭；展开后焦点自动落到第一片扇区，中心按钮可点、扇区可 Tab 遍历。</li>
  <li><strong>动作气泡</strong>：播放时底部浮出 <code>.action-caption</code>（<code>aria-live="polite"</code>），停留 <code>max(900, duration * 1000 - 650)</code> 毫秒后淡出。</li>
</ul>

<h3>转圈不回弹的细节</h3>
<p>「转圈」是唯一带整体偏航的动作：<code>SPIN_START = 0.34</code> 秒起步、<code>SPIN_DUR = 1.45</code> 秒内用 <code>easeInOutCubic</code> 把偏航推到 <code>2π</code>，期间双臂张开、下蹲蓄力、落地缓冲，头发、裙摆、尾巴按角速度反向拖拽。关键在于偏航不作用在骨骼上，而是叠加到外层 <code>spinGroup.rotation.y</code>：<code>currentRotation + spinYaw</code>。如果播放中途被另一个动作打断，代码会把当前 yaw 一次性结算进 <code>targetRotation</code> 和 <code>currentRotation</code>，角色停在转到的角度继续往下演，而不是倒转回正面。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>关键参数一览</h3>
<table>
  <thead><tr><th>项目</th><th>取值</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>模型资产</td><td><code>src/assets/3D/loli_web.glb</code></td><td>Vite 用 <code>new URL(..., import.meta.url)</code> 重写为带 hash 的产物路径</td></tr>
    <tr><td>下载方式</td><td><code>fetch(VRM_URL, { priority: 'low' })</code></td><td>不进 <code>window.load</code> 计算；低优先级让位给首屏 CSS/JS</td></tr>
    <tr><td>缓存</td><td>模块级 <code>bufferPromise</code></td><td>多次调用共享同一次下载；失败时清空以便重试</td></tr>
    <tr><td>Viewer chunk 预取</td><td><code>requestIdleCallback(..., { timeout: 3000 })</code></td><td>无此 API 时退回 <code>setTimeout(cb, 1500)</code></td></tr>
    <tr><td>挂载触发</td><td><code>IntersectionObserver</code>，<code>rootMargin: '400px 0px'</code></td><td>触发一次后 <code>disconnect()</code></td></tr>
    <tr><td>渲染暂停</td><td><code>IntersectionObserver</code> <code>rootMargin: '120px 0px'</code> + <code>document.hidden</code></td><td>离开视口或标签页隐藏时直接 return，不累加 <code>time</code></td></tr>
    <tr><td>相机</td><td><code>PerspectiveCamera(28, 1, 0.2, 20)</code></td><td>取景距离由真实包围盒与 FOV 反算</td></tr>
    <tr><td>渲染器</td><td><code>alpha: true, antialias: true, powerPreference: 'high-performance'</code></td><td>DPR 上限 2；<code>SRGBColorSpace</code>；<code>NoToneMapping</code>；关闭 shadowMap</td></tr>
    <tr><td>骨骼数</td><td>27</td><td>与 GLB <code>skins[0].joints.length</code> 一致，缺一根只是跳过不报错</td></tr>
    <tr><td>姿态计算</td><td>每帧 × 27 骨 × 3 轴 + 2 形态键</td><td>无 AnimationMixer，纯 CPU 标量数组累加</td></tr>
  </tbody>
</table>

<h3>加载链路的四个阶段</h3>
<ol>
  <li><code>src/main.ts</code> 执行时立刻调用 <code>preloadVrmModel()</code> 与 <code>prefetchViewerChunk()</code>：前者起一个低优先级 fetch 把 GLB 读成 <code>ArrayBuffer</code> 存进 Promise 缓存，后者在浏览器空闲时动态 <code>import('../components/VRoidViewer.vue')</code>，把 three.js 所在的大 chunk 提前拉下来。</li>
  <li>用户一路滚到页脚附近，<code>Footer.vue</code> 的观察器触发，<code>defineAsyncComponent</code> 解析；由于 chunk 已预取，这一步几乎立即完成。</li>
  <li><code>VRoidViewer</code> 挂载：<code>initScene()</code> 建渲染器、相机、四盏灯，<code>loadModel()</code> 取缓存里的 <code>ArrayBuffer</code>，<code>GLTFLoader.parse(buffer, '', onLoad, onError)</code> 直接解析——不再发第二次请求。</li>
  <li><code>handleModelLoaded()</code> 收集骨骼、形态键、包围盒，生成脚下软阴影，<code>evaluateFrame(0)</code> 先渲染一帧，然后才把 <code>loading</code> 置为 <code>false</code>，避免出现空白闪烁。</li>
</ol>
<blockquote>顺序不能反：<code>defineAsyncComponent</code> 只解决了「组件代码什么时候加载」，<code>loadModel()</code> 解决「组件挂载后模型数据从哪来」。两者都前置到 <code>main.ts</code> 的并行预取里，页脚真正需要等待的只剩场景初始化本身。另有一处容易踩的坑写在 <code>index.html</code> 的 CSP 注释里：<code>GLTFLoader</code> 会把模型内嵌贴图转成 <code>blob:</code> URL 再解码，<code>img-src</code> / <code>connect-src</code> 必须带 <code>blob:</code>，否则直接落到「模型加载失败」分支。</blockquote>

<h3>渲染生命周期与资源回收</h3>
<ul>
  <li>单例绘制：一个 <code>WebGLRenderer</code>、一个 <code>requestAnimationFrame</code> 循环；<code>dt</code> 被钳制在 <code>[0, 0.05]</code> 秒，切前台时不会因为大 dt 让动作跳帧。</li>
  <li>视口与尺寸：<code>ResizeObserver</code> 监听容器，尺寸变化时 <code>renderer.setSize(w, h)</code>、重算 <code>camera.aspect</code> 并重新 <code>fitCamera(camFit)</code>。</li>
  <li>离开视口暂停：观察器 <code>isActive = false</code> 时循环只续帧不渲染，并重置 <code>previousFrameTime = 0</code>，回来时第一帧只用来对齐时间基准，不跳变。</li>
  <li>卸载回收：<code>disposed = true</code> 让所有异步回调失效；取消 rAF、清气泡定时器、移除 window/canvas 事件、断开两个观察器、遍历模型释放几何体与材质/贴图、释放阴影材质、<code>renderer.dispose()</code> + <code>renderer.forceContextLoss()</code> + 移除 canvas，最后清空 <code>rests</code>、形态键与动作层数组。</li>
  <li>开发期验收接口：仅在 <code>import.meta.env.DEV</code> 下挂 <code>window.__VRoidViewer</code>（读骨骼、状态、触发动作、截图），生产构建被整体剔除。</li>
</ul>

<h3>新旧模型对比：为什么换掉 VRM</h3>
<table>
  <thead><tr><th>版本</th><th>体积</th><th>结构</th><th>驱动方式</th></tr></thead>
  <tbody>
    <tr><td>旧 <code>loi.vrm</code>（已移除）</td><td>18,480,384 字节</td><td>VRM 人形模型 + SpringBone</td><td><code>@pixiv/three-vrm</code></td></tr>
    <tr><td>自建 <code>character.glb</code>（首版）</td><td>2,064,716 字节</td><td>19 网格 / 31 纯色材质 / 0 贴图 / 19 个 <code>Pivot_*</code></td><td>GLTFLoader + pivot 旋转与缩放</td></tr>
    <tr><td><code>loli_web.glb</code> 第一版（提交 926cefc）</td><td>9,998,480 字节</td><td>27 网格 / 顶点色材质 <code>LoliVertexColor</code> / 23 关节 / 无贴图 / 257,632 三角形</td><td>GLTFLoader + 骨骼蒙皮</td></tr>
    <tr><td><code>loli_web.glb</code> 现行（提交 89d446a）</td><td>14,372,420 字节</td><td>1 网格 / 1 贴图材质 / 27 关节（新增 <code>upperLegL/R</code>、<code>lowerLegL/R</code>）/ 2048² + 1024² 贴图 / 199,951 三角形</td><td>同上，动作换成「点头」「踢腿」，眨眼常驻偏移归零</td></tr>
  </tbody>
</table>
<p>包体从 18 MB 的 VRM 缩到 14 MB 的 GLB 并不算小，但换来的是完全可控：没有 VRM 元数据与 SpringBone 运行时依赖，<code>@pixiv/three-vrm</code> 目前仍留在 <code>package.json</code> 里（<code>^3.5.1</code>），但源码里已无任何引用，打包时被摇掉。真正省下的是请求数与首屏阻塞：模型改成低优先级 fetch 预取 + 解析，绝不进主包。</p>

<h2>原理拆解</h2>

<h3>骨骼、静止姿态与「模型空间旋转」</h3>
<p>模型导出后骨架层级是 <code>Rig → root → hips → {skirt, spine → chest → {neck → head → {earL, earR, hairL, hairR}}, ribbon, upperArmL/R → lowerArm → hand, tail1 → … → tail5, upperLegL/R → lowerLeg}</code>，每个关节自带一套局部朝向（例如 <code>earL</code> 的静息四元数是 <code>[-0.0506, -0.2192, -0.2192, 0.9494]</code>，并不在单位姿态上）。如果直接往 <code>node.quaternion</code> 上乘绕 X 的旋转，得到的会是「绕骨骼自己的局部 X 轴转」，每根骨的方向都不一样，根本没法用一套角度表去写动作。</p>
<p>我的做法是把所有姿态角统一约定在<strong>模型空间</strong>：+X 是角色左手 / 屏幕右，+Y 向上，+Z 面向观众；绕 +X 正值低头前倾，绕 +Y 正值脸转向 +X，绕 +Z 正值左臂侧举。加载时对每根骨记录静止局部四元数 <code>rest</code> 和静止世界四元数 <code>B = getWorldQuaternion()</code>；求值时先合成模型空间的旋转 <code>R = Rx(rx)·Ry(ry)·Rz(rz)</code>，再用相似变换换到骨骼局部：</p>
<blockquote><code>L = B⁻¹ · R · B</code>，最终 <code>node.quaternion = rest · L</code></blockquote>
<p>这样每个动作只需写「头绕 X 低多少、绕 Z 歪多少」，不用关心关节本身的朝向；每帧只做 27 次四元数乘法，全部在预分配的 <code>_qx / _qy / _qz / _qR / _qL</code> 上原位运算，不产生垃圾对象。三轴全为 0 的骨骼直接 <code>copy(rest)</code> 走快速路径。</p>

<h3>姿态层叠加：常驻空闲 + 可打断的动作层</h3>
<p>所有动画的输出都被压进同一个数据结构 <code>makeOut()</code>：一个长度 <code>NB * 3</code> 的 <code>Float32Array</code>（每根骨三个轴的角度增量），外加一个 <code>ex</code> 附加通道对象：<code>rootY</code>（整体升降）、<code>yaw</code>（整体偏航）、<code>smile</code>（嘴部形态键）、<code>blink</code>（动作显式眨眼）、<code>autoBlink</code>（空闲自动眨眼）、<code>suppress</code>（压制自动眨眼）、<code>stretch</code>（挤压拉伸）。<code>o.add(name, rx, ry, rz)</code> 往对应槽位累加，未知骨名直接忽略。</p>
<p>每帧 <code>evaluateFrame</code> 先把常驻 <code>idleLayer</code> 以权重 1 累加进 <code>accOut</code>，再遍历 <code>actionLayers</code>，各自以 <code>L.weight</code> 累加。动作层的权重是纯时间的包络：入场 <code>smooth01(t / fadeIn)</code>、出场 <code>smooth01((duration - t) / fadeOut)</code>，取较小值；<code>t &gt;= duration</code> 时移除。被新动作打断的旧层进入 <code>fading</code>，权重在 0.24 秒内线性降到 0 后移除——这就是「点另一个动作不会硬切」的原因。两个动作叠加时，各自的包络把旧层平滑压下去、新层平滑抬起来，角度相加但不会超过单动作量级太多。</p>
<p><code>suppress</code> 是另一个小设计：动作进行中通常希望眼睛睁开或按自己的剧本眨（例如「卖萌」用两个 <code>pulse</code> 做 0.62s 与 0.94s 的连眨），于是 <code>applyMorphs</code> 里写成 <code>clamp(LID_REST + autoBlink * (1 - suppress) + blink, 0, 1)</code>：空闲自动眨眼的贡献被 <code>suppress</code> 逐步让位给显式眨眼，动作结束后自动恢复。</p>

<h3>程序化动画的配方</h3>
<ul>
  <li><strong>包络与脉冲</strong>：<code>envInOut(t, rise, holdEnd, fall)</code> 给每个动作定义「入场-保持-收尾」的整体权重；<code>pulse(t, t0, dur)</code> 是一段 0→1→0 的平滑脉冲（38% 上升、中间平顶、48% 回落），用来做点头两次、连眨两次；<code>hopArc</code> 是抛物线弹跳；<code>easeInOutCubic</code> 用于转圈偏航。</li>
  <li><strong>点头</strong>：<code>bow = (pulse(t, 0.55, 1.15) + 0.65 * pulse(t, 1.85, 0.95)) * E</code>，先深后浅两次；角度沿链递增分配（spine 0.16、chest 0.14、neck 0.14、head 0.30），耳朵、头发、丝带、裙摆各带一点垂落，尾巴以 3.2 rad/s 相位滞后轻摇，同时 <code>smile = 0.55 * E</code>。</li>
  <li><strong>微笑</strong>：嘴角 <code>smile = 0.9 * E</code>、轻眯眼 <code>blink = 0.28 * E</code>，头向一侧歪 10°（头部 <code>rz = -10 * D * E</code>），双手在身前轻拢（上臂 ±12°、前臂 -25° 并内收 0.25 rad），身体随 <code>Math.sin(t * 2.1)</code> 小幅左右晃。</li>
  <li><strong>转圈</strong>：由 <code>p = clamp((t - 0.34) / 1.45, 0, 1)</code> 派生四个包络——<code>antic</code>（0.04~0.34s 下蹲蓄力）、<code>open</code>（0~0.22 张开、0.76 后收拢）、<code>air = sin(πp)</code>（腾空）、<code>vel = sin(πp)</code>（角速度形状），<code>land</code>（落地缓冲）。头发、裙摆、尾巴按 <code>-0.36 * vel</code> 到 <code>-0.06 * vel</code> 反向拖拽，越靠近尾尖滞后越小；<code>rootY</code> 抬升 0.055，<code>stretch</code> 腾空 +0.035、蓄力/落地 -0.040。</li>
  <li><strong>踢腿</strong>：<code>kickCurve(t, t0, dur)</code> 同时输出抬腿量 <code>sin(πp)</code> 和屈膝量 <code>smooth01(p / 0.25) * (1 - smooth01((p - 0.30) / 0.22))</code>——先屈膝蓄力再弹出；左右腿分别在 0.42s 与 1.48s 起脚、各 0.72s，大腿后摆 <code>-0.58</code> rad、外展 <code>±0.22</code> rad，身体前倾、低头看脚，尾巴以 6.4 rad/s 甩动，「先左后右」由 <code>side = kL - kR</code> 驱动左右侧倾。</li>
  <li><strong>卖萌</strong>：头大幅歪 <code>-16°</code> 再叠加一个衰减振荡 <code>sin((t - 0.42) * 6.4) * exp(-(t - 0.42) * 2.2)</code>，双手在身前交握（前臂三轴同时转），耳朵一高一低，配两次脉冲眨眼。</li>
</ul>
<p>这些角度不是拍脑袋写的：代码注释注明「姿态角均经 Blender 姿态预览校准」，每个动作的时长、包络时间点都能在 <code>ACTION_DEFS</code> 一张表里改。</p>

<h3>挤压拉伸与整体位移</h3>
<p>角色被包在四层 Group 里：<code>modelRoot</code>（垂直位移 <code>position.y = rootY</code>）→ <code>squashGroup</code>（挤压拉伸）→ <code>spinGroup</code>（拖拽旋转 + 转圈偏航）→ <code>gltf.scene</code>。挤压拉伸保持体积：<code>s = 1 + clamp(stretch, -0.15, 0.15)</code>，缩放为 <code>(1/√s, s, 1/√s)</code>，即纵向拉长 s 倍、横向各缩 1/√s。脚下阴影是一张 128×128 径向渐变 CanvasTexture 贴在 0.8×0.8 的平面上，<code>lift = clamp(rootY / 0.16, 0, 1)</code> 时阴影缩到 <code>1 - 0.30 * lift</code>、不透明度乘 <code>1 - 0.55 * lift</code>，起跳越高影子越小越淡。</p>

<h3>动作转盘：几何生成与命中测试</h3>
<p>转盘不依赖任何图形库，纯手算：</p>
<ul>
  <li>扇区 i 的中线角 <code>mid = -90 + i * 72</code>（12 点方向为 0 号），扇面 <code>span = 72 - 5.2 = 66.8°</code>；<code>polar(r, deg)</code> 把极坐标换成以 134 为圆心的屏幕坐标。</li>
  <li>每片用 12 段均匀采样的弦逼近外弧与内弧，按「外弧正序 → 内弧逆序」连成闭合多边形，写入 <code>clip-path: polygon(...)</code>；同时用 SVG 圆弧指令拼出同样形状的描边路径（<code>rim</code>），单独画在按钮上层，这样热区的高亮可以从 <code>1.25px</code> 加粗到 <code>1.9px</code> 而不用改 clip-path。</li>
  <li>图标与文字的锚点 <code>(mx, my)</code> 取环带中线半径 <code>(124 + 46) / 2 - 1 = 84</code> 与中线角的方向，通过 CSS 变量写进按钮，子元素绝对定位再 <code>translate(-50%, -50%)</code> 居中。</li>
  <li>命中测试交给浏览器：五片按钮是同样大小的整块 <code>&lt;button&gt;</code>，被 clip-path 裁掉的部分不接收指针事件，所以点击天然只落在楔形内；中心 82px 圆钮是后渲染的独立按钮，自然覆盖内圈。展开动画由 <code>.wheel</code> 整体 <code>scale(0.68) rotate(-18deg)</code> → <code>scale(1) rotate(0)</code>，加上每片扇区 <code>--d: i * 42ms</code> 的错峰弹出（从 <code>scale(0.55) rotate(-28deg)</code> 归位），配合 <code>cubic-bezier(0.3, 1.5, 0.6, 1)</code> 带一点回弹。</li>
</ul>

<h3>拖拽惯性的数学</h3>
<p>角速度用「每帧位移 × 0.007」估算，写进 <code>rotationVelocity</code>。松手后每帧做两件事：先让 <code>targetRotation += rotationVelocity * (dt * 60)</code>，再让 <code>rotationVelocity *= Math.pow(0.88, dt * 60)</code>。乘以 <code>dt * 60</code> 是把一切换算成「60fps 下的等效帧数」，于是 120Hz 屏幕甩一下和 60Hz 屏幕甩一下转过的总角度一致，衰减曲线也一致（几何级数求和 <code>v * 60 * dt / (1 - 0.88)</code>）。<code>currentRotation</code> 不直接等于 <code>targetRotation</code>，而是每帧向目标逼近 <code>k = 1 - exp(-6 * dt)</code>，这是一阶指数平滑的帧率无关形式，既抹平了拖拽事件的抖动，也让惯性末端收得柔和。同样的形式还用在了视线平滑（<code>-9</code>）和转盘兴奋度（<code>-8</code>）上。</p>

<h3>取景、灯光与材质兜底</h3>
<p>相机 FOV 固定 28°，位置不写死：模型加载后把所有网格的包围盒并起来得到 <code>top / bottom / centerX / halfWidth</code>，<code>fitCamera</code> 取垂直方向所需距离 <code>halfHeight / tan(fov/2)</code> 与水平方向所需距离 <code>halfWidth / (tan(fov/2) * aspect)</code> 的较大值再乘 1.02，<code>near = max(0.2, distance - 1.6)</code>、<code>far = distance + 4</code>，并且把上边界额外抬高 0.15、下边界再放 0.03，给起跳和裙摆留出空气。换设备或侧栏宽度变化时只重算距离，不重建相机。</p>
<p>灯光是四盏：<code>HemisphereLight(0xfff6ee, 0x8f9bb8, 1.15)</code> 打底，暖白主光 <code>DirectionalLight(0xfff8f0, 2.1)</code> 位于 (1.2, 2.4, 3.2)，冷色补光 (0xcfe0ff, 0.75) 在左前下方，白色轮廓光 (1.3) 在右后上方勾边；没有阴影贴图，脚下软阴影是假的。为了让贴图烘焙的 PBR 材质在不同光照下不显得塑料，遍历 <code>SkinnedMesh</code> 时统一把 <code>roughness</code> 抬到不低于 0.82、<code>metalness</code> 归零，并设 <code>frustumCulled = false</code>——蒙皮网格的包围球是按静止姿态算的，不关掉视锥剔除，抬腿或转圈时可能整只消失。</p>

<h3>蒙皮权重实测：为什么动作幅度要克制</h3>
<p>解码 GLB 里的 <code>JOINTS_0</code> / <code>WEIGHTS_0</code> 后统计每个关节影响到的顶点数，可以看到这套蒙皮的「性格」：</p>
<table>
  <thead><tr><th>关节</th><th>影响顶点数</th><th>平均权重</th><th>最大权重</th></tr></thead>
  <tbody>
    <tr><td><code>chest</code></td><td>105,004</td><td>0.198</td><td>0.868</td></tr>
    <tr><td><code>hairR</code> / <code>hairL</code></td><td>92,106 / 86,396</td><td>0.420 / 0.422</td><td>0.993 / 0.970</td></tr>
    <tr><td><code>head</code></td><td>72,495</td><td>0.510</td><td>1.000</td></tr>
    <tr><td><code>upperArmR</code> / <code>upperArmL</code></td><td>25,822 / 24,723</td><td>0.153 / 0.142</td><td>0.586 / 0.608</td></tr>
    <tr><td><code>lowerArmL</code> / <code>lowerArmR</code></td><td>23,026 / 20,090</td><td>0.129 / 0.188</td><td>0.495 / 0.509</td></tr>
    <tr><td><code>handL</code> / <code>handR</code></td><td>754 / 228</td><td>0.016 / 0.028</td><td>0.086 / 0.094</td></tr>
    <tr><td><code>upperLegL/R</code>、<code>lowerLegL/R</code></td><td>3,259 / 2,955 / 4,617 / 5,012</td><td>0.848 ~ 0.967</td><td>1.000</td></tr>
  </tbody>
</table>
<p>躯干和头发占了绝大多数顶点，手臂骨的权重被身体平滑稀释（平均只有 0.13~0.19，最大约 0.6），手骨几乎只是占位（每个顶点平均权重不到 0.03）；腿骨则是硬绑定（平均 0.85 以上）。这正好解释了动画的两条约束：一是「双臂锁定」——手臂不单独做大幅动作，只会随呼吸、微笑、转圈、卖萌做 ±12°~27° 级别的外展，幅度太大时水手服肩部就会被扯出折痕；二是腿骨只在「踢腿」里驱动，空闲层绝不碰腿，否则双腿会离开脚底阴影的位置。权重分布是模型性质，动画角度的上限就得迁就它。</p>

<h2>代码讲解</h2>

<h3>1. 预取与缓存：<code>src/utils/vrmPreload.ts</code></h3>
<p>模块只做两件事：把模型下载成「可共享、失败可重试」的 Promise，以及在空闲时把 Viewer 的 chunk 提前 import 进来。注意 <code>VRM_URL</code> 虽然还叫 VRM，实际指向的是 GLB；<code>CHARACTER_URL</code>、<code>preloadCharacterModel</code> 只是保留的兼容别名，<code>main.ts</code> 的调用名不用改。</p>
<pre><code class="language-ts">export const VRM_URL = new URL('/src/assets/3D/loli_web.glb', import.meta.url).href
export const CHARACTER_URL = VRM_URL
let bufferPromise: Promise&lt;ArrayBuffer&gt; | null = null

export function preloadVrmModel(): Promise&lt;ArrayBuffer&gt; {
  if (!bufferPromise) {
    bufferPromise = fetch(VRM_URL, { priority: 'low' } as RequestInit).then((res) =&gt; {
      if (!res.ok) throw new Error(\`模型下载失败：HTTP \${res.status}\`)
      return res.arrayBuffer()
    })
    // 失败时清空缓存，允许后续（如 Viewer 挂载时）重新尝试下载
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
<p>三个细节值得说：fetch 不参与 <code>window.load</code> 的判定，所以预取不会拖长 <code>index.html</code> 里那套加载遮罩的等待；<code>priority: 'low'</code> 让浏览器把关键 CSS/JS 排在前面；失败时 <code>catch</code> 里清掉缓存而不是把 rejected Promise 留在模块里，于是 Viewer 挂载时再调一次 <code>preloadVrmModel()</code> 可以真正重试。<code>requestIdleCallback</code> 的 <code>timeout: 3000</code> 保证主线程再忙也会在 3 秒内排上，缺这个 API 的浏览器退回 1.5 秒的 setTimeout。</p>

<h3>2. 懒挂载：<code>src/components/Footer.vue</code></h3>
<p>Footer 不静态导入 Viewer，而是声明异步组件 + 一段只触发一次的观察逻辑。<code>viewerZone</code> 绑在包住 <code>&lt;VRoidViewer v-if="showViewer" /&gt;</code> 的包装 div 上——观察对象必须是这个始终存在的包装层，不能是 <code>v-if</code> 里的组件本身，否则没有可观察的目标。</p>
<pre><code class="language-js">const VRoidViewer = defineAsyncComponent(() =&gt; import('./VRoidViewer.vue'))

const viewerZone = ref(null)
const showViewer = ref(false)
let viewerObserver = null

onMounted(() =&gt; {
  if (!viewerZone.value) return
  viewerObserver = new IntersectionObserver((entries) =&gt; {
    entries.forEach((entry) =&gt; {
      if (entry.isIntersecting) {
        showViewer.value = true
        viewerObserver?.disconnect()
      }
    })
  }, { rootMargin: '400px 0px' })
  viewerObserver.observe(viewerZone.value)
  // …友情链接跑马灯的初始化
})

onBeforeUnmount(() =&gt; {
  viewerObserver?.disconnect()
  viewerObserver = null
})</code></pre>
<p><code>rootMargin: '400px 0px'</code> 把触发线提前到页脚上方 400px：用户还在 Projects / Contact 区域时组件就挂载了，等真的看到角色，场景和首帧早就算完了。触发后 <code>disconnect()</code>，之后滚来滚去也不会重复挂载；卸载时再断一次以防 Footer 在触发前就被销毁。同一文件里还有一条给友情链接用的 rAF 跑马灯（<code>MARQUEE_SPEED = 45</code> px/s，<code>translate3d(-(offset % setW))</code> 取模循环、悬停暂停、<code>prefers-reduced-motion</code> 下改为手动横向滚动），它和角色互不干扰，只是共用同一个挂载周期。</p>

<h3>3. 并行入口：<code>src/main.ts</code></h3>
<p><code>main.ts</code> 在创建应用之前就发起两条预取：</p>
<blockquote><code>import { preloadVrmModel, prefetchViewerChunk } from './utils/vrmPreload'</code><br><code>preloadVrmModel()</code><br><code>prefetchViewerChunk()</code></blockquote>
<p>两行都「发射后不管」，没有 <code>await</code>、没有错误处理：<code>preloadVrmModel()</code> 每次调用返回同一个 Promise，任何失败都留给 Viewer 挂载时重新发起。紧接着就是主题类 <code>applyThemeClass</code>——它在 <code>html</code> 上维护 <code>theme-day</code> / <code>theme-night</code>，并监听 <code>prefers-color-scheme</code> 的变化，和默认深色背景里的星月插画共用同一套昼夜语义。这个顺序让模型下载和首屏资源真正并行，而 <code>#loadback</code> 黑底遮罩在整个等待期间都盖在最上层。</p>

<h3>4. 解析与场景层级：<code>VRoidViewer.vue</code></h3>
<p>加载入口只有一条路径：拿缓存的 <code>ArrayBuffer</code>，交给 <code>GLTFLoader.parse</code>，成功回调里在 <code>disposed</code> 守卫之后进入 <code>handleModelLoaded</code>；解析器抛同步异常、异步失败、Promise 拒绝三种错误都汇到 <code>handleModelError</code>。</p>
<pre><code class="language-js">function loadModel() {
  const loader = new GLTFLoader()
  preloadVrmModel()
    .then((buffer) =&gt; {
      if (disposed) return
      try {
        loader.parse(buffer, '', (gltf) =&gt; {
          if (disposed) return
          try {
            handleModelLoaded(gltf)
          } catch (err) {
            handleModelError(err)
          }
        }, handleModelError)
      } catch (err) {
        handleModelError(err)
      }
    }).catch((err) =&gt; { if (!disposed) handleModelError(err) })
}
// 层级：modelRoot(升降) → squashGroup(挤压拉伸) → spinGroup(拖拽旋转 + 转圈偏航) → gltf.scene
modelRoot = new THREE.Group()
squashGroup = new THREE.Group()
spinGroup = new THREE.Group()
modelRoot.add(squashGroup)
squashGroup.add(spinGroup)
spinGroup.add(mixerRoot)
scene.add(modelRoot)</code></pre>
<p><code>disposed</code> 守卫在每个异步边界上都要检查一次：组件可能在下载过程中就被卸载（比如路由切走），此时回调里的任何操作都会碰已释放的渲染器。层级拆成三组是为了让「先后与叠加」互不干扰：垂直位移、体积缩放、偏航旋转互不覆盖，各自只改自己那一层的属性，所以跳跃时的挤压和拖拽旋转可以同时发生。</p>

<h3>5. 骨骼静止姿态与模型空间换算</h3>
<p>遍历 <code>gltf.scene</code>，只收集 <code>BONE_NAMES</code> 白名单里的 27 根骨（模型里多余的节点不管，缺的骨在求值时跳过），同时对每个 <code>SkinnedMesh</code> 记录 <code>blink</code> / <code>smile</code> 在 <code>morphTargetDictionary</code> 里的索引，并统一调高粗糙度。</p>
<pre><code class="language-js">// 收集骨骼静止姿态（模型空间四元数），供世界轴旋转换算
mixerRoot.traverse((obj) =&gt; {
  if (obj.isBone &amp;&amp; BONE_NAMES.includes(obj.name)) {
    const B = new THREE.Quaternion()
    obj.getWorldQuaternion(B)
    rests[obj.name] = {
      node: obj,
      rest: obj.quaternion.clone(),
      B,
      conjB: B.clone().invert(),
    }
  }
  if (obj.isSkinnedMesh) {
    obj.frustumCulled = false
    const dict = obj.morphTargetDictionary
    if (dict) {
      if (dict.blink !== undefined) morphEyes.push({ mesh: obj, index: dict.blink })
      if (dict.smile !== undefined) morphMouth.push({ mesh: obj, index: dict.smile })
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
    mats.forEach((mat) =&gt; {
      if (!mat) return
      if ('roughness' in mat) mat.roughness = Math.max(mat.roughness, 0.82)
      if ('metalness' in mat) mat.metalness = 0
    })
  }
})</code></pre>
<p>真正把角度变成四元数的是 <code>applyPose</code>，每帧在三个轴向上各做一次 <code>setFromAxisAngle</code>，按 X→Y→Z 顺序相乘得到模型空间旋转 <code>R</code>，再做 <code>conjB · R · B</code> 的相似变换并乘回静止姿态：</p>
<pre><code class="language-js">function applyPose(acc) {
  for (let i = 0; i &lt; NB; i++) {
    const r = rests[BONE_NAMES[i]]
    if (!r) continue
    const rx = acc.b[i * 3]
    const ry = acc.b[i * 3 + 1]
    const rz = acc.b[i * 3 + 2]
    if (rx === 0 &amp;&amp; ry === 0 &amp;&amp; rz === 0) {
      r.node.quaternion.copy(r.rest)
      continue
    }
    // 模型空间旋转 R 换算成骨骼局部增量：L = B⁻¹ · R · B
    _qx.setFromAxisAngle(AX, rx)
    _qy.setFromAxisAngle(AY, ry)
    _qz.setFromAxisAngle(AZ, rz)
    _qR.copy(_qx).multiply(_qy).multiply(_qz)
    _qL.copy(r.conjB).multiply(_qR).multiply(r.B)
    r.node.quaternion.copy(r.rest).multiply(_qL)
  }
}</code></pre>
<p>注意 <code>B</code> 是在 <code>mixerRoot.updateMatrixWorld(true)</code> 之后取的，此时 <code>mixerRoot</code> 还没有被挂进任何带旋转的 Group（三组都是单位变换），所以「世界四元数」就等于模型空间朝向。之后无论 <code>spinGroup</code> 怎么转，<code>B</code> 都保持静止参考系不变——这是这套换算成立的前提。</p>

<h3>6. 每帧求值：<code>evaluateFrame</code></h3>
<p>这是动画系统的总装线：更新视线与转盘兴奋度 → 推进并回收动作层 → 采样空闲层并累加所有层 → 更新拖拽惯性 → 写入骨骼、形态键、根节点变换。末尾的惯性代码就是前面「拖拽惯性」一节的实现，<code>Math.pow(0.88, dt * 60)</code> 与 <code>1 - Math.exp(-6 * dt)</code> 两处都是帧率无关写法。</p>
<pre><code class="language-js">function evaluateFrame(dt) {
  updateLookTargets(dt)
  updateActionLayers(dt)

  idleLayer.sampleFn(time, dt, idleLayer)
  const acc = accOut
  acc.reset()
  accumInto(acc, idleLayer.out, 1)
  let spinYaw = 0
  for (const L of actionLayers) {
    L.sampleFn(L.t, dt, L)
    accumInto(acc, L.out, L.weight)
    if (L.spin &amp;&amp; !L.fading) spinYaw += L.out.ex.yaw
  }

  // 拖拽旋转与惯性（松手后按 0.88/帧 衰减甩动）
  if (!isDragging &amp;&amp; Math.abs(rotationVelocity) &gt; 0.0004) {
    targetRotation += rotationVelocity * (dt * 60)
  }
  rotationVelocity *= Math.pow(0.88, dt * 60)
  if (Math.abs(rotationVelocity) &lt; 0.0004) rotationVelocity = 0
  const rk = dt &gt; 0 ? 1 - Math.exp(-6 * dt) : 1
  currentRotation += (targetRotation - currentRotation) * rk

  applyPose(acc)
  applyMorphs(acc)
  applyRoot(acc, spinYaw)
}</code></pre>
<p>三个 apply 的分工：<code>applyPose</code> 写 27 根骨；<code>applyMorphs</code> 把 <code>smile</code> 与 <code>blink</code> 钳到 <code>[0,1]</code> 后写进形态键数组；<code>applyRoot</code> 写 <code>modelRoot.position.y</code>、<code>squashGroup.scale</code>、<code>spinGroup.rotation.y = currentRotation + spinYaw</code>，并同步脚下阴影的缩放与不透明度。<code>dt = 0</code> 时 <code>rk</code> 取 1、<code>updateLookTargets</code> 里阻尼系数取 0，保证首帧 <code>evaluateFrame(0)</code> 是纯确定性的初始化。事件处理里 <code>lookTargetX / pointerTargetX</code> 只存目标值，平滑一律在这里做——和「事件里只改目标、渲染循环里统一阻尼」的思路一致，鼠标晃得再快也不会抖动。</p>

<h3>7. 尾巴的行波与眨眼时钟</h3>
<p>空闲层里最能体现「程序化」两字的，是尾巴的相位滞后和眨眼的独立时钟。尾巴每节共享同一个角速度 <code>1.9 * tSpeed</code>，但相位依次错开 <code>0.55</code> rad，振幅从第一节的 0.065 递增到第五节的 0.145，因此弯曲波从根部向尾尖传递，看起来像有惯性；转盘打开时 <code>excite</code> 把速度提高 35%、振幅放大 1.9 倍。落到 <code>sampleIdle</code> 里只有几行：令 <code>ph = t * 1.9 * tSpeed - k * 0.55</code>、<code>tAmp = m * (1 + excite * 0.9)</code>，对 <code>k = 1..5</code> 的每一节执行 <code>o.add('tail' + k, 0, Math.sin(ph) * (0.045 + k * 0.020) * tAmp, Math.sin(ph * 0.7 + 1.0) * 0.012 * k * m)</code>——第二个旋转分量带 <code>0.7</code> 倍频与固定相位差，给尾巴加一点侧向甩动；随后 <code>updateBlinkClock(dt)</code> 推进眨眼状态机并写入 <code>o.ex.autoBlink</code>，<code>rootY</code> 最后合成 <code>br * 0.0035 + Math.sin(t * 1.1) * 0.0015 * m + excite * 0.004 * Math.abs(Math.sin(t * 3.4))</code>。</p>
<p>尾巴之外，头发、丝带、裙摆用的是另一组更慢、更小的正弦（<code>hairL / hairR</code> 共享 <code>lag = Math.sin(t * 1.1 - 1.0) * m</code> 的 0.028 倍，<code>ribbon</code> 带 <code>-0.05 + Math.sin(t * 1.6) * 0.04 * m + 0.05 * excite</code> 的静息角与兴奋抬升，<code>skirt</code> 以 0.62 rad/s 轻摆），<code>rootY</code> 则合成了呼吸起伏、慢速浮动与转盘打开时的高频小跳。</p>
<p>眨眼不依赖时间取模，而是一个小状态机：<code>blinkCountdown</code> 倒数到 0 后进入 <code>blinkActive</code>，<code>blinkTimer</code> 走完 0.17 秒的 0→1→0（0~38% 上升、38%~52% 保持闭眼、之后回落），结束时掷骰子：有 16% 概率把 <code>doubleBlink</code> 置真并把倒计时设成 0.24 秒，否则随机 2.4~5.6 秒。第一次初始化时 <code>blinkCountdown = 1.2 + Math.random() * 1.8</code>，避免一加载就眨眼。耳朵抖动用的是同一套「倒数 → 单次脉冲」结构。</p>

<h3>8. 动作转盘的几何生成与交互状态</h3>
<p><code>buildWheelGeometry()</code> 在模块加载时执行一次，把每个动作的 <code>clip</code>（CSS 多边形）、<code>rim</code>（SVG 路径）和图标锚点 <code>mx / my</code> 直接写回 <code>ACTIONS</code> 数组，模板里只做绑定，运行时零计算：</p>
<pre><code class="language-js">function polar(r, deg) {
  const a = deg * D
  return [WHEEL_C + r * Math.cos(a), WHEEL_C + r * Math.sin(a)]
}

function buildWheelGeometry() {
  const SEG = 12
  ACTIONS.forEach((a, i) =&gt; {
    const mid = -90 + i * 72
    const span = 72 - WHEEL_GAP
    const a0 = mid - span / 2
    const a1 = mid + span / 2
    a.mid = mid
    const pts = []
    for (let k = 0; k &lt;= SEG; k++) pts.push(polar(WHEEL_R, a0 + (span * k) / SEG))
    for (let k = SEG; k &gt;= 0; k--) pts.push(polar(WHEEL_R0, a0 + (span * k) / SEG))
    a.clip = \`polygon(\${pts.map((p) =&gt; \`\${p[0].toFixed(2)}px \${p[1].toFixed(2)}px\`).join(', ')})\`
    const [ox0, oy0] = polar(WHEEL_R, a0)
    const [ox1, oy1] = polar(WHEEL_R, a1)
    const [ix1, iy1] = polar(WHEEL_R0, a1)
    const [ix0, iy0] = polar(WHEEL_R0, a0)
    a.rim = \`M\${ox0.toFixed(2)} \${oy0.toFixed(2)} A\${WHEEL_R} \${WHEEL_R} 0 0 1 \${ox1.toFixed(2)} \${oy1.toFixed(2)} \` +
      \`L\${ix1.toFixed(2)} \${iy1.toFixed(2)} A\${WHEEL_R0} \${WHEEL_R0} 0 0 0 \${ix0.toFixed(2)} \${iy0.toFixed(2)} Z\`
    const rm = (WHEEL_R + WHEEL_R0) / 2 - 1
    const rad = mid * D
    a.mx = WHEEL_C + Math.cos(rad) * rm
    a.my = WHEEL_C + Math.sin(rad) * rm
  })
}
buildWheelGeometry()</code></pre>
<p>屏幕坐标 Y 轴向下，<code>polar</code> 用 <code>sin</code> 直接换算，于是角度 <code>-90°</code> 落在正上方（12 点），之后每 +72° 顺时针一片。模板里 <code>ACTIONS</code> 同时喂给三处：<code>&lt;button class="sector"&gt;</code>（带 <code>--mx</code>、<code>--my</code>、<code>--d</code> 变量）、<code>&lt;svg class="wheel-rim"&gt;</code> 里的 <code>rim</code> 描边、以及中心 <code>.hub</code> 上显示的 <code>hoverIndex &gt;= 0 ? ACTIONS[hoverIndex].label : '动作'</code>。悬停经 <code>onSectorEnter / onSectorLeave</code> 和 <code>@focus / @blur</code> 共用同一套逻辑，所以键盘 Tab 与鼠标悬停得到完全一致的预览反馈；<code>chooseAction(id)</code> 先 <code>closeWheel()</code> 再 <code>playAction(id)</code>，而 <code>onWindowPointerDown</code> 以捕获阶段挂在 <code>window</code> 上，点在转盘外任意位置都会收起。</p>

<h3>9. 彻底销毁：<code>onBeforeUnmount</code></h3>
<p>递归调用的页面里，WebGL 上下文是最容易被泄漏的东西。卸载钩子按「先断引用、再断事件、最后断资源」的顺序把所有东西拆干净，并把所有模块级变量复位成初始状态：</p>
<pre><code class="language-js">onBeforeUnmount(() =&gt; {
  disposed = true
  if (animationId) cancelAnimationFrame(animationId)
  clearTimeout(captionTimer)
  window.removeEventListener('pointerdown', onWindowPointerDown, true)
  resizeObserver?.disconnect(); resizeObserver = null
  viewObserver?.disconnect(); viewObserver = null
  removeCanvasControls()
  removeDebugApi()
  if (modelRoot && scene) {
    scene.remove(modelRoot)
    modelRoot.traverse((obj) =&gt; {
      if (!obj.isMesh) return
      obj.geometry?.dispose()
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      for (const mat of mats) {
        if (!mat) continue
        mat.map?.dispose()
        mat.dispose()
      }
    })
    modelRoot = null
  }
  // …同样释放 shadowMesh / shadowMat（含 CanvasTexture）
  if (renderer) {
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
    renderer = null
  }
  // …scene / camera / rests / morphEyes / morphMouth / actionLayers 复位
})</code></pre>
<p>几个顺序上的讲究：先 <code>cancelAnimationFrame</code> 防止循环在资源释放后还跑一帧；<code>renderer.forceContextLoss()</code> 必须显式调用，因为浏览器对 WebGL 上下文数量有上限（常见 16 个），只 <code>dispose()</code> 在 SPA 反复进出时迟早会耗尽；阴影用的是 <code>CanvasTexture</code>，它的 <code>dispose</code> 不会自动发生，要连同材质一起手动释放；最后清空 <code>rests</code>、形态键数组与动作层数组，下次挂载时所有状态从零开始。这一套和 <code>setupCanvasControls</code> 里 <code>canvasHandlers</code> 保存的六个 handler 引用（<code>pointerdown/move/up/cancel/enter/leave</code>）的对称移除一起，构成了这个组件的完整生命周期管理。</p>`;export{e as default};
