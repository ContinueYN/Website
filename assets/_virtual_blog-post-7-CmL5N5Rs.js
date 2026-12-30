const e=`<p>首页 Hero 是访客看到的第一屏，我在这一屏里叠了三套互不相干的动效：书法字「余诺」从描边到填墨、随滚动碎裂并消失的玻璃卡片、以及一只既能调音量又能开关音乐的玻璃胶囊摆锤。表面上是三种完全不同的交互，实现上却共享同一条原则——所有视觉属性都是某个进度量 p 的纯函数，再由指数平滑让渲染「慢半拍」，于是无论上滚还是下滚都天然可逆。下面把三套动效的进度模型、几何构造、物理方程以及踩过的坑逐一拆开。</p>
<h2>实现效果</h2>
<h3>书法：两字同绘，描完填墨</h3>
<p>标题第一行是纯文字的「HELLO, I'M」，第二行是两个 SVG 书法字：「余」取自 <code>public/assets/余.svg</code>、「诺」取自 <code>public/assets/诺.svg</code> 的笔画折线轮廓，按等高（桌面 140px、平板 100px、小屏 80px）并排，余字用 <code>#a097f2</code>、诺字用 <code>#97b9f2</code>。开场时两字的所有笔画同时起笔：前 70% 进度以细描边（<code>stroke-width: 2.5</code>、圆头圆角）沿轮廓走一圈，后 30% 进度把 <code>fill-opacity</code> 从 0 渐显到实心墨色。整段开场绘制耗时 <code>DRAW_DURATION = 2000</code> ms，用 <code>easeOutCubic</code> 收尾。</p>
<p>起笔时机很讲究：桌面端开场 3D 转场层 <code>.cluster-intro</code> 卸载后页面才真正可见，所以 <code>updateCalligraphy</code> 每帧检测 DOM 中是否还存在 <code>.cluster-intro</code>，消失的那一刻才记下 <code>drawStartT</code>；移动端等无转场路径根本不会出现该节点，挂载后即起笔。</p>
<p>滚动会反向重放这段过程：在滚过 0.6 个视口高度（<code>SCROLL_RANGE = 0.6</code>）之内，字从「完整实心」退回「只剩轮廓」，再退到「完全消失」；往回滚则先重新描边、再填墨。因为目标是即时跟随滚动值的，而显示值以约 0.5s 的时间常数平滑趋近，所以快速滚动时能明显看到「先褪实心、再收笔」的可感知过渡。</p>
<h3>玻璃卡片：随滚动碎裂，滚出视野前完全消失</h3>
<p>Hero 的主体是一张液态玻璃卡片（<code>.hero-content</code>：磨砂渐变底、<code>backdrop-filter: blur(8px) saturate(1.5)</code>、36px 圆角、内阴影高光），左侧是标题与两个按钮，右侧是头像、声纹画布和摆锤。向下滚动时，卡片在某一刻被替换成 5 块玻璃碎片：1 块左上角小缺口、1 块左侧大块、1 块左下角、1 块右侧大块、1 块右下角。碎片沿手工定义的锯齿状主裂缝向各自方向漂移、旋转：位移按卡片宽高归一化（例如右侧大块右移卡片宽的 4.5%、下移 5%、转 2.8°），左侧大块几乎只下沉。到了进度 0.5 之后碎片开始淡出，到进度 1 时整层彻底隐藏——此时卡片底边还高出视口底部 15vh，也就是说卡片是在滑出屏幕之前「碎完、散尽」的，而不是带着残影滚出去。</p>
<p>细节上有三层叠加：最底层 <code>.card-ghost</code> 只保留 <code>backdrop-filter</code> 模糊与投影，随进度在 p∈[0, 0.4] 淡出；中间层 <code>.shatter-layer</code> 里是每块碎片一个 <code>.shard</code> 包装器，每个包装器里有真实卡片的 DOM 克隆（用 <code>clip-path: polygon()</code> 裁成碎片形状）和一层只描裂缝边的 SVG 断面高光（宽 7px 的半透明白晕 + 宽 1.3px 的亮线），高光强度由 <code>--edge</code> 在 p∈[0, 0.12] 内渐显，p=0 时完整卡片上不会凭空出现线条。</p>
<p>整个过程完全可逆：往上滚，碎片会沿原路合拢、恢复不透明、断面高光收掉，最终重新变回可以拖摆锤的真实卡片。若用户开启 <code>prefers-reduced-motion: reduce</code>，碎裂整体关闭（<code>shatterEnabled</code> 为 false），卡片保持完整。</p>
<h3>音量摆锤：胶囊、弹弓线与磁吸星环底座</h3>
<p>头像圆（330×330）里横着一只 22×54px 的玻璃药丸胶囊，<code>role="slider"</code>，<code>aria-valuenow</code> 绑定当前音量百分比。两条「弹弓线」固定锚在圆框正上、正下两点（12 点与 6 点钟），线另一端连到胶囊上下端；胶囊被拖离圆心时线被拉长，胶囊还会朝圆心微倾（最大 10°），靠近两端时倾角归零以对齐竖直的胶囊仓。</p>
<p>音量映射是<strong>居中最响、越靠边越轻</strong>：<code>vol = 1 - |x| / xMax</code>，其中 <code>xMax</code> 等于头像半径（胶囊停靠时中心恰好落在圆缘）。胶囊内部通过 <code>--vol</code> 变量驱动两处纯 CSS 效果：<code>::after</code> 内芯液体的高度 <code>calc((100% - 6px) * var(--vol, 1))</code>、<code>::before</code> 两层错位气泡随液面显隐并上浮，所以液面本身就是一个音量表。容器 <code>.swing-volume</code> 上的 <code>is-off</code> 类（<code>!isPlaying</code>）会把胶囊降饱和降亮度、把气泡动画 <code>animation-play-state: paused</code>、把连线与底座整体压暗。</p>
<p>圆框左右两缘各有一座「磁吸星环底座」：软光环（椭圆径向渐变、呼吸缩放）、双层引力轨道（虚线描边的圆角矩形、呼吸）、上下两片可开合的磁爪（爪端带两个小圆点）、两颗环绕粒子、以及一圈入座脉冲。未入座时磁爪向外张开 7px 并各转 6°；胶囊靠近时底座整体点亮（<code>opacity = 0.35 + 0.65 * pull</code>）；真正抵达圆缘（行程 97% 以上且已锁定）的瞬间加 <code>is-seated</code>：磁爪合拢包住胶囊、内托与光环点亮、脉冲在 0.62s 内扩散淡出。</p>
<p>播放/暂停完全由拖拽物理承担，没有轻点开关、也没有播放图标：初始状态是暂停且锁定在左缘（<code>swingLatched = -1</code>），挂载后胶囊从圆心被弹簧「吸」进左槽落座；按住拖向中间，越过行程 15% 即解除锁定并开始播放；拖到任意一端超过 85%（<code>SWING.xOff = 0.85</code>）松手则锁定到那一端并暂停；中途松手则按甩动方向带惯性来回摆动；从边缘再拖回中间自动恢复播放。头像上的玻璃遮罩只由「左右入座状态转换」驱动：停靠右缘（<code>swingLatched === 1</code>）时遮罩溶解、头像恢复通透，回到左缘（<code>-1</code>）重新覆上；拖拽途中、松手摆动、未入座都不改变它。</p>
<h3>声纹光环：只在播放时绘制</h3>
<p>头像背后是一张 600×600 的 Canvas：以头像半径加 30px 的内边距为基准，绕圆均匀分布 80 根径向短棒，每根棒的高度由 AnalyserNode 对应频段的能量（<code>dataArray[i] / 255</code>）叠加三个确定性的正弦「噪声」得到，线宽 1.5~3.5px、圆头、沿棒方向的线性渐变（浅色主题白→薄荷绿 <code>rgb(167, 254, 215)</code>，深色主题紫 <code>rgb(138, 43, 226)</code>→<code>rgb(170, 126, 247)</code>）。80 根棒外还有一圈基准圆环和 8 圈半径随时间正弦起伏、透明度最高 0.15 的细环。暂停时绘制循环被取消，画布保留最后一帧，不占用后台 CPU。</p>
<h3>降级与适配</h3>
<ul>
<li><code>prefers-reduced-motion: reduce</code> 下关闭卡片碎裂（不再构建碎片克隆，滚动时卡片保持完整）；书法描边、摆锤与声纹仍保留。</li>
<li>968px 以下 Hero 改为单列、卡片圆角 28px、头像 250px；768px 以下用 <code>100svh/100dvh</code> 避免移动端地址栏收起导致首屏跳动；480px 以下头像 200px、书法字 80px。</li>
<li>头像图片强制 <code>draggable="false"</code> 并加 <code>-webkit-user-drag: none</code>，外层 <code>@dragstart.prevent</code>，防止拖动摆锤时浏览器劫持手势去拖图片导致 <code>pointercancel</code>。</li>
</ul>
<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead>
<tr><th>子系统</th><th>驱动量</th><th>渲染载体</th><th>可逆 / 降级</th></tr>
</thead>
<tbody>
<tr><td>书法「余诺」</td><td><code>target = min(introP, scrollP)</code>，τ = 0.5s</td><td>SVG <code>stroke-dashoffset</code> + <code>fill-opacity</code></td><td>目标由滚动值实时决定，上下滚对称；无额外降级</td></tr>
<tr><td>卡片碎裂</td><td><code>p = scrollY / 终点</code>，τ = 0.1s</td><td>5 个卡片克隆 + <code>clip-path</code>，叠 ghost 层与断面高光 SVG</td><td>p 的纯函数；p ≥ 1 直接 snap；reduced-motion 关闭</td></tr>
<tr><td>音量摆锤</td><td>阻尼弹簧状态 <code>(posX, velX)</code>、<code>swingLatched</code></td><td>内联 <code>transform</code>、SVG 连线端点、<code>class</code> 切换</td><td>连续物理积分，不存在时间线；无降级</td></tr>
<tr><td>声纹光环</td><td>AnalyserNode 频域 <code>dataArray</code></td><td>Canvas 2D（600×600）</td><td>暂停即停止 rAF，保留末帧</td></tr>
</tbody>
</table>
<ul>
<li><strong>几何与动画分离</strong>：<code>src/utils/heroShatter.ts</code> 只导出类型（<code>Pt</code>、<code>ShardDef</code>、<code>ShardGeo</code>）、常量（<code>TIMELINE</code>、<code>SHARDS</code>）与纯函数（<code>buildShards</code>、<code>separation</code>、<code>shardOpacity</code>、<code>smoothstep</code>、<code>clamp01</code>、<code>easeOutQuad</code>），完全不碰 DOM；<code>src/components/Hero.vue</code> 负责测量、克隆、RAF 循环、平滑与写样式。</li>
<li><strong>单一进度源</strong>：碎裂不记任何关键帧或时间线，只维护一个 <code>shatterP</code>；位移、旋转、不透明度、ghost 透明度、断面高光全部由它现场算出，所以「回滚」不需要任何逆向动画代码。</li>
<li><strong>真卡片与碎片层互换</strong>：真实卡片保留所有交互与音频状态；一旦 <code>p &gt; 0</code> 真卡片 <code>visibility: hidden</code>，改为显示碎片层。ghost 层是唯一保留 <code>backdrop-filter</code> 的元素，碎片自身只做 <code>clip-path</code> 裁剪，避免 5 份背景模糊叠加。</li>
<li><strong>同步而非重算</strong>：克隆不重新初始化声纹、摆锤或书法，每帧把真实节点的状态「抄」过去（canvas <code>drawImage</code>、<code>className</code>、<code>transform</code>、SVG 属性与 <code>--vol</code>）。</li>
<li><strong>音频竞态守卫</strong>：<code>ensurePlaying</code> 用 <code>playPending</code> 防止异步窗口内重复发起；<code>ensureAudioInited</code> 让并发调用共享同一个初始化 Promise；<code>AbortError</code> 视为正常打断静默处理。</li>
<li><strong>清理清单</strong>：<code>onBeforeUnmount</code> 里依次取消 4 个 RAF（书法、碎裂、摆锤、声纹），清掉重建定时器，断开 <code>cardObserver</code> / <code>themeObserver</code> / <code>fadeObserver</code> 与 <code>resize</code> 监听，暂停音频、断开 <code>source</code> 与 <code>analyser</code>、关闭 <code>audioContext</code>。</li>
</ul>
<h2>原理拆解</h2>
<h3>书法：两条进度曲线取最小值</h3>
<p>书法的目标进度由两个独立进度取小：</p>
<ul>
<li><code>introP = easeOutCubic(clamp01((now - drawStartT) / 2000))</code>：开场 2 秒把 0 推到 1。</li>
<li><code>scrollP = 1 - clamp01(scrollY / (innerHeight * 0.6))</code>：页顶为 1，滚过 0.6 个视口高度为 0。</li>
<li><code>target = Math.min(introP, scrollP)</code>：开场没画完时被 <code>introP</code> 卡住；开场画完后完全交给 <code>scrollP</code>。</li>
</ul>
<p>显示进度用指数平滑逼近目标：<code>displayP += (target - displayP) * (1 - Math.exp(-dt / SMOOTH_TAU))</code>，其中 <code>dt</code> 被钳在 <code>[0, 0.05]</code> 秒内（防止切后台回来后一步到位），差值小于 0.0005 时直接对齐。这条公式的好处是对任意帧率都等价于同一个连续时间常数 τ=0.5s 的一阶低通；它让「目标」即时跳变（滚动多少目标就是多少），而「显示」缓慢追随，正好构成可感知的褪墨与收笔过程。</p>
<p>显示进度再拆成两段：<code>drawP = clamp01(displayP / 0.7)</code> 驱动 <code>strokeDashoffset = len * (1 - drawP)</code>，<code>fillP = clamp01((displayP - 0.7) / 0.3)</code> 驱动 <code>fillOpacity</code>。前一式是标准的 SVG 描边动画：路径长度 <code>len = el.getTotalLength()</code>，<code>dasharray = len</code>、偏移从 <code>len</code> 减到 0，虚线窗口就沿轮廓推进一圈。</p>
<h3>碎裂进度与时间轴：p 的纯函数</h3>
<p>碎裂的终点不是「卡片滚出视口」，而是「卡片底边还高出视口底 15vh」：</p>
<ul>
<li><code>shatterEndPx = Math.max(1, cardBCR.bottom + scrollY - innerHeight * 0.15)</code>（卡片的文档底边减去 0.15vh）。</li>
<li>每帧 <code>target = clamp01(scrollY / shatterEndPx)</code>；若 <code>target &gt;= 1</code> 则 <code>shatterP = 1</code> 直接落定，否则用 τ = 0.1s 的同一指数平滑公式逼近。</li>
</ul>
<p>为什么终点要取 1 时直接 snap？如果继续平滑，滚动停下后 <code>shatterP</code> 会拖一条指数尾巴，碎片会在卡片已经快要滚出视野的位置仍留有残影。τ = 0.1s 本身也刻意选得很小：快速下滚时碎片不会滞后到滑出视野之后。而在回滚方向（从 p=1 往下滚），<code>target</code> 降到 1 以下后，<code>shatterP</code> 从 1 开始按同一公式回落到目标，碎片层随之重新出现。</p>
<p>其余所有量都是 p 的函数：</p>
<table>
<thead>
<tr><th>量</th><th>公式</th><th>p 区间行为</th></tr>
</thead>
<tbody>
<tr><td>碎片分离 <code>separation(p)</code></td><td><code>easeOutQuad(clamp01(p)) = 1 - (1-p)²</code></td><td>先快后慢；p=0 为 0、p=1 到位</td></tr>
<tr><td>碎片不透明度 <code>shardOpacity(p)</code></td><td><code>1 - smoothstep((p - 0.5) / 0.5)</code></td><td>前半段恒为 1；0.5→1 平滑降为 0，p=1 严格为 0</td></tr>
<tr><td>ghost 层透明度</td><td><code>1 - smoothstep(p / 0.4)</code></td><td>0→0.4 内把底板模糊与投影淡掉</td></tr>
<tr><td>断面高光 <code>--edge</code></td><td><code>smoothstep(p / 0.12)</code></td><td>0→0.12 渐显，之后恒为 1</td></tr>
</tbody>
</table>
<p>切换规则非常简洁：<code>broken = p &gt; 0</code>；<code>gone = broken &amp;&amp; op &lt;= 0</code>；<code>show = broken &amp;&amp; !gone</code>。真卡片在 <code>broken</code> 时隐藏，碎片层与 ghost 层只在 <code>show</code> 时可见。因为 <code>easeOutQuad(p)</code> 在 p→0⁺ 时约等于 p，且五块碎片的裁切多边形精确铺满整张卡片矩形，所以「换片」那一帧碎片与完整卡片逐像素一致，不会看到跳变；ghost 仍完全不透明，垫在碎片下方承担模糊与投影。</p>
<h3>裂缝几何：共享顶点切出五块无缝碎片</h3>
<p><code>heroShatter.ts</code> 顶部手工定义四条折线（坐标归一化：u∈[0,1] 向右、v∈[0,1] 向下，卡片左上角为原点）：贯穿上下的锯齿主裂缝 <code>M</code>（14 个点）、左上角锯齿缺口 <code>TL</code>（4 个点）、左下角直线 <code>BL</code>（2 个点）、右下角直线 <code>BR</code>（2 个点）。五块碎片的 <code>outline</code> 全部由这些点按「片内顺时针」拼出，相邻碎片引用的是同一批字面量顶点——这是「拼回去不漏缝」的关键：如果两块碎片各自写一份近似坐标，浮点误差会在边界留下 1px 级的缝；开发时也校验过五块多边形的面积之和恰为卡片面积的 1.0 倍（既无漏缝也无重叠）。</p>
<p>每块碎片还带三样东西：<code>runs</code>（落在本碎片边界上的裂缝折线，用来生成断面高光 SVG 的 <code>d</code>，不含卡片外缘）、<code>dx/dy/rot</code>（最大位移，dx 相对卡片宽、dy 相对卡片高，rot 为角度）。<code>buildShards(w, h)</code> 把归一化坐标换算成像素：<code>clip</code> 是 <code>polygon(...)</code> 字符串，<code>crack</code> 是 <code>runs</code> 拼成的多段路径，旋转中心 <code>(cx, cy)</code> 取多边形顶点的算术平均（重心近似）乘以宽高，位移乘上卡片宽高。五块碎片的运动参数如下：</p>
<table>
<thead>
<tr><th>id</th><th>位置</th><th>dx（×宽）</th><th>dy（×高）</th><th>rot</th></tr>
</thead>
<tbody>
<tr><td>tl</td><td>左上小缺口</td><td>-0.085</td><td>-0.16</td><td>-18°</td></tr>
<tr><td>left</td><td>左侧大块（沿主裂缝左侧）</td><td>-0.04</td><td>0.035</td><td>-2.4°</td></tr>
<tr><td>bl</td><td>左下角小三角</td><td>-0.075</td><td>0.2</td><td>13°</td></tr>
<tr><td>right</td><td>右侧大块（沿主裂缝右侧）</td><td>0.045</td><td>0.05</td><td>2.8°</td></tr>
<tr><td>br</td><td>右下角三角</td><td>0.08</td><td>0.19</td><td>-15°</td></tr>
</tbody>
</table>
<h3>碎片里的动态内容：每帧抄状态</h3>
<p>克隆的难点在于卡片不是静态 DOM：里面有 600×600 的声纹画布（内容全在 canvas 位图里）、SVG 摆锤（端点坐标写在 <code>x1/y1/x2/y2</code> 属性上、底座状态在 <code>class</code> 上、胶囊位移在 <code>transform</code> 与 <code>--vol</code> 上）、以及书法路径的 <code>strokeDashoffset</code> / <code>fillOpacity</code>。<code>cloneNode(true)</code> 只复制当前属性，不会复制 canvas 位图，也不会继续更新。我的做法是：碎片可见期间，每个 rAF 在 <code>applyShatter</code> 末尾调用 <code>syncShardContent()</code>，把真实节点当唯一数据源逐项拷贝到每个克隆：</p>
<ul>
<li>画布：<code>playing = animationId !== null</code>；仅在 <code>playing || s.drawn</code> 时 <code>clearRect</code> + <code>drawImage(srcCanvas, 0, 0)</code>，并把 <code>s.drawn</code> 更新为 <code>playing</code>。这样暂停后不再重绘、克隆保留源画布的最后一帧，不会把碎片里的声纹清空。</li>
<li>摆锤宿主与头像：直接整串拷贝 <code>className</code>（<code>is-dragging</code>、<code>is-off</code>、<code>is-glass-clear</code> 都在里面）。</li>
<li>胶囊：拷贝 <code>className</code>、<code>transform</code>，再用 <code>setProperty('--vol', ...)</code> 拷贝液面高度。</li>
<li>摆锤连线：拷贝 <code>x1/y1/x2/y2</code> 四个属性；底座是 SVG <code>&lt;g&gt;</code>，<code>className</code> 只读，只能 <code>setAttribute('class', …)</code>，再拷贝 <code>style.opacity</code>、内部 <code>translate</code> 与每个 <code>path</code> 的 <code>d</code>。</li>
<li>书法：逐路径拷贝 <code>strokeDashoffset</code> 与 <code>fillOpacity</code>。</li>
</ul>
<p>另一处细节是真实卡片上还在运行的 CSS 伪元素动画：<code>.avatar-wrapper::before</code> 的 48s 虚线光环。克隆里的伪元素会从 0° 重新开始转，换片瞬间光环会「跳」一下。修正办法是 <code>freezePseudo()</code>：在换片的第一帧读取 <code>getComputedStyle(ring, '::before').transform</code> 写进 <code>.shatter-layer</code> 的 <code>--spin</code> 变量，克隆的 CSS 写 <code>animation: none; transform: var(--spin, none)</code>，光环就定格在换片瞬间的角度继续随碎片移动。</p>
<h3>摆锤：阻尼弹簧与磁吸底座状态机</h3>
<p>摆锤只维护两个连续状态 <code>posX</code>（水平位移，px）、<code>velX</code>（水平速度，px/s）和一个离散状态 <code>swingLatched ∈ {-1, 0, 1}</code>（锁在左缘 / 未锁 / 锁在右缘）。几何常量：<code>SWING.xOff = 0.85</code>（锁定阈值）、<code>halfLen = 27</code>（胶囊半长，对应 54px 高）、<code>tiltMax = 10</code>（最大倾角）、<code>w0 = 5.2</code>（固有角频率，周期约 1.2s）、<code>damp = 1.1</code>。滑轨半行程 <code>swingXMax = swingR</code>，<code>swingR</code> 取头像容器宽度的一半（<code>wrapper.clientWidth / 2</code>），在挂载、窗口 resize 时通过 <code>updateSwingGeometry()</code> 重算，同时把左右底座平移到 <code>(∓swingR, 0)</code>。</p>
<p>物理积分用半隐式欧拉，每帧 <code>dt</code> 钳在 <code>[0.001, 0.033]</code> 秒：</p>
<ul>
<li>自由态（<code>swingLatched === 0</code>）：<code>velX += (-w0² · posX - damp · velX) · dt</code>，<code>posX += velX · dt</code>；越过两端时位置夹住并把速度反号乘 0.35（轻微反弹）；当 <code>|posX| &lt; 0.2 且 |velX| &lt; 5</code> 时直接归零静止。</li>
<li>锁定态（<code>swingLatched !== 0</code>）：弹簧目标改为 <code>latched · swingXMax</code>，越过两端直接夹住并令 <code>velX = 0</code>，不允许弹过滑轨边界；初始暂停时胶囊从圆心滑入左槽就是这条路径。</li>
</ul>
<p>拖拽走 Pointer Events：<code>onCapsulePointerDown</code> 里 <code>setPointerCapture</code> 并把 <code>grabDX = posX - (clientX - 圆心x)</code> 存为相对拖拽基准，之后 <code>xFromPointer</code> 始终按「指针相对按下点的位移」移动胶囊，而不是把胶囊吸附到指针绝对位置；同时记录最近约 120ms 的 <code>{t, x}</code> 轨迹，松手时用窗口首尾差除以时间差估算甩动速度（钳在 ±1500 px/s）作为 <code>velX</code>。松手后若 <code>|posX| ≥ 0.85 · swingXMax</code> 则锁定到该侧并暂停，否则解除锁定、必要时恢复播放。拖动过程中一旦 <code>|posX| &lt; 0.85 · swingXMax</code> 也会立刻解除锁定。</p>
<p>磁吸底座的视觉状态也在 <code>renderSwing()</code> 里由 <code>posX</code> 推出：<code>prox = |posX| / swingXMax</code>，<code>near = clamp01((prox - 0.7) / 0.3)</code> 只在最后 30% 行程内从 0 升到 1；<code>tilt = -(posX / swingXMax) · 10° · (1 - near)</code> 使胶囊中段朝圆心微倾、靠近底座归零；底座亮度 <code>0.35 + 0.65 · pull</code>（只对胶囊靠近的那一侧生效）；<code>is-seated</code> 需要同时满足「已锁定到该侧」与 <code>|posX| ≥ 0.97 · swingXMax</code>，所以无论是初始弹簧滑入还是松手锁定，磁爪合拢与脉冲扩散都发生在真正抵达圆缘的「到达瞬间」。</p>
<p>头像的玻璃遮罩 <code>.avatar-glass</code> 与摆锤的耦合被刻意限制成一条单向规则：<code>watch(swingLatched)</code> 中 <code>1 → glassCleared = true</code>、<code>-1 → glassCleared = false</code>，模板上绑 <code>:class="{ 'is-glass-clear': glassCleared }"</code>，CSS 用 0.55s 过渡把遮罩的 <code>opacity</code> 与 <code>backdrop-filter</code> 一起溶解或恢复。</p>
<h3>声纹与音频：图结构、竞态与单例</h3>
<p>音频图是标准的 <code>MediaElementSource → AnalyserNode → destination</code>：<code>new Audio(backgroundMusic)</code>（<code>loop = true</code>、<code>crossOrigin = 'anonymous'</code>）经 <code>audioContext.createMediaElementSource</code> 接入 <code>analyser</code>（<code>fftSize = 256</code>，于是 <code>frequencyBinCount = 128</code>），<code>dataArray = new Uint8Array(128)</code>，绘制时只取前 80 个频段。每根棒高度 <code>barHeight = Math.max(2, f·40 + 5 + noise·25)</code>，<code>noise = sin(0.8i)·0.5 + cos(0.5i)·0.3 + sin(1.2i)·0.2</code> 是与音频无关、只与棒的序号有关的确定性抖动，让静止或弱音时声纹也有起伏；棒从 <code>radius - h/2</code> 画到 <code>radius + h/2</code>，<code>radius = avatarRadius + 30</code>（<code>avatarRadius</code> 在 <code>resizeCanvas</code> 中取头像实际宽度的一半，画布固定 600×600 由 CSS 缩放）。</p>
<p><code>pauseAudio()</code> 除了暂停元素，还会 <code>cancelAnimationFrame(animationId)</code> 并置 <code>animationId = null</code>，因为声纹只在播放时有意义；<code>playAudio()</code> 恢复时若发现 <code>animationId === null</code> 再调用 <code>startWaveAnimation()</code>，此时若 <code>audioContext.state === 'suspended'</code> 会先 <code>await audioContext.resume()</code>。由于音频初始化发生在用户按住胶囊拖动的指针事件里，<code>new AudioContext()</code> 与 <code>play()</code> 天然带着用户激活，不会被自动播放策略拦截。</p>
<p>拖拽时 <code>pointermove</code> 每帧都可能触发 <code>ensurePlaying()</code>，而 <code>audioElement.play()</code> 返回 Promise、完成时机不确定，早期版本因此出现过「每次 pointermove 都堆一条 play 链」的竞态风暴（拖到边缘触发 <code>pause()</code> 后旧的 play 才 resolve）。现在的守卫是三层：<code>playPending</code> 标志保证同一时刻只有一条在途播放链；<code>ensureAudioInited()</code> 把 <code>initAudio()</code> 包装成可重试的单例 Promise（失败时清空缓存），避免并发调用重复 <code>new Audio()</code> / <code>new AudioContext()</code> 互相覆盖；捕获到 <code>AbortError</code>（play 被随后的 pause 正常打断）直接静默，其余错误才 <code>console.warn</code>。</p>
<p>主题切换是另一个小坑：声纹在每帧按 <code>isDark</code> 选色，切换瞬间画布上会残留旧配色的棒。挂载时注册了 <code>MutationObserver</code> 监听 <code>&lt;html&gt;</code> 的 <code>class</code> 属性，<code>checkTheme()</code> 检测到明暗翻转时直接 <code>clearRect</code> 清空画布，下一帧按新主题重绘。</p>
<h3>踩坑与修正</h3>
<blockquote>以下几条都来自 <code>.workbuddy/memory/2026-12-17.md</code> 的记录，其中前两条与第三条来自早期「红线版本」的碎裂迭代，最终版仍遵循同样的约束。</blockquote>
<ul>
<li><strong>SVG 元素的 <code>className</code> 是只读的</strong>：底座 <code>&lt;g&gt;</code> 是 <code>SVGAnimatedString</code>，直接赋值不生效，克隆同步时必须 <code>setAttribute('class', …)</code>。</li>
<li><strong>子元素显式 <code>visibility: visible</code> 会盖过父级 <code>hidden</code></strong>：早期红线分组需要逐组控制可见性；现在的做法是不给碎片子元素写 <code>visibility</code>，整层只切 <code>.shatter-layer</code> 自己的 <code>visibility</code>。</li>
<li><strong><code>dashoffset = len</code> 时圆头线帽仍会留下小点</strong>：描边动画在进度极小时线段长度趋近 0，<code>stroke-linecap: round</code> 会在路径端点画出一个圆点。红线版本里用「p 极小时整组不画」规避；书法描边的初始 offset 则在 <code>mounted</code> 里同步写入（避免首帧闪现完整字形），且开场时整屏被加载遮罩与 3D 转场层盖住。</li>
<li><strong>运行时创建的节点没有 scoped 的 <code>data-v-*</code> 属性</strong>：<code>.shard</code>、<code>.shard-edges</code>、<code>.card-ghost</code>、<code>.shatter-layer</code> 与克隆里的 <code>.is-shard</code> 规则全部挂在 <code>.hero-card-slot :deep(...)</code> 之下，否则样式不会命中。</li>
<li><strong>克隆里的 SVG id 冲突</strong>：摆锤底座用了 <code>dockAuraLight</code> 等渐变定义，5 份克隆会产生重复 id。构建时用 <code>dedupeIds(clone, i)</code> 把每个 <code>[id]</code> 改名为 <code>\${id}-s\${i}</code>，并同步改写所有属性值里的 <code>url(#id)</code> 引用。</li>
<li><strong>克隆不能重跑入场动画</strong>：<code>.fade-in-up</code> 在克隆里可能还处于 <code>opacity: 0</code>；构建时强制 <code>animation: none; opacity: 1; transform: none</code>，并给克隆加 <code>.is-shard</code>（去掉自身的 <code>backdrop-filter</code> 与投影，交给 ghost 层统一承担）。</li>
<li><strong>卡片尺寸变化要重建碎片</strong>：用 <code>ResizeObserver</code> 观察 <code>cardRef</code>，120ms 防抖后重跑 <code>buildShatter()</code>，重建后 <code>shatterPhase = -1</code> 并立即用当前 <code>shatterP</code> 重绘。</li>
</ul>
<h2>代码讲解</h2>
<h3>1. 共享顶点与五块碎片（src/utils/heroShatter.ts）</h3>
<p>先看几何定义。四条折线的所有点都是归一化坐标，五块碎片的 <code>outline</code> 直接引用这些点（左侧大块和右侧大块沿主裂缝 <code>M</code> 以相反方向拼接），<code>runs</code> 记录的是本碎片边界上的裂缝折线，供断面高光使用。</p>
<pre><code class="language-ts">export type Pt = [number, number]
/** 滚动进度 p∈[0,1] 的时间轴分段 */
export const TIMELINE = { fadeStart: 0.5 }

const tuple = &lt;T extends Pt[]&gt;(a: [...T]): T =&gt; a

/** 贯穿上下的锯齿主裂缝（自上而下） */
const M = tuple([
  [0.585, 0], [0.6, 0.07], [0.552, 0.125], [0.57, 0.205],
  [0.528, 0.275], [0.548, 0.335], [0.5, 0.405], [0.47, 0.52],
  [0.492, 0.585], [0.44, 0.665], [0.4, 0.745], [0.362, 0.805],
  [0.335, 0.9], [0.31, 1],
])
const TL = tuple([[0, 0.11], [0.032, 0.085], [0.048, 0.03], [0.085, 0]])
const BL = tuple([[0, 0.815], [0.072, 1]])
const BR = tuple([[0.8, 1], [1, 0.69]])
const rev = (a: Pt[]): Pt[] =&gt; [...a].reverse()

export const SHARDS: ShardDef[] = [
  { id: 'tl', outline: [[0, 0], TL[3], TL[2], TL[1], TL[0]],
    runs: [[TL[3], TL[2], TL[1], TL[0]]], dx: -0.085, dy: -0.16, rot: -18 },
  { id: 'left', outline: [TL[0], BL[0], BL[1], ...rev(M), TL[3], TL[2], TL[1]],
    runs: [[BL[0], BL[1]], rev(M), [TL[3], TL[2], TL[1], TL[0]]], dx: -0.04, dy: 0.035, rot: -2.4 },
  { id: 'bl', outline: [BL[0], [0, 1], BL[1]], runs: [[BL[1], BL[0]]], dx: -0.075, dy: 0.2, rot: 13 },
  { id: 'right', outline: [M[0], [1, 0], BR[1], BR[0], ...rev(M)], runs: [[BR[1], BR[0]], rev(M)], dx: 0.045, dy: 0.05, rot: 2.8 },
  { id: 'br', outline: [BR[0], BR[1], [1, 1]], runs: [[BR[0], BR[1]]], dx: 0.08, dy: 0.19, rot: -15 },
]</code></pre>
<h3>2. 归一化几何转像素与时间轴函数（src/utils/heroShatter.ts）</h3>
<p><code>buildShards(w, h)</code> 把每块碎片换算成样式层可直接使用的 <code>clip</code>（<code>polygon()</code> 字符串）、<code>crack</code>（断面 SVG 路径 <code>d</code>）、重心 <code>(cx, cy)</code> 与像素位移。下面三个导出函数就是碎片时间轴的全部。</p>
<pre><code class="language-ts">export function buildShards(w: number, h: number): ShardGeo[] {
  return SHARDS.map((s) =&gt; {
    const n = s.outline.length
    const cx = (s.outline.reduce((a, p) =&gt; a + p[0], 0) / n) * w
    const cy = (s.outline.reduce((a, p) =&gt; a + p[1], 0) / n) * h
    return {
      id: s.id,
      clip: \`polygon(\${s.outline.map((p) =&gt; \`\${f(p[0] * w)}px \${f(p[1] * h)}px\`).join(', ')})\`,
      crack: s.runs.map((r) =&gt; toPath(r, w, h)).join(' '),
      cx, cy,
      dx: s.dx * w,
      dy: s.dy * h,
      rot: s.rot,
    }
  })
}

export const easeOutQuad = (t: number) =&gt; 1 - (1 - t) * (1 - t)
export const smoothstep = (t: number) =&gt; t * t * (3 - 2 * t)
/** 碎片分离进度：p=0 时为 0（与完整卡片逐像素一致），p=1 时到位 */
export const separation = (p: number) =&gt; easeOutQuad(clamp01(p))
/** 碎片不透明度：p=fadeStart 起淡出，p=1 时严格为 0 */
export const shardOpacity = (p: number) =&gt;
  1 - smoothstep(clamp01((p - TIMELINE.fadeStart) / (1 - TIMELINE.fadeStart)))</code></pre>
<h3>3. 书法描边的初始化与每帧更新（src/components/Hero.vue）</h3>
<p><code>initCalligraphyStrokes()</code> 在 <code>onMounted</code> 中同步调用，把每个 <code>&lt;path&gt;</code> 的 <code>dasharray</code> 与 <code>dashoffset</code> 都设为路径全长，保证首帧不会闪现完整字形；<code>calligraphyLoop()</code> 每帧调用 <code>updateCalligraphy()</code>，后者负责检测起笔时机、计算 <code>target</code>、做指数平滑并把显示进度映射为描边偏移与填充不透明度。</p>
<pre><code class="language-ts">function initCalligraphyStrokes() {
  const paths = [
    ...(yuSvg.value?.querySelectorAll('path') || []),
    ...(nuoSvg.value?.querySelectorAll('path') || []),
  ]
  strokePaths = paths.map((el) =&gt; {
    const len = el.getTotalLength()
    el.style.strokeDasharray = \`\${len}\`
    el.style.strokeDashoffset = \`\${len}\`
    return { el, len }
  })
}

function updateCalligraphy() {
  // 开场 3D 转场遮罩卸载后页面才真正可见，此刻起笔
  if (drawStartT === 0 &amp;&amp; !document.querySelector('.cluster-intro')) {
    drawStartT = performance.now()
  }
  const introP =
    drawStartT === 0 ? 0 : easeOutCubic(clamp01((performance.now() - drawStartT) / DRAW_DURATION))
  const scrollP = 1 - clamp01(window.scrollY / (window.innerHeight * SCROLL_RANGE))
  const target = Math.min(introP, scrollP)

  // 指数平滑：目标即时跟随滚动值，过渡过程慢到能被感知
  const now = performance.now()
  const dt = Math.min(Math.max((now - lastFrameT) / 1000, 0), 0.05)
  lastFrameT = now
  displayP += (target - displayP) * (1 - Math.exp(-dt / SMOOTH_TAU))
  if (Math.abs(target - displayP) &lt; 0.0005) displayP = target

  // 两段式：先描边勾轮廓，后填充渐显实心（fill-opacity）
  const drawP = clamp01(displayP / FILL_START)
  const fillP = clamp01((displayP - FILL_START) / (1 - FILL_START))
  for (const { el, len } of strokePaths) {
    el.style.strokeDashoffset = \`\${len * (1 - drawP)}\`
    el.style.fillOpacity = \`\${fillP}\`
  }
}</code></pre>
<h3>4. 构建碎片层（buildShatter）</h3>
<p><code>buildShatter()</code> 先量出卡片尺寸与位置，把 ghost 层与碎片层对齐到卡片上，再算终点 <code>shatterEndPx</code>；然后清空碎片层，为每块几何克隆一份真实卡片，套上 <code>clip-path</code>，去重 id，附带断面高光 SVG，并把克隆内部需要逐帧同步的节点收集进 <code>shardEls</code>（<code>ctx</code>、<code>host</code>、<code>cap</code>、<code>lines</code>、<code>docks</code>、<code>avatar</code>、<code>paths</code>、<code>drawn</code>）。</p>
<pre><code class="language-ts">function buildShatter() {
  const card = cardRef.value, slot = slotRef.value
  const layer = shatterRef.value, ghost = ghostRef.value
  if (!shatterEnabled || !card || !slot || !layer || !ghost) return
  const w = card.offsetWidth, h = card.offsetHeight
  if (!w || !h) return
  for (const el of [ghost, layer]) {
    el.style.left = \`\${card.offsetLeft}px\`
    el.style.top = \`\${card.offsetTop}px\`
    el.style.width = \`\${w}px\`
    el.style.height = \`\${h}px\`
  }
  // 终点：卡片底边还留在视口内 15vh 时 p 必须到 1
  shatterEndPx = Math.max(1,
    card.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * 0.15)

  layer.textContent = ''
  shatterGeos = buildShards(w, h)
  shardEls = shatterGeos.map((g, i) =&gt; {
    const wrap = document.createElement('div')
    wrap.className = 'shard'
    wrap.style.transformOrigin = \`\${g.cx.toFixed(1)}px \${g.cy.toFixed(1)}px\`
    const clone = card.cloneNode(true)
    clone.classList.add('is-shard')
    clone.style.clipPath = g.clip
    clone.style.webkitClipPath = g.clip
    clone.style.width = \`\${w}px\`
    clone.style.height = \`\${h}px\`
    dedupeIds(clone, i)
    clone.querySelectorAll('.fade-in-up').forEach((el) =&gt; {
      el.classList.add('is-visible')
      el.style.animation = 'none'
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
    wrap.appendChild(clone)
    // 断面高光：只描裂缝边（不含卡片外缘），跟着碎片一起动
    const edges = svgEl('svg', { class: 'shard-edges', viewBox: \`0 0 \${w} \${h}\`, width: w, height: h })
    edges.appendChild(svgEl('path', { class: 'edge-glow', d: g.crack }))
    edges.appendChild(svgEl('path', { class: 'edge-line', d: g.crack }))
    wrap.appendChild(edges)
    layer.appendChild(wrap)
    const canvas = clone.querySelector('canvas')
    return { wrap, ctx: canvas ? canvas.getContext('2d') : null, drawn: false,
      host: clone.querySelector('.swing-volume'), cap: clone.querySelector('.swing-capsule'),
      lines: clone.querySelectorAll('.swing-line'), docks: clone.querySelectorAll('.swing-dock'),
      avatar: clone.querySelector('.avatar'), paths: clone.querySelectorAll('.animated-svg path') }
  })
  shatterPhase = -1
  applyShatter(shatterP)
}</code></pre>
<h3>5. 每帧落定：applyShatter 与 shatterLoop</h3>
<p><code>applyShatter(p)</code> 是唯一把 p 翻译成 DOM 的地方：切可见性、算四个标量、写每块碎片的 transform 与 opacity，最后同步动态内容。<code>shatterLoop()</code> 先排下一帧再渲染——即使单帧抛错，循环也不会死掉（否则卡片再也回不来）。</p>
<pre><code class="language-ts">function applyShatter(p) {
  const card = cardRef.value, layer = shatterRef.value, ghost = ghostRef.value
  if (!shatterEnabled || !card || !layer || !ghost) return

  const broken = p &gt; 0
  if (broken &amp;&amp; shatterPhase !== 1) freezePseudo()
  shatterPhase = broken ? 1 : 0

  const sep = separation(p)
  const op = shardOpacity(p)
  const gone = broken &amp;&amp; op &lt;= 0 // p=1：碎片必须完全消失
  const show = broken &amp;&amp; !gone

  card.style.visibility = broken ? 'hidden' : ''
  layer.style.visibility = show ? 'visible' : 'hidden'
  ghost.style.visibility = show ? 'visible' : 'hidden'
  if (!show) return

  ghost.style.opacity = \`\${1 - smoothstep(clamp01(p / 0.4))}\`
  // 断面高光随裂缝张开渐显（p=0 时不画，避免完整卡片上凭空出现线条）
  layer.style.setProperty('--edge', smoothstep(clamp01(p / 0.12)).toFixed(3))
  shardEls.forEach((s, i) =&gt; {
    const geo = shatterGeos[i]
    s.wrap.style.transform =
      \`translate3d(\${(geo.dx * sep).toFixed(2)}px, \${(geo.dy * sep).toFixed(2)}px, 0) rotate(\${(geo.rot * sep).toFixed(2)}deg)\`
    s.wrap.style.opacity = \`\${op}\`
  })
  syncShardContent()
}

function shatterLoop() {
  // 先排下一帧再渲染：单帧出错也不会让循环死掉（卡片再也回不来）
  shatterRafId = requestAnimationFrame(shatterLoop)
  const now = performance.now()
  const dt = Math.min(Math.max((now - shatterLastT) / 1000, 0), 0.1)
  shatterLastT = now
  let target = window.scrollY / shatterEndPx
  if (!Number.isFinite(target)) target = 0
  target = clamp01(target)
  if (target &gt;= 1) {
    // 滚过终点立刻归零：平滑尾巴会拖到卡片滚出视野之后
    shatterP = 1
  } else {
    shatterP += (target - shatterP) * (1 - Math.exp(-dt / SHATTER_TAU))
    if (Math.abs(target - shatterP) &lt; 0.0005) shatterP = target
  }
  applyShatter(shatterP)
}</code></pre>
<h3>6. 同步克隆里的动态内容（syncShardContent）</h3>
<p>下面节选同步函数中最关键的三段：声纹位图、胶囊样式、SVG 底座。<code>srcCanvas</code> 是真实卡片里的 600×600 画布，<code>animationId !== null</code> 表示声纹循环正在跑；每个克隆画布在 <code>playing</code> 或上一帧刚画过（<code>s.drawn</code>）时才清空重绘，从而在暂停后保留最后一帧。</p>
<pre><code class="language-ts">function syncShardContent() {
  const srcCanvas = waveCanvas.value
  const srcHost = swingHost.value
  const srcCap = capsuleRef.value
  const srcDocks = [dockLRef.value, dockRRef.value]
  const playing = animationId !== null
  for (const s of shardEls) {
    if (s.ctx &amp;&amp; srcCanvas &amp;&amp; (playing || s.drawn)) {
      s.ctx.clearRect(0, 0, srcCanvas.width, srcCanvas.height)
      s.ctx.drawImage(srcCanvas, 0, 0)
      s.drawn = playing
    }
    if (srcHost &amp;&amp; s.host) s.host.className = srcHost.className
    if (srcCap &amp;&amp; s.cap) {
      s.cap.className = srcCap.className
      s.cap.style.transform = srcCap.style.transform
      s.cap.style.setProperty('--vol', srcCap.style.getPropertyValue('--vol'))
    }
    for (let i = 0; i &lt; 2; i++) {
      const da = srcDocks[i], db = s.docks[i]
      if (da &amp;&amp; db) {
        // 胶囊仓是 SVG &lt;g&gt;，className 只读，必须走 setAttribute
        db.setAttribute('class', da.getAttribute('class') || '')
        db.style.opacity = da.style.opacity
      }
    }
    // 其余拷贝（此处略）：连线 x1/y1/x2/y2、底座 inner transform 与 path d、
    // 头像 className、书法路径的 strokeDashoffset 与 fillOpacity
  }
}</code></pre>
<h3>7. 摆锤渲染与物理循环（renderSwing / swingLoop）</h3>
<p><code>renderSwing()</code> 负责把 <code>posX</code> 变成胶囊位移与倾角、两条弹弓线的四个端点，以及左右底座的亮度与入座态；<code>swingLoop()</code> 负责每帧积分弹簧并写回音量。注意连线锚点是常量 <code>(0, ∓swingR)</code>，只有另一端随胶囊（含倾角）移动，因此线是「被绷紧拉长」而不是跟着滑到同侧。</p>
<pre><code class="language-ts">function renderSwing() {
  const cap = capsuleRef.value
  if (!cap) return
  // 接近胶囊仓时倾角逐臂归零，中段则朝圆心微倾
  const prox = Math.abs(posX) / swingXMax
  const near = clamp01((prox - 0.7) / 0.3)
  const tilt = -(posX / swingXMax) * SWING.tiltMax * (1 - near)
  cap.style.transform = \`translate(\${posX.toFixed(1)}px, 0px) rotate(\${tilt.toFixed(1)}deg)\`
  const rad = (tilt * Math.PI) / 180
  const sinT = Math.sin(rad), cosT = Math.cos(rad)
  const tx = posX - SWING.halfLen * sinT
  const ty = -SWING.halfLen * cosT
  const bx = posX + SWING.halfLen * sinT
  const by = SWING.halfLen * cosT
  if (lineLRef.value) setLine(lineLRef.value, 0, -swingR, tx, ty)
  if (lineRRef.value) setLine(lineRRef.value, 0, swingR, bx, by)

  // 锁定且真正抵达圆缘（97% 行程）才判定入座
  const seated = Math.abs(posX) &gt;= swingXMax * 0.97
  const setDockState = (el, sign) =&gt; {
    if (!el) return
    const pull = sign &lt; 0 ? (posX &lt;= 0 ? near : 0) : (posX &gt;= 0 ? near : 0)
    el.style.opacity = (0.35 + 0.65 * pull).toFixed(3)
    el.classList.toggle('is-seated', swingLatched.value === sign &amp;&amp; seated)
  }
  setDockState(dockLRef.value, -1)
  setDockState(dockRRef.value, 1)
}

function swingLoop() {
  const now = performance.now()
  const dt = Math.min(Math.max((now - lastSwingT) / 1000, 0.001), 0.033)
  lastSwingT = now
  if (!swingDragging.value &amp;&amp; capsuleRef.value) {
    if (swingLatched.value !== 0) {
      // 弹簧吸到锁定边缘，不许越过滑轨边界
      const target = swingLatched.value * swingXMax
      velX += (-SWING.w0 * SWING.w0 * (posX - target) - SWING.damp * velX) * dt
      posX += velX * dt
      if (posX &lt; -swingXMax) { posX = -swingXMax; velX = 0 }
      else if (posX &gt; swingXMax) { posX = swingXMax; velX = 0 }
    } else {
      // 阻尼弹簧：按拽动方向的惯性来回摆动，撞到圆缘轻微反弹
      velX += (-SWING.w0 * SWING.w0 * posX - SWING.damp * velX) * dt
      posX += velX * dt
      if (posX &lt; -swingXMax) { posX = -swingXMax; velX = Math.abs(velX) * 0.35 }
      else if (posX &gt; swingXMax) { posX = swingXMax; velX = -Math.abs(velX) * 0.35 }
      if (Math.abs(posX) &lt; 0.2 &amp;&amp; Math.abs(velX) &lt; 5) { posX = 0; velX = 0 }
    }
    applyVolume()
    renderSwing()
  }
  swingRafId = requestAnimationFrame(swingLoop)
}</code></pre>
<p>其中 <code>applyVolume()</code> 把 <code>vol = clamp01(1 - |posX| / swingXMax)</code> 同时写进 <code>volumePct</code>（给 <code>aria-valuenow</code>）、胶囊的 <code>--vol</code> 变量与 <code>audioElement.volume</code>。</p>
<h3>8. 声纹绘制循环（startWaveAnimation）</h3>
<p>声纹部分只保留核心的径向棒循环：每帧清屏、读取频域数据、绕圆画 80 根带渐变的圆头短线。渐变的三个停靠点按 <code>isDark</code> 选色（浅色白→<code>rgb(167, 254, 215)</code>→白，深色紫→<code>rgb(170, 126, 247)</code>→紫，透明度随频段能量变化），这里用注释略去，随后还有基准圆环与 8 圈呼吸细环。</p>
<pre><code class="language-ts">const animate = () =&gt; {
  animationId = requestAnimationFrame(animate)
  time += 0.02
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  if (analyser &amp;&amp; isPlaying.value) {
    analyser.getByteFrequencyData(dataArray)
    const centerX = 300, centerY = 300
    const gap = 30
    const radius = avatarRadius + gap
    const bars = 80
    const angleStep = (Math.PI * 2) / bars
    for (let i = 0; i &lt; bars; i++) {
      const angle = i * angleStep
      const frequency = dataArray[i] || 0
      const normalizedFreq = frequency / 255
      // 与音频无关、只跟棒的序号有关的抖动，让弱音时也有起伏
      const noise = Math.sin(i * 0.8) * 0.5 + Math.cos(i * 0.5) * 0.3 + Math.sin(i * 1.2) * 0.2
      const barHeight = Math.max(2, normalizedFreq * 40 + 5 + noise * 25)
      const x1 = centerX + Math.cos(angle) * (radius - barHeight / 2)
      const y1 = centerY + Math.sin(angle) * (radius - barHeight / 2)
      const x2 = centerX + Math.cos(angle) * (radius + barHeight / 2)
      const y2 = centerY + Math.sin(angle) * (radius + barHeight / 2)
      const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
      // addColorStop 三处：两端 (0.4 + f) / 0.6 + f，中点 (0.6 + f) / 0.4 + f，按 isDark 选色（略）
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = gradient
      ctx.lineWidth = 1.5 + normalizedFreq * 2
      ctx.lineCap = 'round'
      ctx.stroke()
    }
  }
}</code></pre>
<p>整套 Hero 动效的复杂度最终收敛在一个很小的状态面上：<code>drawStartT / displayP</code>（书法）、<code>shatterP / shatterPhase</code>（碎裂）、<code>posX / velX / swingLatched</code>（摆锤）以及音频的 <code>isPlaying / animationId</code>。状态越少，「上下滚可逆、中途拖拽不跳变、卸载不留尾」这些性质就越容易保证。</p>`;export{e as default};
