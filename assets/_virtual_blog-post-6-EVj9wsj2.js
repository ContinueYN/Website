const e=`<p>深色主题「银河夜」是整个背景里技术密度最高的部分：没有贴图、没有 WebGL，只用一条二次贝塞尔曲线和一块几百像素宽的低分辨率像素场，就算出了斜贯夜空的写实银河。本文拆解它的带坐标映射、逐像素噪声合成、月面贴图，以及让主题切换不再掉帧的分片异步烘焙。所有代码都在 <code>src/components/ArtBackground.vue</code> 中，与上篇的浅色「晨曦湖岸」共用同一块 Canvas 和主循环。</p>

<h2>实现效果</h2>

<h3>夜空与银河</h3>
<p>切换主题后（画布淡出 0.5s、260ms 后重建再淡入），你看到的是：</p>
<ul>
  <li><strong>天幕</strong>：纵向渐变 <code>#030614 → #060c22（0.4）→ #0a1230（0.76）→ #0f163c</code>，叠三团半径约为短边 0.62～0.72 倍的大色晕（靛蓝 <code>#1b2f80</code>、紫 <code>#3b2374</code>、深蓝 <code>#17225f</code>），最外侧再压一圈暗角（中心透明 → 边缘 <code>rgba(2,4,12,0.4)</code>）。</li>
  <li><strong>银河</strong>：一条自左下向右上斜贯、略带上拱的星带，两端都伸出屏幕外；半宽 <code>bandW0 = max(44, min(0.125h, 0.105w))</code>，在银心附近鼓起、两端收窄。内部是蓝紫外晕、淡蓝白亮云带、暖金核球（位于 <code>CORE_T = 0.34</code>，约 <code>(0.27w, 0.81h)</code> 的左下方），核球翼侧还有一小团玫红发射星云和一团青蓝反射星云。</li>
  <li><strong>暗尘</strong>：一条蜿蜒穿过银心的主裂谷、成片的丝状暗纹和团块暗云，把发光的星云剪出发光云与暗尘交织的层次；其上再罩一层半分辨率细颗粒云絮和 7 团低透明度的彩色薄纱（玫红 / 橙 / 金 / 紫 / 蓝）。</li>
  <li><strong>星点</strong>：全天稀疏微星 + 沿星带高斯分布的密集微星（带状膨胀段更密）+ 约 86 颗带大气光晕的亮星（1440 宽时为 86 颗，随视口宽度在 0.7～1.2 倍间缩放），其中 5.5% 是半径 2.2～3px 的「主角星」，带很淡的十字星芒。</li>
  <li><strong>满月</strong>：悬在 <code>(0.78w, 0.16h)</code>，半径 <code>max(32, 0.055 × min(w, h))</code>，有一张 560px 的写实月面贴图：月海、辐射纹、环形山、颗粒噪点，只有一层很淡的月晕，没有同心圆环。</li>
</ul>

<h3>动态：浮游、呼吸、漂流、流星</h3>
<p>静态夜空之上叠了六类动效，全部由 <code>time</code> 或帧间隔 <code>dt</code> 驱动：</p>
<table>
  <thead>
    <tr><th>动效</th><th>实现方式</th><th>关键参数</th></tr>
  </thead>
  <tbody>
    <tr><td>整片夜空浮游</td><td>以屏幕中心为轴做平移 + 旋转 + 呼吸缩放，再画静态层、星云、漂星和近星</td><td>平移 <code>min(34, 0.03w) × min(18, 0.02h)</code> px；旋转上限 <code>0.055</code> rad（390×844 竖屏自动收到 <code>0.0298</code> rad）；缩放 <code>1.17 ± 0.015</code>；各分量周期 26～103s</td></tr>
    <tr><td>星云光团呼吸游移</td><td>10 团 <code>glowSprite</code> 贴图在带坐标里小幅摆动，按星带切线方向旋转并横向拉长</td><td><code>tSwing</code> 0.032～0.05，<code>dnSwing</code> 0.1～0.18，<code>stretch</code> 1.35～1.85；亮度脉冲由两个不同频率的正弦合成</td></tr>
    <tr><td>顺银河漂流的亮星</td><td>带坐标 <code>t</code> 匀速增加，越过 <code>[0.16−0.08, 0.9+0.08]</code> 后从另一端循环</td><td><code>speed</code> 0.004～0.01 /s，25% 逆向 ×0.55；数量 <code>clamp(w·h/34000, 10, 44)</code></td></tr>
    <tr><td>近星闪烁</td><td>相位按 <code>2π / period</code> 累加，亮度按 <code>tw^1.25</code> 塑形</td><td>周期 0.9～3.6s；半径 0.5～1.65px（12% 额外 +0.9px）；9% 带十字星芒；62% 落在银河附近</td></tr>
    <tr><td>满月呼吸</td><td>只缩放 <code>drawImage</code> 的目标尺寸</td><td>半径 <code>1 + 0.022 sin(0.5t)</code>；贴图尺寸为 <code>moon.r × 4.8</code></td></tr>
    <tr><td>流星</td><td>速度方向角 0.42～1.05 rad 向右下坠落，尾迹两层渐变描边 + 亮头 + 碎屑</td><td>间隔 2.6～5.4s，10% 概率双发（第二颗延迟 0.1s）；8% 火流星（更慢、更粗、尾更长）；尾长 160～260 / 280～420px</td></tr>
  </tbody>
</table>
<p>指针进入窗口后，深色主题还会以每 0.045s 一次、55% 的概率在指针处溅出星屑（最多 20 个，72% 淡紫 <code>#c4b5fd</code>、其余白色），并在指针下垫一团 220px、透明度 0.045 的紫色柔光；流星拖尾也会按 <code>dt × 26</code> 的概率迸出碎屑星尘。</p>

<h3>主题切换不再卡顿</h3>
<p>深色静态层（银河像素场 + 云粒 + 合成整层 + 远星层）的烘焙被拆成多个时间片。浅色模式启动约 1.6 秒后，如果页面可见且用户没切到深色，就在空闲时以 4ms 时间片预热深色层；预热完成后，首次切到深色会直接命中缓存，画布淡出 260ms 后立即淡入，几乎无等待。只有在缓存未命中（比如刚缩放过窗口）时，才会先显示一层兜底夜空渐变，后台按 7ms 时间片烤完再淡入。</p>

<h2>技术 / 设计 / 架构要点</h2>

<p>深色静态层由三张离屏画布和两张全幅缓存画布组成：</p>
<table>
  <thead>
    <tr><th>层</th><th>分辨率</th><th>算法</th><th>合成到 darkSky / 每帧</th></tr>
  </thead>
  <tbody>
    <tr><td><code>milky.glow</code></td><td><code>bw = clamp(0.42w, 280, 680)</code>，<code>bh = bw·h/w</code>（1440×900 时 605×378，每像素约 2.38 CSS px）</td><td>逐像素：带坐标 + 域扭曲 + fBm 权重 + 发光星云斑</td><td><code>lighter</code> 放大贴入 <code>darkSky</code></td></tr>
    <tr><td><code>milky.dust</code></td><td>同上</td><td>逐像素：暗云团 + 脊状细纹 + 沿带蜿蜒的主裂谷</td><td><code>source-over</code> 贴在云粒之后</td></tr>
    <tr><td><code>grain</code></td><td><code>0.46w × 0.46h</code>（1440×900 时 662×414）</td><td>两层灰度噪声；<code>destination-in</code> 以 glow 为遮罩</td><td><code>overlay</code>，<code>globalAlpha = 0.55</code></td></tr>
    <tr><td><code>veil</code>（彩纱）</td><td>矢量，无离屏</td><td>7 团径向渐变贴图沿星带摆放</td><td>直接画进 <code>darkSky</code>，<code>lighter</code></td></tr>
    <tr><td><code>darkSky</code></td><td>全幅 × dpr</td><td>天幕 + 色晕 + 银河三层 + 彩纱 + 暗角</td><td>每帧 1 次 <code>drawImage</code></td></tr>
    <tr><td><code>farStars</code></td><td>全幅 × dpr</td><td>全天微星 + 银河密集微星 + 亮星光晕，全部一次性烘焙</td><td>每帧 1 次 <code>drawImage</code></td></tr>
  </tbody>
</table>

<ul>
  <li><strong>坐标映射是核心抽象</strong>：整条银河只有一条二次贝塞尔曲线，一切与银河有关的东西——像素场的噪声坐标、星带微星、亮星位置、近星、星云光团、漂流亮星、彩色薄纱——都通过 <code>(t, dn)</code> 这一套带坐标来定义，再经 <code>bandPointAt</code> 换回屏幕坐标。几何改了，全部内容自动跟随。</li>
  <li><strong>噪声各向同性</strong>：沿带方向 <code>U = t × bandSpan</code>，横向 <code>V = dn = d / w(t)</code>，两者都以「带半宽」为长度单位；<code>bandSpan</code> 由可见段弧长反推（<code>clamp(visibleLen / bandW0 × 1.35, 6, 48)</code>），所以 1440×900 是 16.03、390×844 是 30.83，窄屏上噪声团块不会被拉成长条。</li>
  <li><strong>可复现的随机</strong>：远星层的星点布局用固定种子 <code>seededRng(424242)</code>，彩色薄纱用 <code>seededRng(778899)</code>，同一尺寸重建结果一致；像素场里的 fBm 本身是确定性哈希函数，意味着异步分片从哪一行接着烤都不影响结果。</li>
  <li><strong>低分辨率烘焙 + 高质量放大</strong>：星云与暗尘只算约 0.42 倍宽度的像素，再用 <code>imageSmoothingQuality = 'high'</code> 放大到全屏；放大带来的柔化反而更像弥散星云，成本却降到约 1/5。</li>
  <li><strong>时间片异步 + 尺寸缓存</strong>：<code>DarkBuildJob</code> 记录每个阶段的行游标 <code>py</code>，<code>pumpDarkJob(job, budgetMs)</code> 每次用 <code>performance.now()</code> 计时，超时就 <code>setTimeout(..., 0)</code> 让出主线程；缓存键是 <code>(darkLayersW, darkLayersH)</code> 与 <code>darkReady</code>。烘焙中途发现视口尺寸变了立即 <code>abortDarkJob</code>。</li>
  <li><strong>空闲预热</strong>：<code>scheduleDarkPrewarm()</code> 在每次 <code>buildLight()</code> 末尾调用，1.6s 后若仍是浅色且页面可见，就以 <code>ensureDarkLayers(4)</code> 低预算慢烤；取消与重建由 <code>prewarmTimer</code> 和 <code>cancelDarkJob()</code> 管理。</li>
  <li><strong>动效的稳态约束</strong>：整片夜空的旋转角度不是拍脑袋取的，而是从缩放余量和平移幅度反推出来的安全上限 <code>thetaMax</code>，保证任何时刻画面四角都不会露出白边。</li>
  <li><strong>减弱动效下的精确行为</strong>：<code>REDUCED</code> 时浮游变换归零（<code>zoom = 1</code>、<code>pan = 0</code>、<code>ang = 0</code>），星云不再游移（<code>pulse</code> 固定 0.62），漂星停止流动，不生成流星与星屑，近星相位仍推进（仍在闪烁），远星/近星/漂星数量分别乘 0.72 / 0.55 / 0.6。</li>
  <li><strong>隐藏标签页</strong>：与浅色共用 <code>animate</code> 里的 <code>document.hidden</code> 短路；预热回调里也会检查 <code>document.hidden</code> 与 <code>props.isDark</code>。</li>
</ul>

<blockquote>
  <p>设计取舍：银河本来可以写成 GLSL 片元着色器，但那会引入 WebGL 上下文、着色器编译与移动端兼容问题。这里选择把最贵的一步（逐像素噪声）放进「只在窗口尺寸变化或预热时跑一次」的后台任务，把每帧成本压到两张全幅贴图加少量动态元素，于是切主题、滚动、缩放都不掉帧。</p>
</blockquote>

<h2>原理拆解</h2>

<h3>星带是一条二次贝塞尔曲线</h3>
<p>星带骨架是一条标准的二次贝塞尔曲线 <code>B(t) = (1−t)²P0 + 2(1−t)tP1 + t²P2</code>，切线为 <code>B'(t) = 2(1−t)(P1−P0) + 2t(P2−P1)</code>。三个控制点全部按视口比例给出，而且两个端点都放在屏幕外：</p>
<ul>
  <li><code>P0 = (0.03w, 1.28h)</code>（屏幕下方），<code>P1 = (0.37w, 0.63h)</code>，<code>P2 = (0.8w, −0.26h)</code>（屏幕上方）。如果端点在屏幕内，星带会在视野边缘被截出一条直边；端点伸出屏幕后，能看到的只有星带中段 <code>t ∈ [0.16, 0.9]</code>，两端自然淡出。</li>
  <li>半宽 <code>bandHalfWidth(t) = bandW0 × (0.82 + 0.38 · exp(−(t − 0.34)² / (2 × 0.16²)))</code>：在银心 <code>CORE_T = 0.34</code> 处最宽（1.2 倍），远离银心后收窄到 0.82 倍。</li>
</ul>
<p>为什么要有 <code>bandSpan</code>？逐像素噪声是在 <code>(U, V)</code> 平面上采样的：<code>V = dn = d / w(t)</code> 已经是「以带半宽为单位」的横向距离；只有让 <code>U = t · bandSpan</code> 也用「带半宽」做单位，噪声的一格在物理空间里才近似是正方形，才会长出团块状星云。可见段弧长除以 <code>bandW0</code> 得到的就是「屏幕内能看到多少个带半宽的长度」，再乘 1.35 的密度系数即可。</p>

<h3>从屏幕坐标反求 (t, d)：粗采样 + 三分细化</h3>
<p>正向映射 <code>(t, dn) → (x, y)</code> 是显式的，但烘焙像素场时方向相反：已知屏幕点 <code>(x, y)</code>，要找到曲线上离它最近的点。这个最近点满足 <code>(B(t) − X) · B'(t) = 0</code>，看起来可以直接用牛顿法迭代求解，但早期版本正是栽在这里：</p>
<ul>
  <li>距离平方 <code>D(t) = |B(t) − X|²</code> 作为 <code>t</code> 的函数，在点远离星带时并不是单峰函数；导函数 <code>D'(t) = 2(B(t) − X)·B'(t)</code> 会出现多个零点，甚至在局部变平（二阶导 <code>D''(t) = 2(|B'|² + (B − X)·B'')</code> 可正可负）。</li>
  <li>牛顿步长 <code>D'/D''</code> 在远离星带的区域会被放大，迭代值冲出 <code>[0, 1]</code> 后被夹到边界，于是大片屏幕区域的 <code>t</code> 都停在 0 或 1。此时 <code>U = t · bandSpan</code> 几乎不变，而 <code>V = dn</code> 仍随屏幕位置变化——噪声只剩下横向变化，银河就被拉成了顺着星带方向的一排平行丝带，这正是旧版「条纹感」的来源。</li>
</ul>
<p>现在的做法完全避开导数，分两步求最近点：</p>
<ol>
  <li><strong>粗采样</strong>：<code>setupBand()</code> 在 64 个等距参数点上预先算好 <code>bandSampleX/Y</code>，求最近点只需 64 次距离比较，得到最近邻下标 <code>best</code>。</li>
  <li><strong>三分细化</strong>：把区间缩到 <code>[best−1, best+1]</code> 这一段（宽度 2/63 ≈ 0.0317），然后迭代 7 次：取两个三等分点 <code>m1 = lo + (hi−lo)/3</code>、<code>m2 = hi − (hi−lo)/3</code>，比较 <code>D(m1)</code> 与 <code>D(m2)</code>，丢掉函数值较大的那一侧外侧的 1/3。每次区间缩为原来的 2/3，7 次后只剩 <code>(2/3)^7 ≈ 5.85%</code>，约 0.00186 的参数宽度，最终取区间中点。</li>
</ol>
<p>三分法只需要「在初始区间内单峰」这一个条件，而这是最近邻小区间里由曲线的光滑性保证的，不需要计算二阶导，也不会发散。由于 <code>t</code> 是 <code>(x, y)</code> 的连续函数（相邻像素的初始区间即使换了最近邻，也指向同一个局部极小），<code>U</code> 在整个屏幕范围内连续变化，星云团块的形态不再随位置断裂；视口变化时 <code>ensureBand()</code> 按新尺寸惰性重建几何，连续性对每种尺寸都成立。</p>
<p>有了 <code>t</code>，<code>bandCoords</code> 再算切向量 <code>T = (tx, ty)</code> 与偏移 <code>v = (x, y) − B(t)</code>：<code>side = vx · (−ty) + vy · tx</code> 是 <code>v</code> 在左法向 <code>(−ty, tx)</code> 上的投影，用它决定符号，距离大小取 <code>|v|</code>，于是得到带符号的横向距离 <code>d</code> 与该处半宽 <code>w</code>。</p>

<h3>从带坐标回到屏幕</h3>
<p><code>bandPointAt(t, dn, out)</code> 做的是逆映射：先求曲线上的点 <code>C</code> 与切线 <code>T</code>，沿左法向 <code>(−ty, tx)/|T|</code> 偏移 <code>dn · w(t)</code>，同时输出切线角 <code>ang = atan2(ty, tx)</code> 与该处半宽 <code>w</code>。所有动态元素都复用它：</p>
<ul>
  <li>远星层里的银河微星：<code>t</code> 在可见区间内均匀分布，<code>dn</code> 取高斯分布（Box-Muller）乘 0.62，离带心越远亮度按 <code>exp(−0.32 · dnRaw²)</code> 衰减，<code>t</code> 越靠近银心概率越高（<code>bulge = 0.65 + 0.35 · exp(−(t − 0.34)² / (2 · 0.22²))</code> 作为接受概率）。</li>
  <li>流动星云团与漂流亮星：只存 <code>(t, dn)</code>，每帧对 <code>t</code>（或 <code>dn</code>）做小幅正弦偏移后再调 <code>bandPointAt</code>，所以它们会自然沿着星带弯曲的方向滑行。</li>
  <li>彩色薄纱：7 团色晕的圆心直接由 <code>bandPointAt(t, dn)</code> 给出，半径 <code>bs.w × lerp(0.55, 1.05, rnd()) × scale</code> 也随该处半宽缩放。</li>
</ul>

<h3>逐像素合成：归一化权重 + 光学厚度</h3>
<p><code>bakeMilkyRow</code> 对星云像素场里的每一行逐像素执行。第一步先判断 <code>dn</code> 是否超出 ±3.4，再用 <code>edge = smoothstep(3.4, 2.0, |dn|)</code> 在带外做渐隐，避免像素场在截止处留下一条硬边。接着用两层噪声做<strong>横向域扭曲</strong>：<code>dW = dn + warpA × 1.15 + warpB × 0.45</code>，后面所有高斯包络都改用 <code>dW</code>，于是星带轮廓会鼓起、凹进，边缘变成絮状。</p>
<p>发光部分由 5 个成分加权混合：</p>
<ol>
  <li><strong>蓝紫外晕 <code>wo</code></strong>：<code>(mid × 0.56 + halo × 0.26)</code> 两个宽度 1.05 / 1.55 的高斯，再乘上 <code>bankS</code>（大尺度明暗）、<code>coreAlong</code>（沿带向银心收拢）与 <code>coreSuppress</code>。</li>
  <li><strong>淡蓝白亮云 <code>wi</code></strong>：<code>(tight × 0.72 + mid × 0.3)</code> 乘上由粗到细的 <code>billowS / bankS / mottleS / gritS</code> 四个噪声项，再乘 1.5 与 <code>coreSuppress</code>。它是星云「絮状纹理」的主要来源。</li>
  <li><strong>暖金核球 <code>ww</code></strong>：<code>(coreBulge × 1.35 + coreHot × 1.05) × coreBroken</code>；<code>coreBulge</code> 沿带方向宽度 0.105、横向 0.72，<code>coreHot</code> 更紧（0.058 / 0.4），<code>coreBroken</code> 用噪声把核球打碎成 <code>0.58 + 0.42 × smoothstep(…)</code> 的明暗块。</li>
  <li><strong>玫红星云斑 <code>wHii</code></strong> 与<strong>青蓝星云斑 <code>wCy</code></strong>：各自是「噪声阈值 × 沿带高斯 × 横向高斯」再乘 0.3 / 0.34，前者中心在 <code>(dt = 0.07, dW = 0.3)</code>，后者在 <code>(0.15, −0.3)</code>。</li>
</ol>
<p>关键的一行是 <code>coreSuppress = 1 − 0.74 × coreBulge</code>：核球越亮，冷色云被压得越狠，否则按权重混色时蓝紫会掺进暖光，把金色核球染成脏粉色。随后：</p>
<ul>
  <li><strong>颜色</strong>取加权平均 <code>Σ(色_i × w_i) / Σw</code>，这样各个权重同比例增大时只改变亮度、不改变色相；</li>
  <li><strong>覆盖率</strong>取 <code>alpha = (1 − exp(−total × 1.14)) × 255 × edge</code>，即随着总权重增大，透明度像光学厚度一样平滑趋于饱和，不会在权重累加时突然「爆白」。</li>
</ul>
<p>暗尘层用同一个循环顺手写完：<code>dMassS</code> 是被中尺度噪声打散的暗云团；<code>vein1 = (1 − |2·fbm − 1|)^7</code>、<code>vein2</code> 用 8 次方，把噪声的 0.5 等值线压成蜿蜒的细丝，再用 <code>veinGate</code> 噪声控制成片出现；主裂谷以 <code>rOff = 0.2 sin(9.5t + 0.8) + (valueNoise(t·3.6 + 3.3, 0.5) − 0.5) × 1.6</code> 为中线、<code>rWid = 0.16 + 0.2 × valueNoise(t·5.2 + 1.7, 2.2)</code> 为宽度的横向高斯，同样被噪声打断。四项加权后乘 <code>dustEnv × 0.92 × edge</code> 并夹到 0.8。暗尘在核球附近会从冷黑 <code>rgb(5,8,20)</code> 过渡到偏暖的 <code>rgb(24,13,22)</code>，模拟「被暖光照过的尘」。暗尘单独成一张画布，之后以 <code>source-over</code> 盖在发光层上，天然就是把星云「剪开」。</p>

<h3>噪声与云粒蒙版</h3>
<p>噪声基元是整数哈希值噪声：<code>noiseHash</code> 用三个大质数做 <code>Math.imul</code> 混淆再经过 <code>h ^= h &gt;&gt;&gt; 13; h = h * 1274126177; h ^= h &gt;&gt;&gt; 16</code> 的雪崩，最后乘 <code>1/2³²</code> 映射到 <code>[0, 1)</code>；<code>valueNoise</code> 在四个角哈希之间用五次缓动 <code>fx³(fx(6fx − 15) + 10)</code> 做双线性插值；<code>fbm</code> 叠加 2～3 层，每层坐标先乘一个略偏离 2 的系数再加常数偏移（<code>x·2.03 + 17.13</code>、<code>y·1.97 + 9.71</code>），避免所有倍频都对齐到同一组网格上产生方向性伪影。</p>
<p>云粒层（<code>grain</code>）是另一套更简单的逐像素计算：<code>big = fbm(xx·0.034 + 3.7, yy·0.05 + 1.9, 211, 2)</code> 横向稍拉长，<code>fine = valueNoise(xx·0.11 + 7.3, yy·0.15 + 4.1, 223)</code> 是更细的碎粒，灰度 <code>v = clamp(128 + (big − 0.5) × 200 + (fine − 0.5) × 150, 0, 255)</code>。它是一张以 128 为中性的灰度图：在 <code>overlay</code> 混合下，比 128 亮的地方提亮、比 128 暗的地方压暗，中性灰不改变底色。写完 <code>putImageData</code> 后，<code>finishGrainBake</code> 用 <code>destination-in</code> 把星云发光层按比例缩放后画上去——<code>destination-in</code> 的规则是「结果 = 目标 × 源 alpha」，所以云絮只保留在星云明亮的地方，暗处天空保持干净。</p>

<h3>月面贴图</h3>
<p><code>getMoonSprite()</code> 只烘焙一次，结果缓存在模块级变量 <code>moonSprite</code> 里。画布 560×560，圆心 <code>c = 280</code>，月盘半径 <code>mr = 0.21 × 560 = 117.6px</code>，整个绘制包在 <code>x.clip()</code> 的圆里：</p>
<ol>
  <li><strong>月晕</strong>：在裁剪之前画一层从 <code>mr × 0.92</code> 到 <code>s × 0.5</code> 的径向渐变，<code>rgba(248,232,186,0.17)</code> 起，只有柔光，没有同心圆环。</li>
  <li><strong>月盘底色</strong>：径向渐变 <code>#f4efe0 → #e9e1cb（0.72）→ #d8cbaa（0.93）→ #bfae8b</code>，满月几乎没有临边昏暗，只在最外缘收一点。</li>
  <li><strong>月海</strong>：14 团软椭圆（10 团大月海 + 4 团打散边缘的小暗区），坐标以月半径为单位，颜色统一 <code>rgba(106,101,94, a)</code>、<code>a</code> 在 0.2～0.48 之间，各自带旋转角，叠出不规则暗区。</li>
  <li><strong>辐射纹</strong>：三组射线系统——第谷（下方，16 条、最长 0.78mr、透明度 0.42）、哥白尼（10 条、0.3mr、0.34）、开普勒（8 条、0.24mr、0.3）。每条是从亮斑出发、由亮到透明的线性渐变描边，长度在 <code>(0.45 + 0.55 × rnd)</code> 倍内随机。</li>
  <li><strong>环形山</strong>：7 个带柔边的亮斑（第谷、哥白尼、开普勒、阿里斯塔克等），加 4 个「暗底 + 亮缘」的坑。</li>
  <li><strong>体积感</strong>：一道左上略亮、右下略暗的径向渐变，幅度很小。</li>
  <li><strong>颗粒噪点</strong>：<code>getImageData</code> 取出月盘外接正方形，对每个像素的 R/G/B 加上 ±7.5 的随机偏移（B 通道 ×0.9），alpha 不动，再 <code>putImageData</code> 写回。</li>
</ol>
<p>最后一步有两个细节：<code>putImageData</code> 是直接替换像素而不是合成，所以不受 <code>clip()</code> 约束，但代码只改 RGB、不碰 <code>d[i + 3]</code>，月盘边缘与月晕的透明度保持原样，噪点不会把边缘啃出锯齿。绘制时目标尺寸是 <code>moon.r × 4.8 × breathing</code>，而贴图里月盘半径是 <code>0.21 × 560</code>，两者相除：<code>0.21 × 4.8 = 1.008</code>，屏幕上的月盘半径恰好约等于 <code>moon.r</code>（1440×900 时约 49.5px），多出来的 4.8 倍余量留给月晕。月亮是在整片夜空浮游变换 <code>x.restore()</code> 之后才画的，因此它不会跟着星空旋转平移。</p>

<h3>整片夜空浮游的边界约束</h3>
<p>浮游变换依次是：平移到 <code>(w/2 + panX, h/2 + panY)</code> → 旋转 <code>ang</code> → 缩放 <code>zoom</code> → 平移回 <code>(−w/2, −h/2)</code>，即绕屏幕中心旋转缩放，再整体平移。为了旋转平移后不露边，缩放的下限 <code>Sfloor = S0 − Samp = 1.155</code> 提供每侧约 7.75% 的余量：水平方向余量 <code>(Sfloor − 1) · w / 2</code>，扣除最大平移 <code>panAx</code> 和 4px 安全边后，剩下的横向余量除以「旋转时角点需要的纵向让位 <code>Sfloor · h / 2</code>」就是角度上限；纵向同理。取三个约束的最小值：</p>
<pre><code class="language-ts">const thetaMax = Math.max(0, Math.min(
  0.055,
  (Sfloor * w * 0.5 - w * 0.5 - panAx - 4) / (Sfloor * h * 0.5),
  (Sfloor * h * 0.5 - h * 0.5 - panAy - 4) / (Sfloor * w * 0.5)
))</code></pre>
<p>代入具体尺寸：1440×900 下两个几何上限分别是 0.1416 与 0.0574，1920×1080 下是 0.1777 与 0.0556，都大于硬上限 0.055，所以横屏时角度取到 0.055 rad（约 3.15°）；390×844 竖屏下横向余量只有 <code>0.155 × 195 − 11.7 − 4 ≈ 14.5px</code>，除以 <code>1.155 × 422 ≈ 487</code> 得到 0.0298 rad（约 1.71°），所以竖屏上旋转幅度会自动收小。实际角度是 <code>thetaMax × (0.74 sin(0.24t) + 0.26 sin(0.117t + 1.3))</code>，三个不同频率的正弦叠加让平移、旋转、缩放永不同步，运动看起来没有周期感。</p>

<h3>分片异步烘焙与缓存</h3>
<p><code>ensureDarkLayers(budgetMs = 7)</code> 先查缓存 <code>darkLayersCached(cssW, cssH)</code>，再检查是否已有同尺寸任务在跑，都没有才取消旧任务、确保星带几何、创建 <code>MilkyBake</code> 并调用 <code>pumpDarkJob</code>。一个任务分四个阶段推进：</p>
<ol>
  <li><strong>阶段 1</strong>：<code>bakeMilkyRow</code> 逐行填 glow / dust 两个 <code>ImageData</code>，完成后 <code>putImageData</code> 并释放 <code>milky</code>；</li>
  <li><strong>阶段 2</strong>：<code>bakeGrainRow</code> 逐行填云粒，完成后 <code>finishGrainBake</code> 以 glow 为遮罩；</li>
  <li><strong>阶段 3a</strong>：单独一片调用 <code>composeDarkSky</code> 合成整层（单独占一个时间片，避免和远星层叠在一起超时）；</li>
  <li><strong>阶段 3b</strong>：<code>buildFarStars()</code>，写入 <code>darkSky / darkLayersW / darkLayersH / darkReady</code>，若此时正有主题切换在等（<code>pendingRevealToken ≥ 0</code>）就通知它淡入画布。</li>
</ol>
<p>每个阶段循环里都用 <code>performance.now() − start &gt;= budgetMs</code> 判断是否让出；只要还有行没烤完，就用 <code>window.setTimeout(() =&gt; pumpDarkJob(job, budgetMs), 0)</code> 预约下一片。切主题的 7ms 预算比预热用的 4ms 更激进：前者用户已经在等，后者只在浅色空闲时后台慢烤。</p>

<h2>代码讲解</h2>

<h3>1. 星带几何：控制点、采样表与噪声跨度</h3>
<p><code>setupBand()</code> 只在视口尺寸变化后被 <code>ensureBand()</code> 调用。它计算半宽、控制点、64 点采样表，并用可见段弧长推导 <code>bandSpan</code>：</p>
<pre><code class="language-ts">function setupBand() {
  const w = cssW
  const h = cssH
  bandW0 = Math.max(44, Math.min(h * 0.125, w * 0.105))
  bandPts = { x0: w * 0.03, y0: h * 1.28, x1: w * 0.37, y1: h * 0.63, x2: w * 0.8, y2: -h * 0.26 }
  for (let i = 0; i &lt; BAND_SAMPLES; i++) {
    const t = i / (BAND_SAMPLES - 1)
    bandSampleX[i] = bandX(t)
    bandSampleY[i] = bandY(t)
  }
  let visibleLen = 0
  for (let i = 1; i &lt; BAND_SAMPLES; i++) {
    const t1 = i / (BAND_SAMPLES - 1)
    if (t1 &lt; BAND_T_LO || t1 - 1 / (BAND_SAMPLES - 1) &gt; BAND_T_HI) continue
    visibleLen += Math.hypot(bandSampleX[i]! - bandSampleX[i - 1]!, bandSampleY[i]! - bandSampleY[i - 1]!)
  }
  bandSpan = clamp((visibleLen / bandW0) * 1.35, 6, 48)
  bandCssW = w
  bandCssH = h
}</code></pre>
<p>同样的尺寸下实测：1440×900 时 <code>bandW0 = 112.5</code>、可见段弧长 1336px、<code>bandSpan = 16.03</code>；390×844 时 <code>bandW0</code> 触底为 44、弧长 1005px、<code>bandSpan = 30.83</code>。星带在窄屏上更细长，噪声跨度随之增大，像素场里的云团尺寸相对屏幕保持稳定。</p>

<h3>2. 反求最近点：粗采样 + 三分细化</h3>
<p><code>nearestBandT</code> 先用预采样表做全局定位，再在邻域内做 7 次三分搜索；紧接着的 <code>bandCoords</code> 用切线把偏移分解成带符号距离与带坐标：</p>
<pre><code class="language-ts">function nearestBandT(x: number, y: number): number {
  let best = 0
  let bd = Infinity
  for (let i = 0; i &lt; BAND_SAMPLES; i++) {
    const dx = x - bandSampleX[i]!
    const dy = y - bandSampleY[i]!
    const d2 = dx * dx + dy * dy
    if (d2 &lt; bd) {
      bd = d2
      best = i
    }
  }
  const step = 1 / (BAND_SAMPLES - 1)
  let lo = Math.max(0, (best - 1) * step)
  let hi = Math.min(1, (best + 1) * step)
  for (let i = 0; i &lt; 7; i++) {
    const third = (hi - lo) / 3
    const m1 = lo + third
    const m2 = hi - third
    const d1x = x - bandX(m1)
    const d1y = y - bandY(m1)
    const d2x = x - bandX(m2)
    const d2y = y - bandY(m2)
    if (d1x * d1x + d1y * d1y &lt; d2x * d2x + d2y * d2y) hi = m2
    else lo = m1
  }
  return (lo + hi) / 2
}</code></pre>
<p><code>bandCoords</code> 再把这套最近点结果变成带坐标：由 <code>t</code> 求曲线上的点与切向量，用左法向判定偏移的符号，再输出带符号距离 <code>d</code> 与该处半宽 <code>w</code>：</p>
<pre><code class="language-ts">function bandCoords(x: number, y: number, out: { t: number; d: number; w: number }) {
  const p = bandPts
  const t = nearestBandT(x, y)
  const mt = 1 - t
  const cx = mt * mt * p.x0 + 2 * mt * t * p.x1 + t * t * p.x2
  const cy = mt * mt * p.y0 + 2 * mt * t * p.y1 + t * t * p.y2
  const tx = 2 * (mt * (p.x1 - p.x0) + t * (p.x2 - p.x1))
  const ty = 2 * (mt * (p.y1 - p.y0) + t * (p.y2 - p.y1))
  const tl = Math.hypot(tx, ty) || 1
  const vx = x - cx
  const vy = y - cy
  // 左法向：沿带前进方向逆时针转 90°
  const side = vx * -ty + vy * tx
  out.t = t
  out.d = side &gt;= 0 ? Math.hypot(vx, vy) : -Math.hypot(vx, vy)
  out.w = bandHalfWidth(t)
}</code></pre>
<p>注意 <code>out</code> 是调用方传入的复用对象（烘焙时是 <code>m.bc</code>），每个像素调用 <code>bandCoords</code> 不会产生任何分配。代价方面，每个像素约 64 次距离比较 + 7 次迭代 × 2 个参数点，这正是整个烘焙里最重的一步，也是必须分片的原因。</p>

<h3>3. 星云像素场：从带坐标到四个权重</h3>
<p>下面摘自 <code>bakeMilkyRow</code> 的前半段：坐标换算、带外渐隐、域扭曲、高斯包络、核球与三组主权重。<code>bankS / billowS / mottleS / gritS</code> 以及后文用到的 <code>billow / mottle</code>，是由 <code>fbm</code> 与 <code>valueNoise</code> 得到的四个明暗场（种子 47、67、83、97）及其平滑结果，核心表达式如下：</p>
<pre><code class="language-ts">bandCoords(wx, wy, bc)
const dn = bc.d / bc.w
if (dn &gt; 3.4 || dn &lt; -3.4) continue
const edge = smoothstep(3.4, 2.0, Math.abs(dn))       // 带外渐隐
const t = bc.t
const dt = t - CORE_T
const U = t * bandSpan
const V = dn
// 1) 二维域扭曲：让星带轮廓鼓起、凹进、边缘成絮状
const warpA = fbm(U * 0.55 + 1.7, V * 0.55 + 3.1, 11, 2) - 0.5
const warpB = valueNoise(U * 1.35 + 5.2, V * 1.35 + 7.4, 29) - 0.5
const dW = dn + warpA * 1.15 + warpB * 0.45
// 2) 三个横向高斯包络 + 两个纵向高斯（银心）
const coreAlong = Math.exp(-(dt * dt) / (2 * 0.11 * 0.11))
const tight = Math.exp(-0.5 * dW * dW)
const mid = Math.exp(-0.5 * (dW / 1.05) * (dW / 1.05))
const halo = Math.exp(-0.5 * (dW / 1.55) * (dW / 1.55))
const ct = dt / 0.105
const cv = (dW - 0.04) / 0.72
const coreBulge = Math.exp(-0.5 * (ct * ct * 0.8 + cv * cv))
const coreHot = Math.exp(-0.5 * ((dt / 0.058) * (dt / 0.058) + ((dW - 0.04) / 0.4) * ((dW - 0.04) / 0.4)))
const coreSuppress = 1 - 0.74 * clamp(coreBulge, 0, 1)
const coreBroken = 0.58 + 0.42 * smoothstep(0.34, 0.68, billow * 0.6 + mottle * 0.4)
// 3) 三种底色各自的权重
const wo = (mid * 0.56 + halo * 0.26) * (0.38 + 0.62 * bankS) * (0.3 + 0.16 * coreAlong) * (0.2 + 0.8 * coreSuppress)
const cloudEnv = tight * 0.72 + mid * 0.3
const wi = cloudEnv * (0.42 + 0.58 * billowS) * (0.55 + 0.45 * bankS) * (0.58 + 0.42 * mottleS) * (0.76 + 0.24 * gritS) * 1.5 * coreSuppress
const ww = (coreBulge * 1.35 + coreHot * 1.05) * coreBroken</code></pre>
<p>后半段把五种颜色按权重归一化写入 <code>gd</code>，并把暗尘写入 <code>dd</code>。<code>gd[idx + 3]</code> 的 <code>1 − exp(−total × 1.14)</code> 让透明度随总权重饱和；暗尘用 <code>dustEnv</code> 限制在带内、银心附近更重：</p>
<pre><code class="language-ts">const total = wo + wi + ww + wHii + wCy
const idx = (py * bw + px) * 4
if (total &gt; 0.004) {
  gd[idx] = (outerR * wo + innerR * wi + warmR * ww + 255 * wHii + 92 * wCy) / total
  gd[idx + 1] = (outerG * wo + innerG * wi + warmG * ww + 124 * wHii + 198 * wCy) / total
  gd[idx + 2] = (outerB * wo + innerB * wi + warmB * ww + 150 * wHii + 255 * wCy) / total
  gd[idx + 3] = (1 - Math.exp(-total * 1.14)) * 255 * edge
}
// 主裂谷：蜿蜒穿过银心的宽暗带（被噪声打断，不是一条干净的直线）
const rOff = 0.2 * Math.sin(t * 9.5 + 0.8) + (valueNoise(t * 3.6 + 3.3, 0.5, 181) - 0.5) * 1.6
const rWid = 0.16 + 0.2 * valueNoise(t * 5.2 + 1.7, 2.2, 191)
const rq = (dn - rOff) / rWid
const rift = Math.exp(-0.5 * rq * rq) * (0.45 + 0.55 * smoothstep(0.3, 0.72, valueNoise(U * 1.4 + 7.7, V * 1.4 + 3.3, 193)))
const dustEnv = (tight * 0.72 + mid * 0.46) * (0.4 + 0.6 * Math.exp(-0.5 * (dt / 0.32) * (dt / 0.32)))
const dustA = clamp((dMassS * 0.46 + vein1 * 0.28 * veinGate + vein2 * 0.12 * veinGate + rift * 0.5) * dustEnv * 0.92 * edge, 0, 0.8)
if (dustA &gt; 0.01) {
  const warmDust = smoothstep(0.3, 0.85, coreBulge)
  dd[idx] = lerp(5, 24, warmDust)
  dd[idx + 1] = lerp(8, 13, warmDust)
  dd[idx + 2] = lerp(20, 22, warmDust)
  dd[idx + 3] = dustA * 255
}</code></pre>
<p>彩色星云斑的两种颜色就藏在前四行里：玫红 <code>(255, 124, 150)</code>、青蓝 <code>(92, 198, 255)</code>，它们不参与蓝色 / 暖色的插值，而是作为独立成分直接加权平均。暗尘在核球附近从冷调 <code>(5, 8, 20)</code> 过渡到暖调 <code>(24, 13, 22)</code>。</p>

<h3>4. 夜空合成：三层不同混合模式各司其职</h3>
<p><code>composeDarkSky</code> 在渐变天幕与三团色晕之后，按「发光星云 → 云粒 → 暗尘 → 彩纱 → 暗角」的顺序合成。三种 <code>globalCompositeOperation</code> 的切换是整张图的层次来源：</p>
<pre><code class="language-ts">x.imageSmoothingEnabled = true
x.imageSmoothingQuality = 'high'
x.globalCompositeOperation = 'lighter'
x.drawImage(band.glow, 0, 0, w, h)
if (grain) {
  x.globalCompositeOperation = 'overlay'
  x.globalAlpha = 0.55
  x.drawImage(grain, 0, 0, w, h)
  x.globalAlpha = 1
}
x.globalCompositeOperation = 'source-over'
x.drawImage(band.dust, 0, 0, w, h)
paintBandVeil(x, w, h)</code></pre>
<p><code>lighter</code> 让星云叠在深色天幕上只增亮；<code>overlay</code> 让以 128 为中性的云粒只改变对比度（亮处更絮、暗处更净）；<code>source-over</code> 让暗尘直接遮挡星云发光，最后 <code>paintBandVeil</code> 用 7 团 <code>lighter</code> 的低透明度色晕补上照片里常见的玫红 / 青蓝 / 紫 / 琥珀色彩层次，再压一圈暗角把视线收向画面中央。</p>

<h3>5. 分片推进：每个时间片只烤到预算用完</h3>
<p>以阶段 1 为例（阶段 2、3a、3b 结构相同）：每烤一行检查一次耗时，超出 <code>budgetMs</code> 就把剩余工作预约到下一个宏任务；每完成一个阶段还会检查视口是否变化，变了就中止整个任务：</p>
<pre><code class="language-ts">function pumpDarkJob(job: DarkBuildJob, budgetMs: number) {
  if (job.cancelled) return
  const start = performance.now()
  const outOfDate = () =&gt; job.w !== cssW || job.h !== cssH

  // 阶段 1：银河像素场逐行
  const milky = job.milky
  if (milky) {
    while (milky.py &lt; milky.bh) {
      bakeMilkyRow(milky, milky.py)
      milky.py++
      if (performance.now() - start &gt;= budgetMs) break
    }
    if (milky.py &lt; milky.bh) {
      job.timer = window.setTimeout(() =&gt; pumpDarkJob(job, budgetMs), 0)
      return
    }
    if (outOfDate()) {
      abortDarkJob(job)
      return
    }
    milky.gx.putImageData(milky.gImg, 0, 0)
    milky.dx.putImageData(milky.dImg, 0, 0)
    job.layers = { glow: milky.glow, dust: milky.dust }
    job.milky = null
    if (performance.now() - start &gt;= budgetMs) {
      job.timer = window.setTimeout(() =&gt; pumpDarkJob(job, budgetMs), 0)
      return
    }
  }</code></pre>
<p>1440×900 下需要烤 378 行 glow / dust（每行 605 像素）和 414 行云粒（每行 662 像素）；按 7ms 预算被切成多个时间片，期间 <code>requestAnimationFrame</code> 照常运行，页面滚动和淡出动画不会被阻塞。任务完成后 <code>darkSky / darkLayersW / darkLayersH / darkReady</code> 被写入，下次同尺寸直接用缓存；若此时有主题切换在等（<code>pendingRevealToken</code>），就调用 <code>revealCanvasAfterSwitch(tk)</code> 让画布淡入。</p>

<h3>6. 整片夜空浮游与星云光团</h3>
<p><code>drawDark</code> 开头先算出安全角度上限，再用三个不同频率的正弦分别驱动旋转、平移和缩放；随后 <code>save → translate → rotate → scale → translate</code>，在这个坐标系里画静态夜空、远星以及 <code>lighter</code> 下的星云光团、漂星和近星，最后 <code>restore</code> 再画不受浮游影响的满月与流星：</p>
<pre><code class="language-ts">const S0 = 1.17
const Samp = 0.015
const Sfloor = S0 - Samp
const panAx = Math.min(34, w * 0.03)
const panAy = Math.min(18, h * 0.02)
const thetaMax = Math.max(0, Math.min(
  0.055,
  (Sfloor * w * 0.5 - w * 0.5 - panAx - 4) / (Sfloor * h * 0.5),
  (Sfloor * h * 0.5 - h * 0.5 - panAy - 4) / (Sfloor * w * 0.5)
))
const s1 = REDUCED ? 0 : Math.sin(time * 0.24)
const s2 = REDUCED ? 0 : Math.sin(time * 0.117 + 1.3)
const s3 = REDUCED ? 0 : Math.sin(time * 0.073 + 0.6)
const ang = thetaMax * (0.74 * s1 + 0.26 * s2)
const panX = REDUCED ? 0 : panAx * (0.72 * Math.sin(time * 0.21 + 0.4) + 0.28 * s3)
const panY = REDUCED ? 0 : panAy * (0.7 * s2 + 0.3 * Math.sin(time * 0.061 + 2.2))
const zoom = REDUCED ? 1 : S0 + Samp * Math.sin(time * 0.12 + 0.9)
x.save()
x.translate(w / 2 + panX, h / 2 + panY)
x.rotate(ang)
x.scale(zoom, zoom)
x.translate(-w / 2, -h / 2)</code></pre>
<p>星云光团的循环则完全在带坐标里工作：<code>tt / dd</code> 是 <code>g.t / g.dn</code> 加正弦摆动，<code>bandPointAt</code> 换回屏幕坐标与切线角，贴图沿切线旋转并按 <code>g.stretch</code> 横向拉长，亮度与半径各由一个慢速正弦调制（减弱动效时三项摆动全部锁死，脉冲固定为 0.62）。漂星与近星的绘制紧随其后，读数来自 <code>updateDark</code> 中推进的相位和 <code>t</code>：</p>
<pre><code class="language-ts">x.globalCompositeOperation = 'lighter'
const bs = { x: 0, y: 0, ang: 0, w: 0 }
for (const g of nebulaGlows) {
  const w1 = time * g.speed * 0.32 + g.phase
  const w2 = time * g.speed * 0.9 + g.phase * 1.7
  const tt = g.t + (REDUCED ? 0 : Math.sin(w1) * g.tSwing)
  const dd = g.dn + (REDUCED ? 0 : Math.cos(w1 * 0.83 + 1.1) * g.dnSwing)
  bandPointAt(tt, dd, bs)
  const pulse = REDUCED ? 0.62 : 0.5 + 0.5 * Math.sin(w2)
  const a = g.base * (0.22 + 0.78 * pulse)
  const r = g.r * (REDUCED ? 1 : 0.86 + 0.2 * Math.sin(time * g.speed * 0.55 + g.phase + 1.1))
  x.globalAlpha = a
  x.save()
  x.translate(bs.x, bs.y)
  x.rotate(bs.ang)
  x.drawImage(glowSprite(g.color), -r * g.stretch, -r, r * 2 * g.stretch, r * 2)
  x.restore()
}</code></pre>

<h3>7. 月面颗粒：getImageData / putImageData 逐像素扰动</h3>
<p><code>getMoonSprite()</code> 的最后一步是整张月面贴图里唯一一次逐像素操作。它只取月盘外接正方形，用线性同余序列产生 ±7.5 的噪声加到 RGB 上，alpha 原封不动：</p>
<pre><code class="language-ts">// 细颗粒：月面粗糙的质感（putImageData 不受 clip 影响，alpha 原样保留）
const bx = Math.floor(c - mr)
const size = Math.ceil(mr * 2)
const img = x.getImageData(bx, bx, size, size)
const d = img.data
let sd = 12345
for (let i = 0; i &lt; d.length; i += 4) {
  sd = (sd * 1103515245 + 12345) &amp; 0x7fffffff
  const nz = (sd / 0x7fffffff - 0.5) * 15
  d[i] = clamp(d[i]! + nz, 0, 255)
  d[i + 1] = clamp(d[i + 1]! + nz, 0, 255)
  d[i + 2] = clamp(d[i + 2]! + nz * 0.9, 0, 255)
}
x.putImageData(img, bx, bx)
x.restore()</code></pre>
<p>噪声幅度 15 的一半就是 ±7.5，蓝通道略小一点让颗粒偏暖；因为 alpha 字节没有改动，<code>putImageData</code> 虽然在 <code>clip()</code> 之内调用，却不会影响月盘外月晕已经画好的半透明像素。同一张贴图在每帧只是被 <code>drawImage</code> 缩放绘制，月面细节全部来自这一次性烘焙。</p>

<h3>8. 主题切换的等待与显露</h3>
<p>切到深色时不一定马上有缓存可画。监听器先淡出并记下令牌，260ms 后调用 <code>rebuildScene()</code>，再根据三种情况决定何时淡入：</p>
<pre><code class="language-ts">window.setTimeout(() =&gt; {
  if (token !== switchToken) return
  rebuildScene()
  if (!val) {
    revealCanvasAfterSwitch(token)
  } else if (darkLayersCached(cssW, cssH)) {
    revealCanvasAfterSwitch(token)
  } else if (darkJob &amp;&amp; !darkJob.cancelled) {
    pendingRevealToken = token
  } else {
    // 烘焙失败（拿不到 2D 上下文等）：直接亮出兜底夜空，别把画布卡在黑屏
    revealCanvasAfterSwitch(token)
  }
}, 260)</code></pre>
<p>最理想的情况是浅色空闲预热已经完成，第二次判断直接命中缓存，画布在淡出结束的那一刻就淡入；未命中时进入第三种情况，<code>pumpDarkJob</code> 收尾时发现 <code>pendingRevealToken &gt;= 0</code> 再触发淡入，期间画布上画的是 <code>drawDark</code> 里的兜底渐变（<code>#030614 → #070d25 → #0f163c</code>），而不是黑屏。而连续快速切换主题时，<code>switchToken</code> 递增会让过期的 <code>setTimeout</code> 和 <code>revealCanvasAfterSwitch</code> 自动失效；组件卸载时则清掉 <code>resizeTimer / prewarmTimer</code> 并 <code>cancelDarkJob()</code>。</p>`;export{e as default};
