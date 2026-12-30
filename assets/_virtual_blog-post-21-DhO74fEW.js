const e=`<p>把一首诗做成可以转动的三维物件，难点不在“画一个卷轴”，而在于让数据、装帧、材质、粒子和相机在同一条流水线上彼此对齐。<strong>诗之古河 · 数字雅集</strong>（仓库 <code>ContinueYN/Poem</code>）是我用原生 HTML / CSS / JavaScript 加 Three.js r128 做的一次实验：没有构建工具，没有框架，三个页面、四个脚本，把敦煌配色、书法贴图和四首原创诗做成了可生成、可下载、可回看的“数字诗笺”。下面按“看到什么—怎么组织—为什么成立—代码怎么写”的顺序拆开讲。</p>

<h2>实现效果</h2>

<h3>三个页面，一条“创作—陈列”动线</h3>
<p>站点是纯静态的多页结构，页面之间用普通的 <code>&lt;a href&gt;</code> 跳转，没有单页路由：</p>
<ul>
<li><code>index.html</code> 首页：页眉大字“昨诗今创”，左侧文案与“开始创作”按钮，右侧 <code>#preview-canvas</code> 里跑着一幅常驻的敦煌卷轴 3D 预览；下方三张特性卡（书法数字化 / 智能装帧 / 意境可视化）。</li>
<li><code>poem.html</code> 诗笺生成工坊：左侧 600px 高的 WebGL 画布，右侧三组控件与三个按钮，下方是可滚动的“诗歌赏析”面板。</li>
<li><code>gallery.html</code> 诗书雅集：作者 / 风格 / 主题三路筛选、作品卡片网格，点击“查看详情”弹出带 3D 查看器的模态框；页脚文案会被脚本改写成“已收录 4 幅数字诗笺作品”。</li>
</ul>
<p>导航栏 <code>.main-nav</code> 用 <code>position: sticky</code> 吸顶；“关于我们”不跳转，由 <code>js/main.js</code> 把 <code>#about-modal</code> 置为 <code>display: flex</code> 并给 <code>body</code> 加 <code>overflow: hidden</code> 锁滚动，点关闭按钮、点遮罩都能关。当前页高亮不需要手写：脚本取 <code>window.location.pathname</code> 最后一段，与每个导航链接的 <code>href</code> 比较后加 <code>active</code> 类。</p>

<h3>工坊里的六个控件与它们真正做的事</h3>
<table>
<thead><tr><th>控件</th><th>元素</th><th>实际行为</th></tr></thead>
<tbody>
<tr><td>诗歌作品</td><td><code>#poem-select</code></td><td>选项由 <code>metadata.json</code> 动态填充；<code>change</code> 时在 <code>poemData</code> 里 <code>find</code> 当前诗并刷新赏析面板（标题、作者、创作日期、背景、用 <code>&lt;br&gt;</code> 换行的诗文、说明）</td></tr>
<tr><td>装帧风格</td><td><code>#style-select</code></td><td>三个值：<code>scroll</code>（唐风卷轴）、<code>silk</code>（绢本册页）、<code>stele</code>（碑刻拓片）；没有 <code>change</code> 监听，只在点击生成时读取</td></tr>
<tr><td>边框颜色</td><td><code>#frame-color</code></td><td>默认 <code>#d4b36a</code>；<code>input</code> 事件里更新 <code>frameColor</code>，若已有 <code>poemObject</code> 立即调用 <code>updateFrameColor()</code> 就地改色</td></tr>
<tr><td>旋转速度</td><td><code>#animation-speed</code></td><td>范围 0–10、默认 3；映射为 <code>rotationSpeed = value * 0.005</code> 弧度/帧</td></tr>
<tr><td>启用意境粒子</td><td><code>#particle-effect</code></td><td>默认勾选；只决定“生成”时是否调用 <code>createParticleSystem()</code></td></tr>
<tr><td>三个按钮</td><td><code>#generate-btn</code> 等</td><td>生成诗笺 / 导出 1024×1024 PNG / 重置场景并复位全部表单</td></tr>
</tbody>
</table>
<p>“生成诗笺”没有任何服务端参与：先在场景里移除旧的 <code>poemObject</code> 与 <code>particleSystem</code>，再按 <code>styleSelect.value</code> 重新装配一组网格挂到 <code>poemObject</code> 上，最后按复选框决定要不要追加 1000 个粒子。画布中央的占位文案 <code>.canvas-placeholder</code> 在首次生成时隐藏，点击“重置”时恢复；加载遮罩 <code>#canvas-loading</code> 不检测任何加载状态，只在初始化 1500ms 后由 <code>setTimeout</code> 关掉。</p>
<ul>
<li><strong>生成出的诗笺</strong>：默认金色（<code>#d4b36a</code>）的边框盒体包着一张书法图；每帧绕 Y 轴自转，初始姿态带 <code>x = -0.2</code>、<code>y = 0.3</code> 的倾斜；场景底色 <code>#f0e6d3</code>，并加了 10~20 距离的雾。</li>
<li><strong>实时改边框色</strong>：拖动取色器时 <code>updateFrameColor()</code> 遍历 <code>poemObject</code> 下所有带 <code>material.color</code> 的网格统一 <code>set(frameColor)</code>。由于遍历不分对象，贴着书法贴图的平面、卷轴两端原本敦煌红（<code>0x8a3324</code>）的轴头、碑刻那层黑色半透明线框壳会一起变成所选颜色。</li>
<li><strong>旋转速度</strong>：默认值 3 在 60fps 下约 0.9 rad/s，即每秒约 51.6°；拉到 10 约 164°/s；拉到 0 则物体静止，但相机轨道依旧可用。</li>
<li><strong>下载作品</strong>：导出的是 Canvas 2D 重新排版的一张 1024×1024 PNG，不是 3D 画面截屏。</li>
</ul>

<h3>首页预览：一幅不参与交互的“静态电影”</h3>
<p>首页右侧的 <code>#preview-canvas</code> 没有绑定任何点击或拖拽，是纯展示的循环动画：细长金属轴杆横向夹住一片会轻微起伏的绢布，背景是一件红色线框环面纽结缓慢自转，1000 个红 / 金 / 青绿 / 青蓝的发光粒子以加法混合方式在布面周围漂移。相机固定在 <code>z = 10</code>、视角 75°；所有运动都来自 <code>THREE.Clock</code> 的 <code>elapsedTime</code>：卷轴组 <code>rotation.y = t · 0.2</code> 并做 <code>sin(t · 0.5) · 0.2</code> 的上下浮动，云纹的 X / Y 转速分别是 0.05 与 0.03 rad/s。CSS 给容器加了 <code>cursor: pointer</code> 和悬停上浮，但目前没有对应的点击行为。</p>

<h3>诗书雅集：筛选、卡片与弹窗内 3D</h3>
<p>雅集页加载后从 metadata 取到 4 幅作品，按作者 / 风格 / 主题生成三组下拉选项并渲染卡片。卡片上半部是用 <code>background-image</code> 铺满的书法图，悬停时浮起 5px 并淡入一层敦煌红遮罩，遮罩中央是白色“查看详情”按钮；下半部是标题、作者、“题材 + id”的小字信息条。每次筛选变化都整表重绘 <code>#gallery-grid</code>。点击“查看详情”会在 <code>body</code> 上追加一个全屏深色模态框，左半边 <code>.artwork-3dview</code> 是一个独立的 WebGL 查看器（可旋转、可缩放、不可平移），右半边是作品信息；点右上角关闭或点遮罩空白处关闭。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>技术栈与目录：一个刻意“零构建”的静态站</h3>
<ul>
<li>HTML5 + CSS3（自定义属性、Flex、Grid、媒体查询）+ 原生 ES6 脚本。没有模块打包器，脚本通过 <code>&lt;script src&gt;</code> 顺序加载，<code>THREE</code> 与各自页面的函数都是全局的。</li>
<li>Three.js r128：三个页面都从 cdnjs 引入 <code>three.min.js</code>，再从 jsDelivr 引入对应版本的 <code>OrbitControls.js</code>（<code>poem.html</code> 用 0.132.2，<code>index.html</code> 用 0.128.0，<code>gallery.html</code> 用 0.132.2）。仓库 <code>js/libs/</code> 里实际只提交了 <code>orbitControls.js</code>——<code>.gitignore</code> 末段的 <code>*.min.js</code> 规则把本地 <code>three.min.js</code> 与 <code>tween.min.js</code> 排除在版本库外，所以页面里那几个本地脚本标签实际 404，能跑起来全靠排在前面的 CDN 脚本先把 <code>THREE</code> 挂到全局。</li>
<li>Tween.js：页面保留了 <code>tween.min.js</code> 的引入（README 也写了它），但当前 <code>js/</code> 下四个脚本中没有任何 <code>TWEEN</code> 调用，所有动画都由 <code>requestAnimationFrame</code> 循环里的逐帧增量或 <code>THREE.Clock</code> 驱动。</li>
<li>数据：只有一个 <code>assets/data/metadata.json</code>，用 <code>fetch</code> 读入；书法图与材质贴图是仓库里的静态位图。</li>
</ul>
<pre><code class="language-text">Poem/
├── index.html           首页（敦煌卷轴预览）
├── poem.html            诗笺生成工坊
├── gallery.html         诗书雅集
├── css/
│   ├── main.css         变量、页眉、导航、页脚、模态框、响应式
│   ├── home.css         首页分栏、特性卡、预览容器
│   ├── poem.css         工作区、控件、按钮、赏析面板、加载遮罩
│   └── gallery.css      筛选栏、卡片网格、悬停遮罩、详情弹窗
├── js/
│   ├── main.js          关于弹窗 + 导航高亮
│   ├── home.js          首页 Three.js 预览
│   ├── poemGenerator.js 诗笺装配、粒子、导出、重置
│   ├── galleryRenderer.js 雅集渲染、筛选、详情 3D 查看器
│   └── libs/orbitControls.js
└── assets/
    ├── data/metadata.json
    ├── calligraphy/poem1..4.jpg
    └── textures/        paper / silk / stone / dunhuang-scroll / gold
</code></pre>

<h3>设计语言：敦煌四色 + 纸张纹理 + 衬线字</h3>
<table>
<thead><tr><th>CSS 变量</th><th>值</th><th>用途</th></tr></thead>
<tbody>
<tr><td><code>--dunhuang-red</code></td><td><code>#8a3324</code></td><td>页眉渐变起点、导航文字与激活下划线、标题、主按钮、卷轴轴头</td></tr>
<tr><td><code>--silk-yellow</code></td><td><code>#f8f3e6</code></td><td><code>body</code> 底色，叠加 <code>paper-texture.jpg</code> 固定背景</td></tr>
<tr><td><code>--ink-black</code></td><td><code>#333</code></td><td>正文文字、页脚底色</td></tr>
<tr><td><code>--gold</code></td><td><code>#d4b36a</code></td><td>金色点缀、赏析面板诗句左边框、滚动条滑块、下载按钮渐变</td></tr>
<tr><td><code>--shadow</code> / <code>--transition</code></td><td><code>0 4px 12px rgba(0,0,0,.15)</code> / <code>all .3s ease</code></td><td>卡片与导航阴影、统一的过渡时长</td></tr>
</tbody>
</table>
<p>排版细节：<code>body</code> 以 <code>'Noto Serif SC'</code> 为正文，<code>html { scroll-behavior: smooth }</code>，且 <code>main.css</code> 第一行就是 <code>html { user-select: none; }</code> 全局禁止选中文字，让整个站更像一件“展品”。页眉固定 400px 高，<code>.header-bg</code> 是 <code>linear-gradient(135deg, #8a3324, #6b2730)</code> 的绝对定位铺底；<code>poem.css</code> 把工作区做成 3:1 的左右分栏（<code>.canvas-container { flex: 3; height: 600px }</code> 对 <code>.controls { flex: 1 }</code>），992px 以下改纵向堆叠、画布降为 400px；雅集网格是 <code>repeat(auto-fill, minmax(300px, 1fr))</code>，768px 以下单列；<code>main.css</code> 在 768px 把页眉标题从 4rem 降到 2.5rem。赏析面板里的诗句用 <code>'Ma Shan Zheng'</code> 毛笔体并加 3px 金色左边框，按钮则统一用 <code>::after</code> 白色斜向扫过的伪元素做悬停反馈。</p>

<h3>数据契约：一份 metadata.json 撑起三个页面</h3>
<table>
<thead><tr><th>字段</th><th>类型</th><th>被谁消费</th></tr></thead>
<tbody>
<tr><td><code>id</code></td><td>string，<code>poem1</code>…<code>poem4</code></td><td>下拉框 value、书法贴图文件名 <code>{id}.jpg</code>、雅集卡片 <code>dataset.id</code></td></tr>
<tr><td><code>title</code> / <code>author</code></td><td>string</td><td>下拉选项文字、赏析面板、雅集卡片与作者筛选、导出文件名</td></tr>
<tr><td><code>calligraphy</code></td><td>图片相对路径</td><td>仅雅集卡片 <code>background-image</code></td></tr>
<tr><td><code>background</code></td><td><code>边塞</code> / <code>乐舞</code> / <code>神话</code> / <code>离别</code></td><td>粒子调色板查表、雅集“主题”筛选、赏析面板“背景”一栏</td></tr>
<tr><td><code>style</code></td><td><code>卷轴</code> / <code>绢本</code></td><td>雅集“风格”筛选</td></tr>
<tr><td><code>date</code></td><td><code>YYYY-MM-DD</code></td><td>赏析面板“创作日期”</td></tr>
<tr><td><code>poemText</code></td><td>含 <code>\\n</code> 的整段字符串</td><td>赏析面板按 <code>\\n</code> 转 <code>&lt;br&gt;</code> 展示；导出时按 <code>\\n</code> 拆行</td></tr>
<tr><td><code>description</code></td><td>string</td><td>赏析面板赏析文字、书目命中摘要（如果做搜索）</td></tr>
</tbody>
</table>
<p>四条记录分别是：<code>poem1</code> 敦煌月（李白 / 边塞 / 卷轴）、<code>poem2</code> 飞天赋（王维 / 乐舞 / 绢本）、<code>poem3</code> 九色鹿（白居易 / 神话 / 卷轴）、<code>poem4</code> 阳关曲（王之涣 / 离别 / 绢本）。两个页面各自用相对路径取同一份文件：<code>galleryRenderer.js</code> 写的是 <code>fetch('assets/data/metadata.json')</code>；<code>poemGenerator.js</code> 写的是 <code>fetch('../assets/data/metadata.json')</code>，从站点根目录的 <code>poem.html</code> 解析时浏览器会把越出根目录的路径规范化回 <code>/assets/data/metadata.json</code>，所以二者实际指向同一文件。</p>

<h3>一页一脚本，各自一座渲染器</h3>
<table>
<thead><tr><th>页面</th><th>脚本</th><th>场景配置要点</th><th>交互</th></tr></thead>
<tbody>
<tr><td><code>index.html</code></td><td><code>home.js</code></td><td><code>PerspectiveCamera(75, …, 0.1, 1000)</code>，<code>z = 10</code>；DPR 上限 2；开启 <code>PCFSoftShadowMap</code> 与 <code>sRGBEncoding</code>；环境光 + 主平行光（带 1024 阴影图）+ 金色轮廓光</td><td>无（自动循环）</td></tr>
<tr><td><code>poem.html</code></td><td><code>poemGenerator.js</code></td><td>同规格相机但 <code>z = 5</code>；<code>Fog(0xf0e6d3, 10, 20)</code>；环境光 0.6 + 平行光 0.8；<code>OrbitControls</code> 阻尼 0.05</td><td>选诗 / 装帧 / 取色 / 速度 / 粒子 / 生成 / 下载 / 重置 / resize</td></tr>
<tr><td><code>gallery.html</code></td><td><code>galleryRenderer.js</code></td><td>筛选与卡片是纯 DOM；详情弹窗内才临时创建 <code>Scene + Camera(75) + WebGLRenderer</code>，环境光 0.5 + 平行光 0.8，相机 <code>z = 5</code></td><td>三路筛选 / 查看详情 / 关闭</td></tr>
</tbody>
</table>

<h3>关键取舍</h3>
<ul>
<li><strong>不引入打包器</strong>：改完刷新即可，部署就是拷目录；代价是没有模块隔离，脚本依赖加载顺序，库版本必须靠页面里的 script 标签对齐。</li>
<li><strong>“重建式”装帧切换</strong>：与其在三种风格之间做增量改材质，每次生成都重新 <code>new</code> 一套几何与材质，分支逻辑线性，不会出现贴图或 <code>needsUpdate</code> 残留；代价是没有过渡动画，旧对象只做了 <code>scene.remove</code>，没有 <code>dispose</code>。</li>
<li><strong>书法用预渲染位图</strong>：四首诗各有一张 <code>assets/calligraphy/poemN.jpg</code>，直接用 <code>TextureLoader</code> 贴到平面上，渲染时不需要 Canvas 转贴图；Canvas 2D 只负责“下载作品”的排版导出。</li>
<li><strong>粒子意境靠题材查表</strong>：不解析诗句文本，直接用元数据里的 <code>background</code> 选调色板——简单、可预期，换题材只需改标注。</li>
</ul>

<h2>原理拆解</h2>

<h3>一台只有两个稳定态的装帧状态机</h3>
<p>认真看 <code>poemGenerator.js</code> 的全局变量，描述场景的其实只有两个可空引用：<code>poemObject</code>（装帧组）和 <code>particleSystem</code>（粒子），外加一个 <code>currentPoem</code> 记录当前选中的诗。所有交互都在这台极简状态机上做迁移：</p>
<pre><code class="language-text">[空场景]  占位符可见，poemObject = null，particleSystem = null
   │ generatePoem()：校验 currentPoem → scene.remove 旧对象 → createPoemObject()
   │                 → 若 #particle-effect 勾选则 createParticleSystem()
   ▼
[已生成]  占位符隐藏；每帧 poemObject.rotation.y += rotationSpeed
   │ generatePoem()：同一入口先移除再重建（换诗、换装帧都走这条路）
   │ 颜色输入：就地 traverse 改色，不迁移状态
   ▼
[空场景]  resetScene()：移除两对象、表单复位、赏析清空、占位符恢复
</code></pre>
<p>不变式有三条：<code>poemObject</code> 非空时场景里恰好有一个装帧 <code>Group</code>；<code>particleSystem</code> 要么为 <code>null</code>，要么对应最近一次生成时勾选了粒子；<code>currentPoem</code> 为 <code>null</code> 时点生成会被 <code>alert('请先选择一首诗歌')</code> 拦下。守卫全部是 <code>if (poemObject)</code> 形式的空值检查，没有单独的 <code>state</code> 字段，也没有中间“加载中”状态——对于两个可控引用的小场景，布尔化存在性就是状态本身。</p>
<p>为什么不在三套装帧之间做补间？因为三种风格改动的对象不同：卷轴是“加两根圆柱”，绢本是“给同一个 <code>frameMaterial</code> 换 <code>map</code>”，碑刻是“换 map + bumpMap + 加一层线框壳”。要增量撤销这些改动，就得自己维护差量记录；而重建一个 <code>Group</code> 只要十几行代码。对 4 首诗、3 种装帧的体量，正确性收益远大于一次重建的开销。</p>

<h3>装帧三式：几何与材质配方</h3>
<table>
<thead><tr><th><code>style</code> 值</th><th>界面名称</th><th>对边框 <code>frameMaterial</code>（<code>MeshPhongMaterial</code>，默认 <code>shininess: 80</code>）的改动</th><th>额外对象</th></tr></thead>
<tbody>
<tr><td><code>scroll</code></td><td>唐风卷轴</td><td>不改，保持 <code>color = frameColor</code> 的纯色</td><td>上下各一根 <code>CylinderGeometry(0.2, 0.3, 1.8, 0.1)</code>，<code>MeshPhongMaterial({ color: 0x8a3324, shininess: 60 })</code>，放在 <code>y = ±2.25</code>，<code>rotation.z = π/2</code></td></tr>
<tr><td><code>silk</code></td><td>绢本册页</td><td><code>map = silk-texture.jpg</code>，<code>wrapS / wrapT = RepeatWrapping</code>，<code>repeat.set(2, 2)</code>，<code>needsUpdate = true</code></td><td>无</td></tr>
<tr><td><code>stele</code></td><td>碑刻拓片</td><td><code>color.set(0x7a6e5d)</code>、<code>bumpScale = 0.05</code>，<code>map</code> 与 <code>bumpMap</code> 都指向 <code>stone.jpg</code></td><td>略大一圈的 <code>BoxGeometry(3.51, 4.51, 0.11)</code> 套黑色 <code>MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.1 })</code></td></tr>
</tbody>
</table>
<p>三个细节决定“厚度感”。其一，边框盒体是 <code>BoxGeometry(3.5, 4.5, 0.1)</code>，正面在 <code>z = +0.05</code>；画布是 <code>PlaneGeometry(3.2, 4.2)</code>，放在 <code>z = 0.06</code>，正好压在盒体正面之上，避免两个共面表面产生 z-fighting 闪烁。其二，边框用 Phong 材质、<code>shininess: 80</code>，在 <code>AmbientLight(0xffffff, 0.6)</code> 加 <code>DirectionalLight(0xffffff, 0.8)</code> 位于 <code>(5, 5, 5)</code> 的光照下，物体自转时高光会沿着盒体棱边扫过，这是“装裱边”看起来像漆木 / 金属的关键。其三，画布材质设了 <code>side: THREE.DoubleSide</code>，转到 180° 背面时仍能看到镜像的书法，而不是一个空洞。</p>
<p>材质相乘关系值得单独记一笔：Three 里最终颜色是 <code>color × map</code>。绢本把 <code>silk-texture.jpg</code> 挂到边框的 <code>map</code> 上时，边框仍会乘上当前 <code>frameColor</code>——默认金色乘上绢纹，观感是偏黄的绢边；如果先用取色器把边框改成红色再切到绢本，绢纹也会被染红。碑刻分支则把同一张 <code>stone.jpg</code> 既当颜色贴图又当高度图，Phong 材质用 <code>bumpMap</code> 按亮度扰动法线，配合 <code>bumpScale: 0.05</code> 让边缘出现石材的凹凸明暗；外面再套一个略大 0.01 的线框壳，用稀疏线框和 0.1 的透明度暗示碑面磨损。</p>
<p>卷轴分支的参数里有一个后来回头复查才发现的笔误：<code>createScrollEnd(0.2, 0.3, 1.8, 0.1)</code> 的第四个参数是 <code>radialSegments</code>（径向分段数），应是 16、24 这样的整数，传 <code>0.1</code> 会让圆柱侧面退化到几乎不可见。对比首页的 <code>CylinderGeometry(0.15, 0.15, 5, 64)</code> 就能看出差别；另外首页用 <code>rotation.x = Math.PI / 2</code> 把圆柱轴从 Y 扳向 Z 作为横杆，工坊里用的是 <code>rotation.z</code> 把轴扳向 X，虽然同样水平，但与 <code>radiusTop 0.2 / radiusBottom 0.3</code> 的锥度组合后朝向会与预期相反。这是修参数时最该先改的一处。</p>

<h3>意境粒子：一张按题材查表的调色板加每帧随机游走</h3>
<p>粒子的“意境”并不来自任何文本分析，而是来自 metadata 里的 <code>background</code> 字段——它本来就是人工标注的题材。生成时按题材选四色调色板：</p>
<table>
<thead><tr><th><code>background</code></th><th>调色板（十六进制）</th><th>意图</th></tr></thead>
<tbody>
<tr><td>边塞</td><td><code>0x8a3324, 0xd4b36a, 0x7a6e5d, 0x4e342e</code></td><td>沙漠色调：敦煌红、金、石灰褐、深褐</td></tr>
<tr><td>乐舞</td><td><code>0xe8c87d, 0xd4b36a, 0x8a3324, 0x4e342e</code></td><td>暖色调：浅金领衔，红褐收束</td></tr>
<tr><td>神话</td><td><code>0x7d8a33, 0x5d7a6e, 0x4e348a, 0x8a334e</code></td><td>神秘色调：橄榄绿、灰青、紫、洋红</td></tr>
<tr><td>离别</td><td><code>0x334e8a, 0x6a5dd4, 0x8a7d33, 0x4e8a34</code></td><td>忧郁色调：蓝与蓝紫为主，夹杂黄绿</td></tr>
<tr><td>其他（default）</td><td><code>0xd4b36a, 0x8a3324, 0x7a6e5d, 0x4e342e</code></td><td>与边塞相同，保证未知题材也有稳定观感</td></tr>
</tbody>
</table>
<p>几何体是单个 <code>BufferGeometry</code>，<code>position</code> 与 <code>color</code> 各一个 <code>Float32Array(1000 * 3)</code>。初始位置：<code>x、z ∈ [-5, 5]</code>（<code>(Math.random() - 0.5) * 10</code>），<code>y ∈ [0, 5]</code>；整个 <code>Points</code> 再整体抬高 <code>position.y = 1</code>，于是粒子云罩在诗笺四周与上方，不会穿过画布中心。颜色对每个粒子独立地从四种色里等概率抽一个，写进 <code>color</code> 属性，由 <code>vertexColors: true</code> 交给 GPU 逐顶点着色，颜色之间不做渐变。材质 <code>size: 0.1</code>、<code>opacity: 0.8</code>、<code>transparent: true</code>、<code>sizeAttenuation: true</code>，即近大远小。</p>
<p>运动不是流体模拟，而是“每帧随机游走 + 边界回卷”：每个粒子每帧在三个轴上各加一个 <code>(Math.random() - 0.5) * 0.02</code> 的增量，即单轴步长 ∈ [-0.01, 0.01] 单位/帧；随后做三条边界判断——<code>y &lt; -2</code> 时直接置回 <code>5</code>（落到诗笺下方就回到顶部重新入场，整体形成缓慢“沉降”感）；<code>|x| &gt; 5</code> 或 <code>|z| &gt; 5</code> 时乘以 <code>-0.8</code>，把越界粒子反弹回框内并衰减 20% 振幅。因为所有位置的修改都写在同一个 <code>Float32Array</code> 上，帧末只需一次 <code>geometry.attributes.position.needsUpdate = true</code>，1000 个粒子每帧只有一次缓冲上传，开销可以忽略。</p>
<p>稳定性分析：随机游走本身是扩散过程，若无回收，粒子云会越来越散并整体漂走；y 轴靠“重置到 5”的回收形成上界 5、下界 -2 的循环带，x / z 靠 <code>× -0.8</code> 的反弹把越界粒子拉回 [-5, 5] 内，所以长期运行分布仍然聚在诗笺周围。失效模式是“换题材不换色”：调色板只在 <code>createParticleSystem()</code> 里读取一次，想换颜色必须重新点“生成诗笺”。</p>

<h3>相机、阻尼与“谁在转”</h3>
<p>工坊相机是 <code>PerspectiveCamera(75, w/h, 0.1, 1000)</code>，位于 <code>(0, 0, 5)</code>，轨道控制器围绕原点。自转发生在物体上（<code>poemObject.rotation.y += rotationSpeed</code>），用户拖拽旋转的是相机（<code>OrbitControls</code>），两者叠加互不覆盖：拖动之后，诗笺仍按自己的速度绕自身 Y 轴转。阻尼通过 <code>enableDamping = true</code>、<code>dampingFactor = 0.05</code> 打开，每帧必须调用 <code>controls.update()</code> 才能让惯性速度逐帧衰减，否则松手瞬间停止、手感发硬。</p>
<p>两个容易被忽略的细节：一是窗口 resize 时 <code>onWindowResize</code> 更新了相机 <code>aspect</code>、<code>updateProjectionMatrix()</code> 与渲染器尺寸，但画布容器本身高度由 CSS 固定（600px，窄屏 400px），尺寸变化只来自宽度；二是 <code>renderer.setPixelRatio(window.devicePixelRatio)</code> 在工坊页没有像首页那样用 <code>Math.min(…, 2)</code> 限幅，高分屏上会以原生 DPR 渲染，画布更大，这也是后续可以统一的一处。</p>

<h3>首页的“静态电影”：位移贴图、金属轴杆与加法混合</h3>
<ul>
<li><strong>布面起伏</strong>：<code>PlaneGeometry(6, 5, 100, 100)</code> 刻意切了 100×100 段，因为 <code>displacementMap</code> 是在顶点着色器里按顶点位移的，分段太少看不出褶皱；位移强度由 <code>displacementScale: 0.1</code> 控制，位移来源是同一张 <code>silk-texture.jpg</code>。布面 <code>roughness: 0.7</code>、<code>metalness: 0.1</code>，放在 <code>z = -0.01</code>，背后 <code>z = -0.02</code> 是 6.2×5.2 的敦煌红衬板，形成“红边露一圈”的装裱效果。</li>
<li><strong>轴杆</strong>：两根 <code>CylinderGeometry(0.15, 0.15, 5, 64)</code> 套 <code>MeshStandardMaterial</code>（<code>metalness: 0.7</code>、<code>roughness: 0.3</code>、<code>envMapIntensity: 0.5</code>），贴 <code>gold-texture.jpg</code>，<code>rotation.x = Math.PI / 2</code> 把圆柱轴从 Y 向扳到 Z 向，横在布面上下 <code>y = ±2.5</code>。因为场景没有设置 <code>scene.environment</code> 或 <code>envMap</code>，<code>envMapIntensity</code> 实际不生效，金属感主要由贴图与直射光提供。</li>
<li><strong>飞天粒子</strong>：同样 1000 个点，分布范围放大到 <code>x、z ∈ [-10, 10]</code>、<code>y ∈ [-2, 8]</code>（<code>Math.random() * 10 - 2</code>），颜色来自“敦煌红 / 金 / 青绿 / 青蓝”四色，材质 <code>size: 0.2</code> 并开启 <code>AdditiveBlending</code>，叠加处自然变亮。运动用 <code>elapsedTime</code> 驱动三个错频正弦：<code>x += sin(t·0.5 + i)·0.01</code>、<code>y += cos(t·0.3 + i·0.5)·0.02</code>、<code>z += sin(t·0.7 + i·0.3)·0.01</code>（<code>i</code> 是数组下标，步长 3，相当于给每个粒子不同相位）。这些增量是速度而非位移，没有边界回收，长时间停留会整体缓慢漂出视锥——在加法混合下表现为渐渐淡出。</li>
<li><strong>云纹背景</strong>：<code>TorusKnotGeometry(5, 1.5, 256, 32)</code> 套红色线框 <code>MeshBasicMaterial</code>、<code>opacity: 0.2</code>，放在 <code>z = -8</code>，绕 X / Y 以 0.05 / 0.03 rad/s 慢转。</li>
</ul>
<p>渲染器层面首页比工坊多做了三件事：<code>setPixelRatio(Math.min(window.devicePixelRatio, 2))</code> 限制 DPR；<code>shadowMap.enabled = true</code> 且类型为 <code>PCFSoftShadowMap</code>；<code>outputEncoding = THREE.sRGBEncoding</code> 让贴图颜色更接近设计稿。轴杆设置了 <code>castShadow</code>、布面 <code>receiveShadow</code>，阴影贴图 1024×1024，但场景里没有接收阴影的底板，这组配置目前只是预留。另外 <code>createFlyingApsaras()</code> 还往几何体写了一个 <code>size</code> 属性（每粒子 0.1–0.6），但 <code>PointsMaterial</code> 只认统一的 <code>size</code>，该属性不参与渲染，实际点径是材质上的 0.2。</p>

<h3>雅集的筛选与详情：数据驱动 + 一次性 3D 查看器</h3>
<p>雅集页在 <code>DOMContentLoaded</code> 后 <code>fetch('assets/data/metadata.json')</code>，拿到四条作品后依次执行 <code>renderGallery(data)</code>、<code>setupFilters(data)</code>、<code>updateFooter(data.length)</code>。筛选器选项不是写死在 HTML 里的，而是用 <code>[...new Set(artworks.map(...))]</code> 去重生成：作者取 <code>author</code>、风格取 <code>style</code>、主题取 <code>background</code>。任一 <code>&lt;select&gt;</code> 变化，就把三个值里等于 <code>'all'</code> 的换成 <code>null</code>，拼成三键过滤器传给 <code>renderGallery</code>，后者用三个三元表达式对原始数组做交集过滤并整表重绘。</p>
<p>主题筛选用 <code>background</code> 而不是另开字段，是因为粒子调色板也读同一个字段：一份标注同时服务“粒子意境”和“雅集分类”，加新题材只改一处。注意 <code>gallery.html</code> 里还残留着早期写死的选项（如 <code>li-bai</code>、<code>landscape</code>），它们的值与数据里的“李白”“边塞”对不上，实际有效的是脚本用 <code>[...new Set]</code> 追加的动态选项。</p>
<p>点击“查看详情”时，<code>showArtworkDetail(id)</code> 往 <code>document.body</code> 追加 <code>.artwork-modal</code>，内部 <code>#artwork-viewer-{id}</code> 作为容器，再调用 <code>init3DViewer</code> 现场新建独立的 <code>Scene / PerspectiveCamera(75) / WebGLRenderer</code>，两盏灯加一张 <code>PlaneGeometry(3, 2)</code> 的 <code>MeshStandardMaterial</code>，<code>OrbitControls</code> 允许旋转与缩放、禁止平移。这是刻意的“最小可用”实现：每次打开都新建上下文，关闭时只移除 DOM，不销毁 WebGL 上下文，也不注销 <code>resize</code> 监听。</p>

<h3>已知短板与改进方向</h3>
<ol>
<li><strong>卷轴轴头分段数笔误</strong>：<code>createScrollEnd(0.2, 0.3, 1.8, 0.1)</code> 的 <code>radialSegments</code> 传了 <code>0.1</code>，圆柱侧面退化，轴头几乎不可见；应改为 16 或 24 的整数。</li>
<li><strong>资源未释放</strong>：切诗、换装帧、重置时只做了 <code>scene.remove(...)</code>，没有 <code>geometry.dispose()</code>、<code>material.dispose()</code>、<code>texture.dispose()</code>，反复生成会在显存里留下旧贴图。</li>
<li><strong>雅集详情 3D 的贴图路径</strong>：查看器用 <code>\`../calligraphy/poem\${artworkId.replace('dh', '')}.jpg\`</code> 拼路径，而 <code>artworkId</code> 本身已是 <code>poem1</code>，拼出来是 <code>poempoem1.jpg</code>；同时 <code>.artwork-info</code> 的标题直接输出 id、说明停留在“加载中…”。正确做法是像卡片一样直接读 <code>artwork.calligraphy</code>，并把 <code>title / author / description</code> 填进信息栏。</li>
<li><strong>metadata 的图片路径前缀不统一</strong>：<code>poem1</code> 的 <code>calligraphy</code> 写作 <code>../calligraphy/poem1.jpg</code>，其余三首是 <code>../assets/calligraphy/poemN.jpg</code>。雅集卡片直接把它塞进 <code>background-image</code>，从 <code>gallery.html</code> 解析时 <code>poem1</code> 会指向不存在的 <code>/calligraphy/poem1.jpg</code>，统一前缀即可。</li>
<li><strong>本地库未入库</strong>：<code>.gitignore</code> 的 <code>*.min.js</code> 把本地 Three.js / Tween.js 排除了，页面实际依赖 CDN；离线演示时需要把这条规则放宽或改用固定版本的本地副本。</li>
</ol>

<h2>代码讲解</h2>

<h3>1. 场景初始化：initThreeJS</h3>
<p>这一段定下了后面所有对象共享的舞台：绢色背景 + 同色雾、75° 相机后退 5 个单位、开抗锯齿与透明通道的渲染器、带阻尼的轨道控制、两盏灯，以及一块 <code>10×10</code> 的底板。注意雾的起止距离 10~20 与相机 <code>z = 5</code>、物体半宽约 1.75 的组合：诗笺正好落在雾外，旋转到侧后方时才被极轻微地“吃掉”一点对比度，避免远处边缘过硬。</p>
<pre><code class="language-js">function initThreeJS() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0e6d3);
    scene.fog = new THREE.Fog(0xf0e6d3, 10, 20);
    camera = new THREE.PerspectiveCamera(75, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    canvasContainer.appendChild(renderer.domElement);
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    // 之后添加 10×10 的 #f0e6d3 底板（rotation.x = π/2，y = -2）、
    // 1500ms 后隐藏加载遮罩，并启动 animate()
}</code></pre>

<h3>2. 装帧装配：createPoemObject</h3>
<p>这是整个“状态机”里唯一的装配函数。它先建立共享的边框与画布，再按 <code>style</code> 走三条互斥分支。注意 <code>frameMaterial</code> 在外层声明，绢本与碑刻分支直接改的是它，所以“材质复用”是这一段的隐含前提；<code>needsUpdate = true</code> 是给 Three 的信号——材质的 <code>map</code> / <code>bumpMap</code> 从空变有、或贴图参数变化后，必须重新编译着色器程序并上传贴图。</p>
<pre><code class="language-js">function createPoemObject() {
    const style = styleSelect.value;
    const frameGroup = new THREE.Group();
    const frameMaterial = new THREE.MeshPhongMaterial({ color: frameColor, shininess: 80 });
    frameGroup.add(new THREE.Mesh(new THREE.BoxGeometry(3.5, 4.5, 0.1), frameMaterial));
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(\`../assets/calligraphy/\${currentPoem.id}.jpg\`);
    const canvas = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 4.2),
        new THREE.MeshPhongMaterial({ map: texture, side: THREE.DoubleSide })
    );
    canvas.position.z = 0.06;
    frameGroup.add(canvas);
    if (style === 'scroll') {
        const scrollTop = createScrollEnd(0.2, 0.3, 1.8, 0.1);
        scrollTop.position.y = 2.25;
        frameGroup.add(scrollTop);
        const scrollBottom = createScrollEnd(0.2, 0.3, 1.8, 0.1);
        scrollBottom.position.y = -2.25;
        frameGroup.add(scrollBottom);
    } else if (style === 'silk') {
        // frameMaterial.map = silk-texture.jpg，RepeatWrapping，repeat.set(2, 2)，needsUpdate = true
    } else if (style === 'stele') {
        // frameMaterial：color 0x7a6e5d，map 与 bumpMap 同用 stone.jpg，bumpScale = 0.05；外加 wireframe 壳
    }
    frameGroup.rotation.x = -0.2;
    frameGroup.rotation.y = 0.3;
    scene.add(frameGroup);
    poemObject = frameGroup;
}</code></pre>
<p>还有一个隐藏的耦合：<code>frameColor</code> 是模块级变量，初始 <code>"#d4b36a"</code>，取色器的 <code>input</code> 事件随时改它，所以“边框初始颜色”取决于取色器当前值，而不是写死的金色；<code>updateFrameColor()</code> 在生成后改的是同一批材质的 <code>color</code>，并不会重置 <code>map</code>。</p>

<h3>3. 意境粒子：createParticleSystem</h3>
<p>整段没有 <code>THREE.Sprite</code> 也没有独立材质实例，1000 个粒子共用一个 <code>BufferGeometry</code> 与一个 <code>PointsMaterial</code>。调色板用 <code>switch (currentPoem.background)</code> 查表，颜色在 JS 侧用 <code>new THREE.Color(hex)</code> 转成 <code>r/g/b</code> 浮点写进缓冲区，而不是把十六进制数组直接塞进着色器。</p>
<pre><code class="language-js">function createParticleSystem() {
    const particleCount = 1000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    let colorPalette;
    switch (currentPoem.background) {
        case '边塞': colorPalette = [0x8a3324, 0xd4b36a, 0x7a6e5d, 0x4e342e]; break;
        case '乐舞': colorPalette = [0xe8c87d, 0xd4b36a, 0x8a3324, 0x4e342e]; break;
        case '神话': colorPalette = [0x7d8a33, 0x5d7a6e, 0x4e348a, 0x8a334e]; break;
        case '离别': colorPalette = [0x334e8a, 0x6a5dd4, 0x8a7d33, 0x4e8a34]; break;
        default:     colorPalette = [0xd4b36a, 0x8a3324, 0x7a6e5d, 0x4e342e];
    }
    for (let i = 0; i &lt; particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 10;
        positions[i3 + 1] = Math.random() * 5;
        positions[i3 + 2] = (Math.random() - 0.5) * 10;
        const color = new THREE.Color(colorPalette[Math.floor(Math.random() * colorPalette.length)]);
        colors[i3] = color.r; colors[i3 + 1] = color.g; colors[i3 + 2] = color.b;
    }
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1, vertexColors: true, transparent: true, opacity: 0.8, sizeAttenuation: true
    });
    particleSystem = new THREE.Points(particles, particleMaterial);
    particleSystem.position.y = 1;
    scene.add(particleSystem);
}</code></pre>

<h3>4. 主循环：animate</h3>
<p>每帧三件事：推进控制器阻尼、让诗笺自转、对粒子数组做随机游走与边界回卷，最后渲染。循环里没有任何时间差计算，所以速度与帧率相关：60Hz 与 120Hz 屏幕上的角速度会差一倍，这是无 <code>deltaTime</code> 方案的固有代价，好处是代码短且可预测。</p>
<pre><code class="language-js">function animate() {
    requestAnimationFrame(animate);
    controls.update();

    if (poemObject) {
        poemObject.rotation.y += rotationSpeed;
    }

    if (particleSystem) {
        const positions = particleSystem.geometry.attributes.position.array;
        for (let i = 0; i &lt; positions.length; i += 3) {
            positions[i] += (Math.random() - 0.5) * 0.02;
            positions[i + 1] += (Math.random() - 0.5) * 0.02;
            positions[i + 2] += (Math.random() - 0.5) * 0.02;
            if (positions[i + 1] &lt; -2) positions[i + 1] = 5;
            if (Math.abs(positions[i]) &gt; 5) positions[i] *= -0.8;
            if (Math.abs(positions[i + 2]) &gt; 5) positions[i + 2] *= -0.8;
        }
        particleSystem.geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
}</code></pre>

<h3>5. 雅集：renderGallery 的过滤与卡片</h3>
<p>过滤逻辑是三个三元表达式的短路与：未指定该维度时恒为 <code>true</code>，指定时做严格相等。卡片里唯一需要转义的数据只有图片路径，直接用模板字符串拼进内联样式；事件绑定在每次重绘后重新执行——因为卡片是新建 DOM，旧按钮随旧节点一起丢弃，不会重复绑定。</p>
<pre><code class="language-js">function renderGallery(artworks, filters = {}) {
    galleryGrid.innerHTML = '';
    const filteredArtworks = artworks.filter(artwork => {
        return (
            (filters.author ? artwork.author === filters.author : true) &amp;&amp;
            (filters.style ? artwork.style === filters.style : true) &amp;&amp;
            (filters.theme ? artwork.background === filters.theme : true)
        );
    });
    filteredArtworks.forEach(artwork => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.id = artwork.id;
        item.innerHTML = \`
            &lt;div class="item-image" style="background-image: url('\${artwork.calligraphy}')"&gt;
                &lt;div class="item-overlay"&gt;&lt;button class="view-btn"&gt;查看详情&lt;/button&gt;&lt;/div&gt;
            &lt;/div&gt;
            &lt;div class="item-content"&gt;&lt;h3 class="item-title"&gt;\${artwork.title}&lt;/h3&gt;&lt;p class="item-author"&gt;\${artwork.author}&lt;/p&gt;
                &lt;div class="item-meta"&gt;&lt;span&gt;\${artwork.background}&lt;/span&gt;&lt;span&gt;\${artwork.id}&lt;/span&gt;&lt;/div&gt;&lt;/div&gt;\`;
        galleryGrid.appendChild(item);
    });
    document.querySelectorAll('.view-btn').forEach(btn =&gt; {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            showArtworkDetail(this.closest('.gallery-item').dataset.id);
        });
    });
}</code></pre>
<p>与之配套的 <code>setupFilters</code> 把 <code>[...new Set(artworks.map(a =&gt; a.author))]</code> 之类的去重结果逐个 <code>createElement('option')</code> 追加到三个 <code>select</code>，并给每个 <code>select</code> 绑同一个 <code>change</code> 回调：读取三个值，把等于 <code>'all'</code> 的映射为 <code>null</code>，再调用 <code>renderGallery(artworks, filters)</code> 整表重绘。因为每次都从原始 <code>artworks</code> 重新过滤，筛选之间是“与”关系且可任意组合，不需要维护中间集合。</p>

<h3>6. 雅集详情：init3DViewer</h3>
<p>这个查看器把书法平面放进一个临时场景：<code>PlaneGeometry(3, 2)</code> 配 <code>MeshStandardMaterial</code>，环境光 0.5 + 来自 <code>(1, 1, 1)</code> 的平行光 0.8，相机 <code>z = 5</code>，控制器只开旋转与缩放。贴图加载是回调式的：只有纹理加载成功后才创建网格、控制器并启动循环，因此网络失败时弹窗左侧只会是一片空白，不会报错。</p>
<pre><code class="language-js">function init3DViewer(containerId, artworkId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    const geometry = new THREE.PlaneGeometry(3, 2);
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(\`../calligraphy/poem\${artworkId.replace('dh', '')}.jpg\`, function (texture) {
        const material = new THREE.MeshStandardMaterial({ map: texture, side: THREE.DoubleSide });
        scene.add(new THREE.Mesh(geometry, material));
        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableZoom = true;
        controls.enablePan = false;
        controls.enableRotate = true;
        camera.position.z = 5;
        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }
        animate();
    });
}</code></pre>
<p>如前文“短板”所述，贴图路径拼接是这里的历史遗留：<code>artworkId</code> 已是 <code>poem1</code> 形式，再拼 <code>poem</code> 前缀和 <code>replace('dh', '')</code> 后得到 <code>poempoem1.jpg</code>。把它换成 <code>artwork.calligraphy</code> 就能立刻正确显示，因为那张图与卡片用的是同一份数据。</p>

<h3>7. 首页：createAdvancedScroll 的布面与轴杆</h3>
<p>这段是“质感”最集中的地方：轴杆用 <code>MeshStandardMaterial</code>（金属度 0.7、粗糙度 0.3）贴金色纹理并开启投影；布面用 <code>MeshStandardMaterial</code> 并挂 <code>displacementMap</code>，因此必须给平面足够的分段（这里 100×100）；红色衬板放在最底层做“装裱边”。所有子对象加入同一个 <code>Group</code>，主循环里只旋转与浮动这个 <code>Group</code>，子对象的相对位置保持不变。</p>
<pre><code class="language-js">const createAdvancedScroll = () =&gt; {
    const group = new THREE.Group();
    const scrollGeometry = new THREE.CylinderGeometry(0.15, 0.15, 5, 64);
    const scrollMaterial = new THREE.MeshStandardMaterial({
        map: goldTexture, metalness: 0.7, roughness: 0.3, envMapIntensity: 0.5
    });
    const topScroll = new THREE.Mesh(scrollGeometry, scrollMaterial);
    topScroll.position.y = 2.5;
    topScroll.rotation.x = Math.PI / 2;
    topScroll.castShadow = true;
    const bottomScroll = new THREE.Mesh(scrollGeometry, scrollMaterial);
    bottomScroll.position.y = -2.5;
    bottomScroll.rotation.x = Math.PI / 2;
    bottomScroll.castShadow = true;
    const clothGeometry = new THREE.PlaneGeometry(6, 5, 100, 100);
    const clothMaterial = new THREE.MeshStandardMaterial({
        map: scrollTexture, side: THREE.DoubleSide, roughness: 0.7, metalness: 0.1,
        displacementMap: silkTexture, displacementScale: 0.1
    });
    const cloth = new THREE.Mesh(clothGeometry, clothMaterial);
    cloth.position.z = -0.01;
    cloth.receiveShadow = true;
    const border = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 5.2),
        new THREE.MeshStandardMaterial({ color: 0x8a3324, metalness: 0.3, roughness: 0.7 }));
    border.position.z = -0.02;
    group.add(topScroll, bottomScroll, border, cloth);
    return group;
};</code></pre>

<h3>8. 导出：downloadPoem 的 Canvas 2D 排版</h3>
<p>“下载作品”不抓取 WebGL 画布，而是新建一张 1024×1024 的离屏 Canvas，先铺 <code>#f0e6d3</code> 底色，再按三个字号层级居中绘制：48px 粗体标题（敦煌红 <code>#8a3324</code>，基线 y = 80）、32px 作者行（<code>#4e342e</code>，y = 140）、40px 毛笔体诗句（<code>#3e2723</code>，从 y = 250 起每行 80px）。诗句按 <code>poemText.split('\\n')</code> 拆行逐句 <code>fillText</code>，最后把 <code>toDataURL('image/png')</code> 赋给一个临时 <code>&lt;a download&gt;</code> 并 <code>click()</code>。</p>
<pre><code class="language-js">function downloadPoem() {
    if (!poemObject) {
        alert('请先生成诗笺');
        return;
    }
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = tempCanvas.height = 1024;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.fillStyle = '#f0e6d3';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tempCtx.textAlign = 'center';
    tempCtx.font = 'bold 48px "Noto Serif SC", serif';
    tempCtx.fillStyle = '#8a3324';
    tempCtx.fillText(currentPoem.title, tempCanvas.width / 2, 80);
    tempCtx.font = '32px "Noto Serif SC", serif';
    tempCtx.fillStyle = '#4e342e';
    tempCtx.fillText(\`—— \${currentPoem.author} ——\`, tempCanvas.width / 2, 140);
    tempCtx.font = '40px "Ma Shan Zheng", cursive';
    tempCtx.fillStyle = '#3e2723';
    const lines = currentPoem.poemText.split('\\n');
    lines.forEach((line, index) =&gt; {
        tempCtx.fillText(line, tempCanvas.width / 2, 250 + index * 80);
    });
    const link = document.createElement('a');
    link.download = \`\${currentPoem.title}_\${currentPoem.author}.png\`;
    link.href = tempCanvas.toDataURL('image/png');
    link.click();
}</code></pre>
<p>这段依赖用户本机装有 <code>Noto Serif SC</code> 与 <code>Ma Shan Zheng</code>（页面并未通过 <code>@font-face</code> 或外链字体加载它们，未安装时会回退到 <code>serif</code> / <code>cursive</code>），并且 1024 高、从 250 起步、步进 80 的布局大约只能容纳 9 行诗，更长的诗需要在导出前做分页或缩小字号。至此四个脚本的脉络就串起来了：<code>poemGenerator.js</code> 负责“造物”，<code>home.js</code> 负责“示範”，<code>galleryRenderer.js</code> 负责“陈列与回看”，<code>main.js</code> 负责两件跨页面小事——弹窗与导航高亮。</p>`;export{e as default};
