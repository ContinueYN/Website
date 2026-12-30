const e=`<p>ChatRegistry-AI 是我把「用户注册管理」和「AI 助手」放进同一个仓库的一次全栈练习：前端是 Vue 3 单页应用，后端拆成两个进程——Express 负责用户与管理接口，Python FastAPI 负责调用智谱 GLM-4；Express 再以 BFF 的身份把 AI 请求转发过去，并在失败时逐级降级。需要先交代一个事实：这个仓库的对话链路目前是同步的「一次请求、一次完整 JSON 回复」，<code>AIAssistant.vue</code> 里没有 <code>EventSource</code>、<code>ReadableStream</code>，<code>ai.py</code> 里也没有 <code>StreamingResponse</code>；所以本文会把 SSE 作为下一步演进方案，和当前实现逐项对照着讲。</p>

<h2>实现效果</h2>
<h3>一个 SPA 里的六个页面</h3>
<p>前端基于 Vite + Vue 3（<code>vue@3.5</code>、<code>vue-router@4.5</code>、<code>axios@1.12</code>、<code>marked@16</code>），所有页面挂载在同一个 <code>history</code> 模式的 router 下，按布局分成两组：</p>
<ul>
<li><strong>DefaultLayout（带顶部导航与页脚）</strong>：<code>/</code> 首页三张翻转卡片——「用户注册」→ <code>/label</code>、「急速加印」→ <code>/tool</code>、「纯爱音乐」→ <code>/music</code>；<code>/more</code> 的卡片是「抽奖系统」<code>/lottery</code>、「后台管理」<code>/login</code>、「AI 助手」<code>/ai</code>。</li>
<li><strong>EmptyLayout（无导航壳）</strong>：<code>/label</code> 注册表单、<code>/label/admin</code> 用户管理后台、<code>/tool</code> 图片水印、<code>/music</code> 音乐播放、<code>/lottery</code> 3D 抽奖、<code>/login</code> 管理员登录、<code>/ai</code> AI 助手。水印页用 Canvas 2D 做单张/平铺两种模式并导出 PNG；抽奖页用 three.js 渲染球体，按号码平均值划分特等/一/二/三/参与奖；音乐页用原生 <code>Audio</code> 播三首本地 mp3。这三个工具页不访问后端。</li>
</ul>

<h3>注册 → 登录 → 管理闭环</h3>
<p><code>/label</code> 是一张长表单：用户名、邮箱、密码、确认密码、手机号（可选）、性别、兴趣爱好（勾选「其他」时弹出 <code>OtherHobbyModal.vue</code> 输入自定义内容）、个人简介、同意协议。<code>Label.vue</code> 在提交前调用 <code>validateForm()</code> 做前端校验，错误逐字段挂在 <code>errors</code> 对象上；提交后 <code>axios.post</code> 到 <code>/api/users/register</code>，成功则把页面状态 <code>currentPage</code> 从 <code>'form'</code> 切到 <code>'success'</code>；失败时按后端返回的 <code>message</code> 前缀（用户名 / 邮箱 / 密码 / 协议）把错误回填到对应字段。</p>
<p>管理员入口在 <code>/login</code>：左侧品牌卡片，右侧表单 <code>axios.post</code> 到 <code>/api/admin/login</code>，成功后写入 <code>localStorage</code> 的 <code>adminAuthenticated</code> 与 <code>adminUser</code>，再 <code>router.push('/label/admin')</code>。<code>/label/admin</code> 是一张用户表格：<code>filteredUsers</code> 按用户名 / 邮箱 / 手机号实时搜索，支持「查看」详情弹窗、「删除」二次确认、「刷新数据」「检查服务状态」（打 <code>/api/health</code>）与「退出登录」；未登录直接访问会被路由守卫弹回 <code>/login</code>。</p>

<h3>AI 助手：四种模式 + 本地快捷命令</h3>
<p><code>/ai</code> 顶部是模式下拉框，对应四个模式：<code>chat</code>（聊天模式）、<code>enhanced</code>（智能模式）、<code>analyze</code>（专业分析）、<code>creative</code>（创意模式），切换时换一个端点（见 <code>modeEndpoints</code> 映射）并更换模式指示条颜色。欢迎消息里有一排快捷问题 chip（「如何学习Vue3？」「你推荐我考哪所大学？」「你是谁」「返回」「回到首页」等），点击即填入输入框发送。</p>
<p>发送后助手气泡先显示三个点的「正在输入」动画；返回后用 <code>marked</code> 把 Markdown 渲染成 HTML 写入气泡，标题、列表、表格、代码块、引用都有对应样式。有两个绕过模型的行为：本地命令拦截，「返回 / 回到首页 / home」等关键词直接在 <code>checkSpecialCommands()</code> 里生成确认语，1 秒后跳路由；后端自定义回复规则，「你是谁」这类命中规则的句子在 Express 层就被截下，返回预设文本。</p>

<h2>技术 / 设计 / 架构要点</h2>
<p>仓库实际包含三套后端代码和一个前端工程，关系如下表：</p>
<table>
<thead><tr><th>目录</th><th>技术栈</th><th>职责与端口</th></tr></thead>
<tbody>
<tr><td><code>frontend/</code></td><td>Vue 3.5 + vue-router 4.5 + axios + marked + three（仅抽奖页）</td><td>SPA，开发端口 Vite 默认 5173；所有请求写死 <code>http://localhost:5000</code></td></tr>
<tr><td><code>backend-js/</code></td><td>Express 4.18 + cors + uuid，纯 CommonJS</td><td>早期用户管理 API：<code>/api/users</code> 的注册与 CRUD、<code>/api/health</code>，端口 <code>PORT || 5000</code>，数据落 <code>backend-js/data/users.json</code></td></tr>
<tr><td><code>backend/</code></td><td>TypeScript + Express 4.21 + ts-node/tsc + jest/supertest（脚本已配）+ axios + dotenv</td><td><code>server.js</code> 的逐行 TS 化升级版，端口 5000；在同样 5 个用户接口之上追加了管理员接口、<code>replies.txt</code> 规则引擎、<code>/api/ai/*</code> 代理与智谱直连兜底</td></tr>
<tr><td><code>backend/ai/</code></td><td>FastAPI 0.104 + Pydantic 2.5 + requests + uvicorn + python-dotenv</td><td>AI 服务，端口 <code>PYTHON_AI_PORT || 8000</code>；4 个聊天端点 + <code>/health</code> + <code>/info</code>，用 <code>requests.post</code> 直接调智谱开放平台的 OpenAI 兼容接口</td></tr>
</tbody>
</table>
<ul>
<li><strong>数据存储</strong>：没有数据库。用户存 <code>users.json</code>，管理员存 <code>admins.json</code>，自定义回复规则存 <code>replies.txt</code>（文本行，带 <code>watchFile</code> 热重载）。TS 版的数据目录是 <code>src/data</code>，JS 版是 <code>backend-js/data</code>，两份互不相通。</li>
<li><strong>不使用 Pinia / Vuex</strong>：状态全部在组件内的 <code>ref</code> / <code>reactive</code> 中，跨页面唯一的共享状态是 <code>localStorage</code> 的两个键。</li>
<li><strong>响应约定</strong>：用户与管理接口统一返回 <code>{ success, message, data }</code>；返回前用对象解构剔除 <code>password</code>；成功注册 201，校验失败 400，未知 ID 404，异常 500。</li>
<li><strong>手机号校验</strong>：前后端都用 <code>/^1[3-9]\\d{9}$/</code>；后端 <code>isValidPhone</code> 对空值直接返回 <code>true</code>，手机号可选。邮箱正则是 <code>/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/</code>。</li>
<li><strong>CORS</strong>：Express 用 <code>app.use(cors())</code> 全开；FastAPI 的 <code>CORSMiddleware</code> 同样 <code>allow_origins=["*"]</code>、<code>allow_credentials=True</code>，方法与头全放行。</li>
<li><strong>日志</strong>：<code>ai.py</code> 启动时清空 <code>logging.root.handlers</code>，给模块 <code>logger</code> 设 <code>propagate = False</code>，只挂一个 <code>RotatingFileHandler</code>（<code>logs/ai_service.log</code>，10MB × 5 份）——纯文件日志，不打控制台。</li>
<li><strong>三次超时</strong>：Express → Python 的 axios <code>timeout: 30000</code>；Python → 智谱的 requests <code>timeout=30</code>；Express 直连兜底也是 30000ms。</li>
</ul>

<h3>必须说清楚的债务清单</h3>
<p>这个仓库目前是「学习型原型」，下面这些缺口是代码现状，而不是已实现特性：</p>
<table>
<thead><tr><th>项</th><th>现状（源码事实）</th><th>正确做法</th></tr></thead>
<tbody>
<tr><td>密码存储</td><td><code>server.ts</code> 直接把明文 <code>password</code> 写入 <code>users.json</code>，注释写着「实际项目中应该加密密码」；<code>bcryptjs</code> 虽在 <code>backend/package.json</code> 的 dependencies 里，但两份 <code>server</code> 代码中没有任何一处引用</td><td>注册时 <code>bcrypt.hash</code>，校验用 <code>bcrypt.compare</code></td></tr>
<tr><td>管理员认证</td><td><code>adminAuth.ts</code> 把默认管理员写入 <code>admins.json</code> 并以明文比对；<code>/api/admin/login</code> 只返回 <code>{ username, role: 'admin', loginTime }</code>，不签发任何令牌</td><td>服务端签发 JWT + 管理路由挂验签中间件</td></tr>
<tr><td>鉴权范围</td><td><code>/api/users</code>、<code>/api/users/:id</code>、<code>/api/admin/users</code> 均无任何服务端校验，前端守卫只检查 <code>localStorage.adminAuthenticated === 'true'</code></td><td>所有管理接口必须校验令牌，前端守卫只负责体验</td></tr>
<tr><td>XSS</td><td>AI 回复经 <code>marked</code> 转 HTML 后直接 <code>v-html</code></td><td>接 DOMPurify 或在渲染前做白名单过滤</td></tr>
<tr><td>并发写</td><td><code>readUsers</code> / <code>writeUsers</code> 全量读写 JSON 文件，无锁、无原子写</td><td>写队列 + 临时文件 rename，或换数据库</td></tr>
</tbody>
</table>

<h2>原理拆解</h2>
<h3>1. 双后端分工与 BFF 代理</h3>
<p>把用户服务和 AI 服务拆成两个进程有三个动机：AI 服务依赖 Python 生态与 <code>ZHIPU_API_KEY</code> 环境变量，日志、超时诉求与 CRUD 不同；Express 层可以把「规则命中」「模式路由」「降级」这些编排逻辑集中在一处，Python 只管「收一段文本、回一段回复」；前端只认一个源 <code>http://localhost:5000</code>，<code>AIAssistant.vue</code> 里没有任何指向 8000 端口的请求，AI 服务地址变化只改 <code>callAIServiceWithMode</code> 里的 <code>pythonServiceUrl</code>。</p>
<p>一个细节：<code>/api/ai/chat</code> 调用 <code>callAIServiceWithMode</code> 时写死了第三个参数 <code>'chat'</code>，请求体里的 <code>mode</code> 只被原样回显；四个模式不是靠参数分发，而是四条独立路由各自把模式写死，前端靠 <code>modeEndpoints</code> 选路由，代价是新增模式要同时改两边。</p>

<h3>2. 降级链：从自定义规则到本地兜底</h3>
<p>这是整个项目里我最想讲清楚的一段，因为它决定了模型挂掉时用户还能看到什么。一次 AI 请求在 Express 侧按优先级经过以下层级：</p>
<ol>
<li><strong>自定义回复规则</strong>：<code>matchCustomReply(message)</code> 扫 <code>replies.txt</code> 解析出的规则列表，命中直接返回，不碰网络。</li>
<li><strong>所选模式的 Python 端点</strong>：<code>axios.post</code> 到 <code>http://127.0.0.1:8000</code> + 对应路径，30 秒超时；只有 <code>pythonResp.data.reply</code> 为真值才返回。</li>
<li><strong>降级为 <code>chat</code></strong>：仅当 <code>mode !== 'chat'</code> 且上一步抛错时，递归调用自身、模式换成 <code>'chat'</code>。</li>
<li><strong>直连智谱</strong>：<code>callZhipuAI</code> 读 <code>process.env.ZHIPU_API_KEY</code>，用 <code>Bearer</code> 头 POST 到 <code>https://open.bigmodel.cn/api/paas/v4/chat/completions</code>，模型 <code>glm-4.5v</code>，<code>temperature: 0.7</code>、<code>max_tokens: 1000</code>。</li>
<li><strong>本地兜底</strong>：<code>generateFallbackResponse</code> 对「你好 / 你是谁 / 再见」给固定文案，其余问题返回「AI 服务正在维护中」的模板句。</li>
</ol>
<p>两个容易忽略的行为：<code>callZhipuAI</code> 内部已 <code>catch</code> 并返回兜底文案，所以外层 <code>catch</code> 里的「所有 AI 服务均失败」几乎不会触发；直连兜底把系统提示词当作 <code>role: "user"</code> 消息放在数组首位，后接 <code>conversationHistory.slice(-6)</code> 与当前消息。</p>
<p>Python 侧还有一层薄降级：<code>/chat/enhanced</code> 的 <code>try</code> 块任何异常（包括 CoT 失败）都在 <code>except</code> 里退回 <code>call_zhipu_ai(request.message, ...)</code>，再失败才抛 500；<code>call_zhipu_ai_with_cot</code> 自身也有退回普通调用的 <code>try/except</code>。叠加结果是：增强模式最坏等于普通模式，只有智谱不可用才 500，交给 Express 继续往下降。</p>

<h3>3. 自定义回复规则引擎</h3>
<p><code>replies.txt</code> 每行一条规则，忽略空行与 <code>#</code> 开头的注释，key 与 value 之间支持 <code>=&gt;</code> 或 <code>:</code> 两种分隔符（按首次出现的位置切分）。key 的写法决定规则类型：</p>
<ul>
<li><code>/pattern/flags</code>：正则，<code>new RegExp(pattern, flags)</code> 构造失败则跳过该行；匹配时用<strong>原始</strong>消息 <code>rule.regex.test(message)</code>。</li>
<li><code>a|b|c</code>：别名组，<code>some</code> 语义——归一化后的消息包含任意一个别名即命中。</li>
<li>含空格或逗号：分词组，<code>every</code> 语义——所有 token 都被包含才命中；所以「你好 世界」这种带空格的 key 不会按整句包含匹配。</li>
<li>其他：整句包含。</li>
</ul>
<p>归一化函数 <code>normalize</code> 先用 <code>/[\\p{P}\\p{S}]/gu</code> 剥掉全部 Unicode 标点与符号，再把连续空白压成单个空格、转小写、去首尾空格，「你是谁？」「你是谁!」都能命中同一条规则。规则按文件顺序线性匹配、首个命中即返回；热重载靠 <code>fsSync.watchFile(REPLIES_FILE, { interval: 1000 }, ...)</code> 轮询 <code>mtimeMs</code>，改文件后 1 秒内生效，不用重启。</p>

<h3>4. 多轮上下文：客户端持有历史</h3>
<p>整个系统是无会话的：Python 不存任何对话，Express 也不存，上下文完全由前端 <code>messages</code> 数组携带。发送时取 <code>messages.value.slice(0, -1)</code> 排除刚压入的「正在输入」占位气泡，Express 再用 <code>msg.type === 'user' ? 'user' : 'assistant'</code> 映射成智谱需要的角色字段。</p>
<p>截断分三处：Express 透传前端传来的全部历史；Python 的 <code>call_zhipu_ai</code> 取 <code>conversation_history[-6:]</code>；Express 直连兜底同样 <code>slice(-6)</code>。三个实际后果：截断按「条数」而非 token，一条超长回复可能挤掉两三轮对话；增强模式拼出的长提示词被当成最后一条 <code>user</code> 消息，模型实际看到的是「<code>ENHANCED_SYSTEM_PROMPT</code> + 最近 6 条 + 当前增强问题」；请求失败时前端把错误文案也写进 <code>messages</code> 并标记为 <code>type: 'ai'</code>，下一轮它会被当成 assistant 历史发给模型。点「清空对话」就是 <code>messages.value = []</code>。</p>

<h3>5. 提示词分层：模式 × 领域 × 上下文 × CoT</h3>
<p>四条提示词链路差异都在「用户消息怎么组装」，系统人设始终是同一条 <code>ENHANCED_SYSTEM_PROMPT</code>（要求分点、Markdown、代码示例，并且每句话末尾带「喵~」）：</p>
<ul>
<li><code>/chat</code>：原样发送 <code>request.message</code>。</li>
<li><code>/chat/enhanced</code>：依次经过 <code>detect_domain_and_enhance</code> → <code>enhance_with_context</code> → <code>call_zhipu_ai_with_cot</code>。</li>
<li><code>/analyze</code>：把问题包成「请对以下内容进行专业深入的分析，提供结构化、多角度的见解：……」，再走普通调用。</li>
<li><code>/creative</code>：包成「请以创意方式回答以下问题，充分发挥想象力和创造力：……」，再走普通调用。</li>
</ul>
<p>领域增强维护 5 张关键词表（programming / technology / academic / creative / analysis），用 <code>any(keyword in message ...)</code> 检测命中领域写入日志，但拼到消息末尾的只有一句，且按 <code>if / elif</code> 顺序取第一个命中项（编程 → 技术 → 学术 → 创意 → 分析），在原文末尾追加「（专业要求：……）」。上下文增强只扫最近 4 条历史里超过 10 字符的消息，各取前 50 字符，取最近 2 条用「 | 」拼成主题摘要，把问题改写为「基于之前的对话上下文（涉及：……），请继续深入回答：……」。思维链把问题包成四步指令（理解核心要点 → 分析知识领域 → 构建推理过程 → 给出完整答案）；它是「让模型按步骤输出」，代码并不解析 <code>reasoning_content</code>，<code>choices[0].message.content</code> 拿到什么就返回什么。</p>

<h3>6. 从同步 JSON 到 SSE：为什么要流式、该怎么做</h3>
<p>当前 <code>sendMessage</code> 的等待体验是：三个点动画一直转，直到整段生成完才一次性渲染，首字延迟等于整段生成时长，长回答还有撞上 30 秒超时的风险。把链路改成流式是我下一步的打算，先讲清选型：</p>
<table>
<thead><tr><th>维度</th><th>SSE</th><th>WebSocket</th></tr></thead>
<tbody>
<tr><td>方向</td><td>服务端到客户端单向；客户端用一次普通请求发起</td><td>全双工，双方随时发帧</td></tr>
<tr><td>协议</td><td>纯 HTTP，响应 <code>Content-Type: text/event-stream</code> 长连接</td><td><code>ws://</code> 升级握手，独立协议</td></tr>
<tr><td>重连</td><td><code>EventSource</code> 自带自动重连与 <code>Last-Event-ID</code></td><td>需要自己实现心跳与重连</td></tr>
<tr><td>基础设施</td><td>走普通 HTTP 链路，Nginx 只需关缓冲；适合无状态横向扩展</td><td>需要网关支持 Upgrade，长连接占用实例</td></tr>
<tr><td>适用场景</td><td>token 流、进度推送、通知</td><td>中途打断生成、语音、协同编辑这类双向交互</td></tr>
</tbody>
</table>
<p>「逐 token 单向输出」正是 SSE 的典型场景，WebSocket 的双向能力用不上，只会增加握手、心跳与代理成本，所以选 SSE。落地有三个浏览器约束：第一，<code>EventSource</code> 只能发 GET、不能带自定义头，而本项目是 <code>POST</code> + JSON 请求体，所以要么把 token 放 query 走 GET，要么绕开 <code>EventSource</code>，用 <code>fetch</code> 拿 <code>res.body</code>，再用 <code>getReader()</code> 与 <code>TextDecoder</code> 自己按帧解析；第二，SSE 以空行（<code>\\n\\n</code>）结束一个事件，网络 chunk 边界与事件边界无关，必须维护跨 chunk 字符串缓冲，取出完整帧后再 <code>JSON.parse</code>，解析失败就跳过，遇到结束标记（如 <code>[DONE]</code>）停止；第三，用 <code>AbortController</code> 绑定停止按钮。</p>
<p>增量 Markdown 是另一半难点：<code>marked</code> 每次对整段文本重新解析，若每个 chunk 都渲染，代码围栏还差一半时会把未闭合围栏渲染成普通段落而闪烁。常见做法是用 <code>requestAnimationFrame</code> 或约 60ms 节流合并多次 chunk 再重渲染，渲染前检查未闭合围栏、只渲染围栏之前的部分，每帧把滚动容器贴到底部。<strong>以上是设计，尚未写进仓库</strong>：目前 <code>ai.py</code> 只有 <code>response_model=ChatResponse</code> 的同步端点，前端只有一次 <code>axios.post</code> 与 <code>isTyping</code> 三点占位；SSE 化需要 Python 加 <code>StreamingResponse</code> 与智谱 <code>stream: true</code>、Express 加管道转发，再改前端。</p>

<h3>7. 认证：现状与补齐 JWT 的路径</h3>
<p>路由守卫只读 <code>localStorage.getItem('adminAuthenticated') === 'true'</code>：这是纯客户端标记，任何人手动写一个键就能进 <code>/label/admin</code>，页面里的 <code>onBeforeMount</code> 又做了一遍同样的检查（双保险，但都不安全）。服务端没有校验任何管理接口，<code>/api/admin/logout</code> 只是返回 <code>{ success: true }</code>，不让任何东西失效。补齐的路径很直接：登录时校验哈希后的密码，签发带 <code>role</code> 与过期时间的 JWT；Express 写一个读 <code>Authorization: Bearer</code> 的中间件，把 <code>/api/users</code>、<code>/api/admin/*</code> 都挂到它后面；前端在 <code>axios</code> 实例上统一注入令牌、遇到 401 清键并跳 <code>/login</code>。前端守卫只负责「别让页面闪一下」，权限判断必须在服务端。</p>

<h3>8. JSON 文件存储的并发与一致性</h3>
<p><code>readUsers</code> 每次整文件读取 + <code>JSON.parse</code>，<code>writeUsers</code> 整文件 <code>fs.writeFile</code>，没有任何互斥。Node 单线程不等于安全：两个并发注册请求各自 <code>await readUsers()</code> 拿到同一份旧数组，后写者会把先写者的新用户覆盖掉。更隐蔽的是 <code>readUsers</code> 的 <code>catch</code> 返回空数组 <code>[]</code>：文件损坏或读取异常时，注册流程以为库是空的，唯一性检查全部通过，随后 <code>writeUsers</code> 用「空库 + 1 个新用户」覆盖原文件。改进方向是串行写队列或直接上数据库；若坚持文件存储，就写临时文件再 <code>rename</code> 原子替换，并让读取错误显式抛出。</p>

<h2>代码讲解</h2>
<h3>注册接口：前后端同构的校验（backend/src/server.ts）</h3>
<p><code>backend-js/server.js</code> 与 <code>backend/src/server.ts</code> 的路由名、数据文件、响应结构完全一致，后者只加了类型注解、<code>export</code> 与测试环境判断（<code>NODE_ENV !== 'test'</code> 才 <code>listen</code>）。下面把校验分支压缩成单行，逻辑未变：校验顺序是用户名 → 邮箱 → 密码 → 手机 → 协议，全部通过后才读文件做唯一性检查；新用户用 <code>uuidv4()</code> 生成 ID，写盘失败返回 500，成功时剔除 <code>password</code> 再返回。</p>
<pre><code class="language-ts">app.post('/api/users/register', async (req: Request&lt;{}, {}, CreateUserRequest&gt;, res: Response) =&gt; {
  try {
    const { username, email, password, phone, gender, hobbies, otherHobby, bio, agreeTerms } = req.body;

    if (!username || username.length &lt; 3) return res.status(400).json({ success: false, message: '用户名至少3个字符' });
    if (!email || !isValidEmail(email)) return res.status(400).json({ success: false, message: '请输入有效的邮箱地址' });
    if (!password || password.length &lt; 6) return res.status(400).json({ success: false, message: '密码至少6个字符' });
    if (phone &amp;&amp; !isValidPhone(phone)) return res.status(400).json({ success: false, message: '请输入有效的手机号码' });
    if (!agreeTerms) return res.status(400).json({ success: false, message: '必须同意用户协议和隐私政策' });

    const users: User[] = await readUsers();
    if (users.find(user =&gt; user.email === email)) return res.status(400).json({ success: false, message: '邮箱已被注册' });
    if (users.find(user =&gt; user.username === username)) return res.status(400).json({ success: false, message: '用户名已被使用' });

    const newUser: User = {
      id: uuidv4(), username, email, password, // 注意：实际项目中应该加密密码
      phone: phone || '', gender: gender || '', hobbies: hobbies || [],
      otherHobby: otherHobby || '', bio: bio || '', agreeTerms: !!agreeTerms,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    users.push(newUser);
    if (!(await writeUsers(users))) return res.status(500).json({ success: false, message: '保存用户数据失败' });

    const { password: _, ...userResponse } = newUser; // 返回前剔除密码
    res.status(201).json({ success: true, message: '用户注册成功', data: userResponse });
  } catch (error) {
    console.error('注册错误:', error);
    res.status(500).json({ success: false, message: '服务器错误，请稍后重试' });
  }
});</code></pre>
<p>前端 <code>Label.vue</code> 里有一份几乎相同的规则集（<code>validateForm</code>），额外校验「确认密码一致」，并在 <code>handleSubmit</code> 的 <code>catch</code> 中读取 <code>error.response.data.message</code>，按「用户名 / 邮箱 / 密码 / 协议」把后端错误映射回字段。代价是规则改动要同步两处，收益是用户不等请求就能看到错误，且绕过前端也绕不过后端。</p>

<h3>管理员校验：明文比较的现状（backend/src/utils/adminAuth.ts）</h3>
<p><code>ensureAdminsFile()</code> 在 <code>admins.json</code> 不存在时写入一个默认管理员（<code>role: 'superadmin'</code>，密码为硬编码默认口令，下面用占位符代替），<code>verifyAdmin</code> 按用户名找到记录后直接做字符串相等比较。这也是我说 bcryptjs 只是「声明了依赖」而没有实际接入的原因：</p>
<pre><code class="language-ts">const defaultAdmin: Admin = {
  id: uuidv4(),
  username: 'admin',
  password: 'YOUR_ADMIN_PASSWORD', // 原文为硬编码默认口令，这里用占位符
  role: 'superadmin',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

const verifyAdmin = async (username: string, password: string): Promise&lt;boolean&gt; =&gt; {
  try {
    const admins = await readAdmins();
    const admin = admins.find(a =&gt; a.username === username);
    if (!admin) return false;
    // 直接比较明文密码（bcryptjs 已在依赖中声明，但尚未接入）
    return admin.password === password;
  } catch (error) {
    console.error('验证管理员失败:', error);
    return false;
  }
};</code></pre>
<p>对应地，<code>server.ts</code> 的 <code>/api/admin/login</code> 只做「非空校验 → <code>verifyAdmin</code> → 返回 <code>{ success, data: { username, role: 'admin', loginTime } }</code>」，不签发令牌；<code>/api/admin/logout</code> 是纯回显端点。接入 bcrypt 的改动很小：写入前 <code>await bcrypt.hash(password, 10)</code>，<code>verifyAdmin</code> 改为 <code>await bcrypt.compare(password, admin.password)</code>，再配合 JWT 中间件即可。</p>

<h3>自定义回复的匹配循环（backend/src/server.ts）</h3>
<p>下面摘出 <code>matchCustomReply</code> 的归一化、单条规则匹配与遍历；原函数末尾还有一段内置短语表（按 <code>message.includes(key)</code> 匹配「你是谁」）。<code>regex</code> 规则拿的是未归一化的原始消息，其余三类都在归一化文本上做包含判断：</p>
<pre><code class="language-ts">function matchCustomReply(message: string): string | null {
  const normalize = (s: string) =&gt;
    s.replace(/[\\p{P}\\p{S}]/gu, '').replace(/\\s+/g, ' ').toLowerCase().trim();
  const normalizedMessage = normalize(message);

  const matchRule = (rule: CustomReplyRule, msgNorm: string): boolean =&gt; {
    try {
      if (rule.type === 'regex' &amp;&amp; rule.regex) return rule.regex.test(message);
      if (rule.type === 'aliases' &amp;&amp; rule.alternatives) {
        return rule.alternatives.some(alt =&gt; msgNorm.includes(normalize(alt)));
      }
      if (rule.type === 'tokens' &amp;&amp; rule.tokens) {
        return rule.tokens.every(t =&gt; msgNorm.includes(normalize(t)));
      }
      return msgNorm.includes(normalize(rule.raw)); // include
    } catch (err) {
      return false;
    }
  };

  for (const rule of customReplyRules) {
    if (matchRule(rule, normalizedMessage)) return rule.reply;
  }
  return null; // 完整版随后匹配内置短语「你是谁」
}</code></pre>
<p>规则在模块加载时由 <code>loadCustomReplies()</code> 解析，命中 <code>watchFile</code> 变更回调后整体替换 <code>customReplyRules</code> 数组，因此正在进行的请求复用旧数组、新请求立刻用新规则，不需要加锁。</p>

<h3>AI 代理与降级链（backend/src/server.ts）</h3>
<p><code>callAIServiceWithMode</code> 是四个 <code>/api/ai/*</code> 路由共用的核心：按模式选出端点名，把前端历史映射成 <code>{ role, content }</code>，30 秒超时 POST 给 FastAPI；失败时非 <code>chat</code> 模式递归降级，<code>chat</code> 模式直连智谱（<code>callZhipuAI</code> 内部自带 <code>catch</code> 与本地兜底），这里把原代码两层嵌套的 <code>try/catch</code> 日志合并掉了：</p>
<pre><code class="language-ts">async function callAIServiceWithMode(message: string, conversationHistory: any[], mode: 'chat' | 'enhanced' | 'analyze' | 'creative'): Promise&lt;string&gt; {
  const pythonServiceUrl = 'http://127.0.0.1:8000';
  let endpoint = '/chat';
  switch (mode) {
    case 'enhanced': endpoint = '/chat/enhanced'; break;
    case 'analyze': endpoint = '/analyze'; break;
    case 'creative': endpoint = '/creative'; break;
  }
  try {
    const pythonResp = await axios.post(\`\${pythonServiceUrl}\${endpoint}\`, {
      message,
      conversationHistory: conversationHistory.map(msg =&gt; ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      }))
    }, { timeout: 30000 });

    if (pythonResp?.data?.reply) return pythonResp.data.reply;
  } catch (err: any) {
    console.error(\`Python AI \${mode} 模式调用失败:\`, err?.message || err);
    if (mode !== 'chat') return await callAIServiceWithMode(message, conversationHistory, 'chat');
    return await callZhipuAI(message, conversationHistory); // 直连智谱兜底
  }
  return generateFallbackResponse(message);
}</code></pre>
<p>注意 <code>if (pythonResp?.data?.reply) return ...</code>：若 Python 返回 200 但响应体里没有 <code>reply</code>，不会抛错，而是跳出 <code>try</code> 落到 <code>generateFallbackResponse</code>，不触发下一条降级链。</p>

<h3>FastAPI 的增强端点（backend/ai/ai.py）</h3>
<p>增强端点是 Python 侧唯一做「多重增强」的地方，三步顺序固定：领域增强 → 上下文增强 → 思维链调用；任何一步抛异常都先尝试普通调用，再失败才用 <code>HTTPException(500)</code> 让 Express 接手降级。请求与响应由 Pydantic 模型约束：<code>ChatRequest</code> 是 <code>message: str</code> + <code>conversationHistory: List[ChatMessage] = []</code>，<code>ChatMessage</code> 是 <code>role</code> + <code>content</code>，<code>ChatResponse</code> 是 <code>reply</code> + <code>timestamp</code>：</p>
<pre><code class="language-python">@app.post("/chat/enhanced", response_model=ChatResponse)
async def enhanced_chat_endpoint(request: ChatRequest):
    logger.info(f"收到增强聊天请求: {request.message[:50]}...")
    try:
        if not request.message or not request.message.strip():
            raise HTTPException(status_code=400, detail="消息内容不能为空")

        enhanced_message = request.message
        enhanced_message = detect_domain_and_enhance(enhanced_message)                          # 领域增强
        enhanced_message = enhance_with_context(enhanced_message, request.conversationHistory)  # 上下文增强
        reply = call_zhipu_ai_with_cot(enhanced_message, request.conversationHistory)           # 思维链
        return ChatResponse(reply=reply, timestamp=datetime.now().isoformat())
    except Exception as e:
        logger.error(f"增强聊天处理失败: {str(e)}", exc_info=True)
        try:
            reply = call_zhipu_ai(request.message, request.conversationHistory)  # 降级为普通调用
            return ChatResponse(reply=reply, timestamp=datetime.now().isoformat())
        except Exception as fallback_error:
            logger.error(f"降级调用也失败: {str(fallback_error)}")
            raise HTTPException(status_code=500, detail="AI服务暂时不可用")</code></pre>
<p>领域增强的检测表是「领域名 → 关键词列表」的字典 <code>domain_keywords</code>，遍历所有领域用 <code>any(keyword in message for keyword in keywords)</code> 收集命中项写入日志，再用 <code>if/elif</code> 取第一条生成要求句追加到原消息末尾；上下文增强在没有历史时原样返回 <code>message</code>。思维链把问题包成四步提示词后调用 <code>call_zhipu_ai</code>，而后者的消息数组固定是「<code>ENHANCED_SYSTEM_PROMPT</code> → 最近 6 条历史 → 当前消息」，用 <code>requests.post</code> 以 <code>timeout=30</code> 发往智谱，非 200 时抛异常。</p>

<h3>前端发消息：占位气泡与上下文切片（frontend/src/views/AIAssistant.vue）</h3>
<p><code>sendMessage</code> 的结构是「本地命令拦截 → 压入用户气泡 → 压入 <code>isTyping: true</code> 的 AI 占位气泡并记住下标 → 发请求 → 用完整消息替换该下标」。请求都走 <code>http://localhost:5000</code>，路径来自 <code>modeEndpoints</code>；<code>conversationHistory</code> 是 <code>messages</code> 去掉最后一个占位的切片，每条消息还带着 <code>time</code>、<code>renderedContent</code> 等字段，Express 只取 <code>type</code> 与 <code>content</code>：</p>
<pre><code class="language-ts">const sendMessage = async () =&gt; {
  if (!userInput.value.trim()) return
  if (checkSpecialCommands(userInput.value)) { // 「返回 / 回到首页」本地拦截，不调后端
    userInput.value = ''; await nextTick(); scrollToBottom(); return
  }
  messages.value.push({ type: 'user', content: userInput.value.trim(), time: formatTime() })
  const input = userInput.value
  userInput.value = ''

  const typingMessageIndex = messages.value.length
  messages.value.push({ type: 'ai', content: '', renderedContent: '', time: formatTime(), isTyping: true })
  await nextTick(); scrollToBottom()

  try {
    const endpoint = modeEndpoints[currentMode.value] // chat / enhanced / analyze / creative
    const response = await axios.post(\`http://localhost:5000\${endpoint}\`, {
      message: input,
      conversationHistory: messages.value.slice(0, -1) // 排除「正在输入」占位
    })
    if (!response.data.success) throw new Error(response.data.message)
    const aiContent = response.data.data.reply
    messages.value[typingMessageIndex] = { type: 'ai', content: aiContent, renderedContent: processAIContent(aiContent), time: formatTime(), isTyping: false }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || 'AI服务暂时不可用，请稍后重试。'
    messages.value[typingMessageIndex] = { type: 'ai', content: errorMessage, renderedContent: processAIContent(errorMessage), time: formatTime(), isTyping: false }
  }
  scrollToBottom()
}</code></pre>
<p>模板对应两个分支：用户消息渲染 <code>&lt;p&gt;{{ message.content }}&lt;/p&gt;</code>；AI 消息在 <code>message.isTyping</code> 时渲染 <code>typing-indicator</code> 三个跳动的圆点，否则渲染 <code>&lt;div class="ai-response-content" v-html="message.renderedContent"&gt;&lt;/div&gt;</code>。输入区另有 <code>:disabled="!userInput.trim()"</code>、<code>@keydown.enter.exact.prevent="sendMessage"</code> 与 <code>autoResize</code>（先 <code>height='auto'</code> 再取 <code>scrollHeight</code>）。</p>

<h3>Markdown 渲染与 Promise 防御（frontend/src/views/AIAssistant.vue）</h3>
<p><code>marked</code> 全局配置了 <code>breaks: true</code>（单换行转 <code>&lt;br&gt;</code>）与 <code>gfm: true</code>（表格、任务列表等 GitHub 风格语法）。<code>processAIContent</code> 先做一遍基本不改变语义的预处理再调用 <code>marked</code>；由于 <code>marked@16</code> 在某些配置下可能返回 <code>Promise</code>，代码用 <code>instanceof Promise</code> 判断并降级为 <code>\\n → &lt;br&gt;</code>，整体包在 <code>try/catch</code> 里：</p>
<pre><code class="language-ts">marked.setOptions({
  breaks: true, // 将 \\n 转换为 &lt;br&gt;
  gfm: true     // 使用 GitHub 风格的 Markdown
})

const processAIContent = (content: string): string =&gt; {
  try {
    const processedContent = content
      .replace(/##\\s*/g, '## ')
      .replace(/\\*\\*(.*?)\\*\\*/g, '**$1**')
      .replace(/\\*(.*?)\\*/g, '*$1*')
      .replace(/\`(.*?)\`/g, '\`$1\`')
    const result = marked(processedContent)
    if (result instanceof Promise) return content.replace(/\\n/g, '&lt;br&gt;')
    return result as string
  } catch (error) {
    console.error('Markdown处理错误:', error)
    return content.replace(/\\n/g, '&lt;br&gt;')
  }
}</code></pre>
<p>结果直接进 <code>v-html</code>，模型输出里的 <code>&lt;img onerror=...&gt;</code> 之类内容会被当 HTML 执行；<code>marked</code> 不负责消毒，这就是债务清单里那条 XSS 的由来。样式侧 <code>.ai-response-content</code> 为标题、列表、代码块、引用、表格等各写了浅色与 <code>.dark-mode</code> 两套规则。</p>

<h3>路由守卫与管理员登录（frontend/src/router/index.ts、views/Login.vue）</h3>
<p>所有路由都用 <code>createWebHistory()</code>，<code>/label/admin</code> 是唯一带 <code>meta: { requiresAuth: true }</code> 的路由。守卫逻辑只有五行：读 <code>localStorage</code> 的 <code>adminAuthenticated</code>，需要认证且不等于 <code>'true'</code> 时 <code>next('/login')</code>，否则放行：</p>
<pre><code class="language-ts">router.beforeEach((to, from, next) =&gt; {
  const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true'
  if (to.meta.requiresAuth &amp;&amp; !isAuthenticated) {
    next('/login') // 仅拦截需要认证的 /label/admin
  } else {
    next()
  }
})</code></pre>
<p>登录页 <code>Login.vue</code> 的 <code>handleLogin</code> 先判断两个输入框非空，置 <code>loading</code>，再 <code>axios.post('http://localhost:5000/api/admin/login', { username, password })</code>；<code>response.data.success</code> 为真时写 <code>adminAuthenticated = 'true'</code> 与 <code>adminUser = JSON.stringify(response.data.data)</code> 并 <code>router.push('/label/admin')</code>，否则显示 <code>response.data.message</code>；<code>catch</code> 区分「有响应」与「网络错误」，<code>finally</code> 复位 <code>loading</code>。<code>Admin.vue</code> 的退出流程是调用 <code>/api/admin/logout</code>（失败也继续），在 <code>finally</code> 里删除两个本地键并 <code>router.push('/login')</code>——这个「先调接口、后清本地」的顺序，正是将来换成服务端撤销 Refresh Token 时最自然的挂载点。</p>`;export{e as default};
