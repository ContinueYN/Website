const t=`<p>这轮最让我意外的一条曲线，出现在停止滚动以后。从 Contact 进入一篇博客，再回到文章列表，页面上明明只有标题卡片，浏览器统计的节点却多了将近两千个。重复五次，节点数超过一万。最先检查的几个滚动监听器，卸载时都有清理。</p>

<h2>实现效果</h2>

<h3>固定路线，每次回到相同的位置再读数</h3>

<p>在禁用 WebGL 的 Chromium 测试页里，固定走 <code>#/contact</code> → <code>#/blog/14</code> → <code>#/blog</code>。先排除自动化脚本保存元素引用的干扰，再在每轮返回目录、触发垃圾回收后记录数据。</p>

<table>
  <thead><tr><th>计数项</th><th>第 1 轮</th><th>第 5 轮</th></tr></thead>
  <tbody>
    <tr><td>改动前，DOM 节点</td><td>3,277</td><td>10,830</td></tr>
    <tr><td>改动前，JS 监听器</td><td>204</td><td>620</td></tr>
    <tr><td>改动后，DOM 节点</td><td>1,389</td><td>1,390</td></tr>
    <tr><td>改动后，JS 监听器</td><td>100</td><td>100</td></tr>
  </tbody>
</table>

<p>修复后五轮的 JS 堆从 5.30 MiB 到 6.15 MiB。节点和监听器没有再按原来的斜率增长。这仍然只是五轮的观察窗口，不能据此保证任何运行时长下内存都恒定。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>先把日志当成一个可能持有引用的地方</h3>

<p>禁用 WebGL 是为了单独观察主线程。这恰好触发了 3D 查看器的初始化异常。全局处理函数打印错误时，把 Vue 组件实例也整份传给了控制台。沿堆快照里的保留路径往下看，组件代理连到父组件，父组件又能找到整片子树。</p>

<p>为了验证这个猜想，我保留原有的报错和页面切换，只让测试环境丢弃控制台记录。节点回到 1,390 左右，监听器回到 100。正式改动放在两处。查看器处理初始化失败，走已有的回退路径。全局日志保留错误、上下文和组件名，去掉对组件对象的直接引用。</p>

<h2>原理拆解</h2>

<h3>第二个问题，打开文章列表时能少读多少正文</h3>

<p>博客维护在一个 JSON 文件里，标题、摘要和完整 HTML 放在一起。以前进入目录时，浏览器也要载入所有代码块和长文。目录只用到了标题、摘要、分类、时间和标签。写文章时仍然可以只改同一个文件，交给构建过程拆分。</p>

<table>
  <thead><tr><th>同一批 36 篇文章</th><th>拆分前</th><th>拆分后</th></tr></thead>
  <tbody>
    <tr><td>目录所在的 JS 模块</td><td>1,345,246 B</td><td>15,474 B</td></tr>
    <tr><td>该模块 gzip 后</td><td>503,058 B</td><td>6,630 B</td></tr>
  </tbody>
</table>

<p>这组数据取自加入本系列以前的同一批内容，只统计目录所在模块。打开具体文章仍要请求它的正文。离线预览为了断网也能翻页，会把模块一起打包，文件大小不能套用这组数字。</p>

<h3>最后看帧时间，慢的那几帧有没有变好</h3>

<p>下表是最后一轮与上一轮的对照。固定 1366 × 840 视口，关闭 WebGL，让脚本沿同样的进度区间滚动，每段记录 120 个帧间隔。每格依次是 P95 和 P99，单位毫秒。按耗时排序，P99 已经非常接近这次采样里最慢的几个间隔。</p>

<table>
  <thead><tr><th>区间</th><th>上一轮 P95 / P99</th><th>本轮 P95 / P99</th></tr></thead>
  <tbody>
    <tr><td>Hero 碎裂</td><td>50.0 / 66.6</td><td>50.1 / 83.3</td></tr>
    <tr><td>About 转场</td><td>50.0 / 50.1</td><td>50.0 / 50.0</td></tr>
    <tr><td>项目横移</td><td>33.4 / 33.4</td><td>33.4 / 33.4</td></tr>
    <tr><td>Contact 倒水</td><td>16.8 / 33.4</td><td>16.8 / 33.4</td></tr>
  </tbody>
</table>

<p>第一次测完，Hero 的 P99 多了约 16.7 ms。调换测试顺序再跑两组，两版在第一组都是 50.0 / 66.6，第二组都是 50.0 / 50.1。单凭首轮无法确定退化可重复发生，复测也没有显示稳定提升。玻璃少测几百次、波形少算几千个系数，都可以和这张表同时成立。</p>

<h2>代码讲解</h2>

<h3>1. main.ts 把能定位问题的值留在日志里</h3>

<pre><code class="language-ts">app.config.errorHandler = (err, instance, info) =&gt; {
  console.error('Global error:', err)
  console.error('Error info:', info)
  // 控制台持有组件代理会连带保留整棵已卸载的页面，只记录组件名。
  if (instance) console.error('Component:', instance.$options.name ?? 'anonymous')
}</code></pre>

<p>组件名是一段字符串，足以提供查找线索。以后遇到切页后节点不断增加，我会先检查测试工具、控制台和应用分别还保留着什么，再逐个验证。</p>

<h3>2. vite.config.ts 把正文变成可单独加载的模块</h3>

<pre><code class="language-ts">const entries = readPosts()
if (id === '\\0' + catalog) {
  const rows = Array.from(entries.values(), ({ content, ...meta }) =&gt;
    \`{ ...\${JSON.stringify(meta)}, load: () =&gt; import("\${prefix}\${meta.id}") }\`)
  return \`export default [\${rows.join(',\\n')}]\`
}
const post = entries.get(Number(id.slice(prefix.length + 1)))
if (!post) throw new Error(\`无法找到正文 \${id}\`)
return \`export default \${JSON.stringify(post.content)}\`</code></pre>

<p>生成目录时从记录里解构出 content，剩余字段原样保留。各个导入路径在构建时已经明确，打包器可以给每一篇单独生成文件。上一篇和下一篇按原数组位置查找，文章编号中间有空缺也能正常翻页。</p>

<h3>3. router/index.ts 在确认路由前等到对应正文</h3>

<pre><code class="language-ts">router.beforeResolve(async (to) =&gt; {
  if (to.name !== 'BlogPost') return
  const { loadArticle } = await import('../composables/useBlogPosts')
  to.meta.article = await loadArticle(Number(to.params.id))
})</code></pre>

<p>正文跟着这次导航走。这样直接打开文章链接时，挂载后就有内容可以生成小标题目录。回到列表后，分类选择也能保留。</p>

<h3>给下一次改动留一份对照</h3>

<p>再做这样的优化，我会同时保留三份记录。固定输入下的画面和状态，用来决定这次改动能不能留。分模块的调用次数、缓冲区字节和计算时间，用来解释省在哪里。最后才是实际浏览器的帧间隔和内存曲线。若要回答独立显卡上到底流畅了多少，还缺同一台硬件上的 GPU 计时、显存峰值与长时间滚动记录。</p>`;export{t as default};
