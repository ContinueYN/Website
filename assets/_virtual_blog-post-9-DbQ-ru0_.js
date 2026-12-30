const e=`<p>Skills 区块是我整个作品集里交互层次最多的一块：平时它是一面紧闭的四片帷幕，鼠标悬停时幕布向两侧滑开、露出「SKILL」大字，点击后整个屏幕被一个 CRT 终端接管。终端里有开机自检，有 <code>help</code> / <code>ls</code> / <code>cat dev.md</code> 命令，背后是一层实时绘制的字符雨，输入行支持 Tab 补全与上下键翻历史。这篇文章基于 <code>src/components/Skills.vue</code> 与 <code>src/composables/useScrollLock.ts</code>，把这套「看起来只是在打字」的交互从状态、时序、渲染三层拆开讲。</p>

<h2>实现效果</h2>

<h3>帷幕舞台：悬停开合，点击启动</h3>
<p>技能区顶部是一行字距 0.5em 的 <code>MY SKILLS</code> 眉题，下面是一个最大宽 1000px、高度 <code>clamp(320px, 62vw, 560px)</code>、最高 72vh 的圆角舞台 <code>.curtain-stage</code>。舞台里叠着四片 <code>.curtain-panel</code>，用两层 <code>repeating-linear-gradient</code> 斜纹加一层渐变模拟织物面料，深色模式通过覆盖 <code>--curtain-fabric</code> 换成靛紫透明织物。</p>
<ul>
  <li><strong>初始态</strong>：四片帷幕分别以 <code>rotateZ(100deg)</code> / <code>-100deg</code> / <code>105deg</code> / <code>-100deg</code> 倾斜叠在左右两侧 <code>-40%</code> 的位置，把舞台完全遮住。</li>
  <li><strong>悬停</strong>（<code>mouseenter</code> → <code>isOpen = true</code>）：面板向两侧滑到 <code>±60%</code> / <code>±66%</code> 并淡出，中心 <code>.curtain-title</code> 从 <code>scale(0.6)</code> 弹到 1（<code>cubic-bezier(0.34, 1.56, 0.64, 1)</code>，带一点回弹），露出渐变文字 SKILL 和提示「点击启动技能终端」；<code>mouseleave</code> 再合上。</li>
  <li><strong>点击</strong>：点舞台任意处 <code>toggleCurtain</code>；点标题按钮走 <code>@click.stop="openTerminal"</code>，只负责启动，不会连带触发舞台的切换。</li>
  <li><strong>入场</strong>：舞台默认 <code>opacity: 0; translateY(30px)</code>，由 IntersectionObserver（<code>threshold: 0.15</code>）在进入视口时加 <code>.visible</code> 上浮淡入，随后立即 <code>disconnect()</code>，只播一次。</li>
</ul>

<h3>终端窗体：CRT 开机与居中输出</h3>
<p>终端通过 <code>&lt;Teleport to="body"&gt;</code> 挂到 body，<code>.term-root</code> 固定定位、<code>z-index: 4000</code>；半透明遮罩 <code>.term-mask</code> 点击即关闭。窗体 <code>.term-window</code> 是 <code>role="dialog" aria-modal="true"</code> 的对话窗，宽 <code>min(880px, 94vw)</code>、高 <code>min(640px, 82vh)</code>，四角有 HUD 括号，顶栏左侧 <code>yuno@sys · ~/skills</code>、右侧 <code>UTF-8 · ZSH</code>，正中间是 × 关闭按钮（悬停变红并旋转 90°）。</p>
<ul>
  <li><strong>开关机动画</strong>：<code>&lt;Transition name="term" :duration="{ enter: 520, leave: 320 }"&gt;</code>；<code>crt-on</code> 用 0.5s 从 <code>scale(1, 0.004)</code> 的一条亮线张开，配合 <code>filter: brightness(4)</code> 过曝回落；<code>crt-off</code> 反向收成一条线再缩成 <code>scale(0.6, 0.004)</code>。</li>
  <li><strong>屏幕分层</strong>：<code>canvas.term-rain</code>（<code>z-index: 1</code>，<code>opacity: 0.5</code>）是字符雨底色；<code>.term-body</code>（<code>z-index: 2</code>）是可滚动的输出区，上下各有一段 <code>mask-image</code> 渐隐；<code>.term-screen::before</code> 用 3px 周期重复渐变画横向扫描线（<code>z-index: 3</code>）；底部是独立的一行输入区 <code>.term-input-row</code>。</li>
  <li><strong>一反常规的居中排版</strong>：输出区 <code>text-align: center</code>，命令说明对（<code>.t-kv</code>）、能力条目（<code>.t-item</code>）、输入回显都按中心线排。每行有 0.18s 的 <code>term-line-in</code> 上浮淡入动画。</li>
  <li><strong>始终深色</strong>：<code>.term-root</code> 自带深色底 <code>--t-bg-0/1/2</code>，只有霓虹强调色 <code>--ta: var(--primary-light)</code> 跟随站点主题，浅色主题下终端仍是深色窗口。</li>
</ul>

<h3>开机自检</h3>
<p>点击启动后 <code>openTerminal()</code> 先把会话号自增、清空所有定时器、置 <code>terminalVisible = true</code>、锁定页面滚动，再调用 <code>boot()</code>。开机时输入框是 <code>disabled</code> 的（整行 <code>.muted</code> 降到 0.35 透明度），随后以打字机方式逐字敲出：</p>
<ul>
  <li>三行绿色 <code>[ OK ]</code> 自检：<code>YUNO.SYS v3.0 内核加载完成</code>、<code>挂载能力模块 · dev / ai</code>、<code>安全信道已建立 · TLS 1.3</code>；</li>
  <li>一行空白（<code>{ t: 'dim', text: ' ' }</code>），再到两行霓虹强调的「欢迎访问, visitor」「输入 help 查看所有命令」；</li>
  <li>打字速度 <code>cps = 110</code>，即每个字符 <code>sleep(1000 / 110)</code>（约 9.1ms），每打 2 个字符吸底一次；</li>
  <li>敲完 <code>bootDone = true</code>、<code>userScrolling = false</code>，在精确指针设备上自动聚焦输入框。</li>
</ul>

<h3>命令解释器</h3>
<p><code>COMMAND_ALIASES</code> 把别名映射到五个规范命令；<code>submit</code> 把整行按空白切成命令与第一个参数并统一转小写，所以 <code>?</code>、<code>帮助</code>、<code>LS</code>、<code>Cat DEV.MD</code> 都能工作。</p>
<table>
  <thead>
    <tr><th>规范命令</th><th>别名</th><th>行为</th></tr>
  </thead>
  <tbody>
    <tr><td><code>help</code></td><td><code>?</code>、<code>帮助</code></td><td><code>helpLines()</code>：列出 6 条命令说明（help / ls / cat dev.md / cat ai.md / clear / exit）</td></tr>
    <tr><td><code>ls</code></td><td><code>list</code>、<code>能力</code>、<code>modules</code></td><td><code>lsLines()</code>：列出 <code>dev.md</code>「开发技术 — 7 项能力」与 <code>ai.md</code>「AI 应用开发 — 4 项能力」，末尾提示用 <code>cat</code> 查看</td></tr>
    <tr><td><code>cat &lt;file&gt;</code></td><td>无</td><td><code>moduleLines(cat)</code>：分隔线 → 标题「开发技术 · DEV」→ 描述 → 分隔线 → <code>01</code> 起的编号条目 → 分隔线</td></tr>
    <tr><td><code>clear</code></td><td><code>cls</code>、<code>清空</code></td><td>清空 <code>lines</code> 并把 <code>userScrolling</code> 复位为 <code>false</code></td></tr>
    <tr><td><code>exit</code></td><td><code>quit</code>、<code>q</code>、<code>退出</code></td><td>输出「正在断开会话…」，<code>later(closeTerminal, 520)</code> 后关闭</td></tr>
  </tbody>
</table>
<p>错误路径也按真实 shell 的习惯写文案：未知命令输出 <code>command not found: xxx</code> 加「输入 help 查看可用命令」；<code>cat</code> 没有参数输出 <code>cat: missing operand</code> 与用法提示；文件名不存在输出 <code>cat: xxx: No such file or directory</code>。每次提交都会先回显一行 <code>{ t: 'in', text: raw }</code>，带 <code>visitor@yuno:~$</code> 前缀，空行只回显、不执行、不进历史。</p>

<h3>输入体验：补全、历史、点击聚焦</h3>
<ul>
  <li><strong>历史</strong>：提交后 <code>history.push(trimmed)</code> 并把 <code>historyIndex</code> 指到末尾；<code>ArrowUp</code> 在 <code>historyIndex &gt; 0</code> 时回退一条，<code>ArrowDown</code> 在未越过末尾时前进一条，越过末尾回到空串。</li>
  <li><strong>Tab 补全</strong>：输入为空直接返回；以 <code>cat </code> 开头时取第 4 个字符之后的部分做文件名前缀匹配（含空格则不补），<code>cat d</code> 补成 <code>cat dev.md</code>；否则在 <code>COMPLETIONS = ['help', 'ls', 'cat', 'clear', 'exit']</code> 里做前缀匹配，<code>cat</code> 会自动带一个空格，方便继续输入文件名。</li>
  <li><strong>点击聚焦</strong>：窗体任意空白处 <code>onWindowClick</code> 会调用 <code>focusInput()</code>；但若页面存在文本选区（<code>window.getSelection()</code> 非空）就不抢焦点，保证能复制输出。焦点只在 <code>(pointer: fine)</code> 设备上自动设置，触屏不会一打开就弹键盘。</li>
  <li><strong>光标</strong>：输入框就是原生 <code>&lt;input&gt;</code>，光标用 CSS <code>caret-color: var(--ta)</code> 跟随主题强调色闪烁，<code>placeholder="help"</code>，并关闭 autocomplete / autocapitalize / spellcheck。</li>
  <li><strong>关闭</strong>：Esc（window keydown，仅终端可见时生效）、× 按钮、点击遮罩，三条路径都走 <code>closeTerminal()</code>，同时解锁页面滚动。</li>
</ul>

<h3>字符雨背景</h3>
<p>画布只负责背景氛围，字符集 <code>RAIN_CHARS = '0101010101abcdefghijklmnopqrstuvwxyz0123456789'</code>：权重更高的 0/1 加上 a-z 与 0-9，共 46 个字形。字符按列下落，每列有随机字号（35% 为 10px、43% 为 13px、22% 为 17px）、随机速度（10～22 行/秒）和随机透明度。最大的 17px 列最亮、头部带辉光，读起来像离镜头更近；头部是接近白色的 <code>rgb(230, 246, 255)</code>，掉下来的旧头字符沉入尾迹，按 <code>alpha × e^(−2·age)</code> 指数衰减，最多保留 18 个，淡到 0.012 以下就丢弃。画布的 CSS <code>color</code> 是 <code>var(--ta)</code>，创建时用 <code>getComputedStyle</code> 解析出 RGB 作为尾迹颜色，所以强调色换主题时雨也会跟着换色。</p>

<h3>移动端与减弱动态偏好</h3>
<ul>
  <li><strong>≤768px</strong>：终端窗体变成 <code>width: 100%</code>、<code>height: 84vh</code> 并用 <code>84dvh</code> 兜底；顶栏左右标签隐藏，只保留光线与中央关闭钮；输出区字号 0.85rem、行高 1.8；输入框字号改成 16px 防 iOS 聚焦缩放；输入行底部加 <code>env(safe-area-inset-bottom)</code>；帷幕高度降到 <code>clamp(280px, 78vw, 440px)</code>。</li>
  <li><strong>prefers-reduced-motion</strong>：<code>typeLine</code> 遇到该偏好直接把整行文字写满，只 <code>sleep(90)</code> 保留行间节奏；<code>startRain</code> 在创建字符雨前检查该偏好并直接返回，不启动 canvas 动画；样式表里帷幕、面板、标题、窗体、行、关闭钮的动画与过渡全部 <code>none</code>。命令、补全、历史等键盘交互不受影响。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<h3>状态与资源一览</h3>
<table>
  <thead>
    <tr><th>状态 / 资源</th><th>初始值</th><th>职责</th></tr>
  </thead>
  <tbody>
    <tr><td><code>isOpen</code></td><td><code>false</code></td><td>帷幕开合，由 mouseenter / mouseleave / click 切换</td></tr>
    <tr><td><code>isVisible</code></td><td><code>false</code></td><td>舞台进入视口后只置真一次，驱动 <code>.visible</code> 上浮淡入</td></tr>
    <tr><td><code>terminalVisible</code></td><td><code>false</code></td><td>终端挂载开关：同时控制 Transition、字符雨 watch 与滚动锁</td></tr>
    <tr><td><code>bootDone</code></td><td><code>false</code></td><td>开机打字结束前输入框禁用、输入行半透明</td></tr>
    <tr><td><code>lines</code></td><td><code>[]</code></td><td>输出区唯一数据源，每行是 <code>{ t, text, label, key, val }</code> 的不同组合</td></tr>
    <tr><td><code>history</code> / <code>historyIndex</code></td><td><code>[]</code> / <code>0</code></td><td>命令历史与上下键游标</td></tr>
    <tr><td><code>session</code> / <code>timers</code></td><td><code>0</code> / <code>Set</code></td><td>会话号与定时器登记表，让异步打字链可中断、可清理</td></tr>
    <tr><td><code>userScrolling</code></td><td><code>false</code></td><td>用户滚离底部后暂停批量输出的自动吸底</td></tr>
    <tr><td><code>rain</code>（模块级）</td><td><code>null</code></td><td>当前字符雨实例的 <code>{ stop() }</code> 句柄</td></tr>
  </tbody>
</table>

<h3>关键设计与取舍</h3>
<ul>
  <li><strong>模板即解释器</strong>：<code>lines</code> 是纯数据数组，模板按 <code>line.t</code> 分支渲染 <code>rule</code> / <code>kv</code> / <code>item</code> / <code>in</code> / 普通行。命令实现只负责 push 结构化行对象，不碰 DOM，也不拼 HTML 字符串，天然没有注入问题。</li>
  <li><strong>一个开关串起三件事</strong>：<code>terminalVisible</code> 同时决定 Teleport 内的 <code>v-if</code>、Transition 动画和 <code>watch</code> 启动/停止字符雨；关闭只需置 <code>false</code>，状态不会分叉。</li>
  <li><strong>状态外置的定时器</strong>：所有延迟都走 <code>later()</code> / <code>sleep()</code> 并登记进 <code>timers</code>，任何时刻关闭、重开或卸载都能一次性 <code>clearTimers()</code>，不留孤儿回调。</li>
  <li><strong>两种滚动策略</strong>：开机脚本（<code>typeLine</code>）无条件吸底；批量输出（<code>respond</code>）尊重 <code>userScrolling</code>，用户回看时不抢滚动条。</li>
  <li><strong>键盘只拦截必要的键</strong>：Enter / ↑ / ↓ / Tab 在输入框的 keydown 里处理，其余按键交给原生输入；Esc 挂在 window 上，仅终端可见时关闭。</li>
  <li><strong>性能</strong>：字形与辉光烘焙成贴图后逐帧只做 <code>clearRect</code> + <code>drawImage</code>；ResizeObserver 只在尺寸真的变化时重建列；终端一关就 <code>stop()</code> 并注销观察者。</li>
  <li><strong>滚动锁的细节</strong>：<code>useScrollLock</code> 用模块级 <code>lockedCount</code> 支持多个模态框并存，只在第一次锁定时把 <code>body.overflow</code> 设为 <code>hidden</code> 并用 <code>paddingRight</code> 补偿滚动条宽度，避免页面横向跳动；全部解锁后还原。每个调用方在 <code>onBeforeUnmount</code> 里有兜底解锁。</li>
  <li><strong>取舍</strong>：终端只支持域名 + 第一个参数两个 token，足够覆盖 <code>cat dev.md</code> 这类命令，换来实现极简；不支持管道、路径与通配符。</li>
</ul>

<h2>原理拆解</h2>

<h3>为什么字符雨要每帧整屏清空</h3>
<p>常见的「矩阵雨」做法是每帧在画布上盖一层半透明黑（例如 <code>rgba(0,0,0,0.08)</code>），让旧字符自然褪色。这在本组件里有三个问题：</p>
<ol>
  <li><strong>透明画布不能盖黑</strong>：<code>.term-rain</code> 是透明底，叠在窗体的深蓝渐变背景上，黑色蒙版会把背景越盖越脏。</li>
  <li><strong>擦除永远到不了零</strong>：即便改用 <code>destination-out</code> 擦除，8 位 alpha 下每次乘以一个略小于 1 的系数，数值会停在 1/255 附近降不下去，几十秒后留下永久的残影条纹。</li>
  <li><strong>尾迹长度受帧率影响</strong>：覆盖式淡出的拖尾是「每帧叠一层」，掉帧时拖尾突然变长，60Hz 与 120Hz 屏幕观感不一致。</li>
</ol>
<p>所以这里反过来做：每帧开头 <code>ctx.clearRect(0, 0, W, H)</code> 整屏清空，尾迹是显式数据 <code>c.trail</code>（存 <code>y</code>、<code>glyph</code>、<code>age</code>），每帧按年龄重新计算 <code>alpha = c.alpha * Math.exp(-TRAIL_DECAY * t.age)</code> 再画一遍。清空后画布只剩本帧内容，效果完全由 <code>dt</code> 与指数衰减决定，与帧率无关，也不会有任何历史残留；<code>stop()</code> 里还会再补一次 <code>clearRect</code>。代价是每帧重画所有列（几十列 × 最多 18 个尾迹），靠贴图缓存和 <code>globalAlpha</code> 把每次绘制压到一次 <code>drawImage</code>。</p>

<h3>字形贴图缓存：把辉光成本挪出逐帧循环</h3>
<p>头部字符需要 <code>shadowBlur = size * 0.5</code> 的辉光，直接每帧 <code>fillText</code> 加阴影是 Canvas 2D 里最贵的操作之一。代码用两个 <code>Map</code>（<code>headSprites</code> 与 <code>trailSprites</code>）按 <code>{size}:{glyph}</code> 惰性缓存离屏 canvas：四周留 <code>pad = Math.ceil(size * 0.55)</code> 给辉光溢出，宽 <code>Math.ceil(size * 0.8) + pad * 2</code>、高 <code>Math.ceil(size * 1.1) + pad * 2</code>，并按 <code>spriteScale = Math.min(devicePixelRatio || 1, 2)</code> 放大绘制，高分屏下不发糊。头部与尾迹分为两个缓存，因为头部带 <code>shadowBlur</code> 且用近白填充，尾迹只用主题色平涂，样式不同不能共用。</p>
<p>键空间有明确上限：46 个字形 × 3 档字号 × 2 种 = 276 张，命中后每帧只是一次带 <code>globalAlpha</code> 的 <code>drawImage</code>。缓存随 <code>createTermRain</code> 的调用而生：字符雨只在终端打开时运行，关闭即 <code>stop()</code>，下次打开重新创建闭包、重新读取 CSS 颜色并重建缓存，所以主题切换不会读到旧颜色。</p>

<h3>字号即景深，列宽自适应</h3>
<p>三档字号不只是视觉差异：<code>setup()</code> 从左到右铺列，每列宽 <code>cellW = size * 0.95</code>、行高 <code>lineH = size * 1.16</code>，大字号列更宽、更稀疏，天然显得靠前；透明度基数 <code>min(0.9, 0.3 + rand * 0.35 + (size - 10) * 0.03)</code> 让 17px 列平均更亮，头部再额外 <code>+0.35</code>。初始 <code>y</code> 在 <code>[-H, 0]</code> 里随机，保证终端一打开屏幕就已有字符在下落，而不是整屏从顶端开始。</p>
<p>每列的 <code>step</code> 累加 <code>speed * dt</code>，超过 1 才推进一格（<code>step -= 1</code>），一帧内可能推进多格；推进时旧头字符入尾迹、头下移一个 <code>lineH</code>、换新字形。当 <code>y &gt; H + lineH * (4 + Math.random() * 16)</code> 时整列重置：<code>y = -lineH * (2 + Math.random() * 10)</code>，重新随机速度、透明度并清空尾迹，这样列与列之间不会同步成「整屏一起闪」。</p>

<h3>滚动吸底判定</h3>
<p><code>scrollStick</code> 绑在 <code>.term-body</code> 的 <code>@wheel.passive</code> 与 <code>@touchmove.passive</code> 上，只做一件事：<code>nearBottom = scrollHeight - scrollTop - clientHeight &lt; 48</code>，然后 <code>userScrolling = !nearBottom</code>。48px 容差覆盖行高零头与惯性滚动的中间态。批量输出 <code>respond</code> 每 push 一行时先看 <code>userScrolling</code>，为真就不吸底；<code>typeLine</code>（开机脚本）不判断，因为开机阶段用户没有理由往回翻；<code>clear</code> 与 <code>boot()</code> 结束时会把 <code>userScrolling</code> 复位。<code>scrollBottom</code> 用 <code>nextTick</code> 再设置 <code>scrollTop = scrollHeight</code>，确保新行已经进入 DOM 再量高度。</p>

<h3>打字机队列与可中断性</h3>
<p><code>boot()</code> 是 async 函数，逐行 <code>await typeLine(...)</code>；<code>typeLine</code> 先 push 一个 <code>text</code> 为空字符串的行并记下下标 <code>idx</code>，再逐字符写 <code>lines.value[idx].text = full.slice(0, i)</code> 触发响应式更新。<code>push()</code> 返回新长度，减 1 即为下标；没有 <code>text</code> 的行（如 <code>rule</code>）保持 <code>undefined</code>，由模板的对应分支渲染。</p>
<p>关键约束是「一次打字不能跨越两次会话」。每次开/关终端 <code>session++</code>，异步函数开头记下 <code>const my = session</code>，循环里检查 <code>session !== my</code> 立即退出；否则「打字中途关掉再打开」时旧循环会继续往新会话的 <code>lines</code> 里写。与此同时 <code>clearTimers()</code> 把 <code>timers</code> 里所有 <code>setTimeout</code> 清掉：尚未触发的回调（比如 exit 的 <code>later(closeTerminal, 520)</code>）不再执行，而正在 <code>await sleep()</code> 的旧链条因为 Promise 永不 resolve 而挂起，与 session 检查形成双重保险。减弱动态偏好下 <code>typeLine</code> 直接写满整行再 <code>sleep(90)</code>，保留行间节奏但没有逐字动画。</p>

<h3>命令分发：字典 + 规范名</h3>
<p><code>COMMAND_ALIASES</code> 只做「别名 → 规范名」映射（如 <code>?</code> → <code>help</code>、<code>cls</code> → <code>clear</code>、<code>q</code> → <code>exit</code>），规范名再用 if / else if 分发到 <code>helpLines</code> / <code>lsLines</code> / <code>moduleLines</code>。<code>cat</code> 的文件匹配是 <code>skillCategories.find((c) =&gt; catFile(c) === arg)</code>，文件名由 <code>id</code> 派生为 <code>{cat.id}.md</code>：数据与文档永远同源，新增一个能力分类只需要往 <code>skillCategories</code> 里加一条，<code>ls</code>、<code>cat</code>、<code>help</code> 文案与 Tab 补全目标 <code>CAT_TARGETS</code> 全部自动生效。</p>

<h3>键盘与无障碍</h3>
<ul>
  <li>窗体 <code>role="dialog" aria-modal="true" aria-label="技能终端"</code>；canvas、HUD 括号、遮罩、扫描线全部 <code>aria-hidden="true"</code>；输入框与关闭按钮都有 <code>aria-label</code>；帷幕标题本身是 <code>&lt;button&gt;</code>（带 <code>aria-label="启动技能终端"</code>），舞台点击只是额外便利，键盘用户可直接触发。</li>
  <li>Tab 时 <code>preventDefault()</code>，焦点不会跳出输入框，「Tab 即补全」符合终端直觉；↑ / ↓ 同理拦截，避免默认行为把光标跳到行首/行尾而干扰历史浏览。</li>
  <li>点击窗体聚焦前检查 <code>window.getSelection()</code>，有选区就放弃抢焦点，保证用户能拖选并复制 <code>cat</code> 输出；<code>focusInput</code> 只对 <code>(pointer: fine)</code> 生效，触屏不自动弹键盘。</li>
  <li>Esc 关闭监听挂在 <code>window</code> 上并在 <code>onBeforeUnmount</code> 移除，只有终端可见时才响应，不影响页面其他区域。</li>
</ul>

<h2>代码讲解</h2>

<h3>1. 能力数据与文档生成：唯一数据源</h3>
<p><code>skillCategories</code> 是整个区块的唯一数据源，两个分类分别是 <code>dev</code>（开发技术，7 条）和 <code>ai</code>（AI 应用开发，4 条）。文件名由 <code>catFile</code> 从 <code>id</code> 派生，<code>moduleLines</code> 把分类转成 <code>cat</code> 的输出行，编号用 <code>pad</code> 补成两位数。</p>
<pre><code class="language-js">const skillCategories = [
  {
    id: 'dev',
    name: '开发技术',
    description: '从单体到微服务，从数据库到监控告警，构建可靠的后端基础设施能力。',
    skills: [ /* 7 条能力描述 */ ]
  },
  {
    id: 'ai',
    name: 'AI 应用开发',
    description: '拥抱 AI 原生开发，构建企业级智能体与 RAG 知识库应用。',
    skills: [ /* 4 条能力描述 */ ]
  }
]

const catFile = (cat) =&gt; \`\${cat.id}.md\`
const CAT_TARGETS = skillCategories.map(catFile)

const moduleLines = (cat) =&gt; [
  { t: 'rule' },
  { t: 'title', text: \`\${cat.name} · \${cat.id.toUpperCase()}\` },
  { t: 'desc', text: cat.description },
  { t: 'rule' },
  ...cat.skills.map((skill, i) =&gt; ({ t: 'item', key: pad(i + 1), text: skill })),
  { t: 'rule' }
]</code></pre>
<p>有了这层派生，<code>lsLines()</code> 里每一项的 <code>key</code> 是 <code>catFile(cat)</code>、<code>val</code> 是 <code>{cat.name} — {cat.skills.length} 项能力</code>；<code>helpLines()</code> 直接写死六条说明；<code>CAT_TARGETS</code> 又同时服务于 <code>cat</code> 的查找和 Tab 的文件名补全。</p>

<h3>2. 会话号、定时器登记表与打字机</h3>
<p>下面这段是异步输出的全部基础设施：<code>later</code> 在回调触发时先把自己从 <code>timers</code> 里删掉（避免集合无限增长），<code>sleep</code> 基于 <code>later</code> 把 <code>resolve</code> 当作回调，于是 await 的等待也可以用 <code>clearTimers()</code> 一次性取消；<code>typeLine</code> 在每次循环开头检查会话号。</p>
<pre><code class="language-js">let session = 0
const timers = new Set()
const later = (fn, ms) =&gt; {
  const id = setTimeout(() =&gt; {
    timers.delete(id)
    fn()
  }, ms)
  timers.add(id)
  return id
}
const sleep = (ms) =&gt; new Promise((resolve) =&gt; later(resolve, ms))
const clearTimers = () =&gt; {
  timers.forEach(clearTimeout)
  timers.clear()
}

async function typeLine(line, cps = 110) {
  const my = session
  const idx = lines.value.push({ ...line, text: line.text ? '' : line.text }) - 1
  scrollBottom()
  const full = line.text || ''
  if (!full || prefersReducedMotion()) {
    lines.value[idx].text = full
    scrollBottom()
    await sleep(90)
    return
  }
  for (let i = 1; i &lt;= full.length; i++) {
    if (session !== my) return
    lines.value[idx].text = full.slice(0, i)
    if (i % 2 === 0) scrollBottom()
    await sleep(1000 / cps)
  }
}</code></pre>
<p>打开与关闭的流程都很短：<code>openTerminal</code> 是 <code>session++</code>、<code>clearTimers()</code>、<code>terminalVisible = true</code>、<code>lockScroll()</code>、<code>boot()</code>；<code>closeTerminal</code> 是 <code>session++</code>、<code>clearTimers()</code>、<code>terminalVisible = false</code>、<code>bootDone = false</code>、<code>unlockScroll()</code>。注意 <code>later(closeTerminal, 520)</code> 注册的回调在触发时会先从 <code>timers</code> 删除自己，所以 <code>closeTerminal</code> 里的 <code>clearTimers()</code> 不会影响它自身的执行。</p>

<h3>3. 命令分发 submit</h3>
<p>前面几行负责：取原始输入、切出 <code>rawCmd</code> / <code>rawArg</code> 并转小写、回显 <code>{ t: 'in' }</code>、吸底、清空输入框；空命令直接返回；非空则压入 <code>history</code> 并把 <code>historyIndex</code> 归到末尾。之后进入分发：</p>
<pre><code class="language-js">  const action = COMMAND_ALIASES[cmd]
  if (!action) {
    respond([
      { t: 'err', text: \`command not found: \${cmd}\` },
      { t: 'dim', text: '输入 help 查看可用命令' }
    ])
    return
  }

  if (action === 'help') respond(helpLines())
  else if (action === 'ls') respond(lsLines())
  else if (action === 'cat') {
    const cat = skillCategories.find((c) =&gt; catFile(c) === arg)
    if (cat) respond(moduleLines(cat))
    else respond([{ t: 'err', text: \`cat: \${arg}: No such file or directory\` }])
  } else if (action === 'clear') {
    lines.value = []
    userScrolling.value = false
  } else if (action === 'exit') {
    respond([{ t: 'dim', text: '正在断开会话…' }])
    later(closeTerminal, 520)
  }</code></pre>
<p>实际代码在 <code>cat</code> 分支里还多了一层 <code>if (!arg)</code> 判断，对应前面提到的 <code>cat: missing operand</code> 与用法提示，这里为篇幅略去。所有列表型命令都走 <code>respond(list, stagger = 28)</code>，按 28ms 间隔逐行入列，制造「逐行刷出」的节奏。</p>

<h3>4. onInputKeydown：Enter、历史与 Tab 补全</h3>
<pre><code class="language-js">const onInputKeydown = (e) =&gt; {
  if (e.key === 'Enter') {
    e.preventDefault()
    submit()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (historyIndex.value &gt; 0) {
      historyIndex.value--
      inputText.value = history.value[historyIndex.value]
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (historyIndex.value &lt; history.value.length) {
      historyIndex.value++
      inputText.value = history.value[historyIndex.value] || ''
    }
  } else if (e.key === 'Tab') {
    e.preventDefault()
    const v = inputText.value.trimStart()
    const lower = v.toLowerCase()
    if (!lower) return
    if (lower.startsWith('cat ')) {
      const file = lower.slice(4)
      if (!file || file.includes(' ')) return
      const hit = CAT_TARGETS.find((c) =&gt; c.startsWith(file))
      if (hit) inputText.value = \`cat \${hit}\`
      return
    }
    const hit = COMPLETIONS.find((c) =&gt; c.startsWith(lower))
    if (hit) inputText.value = hit === 'cat' ? 'cat ' : hit
  }
}</code></pre>
<p>Tab 分支先 <code>trimStart()</code> 再转小写，所以前面多敲了空格或大写也能补全；<code>cat</code> 分支把补全目标换成真实文件名（保留小写），普通命令则在 <code>COMPLETIONS</code> 里找前缀，命中 <code>cat</code> 时补成 <code>cat </code> 带空格，省掉用户再敲一次空格。</p>

<h3>5. 滚动吸底与批量输出</h3>
<pre><code class="language-js">const scrollBottom = () =&gt; {
  nextTick(() =&gt; {
    const el = bodyRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

const userScrolling = ref(false)
const scrollStick = () =&gt; {
  const el = bodyRef.value
  if (!el) return
  const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight &lt; 48
  userScrolling.value = !nearBottom
}

async function respond(list, stagger = 28) {
  const my = session
  for (const line of list) {
    if (session !== my) return
    lines.value.push(line)
    if (!userScrolling.value) scrollBottom()
    await sleep(stagger)
  }
}</code></pre>
<p><code>respond</code> 同样带会话检查：一关终端，未输出的行就停在半路，不会漏到下一次会话。<code>wheel</code> 与 <code>touchmove</code> 都带 <code>.passive</code> 修饰符，不阻塞滚动线程。</p>

<h3>6. 字符雨：字形贴图缓存</h3>
<p><code>createTermRain(canvas)</code> 先读取画布计算后的 <code>color</code> 得到主题色 RGB 字符串 <code>channel</code>（解析失败回退 <code>'120, 200, 255'</code>），头部颜色是常量 <code>HEAD = '230, 246, 255'</code>。下面的 <code>getSprite</code> 是性能核心：</p>
<pre><code class="language-js">const headSprites = new Map()
const trailSprites = new Map()
const spriteScale = Math.min(window.devicePixelRatio || 1, 2)

const getSprite = (cache, glyph, size, isHead) =&gt; {
  const key = \`\${size}:\${glyph}\`
  let sp = cache.get(key)
  if (sp) return sp
  const pad = Math.ceil(size * 0.55)
  const cw = Math.ceil(size * 0.8) + pad * 2
  const ch = Math.ceil(size * 1.1) + pad * 2
  const oc = document.createElement('canvas')
  oc.width = Math.ceil(cw * spriteScale)
  oc.height = Math.ceil(ch * spriteScale)
  const octx = oc.getContext('2d')
  octx.scale(spriteScale, spriteScale)
  octx.font = \`600 \${size}px \${FONT_STACK}\`
  octx.textAlign = 'center'
  octx.textBaseline = 'middle'
  if (isHead) {
    octx.shadowBlur = size * 0.5
    octx.shadowColor = \`rgba(\${channel}, 0.9)\`
    octx.fillStyle = \`rgb(\${HEAD})\`
  } else {
    octx.fillStyle = \`rgb(\${channel})\`
  }
  octx.fillText(glyph, cw / 2, ch / 2)
  sp = { canvas: oc, w: cw, h: ch }
  cache.set(key, sp)
  return sp
}</code></pre>
<p>返回的 <code>sp.w</code> / <code>sp.h</code> 是 CSS 像素尺寸（含留白），绘制时用 <code>drawImage(sp.canvas, x - sp.w / 2, y - sp.h / 2, sp.w, sp.h)</code> 把 2× 位图缩回逻辑尺寸，既清晰又不必在每帧重设字号与阴影。</p>

<h3>7. 字符雨：列初始化与逐帧绘制</h3>
<pre><code class="language-js">const setup = () =&gt; {
  const w = screen.clientWidth
  const h = screen.clientHeight
  if (!w || !h || (w === W &amp;&amp; h === H)) return
  W = w
  H = h
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(W * dpr)
  canvas.height = Math.round(H * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  cols = []
  let x = 0
  while (x &lt; W) {
    const size = randSize()
    const cellW = size * 0.95
    cols.push({
      x: x + cellW / 2,
      size,
      lineH: size * 1.16,
      y: -Math.random() * H,
      step: 0,
      speed: 10 + Math.random() * 12,
      glyph: randChar(),
      alpha: randAlpha(size),
      trail: []
    })
    x += cellW
  }
  ctx.clearRect(0, 0, W, H)
}</code></pre>
<p><code>setup()</code> 由 ResizeObserver（不支持时退回 <code>window.resize</code>）触发，尺寸没变直接返回，避免无谓重建。下面是每帧的 <code>frame(now)</code>，<code>dt</code> 被夹在 0.05s 以内防止切后台回来时一帧跳太远：</p>
<pre><code class="language-js">const frame = (now) =&gt; {
  if (!running) return
  const dt = Math.min((now - last) / 1000 || 0, 0.05)
  last = now

  // 每帧整屏清空后重绘，避免低透明度擦除留下的残影
  ctx.clearRect(0, 0, W, H)

  for (const c of cols) {
    c.step += c.speed * dt
    while (c.step &gt;= 1) {
      c.step -= 1
      c.trail.push({ y: c.y, glyph: c.glyph, age: 0 })
      if (c.trail.length &gt; MAX_TRAIL) c.trail.shift()

      c.y += c.lineH
      if (c.y &gt; H + c.lineH * (4 + Math.random() * 16)) {
        c.y = -c.lineH * (2 + Math.random() * 10)
        c.speed = 10 + Math.random() * 12
        c.alpha = randAlpha(c.size)
        c.trail.length = 0
      }
      c.glyph = randChar()
    }

    let alive = 0
    for (const t of c.trail) {
      t.age += dt
      const a = c.alpha * Math.exp(-TRAIL_DECAY * t.age)
      if (a &lt; 0.012) continue
      c.trail[alive++] = t
      const sp = getSprite(trailSprites, t.glyph, c.size, false)
      ctx.globalAlpha = a
      ctx.drawImage(sp.canvas, c.x - sp.w / 2, t.y - sp.h / 2, sp.w, sp.h)
    }
    c.trail.length = alive

    if (c.y &gt; -c.lineH) {
      const sp = getSprite(headSprites, c.glyph, c.size, true)
      ctx.globalAlpha = Math.min(1, c.alpha + 0.35)
      ctx.drawImage(sp.canvas, c.x - sp.w / 2, c.y - sp.h / 2, sp.w, sp.h)
    }
  }
  ctx.globalAlpha = 1

  raf = requestAnimationFrame(frame)
}</code></pre>
<p>尾迹的回收用的是原地压缩：<code>alive</code> 既是写指针也是新长度，淡到阈值以下的项被 <code>continue</code> 跳过，循环结束后 <code>c.trail.length = alive</code> 一次性截断，不产生新数组。头字符只在 <code>y &gt; -lineH</code> 时绘制，刚重置到屏幕上方时不画。</p>

<h3>8. 生命周期：watch 启停、视口观察与卸载清理</h3>
<pre><code class="language-js">const startRain = () =&gt; {
  stopRain()
  nextTick(() =&gt; {
    if (!terminalVisible.value || !rainRef.value || prefersReducedMotion()) return
    rain = createTermRain(rainRef.value)
  })
}

watch(terminalVisible, (visible) =&gt; {
  if (visible) startRain()
  else stopRain()
})

onMounted(() =&gt; {
  observer = new IntersectionObserver((entries, obs) =&gt; {
    entries.forEach((entry) =&gt; {
      if (entry.isIntersecting) {
        isVisible.value = true
        obs.disconnect()
      }
    })
  }, { threshold: 0.15 })
  if (stageRef.value) observer.observe(stageRef.value)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() =&gt; {
  if (observer &amp;&amp; typeof observer.disconnect === 'function') observer.disconnect()
  observer = null
  window.removeEventListener('keydown', onKeydown)
  stopRain()
  clearTimers()
})</code></pre>
<p>字符雨不在 <code>onMounted</code> 启动，而是由 <code>watch(terminalVisible)</code> 驱动：<code>terminalVisible</code> 变真后要等 <code>nextTick</code>，因为 canvas 在 <code>v-if</code> + Transition 内，必须等 DOM 挂上 <code>rainRef</code> 才有值；如果这期间又关掉了或者用户偏好减弱动态，就直接不创建。<code>onBeforeUnmount</code> 则按「观察者 → 全局监听 → 字符雨 → 定时器」的顺序全部收尾，保证组件卸载后没有 rAF、定时器或事件监听残留。</p>`;export{e as default};
