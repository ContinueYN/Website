const e=`<p>MyWebsite 的后端是一个单独的 Go 二进制：同一个进程既提供 <code>/api/v1</code> 下的文章、留言、访问统计和管理端认证接口，又在生产模式下托管前端构建产物。请求从 TCP 连接进来，到 pgx 把一行数据扫描进结构体，中间要穿过标准库的 <code>net/http</code>、Gin 引擎、几条中间件、<code>*gin.Context</code> 和 validator。这篇我用仓库里的 <code>cmd/api/main.go</code>、<code>internal/server</code>、<code>internal/middleware</code>、<code>internal/handlers</code>、<code>internal/store</code> 做样本，把 Gin 的路由树、Context、洋葱中间件、参数绑定与数据库访问逐层拆开，对回真实代码。</p>

<h2>实现效果</h2>

<h3>一个二进制：API、静态资源与优雅退出</h3>
<p>生产环境里容器只跑一个进程：<code>cmd/api/main.go</code> 先调 <code>config.Load()</code> 读 <code>.env</code> 与环境变量，缺 <code>DATABASE_URL</code> 或 <code>JWT_SECRET</code> 直接报错退出；随后 <code>db.Connect</code> 建 <code>pgxpool</code> 连接池、<code>Ping</code> 一次、把内嵌的 SQL 迁移跑完，再组装 store、mailer、<code>JWTSecret</code> 和 <code>handlers.New</code>，最后交给 <code>server.New(cfg, h, jwtSecret).Run(ctx)</code>。HTTP 层的所有装配都在 <code>internal/server</code> 里，<code>main</code> 只负责依赖注入。</p>
<ul>
<li><strong>静态托管与 SPA 回退</strong>：<code>mountStatic()</code> 在 <code>STATIC_DIR</code>（默认 <code>./dist</code>）存在时注册 <code>/assets</code>、<code>/favicon.ico</code> 和根路径 <code>/</code>，再用 <code>NoRoute</code> 兜底：路径前四个字符是 <code>/api</code> 的返回 404 与 <code>not_found</code> 错误体，其余路径统一返回 <code>index.html</code>，前端路由刷新不会 404。目录不存在时只打一条警告，进程降级为纯 API。</li>
<li><strong>优雅关闭</strong>：<code>main</code> 用 <code>signal.NotifyContext</code> 监听 <code>os.Interrupt</code> 和 <code>syscall.SIGTERM</code>；<code>Run</code> 里 <code>http.Server</code> 的 <code>ListenAndServe</code> 跑在独立 goroutine，主流程 <code>select</code> 等待退出信号，收到后 <code>srv.Shutdown</code> 最多等 10 秒，让在途请求收尾。</li>
<li><strong>健康检查</strong>：<code>GET /api/v1/health</code> 不经过限流，会调用 <code>store.Ping</code>，数据库不可达时仍返回 200，但响应体里 <code>status</code> 变成 <code>degraded</code>、<code>db</code> 变成 <code>error</code>，方便 Docker healthcheck 与监控区分。</li>
</ul>

<h3>路由分组：限流与鉴权各自成组</h3>
<table>
<thead><tr><th>路径前缀</th><th>生效中间件</th><th>典型接口</th></tr></thead>
<tbody>
<tr><td><code>/api/v1/health</code></td><td>仅全局</td><td>健康检查</td></tr>
<tr><td><code>/api/v1</code></td><td>全局 + 限流</td><td><code>GET /posts</code>、<code>GET /posts/:id</code>、<code>POST /messages</code>、<code>POST /contact</code> 等</td></tr>
<tr><td><code>/api/v1/admin/auth/*</code></td><td>全局 + 路由级限流</td><td><code>login</code>、<code>refresh</code> 额外挂 limiter，<code>logout</code> 不限流</td></tr>
<tr><td><code>/api/v1/admin/*</code> 其余</td><td>全局 + JWT</td><td><code>/auth/me</code>、文章增删改、留言审核、<code>/stats/overview</code></td></tr>
</tbody>
</table>
<p>限流器由 <code>middleware.NewRateLimiter(5, 10)</code> 创建：每秒补 5 个令牌、桶容量 10，也就是一次突发最多连打 10 个请求，之后平均每 200ms 才放行一个；超限返回 429，响应体里的 code 是 <code>rate_limited</code>。未带 <code>Authorization: Bearer …</code> 或 JWT 校验失败的管理请求返回 401 与 <code>unauthorized</code>。</p>

<h3>管理端双 Token 的可见行为</h3>
<ul>
<li><code>POST /api/v1/admin/auth/login</code>：请求体只有 <code>username</code> 和 <code>password</code>，缺字段返回 400 <code>invalid_input</code>；账号不存在与密码不符统一回 401「用户名或密码错误」。成功后返回 <code>token</code>、<code>expiresAt</code>、<code>refreshToken</code>、<code>refreshExpiresAt</code> 与 <code>user</code>（含 <code>id</code>、<code>username</code>、<code>role</code>）。Access Token 默认 15 分钟（<code>JWT_ACCESS_TTL_MINUTES</code>），Refresh Token 默认 30 天（<code>JWT_REFRESH_TTL_DAYS</code>）。</li>
<li><code>POST /api/v1/admin/auth/refresh</code>：提交 <code>refreshToken</code>，服务端先按 SHA-256 哈希查库，快速排除已过期或已撤销；再进事务锁行复检，插入同 <code>family_id</code> 的新 token（<code>generation + 1</code>），把旧行的 <code>replaced_by</code> 指向新行，返回新的一对 Access + Refresh。</li>
<li>重放检测：拿一个已经旋转过（<code>replaced_by</code> 非空）、已撤销或已过期的 Refresh Token 再来续期，会被判定为泄露，整条会话族的行全部写入 <code>revoked_at</code>，返回 401「检测到刷新令牌重放…」。<code>logout</code> 撤销的同样是整个 family，且幂等：token 查不到也返回成功。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead><tr><th>关注点</th><th>实现</th><th>代码位置</th></tr></thead>
<tbody>
<tr><td>HTTP 引擎</td><td>Gin v1.12.0，<code>gin.SetMode(gin.ReleaseMode)</code> 后用 <code>gin.New()</code>，显式挂 <code>gin.Logger()</code>、<code>gin.Recovery()</code></td><td><code>internal/server/server.go</code></td></tr>
<tr><td>CORS</td><td>rs/cors v1.11.1 包成 Gin 中间件；允许 <code>Authorization</code>、<code>Content-Type</code>，<code>AllowCredentials</code> 为 true，<code>MaxAge: 3600</code></td><td><code>server.go</code></td></tr>
<tr><td>限流</td><td><code>golang.org/x/time/rate</code> 令牌桶，按 <code>c.ClientIP()</code> 在进程内计数，<code>ttl</code> 10 分钟的定时清理</td><td><code>internal/middleware/ratelimit.go</code></td></tr>
<tr><td>认证</td><td>golang-jwt/v5 HS256 的 Access Token + 纯随机 Refresh Token（只存 SHA-256 哈希，带会话族与旋转）</td><td><code>internal/middleware/auth.go</code></td></tr>
<tr><td>参数校验</td><td><code>binding:"required"</code> 交给 validator/v10；长度、枚举、蜜罐在 handler 手写</td><td><code>internal/handlers/*.go</code></td></tr>
<tr><td>数据访问</td><td>pgx/v5 + pgxpool；SQL 全在 store，handler 不碰 SQL</td><td><code>internal/store</code></td></tr>
<tr><td>迁移</td><td>golang-migrate + <code>//go:embed migrations/*.sql</code>，启动时自动 <code>m.Up()</code></td><td><code>internal/db/db.go</code></td></tr>
<tr><td>错误格式</td><td>统一 <code>{"error":{"code","message"}}</code>，由 <code>errorJSON</code>、<code>fail</code>、<code>handleStoreErr</code> 输出</td><td><code>internal/handlers/response.go</code></td></tr>
</tbody>
</table>
<p>几条需要交代的设计约束与取舍：</p>
<ul>
<li><strong>限流是单实例的</strong>：<code>visitors</code> 这张 map 在进程内存里，重启清零，多副本之间不共享。配合“一个容器跑一个二进制 + 反代转发”的部署形态够用，如果哪天横向扩到多副本，就要换成 Redis 之类的共享计数。</li>
<li><strong>ClientIP 依赖代理信任策略</strong>：代码里没有调用 <code>SetTrustedProxies</code>，Gin 默认信任所有代理并按 <code>X-Forwarded-For</code> 解析客户端地址，部署在反代后面时伪造头可以绕过按 IP 的限流。上线前应显式配置可信代理网段，这是我记着要补的一项。</li>
<li><strong>Access Token 不落库</strong>：所以无法主动作废单个 Access Token，只能等它 15 分钟自然过期；需要“立刻失效”的语义全部压在 Refresh Token 上（登出撤销整个 family）。这是有意的取舍，省掉每请求一次的黑名单查询。</li>
<li><strong>分层边界</strong>：store 只返回 <code>store.ErrNotFound</code> 这类领域错误，映射成 HTTP 状态码的动作留在 handler 的 <code>handleStoreErr</code> 里，store 不知道 HTTP 的存在。</li>
<li><strong>框架引入方式</strong>：没有用 <code>gin.Default()</code>，因为它内置的 Logger 与 Recovery 之外没有额外好处；<code>gin.New()</code> 加显式 <code>Use</code> 让我能把 CORS 中间件插在两者之后，顺序一目了然。</li>
</ul>

<h2>原理拆解</h2>

<h3>1. net/http：Gin 只是又一个 http.Handler</h3>
<p>Go 标准库的 HTTP 服务只有一个核心约定：<code>type Handler interface { ServeHTTP(ResponseWriter, *Request) }</code>。默认多路复用器 <code>http.ServeMux</code> 实现它，<code>http.ListenAndServe(addr, mux)</code> 内部只是构造一个 <code>http.Server{Addr, Handler}</code> 再调 <code>ListenAndServe</code>。Gin 的 <code>*gin.Engine</code> 同样实现 <code>ServeHTTP</code>：先从 <code>sync.Pool</code> 取一个 <code>*gin.Context</code>，重置写响应包装器和请求字段，调 <code>handleHTTPRequest</code> 查找路由并依次执行处理器链，结束后把 Context 放回池里。所以 <code>server.go</code> 里 <code>srv := &amp;http.Server{Addr: s.addr, Handler: s.router, ReadHeaderTimeout: 10 * time.Second}</code> 才成立——<code>s.router</code> 就是一个 <code>http.Handler</code>。</p>
<p>并发模型也来自这里：<code>net/http</code> 每 accept 一个连接就起一个 goroutine，keep-alive 连接在同一个 goroutine 里循环读请求、调 <code>ServeHTTP</code>。Gin 自己不开线程，请求的并发度由 goroutine 调度决定，每个请求独占一个 <code>*gin.Context</code>（池里拿，不跨请求共享），这也是 handler 里可以直接写局部变量、不用加锁的原因。反过来说，任何在 handler 里长时间阻塞的操作都会占住一个 goroutine。</p>
<p>优雅关闭在 <code>Run</code> 里：<code>ListenAndServe</code> 在关停后返回 <code>http.ErrServerClosed</code>，goroutine 里用 <code>!errors.Is(err, http.ErrServerClosed)</code> 把它过滤掉，只有真正的监听失败才写进 <code>errCh</code>；主流程收到 <code>ctx.Done()</code> 后调用 <code>srv.Shutdown(shutdownCtx)</code>，它会关闭监听套接字、等待空闲连接结束和在途请求返回，超过 10 秒则返回超时错误。</p>

<h3>2. 路由：按方法分树，压缩前缀 + 参数节点 + 回退</h3>
<p>Gin 的路由来自 httprouter 的压缩前缀树（radix tree）。<code>Engine</code> 内有一组按 HTTP 方法分开的树（GET 一棵、POST 一棵……），所以 <code>GET /api/v1/posts/:id</code> 和 <code>PUT /api/v1/admin/posts/:id</code> 互不干扰，查找时先按方法取树。树节点保存一段公共前缀、子节点索引和静态/参数/通配三种类型之一：注册 <code>pub.GET("/posts/:id", h.Posts.GetPost)</code> 时，<code>/api/v1/posts/</code> 这段公共前缀被压进一个节点，<code>:id</code> 成为参数节点，匹配一个路径段并写入 <code>Params</code>，handler 里用 <code>c.Param("id")</code> 取出来；<code>router.Static("/assets", …)</code> 则在内部注册 <code>/assets/*filepath</code> 这样的 catch-all 节点，吃掉剩余全部路径，且只允许出现在末尾。</p>
<p>和标准库 <code>ServeMux</code> 的差异值得说明。Go 1.22 之后标准库 pattern 也支持方法和 <code>{id}</code> 通配符，日常用足够。Gin 更快的原因主要在实现方式而不是语义：公共前缀压缩减少了逐字符比较；参数节点只做切片、不分配子串（<code>Params</code> 从池里复用）；匹配路径、执行中间件链和读写 Context 在同一个热路径里完成，没有反射。另一个细节是冲突规则：httprouter 原版不允许静态路由和参数路由做兄弟节点，Gin 的树给节点加了 <code>wildChild</code> 标记，把参数子节点和静态子节点并存，查找时先按首字符尝试所有静态子节点（源码注释写的是 "Try all the non-wildcard children first"），静态分支走不通时再从 <code>skippedNodes</code> 栈里回滚出来试参数节点。这就是 <code>/posts/categories</code> 和 <code>/posts/:id</code> 能同时注册、且 <code>/api/v1/posts/categories</code> 永远命中分类接口的原因——否则会被 <code>:id</code> 抢走，拿到「文章 ID 无效」。</p>
<p>没命中任何路由时进入 <code>NoRoute</code>。Gin 默认不区分 405，方法不对也会落到这里：本项目的 <code>NoRoute</code> 对 <code>/api</code> 前缀返回 JSON 404，对其他路径返回 <code>index.html</code>，所以对 <code>/api/v1/posts</code> 发 POST 会得到 404 而不是 405。这是 SPA 回退策略的副作用，我接受了这个取舍，因为前端只调用已定义的方法。</p>

<h3>3. gin.Context：池化的请求上下文，以及它和 context.Context 的微妙关系</h3>
<p><code>*gin.Context</code> 是一次请求的全部可变状态：<code>Request</code>、写响应包装器 <code>Writer</code>、路由参数 <code>Params</code>、处理器链 <code>handlers</code> 及游标 <code>index</code>，以及 <code>Keys</code> 这个 <code>map[string]any</code>。<code>c.Set("uid", claims.UserID)</code> 写的就是 <code>Keys</code>，<code>Auth.Me</code> 用 <code>c.Get("uid")</code> 再读出来；<code>c.Query("category")</code> 读查询串，<code>c.DefaultQuery("page", "1")</code> 带默认值；<code>c.ClientIP()</code> 解析客户端地址；<code>c.JSON(code, obj)</code> 序列化对象并写 <code>Content-Type: application/json; charset=utf-8</code> 与状态码。JSON 编码这里也值得提一句：go.mod 里有 sonic、go-json、json-iterator 三个 indirect 依赖，它们是 Gin 为不同构建标签准备的可选实现，默认构建走标准库 <code>encoding/json</code>；我的 go.mod 没有使用任何替换 tag，所以线上用的就是标准库编码器。</p>
<p>容易忽略的一点是 <code>*gin.Context</code> 虽然实现了 <code>context.Context</code> 接口，但它的 <code>Deadline</code>、<code>Done</code>、<code>Err</code> 在默认配置下是空实现——只有 <code>Engine.ContextWithFallback</code> 为 true 时才转发给 <code>c.Request.Context()</code>，而它默认是 false。此时 <code>Done()</code> 返回 nil，<code>Value</code> 只查 <code>Keys</code>。store 层方法签名全部是 <code>ctx context.Context</code>，handler 里两种传法都存在：列表、详情直接把 <code>c</code> 传进去（<code>p.store.ListPublished(c, page, pageSize, category, q)</code>），<code>Health</code> 里则显式写 <code>h.store.Ping(c.Request.Context())</code>。直接传 <code>c</code> 能工作，是因为 pgx 主要依赖 <code>ctx</code> 的 <code>Done()</code> 取消查询、用 <code>Value</code> 取少量上下文信息，空实现不会让查询失败；但默认配置下客户端断开连接不会取消已经发出的 SQL。严格的写法应统一传 <code>c.Request.Context()</code>——它是 <code>net/http</code> 为每个请求创建的 context，在客户端断开或 handler 返回时被取消。这是我之后想统一清理的一处不一致。</p>

<h3>4. 中间件链：注册期拼好，运行期洋葱</h3>
<p><code>router.Use(...)</code> 只是把函数追加到 <code>RouterGroup.Handlers</code>；注册路由时 <code>combineHandlers</code> 把分组已有中间件和最终 handler 拷成一个新的 <code>HandlersChain</code> 存到路由树叶子。也就是说每条路由的链在启动阶段就定死了，运行时不再动态查找，<code>*gin.Context</code> 里的 <code>handlers</code> 就是这条切片，<code>index</code> 是当前位置。</p>
<p>“洋葱”来自两个方法：<code>c.Next()</code> 把 <code>index</code> 往后移并循环执行剩余 handler，遇到链尾或 <code>Abort</code> 后返回，控制权回到调用 <code>Next</code> 的那个中间件，所以 <code>gin.Logger()</code> 能在 <code>Next</code> 之后才打印状态码与耗时；<code>c.Abort()</code> 把 <code>index</code> 设为 <code>abortIndex</code>（源码里是 <code>math.MaxInt8 &gt;&gt; 1</code>，即 63），让后续 handler 全部跳过，而已经进入的调用栈会逐层正常返回。<code>c.AbortWithStatusJSON</code> 是“Abort + 写状态码 + 写 JSON”的组合，<code>auth.go</code> 的 <code>abortUnauthorized</code> 与 <code>ratelimit.go</code> 的 429 都用的它。注意 Abort 之后必须 <code>return</code>，否则当前函数里写在后面的代码仍会执行。</p>
<p>本项目四条典型链：</p>
<ul>
<li><code>GET /api/v1/posts</code>：Logger → Recovery → CORS → 限流 → <code>ListPosts</code></li>
<li><code>POST /api/v1/admin/auth/login</code>：Logger → Recovery → CORS → 路由级限流 → <code>Login</code></li>
<li><code>GET /api/v1/admin/posts</code>：Logger → Recovery → CORS → <code>AuthRequired</code> → <code>AdminListPosts</code></li>
<li><code>GET /api/v1/health</code>：只有前三个全局中间件</li>
</ul>
<p><code>admin.POST("/auth/login", s.limiter.Limit(), h.Auth.Login)</code> 是路由级中间件，只作用于这一条路由；<code>admin := s.router.Group("/api/v1/admin")</code> 本身没挂限流，所以 <code>logout</code> 不限流；<code>auth := admin.Group("")</code> 这个空路径子组只挂了 <code>AuthRequired()</code>，两拨中间件互不干扰。分层从外到内是 Logger → Recovery → CORS →（组/路由中间件）→ handler，Recovery 在最外层，兜住后面所有 panic。</p>

<h3>5. CORS 预检的一个真实细节</h3>
<p>CORS 没有用 gin-contrib/cors，而是直接引了 <code>github.com/rs/cors</code>，在 <code>New</code> 里包成 <code>router.Use(func(c *gin.Context){ ... })</code>：先调 <code>corsHandler.HandlerFunc(c.Writer, c.Request)</code>，再判断“状态码为 200 且方法是 OPTIONS”时 <code>c.AbortWithStatus(204)</code>，否则 <code>c.Next()</code>。读 rs/cors v1.11.1 的源码会发现，它的 <code>HandlerFunc</code> 在预检时写出的状态码来自 <code>OptionsSuccessStatus</code>，不设置时默认是 204。我们的 <code>cors.Options</code> 没设置它，所以预检进来时 <code>corsHandler</code> 已经把 204 写进 <code>c.Writer</code>，<code>c.Writer.Status() == http.StatusOK</code> 不成立，Abort 分支进不去，<code>c.Next()</code> 继续走到 <code>NoRoute</code>；对 <code>/api</code> 路径它会尝试再写一次 404 JSON，而 Gin 的 <code>responseWriter.WriteHeader</code> 在已写出响应时会直接忽略第二次写头（ReleaseMode 下调试输出也被关掉），客户端收到的仍然是带正确 CORS 头的 204。功能上没问题，但这个分支实际上是死代码。要让它按原意生效，要么在 <code>cors.Options</code> 里显式写 <code>OptionsSuccessStatus: http.StatusOK</code>，要么把判断换成 <code>c.Writer.Written()</code>，更稳妥也不依赖外部库的默认状态码。这个例子说明理解中间件链的代价：把一个标准库风格的 handler 塞进 Gin 链，必须自己处理“对方是否已经写了响应”。</p>

<h3>6. 参数绑定：ShouldBindJSON 背后是 validator/v10</h3>
<p>所有 JSON 请求体都通过 <code>c.ShouldBindJSON(&amp;in)</code> 绑定。它的流程是：按 <code>Content-Type</code> 选到 <code>binding.JSON</code>，用 JSON 解码器把 body 解进结构体（只认 <code>json</code> tag，未声明的字段默认忽略，body 为空时报 <code>io.EOF</code>），然后调用全局 <code>binding.Validator</code>——默认就是 <code>go-playground/validator/v10</code> 实例，验证 tag 名是 <code>binding</code>。于是 <code>loginInput</code> 里两个 <code>binding:"required"</code> 字段、<code>postInput.Title</code>、<code>messageInput.Name</code> 与 <code>Content</code> 都在这一步被检查；失败时错误文本形如 <code>Key: 'loginInput.Username' Error:Field validation for 'Username' failed on the 'required' tag</code>。</p>
<p><code>params.go</code> 的 <code>bindJSON</code> 把这段逻辑封成“失败即写 400 <code>invalid_input</code> 并返回 false”，<code>Login</code>、<code>AdminCreatePost</code>、<code>AdminUpdatePost</code> 都用它；<code>handlers_messages.go</code> 的 <code>createMessage</code> 没走它，而是自己接住错误返回 <code>validationError{msg: "请求体无效：" + err.Error()}</code>，再由调用方统一映射。错误文本直接拼进 <code>message</code> 会带出结构体与字段名，对内网管理接口无伤大雅，对公开接口我保留了前缀，内容仍来自 validator。</p>
<p>tag 校验之外还有三段手写规则：<code>messageInput.validate()</code> 用 <code>len([]rune(...))</code> 限制姓名 50 字、内容 2~2000 字并校验邮箱格式；<code>Website</code> 是隐藏的蜜罐字段，非空即判定机器人，直接返回 200 让机器人以为成功而不入库；<code>postInput.normalize()</code> 把空分类补成“未分类”、<code>readingTime &lt;= 0</code> 补成 5，<code>resolvePublished()</code> 处理日期缺省与 <code>YYYY-MM-DD</code> 解析；更新留言状态用的内联结构体只有 <code>binding:"required"</code>，合法取值交给 <code>switch</code>。查询与路径参数走 <code>pagination</code> 和 <code>parseID</code>：<code>page</code> 缺省 1、<code>page_size</code> 缺省 10 且超过 50 回落 10；<code>c.Param("id")</code> 用 <code>strconv.ParseInt</code> 解析，失败返回 400 <code>invalid_id</code>。分页封顶是必须的，否则一个 <code>page_size=100000</code> 就能把整张表拖进内存。</p>

<h3>7. 数据访问：pgxpool、rows.Err() 与错误映射</h3>
<p><code>db.Connect</code> 用 <code>pgxpool.New(ctx, databaseURL)</code> 直接建池，没有在代码里改连接数等参数，池的默认配置由 pgxpool 按运行环境给出；建完立刻 <code>Ping</code>，失败就 <code>Close</code> 并返回错误。迁移用 <code>//go:embed migrations/*.sql</code> 把 SQL 打进二进制，<code>iofs.New(migrationsFS, "migrations")</code> 把 <code>embed.FS</code> 变成 migrate 的 source driver，<code>migrate.NewWithSourceInstance("iofs", src, databaseURL)</code> 再驱动 postgres，<code>m.Up()</code> 返回 <code>migrate.ErrNoChange</code> 视为正常。所以部署时不需要单独跑迁移工具。四个迁移里，0001 建了 <code>posts</code>、<code>messages</code>、<code>admin_users</code>、<code>daily_visits</code>，开启 <code>pg_trgm</code> 并给标题、摘要建 GIN 三元组索引；0002 建 <code>refresh_tokens</code>；0004 给 <code>messages</code> 加 <code>post_id</code>。</p>
<p>store 层的写法很统一：占位符不手写，用 <code>argNo(n)</code> 拼出 <code>$n</code>，所有用户输入都走参数绑定，模糊搜索也是把 <code>%…%</code> 当参数传入而不是拼进 SQL。列表查询先 <code>QueryRow</code> 拿 <code>COUNT(*)</code>，再 <code>Query</code> 拿当页数据，<code>defer rows.Close()</code>，循环 <code>rows.Next()</code> 加 <code>rows.Scan</code>，最后返回 <code>rows.Err()</code>——这一步不能省，<code>Next()</code> 返回 false 可能是正常读完，也可能是中途连接出错，只有 <code>rows.Err()</code> 能区分。单行查询用 <code>pgx.ErrNoRows</code> 判断并翻译成 <code>store.ErrNotFound</code>；<code>DELETE</code> 用 <code>Exec</code> 返回的 <code>tag.RowsAffected() == 0</code> 判断不存在。需要原子性的多步写操作（续期旋转）用 <code>s.pool.Begin(ctx)</code>、<code>defer tx.Rollback(ctx)</code>、<code>SELECT … FOR UPDATE</code> 锁行再复检，提交前任何错误都自动回滚。日期列在 SELECT 里写成 <code>published_at::text</code>，扫描时直接进 <code>string</code>，前端拿到的就是 <code>YYYY-MM-DD</code>；写入时反向用 <code>pgtype.Date</code>；<code>INET</code> 列用 <code>netip.Addr</code>，非法 IP 存 NULL 不阻断。</p>
<p>错误最终都收敛到 <code>response.go</code> 的三个函数：<code>errorJSON(c, status, code, message)</code> 用 <code>AbortWithStatusJSON</code> 输出 <code>{"error":{"code","message"}}</code>；<code>fail(c, err)</code> 用 <code>slog.Error</code> 记下 path 和 err，对外只给 500 <code>internal_error</code>「服务器内部错误」；<code>handleStoreErr(c, err, resource)</code> 把 <code>store.ErrNotFound</code> 映射成 404 <code>not_found</code> 加「文章不存在」这类中文提示，其他错误交给 <code>fail</code>。内部细节不外泄、日志里可查，是这套封装最直接的好处。</p>

<h2>代码讲解</h2>

<h3>入口：只做装配的 run()</h3>
<p><code>cmd/api/main.go</code> 的 <code>run()</code> 把所有依赖串成一条线，函数里没有业务逻辑。值得留意的是 <code>signal.NotifyContext</code> 返回的 <code>ctx</code> 一路传给 <code>db.Connect</code> 和 <code>server.Run</code>：连接池建立过程可被中断，服务退出信号也从这里流到 HTTP 层。删掉了原文件里逐行的中文注释，逻辑未改。</p>
<pre><code class="language-go">func run() error {
	cfg, err := config.Load()
	if err != nil {
		return err
	}
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	pool, err := db.Connect(ctx, cfg.DatabaseURL)
	if err != nil {
		return err
	}
	defer pool.Close()

	st := store.New(pool)
	mail := mailer.New(cfg.SMTPHost, cfg.SMTPPort, cfg.SMTPUser, cfg.SMTPPassword, cfg.SMTPFrom)
	jwtSecret := &amp;middleware.JWTSecret{Secret: []byte(cfg.JWTSecret), TTL: cfg.JWTTTL, RefreshTTL: cfg.RefreshTTL}
	h := handlers.New(st, mail, jwtSecret, cfg)

	return server.New(cfg, h, jwtSecret).Run(ctx)
}</code></pre>
<p><code>JWTSecret</code> 既被 <code>Auth</code> 处理器用来签发 token，又被 <code>Server</code> 用来挂 <code>AuthRequired</code> 中间件，一个对象两处引用，密钥只在启动时从环境变量读一次。</p>

<h3>Engine 的创建与全局中间件顺序</h3>
<p><code>server.New</code> 决定了整条链的顺序：先设 ReleaseMode 再建引擎，<code>gin.Use</code> 依次挂 Logger、Recovery，然后创建限流器（这一行同时启动了清理协程），最后把 rs/cors 包成中间件挂上去。因为 <code>Use</code> 只是追加到分组，后面 <code>s.routes()</code> 注册的所有路由都会继承这三个全局中间件。</p>
<pre><code class="language-go">func New(cfg *config.Config, h *handlers.Handler, jwtSecret *middleware.JWTSecret) *Server {
	gin.SetMode(gin.ReleaseMode)
	router := gin.New()
	router.Use(gin.Logger(), gin.Recovery())

	limiter := middleware.NewRateLimiter(5, 10)

	corsHandler := cors.New(cors.Options{
		AllowedOrigins:   cfg.CORSAllowOrigins,
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Authorization", "Content-Type"},
		AllowCredentials: true,
		MaxAge:           3600,
	})
	router.Use(func(c *gin.Context) {
		corsHandler.HandlerFunc(c.Writer, c.Request)
		if c.Writer.Status() == http.StatusOK &amp;&amp; c.Request.Method == http.MethodOptions {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}
		c.Next()
	})

	s := &amp;Server{router: router, addr: ":" + cfg.Port, staticDir: cfg.StaticDir, handler: h, limiter: limiter, jwtSecret: jwtSecret}
	s.routes()
	s.mountStatic()
	return s
}</code></pre>
<p>把 <code>corsHandler.HandlerFunc</code> 调在 <code>c.Next()</code> 之前，是因为它需要先往 <code>c.Writer</code> 写 <code>Access-Control-*</code> 头，再让后续 handler 写 body；这与普通 Gin 中间件“前置逻辑 → Next → 后置逻辑”的模式一致。</p>

<h3>Run：http.Server、错误过滤与优雅关闭</h3>
<pre><code class="language-go">func (s *Server) Run(ctx context.Context) error {
	srv := &amp;http.Server{
		Addr:              s.addr,
		Handler:           s.router,
		ReadHeaderTimeout: 10 * time.Second,
	}

	errCh := make(chan error, 1)
	go func() {
		slog.Info("服务已启动", "addr", srv.Addr)
		if err := srv.ListenAndServe(); err != nil &amp;&amp; !errors.Is(err, http.ErrServerClosed) {
			errCh &lt;- err
		}
	}()

	select {
	case err := &lt;-errCh:
		return err
	case &lt;-ctx.Done():
		slog.Info("收到退出信号，正在优雅关闭...")
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		return srv.Shutdown(shutdownCtx)
	}
}</code></pre>
<p>这里没有用包级函数 <code>http.ListenAndServe</code>，因为优雅关闭需要一个可操作的 <code>*http.Server</code>。另外设置了 <code>ReadHeaderTimeout</code>，防止慢速发送请求头的连接长期占着 goroutine。没有设置 <code>WriteTimeout</code>，是有意的：联系表单的 handler 里发邮件放在 goroutine，正常响应很快，加上这个超时反而容易误伤。</p>

<h3>路由注册：分组、块语法与路由级中间件</h3>
<p>下面基本是 <code>internal/server/router.go</code> 的 <code>routes()</code>，唯一的删减是管理组的留言审核与 <code>/stats/overview</code> 几行和全部注释。花括号只是 Go 的语法块，用来在编辑器里折叠，不产生任何运行时作用；真正起作用的是 <code>Group</code> 返回的 <code>*RouterGroup</code> 携带的中间件。</p>
<pre><code class="language-go">func (s *Server) routes() {
	h := s.handler
	s.router.GET("/api/v1/health", h.Health)
	pub := s.router.Group("/api/v1", s.limiter.Limit())
	{
		pub.GET("/posts", h.Posts.ListPosts)
		pub.GET("/posts/categories", h.Posts.ListCategories)
		pub.GET("/posts/:id", h.Posts.GetPost)
		pub.GET("/messages", h.Messages.ListPublishedMessages)
		pub.POST("/messages", h.Messages.CreateGuestbookMessage)
		pub.POST("/contact", h.Messages.CreateContactMessage)
		pub.GET("/stats/visits", h.Stats.GetStatsVisits)
		pub.POST("/stats/track", h.Stats.TrackVisit)
	}
	admin := s.router.Group("/api/v1/admin")
	admin.POST("/auth/login", s.limiter.Limit(), h.Auth.Login)
	admin.POST("/auth/refresh", s.limiter.Limit(), h.Auth.Refresh)
	admin.POST("/auth/logout", h.Auth.Logout)
	auth := admin.Group("")
	auth.Use(s.jwtSecret.AuthRequired())
	{
		auth.GET("/auth/me", h.Auth.Me)
		auth.GET("/posts", h.Posts.AdminListPosts)
		auth.POST("/posts", h.Posts.AdminCreatePost)
		auth.PUT("/posts/:id", h.Posts.AdminUpdatePost)
		auth.DELETE("/posts/:id", h.Posts.AdminDeletePost)
		// 留言审核 /messages、/messages/:id/status、/messages/:id 与 /stats/overview 同样挂在此组
	}
}</code></pre>
<p>同一个 handler 结构体上挂着 <code>Posts</code>、<code>Messages</code>、<code>Stats</code>、<code>Auth</code> 四个子处理器，路由表因此读起来像一张接口清单。<code>admin.Group("")</code> 用空相对路径建子组，目的是在不重复写 <code>/api/v1/admin</code> 前缀的前提下，只给这一组加 JWT 中间件。</p>

<h3>AuthRequired：解析 Bearer、校验算法、注入上下文</h3>
<p>认证中间件的关键点有三个：只接受 <code>Bearer </code> 前缀；keyfunc 里检查签名算法必须是 HMAC，避免算法混淆类攻击；校验通过后把 <code>uid</code>、<code>username</code>、<code>role</code> 写进 <code>Keys</code> 再 <code>c.Next()</code>。任何失败路径都走 <code>abortUnauthorized</code>，它内部是 <code>AbortWithStatusJSON</code>，所以后续 handler 不会执行。</p>
<pre><code class="language-go">func (j *JWTSecret) AuthRequired() gin.HandlerFunc {
	return func(c *gin.Context) {
		header := c.GetHeader("Authorization")
		if !strings.HasPrefix(header, "Bearer ") {
			abortUnauthorized(c, "缺少 Authorization 头")
			return
		}
		tokenStr := strings.TrimPrefix(header, "Bearer ")

		claims := &amp;Claims{}
		token, err := jwt.ParseWithClaims(tokenStr, claims, func(t *jwt.Token) (any, error) {
			if _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
				return nil, errors.New("非预期的签名算法")
			}
			return j.Secret, nil
		})
		if err != nil || !token.Valid {
			slog.Warn("JWT 校验失败", "err", err)
			abortUnauthorized(c, "登录已过期，请重新登录")
			return
		}

		c.Set("uid", claims.UserID)
		c.Set("username", claims.Username)
		c.Set("role", claims.Role)
		c.Next()
	}
}</code></pre>
<p><code>Claims</code> 在 <code>jwt.RegisteredClaims</code> 之外多了 <code>uid</code>、<code>username</code>、<code>role</code> 三个字段，签发时 <code>ExpiresAt</code> 取 <code>now + TTL</code>、<code>Issuer</code> 写死为 <code>website</code>，解析时库会自动校验 <code>exp</code>。</p>

<h3>令牌桶限流：按 IP 懒创建、定期清理</h3>
<p><code>Limit()</code> 只做一件事：拿 IP，问 <code>allow</code>，不允许就 429；<code>allow</code> 在互斥锁里为每个新 IP 懒建一个 <code>rate.Limiter</code>，更新 <code>lastSeen</code>，然后调用 <code>Allow()</code>。令牌桶的语义是：桶里最多攒 <code>burst</code> 个令牌，没有令牌时请求被拒，令牌按 <code>rps</code> 匀速补充——对应到 <code>NewRateLimiter(5, 10)</code>，就是允许 10 连发、稳态 5 次/秒。</p>
<pre><code class="language-go">type visitor struct {
	limiter  *rate.Limiter
	lastSeen time.Time
}

func (rl *RateLimiter) Limit() gin.HandlerFunc {
	return func(c *gin.Context) {
		ip := c.ClientIP()
		if !rl.allow(ip) {
			c.AbortWithStatusJSON(http.StatusTooManyRequests, gin.H{
				"error": gin.H{"code": "rate_limited", "message": "请求过于频繁，请稍后再试"},
			})
			return
		}
		c.Next()
	}
}

func (rl *RateLimiter) allow(ip string) bool {
	rl.mu.Lock()
	defer rl.mu.Unlock()

	v, ok := rl.visitors[ip]
	if !ok {
		v = &amp;visitor{limiter: rate.NewLimiter(rate.Limit(rl.rps), rl.burst)}
		rl.visitors[ip] = v
	}
	v.lastSeen = time.Now()
	return v.limiter.Allow()
}</code></pre>
<p>内存不会无限涨，是因为 <code>NewRateLimiter</code> 里 <code>go rl.cleanup()</code> 起了一个协程，用 <code>time.NewTicker(rl.ttl)</code> 每 10 分钟扫一遍 <code>visitors</code>，把 <code>now.Sub(v.lastSeen) &gt; rl.ttl</code> 的条目 <code>delete</code> 掉。清理和 <code>allow</code> 共用同一把锁，临界区都是简单 map 操作，对本站的流量来说锁竞争可以忽略。</p>

<h3>Handler 与绑定：登录为样本</h3>
<p><code>loginInput</code> 与 <code>refreshInput</code> 是全部依赖 binding tag 的入参结构。下面这段 <code>Login</code> 截到密码比对为止，后面依次是 <code>TouchLastLogin</code>（错误被忽略）、<code>GenerateToken</code>、<code>NewRefreshToken</code>、<code>InsertRefresh</code>（写入 <code>familyID.String()</code>、<code>generation</code> 为 0、token 哈希、UserAgent、<code>c.ClientIP()</code> 与过期时间），最后 <code>tokenResponse</code> 统一输出。整个流程里每个 <code>err</code> 分支要么映射成 401，要么交给 <code>fail</code> 记日志返回 500。</p>
<pre><code class="language-go">type loginInput struct {
	Username string \`json:"username" binding:"required"\`
	Password string \`json:"password" binding:"required"\`
}

type refreshInput struct {
	RefreshToken string \`json:"refreshToken" binding:"required"\`
}

func (a *Auth) Login(c *gin.Context) {
	var in loginInput
	if !bindJSON(c, &amp;in) {
		return
	}
	u, err := a.store.FindUserByUsername(c, in.Username)
	if err != nil {
		if errors.Is(err, store.ErrNotFound) {
			errorJSON(c, http.StatusUnauthorized, "unauthorized", "用户名或密码错误")
			return
		}
		fail(c, err)
		return
	}
	if err := bcrypt.CompareHashAndPassword([]byte(u.PasswordHash), []byte(in.Password)); err != nil {
		errorJSON(c, http.StatusUnauthorized, "unauthorized", "用户名或密码错误")
		return
	}
	// 之后：TouchLastLogin → GenerateToken → NewRefreshToken → InsertRefresh → tokenResponse
}</code></pre>
<p><code>bindJSON</code> 本身只有五行：<code>c.ShouldBindJSON(in)</code> 出错就 <code>errorJSON(c, http.StatusBadRequest, "invalid_input", "参数错误："+err.Error())</code> 并返回 false。这五行把“绑定 + 校验 + 统一错误格式”收在一个地方，是 handler 层最短的公共路径。</p>

<h3>Store：列表查询、参数绑定与 rows.Err()</h3>
<p>最后一段摘自 <code>internal/store/posts.go</code> 的 <code>ListPublished</code>，为控制长度删掉了 <code>category</code> 的分支和空行，保留搜索条件拼接、总数统计、分页查询与行扫描。注意 <code>where</code> 与 <code>listSQL</code> 只拼结构，值全部进 <code>args</code>；<code>searchCondition</code> 内部把 <code>%q%</code> 转小写后作为同一个参数复用三次，对应 <code>LOWER(title) ILIKE</code>、<code>LOWER(excerpt) ILIKE</code> 和 <code>unnest(tags)</code> 三个条件。</p>
<pre><code class="language-go">func (s *Store) ListPublished(ctx context.Context, page, pageSize int, category, q string) ([]models.PostSummary, int64, error) {
	where := "WHERE published = TRUE"
	args := []any{}
	if searchSQL, searchArgs := searchCondition(q, len(args)+1); searchSQL != "" {
		where += searchSQL
		args = append(args, searchArgs...)
	}
	var total int64
	if err := s.pool.QueryRow(ctx, "SELECT COUNT(*) FROM posts "+where, args...).Scan(&amp;total); err != nil {
		return nil, 0, err
	}
	listSQL := "SELECT " + postSummaryColumns + " FROM posts " + where +
		" ORDER BY published_at DESC, id DESC LIMIT " + argNo(len(args)+1) + " OFFSET " + argNo(len(args)+2)
	args = append(args, pageSize, (page-1)*pageSize)
	rows, err := s.pool.Query(ctx, listSQL, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	items := make([]models.PostSummary, 0, pageSize)
	for rows.Next() {
		p, err := scanPostSummary(rows)
		if err != nil {
			return nil, 0, err
		}
		items = append(items, p)
	}
	return items, total, rows.Err()
}</code></pre>
<p>这段代码把分页 SQL 的两个易错点都处理了：占位符编号随 <code>args</code> 长度动态推进（<code>LIMIT</code> 与 <code>OFFSET</code> 是第 <code>n+1</code>、<code>n+2</code> 个参数），以及循环退出后把 <code>rows.Err()</code> 作为返回值。handler 那边拿到 <code>err</code> 后只调 <code>fail</code>，最终以 500 <code>internal_error</code> 返回，日志里保留完整错误链。写到这里，整条请求链路就闭环了：<code>net/http</code> 的 goroutine → Engine 的路由树 → 中间件洋葱 → binding/validator → handler 组装 → store 用 pgx 参数化查询 → <code>errorJSON</code>/<code>c.JSON</code> 写回响应。</p>`;export{e as default};
