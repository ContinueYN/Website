const e=`<p>一直想写一个不依赖引擎和素材的屏保：整个程序只链接系统自带的 <code>opengl32</code>、<code>gdi32</code>、<code>user32</code>，不用 GLUT、GLFW、GLEW，不用着色器，也不用一张纹理。aurora-snowfall-screensaver 就是这样一个极夜主题的 Windows 屏幕保护程序，全部逻辑都收在一个 2000 行出头的 <code>src/main.cpp</code> 里：Win32 负责窗口与屏保参数，OpenGL 1.1 固定管线负责把一个会动的北极夜空画出来。</p>

<h2>实现效果</h2>

<h3>画面：从一张草稿转译出来的极夜</h3>
<p>构图来自一张手绘草稿：草稿里的红线变成位于高度 35.5% 的雪线（<code>kHorizon = 0.355f</code>），上方红框变成极光区域，左侧黑线以左是冰崖，六角星换成会飘落、旋转的六芒雪花。成片画面由这些元素叠加而成：</p>
<ul>
  <li><strong>星空</strong>：533 颗星——270 颗普通星（冷白、纯白、暖白三种色调，6.5% 的概率升级成带十字星芒的亮星）、250 颗沿正弦中心线做高斯分布的银河带暗星、13 颗位于极光下方的主星。每颗星按自己的相位和速度做尺寸与透明度脉动，带 <code>flare</code> 的亮星会画出两条旋转过的十字光线。</li>
  <li><strong>极光</strong>：5 层参数化帘幕叠加，从宽而淡的紫色薄纱到窄而亮的绿色、青色核心。每层由两条低频正弦决定底边起伏、一条高频正弦做细抖，高度做呼吸，帘面明暗由三阶谐波加一列尖锐的竖向光柱调制；帘幕下方另有 82 条向上渐隐的竖向光线，和一块叠在雪面上沿的柔光。</li>
  <li><strong>冰崖、冰柱与冰锥</strong>：左侧冰川约占 26% 画面宽，顶部是 18 个控制点的折线；崖体由两段半透明条带从崖顶渐变到雪面，内部叠了折面三角形、2.2px 轮廓光与裂纹；6 根冰柱从崖体长出，每根四个三角形组成左右两个受光不同的折面；14 根冰锥的顶端直接用 <code>glacierTopAt()</code> 在折线上采样。</li>
  <li><strong>雪原</strong>：6 层起伏雪丘（每层 180 段，带轮廓线与 4 条极淡风纹）、一条带高斯隆起的近景雪堆、250 个随相位闪烁的反光点（编号为 23 的倍数时会在最亮瞬间画出旋转小十字）、两条贴地雾带。</li>
  <li><strong>雪花</strong>：158 片，深度决定半径、速度、横摆幅度与透明度；半径小于 3.4 的远景雪花退化成光点，其余用 <code>GL_LINES</code> 画 6 条主枝，半径不小于 8 的近景雪花再补三段侧枝、端部小叉和六边形中心。</li>
  <li><strong>收尾</strong>：最后一层极淡的四边暗角把所有元素压进夜色。</li>
</ul>

<h3>四种运行方式</h3>
<table>
  <thead><tr><th>参数</th><th>行为</th><th>退出方式</th></tr></thead>
  <tbody>
    <tr><td><code>/s</code>（也接受 <code>-s</code>、<code>--screensaver</code>）</td><td>取光标所在显示器的全屏矩形，<code>WS_POPUP</code> + <code>WS_EX_TOPMOST</code>，隐藏鼠标指针</td><td>鼠标位移超过 14 像素，或按下任意鼠标键</td></tr>
    <tr><td><code>/w</code>（<code>-w</code>、<code>--windowed</code>）</td><td>普通窗口预览，目标 1600×900，不超过工作区的 88%，居中显示，最小尺寸 640×360</td><td>窗口关闭按钮</td></tr>
    <tr><td><code>/c</code>（<code>-c</code>、<code>--config</code>、<code>/c:…</code>）</td><td>弹出 <code>MessageBoxW</code> 说明对话框，不创建窗口</td><td>点击「确定」</td></tr>
    <tr><td><code>/p &lt;hwnd&gt;</code> 或 <code>/p:&lt;hwnd&gt;</code></td><td>「屏幕保护程序设置」里的小预览：以 <code>WS_CHILD</code> 嵌入父窗口，尺寸取父窗口客户区</td><td>父窗口销毁时一并结束</td></tr>
  </tbody>
</table>
<p>两点说明：全屏模式只覆盖光标所在的那一台显示器（<code>MonitorFromPoint(cursorPos, MONITOR_DEFAULTTOPRIMARY)</code>），没有做多屏拼接；运行期间屏蔽 <code>SC_SCREENSAVE</code> 与 <code>SC_MONITORPOWER</code>，避免屏保被系统再次息屏打断。另外，为保证启动瞬间鼠标震动不被误判为唤醒，<code>/s</code> 模式在启动后的 900 毫秒内忽略鼠标移动；按 README 的说明，这一版去掉了 Esc、F11、Space 等键盘交互，代码里也确实没有任何键盘消息处理。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>选型一览</h3>
<table>
  <thead><tr><th>维度</th><th>做法</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>语言与标准</td><td>C++17，单翻译单元</td><td><code>std::vector</code>、<code>std::string</code>、<code>&lt;cmath&gt;</code> 之外几乎没有额外依赖</td></tr>
    <tr><td>窗口</td><td>Win32 原生 <code>WNDCLASSEXW</code> + 自定义 <code>WndProc</code></td><td>不使用 <code>ScreenSaverProc</code>，自己解析命令行，三种窗口形态复用一套消息处理</td></tr>
    <tr><td>渲染</td><td>OpenGL 1.1 固定管线 + WGL</td><td>无着色器、无 VBO、无纹理，所有几何在启动时由随机数或常量表生成</td></tr>
    <tr><td>图元</td><td>点 / 线 / 线带 / 三角形条带 / 三角形 / 三角扇 / 四边形</td><td>星点、雪点、反光用点；雪花、星芒、光柱、裂纹用线；帘幕、雪丘、冰面用条带与三角形</td></tr>
    <tr><td>混合</td><td>加法混合与 Alpha 混合交替</td><td><code>GL_SRC_ALPHA, GL_ONE</code> 给星空、极光、反光；<code>GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA</code> 给雪、冰、雾、暗角</td></tr>
    <tr><td>投影</td><td><code>glOrtho(0, w, 0, h, -1, 1)</code></td><td>场景固定 900 单位高，宽度 = 900 × 窗口宽高比；左下角为原点</td></tr>
    <tr><td>随机</td><td>xorshift32 + 固定种子 <code>0xA17B0A5u</code></td><td>每次启动的星图、雪花布局完全一致，画面像设计过的而不是随机的</td></tr>
    <tr><td>计时</td><td><code>QueryPerformanceCounter</code></td><td>每帧 <code>dt</code> 夹在 0–0.05 秒；优先用 <code>wglSwapIntervalEXT</code> 开垂直同步，不支持时退回 <code>Sleep(6)</code></td></tr>
    <tr><td>构建</td><td>MinGW 静态链接 / CMake</td><td><code>-static -static-libgcc -static-libstdc++</code>，产物不依赖 MinGW 运行时 DLL；<code>.scr</code> 就是改了后缀的同一份可执行文件</td></tr>
    <tr><td>图标</td><td><code>tools/make_icon.py</code> 生成</td><td>Pillow 画 1024px 母版（极夜渐变 + 极光带 + 星点 + 六芒雪花 + 圆角遮罩），再导出 16 到 256 共 7 种尺寸</td></tr>
  </tbody>
</table>

<h3>几个设计决定</h3>
<ul>
  <li><strong>单文件的代价与收益</strong>：渲染器、窗口壳、入口都在 <code>main.cpp</code>，读代码不用在十几个文件间跳转；代价是 <code>Renderer</code> 的绘制顺序得手工维护，不能靠引擎的场景图。</li>
  <li><strong>固定高度、可变宽度的场景坐标</strong>：构图参数都按 900 单位高写，<code>renderFrame()</code> 每帧算 <code>sceneW = kSceneH × aspect</code>；冰崖、极光按比例或场景单位定位，雪花与星点用归一化坐标乘以当前宽高，窗口怎么拉伸都不变形。</li>
  <li><strong>能用程序化几何就不引入资源</strong>：星芒、光晕、雪花、冰面高光、雾带、暗角全是公式和图元；唯一的二进制资源是窗口图标，而图标本身也是脚本生成的。</li>
  <li><strong>不用深度测试，用绘制顺序解决遮挡</strong>：<code>glDisable(GL_DEPTH_TEST)</code> 后前后关系由画家算法决定——极光先于冰崖、冰崖先于雪原，于是半透明的冰体能透出极光，雪丘又能自然埋住冰崖底部。</li>
  <li><strong>每帧零分配</strong>：星、雪花、反光点、极光带、冰柱、冰锥都在 <code>Initialize()</code> 里一次生成，<code>Update()</code> 只改字段，所有 <code>drawXxx()</code> 都是 <code>const</code> 成员函数。</li>
  <li><strong>状态有借有还</strong>：每个绘制函数自己设置 <code>glBlendFunc</code>、<code>glLineWidth</code>、<code>glPointSize</code> 并在结束时复位，下一个函数不依赖上一个函数留下的状态。</li>
</ul>

<h2>原理拆解</h2>

<h3>一、两种混合模式，决定画面的质感</h3>
<p>整个场景只用两个混合函数，却对应两种直觉。Alpha 混合 <code>glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA)</code> 的结果是 <code>src·a + dst·(1−a)</code>：新像素按不透明度盖住已有颜色，适合雪丘、冰体、雾、暗角。加法混合 <code>glBlendFunc(GL_SRC_ALPHA, GL_ONE)</code> 的结果是 <code>src·a + dst</code>：新像素只会提亮已有颜色，适合星星、极光、星芒、反光，多层极光重叠处会自然变亮。也正因为极光走加法、冰崖走 Alpha，冰体只是把背后的极光按比例减弱而不是替换颜色，「透过冰看到极光」不需要额外技巧。</p>

<h3>二、正交投影与固定高度场景</h3>
<p>场景是二维构图加手写的「伪透视」：近大远小、近快远慢全由粒子的 <code>depth</code> 决定，所以正交投影就够了——<code>glOrtho(0, w, 0, h, -1, 1)</code>，左下角为原点，y 轴向上。渲染器约定 <code>h = kSceneH = 900</code>，宽度由 <code>renderFrame()</code> 按窗口宽高比算出；16:9 下场景宽 1600 单位。窗口缩放时 <code>WM_SIZE</code> 调用 <code>resizeViewport()</code> 更新 <code>glViewport</code>，下一帧 <code>sceneW</code> 随之变化，所有依赖宽度的构图参数自动适配。</p>

<h3>三、极光帘幕：4 行顶点与三条三角带</h3>
<p>每层极光是 <code>u = −0.045</code> 到 <code>1.045</code>、共 360 段的「布帘」。每一列在垂直方向有 4 个顶点，从下到上依次是：底边（透明）、底边稍上方（最亮）、中段（62% 亮度，颜色开始向 <code>high</code> 过渡）、顶部（7% 亮度）。底边位置是</p>
<blockquote>baseY = base + amp1·sin(2π·freq1·u + 1.55·ph + 0.80·sin(2π·0.83·u − 0.44·ph)) + amp2·sin(2π·freq2·u − 1.08·ph + 1.7·phase) + 0.005·sin(2π·10.3·u + 2.1·ph)</blockquote>
<p>其中 <code>ph = t·speed + phase</code>。第一项里嵌套了一路慢正弦，波形不是刚性平移而是带着扭曲流动；最后一项频率高，负责细抖；第二项锁定的是常数 <code>band.phase</code> 而不是 <code>ph</code>，让各层形态错开。帘幕高度做 0.78–1.0 的呼吸，顶部顶点沿 x 偏移 <code>sin(2π·1.15·u + 0.70·ph) × 0.028·w</code>，形成被风吹斜的帘角。</p>
<p>亮度是最关键的部分：<code>fold = clamp(0.54 + 0.22·n1 + 0.13·n2 + 0.07·n3, 0.10, 1.0)</code> 是三个不同频率正弦叠加出的大褶皱；<code>rayWave = sin(2π·18.5·u + 2.0·ph + 1.6·sin(2π·2.7·u − 0.5·ph))</code> 是一个频率很高、相位本身又被低频正弦调制的波；<code>ridge = pow(0.5 + 0.5·rayWave, 2.4)</code> 用 2.4 次方把圆润的正弦峰压成一根根又窄又尖的亮带，这就是竖向光柱的来源。最终 <code>streak = (0.22 + 0.78·ridge)·(0.58 + 0.42·fold)</code> 再乘以该层 <code>alpha</code> 与全局 <code>boost = 3.9</code>，得到这一列的峰值透明度；<code>boost</code> 把每层很低的基准透明度（0.038–0.15）放大到可见范围，同时靠加法混合让多层叠加处自然饱和。</p>
<p>4 行顶点不能连续塞进同一条 <code>GL_TRIANGLE_STRIP</code>，否则列与列之间会产生大量零面积三角形，所以拆成 <code>emitRowPair(0, 1)</code>、<code>emitRowPair(1, 2)</code>、<code>emitRowPair(2, 3)</code> 三条两行条带：5 层 × 3 条 × 360 段，约 1.08 万个三角形。再加 82 条竖向光线（底部有亮度、顶部 alpha 为 0，靠逐顶点 alpha 融进夜空）和雪面上沿的柔光四边形，构成完整的极光系统。</p>

<h3>四、星空：没有纹理的 Bloom</h3>
<p>每颗星的脉动只有一行：<code>pulse = 0.5 + 0.5·sin(t·speed + phase)</code>，然后 <code>alpha = alpha₀·(0.28 + 0.72·pulse)</code>、<code>size = size₀·(0.82 + 0.28·pulse)</code>。没有纹理怎么做光晕？<code>size &gt; 1.45</code> 的星先用 3.6 倍直径、约 10% 透明度再画一个同样的 <code>GL_POINTS</code>，两层叠加就是柔和的扩散；星芒则是在 <code>glPushMatrix</code> 平移、旋转 <code>rotation</code>（0–45 度）之后画两条互相垂直的 <code>GL_LINES</code>，长度 <code>size × (3.1 + 2.7·flare)</code>、透明度约为星点的 34%。银河带的 250 颗暗星以 <code>0.600 + 0.165·sin(4.3·x + 1.15)</code> 为中心、按 <code>gaussian() × 0.055</code> 偏移生成并夹到 <code>[0.372, 0.985]</code>，透明度只有 0.035–0.16，于是成了一条几乎看不见的斜星带。整个星空都在 <code>blendAdditive()</code> 下绘制。</p>

<h3>五、雪花：一个单位晶体，缩放出一整场雪</h3>
<p><code>Initialize()</code> 里每片雪花的属性都由 <code>depth</code> 推导：<code>depth = pow(unit(), 0.85)</code> 让深度略偏近景，<code>radius = 1.35 + 38·pow(depth, 2.35)</code> 让少数近景雪花远大于大多数远景；每 13 片额外指定一次 22–36 的半径，保证前景总有几片醒目的大雪花；半径大于 8.5 的初始 <code>y</code> 限制在 0.015–0.72，避免一开场就挡住极光。下落速度 <code>vy = 0.021 + 0.070·depth</code>（归一化高度每秒），横向漂移 <code>vx = 0.0015 + 0.010·depth</code>，自转在每秒 0.16–0.62 之间随机取正负，横摆幅度 <code>0.0015 + 0.0075·depth</code>，透明度 <code>0.32 + 0.56·(1 − 0.58·depth)</code>——越近越透，符合近处雪花更虚的观感。</p>
<p>更新时纵向匀速下落，横向速度是「恒定风 + 以绝对时间为自变量的正弦」，再对 <code>dt</code> 做欧拉积分：<code>x += (vx + sin(t·swayFreq + swayPhase)·swayAmp)·dt</code>。因为横摆速度是时间的函数而不是每帧随机量，不会积累漂移；<code>angle += spin·dt</code> 让自转与帧率无关。落到 <code>y &lt; −0.055</code> 时回收：<code>y</code> 重置到 1.035–1.07，同时重掷 <code>x</code>、<code>angle</code>、<code>swayPhase</code>；横向越界（小于 −0.09 或大于 1.09）则从另一侧回绕。</p>
<p>绘制时同一套单位几何被反复复用：<code>glPushMatrix</code> → <code>glTranslatef</code> → <code>glRotatef(angle)</code> → <code>glScalef(r, r, 1)</code> 之后画中心在原点的六臂图形，再 <code>glPopMatrix</code>。六条主枝端点是 <code>(cos a, sin a) × 0.95</code>；侧枝垂直于主枝，利用法线 <code>(px2, py2) = (−dy, dx)</code>，从主枝 <code>t ∈ {0.33, 0.56, 0.77}</code> 处出发，沿主枝前进 <code>len×0.54</code>、沿法线偏出 <code>±len×0.84</code>。线宽 <code>clamp(r×0.055, 0.8, 2.1)</code> 随晶体缩放，中心用半径 0.115、透明度 <code>alpha×0.26</code> 的六边形 <code>GL_TRIANGLE_FAN</code> 收口。雪花按 <code>depth</code> 升序绘制，远处先画、近处后画。</p>

<h3>六、冰崖：半透明靠 Alpha 阶梯和几何淡出</h3>
<p>冰崖不是矩形，而是沿 18 点折线 <code>kGlacierRidge</code> 向下延伸的两段条带：第一段从冰脊到 <code>h × 0.115</code>，颜色从亮青 <code>(0.52+shimmer, 0.82, 0.97)</code>（alpha 0.30）渐变到深蓝 <code>(0.08, 0.28, 0.43)</code>（alpha 0.50）；第二段从 <code>h × 0.115</code> 继续到 <code>−30</code>，alpha 收到 0，让冰体底部融进雪里。两段都乘以 <code>edgeFade = clamp((0.325 − xf) / 0.070, 0, 1)</code>，冰脊越靠右越淡，在 <code>xf = 0.325</code> 处归零，避免生硬的右侧边界。其上再叠内部折面（alpha 0.045–0.075 的三角形）、轮廓光、裂纹和右肩暗影。冰柱每根由四个三角形组成左右两个受光不同的折面，尖端用加法混合点一个 4px 光斑；冰锥顶点直接挂在 <code>glacierTopAt(ic.xf) × h</code> 上，改冰脊数据时不需要手动对齐。</p>

<h3>七、帧循环：QPC、dt 夹取与两种节流</h3>
<p>主循环是 <code>PeekMessage</code> 消息泵加忙等渲染：消息抽干后，窗口最小化就 <code>Sleep(40)</code> 跳过本帧；否则用 <code>QueryPerformanceCounter / QueryPerformanceFrequency</code> 取秒数，算出与上一帧的差值 <code>dt</code> 并夹到 <code>[0, 0.05]</code>。夹取的意义是：拖动窗口、系统休眠、切屏回来时 <code>dt</code> 可能是几秒，不夹住雪花会瞬移、横摆相位会跳变；夹到 50ms 相当于把模拟时间放慢而不是跳帧。随后 <code>simulationTime_ += dt</code>，更新与渲染都用 <code>simulationTime_</code> 而不是系统时间。帧率控制有两种：<code>createGL()</code> 通过 <code>wglGetProcAddress("wglSwapIntervalEXT")</code> 打开垂直同步，成功后由 <code>SwapBuffers</code> 等 vblank；拿不到扩展时每帧补一个 <code>Sleep(6)</code>。</p>

<h3>八、屏保生命周期：为什么不用 <code>ScreenSaverProc</code></h3>
<p>传统屏保框架要求导出 <code>ScreenSaverProc</code> 让系统创建窗口，那样只能覆盖 <code>/s</code>。这里改用普通 <code>WinMain</code> 加 <code>WndProc</code>：<code>App::windowProc</code> 在 <code>WM_NCCREATE</code> 时从 <code>CREATESTRUCTW::lpCreateParams</code> 取出 <code>App*</code> 存进 <code>GWLP_USERDATA</code>，之后每条消息转发给 <code>handleMessage</code>，不需要全局变量。几个关键消息：<code>WM_ERASEBKGND</code> 直接返回 1（窗口类 <code>hbrBackground</code> 为空、画面由 OpenGL 全屏覆盖，让 GDI 擦背景只会闪）；<code>WM_GETMINMAXINFO</code> 把最小尺寸钉在 640×360；<code>WM_SETCURSOR</code> 在隐藏光标时返回 <code>SetCursor(nullptr)</code>；<code>WM_CLOSE</code> 转成 <code>DestroyWindow</code>；<code>WM_DESTROY</code> 统一停止标志、恢复光标、销毁 GL 上下文并 <code>PostQuitMessage</code>。屏保模式的退出条件在 <code>onMouseMove</code>：客户区坐标转屏幕坐标后与启动时记录的 <code>inputAnchor_</code> 比较，<code>dx² + dy² &gt; 14²</code> 就由 <code>requestClose()</code> 投递 <code>WM_CLOSE</code>；鼠标按键则直接关闭。构建侧，<code>build.bat</code> 用 <code>windres</code> 编译图标资源、<code>g++ -static</code> 静态链接出 <code>AuroraSnowfall.exe</code> 再复制成 <code>.scr</code>；<code>CMakeLists.txt</code> 用 <code>add_executable(AuroraSnowfall WIN32 src/main.cpp src/resource.rc)</code> 加一个 <code>POST_BUILD</code> 的 <code>copy_if_different</code> 做同样的事；<code>src/main.cpp</code> 自己写了一份 <code>#define IDI_AURORA 101</code> 与 <code>src/resource.h</code> 保持一致，所以单文件也能独立编译。</p>

<h2>代码讲解</h2>

<h3>1. 入口与参数解析：<code>WinMain</code> 只做三件事</h3>
<p>命令行在 <code>parseCommandLine()</code> 里处理：<code>splitCommandLine(GetCommandLineA())</code> 按引号规则拆词，<code>lowerAscii()</code> 统一小写后识别 <code>/s</code>、<code>/w</code>、<code>/c</code>、<code>/p</code> 及其 <code>-</code> 前缀和长选项写法；<code>/p</code> 的值既可以写成 <code>/p:123456</code>，也可以是下一个独立参数，<code>stoull</code> 转成十进制数再 <code>reinterpret_cast</code> 成 <code>HWND</code> 存进 <code>options.previewParent</code>，解析失败则置空。<code>WinMain</code> 本身很短：</p>
<pre><code class="language-cpp">int WINAPI WinMain(HINSTANCE instance, HINSTANCE, LPSTR, int)
{
    const CommandLineOptions options = parseCommandLine();

    if (options.showConfig)
    {
        showConfigDialog(options.previewParent);
        return 0;
    }

    App application(instance, options);
    if (!application.create())
        return 1;

    return application.run();
}</code></pre>
<p><code>/c</code> 走 <code>showConfigDialog()</code>——一个带安装说明的 <code>MessageBoxW</code>——然后直接返回 0，不创建窗口；其余情况把选项交给 <code>App</code>，<code>create()</code> 失败时进程返回 1。</p>

<h3>2. 窗口创建：三种形态与尺寸夹取</h3>
<p><code>App::create()</code> 先 <code>SetProcessDPIAware()</code>，再注册窗口类 <code>L"AuroraSnowfallWindow"</code>：样式 <code>CS_OWNDC | CS_HREDRAW | CS_VREDRAW</code>，光标是系统箭头，图标用 <code>IDI_AURORA</code>，<code>hbrBackground</code> 留空。随后准备 <code>target</code> 矩形和样式，分三个分支：<code>preview</code> 时 <code>style = WS_CHILD | WS_VISIBLE</code>、<code>parent = options_.previewParent</code>、矩形取 <code>GetClientRect(options_.previewParent, &amp;target)</code>；全屏时用光标位置找显示器并取 <code>monitorInfo.rcMonitor</code>，样式 <code>WS_POPUP | WS_VISIBLE</code> 加 <code>WS_EX_TOPMOST</code>；窗口预览时从 1600×900 出发，经 <code>AdjustWindowRect</code> 换算成窗口尺寸后做夹取：</p>
<pre><code class="language-cpp">// App::create() 内：窗口预览分支的尺寸夹取与窗口创建
        HMONITOR monitor = MonitorFromWindow(nullptr, MONITOR_DEFAULTTOPRIMARY);
        MONITORINFO monitorInfo{};
        monitorInfo.cbSize = sizeof(monitorInfo);
        GetMonitorInfoW(monitor, &amp;monitorInfo);
        const int workWidth = monitorInfo.rcWork.right - monitorInfo.rcWork.left;
        const int workHeight = monitorInfo.rcWork.bottom - monitorInfo.rcWork.top;
        const int finalWidth = std::min(
            static_cast&lt;int&gt;(target.right - target.left),
            static_cast&lt;int&gt;(workWidth * 0.88f));
        const int finalHeight = std::min(
            static_cast&lt;int&gt;(target.bottom - target.top),
            static_cast&lt;int&gt;(workHeight * 0.88f));
        target.left = monitorInfo.rcWork.left + (workWidth - finalWidth) / 2;
        target.top = monitorInfo.rcWork.top + (workHeight - finalHeight) / 2;
        target.right = target.left + finalWidth;
        target.bottom = target.top + finalHeight;
    }

    window_ = CreateWindowExW(exStyle, windowClass.lpszClassName,
        L"Aurora Snowfall  |  OpenGL Screensaver",
        style, target.left, target.top,
        target.right - target.left, target.bottom - target.top,
        parent, nullptr, instance_, this);</code></pre>
<p>注意 <code>CreateWindowExW</code> 的最后一个参数把 <code>this</code> 作为 <code>lpCreateParams</code> 传进去，这就是后面 <code>windowProc</code> 能拿回 <code>App*</code> 的原因。窗口建好后读客户区得到 <code>width_</code>、<code>height_</code>，依次调用 <code>createGL()</code> 与 <code>renderer_.Initialize()</code>，再记录 QPC 频率、起始时间、<code>startTick_</code> 和光标锚点 <code>inputAnchor_</code>；全屏且非预览时才隐藏指针。</p>

<h3>3. 初始化 OpenGL 1.1 上下文</h3>
<p><code>createGL()</code> 先 <code>GetDC(window_)</code>，填写 <code>PIXELFORMATDESCRIPTOR</code>（<code>PFD_DRAW_TO_WINDOW | PFD_SUPPORT_OPENGL | PFD_DOUBLEBUFFER</code>、RGBA、颜色 32 位、深度 24 位、alpha 8 位），然后选格式、设格式、建上下文、设为当前。接下来是垂直同步探测，因为 <code>wglGetProcAddress</code> 返回的是通用函数指针，代码用 <code>static_assert</code> 和 <code>memcpy</code> 把它转成具体类型：</p>
<pre><code class="language-cpp">// App::createGL() 内：像素格式、上下文与垂直同步
    const int pixelFormat = ChoosePixelFormat(deviceContext_, &amp;pfd);
    if (pixelFormat == 0)
        return false;
    if (!SetPixelFormat(deviceContext_, pixelFormat, &amp;pfd))
        return false;

    glContext_ = wglCreateContext(deviceContext_);
    if (!glContext_)
        return false;
    if (!wglMakeCurrent(deviceContext_, glContext_))
        return false;

    // Vertical sync, when the driver exposes the WGL extension.
    typedef BOOL(WINAPI* SwapIntervalProc)(int);
    const PROC swapIntervalAddress = wglGetProcAddress("wglSwapIntervalEXT");
    SwapIntervalProc swapInterval = nullptr;
    static_assert(sizeof(swapInterval) == sizeof(swapIntervalAddress),
        "Windows function pointers must have the same size");
    if (swapIntervalAddress)
        std::memcpy(&amp;swapInterval, &amp;swapIntervalAddress, sizeof(swapInterval));
    if (swapInterval)
        vsyncEnabled_ = (swapInterval(1) == TRUE);</code></pre>
<p>之后是一次性状态设置：关闭深度测试、背面剔除和抖动，开启混合并默认设为 Alpha 混合，打开点平滑与线平滑并都设为 <code>GL_NICEST</code>，清屏色为很深的藏青 <code>(0.004, 0.009, 0.025)</code>，最后调用 <code>resizeViewport(width_, height_)</code>。窗口预览里如果驱动不支持 <code>wglSwapIntervalEXT</code>，<code>vsyncEnabled_</code> 保持 <code>false</code>，主循环会用 <code>Sleep(6)</code> 兜底。</p>

<h3>4. 场景初始化：固定种子与参数表</h3>
<p><code>Renderer::Initialize()</code> 每次都用同一个种子 <code>0xA17B0A5u</code> 重建 <code>Rng</code>，所以每次启动的星图、银河带、雪花、反光点布局完全一致。极光五层用聚合初始化直接写成一张 <code>AuroraBand</code> 表，每项依次是底边高度、两个振幅、两个频率、帘幕高度、流动速度、相位、透明度、底边柔化系数、底部与顶部颜色；5 层的透明度从 0.038 到 0.150，速度从 2.55 到 5.00，保证各层错开流动。随后生成 158 片雪花：半径、位置、速度、横摆和透明度全部由 <code>depth</code> 推导，按 <code>depth</code> 升序排序后存进 <code>flakes_</code>。同一段初始化里还生成了星空、银河带、反光点，以及硬编码的 6 根冰柱与 14 根冰锥参数表；这些都只在启动时写一次。</p>

<h3>5. 极光：把一列像素变成一次 lambda 调用</h3>
<p><code>drawAurora()</code> 先开加法混合，对每层帘幕算好 <code>ph = tf * band.speed + band.phase</code>，再定义一个 <code>emitRowPair(lowerRow, upperRow)</code> lambda：它在每一列上把 4 行的位置、颜色、透明度都算出来，但只提交指定的两行。这样三条 <code>GL_TRIANGLE_STRIP</code> 共用同一份计算，公式不用写三遍。下面是一列里形状与亮度的完整推导：</p>
<pre><code class="language-cpp">// Renderer::drawAurora() 内：emitRowPair 每列的形状与亮度
                const float x = lerpf(-0.045f, 1.045f, u) * w;
                const float wav1 = std::sin(u * kTau * band.freq1 + ph * 1.55f
                    + std::sin(u * kTau * 0.83f - ph * 0.44f) * 0.80f);
                const float wav2 = std::sin(u * kTau * band.freq2 - ph * 1.08f
                    + band.phase * 1.7f);
                const float baseY = band.base + band.amp1 * wav1 + band.amp2 * wav2
                    + 0.005f * std::sin(u * kTau * 10.3f + ph * 2.1f);
                const float height = band.height * (0.78f + 0.22f * std::sin(
                    u * kTau * 0.63f + ph * 0.55f + 1.3f));

                // Broad folds plus sharp, uneven rays.  The sharper component
                // is what makes the light read as a hanging curtain instead of
                // a smooth ribbon of colour.
                const float n1 = std::sin(u * kTau * 2.4f + ph * 0.80f + 0.7f);
                const float n2 = std::sin(u * kTau * 5.9f - ph * 1.20f + 2.1f);
                const float n3 = std::sin(u * kTau * 14.0f + ph * 1.80f + 0.3f);
                const float rayWave = std::sin(u * kTau * 18.5f + ph * 2.0f
                    + 1.6f * std::sin(u * kTau * 2.7f - ph * 0.5f));
                float fold = 0.54f + 0.22f * n1 + 0.13f * n2 + 0.07f * n3;
                fold = clampf(fold, 0.10f, 1.0f);
                const float ridge = std::pow(0.5f + 0.5f * rayWave, 2.4f);
                const float streak = (0.22f + 0.78f * ridge)
                    * (0.58f + 0.42f * fold);
                const float a = band.alpha * streak * boost;

                const float topX = x + std::sin(u * kTau * 1.15f + ph * 0.70f)
                    * 0.028f * w;</code></pre>
<p>拿到 <code>x</code>、<code>baseY</code>、<code>height</code>、<code>a</code>、<code>topX</code> 后，lambda 往局部数组 <code>rx[4]</code>、<code>ry[4]</code>、<code>ra[4]</code>、<code>rc[4]</code> 填四行：第 0 行 <code>rx = x</code>、<code>ry = (baseY − height·(0.035 + 0.22·edgeSoft))·h</code>、<code>ra = 0</code>、颜色 <code>band.low</code>；第 1 行 <code>rx = x</code>、<code>ry = (baseY + 0.010·height)·h</code>、<code>ra = a·(1 − 0.35·edgeSoft)</code>、仍是 <code>band.low</code>；第 2 行 <code>rx = lerpf(x, topX, 0.62)</code>、<code>ry = (baseY + 0.55·height)·h</code>、<code>ra = 0.62a</code>、颜色 <code>mixColor(band.low, band.high, 0.68)</code>；第 3 行 <code>rx = topX</code>、<code>ry = (baseY + 1.02·height)·h</code>、<code>ra = 0.07a</code>、颜色 <code>band.high</code>。随后按 <code>lowerRow</code>、<code>upperRow</code> 各取一行 <code>glColor4f</code> 加 <code>glVertex2f</code>，列循环结束后 <code>glEnd()</code> 收尾，外层依次调用 <code>emitRowPair(0, 1)</code>、<code>(1, 2)</code>、<code>(2, 3)</code>。</p>

<h3>6. 雪花更新：积分、回收、回绕</h3>
<p><code>Renderer::Update()</code> 是渲染器里唯一修改粒子状态的地方。它以绝对时间 <code>t</code> 计算横摆速度，再乘以 <code>dt</code> 累加到位移；落到底部时重置位置和相位，而不是删掉再新建。</p>
<pre><code class="language-cpp">void Renderer::Update(double dt, double t)
{
    if (dt &lt;= 0.0)
        return;

    for (Flake&amp; f : flakes_)
    {
        const float tf = static_cast&lt;float&gt;(t);
        f.y -= f.vy * static_cast&lt;float&gt;(dt);
        f.x += (f.vx + std::sin(tf * f.swayFreq + f.swayPhase) * f.swayAmp)
             * static_cast&lt;float&gt;(dt);
        f.angle += f.spin * static_cast&lt;float&gt;(dt);

        if (f.y &lt; -0.055f)
        {
            f.y = 1.035f + rng_.unit() * 0.035f;
            f.x = rng_.range(-0.04f, 1.04f);
            f.angle = rng_.range(0.0f, 360.0f);
            f.swayPhase = rng_.range(0.0f, kTau);
        }
        if (f.x &lt; -0.09f)
            f.x = 1.07f;
        else if (f.x &gt; 1.09f)
            f.x = -0.07f;
    }
}</code></pre>
<p>回收时重掷 <code>x</code>、<code>angle</code>、<code>swayPhase</code> 而保留 <code>radius</code>、<code>depth</code>、<code>vy</code> 等与深度相关的属性，所以一片大雪花不会因为一次回收就变成小雪花；横摆用绝对时间相位，回收后的雪花以新相位继续摆动，不会出现整齐划一的漂移。</p>

<h3>7. 雪花绘制：<code>detailed</code> 分支的侧枝几何</h3>
<p><code>drawSnowflakes()</code> 先开 Alpha 混合：半径小于 3.4 的雪花画成直径 <code>r × 1.25</code> 的点后 <code>continue</code>；其余每片都经过 <code>glPushMatrix</code> → <code>glTranslatef(px, py, 0)</code> → <code>glRotatef(f.angle, 0, 0, 1)</code> → <code>glScalef(r, r, 1)</code>，再在单位尺度上 <code>glBegin(GL_LINES)</code> 画六条主枝。当半径不小于 8 时进入 <code>detailed</code> 分支，给每条主枝补三段侧枝和「端部回叉」：</p>
<pre><code class="language-cpp">// Renderer::drawSnowflakes() 内：detailed 分支
            if (detailed)
            {
                const float branchAt[3] = { 0.33f, 0.56f, 0.77f };
                const float branchLen[3] = { 0.31f, 0.26f, 0.19f };
                for (int b = 0; b &lt; 3; ++b)
                {
                    const float t = branchAt[b];
                    const float len = branchLen[b];
                    const float bx = dx * t;
                    const float by = dy * t;
                    for (int side = -1; side &lt;= 1; side += 2)
                    {
                        const float sx = static_cast&lt;float&gt;(side);
                        const float ex = bx + dx * len * 0.54f + px2 * sx * len * 0.84f;
                        const float ey = by + dy * len * 0.54f + py2 * sx * len * 0.84f;
                        glVertex2f(bx, by);
                        glVertex2f(ex, ey);
                    }
                }

                // Small returned tips at the end of each arm.
                const float vx = dx * 0.81f;
                const float vy = dy * 0.81f;
                glVertex2f(dx * 0.95f, dy * 0.95f);
                glVertex2f(vx + px2 * 0.10f, vy + py2 * 0.10f);
                glVertex2f(dx * 0.95f, dy * 0.95f);
                glVertex2f(vx - px2 * 0.10f, vy - py2 * 0.10f);
            }</code></pre>
<p>这里的 <code>dx = cos(a)</code>、<code>dy = sin(a)</code> 是主枝方向，<code>px2 = -dy</code>、<code>py2 = dx</code> 是它的法线，所以 <code>side</code> 取 <code>-1</code> 和 <code>+1</code> 各得到左右对称的一对侧枝。六条主枝画完后，函数用 <code>glBegin(GL_TRIANGLE_FAN)</code> 画一个半径 0.115、透明度为 <code>f.alpha × 0.26</code> 的六边形中心，再 <code>glPopMatrix()</code> 进入下一片；循环结束把线宽和点大小复位为 1.0。</p>

<h3>8. 冰崖：两段条带与几何淡出</h3>
<p><code>drawIceCliff()</code> 切到 Alpha 混合后，沿 <code>kGlacierRidge</code> 的 18 个控制点跑两遍 <code>pass</code>，每遍输出一条 <code>GL_TRIANGLE_STRIP</code>。每个控制点先算 <code>shimmer</code>（随索引交替的 ±0.05 亮度抖动）和 <code>edgeFade</code>，再由 <code>pass</code> 决定提交哪两个顶点：</p>
<pre><code class="language-cpp">// Renderer::drawIceCliff() 内：半透明冰体的两段条带
    for (int pass = 0; pass &lt; 2; ++pass)
    {
        glBegin(GL_TRIANGLE_STRIP);
        for (int i = 0; i &lt; kGlacierRidgeCount; ++i)
        {
            const float x = kGlacierRidge[i].xf * w;
            const float y = kGlacierRidge[i].yf * h;
            const float shimmer = 0.05f * std::sin(static_cast&lt;float&gt;(i) * 1.7f);
            const float edgeFade = clampf((0.325f - kGlacierRidge[i].xf)
                / 0.070f, 0.0f, 1.0f);

            if (pass == 0)
            {
                glColor4f(0.52f + shimmer, 0.82f, 0.97f, 0.30f * edgeFade);
                glVertex2f(x, y);
                glColor4f(0.08f, 0.28f, 0.43f, 0.50f * edgeFade);
                glVertex2f(x, h * 0.115f);
            }
            else
            {
                glColor4f(0.08f, 0.28f, 0.43f, 0.50f * edgeFade);
                glVertex2f(x, h * 0.115f);
                glColor4f(0.02f, 0.10f, 0.18f, 0.0f);
                glVertex2f(x, -30.0f);
            }
        }
        glEnd();
    }</code></pre>
<p>两段的交界固定在 <code>h × 0.115</code>，颜色和 alpha 都等于 <code>0.50 × edgeFade</code>，所以条带之间不会出现接缝；第二段底部 alpha 为 0，冰体到雪面处自然消失。后面依次是内部折面三角形、2.2px 的 <code>GL_LINE_STRIP</code> 轮廓光、裂纹和暗影条带，它们都复用同一组 <code>kGlacierRidge</code> 坐标。</p>

<h3>9. 消息处理：退出条件与资源回收</h3>
<p><code>handleMessage()</code> 开头还处理了 <code>WM_PAINT</code>（<code>BeginPaint</code>/<code>EndPaint</code> 后返回 0）、<code>WM_ERASEBKGND</code>、<code>WM_SIZE</code>（更新 <code>minimized_</code> 并调用 <code>resizeViewport</code>）、<code>WM_GETMINMAXINFO</code> 和 <code>WM_SETCURSOR</code>，下面是从输入到销毁的那一段：</p>
<pre><code class="language-cpp">// App::handleMessage() 内：输入、关闭与销毁
    case WM_MOUSEMOVE:
        onMouseMove(GET_X_LPARAM(lParam), GET_Y_LPARAM(lParam));
        return 0;
    case WM_LBUTTONDOWN:
    case WM_RBUTTONDOWN:
    case WM_MBUTTONDOWN:
        if (options_.screensaverMode)
            requestClose();
        return 0;
    case WM_SYSCOMMAND:
        if ((wParam &amp; 0xFFF0) == SC_SCREENSAVE
            || (wParam &amp; 0xFFF0) == SC_MONITORPOWER)
            return 0;
        break;
    case WM_CLOSE:
        DestroyWindow(hwnd);
        return 0;
    case WM_DESTROY:
        running_ = false;
        setCursorHidden(false);
        destroyGL();
        PostQuitMessage(0);
        return 0;
    default:
        break;
    }
    return DefWindowProcW(hwnd, message, wParam, lParam);</code></pre>
<p>真正判断「鼠标动了」的是 <code>onMouseMove()</code>：它要求 <code>options_.screensaverMode &amp;&amp; running_</code>，且 <code>GetTickCount64() − startTick_ ≥ 900</code>；然后把客户区坐标经 <code>ClientToScreen</code> 转到屏幕坐标，与 <code>inputAnchor_</code> 相减，<code>dx*dx + dy*dy &gt; 14*14</code> 时调用 <code>requestClose()</code>，后者只是 <code>PostMessageW(window_, WM_CLOSE, 0, 0)</code>。所有路径最终汇聚到 <code>WM_DESTROY</code>：<code>destroyGL()</code> 按 <code>wglMakeCurrent(nullptr, nullptr)</code>、<code>wglDeleteContext</code>、<code>ReleaseDC</code> 的顺序释放并置空句柄，因此 <code>WM_DESTROY</code> 和 <code>App</code> 析构函数各调一次也不会重复释放。</p>`;export{e as default};
