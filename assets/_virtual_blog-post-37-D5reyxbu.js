const n=`<p>About 的标题从中间切开，切口里散出来的星砂要在下一屏写出 MY SKILL。调这段时，我盯着最后两个 L 想了很久。第一个 L 已经把字形采过一遍了，第二个还要再问一次浏览器吗？可如果把第一个字母的粒子整组搬过去，仔细看又会发现两场一模一样的雨。</p>

<h2>实现效果</h2>

<h3>给字形拍照，让每粒砂自己走</h3>

<p>现在，两个 L 共用轮廓、像素蒙版和书写路径。它们各有自己的落点时刻、散布和离场顺序。把滚动条往回拖，砂粒依旧沿原来的路径散开。日间天空的云和夜间银河也各自保留可以重复用的绘制材料。</p>

<p>给背景的 Canvas 接口接上记录器，固定随机序列，逐项比对优化前后的调用。共核对 2,484 帧、1,723,848 次操作。银河底图另做了 8 种尺寸的对照，其中有 390 × 844 的竖屏、801 × 617 的奇数尺寸，最小的一张只有 29 × 43。</p>

<table>
  <thead><tr><th>背景测试</th><th>改动前</th><th>改动后</th></tr></thead>
  <tbody>
    <tr><td>浅色绘制逻辑，4,000 轮</td><td>72.156 ms</td><td>32.975 ms</td></tr>
    <tr><td>深色绘制逻辑，1,000 轮</td><td>92.794 ms</td><td>48.386 ms</td></tr>
    <tr><td>银河烘焙，1920 × 1080</td><td>130.466 ms</td><td>117.448 ms</td></tr>
  </tbody>
</table>

<p>前两行用模拟绘图接口计时，单位是整批 JavaScript 的耗时。最后一行记录了一次底图生成。这三行都没有覆盖浏览器把画面送上屏幕的全过程。</p>

<h2>技术 / 设计 / 架构要点</h2>

<ul>
  <li><strong>按寿命存。</strong> 颜色前缀能跨帧使用，星点在画布上的分布依赖视口，单个字母的轮廓跟着这次标题实例走。</li>
  <li><strong>按访问顺序排。</strong> 找最近的笔尖时每次都要读 x 和 y，把它们放在一起。流沙有多种属性，分别存放，按相同下标访问。</li>
  <li><strong>保留精度和顺序。</strong> 小范围的类别用字节，参与连续运动的参数保留双精度。随机函数每一次调用的位置也算动画的一部分。</li>
</ul>

<h2>原理拆解</h2>

<h3>时间局部性，先找变化最慢的那一截</h3>

<p>星星在闪，一颗星的 RGB 可能持续几百帧都相同，透明度却一直在动。如果把完整的 rgba 字符串当缓存键，下一帧只差小数点后几位，就得再存一条。我只把十六进制到 RGB 的转换结果和字符串前半段存起来。闪烁仍按原来的浮点值算，缓存的规模跟用过的底色有关。</p>

<p>银河更适合缓存整张底图。尺寸变化时重新建立几何数据，耗时的生成过程拆开执行。这样，视口没变、时间往前走了一帧，星星可以继续闪，银河的噪声纹理可以接着用。</p>

<h3>空间局部性，看看内层循环到底在读什么</h3>

<p>在字形内部选出一粒砂以后，要找出它离笔尖轨迹的哪一点最近，才能知道该第几个出现。每个候选点都要用到两个坐标。101 对双精度坐标合计 1,616 字节，顺序读完就能得出答案。整个过程不用再通过 SVG 接口查询某个点的坐标。</p>

<p>这个搜索仍然逐点比较。距离只用来排大小，直接比较平方就够了。遇到距离相同的两个点，原来的严格小于号让先遇到的那个胜出。若换成小于等于，笔画折返处就可能换一个时刻亮起。</p>

<h2>代码讲解</h2>

<h3>1. 在 ArtBackground.vue 留下颜色前缀</h3>

<pre><code class="language-ts">const rgbaPrefixes = new Map&lt;string, string&gt;()
function rgbaPrefix(hex: string): string {
  let prefix = rgbaPrefixes.get(hex)
  if (prefix === undefined) {
    const [r, g, b] = hexRgb(hex)
    prefix = \`rgba(\${r}, \${g}, \${b}, \`
    rgbaPrefixes.set(hex, prefix)
  }
  return prefix
}

function rgba(hex: string, a: number): string {
  return rgbaPrefix(hex) + a + ')'
}</code></pre>

<p>这张表适合站内有限的调色板。要是换成允许用户连续拖动色盘的编辑器，我会先给它定一个容量上限。</p>

<h3>2. 在 skillStardust.ts 为每种字形采一次笔迹</h3>

<pre><code class="language-ts">const pen = new Float64Array(202)
for (let i = 0; i &lt;= 100; i++) {
  const p = path.getPointAtLength(length*i/100)
  pen[2*i] = p.x
  pen[2*i+1] = p.y
}
const glyph = { outline, pixels, pen }
masks.set(letter, glyph)
return glyph</code></pre>

<p>取样包含首尾两个端点。缓存命中后直接进入该字母自己的粒子生成过程，两个 L 的时间窗口分别传入。</p>

<pre><code class="language-ts">let nearest = Infinity, step = 0
for (let k = 0; k &lt; pen.length; k += 2) {
  const d = (pen[k]!-px)**2 + (pen[k+1]!-py)**2
  if (d &lt; nearest) {
    nearest = d
    step = k/200
  }
}</code></pre>

<h3>3. 在 sandStream.ts 按属性组织随机参数</h3>

<pre><code class="language-ts">const band = new Uint8Array(capacity), tone = new Uint8Array(capacity)
const offset = new Float64Array(capacity), phase = new Float64Array(capacity)
const speed = new Float64Array(capacity), birth = new Float64Array(capacity)
const weight = new Float64Array(capacity), width = new Float64Array(capacity)
const tint = new Float64Array(capacity)</code></pre>

<p>流沙池的容量为 12,000。色带、色调只需要有限几个取值，偏移、相位、速度这些参与轨迹的量仍用 Float64。绘制时用 128 个桶头和一张下标表把同组的粒子串起来，空桶用 −1 标记。如果将来把容量加到 32,768 以上，记得一起检查有符号 16 位下标的范围。</p>

<p>这里能直接验证的是访问顺序、绘图指令和计时。想知道 L1 命中率到底变了多少，还需要硬件计数器。下一篇把镜头从一粒砂拉远，看看它飞过之后，画布上究竟有多少地方要擦。</p>`;export{n as default};
