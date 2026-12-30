const n=`<p>把浏览器窗口右边缘拖出去一个像素，黑洞的主画面可能已经变宽了，可缩到十六分之一的那层泛光，宽高很可能纹丝未动。角色点头时也有个类似的现象。头上挂着的东西一起动了，它们相对头部的位置却可以完全不变。</p>

<h2>实现效果</h2>

<h3>先问清楚省掉的是哪一种操作</h3>

<table>
  <thead><tr><th>测试片段</th><th>改动前</th><th>改动后</th></tr></thead>
  <tbody>
    <tr><td>模拟 100 次改尺寸，分配渲染目标</td><td>600 次</td><td>196 次</td></tr>
    <tr><td>浏览器里 12 次改尺寸，创建纹理</td><td>72 次</td><td>32 次</td></tr>
    <tr><td>连续 5 次同尺寸通知，额外绘制</td><td>135 次</td><td>0 次</td></tr>
    <tr><td>骨骼回放 3,600 帧，更新局部矩阵</td><td>97,200 次</td><td>61,716 次</td></tr>
  </tbody>
</table>

<p>一组常规帧里，WebGL 接口调用由 76 次减到 65 次，实际绘制依然是 11 次。光线采样、泛光层次和角色动作都沿用原来的配置。最初把所有数字混在一起看，很容易误以为每帧少画了好几遍。</p>

<h2>技术 / 设计 / 架构要点</h2>

<ul>
  <li>让使用黑洞的组件直接读取渲染器已经创建的 WebGL 上下文，省掉为判断设备而额外创建的那一个。</li>
  <li>每一层泛光独立核对宽、高和纹理格式，能用的留下，不再使用的帧缓冲和纹理成对释放。</li>
  <li>姿态按骨骼下标排列，比较当前与上一次写入的三个局部角度。由父节点带来的运动继续交给层级变换。</li>
</ul>

<h2>原理拆解</h2>

<h3>窗口变宽，沿着泛光金字塔算一遍</h3>

<p>用一个简化例子，渲染比例取 1，画面宽度从 1,024 变为 1,025。第一层宽度是整数右移一位，两次都是 512，再往下都是 256、128、64。如果高度和格式也没变，这几层只需接收新一帧的绘制结果。等宽度到了 1,026，第一层需要 513，第二层仍然可以留着。</p>

<p>缓存的是可写入的纹理和帧缓冲，里面的光每帧都重新算。渲染格式同样是匹配条件。即使尺寸完全相同，半浮点和普通八位纹理也不能直接混用。</p>

<h3>头动了，头上的节点为什么可以跳过一次计算</h3>

<p>世界矩阵由父节点的世界矩阵和自身的局部矩阵相乘得到。想象把一枚发夹固定在头发上。低头时，发夹对着房间的朝向变了，相对头部却没动。只要父级变化还能传下来，发夹自己的局部矩阵就能继续用。</p>

<p>模型空间里的动作 R 需要换算到各根骨骼的局部坐标系，计算关系是 <code>L = B⁻¹ · R · B</code>。先在临时四元数里算完，再把最终姿态交给节点。这样也避开了写入中间结果时触发的欧拉角同步。</p>

<h2>代码讲解</h2>

<h3>1. blackHole.js 从真实渲染器判断运行环境</h3>

<pre><code class="language-js">bh.addEventListener('ready', (event) =&gt; {
  software = isSoftwareRenderer(event.detail.renderer.gl)
}, { once: true })
bh.addEventListener('error', onElementError)
container.appendChild(bh)
if (!bh) return null // synchronous WebGL initialization failure</code></pre>

<p>在插入元素之前注册事件。组件接入文档时就可能初始化完成或失败，所以要先准备好这两个分支。</p>

<h3>2. eventHorizon.js 再次测量时复用同层的渲染目标</h3>

<pre><code class="language-js">const mips = this.targets?.mips || [];
let mw = sw, mh = sh, count = 0;
while (count &lt; levels &amp;&amp; mw &gt; 8 &amp;&amp; mh &gt; 8) {
  mw &gt;&gt;= 1; mh &gt;&gt;= 1;
  mips[count] = this._target(mw, mh, mips[count]);
  count++;
}
while (mips.length &gt; count) this._release(mips.pop());
const scene = this._target(sw, sh, this.targets?.scene);</code></pre>

<pre><code class="language-js">_target(w, h, previous) {
  const gl = this.gl, format = this.half ? gl.RGBA16F : gl.RGBA8;
  if (previous) {
    if (previous.w === w &amp;&amp; previous.h === h &amp;&amp; previous.format === format) return previous;
    this._release(previous);
  }
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  return { tex, fb, format, w, h, size: [w, h], texel: [1 / w, 1 / h] };
}</code></pre>

<p>如果新的层数更少，多出的目标要及时释放。渲染器销毁时还要清理当前留下的那一组。这里的复用范围只在同一个 WebGL 上下文内。</p>

<h3>3. VRoidViewer.vue 检查局部角度，别漏掉回到零的那一帧</h3>

<pre><code class="language-js">function applyPose(acc) {
  const pose = acc.b
  for (let i = 0, k = 0; i &lt; NB; i++, k += 3) {
    const r = poseBones[i]
    if (!r) continue
    const rx = pose[k], ry = pose[k + 1], rz = pose[k + 2]
    if (lastPose[k] === rx &amp;&amp; lastPose[k + 1] === ry &amp;&amp; lastPose[k + 2] === rz) continue
    lastPose[k] = rx
    lastPose[k + 1] = ry
    lastPose[k + 2] = rz
    if (rx === 0 &amp;&amp; ry === 0 &amp;&amp; rz === 0) {
      r.node.quaternion.copy(r.rest)
      r.node.updateMatrix()
      continue
    }
    // 模型空间旋转 R 换算成骨骼局部增量：L = B⁻¹ · R · B
    _qx.setFromAxisAngle(AX, rx)
    _qy.setFromAxisAngle(AY, ry)
    _qz.setFromAxisAngle(AZ, rz)
    _qR.copy(_qx).multiply(_qy).multiply(_qz)
    _qL.copy(r.conjB).multiply(_qR).multiply(r.B)
    // 在临时四元数上完成连乘，避免让中间姿态触发一次 Euler 同步。
    r.node.quaternion.copy(_qR.copy(r.rest).multiply(_qL))
    r.node.updateMatrix()
  }
}</code></pre>

<p>这里使用严格相等。只要任意一个角度还在变化，就继续更新。尤其从非零回到全零时，要明确写回初始姿态，否则点完头可能会留下一点偏转。尾巴的弹簧仍照原有步长推进。</p>

<p>用实际模型的 27 个骨骼节点，在普通和减少动态效果两种模式各回放 3,600 帧，逐项对照四元数和世界矩阵。黑洞另用 Chromium 的 ANGLE / SwiftShader 核对，覆盖明暗主题、塌缩与回退、两种纹理格式和五档配置。66 帧共 1,450,294 个像素，另加 23 帧生命周期测试，读回数据都与基线一致。</p>

<p>这些结果说明在这套软件渲染环境里，省去的调用没有改变采样画面。独立显卡上每帧的 GPU 时间和显存峰值，还得放到对应设备上量。</p>`;export{n as default};
