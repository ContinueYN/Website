const e=`<p>同一个界面上的一次点击，在两套前端里走的是两条不同的路：GomokuMind 的棋盘是 React 18 + Vite 5 的纯客户端应用，SynapseMind 的诊断界面是 Next.js 15 + React 19 的 App Router 应用。我在这两个项目里写了大量组件，却很少停下来把「写下 <code>&lt;Board /&gt;</code> 之后到底发生了什么」按顺序讲清楚。这篇就沿着 JSX → 元素 → Fiber → 提交 → Hooks，再到 RSC 与水合，把代码里的每一处选择对回 React 的运行时。</p>

<h2>实现效果</h2>

<h3>GomokuMind：一次落子引发的状态链</h3>
<p>用户在创建面板选好模式点「开始游戏」，前端发 <code>POST /gomoku</code>，拿到 <code>game</code> 后页面从配置面板切到棋盘；人点击棋盘，坐标经 <code>onMove</code> 传给父组件，父组件发 <code>PUT /gomoku/{id}</code> 并用返回的 <code>res.game</code> 覆盖状态；如果轮到 AI，界面先出现「思考中...」，经过 <code>AI_RESPONSE_DELAY</code>（500ms）或 AI 对战下的 <code>AI_MOVE_DELAY</code>（1500ms）再请求 <code>POST /gomoku/{id}/ai-move</code>。棋盘上没有一枚枚 DOM 棋子和 div，只有一块 564×564 的 Canvas（<code>PADDING * 2 + CELL_SIZE * (BOARD_SIZE - 1)</code>，即 30×2 + 36×14），每次 <code>board</code>、<code>lastMove</code>、<code>hoverPos</code> 或主题变化就用 <code>useEffect</code> 整块重绘。</p>
<p>其他可见行为：</p>
<ul>
<li>鼠标在棋盘上空位滑动时，半透明预览棋子吸附到最近的交叉点（<code>Math.round</code>）；离开棋盘就清除；</li>
<li>切换主题时 <code>useEffect</code> 把 <code>data-theme</code> 写到 <code>document.documentElement</code>，棋盘配色由 <code>useMemo</code> 从 <code>BOARD_THEMES[theme]</code> 取；</li>
<li>点「对局记录」切到 <code>RecordsView</code>，它挂载时请求 <code>/stats</code>，渐入动画延迟到下一帧 <code>requestAnimationFrame</code> 再加 <code>visible</code> 类；</li>
<li>对局结束弹出结果层，点遮罩或「关闭」只改 <code>gameOverDismissed</code>，不重新请求；「托管」开关只翻转 <code>autoPlay</code>，由落子循环决定下一步。</li>
</ul>

<h3>SynapseMind：交题、追问与返回键</h3>
<p>SynapseMind 的 Web 端（<code>apps/web</code>，Next.js 15.5.28 + React 19.1.0）没有把数据请求放进服务端。首页「交题」表单位于 <code>"use client"</code> 的 <code>HomePage</code> 中，提交时调用 <code>createSession(input)</code> 向 <code>POST /api/v1/sessions</code> 建会话，把响应放进 <code>handOffSession(session)</code> 的内存交接槽，然后 <code>router.push(\`/diagnose/\${session.session_id}\`)</code>。追问页挂载时先 <code>adoptSession(sessionId)</code> 取出刚才那份响应，首帧就是真实内容，不再发一次 GET；直接刷新或换设备进来时缓存为空，才回退到 <code>getSession(sessionId)</code>。</p>
<p>其他可见行为：</p>
<ul>
<li><code>/cases</code>、<code>/science</code>、<code>/about</code> 与 <code>/admin/review</code> 的页面文件没有 <code>"use client"</code>，是服务端组件：在服务端渲染成 HTML，并各自导出 <code>metadata</code> 决定标题与描述；</li>
<li><code>Reveal</code> 只把「还没进入视口」的段落压住，首屏段落一开始就是可见的，SSR 出去的 HTML 不会被藏起来；</li>
<li>返回键恢复阅读位置：<code>layout.tsx</code> 在 <code>&lt;head&gt;</code> 里放了一段内联脚本把 <code>history.scrollRestoration</code> 设成 <code>"manual"</code>，<code>ScrollMemory</code> 再用 <code>sessionStorage</code> 按路径记位置，只在 <code>popstate</code> 时用 <code>scrollTo</code> 恢复，并在 90ms、280ms、560ms 补三次；</li>
<li>换路由时 <code>layout.tsx</code> 不重新渲染，<code>template.tsx</code> 每次换页重新挂载，只负责包一层 <code>&lt;div className="sm-page"&gt;</code>。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<table>
<thead>
<tr><th>维度</th><th>GomokuMind 前端</th><th>SynapseMind Web</th></tr>
</thead>
<tbody>
<tr><td>框架与版本</td><td>React 18.2 + Vite 5 + TypeScript 5，另有 GSAP</td><td>Next.js 15.5.28 + React 19.1.0，App Router</td></tr>
<tr><td>入口</td><td><code>frontend/src/index.tsx</code>，<code>createRoot(...).render(...)</code></td><td><code>app/layout.tsx</code> 加各路由 <code>page.tsx</code>、<code>template.tsx</code></td></tr>
<tr><td>渲染方式</td><td>纯客户端 SPA，<code>index.html</code> 里只有一个 <code>#root</code></td><td>服务端组件与客户端组件混合，首屏先出 HTML 再水合</td></tr>
<tr><td>状态归属</td><td><code>App.tsx</code> 的十个 <code>useState</code> 加一个 <code>timerRef</code></td><td>页面级 <code>useState</code>，会话状态以 FastAPI 返回为准</td></tr>
<tr><td>数据获取</td><td><code>services/api.ts</code> 封装 <code>fetch</code>，经 Vite 代理 <code>/api</code> → <code>127.0.0.1:8080</code></td><td><code>src/lib/api/http.ts</code> 的 <code>request&lt;T&gt;</code>，基址来自 <code>NEXT_PUBLIC_API_BASE</code></td></tr>
<tr><td>重逻辑位置</td><td>AI 搜索在 Go 服务；棋盘交给 Canvas 2D 重绘</td><td>诊断状态机与答案防护都在 <code>apps/api</code>，Next 侧没有 Route Handler 或 Server Action</td></tr>
<tr><td>副作用</td><td><code>setTimeout</code> 落子循环、GSAP 滚动诗句、rAF 渐入</td><td><code>IntersectionObserver</code>、scroll/popstate 监听、rAF 写入 CSS 变量</td></tr>
</tbody>
</table>

<h3>几条定下来的约束</h3>
<ul>
<li><strong>视图层只做交互与调用</strong>：SynapseMind 的 <code>apps/web/README.md</code> 写得很直接——Web 只负责页面、交互与 API 调用，状态机、诊断、答案防护都在 <code>apps/api</code>，「不在 Next.js Route Handler 里」。所以整个 <code>apps/web</code> grep 不到 <code>route.ts</code>，也没有 <code>"use server"</code>；数据获取全部发生在客户端 <code>fetch</code>。</li>
<li><strong>昂贵计算不进组件</strong>：GomokuMind 的 AI 落子在 Go 服务完成，前端一次请求只换回一个 <code>game</code> 快照，重渲染的代价只剩几十个元素调和加一块 Canvas 重绘。这让我们可以放心地不用 <code>React.memo</code>、不用 <code>useTransition</code>。</li>
<li><strong>首屏确定性</strong>：服务端与客户端第一次渲染必须输出同样的内容，所以浏览器 API 一律推迟到 <code>useEffect</code>；<code>Reveal</code> 的 <code>seen</code> 初值是 <code>null</code> 而不是 <code>false</code>。</li>
<li><strong>用不可变替换表达变化</strong>：棋盘、轮次、胜负都在 <code>game</code> 里，每次 <code>setGame(res.game)</code> 换整个对象，<code>useEffect</code> 的依赖比较就足以判断「棋盘变了」。</li>
</ul>

<blockquote>React 不是「数据变了就自动更新页面」的框架，而是「数据变了就安排一次重新渲染」。把它当成后者，很多奇怪现象立刻有了名字。</blockquote>

<h2>原理拆解</h2>

<h3>JSX 只是函数调用的语法糖</h3>
<p><code>@vitejs/plugin-react</code> 默认使用 automatic runtime 编译 JSX：<code>&lt;Board ... /&gt;</code> 被改写成从 <code>react/jsx-runtime</code> 引入的 <code>jsx(type, props, key)</code>（多子节点时用 <code>jsxs</code>），旧式写法则是 <code>React.createElement(type, props, ...children)</code>。例如 <code>Board.tsx</code> 里的 <code>&lt;canvas ref={canvasRef} width={CANVAS_SIZE} onClick={handleClick} /&gt;</code>，编译后大致是 <code>jsx("canvas", { ref: canvasRef, width: CANVAS_SIZE, onClick: handleClick })</code>。</p>
<p>返回值是一个普通对象：<code>type</code> 是字符串 <code>"canvas"</code> 或函数组件 <code>Board</code>，<code>props</code> 是属性集合，<code>key</code> 单独挂在对象上——这就是「React 元素」：对界面某一时刻的不可变描述，不是 DOM 节点。真正让它变成 DOM 的是 <code>index.tsx</code> 里的 <code>ReactDOM.createRoot(...).render(&lt;App /&gt;)</code>。函数组件只是「接收 props 返回元素」的函数，React 在渲染它时递归调用它，直到叶子全是 <code>"div"</code>、<code>"canvas"</code> 这类宿主元素。组件必须是纯函数：同样的 props 和 state 必须得到同样的元素树，否则 React 无法安全地重放渲染。</p>

<h3>从元素树到真实 DOM：reconciliation 与 key</h3>
<p>一次状态更新后，React 手上有一棵旧元素树和一棵新元素树。调和规则只有三条：类型相同就复用 DOM 节点、只更新变化的属性；类型不同就卸载整棵子树重建；子节点列表按顺序逐个比较，没有 key 时用索引对齐，有 key 时在同级里按 key 匹配。</p>
<ul>
<li><code>RecordsView.tsx</code> 最近对局表的 <code>key={r.id}</code>、<code>App.tsx</code> 首页研究依据的 <code>key={principle.id}</code> 与 <code>key={paper.id}</code>、<code>ThemeSwitcher</code> 按钮的 <code>key={t.key}</code>、<code>GameControl</code> 选项的 <code>key={opt.value}</code>，都让同一条数据始终对应同一个 DOM 节点；</li>
<li><code>PoemDisplay.tsx</code> 把两组静态诗句 <code>dup()</code> 成四张图后用 <code>key={i}</code>，因为列表从不变动顺序，用索引安全；如果换成可增删排序的数据，索引 key 会让节点内部状态跟着「串位」。</li>
</ul>
<p>调和只算出「哪里要改」，真正写 DOM 集中在提交阶段。GomokuMind 的棋盘只有 1 个 <code>&lt;canvas&gt;</code> 节点，15×15 格子的绘制绕开了调和，交给 <code>drawBoard()</code> 在 <code>useEffect</code> 里一次 <code>clearRect</code> 后整块重画，再画网格、星位、棋子、<code>lastMove</code> 标记和 <code>hoverPos</code> 预览。这是有意的取舍：225 个 div 的 diff 未必慢，但几百次 Canvas 绘制调用的代码更好推理。</p>

<h3>Fiber：可中断的渲染与双缓冲</h3>
<p>React 16 之后，渲染工作被拆成一个个 Fiber 节点，每个组件实例对应一个 Fiber，里面存着类型、<code>props</code>、对应的 DOM、子/兄弟/父指针，以及 Hooks 链表和 state。一次更新走两个阶段：</p>
<ol>
<li><strong>渲染阶段</strong>：从根沿 Fiber 向下调用组件、比对子节点，产出 <code>workInProgress</code> 树。这一阶段不碰 DOM，可以被切片——React 18 的调度器按优先级分片执行，主线程要让给浏览器时先停下，有空再接着做；</li>
<li><strong>提交阶段</strong>：把 <code>workInProgress</code> 上记录的插入、更新、删除一次性写进 DOM，然后同步执行 layout effects 和浏览器绘制，之后异步执行 <code>useEffect</code>。提交不可中断。</li>
</ol>
<p>两棵树就是双缓冲：<code>current</code> 指向屏幕上那棵，<code>workInProgress</code> 是正在建的副本；提交完成时只切换一个指针，所以用户永远不会看到「算了一半」的界面。优先级用「车道（lanes）」标记：点击这类离散事件优先级最高，<code>mousemove</code> 这类连续事件次之，<code>startTransition</code> 包起来的更新最低、可被打断。GomokuMind 里 <code>Board</code> 的 <code>onMouseMove</code> 每次移动都 <code>setHoverPos</code>，属于连续优先级；点击落子是离散更新，会在事件结束时同步刷新。我们没引入 <code>useTransition</code>，因为一次渲染只是重排几十个元素加一次画布重绘，真正耗时的 AI 搜索在服务端。</p>
<p>React 18 还有两个与这段代码直接相关的默认行为。第一是自动批处理：用 <code>createRoot</code> 挂载后，无论事件回调、<code>setTimeout</code> 还是 <code>await</code> 之后，同一轮里多次 <code>setState</code> 都合并成一次渲染——<code>createGame</code> 里连续五个 setter（<code>setLoading</code>、<code>setError</code>、<code>setAutoPlay</code>、<code>setConfig</code>、<code>setView</code>）只触发一次提交。第二是严格模式：<code>index.tsx</code> 用 <code>&lt;React.StrictMode&gt;</code> 包了 <code>App</code>，开发环境会故意挂载两次、卸载再挂载，暴露清理不彻底的副作用，这一点在 <code>RecordsView</code> 里留下了痕迹——渐入标记不直接设置，而是包在 <code>requestAnimationFrame</code> 里，第一次挂载的 rAF 在 cleanup 中被取消，避免画面暗一下再亮。</p>

<h3>Hooks 的语义：队列、依赖与引用</h3>
<ul>
<li><strong>useState / useReducer</strong>：<code>setGame(res.game)</code> 不会立刻改 <code>game</code>，而是把更新排进该 Hook 的队列，下一次渲染时按顺序算出新值；新值与旧值 <code>Object.is</code> 相同会跳过渲染。函数式更新 <code>setAutoPlay(v =&gt; !v)</code>、<code>setView(v =&gt; v === 'records' ? 'game' : 'records')</code> 不依赖闭包里的旧值，所以对应的 <code>useCallback</code> 可以是空依赖、永远同一个引用。</li>
<li><strong>闭包与依赖数组</strong>：每次渲染都是重新调用组件函数，回调捕获的是这一轮的 state。例如 <code>handleMove</code> 写成 <code>useCallback(async (row, col) =&gt; {...}, [game?.id, canHumanMove])</code>；如果依赖数组写成 <code>[]</code>，它会永远拿着首次渲染时的 <code>game === null</code>，开头的 <code>if (!game) return</code> 会让棋盘再也点不动。反过来，依赖写多了会让回调每次渲染都换新引用，导致依赖它的 <code>useEffect</code> 反复重跑。App.tsx 把 <code>isCurrentPlayerAI</code>、<code>triggerAIMove</code>、<code>handleMove</code> 都用 <code>useCallback</code> 包起来，正是为了让落子循环 effect 的依赖稳定，计时器不会被每次重渲染反复重置、迟迟不触发。</li>
<li><strong>useEffect</strong>：依赖按 <code>Object.is</code> 逐项比较；首次渲染后必跑一次，之后只在依赖变化时跑；跑之前先执行上一次的清理函数，卸载时也执行。GomokuMind 的清理有三类：落子计时器 <code>clearTimeout(timerRef.current)</code>、<code>PoemDisplay</code> 里 GSAP 的 <code>ctx.revert()</code>、以及请求竞态用的 <code>cancelled</code> 标志位。注意 <code>cancelled</code> 不取消 <code>fetch</code>，只是让过期响应不再调用 setter。</li>
<li><strong>useRef</strong>：跨渲染存在的可变盒子，改 <code>.current</code> 不触发渲染。<code>canvasRef</code> 把 DOM 节点交给 Canvas API，<code>timerRef</code> 让两个 effect 共享同一个计时器 id，<code>PoemDisplay</code> 的两条轨道 ref 直接交给 GSAP。</li>
<li><strong>useMemo / useCallback / React.memo</strong>：都是性能优化，不是语义保证——React 可以丢弃缓存重新计算，所以代码在「每次都重算」的前提下也必须正确。<code>themeInfo</code>、<code>boardColors</code>、<code>gameOverInfo</code> 用 <code>useMemo</code> 缓存，收益是引用稳定与省掉重复查找；<code>Board</code> 并没有包 <code>React.memo</code>，父组件每次渲染它都会重绘，在当前代码量下完全可接受，这也是「先写对，再量，再优化」的取舍。</li>
</ul>
<p>规则少而硬：Hooks 只能在组件或自定义 Hook 顶层调用，因为 Fiber 上它们按调用顺序串成链表，条件分支里调用会让下一次渲染的链表错位。</p>

<h3>Next.js 15：RSC、客户端边界与水合</h3>
<p>App Router 的每个路由由目录里的文件约定：<code>layout.tsx</code> 是布局（跨导航保持状态），<code>page.tsx</code> 是页面，<code>template.tsx</code> 每次换页重新挂载，<code>[sessionId]</code> 是动态段，由客户端组件通过 <code>useParams()</code> 读出。默认所有组件都是服务端组件：只在服务端执行，不进入浏览器包，输出是可序列化的元素树（RSC payload）加预渲染 HTML，可以写成 <code>async</code>、可以直接访问服务端资源。SynapseMind 的 <code>layout.tsx</code> 里 <code>metadata</code> 就是服务端组件独有的导出；这也是首页 <code>app/page.tsx</code> 写了 <code>"use client"</code> 之后不能再导出 <code>metadata</code>，而 <code>cases/page.tsx</code>、<code>admin/review/page.tsx</code> 可以的原因。</p>
<p>写 <code>"use client"</code> 的模块是客户端边界：它自己以及从它导入的一切都会进浏览器包，服务端渲染时仍会输出 HTML，接着要在浏览器里「水合」——React 用同一份数据把事件监听和状态接到已有 DOM 上。因此客户端组件里 <code>useState</code> 的初值、首帧 JSX 必须在服务端和浏览器上算出同样结果，否则会水合不匹配。我们的处理是：<code>Reveal</code> 的 <code>seen</code> 初值设为 <code>null</code>，服务端和首帧都不加隐藏属性；<code>ScrollMemory</code> 读 <code>sessionStorage</code> 放在 <code>useEffect</code> 里；需要早于水合执行的 <code>history.scrollRestoration</code> 直接写在 <code>layout.tsx</code> 的 <code>&lt;head&gt;</code> 内联脚本里，赶在浏览器恢复滚动之前。</p>
<p>导航行为也取决于边界位置。首页点「开始」走的是 <code>router.push</code> 的客户端导航：浏览器不刷新，客户端包一直活着，所以 <code>session-handoff.ts</code> 里那个模块级变量能把会话对象交到追问页；一旦用户刷新或换设备，模块重新初始化，缓存为空，页面就必须走 <code>getSession</code>。同理，<code>Link</code> 预取、共享的 <code>layout</code>、<code>template</code> 的重挂载，都是 App Router 在客户端完成的。数据请求本身没有进 RSC：Web 只负责页面、交互与 API 调用，状态机与诊断都在 FastAPI；<code>src/lib/api/http.ts</code> 的 <code>API_BASE</code> 来自 <code>process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000"</code>，<code>NEXT_PUBLIC_</code> 前缀的变量在构建时被内联进客户端包，这也是这里用 <code>??</code> 而不是 <code>||</code> 的原因——显式空串表示同源、交由 nginx 反代。</p>
<p>顺带一提，<code>login/page.tsx</code> 用 <code>useSearchParams()</code> 读 <code>next</code> 参数，并用 <code>&lt;Suspense&gt;</code> 包住表单；使用这类依赖请求上下文的客户端 Hook 时，需要 Suspense 边界，预渲染才能给出 fallback。</p>

<h3>和 Vue 3 的响应式放在一起看</h3>
<p>站点的 Vue 3 前端和 ChatRegistry-AI 的 <code>AIAssistant.vue</code> 用的是另一套模型：<code>ref()</code>、<code>reactive()</code> 包住的数据被 <code>Proxy</code> 拦截读写，组件渲染时访问了哪个属性就只追踪哪个属性，修改时精确通知依赖它的渲染 effect，不需要手写 <code>setState</code>，也不用担心闭包里的旧值。<code>onMounted</code>、<code>watch</code>、<code>computed</code> 与 React 的 <code>useEffect</code>、依赖数组、<code>useMemo</code> 一一对应，但依赖由框架自动收集。React 选择了另一头：状态显式更新、组件整体重跑、用 key 和记忆化把代价压下去，换来可预测的纯函数渲染和更少的隐式行为。<code>game</code> 每次落子都由服务端整体返回并替换，这种「快照式」数据在 React 里写起来几乎没有阻力。两边没有优劣，只有谁更贴合你描述变化的方式。</p>

<h2>代码讲解</h2>

<h3>1. 挂载入口：createRoot 与 StrictMode</h3>
<p><code>frontend/index.html</code> 里只有 <code>&lt;div id="root"&gt;&lt;/div&gt;</code> 和一行 <code>&lt;script type="module" src="/src/index.tsx"&gt;</code>，真正的入口是 <code>index.tsx</code>：</p>
<pre><code class="language-tsx">import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  &lt;React.StrictMode&gt;
    &lt;App /&gt;
  &lt;/React.StrictMode&gt;
);</code></pre>
<p><code>createRoot</code> 是 React 18 的新入口，调用它之后所有更新都走并发调度器并默认开启自动批处理；<code>render</code> 接收的是元素对象而不是组件引用。包一层 <code>React.StrictMode</code> 在开发环境会双调用渲染函数、模拟一次卸载再挂载，这就是 <code>RecordsView</code> 里要和 rAF 配合的原因。</p>

<h3>2. 落子循环：一个由状态驱动的 setTimeout</h3>
<p>GomokuMind 没有轮询，也没有 <code>setInterval</code>。它的「AI 自动走棋」是一个被状态触发的 effect：每次 <code>game</code>、<code>autoPlay</code> 或判断函数变化，就重新安排一个定时器，并在 cleanup 中清掉旧的。</p>
<pre><code class="language-tsx">// AI 自动落子循环
useEffect(() =&gt; {
  if (!game || game.status !== 'playing' || !config) return;
  if (!isCurrentPlayerAI()) return;

  // AI vs AI 模式下需要 autoPlay 为 true
  if (config.mode === 'ai_vs_ai' &amp;&amp; !autoPlay) return;

  const delay = config.mode === 'ai_vs_ai' ? AI_MOVE_DELAY : AI_RESPONSE_DELAY;

  timerRef.current = setTimeout(() =&gt; {
    triggerAIMove();
  }, delay);

  return () =&gt; {
    if (timerRef.current) clearTimeout(timerRef.current);
  };
}, [game?.id, config?.mode, autoPlay, isCurrentPlayerAI, triggerAIMove]);</code></pre>
<p>依赖数组里没有直接写 <code>game</code> 和 <code>config</code>，而是写它们参与判断的字段，再加上两个记忆化回调。<code>triggerAIMove</code> 内部 <code>await gameApi.getAIMove(...)</code> 后 <code>setGame(res.game)</code>，状态一变，<code>isCurrentPlayerAI</code> 计算出下一轮是谁，effect 再次执行，清掉旧计时器、安排新的——一个自洽的循环。如果去掉 <code>useCallback</code>，两个回调每次渲染都是新引用，effect 会被父组件任意一次重渲染打断并重新计时，AI 落子就会变得迟钝甚至不触发。</p>

<h3>3. 棋盘：ref 交给 Canvas，state 驱动重绘</h3>
<pre><code class="language-tsx">const canvasRef = useRef&lt;HTMLCanvasElement&gt;(null);
const [hoverPos, setHoverPos] = useState&lt;[number, number] | null&gt;(null);

// 依赖变化时重新绘制棋盘
useEffect(() =&gt; {
  drawBoard();
}, [board, lastMove, hoverPos, currentPlayer, disabled, boardColors]);

// 点击落子：仅当未禁用且点击空位时触发
const handleClick = (e: React.MouseEvent&lt;HTMLCanvasElement&gt;) =&gt; {
  if (disabled) return;
  const pos = getGridPos(e);
  if (pos &amp;&amp; board[pos[0]][pos[1]] === 0) {
    onMove(pos[0], pos[1]);
  }
};

// 鼠标移动：更新悬停预览位置
const handleMouseMove = (e: React.MouseEvent&lt;HTMLCanvasElement&gt;) =&gt; {
  if (disabled) {
    setHoverPos(null);
    return;
  }
  const pos = getGridPos(e);
  setHoverPos(pos);
};</code></pre>
<p><code>drawBoard</code> 在每次渲染时重新创建，但 effect 只在列出的六个依赖变化时调用它，而它读取的 <code>boardColors</code>、<code>board</code> 等正好都在依赖里，不存在过期闭包。坐标换算在 <code>getGridPos</code> 里：<code>Math.round((x - PADDING) / CELL_SIZE)</code> 与同样的行公式，越界返回 <code>null</code>。<code>onMove</code> 向上传到 <code>App.tsx</code> 的 <code>handleMove</code>，组件本身不碰网络，只负责把点击翻译成行列。</p>

<h3>4. 请求封装：一个泛型 fetch 外壳</h3>
<pre><code class="language-ts">async function request&lt;T&gt;(url: string, options?: RequestInit): Promise&lt;T&gt; {
  const { headers: customHeaders, ...restOptions } = options || {};

  const response = await fetch(\`\${API_BASE}\${url}\`, {
    headers: {
      'Content-Type': 'application/json',
      ...customHeaders,
    },
    ...restOptions,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() =&gt; ({ error: 'Request failed' }));
    throw new Error(errorBody.error || \`HTTP \${response.status}\`);
  }

  return response.json();
}</code></pre>
<p><code>API_BASE</code> 是 <code>import.meta.env.VITE_API_URL || '/api'</code>，开发时由 <code>vite.config.ts</code> 把 <code>/api</code> 代理到 <code>http://127.0.0.1:8080</code>。非 2xx 时先尝试读出 Go 服务返回的 <code>error</code> 字段再抛错，调用方统一 <code>catch (err) { setError(err.message) }</code>。注意 <code>async</code> 之后的 <code>setLoading(false)</code> 与前面的 setter 都属于同一次提交，界面不会出现「错误提示先闪一下、加载态后消失」。</p>

<h3>5. 竞态与 StrictMode：cancelled 标志加 rAF</h3>
<pre><code class="language-tsx">useEffect(() =&gt; {
  let cancelled = false;
  async function load() {
    try {
      const data = await gameApi.getStats();
      if (!cancelled) {
        setStats(data);
        setError(null);
      }
    } catch (e: any) {
      if (!cancelled) {
        setError(e.message || '加载对局记录失败');
      }
    } finally {
      if (!cancelled) setLoading(false);
    }
  }
  load();
  // 用 rAF 延迟触发渐入，避免 React StrictMode 双挂载导致闪烁
  const raf = requestAnimationFrame(() =&gt; {
    if (!cancelled) setVisible(true);
  });
  return () =&gt; { cancelled = true; cancelAnimationFrame(raf); };
}, []);</code></pre>
<p>空依赖表示只在挂载时请求一次。cleanup 里的 <code>cancelled = true</code> 是典型的「忽略过期响应」：组件在请求返回前卸载（或 StrictMode 模拟卸载）后，<code>then</code> 里的 setter 不再执行。<code>raf</code> 被取消后，第二次挂载重新排帧，渐入类只在真正稳定的一帧加上。返回的 JSX 在这之前走 <code>if (loading)</code>、<code>if (error)</code>、<code>if (!stats) return null</code> 三个提前分支，都是普通的条件渲染，不涉及任何特殊 API。</p>

<h3>6. Next.js 根布局：服务端组件里的内联脚本</h3>
<pre><code class="language-tsx">export default function RootLayout({ children }: Readonly&lt;{ children: ReactNode }&gt;) {
  return (
    &lt;html lang="zh-CN"&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: 'try{history.scrollRestoration="manual"}catch(e){}',
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;
        &lt;AppShell&gt;{children}&lt;/AppShell&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  );
}</code></pre>
<p>这个文件没有 <code>"use client"</code>，是服务端组件；同文件里还导出了 <code>metadata</code>（标题「SynapseMind 突触智学」）。<code>AppShell</code> 本身也是服务端组件，其内部导入的 <code>AccountMenu</code>、<code>ScrollMemory</code>、<code>BrandOrb</code>、<code>ScrollRule</code>、<code>PointerField</code> 才是客户端组件——RSC 树在叶子处遇到客户端引用，只把引用和序列化 props 送进 RSC payload，交互代码按需进入浏览器包。内联脚本放在 <code>&lt;head&gt;</code> 而不是 <code>useEffect</code>，是为了早于浏览器恢复滚动执行；源码注释里写得很清楚，放进 effect 会出现「先停在页底、再滑到页顶」。</p>

<h3>7. 交题页：客户端请求、内存交接与跳转</h3>
<pre><code class="language-tsx">async function start(input: CreateSessionInput) {
  setBusy(true);
  setError(null);
  try {
    const session = await createSession(input);
    handOffSession(session);
    router.push(\`/diagnose/\${session.session_id}\`);
  } catch (caught) {
    if (isUnauthorized(caught)) {
      setBusy(false);
      router.push("/login?next=/");
      return;
    }
    setError(caught instanceof Error ? caught.message : "开始失败，请稍后重试。");
    setBusy(false);
  }
}</code></pre>
<p><code>createSession</code> 是对 <code>request&lt;SessionResponse&gt;("/api/v1/sessions", { method: "POST", body: JSON.stringify(input) })</code> 的薄封装，成功时先写交接槽再导航。<code>isUnauthorized</code> 判断的是 <code>ApiError.status === 401</code>，此时表单没有错，只是缺 cookie，于是把用户送去登录页并在 <code>next</code> 里带上回跳地址。注意 <code>setBusy(false)</code> 在成功路径没有调用：页面马上卸载，不需要也不应该在卸载后更新状态。</p>

<h3>8. 追问页：先用交接数据，没有才发 GET</h3>
<pre><code class="language-tsx">useEffect(() =&gt; {
  const handed = adoptSession(sessionId);
  if (handed) {
    setSession(handed);
    return;
  }
  let cancelled = false;
  getSession(sessionId)
    .then((value) =&gt; {
      if (!cancelled) setSession(value);
    })
    .catch((caught) =&gt; {
      if (!cancelled) {
        if (isUnauthorized(caught)) {
          setAuthRequired(true);
        } else {
          setError(caught instanceof Error ? caught.message : "加载会话失败。");
        }
      }
    });
  return () =&gt; {
    cancelled = true;
  };
}, [sessionId]);</code></pre>
<p>这个 effect 体现了客户端路由与数据层的配合：<code>sessionId</code> 来自 <code>useParams&lt;{ sessionId: string }&gt;()</code>，作为依赖保证换一个会话就重新取数；<code>adoptSession</code> 会校验并清空交接槽，防止把 A 会话的对象显示在 B 会话的地址下；<code>cancelled</code> 防止快速切换会话时旧响应覆盖新状态。页面随后用 <code>setSession(await submitTurn(...))</code> 推进轮次，遇到 409 冲突则调用 <code>refreshAfterConflict</code> 重新拉取最新会话并提示用户，而不是盲目重试——这和 React 本身无关，但正是「服务器是唯一事实来源、组件只投影状态」这一原则在 Hooks 里的落地。</p>
<p>把这几段串起来看：JSX 描述界面，<code>createRoot</code> 负责挂载与调度，Fiber 用双缓冲和优先级把渲染切片，Hooks 把状态与副作用挂到 Fiber 链表上，Next.js 则在这套运行时之上加了服务端组件、客户端边界与水合。理解每一层各自负责什么之后，再回头看 <code>useEffect</code> 依赖、<code>key</code>、<code>"use client"</code> 这些日常写法，就不再是规则记忆，而是可以推导的结果。</p>`;export{e as default};
