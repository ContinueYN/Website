const e=`<p>上篇拆了 SynapseMind 的诊断内核，这篇拆把它装进一套可部署、可回归的系统时做的工程选择。后端是 Python 3.12 + FastAPI 的模块化单体，前端是 Next.js 15 App Router + React 19，外加 Docker Compose 编排的 nginx、PostgreSQL 与 Redis，以及一组用退出码说话的评测脚本。重点看四件事：鉴权、模型凭证、受限执行与评测闭环——它们默认全部关闭，打开后各自是一条完整链路。</p>
<h2>实现效果</h2>
<h3>仓库形态与页面</h3>
<p>仓库按运行单元分目录：<code>apps/api</code> 是 FastAPI 服务，源码按 <code>domain</code> / <code>application</code> / <code>infrastructure</code> / <code>api</code> 四层组织；<code>apps/web</code> 是 Next.js 前端，路由在 <code>app/</code>、交互组件在 <code>components/</code>、类型化 API 客户端在 <code>src/lib/api/</code>；<code>apps/worker</code> 为异步 worker 预留，当前诊断与评测都是同步链路；<code>infra</code> 放 compose、nginx 与容器配置；<code>scripts/eval</code> 放评测脚本；<code>docs/adr</code> 是 0001–0004 四份架构决策记录。</p>
<p>前端一共这些页面：<code>/</code> 交题，<code>/diagnose/[sessionId]</code> 逐题追问，<code>/card/[sessionId]</code> 展示卡点卡，<code>/admin/review</code> 复核队列，<code>/settings/model</code> 配置个人模型凭证，<code>/cases</code> 收录实跑记录，<code>/science</code> 列出设计机制与引用，<code>/about</code> 与 <code>/login</code>。没有用 Tailwind 或组件库，视觉全部由 <code>app/styles/tokens.css</code> 与 <code>surface.css</code> 里的设计变量驱动：<code>PointerField</code> 写入 <code>--gx</code> / <code>--gy</code> 并用 <code>gx += (tx - gx) * 0.12</code> 做缓动；<code>ScrollRule</code> 把阅读进度写进 <code>--read-n</code> 与 <code>--scroll</code>，读满（超过 0.995）时标 <code>data-read="done"</code>，并强制 <code>history.scrollRestoration="manual"</code> 后回到顶部；<code>Reveal</code> 用 <code>IntersectionObserver</code>（<code>rootMargin: "0px 0px -14% 0px"</code>、<code>threshold: 0.12</code>）只让视口外的段落等待入场，首屏内容在服务端渲染后始终可见。交题成功到跳转追问页之间用 <code>session-handoff.ts</code> 在内存里交接完整响应，追问页首帧就是真内容，不再多一次 GET 和骨架屏闪烁。</p>
<h3>默认关闭的特性开关</h3>
<table>
<thead><tr><th>开关</th><th>默认</th><th>打开后的行为</th></tr></thead>
<tbody>
<tr><td><code>SYNAPSE_AUTH</code></td><td><code>off</code></td><td>登录注册、一次性登录票据、会话族、失败限流与受保护前缀；<code>SYNAPSE_AUTH_ALLOW_SIGNUP=off</code> 时只允许注册第一个账号</td></tr>
<tr><td><code>SYNAPSE_LLM_MODE</code></td><td><code>off</code></td><td><code>shadow</code> 只比较不生效；<code>on:10</code> 按 <code>sha256(session_id) % 100</code> 灰度 10%；<code>on</code> 全量。拼错直接报错，不静默降级</td></tr>
<tr><td><code>SYNAPSE_RAG</code></td><td><code>off</code></td><td>加载 <code>bge-small-zh-v1.5</code> 与 92 张知识卡，开放 <code>/knowledge/search</code></td></tr>
<tr><td><code>SYNAPSE_EXEC</code></td><td><code>off</code></td><td>执行接口默认返回 403；打开后只运行用户显式粘贴的 Python</td></tr>
<tr><td><code>SYNAPSE_BYOK</code></td><td><code>off</code></td><td>登录用户保存的模型凭证优先于服务端 key；不会单独打开模型</td></tr>
<tr><td><code>SYNAPSE_CHC_ATTRIBUTION</code></td><td><code>off</code></td><td>卡点卡版本从 0.1 升到 0.2，附带节点需求最高的两维与完整七维</td></tr>
<tr><td><code>SYNAPSE_CREDENTIAL_KEY</code></td><td>空</td><td>空值禁用凭证存储，不回退明文；有值时用 Fernet 加密</td></tr>
</tbody>
</table>
<h3>打开后错误码有明确语义</h3>
<ul>
<li><strong>401</strong>：未登录，或登录票据被重复出示——此时清 cookie 并写明「会话被复用」，前端据此引导重新登录。</li>
<li><strong>403</strong>：鉴权关闭时访问 <code>/auth/me</code>；或执行关闭时调用执行接口。</li>
<li><strong>409</strong>：写会话时会话已被别人改过（revision 过期），前端提示重新加载而不是重放旧请求。</li>
<li><strong>422 / 503</strong>：凭证字段不合法返回 422 且消息永不回显密钥；主密钥缺失、解密失败、数据库或迁移未就绪统一 503，绝不伪装成「密码错误」。</li>
<li><strong>429</strong>：登录限流返回 <code>Retry-After</code> 整秒（最少 1 秒）；执行并发占满同样 429。</li>
</ul>
<h3>评测门禁的结果</h3>
<table>
<thead><tr><th>门禁</th><th>实测结果</th></tr></thead>
<tbody>
<tr><td>后端契约（pytest，规则模式、无外部 key）</td><td>本地全量 639 passed；公开 CI 缺私有 golden 的 2 个模块按设计跳过，0 failed</td></tr>
<tr><td>前端组件（Vitest + jsdom）</td><td>102 passed / 16 files</td></tr>
<tr><td>浏览器接线（Playwright + mock API）</td><td>17/17 passed，覆盖首页、诊断、数学 fail/unknown、物理、Agent 面板、<code>/cases</code>、390/1280 布局</td></tr>
<tr><td>规则基线（10 条 golden 回放）</td><td>10/10，平均 2.40 轮（上限 6）</td></tr>
<tr><td>结构化合图（100 道未见数学题）</td><td>100/100 结构合法；101 次调用、1 次重试；p50 4.17 s / p95 4.83 s</td></tr>
<tr><td>首问延迟（20 道未见题）</td><td>p50 4.2 s / p95 4.7 s，预算 8 s</td></tr>
<tr><td>知识卡检索（107 条查询、92 张卡）</td><td>top-1 93/95、top-3 95/95、过滤 6/6、无关拒答 6/6，阈值带 0.50–0.60，默认 0.55</td></tr>
</tbody>
</table>
<h2>技术 / 设计 / 架构要点</h2>
<h3>分层契约与关键模式</h3>
<ul>
<li>依赖方向是 <code>api → application → domain</code>，<code>infrastructure</code> 实现 <code>application/shared/ports.py</code> 里的端口，由 import-linter 强制；领域层不 import 任何 LLM 或存储包。</li>
<li>组合根是 <code>Container</code> 与 <code>build_container</code>：测试可只替换一个适配器（假图生成器、桩 LLM），不用打补丁改全局。</li>
<li>DTO 放在 <code>api/schemas</code>，领域对象到 DTO 的转换在 <code>api/mappers</code>；学习态响应靠序列化排除规则拿掉 <code>answer</code> 与 <code>solution</code>。</li>
<li>全部开关集中在 <code>infrastructure/features.py</code>、<code>infrastructure/auth/settings.py</code>、<code>infrastructure/llm/settings.py</code>，非法取值直接抛 <code>ValueError</code>：把 <code>SYNAPSE_AUTH=onn</code> 静默当 <code>off</code> 会掩盖配置错误。</li>
</ul>
<table>
<thead><tr><th>模式</th><th>落点</th></tr></thead>
<tbody>
<tr><td>端口与适配器</td><td><code>LLMClient</code>、<code>AnswerStore</code>、<code>CodeExecutor</code>、<code>SessionRepository</code>、<code>CredentialStore</code>、<code>AuthFailureLimiter</code></td></tr>
<tr><td>装饰器</td><td><code>LeakSafe</code> / <code>Fallback</code> / <code>Shadow</code> / <code>Canary</code> 叠在 <code>ProbeComposer</code> 上</td></tr>
<tr><td>策略</td><td><code>ProbePlanner</code>、<code>StepAligner</code>、<code>CodeExecutor</code></td></tr>
<tr><td>中间件与依赖</td><td><code>session_auth_middleware</code> 负责鉴权与绑定 owner；<code>require_authenticated</code> 与 <code>get_service</code> 做兜底</td></tr>
<tr><td>Repository + CAS</td><td><code>SqliteSessionRepository</code> 以 revision 做 compare-and-swap</td></tr>
</tbody>
</table>
<h3>四份 ADR 定下的约束</h3>
<ul>
<li><strong>ADR-0001</strong>：Python 3.12 + FastAPI 模块化单体，不拆微服务；分层契约与五条硬不变量由工具链强制。</li>
<li><strong>ADR-0002</strong>：默认供应商 DeepSeek（<code>deepseek-chat</code>，<code>https://api.deepseek.com/v1</code>），OpenAI 兼容协议使换供应商只是 base URL 与模型名；四级灰度与 shadow 用于先量化再放量。</li>
<li><strong>ADR-0003</strong>：生成图的证据权重需要全图校准，校准只放大不缩小，手写种子图逐字节不变。</li>
<li><strong>ADR-0004</strong>：首问 8 s 预算。首问不再调用「措辞改写」（生成题用确定性渲染），声明修复只在剩余预算内做一次。</li>
</ul>
<h3>部署拓扑与评测脚本</h3>
<table>
<thead><tr><th>服务</th><th>说明</th></tr></thead>
<tbody>
<tr><td><code>nginx:1.27-alpine</code></td><td>唯一对外发布端口的服务；<code>/api/</code> 反代到 API 并覆盖 <code>X-Forwarded-For</code>，关闭代理缓冲，<code>/_next/static/</code> 长缓存</td></tr>
<tr><td><code>web</code></td><td>Next.js；<code>NEXT_PUBLIC_API_BASE=""</code> 时走同源 <code>/api</code>，正是 nginx 部署方式</td></tr>
<tr><td><code>api</code></td><td>FastAPI，健康检查端点；<code>SYNAPSE_AUTH=on</code> 时连 Postgres 与 Redis</td></tr>
<tr><td><code>postgres:16-alpine</code> / <code>redis:7-alpine</code></td><td>账号与凭证数据库（<code>SYNAPSE_DATABASE_URL</code>，本地默认 SQLite，compose 用 Postgres）；配置 <code>SYNAPSE_REDIS_URL</code> 时会话令牌存 Redis，否则回退 SQL</td></tr>
</tbody>
</table>
<p><code>scripts/eval</code> 下每个脚本对应一份报告：<code>m2_exit.py</code> 回放 golden 并对照标注，<code>m2_first_question.py</code> 量首问端到端延迟，<code>knowledge_retrieval.py</code> 跑 107 条查询与阈值扫描；<code>s4_graph_build.py</code> 到 <code>s8_alignment.py</code> 覆盖建图、声明修复、复核、物理、NONE 级与对齐等专题，<code>product_behavior.py</code> 复算产品行为矩阵。</p>
<h2>原理拆解</h2>
<h3>为什么是「一次性票据 + 稳定会话」</h3>
<p>早期方案是每次请求都轮换 cookie，结果任何一次并发请求或网络重试都会拿旧值把新值顶掉，服务端很容易把正常用户误判成盗用。现在的模型分两种令牌：登录或注册签发一次性票据 <code>L_…</code>，受保护资源的第一次请求把它消费掉，并在<strong>同一个令牌族</strong>（<code>family_id</code>）里兑换出普通会话 <code>S_…</code>；此后所有请求只携带 <code>S_…</code>，普通请求从不发 <code>Set-Cookie</code>。票据只允许消费一次，因此「已消费的票据再次出现」是唯一可检测的盗用信号：服务层立刻吊销整个族并抛 <code>SessionReuseDetected</code>，中间件清 cookie 返回 401。普通会话被复制重放无法检测，只能靠过期或登出来终止，这个能力边界写在中间件的文档注释里。</p>
<p>数据库里只存令牌的 SHA-256 摘要（<code>hash_session_token</code>），令牌本身只在 cookie 里；cookie 名是 <code>synapse_session</code>，HttpOnly、SameSite=Lax。鉴权必须放在异步中间件而不是同步依赖里：模型运行时从 <code>ContextVar</code> 读当前用户，同步依赖里设置的 <code>ContextVar</code> 不保证能传到另一个工作线程里的同步路由，而 anyio 会把异步上下文复制进线程池，所以中间件在 dispatch 前 <code>bind_owner(user.id)</code>、结束后 <code>reset_owner</code>。票据在 dispatch 前就被消费，如果路由随后抛异常，替换 cookie 的响应头不会发出，浏览器仍拿着已花掉的票据，下一次请求会触发复用告警——我保留了这个取舍，不为补发 cookie 去吞异常。</p>
<p>受保护前缀只有四类：<code>/api/v1/sessions</code>、<code>/api/v1/settings</code>、<code>/api/v1/review</code>、<code>/api/v1/executions</code>；健康检查、文档、知识检索与 <code>/auth/*</code> 不碰 cookie，否则公开页面的一次加载就可能把诊断页正在用的票据花掉。<code>SYNAPSE_AUTH=off</code> 时中间件直接放行，<code>require_authenticated</code> 与 <code>get_service</code> 的鉴权分支都不生效，本地单用户流程完全不变；一旦打开，没经过中间件的受保护路由会以 401 fail closed。</p>
<h3>限流为什么是进程内固定窗口</h3>
<p>账号接口是唯一值得计失败次数的非受信任入口：登录要跑 Argon2id，注册要建账号。限流器不是存储适配器，只在进程内维护固定窗口（默认 300 s），检查两个桶：每 IP 10 次、每（IP, 规范化邮箱）5 次，超限返回需要等待的秒数。设计上有几个刻意的选择：只统计失败，路由在调用用例前先查桶，所以被限流的请求根本不花 KDF 的 CPU；登录或注册成功后只清 <code>(IP, 邮箱)</code> 桶，保留粗粒度 IP 桶，因为一次成功登录不能抹掉同一地址上其他账号的失败记录；固定窗口而不是滑动窗口，允许跨边界的一小段突发，目的是让穷举变贵，不是平滑流量；计数器有线程锁（FastAPI 把同步路由放线程池跑）、惰性过期，单表上限 4096 并驱逐最旧项，防止唯一键洪泛撑爆内存。Docker 里 nginx 后面只有一个 API 进程，所以进程内计数足够；多副本部署需要给 <code>AuthFailureLimiter</code> 端口换一个 Redis 实现。</p>
<p>未知邮箱登录也会对一个固定的 Argon2id 假哈希做一次校验，让「账号不存在」与「密码错误」耗时接近；注册是否开放由 <code>SYNAPSE_AUTH_ALLOW_SIGNUP</code> 控制，关闭时只允许第一个账号注册。限流命中返回 429 时，<code>Retry-After</code> 取 <code>max(1, ceil(retry_after))</code>，避免 <code>0</code> 诱发热重试。</p>
<h3>快照与 revision CAS：让并发写失败可见</h3>
<p>会话是一个包含历史、假设、证据的聚合。SQLite 适配器把它整体编码成带版本号的 JSON 快照（<code>encode_session</code> / <code>decode_session</code>，快照 v0.2），每行另有 <code>revision</code> 列。写入用一句话完成 compare-and-swap：只有 <code>WHERE session_id = ? AND revision = ?</code> 命中的那一行才会被更新，<code>rowcount</code> 不等于 1 就重新读出当前 revision 并抛 <code>SessionConflict</code>，API 层映射成 409；聚合对象上的 revision 要等 SQLite 确认只有一行被改后才自增。读取时还会校验快照内部的 revision 与行里的 revision 一致，不一致视为损坏。</p>
<p>这样做而不是按表拆 ORM 行，是因为一次推进（校验选项、加证据、换状态、记历史）必须原子落盘；CAS 让「读旧值后覆盖」这种丢更新变成可见错误，而不是静默丢一轮对话。代价是整聚合写入，数据量大后要换存储；单写者顺序写对 SQLite 足够。快照版本不兼容时抛 <code>SnapshotError</code> 或 <code>StateSchemaError</code>，由全局异常处理器转成带迁移提示的 500，而不是一个裸的 Internal Server Error。前端收到 409 时 <code>isSessionConflict</code> 只提示重新加载，不自动重放请求——旧请求可能落在用户没见过的状态上。</p>
<h3>BYOK 凭证：加密、校验与失败降级</h3>
<p>个人模型凭证的三条底线是：密钥不可明文落库、不可从接口读回、不可因一把坏密钥把诊断搞成 500。存储用 Fernet（带认证的对称加密），主密钥来自 <code>SYNAPSE_CREDENTIAL_KEY</code>：填合法的 Fernet key 就直接用，否则把口令做 SHA-256 再 urlsafe-base64 成 32 字节 key，同一环境值总是确定地解密它写入的数据；空值直接禁用存储，没有明文回退。对外视图 <code>PublicCredential</code> 只有服务商、模型、base URL 和末四位 <code>key_last4</code>；保存前校验模型名格式、密钥长度（8–4096）、自定义服务商必须以 <code>https://</code> 开头，测试连接前还会经 <code>RemoteUrlGuard</code> 端口约束目标地址。</p>
<p>运行时 <code>CredentialAwareLLMClient</code> 每次 <code>complete</code> 都重新解析凭证：仅当 <code>SYNAPSE_BYOK=on</code> 且当前请求通过 <code>ContextVar</code> 绑定了用户时才尝试读该用户的凭证，读失败（<code>CredentialError</code>）按「没有凭证」处理，回退到服务端 key；两者都没有才抛 <code>LLMCallFailed</code>，适配器把它变成规则回退。关键在于每次调用新建一个短命 <code>httpx.Client</code> 并在 <code>with</code> 里关闭，用户的 key 不会进入与其他请求共享的连接池。HTTP 错误处理统一在 <code>_complete_with</code>：超时转 <code>LLMTimeout</code>、传输错误与非 2xx 转 <code>LLMCallFailed</code>、响应结构异常也转 <code>LLMCallFailed</code>；默认 <code>max_attempts=2</code>，只在 schema 失败时重试一次，超时不重试，免得一轮重试吃掉整个 8 s 首问预算。凭证设置页的 422 / 503 由全局处理器产生，诊断链路里的凭证故障则从不外泄到用户面前。</p>
<h3>受限执行：说清楚它不是容器沙箱</h3>
<p><code>SYNAPSE_EXEC=on</code> 时 <code>build_executor</code> 才构造 <code>LocalPythonExecutor</code>，关闭时执行器对象根本不存在，路由直接 403。沙箱由几层叠加：第一层是静态 AST 闸门 <code>static_gate.py</code>——只允许标准库白名单内的 import，拒绝 <code>eval</code> / <code>exec</code> / <code>compile</code> / <code>open</code> / <code>__import__</code> / <code>getattr</code> 等调用与可回溯到导入或栈帧的属性路径，语法错误或超长直接拒绝，拒绝是诚实的 <code>rejected</code> 而不是测试失败；第二层是全新临时目录里的子进程 <code>python -I -B runner.py</code>，环境只留 UTF-8 相关变量并把 <code>PATH</code> 清空、<code>HOME</code> / <code>TMP</code> 指向临时目录；第三层是运行在子进程里的 Python audit hook，拒绝网络与创建进程；第四层是资源上限：默认 5 s、256 MB、输出 32 KB、代码 20 KB，并发默认 1、硬上限 2，Windows 用 Job Object 限内存，POSIX 用 <code>start_new_session=True</code> 加 <code>killpg</code> 收尾，输出由有上限的缓冲区截断。</p>
<p>文档里反复强调：这不是容器沙箱，也不是对恶意机器主人的防御，只适合可信练习场景。另外执行接口只接受用户显式提交的 Python 与测试，没有隐藏测试生成，<code>pass</code> 只表示提交的测试通过。</p>
<h3>首问延迟与浏览器侧的账</h3>
<p>ADR-0004 把 8 s 预算拆开看：首问最贵的是一次建图调用，耗时约等于首 token 延迟（实测 0.8–3 s，随供应商波动）加上输出 token 数除以吞吐；prompt 长度几乎不花钱，prefill 实测没有差异，<strong>输出长度才是预算</strong>。因此建图单独使用 <code>graph_timeout_s=60</code>，而声明反例修复被限制在 <code>graph_retry_budget_s=7.5</code> 减已耗时之内，最短 1 s 就不再尝试；探针改写超时 4 s 且不重试。浏览器侧也在同一份 ADR 里量过：本机 loopback 6 道未见题从提交到首屏绘制 p50 4.88 s（4.26–5.63 s），服务端 4.19–5.58 s，前端份额只有 56–168 ms（1.0–3.2%）；模拟 4G（RTT 150 ms / 1.6 Mbps）时客户端份额升到 221–237 ms，主要是动态路由还要取一次 RSC；曾尝试在提交时预取下一屏，实测没有可测收益、只是多一个请求，已回退。</p>
<p>前端只对「可能花掉登录票据」的请求做串行化：登录成功后置 <code>bootstrapPending</code>，只把 <code>/api/v1/auth/me</code>、<code>/api/v1/sessions</code>、<code>/api/v1/settings</code> 这三类路径排进队列，其余请求照常并发；任何一个响应（包括错误响应）到达就证明票据已被出示，开门；传输失败没有响应则保持上锁，让重试还能兑换；<code>bootstrapEpoch</code> 防止旧登录的迟到响应清掉新登录刚设的闸。</p><h3>评测为什么在进程内回放</h3>
<p><code>replay.py</code> 不经过 HTTP、不用 mock，直接驱动 <code>SessionService.start</code> 与 <code>submit</code>，也就是学生实际走的用例。它逐轮记录 <code>(turn, probe_id, top1, posterior, margin, kind, state)</code>，判定规则是：出现一次 <code>LEAK_FALLBACK</code> 直接失败；过程完整的 <code>no_gap</code> 只接受 <code>expect=stop</code>；期望 <code>stop</code> 的案例必须真的安全收束；期望 <code>diagnose</code> 的案例必须在 <code>max_turn</code> 内出卡且 top-1 层位等于人工标注。<code>m2_exit.py</code> 的退出码只看通过数是否达到 8/10，判定口径与 <code>off</code> / <code>shadow</code> 模式无关。首问延迟脚本同样实事求是：建会话失败不计入延迟样本但直接判失败，不能用 422 换低延迟；通过条件写死为「所有题都建会话成功且 p95 不超过预算（默认 8000 ms）」，并额外从审计日志拆出建图与探针改写的阶段耗时，免得 FAIL 时不知道哪次调用该缩。</p>
<h2>代码讲解</h2>
<h3>1. 应用工厂：<code>api/main.py</code></h3>
<p>异常处理器把领域错误映射成稳定状态码，中间件加入顺序决定嵌套关系——后加入的 CORS 在最外层，这样 401 响应仍带 CORS 头，浏览器读得到：</p>
<pre><code class="language-python">def create_app(container: Container | None = None) -&gt; FastAPI:
    resolved = container or build_container()
    app = FastAPI(title="SynapseMind API", version="0.1.0", lifespan=lifespan)
    app.state.container = resolved

    @app.exception_handler(CredentialValidationError)
    @app.exception_handler(CredentialMissing)
    async def credential_invalid_handler(_request: Request, exc: Exception) -&gt; JSONResponse:
        return JSONResponse(status_code=422, content={"detail": str(exc)})

    @app.exception_handler(CredentialStoreDisabled)
    @app.exception_handler(CredentialDecryptionError)
    @app.exception_handler(CredentialStoreUnavailable)
    async def credential_store_error_handler(_request: Request, exc: Exception) -&gt; JSONResponse:
        return JSONResponse(status_code=503, content={"detail": str(exc)})

    # Starlette 把后加入的中间件放在最外层：CORS 必须在会话中间件外面
    @app.middleware("http")
    async def _session_auth(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -&gt; Response:
        return await session_auth_middleware(request, call_next, resolved)

    app.add_middleware(CORSMiddleware, allow_origins=_web_origins(),
                       allow_credentials=True, allow_headers=["*"])
</code></pre>
<p><code>resolved</code> 可注入，测试时只替换一个适配器就能搭出整套应用；<code>app.state.container</code> 是路由、中间件和依赖共享组合根的入口。生产代码里这里还有 <code>SnapshotError</code> / <code>StateSchemaError</code> 的 500、<code>AuthStoreUnavailable</code> 的 503 以及 lifespan 里释放鉴权引擎，上面为篇幅省略。</p>
<h3>2. 票据兑换与复用检测：<code>application/auth/service.py</code></h3>
<p>同一个 <code>authenticate</code> 处理两种令牌：票据走 <code>consume</code>，普通会话走 <code>lookup</code>。只有票据的 <code>used</code> 状态才被当作盗用信号：</p>
<pre><code class="language-python">def authenticate(self, token: str | None) -&gt; AuthenticatedSession | None:
    if not token:
        return None
    now = self._clock()
    token_hash = hash_session_token(token)
    is_ticket = _is_login_ticket(token)
    state = (
        self._tokens.consume(token_hash, now=now)
        if is_ticket
        else self._tokens.lookup(token_hash, now=now)
    )

    if state.status == "used":
        if is_ticket:
            family_id = state.family_id
            if family_id is not None:
                self._tokens.revoke_family(family_id, now=now)
            raise SessionReuseDetected(
                "检测到会话被复用，已强制下线，请重新登录。",
                family_id=family_id,
            )
        # 普通 cookie 从不消费；used 只可能是旧轮换模式的遗留行
        return None
    if state.status in {"unknown", "revoked"}:
        return None
    # ……过期检查、用户存在性检查
    issued = self._issue(user, now, family_id=family_id, prefix=SESSION_PREFIX)
    return AuthenticatedSession(
        user=issued.user, family_id=family_id, replacement_token=issued.token,
    )
</code></pre>
<p>票据兑换出的 <code>S_…</code> 继承同一 <code>family_id</code>，所以后续任一处发现异常都能一次吊销整条链；中间件看到 <code>replacement_token</code> 才给响应加 <code>Set-Cookie</code>，普通会话认证不带这个字段，浏览器每轮不必处理 cookie 更新。</p>
<h3>3. 双桶限流检查：<code>application/auth/limits.py</code></h3>
<p>两个桶取更长的等待时间；窗口从未超限或已过期都返回 <code>None</code>：</p>
<pre><code class="language-python">def check(self, *, client_ip: str, email: str) -&gt; float | None:
    now = self._clock()
    email_key = (client_ip, normalize_email(email))
    with self._lock:
        ip_retry = self._retry_after(self._by_ip.get(client_ip), now, self._max_per_ip)
        email_retry = self._retry_after(
            self._by_email.get(email_key), now, self._max_per_email,
        )
    retry: float | None = None
    for candidate in (ip_retry, email_retry):
        if candidate is not None and (retry is None or candidate &gt; retry):
            retry = candidate
    return retry

def _retry_after(self, window: _Window | None, now: float, limit: int) -&gt; float | None:
    if window is None or window.failures &lt; limit:
        return None
    remaining = self._window_s - (now - window.started_at)
    # 过期窗口等同于没有窗口
    return remaining if remaining &gt; 0 else None
</code></pre>
<p>邮箱先经 <code>normalize_email</code> 规范化，避免大小写或空白制造多个桶。时钟通过构造函数注入，测试可以推进时间而不 sleep。锁只包住读写字典，不包住路由逻辑；路由在失败后才调用 <code>record_failure</code>，所以被限流的登录尝试不会先跑一遍 Argon2id。</p>
<h3>4. 快照 CAS 写入：<code>infrastructure/sqlite_state.py</code></h3>
<p><code>save</code> 先按预期 revision 构造新快照，再让一条 <code>UPDATE</code> 同时完成版本校验与写入：</p>
<pre><code class="language-python">expected = session.revision
new_revision = expected + 1
snapshot = _dumps(encode_session(session, revision=new_revision))
with connect(self._path) as connection:
    cursor = connection.execute(
        """
        UPDATE sessions
        SET problem_id = ?, state = ?, updated_at = ?, revision = ?, snapshot = ?
        WHERE session_id = ? AND revision = ?
        """,
        (session.problem_id, session.state.value, _now(), new_revision,
         snapshot, session.session_id, expected),
    )
    if cursor.rowcount != 1:
        row = connection.execute(
            "SELECT revision FROM sessions WHERE session_id = ?", (session.session_id,),
        ).fetchone()
        if row is None:
            raise SessionConflict(f"session {session.session_id} no longer exists")
        raise SessionConflict(
            f"session {session.session_id} changed since it was read "
            f"(stored revision {row['revision']}, this copy is {expected}); reload before retrying"
        )
session.revision = new_revision
</code></pre>
<p>只有 SQLite 确认恰好更新一行，内存里的 <code>session.revision</code> 才前进；并发双方都基于 revision N 写入时，后者 <code>rowcount</code> 为 0，会收到带双方 revision 的 <code>SessionConflict</code>，API 层转成 409。行被显式清理掉时给出另一种消息，调用方能区分「被别人改了」和「会话没了」。</p>
<h3>5. 主密钥派生：<code>infrastructure/credentials/crypto.py</code></h3>
<p>运维既可以贴 <code>Fernet.generate_key()</code> 生成的 key，也可以贴任意高熵口令，后者经 SHA-256 与 urlsafe-base64 变成 32 字节 key：</p>
<pre><code class="language-python">def _derive_key(secret: str) -&gt; bytes:
    """Accept a real Fernet key, otherwise derive one from the passphrase."""
    candidate = secret.encode("utf-8")
    if _is_fernet_key(candidate):
        return candidate
    digest = hashlib.sha256(candidate).digest()
    return base64.urlsafe_b64encode(digest)

def _is_fernet_key(candidate: bytes) -&gt; bool:
    try:
        decoded = base64.urlsafe_b64decode(candidate)
    except (ValueError, TypeError):
        return False
    if len(decoded) != _FERNET_KEY_BYTES:
        return False
    try:
        Fernet(candidate)
    except (ValueError, TypeError):
        return False
    return True
</code></pre>
<p>派生是确定性的：同一个环境值总能解开它写的密文。解密失败抛 <code>CredentialDecryptionError</code>，提示检查 <code>SYNAPSE_CREDENTIAL_KEY</code> 是否与保存时一致；这说明主密钥换过或数据被篡改，界面必须明确告知，而不是悄悄重置。</p>
<h3>6. 按次解析凭证的模型客户端：<code>infrastructure/llm/client.py</code></h3>
<p><code>CredentialAwareLLMClient</code> 是全进程共享的一个对象，但每次调用都新建并关闭 <code>httpx.Client</code>：</p>
<pre><code class="language-python">def complete(self, request: LLMRequest, *, timeout_s: float) -&gt; LLMResponse:
    credential = self._credential()
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {credential.api_key}",
    }
    with httpx.Client(
        base_url=credential.base_url.rstrip("/"),
        timeout=timeout_s,
        headers=headers,
    ) as client:
        return _complete_with(client, model=credential.model,
                              request=request, timeout_s=timeout_s)
def _credential(self) -&gt; SecretCredential:
    if self._settings.byok and self._credentials is not None:
        user_id = current_owner_id()
        if user_id:
            try:
                saved = self._credentials.resolve(user_id)
            except CredentialError:
                saved = None
            if saved is not None:
                return saved
    if self._settings.api_key:
        return SecretCredential(provider=self._settings.provider,
                                base_url=self._settings.base_url,
                                model=self._settings.model,
                                api_key=self._settings.api_key)
    raise LLMCallFailed("no model credential available: no saved user key and no server-side key")
</code></pre>
<p><code>current_owner_id()</code> 读的正是鉴权中间件绑定的 <code>ContextVar</code>。短命连接避免了用户 key 留在共享连接池里的串号风险；无凭证时抛 <code>LLMCallFailed</code>，上层 <code>FallbackProbeComposer</code> 与 coach、graph 各自已有的规则回退会接管，不会 500。真实代码里 <code>complete</code> 还支持注入 <code>transport_factory</code> 供测试使用，这里省略。</p>
<h3>7. 子进程的最小环境：<code>infrastructure/execution/python_runner.py</code></h3>
<p>执行前把环境变量压到最小集合，<code>PATH</code> 清空，用户目录与临时目录全部指向本次的临时根：</p>
<pre><code class="language-python">def _env(root: Path) -&gt; dict[str, str]:
    env = {
        "PYTHONIOENCODING": "utf-8",
        "PYTHONUTF8": "1",
        "PYTHONHASHSEED": "0",
        "PYTHONDONTWRITEBYTECODE": "1",
        "HOME": str(root),
        "USERPROFILE": str(root),
        "TMP": str(root),
        "TEMP": str(root),
        "PATH": "",
    }
    for key in ("SYSTEMROOT", "WINDIR"):
        if key in os.environ:
            env[key] = os.environ[key]
    return env
</code></pre>
<p>配合 <code>_spawn</code> 里的 <code>subprocess.Popen([python, "-I", "-B", "runner.py"], cwd=str(root), env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=False, start_new_session=True)</code>，子进程既看不到调用方环境里的密钥，也无法从当前目录继承模块；<code>-I</code> 隔离模式忽略 <code>PYTHONPATH</code> 与用户 site，<code>-B</code> 不写字节码。Windows 分支改用 <code>_WindowsJob(memory_mb)</code> 把进程挂进 Job Object 以限制内存，并在任何异常时回收句柄。</p>
<h3>8. 登录票据的浏览器侧闸门：<code>apps/web/src/lib/api/http.ts</code></h3>
<p><code>request</code> 只在票据待兑换的窗口内、且路径可能花掉票据时，把任务排进串行队列：</p>
<pre><code class="language-ts">export function request&lt;T&gt;(path: string, init?: RequestInit): Promise&lt;T&gt; {
  const task = () =&gt; performRequest&lt;T&gt;(path, init);
  return bootstrapPending &amp;&amp; canSpendLoginTicket(path)
    ? serializeBootstrap(task)
    : task();
}

function serializeBootstrap&lt;T&gt;(task: () =&gt; Promise&lt;T&gt;): Promise&lt;T&gt; {
  // The rejection handler is the same task on purpose: a failed request must not
  // skip every later call; the error value still reaches the caller.
  const current = bootstrapQueue.then(task, task);
  bootstrapQueue = current.then(
    () =&gt; undefined,
    () =&gt; undefined,
  );
  return current;
}
</code></pre>
<p><code>canSpendLoginTicket</code> 只认 <code>/api/v1/auth/me</code>、<code>/api/v1/sessions</code>、<code>/api/v1/settings</code> 三个前缀，其余公开请求从不排队，票据花掉后所有请求恢复并发。<code>performRequest</code> 在发出可花票据的请求时记下当时的 <code>bootstrapEpoch</code>，拿到响应后只清同代的闸：错误响应也算「票据已被出示」，传输失败则不清，保证下一次重试仍能兑换同一张有效票据。</p>`;export{e as default};
