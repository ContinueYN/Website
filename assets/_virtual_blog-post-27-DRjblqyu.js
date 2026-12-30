const e=`<p>五种策略里有两个跑在 Python 里，其中一个要加载 176 MiB 的 PyTorch 模型；而面向用户的只有一个 8080 端口的 Go 二进制和一份 React 静态页面。GomokuMind 的服务端没有用任何 Web 框架，路由是一个手写的 <code>switch</code>，对局存在内存的 <code>RWMutex</code> 字典里，胜负记录落在 <code>records.json</code>，Python 侧则靠「启动时拉起、JSON Lines 一问一答」的持久子进程接入统一的 <code>Strategy</code> 接口。这篇讲这套编排是怎么搭起来的，以及前端如何把四种对局模式做成一个顺手的产品。</p>

<h2>实现效果</h2>

<h3>打开页面看到的界面</h3>

<ul>
<li><strong>页头</strong>：标题 <code>GomokuMind</code> 加副标题「15×15 五子棋AI对战平台」，右侧是「对局记录 / 返回对局」切换按钮和四主题切换器；标题前的图标随主题更换（<code>/icons/spring.ico</code>、<code>autumn.ico</code>、<code>winter.ico</code>、<code>starry.ico</code>）。</li>
<li><strong>诗句背景</strong>：棋盘左右各有一列古风诗句（<code>poem-1.svg</code> 到 <code>poem-4.svg</code>，左列 <code>poem-3</code>/<code>poem-4</code>，右列 <code>poem-1</code>/<code>poem-2</code>），由 GSAP 以 36 秒一个周期循环滚动，左列向下、右列向上，列表复制一份首尾相接实现无缝循环。</li>
<li><strong>创建面板</strong>：四种模式——执黑先手、执白后手、双人对战、AI 对战。人机模式下从下拉框选对手策略（MCTS / Alpha-Beta / Minimax / heuristic / AlphaZero）；AI 对战下分别给黑棋、白棋各选一个策略，并提示「对局有 1.5 秒落子间隔，可暂停观察」。</li>
<li><strong>对局页</strong>：状态栏实时显示「你的回合 (黑棋)」「白棋 思考中...」「黑棋获胜！」；下方是黑方 / 白方身份与已走步数；按钮区有「新游戏」、托管开关（人机模式下显示为「开启托管 / 取消托管」，AI 对战模式下显示为「开始对弈 / 取消托管」），以及人机模式专属的「AI 代下」：先在下拉框里选一个策略，再点按钮让它在你的回合替你走一手。</li>
<li><strong>棋盘</strong>：Canvas 自绘 15×15 网格、九个星位、带径向渐变与高光的棋子、最后一手的红点与外环高亮；鼠标悬停时在空位显示半透明的当前方棋子预览；对局中所有非人类回合的点击都会被忽略。</li>
<li><strong>结束反馈</strong>：终局后弹出结算层，写明胜负、获胜方身份与总手数，可直接点「新游戏」。同时后端把这条对局写入 <code>records.json</code>。</li>
<li><strong>对局记录页</strong>：五张统计卡（总局数、黑棋胜及其占比、白棋胜及其占比、平局、平均手数）、按 AI 类型聚合的胜率条形图（含胜 / 负 / 总局数），以及最近 20 条对局表格（时间、黑方、白方、结果徽章、手数）。README 记录的 <code>records.json</code> 包含 90 条历史对局，其中既有 AI 互搏也有人类对战。</li>
</ul>

<h3>服务端对外暴露的接口</h3>

<table>
<thead><tr><th>方法</th><th>路径</th><th>请求体</th><th>响应</th><th>说明</th></tr></thead>
<tbody>
<tr><td>GET</td><td><code>/api/health</code></td><td>—</td><td><code>{"status":"ok"}</code></td><td>健康检查</td></tr>
<tr><td>POST</td><td><code>/api/gomoku</code></td><td><code>{"black_ai?","white_ai?"}</code></td><td><code>{"game":{...}}</code></td><td>创建对局，字段缺省即人类</td></tr>
<tr><td>GET</td><td><code>/api/gomoku</code></td><td>—</td><td><code>{"games":[...]}</code></td><td>列出内存中所有对局</td></tr>
<tr><td>GET</td><td><code>/api/gomoku/:id</code></td><td>—</td><td><code>{"game":{...}}</code></td><td>读取最新状态</td></tr>
<tr><td>PUT</td><td><code>/api/gomoku/:id</code></td><td><code>{"row","col"}</code></td><td><code>{"game":{...}}</code></td><td>人类落子</td></tr>
<tr><td>POST</td><td><code>/api/gomoku/:id/ai-move</code></td><td><code>{"ai?"}</code></td><td><code>{"move":{...},"game":{...}}</code></td><td>AI 落子，可临时指定策略</td></tr>
<tr><td>DELETE</td><td><code>/api/gomoku/:id</code></td><td>—</td><td><code>{"message":"已删除"}</code></td><td>从内存移除</td></tr>
<tr><td>GET</td><td><code>/api/stats</code></td><td>—</td><td><code>StatsResponse</code></td><td>聚合统计 + 最近 20 条记录</td></tr>
<tr><td>GET</td><td><code>/api/records?limit=N</code></td><td>—</td><td><code>{"records":[...]}</code></td><td>按完成时间倒序，limit 默认 50、上限 200</td></tr>
</tbody>
</table>

<p>所有错误都用统一格式 <code>{"error":"..."}</code> 返回，并配上对应状态码：找不到对局是 404「游戏不存在」，请求体解析失败或非法落子是 400，AI 计算出的落子被引擎拒绝是 500。对局对象 <code>Game</code> 的字段固定为 <code>id / board / current_player / status / move_history / black_ai / white_ai / created_at / updated_at</code>，前端类型定义与它一一对应。</p>

<h3>部署形态</h3>

<p>开发时是两条命令：<code>go run ./server</code> 起 8080，<code>cd frontend &amp;&amp; npm run dev</code> 起 3000，Vite 把 <code>/api</code> 代理到 <code>http://127.0.0.1:8080</code>。生产时只要一个容器：<code>docker compose up -d</code>，浏览器访问 8080 即可，Go 进程同时承担 API 和前端静态文件服务。镜像里只有 Go 策略与前端产物，没有 Python/PyTorch，因此 AlphaZero 与 Minimax 在容器中初始化失败后会自动降级为 Heuristic，启动日志里会打印对应警告。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>整体分层</h3>

<pre><code class="language-text">React SPA (frontend/src)
   │  fetch /api/*   （开发态经 Vite 代理 :3000 → :8080，生产态同源）
   ▼
Go net/http 单入口 router()  :8080   (server/main.go)
   ├─ /api/gomoku...   → GameStore(RWMutex) → game-engine.GameEngine
   ├─ 策略工厂 getStrategy(aiType) → game_engine.Strategy
   │     ├─ heuristic / mcts / alphabeta   进程内直接调用
   │     ├─ minimax  → MinimaxStrategy   ⇄ JSON Lines ⇄ python minimax.py --serve
   │     └─ alphazero → AlphaZeroStrategy ⇄ JSON Lines ⇄ python infer.py &lt;model&gt;
   ├─ /api/records, /api/stats → RecordStore(RWMutex) → records.json（临时文件 + rename）
   └─ 其余路径 → frontend/dist 静态文件，未命中回退 index.html</code></pre>

<table>
<thead><tr><th>层次</th><th>技术</th><th>职责</th></tr></thead>
<tbody>
<tr><td>表现层</td><td>React 18 + TypeScript 5 + Vite 5 + GSAP</td><td>对局交互、Canvas 棋盘、主题与诗句、记录页</td></tr>
<tr><td>API 层</td><td>Go 标准库 <code>net/http</code></td><td>路由分发、CORS、JSON 编解码、静态文件与 SPA 回退</td></tr>
<tr><td>策略层</td><td>五个 <code>Strategy</code> 实现 + 工厂</td><td>Go 原生三策略；两个 Python 持久子进程桥接</td></tr>
<tr><td>引擎层</td><td><code>game-engine</code> 包</td><td>15×15 棋盘、落子校验、增量判胜、回合切换</td></tr>
<tr><td>持久化层</td><td><code>records.json</code>（运行时生成，已加入 .gitignore）</td><td>终局记录追加与统计聚合</td></tr>
</tbody>
</table>

<h3>关键设计决策</h3>

<ul>
<li><strong>一个接口收束五种实现。</strong>策略只暴露 <code>Name()</code> 与 <code>GetMove(board, player)</code>，请求级差异（是否走子进程、要跑多少模拟、模型在哪）全部被包在各自的构造函数里。服务端永远只面向接口编程，锦标赛脚本和 HTTP 处理器调用的是同一套代码。</li>
<li><strong>对局存内存，战绩落磁盘。</strong><code>GameStore</code> 里存引擎实例和展示快照两张 map，服务重启后未完成的对局丢失，源码注释也写明「适合演示/调试」；而决定排名的胜负记录必须持久化，因此独立成 <code>RecordStore</code>，每次 <code>Add</code> 立即原子写盘。</li>
<li><strong>Python 桥接用持久子进程 + JSON Lines。</strong>首用即在启动时拉起并常驻，避免每步重新导入 PyTorch；协议极简——一行一个 JSON，请求写 stdin、响应读 stdout，不用任何 RPC 框架。两个包装器各持一把 <code>sync.Mutex</code> 串行化管道访问，任何通信或推理错误统一回退到棋盘中心 <code>(7,7)</code>，保证对局不中断。</li>
<li><strong>失败必须能降级。</strong>AlphaZero 启动等待就绪的超时是 60 秒，Minimax 是 30 秒；任一初始化失败只打印警告、把对应单例留为 <code>nil</code>，工厂遇到 <code>nil</code> 时返回 Heuristic。这样纯 Go 环境、Docker 镜像、缺模型文件的机器都能把服务跑起来。</li>
<li><strong>前端不引入状态库。</strong>所有状态集中在 <code>App.tsx</code> 的 10 个 <code>useState</code> 与 1 个 <code>useRef</code>（定时器句柄）里，子组件全部是受控的展示组件；主题用 <code>data-theme</code> 属性 + CSS 变量切换，棋盘这种 Canvas 绘制需要真实色值的部分额外维护了 <code>BOARD_THEMES</code> 映射表。</li>
<li><strong>镜像多阶段构建、非 root 运行。</strong>前端与后端分别在 node 与 golang 镜像里构建，最终镜像只有 alpine 基础层 + Go 二进制 + <code>frontend/dist</code>；Python 相关文件都以注释形式预留，需要时自行打开。</li>
</ul>

<p><code>Dockerfile</code> 的三个阶段如下（省略了注释行）：</p>

<pre><code class="language-docker"># ---- Stage 1: 构建前端 ----
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ---- Stage 2: 构建 Go 后端 ----
FROM golang:1.26-alpine AS backend-builder
WORKDIR /app
COPY go.mod ./
COPY game-engine/ game-engine/
COPY server/ server/
COPY strategies/ strategies/
RUN go build -ldflags="-s -w" -o /server ./server

# ---- Stage 3: 最终运行镜像 ----
FROM alpine:3.21
RUN adduser -D -H -h /app appuser
WORKDIR /app
COPY --from=backend-builder /server /app/server
COPY --from=frontend-builder /app/frontend/dist /app/frontend/dist
USER appuser
EXPOSE 8080
CMD ["/app/server"]</code></pre>

<blockquote><code>docker-compose.yml</code> 里只定义一个服务：构建上下文为仓库根目录，映射 <code>8080:8080</code>，<code>restart: unless-stopped</code>，并把宿主机的 <code>./records.json</code> 挂到 <code>/app/records.json</code>，让对局记录在容器重建后仍然保留。实践报告 6.3 节里那个 backend + frontend 双服务的 compose 是早期方案，现行仓库已改为单服务。</blockquote>

<h2>原理拆解</h2>

<h3>一次 AI 落子的完整链路</h3>

<ol>
<li>前端 <code>triggerAIMove(aiOverride?)</code> 调用 <code>gameApi.getAIMove(game.id, aiOverride)</code>，即 <code>POST /api/gomoku/:id/ai-move</code>，请求体只有可选的 <code>{"ai": "..."}</code>。</li>
<li>Go 的 <code>aiMoveHandler</code> 先在写锁内取出引擎与展示快照，校验对局未结束，再决定用哪个策略：优先读对局创建时记录的 <code>info.BlackAI</code> 或 <code>info.WhiteAI</code>（按 <code>eng.CurrentTurn</code> 选边）；如果为空，就尝试解析请求体里的 <code>ai</code> 字段；仍为空则默认 <code>heuristic</code>。这正是「托管 / AI 代下」能临时覆盖策略的原因——人机对局创建时人类那一侧没传 AI 类型，代下请求里的 <code>ai</code> 就会被采用。</li>
<li><code>getStrategy(aiType)</code> 返回实现：MCTS 每次新建 <code>NewMCTSStrategy(500)</code>，Alpha-Beta 每次新建 <code>NewAlphaBetaStrategy(4)</code>，AlphaZero 与 Minimax 返回启动时创建的单例，其余落回 Heuristic。</li>
<li>处理器把 <code>eng.GetBoardState()</code>（<code>[15][15]int</code>，1 黑 2 白 0 空）和 <code>eng.GetCurrentPlayerInt()</code> 交给 <code>strategy.GetMove</code>。Go 策略在进程内算完返回；Python 策略在互斥锁保护下走管道：Go 端把棋盘转成 <code>[][]int</code> 序列化成一行 JSON 写入子进程 stdin，阻塞读回一行响应，反序列化出 <code>row/col</code>。</li>
<li>处理器调用 <code>eng.MakeMove(row, col)</code>，随后 <code>engineToGame</code> 把引擎状态转成对外 <code>Game</code>：<code>GameOver</code> 决定 <code>status</code>（<code>black_win</code>/<code>white_win</code>/<code>draw</code>），<code>MoveHistory</code> 转成 <code>[]Move</code>，<code>CurrentTurn</code> 转成 1/2。</li>
<li>释放写锁。若对局刚结束且 <code>recordStore != nil</code>，构造 <code>GameRecord</code> 调用 <code>Add</code> 写盘；最后返回 <code>MoveResponse{Move, Game}</code>，前端 <code>setGame(res.game)</code> 触发棋盘重绘，并在下一次 effect 里决定是否继续让 AI 走。</li>
</ol>

<h3>并发模型：三把锁各自的边界</h3>

<ul>
<li><strong><code>store.mu</code>（RWMutex）</strong>保护 <code>games</code>/<code>infos</code> 两张 map。读接口（<code>getGameHandler</code>、<code>listGamesHandler</code>）拿读锁，落子与删除拿写锁。<code>aiMoveHandler</code> 与 <code>makeMoveHandler</code> 的策略计算 / 落子 / 快照刷新都在写锁内完成，写盘放在解锁之后。源码注释很坦诚地写了这个取舍：AI 思考期间整个服务器的所有对局操作都会被阻塞，生产环境应把策略计算移到锁外、只在落子时加锁。对单机演示来说，它换来的是「取棋盘—算棋—落子—写记录」这四步对同一局完全原子，不会出现两步棋同时基于同一个局面计算的竞态。</li>
<li><strong><code>MinimaxStrategy.mu</code> / <code>AlphaZeroStrategy.mu</code>（Mutex）</strong>保护子进程的 stdin/stdout。管道是严格的「发一行、收一行」请求-响应模型，没有请求 ID，如果两个 HTTP 请求并发写同一个 stdin，响应就会错配，所以整段「序列化 → 写 → 读 → 反序列化」必须串行。代价是两个 AI 对战时，即使黑白两侧用的是同一个 AlphaZero 单例，也只能一步一步排队算。</li>
<li><strong><code>idMu</code></strong> 只保护自增计数器，<code>nextID</code> 生成 <code>game_&lt;毫秒时间戳&gt;_&lt;序号&gt;</code>，与业务锁分开以免无谓竞争。</li>
<li><strong><code>RecordStore.mu</code>（RWMutex）</strong>保护 <code>records</code> 切片：<code>Add</code> 持写锁完成「追加 + 落盘」，<code>Records</code> 与 <code>Stats</code> 持读锁做拷贝与聚合。<code>Records</code> 返回的是倒序副本，调用方改不到内部切片。</li>
</ul>

<h3>Go ↔ Python 的 JSON Lines 协议不变量</h3>

<ol>
<li><strong>第一行必须是就绪信号。</strong>两个 Python 入口启动完成后第一件事都是 <code>print(json.dumps({"status": "ready"}), flush=True)</code>；Go 端在 <code>NewXxxStrategy</code> 里起一个 goroutine 读第一行，主流程用 <code>select</code> 等它或等超时。就绪行里带 <code>error</code> 或 <code>status != "ready"</code> 都按初始化失败处理并清理子进程。</li>
<li><strong>stdout 只允许出现协议 JSON。</strong>AlphaZero 的 <code>infer.py</code> 把 <code>logging.basicConfig</code> 的 <code>stream</code> 显式设为 <code>sys.stderr</code>，注释写明「避免污染 stdout 上的 JSON Lines 协议」；Go 端把 <code>cmd.Stderr = os.Stderr</code> 直接接到自己的 stderr 方便看模型加载日志。</li>
<li><strong>异常不杀进程。</strong>Python 端对非法 JSON、缺少 <code>board</code> 字段、推理异常都只输出一行 <code>{"error": "..."}</code> 并 <code>continue</code>；Go 端读到 <code>error</code> 字段或任意一步失败时记录日志并返回 <code>(7,7)</code> 兜底。</li>
<li><strong>退出是可协商的。</strong><code>Close</code> 先往 stdin 写 <code>quit\\n</code>（Python 事件循环识别 <code>quit</code>/<code>exit</code> 后跳出），再关闭 stdin，最后 <code>Process.Kill()</code> + <code>Wait()</code> 回收，避免僵尸进程。<code>main</code> 里用 <code>defer azStrategy.Close()</code> / <code>defer minimaxStrategy.Close()</code> 挂上。</li>
<li><strong>棋盘方向的约定。</strong>两边都用 <code>0=空、1=黑、2=白</code>，Go 端把 <code>[15][15]int</code> 的每一行切片成 <code>[][]int</code> 交给 <code>encoding/json</code>；Python 端 <code>infer.py</code> 在进入 MCTS 前再做一次 <code>go_board_to_canonical</code>（当前玩家 → +1、对手 → -1），Minimax 则直接用 1/2 的数组配合 <code>3 - player</code> 求对手颜色。</li>
</ol>

<h3>对局记录：原子写与统计口径</h3>

<p><code>NewRecordStore</code> 在启动时读取 <code>records.json</code>，文件不存在就从空列表开始，这是首次运行的正常路径；文件存在但 JSON 损坏则返回错误，<code>main</code> 会警告并让 <code>recordStore</code> 保持 <code>nil</code>，此后所有写记录的分支都被 <code>recordStore != nil</code> 挡住，服务照常可用。写入采用「先写 <code>records.json.tmp</code>，再 <code>os.Rename</code> 覆盖」的两步法，同一文件系统内的 rename 是原子的，进程在写入中途被杀也不会留下半截 JSON。<code>Stats</code> 的聚合口径是：按 <code>Winner</code> 字段统计黑胜 / 白胜 / 平局；按 AI 类型分别统计黑白两侧，<code>""</code> 与 <code>"human"</code> 跳过；平局既不算胜也不算负；<code>win_rate = wins / total * 100</code>，前端条形图直接把 <code>win_rate</code> 当百分比宽度用。</p>

<h3>前端状态机：两个判定函数撑起四种模式</h3>

<table>
<thead><tr><th>状态</th><th>含义</th><th>谁在设置</th></tr></thead>
<tbody>
<tr><td><code>game</code></td><td>当前对局完整快照；<code>null</code> 时显示创建面板</td><td><code>createGame</code> / <code>handleMove</code> / <code>triggerAIMove</code></td></tr>
<tr><td><code>config</code></td><td>前端侧模式与黑白身份（后端不存 mode，只存黑白 AI 字符串）</td><td><code>createGame(cfg)</code></td></tr>
<tr><td><code>loading</code></td><td>创建对局或人类落子请求进行中</td><td><code>createGame</code> / <code>handleMove</code></td></tr>
<tr><td><code>aiThinking</code></td><td>AI 请求进行中，显示「思考中」并阻止点击</td><td><code>triggerAIMove</code></td></tr>
<tr><td><code>autoPlay</code></td><td>托管 / AI 对战启动开关</td><td>托管按钮；创建对局时重置为 false</td></tr>
<tr><td><code>hintAI</code></td><td>「AI 代下」临时使用的策略，默认 <code>mcts</code></td><td>代下拉框</td></tr>
<tr><td><code>view</code></td><td><code>game</code> 或 <code>records</code></td><td>页头切换按钮、<code>createGame</code></td></tr>
<tr><td><code>gameOverDismissed</code></td><td>终局弹窗是否已被手动关闭</td><td>关闭/新游戏按钮；<code>game.status</code> 变为非 playing 时重置</td></tr>
</tbody>
</table>

<p>驱动 AI 是否落子的是两层判定。<code>isCurrentPlayerAI()</code> 回答「现在轮到的是不是 AI」：pvp 恒为 false；ai_vs_ai 恒为 true；pve 模式看当前回合对应的 <code>blackKind</code>/<code>whiteKind</code>，若 <code>autoPlay</code> 为真（已托管）则人类一侧也算 AI。<code>canHumanMove()</code> 回答「人类现在能不能点棋盘」：必须对局存在且 <code>status === 'playing'</code>、不在 <code>aiThinking</code> 或 <code>loading</code>，ai_vs_ai 直接 false，pvp 直接 true，托管中 false，否则要求当前回合方身份是 <code>human</code>。两个函数都包在 <code>useCallback</code> 里并把用到的字段列进依赖数组，避免定时器回调里拿到过期闭包。</p>

<p>AI 自动落子的 effect 以 <code>setTimeout</code> 驱动并返回清理函数：AI 对战间隔 1500ms（<code>AI_MOVE_DELAY</code>），人机响应间隔 500ms（<code>AI_RESPONSE_DELAY</code>）。AI 对战不会在创建后自动开打，需要用户点「开始对弈」把 <code>autoPlay</code> 置真，这是为了让两个 AI 的对局可以在旁边观察、随时暂停。这里有一个容易忽略的点：effect 的依赖里只放了 <code>game?.id</code>、<code>config?.mode</code>、<code>autoPlay</code>、<code>isCurrentPlayerAI</code>、<code>triggerAIMove</code>，每次 <code>setGame</code> 换到新状态时 <code>isCurrentPlayerAI</code> 的引用随 <code>game.current_player</code> 变化而更新，从而重新安排下一次定时器；<code>game.status</code> 变成胜负后 <code>isCurrentPlayerAI</code> 虽仍按当前回合返回真，但 effect 开头的 <code>game.status !== 'playing'</code> 会直接 return，循环随之停止。</p>

<h3>Canvas 棋盘：固定坐标系与最近格点吸附</h3>

<p>棋盘常量是 <code>BOARD_SIZE = 15</code>、<code>CELL_SIZE = 36</code>、<code>PADDING = 30</code>，画布边长 <code>CANVAS_SIZE = PADDING * 2 + CELL_SIZE * (BOARD_SIZE - 1) = 564</code> 像素，交点 <code>(r, c)</code> 的像素坐标恒为 <code>(PADDING + c*CELL_SIZE, PADDING + r*CELL_SIZE)</code>。绘制函数 <code>drawBoard</code> 每次全量重绘：线性渐变底、15×15 网格线（<code>globalAlpha = 0.7</code>）、九个星位点、逐颗棋子（先画偏移 2px 的半透明阴影，再画从左上 <code>(x-4, y-4)</code> 起的径向渐变主体，描边，最后叠一个半径 0.25 倍的白色高光）、最后一手的实心点加外环、以及悬停预览。重绘由依赖数组 <code>[board, lastMove, hoverPos, currentPlayer, disabled, boardColors]</code> 触发，悬停位置变化也在其中，所以鼠标移动时整盘会重画一次——对 564×564 的画布和几十颗棋子来说开销可以忽略。</p>

<p>点击映射用 <code>Math.round((x - PADDING) / CELL_SIZE)</code> 做最近格点吸附，坐标落在 <code>[0, 15)</code> 之外返回 <code>null</code>；<code>handleClick</code> 在 <code>disabled</code> 或目标格非空时直接返回。<code>getBoundingClientRect</code> 取的是元素实际显示尺寸，画布没有被 CSS 缩放时像素坐标与逻辑坐标一致。</p>

<h3>主题与诗句层的实现方式</h3>

<p>主题键是 <code>spring / autumn / winter / starry</code>，<code>App</code> 的 effect 把当前键写到 <code>document.documentElement</code> 的 <code>data-theme</code> 属性上，<code>App.css</code> 里各主题的 CSS 变量随之生效，标题、按钮、卡片都在切换瞬间换色。棋盘是 Canvas，读不到 CSS 变量，于是 <code>themes/index.ts</code> 额外导出了 <code>BOARD_THEMES: Record&lt;ThemeKey, BoardThemeColors&gt;</code>，每个主题给出 11 个颜色值（底渐变起止、线、星位、黑白棋子的渐变起止与描边、最后一手标记色），<code>App</code> 用 <code>useMemo</code> 取出后作为 <code>boardColors</code> 传给 <code>Board</code>。诗句层则是两个绝对定位的竖向 <code>poem-zone</code>，内部 <code>poem-track</code> 把两张 SVG 复制一份凑成四张，GSAP 在 <code>gsap.context</code> 里做 <code>yPercent</code> 从 -100 到 100（右列相反）的线性无限循环，位移恰好等于一份内容的高度，因此循环点视觉上无缝；组件卸载时 <code>ctx.revert()</code> 清理动画。</p>

<h2>代码讲解</h2>

<h3>1. 统一策略接口（game-engine/strategy.go）</h3>

<p>整个系统能换策略如换插件，靠的就是这两行方法签名。棋盘用定长数组传值，策略拿不到引擎引用，天然线程安全。</p>

<pre><code class="language-go">package game_engine

// 策略接口 - 所有策略必须实现此接口
type Strategy interface {
	// 获取策略名称
	Name() string

	// 根据当前棋盘状态推荐下一步落子
	// board: 棋盘状态 (1=黑棋, 2=白棋, 0=空位)
	// player: 当前玩家 (1=黑棋, 2=白棋)
	// 返回: 推荐的落子位置
	GetMove(board [BoardSize][BoardSize]int, player int) Move
}</code></pre>

<h3>2. 策略工厂与服务启动（server/main.go）</h3>

<p><code>getStrategy</code> 是 AI 类型字符串到实现的分发点。MCTS 与 Alpha-Beta 每次新建实例（无状态，开销极小）；AlphaZero 与 Minimax 是全局单例，为 <code>nil</code> 时降级 Heuristic。<code>main</code> 里先拉起两个 Python 子进程并挂上 <code>defer Close</code>，再加载记录存储、探测前端产物，最后把 <code>router</code> 作为唯一入口交给 <code>http.ListenAndServe</code>。</p>

<pre><code class="language-go">func getStrategy(aiType string) game_engine.Strategy {
	switch AIType(aiType) {
	case AIMCTS:
		return mcts.NewMCTSStrategy(500)
	case AIAlphaBeta:
		return alphabeta.NewAlphaBetaStrategy(4)
	case AIAlphaZero:
		if azStrategy != nil {
			return azStrategy
		}
		return heuristic.NewHeuristicStrategy() // 初始化失败时降级
	case AIMinimax:
		if minimaxStrategy != nil {
			return minimaxStrategy
		}
		return heuristic.NewHeuristicStrategy()
	default:
		return heuristic.NewHeuristicStrategy()
	}
}

// main 中（节选）：
modelPath := filepath.Join("strategies", "alphazero", "checkpoint_11.pth.tar")
azStrategy, err = alphazero.NewAlphaZeroStrategy(modelPath)
if err != nil {
	log.Printf("警告: AlphaZero 策略初始化失败: %v", err)
} else {
	defer azStrategy.Close()
}
minimaxStrategy, err = minimax.NewMinimaxStrategy()
if err != nil {
	log.Printf("警告: Minimax 策略初始化失败: %v", err)
} else {
	defer minimaxStrategy.Close()
}
recordStore, err = NewRecordStore(filepath.Join(".", "records.json"))
initStatic() // 若 frontend/dist/index.html 存在则启用静态文件服务
log.Fatal(http.ListenAndServe(":8080", http.HandlerFunc(router)))</code></pre>

<h3>3. AI 落子处理器（server/main.go）</h3>

<p>下面保留了类型选择的全部逻辑，并省略了重复的写记录分支（与人类落子处完全相同）。注意两点：整个「读快照—选策略—算棋—落子—刷新快照」都在 <code>store.mu</code> 写锁内，循环外的 <code>recordStore.Add</code> 在解锁之后；返回体比普通接口多一个 <code>move</code> 字段，前端据此知道 AI 实际下在了哪里。</p>

<pre><code class="language-go">func aiMoveHandler(w http.ResponseWriter, r *http.Request, id string) {
	store.mu.Lock()
	eng, ok := store.games[id]
	info, infoOk := store.infos[id]
	if !ok || !infoOk {
		store.mu.Unlock()
		writeError(w, http.StatusNotFound, "游戏不存在")
		return
	}
	if eng.GameOver {
		store.mu.Unlock()
		writeError(w, http.StatusBadRequest, "对局已结束")
		return
	}

	// 1) 优先用创建对局时配置的 AI；2) 为空则读请求体的 ai 字段；3) 仍为空默认 heuristic
	aiType := info.BlackAI
	if eng.CurrentTurn == game_engine.White {
		aiType = info.WhiteAI
	}
	if aiType == "" {
		var body MoveRequest
		if err := json.NewDecoder(r.Body).Decode(&amp;body); err == nil &amp;&amp; body.AI != "" {
			aiType = body.AI
		} else {
			aiType = string(AIHeuristic)
		}
	}

	strategy := getStrategy(aiType)
	boardState := eng.GetBoardState()     // 1=黑 2=白 0=空
	player := eng.GetCurrentPlayerInt()   // 1=黑 2=白
	move := strategy.GetMove(boardState, player)

	if err := eng.MakeMove(move.Row, move.Col); err != nil {
		store.mu.Unlock()
		writeError(w, http.StatusInternalServerError, err.Error())
		return
	}
	updated := engineToGame(id, eng, info.BlackAI, info.WhiteAI)
	updated.CreatedAt = info.CreatedAt
	updated.UpdatedAt = time.Now().Format(time.RFC3339)
	info.UpdatedAt = updated.UpdatedAt
	gameEnded := eng.GameOver
	store.mu.Unlock()

	// 解锁后：若 gameEnded 且 recordStore != nil → recordStore.Add(GameRecord{...})
	writeJSON(w, http.StatusOK, MoveResponse{
		Move: Move{Row: move.Row, Col: move.Col},
		Game: updated,
	})
}</code></pre>

<h3>4. Minimax 的 Go 侧桥接（strategies/minimax/minimax.go）</h3>

<p>构造函数里依次做：定位脚本（先看工作目录，找不到再相对于可执行文件目录）、<code>exec.Command("python", pyScript, "--serve")</code>、建 stdin/stdout 管道、<code>cmd.Start()</code>、起 goroutine 读第一行就绪信号、用 <code>time.After(30*time.Second)</code> 做超时。下面是结构体定义与 <code>GetMove</code> 的核心部分，AlphaZero 的包装器与它结构几乎一致，只是多了模型路径参数、就绪超时改为 60 秒。</p>

<pre><code class="language-go">type MinimaxStrategy struct {
	cmd    *exec.Cmd
	stdin  io.WriteCloser
	stdout *bufio.Reader
	mu     sync.Mutex // 保护 stdin/stdout 的并发访问
}

// 协议消息：minimaxRequest{Board [][]int, Player int}
//       →  minimaxResponse{Row, Col int, Status, Error string}

func (s *MinimaxStrategy) GetMove(board [game_engine.BoardSize][game_engine.BoardSize]int, player int) game_engine.Move {
	s.mu.Lock()
	defer s.mu.Unlock()

	// 定长数组转 2D 切片，JSON 序列化需要 [][]int
	board2D := make([][]int, game_engine.BoardSize)
	for i := 0; i &lt; game_engine.BoardSize; i++ {
		board2D[i] = board[i][:]
	}
	req := minimaxRequest{Board: board2D, Player: player}
	reqJSON, err := json.Marshal(req)
	if err != nil {
		log.Printf("[Minimax] 请求序列化失败: %v", err)
		return game_engine.Move{Row: 7, Col: 7}
	}
	if _, err := fmt.Fprintf(s.stdin, "%s\\n", reqJSON); err != nil {
		log.Printf("[Minimax] 写入请求失败: %v", err)
		return game_engine.Move{Row: 7, Col: 7}
	}
	line, err := s.stdout.ReadString('\\n')
	if err != nil {
		log.Printf("[Minimax] 读取响应失败: %v", err)
		return game_engine.Move{Row: 7, Col: 7}
	}
	var resp minimaxResponse
	if err := json.Unmarshal([]byte(line), &amp;resp); err != nil {
		log.Printf("[Minimax] 解析响应失败: %v (原始数据: %s)", err, line)
		return game_engine.Move{Row: 7, Col: 7}
	}
	if resp.Error != "" {
		log.Printf("[Minimax] 推理错误: %s", resp.Error)
		return game_engine.Move{Row: 7, Col: 7}
	}
	return game_engine.Move{Row: resp.Row, Col: resp.Col}
}</code></pre>

<p>Python 那一侧（<code>minimax.py</code>）的 <code>_serve</code> 循环与之镜像：先打印 <code>{"status": "ready"}</code>，之后 <code>for line in sys.stdin</code> 逐行解析，把 <code>board</code> 转成 <code>np.array(board_data, dtype=np.int8)</code>，调用 <code>engine._search(board, player)</code>（该引擎以 <code>MinimaxPlayer(depth=4, time_limit=2.0)</code> 构造），再把一维 action 用预计算表还原成 <code>row</code>/<code>col</code> 输出 <code>{"row": r, "col": c, "status": "ok"}</code>。</p>

<h3>5. 记录的追加与原子落盘（server/records.go）</h3>

<p><code>Add</code> 在写锁内把记录追加到切片后立刻调用 <code>save</code>；<code>save</code> 用 <code>json.MarshalIndent</code> 生成带缩进的 JSON，先写同目录的 <code>.tmp</code> 临时文件，再 <code>os.Rename</code> 覆盖正式文件。缩进格式让 <code>records.json</code> 可以直接用编辑器或 <code>git diff</code> 查看。</p>

<pre><code class="language-go">// Add 追加一条记录并即时写入磁盘。
func (rs *RecordStore) Add(record GameRecord) error {
	rs.mu.Lock()
	defer rs.mu.Unlock()

	rs.records = append(rs.records, record)
	if err := rs.save(); err != nil {
		return fmt.Errorf("save records: %w", err)
	}
	log.Printf("[RecordStore] 已保存对局 %s: %s vs %s → %s (%d 步)",
		record.ID, record.BlackAI, record.WhiteAI, record.Winner, record.MoveCount)
	return nil
}

// save 将内存中的记录写入 JSON 文件（原子写入：写临时文件 → rename）。
// 调用方必须持有 mu 写锁。
func (rs *RecordStore) save() error {
	data, err := json.MarshalIndent(rs.records, "", "  ")
	if err != nil {
		return fmt.Errorf("marshal records: %w", err)
	}
	tmpPath := rs.filePath + ".tmp"
	if err := os.WriteFile(tmpPath, data, 0644); err != nil {
		return fmt.Errorf("write temp file: %w", err)
	}
	if err := os.Rename(tmpPath, rs.filePath); err != nil {
		return fmt.Errorf("rename temp file: %w", err)
	}
	return nil
}</code></pre>

<h3>6. 前端 API 封装（frontend/src/services/api.ts）</h3>

<p><code>request&lt;T&gt;</code> 统一拼接 <code>API_BASE</code>（优先 <code>VITE_API_URL</code>，否则 <code>/api</code>），先解构出调用方的自定义 headers 再展开，避免覆盖 <code>Content-Type</code>；非 2xx 响应会尝试读取后端返回的 <code>error</code> 字段，读不到就退化为 <code>HTTP &lt;status&gt;</code>，统一以 <code>Error</code> 抛出，由 <code>App</code> 的 <code>error</code> 状态渲染成固定在页面底部居中的可关闭提示条。</p>

<pre><code class="language-ts">const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request&lt;T&gt;(url: string, options?: RequestInit): Promise&lt;T&gt; {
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
}

export const gameApi = {
  createGame: (req: CreateGameRequest) =&gt;
    request&lt;GameResponse&gt;('/gomoku', { method: 'POST', body: JSON.stringify(req) }),
  makeMove: (id: string, req: MoveRequest) =&gt;
    request&lt;GameResponse&gt;(\`/gomoku/\${id}\`, { method: 'PUT', body: JSON.stringify(req) }),
  getAIMove: (id: string, ai?: AIType) =&gt;
    request&lt;MoveResponse&gt;(\`/gomoku/\${id}/ai-move\`, {
      method: 'POST',
      body: ai ? JSON.stringify({ ai }) : undefined,
    }),
  getStats: () =&gt; request&lt;StatsResponse&gt;('/stats'),
  // 其余：getGame / listGames / deleteGame / healthCheck / getRecords
};</code></pre>

<h3>7. 前端回合判定与 AI 自动循环（frontend/src/App.tsx）</h3>

<p><code>isCurrentPlayerAI</code> 与 <code>canHumanMove</code> 是所有交互的门闸，棋盘是否可点、状态栏显示「你的回合」还是「思考中」、effect 是否安排下一次 AI 请求，全部由这两个函数推导。下面的自动循环 effect 把定时器句柄存在 <code>timerRef</code> 里并在清理函数中 <code>clearTimeout</code>，保证状态变化或组件卸载后不会有延迟回调落到旧对局上。</p>

<pre><code class="language-ts">const AI_MOVE_DELAY = 1500;    // AI vs AI 模式下的落子间隔 (ms)
const AI_RESPONSE_DELAY = 500; // PvE 模式下 AI 响应间隔 (ms)

const isCurrentPlayerAI = useCallback((): boolean =&gt; {
  if (!game || !config) return false;
  const isBlack = game.current_player === 1;
  const kind = isBlack ? config.blackKind : config.whiteKind;
  if (config.mode === 'pvp') return false;
  if (config.mode === 'ai_vs_ai') return true;
  if (config.mode === 'pve_black' || config.mode === 'pve_white') {
    return autoPlay || kind !== 'human';
  }
  return false;
}, [game?.current_player, game?.status, config?.mode, config?.blackKind, config?.whiteKind, autoPlay]);

// AI 自动落子循环
useEffect(() =&gt; {
  if (!game || game.status !== 'playing' || !config) return;
  if (!isCurrentPlayerAI()) return;
  if (config.mode === 'ai_vs_ai' &amp;&amp; !autoPlay) return; // 需手动「开始对弈」

  const delay = config.mode === 'ai_vs_ai' ? AI_MOVE_DELAY : AI_RESPONSE_DELAY;
  timerRef.current = setTimeout(() =&gt; { triggerAIMove(); }, delay);
  return () =&gt; { if (timerRef.current) clearTimeout(timerRef.current); };
}, [game?.id, config?.mode, autoPlay, isCurrentPlayerAI, triggerAIMove]);</code></pre>

<p>与之配套的 <code>triggerAIMove(aiOverride?)</code> 在请求前把 <code>aiThinking</code> 置真、结束后在 <code>finally</code> 里复位，并把 <code>res.game</code> 写回状态；「AI 代下」按钮走的是同一个函数，只是传入下拉框里的 <code>hintAI</code>，对应后端 <code>ai-move</code> 处理器读取请求体 <code>ai</code> 字段的分支。</p>

<h3>8. Canvas 棋盘的重绘与坐标映射（frontend/src/components/Board.tsx）</h3>

<p>下面节选了最后一手标记的绘制、像素到行列的换算以及点击处理。坐标换算用 <code>Math.round</code> 把点击吸附到最近的交叉点，即使点在两格之间偏一点也能落到正确位置；<code>onMove</code> 只负责把行列抛给父组件，所有请求与状态更新都在 <code>App</code> 的 <code>handleMove</code> 里完成，组件本身无任何网络逻辑。</p>

<pre><code class="language-ts">const BOARD_SIZE = 15;   // 15×15 标准五子棋盘
const CELL_SIZE = 36;    // 单元格像素大小
const PADDING = 30;      // 棋盘四周留白
const CANVAS_SIZE = PADDING * 2 + CELL_SIZE * (BOARD_SIZE - 1); // 564

// ---- drawBoard 中：最后一手标记 ----
if (lastMove) {
  const x = PADDING + lastMove.col * CELL_SIZE;
  const y = PADDING + lastMove.row * CELL_SIZE;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fillStyle = boardColors.lastMove;
  ctx.fill();
  ctx.beginPath();                      // 外光环
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.strokeStyle = boardColors.lastMove;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.5;
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// ---- 鼠标坐标 → 棋盘行列（最近格点吸附）----
const getGridPos = (e: React.MouseEvent&lt;HTMLCanvasElement&gt;): [number, number] | null =&gt; {
  const canvas = canvasRef.current;
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const col = Math.round((x - PADDING) / CELL_SIZE);
  const row = Math.round((y - PADDING) / CELL_SIZE);
  if (row &gt;= 0 &amp;&amp; row &lt; BOARD_SIZE &amp;&amp; col &gt;= 0 &amp;&amp; col &lt; BOARD_SIZE) {
    return [row, col];
  }
  return null;
};

const handleClick = (e: React.MouseEvent&lt;HTMLCanvasElement&gt;) =&gt; {
  if (disabled) return;                          // 非人类回合 / AI 思考中 / 已结束
  const pos = getGridPos(e);
  if (pos &amp;&amp; board[pos[0]][pos[1]] === 0) {      // 只允许落在空位
    onMove(pos[0], pos[1]);
  }
};</code></pre>

<p>回过头看，GomokuMind 的服务端并不复杂：一个手写路由、两张内存 map、一个 JSON 文件、两个常驻 Python 进程，<code>server</code> 包两个文件加起来 850 余行 Go。真正让它成为「一个可用的产品」的，是几处咬牙做对的边界——策略接口把三种语言写的五种算法抹平成同一签名，子进程桥接把秒级冷启动摊到整个服务生命周期，降级逻辑让缺 PyTorch 的机器照样能玩，前端把托管、代下、AI 对战这些模式收敛到两个判定函数和一条定时器链上。它离生产级还有明显距离（AI 计算占着全局写锁、无请求取消、无鉴权、对局只在内存），但作为一个把算法、服务、界面串起来的课程项目，这些取舍我认为是划算的。</p>`;export{e as default};
