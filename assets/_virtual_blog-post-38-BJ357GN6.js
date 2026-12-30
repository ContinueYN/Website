const n=`<p>Contact 的杯子倾斜时，有一条流沙从屏幕底端跟上来，托着杯壁向下走。把背景和杯子都关掉，只看最上层的透明画布，砂粒只占一条弯弯的带子。原来的绘制循环里，每次落笔前却要把整张屏幕擦干净。</p>

<h2>实现效果</h2>

<h3>先把面积、字节和时间分开记</h3>

<table>
  <thead><tr><th>测试对象</th><th>比较的量</th><th>实测结果</th></tr></thead>
  <tbody>
    <tr><td>旋涡流沙</td><td>请求清除的面积</td><td>减少 56.36%</td></tr>
    <tr><td>托杯流沙</td><td>请求清除的面积</td><td>减少 76.84%</td></tr>
    <tr><td>四个输入框</td><td>只读表的缓冲区</td><td>37,728 → 9,432 字节</td></tr>
    <tr><td>冲击波</td><td>位移场计算中位耗时</td><td>2.50 → 0.93 ms</td></tr>
  </tbody>
</table>

<p>面积来自 1920 × 1080、设备像素比 1.5 下的 100 个路径采样。浏览器可能把清空整张画布处理得很快，所以面积减少多少，不能直接换算成 GPU 节省多少时间。另做的流沙对照里，273 帧 RGBA 数据一致。</p>

<h2>技术 / 设计 / 架构要点</h2>

<ul>
  <li>先擦上一帧画过的地方，再记录这一帧的范围。出现离开路径的砂粒，退回完整清屏。</li>
  <li>水面几何相同的输入框共享插值系数。高度、速度、绘制上下文各归各的实例。</li>
  <li>把冲击波的距离与方向留在数组里，波峰的位置和强度继续每帧更新。</li>
</ul>

<h2>原理拆解</h2>

<h3>最容易画出残影的地方是杯子刚刚离开的那一侧</h3>

<p>假设杯子向右移了 60 像素。先按新杯壁的位置计算清除范围，会漏掉旧杯壁左侧的一长条。正确的顺序是先用上次留下的边界清理，接着更新路径、画当前帧，最后才保存新的边界。</p>

<p>一条流线沿中心路径分成 180 段。把 181 个点全包起来，还要给横向散布、亮星和抗锯齿留空间。路径没动时，砂粒仍可以沿它流动。另一个容易漏掉的条件是画布尺寸乘设备像素比以后带小数，边缘一旦对不齐，同样走完整清屏。</p>

<h3>四杯水可以共用一把尺子</h3>

<p>输入框用 18 列模拟水面，画轮廓时会取 192 个样点。每个点由相邻四列加权得到。列数确定后，某个样点应该读哪四列、各占多少权重，都跟此时的水位无关。前后两层波浪可以查同一套表。</p>

<p>一张表包含 192 × 4 份索引和权重，每份 4 + 8 字节，共 9,216 字节。再加 18 列的扰动系数与贴壁偏移，总计 9,432 字节。四个输入框的列数和贴壁参数相同，共享后少了 28,296 字节。大卡片和标题的采样列数不同，继续各算各的。</p>

<h3>水面和冲击波有同一个问题，哪些量跟时间无关</h3>

<p>冲击波扩散时，屏幕上的一个采样点到震源的距离通常没变。96 × 96 的网格，每格存距离和两个方向分量，需要 216 KiB 双精度数据。震源移动或者宽高变化就重算，效果结束后释放。这笔空间开销值得单独写进账里。</p>

<h2>代码讲解</h2>

<h3>1. sandStream.ts 给路径留出外沿</h3>

<pre><code class="language-ts">function includePath(spine: ReturnType&lt;typeof createSpine&gt;, w: number) {
  // 横移最多为流宽的 1.3 × 1.12 × (1.65 + 0.7 × 0.65) 倍，另留星芒和抗锯齿边缘。
  const margin = 3.2 * w + 24
  for (let i = 0; i &lt;= samples; i++) {
    const p = spine[i]!
    x0 = min(x0, p.x - margin)
    y0 = min(y0, p.y - margin)
    x1 = max(x1, p.x + margin)
    y1 = max(y1, p.y + margin)
  }
}</code></pre>

<p>把各股流沙的外沿合起来，清除前再把两侧边界向外取整。已经脱离流线、按惯性飞行的粒子可以跑到这片区域之外，所以它们还在场时不用这个近似。</p>

<h3>2. liquid.ts 共享几何表的条件</h3>

<pre><code class="language-ts">if (sibling &amp;&amp; sibling.n === n &amp;&amp; sibling.o.wallClimb === this.o.wallClimb) {
  this.samples = sibling.samples
  this.turb = sibling.turb
  this.wallOffset = sibling.wallOffset
} else {
  this.samples = profileSamples(n)
  this.turb = new Float32Array(n)
  this.wallOffset = new Float64Array(n)
  for (let i = 0; i &lt; n; i++) {
    const t = i / (n - 1)
    this.wallOffset[i] = this.o.wallClimb * Math.exp(-Math.min(i, n - 1 - i) / 1.4)
    this.turb[i] =
      Math.sin(t * Math.PI * 2.3 + 0.6) * 0.6 + Math.sin(t * Math.PI * 5.1 + 2.1) * 0.4
  }
}</code></pre>

<p>我让四个输入框分别经历水位变化、冲击和尺寸变化，在 2D 和模拟 GL 两条路径各跑 360 帧。除了看轮廓，还逐项比对速度。某一帧的水面相同，下一帧也可能因为速度不同而分叉。</p>

<h3>3. shockwave.ts 只更新位移场里会变的两个通道</h3>

<pre><code class="language-ts">const px = this.image.data
for (let i = 0, k = 0; i &lt; radial.length; i += 3, k += 4) {
  const d = radial[i]!
  let m = 0
  for (let j = 0; j &lt; end; j += 3) {
    const gap = d - waves[j]!
    m += waves[j + 1]! * Math.exp(-(gap * gap) / waves[j + 2]!)
  }
  px[k] = 128 + 127 * Math.max(-1, Math.min(1, radial[i + 1]! * m))
  px[k + 1] = 128 + 127 * Math.max(-1, Math.min(1, radial[i + 2]! * m))
}</code></pre>

<p>每三个数描述一个采样点。内层循环把各道波对这个点的影响相加，结果写进红、绿通道。蓝色和不透明度在创建 ImageData 时写一次就够了。360 帧位移图逐字节相同，ImageData 创建次数从 360 次缩到 1 次。开头的 0.93 ms 只覆盖这段计算，导出图片和浏览器执行 SVG 滤镜还需要另外计时。</p>`;export{n as default};
