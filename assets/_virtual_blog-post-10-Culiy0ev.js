const e=`<p>Contact 是首页最底部的一张表单卡：四个字段平时是四颗圆钮，点击后延展成胶囊输入框，卡片里有一池真的会晃的水；填完点「发送消息」，按钮中心会先蓄力收拢、再炸开一圈冲击波，液池被抬起来又自由落体砸回去，卡内文字被推开再被弹簧拉回，整张卡片连同按钮一起被 SVG 位移贴图折射扭曲。这套效果背后是两套自研引擎 <code>src/utils/liquid.ts</code> 与 <code>src/utils/shockwave.ts</code>，再由 <code>src/components/Contact.vue</code> 编排。下面从体验、架构、物理、渲染一直讲到踩过的坑。</p>

<h2>实现效果</h2>

<h3>卡片：圆钮 → 胶囊，液面跟着升降</h3>
<p>舞台 <code>.contact-stage</code> 最大宽 680px，由表单卡 <code>.contact-card</code> 和右侧竖排的 <code>~~CONTACT~~</code> 标题（<code>writing-mode: vertical-rl</code>）组成。卡片里是一层铺满的液体画布 <code>.card-liquid</code>（<code>z-index: 2</code>，<code>pointer-events: none</code>），初始液面在姓名圆钮上方，整颗姓名球浸在水里。</p>
<ul>
  <li><strong>四颗圆钮</strong>：姓名、邮箱、主题、消息，默认是 5.4rem 的圆形玻璃钮（移动端 4.6rem），内部有模糊与半透明底色，标签居中大字。</li>
  <li><strong>展开</strong>：点击圆钮后 <code>.morph.open</code> 把宽度过渡到 <code>min(420px, 100%)</code>、高度 4.1rem、圆角保持 999px、整体下移 1.15rem 给上浮的字段名留位置；标签从居中大字缩成 0.72rem 的主色小字贴在胶囊上方 <code>-0.98rem</code>。消息栏展开时所在行高从 5.8rem 增到 11rem（移动端 5.1rem → 10rem），胶囊高 9.4rem、圆角 1.6rem。</li>
  <li><strong>液面</strong>：<code>setLevel(key)</code> 把液池目标液位设到展开行的底边 <code>+2px</code>（消息栏还要加上行高增量 <code>5.2rem</code>，移动端 <code>4.9rem</code>），液面带着波浪降到该行下方；字段失焦收起后目标回到姓名球顶部上方 10px，液面涨回。升降由弹簧驱动（<code>LEVEL_K = 120</code>、<code>LEVEL_C = 22</code>），途中带出横向翻涌的湍流。</li>
  <li><strong>一次只展开一个</strong>：输入框 <code>@blur</code> 即收起，内容保留；Esc 让当前输入框失焦；未展开字段的输入框 <code>tabindex="-1"</code>、圆钮 <code>tabindex="0"</code>，展开后互换。校验失败会展开对应字段并加 <code>.shake</code> 抖动 0.55s。</li>
  <li><strong>胶囊里的水</strong>：每个胶囊内部还有一层裁剪在圆角里的液体画布 <code>.morph-liquid</code>，展开时会 <code>slosh(130)</code> 晃一下，打字时不断起小凸起。</li>
</ul>

<h3>水的交互</h3>
<ul>
  <li><strong>指针划过</strong>：<code>onPointerMove</code> 以 45ms 节流（<code>lastPlunge</code>），先在胶囊里找命中的（允许离液面 <code>reach: 22</code>px），再找池子（<code>reach: 56</code>px）。用指针到液面的垂直距离 <code>dy</code> 判断位置：在液面上方就把水往下按（<code>plunge</code> 负值），在液体内部就往上顶（正值），强度 <code>clamp(speed * 8, 40, 260)</code>，<code>speed</code> 取指针事件 <code>movementX/Y</code> 的模长。</li>
  <li><strong>点击</strong>：<code>onPointerDown</code> 在液面下按 <code>-260</code>、在液面上顶 <code>380</code>。</li>
  <li><strong>打字</strong>：每个 <code>input</code> 事件在胶囊液面 0.15～0.85 的随机位置 <code>plunge</code> 一个 40～80 的小凸起。</li>
  <li><strong>气泡与自发涟漪</strong>：池子最多 8 颗气泡（半径 2～5px），从底部上浮、左右摆动，碰到液面破裂并激起 <code>r * 7</code> 的小涟漪；池子每 1.8～4.6s 自发一次小涟漪（<code>idle</code> 默认 1，胶囊是 0.5），再加上常态微波 <code>ambient</code>，液面永远不会是一条直线。</li>
</ul>

<h3>发送按钮与提交状态</h3>
<p>发送按钮是 <code>@techglint/liquid-glass-vue</code> 的 <code>GlassActionButton</code>（<code>size="lg"</code>、<code>material="tinted"</code>），tinted 材质从宿主自身的 CSS 背景取色，所以底色写在 <code>.btn-send</code> 上：<code>background: var(--primary-color)</code> 配白色文字。按钮自带三态：<code>pending-label="发送中"</code>、<code>success-label="已发送"</code>、<code>error-label="没发出去，再试一次"</code>，<code>reset-after="3200"</code> 毫秒后回到 idle。它与脚本之间的契约是 <code>:on-action="submitAction"</code>：返回 Promise 期间保持 pending，resolve 进入 success，抛错进入 error。</p>
<ul>
  <li><strong>本地校验</strong>：姓名、主题、消息 <code>trim()</code> 非空，邮箱匹配 <code>/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/</code>；不通过时 <code>reject(key)</code> 展开该字段、置 <code>shakeField</code>（600ms 后清除）并 <code>throw new Error(\`invalid:\${key}\`)</code>，按钮随即进入 error 态。</li>
  <li><strong>提交</strong>：<code>fetch('https://api.web3forms.com/submit', { method: 'POST' })</code>，JSON 体包含 <code>access_key</code>、<code>name</code>、<code>email</code>、<code>subject</code>、<code>message</code> 与 <code>botcheck</code>；<code>result.success</code> 为假同样抛错。访问密钥优先读 <code>import.meta.env.VITE_WEB3FORMS_ACCESS_KEY</code>，未配置时回退到代码里内置的默认 key。</li>
  <li><strong>成功回调 <code>onSent</code></strong>：清空五个字段（含 honeypot）、<code>expanded = null</code>、<code>setLevel(null)</code> 让液面回落，然后调用 <code>blastLiquids()</code> 进入蓄力 → 爆炸。</li>
  <li><strong>蜜罐防垃圾</strong>：表单里有一个 <code>name="botcheck"</code> 的输入框，<code>.hp-field</code> 绝对定位到 <code>left: -9999px</code>、1px 大小、<code>tabindex="-1"</code>、<code>pointer-events: none</code>。真实用户看不见也 Tab 不到；机器人若填了它，Web3Forms 会丢弃这次提交。</li>
  <li><strong>回车提交</strong>：<code>@submit.prevent="onFormSubmit"</code> 不直接调 <code>submitAction</code>，而是 <code>btnRef.value?.$el.click()</code>，让按钮自己的状态机完整走一遍。</li>
</ul>

<h3>蓄力 → 爆炸：一次发送成功后的两秒</h3>
<ol>
  <li><strong>蓄力 0.62s</strong>（<code>CHARGE_SEC</code>）：<code>shock.charge(ox, oy, CHARGE_SEC, detonate)</code> 启动，4 圈波前从卡片边缘向按钮中心收拢（<code>ease = p * p</code>，越收越快），中心光球半径从 26 涨到 100、中心亮度从 0.35 涨到 0.95；同时每 155ms 调一次 <code>gather</code>，池子向按钮下方下陷（<code>plunge</code> 强度 260 → 420）并整体 <code>slosh(-70)</code>；卡片里的标题和字段行被轻微吸向震源。</li>
  <li><strong>引爆</strong>：<code>shock.step</code> 到达 <code>dur</code> 时先清空 <code>charging</code>、调用 <code>fire()</code>，再回调 <code>detonate()</code>。画面上 4 圈粗波前从按钮中心荡开（色晕 + 外发光 + 亮带 + 内侧暗边 + 亮芯 + 0.32s 震源闪光）；池子 <code>blast(strength 1500, lift = min(72, h * 0.11), hold = 1, rings = 3)</code> 被抬高最多 72px 并保持 1 秒，然后自由落体回落、落地溅起；四个胶囊按到按钮中心的距离延迟 <code>min(650, dist * 0.9)</code> 毫秒各自起波，震源落在胶囊下方（<code>clamp(..., -0.5, 1.5)</code>），波从下往上扫进来。</li>
  <li><strong>DOM 推开</strong>：<code>.card-caption</code> 与四个 <code>.field-row</code> 在波前扫到时沿远离震源的方向被弹开，位移同时带最多 0.08 的放大，随后被欠阻尼弹簧拉回并荡几下。</li>
  <li><strong>整卡折射</strong>：<code>warping = true</code> 时 <code>.contact-card</code> 挂上 <code>filter: url(#blast-warp)</code>，位移贴图每帧由 96×96 的 canvas 生成，波前经过处沿径向被推开又拉回；蓄力阶段方向相反，空间往中心塌。</li>
  <li><strong>收尾</strong>：波前全部消失且不在蓄力时 <code>warping = false</code> 摘掉滤镜，被推元素的 <code>transform</code> 清空，画面回到静止。</li>
</ol>

<h2>技术 / 设计 / 架构要点</h2>

<h3>文件与职责</h3>
<table>
  <thead>
    <tr><th>文件</th><th>核心</th><th>职责</th></tr>
  </thead>
  <tbody>
    <tr><td><code>src/utils/liquid.ts</code></td><td><code>Liquid</code> 类</td><td>一维弹簧-波动高度场 + Canvas 渲染；同时负责池子、4 个胶囊、冲击波圈、气泡、ambient 微波与液面升降</td></tr>
    <tr><td><code>src/utils/shockwave.ts</code></td><td><code>Shockwave</code> 类</td><td>2D 圆波前（4 圈叠加发光）+ 蓄力 + 震源闪光 + 色晕；对外暴露 <code>wavefronts</code>、<code>chargeProgress</code>、<code>active</code></td></tr>
    <tr><td><code>src/components/Contact.vue</code></td><td>编排层</td><td>初始化 5 个 <code>Liquid</code> + 1 个 <code>Shockwave</code>、液位、指针交互、蓄力/爆炸时序、DOM 推开、warp 贴图、表单提交</td></tr>
    <tr><td><code>src/styles/layers.css</code>、<code>src/styles/globals.css</code>、<code>src/main.ts</code></td><td>层顺序</td><td>声明 <code>@layer</code> 顺序并让项目 reset 进入最低层，避免压过组件库 utilities</td></tr>
  </tbody>
</table>

<h3>关键设计与架构约束</h3>
<ul>
  <li><strong>引擎与编排分离</strong>：<code>Liquid</code> 和 <code>Shockwave</code> 只接收 canvas 与数值参数，不读 DOM、不认识主题；颜色通过 <code>refreshTheme()</code> / <code>setColor()</code> 由 <code>Contact.vue</code> 灌入。Contact.vue 只决定「什么时候、在哪、多强」。</li>
  <li><strong>一个类两种水</strong>：大液池与胶囊小液面共用 <code>Liquid</code>，仅靠参数区分——池子 <code>columns: 56, fill: 0.3, couple: 4200, bubbles: 8, alpha: 0.92, wallClimb: 3, ambient: 3.6, surfaceDepth: 8</code>；胶囊 <code>columns: 18, fill: 0.52, couple: 1500, bubbles: 2, wallClimb: 1.6, idle: 0.5, ambient: 1.6, surfaceDepth: 3</code>。</li>
  <li><strong>单一 rAF 循环</strong>：<code>tick</code> 依次执行「所有 Liquid 的 step + draw → Shockwave 的 step + draw → updateWarp → stepPush」，<code>dt</code> 来自 <code>requestAnimationFrame</code> 时间戳；<code>IntersectionObserver</code>（<code>rootMargin: 200px</code>）判离视口时直接 return，跳过计算但不取消 rAF。</li>
  <li><strong>三个观察者 + 两个监听</strong>：<code>ResizeObserver</code> 同步池子/胶囊/震荡圈画布尺寸并在收起态重算液位；<code>IntersectionObserver</code> 控制 <code>inView</code>；<code>MutationObserver</code>（只看 <code>html</code> 的 <code>class</code>）同步主题；<code>window.resize</code> 重设液位；<code>prefers-reduced-motion</code> 的 <code>change</code> 切换静态/动态。</li>
  <li><strong>按需加载的玻璃按钮</strong>：库主入口 +190 kB（gzip 70.4 kB）、样式 +42.6 kB（gzip 7.6 kB），不进首屏关键路径；首屏 JS gzip 从 181.9 kB 降到 114.4 kB。</li>
  <li><strong>视觉层级</strong>：<code>.card-liquid</code> z-index 2（液体半透明，字段像浸在水里）、<code>.card-shock</code> z-index 6（震荡圈盖在内容之上、不拦点击）、<code>.warp-defs</code> 是 0×0 的 SVG 滤镜容器、被推开的元素用 <code>translate3d + scale</code>。</li>
  <li><strong>无障碍与语义</strong>：装饰画布与 SVG 全部 <code>aria-hidden</code>；圆钮是 <code>&lt;button type="button"&gt;</code> 并带 <code>aria-label</code>；输入框带 <code>aria-label</code>；表单 <code>novalidate</code>，错误提示经由按钮的 <code>error-label</code> 呈现。</li>
</ul>

<h2>原理拆解</h2>

<h3>一维弹簧-波动高度场</h3>
<p><code>Liquid</code> 把液面离散成 n 根水柱（<code>Float32Array</code> 的 <code>hgt</code> 与 <code>vel</code>），每根只记录相对静止液面的竖直偏移和速度。<code>hgt</code> 向下为正，液面像素高度是 <code>levelY + hgt[i] - climb</code>。每个子步的加速度为：</p>
<ul>
  <li><code>-TENSION * self</code>：回复力（重力 + 容器），决定晃荡周期；<code>TENSION = 62</code>，对应周期约 <code>2π / √62 ≈ 0.8s</code>。</li>
  <li><code>couple * (left + right - 2 * self)</code>：相邻水柱的耦合，即离散拉普拉斯；连续极限就是带有回复项的波动方程 <code>∂²h/∂t² = c²∂²h/∂x² - ω₀²h</code>，色散关系 <code>ω² ≈ TENSION + couple·k²</code>。扰动会以波的形式传开、叠加，而不是一条被 skew 出来的固定弧线。</li>
  <li><code>wave</code>：两列 <code>ambient</code> 行波（见下一节）。</li>
</ul>
<p>壁面用镜像处理：<code>i = 0</code> 时 <code>left = self</code>，<code>i = n - 1</code> 时 <code>right = self</code>（零梯度诺伊曼边界），波在壁上同相反射、能量不丢，于是能来回荡。显式积分每帧 <code>span</code> 被限制在 0.05s 内，按 <code>steps = Math.max(1, Math.round(span / SUB_DT))</code> 切成固定子步（<code>SUB_DT = 1 / 240</code>，注释里写明显式积分稳定上限约 1/120，取一半更稳），速度每步乘 <code>damp = Math.exp(-DAMP * h)</code>（<code>DAMP = 1.9</code>，波约 1.5s 平息），位移按 <code>limit = h * (有冲击波或自由落体 ? 0.7 : 0.45)</code> 限幅，避免高能冲击把水柱甩出容器。</p>

<h3>ambient：用「想要的振幅」反推驱动力</h3>
<p><code>ambient</code> 选项的语义是「常态微波的幅度（px）」，不是加速度。对波数 k 的正弦驱动力 f，稳态位移振幅是 <code>f / (TENSION + couple·k²)</code>，所以代码直接把驱动力取成目标振幅乘以该系数：</p>
<pre><code class="language-ts">const k1 = 5.2 / (n - 1)
const k2 = 9.4 / (n - 1)
const f1 = amb * (TENSION + couple * k1 * k1)
const f2 = amb * 0.55 * (TENSION + couple * k2 * k2)</code></pre>
<p>其中 <code>k1</code>、<code>k2</code> 是归一化波数。这样池子（56 列、couple 4200、ambient 3.6）与胶囊（18 列、couple 1500、ambient 1.6）即使列数、波速差很多，液面上看到的起伏像素也与设定值一致。两列行波方向相反（<code>+x</code> 与 <code>-x</code>）、时间频率 1.7 与 2.9、相位常数不同，叠加出不会机械重复的微波。</p>

<h3>液面基准：弹簧升降与自由落体</h3>
<p><code>levelY</code> / <code>targetY</code> / <code>levelVel</code> 是叠在高度场之上的另一套一维弹簧：<code>levelVel += ((targetY - liftPx - levelY) * LEVEL_K - levelVel * LEVEL_C) * h</code>。临界阻尼约为 <code>2√120 ≈ 21.9</code>，<code>LEVEL_C = 22</code> 略大于它，所以展开/收起时液位干脆地移过去、不来回弹。基准升降的速度还会通过 <code>push = levelVel * TURBULENCE * h</code> 与固定湍流图样 <code>turb[i]</code>（两路正弦 0.6 / 0.4 权重）相乘注入每根水柱，所以液面是整体翻涌而不是整齐平移。</p>
<p>爆炸时 <code>blast</code> 的 <code>lift</code> 让目标暂时变成 <code>targetY - liftPx</code>（上限 <code>h * 0.45</code>），<code>holdTimer</code> 计时到点后 <code>liftPx = 0</code>、<code>ballistic = true</code>、<code>levelVel = 0</code>，液面只受 <code>GRAVITY = 2600</code> 自由落体；<code>levelY ≥ targetY</code> 时落地，<code>land(v)</code> 把下落速度转成一次整体晃荡 <code>slosh(min(v, 1200) * 0.045)</code> 和两处 <code>plunge(0.28 / 0.72, k * 0.05)</code> 的溅起。</p>

<h3>二维冲击波：Ring 与液面耦合</h3>
<p>两套引擎各有一套 2D 圆波前：<code>Liquid.rings</code> 作用在液面上，扫到时把水顶起来；<code>Shockwave.fronts</code> 负责画面上的高亮波前，并供宿主推开 DOM、生成位移贴图。它们共享同一套「尾随圈」的思路。</p>
<ul>
  <li><strong>出生</strong>：<code>blast</code> 取震源到容器四角的最远距离 <code>far</code>，<code>speed = Math.max(520, far * 1.35)</code>，发 <code>rings</code> 圈；第 k 圈半径 <code>r = -k * speed * 0.11</code>（负数 = 还没出生），速度 <code>1 - k * 0.06</code>，强度 <code>k === 0 ? 1 : 0.55 / k</code>，宽度 <code>Math.max(16, w * 0.035) * (1 + k * 0.25)</code>，亮度 <code>k === 0 ? 1 : 0.6</code>。尾随圈稍晚、稍慢、稍弱，读起来是一圈圈荡开。</li>
  <li><strong>与液面耦合</strong>：每个子步里对每根水柱计算到震源的 2D 距离 <code>dist</code>，令 <code>d = dist - ring.r</code>，只处理 <code>|d| ≤ ring.width</code> 的水柱，高斯核 <code>kk = Math.exp(-d² / (0.5·width²))</code>，速度 <code>vel[i] -= ring.strength * fade * kk * h</code>。因为 <code>hgt</code> 向下为正，负速度意味着水被顶起来。</li>
  <li><strong>震源可以在容器外</strong>：<code>blast</code> 里 <code>cx = x * this.w</code> 不做 clamp，Contact.vue 对胶囊传入 <code>(bx - r.left) / r.width</code> 并限制在 <code>[-0.5, 1.5]</code>、<code>y = by - r.top</code>，于是波从下方按钮的位置扫进胶囊。</li>
  <li><strong>Shockwave.fire</strong>：<code>speed = speedOpt || Math.max(520, far * 1.15)</code>（约 0.9 秒扫完整卡），第 k 圈 <code>r = -k * speed * 0.14</code>、<code>speed * (1 - k * 0.06)</code>、<code>max = far * 1.08 + 40</code>、<code>width = Math.max(40, w * 0.1) * (1 + k * 0.2)</code>、<code>alpha = k === 0 ? 1 : 0.8 / k</code>，并设置 <code>flash = FLASH_TIME</code>（0.32s）与震源坐标 <code>fx / fy</code>。</li>
</ul>

<h3>渲染：从后到前六层</h3>
<ol>
  <li><strong>液体本体</strong>：液面曲线 <code>ys</code> 与容器底边闭合成 <code>Path2D</code>，竖直渐变 <code>light 0.22 → main 0.3 → main 0.44 → dark 0.5</code>，越深越浓。</li>
  <li><strong>液面顶面</strong>：<code>yb</code> 曲线滞后 <code>shift = Math.max(1, Math.round(n * 0.05))</code> 列并上移 <code>depth</code> 像素，制造略带俯视的视差；渐变 <code>light 0.5 → white 0.28</code>，比本体更亮更浅。</li>
  <li><strong>只画在液体像素上</strong>（<code>globalCompositeOperation = 'source-atop'</code>）：左右各 10% 的壁面加深（<code>dark 0.16</code>）；液面下受光带，深度 <code>Math.min(46, Math.max(14, (h - front) * 0.25))</code>，<code>white 0.34 → 0.1 → 0</code>；气泡（白色 0.16 填充、0.62 描边、左上角 0.8 小高光）。</li>
  <li><strong>液面线</strong>：顶面后缘 <code>white 0.55 / 1.1px</code>；前缘先向下偏移 1.8px 画一条 <code>dark 0.22 / 1.3px</code> 的折射暗边，再叠 <code>white 0.22 / 5.5px</code> 柔光与 <code>white 0.62 / 1.5px</code> 亮线。</li>
  <li><strong>迎光面闪光</strong>：对每段计算斜率 <code>slope = (y1 - y0) / dx</code>，<code>glint = 1 - |slope - 0.09| / 0.2</code>，大于 0.05 才用 <code>white 0.85 * glint</code> 的 2.2px 线段描亮——0.09 是「朝光参考斜率」，线段越接近该斜率越亮。</li>
  <li><strong>波圈</strong>（<code>drawRings</code>）：<code>fade = (1 - t)^1.4 * alpha</code>、<code>lw = 2 + t * 5</code>，依次画外圈柔光（<code>light 0.22</code>，线宽 <code>lw * 4.5</code>）、内侧暗边（半径 <code>r - lw * 1.3</code>、<code>dark 0.2</code>、线宽 <code>lw * 1.2</code>）与亮环本体（<code>white 0.78</code>、线宽 <code>lw</code>）。</li>
</ol>
<p>壁面爬升 <code>c = wallClimb * Math.exp(-e / 1.4)</code>（<code>e</code> 是到最近侧壁的列距），让贴壁处液面自然上扬。如果整条液面都在容器下方（<code>front &gt; h</code>），液体不画但 <code>drawRings</code> 照常执行——胶囊收起时波仍然会从它里面扫过。曲线用 <code>curve()</code> 以二次贝塞尔平滑：内部点以相邻两点中点为终点、本列为控制点；<code>forward = false</code> 时反向描回，用于闭合顶面。颜色由 <code>refreshTheme()</code> 读取 <code>--liquid-light</code> / <code>--liquid-main</code> / <code>--liquid-dark</code>（缺失时回退 <code>--primary-light</code> / <code>--primary-color</code> / <code>--primary-dark</code>），<code>html.dark</code> 下 <code>themeAlpha = 0.82</code> 整体调淡一档。</p>

<h3>三层同步：物理、画面、DOM 与滤镜</h3>
<p>一次爆炸同时涉及三种「波」：<code>Liquid.rings</code>（水）、<code>Shockwave.fronts</code>（光）和由 <code>fronts</code> 驱动的 DOM 推开与位移贴图。<code>Shockwave.step</code> 在蓄力结束的那一帧先置空 <code>charging</code>、调用 <code>fire(c.x, c.y)</code>，再回调 <code>onFire</code>（即 <code>detonate</code>）。于是同一帧里：波前开始扩散、液池 <code>blast</code> 入队、DOM 推开的施力起点开始生效、warp 从「蓄力圈」切到「波前环」，四者天然对齐，不需要额外的同步时钟。</p>
<p>液池的强度从早期版本的 5200 降到 1500、<code>lift</code> 从 150 降到 <code>min(72, h * 0.11)</code>：气势交给叠加的波前环，液体只负责「被震开」而不是「被灌满」。</p>

<h3>DOM 推开弹簧与蓄力反向吸</h3>
<p><code>pushed</code> 数组在蓄力开始时一次性采集 <code>.card-caption</code> 与四个 <code>.field-row</code> 相对卡片左上角的中心坐标（<code>cx</code>、<code>cy</code>），按钮是震源不参与。每个元素是一个二维质点：</p>
<ul>
  <li><strong>蓄力</strong>：<code>pull = 1500 * charge * charge</code>，速度朝震源方向增加（<code>v -= u * pull * dt</code>），越蓄越紧。</li>
  <li><strong>波前</strong>：只对 <code>|d - f.r| ≤ f.width</code> 的元素施力，<code>k = exp(-(gap)² / (2·(f.width·0.5)²))</code>，<code>acc = 9000 * f.alpha * k</code>，沿 <code>(ux, uy)</code> 推离震源。</li>
  <li><strong>回位</strong>：<code>v += (-d * 210 - v * 15) * dt</code>，即 <code>ω² = 210</code>、阻尼 15；临界阻尼为 <code>2√210 ≈ 29</code>，所以是欠阻尼，推出去会荡回来一两次。</li>
  <li><strong>放大与清理</strong>：位移有效时写 <code>translate3d(...) scale(1 + min(0.08, hypot(dx, dy) * 0.006))</code>；当位移 &lt; 0.05px 且速度 &lt; 0.5px/s 时把内联 <code>transform</code> 清成空串（而不是写 0），并在 <code>!alive &amp;&amp; !shock.active</code> 时复位 <code>pushActive</code>。</li>
</ul>

<h3>为什么用「环形矢量场」做 SVG 折射</h3>
<p>滤镜链定义在模板里的 <code>&lt;filter id="blast-warp"&gt;</code>：<code>feImage</code>（<code>href</code> 指向 <code>canvas.toDataURL('image/png')</code> 生成的贴图，<code>result="map"</code>）→ <code>feDisplacementMap</code>（<code>in="SourceGraphic"</code>、<code>in2="map"</code>、<code>xChannelSelector="R"</code>、<code>yChannelSelector="G"</code>）。按规范，<code>feDisplacementMap</code> 对输出像素 <code>(x, y)</code> 取源图 <code>(x + scale·(R/255 - 0.5), y + scale·(G/255 - 0.5))</code>：<code>R = G = 128</code> 时位移为 0，<code>R = G = 0</code> 时取样点偏向左上，画面看起来整体向右下平移 <code>scale / 2</code>。</p>
<p>所以贴图里每个像素存的是「这一点该往哪个方向推、推多强」：</p>
<ul>
  <li><strong>方向</strong>是单位径向向量 <code>(dx / d, dy / d)</code>，从震源指向外；</li>
  <li><strong>强度 m</strong> 由两部分叠加：蓄力阶段 4 圈高斯环取负值（向中心塌），半径 <code>r = far * 0.95 * (1 - ease) * (1 - k * 0.2) + 6</code>、宽度 <code>48</code>；波前阶段每圈取正值，高斯宽度 <code>f.width * 0.45</code>，亮度 <code>fade = (1 - r / max)^1.15 * alpha</code>；</li>
  <li>写入像素：<code>R = 128 + 127 * clamp(unitX * m)</code>、<code>G = 128 + 127 * clamp(unitY * m)</code>、<code>B = 128</code>、<code>A = 255</code>；</li>
  <li><code>scale = clamp(w * 0.15, 34, 110)</code>（窄卡不至于被扭坏），最大位移约 <code>scale / 2</code>。</li>
</ul>
<p>用环形矢量场而不是噪声或整卡平移：只有波前经过的环形区域才被推开，方向严格沿径向，读起来才是「冲击波把空间顶开」；高斯带宽度直接取自 <code>f.width</code>，与 Canvas 上的波前环同步。贴图只有 96×96（<code>WARP_N</code>）：矢量场本身非常平滑，<code>feDisplacementMap</code> 会对它做双线性采样，小图足够，且 <code>toDataURL</code> 与 PNG 编码的开销可控。像素 <code>(i, j)</code> 映射到卡片坐标系 <code>x = -WARP_PAD + i / (N - 1) * W</code>、<code>y = -WARP_PAD + j / (N - 1) * H</code>，覆盖卡片加四周 100px；靠近扩展矩形边缘时高斯场衰减到 0，对应 128（不动）。</p>
<p>滤镜不是常驻的：<code>tick</code> 里只有 <code>shock.active</code> 时才调 <code>updateWarp()</code>，返回 false 就把 <code>warping</code> 置回 false 摘掉滤镜（SVG 滤镜会强制整卡进入额外合成，代价明显；早期无 GPU headless 实测开滤镜约 29.7ms/帧 vs 关 23.5ms/帧，修几何后约 23.1 vs 19.7）。</p>

<h3>踩过的三个坑</h3>
<ol>
  <li><strong>按钮内边距被清零（CSS <code>@layer</code>）</strong>：组件库把 <code>.pl-6</code> / <code>.p-4</code> / <code>.-m-4</code> 放在 <code>@layer utilities</code> 里，而项目 <code>globals.css</code> 里的 <code>* { margin: 0; padding: 0 }</code> 是未分层规则。按 CSS Cascade Layers 规范，未分层普通声明永远压过任何 <code>@layer</code>（与优先级和先后顺序无关），按钮标签贴边、液滴分不开。修法：<code>src/styles/layers.css</code> 最先加载，声明与组件库一致的层顺序；<code>globals.css</code> 把基础重置包进 <code>@layer reset</code>（最低层）。</li>
  <li><strong>液滴仍不分离（<code>backdrop-filter</code> 祖先）</strong>：真正的原因是 <code>.contact-card</code> 自己的 <code>backdrop-filter: blur(14px)</code>——玻璃引擎检测到宿主祖先带 <code>backdrop-filter</code> 时会放弃液滴分离，按钮退化成一条合并胶囊（实测 <code>isolation: isolate</code> 也会触发同样的退化）。修法：卡片本身不再写 <code>backdrop-filter</code>，模糊挪到 <code>.contact-card::before</code>（<code>z-index: -1</code>、圆角继承、不拦事件），伪元素不在按钮的祖先链上，模糊保留、液滴恢复分离。顺带确认：祖先链上挂 SVG 滤镜不会让引擎退化，所以整卡 <code>filter</code> 是安全的；胶囊自身的 <code>backdrop-filter</code> 也不在按钮祖先链上。</li>
  <li><strong>卡片外多出一份平移重影（滤镜几何）</strong>：<code>filter</code> 用 <code>objectBoundingBox</code> + 百分比时，<code>feImage</code> 实际只铺到卡片边框盒；盒外的 <code>in2</code> 是透明黑（通道值 0），被 <code>feDisplacementMap</code> 读成「取样点往左上偏 <code>scale / 2</code>」，于是盒外多出一份清晰、内容完整、往右下平移约 45px 的卡片。修法：<code>filterUnits</code> 与 <code>primitiveUnits</code> 都改为 <code>userSpaceOnUse</code>，滤镜区域与 <code>feImage</code> 用同一块明确的像素矩形（<code>x = y = -WARP_PAD</code>、宽 <code>w + 2 * WARP_PAD</code>、高 <code>h + 2 * WARP_PAD</code>，<code>WARP_PAD = 100</code> 同时罩住 <code>--shadow-lg: 0 20px 60px</code> 的阴影和被推开的像素），并由 <code>syncWarpGeometry()</code> 在每帧 <code>updateWarp()</code> 开头调用、随卡片尺寸变化自动跟随。</li>
</ol>
<p>另外，滤镜引用必须写在非 scoped 的 <code>&lt;style&gt;</code> 块里：<code>.contact-card.warping { filter: url(#blast-warp); }</code>，scoped 样式会把 <code>url(#id)</code> 改写坏。</p>

<h3>减弱动态偏好与静态定格</h3>
<ul>
  <li><code>prefers-reduced-motion</code> 用 <code>matchMedia</code> 查询并监听 <code>change</code>。开启时 <code>applyReducedMotion</code> 对每个 <code>Liquid</code> 调 <code>setStatic(true)</code>：速度清零、高度场定格为 <code>sin(t·π·1.6 + 0.4) * 2.2px</code> 的一条轻微曲线、液位直接对位并清掉 <code>rings</code> / <code>liftPx</code> / <code>ballistic</code>；同时 <code>shock.clear()</code>、<code>pushActive = false</code>、<code>warping = false</code>、清空被推元素的 <code>transform</code>、<code>cancelAnimationFrame</code> 并 <code>redraw()</code> 一次。</li>
  <li>静态模式下 <code>plunge</code> / <code>slosh</code> / <code>blast</code> 直接 return；<code>setLevel</code> 直接对位并重绘；<code>blastLiquids</code> 跳过蓄力直接 <code>detonate</code>，<code>detonate</code> 里因 <code>reducedMotion?.matches</code> 跳过 <code>shock.fire</code>，而液池与胶囊的 <code>blast</code> 在静态模式下也无效，所以成功发送后只剩表单重置与字段收起，没有任何动画。</li>
  <li>CSS 里 <code>.morph</code>、<code>.morph-label</code>、<code>.field-row</code>、<code>.morph-input</code> 的 <code>transition</code> 与 <code>animation</code> 也被关闭，圆钮到胶囊的形变变成瞬间切换。</li>
</ul>

<h2>代码讲解</h2>

<h3>1. 初始化五个 Liquid 和一个 Shockwave</h3>
<p><code>initLiquids()</code> 先按池子的参数创建 56 列的主液池，再遍历 <code>fields</code> 为每个胶囊创建 18 列的小液面；胶囊画布通过函数 ref <code>setLiquidRef</code> 收进 <code>pillCanvases</code>，DOM 节点通过 <code>rowRefs[key].querySelector('.morph')</code> 找到并缓存到 <code>morphEls</code>，供后续尺寸同步、命中检测与爆炸使用。最后 <code>applyReducedMotion()</code> 设置静态/动态，<code>setLevel(expanded.value)</code> 把液位放到当前展开状态对应的高度，<code>redraw()</code> 画第一帧。</p>
<pre><code class="language-ts">const initLiquids = () =&gt; {
  const card = cardRef.value
  const poolCanvas = poolRef.value
  if (!card || !poolCanvas) return

  pool = new Liquid(poolCanvas, {
    columns: 56, fill: 0.3, couple: 4200, bubbles: 8, bubbleSize: [2, 5],
    alpha: 0.92, wallClimb: 3, ambient: 3.6, surfaceDepth: 8,
  })
  pool.resize(card.clientWidth, card.clientHeight)

  for (const f of fields) {
    const canvas = pillCanvases[f.key]
    const morph = rowRefs[f.key]?.querySelector('.morph') as HTMLElement | null
    if (!canvas || !morph) continue
    morphEls[f.key] = morph
    const liquid = new Liquid(canvas, {
      columns: 18, fill: 0.52, couple: 1500, bubbles: 2, bubbleSize: [1.2, 2.6],
      wallClimb: 1.6, idle: 0.5, ambient: 1.6, surfaceDepth: 3,
    })
    liquid.resize(morph.clientWidth, morph.clientHeight)
    pillLiquids[f.key] = liquid
  }

  applyReducedMotion()
  setLevel(expanded.value)
  redraw()
}</code></pre>
<p>液位本身不直接写 <code>Liquid</code> 的内部状态，而是统一走 <code>setLevel</code>：收起态取姓名行顶边减 10px，展开态取该行底边加 2px（消息栏再补行高增量），调用 <code>pool.setLevel(level)</code> 让弹簧把液面送过去；减弱动态下立即 <code>redraw()</code>。</p>

<h3>2. Liquid.step：环形冲击波扫过液面，再做波动方程积分</h3>
<p>节选的是 <code>step(dt)</code> 子步循环里的两段核心逻辑：先倒序遍历所有 <code>ring</code>（这样 <code>splice</code> 删除过期圈不会漏项），把还没出生（<code>r ≤ 0</code>）的圈跳过；再对每根水柱做一次显式的波动方程积分，壁面镜像就是那两行 <code>i &gt; 0 ? hgt[i - 1] : self</code>。</p>
<pre><code class="language-ts">for (let k = this.rings.length - 1; k &gt;= 0; k--) {
  const ring = this.rings[k]!
  ring.r += ring.speed * h
  if (ring.r &gt; ring.max) {
    this.rings.splice(k, 1)
    continue
  }
  if (ring.r &lt;= 0) continue
  const fade = 1 - ring.r / ring.max
  const w2 = ring.width * ring.width
  for (let i = 0; i &lt; n; i++) {
    const px = (i / (n - 1)) * this.w
    const py = this.levelY + hgt[i]!
    const d = Math.hypot(px - ring.x, py - ring.y) - ring.r
    if (d &gt; ring.width || d &lt; -ring.width) continue
    const kk = Math.exp(-(d * d) / (0.5 * w2))
    vel[i] = vel[i]! - ring.strength * fade * kk * h
  }
}

for (let i = 0; i &lt; n; i++) {
  const self = hgt[i]!
  const left = i &gt; 0 ? hgt[i - 1]! : self
  const right = i &lt; n - 1 ? hgt[i + 1]! : self
  const x = i / (n - 1)
  const wave = f1 * Math.sin(t * 1.7 + x * 5.2) + f2 * Math.sin(t * 2.9 - x * 9.4 + 1.3)
  const acc = -TENSION * self + couple * (left + right - 2 * self) + wave
  vel[i] = (vel[i]! + (acc + push * turb[i]!) * h) * damp
}</code></pre>
<p>注意 <code>py</code> 用的是 <code>this.levelY + hgt[i]</code>，所以冲击波作用在「当前起伏着的液面」上而不是静止液位；<code>t = this.time</code> 在每个子步里累加 <code>h</code>，保证行波相位与物理时间同步。</p>

<h3>3. Liquid.blast：一次发多圈尾随波，并安排液面抬升</h3>
<pre><code class="language-ts">blast(x, strength, opts = {}) {
  if (this.isStatic) return
  const cx = x * this.w
  const cy = opts.y ?? this.surfaceAt(x)
  const far = Math.max(
    Math.hypot(cx, cy),
    Math.hypot(this.w - cx, cy),
    Math.hypot(cx, this.h - cy),
    Math.hypot(this.w - cx, this.h - cy)
  )
  const speed = Math.max(520, far * 1.35)
  const count = Math.max(1, opts.rings ?? 3)
  for (let k = 0; k &lt; count; k++) {
    this.rings.push({
      x: cx, y: cy,
      r: -k * speed * 0.11,
      speed: speed * (1 - k * 0.06),
      max: far * 1.05 + 60,
      strength: strength * (k === 0 ? 1 : 0.55 / k),
      width: Math.max(16, this.w * 0.035) * (1 + k * 0.25),
      alpha: k === 0 ? 1 : 0.6,
    })
  }
  const lift = opts.lift ?? 0
  const hold = opts.hold ?? 0
  if (lift &gt; 0 &amp;&amp; hold &gt; 0) {
    this.liftPx = Math.min(lift, this.h * 0.45)
    this.holdTimer = hold
    this.ballistic = false
  }
}</code></pre>
<p>这里 <code>far</code> 是震源到容器四角的最大距离，决定波要跑多远才算扫完；<code>lift</code> 被 <code>this.h * 0.45</code> 封顶，防止极端参数把液面抬出容器。保持计时在 <code>step</code> 末尾递减（用帧间隔 <code>span</code> 而不是物理子步），到点后转入自由落体。</p>

<h3>4. Liquid.draw：先算两条液面曲线，再分层作画</h3>
<p><code>draw()</code> 开头先为每一列算出前缘 <code>ys[i]</code> 与顶面后缘 <code>yb[i]</code>：两者都减去壁面爬升 <code>c</code>，<code>yb</code> 额外用滞后 <code>shift</code> 列的高度并上移 <code>depth</code>；同时记录全屏最高的前缘 <code>front</code> 与后缘 <code>top</code> 作为后续渐变的锚点。如果 <code>front &gt; h</code> 说明液体完全在容器下方，只画波圈就返回。</p>
<pre><code class="language-ts">for (let i = 0; i &lt; n; i++) {
  const e = Math.min(i, n - 1 - i)
  const c = climb * Math.exp(-e / 1.4)
  const y = this.levelY + hgt[i]! - c
  const b = this.levelY + hgt[Math.min(n - 1, i + shift)]! - c - depth
  ys[i] = y
  yb[i] = b
  if (y &lt; front) front = y
  if (b &lt; top) top = b
}
if (front &gt; h) {
  // 液面在容器下方：液体不用画，但震荡圈仍然要画
  this.drawRings(this.o.alpha * this.themeAlpha)
  return
}</code></pre>
<p>之后的顺序是：本体填充 → 顶面填充 → 切到 <code>source-atop</code> 画壁面加深、受光带与气泡 → 切回 <code>source-over</code> 画后缘线、前缘暗边、柔光与亮线 → 逐段斜率闪光 → <code>drawRings(a)</code>。其中迎光段循环是：</p>
<pre><code class="language-ts">for (let i = 0; i &lt; n - 1; i++) {
  const y0 = ys[i]!
  const y1 = ys[i + 1]!
  const slope = (y1 - y0) / dx
  const glint = 1 - Math.abs(slope - 0.09) / 0.2
  if (glint &lt;= 0.05) continue
  ctx.strokeStyle = rgba(WHITE, 0.85 * glint * a)
  ctx.beginPath()
  ctx.moveTo(i * dx, y0)
  ctx.lineTo((i + 1) * dx, y1)
  ctx.stroke()
}</code></pre>

<h3>5. Shockwave：蓄力计时、自动引爆与 2D 波前</h3>
<p><code>charge()</code> 只负责登记蓄力状态（同时清掉现有波前与闪光）；真正的推进在 <code>step()</code> 里：蓄力期间只累加 <code>c.t</code>，到点先清 <code>charging</code>、再 <code>fire()</code>、再执行回调。非蓄力时才推进每一圈半径并递减闪光计时。</p>
<pre><code class="language-ts">charge(x: number, y: number, dur = 0.62, onFire?: () =&gt; void) {
  this.fronts = []
  this.flash = 0
  this.charging = { x, y, t: 0, dur, onFire }
}

step(dt: number) {
  const span = Math.min(Math.max(dt, 0), 0.05)
  if (this.charging) {
    const c = this.charging
    c.t += span
    if (c.t &gt;= c.dur) {
      this.charging = null
      this.fire(c.x, c.y)
      c.onFire?.()
    }
    return
  }
  for (let k = this.fronts.length - 1; k &gt;= 0; k--) {
    const f = this.fronts[k]!
    f.r += f.speed * span
    if (f.r &gt; f.max) this.fronts.splice(k, 1)
  }
  if (this.flash &gt; 0) this.flash = Math.max(0, this.flash - span)
}</code></pre>
<p><code>fire(x, y)</code> 按 <code>far</code> 决定波速并一次推入 <code>ringCount</code> 圈波前，同时把 <code>flash</code> 设为 <code>FLASH_TIME</code>、记下震源 <code>fx / fy</code>：</p>
<pre><code class="language-ts">fire(x: number, y: number) {
  const far = Math.max(
    Math.hypot(x, y),
    Math.hypot(this.w - x, y),
    Math.hypot(x, this.h - y),
    Math.hypot(this.w - x, this.h - y)
  )
  const speed = this.speedOpt || Math.max(520, far * 1.15)
  for (let k = 0; k &lt; this.ringCount; k++) {
    this.fronts.push({
      x, y,
      r: -k * speed * 0.14,
      speed: speed * (1 - k * 0.06),
      max: far * 1.08 + 40,
      width: Math.max(40, this.w * 0.1) * (1 + k * 0.2),
      alpha: k === 0 ? 1 : 0.8 / k,
    })
  }
  this.flash = FLASH_TIME
  this.fx = x
  this.fy = y
}</code></pre>
<p><code>draw()</code> 里先画蓄力（<code>drawCharge</code>：4 圈按 <code>far * 0.95 * (1 - ease) * (1 - i * 0.2) + 6</code> 收拢的波前 + 半径 <code>26 + 74 * ease</code> 的中心光球），再画震源闪光（径向渐变，<code>globalCompositeOperation = 'lighter'</code>），最后对每圈波前依次画色晕、外发光、亮带、内侧暗边与亮芯。<code>active</code> 的判定是 <code>fronts.length &gt; 0 || flash &gt; 0 || !!charging</code>，宿主据此决定是否继续步进与挂滤镜。</p>

<h3>6. Contact.vue：detonate 与蓄力编排</h3>
<p><code>blastLiquids</code> 先用按钮的 <code>$el</code> 算出按钮中心相对卡片的 <code>(ox, oy)</code>（按钮不存在时退回卡片中线与底边）。<code>detonate()</code> 是引爆回调：发波前、让池子「被震开」、再按距离延迟各胶囊的小震荡。</p>
<pre><code class="language-ts">const detonate = () =&gt; {
  // 震荡圈：从按钮中心荡开，盖在内容之上（减弱动态偏好下不播）
  if (shock &amp;&amp; !reducedMotion?.matches) shock.fire(ox, oy)

  pool?.blast(ox / cr.width, 1500, {
    y: oy,
    lift: Math.min(72, cr.height * 0.11),
    hold: 1,
    rings: 3,
  })

  for (const key of Object.keys(morphEls) as FieldKey[]) {
    const el = morphEls[key]
    const liquid = pillLiquids[key]
    if (!el || !liquid) continue
    const r = el.getBoundingClientRect()
    const dist = Math.hypot(r.left + r.width / 2 - bx, r.top + r.height / 2 - by)
    window.setTimeout(() =&gt; {
      // 震源落在胶囊外（下方），波前从那个方向扫进来
      liquid.blast(clamp((bx - r.left) / r.width, -0.5, 1.5), 1500, {
        y: by - r.top,
        rings: 2,
      })
    }, Math.min(650, dist * 0.9))
  }
}</code></pre>
<p>真正启动爆炸的分支在函数末尾：减弱动态或没有 <code>shock</code> 时直接 <code>detonate()</code>；否则登记 <code>shockX / shockY</code>、采集被推元素、置 <code>pushActive = true</code>，再启动蓄力并排 4 次 <code>gather</code>。</p>
<pre><code class="language-ts">const gather = (k: number) =&gt; {
  pool?.plunge(clamp(ox / cr.width, 0, 1), 260 + 160 * k)
  pool?.slosh(-70)
}

if (!shock || reducedMotion?.matches) {
  detonate()
  return
}

shockX = ox
shockY = oy
pushed = Array.from(card.querySelectorAll&lt;HTMLElement&gt;('.card-caption, .field-row')).map((el) =&gt; {
  const r = el.getBoundingClientRect()
  return {
    el,
    cx: r.left + r.width / 2 - cr.left,
    cy: r.top + r.height / 2 - cr.top,
    dx: 0, dy: 0, vx: 0, vy: 0,
  }
})
pushActive = true
shock.charge(ox, oy, CHARGE_SEC, detonate)
for (let i = 0; i &lt; 4; i++) window.setTimeout(() =&gt; gather(i / 3), (i * CHARGE_SEC * 1000) / 4)</code></pre>
<p><code>i</code> 从 0 到 3，<code>k = i / 3</code> 让下陷强度从 260 递增到 420，时间点均匀分布在 <code>CHARGE_SEC</code> 内；<code>detonate</code> 在蓄力结束的那一帧由 <code>Shockwave.step</code> 调用，与最后一次 <code>gather</code> 几乎同时发生。</p>

<h3>7. stepPush：波前推开 DOM，弹簧拉回</h3>
<pre><code class="language-ts">const stepPush = (dt: number) =&gt; {
  if (!pushActive || !shock) return
  const span = Math.min(Math.max(dt, 0), 0.05)
  const charge = shock.chargeProgress
  let alive = false
  for (const p of pushed) {
    const d = Math.hypot(p.cx - shockX, p.cy - shockY) || 1
    const ux = (p.cx - shockX) / d
    const uy = (p.cy - shockY) / d
    if (charge &gt; 0) {
      // 蓄力：往震源方向吸，越蓄越紧
      const pull = 1500 * charge * charge
      p.vx -= ux * pull * span
      p.vy -= uy * pull * span
    }
    for (const f of shock.wavefronts) {
      if (f.r &lt;= 0) continue
      const gap = d - f.r
      if (Math.abs(gap) &gt; f.width) continue
      const k = Math.exp(-(gap * gap) / (2 * (f.width * 0.5) ** 2))
      const acc = 9000 * f.alpha * k
      p.vx += ux * acc * span
      p.vy += uy * acc * span
    }
    // 弹簧回位（欠阻尼：推出去再荡回来）
    p.vx += (-p.dx * 210 - p.vx * 15) * span
    p.vy += (-p.dy * 210 - p.vy * 15) * span
    p.dx += p.vx * span
    p.dy += p.vy * span
    if (Math.abs(p.dx) &gt; 0.05 || Math.abs(p.dy) &gt; 0.05 || Math.abs(p.vx) &gt; 0.5 || Math.abs(p.vy) &gt; 0.5) {
      alive = true
      const s = 1 + Math.min(0.08, Math.hypot(p.dx, p.dy) * 0.006)
      p.el.style.transform = \`translate3d(\${p.dx.toFixed(2)}px, \${p.dy.toFixed(2)}px, 0) scale(\${s.toFixed(3)})\`
    } else if (p.el.style.transform) {
      p.el.style.transform = ''
    }
  }
  if (!alive &amp;&amp; !shock.active) {
    pushActive = false
    for (const p of pushed) p.el.style.transform = ''
  }
}</code></pre>

<h3>8. updateWarp：每帧生成 96×96 环形矢量贴图</h3>
<p><code>updateWarp()</code> 先调用 <code>syncWarpGeometry()</code> 同步像素矩形，再在没有任何波前且 <code>charge ≤ 0</code> 时返回 false；否则惰性创建一次 96×96 的 <code>warpCanvas</code>，逐像素写入位移向量：</p>
<pre><code class="language-ts">const ease = charge * charge
const data = warpCtx.createImageData(WARP_N, WARP_N)
const px = data.data

for (let j = 0; j &lt; WARP_N; j++) {
  const y = -WARP_PAD + (j / (WARP_N - 1)) * H
  for (let i = 0; i &lt; WARP_N; i++) {
    const x = -WARP_PAD + (i / (WARP_N - 1)) * W
    const dx = x - cx
    const dy = y - cy
    const d = Math.hypot(dx, dy) || 1
    let m = 0
    if (charge &gt; 0) {
      for (let k = 0; k &lt; 4; k++) {
        const r = far * 0.95 * (1 - ease) * (1 - k * 0.2) + 6
        const gap = d - r
        m -= (0.4 + 0.5 * charge) * (1 - k * 0.18) * Math.exp(-(gap * gap) / (2 * 48 * 48))
      }
    }
    for (const f of fronts) {
      if (f.r &lt;= 0) continue
      const gap = d - f.r
      const s = f.width * 0.45
      const fade = Math.pow(Math.max(0, 1 - f.r / f.max), 1.15) * f.alpha
      m += fade * Math.exp(-(gap * gap) / (2 * s * s))
    }
    const k = (j * WARP_N + i) * 4
    px[k] = 128 + 127 * Math.max(-1, Math.min(1, (dx / d) * m))
    px[k + 1] = 128 + 127 * Math.max(-1, Math.min(1, (dy / d) * m))
    px[k + 2] = 128
    px[k + 3] = 255
  }
}

warpCtx.putImageData(data, 0, 0)
img.setAttribute('href', warpCanvas.toDataURL('image/png'))
disp.setAttribute('scale', String(Math.round(warpScaleFor(w))))</code></pre>
<p>其中 <code>cx / cy</code> 是 <code>shockX / shockY</code>，<code>W = w + WARP_PAD * 2</code>、<code>H = h + WARP_PAD * 2</code>；<code>far</code> 是震源到卡片四角的最大距离（与 Shockwave 内部同一套公式）。<code>syncWarpGeometry()</code> 把 <code>filter</code> 与 <code>feImage</code> 的 <code>x / y / width / height</code> 统一设成 <code>-WARP_PAD / -WARP_PAD / W / H</code>，这正是修掉重影的关键。tick 里根据返回值维护 <code>warping</code>：</p>
<pre><code class="language-ts">if (shock?.active) {
  shock.step(dt)
  shock.draw()
  // 空间扭曲：只在震荡进行时挂上滤镜，结束后摘掉
  if (updateWarp()) warping.value = true
} else if (warping.value) {
  warping.value = false
}</code></pre>

<h3>9. 按需加载与样式层顺序</h3>
<p>按钮库用 <code>defineAsyncComponent</code> 把组件和它的样式表一起拆成独立 chunk；<code>main.ts</code> 先导入声明层顺序的 <code>layers.css</code>，再导入项目自己的 <code>globals.css</code>（组件库样式已随按钮异步加载，不再出现在这里）：</p>
<pre><code class="language-ts">const GlassActionButton = defineAsyncComponent(async () =&gt; {
  const [mod] = await Promise.all([
    import('@techglint/liquid-glass-vue'),
    import('@techglint/liquid-glass-vue/style.css'),
  ])
  return mod.GlassActionButton
})

// src/styles/layers.css
// @layer reset, components, properties, theme, base, utilities;

// src/main.ts（样式导入顺序）
import '@/styles/layers.css'
import '@/styles/globals.css'</code></pre>
<p>模板里按钮放在 <code>.btn-slot</code> 内（<code>min-height: calc(48px + 0.4rem)</code> 先占住高度，chunk 到了不跳版），<code>v-if="btnReady"</code> 在 window <code>load</code> 之后由 <code>requestIdleCallback(run, { timeout: 2500 })</code> 置真（不支持时退回 <code>setTimeout(run, 1200)</code>），不等滚到联系区才下载。</p>`;export{e as default};
