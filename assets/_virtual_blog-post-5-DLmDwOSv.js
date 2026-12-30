const e=`<p>作品集的背景不是一张图片，而是一块常驻页面最底层、尺寸等于视口的 Canvas。它随主题在「晨曦湖岸」与「银河夜」之间切换，本文先拆解浅色的白昼版本：粉蓝交融的天空、会互相遮挡的云、带发光叶脉的叶片，以及一片能被指尖压出凹痕、按住划出沟线又慢慢愈合的湖面。整幅画面全部由 <code>src/components/ArtBackground.vue</code> 在离屏画布上程序化烘焙，仓库里没有任何一张背景素材。</p>

<h2>实现效果</h2>

<h3>一块常驻最底层的画布</h3>
<p><code>src/App.vue</code> 在根节点渲染艺术背景：<code>&lt;ArtBackground :particle-count="isDark ? 120 : 60" :connect-distance="isDark ? 150 : 100" :is-dark="isDark" /&gt;</code>。组件本身只输出一个 <code>aria-hidden="true"</code> 的 <code>&lt;canvas class="particle-canvas"&gt;</code>，样式是固定定位铺满视口、<code>z-index: -1</code>、<code>pointer-events: none</code>，并带 0.5s 的透明度过渡。正因为画布不接触指针，所有交互事件都直接监听在 <code>window</code> 上（<code>mousemove/mousedown/mouseup/mouseleave</code> 与 <code>touchstart/touchmove/touchend</code>）。</p>
<p>浅色主题下页面内容浮在画布上方，你看到的是：天空、云、叶片、湖面四层静态或半静态的画面，加上少量持续运动的光点与涟漪，以及始终跟随指针的水面反馈。</p>

<h3>天空：粉蓝交融的晨曦</h3>
<ul>
  <li>天空占据画布上方 74%：纵向渐变 <code>#cfe6fb → #e2e6fb（0.38）→ #fbdcea（0.72）→ #fdeaf1</code>，即浅蓝过渡到淡紫白再到浅粉。</li>
  <li>叠 6 团大色晕（<code>wash</code>）：半径约为视口短边的 0.42～0.66 倍，蓝粉交替、位置错开，让两种颜色在画面上互相渗透而不是一条直线分界。</li>
  <li>再铺一道斜向薄雾：从左上 <code>(0, 0)</code> 到 <code>(w, 0.7h)</code> 的「浅蓝 0.28 → 透明 → 浅粉 0.28」线性渐变。</li>
  <li>晨光位于 <code>(0.78w, 0.17h)</code>，半径 <code>0.42 × min(w, h)</code>，柔白偏暖的三段径向渐变；这个坐标与深色模式的满月完全一致，是刻意保留的昼夜呼应。</li>
</ul>

<h3>云：九朵云按远近互相遮挡</h3>
<p>浅色模式下恒定 9 朵云（减弱动效时 6 朵），从 6 组浅蓝 / 浅粉 / 蓝粉交融的渐变（<code>CLOUD_TINTS</code>）里循环取色。每朵云带一个 <code>depth ∈ (0, 1]</code>（第 i 朵为 <code>(i + rand(0, 0.8)) / cloudCount</code>），并且所有参数都由它推导：尺寸 <code>lerp(0.55, 1.3, depth) × clamp(cssW / 1440, 0.62, 1.25)</code>，横向速度 <code>lerp(5, 22, depth)</code> px/s，不透明度 <code>lerp(0.7, 0.96, depth)</code>。绘制前按 <code>depth</code> 升序排序，用 <code>source-over</code> 依次贴图——近处的云更大、更实，会实打实盖住远处的云；云底还有 ±5px 的缓慢上下浮动（<code>sin(time * 0.18 + bob) * 5</code>）。</p>
<p>每朵云是一张 760×340 的预烘焙贴图，形状由 11～15 个大云包、5～7 个顶层小云包和一片椭圆云底组成，配色是「上浅下深」的纵向渐变，再加上左上方的受光。</p>

<h3>叶片：发光叶脉在空中翻转</h3>
<p>叶片数量按宽度取 <code>clamp(cssW / 90, 10, 20)</code>，1440 宽时是 16 片；4 组配色（<code>LEAF_TINTS</code>，两粉两蓝），叶脉色比叶身深一档。每片叶子：</p>
<ul>
  <li>以 26～74 px/s 的横向速度、16～48 px/s 的下落速度斜飘，并叠加 <code>sin(sway) * 22</code> 与 <code>cos(sway * 0.8) * 12</code> 的摇曳偏移；</li>
  <li>自转速度 ±1.1 rad/s，翻转速度 0.9～2.4 rad/s（正负随机），绘制时横向按 <code>cos(flip)</code> 压缩；</li>
  <li>飘出右缘或下缘后重新入场：55% 概率从左侧、45% 概率从上缘；</li>
  <li>指针靠近时被推开（速度分量 <code>kx/ky</code> 按 1.6/s 的阻尼回落），离开指针后又回到正常风速。</li>
</ul>

<h3>湖面与指尖：一组可感知的反馈</h3>
<p>湖面从画布高度 66% 处开始（<code>lakeTop = 0.66</code>）：一层带通透感的水色渐变（<code>rgba(255,248,251,0.88) → rgba(232,242,252,0.78) → rgba(208,232,246,0.82)</code>），在裁剪到湖面区域的范围内罩 3 团浅蓝 / 浅粉光晕和一道自右上（晨光方向）斜洒下来的浅色光带，然后是 6px 高的水平线微光与 7 条水平水纹带。湖面上还有 3 团半径 120～200px、透明度仅 0.05～0.09 的粼光慢慢漂移、按正弦呼吸；以及偶发的「雨滴」涟漪（第一滴在 6～10 秒后，之后每 8～14 秒一次，超过 8 个时丢弃最旧的）。</p>
<p>指针交互全部围绕「指尖按入水面」这个隐喻设计：</p>
<table>
  <thead>
    <tr><th>指针动作</th><th>视觉反馈</th><th>关键参数</th></tr>
  </thead>
  <tbody>
    <tr><td>移入窗口</td><td>一个短促的回拢圈（<code>pressPulse</code>）</td><td>寿命 0.34s，半径 6px → 26px 并淡出；最多 4 个</td></tr>
    <tr><td>悬停移动</td><td>跟随指针的凹痕暗斑 + 一圈细亮环</td><td>凹痕直径 <code>30 + 速度 × 0.035</code>px，亮环 <code>34 + 速度 × 0.045</code>px</td></tr>
    <tr><td>按住</td><td>凹痕与亮环变大、变实</td><td>凹痕 +18px、亮环 +20px，不透明度各 +0.28 / +0.3</td></tr>
    <tr><td>按住拖动</td><td>留下划痕：深色沟线 + 亮色切光</td><td>点距 ≥ 6px，单条最多 160 点，最多 3 条；松手后 1s 愈合</td></tr>
    <tr><td>指针靠近</td><td>浮尘与叶片被推开</td><td>浮尘半径 64px、叶片半径 115.2px；按住时半径 ×1.5、强度 ×2.2</td></tr>
    <tr><td>静置</td><td>湖面偶尔落下「雨滴」涟漪</td><td>间隔 8～14s，最大半径 <code>min(w, h) × 0.2～0.3</code></td></tr>
  </tbody>
</table>
<p>另外，约 30 颗浮尘（首页浅色传入 <code>particleCount = 60</code>，乘 0.5 后夹在 20～46 之间）在画面上半部缓慢上浮，颜色取自 5 色 <code>MOTE_COLORS</code>，每颗都画一层柔光加一个实心小亮核，亮度随时间脉动。</p>

<h2>技术 / 设计 / 架构要点</h2>

<p>整块背景是一个单画布、多图层的 2D 渲染器，每帧的绘制顺序与合成模式如下：</p>
<table>
  <thead>
    <tr><th>#</th><th>图层</th><th>来源</th><th>合成模式</th><th>每帧开销</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>天空 + 湖面（<code>lightSky</code>）</td><td>全幅离屏画布，场景重建时烘焙一次</td><td><code>source-over</code></td><td>1 次 <code>drawImage</code></td></tr>
    <tr><td>2</td><td>云</td><td>9 张 760×340 贴图（按配色 + 种子缓存）</td><td><code>source-over</code>，按 depth 升序</td><td>9 次</td></tr>
    <tr><td>3</td><td>叶片</td><td>10～20 张 160×160 贴图</td><td><code>source-over</code></td><td>≤ 20 次</td></tr>
    <tr><td>4</td><td>湖面粼光</td><td><code>glowSprite(color)</code> 缓存</td><td><code>lighter</code></td><td>3 次</td></tr>
    <tr><td>5</td><td>浮尘</td><td><code>glowSprite</code> + 实心圆</td><td><code>lighter</code></td><td>约 60 次</td></tr>
    <tr><td>6</td><td>雨滴涟漪</td><td><code>ringSprite('#d89a4e')</code> + 柔光</td><td><code>lighter</code></td><td>约 8 组</td></tr>
    <tr><td>7</td><td>凹痕、划痕暗部</td><td><code>dentSprite()</code> + 折线路径</td><td><code>source-over</code></td><td>常数</td></tr>
    <tr><td>8</td><td>划痕亮部、亮环、回拢圈</td><td><code>dimpleRimSprite()</code> / <code>ringSprite</code></td><td><code>lighter</code></td><td>常数</td></tr>
  </tbody>
</table>

<ul>
  <li><strong>零图片素材</strong>：云、叶、水波环、凹痕、亮环全部是「创建离屏 canvas → 画径向/线性渐变或贝塞尔路径 → 存进 <code>Map</code> 缓存」。没有网络请求，也没有解码开销。</li>
  <li><strong>烘焙一次，每帧只贴图</strong>：最贵的静态画面（天空 + 6 团大色晕 + 湖面 + 光带 + 水纹带）只在 <code>buildLightSky()</code> 里画一次；每帧只做一次全幅 <code>drawImage</code> 加若干小贴图。</li>
  <li><strong>贴图缓存跨重建复用</strong>：<code>spriteCache / cloudCache / leafCache</code> 是模块级 <code>Map</code>，键由颜色、尺寸、种子拼成（如 <code>cloud:\${top}:\${bottom}:\${seed}</code>）。窗口缩放会重跑 <code>buildLight()</code>，但云和叶片的贴图直接命中缓存，不会重画。</li>
  <li><strong>一个 <code>depth</code> 驱动全部远近参数</strong>：尺寸、速度、透明度都写成 <code>depth</code> 的线性插值，云的遮挡顺序直接由它排序，避免了多套互相对不上的「层级」字段。</li>
  <li><strong>DPR 感知但有上限</strong>：<code>dpr = Math.min(devicePixelRatio || 1, 1.75)</code>，离屏静态层与主画布都按物理像素分配，静态层靠 <code>setTransform(dpr, 0, 0, dpr, 0, 0)</code> 继续用 CSS 像素坐标作画，高分屏不糊，又不会在 3x 屏上把像素量翻三倍。</li>
  <li><strong>随机性的两套来源</strong>：云和叶片的形状用「种子 + 线性同余」自带的 <code>rnd()</code>（<code>sd = (sd * 16807) % 2147483647</code>），保证同一张缓存贴图每次画出来一致；位置、速度这类运动参数则用 <code>Math.random()</code>，每次进入页面构图略有不同。</li>
  <li><strong>主题切换</strong>：<code>watch(() =&gt; props.isDark)</code> 先把 <code>isSwitching</code> 置真、画布透明度设 0，260ms 后重建场景再淡入；切到浅色是同步烘焙，立即亮出。</li>
  <li><strong>窗口缩放</strong>：140ms 防抖，期间旧画布内容保留；重建时 <code>initCanvas()</code> 重设物理尺寸，<code>rebuildScene()</code> 按当前主题重跑 <code>buildLight()</code> 或 <code>buildDark()</code>。</li>
  <li><strong>页面隐藏时</strong>：<code>animate()</code> 里 <code>if (document.hidden) return</code> 直接跳过更新与绘制（rAF 仍在排队，回到前台自动续上），没有额外的 <code>visibilitychange</code> 监听。</li>
  <li><strong>沿用旧接口</strong>：<code>particleCount</code> 与 <code>connectDistance</code> 是早期「粒子连线」背景留下的 props。现在浅色模式只用到两处：<code>particleCount</code> 决定浮尘数量，<code>connectDistance</code> 决定雨滴涟漪的最大半径倍率 <code>clamp(connectDistance / 100, 0.8, 1.4)</code>；深色模式不再引用它们。</li>
</ul>

<blockquote>
  <p>设计取舍：全部用 CPU 2D Canvas 而不是 WebGL，换来的是零依赖、低内存占用和无着色器编译风险；代价是每帧都要把整屏静态层重新贴一遍。因为这个背景的图层数量和像素填充都很可控，在 1.75 倍 DPR 上限下这个代价是值得的。早期版本用 <code>lighter</code> 叠白色软椭圆做云、用三片正弦山脊做远景，前者云一多就糊成白团，后者因观感简陋被删掉，最终都让位给了现在的贴图方案。</p>
</blockquote>

<h2>原理拆解</h2>

<h3>烘焙流水线：白模 → 上色 → 受光</h3>
<p><code>cloudSprite(top, bottom, seed)</code> 用的是 Canvas 2D 里很经典的三步合成，每一步都依赖一个 <code>globalCompositeOperation</code>：</p>
<ol>
  <li><strong>画白模</strong>：在透明画布上，把每个云包画成一颗 <code>rgba(255,255,255,1)</code> 的径向渐变，色标在 0.6 处仍保持 0.94、0.86 处跌到 0.42、1 处归零。这一步只产出「形状与透明度」，云包之间因为核心实、边缘软，重叠处能看出清晰的前后轮廓。</li>
  <li><strong><code>source-in</code> 上色</strong>：公式是 <code>结果 = 源像素 × 目标 alpha</code>。用一条纵向渐变铺满整张画布，只有原先云形不透明的区域会被保留，透明区域继续透明，于是白色云体整体染成「上浅下深」的指定配色，同时保留原有的半透明边缘。</li>
  <li><strong><code>source-atop</code> 受光</strong>：公式是 <code>结果 = 源像素 × 目标 alpha + 目标像素 × (1 − 源 alpha)</code>。每个云包在左上偏移 <code>(−0.28rx, −0.34rx)</code> 处补一团半径 <code>0.9rx</code>、白色 0.3 → 0 的柔光，光只会落在已有云体的地方，云外不会多出一圈光晕。</li>
</ol>
<p>叶片的贴图不需要着色，但用了同样的「一条路径画两遍」思路：先把 <code>shadowBlur = 9</code>、<code>lineWidth = 4.4</code>、透明度 0.46 的宽笔触画一遍作为柔光，再关掉阴影、用 <code>lineWidth = 1.5</code>、透明度 0.95 画一遍细亮芯。两次调用的是同一个 <code>veins()</code> 路径构造器，主脉与 5～6 对羽状侧脉的坐标只算一次。</p>

<h3>一个 depth 驱动伪 3D</h3>
<p>云的「远近」不是真正的 z 轴，而是三条映射同时生效：</p>
<ul>
  <li>视觉大小：<code>s = lerp(0.55, 1.3, depth)</code>（再乘视口宽度系数），越近越大；</li>
  <li>运动速度：<code>vx = lerp(5, 22, depth)</code> px/s，越近越快；</li>
  <li>不透明度：<code>alpha = lerp(0.7, 0.96, depth)</code>，越远越淡；</li>
  <li>遮挡顺序：<code>clouds.sort((a, b) =&gt; a.depth - b.depth)</code> 后按序用 <code>source-over</code> 绘制，近云后画，自然盖住远云。</li>
</ul>
<p>人的深度感知对「大小 + 速度 + 遮挡」这三样最敏感，所以只用一个归一化参数就能让 9 朵云看起来分布在不同的距离上。浮尘也用同样的手法：<code>depth = rand(0.3, 1)</code> 同时决定半径 <code>rand(0.8, 2.2) * depth + 0.4</code>、上浮速度 <code>−rand(4, 12) * depth</code> 与透明度 <code>rand(0.3, 0.66) * depth</code>。</p>

<h3>翻转为什么只需要一个 scale</h3>
<p>叶片在空中的翻面并没有做 3D 变换，而是让一个相位 <code>flip</code> 按 <code>flipSpeed</code> 匀速累加，绘制时取 <code>cs = Math.cos(flip)</code>，用 <code>|cs|</code> 作为横向缩放：<code>|cos|</code> 从 1 变到 0 再回到 1，叶片就像绕竖轴转了一整圈；<code>cos</code> 为负时横向缩放为负，相当于把贴图水平镜像，正好是「翻到背面」的效果。直接让缩放趋近 0 会让叶片在临界帧变成一条细线甚至消失，所以代码把幅度夹在 ±0.28 以内：</p>
<pre><code class="language-ts">const cs = Math.cos(lf.flip)
const squash = Math.abs(cs) &lt; 0.28 ? (cs &lt; 0 ? -0.28 : 0.28) : cs
x.scale(lf.size * squash, lf.size)</code></pre>
<p>被夹住之后，叶片在侧面角度会保持一条 28% 宽的窄片，翻转的节奏不变，但不会出现硬切或闪烁。</p>

<h3>指针推开：距离衰减 + 阻尼回归</h3>
<p>指针的原始坐标不会直接参与绘制，而是每帧向 <code>mouse.x/y</code> 做一次指数式平滑：<code>k = Math.min(1, 7 * dt)</code>，<code>smoothX += (mouse.x - smoothX) * k</code>。同时用平滑后的位移求出瞬时速度，再以 <code>Math.min(1, 8 * dt)</code> 平滑成 <code>smoothSpd</code>（上限 2600 px/s），这个速度只用来放大凹痕与亮环的直径——划得越快，水面被压开得越大。</p>
<p>推开的力学很简单：对半径 <code>R</code> 内每个对象，计算 <code>f = (1 − d / R) * strength * dt</code>，沿「指针 → 对象」方向把速度加上 <code>f</code>。越靠近指针 <code>f</code> 越大，出圈即不受影响。浮尘直接把 <code>f</code> 加到 <code>vx/vy</code>，之后每帧乘以 <code>1 − 2.6dt</code> 衰减；叶片把 <code>f * 6</code> 加到 <code>kx/ky</code>，衰减系数是 <code>1 − 1.6dt</code>。因为位置更新写的是「基础速度 + 偏移速度 + 摇曳项」，阻尼只会消掉偏移，叶片最终会回到原本的风速，而不是停下来。整个过程是单次遍历 <code>O(n)</code>，没有嵌套循环。</p>

<h3>凹痕和划痕的平滑与生命周期</h3>
<ul>
  <li><strong>凹痕圆</strong>由两张固定 128px 的贴图组成：<code>dentSprite()</code> 是 <code>rgba(37,84,96,0.4)</code> 中心的暗斑（在 <code>lighter</code> 之后切回 <code>source-over</code> 绘制，起「压暗水面」的作用），<code>dimpleRimSprite()</code> 是半径 <code>0.34n</code> 处两道同心线——宽 8px、<code>rgba(255,236,190,0.26)</code> 的柔边加宽 2.4px、<code>rgba(255,255,255,0.85)</code> 的亮线，放在 <code>lighter</code> 下画成高光。</li>
  <li><strong>划痕</strong>是点列：按下时 <code>beginScratch</code> 新建一条并放入起点；拖动中 <code>appendScratchPoint</code> 只在距上一点 ≥ 6px 时追加，达到 <code>SCRATCH_MAX_PTS = 160</code> 后标记 <code>done = true</code> 并另起一条；松手时 <code>sealScratch</code> 若发现不足 2 个点（只是点了一下）就整条丢弃，否则开始计时。只有 <code>done</code> 的划痕才会以 <code>1 / SCRATCH_LIFE</code>（1.0s）的速度掉血，因此按住不放时沟线一直清晰，松手后才用 <code>fade = clamp(life / maxLife, 0, 1)</code> 整体淡出。最多保留 3 条，超出时丢弃最旧的。</li>
  <li><strong>回拢圈</strong>（<code>pressPulse</code>）只记录位置和寿命，绘制时 <code>f = life / maxLife</code>，半径 <code>r = 6 + (1 − f) * 20</code>，再用 <code>size = r / 0.42</code> 去贴 <code>ringSprite</code>——因为贴图里最外圈波环正好位于 <code>0.42n</code> 处，这样换算能让波环的半径精确等于 <code>r</code>。雨滴涟漪同样用 <code>s = rp.r / 0.42</code> 定位，并额外旋转 <code>rp.seed</code>、纵向压扁 <code>0.9 + 0.1 * sin(rp.seed * 7)</code>，避免每个涟漪看起来都一模一样。</li>
</ul>

<h3>DPR 与静态层</h3>
<p><code>initCanvas()</code> 先取 <code>cssW/cssH</code>（<code>innerWidth/innerHeight</code>）和上限 1.75 的 <code>dpr</code>，然后把主画布物理尺寸设为 <code>round(cssW * dpr) × round(cssH * dpr)</code>，并 <code>setTransform(dpr, 0, 0, dpr, 0, 0)</code>，此后所有绘制都可以继续用 CSS 像素思考。<code>makeFullLayer()</code> 用同样的规则创建离屏全幅层，所以 <code>buildLightSky()</code> 的渐变按 CSS 像素描述、实际落在物理像素上；每帧再用 <code>drawImage(lightSky, 0, 0, cssW, cssH)</code> 以 CSS 尺寸贴回（主画布此时仍处在 dpr 变换中），结果是一比一映射，没有二次缩放。坐标换算上唯一要小心的是指针位置：鼠标事件的 <code>clientX/Y</code> 本来就是 CSS 像素，与主画布的逻辑坐标系一致，不需要乘 dpr。</p>

<h3>主题切换、缩放与可见性</h3>
<p>这三件事都落在组件生命周期里：</p>
<ul>
  <li><strong>切换主题</strong>：<code>isSwitching</code> 期间动画循环照常跑但不更新、不绘制；画布先淡出（0.5s 过渡），260ms 后重建场景。切到深色时若静态层还在后台分片烘焙，会先记住令牌等它完成再淡入（详见下篇）；切到浅色和「烘焙失败」的情况则立即恢复。</li>
  <li><strong>缩放</strong>：<code>handleResize</code> 用 140ms 防抖，避免拖拽窗口时反复重建；超时后 <code>initCanvas()</code>、<code>rebuildScene()</code>。</li>
  <li><strong>页面隐藏</strong>：<code>animate</code> 每帧第一件事判断 <code>document.hidden</code>，隐藏时只保留 rAF 预约，不推进 <code>time</code>、不衰减任何速度，回前台时因为 <code>dtMs</code> 被夹在 50ms 以内，也不会出现一次巨大的步进。</li>
</ul>

<h2>代码讲解</h2>

<h3>1. 云贴图：白模、上色、受光</h3>
<p><code>cloudSprite</code> 的完整骨架。先由种子生成一维随机序列，摆出 11～15 个沿正弦拱形分布的大云包（中间高两端低，压扁成椭圆），并用 5～7 个更小的云包叠出顶部起伏，最后用一个椭圆补平云底：</p>
<pre><code class="language-ts">let sd = seed * 9301 + 49297
const rnd = () => {
  sd = (sd * 16807) % 2147483647
  return sd / 2147483647
}
// puffs 已在前一步按正弦拱形摆好：11~15 个大云包 + 5~7 个顶层小云包
// 每个云包画成压扁的白色径向渐变（核心实、边缘软）
for (const [px, py, rx, ry] of puffs) {
  const g = x.createRadialGradient(px, py, 0, px, py, rx)
  g.addColorStop(0, 'rgba(255, 255, 255, 1)')
  g.addColorStop(0.6, 'rgba(255, 255, 255, 0.94)')
  g.addColorStop(0.86, 'rgba(255, 255, 255, 0.42)')
  g.addColorStop(1, 'rgba(255, 255, 255, 0)')
  x.save()
  x.translate(px, py)
  x.scale(1, ry / rx)
  x.translate(-px, -py)
  x.fillStyle = g
  x.beginPath()
  x.arc(px, py, rx, 0, Math.PI * 2)
  x.fill()
  x.restore()
}</code></pre>
<p>白模画完，接下来的两段合成决定了云的颜色和体积感。注意<code>source-in</code> 的渐变是「上浅下深」的 <code>top → bottom</code>，而 <code>source-atop</code> 的光源统一偏左上，让所有云包共享同一个受光方向：</p>
<pre><code class="language-ts">// 着色：只给已有的云形上色（source-in），上浅下深
x.globalCompositeOperation = 'source-in'
const tint = x.createLinearGradient(0, CLOUD_H * 0.1, 0, CLOUD_H * 0.95)
tint.addColorStop(0, top)
tint.addColorStop(1, bottom)
x.fillStyle = tint
x.fillRect(0, 0, CLOUD_W, CLOUD_H)

// 体积：左上受光的柔光（source-atop 只落在云上）
x.globalCompositeOperation = 'source-atop'
for (const [px, py, rx] of puffs) {
  const hx = px - rx * 0.28
  const hy = py - rx * 0.34
  const g = x.createRadialGradient(hx, hy, 0, hx, hy, rx * 0.9)
  g.addColorStop(0, 'rgba(255, 255, 255, 0.3)')
  g.addColorStop(1, 'rgba(255, 255, 255, 0)')
  x.fillStyle = g
  x.beginPath()
  x.arc(hx, hy, rx * 0.9, 0, Math.PI * 2)
  x.fill()
}
x.globalCompositeOperation = 'source-over'</code></pre>

<h3>2. 叶片贴图：一条叶脉路径画两遍</h3>
<p>叶形是一对闭合的贝塞尔曲线（叶尖朝上、略向 <code>bend</code> 偏移），叶身用横向渐变做出「两侧略深、中间通透」的半透明质感。真正让叶片有辨识度的是叶脉：主脉从叶柄弯向叶尖，两侧各伸出 5～6 条越往叶尖越短的侧脉，全部放进同一个 <code>veins()</code> 路径，先带阴影宽描、再关阴影细描：</p>
<pre><code class="language-ts">const veins = () => {
  x.beginPath()
  x.moveTo(0, L / 2)
  x.quadraticCurveTo(bend * L * 0.4, 0, bend * L, -L / 2)
  const pairs = 5 + Math.floor(rnd() * 2)
  for (let i = 0; i &lt; pairs; i++) {
    const t = 0.14 + (i / pairs) * 0.72
    const y0 = L / 2 - L * t
    const reach = Wd * 0.44 * (1 - t * 0.62)
    const rise = L * 0.12
    for (const sgn of [-1, 1]) {
      x.moveTo(bend * L * t * t, y0)
      x.quadraticCurveTo(sgn * reach * 0.55, y0 - rise * 0.35, sgn * reach, y0 - rise)
    }
  }
}
x.lineCap = 'round'
x.shadowColor = rgba(vein, 0.9)
x.shadowBlur = 9
x.strokeStyle = rgba(vein, 0.46)
x.lineWidth = 4.4
veins()
x.stroke()
x.shadowBlur = 0
x.strokeStyle = rgba(vein, 0.95)
x.lineWidth = 1.5
veins()
x.stroke()</code></pre>
<p>叶脉的发光只存在于烘焙阶段，运行时的每帧绘制完全没有阴影模糊——这是把「贵的效果」压进一次性贴图的典型做法。</p>

<h3>3. 静态层：天空与湖面一次画完</h3>
<p><code>buildLightSky()</code> 里的 <code>wash()</code> 是一个局部辅助函数：画一团「中心 <code>a</code> → 0.55 处 <code>0.45a</code> → 边缘 0」的径向渐变。天空的部分直接用它在 6 个位置铺色；湖面的部分则是先画完水色渐变，再 <code>clip</code> 到湖面矩形里，罩上 3 团浅蓝浅粉光晕和一道斜向光带——光只叠加，不改动水色本身：</p>
<pre><code class="language-ts">const lakeY = h * lakeTop           // lakeTop = 0.66
const lakeH = h - lakeY
const water = x.createLinearGradient(0, lakeY, 0, h)
water.addColorStop(0, 'rgba(255, 248, 251, 0.88)')
water.addColorStop(0.25, 'rgba(232, 242, 252, 0.78)')
water.addColorStop(1, 'rgba(208, 232, 246, 0.82)')
x.fillStyle = water
x.fillRect(0, lakeY, w, lakeH)

// 江面再罩一层浅蓝 / 浅粉的光：clip 到湖面后叠加
x.save()
x.beginPath()
x.rect(0, lakeY, w, lakeH)
x.clip()
wash(w * 0.2, lakeY + lakeH * 0.32, minSide * 0.58, '#b7dcfb', 0.52)
wash(w * 0.8, lakeY + lakeH * 0.26, minSide * 0.62, '#fbc2db', 0.52)
wash(w * 0.48, h * 1.02, minSide * 0.52, '#d3e8fd', 0.42)
// 自右上（晨光方向）斜洒下来的一片浅色光带
const spill = x.createLinearGradient(w * 0.96, lakeY, w * 0.22, h)
spill.addColorStop(0, 'rgba(255, 236, 245, 0.6)')
spill.addColorStop(0.45, 'rgba(255, 255, 255, 0.14)')
spill.addColorStop(1, 'rgba(204, 231, 253, 0.36)')
x.fillStyle = spill
x.fillRect(0, lakeY, w, lakeH)
x.restore()</code></pre>
<p>紧接着在同一张离屏画布上画水平线与 7 条水纹带：水平线是一条只有 6px 高、中心白色 0.6 的纵向渐变；水纹带按 <code>0.12 + i * 0.13</code> 的比例从湖面向下排开，每条是一个上下透明、中间白色 0.1 或 0.15 的窄渐变条（高度 <code>amp * 2 + 8</code>，<code>amp = 3 + (i % 3) * 2</code>），相邻两条的透明度交替：</p>
<pre><code class="language-ts">// 水平线微光
const hl = x.createLinearGradient(0, lakeY - 3, 0, lakeY + 3)
hl.addColorStop(0, 'rgba(255,255,255,0)')
hl.addColorStop(0.5, 'rgba(255,255,255,0.6)')
hl.addColorStop(1, 'rgba(255,255,255,0)')
x.fillStyle = hl
x.fillRect(0, lakeY - 3, w, 6)

// 波光粼粼的水纹带
for (let i = 0; i &lt; 7; i++) {
  const wy = lakeY + (h - lakeY) * (0.12 + i * 0.13)
  const amp = 3 + (i % 3) * 2
  const wave = x.createLinearGradient(0, wy - amp - 4, 0, wy + amp + 4)
  wave.addColorStop(0, 'rgba(255,255,255,0)')
  wave.addColorStop(0.5, \`rgba(255, 255, 255, \${0.1 + (i % 2) * 0.05})\`)
  wave.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = wave
  x.fillRect(0, wy - amp - 4, w, amp * 2 + 8)
}</code></pre>

<h3>4. 每帧绘制：云按层序、叶片按 cos 翻转</h3>
<p><code>drawLight()</code> 先清屏、贴静态层，然后用同一个 <code>source-over</code> 循环画云与叶片。云每次按 <code>CLOUD_W * cl.s</code> 的目标尺寸绘制并叠加上下浮动；叶片每次 <code>save/translate/rotate/scale</code> 后贴图，缩放里的 <code>squash</code> 就是上一节的翻转压缩：</p>
<pre><code class="language-ts">// 云：由远及近依次绘制（source-over），近处的云遮住远处的云
x.globalCompositeOperation = 'source-over'
for (const cl of clouds) {
  const cw = CLOUD_W * cl.s
  const ch = CLOUD_H * cl.s
  const y = cl.y + Math.sin(time * 0.18 + cl.bob) * 5
  x.globalAlpha = lerp(0.7, 0.96, cl.depth)
  x.drawImage(cl.sprite, cl.x - cw / 2, y - ch / 2, cw, ch)
}
x.globalAlpha = 1

// 叶片：横向按 cos 压缩 = 叶片在空中翻转
for (const lf of leaves) {
  const cs = Math.cos(lf.flip)
  const squash = Math.abs(cs) &lt; 0.28 ? (cs &lt; 0 ? -0.28 : 0.28) : cs
  x.save()
  x.translate(lf.x, lf.y)
  x.rotate(lf.rot)
  x.scale(lf.size * squash, lf.size)
  x.globalAlpha = lf.alpha
  x.drawImage(lf.sprite, -LEAF_SIZE / 2, -LEAF_SIZE / 2)
  x.restore()
}
x.globalAlpha = 1</code></pre>
<p>接下来的粼光、浮尘、雨滴涟漪都画在 <code>lighter</code> 模式下（注意代码直到第 7 步才切回 <code>source-over</code>，所以浮尘和涟漪也是加法叠加）；第 7、8 步才处理凹痕、划痕与回拢圈。划痕不裁剪到湖面区域，直接画在指针所在处，所以划过天空时也能看到压痕。</p>

<h3>5. 指针推动与叶片运动</h3>
<p>推离逻辑在 <code>updateLight(dt)</code> 末尾，一次遍历完成。浮尘和叶片只差一个距离阈值与强度系数，按住指针时两个系数同时放大：</p>
<pre><code class="language-ts">if (mouse.inWindow) {
  const R = 64 * (pointerDown ? 1.5 : 1)
  const strength = 30 * (pointerDown ? 2.2 : 1)
  for (const m of motes) {
    const dx = m.x - smoothX
    const dy = m.y - smoothY
    const d2 = dx * dx + dy * dy
    if (d2 &gt;= R * R) continue
    const d = Math.sqrt(d2) || 1
    const f = (1 - d / R) * strength * dt
    m.vx += (dx / d) * f * m.depth
    m.vy += (dy / d) * f * m.depth
  }
  const LR = R * 1.8
  for (const lf of leaves) {
    const dx = lf.x - smoothX
    const dy = lf.y - smoothY
    const d2 = dx * dx + dy * dy
    if (d2 &gt;= LR * LR) continue
    const d = Math.sqrt(d2) || 1
    const f = (1 - d / LR) * strength * dt * 6
    lf.kx += (dx / d) * f
    lf.ky += (dy / d) * f
  }
}</code></pre>
<p>叶片自己的积分则把「风速 + 被推偏移 + 摇曳」相加，偏移项独立衰减，出界后重置 <code>kx/ky</code> 并从左侧或上缘重新入场：</p>
<pre><code class="language-ts">for (const lf of leaves) {
  lf.sway += lf.swaySpeed * dt
  lf.flip += lf.flipSpeed * dt
  lf.rot += lf.vrot * dt
  lf.x += (lf.vx + lf.kx + Math.sin(lf.sway) * 22) * dt
  lf.y += (lf.vy + lf.ky + Math.cos(lf.sway * 0.8) * 12) * dt
  lf.kx *= Math.max(0, 1 - 1.6 * dt)
  lf.ky *= Math.max(0, 1 - 1.6 * dt)
  const m = 70
  if (lf.x &gt; cssW + m || lf.y &gt; cssH + m) {
    if (Math.random() &lt; 0.55) {
      lf.x = -m
      lf.y = rand(-0.1, 0.9) * cssH
    } else {
      lf.x = rand(-0.1, 0.9) * cssW
      lf.y = -m
    }
    lf.kx = 0
    lf.ky = 0
  }
}</code></pre>

<h3>6. 水面反馈：凹痕、亮环、回拢圈与划痕</h3>
<p>暗部与亮部被拆成两段绘制，中间切一次合成模式。凹痕和亮环的尺寸都由 <code>smoothSpd</code> 驱动，按下时再加一档：</p>
<pre><code class="language-ts">// 暗部：指尖凹痕（切回 source-over，把水面压暗）
x.globalCompositeOperation = 'source-over'
if (mouse.inWindow) {
  const ds = 30 + smoothSpd * 0.035 + (pointerDown ? 18 : 0)
  x.globalAlpha = 0.5 + (pointerDown ? 0.28 : 0)
  x.drawImage(dentSprite(), smoothX - ds / 2, smoothY - ds / 2, ds, ds)
}
x.globalAlpha = 1

// 亮部：凹痕反光 + 按压回拢圈（lighter）
x.globalCompositeOperation = 'lighter'
if (mouse.inWindow) {
  const rs = 34 + smoothSpd * 0.045 + (pointerDown ? 20 : 0)
  x.globalAlpha = 0.55 + (pointerDown ? 0.3 : 0)
  x.drawImage(dimpleRimSprite(), smoothX - rs / 2, smoothY - rs / 2, rs, rs)
}
for (const p of pressPulses) {
  const f = clamp(p.life / p.maxLife, 0, 1)
  const r = 6 + (1 - f) * 20
  const size = r / 0.42
  x.globalAlpha = 0.55 * f
  x.drawImage(ring, p.x - size / 2, p.y - size / 2, size, size)
}
x.globalAlpha = 1
x.globalCompositeOperation = 'source-over'</code></pre>
<p>循环里的 <code>ring</code> 是循环外一次性取出的 <code>ringSprite('#d89a4e')</code>，与雨滴涟漪共用同一张琥珀色波环贴图。划痕在完整代码里分两遍描边：切到 <code>lighter</code> 之前，先用 <code>rgba(44, 94, 107, 0.22 * fade)</code>、线宽 4.5 画出暗沟；切到 <code>lighter</code> 之后，再用同一组点列以 <code>rgba(255, 247, 224, 0.4 * fade)</code>、线宽 1.6 描一道亮线。两条线叠在一起，形成「沟 + 切光」的立体感。</p>

<h3>7. 主循环与平滑指针</h3>
<p><code>animate(ts)</code> 是整个组件的节拍器：<code>dtMs</code> 被夹在 50ms 以内，避免切换标签页回来时出现巨大步进；指针位置与速度在这里平滑；主题切换期间（<code>isSwitching</code>）跳过更新与绘制：</p>
<pre><code class="language-ts">function animate(ts: number) {
  rafId = requestAnimationFrame(animate)
  if (document.hidden) return
  const dtMs = Math.min(ts - lastTs, 50)
  lastTs = ts
  const dt = dtMs / 1000
  time += dt

  if (mouse.inWindow) {
    const k = Math.min(1, 7 * dt)
    smoothX += (mouse.x - smoothX) * k
    smoothY += (mouse.y - smoothY) * k
    const inst = Math.hypot(smoothX - prevSx, smoothY - prevSy) / Math.max(dt, 1e-3)
    smoothSpd += (Math.min(inst, 2600) - smoothSpd) * Math.min(1, 8 * dt)
    prevSx = smoothX
    prevSy = smoothY
  } else {
    smoothSpd *= Math.max(0, 1 - 6 * dt)
  }

  if (!isSwitching.value) {
    if (props.isDark) {
      updateDark(dt)
      drawDark()
    } else {
      updateLight(dt)
      drawLight()
    }
  }
}</code></pre>
<p>完整代码里还有两处入口细节：首次进入时若 <code>smoothX &lt; -500</code>，会先把平滑指针直接对位到 <code>mouse.x/y</code>，而不是从屏幕外飞过来；<code>interactMove</code> 里则用 <code>lastMouseX &lt; -500</code> 判断「是否刚进入窗口」——刚进入只弹一个回拢圈，之后除非按住指针，移动本身不会再生成任何划痕。另外 <code>lastTs</code> 在挂载时用 <code>performance.now()</code> 初始化，循环里再以 <code>if (lastTs === 0) lastTs = ts</code> 兜底。</p>

<h3>8. 减弱动效下的精确行为</h3>
<p><code>REDUCED</code> 在模块加载时读取一次 <code>prefers-reduced-motion: reduce</code>。它并不等于「完全静止」，而是针对性地减量与去动态：</p>
<pre><code class="language-ts">const leafCount = Math.round(clamp(cssW / 90, 10, 20) * (REDUCED ? 0.5 : 1))
for (let i = 0; i &lt; leafCount; i++) {
  const tint = LEAF_TINTS[i % LEAF_TINTS.length]!
  leaves.push({
    x: rand(-0.1, 1.1) * cssW,
    y: rand(-0.1, 1.05) * cssH,
    vx: REDUCED ? 0 : rand(26, 74),
    vy: REDUCED ? 0 : rand(16, 48),
    kx: 0,
    ky: 0,
    rot: rand(0, Math.PI * 2),
    vrot: REDUCED ? 0 : rand(-1.1, 1.1),
    flip: rand(0, Math.PI * 2),
    flipSpeed: REDUCED ? 0 : rand(0.9, 2.4) * (Math.random() &lt; 0.5 ? -1 : 1),
    sway: rand(0, Math.PI * 2),
    swaySpeed: REDUCED ? 0 : rand(0.6, 1.5),
    size: rand(0.5, 1),
    alpha: rand(0.55, 0.9),
    sprite: leafSprite(tint.vein, tint.body, i + 1)
  })
}</code></pre>
<p>具体来说：云 9 → 6 朵且 <code>vx = 0</code>（但仍保留 5px 的上下浮动）；叶片数量减半、风速 / 旋转 / 翻转 / 摇曳速度全部归零（位置更新里的 <code>sin(sway) * 22</code> 与 <code>cos(sway * 0.8) * 12</code> 在 <code>swaySpeed = 0</code> 时退化成常量偏移，所以叶片仍会匀速飘移，而不是完全钉住）；浮尘数量乘 0.6（首页 60 时受下限 20 约束，从 30 颗降到 20 颗）但仍会上浮；偶发的雨滴涟漪被关掉（<code>if (!REDUCED)</code>）；粼光呼吸与指针交互不受影响。这些细节在代码里都是逐项判断的，没有「一档全关」的偷懒开关，所以开启减弱动效后的画面依然是完整的「晨曦湖岸」，只是安静了很多。</p>`;export{e as default};
