const e=`<p>ChatRegistry-AI 是我做的一个全栈小项目：Vue 3 前端负责注册、管理后台和 AI 聊天页面，后端却有两套 Express 实现——<code>backend/src/server.ts</code> 是 TypeScript 主版本，<code>backend-js/server.js</code> 是只保留用户 CRUD 的早期 JS 版本；AI 聊天真正干活的则是 <code>backend/ai/ai.py</code> 里的 Python FastAPI 服务。Express 的代码看起来“就是几个 <code>app.get</code>”，但 <code>app.use</code> 的注册顺序、<code>next()</code> 的推进、异步错误为什么必须自己 <code>try/catch</code>，都直接由 Node.js 的请求模型和事件循环决定。这篇我把仓库里的每一段真实代码拆开，讲清这台 Node 服务是怎么运转的。</p>

<h2>实现效果</h2>

<h3>仓库里到底跑着几个服务</h3>
<ul>
<li><strong><code>backend/src/server.ts</code></strong>：TypeScript + Express，监听 <code>process.env.PORT || 5000</code>。一个文件里注册了用户注册管理、管理员登录、以及 <code>/api/ai/*</code> 四个 AI 代理端点，数据全部落在 <code>src/data/</code> 下的 JSON / 文本文件里。启动方式见 <code>package.json</code> 的 <code>dev</code> 脚本 <code>ts-node src/server.ts</code>。</li>
<li><strong><code>backend-js/server.js</code></strong>：纯 JavaScript 的 Express 实现，同样默认监听 5000，同样用 <code>data/users.json</code> 存用户，但只有用户 CRUD 与 <code>/api/health</code>，没有管理员模块，也没有 AI 代理。对比 <code>package.json</code>，它依赖 <code>express ^4.18.2</code>、<code>cors</code>、<code>uuid</code>，连 <code>axios</code> 和 <code>dotenv</code> 都没有。</li>
<li><strong><code>backend/ai/ai.py</code></strong>：FastAPI 0.104.1 + uvicorn，默认端口 8000（<code>PYTHON_AI_PORT</code>），对外是 <code>/chat</code>、<code>/chat/enhanced</code>、<code>/analyze</code>、<code>/creative</code>、<code>/health</code>、<code>/info</code>，内部调用智谱 AI。它只被 Express 用 <code>axios</code> 访问，浏览器不会直接打到 8000。README 里还写着“backend 是 Python FastAPI、backend-js 是 Node”，但实际上 <code>backend/</code> 现在同时放了 TS Express 和 Python 两份代码，README 没有跟上。</li>
</ul>
<p>前端对哪套后端是无感的：<code>AIAssistant.vue</code>、<code>Login.vue</code>、<code>Label.vue</code>、<code>Admin.vue</code> 都直接用 <code>axios</code> 请求 <code>http://localhost:5000</code>，没有统一的 api 封装目录，也没有 Vite 代理，靠 Express 的 <code>app.use(cors())</code> 放行跨域。</p>

<h3>用户与管理员：接口行为</h3>
<table>
<thead><tr><th>方法与路径</th><th>行为</th></tr></thead>
<tbody>
<tr><td><code>POST /api/users/register</code></td><td>校验用户名至少 3 字符、邮箱正则、密码至少 6 字符、可选手机号 <code>1[3-9]\\d{9}</code>、必须勾选协议；检查邮箱与用户名唯一；写入 <code>users.json</code>，返回 201 与去掉 <code>password</code> 的用户对象</td></tr>
<tr><td><code>GET /api/users</code></td><td>返回全部用户，逐个剔除 <code>password</code></td></tr>
<tr><td><code>GET /api/users/:id</code></td><td>按 <code>req.params.id</code> 查找，找不到 404「用户不存在」</td></tr>
<tr><td><code>PUT /api/users/:id</code></td><td>用 <code>字段 || 旧值</code> 的方式合并更新并刷新 <code>updatedAt</code></td></tr>
<tr><td><code>DELETE /api/users/:id</code></td><td><code>findIndex</code> + <code>splice</code> 后写回文件</td></tr>
<tr><td><code>GET /api/health</code></td><td><code>{"status":"OK","message":"服务器运行正常"}</code>，管理页用它探测后端是否在线</td></tr>
<tr><td><code>POST /api/admin/login</code></td><td>校验 <code>username</code>/<code>password</code> 非空后调 <code>verifyAdmin</code>，成功返回 <code>success</code> 与 <code>data: {username, role: 'admin', loginTime}</code>，失败 401</td></tr>
<tr><td><code>GET /api/admin/users</code></td><td>返回管理员列表，剔除 <code>password</code></td></tr>
<tr><td><code>POST /api/admin/logout</code></td><td>不做任何服务端状态变更，直接返回成功</td></tr>
</tbody>
</table>
<p>管理端登录有个必须说明的事实：<code>verifyAdmin</code> 从 <code>admins.json</code> 读出管理员后用 <code>admin.password === password</code> 做明文比较，成功后只返回用户名和角色，<strong>不签发任何 token，也没有后续的鉴权中间件</strong>。<code>Login.vue</code> 拿到响应后在 <code>localStorage</code> 里写 <code>adminAuthenticated</code>，路由守卫据此放行管理页；而 <code>/api/users</code>、<code>DELETE /api/users/:id</code>、<code>/api/admin/users</code> 这些接口本身对任何人开放。首次启动时 <code>adminAuth.ts</code> 的 <code>ensureAdminsFile</code> 会写入一个源码里硬编码的默认演示管理员，密码同样是明文。</p>

<h3>AI 聊天的四级链路</h3>
<ol>
<li>前端 <code>AIAssistant.vue</code> 按当前模式选端点（<code>/api/ai/chat</code>、<code>/api/ai/chat/enhanced</code>、<code>/api/ai/analyze</code>、<code>/api/ai/creative</code>），请求体是 <code>{message, conversationHistory}</code>，其中历史消息带 <code>type: 'user' | 'ai'</code>。</li>
<li>Express 先用 <code>matchCustomReply(message)</code> 匹配 <code>src/data/replies.txt</code> 里的自定义规则：支持 <code>/pattern/flags</code> 正则、<code>a|b|c</code> 别名、空格或逗号分隔的 tokens、默认包含匹配；匹配前把消息的标点符号与符号类字符（<code>\\p{P}\\p{S}</code>）去掉、压缩空白、转小写。命中就直接返回固定回复，不调任何模型。规则文件被 <code>fsSync.watchFile</code> 以 1 秒间隔监听，改文件即热更新。</li>
<li>没命中就 <code>callAIServiceWithMode</code> 用 <code>axios</code> 请求 <code>http://127.0.0.1:8000</code> 上对应的 FastAPI 端点，超时 30 秒，历史里的 <code>type</code> 被映射成 <code>user</code>/<code>assistant</code> 角色后转发。</li>
<li>Python 不可用时会逐级降级：非 <code>chat</code> 模式先退回 <code>chat</code> 模式再试；还失败就由 Express 直连智谱 <code>open.bigmodel.cn</code> 的 <code>/api/paas/v4/chat/completions</code>（模型 <code>glm-4.5v</code>、<code>temperature: 0.7</code>、<code>max_tokens: 1000</code>，密钥取 <code>process.env.ZHIPU_API_KEY</code>）；最后兜底是 <code>generateFallbackResponse</code> 的本地短语库和一句“服务维护中”的默认回复。</li>
</ol>

<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead><tr><th>关注点</th><th>实现</th><th>位置</th></tr></thead>
<tbody>
<tr><td>Web 框架</td><td>Express <code>^4.21.2</code>（JS 版 <code>^4.18.2</code>），<code>@types/express ^5.0.3</code> 只是开发期类型</td><td><code>backend/package.json</code></td></tr>
<tr><td>全局中间件</td><td>只挂了两个：<code>app.use(cors())</code>、<code>app.use(express.json())</code></td><td><code>server.ts</code></td></tr>
<tr><td>路由组织</td><td>全部直接 <code>app.get/post/put/delete</code> 注册在同一个 <code>app</code> 上，未使用 <code>express.Router</code>、未挂静态目录</td><td><code>server.ts</code></td></tr>
<tr><td>错误处理</td><td>无 4 参数错误中间件；每个 async handler 各自 <code>try/catch</code> 并返回 <code>{success:false, message}</code></td><td><code>server.ts</code></td></tr>
<tr><td>鉴权</td><td>仅登录接口的凭据比对；没有 token、cookie 或鉴权中间件；前端用 localStorage 标记控制页面</td><td><code>utils/adminAuth.ts</code>、<code>Login.vue</code></td></tr>
<tr><td>持久化</td><td><code>fs.promises</code> 读写 <code>src/data/users.json</code>、<code>admins.json</code>，<code>replies.txt</code> 做规则源</td><td><code>server.ts</code></td></tr>
<tr><td>AI 协作</td><td>Express 做同源网关与降级，Python FastAPI 做提示词与智谱调用，Express 另有直连智谱的兜底</td><td><code>server.ts</code>、<code>ai/ai.py</code></td></tr>
<tr><td>测试</td><td><code>app.listen</code> 被 <code>NODE_ENV !== 'test'</code> 包住并导出 <code>app</code>，供 jest + supertest 直接导入</td><td><code>server.ts</code> 尾部</td></tr>
</tbody>
</table>
<p>几个明确的取舍与遗留问题：</p>
<ul>
<li><strong>JSON 文件当数据库</strong>：零依赖、好部署，换来的是没有事务、没有并发控制、每次读写整份文件；用户量稍微上来就会成为瓶颈，README 也写了生产环境建议换数据库。</li>
<li><strong>管理端没有真正的会话</strong>：登录只是个“用户名密码对不对”的查询，管理员身份存在于前端 <code>localStorage</code>，刷新页面依然有效，清掉就“登出”。在这个项目里我能接受，因为它是个人作品集性质的后台；但如果部署到公网，至少要改成服务端签发会话或 JWT 的中间件。</li>
<li><strong>密码明文</strong>：<code>users.json</code> 与 <code>admins.json</code> 里的密码都是原文比较，<code>backend/package.json</code> 里虽然装了 <code>bcryptjs</code>，但 <code>src</code> 下没有任何地方引用它。</li>
<li><strong>类型与运行时版本错位</strong>：<code>@types/express</code> 是 v5 的类型而运行时是 Express 4，类型定义不会影响运行，但容易误导读者以为用到了 Express 5 的异步错误特性。</li>
<li><strong>两套 Node 实现并存</strong>：<code>backend-js</code> 是早期版本，TS 版是在它基础上加了管理员与 AI 代理；两者代码大量重复，后续演进只应维护 TS 版。</li>
</ul>

<h2>原理拆解</h2>

<h3>1. 从 http.createServer 到 Express 的 app</h3>
<p>Node 原生写一个 HTTP 服务是这样的：<code>http.createServer((req, res) =&gt; { ... }).listen(5000)</code>。传给 <code>createServer</code> 的函数是 <code>request</code> 事件监听器，每个请求到来时被调用一次，参数 <code>req</code> 是 <code>http.IncomingMessage</code>（可读流）、<code>res</code> 是 <code>http.ServerResponse</code>（可写流）。Express 的 <code>const app = express()</code> 返回的其实就是一个函数：<code>app(req, res, next)</code> 内部转调 <code>app.handle(req, res, done)</code>，而 <code>app.listen(port, cb)</code> 等于 <code>http.createServer(this).listen(port, cb)</code>。也就是说 <code>app</code> 本身完全符合 <code>http.createServer</code> 对监听器的要求，Express 在此基础上给 <code>req</code>/<code>res</code> 原型挂了 <code>req.params</code>、<code>req.body</code>、<code>res.status</code>、<code>res.json</code> 等方法和属性。理解这一点之后，<code>server.ts</code> 末尾的 <code>app.listen(PORT, () =&gt; { ... })</code> 就只是“用 <code>app</code> 这个监听器建服务器并监听 5000 端口”。</p>
<p>请求体和响应则建立在流上。<code>app.use(express.json())</code> 返回的中间件会检查 <code>Content-Type</code> 是否为 JSON，是的话给 <code>req</code> 注册 <code>data</code> 与 <code>end</code> 事件，把分块的 <code>Buffer</code> 累积起来，超过大小上限（body-parser 默认 100kb）直接报 <code>entity.too.large</code>，读完再 <code>JSON.parse</code> 写进 <code>req.body</code>，然后才调 <code>next()</code>。所以 handler 里写 <code>const { username, email } = req.body</code> 时，流已经被消费完了；<code>res.json(obj)</code> 则是设置 <code>Content-Type: application/json</code>、序列化、调用 <code>res.end</code>，一次响应只能写一次。</p>

<h3>2. 中间件栈：use、next 与“谁先注册谁先跑”</h3>
<p>Express 内部把 <code>app.use(fn)</code> 和 <code>app.get(path, fn)</code> 都记在 <code>app</code> 的层栈里：每条记录持有一个匹配条件和处理函数。<code>app.use</code> 的层按路径前缀匹配，不写路径就是“所有请求”；<code>app.get(path, h)</code> 这类路由层则在方法匹配且路径匹配（<code>/api/users/:id</code> 里的 <code>:id</code> 由 path-to-regexp 解析进 <code>req.params</code>）时才执行。请求进来后 <code>app.handle</code> 从第 0 层开始，把 <code>(req, res, next)</code> 交给当前层，层内部完成后必须调用 <code>next()</code>，否则链路停在这里；<code>next()</code> 闭包里维护一个索引，找到下一条匹配的层继续。这就是“洋葱”的来源：中间件在调用 <code>next()</code> 之前的代码先执行，之后注册的中间件在 <code>next()</code> 里递归执行，返回后再执行当前层 <code>next()</code> 之后的代码。</p>
<p>本项目里这条栈短得几乎是一字排开：<code>app.use(cors())</code> → <code>app.use(express.json())</code> → 若干 <code>app.post/get/put/delete</code> 路由。顺序必须如此：CORS 在最外层，才能给所有响应（包括后面的路由和 404）带上跨域头；<code>express.json()</code> 必须在读取 <code>req.body</code> 的 handler 之前。因为没用到 <code>express.Router</code>，所有路径都带完整前缀 <code>/api/...</code>，一个 973 行的 <code>server.ts</code> 里路由注册、数据读写函数、AI 调用逻辑全在一个文件里，靠注释分段——这就是我当时的取舍：文件长，但请求链一眼能看完。</p>
<p>错误传播走另一条通道：<code>next(err)</code> 带参数调用时，Express 会跳过所有普通中间件和路由，只寻找长度为 4 的 <code>(err, req, res, next)</code> 错误处理中间件，找不到就交给内置的最终处理器 <code>finalhandler</code>，后者按 <code>NODE_ENV</code> 决定是否输出堆栈，内容是一页 HTML。这个仓库里没有任何 4 参数中间件，所以唯一会走到这条通道的日常错误是 <code>express.json()</code> 解析失败——比如请求体不是合法 JSON 时，客户端收到的是一页 HTML 的 400，而不是其他接口统一的 <code>{success:false, message}</code> JSON。这是我后来补错误中间件时才想清楚的点：<code>try/catch</code> 只能兜住 handler 自己抛的异常，兜不住中间件传给 <code>next(err)</code> 的错误。</p>

<h3>3. 异步与错误传播：Express 4 不会替你等 Promise</h3>
<p><code>package.json</code> 里运行时依赖是 <code>express ^4.21.2</code>。Express 4 执行 handler 时只是同步调用它并忽略返回值，如果 handler 是 <code>async</code> 函数，它返回的是一个 Promise，Express 4 不会 <code>await</code> 也不会挂 <code>.catch</code>——handler 内部 <code>await</code> 之后的代码抛出异常（rejected promise）时，<code>next(err)</code> 不会被调用，最终变成进程级的 <code>unhandledRejection</code>，而那个请求既没有响应也没有结束，浏览器一直等到超时。Express 5 才把“rejected promise 自动转交错误中间件”做进路由层，这也是 <code>@types/express</code> v5 类型和运行时不匹配带来的认知陷阱。</p>
<p>所以 <code>server.ts</code> 里每个 async handler 都是一样的骨架：函数体整体包在 <code>try { ... } catch (error) { console.error(...); res.status(500).json({ success: false, message: '...' }) }</code> 里，中途的提前返回用 <code>return res.status(400).json(...)</code>。这个写法啰嗦，但在 Express 4 下是唯一不额外引依赖就能保证“错误一定变成响应”的方式；另一条路是包一个 <code>asyncHandler(fn)</code> 高阶函数把 <code>Promise.resolve(fn(req, res, next)).catch(next)</code> 接上，再接一个 4 参数错误中间件统一输出 JSON，代码会短很多。我当时选择了显式的 <code>try/catch</code>，好处是每个接口的错误文案可以单独定制（注册是“服务器错误，请稍后重试”，AI 是“AI 服务暂时不可用，请稍后重试”），代价是重复和容易漏。</p>

<h3>4. 事件循环：非阻塞 I/O 与会被卡住的主线程</h3>
<p>Node 的 JavaScript 执行是单线程的，所有请求的同步代码都在同一条主线程上轮流跑；<code>fs.promises.readFile</code>、<code>fs.writeFile</code> 这类异步文件 I/O 被交给 libuv 线程池（默认 4 个线程）执行，完成后把回调排回事件循环，所以 <code>await readUsers()</code> 期间主线程可以去处理别的请求。这既是 Express 能用一个进程扛并发的底气，也是它的软肋：<code>JSON.parse</code> 大文件、<code>users.find</code> 遍历、<code>matchCustomReply</code> 里的正则与字符串归一化，全部是主线程上的同步 CPU 工作；AI 代理里如果哪天需要本地重活（大文本处理、加密），一个慢请求就会让所有请求一起变慢。</p>
<p>更要紧的是先读后写的竞态。以注册为例：请求 A <code>await readUsers()</code> 拿到数组，在它 await 的间隙请求 B 也可能读到同一份快照，A 把新用户 push 后写回文件，B 随后也把基于旧快照的数组写回，A 刚注册的用户就被覆盖丢了。代码里没有锁、没有队列，也没有“写临时文件再 <code>rename</code>”的原子替换，<code>fs.writeFile</code> 中途崩溃还可能留下半截 JSON；而 <code>readUsers</code> 的 <code>catch</code> 会静默返回空数组，下一次写操作就会把整份用户数据清空。这是 JSON 文件存储的真实故障模式，也是我在 README 里写“生产环境请换数据库”的原因。单用户演示时几乎遇不到，但只要两个注册请求真正并发就会触发。</p>

<h3>5. Express 与 FastAPI 的分工，以及两边的阻塞问题</h3>
<p>为什么 AI 部分单独用 Python？因为提示词拼装、思维链增强、领域检测这些逻辑用 Python 写更顺手，而且智谱的调用封装已经在 <code>ai.py</code> 里成熟了（<code>/chat/enhanced</code> 会先做领域增强与上下文增强，再走带 CoT 的调用，失败时在 Python 内部降级到普通调用）。架构上 Express 是浏览器唯一知道的入口，也是降级链的编排者：它删掉了 Python 的 <code>detail</code> 错误格式，统一成前端认识的 <code>{success, data: {reply, timestamp, mode}}</code>；Python 挂了它还能自己直连智谱。Python 那边虽然配了 <code>allow_origins=["*"]</code> 的 CORS 中间件，实际上只有 <code>127.0.0.1:8000</code> 的同机调用，这层 CORS 用不上。</p>
<p>顺带说一个和 Node 同源的坑：<code>ai.py</code> 的端点是 <code>async def</code>，但里面调用的 <code>call_zhipu_ai</code> 是普通的同步函数，内部用 <code>requests.post(..., timeout=30)</code> 发请求。Starlette 会把 <code>async def</code> 端点直接丢到事件循环上跑，同步的 <code>requests</code> 调用会把 Python 的事件循环堵住，最长 30 秒；期间 FastAPI 处理不了别的请求。正确的写法是把端点写成普通 <code>def</code>（Starlette 会放进线程池），或者把 <code>requests</code> 换成 <code>httpx.AsyncClient</code>。这和 Node 里在 handler 做同步 CPU 工作本质上是同一类问题：异步框架只负责把 I/O 等待变成非阻塞，任何同步阻塞点都会把整条事件循环卡住。</p>

<h3>6. 和 Go 的 Gin 对照看</h3>
<table>
<thead><tr><th>维度</th><th>Express（Node.js）</th><th>Gin（Go）</th></tr></thead>
<tbody>
<tr><td>并发单位</td><td>单线程事件循环 + libuv 线程池处理 I/O</td><td>每个连接一个 goroutine，由 Go 调度器多核并行</td></tr>
<tr><td>中间件模型</td><td>运行时层栈，靠回调 <code>next()</code> 推进；错误处理靠 4 参数函数</td><td>注册期拼成 <code>HandlersChain</code> 切片，靠 <code>c.Next()</code> 游标推进；<code>Abort</code> 跳过后续</td></tr>
<tr><td>路由匹配</td><td>path-to-regexp 逐层正则/前缀匹配，按注册顺序遍历</td><td>按方法分树的压缩前缀树，<code>:id</code> 节点 O(路径长度) 查找</td></tr>
<tr><td>错误传播</td><td><code>next(err)</code> 或 <code>try/catch</code> 自己兜底；Express 4 不接 Promise</td><td>函数直接返回 <code>(值, error)</code>，没有异常传播问题，panic 由 Recovery 中间件兜</td></tr>
<tr><td>取消与超时</td><td>靠 <code>req</code> 的 <code>close</code>/<code>aborted</code> 事件或 <code>AbortController</code> 手动处理</td><td>标准 <code>context.Context</code>，<code>c.Request.Context()</code> 可传到数据库驱动</td></tr>
<tr><td>写业务的手感</td><td>改动即生效、代码短，类型是可选的</td><td>需要先定义结构体，但编译期就能发现字段写错</td></tr>
</tbody>
</table>
<p>两者真正的分水岭是并发模型和错误处理约定：Gin 的 handler 不返回 Promise，所以不存在“忘了 catch 导致请求悬挂”的问题，中间件也能直接拿上下文传取消信号；Express 用回调链换来了极低的入门成本，代价是每一种异步与错误场景都要开发者自己写对。像这个仓库里统一在 async handler 外套 <code>try/catch</code>、再由 <code>res.status(...).json(...)</code> 结束响应，就是 Express 4 下最朴素也最透明的写法。</p>

<h2>代码讲解</h2>

<h3>依赖清单：版本决定写法</h3>
<p><code>backend/package.json</code> 里真正影响运行时行为的是这几个：<code>express ^4.21.2</code>（决定上面说的异步与错误语义）、<code>cors ^2.8.5</code>（默认放行所有来源）、<code>express.json()</code> 内置的 body-parser、用于代理 AI 的 <code>axios ^1.12.2</code>、读取 <code>ZHIPU_API_KEY</code> 的 <code>dotenv ^17.2.3</code>。检测里的 <code>bcryptjs</code>、以及 <code>fs</code>、<code>path</code> 两个 npm 占位包在源码里并未真正起到作用（<code>fs</code> 用的是 Node 内置模块）。下面只摘录 scripts、dependencies 与两个关键的 devDependencies。</p>
<pre><code class="language-json">{
  "name": "registration-backend",
  "scripts": {
    "dev": "ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "dev:watch": "nodemon src/server.ts",
    "test": "jest"
  },
  "dependencies": {
    "axios": "^1.12.2",
    "bcryptjs": "^3.0.2",
    "cors": "^2.8.5",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "fs": "^0.0.1-security",
    "path": "^0.12.7",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/express": "^5.0.3",
    "typescript": "^5.9.3"
  }
}</code></pre>
<p>注意 <code>main</code> 字段还写着 <code>server.js</code>，而 <code>dev</code> 指向 <code>src/server.ts</code>、<code>start</code> 指向编译产物 <code>dist/server.js</code>，真正的入口以脚本为准。</p>

<h3>应用与全局中间件</h3>
<p><code>server.ts</code> 开头读起来就是 Express 的最小骨架：建 <code>app</code>，挂 CORS 与 JSON 解析这两个全局中间件，然后定义三个数据文件路径。路径基于 <code>__dirname</code>（用 ts-node 直接跑时是 <code>src/</code>，按 <code>start</code> 脚本经 <code>tsc</code> 产出到 <code>dist/</code> 后是 <code>dist/</code>），所以数据目录永远跟着源码或产物走。</p>
<pre><code class="language-ts">const app: Application = express();

// 中间件
app.use(cors()); // 启用跨域请求
app.use(express.json()); // 解析 JSON 格式的请求体

// 数据文件路径
const DATA_DIR: string = path.join(__dirname, 'data');
const USERS_FILE: string = path.join(DATA_DIR, 'users.json');
const REPLIES_FILE: string = path.join(DATA_DIR, 'replies.txt');</code></pre>
<p><code>require('dotenv').config()</code> 写在文件更前面，所以后面的 <code>process.env.PORT</code>、<code>process.env.ZHIPU_API_KEY</code> 才能读到 <code>.env</code> 里的值。两个 <code>app.use</code> 的顺序不能调换：<code>express.json()</code> 解析失败会直接 <code>next(err)</code>，而 CORS 要负责给最终的错误响应也加上跨域头，它必须在更外层。</p>

<h3>一个典型的路由 handler：查询单个用户</h3>
<pre><code class="language-ts">app.get('/api/users/:id', async (req: Request&lt;{ id: string }&gt;, res: Response) =&gt; {
  try {
    const users: User[] = await readUsers();
    const user: User | undefined = users.find(u =&gt; u.id === req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    // 不返回密码
    const { password, ...userWithoutPassword } = user;

    res.json({
      success: true,
      data: userWithoutPassword
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取用户信息失败'
    });
  }
});</code></pre>
<p>这段代码把所有 Express 4 的注意点都演示了：路由参数从 <code>req.params.id</code> 取；<code>await</code> 包在 <code>try</code> 里；提前返回用 <code>return res.status(404).json(...)</code> 防止后面继续写响应；用对象解构 <code>const { password, ...rest } = user</code> 剔除敏感字段；<code>catch</code> 里保证一定有响应。注册、更新、删除、管理员登录这些接口都是同一副骨架，只是校验和文案不同。</p>

<h3>adminAuth：文件即数据库的管理员校验</h3>
<p><code>backend/src/utils/adminAuth.ts</code> 只做一件事：确保 <code>src/data/admins.json</code> 存在并在内存里比对凭据。导出的 <code>ensureAdminsFile</code> 被 <code>server.ts</code> 在启动时调用一次（首次运行会写一个默认演示管理员），<code>addAdmin</code> 导出但未被使用。去掉默认管理员对象后，核心就是下面两个函数。</p>
<pre><code class="language-ts">const readAdmins = async (): Promise&lt;Admin[]&gt; =&gt; {
  try {
    await ensureAdminsFile();
    const data = await fs.readFile(ADMINS_FILE, 'utf8');
    return JSON.parse(data) as Admin[];
  } catch (error) {
    console.error('读取管理员数据失败:', error);
    return [];
  }
};

const verifyAdmin = async (username: string, password: string): Promise&lt;boolean&gt; =&gt; {
  try {
    const admins = await readAdmins();
    const admin = admins.find(a =&gt; a.username === username);

    if (!admin) {
      return false;
    }

    // 直接比较明文密码
    return admin.password === password;
  } catch (error) {
    console.error('验证管理员失败:', error);
    return false;
  }
};</code></pre>
<p>这里能看出两层“静默失败”：读文件出错返回空数组、比对出错返回 false。对登录接口来说结果是安全的（失败即拒绝），但和前面 <code>readUsers</code> 返回 <code>[]</code> 一样，异常被吞掉后没有日志之外的可观测性，排查问题只能翻控制台。</p>

<h3>AI 代理端点：先查规则，再转 Python</h3>
<p>四个 AI 端点结构完全相同，以 <code>/api/ai/chat</code> 为例：校验 <code>message</code> 非空，先调同步的 <code>matchCustomReply</code>（命中自定义规则直接返回，省掉一次模型调用），否则 <code>await callAIServiceWithMode(message, conversationHistory, 'chat')</code>，最后包成前端约定的 <code>{success, data:{reply, timestamp, mode}}</code>。注意这里把请求体里的 <code>mode</code> 读了出来但固定传 <code>'chat'</code> 给代理函数，<code>mode</code> 只是原样回显在响应里。</p>
<pre><code class="language-ts">app.post("/api/ai/chat", async (req: Request, res: Response) =&gt; {
  try {
    const { message, conversationHistory = [], mode = "chat" } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, message: "消息内容不能为空" });
    }

    const customReply = matchCustomReply(message);
    if (customReply) {
      return res.json({
        success: true,
        data: { reply: customReply, timestamp: new Date().toISOString() },
      });
    }

    const aiResponse = await callAIServiceWithMode(message, conversationHistory, 'chat');

    res.json({
      success: true,
      data: { reply: aiResponse, timestamp: new Date().toISOString(), mode },
    });
  } catch (error) {
    console.error("AI聊天错误:", error);
    res.status(500).json({ success: false, message: "AI服务暂时不可用，请稍后重试" });
  }
});</code></pre>
<p>外层 <code>try/catch</code> 在这里还有一层意义：<code>callAIServiceWithMode</code> 内部的降级链虽然自己吞掉了大部分错误，但万一有未预料的异常（比如 <code>conversationHistory</code> 不是数组导致 <code>.map</code> 抛错），catch 能把它变成 500 JSON，而不是挂死的请求。</p>

<h3>降级链：axios 调 Python，失败退到智谱再退到本地</h3>
<pre><code class="language-ts">async function callAIServiceWithMode(message: string, conversationHistory: any[], mode: 'chat' | 'enhanced' | 'analyze' | 'creative'): Promise&lt;string&gt; {
  const pythonServiceUrl = 'http://127.0.0.1:8000';
  let endpoint = '/chat';
  switch (mode) {
    case 'enhanced': endpoint = '/chat/enhanced'; break;
    case 'analyze': endpoint = '/analyze'; break;
    case 'creative': endpoint = '/creative'; break;
    default: endpoint = '/chat';
  }
  try {
    const pythonResp = await axios.post(\`\${pythonServiceUrl}\${endpoint}\`, {
      message,
      conversationHistory: conversationHistory.map(msg =&gt; ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      }))
    }, { timeout: 30000 });

    if (pythonResp?.data?.reply) { return pythonResp.data.reply; }
  } catch (err: any) {
    console.error(\`Python AI \${mode} 模式调用失败:\`, err?.message || err);
    if (mode !== 'chat') {
      try { return await callAIServiceWithMode(message, conversationHistory, 'chat'); }
      catch (fallbackErr) { console.error('普通聊天模式也失败:', fallbackErr); }
    }
    try { return await callZhipuAI(message, conversationHistory); }
    catch (error) { console.error('所有AI服务均失败，使用本地备用回复'); return generateFallbackResponse(message); }
  }
  return generateFallbackResponse(message);
}</code></pre>
<p>原文件里这几个 <code>try/catch</code> 是展开成多行的，为了控制篇幅合并了单行，逻辑没有变化：先按模式选端点，<code>timeout: 30000</code> 与 Python 侧 <code>requests.post(timeout=30)</code> 对齐；<code>type</code> 到 <code>role</code> 的映射完成前后端协议转换；出错时非 <code>chat</code> 模式递归降级一次，再失败才直连智谱，最后落到本地短语库。整条链是“有限次尝试 + 终态必返回字符串”，所以上层永远拿得到可展示的回复。</p>

<h3>backend-js：更早的单文件版本</h3>
<p><code>backend-js/server.js</code> 和 TS 版共享同样的骨架，但更短：没有 <code>dotenv</code>、没有 <code>axios</code>、没有管理员与 AI，文件末尾直接 <code>app.listen(PORT, ...)</code> 且不导出 <code>app</code>，因此也不方便写 supertest 测试。把两段开头放在一起对比，可以看出 TS 版就是在它的基础上加中间层。</p>
<pre><code class="language-js">const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();

// 中间件
app.use(cors());//启用跨域请求
app.use(express.json());//解析 JSON 格式的请求体

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =&gt; {
  console.log(\`服务器运行在端口 \${PORT}\`);
  console.log(\`用户数据将保存在: \${USERS_FILE}\`);
});</code></pre>
<p>TS 版新增的 <code>NODE_ENV !== 'test'</code> 判断正是为了能把 <code>app</code> 导出给 jest + supertest 测试：测试进程只创建 app、不占端口。</p>

<h3>FastAPI 侧：Pydantic 模型与 <code>async def</code> 端点</h3>
<p><code>backend/ai/ai.py</code> 用 Pydantic 定义请求与响应模型，四个端点共用同一个 <code>ChatRequest</code>，<code>/chat</code> 是最简单的一个：空消息抛 <code>HTTPException(400)</code>，调用同步的 <code>call_zhipu_ai</code>，异常时抛 <code>HTTPException(500, "AI服务暂时不可用")</code> 交给 Express 去降级。</p>
<pre><code class="language-python">class ChatMessage(BaseModel):
    role: str  # 'user' or 'assistant'
    content: str

class ChatRequest(BaseModel):
    message: str
    conversationHistory: List[ChatMessage] = []

class ChatResponse(BaseModel):
    reply: str
    timestamp: str

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        if not request.message or not request.message.strip():
            raise HTTPException(status_code=400, detail="消息内容不能为空")
        reply = call_zhipu_ai(request.message, request.conversationHistory)
        return ChatResponse(reply=reply, timestamp=datetime.now().isoformat())
    except Exception as e:
        logger.error(f"标准聊天处理失败: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="AI服务暂时不可用")</code></pre>
<p>把这些串起来看，一个聊天请求的完整路径是：浏览器 <code>axios.post('http://localhost:5000/api/ai/...')</code> → Express 的 CORS 与 <code>express.json()</code> 中间件 → async handler 的 <code>try</code> 块 → <code>matchCustomReply</code> → <code>axios</code> 到 <code>127.0.0.1:8000</code> → FastAPI 的 Pydantic 校验 → <code>requests.post</code> 到智谱 → 原路返回成 <code>{success, data:{reply, timestamp, mode}}</code>。Express 在这个架构里承担的是同源入口、协议转换和降级编排；它简洁的代价——没有鉴权中间件、错误格式不统一、JSON 文件的并发竞态、Express 4 的异步陷阱——在这份代码里都能找到对应的痕迹，也正是我读框架原理之后最想回头改的几个地方。</p>`;export{e as default};
