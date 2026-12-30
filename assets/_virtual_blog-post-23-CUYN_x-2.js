const e=`<p>MyWebsite 是我的个人作品集与博客。它的线上版本至今仍是一个纯静态的 Vue 3 单页应用（旧架构，由另一个仓库托管），而在这个仓库里，我给它补上了真正的后端：Go + Gin + pgx + PostgreSQL + SMTP，最终打包成一个二进制同时托管前端 <code>dist</code> 与 <code>/api/v1</code>，并配了一套带 Refresh Token 旋转和重放检测的后台认证。本文按「效果 → 架构 → 原理 → 代码」的顺序，把这次全栈化重构完整讲一遍。</p>

<h2>实现效果</h2>
<h3>前台：博客改为读数据库，表单类接口已就绪</h3>
<ul>
<li><strong>首页</strong>：滚动叙事（GSAP ScrollTrigger 横向作品长廊）、生成艺术背景与可交互 VRM 3D 角色保持原样。3D 碎片球开场转场只在支持 WebGPU、非移动端、未开启「减少动态效果」时播放（<code>utils/clusterGate.ts</code> 的 <code>shouldSkipCluster()</code>）；<code>/admin</code> 与 <code>/blog</code> 路径不参与转场编排，只让加载遮罩淡出。</li>
<li><strong>博客列表</strong>（<code>/blog</code>）：分类筛选（「全部」+ 从数据去重推导的分类）与卡片列表，数据来自 <code>GET /api/v1/posts</code>，前端一次拉 50 篇（<code>page_size</code> 上限 50，种子 18 篇）。</li>
<li><strong>博客详情</strong>（<code>/blog/:id</code>）：列表缓存不含正文，详情单独 <code>GET /api/v1/posts/:id</code> 拉取，桌面端按正文 h2 生成阅读目录，上下篇直接用列表缓存的下标计算。</li>
<li><strong>留言、联系与统计目前只到 API 层</strong>：后端实现了留言板（<code>POST/GET /api/v1/messages</code>，留言入库为 <code>pending</code>，公开列表只返回审核通过记录与 <code>id / name / content / source / createdAt</code> 五个字段）、联系表单（<code>POST /api/v1/contact</code>）和访问统计（<code>POST /api/v1/stats/track</code> 按天 upsert，<code>GET /api/v1/stats/visits?days=30</code>），前端 <code>api/public/messages.ts</code>、<code>contact.ts</code>、<code>stats.ts</code> 也写好了封装；但当前视图里还没有评论表单、联系表单和留言列表。</li>
<li><strong>蜜罐</strong>：联系与留言的请求体都有一个可选的 <code>website</code> 字段，页面上不会给真人展示；机器人填了非空值，后端不写库但照样返回 200 与成功文案。</li>
</ul>

<h3>后台 <code>/admin</code>：双 Token 登录与三个视图</h3>
<ul>
<li><strong>登录页与守卫</strong>：<code>/admin/login</code> 输入用户名与密码，成功后跳回 <code>redirect</code> 指定的地址或 <code>/admin</code>；本地已有 Token 时进入登录页会先验签，通过则直接 <code>replace('/admin')</code>。<code>/admin</code> 及三个子路由带 <code>meta.requiresAuth</code>，无 Access Token 跳 <code>/admin/login?redirect=...</code>，有 Token 则请求 <code>/admin/auth/me</code>，Access 过期时自动续期重试，失败清凭证回登录页（细节见原理拆解与代码讲解）。</li>
<li><strong>AdminLayout</strong>：侧栏导航「仪表盘 / 文章管理 / 留言审核」与深浅主题切换，顶栏用 <code>adminGetMe()</code> 显示用户名，另有「查看前台」与「退出登录」；<code>App.vue</code> 里 <code>isAdminPath</code> 为真时后台使用独立壳，不套首页的 Header / Footer。</li>
<li><strong>DashboardView</strong>：三张统计卡（文章总数、留言总数、待审核留言）、今日与最近 7 天访问量、最新 5 条留言及状态标签。</li>
<li><strong>PostsView</strong>：每页 10 条、「全部 / 仅草稿」切换、弹窗新建或编辑（标题、分类、英文逗号分隔标签、日期、阅读时长、发布开关、摘要、正文 HTML）与删除。</li>
<li><strong>MessagesView</strong>：状态 tab（全部 / 待审核 / 已发布 / 已回复 / 垃圾）可与文章 ID 筛选叠加；行内动作按钮随状态变化（发布 / 标记已回复 / 标记垃圾 / 恢复为待审核 / 删除）。</li>
<li><strong>限流</strong>：任何公开接口与登录 / 续期接口，单 IP 超过 5 rps（突发 10）即返回 429 与 <code>{"error":{"code":"rate_limited","message":"请求过于频繁，请稍后再试"}}</code>。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>
<table>
<thead><tr><th>层</th><th>选型</th><th>说明</th></tr></thead>
<tbody>
<tr><td>前端</td><td>Vue 3.5、vue-router 5、Vite 7、TypeScript、lucide-vue-next、GSAP、three 0.183 + @pixiv/three-vrm、AOS</td><td>无 Pinia；请求层是自研的 <code>fetch</code> 封装（<code>api/core/http.ts</code> 是唯一写 fetch 的地方）</td></tr>
<tr><td>后端</td><td>Go 1.26.4、Gin 1.12、pgx v5.10（pgxpool）、golang-migrate v4.19、golang-jwt v5（HS256）、go-mail v0.8、rs/cors、x/time/rate、x/crypto/bcrypt、godotenv</td><td>单模块 <code>github.com/ContinueYN/website/backend</code>，两个入口：<code>cmd/api</code> 与 <code>cmd/seed</code></td></tr>
<tr><td>数据库</td><td>PostgreSQL 16（<code>postgres:16-alpine</code>，自带 <code>pg_trgm</code>）</td><td>迁移 SQL 用 <code>go:embed</code> 编进二进制，启动自动 <code>Up()</code></td></tr>
<tr><td>部署</td><td>多阶段 Dockerfile + docker-compose（app / seed / db）</td><td>一个容器、一个进程，同时托管前端静态文件与 API，端口 8080</td></tr>
</tbody>
</table>

<h3>后端分层与依赖装配</h3>
<p><code>cmd/api/main.go</code> 只做装配、不写业务：<code>config.Load()</code> → <code>signal.NotifyContext(os.Interrupt, syscall.SIGTERM)</code> → <code>db.Connect(ctx, cfg.DatabaseURL)</code>（建池、<code>Ping</code>、自动迁移）→ <code>store.New(pool)</code> → <code>mailer.New(...)</code> → 构造 <code>&amp;middleware.JWTSecret{Secret, TTL, RefreshTTL}</code> → <code>handlers.New(st, mail, jwtSecret, cfg)</code> → <code>server.New(cfg, h, jwtSecret).Run(ctx)</code>。各包职责：</p>
<ul>
<li><code>internal/server</code>：Gin 引擎（<code>ReleaseMode</code> + <code>Logger</code> + <code>Recovery</code>）、rs/cors 包装、<code>RateLimiter</code> 构建、<code>routes()</code> 路由注册、<code>mountStatic()</code> 静态托管与 SPA fallback、优雅关闭。</li>
<li><code>internal/handlers</code>：每个资源一个结构体（<code>Posts</code> / <code>Messages</code> / <code>Stats</code> / <code>Auth</code>），只做 HTTP 层；<code>response.go</code> 提供 <code>errorJSON</code> / <code>fail</code> / <code>handleStoreErr</code>，<code>params.go</code> 提供 <code>bindJSON</code> / <code>pagination</code> / <code>parseID</code> / <code>parseDate</code>。</li>
<li><code>internal/store</code>：唯一写 SQL 的地方，<code>store.go</code> 定义 <code>ErrNotFound</code>，<code>auth.go</code> / <code>posts.go</code> / <code>messages.go</code> / <code>stats.go</code> 分组实现。</li>
<li><code>internal/middleware</code>：<code>auth.go</code>（JWT 签发、Refresh 生成、<code>AuthRequired</code> 中间件）、<code>ratelimit.go</code>（按 IP 的令牌桶）。</li>
<li><code>internal/models</code>：领域模型，JSON 标签统一 camelCase 与前端对齐，<code>Post.PublishedAt</code> 映射为 <code>json:"date"</code>，<code>AdminUser.PasswordHash</code> 标 <code>json:"-"</code>。</li>
<li><code>internal/mailer</code> / <code>internal/seed</code>：SMTP 通知封装；内嵌 <code>data/blogPosts.json</code> 的种子加载。</li>
</ul>

<h3>路由表（全部在 <code>internal/server/router.go</code>）</h3>
<table>
<thead><tr><th>分组</th><th>方法与路径</th><th>保护</th></tr></thead>
<tbody>
<tr><td>健康检查</td><td><code>GET /api/v1/health</code></td><td>公开，不限流</td></tr>
<tr><td>公开（整组限流）</td><td><code>GET /posts</code>、<code>GET /posts/categories</code>、<code>GET /posts/:id</code>、<code>GET /messages</code>、<code>POST /messages</code>、<code>POST /contact</code>、<code>GET /stats/visits</code>、<code>POST /stats/track</code></td><td>无</td></tr>
<tr><td>管理 · 认证</td><td><code>POST /admin/auth/login</code>、<code>POST /admin/auth/refresh</code>、<code>POST /admin/auth/logout</code></td><td>前两者限流，全部无需 Access Token</td></tr>
<tr><td>管理 · 业务</td><td><code>GET /admin/auth/me</code>；<code>GET/POST /admin/posts</code>、<code>PUT/DELETE /admin/posts/:id</code>；<code>GET /admin/messages</code>、<code>PUT /admin/messages/:id/status</code>、<code>DELETE /admin/messages/:id</code>；<code>GET /admin/stats/overview</code></td><td>JWT 中间件 <code>AuthRequired()</code></td></tr>
</tbody>
</table>

<h3>数据库结构（迁移 <code>0001</code> ~ <code>0004</code>）</h3>
<ul>
<li><code>posts</code>：<code>id BIGSERIAL</code>、<code>title</code>、<code>excerpt</code>、<code>content</code>、<code>category</code>（默认「未分类」）、<code>tags TEXT[]</code>、<code>reading_time</code>（默认 5）、<code>published BOOLEAN</code>、<code>published_at DATE</code>、<code>created_at</code>、<code>updated_at</code>；索引包括 <code>published_at DESC</code>、<code>category</code>、<code>published</code> 的部分索引，以及 <code>title</code> / <code>excerpt</code> 上的 <code>gin_trgm_ops</code> GIN 索引。</li>
<li><code>messages</code>：<code>name / email / subject / content</code>、<code>source</code>（<code>contact</code> 或 <code>guestbook</code>）、<code>status</code>（<code>pending / published / replied / spam</code>）、<code>ip INET</code>、<code>user_agent</code>、<code>created_at</code>，<code>0004</code> 增加 <code>post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE</code> 与索引 <code>(post_id, created_at)</code>。</li>
<li><code>refresh_tokens</code>（<code>0002</code>）：<code>family_id UUID</code>、<code>generation INT</code>、<code>token_hash TEXT UNIQUE</code>、<code>user_id</code>、<code>user_agent</code>、<code>ip</code>、<code>expires_at</code>、<code>replaced_by</code>（自引用外键）、<code>revoked_at</code>、<code>created_at</code>；<code>family_id</code> 与 <code>(user_id, created_at DESC)</code> 两个索引。</li>
<li><code>daily_visits</code>：<code>visit_date DATE PRIMARY KEY</code>、<code>count INT</code>。</li>
<li><code>admin_users</code>：<code>username UNIQUE</code>、<code>password_hash</code>、<code>role</code>、<code>last_login_at</code>、<code>created_at</code>。</li>
<li><code>comments</code>：早期预留的文章评论表，当前代码没有使用；<code>projects</code> 表在 <code>0001</code> 创建后又被 <code>0003</code> 删除——前端项目卡片恢复了硬编码数组，后端不再提供 project 接口，<code>0003</code> 的 down 只重建表结构、不恢复数据。</li>
</ul>

<h3>贯穿前后端的设计约定</h3>
<ul>
<li><strong>统一错误格式</strong> <code>{"error":{"code","message"}}</code>：<code>errorJSON</code> 用 <code>AbortWithStatusJSON</code> 写出；<code>fail</code> 记日志后返回 500 <code>internal_error</code>；<code>handleStoreErr</code> 把 <code>store.ErrNotFound</code> 映射成 404 <code>not_found</code>。前端 <code>http.ts</code> 把非 2xx 解析成 <code>HttpError(status, code, message)</code>。</li>
<li><strong>分页</strong>：<code>page</code> 缺省 1、<code>page_size</code> 缺省 10、合法区间 1..50，越界回落 10；列表响应统一 <code>{items, total, page, pageSize}</code>。</li>
<li><strong>列表与详情分列</strong>：<code>postColumns</code> 含正文，<code>postSummaryColumns</code> 不含，公开列表返回 <code>PostSummary</code>。</li>
<li><strong>配置即校验</strong>：<code>config.Load()</code> 先 <code>godotenv.Load()</code>（忽略错误），<code>DATABASE_URL</code> 或 <code>JWT_SECRET</code> 为空直接报错；<code>JWT_ACCESS_TTL_MINUTES</code> 默认 15，<code>JWT_REFRESH_TTL_DAYS</code> 默认 30，<code>CORS_ALLOW_ORIGINS</code> 默认 <code>*</code>，<code>STATIC_DIR</code> 默认 <code>./dist</code>。</li>
<li><strong>邮件可选</strong>：SMTP 配置不全时 <code>mailer.enabled = false</code> 并记录 warn，联系消息照常入库，<code>Enabled()</code> 为假时跳过发送。</li>
<li><strong>前端 API 层</strong>：<code>api/core/</code>（<code>config.ts</code> 的 <code>BASE = VITE_API_BASE_URL || '/api/v1'</code>、<code>token.ts</code>、<code>errors.ts</code>、<code>query.ts</code>、<code>http.ts</code>）→ <code>api/public/</code> 与 <code>api/admin/</code> → <code>api/index.ts</code> 统一再导出，组件只从 <code>api/index.ts</code> 导入；Token 存在 <code>yn_admin_token</code> 与 <code>yn_admin_refresh_token</code> 两个键。</li>
<li><strong>与旧静态版的关系</strong>：<code>useBlogPosts</code> 对外导出签名（<code>blogPosts / uniqueCategories / getPostById / getPrevPost / getNextPost / filterByCategory</code>）保持不变，只是数据源从打包进前端的 <code>blogPosts.json</code> 换成接口，并新增 <code>loading / error / refresh</code>；仓库的 CI 也不再发布 <code>gh-pages</code>，线上静态版由另一仓库托管。</li>
</ul>

<h2>原理拆解</h2>
<h3>1. 双 Token 与 Refresh 旋转状态机</h3>
<p>认证有两类凭证。Access Token 是 HS256 签名的 JWT，有效期 15 分钟，载荷只有 <code>uid</code>、<code>username</code>、<code>role</code> 与标准声明（<code>exp / iat / iss: "website"</code>），服务端不存状态，<code>AuthRequired</code> 解析后把三者 <code>c.Set</code> 进 Gin 上下文。Refresh Token 是 32 字节随机数的 base64url（约 43 字符），不含任何可读信息，库里只存 SHA-256 十六进制哈希 <code>token_hash</code>，附带 <code>family_id</code>（一次登录 = 一个 UUID 族）、<code>generation</code>、<code>replaced_by</code>、<code>revoked_at</code>、<code>expires_at</code>、<code>user_agent</code>、<code>ip</code> 等审计字段。</p>
<p>一次续期的流程：</p>
<ol>
<li>前端提交 <code>{refreshToken}</code>，handler 算 <code>HashToken</code>，<code>FindRefreshByHash</code> 联表 <code>admin_users</code> 取回记录；查不到直接 401。</li>
<li><strong>事务外快检</strong>：已过期或已撤销，调用 <code>RevokeFamily</code> 撤销整族并 401。</li>
<li><strong>事务内旋转</strong>（<code>RotateRefresh</code>）：<code>SELECT ... FOR UPDATE</code> 锁住旧行并复检，已被 <code>replaced_by</code> 指向 / 已撤销 / 已过期，或行已被删（<code>pgx.ErrNoRows</code>），都判定为重放：撤销整个 family、提交、返回 <code>replay = true</code>，handler 回 401「检测到刷新令牌重放，会话已全部撤销，请重新登录」。</li>
<li>正常时在同一事务里 <code>INSERT</code> 一条 <code>generation + 1</code>、同 <code>family_id</code> 的新行并 <code>RETURNING id</code>，再 <code>UPDATE</code> 旧行 <code>replaced_by = newID</code>，提交；handler 签发新 Access，把新 Access + Refresh 一起返回。</li>
</ol>
<p>为什么重放要「撤销整族」：Refresh Token 若被窃取，攻击者与合法用户谁先刷新都可能成功；把整个 family 作废，强制双方回到登录页，把损失窗口收敛到一次刷新周期内——即 RFC 9700 一脉的 refresh token rotation + reuse detection。</p>
<p>这套策略很激进：若在同一份旧 Refresh Token 上并发发出两次刷新（两个标签页同时续期、或一次网络重试），第一个请求成功并写上 <code>replaced_by</code>，第二个请求在事务里复检必然命中「已旋转」，被当成重放，全族撤销，刚拿回新 token 的请求也随即作废。代码上用前端 <code>silentRefresh</code> 单飞与重放请求的 <code>isRetry</code> 标志缓解，但多标签页各自持有同一个 Refresh Token 时后端目前没有宽限期（grace window），仍会被判重放；要彻底解决，需要在旋转时判断「旧行刚在 N 秒内旋转过且新 token 尚未被使用，则返回同一个新 token」，这部分代码还没有写。登出是幂等的：按哈希找到 <code>family_id</code> 后撤销整族，找不到也返回 200。</p>

<h3>2. 前端 401 单飞续期队列</h3>
<p><code>http.ts</code> 文件头注释写明了四项职责：注入 <code>Authorization</code>、JSON 序列化与解析、非 2xx 抛 <code>HttpError</code>、401 自动续期并重放。核心是模块级 <code>refreshPromise</code>：多个请求同时拿到 401 时都调用 <code>silentRefresh()</code>，只有第一个真正发起 <code>fetch('/admin/auth/refresh')</code>，其余复用同一个 Promise。分支细节：没有本地 Refresh Token → <code>clearTokens()</code> 返回 false；响应非 2xx（过期、撤销、重放命中）→ 清凭证返回 false；成功 → 写回新 Access 与 Refresh；网络异常 → <strong>不清凭证</strong>（可能只是断网）但本次不续期；<code>finally</code> 里置空 <code>refreshPromise</code>，下次 401 可重试。</p>
<p><code>request()</code> 的 401 分支只在 <code>!isRetry</code> 时进入，续期成功后以 <code>request(method, path, body, true)</code> 原样重放一次，续期失败抛出 401 <code>HttpError</code>；其他错误解析后端 <code>{error:{code,message}}</code>，响应体不是 JSON（如网关 502 的纯文本）时保留默认的 <code>请求失败（状态码）</code>。这样「续期」完全下沉到基础设施层，业务模块（<code>api/admin/*.ts</code>）里看不到刷新逻辑；<code>adminGetMe()</code> 在 Access 过期时会先续期再验签，所以 30 天会话期内重新打开 <code>/admin</code> 通常不用再登录。</p>
<p>凭证都存在 <code>localStorage</code>（为了 30 天会话跨刷新保留），XSS 能读到它们；<code>token.ts</code> 的注释也写明「旋转 + 后端存哈希 + family 重放检测能显著收窄 XSS 窃取的有效窗口，但无法防御持续在线的 XSS」。若以后换 HttpOnly Cookie，只需改 <code>token.ts</code> 的存取方式与后端返回方式。</p>

<h3>3. 基于 IP 的令牌桶限流</h3>
<p><code>middleware.NewRateLimiter(5, 10)</code> 对应 <code>rate.NewLimiter(rate.Limit(5), 10)</code>：每秒补 5 个令牌、桶容量 10，即稳态 5 rps、允许 10 次突发。内部是 <code>map[string]*visitor</code> 加 <code>sync.Mutex</code>，每个 IP 首次出现时创建 limiter 并更新 <code>lastSeen</code>；构造时起一个 goroutine，每 10 分钟清理一次 <code>lastSeen</code> 超过 10 分钟的条目，避免映射无限增长。它是进程内结构，单容器部署足够；将来跑多副本需要换成 Redis 之类的集中限流。挂载上，公开组整组挂 <code>Limit()</code>，登录与续期单独挂以增加暴力尝试成本，<code>logout</code> 幂等不挂，<code>/health</code> 不挂以服务 healthcheck 与监控。</p>

<h3>4. 留言与联系：蜜罐、按字符校验、异步邮件</h3>
<p><code>createMessage(c, source)</code> 是留言板与联系表单共用的入库路径：先 <code>ShouldBindJSON</code> 到 <code>messageInput</code>，<code>Website</code> 字段是蜜罐，非空返回 <code>spamError</code>，两个 handler 都「假装成功」返回 200 而不写库；随后 <code>validate()</code> 按 <code>[]rune</code> 计长度（姓名非空且不超过 50 字、内容 2~2000 字、邮箱非空时过 <code>isEmail</code>：不超过 254 字符、恰好一个 <code>@</code>、域名含点、无控制字符）。<code>postId</code> 只在 <code>source == "guestbook"</code> 时生效，大于 0 时先 <code>GetPublished</code> 校验文章已发布存在，否则 400「文章不存在或未发布」；IP 用 <code>netip.ParseAddr(c.ClientIP())</code> 解析，失败存 NULL；记录一律以 <code>pending</code> 入库，<code>postID</code> 为 0 存 NULL 表示全局留言板。</p>
<p>联系表单入库成功后多一步：<code>mailer.Enabled()</code>（<code>SMTP_HOST / SMTP_USER / SMTP_PASSWORD / SMTP_FROM</code> 全非空）为真时，主题为「【联系表单】+ 主题」，主题为空则用「【联系表单】来自 姓名 的新消息」，正文含姓名、邮箱、主题、内容、来源与 IP，然后起 goroutine 异步发送，失败只记日志不阻断响应。mailer 对主题做 <code>stripCRLF</code>（<code>\\r</code>、<code>\\n</code> 换成空格并去首尾空白）防邮件头注入，连接 QQ 邮箱 465 端口用 <code>WithSSL()</code> + <code>SMTPAuthPlain</code>——这也是运行镜像必须装 <code>ca-certificates</code> 的原因。公开列表只返回五个公开字段，管理端列表才带 <code>ip</code> 与 <code>user_agent</code>。</p>

<h3>5. 文章查询：摘要列、模糊搜索与 pg_trgm</h3>
<p><code>ListPublished</code> 的 WHERE 从 <code>"WHERE published = TRUE"</code> 起步，分类条件用绑定参数占位；关键词搜索由 <code>searchCondition(q, startArg)</code> 生成，把 <code>%q%</code> 转小写后传给三处 <code>LOWER(...) ILIKE $n</code>：标题、摘要，以及 <code>EXISTS (SELECT 1 FROM unnest(tags) t WHERE LOWER(t) ILIKE $n)</code>，三个位置共用同一个参数。列表 SQL 先 <code>COUNT(*)</code> 得 total，再 <code>SELECT postSummaryColumns ... ORDER BY published_at DESC, id DESC LIMIT $n OFFSET $n+1</code>。迁移里给 <code>title</code>、<code>excerpt</code> 建了 <code>gin_trgm_ops</code> 的 GIN 索引支持 <code>ILIKE '%...%'</code>；但要如实说，<code>EXISTS (SELECT ... unnest(tags))</code> 这一段与 OR 组合后不保证走该索引，量大时应考虑 <code>tsvector</code> 或为标签单建 gin_trgm 表达式索引。<code>published_at::text</code> 让 DATE 列直接扫描为 <code>YYYY-MM-DD</code> 字符串，避免 <code>time.Time</code> 带来的时区偏移；<code>QueryRow().Scan</code> 返回 <code>pgx.ErrNoRows</code> 时，store 层统一换成 <code>ErrNotFound</code>，再由 <code>handleStoreErr</code> 输出 404。</p>

<h3>6. 迁移内嵌与种子数据</h3>
<p><code>internal/db/db.go</code> 用 <code>//go:embed migrations/*.sql</code> 把全部 SQL 编进二进制，运行时 <code>iofs.New(migrationsFS, "migrations")</code> 得到 migrate 的 source 驱动，再经 <code>migrate.NewWithSourceInstance("iofs", src, databaseURL)</code> 执行 <code>m.Up()</code>，<code>migrate.ErrNoChange</code> 视为成功。由于 <code>db.Connect</code> 内部就调用了 <code>ApplyMigrations</code>，API 每次启动都是幂等的「迁移 → 就绪」；<code>cmd/seed</code> 建池后再显式调一次，保证灌种子前表一定存在。</p>
<p>种子脚本做两件事：一是读内嵌 <code>data/blogPosts.json</code>（字段与旧前端数据一致：<code>id/title/excerpt/date/category/readingTime/tags/content</code>，共 18 篇），用 <code>INSERT ... ON CONFLICT (id) DO UPDATE SET ...</code> 逐篇 upsert 并保留原 id，所以改完 JSON 可以重复执行来更新文章；二是 <code>ADMIN_PASSWORD</code> 非空时用 <code>bcrypt.GenerateFromPassword(..., bcrypt.DefaultCost)</code> 生成哈希，<code>INSERT INTO admin_users ... ON CONFLICT (username) DO NOTHING</code> 创建初始管理员，为空则跳过并记录 warn。小细节：脚本按 <code>tag.RowsAffected() == 0</code> 统计「新增」、否则「更新」，但 <code>INSERT ... ON CONFLICT DO UPDATE</code> 对新插入和更新都返回 1（只有 <code>DO NOTHING</code> 才用 0/1 区分），所以日志里那两个数字只能当处理条数看。</p>
<p>前端侧 <code>useBlogPosts</code> 是模块级缓存：<code>blogPosts</code>、<code>loading</code>、<code>error</code> 与 <code>loadPromise</code> 都在模块作用域，多次调用共享同一份数据；首次调用触发 <code>listPosts({ page: 1, pageSize: 50 })</code>，<code>loadPromise</code> 防并发重复请求，<code>refresh()</code> 清空后重拉。列表项 <code>PostSummary</code> 没有正文，<code>BlogPost.vue</code> 用 <code>getPost(id)</code> 单独请求详情。</p>

<h3>7. 服务装配、优雅关闭与 CORS</h3>
<p><code>main.go</code> 用 <code>signal.NotifyContext</code> 把 Ctrl+C 与 SIGTERM 变成一个可取消的 <code>ctx</code>，<code>server.Run(ctx)</code> 起 goroutine 执行 <code>ListenAndServe</code>，再 <code>select</code> 等待 <code>errCh</code> 或 <code>ctx.Done()</code>；收到信号后用 10 秒超时的 context 调用 <code>srv.Shutdown</code>。<code>http.Server</code> 只显式设置了 <code>ReadHeaderTimeout: 10s</code>。<code>Server.New</code> 里先 <code>gin.SetMode(gin.ReleaseMode)</code>、<code>gin.New()</code> 并挂 <code>gin.Logger()</code>、<code>gin.Recovery()</code>；CORS 用 <code>rs/cors</code>（<code>AllowedOrigins</code> 来自配置，方法 <code>GET/POST/PUT/DELETE/OPTIONS</code>，允许 <code>Authorization</code> 与 <code>Content-Type</code> 头，<code>AllowCredentials: true</code>，<code>MaxAge: 3600</code>），包成 Gin 中间件放在限流与路由之前，预检 <code>OPTIONS</code> 被 cors 处理成 200 时改写成 204 并 <code>Abort</code>。静态目录不存在时 <code>mountStatic</code> 只打 warn、仅提供 API。健康检查 <code>/api/v1/health</code> 对数据库 <code>Ping</code>，失败时返回 <code>status: "degraded"</code>、<code>db: "error"</code>（HTTP 仍是 200）。</p>

<h3>8. 部署形态：多阶段镜像、compose 与 CI</h3>
<p><code>Dockerfile</code> 分三段：<code>node:22-alpine</code> 设置 <code>NPM_CONFIG_REGISTRY</code> 为国内镜像后 <code>npm ci</code> 并 <code>npm run build</code>；<code>golang:1.26-alpine</code> 设置 <code>GOPROXY</code> 为国内代理，下载依赖后以 <code>CGO_ENABLED=0 GOOS=linux</code> 编译出 <code>server</code>（<code>./cmd/api</code>）与 <code>seed</code>（<code>./cmd/seed</code>）两个静态二进制；<code>alpine:3.20</code> 安装 <code>ca-certificates</code>、创建非 root 的 <code>website</code> 用户，拷入 <code>dist</code>、<code>server</code>、<code>seed</code>，<code>EXPOSE 8080</code>，<code>CMD ["./server"]</code>。</p>
<p><code>docker-compose.yml</code> 三个服务：<code>app</code> 映射 8080，环境变量全部由宿主机 <code>.env</code> 注入，<code>JWT_SECRET</code> 与 <code>ADMIN_PASSWORD</code> 写成 <code>\${VAR:?提示}</code>，缺失时 compose 直接拒绝启动；<code>seed</code> 放在 <code>profiles: ["seed"]</code> 下，命令 <code>./seed</code>、<code>restart: "no"</code>，首次部署用 <code>docker compose --profile seed run --rm seed</code> 手动执行一次；<code>db</code> 是 <code>postgres:16-alpine</code> + <code>pgdata</code> 卷 + <code>pg_isready</code> healthcheck（5 秒间隔、3 秒超时、10 次重试），<code>app</code> 与 <code>seed</code> 都用 <code>depends_on: condition: service_healthy</code> 等它就绪。本地开发不经过 compose：<code>cd backend &amp;&amp; go run ./cmd/api</code> 监听 8080，Vite 5173 把 <code>/api</code> 代理到 <code>localhost:8080</code>；生产同源，<code>BASE</code> 默认 <code>/api/v1</code>。CI（<code>.github/workflows/deploy.yml</code>）只做校验：前端 job 跑 <code>npm ci</code>、<code>npm run type-check</code>、<code>npm run build</code>，后端 job 跑 <code>go build ./...</code> 与 <code>go vet ./...</code>。</p>

<h2>代码讲解</h2>
<h3>路由注册：公开组与 JWT 组（backend/internal/server/router.go）</h3>
<p>全部路由集中在 <code>routes()</code> 一个函数里，分组边界就是鉴权边界：公开接口共用带 <code>s.limiter.Limit()</code> 的 <code>pub</code> 组；管理组里登录、续期（单独挂限流）与登出在 JWT 之外，其余端点用 <code>auth := admin.Group("")</code> 加 <code>auth.Use(s.jwtSecret.AuthRequired())</code> 收口，新增管理接口只要写进 <code>auth</code> 组就自动受保护：</p>
<pre><code class="language-go">func (s *Server) routes() {
	h := s.handler
	s.router.GET("/api/v1/health", h.Health) // 公开，不限流
	// ---- 公开 API（统一加限流） ----
	pub := s.router.Group("/api/v1", s.limiter.Limit())
	pub.GET("/posts", h.Posts.ListPosts)
	pub.GET("/posts/categories", h.Posts.ListCategories)
	pub.GET("/posts/:id", h.Posts.GetPost)
	pub.GET("/messages", h.Messages.ListPublishedMessages)
	pub.POST("/messages", h.Messages.CreateGuestbookMessage)
	pub.POST("/contact", h.Messages.CreateContactMessage)
	pub.GET("/stats/visits", h.Stats.GetStatsVisits)
	pub.POST("/stats/track", h.Stats.TrackVisit)
	// ---- 管理 API：登录 / 续期 / 登出公开，其余 JWT 保护 ----
	admin := s.router.Group("/api/v1/admin")
	admin.POST("/auth/login", s.limiter.Limit(), h.Auth.Login)
	admin.POST("/auth/refresh", s.limiter.Limit(), h.Auth.Refresh)
	admin.POST("/auth/logout", h.Auth.Logout)
	auth := admin.Group("")
	auth.Use(s.jwtSecret.AuthRequired())
	auth.GET("/auth/me", h.Auth.Me)
	auth.GET("/posts", h.Posts.AdminListPosts)
	auth.POST("/posts", h.Posts.AdminCreatePost)
	auth.PUT("/posts/:id", h.Posts.AdminUpdatePost)
	auth.DELETE("/posts/:id", h.Posts.AdminDeletePost)
	auth.GET("/messages", h.Messages.AdminListMessages)
	auth.PUT("/messages/:id/status", h.Messages.AdminUpdateMessageStatus)
	auth.DELETE("/messages/:id", h.Messages.AdminDeleteMessage)
	auth.GET("/stats/overview", h.Stats.AdminStatsOverview)
}</code></pre>
<p>原文件里 <code>pub</code> 与 <code>auth</code> 两块各用一对花括号包住（仅视觉分组，这里为压缩行数省去），逻辑一致。<code>mountStatic()</code> 在 <code>routes()</code> 之后调用：挂载 <code>/assets</code>、<code>/favicon.ico</code>、<code>/</code>，并用 <code>NoRoute</code> 做 SPA fallback——<code>/api</code> 开头返回 JSON 404，其余回退 <code>index.html</code>。</p>
<p>与之配套的 <code>mountStatic()</code> 不在这里，而是在 <code>server.New</code> 里 <code>routes()</code> 之后调用；<code>AuthRequired</code> 中间件本身只接受 HMAC 类签名方法（防止算法混淆类攻击），解析失败一律走 <code>abortUnauthorized</code> 返回 <code>{"error":{"code":"unauthorized","message":"登录已过期，请重新登录"}}</code>。</p>

<h3>Token 签发：JWT 与一次性 Refresh（backend/internal/middleware/auth.go）</h3>
<p><code>JWTSecret</code> 结构体同时装着签名密钥和两个有效期（<code>TTL</code> 给 Access，<code>RefreshTTL</code> 给 Refresh），由 <code>config</code> 注入。<code>Claims</code> 结构体把 <code>uid / username / role</code> 三个自定义字段嵌在 <code>jwt.RegisteredClaims</code> 之上；下面是 <code>GenerateToken</code> 与 <code>NewRefreshToken</code>，<code>HashToken</code> 就是对 <code>raw</code> 做 <code>sha256.Sum256</code> 再 <code>hex.EncodeToString</code>：</p>
<pre><code class="language-go">// GenerateToken 为管理员签发 Access Token（JWT）。
func (j *JWTSecret) GenerateToken(userID int64, username, role string) (string, error) {
	claims := Claims{
		UserID: userID, Username: username, Role: role,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(j.TTL)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			Issuer:    "website",
		},
	}
	return jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString(j.Secret)
}

// NewRefreshToken 生成一次性 Refresh Token（纯随机，不含身份信息）。
func (j *JWTSecret) NewRefreshToken() (raw, tokenHash string, familyID pgtype.UUID, expiresAt time.Time, err error) {
	rawBytes := make([]byte, 32)
	if _, err = rand.Read(rawBytes); err != nil {
		return
	}
	raw = base64.RawURLEncoding.EncodeToString(rawBytes)
	familyBytes := make([]byte, 16)
	if _, err = rand.Read(familyBytes); err != nil {
		return
	}
	copy(familyID.Bytes[:], familyBytes)
	familyID.Valid = true
	return raw, HashToken(raw), familyID, time.Now().Add(j.RefreshTTL), nil
}</code></pre>
<p><code>raw</code> 只通过登录 / 续期响应返回给客户端一次，之后库里能查到的只有 <code>tokenHash</code>；<code>familyID</code> 用 16 字节随机数直接填进 <code>pgtype.UUID</code>，不依赖额外的 UUID 库。<code>rand.Read</code> 来自 <code>crypto/rand</code>，与生成 <code>token_hash</code> 的 SHA-256 一起，保证了即使数据库泄露也无法反推出可用的 Refresh Token。</p>

<h3>续期处理器：事务外快检 + 事务内旋转（backend/internal/handlers/handlers_auth.go）</h3>
<p><code>Refresh</code> 分成两段：先在事务外做一次廉价校验（查不到、已过期、已撤销都直接 401 并撤销整族），再调用 <code>rotateRefresh</code>，它在 <code>store.RotateRefresh</code> 事务里完成锁行、复检与旋转；<code>replay == true</code> 时返回「检测到刷新令牌重放」的 401。下面是函数体骨架（省略了开头绑定 <code>refreshInput</code> 与末尾 <code>tokenResponse</code> 组装的部分）：</p>
<pre><code class="language-go">// POST /api/v1/admin/auth/refresh（函数体片段）
tokenHash := middleware.HashToken(in.RefreshToken)
r, err := a.store.FindRefreshByHash(c, tokenHash)
if err != nil {
	if errors.Is(err, store.ErrNotFound) {
		errorJSON(c, http.StatusUnauthorized, "unauthorized", "刷新令牌无效，请重新登录")
		return
	}
	fail(c, err)
	return
}
// 快速校验（事务外）：已过期 / 已撤销 → 撤销整个 family
if time.Now().After(r.ExpiresAt) || r.RevokedAt != nil {
	_ = a.store.RevokeFamily(c, r.FamilyID)
	errorJSON(c, http.StatusUnauthorized, "unauthorized", "刷新令牌已失效，请重新登录")
	return
}

// 事务内：锁行 → 复检 → 旋转或判定重放
newAccess, newRaw, newExp, replay, err := a.rotateRefresh(c, r, c.Request.UserAgent(), c.ClientIP())
if err != nil {
	fail(c, err)
	return
}
if replay {
	errorJSON(c, http.StatusUnauthorized, "unauthorized", "检测到刷新令牌重放，会话已全部撤销，请重新登录")
	return
}
// 之后 tokenResponse(c, tokenResp{...}) 返回新的 Access + Refresh</code></pre>
<p><code>rotateRefresh</code> 先用 <code>NewRefreshToken()</code> 生成新一代 <code>raw</code> 与哈希（丢弃新 <code>familyID</code>，沿用旧族），把 <code>r.Generation + 1</code> 传给 <code>store.RotateRefresh</code>；<code>replay</code> 为假才 <code>GenerateToken</code> 签发新 Access——重放检测发生在签发之前，被判定重放的请求拿不到任何新凭证。</p>

<h3>旋转与重放检测的事务（backend/internal/store/auth.go）</h3>
<p>这是整个认证里最需要小心的一段并发代码。下面保留了 <code>RotateRefresh</code> 从开启事务到复检判定的部分，末尾的「INSERT 新行 + UPDATE 旧行 + 提交」用一行注释概括：</p>
<pre><code class="language-go">func (s *Store) RotateRefresh(ctx context.Context, rowID int64, family string, userID int64, tokenHash string, generation int, userAgent, ip string, expiresAt time.Time) (replay bool, err error) {
	tx, err := s.pool.Begin(ctx)
	if err != nil {
		return false, err
	}
	defer tx.Rollback(ctx)

	var replacedBy *int64
	var revokedAt *time.Time
	var curExpiresAt time.Time
	err = tx.QueryRow(ctx,
		"SELECT replaced_by, revoked_at, expires_at FROM refresh_tokens WHERE id = "+argNo(1)+" FOR UPDATE", rowID,
	).Scan(&amp;replacedBy, &amp;revokedAt, &amp;curExpiresAt)
	if err != nil {
		if err == pgx.ErrNoRows { // 行已被删（如 family 已撤销）→ 按重放处理
			_ = s.revokeFamilyTx(ctx, tx, family)
			_ = tx.Commit(ctx)
			return true, nil
		}
		return false, err
	}

	// 复检：已旋转 / 已撤销 / 已过期 → 重放，撤销整个 family
	if replacedBy != nil || revokedAt != nil || time.Now().After(curExpiresAt) {
		_ = s.revokeFamilyTx(ctx, tx, family)
		_ = tx.Commit(ctx)
		return true, nil
	}
	// 正常旋转：INSERT 同 family 新 token（RETURNING id），再 UPDATE 旧行 replaced_by = newID，提交</code></pre>
<p><code>FOR UPDATE</code> 让同一行上的并发事务串行化：第一个事务 <code>UPDATE ... replaced_by = newID</code> 提交后，第二个事务才拿到锁并读到最新的 <code>replaced_by</code>，命中重放分支；它消除的是「事务外快检通过之后、拿到锁之前」状态被另一请求改变的竞态。<code>revokeFamilyTx</code> 只更新 <code>revoked_at IS NULL</code> 的行，<code>RevokeFamily</code> 是它的事务外版本；<code>ipArg</code> 解析 IP 失败就存 NULL，<code>argNo(n)</code> 只负责拼 <code>$n</code> 占位符，所有值始终走绑定参数。</p>

<h3>Refresh Token 表结构（backend/internal/db/migrations/0002_add_refresh_tokens.up.sql）</h3>
<p>迁移 <code>0002</code> 的字段决定了状态机能成立：<code>family_id UUID</code>、<code>generation INT</code>（从 0 开始，每次旋转 +1）、<code>token_hash TEXT UNIQUE</code>（只存 SHA-256 哈希）、<code>replaced_by BIGINT</code> 自引用外键 <code>fk_replaced_by</code>、<code>revoked_at</code>、<code>expires_at</code>、<code>user_agent</code>、<code>ip INET</code>；索引是 <code>family_id</code> 与 <code>(user_id, created_at DESC)</code>。<code>user_id</code> 外键 <code>ON DELETE CASCADE</code> 让删除管理员时自动清理其全部会话；文件头注释标注了 RFC 9700，<code>0002.down.sql</code> 只有一句 <code>DROP TABLE IF EXISTS refresh_tokens;</code>。</p>

<h3>文章搜索条件与分页查询（backend/internal/store/posts.go）</h3>
<p><code>searchCondition</code> 生成的是「固定 SQL 结构 + 一个绑定参数」，关键词只以参数形式进入 <code>ILIKE</code>，不参与字符串拼接，既杜绝注入又保证三处 <code>LOWER(...)</code> 复用同一个 <code>$n</code>。下面把 <code>ListPublished</code> 里 WHERE 的组装片段接在其后一起看：</p>
<pre><code class="language-go">func searchCondition(q string, startArg int) (string, []any) {
	if q == "" {
		return "", nil
	}
	pattern := "%" + strings.ToLower(q) + "%"
	ilike := fmt.Sprintf(
		" (LOWER(title) ILIKE %s OR LOWER(excerpt) ILIKE %s OR EXISTS (SELECT 1 FROM unnest(tags) t WHERE LOWER(t) ILIKE %s))",
		argNo(startArg), argNo(startArg), argNo(startArg),
	)
	return " AND" + ilike, []any{pattern}
}

// ListPublished 中的 WHERE 组装（片段）
where := "WHERE published = TRUE"
args := []any{}
if category != "" {
	where += " AND category = " + argNo(len(args)+1)
	args = append(args, category)
}
if searchSQL, searchArgs := searchCondition(q, len(args)+1); searchSQL != "" {
	where += searchSQL
	args = append(args, searchArgs...)
}
// 之后：COUNT(*) 求 total；SELECT postSummaryColumns ... ORDER BY published_at DESC, id DESC LIMIT $n OFFSET $n+1</code></pre>
<p>参数编号靠 <code>len(args)+1</code> 动态推算，新增条件时不需要手改前面的 <code>$1</code>、<code>$2</code>；<code>AdminList</code> 则更简单，只有 <code>draftsOnly</code> 时加 <code>WHERE published = FALSE</code>。公开侧与管理侧的创建、更新共用 <code>PostFields</code> 结构体，handler 的 <code>postInput.normalize()</code> 会补全默认分类「未分类」与默认阅读时长 5，<code>resolvePublished()</code> 把缺省日期解析为服务器本地时区的今天。</p>

<h3>联系表单：蜜罐、入库与异步邮件（backend/internal/handlers/handlers_messages.go）</h3>
<p><code>CreateContactMessage</code> 展示了这个项目里 handler 的标准写法：错误按类型分支（<code>validationError</code> → 400，<code>spamError</code> → 200 假成功，其余 → <code>fail</code>），成功后在 goroutine 里发邮件，响应体只回 <code>id</code> 与提示文案：</p>
<pre><code class="language-go">func (h *Messages) CreateContactMessage(c *gin.Context) {
	m, err := h.createMessage(c, "contact")
	if err != nil {
		switch e := err.(type) {
		case *validationError:
			errorJSON(c, http.StatusBadRequest, "invalid_input", e.msg)
		case *spamError:
			c.JSON(http.StatusOK, gin.H{"message": "消息已发送"}) // 蜜罐命中：假成功
		default:
			fail(c, err)
		}
		return
	}

	// 发邮件通知（失败不阻断响应；SMTP 未配置时静默跳过）
	if h.mailer.Enabled() {
		subject := "【联系表单】" + strings.TrimSpace(m.Subject)
		if subject == "【联系表单】" {
			subject = "【联系表单】来自 " + m.Name + " 的新消息"
		}
		text := fmt.Sprintf("收到新的联系消息：\\n\\n姓名：%s\\n邮箱：%s\\n主题：%s\\n\\n%s\\n\\n（来源：%s，IP：%s）",
			m.Name, m.Email, m.Subject, m.Content, m.Source, c.ClientIP())
		go func() {
			_ = h.mailer.SendContactNotification(h.notifyTo, subject, text)
		}()
	}

	c.JSON(http.StatusCreated, gin.H{"id": m.ID, "message": "消息已发送，我会尽快回复"})
}</code></pre>
<p>收件人 <code>notifyTo</code> 在 <code>handlers.New</code> 里确定：优先 <code>cfg.SMTPUser</code>，为空时退回 <code>cfg.AdminUsername</code>。留言板的 <code>CreateGuestbookMessage</code> 走同一套错误分支，只是成功时返回 201 与「留言已提交，审核通过后将展示」。管理端的 <code>AdminUpdateMessageStatus</code> 会先把 <code>status</code> 限定在 <code>pending / published / replied / spam</code> 四个值内，非法值返回 400 <code>invalid_status</code>。</p>

<h3>前端 401 单飞续期与重放（frontend/src/api/core/http.ts）</h3>
<p>下面是 <code>silentRefresh</code> 的完整实现（注释精简）以及 <code>request()</code> 非 2xx 分支里处理 401 的几行。注意 <code>refreshPromise</code> 在 <code>finally</code> 里必定清空，否则一次失败后后续 401 都会拿到同一个已经 resolve 为 <code>false</code> 的旧 Promise：</p>
<pre><code class="language-ts">let refreshPromise: Promise&lt;boolean&gt; | null = null

function silentRefresh(): Promise&lt;boolean&gt; {
  if (refreshPromise) return refreshPromise
  refreshPromise = (async () =&gt; {
    const refreshToken = getRefreshToken()
    if (!refreshToken) { clearTokens(); return false }
    try {
      const res = await fetch(\`\${BASE}/admin/auth/refresh\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      })
      if (!res.ok) { clearTokens(); return false }
      const data = (await res.json()) as { token: string; refreshToken: string }
      setToken(data.token); setRefreshToken(data.refreshToken)
      return true
    } catch { return false } finally { refreshPromise = null }
  })()
  return refreshPromise
}

// request() 中非 2xx 分支里的 401 重放（isRetry 防止无限重试）：
if (res.status === 401 &amp;&amp; !isRetry) {
  const refreshed = await silentRefresh()
  if (refreshed) return request&lt;T&gt;(method, path, body, true)
  throw new HttpError(401, 'unauthorized', '登录已失效，请重新登录')
}</code></pre>
<p>这里的 <code>BASE</code> 来自 <code>config.ts</code>，默认 <code>'/api/v1'</code>，所以生产环境刷新请求就是同源的 <code>/api/v1/admin/auth/refresh</code>；续期被拒时 <code>clearTokens()</code> 把两个 localStorage 键都删掉，业务层收到 401 <code>HttpError</code>；网络异常返回 <code>false</code> 但保留凭证，下次请求仍可再试。资源模块如 <code>api/admin/auth.ts</code> 中的 <code>adminLogin</code> 在 <code>http.post</code> 成功后调用 <code>setToken</code> / <code>setRefreshToken</code>；<code>adminLogout</code> 则先 <code>clearTokens()</code> 再尝试 <code>POST /admin/auth/logout</code>，服务端撤销失败也不影响本地退出。</p>

<h3>后台路由守卫（frontend/src/router/index.ts）</h3>
<p>整个 router 只有这一个守卫，<code>/admin</code> 的 <code>meta.requiresAuth</code> 覆盖它自己和三个子路由。真正决定放行的是 <code>adminGetMe()</code> 是否成功——Access 过期时 <code>http.ts</code> 会先单飞续期再重试，于是这条守卫同时完成了「验签」与「无感续期」；任何异常都清凭证并带 <code>redirect</code> 回登录页：</p>
<pre><code class="language-ts">router.beforeEach(async (to) =&gt; {
  if (!to.meta.requiresAuth) return true

  if (!hasToken()) {
    return { name: 'AdminLogin', query: { redirect: to.fullPath } }
  }

  try {
    await adminGetMe() // http 层遇到 401 会先单飞续期一次再重试
    return true
  } catch (error) {
    clearTokens()
    return { name: 'AdminLogin', query: { redirect: to.fullPath } }
  }
})</code></pre>
<p>登录页 <code>LoginView.vue</code> 与之呼应：<code>onMounted</code> 里若 <code>hasToken()</code> 就调用 <code>adminGetMe()</code>，成功则 <code>router.replace('/admin')</code>；<code>handleSubmit</code> 里 <code>await adminLogin(...)</code> 之后读取 <code>route.query.redirect</code>（字符串才采用，否则 <code>/admin</code>）并 <code>replace</code> 过去，<code>catch</code> 中 <code>error instanceof HttpError</code> 时显示 <code>error.message</code>（即后端「用户名或密码错误」），否则显示「网络错误，请稍后重试」。后台其余视图都只通过 <code>api/index.ts</code> 再导出的函数访问后端，没有任何组件直接调用 <code>fetch</code>。</p>`;export{e as default};
