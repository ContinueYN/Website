const n=`<p>刚开始做性能排查，最想动的是 Hero。卡片碎开的一瞬间，页面上会多出五份内容。把卡片拍成一张图再切成五块，看起来能省掉一大笔工作。可把进度停在裂开的中途，名字还在书写，声纹也在跳，后面的天光仍然穿过玻璃。拍照的那一刻，时间就停了。</p>

<h2>实现效果</h2>

<h3>把视线放在一帧里发生了几次重复操作</h3>

<table>
  <thead><tr><th>场景</th><th>改动前</th><th>改动后</th></tr></thead>
  <tbody>
    <tr><td>首飞读取 SVG 路径长度</td><td>20 次</td><td>10 次</td></tr>
    <tr><td>声纹测试的 6 个采样帧，画布复制</td><td>30 次</td><td>18 次</td></tr>
    <tr><td>项目区纯横移 32 帧，额外玻璃测量事件</td><td>512 次</td><td>0 次</td></tr>
  </tbody>
</table>

<p>五块碎片都保留。Hero 复测的 299 帧 DOM 状态和 14 张截图与对照一致。项目区等到 16 个实时玻璃画布就绪，再对横移、打开抽屉、关闭抽屉、卡片汇合等 14 个定格位置做图像与 DOM 对照，也都通过。</p>

<h2>技术 / 设计 / 架构要点</h2>

<ul>
  <li><strong>Hero</strong> 先读原件上还在变化的计算样式，再写到碎片里。入场结束、保持末帧的那部分才停止读取。</li>
  <li><strong>Projects</strong> 把折射采样需要的位置更新和整组玻璃的尺寸测量分开。横移中段只走前者。</li>
  <li><strong>DesktopStory</strong> 给两个容易滚过头的动作单独留出播放时间。只有这一项主动调整了交互节奏。</li>
</ul>

<h2>原理拆解</h2>

<h3>一份样式改动会传给多少个后代</h3>

<p>项目区横移时，轨道上有个一直变化的 CSS 变量 <code>--position</code>。如果子树里的节点都继承它，轨道换一个数值，浏览器就可能需要重新检查许多后代。把变量注册成不继承，再明确保留卡片需要的皮肤参数，可以缩小影响范围。早期一组 190 次采样的记录里，横移期间样式重算涉及的元素累计从 125,210 个降到 3,420 个。同一个元素跨帧出现会重复计数。</p>

<h3>测量数归零时，折射为什么还能跟上背景</h3>

<p>实时玻璃的绘制循环已经在读取当前位置，轨道横移的同时又有一个跟踪器在通知所有玻璃重新测量。尺寸、底色都没变的那一段，后一次通知就是重复工作。测试从跟踪器已经停稳的横移中段开始，32 帧乘 16 块，正好是表里的 512 次。刚从端点进入横移时，先前启动的跟踪仍可能持续几帧。</p>

<p>我还试过只跟踪正在开关的抽屉。可抽屉会在转场中自动合上，父级的底色也会跟着变。这一段保留了整组测量。</p>

<h3>一次看似稳妥的省略，为什么又撤了</h3>

<p>首飞期间，覆盖层在前面挡着，一度以为下面的笔画可以暂时不更新。逐帧比较时，第 180 帧出现了差异。覆盖层退去时，底下的字必须能立刻接上。最后保留路径长度缓存，把笔画同步恢复了。单独截一张首屏完成图，很容易放过这个问题。</p>

<h2>代码讲解</h2>

<h3>1. Hero.vue 先把原件读完</h3>

<pre><code class="language-js">function syncShardContent() {
  if (!shardEls.length) return
  // 先读完两个入场动画，再把本帧变化的值写入所有碎片。
  for (const fade of srcFades) {
    if (fade.done) continue
    const cs = getComputedStyle(fade.el)
    fade.opacity = cs.opacity
    fade.transform = cs.transform
    // 只有首次进入视口才会启动，forwards 结束后保持末帧。重建时重新采样。
    if (fade.opacity === '1' &amp;&amp; fade.el.classList.contains('is-visible')) {
      fade.done = fade.el.getAnimations?.().every(a =&gt; a.effect?.getComputedTiming().progress === 1)
    }
  }
  for (let i = 0; i &lt; srcFades.length; i++) {
    const fade = srcFades[i]
    if (fade.opacity !== fade.prevOpacity) {
      for (const s of shardEls) s.fades[i].style.opacity = fade.opacity
      fade.prevOpacity = fade.opacity
    }
    if (fade.transform !== fade.prevTransform) {
      for (const s of shardEls) s.fades[i].style.transform = fade.transform
      fade.prevTransform = fade.transform
    }
  }
  if (swingDirty) {
    syncShardSwing()
    swingDirty = false
  }
  syncShardStrokes()
}</code></pre>

<p>透明度读到 1 只满足了第一个条件。还要确认元素确实已进入视口，相关动画都到了终点。碎片重建后重新采样，避免把上一次入场的末帧带回第一帧。</p>

<h3>2. Projects.vue 在横移端点交接</h3>

<pre><code class="language-js">function slide(value) {
  const track = horizontalTrackRef.value
  progress = value
  track.style.setProperty('--position', String(progress * (projects.value.length - 1)))
  // 横移不改尺寸或底色，live 已逐帧读取位置。只在两端衔接旋转或汇合时重测整组玻璃。
  if (value === 0 || value === 1) followGlass?.(track)
}</code></pre>

<p>两端要衔接旋转和汇合，这时尺寸和背景关系可能同时改变。判断放在理解这段运动的组件里，玻璃本身不用猜正在发生哪一种转场。</p>

<h3>3. DesktopStory.vue 让两段短动作有时间播完</h3>

<pre><code class="language-js">cues = animated ? [
  { start: aboutY * 0.67, end: aboutY, ms: 1250 },
  { start: projectsEnd + (contactY - projectsEnd) * 0.86, end: contactY, ms: 1100 },
] : []</code></pre>

<p>原先滚轮一次走多远，画面就走多远。扑克牌实际展开落在 Hero 到 About 的 67% 到 94%，注水落在项目汇合段的 86% 到 99.5%。力度稍大，相邻两帧就能分居动作两侧。现在从展开和注水各自的起点接管，到对应区块停稳，共给 1.25 秒和 1.10 秒，包含最后一点收尾。</p>

<pre><code class="language-js">const cue = dir &gt; 0
  ? cues.find(({ start, end }) =&gt; y &lt; end - 1 &amp;&amp; y + dy &gt;= start - 1)
  : cues.findLast(({ start, end }) =&gt; y &gt; start + 1 &amp;&amp; y + dy &lt;= end + 1)
if (!cue) return false</code></pre>

<p>向下找第一段，向上从末尾找。遇到一口气跨越两个区间的输入，优先播放最近的一段。播放中继续滚动不会让动画加速，结束后再往回滚可以倒放。每一帧仍把位置交给原来的渲染函数，牌面、标题和水位继续共用同一条时间线。</p>

<p>验收时我用了两种相反的手势，轻滚一次，再连滚七次。两次都要看到中途的牌面角度，水满后也都不能直接开始倒水。另外单测了键盘、触屏惯性、窗口大小变化和 Escape 中断。系统开启减少动态效果时，不接管这两段滚动。</p>`;export{n as default};
