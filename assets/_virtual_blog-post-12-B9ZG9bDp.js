const e=`<p>页脚里那只 Q 版兽耳少女最初只是三张正侧背参考图，最后变成仓库里一个 14 MB 的 <code>loli_web.glb</code>：27 根骨骼、两个形态键、2048² 基础色加 1024² 法线。中间没有手工雕刻，也没有下载别人的模型，全程是 Blender 无头脚本把基本体、曲线和文字笔画一样的参数逐个搭出来的。这篇记录从 <code>anchors.md</code> 的比例标定、程序化建模、pivot 坐标体系，到高模减面、贴图烘焙和权重体素平滑的完整链路，并用一个 Node 脚本把仓库里实际存在的 GLB 逐一量了一遍。</p>

<h2>实现效果</h2>

<h3>成品长什么样</h3>
<p>网页里看到的角色是一个头身比约 1:2.6 的 Q 版比例：暗棕长发过腰、中分刘海加两侧长鬓，头顶一对深棕外耳、米白内耳的猫耳，头顶偏后还有一撮向后上方卷曲的呆毛；水手服奶白底、藏青领、金线刺绣，胸前一只藏青蝴蝶结，身后背着方巾；百褶裙 A 字外扩；腰后侧伸出一条深棕长尾向上弯曲；脚上是奶油色短袜配深蓝小皮鞋，左侧鬓角别一朵近黑的花饰，脸颊两块淡粉腮红。它会呼吸、眨眼、抖耳朵、甩尾巴，点一下弹出动作转盘，可以点头、微笑、转圈、踢腿、卖萌——这些动作全部由前端根据骨骼名实时计算，模型里没有任何动画剪辑（<code>animations</code> 数量为 0）。</p>

<h3>仓库里实际留存的资产</h3>
<p>需要说明的是：<strong>建模与烘焙脚本本身不在仓库中</strong>。<code>src/assets/3D/modeling/</code> 下现在只有参考、版本快照和空目录（<code>reports/</code>、<code>shots/</code> 为空，整个目录约 285 MB）；<code>new_model/</code> 是原始高模与分件（约 441 MB）；只有 <code>loli_web.glb</code> 被 git 跟踪，<code>character.glb</code> 与 <code>modeling/</code> 都只是工作区里的未跟踪文件。下表是这些文件的实际内容：</p>
<table>
  <thead><tr><th>路径</th><th>格式 / 体积</th><th>内容</th></tr></thead>
  <tbody>
    <tr><td><code>modeling/refs/anchors.md</code></td><td>Markdown</td><td>三视图比例与配色标定，唯一事实来源</td></tr>
    <tr><td><code>modeling/refs/lololo_threeview.png</code>、<code>refs/loli.glb</code></td><td>PNG；GLB 26,989,352 字节</td><td>三视图与高模参考（1 网格 / 1,499,474 三角形 / 749,577 顶点 / 无材质无贴图，生成器 <code>pygltflib</code>）</td></tr>
    <tr><td><code>modeling/refs/loli-part/part_0..8.glb</code></td><td>9 个 GLB，4.2 MB ~ 81.3 MB</td><td>按身体分区导出的参考分件；同目录那篇 <code>注意part3头发部分有像猫尾的bug.txt</code> 是 0 字节空文件</td></tr>
    <tr><td><code>modeling/versions/*.stl</code></td><td>24 个 STL，最大 <code>loli_web_full.stl</code> 12,513,034 字节</td><td><code>Part_0..8</code>、<code>Tail</code>、<code>StockTop_L/R</code>、<code>Foot_Bar/Buckle/Collar/Shoe/Sock/Strap_L/R</code> 等版本快照，最小的 <code>Foot_Bar</code> 仅 684 字节</td></tr>
    <tr><td><code>new_model/20261220151608_6dea73d7.glb</code></td><td>GLB 70,431,104 字节</td><td>进 Blender 前的原始高模：1 网格 / 1 图元 / 1,999,512 三角形 / 1,248,045 顶点 / 3 张 JPEG（3,725,700、1,186,040、1,585,709 字节），生成器 <code>pygltflib@v1.16.5</code></td></tr>
    <tr><td><code>new_model/part/*.glb</code>、<code>Um7UbXx8RCVPHrFYD59Zu.stl</code></td><td>10 个 GLB（1.66 MB ~ 146 MB）；STL 99,975,684 字节</td><td>原始高模的分件与网格中间产物</td></tr>
    <tr><td><code>character.glb</code></td><td>GLB 2,064,716 字节</td><td>Blender 程序化建模的低模中间版：19 个 <code>Pivot_*</code>、19 个网格、31 个纯色材质，无贴图无骨骼</td></tr>
    <tr><td><code>loli_web.glb</code></td><td>GLB 14,372,420 字节</td><td>线上版本：1 网格 / 1 材质 / 27 关节 / <code>blink</code>+<code>smile</code> 形态键 / 2 张 JPEG 贴图</td></tr>
  </tbody>
</table>

<h3>三个模型版本的实测对照</h3>
<p>把 <code>loli_web.glb</code> 在 git 历史里的第一版（提交 <code>926cefc</code>）和现行版（提交 <code>89d446a</code>）都读出来对比，可以清楚看到两轮迭代：第一版由 <code>character.glb</code> 的 19 个分件直接转成骨骼蒙皮，第二版从高模减面、重建骨架并烘焙贴图。</p>
<table>
  <thead><tr><th>指标</th><th>首版 <code>loli_web.glb</code></th><th>现行 <code>loli_web.glb</code></th></tr></thead>
  <tbody>
    <tr><td>体积</td><td>9,998,480 字节</td><td>14,372,420 字节</td></tr>
    <tr><td>节点 / 网格 / 图元</td><td>51 / 27 / 27</td><td>29 / 1 / 1</td></tr>
    <tr><td>三角形 / 顶点</td><td>257,632 / 130,652</td><td>199,951 / 210,675</td></tr>
    <tr><td>材质</td><td><code>LoliVertexColor</code>（顶点色，无贴图）</td><td><code>Material_0</code>（基础色贴图 + 法线贴图）</td></tr>
    <tr><td>关节数</td><td>23</td><td>27（新增 <code>upperLegL/R</code>、<code>lowerLegL/R</code>）</td></tr>
    <tr><td>形态键</td><td><code>Part_0</code>、<code>Part_1</code> 有 <code>blink</code>；<code>Part_5</code> 有 <code>smile</code></td><td>唯一网格 <code>Mesh_0</code> 同时带 <code>blink</code>、<code>smile</code></td></tr>
    <tr><td>贴图</td><td>0 张</td><td>2048×2048 基础色（784,508 字节 JPEG）、1024×1024 法线（76,298 字节 JPEG）</td></tr>
    <tr><td>包围盒高度（Y）</td><td>0 ~ 1.4576</td><td>0 ~ 1.1613</td></tr>
  </tbody>
</table>
<p>现行版的包围盒 X 范围是 -0.2497 ~ 0.2892、Z 范围 -0.1874 ~ 0.1482，与高模 <code>new_model</code> 的 -0.2498 ~ 0.2892 / -0.1869 ~ 0.1479 几乎逐位一致——减面只动了拓扑，没有动轮廓。三角形从 1,999,512 降到 199,951，正好约 10:1；顶点反而从 1,248,045 升到 210,675 的相对比例更高，因为蒙皮与形态键要求按权重/形状拆开了部分顶点，同时高模里大量冗余顶点被合并。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>制作流水线</h3>
<table>
  <thead><tr><th>阶段</th><th>输入</th><th>输出</th><th>关键做法</th></tr></thead>
  <tbody>
    <tr><td>1. 标定</td><td>三视图 <code>lololo_threeview.png</code></td><td><code>anchors.md</code></td><td>正/侧/背三视 A 级可量测；所有尺寸标注为「推测」，1 unit = 1 m</td></tr>
    <tr><td>2. 程序化建模</td><td><code>anchors.md</code></td><td><code>build_character.py</code>（已不在仓库）→ <code>character.glb</code></td><td>Blender 5.3 无头 <code>blender -b --python</code>；基本体 + 曲线；全部 pivot 局部坐标直接 <code>ob.parent =</code></td></tr>
    <tr><td>3. 中间验证</td><td><code>character.glb</code></td><td><code>versions/*.stl</code>、<code>modeling/shots</code></td><td>正/侧/背/3-4 验收截图与 GLB JSON 校验（19 个 pivot 是否齐全）</td></tr>
    <tr><td>4. 骨骼绑定</td><td><code>character.glb</code> 分件</td><td><code>loli_web.glb</code> 首版</td><td>23 根骨骼蒙皮，顶点色材质，单网格 <code>Part_n</code> 保留 <code>blink</code>/<code>smile</code></td></tr>
    <tr><td>5. 高模重建</td><td><code>new_model</code> 高模（约 200 万面）</td><td><code>loli_web.glb</code> 现行版</td><td>减面到 199,951 面；骨架扩到 27 根（大腿/小腿）；权重体素平滑；烘焙 2048² 基础色 + 1024² 法线</td></tr>
  </tbody>
</table>

<h3>设计参考锚点（来自 <code>anchors.md</code>）</h3>
<p>全部尺寸都是从参考图轮廓上量出来再按 Q 版比例推测的，没有真实身高依据，所以文档里逐条标注「推测」。头身比约 1:2.6，头高 ≈ 0.42，全身高 ≈ 1.10（含猫耳）。</p>
<ul>
  <li><strong>头部</strong>：头宽 ≈ 0.40，脸宽 ≈ 0.30，眼宽 ≈ 0.085 × 2，眼距 ≈ 0.10；猫耳底宽 ≈ 0.13、高 ≈ 0.20；呆毛从头顶向后上方卷曲。</li>
  <li><strong>躯干</strong>：肩宽 ≈ 0.34，腰宽 ≈ 0.26；水手服白底 + 藏青领 + 金绣。</li>
  <li><strong>裙</strong>：百褶，长 ≈ 0.26，A 字外扩，深藏青。</li>
  <li><strong>四肢</strong>：上臂 ≈ 0.20、前臂 ≈ 0.19、手 ≈ 0.08；大腿 ≈ 0.24、小腿 ≈ 0.24、足 ≈ 0.16；短袜 + 深色鞋。</li>
  <li><strong>尾与发</strong>：尾巴从腰后侧伸出，长约 0.45，向上弯曲，深棕；暗棕长发过腰，中分刘海 + 两侧长鬓，侧后方黑色花饰。</li>
</ul>
<p>配色表（从参考图取色，sRGB 近似）：</p>
<table>
  <thead><tr><th>部件</th><th>色值</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>头发 / 猫耳外 / 尾</td><td><code>#4A3A30</code></td><td>暗棕</td></tr>
    <tr><td>发丝高光</td><td><code>#6B5343</code></td><td>提亮</td></tr>
    <tr><td>猫耳内 / 尾尖</td><td><code>#F2E3D0</code></td><td>米白</td></tr>
    <tr><td>肤色</td><td><code>#F6DCC8</code></td><td>白皙</td></tr>
    <tr><td>眼白</td><td><code>#F7F8FB</code></td><td></td></tr>
    <tr><td>虹膜</td><td><code>#8FA6C8</code></td><td>灰蓝</td></tr>
    <tr><td>瞳孔 / 描边</td><td><code>#3A3A4A</code></td><td></td></tr>
    <tr><td>水手服主体</td><td><code>#F4F0E6</code></td><td>奶白</td></tr>
    <tr><td>水手领 / 蝴蝶结 / 裙</td><td><code>#3B4252</code></td><td>藏青</td></tr>
    <tr><td>金刺绣</td><td><code>#C6A15B</code></td><td>金</td></tr>
    <tr><td>花饰</td><td><code>#2E2B33</code></td><td>近黑</td></tr>
    <tr><td>腮红</td><td><code>#E9A7A0</code></td><td>淡粉</td></tr>
  </tbody>
</table>
<p>文档还写明了可信度边界：正面能定五官、服装、蝴蝶结尺寸，侧面能定发长、尾巴走向、耳位，背面能定后发、背部方巾与金边；<strong>动作没有任何参考</strong>，所以所有动态都标注为「程序化推测」——这正是前端动画全部由代码生成而不是动捕/手 K 的由来。</p>

<h3>Pivot 层级（现行 <code>character.glb</code> 实测）</h3>
<p>模型只有平移、没有旋转和缩放（39 个节点里带 <code>rotation</code> 的为 0），结构是 <code>Root</code>（原点）下挂三类：</p>
<ul>
  <li><code>Pivot_Body</code>（平移 0, 0.6, 0）下：<code>Pivot_Arm_L/R</code>（∓0.182, 0.105, 0）、<code>Pivot_Bow</code>（0, 0.055, 0.105）、<code>Pivot_Bow_Back</code>（0, 0.042, -0.1）、<code>Pivot_Head</code>（0, 0.18, 0）→ 其下再挂 <code>Pivot_Ahoge</code>（0.008, 0.36, -0.01）、<code>Pivot_Ear_L/R</code>（∓0.15, 0.34, -0.018）、<code>Pivot_Eye_L/R</code>（∓0.094, 0.112, 0.165）、<code>Pivot_Flower</code>（-0.2, 0.212, 0.112）；<code>Pivot_Skirt</code>（0, -0.08, 0）；<code>Pivot_Tail_1</code>（0.148, 0, -0.095）→ <code>Tail_2</code>（0.025, 0.034, -0.106）→ <code>Tail_3</code>（0.049, 0.048, -0.089）→ <code>Tail_4</code>（0.097, 0.047, -0.025），逐级外探。</li>
  <li><code>Pivot_Leg_L/R</code>（∓0.079, 0.55, 0）直接挂在 <code>Root</code> 下，与 <code>Body</code> 平级——腿是「地面系」的，躯干怎么倾斜都不带动腿根。</li>
  <li><code>Pivot_*</code> 之外还有 19 个同名规则的网格节点（<code>Mesh_Head</code>、<code>Mesh_Arm_L</code>…），每个网格作为对应 pivot 的子节点。</li>
</ul>
<p>把局部平移叠成世界坐标后，关键位置是：<code>Pivot_Head</code> 在 Y 0.78，<code>Pivot_Eye_L</code> 在 (-0.094, 0.892, 0.165)，<code>Pivot_Ear_L</code> 在 (-0.15, 1.12, -0.018)，<code>Pivot_Ahoge</code> 在 (0.008, 1.14, -0.01)，<code>Pivot_Tail_4</code> 已伸到 (0.318, 0.73, -0.315)。整个模型世界包围盒 X -0.3743 ~ 0.3923、Y 0 ~ 1.3381、Z -0.3609 ~ 0.2349，脚底正好落在 Y=0（腿骨 pivot 0.55 加上腿部网格局部最低点 -0.550）。</p>

<h3>素材本身的实测统计</h3>
<table>
  <thead><tr><th>统计项</th><th>数值</th></tr></thead>
  <tbody>
    <tr><td>节点 / 网格 / 图元</td><td>39 个节点（1 Root + 19 Pivot + 19 Mesh）/ 19 网格 / 81 图元</td></tr>
    <tr><td>三角形 / 顶点</td><td>116,018 / 59,874</td></tr>
    <tr><td>材质</td><td>31 个，全部为无贴图纯色 PBR（<code>metallic 0</code>，<code>roughness</code> 0.32 ~ 0.9，<code>doubleSided: true</code>）</td></tr>
    <tr><td>像素贴图 / 骨骼 / 动画</td><td>0 张 / 0 根 / 0 段</td></tr>
    <tr><td>最重的部件</td><td><code>Mesh_Head</code> 32,482 三角形（9 个图元，含头发与五官）；其次 <code>Mesh_Body</code> 15,924、<code>Mesh_Arm_L/R</code> 各 8,576、<code>Mesh_Leg_L/R</code> 各 8,220、<code>Mesh_Flower</code> 7,692</td></tr>
    <tr><td>最轻的部件</td><td><code>Mesh_Tail_1</code> 556 三角形；<code>Tail_2..4</code> 各 612</td></tr>
  </tbody>
</table>
<p>与最初的导出日志（<code>.workbuddy/memory/2026-12-17.md</code> 记录了首版 1.7 MB、101 节点、82 网格、14 个命名 pivot）相比，现在文件里的节点和网格都更少、pivot 是 19 个——说明首版之后又做过一次合并/重导出。本文所有数字都以当前文件实测为准。工作日志里还留了一条对照：12-18 那次重跑导出的 <code>character.glb</code> 是 1.68 MB，而现在磁盘上是 2,064,716 字节（约 1.97 MiB），同样是后来又改过的结果。</p>

<h2>原理拆解</h2>

<h3>1. 一切坐标都是 pivot 局部坐标</h3>
<p>程序化建模最常翻车的不是形状，而是坐标系。Blender 里直接用 <code>bpy</code> 摆基本体时，物体创建在光标处、父级矩阵还没更新、<code>location</code> 在不同上下文里代表世界坐标还是父级局部坐标并不总是一致。早期版本正因为在「世界坐标」和「局部坐标」之间混着用，导出后零件像爆炸一样四散——每个部件都在自己以为正确的位置，合起来完全对不上。</p>
<p>之后的规则收紧成一条：<strong>每个部件先按最终形状在原点建好，再挑一个 pivot 位置，把部件的所有顶点直接写到 pivot 的局部坐标系里，然后 <code>ob.parent = pivot_obj</code>，且不保留父级逆矩阵</strong>。这样网格顶点的局部坐标就是「相对 pivot 的偏移」，pivot 的 <code>location</code> 是「相对父 pivot 的偏移」。前面实测的层级就是这条规则的结果：<code>Pivot_Eye_L</code> 的平移 (-0.094, 0.112, 0.165)（右眼是镜像的 0.0935, 0.1115, 0.1646）是相对 <code>Pivot_Head</code> 的，而它的网格顶点范围是 ±0.07 左右——一只 0.14 宽的眼睛挂在离头中心 0.094 的位置，数字自洽。导出成 glTF 之后，每个节点只剩一个 <code>translation</code>，39 个节点里带 <code>rotation</code> 或 <code>scale</code> 的一个都没有，这也让前端排查问题非常容易。</p>

<h3>2. 坐标约定：Blender 朝 -Y，glTF 朝 +Z</h3>
<p>Blender 里角色面朝 -Y（这样正视时看到的是正脸），glTF 导出勾选 <code>export_yup=True</code> 后 Y 轴向上，原来的 -Y 被映射为 +Z，也就是「面向相机」。这条约定有两个直接后果：其一，面部特征（眼睛、眉毛、睫毛、嘴、腮红）都位于 <code>Y &lt; 0</code> 的那一侧，可以靠 <code>Y</code> 阈值把「脸」和「后脑勺」分开；其二，验收渲染用的相机固定在 <code>(0, 0.68, 2.85)</code>、<code>lookAt(0, 0.62, 0)</code>，从这个机位看到的左右与最终网页里一致（在网页端 three.js 的模型空间里，+X 是角色左手 / 屏幕右，正好与 Blender 导出后的 X 方向对上）。</p>

<h3>3. 五官分件：用椭圆阈值把面片从头部网格里「认」出来</h3>
<p>头部是一个大球加头发壳，五官（眼球、虹膜、瞳孔、上下睫毛、眉毛、嘴、腮红、鼻影）是贴在脸前的独立小面片。程序化生成时没法靠视觉选中面，而是用坐标阈值识别特征区：只取 <code>Y &lt; -0.05</code>（脸的正面一侧）的顶点，再用一个椭圆方程判定是否落在左眼区域：</p>
<blockquote><code>((X - ecx) / 0.0158)² + ((Z - icz) / 0.0170)² &lt; 1.0</code>，其中 <code>ecx = 0.0718</code>、<code>icz = 0.7853</code></blockquote>
<p>这是一个落在 XZ 平面上的椭圆：半宽 0.0158、半高 0.0170，中心在 (0.0718, 0.7853)，偏横向（宽高比约 0.93），符合 Q 版圆眼的形状。右眼取 X 的镜像即可。识别出来的顶点属于眼睛分组，归到 <code>Pivot_Eye_L / R</code> 下，在 <code>character.glb</code> 里合并成 7 个图元、2,112 个三角形，材质依次是 <code>Eye_White</code>、<code>Iris_Limbal_Grey</code>、<code>Iris_CoolGreyBlue</code>、<code>Iris_Lower_Reflection</code>、<code>Pupil_DeepBlue</code>、<code>Lash_Dark</code>、<code>Lash_Lower_Soft</code>——三层虹膜（角膜缘灰环、灰蓝主色、下缘反光）叠在瞳孔上，是 Q 版眼睛显得通透的原因。而 <code>Mesh_Head</code> 的 9 个图元里除了 <code>Skin_Peach</code> 与 <code>Hair_Auburn</code>，还有 <code>Brow_Dark</code>、<code>Skin_Nose_Shadow</code>、<code>Mouth_RoseBrown</code>、<code>Lip_Light</code>、<code>Blush_Outer</code>、<code>Blush_Inner_Soft</code> 与 <code>Lash_Dark</code>：<strong>眉毛、嘴、腮红、鼻影都挂在 Head 下，不在眼睛 pivot 里</strong>。这样眨眼用 pivot 的 <code>scale.y</code> 压扁时，被压扁的只有眼睛分组里的眼白、虹膜、瞳孔与上下睫毛，眉毛、嘴、腮红与鼻影留在 Head 下完全不受影响（Head 的图元里同样有一份 <code>Lash_Dark</code>，属不随眨眼变形的部分）——12-17 的工作日志专门记了这条修正（「眉毛/睫毛挂 Head 下，避免被压扁」）。到 <code>loli_web.glb</code> 阶段眨眼改成了形态键 <code>blink</code>，旧的 pivot 缩放方案退役。</p>

<h3>4. 头发网格：从深度图「挤出」发束</h3>
<p>头发不是手工雕刻的，而是从头部加刘海区域的顶点生成一张深度图再反向重建成壳。实现逻辑是：</p>
<ul>
  <li>取目标区域的表面采样点，把顶点位置投影到 (X, Z) 平面得到二维网格；</li>
  <li>每个网格单元的最「靠外」的 Y 值作为深度（Blender 空间里朝外是 -Y，所以取最小值 <code>min Y</code>）；</li>
  <li>深度图里会留下空洞（被鼻子、耳朵等结构遮挡的格子），用一个迭代扩散填充：每个空单元格取其 8 邻域已知值的平均，最多迭代 <strong>600 次</strong>直到没有空洞；</li>
  <li>再用两次高斯模糊（半径 <strong>R = 30</strong>）做尺度分离：模糊量小的一次给出基础头型、模糊量大的一次给出大起伏，两者相减得到发束细节，叠加回深度图；</li>
  <li>最后把每个格子的 (X, Z, depth + 偏移) 重新连成四边形面片并法线化，得到贴着头的头发壳。</li>
</ul>
<p>这样做的好处是头发永远贴合头型、不会穿模，而且可以直接按 X 符号把左右鬓发分给 <code>hairL / hairR</code> 两组骨骼（<code>loli_web.glb</code> 里 <code>hairL</code> / <code>hairR</code> 分别影响 86,396 与 92,106 个顶点，是除胸腔外权重覆盖最大的两根骨），前端的次级摆动才有东西可晃。</p>

<h3>5. 权重体素平滑：把拉伸三角形从 2120 降到 0</h3>
<p>高模减面后直接自动权重，在关节附近会产生「同一小片区域里一半顶点跟 A 骨、另一半跟 B 骨」的硬边，形变时表现为被拉长的尖刺三角形。统计口径下的「拉伸三角形」数量是 <strong>2120</strong>。解决办法不是手工刷权重，而是体素空间平滑：</p>
<ol>
  <li>把模型放进均匀体素网格，单元边长 <code>CELL = 0.032</code>（模型高约 1.16，即纵向约 36 格）；</li>
  <li>每个顶点把它对 4 根骨骼的权重累加到所在体素；</li>
  <li>每个体素求出平均权重向量并归一化，没有顶点的体素标记为空；</li>
  <li>对每个顶点的权重，用所在体素中心做<strong>三线性插值</strong>从 8 个邻接体素（空体素跳过并重新归一化）取平滑值；</li>
  <li>与原始权重做混合：<code>新权重 = 0.45 × 原始 + 0.55 × 平滑</code>；</li>
  <li>整个流程迭代 <strong>7 次</strong>，每轮之后把权重限制回 4 个影响并归一化（glTF <code>JOINTS_0</code> / <code>WEIGHTS_0</code> 只有 4 个槽位）。</li>
</ol>
<p>为什么要混 45% 原始权重而不是全部替换：体素平滑会把小部件（手指、鞋带、花饰）的硬绑定抹成一片模糊，保留近一半原始权重才能让「该硬的地方硬」。7 次迭代是在「足够平滑」和「不把权重扩散到不该去的部位」之间的折中，结果是拉伸三角形 2120 → <strong>0</strong>。这条规则也解释了实测权重表里一个有趣的现象：<code>chest</code> 影响了 105,004 个顶点，但平均权重只有 0.198——大面积「轻度跟随」正是体素平滑的特征。</p>

<h3>6. 两种几何方案：纯色分件 vs 单网格贴图</h3>
<p><code>character.glb</code> 走的是「分件 + 纯色材质」：19 个网格、31 个材质，每个材质只有 <code>baseColorFactor</code>，靠顶点密度和分件边界表现细节，没有贴图。它的优点是文件只有 2 MB、移动端解码零成本、每个部件都能单独摆动（pivot 方案）；缺点是大量细节（眼睛高光、金线刺绣、格纹、裙褶阴影）只能靠模型密度堆出来，于是到 116,018 面时仍然显得「平」，而且 81 个图元 = 81 次绘制调用。</p>
<p><code>loli_web.glb</code> 改走「单网格 + 烘焙贴图」：从 <code>new_model</code> 的 200 万面高模减到 199,951 面，全部合并成 1 个网格、1 个材质、1 个图元，细节压进两张 JPEG——2048×2048 基础色负责颜色、纹样与腮红，1024×1024 法线负责褶皱纹路。贴图用 JPEG 而不是 PNG，基础色 2048² 只有 784,508 字节、法线 1024² 只有 76,298 字节，两者合计不到 0.9 MB；剩下的 13 MB 全是 21 万顶点的位置/法线/UV/骨骼索引/权重与两个形态键。减面到这个量级仍然偏重，但换来的是稳定的轮廓、完整的蒙皮和能用形态键做眨眼与微笑。</p>

<h3>7. 验证方法</h3>
<ul>
  <li><strong>结构校验</strong>：Blender 重跑导出后读 GLB 的 JSON，逐个数 <code>Pivot_*</code> 节点，确认 19 个全在，防止某次改动让整条分支消失。</li>
  <li><strong>世界包围盒校验</strong>：把每个节点平移累乘，逐图元用 <code>accessor.min/max</code> 变换 8 个角点求并集，确认脚底在 Y = 0、头顶高度符合预期、减面前的 <code>new_model</code> 与减面后的 <code>loli_web</code> 包围盒一致。这是判断「减面有没有伤到轮廓」最便宜的自动化手段。</li>
  <li><strong>渲染校验</strong>：正/侧/背/3-4 四个机位出图对照三视图，再由前端 <code>VRoidViewer</code> 的 <code>window.__VRoidViewer.snapshot()</code>（仅开发环境）在真实 WebGL 管线里截图确认。</li>
  <li><strong>运行时校验</strong>：<code>vue-tsc --build</code> 与 <code>vite build</code> 通过、产物 GLB 带 hash、<code>character-BSjoBxvb.glb</code> 这类命名出现在 <code>dist</code> 中。</li>
</ul>

<h2>代码讲解</h2>

<h3>1. 读 GLB 头与 JSON chunk（Node 脚本，实际运行过）</h3>
<p>glTF 二进制格式的开头是 12 字节头（magic <code>glTF</code>、版本、总长度），后面是若干「4 字节长度 + 4 字节类型 + 数据」的 chunk；第一个 chunk 永远是 JSON。不需要任何依赖，几十行就能把元数据全部拿出来——本文所有统计数字都出自这个脚本：</p>
<pre><code class="language-js">const buf = fs.readFileSync(file)
const version = buf.readUInt32LE(4)
const totalLen = buf.readUInt32LE(8)
let off = 12
let json = null
const chunks = []
while (off &lt; totalLen) {
  const len = buf.readUInt32LE(off)
  const type = buf.toString('ascii', off + 4, off + 8)
  chunks.push({ type, len })
  if (type === 'JSON') json = JSON.parse(buf.toString('utf8', off + 8, off + 8 + len))
  off += 8 + len
}
const g = json
const out = {
  bytes: buf.length,
  generator: g.asset &amp;&amp; g.asset.generator,
  nodes: (g.nodes || []).length,
  meshes: (g.meshes || []).length,
  images: (g.images || []).length,
  animations: (g.animations || []).length,
  extensionsUsed: g.extensionsUsed || [],
}</code></pre>
<p>对 <code>loli_web.glb</code> 运行后得到的关键字段：<code>generator: "Khronos glTF Blender I/O v5.3.43"</code>、<code>nodes: 29</code>、<code>meshes: 1</code>、<code>skins: [{ name: "Rig", joints: 27 }]</code>、<code>animations: 0</code>、<code>extensionsUsed: []</code>。没有扩展意味着它不依赖任何压缩或特殊扩展，原生 <code>GLTFLoader</code> 就能读。</p>

<h3>2. 三角形数、形态键与贴图尺寸</h3>
<p>三角形数不能看网格数量，要从图元的索引访问器算：有 <code>indices</code> 时等于 <code>accessors[indices].count / 3</code>；形态键的名字则在 <code>meshes[i].extras.targetNames</code> 里；JPEG 的尺寸要自己扫 SOF 段。这一段把三个数字一次算清：</p>
<pre><code class="language-js">let tris = 0, verts = 0, prims = 0
for (const m of g.meshes || []) {
  for (const p of m.primitives || []) {
    prims++
    const posAcc = g.accessors[p.attributes.POSITION]
    if (posAcc) verts += posAcc.count
    if (p.indices !== undefined) tris += g.accessors[p.indices].count / 3
    else if (posAcc) tris += posAcc.count / 3
  }
}
// 形态键名：meshes[0].extras.targetNames = ["blink", "smile"]
function jpegSize(b) {
  let i = 2
  while (i &lt; b.length) {
    if (b[i] !== 0xFF) { i++; continue }
    const m = b[i + 1]
    const len = b.readUInt16BE(i + 2)
    if (m &gt;= 0xC0 &amp;&amp; m &lt;= 0xCF &amp;&amp; m !== 0xC4 &amp;&amp; m !== 0xC8 &amp;&amp; m !== 0xCC) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }
    }
    i += 2 + len
  }
  return null
}</code></pre>
<p>得到 <code>primitives: 1</code>、<code>triangles: 199951</code>、<code>vertices: 210675</code>；两张内嵌图的 <code>bufferView.byteLength</code> 是 76,298 与 784,508，扫 JPEG 头得到 1024×1024 与 2048×2048，材质里 <code>normalTexture</code> 指向小图（1024² 法线）、<code>baseColorTexture</code> 指向大图（2048² 基础色），<code>roughnessFactor</code> 0.88、<code>metallicFactor</code> 0。同一段代码跑在首版上得到 <code>meshes: 27</code>、<code>triangles: 257632</code>、<code>images: []</code>，跑在 <code>new_model</code> 上得到 <code>triangles: 1999512</code>、3 张 JPEG、1 个图元。</p>

<h3>3. 用世界矩阵复核 pivot 与脚底落点</h3>
<p>pivot 是否存在、位置对不对，同样可以脚本化：沿 <code>children</code> 递归把父矩阵乘上子节点 TRS，得到每个节点的世界矩阵，再把每个图元包围盒的 8 个角点变换到世界空间求并集。对 <code>character.glb</code> 的输出是：所有节点只有平移（<code>rotation</code> 计数为 0）、世界包围盒 <code>[-0.3743, 0, -0.3609] ~ [0.3923, 1.3381, 0.2349]</code>，<code>Pivot_Leg_L</code> 在 <code>(-0.079, 0.55, 0)</code> 而 <code>Mesh_Leg_L</code> 局部最低 Y 为 <code>-0.550</code>，两者相加恰好是 0——脚底落在原点平面，这是验收「角色站在地上」的硬指标。</p>
<pre><code class="language-js">function trs(n) {
  // 只有平移与等比/非等比缩放时：先缩放，再写平移；本模型 rotation 为空
  const t = n.translation || [0, 0, 0]
  const s = n.scale || [1, 1, 1]
  return [s[0], 0, 0, 0, 0, s[1], 0, 0, 0, 0, s[2], 0, t[0], t[1], t[2], 1]
}
function xf(m, p) {
  return [
    m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
    m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
  ]
}
// 对每个节点：world = mul(parentWorld, trs(node))
// 对每个图元：遍历 accessor.min / max 的 8 个角点 → xf(world, corner) → 并入全局包围盒</code></pre>
<p>这段检查还顺手给出了头部尺寸：<code>Mesh_Head</code> 的 9 个图元合起来局部宽 0.494、高 0.597（含头发），挂在世界 Y 0.78 的 <code>Pivot_Head</code> 上，头顶到 1.166；<code>Mesh_Ear_L</code> 局部尺寸 0.14 × 0.203 × 0.065，对照锚点的耳底宽 0.13、高 0.20；<code>Mesh_Body</code> 宽 0.324 对照锚点肩宽 0.34。三个关键尺寸都在锚点的 5%~10% 以内。</p>

<h3>4. 五官特征区的椭圆阈值（实现逻辑，脚本不在仓库）</h3>
<p>下面是按日志整理的分件判定逻辑，不是可运行的脚本原文；常量来自建模过程记录（左眼中心 <code>ecx = 0.0718</code>、<code>icz = 0.7853</code>，半轴 0.0158 / 0.0170，正面阈值 <code>Y &lt; -0.05</code>）。实际使用时它同时决定「哪些顶点组成眼白/虹膜/瞳孔的基底网格」，而睫毛、眉毛、嘴、腮红、鼻影则是另外按各自的小椭圆生成的独立面片：</p>
<pre><code class="language-py">EYE_ECX = 0.0718      # 左眼中心 X
EYE_ICZ = 0.7853      # 左眼中心 Z
EYE_RX  = 0.0158      # 椭圆半宽（X 方向）
EYE_RZ  = 0.0170      # 椭圆半高（Z 方向）
FACE_Y  = -0.05       # Blender 空间：负 Y 才是脸的正面

def in_left_eye_region(x, y, z):
    if y &gt;= FACE_Y:
        return False
    return ((x - EYE_ECX) / EYE_RX) ** 2 + ((z - EYE_ICZ) / EYE_RZ) ** 2 &lt; 1.0

def in_right_eye_region(x, y, z):
    return in_left_eye_region(-x, y, z)   # 关于 X 镜像

# 选中的顶点按 pivot 局部坐标写入 Mesh_Eye_L / Mesh_Eye_R，
# 再赋值 eye.parent = pivot_eye_l / pivot_eye_r（Blender 朝向 -Y，导出后为 +Z 正脸）
</code></pre>
<p>后续更新：现行 <code>loli_web.glb</code> 里已不存在 <code>Pivot_Eye_*</code>，眨眼由高模烘焙阶段生成的 <code>blink</code> 形态键完成（形态键的面部位移向量只改变眼睑区域顶点），旧的 pivot 缩放方案只保留在 <code>character.glb</code> 阶段。</p>

<h3>5. 头发深度图重建（实现逻辑）</h3>
<pre><code class="language-py"># 1) 投影采样：把目标区域表面点投到 (X, Z)，每格取最小 Y（Blender 中朝外为 -Y）
depth = {}
for (x, y, z) in sample_surface(head_region):
    key = cell_of(x, z)
    depth[key] = min(depth.get(key, +INF), y)

# 2) 补洞：每个空单元格取 8 邻域已知值的平均，最多 600 轮
for iteration in range(600):
    holes = [k for k in grid if k not in depth]
    if not holes:
        break
    updates = {k: mean8(depth, k) for k in holes if has_any_neighbor(depth, k)}
    depth.update(updates)

# 3) 两次高斯模糊做尺度分离：R = 30
base   = gaussian_blur(depth, radius=30)   # 基础头型
detail = gaussian_blur(depth, radius=30) - base   # 发束细节（实现上为不同核/两阶段）
height = base + detail

# 4) 回投影成网格：每格 (x, z, height + offset) 连成四边形，按 X 符号分组
#    x &gt; 0 的顶点归属 hairL，x &lt; 0 归属 hairR（最终对应 loli_web 的 hairL / hairR 骨骼）
</code></pre>
<p>注意第 3 步在日志里的表述是「两次高斯模糊 R=30 分离基础形状与细节」，这里的 <code>base / detail</code> 是按其语义写的示意——脚本原文已不在仓库，无法逐行核对两次模糊的具体核宽与叠加系数。能确定的量化事实是：补洞上限 600 轮、高斯半径 30、生成结果按左右分为 <code>hairL / hairR</code> 两组并各自贡献约 8.6 万 / 9.2 万个蒙皮顶点。</p>

<h3>6. 权重体素平滑（实现逻辑）</h3>
<pre><code class="language-py">CELL = 0.032          # 体素边长（模型高约 1.16 → 纵向约 36 格）
ITER = 7              # 迭代次数
KEEP = 0.45           # 每轮与原始权重混合：0.45 原始 + 0.55 平滑

original = {v: top4(weights[v]) for v in vertices}

for it in range(ITER):
    # a) 顶点权重累加到所在体素
    acc, cnt = {}, {}
    for v in vertices:
        c = voxel_of(pos[v], CELL)
        acc[c] += weights[v]; cnt[c] += 1
    # b) 每个非空体素的平均权重并归一化
    avg = {c: normalize(acc[c] / cnt[c]) for c in acc}
    # c) 对每个顶点做三线性插值（8 个邻接体素，空体素跳过并重新归一化）
    smoothed = {v: trilinear(avg, pos[v], CELL) for v in vertices}
    # d) 混合 + 限制最多 4 个影响 + 归一化（对应 glTF JOINTS_0 / WEIGHTS_0 的 4 槽）
    weights = {v: keep_top4(normalize(KEEP * original[v] + (1 - KEEP) * smoothed[v]))
               for v in vertices}
</code></pre>
<p>这段伪代码与最终 GLB 的权重分布一致：<code>loli_web.glb</code> 的 <code>WEIGHTS_0</code> 里，受影响顶点数超过 100,000 的骨骼是 <code>chest</code>（105,004，平均权重 0.198），而腿部四根骨是硬绑定（平均权重 0.85~0.97、最大 1.0）——前者被体素平滑扩散成大面积轻度跟随，后者因为周围没有别的骨骼竞争而保持原位。平滑前后拉伸三角形 2120 → 0 是在同一套统计口径下得到的。</p>

<h3>7. 导出与骨架约定（实现逻辑）</h3>
<p>最后的导出约定只有几条，但每条都踩过坑：</p>
<pre><code class="language-py"># Blender 端（示意）：所有部件在 pivot 局部坐标里建好之后
for ob, pivot_name in parts:
    pivot = pivots[pivot_name]
    ob.parent = pivot            # 直接赋父级；不要保留父级逆矩阵，否则会多出一次反向平移
    # 顶点已直接写在 pivot 局部坐标里，ob.location 保持 (0, 0, 0)

# 导出 GLB：朝上轴转换把 Blender 的 -Y 映射成 glTF 的 +Z（面向相机）
bpy.ops.export_scene.gltf(
    filepath=GLB_OUT,            # src/assets/3D/character.glb
    export_format='GLB',
    export_yup=True,
)

# 验收相机：与网页端取景方向一致
camera.location = (0, 0.68, 2.85)
look_at(camera, (0, 0.62, 0))
</code></pre>
<p>这里 <code>GLB_OUT</code> 在 12-18 的整理里被改成「<code>modeling/</code> 的上一级目录」，也就是 <code>src/assets/3D/character.glb</code>，这样脚本整体移进 <code>src/assets/3D/modeling/</code> 后仍可无头重跑；而导出后得到的 19 个 <code>Pivot_*</code>、全部纯平移、脚底 Y=0，正是前面第 3 步脚本逐条验证过的东西。现行 <code>loli_web.glb</code> 的骨架则在这套命名基础上升级：<code>root → hips → { skirt, spine → chest → { neck → head → { earL, earR, hairL, hairR }, ribbon, upperArmL → lowerArmL → handL, upperArmR → lowerArmR → handR, tail1 → … → tail5 }, upperLegL → lowerLegL, upperLegR → lowerLegR }</code>，共 27 个关节，和前端 <code>VRoidViewer.vue</code> 里的 <code>BONE_NAMES</code> 白名单一一对应。</p>

<h3>8. 经验与教训</h3>
<ul>
  <li><strong>坐标只用一种</strong>：要么全用世界坐标，要么全用 pivot 局部坐标。混用的代价是整只角色「爆炸」，排查成本远高于一开始就多写一个坐标转换函数。</li>
  <li><strong>先定验收指标再动手</strong>：脚底 Y=0、头顶高度、19 个 pivot、包围盒范围、拉伸三角形数——有了这些可脚本化的数字，每次重跑 Blender 都知道「这次改坏了没有」。</li>
  <li><strong>高模和低模各司其职</strong>：高模（200 万面、70 MB）只做一次，用来烘焙贴图和做权重平滑的参照；线上版减到 20 万面、14 MB，并且包围盒与高模逐位一致。</li>
  <li><strong>贴图尺寸按屏幕大小分配</strong>：基础色 2048²、法线 1024² 并用 JPEG 压缩；页脚画布只有 280×320，再高的分辨率也看不出来。</li>
  <li><strong>减面后一定要重建权重</strong>：体素平滑比手工修权重便宜得多，但混合系数、迭代次数和体素边长必须量化记录（0.45 / 7 / 0.032），否则下次没法复现。</li>
  <li><strong>不用为 Q 版角色省骨骼</strong>：从 23 根扩到 27 根（加上大腿、小腿）之后，「踢腿」才成立；新加的 4 根腿骨在权重里只占约 1.6 万条有效影响（3,259 + 4,617 + 2,955 + 5,012），换来的是一个完整的交互动作。</li>
</ul>`;export{e as default};
