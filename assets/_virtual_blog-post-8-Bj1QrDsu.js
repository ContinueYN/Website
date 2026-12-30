const e=`<p>About 区域的主体是一摞扇形摊开的命运牌：五张牌面写着「雅好、秉性、历练、吾道、远志」，最上面压着一张印有三幅书法「承因果 / 受命于天 / 顺天命」的顶牌。悬停会把牌沿自身朝向抽出一小截，点任意一张牌，它会先收窄、再从牌堆里升到顶牌上方、在最高点瞬间切换层级、最后展开翻面悬停在视口中央；点任意处或按 Esc，整段动画会沿时间线倒放回牌堆。这篇记录这套抽牌交互的牌堆模型、两阶段飞行、过顶换层的时机，以及回位与滚动锁的细节。</p>
<h2>实现效果</h2>
<h3>扇形牌堆与顶牌</h3>
<p><code>src/components/About.vue</code> 的牌堆容器 <code>#about .container</code>（桌面 45rem × 25rem）里绝对定位着 5 张 <code>.poker</code>（各 20rem × 26rem，圆角 1.5rem，<code>transform-origin: bottom left</code>）和一张 <code>.poker_top</code>。五张牌按槽位 <code>nums</code> 依次套用 <code>transformDatas</code>：从 <code>rotate(-10deg)</code> 到 <code>rotate(6deg) translate(125%, -23%)</code>，每张比前一张多转 4°、向右多推 30% 牌宽，前四张每张再多抬 7% 牌高、最后一张回落 3%，<code>z-index</code> 等于 <code>nums</code>，于是形成向右上方散开的扇形，最右边的 <code>nums = 4</code> 是最上层。五张牌的数据（大字、标题、简介、三个标签、一段文言详情）写在 <code>cards</code> 里：</p>
<table>
<thead>
<tr><th>槽位 / nums</th><th>牌面大字</th><th>牌背标题</th><th>牌背简介</th></tr>
</thead>
<tbody>
<tr><td>0</td><td>雅好</td><td>雅好</td><td>敲键之暇，寄兴所好</td></tr>
<tr><td>1</td><td>秉性</td><td>秉性</td><td>好奇为引，然诺为骨，兼有求全之癖</td></tr>
<tr><td>2</td><td>历练</td><td>历练</td><td>始于「Hello World」一行，臻于 AI 全栈之境</td></tr>
<tr><td>3</td><td>吾道</td><td>吾道</td><td>尽人事于当下，听天命于将来</td></tr>
<tr><td>4</td><td>远志</td><td>远志</td><td>日就月将，作有温度之数字之作</td></tr>
</tbody>
</table>
<p>每张牌是双面的：正面（<code>.card-front</code>）只用 <code>card.text</code> 的前两个字竖排成两个超大的字（<code>font-size: 10vmin</code>，浅色主题黑字、深色主题白字）；背面（<code>.card-back</code>，预旋转 <code>rotateY(180deg)</code>）是标题（渐变文字）、简介、标签胶囊、渐变分隔线和可滚动的详情段落。</p>
<p>顶牌 <code>.poker_top.poker5</code>（<code>z-index: 1000</code>，毛玻璃底）上叠着一组书法装饰 <code>.mount</code>：左侧 <code>src/assets/images/承因果.png</code>、右侧 <code>src/assets/images/顺天命.png</code> 两条幅（分别向上、向下错开 1.5rem），中间是朱红印章 <code>src/assets/images/受命于天.png</code>。点击顶牌调用 <code>handleTopClick()</code> → <code>move()</code>：整摞牌向前轮转一格，最上层的牌回到最底层，其余四张各上升一个槽位，带 0.3s 过渡；由于 DOM 槽位不动、轮转的是 <code>cards</code> 数据，牌面的五个字也会随之换位。</p>
<h3>抽牌：收窄、升空、过顶换层、下降翻面</h3>
<p>点击任意一张 <code>.poker</code> 触发 <code>drawCard(index)</code>。看到的完整过程是：</p>
<ol>
<li><strong>抽出收窄</strong>（0.10s）：牌的克隆在原位把宽度压到 22%、高度压到 42%，保持原旋转角与原来的 z-index，因此这个阶段它仍被上层的牌自然遮挡，像是从牌堆缝里被捏出来；同时牌面两个大字被隐藏，只剩干净的白色牌背。</li>
<li><strong>滑升到顶</strong>（0.16s）：克隆沿加速曲线移动到牌堆最高点之上（同时向中间收拢以避开顶部标题与导航），完全脱离与其他牌的重叠。</li>
<li><strong>过顶换层</strong>（瞬间）：动画时间越过 <code>apexTime = 0.26s</code> 时，克隆的 <code>z-index</code> 从原牌层级切到 3600——此时它与任何牌都不重叠，层级切换在视觉上不可见。</li>
<li><strong>下降、展开、摆正、翻面</strong>（0.40s）：克隆飞向牌堆容器中心（并钳制在视口内，保证整张牌始终可见），同时放大到 <code>targetScale</code>（最大放大到牌高占视口 76%、牌宽占 88%，上限 2 倍）、旋转角归零、绕 Y 轴翻 180° 露出背面，展示牌背文字。</li>
</ol>
<p>牌落定之后（下降段的 55% 处，即抽牌后约 0.48s 开始，历时 0.4s）全屏遮罩 <code>.flight-overlay</code> 淡入到 <code>opacity: 1</code>（<code>rgba(5, 9, 13, 0.55)</code>），把页面压暗，让注意力先跟着牌走、再压暗背景。抽牌期间页面滚动被锁定。</p>
<h3>回位：点任意处或按 Esc 原路倒放</h3>
<p>翻开后，点遮罩、点飞行中的牌本身、或者按 <code>Esc</code>，都会调用 <code>returnCard()</code>：遮罩在 0.28s 内淡出，GSAP 时间线执行 <code>reverse()</code>，从当前进度原路倒放——牌先翻回正面、缩回收窄形态、沿上升路径退回牌堆上方；在倒放越过换层点时，<code>z-index</code> 还原成原牌的层级，于是它又能被上面的牌遮挡着「插」回原来的槽位；倒放结束后克隆被移除，真实卡片在原槽位以悬停抬升姿态（<code>translate(0, -3rem)</code>）显现，下一帧再用 0.3s 滑回槽位、取消隐藏、解除滚动锁。因为倒放是从当前时间点开始的，飞到一半就点击回位也完全连续，不会跳帧。</p>
<h3>悬停、弱动效与标题彩蛋</h3>
<p>鼠标移入任意 <code>.poker</code>：JS 把 <code>transform</code> 设为「当前槽位变换 + <code>translate(0, -3rem)</code>」（沿卡片自身朝向向上抽出 3rem，过渡 0.35s <code>cubic-bezier(0.22, 1, 0.36, 1)</code>），CSS 的 <code>.poker:hover</code> 同时把亮度提到 1.2 并加上主题光晕投影；移出则用 0.3s 滑回 <code>transformDatas[nums]</code>。</p>
<p>开启 <code>prefers-reduced-motion: reduce</code> 时跳过分段弹跳：克隆直接置为 3600 层级，用 0.45s 直线飞到落点，同时 0.4s 翻面，遮罩提前到 0.24s 淡入。</p>
<p>About 标题本身还藏着一个彩蛋：标题容器里叠了 4 层 <code>.header</code>，悬停时四周浮现青/品红错位取景框与扫描条、后两层错位出红蓝图影；点击会触发约 0.55s 的故障闪烁，在 3.5 秒内（<code>FAULT_WINDOW_MS = 3500</code>）连点 3 次则 <code>window.dispatchEvent(new Event('glitch-storm'))</code>，由 <code>src/App.vue</code> 接管：挂载全屏 <code>&lt;GlitchStorm&gt;</code> 故障层，650ms 后以 <code>mode="return"</code> 挂载 <code>ClusterIntro</code>，让碎开的页面马赛克反向拼回 3D 小球；流程结束时 App 派发 <code>cluster-reset</code>，About 的连点计数重新武装。这条回归流程属于开场 3D 转场的范畴，本文只交代接口（详见开场转场相关文章）。</p>
<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead>
<tr><th>问题</th><th>做法</th></tr>
</thead>
<tbody>
<tr><td>扇形排布与内容轮换</td><td>DOM 五个槽位固定不动，<code>nums</code> 决定槽位变换与 z-index；轮转时把 <code>cards</code> 最后一项 <code>pop</code> 出来 <code>unshift</code> 到最前，槽位自身 <code>nums</code> 加 1（取模）</td></tr>
<tr><td>抽出阶段不突兀地盖住邻牌</td><td>克隆牌挂到原牌同一父容器、沿用原 <code>z-index</code> 完成收窄与升空；由 GSAP <code>onUpdate</code> 在时间越过 <code>apexTime</code> 时才切到 3600（倒放时自动切回）</td></tr>
<tr><td>任意视口下落点都完整可见</td><td>抽牌瞬间用 <code>getBoundingClientRect</code> 实测牌堆容器中心，再按缩放后的半宽半高与 16px 边距钳制到视口内</td></tr>
<tr><td>翻开的牌压在遮罩之上</td><td>遮罩 <code>z-index: 3500</code> 固定全屏；飞行牌展示层级 <code>3600</code>，所以点击牌本身也能触发回位</td></tr>
<tr><td>滚动锁</td><td><code>src/composables/useScrollLock.ts</code>：模块级计数器 + 滚动条宽度补偿，可重入</td></tr>
<tr><td>键盘可达性</td><td>抽牌时注册 <code>window keydown</code>，<code>Esc</code> 触发回位；回位完成或组件卸载时移除</td></tr>
<tr><td>双面牌 3D 翻面</td><td><code>.poker</code> 设 <code>transform-style: preserve-3d</code>；两个 <code>.card-face</code> 各自 <code>backface-visibility: hidden</code>，裁切（<code>overflow: hidden</code>）与毛玻璃（<code>backdrop-filter</code>）下放到面，避免压平 3D</td></tr>
<tr><td>回位时与悬停状态衔接</td><td><code>restoreCard</code> 先把真实卡片放在「槽位 + 抬升 3rem」的位置显现，下一帧再过渡回槽位</td></tr>
</tbody>
</table>
<ul>
<li><strong>时间线即唯一状态</strong>：抽牌/回位只维护一个 <code>flightTl</code>，由 GSAP 时间线统一驱动所有属性；<code>flightTl</code> 非空时 <code>drawCard</code> 直接返回，<code>flightReturning</code> 标志防止重复回位，<code>onReverseComplete</code> 回调 <code>restoreCard</code> 做收尾。没有第二套「反向动画」代码。</li>
<li><strong>克隆代替搬移</strong>：真实卡片只被 <code>visibility: hidden</code> 藏起来，留在 DOM 与 Vue 的掌控内；飞行的是一个 <code>cloneNode(true)</code> 的副本，样式被清空后加 <code>.about-flight-card</code> 类。因为牌内没有 canvas 或需要同步的动态内容，克隆不需要像 Hero 碎裂那样逐帧同步。</li>
<li><strong>全局样式收口</strong>：克隆带有原牌的 <code>data-v</code> 属性，scoped 的 <code>.poker[data-v]</code> 特异度高于 <code>.about-flight-card</code>，所以飞行态样式写在第二个非 scoped 的 <code>&lt;style&gt;</code> 块里并用 <code>!important</code> 压过绝对定位与过渡。</li>
<li><strong>细节的历史修正</strong>：<code>MotionPathPlugin</code> 仍被 import 并 <code>registerPlugin</code>，但当前时间线全部用 <code>x / y / scaleX / scaleY / rotation / rotationY</code> 绝对属性直写，并未实际使用曲线路径（保留它是历史遗留）；早期版本克隆挂在 <code>body</code> 上，后来改为挂回牌堆容器以沿用原牌的层叠上下文。</li>
<li><strong>已知边界</strong>：飞行坐标（起点、过顶点、落点、目标缩放）在 <code>drawCard</code> 调用时一次性算出，飞行途中缩放窗口不会重新测量；抽牌期间滚动已锁定，但窗口尺寸变化极端时牌可能不再居中。</li>
</ul>
<h2>原理拆解</h2>
<h3>牌堆模型：nums 决定槽位，数据决定内容</h3>
<p>牌堆只有两个数据结构：<code>pokerEles</code>（5 个真实 DOM 节点数组，每个节点上挂一个 <code>nums</code> 属性）与响应式数据 <code>cards</code>（5 项内容）。槽位 i 的姿态与层级完全由 <code>transformDatas[nums]</code> 和 <code>z-index = nums</code> 决定，<code>transformDatas</code> 用的是相对单位（<code>translate(35%, -12%)</code> 相对牌自身尺寸），所以整摞牌的扇形在桌面与移动端（<code>width: 40vw; height: 52vw</code>，<code>.container</code> 改为 <code>90vw × 50vw</code>）自动等比缩放，不需要 JS 重新布局。初始的 <code>transform</code> 同时写在 CSS 的 <code>.poker1</code>~<code>.poker5</code> 里，保证首帧（<code>init()</code> 之前）不会闪一摞未排布的牌；<code>init()</code> 只是把 <code>nums</code> 与内联 <code>z-index</code> 补齐。</p>
<p>轮转 <code>move()</code> 的关键在「谁在动」：DOM 节点不移动，每个节点上的 <code>nums</code> 变成 <code>(nums + 1) mod 5</code>——从 4 变 0 的那张（原来的顶牌）清掉 <code>transition</code> 直接瞬移回最底层，其余四张在 0.3s 内带过渡升一档；同时 <code>cards</code> 把最后一项挪到最前，使固定槽位 i 上显示的内容始终与它新的槽位编号 i+1 对应（槽位 i 的新内容 = 原来的槽位 i−1 的牌，也就是刚刚从下层升上来的那张）。如果只改 <code>nums</code> 不改数据，牌面文字就会和它的位置错位。</p>
<h3>两阶段飞行与过顶换层的时机</h3>
<p>为什么不能一开始就把 z-index 提到最高？因为收窄与上升阶段，克隆牌在空间上仍和上面的牌重叠：原牌之上可能还压着 1~3 张牌（离顶牌越远、被压得越多）。如果克隆立刻置顶，它就会在抽出瞬间突然盖住本来压在它上面的牌，破坏了「从牌堆夹缝里抽出来」的观感。反过来，如果始终不提层级，它飞过牌堆顶部之后又会被顶牌（<code>z-index: 1000</code>）遮挡。于是我把「换层」放在两段运动的交界点：</p>
<ul>
<li>收窄段（0 到 0.10s，<code>power1.in</code>）与上升段（0.10s 到 0.26s，<code>power1.in</code>）结束于过顶点 <code>apex</code>，此时克隆的包围盒完全位于所有牌（含顶牌）的上方，且避开了顶部标题与导航，与任何牌都没有重叠——层级从 <code>sourceZ</code> 跳到 <code>3600</code> 不会被看见。</li>
<li>下降段（0.26s 到 0.66s，<code>power2.out</code>）开始时，克隆已经在最高层，会盖着其他牌飞向视口中央；随后铺开的遮罩（3500）在它之下，所以它始终在遮罩之上。</li>
<li>倒放时同一套逻辑自动反向工作：时间从大于 <code>apexTime</code> 回落到小于它时，<code>updateLayer</code> 把 <code>z-index</code> 写回 <code>sourceZ</code>，于是下降时飞到牌堆上方的克隆在继续退回时又能被上层牌遮挡，视觉上就是「插回牌堆」。</li>
</ul>
<p>层级预算因此是：牌堆 0~4，标题容器 100，顶牌 1000，飞行展示 3600，遮罩 3500。</p>
<h3>坐标换算：旋转刚体的中心与缩放基准</h3>
<p>克隆牌初始化为 <code>position: fixed; left: 0; top: 0</code>，由 GSAP 的 <code>x / y</code> 平移到起点，<code>rotation = startAngle</code>（从 <code>transformDatas[nums]</code> 里用正则 <code>/rotate\\(([-\\d.]+)deg\\)/</code> 解析出来）。要让克隆的起始姿态与原牌逐像素重合，起点必须由原牌自身参数换算：</p>
<ul>
<li>旋转矩形的轴对齐包围盒中心恒等于牌面中心，因此 <code>sourceCx = rect.left + rect.width / 2</code>、<code>sourceCy = rect.top + rect.height / 2</code> 是精确的牌中心；</li>
<li>克隆以 <code>transform-origin: 50% 50%</code> 旋转与缩放，左上角定位在 <code>startX = sourceCx - W / 2</code>、<code>startY = sourceCy - H / 2</code> 时，两者对齐（<code>W / H</code> 取未旋转的 <code>offsetWidth / offsetHeight</code>，<code>transformPerspective: 1200</code> 为翻面提供透视）。</li>
</ul>
<p>落点缩放 <code>targetScale = Math.max(1, Math.min(0.76·innerHeight / H, 0.88·innerWidth / W, 2))</code>：牌高不超过视口 76%、牌宽不超过 88%，且至少保持原始尺寸（不缩小）、至多放大 2 倍。落点中心取牌堆容器 <code>#about .container</code> 的几何中心，再按缩放后的半宽 <code>halfW = W·targetScale / 2</code>、半高 <code>halfH = H·targetScale / 2</code> 和 16px 边距用 <code>clamp</code> 钳进视口。因为缩放围绕元素中心进行，<code>x / y</code> 定位的是未缩放的左上角，所以落点左上角是 <code>endX = landCx - W / 2</code>（而不是减去缩放后的半宽）。</p>
<h3>过顶点与障碍避让的计算</h3>
<p>过顶点要满足两件事：完全高于牌堆，且不压在顶部标题/导航上。第一步求牌堆最高处 <code>pileTop</code>：遍历除自己以外的所有 <code>.poker</code> 与 <code>.poker_top</code>，取它们包围盒 <code>top</code> 的最小值（无有效节点时退回 <code>innerHeight * 0.2</code>）。</p>
<p>第二步是旋转后收窄尺寸的包围盒。克隆在过顶点仍保持起始旋转角 θ（摆正发生在下降段），缩放为 <code>(sx, sy)</code> 时其轴对齐包围盒为：</p>
<ul>
<li>宽：<code>w' = W·sx·|cosθ| + H·sy·|sinθ|</code></li>
<li>高：<code>h' = W·sx·|sinθ| + H·sy·|cosθ|</code></li>
</ul>
<p>默认收窄比例 <code>NARROW_SX = 0.22</code>、<code>NARROW_SY = 0.42</code>。若从 <code>pileTop</code> 到画面上缘（留 10px 间隙）的高度仍放不下收窄后的牌，按 <code>k = maxApexH / h'</code> 等比再收一圈，并给 <code>narrowSx</code>、<code>narrowSy</code> 设下限 0.06 / 0.1，避免极端小屏把牌压成一条线。过顶中心纵坐标为 <code>apexC = max(topGap + h'/2, pileTop - topGap - h'/2)</code>——正常取后一项（刚好悬在牌堆上方 10px），前一项是牌堆顶几乎贴着画面上缘时的兜底。</p>
<p>第三步是横向避让：如果顶部标题（<code>.header-container .header</code> 四层）或导航（<code>.nav-dock</code>）的纵向区间与过顶点区间 <code>[apexTop, apexBottom]</code> 相交，就把它们的横向范围并成 <code>[blockLeft, blockRight]</code>；当过顶中心加减半个包围盒宽后落进这个区间（两侧各留 14px 余量），就把中心移到区间左侧 <code>blockLeft - pad - half</code> 或右侧 <code>blockRight + pad + half</code>，在两侧都可行的前提下选离原牌中心更近的一侧，且不超出视口安全范围。</p>
<h3>回位路径：反向时间线 + 槽位对齐</h3>
<p><code>returnCard()</code> 先用 <code>flightReturning</code> 防止重入，杀掉还未结束的遮罩淡入动画，改用 <code>gsap.to(overlay, { opacity: 0, duration: 0.28, overwrite: 'auto' })</code> 淡出，然后 <code>flightTl.reverse()</code>。GSAP 的 <code>reverse()</code> 从时间线当前时间点开始倒放，所以「刚起飞就点击」「翻面翻到一半点击」都沿原轨迹连续退回；倒放期间 <code>onUpdate</code> 仍会调用 <code>updateLayer</code>，在时间回落到 <code>apexTime</code> 以下时恢复原层级。倒放到时间 0 触发 <code>onReverseComplete: restoreCard</code>：</p>
<ol>
<li>移除克隆并清空 <code>flightClone</code>；</li>
<li>真实卡片此刻仍是 <code>visibility: hidden</code>。取 <code>slot = transformDatas[el.nums]</code>，先禁用过渡、把 <code>transform</code> 设为 <code>slot + ' translate(0, -3rem)'</code>（与用户点击瞬间它被悬停抽出的姿态一致），然后恢复 <code>visibility</code>；</li>
<li>下一个 <code>requestAnimationFrame</code> 里恢复 <code>transition: transform 0.3s ease</code> 并把 <code>transform</code> 改回 <code>slot</code>，牌就从悬停姿态平滑滑回槽位；</li>
<li>清空 <code>flightTl</code>、<code>flightReturning</code>，隐藏遮罩，<code>unlockScroll()</code>，移除 <code>keydown</code> 监听。</li>
</ol>
<p>组件卸载时 <code>cleanupFlight()</code> 做同样的兜底：移除键盘监听、<code>kill</code> 遮罩淡入与时间线、移除克隆、还原源牌的 <code>visibility</code> 与 <code>transform</code>，若遮罩仍显示则 <code>unlockScroll()</code>。</p>
<h3>滚动锁与滚动条补偿（src/composables/useScrollLock.ts）</h3>
<p>抽牌时遮罩盖满全屏，需要禁止背景滚动；但直接给 <code>body</code> 设 <code>overflow: hidden</code> 会让滚动条消失、页面内容向右跳一个滚动条宽度。这个组合式函数用模块级的 <code>lockedCount</code> 做可重入计数，只有第一次加锁（计数从 0 变 1）时才记录 <code>scrollbarWidth = window.innerWidth - document.documentElement.clientWidth</code>，若大于 0 就给 <code>body</code> 加等宽的 <code>padding-right</code> 再隐藏纵向溢出；<code>unlock()</code> 递减计数，归零时才同时还原 <code>overflow</code> 与 <code>paddingRight</code>。App 的回归流程、Skills 终端弹窗也用同一个组合式函数，所以必须计数而不是直接开关。</p>
<p>需要注意的是，<code>onBeforeUnmount</code> 里的兜底解锁运行在每个使用该组合式的组件实例上，会把模块级计数直接清零——它假设「组件卸载时不会有别的组件正持有锁」。在首页五个区块常驻挂载的前提下这成立，但若将来出现按路由卸载的组件并在卸载时还有别的模态框打开，就需要把兜底改成只释放自己持有的那一份。</p>
<h3>3D 翻面与飞行态样式</h3>
<p>每张牌由两个面组成：<code>.card-face</code> 绝对铺满、<code>overflow: hidden</code>、带各自的 <code>backdrop-filter: blur(16px)</code> 与 <code>backface-visibility: hidden</code>；<code>.card-back</code> 额外 <code>transform: rotateY(180deg)</code>。父级 <code>.poker</code> 只保留 <code>transform-style: preserve-3d</code>——如果父级自己带 <code>overflow: hidden</code> 或 <code>backdrop-filter</code>，3D 上下文会被压平，翻面过程中正反两面会互相透出来；顶牌没有 3D 子元素，才把裁切与毛玻璃留在自身。翻面到任意角度时两个面都只有朝向观众的一面参与渲染，文字不会穿透。</p>
<p>飞行态克隆的样式放在非 scoped 的 <code>&lt;style&gt;</code> 块里：<code>position: fixed !important</code>、<code>left/top: 0 !important</code>、<code>z-index: 3600</code>、<code>transition: none !important</code>。前三个 <code>!important</code> 是因为克隆保留了原牌的 <code>.poker[data-v]</code> 绝对定位规则，特异度更高，不压过它 <code>fixed</code> 就不生效——一旦 <code>fixed</code> 失效，坐标仍按视口计算、渲染却回到文档流，页面滚得越多牌偏得越远。转移 <code>transition</code> 则是另一类问题：GSAP 每帧直接写内联 <code>transform</code>，若再叠加 scoped <code>.poker</code> 上的 <code>transition: transform 0.3s ease</code>，浏览器会对每一次写入再做 0.3s 插值，运动发粘、拖尾。</p>
<p>另外两条覆盖：飞行牌禁用 <code>.poker:hover</code> 的 <code>brightness(1.2)</code> 与主题光晕，改为恒定的悬浮投影（避免指针划过翻开的牌时闪一下，与翻面效果打架）；\`.about-flight-card .vertical-text { display: none }\` 在飞行期间隐藏牌面两个大字——因为克隆同时处于收窄与翻面过程中，牌面大字会在收窄时露出边缘、翻面时透出半截（最近一次提交补的改动），隐藏后收窄/升空阶段是干净的白牌，落地翻面直接看到背面内容。</p>
<h3>弱动效、键盘与状态守卫</h3>
<ul>
<li><code>prefers-reduced-motion: reduce</code>：不分段、不弹跳，克隆直接置顶并以单段 <code>power1.inOut</code> 直线飞到落点并翻面；遮罩淡入提前到 0.24s。</li>
<li>键盘：<code>onFlightKeydown</code> 只处理 <code>e.key === 'Escape'</code>；监听在 <code>drawCard</code> 时挂到 <code>window</code>，在 <code>restoreCard</code>（动画自然倒放结束）与 <code>cleanupFlight</code>（卸载）时移除。没有实现焦点陷阱，因为遮罩不是模态菜单，焦点始终留在触发它的牌上。</li>
<li>守卫：<code>if (flightTl) return</code> 防止飞行中再次抽牌；<code>if (!flightTl || flightReturning) return</code> 防止连点触发多次回位；遮罩 <code>v-show="showFlight"</code> 在 <code>restoreCard</code> 时才置 false，所以回位动画全程遮罩仍在（只是已淡出到透明），倒放时视觉上牌先回到牌堆、最后遮罩才彻底撤掉。</li>
<li>关闭路径：模板里 <code>.flight-overlay</code> 绑定 <code>@click="returnCard"</code>，克隆在创建时 <code>addEventListener('click', returnCard)</code>，两张牌都能触发同一个回位入口。</li>
</ul>
<h2>代码讲解</h2>
<h3>1. 可重入的滚动锁（src/composables/useScrollLock.ts）</h3>
<p>整个组合式函数只有两个模块级变量和一个 <code>onBeforeUnmount</code> 兜底。锁的获取与释放都以「计数从 0 变 1 / 从 1 变 0」为边界，滚动条补偿只在第一次加锁时计算。</p>
<pre><code class="language-ts">import { onBeforeUnmount } from 'vue'

let lockedCount = 0
let scrollbarWidth = 0
const getScrollbarWidth = () =&gt; window.innerWidth - document.documentElement.clientWidth

export function useScrollLock() {
  const lock = () =&gt; {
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
  }

  onBeforeUnmount(() =&gt; {
    // 组件卸载时兜底解锁，避免残留锁状态
    if (lockedCount &gt; 0) {
      lockedCount = 0
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  })

  return { lock, unlock }
}</code></pre>
<h3>2. 牌堆数据、槽位变换与轮转（About.vue）</h3>
<p><code>cards</code> 的每一项含 <code>text / title / description / tags / details</code>（这里只保留第一张做示意）；<code>transformDatas</code> 是五个槽位的扇形姿态；<code>init()</code> 把 <code>nums</code> 与内联 <code>z-index</code> 对齐槽位；<code>move()</code> 做一轮轮转——顶牌瞬移回底层，其余牌带 0.3s 过渡升一档，同时把 <code>cards</code> 的最后一项挪到最前，让内容与槽位编号保持对应。</p>
<pre><code class="language-ts">const cards = ref([
  {
    text: '雅好',
    title: '雅好',
    description: '敲键之暇，寄兴所好',
    tags: ['动漫游艺', '丝竹之乐', '格物新器'],
    details: '敲键之暇，吾常寓目于动漫游艺之境：……'
  },
  // 其余四项：秉性 / 历练 / 吾道 / 远志
])

const transformDatas = [
  "rotate(-10deg)",
  "rotate(-6deg) translate(35%, -12%)",
  "rotate(-2deg) translate(65%, -19%)",
  "rotate(2deg) translate(95%, -26%)",
  "rotate(6deg) translate(125%, -23%)"
]

const init = () =&gt; {
  pokerEles.value = pokerRefs.value
  pokerEles.value.forEach((obj, index) =&gt; {
    obj.nums = index
    if (!obj.style.zIndex) obj.style.zIndex = index
  })
}

const move = () =&gt; {
  pokerEles.value.forEach((ele) =&gt; {
    let nums = ele.nums
    if (nums + 1 &gt;= pokerEles.value.length) {
      nums = 0
      ele.style.transition = ""
      const lastCard = cards.value.pop()
      cards.value.unshift(lastCard)
    } else {
      nums += 1
      ele.style.transition = "transform 0.3s ease"
    }
    ele.style.zIndex = nums
    ele.style.transform = transformDatas[nums]
    ele.nums = nums
  })
}</code></pre>
<h3>3. 悬停抽取与抽牌测量（drawCard 前半段）</h3>
<p>悬停处理很轻：读当前槽位变换、拼上 <code>translate(0, -3rem)</code>，并换成一条更有弹性的缓动；移出时回到 <code>transformDatas[nums]</code>。抽牌开头则做全部测量：牌尺寸、起始倾角、目标缩放、起点左上角、落点中心（牌堆中心经视口钳制）与终点左上角。</p>
<pre><code class="language-ts">const handleCardHover = (index) =&gt; {
  const el = pokerEles.value[index]
  if (el) {
    el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
    const base = el.style.transform || transformDatas[el.nums] || transformDatas[index]
    el.style.transform = \`\${base} translate(0, -3rem)\`
  }
}

const handleCardLeave = (index) =&gt; {
  const el = pokerEles.value[index]
  if (el &amp;&amp; el.nums !== undefined) {
    el.style.transition = 'transform 0.3s ease'
    el.style.transform = transformDatas[el.nums]
  }
}

const drawCard = (index) =&gt; {
  if (flightTl) return
  const original = pokerEles.value[index]
  if (!original) return
  const rect = original.getBoundingClientRect()
  const W = original.offsetWidth
  const H = original.offsetHeight
  const startAngle = deckAngleOf(original, index) // 正则解析 transformDatas 中的 rotate(…deg)
  const targetScale = Math.max(1, Math.min(
    (window.innerHeight * 0.76) / H,
    (window.innerWidth * 0.88) / W,
    2
  ))
  // 旋转刚体的包围盒中心恒等于牌面中心
  const sourceCx = rect.left + rect.width / 2
  const sourceCy = rect.top + rect.height / 2
  const startX = sourceCx - W / 2
  const startY = sourceCy - H / 2
  // 落点：牌堆容器中心并钳制在视口内
  const pile = document.querySelector('#about .container')
  const pileRect = pile ? pile.getBoundingClientRect() : null
  const margin = 16
  const halfW = (W * targetScale) / 2
  const halfH = (H * targetScale) / 2
  const landCx = clamp(pileRect ? pileRect.left + pileRect.width / 2 : window.innerWidth / 2,
    margin + halfW, window.innerWidth - margin - halfW)
  const landCy = clamp(pileRect ? pileRect.top + pileRect.height / 2 : window.innerHeight / 2,
    margin + halfH, window.innerHeight - margin - halfH)
  const endX = landCx - W / 2
  const endY = landCy - H / 2</code></pre>
<h3>4. 过顶点的计算</h3>
<p>接着求牌堆最高点 <code>pileTop</code>，用旋转包围盒公式 <code>narrowBounds(sx, sy)</code> 判断默认收窄尺寸能否塞进牌堆上方，不够就按比例 <code>k</code> 再缩小（带下限），最后得到过顶中心 <code>apexCx / apexCy</code> 与左上角 <code>apexX / apexY</code>。横向避让标题与导航的代码紧随其后（见原理拆解）。</p>
<pre><code class="language-ts">  let pileTop = Infinity
  document.querySelectorAll('#about .container .poker, #about .container .poker_top').forEach((el) =&gt; {
    if (el === original) return
    const r = el.getBoundingClientRect()
    if (r.width &amp;&amp; r.height) pileTop = Math.min(pileTop, r.top)
  })
  if (!Number.isFinite(pileTop)) pileTop = window.innerHeight * 0.2

  const angleRad = (startAngle * Math.PI) / 180
  const absCos = Math.abs(Math.cos(angleRad))
  const absSin = Math.abs(Math.sin(angleRad))
  const topGap = 10
  let narrowSx = NARROW_SX
  let narrowSy = NARROW_SY
  const narrowBounds = (sx, sy) =&gt; ({
    w: W * sx * absCos + H * sy * absSin,
    h: W * sx * absSin + H * sy * absCos
  })
  let narrowBox = narrowBounds(narrowSx, narrowSy)
  // 空间不足时再等比收小一圈，保证换层点完全位于牌堆上方
  const maxApexH = Math.max(48, pileTop - topGap * 2)
  if (narrowBox.h &gt; maxApexH) {
    const k = maxApexH / narrowBox.h
    narrowSx = Math.max(0.06, narrowSx * k)
    narrowSy = Math.max(0.1, narrowSy * k)
    narrowBox = narrowBounds(narrowSx, narrowSy)
  }
  const apexCy = Math.max(topGap + narrowBox.h / 2, pileTop - topGap - narrowBox.h / 2)
  const apexTop = apexCy - narrowBox.h / 2
  const apexBottom = apexCy + narrowBox.h / 2</code></pre>
<h3>5. 克隆入栈、初始姿态与层级切换</h3>
<p>克隆清空全部内联样式后只保留 <code>z-index = sourceZ</code>，挂回原牌的父容器；原牌隐藏并记入 <code>flightSource</code>。随后设置起点姿态、打开滚动锁与键盘监听，并定义 <code>updateLayer</code>——它在时间线每次更新（无论正放还是倒放）时判断是否越过 <code>apexTime</code>，只在状态翻转的那一次写 <code>z-index</code>。</p>
<pre><code class="language-ts">  const sourceZ = original.style.zIndex || String(original.nums ?? index ?? 0)
  flightClone = original.cloneNode(true)
  flightClone.classList.add('about-flight-card')
  flightClone.style.cssText = ''
  flightClone.style.zIndex = sourceZ
  flightClone.addEventListener('click', returnCard)
  // 挂在原牌同一父容器内：升空阶段沿用原 z-index，遮挡关系与原牌一致
  ;(original.parentElement || document.body).appendChild(flightClone)
  original.style.visibility = 'hidden'
  flightSource = original
  showFlight.value = true
  lockScroll()
  window.addEventListener('keydown', onFlightKeydown)

  gsap.set(flightClone, {
    x: startX, y: startY,
    rotation: startAngle, rotationY: 0,
    scaleX: 1, scaleY: 1,
    transformPerspective: 1200,
    transformOrigin: '50% 50%'
  })

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const apexTime = NARROW_D + RISE_D
  let apexSwitched = false
  const updateLayer = () =&gt; {
    if (!flightClone || !flightTl) return
    const onTop = flightTl.time() &gt;= apexTime - 0.001
    if (onTop !== apexSwitched) {
      apexSwitched = onTop
      flightClone.style.zIndex = onTop ? '3600' : sourceZ
    }
  }</code></pre>
<h3>6. GSAP 时间线：弱动效分支与分段正常分支</h3>
<p>时间线的默认缓动为 <code>power1.inOut</code>，<code>onUpdate</code> 挂上面定义的 <code>updateLayer</code>，<code>onReverseComplete</code> 挂 <code>restoreCard</code>。正常分支的四段位置参数分别是 <code>0</code>、<code>NARROW_D</code>、<code>apexTime</code>、<code>apexTime</code>（其中 <code>apexTime = NARROW_D + RISE_D = 0.26</code>），旋转与翻面略晚 0.03s 起步并缩短为 <code>FALL_D * 0.85</code>。</p>
<pre><code class="language-ts">  flightTl = gsap.timeline({
    defaults: { ease: 'power1.inOut' },
    onUpdate: updateLayer,
    onReverseComplete: restoreCard
  })

  if (reducedMotion) {
    // 弱动效：不做过顶弹跳，直接直线送达中心并翻面
    flightClone.style.zIndex = '3600'
    flightTl
      .to(flightClone, {
        x: endX, y: endY, rotation: 0,
        scaleX: targetScale, scaleY: targetScale,
        duration: 0.45, ease: 'power1.inOut'
      }, 0)
      .to(flightClone, { rotationY: 180, duration: 0.4, ease: 'power2.inOut' }, 0.05)
  } else {
    flightTl
      // ① 收窄：仍在原层级内（被上层牌自然遮挡）
      .to(flightClone, {
        scaleX: narrowSx, scaleY: narrowSy,
        duration: NARROW_D, ease: 'power1.in'
      }, 0)
      // ② 滑上去：升到牌堆顶部上方，完全脱离与其他牌的重叠
      .to(flightClone, { x: apexX, y: apexY, duration: RISE_D, ease: 'power1.in' }, NARROW_D)
      // ③ 到顶瞬间快速切换层级（onUpdate 在越过 apexTime 时写入 z-index）
      // ④ 降下来：展开恢复卡片形状、摆正、翻面
      .to(flightClone, { x: endX, y: endY, duration: FALL_D, ease: 'power2.out' }, apexTime)
      .to(flightClone, { scaleX: targetScale, scaleY: targetScale, duration: FALL_D, ease: 'power2.out' }, apexTime)
      .to(flightClone, { rotation: 0, duration: FALL_D * 0.85, ease: 'power1.out' }, apexTime)
      .to(flightClone, { rotationY: 180, duration: FALL_D * 0.85, ease: 'power1.inOut' }, apexTime + 0.03)
  }</code></pre>
<p>其中 <code>NARROW_D = 0.1</code>、<code>RISE_D = 0.16</code>、<code>FALL_D = 0.4</code>、<code>NARROW_SX = 0.22</code>、<code>NARROW_SY = 0.42</code>。时间线创建后还有一小段遮罩淡入：<code>gsap.fromTo(flightOverlayRef.value, { opacity: 0 }, { opacity: 1, duration: 0.4, delay })</code>，<code>delay</code> 在正常模式下是 <code>apexTime + FALL_D * 0.55</code>（0.48s），弱动效下是 0.24s，句柄存进 <code>overlayFade</code> 以便回位时提前 <code>kill</code>。</p>
<h3>7. 回位、还原与键盘</h3>
<p><code>returnCard</code> 只做三件事：置 <code>flightReturning</code>、淡出遮罩、倒放时间线；真正的收尾在 <code>restoreCard</code> 里，其中「先对齐到悬停抬升姿态、下一帧再滑回槽位」是回位看起来连贯的关键。</p>
<pre><code class="language-ts">const returnCard = () =&gt; {
  if (!flightTl || flightReturning) return
  flightReturning = true
  if (overlayFade) {
    overlayFade.kill()
    overlayFade = null
  }
  if (flightOverlayRef.value) {
    gsap.to(flightOverlayRef.value, { opacity: 0, duration: 0.28, overwrite: 'auto' })
  }
  flightTl.reverse()
}

const restoreCard = () =&gt; {
  if (flightClone) {
    flightClone.remove()
    flightClone = null
  }
  if (flightSource) {
    const el = flightSource
    // 先对齐克隆落点（含悬停抽出的位移），显现后下一帧再平滑滑回牌堆槽位
    const slot = transformDatas[el.nums] ?? ''
    el.style.transition = 'none'
    el.style.transform = \`\${slot} translate(0, -3rem)\`
    el.style.visibility = ''
    requestAnimationFrame(() =&gt; {
      el.style.transition = 'transform 0.3s ease'
      el.style.transform = slot
    })
    flightSource = null
  }
  flightTl = null
  flightReturning = false
  showFlight.value = false
  unlockScroll()
  window.removeEventListener('keydown', onFlightKeydown)
}

const onFlightKeydown = (e) =&gt; {
  if (e.key === 'Escape') returnCard()
}</code></pre>
<h3>8. 飞行牌全局样式（About.vue 第二个 style 块）</h3>
<p>这个非 scoped 的样式块解释了为什么必须用 <code>!important</code>：克隆保留了 scoped 的 <code>.poker[data-v]</code> 规则；<code>transition: none !important</code> 则避免与 GSAP 逐帧写入的内联 <code>transform</code> 叠加；悬停增亮与光晕被清掉、改为恒定投影；最后一行隐藏牌面大字。</p>
<pre><code class="language-css">/* 抽牌飞行的克隆牌挂在牌堆容器内（与原牌同一父级，便于沿用原层级），需全局样式。
   克隆同时保有 .poker 类，scoped 的 .poker[data-v] 特异度更高，
   position/left 等必须 !important 才能压过 absolute 定位 */
.about-flight-card {
  position: fixed !important;
  left: 0 !important;
  top: 0 !important;
  margin: 0;
  z-index: 3600;
  cursor: pointer;
  will-change: transform;
  /* 掐掉 scoped .poker 继承的 transform 过渡：GSAP 逐帧写内联 transform，
     叠 CSS transition 会逐帧插值拖尾 */
  transition: none !important;
}

/* 飞行/翻面展示态不吃牌堆的悬停增亮与光晕，改用恒定的悬浮投影 */
.about-flight-card,
.about-flight-card:hover {
  filter: none !important;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45) !important;
}

/* 飞行克隆牌不显示牌面两个大字：收窄/升空瞬间保持干净白牌，落地翻面即见背面内容 */
.about-flight-card .vertical-text {
  display: none;
}</code></pre>
<p>回顾整套交互，真正让它稳住的是三点：用 <code>nums + transformDatas</code> 把牌堆布局变成纯数据；用一条可倒放的 GSAP 时间线统一抽牌与回位；用 <code>time()</code> 越过 <code>apexTime</code> 这一个条件完成 z-index 换层，正放倒放共用同一段代码。其余工作都是测量与钳制——保证无论滚到哪、窗口多小，抽出来的牌都完整可见、放回去时一丝不差。</p>`;export{e as default};
