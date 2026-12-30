const e=`<p>先交代一个事实：我手上的三个 Python 后端——ChatRegistry-AI 的 AI 服务、ai-rank 的榜单聚合、SynapseMind 的诊断 API——用的都是 FastAPI，仓库里没有 Flask 代码。但 Flask 是很多人写 Python Web 的第一站，也是理解「框架到底替你做了什么」的好起点。这篇先用 Flask 的写法把 WSGI、请求上下文和路由讲透，再切到 FastAPI 的 ASGI、Pydantic 校验与依赖注入，把项目里的真实代码一段段对回原理。</p>

<h2>实现效果</h2>

<h3>ChatRegistry-AI：一个文件读完的 AI 服务</h3>
<p>整套链路是：Vue 前端 <code>AIAssistant.vue</code> 把消息发到 Node/Express 后端（监听 5000），Express 的 <code>callAIServiceWithMode</code> 再用 axios 转发到 <code>http://127.0.0.1:8000</code>，按模式落到 <code>/chat</code>、<code>/chat/enhanced</code>、<code>/analyze</code> 或 <code>/creative</code>。Python 侧就是 <code>backend/ai/ai.py</code> 一个文件：<code>app = FastAPI(title="AI Chat Service", version="2.0.0")</code>，四个 POST 端点共享 <code>ChatRequest</code> 与 <code>ChatResponse</code> 模型，另有 <code>GET /health</code> 和 <code>GET /info</code>。请求体缺 <code>message</code> 或字段类型不对时，框架在进入函数前就返回 422；消息为空时进入函数体，调用智谱 GLM-4 并把回复和 <code>timestamp</code> 包成 <code>ChatResponse</code>。启动方式是 <code>python ai.py</code>，文件末尾用 <code>uvicorn.run(app, host="0.0.0.0", port=port)</code> 拉起，端口读环境变量 <code>PYTHON_AI_PORT</code>，默认 8000。</p>

<h3>ai-rank：点一次「刷新」并发抓十个榜单</h3>
<p>ai-rank（AI 性能排行榜）把 LiveBench、SWE-bench、LiveCodeBench、SWE-rebench、Design Arena、EQ-Bench、Terminal-Bench、MathArena、Epoch AI、OpenRouter 共 10 个公开榜单归一化后按任务推荐模型。运行 <code>python run.py</code>，<code>uvicorn.run("app.main:app", host=config.HOST, port=config.PORT)</code> 启动，首页由 <code>FileResponse</code> 返回 <code>static/index.html</code>，静态资源挂在 <code>/static</code>。首次启动数据库里没有 <code>last_refresh_at</code>，调度器立刻抓取全部 10 个源；之后每 15 秒醒一次判断是否到期，默认 30 分钟刷新一次。点页面「立即刷新」走 <code>POST /api/refresh</code>，<code>await manager.run_all(source)</code> 用 <code>asyncio.Semaphore(4)</code> 把并发压在 4 个，每个源 150 秒超时；某个源失败只记录该源错误并保留旧数据，不影响其他源。其余接口包括 <code>GET /api/recommend?task=coding&amp;limit=8</code>、<code>GET /api/leaderboard</code>、<code>GET /api/meta</code>、<code>PUT /api/settings</code> 等。</p>

<h3>SynapseMind：带登录门的模块化 API</h3>
<p>SynapseMind 的 API（<code>apps/api</code>）用 <code>uvicorn --app-dir src synapse.api.main:app --port 8000</code> 启动，业务路由挂在 <code>/api/v1</code> 下。以 <code>POST /api/v1/sessions</code> 为例：合法请求返回 201 与 <code>SessionOut</code>；请求体缺字段、<code>confidence</code> 超出 1–5、或者 <code>problem.text</code> 与 <code>problem.image_url</code> 都没有，都是 422；开启 <code>SYNAPSE_AUTH=on</code> 后，没带 cookie 的请求在进入路由函数前就被 <code>require_authenticated</code> 拦成 401，<code>detail</code> 是「需要先登录。」；领域层抛出的冲突映射为 409，快照损坏映射为 500。FastAPI 自动生成 <code>/openapi.json</code> 与文档页，Web 端再用 <code>openapi-typescript</code> 从这份契约生成 <code>src/lib/api/generated.ts</code>，让前端类型和后端 DTO 保持同步。</p>

<h2>技术 / 设计 / 架构要点</h2>

<table>
<thead>
<tr><th>维度</th><th>Flask（WSGI）</th><th>FastAPI（ASGI）</th></tr>
</thead>
<tbody>
<tr><td>应用接口</td><td><code>application(environ, start_response)</code>，同步可调用对象</td><td><code>async application(scope, receive, send)</code>，协程</td></tr>
<tr><td>并发模型</td><td>同步阻塞，一个 worker 同一时刻处理一个请求</td><td>单事件循环，<code>await</code> 处切换，可同时挂起大量请求</td></tr>
<tr><td>生产服务器</td><td>gunicorn、uWSGI（sync/thread/gevent worker）</td><td>uvicorn、hypercorn，或 gunicorn 的 uvicorn worker</td></tr>
<tr><td>路由</td><td><code>@app.route</code> 注册进 Werkzeug 的 Map/Rule</td><td><code>@app.get</code>、<code>@router.post</code> 生成 Starlette 路由与 APIRoute</td></tr>
<tr><td>请求与参数</td><td>全局代理对象 <code>request</code>，靠上下文栈解析</td><td>函数参数加类型注解，由框架注入</td></tr>
<tr><td>校验与序列化</td><td>手写检查或 WTForms 等扩展</td><td>Pydantic v2 模型、<code>Field</code> 约束，失败自动 422</td></tr>
<tr><td>组织与复用</td><td>Blueprint、<code>before_request</code>、各类扩展</td><td>APIRouter、<code>Depends</code> 依赖注入、<code>lifespan</code></td></tr>
<tr><td>接口文档</td><td>依赖 flask-restx、flasgger 等扩展</td><td>内置 OpenAPI，<code>/docs</code> 与 <code>/redoc</code></td></tr>
</tbody>
</table>

<h3>三个项目的版本与约束</h3>
<ul>
<li><strong>ChatRegistry-AI</strong>：<code>backend/ai/requirements.txt</code> 固定 <code>fastapi==0.104.1</code>、<code>uvicorn==0.24.0</code>、<code>pydantic==2.5.0</code>、<code>requests==2.31.0</code>、<code>python-dotenv</code>、<code>python-multipart</code>。没有 <code>APIRouter</code>，没有依赖注入，是理解「最小 FastAPI 应用」的样本。</li>
<li><strong>ai-rank</strong>：<code>requirements.txt</code> 为 <code>fastapi&gt;=0.110</code>、<code>uvicorn&gt;=0.29</code>、<code>httpx&gt;=0.27</code>、<code>beautifulsoup4&gt;=4.12</code>、<code>lxml&gt;=5.0</code>。用 <code>lifespan</code> 管后台调度器，10 个源适配器全部是 <code>async def fetch</code>，HTTP 全走 httpx 异步客户端。</li>
<li><strong>SynapseMind</strong>：<code>pyproject.toml</code> 要求 <code>fastapi&gt;=0.115,&lt;1</code>、<code>uvicorn[standard]&gt;=0.30,&lt;1</code>、<code>pydantic&gt;=2.8,&lt;3</code>。用 <code>create_app(container)</code> 做组合根，配异常处理器、一个 HTTP 中间件和三个 router；容器部署时以 <code>--proxy-headers --forwarded-allow-ips='*'</code> 信任 nginx 覆盖后的 <code>X-Forwarded-For</code>，并明确只在单 API 进程下依赖进程内限流计数。</li>
</ul>

<h2>原理拆解</h2>

<h3>WSGI：一个同步的、字节流的约定</h3>
<p>WSGI 只规定一件事：Web 服务器怎么调用 Python 应用。应用是一个可调用对象 <code>application(environ, start_response)</code>：<code>environ</code> 是包含 <code>REQUEST_METHOD</code>、<code>PATH_INFO</code>、<code>QUERY_STRING</code>、<code>wsgi.input</code> 等键的普通字典；应用调用 <code>start_response(status, headers)</code> 声明状态行与响应头，然后返回一个产出 <code>bytes</code> 的可迭代对象作为响应体。整个约定里没有 <code>await</code>，也没有事件循环——应用一旦开始处理，就占着当前线程直到返回。</p>
<p>Flask 的 <code>app = Flask(__name__)</code> 把模块名交给框架，用来定位模板与静态文件目录。装饰器 <code>@app.route("/chat", methods=["POST"])</code> 做的事是往 Werkzeug 的 <code>Map</code> 里加一条 <code>Rule</code>，记录路径模式、允许的方法和端点名；路径里的 <code>&lt;int:id&gt;</code> 这类转换器在匹配时顺手完成类型转换。Flask 把应用对象本身作为 WSGI callable（<code>Flask.wsgi_app</code>）：每个请求到来，它先用 <code>environ</code> 造出 <code>Request</code>，再把请求上下文压栈，然后才调用匹配到的视图函数。</p>
<p>为什么视图函数不接收参数、却能直接写 <code>request.json</code>？因为 Flask 在接收请求时把 <code>RequestContext</code> 推进了当前执行上下文，<code>request</code>、<code>g</code>、<code>current_app</code> 都是由 <code>werkzeug.local</code> 提供的本地代理，访问时才去当前上下文里找真实对象（新版本基于 <code>contextvars</code>，因此也能在协程里正确隔离）。<code>g</code> 是当次请求的临时存储，配合 <code>teardown_request</code> 可以释放连接。响应返回后上下文出栈，所以请求之间互不串扰。蓝图 <code>Blueprint</code> 把这套注册延后到 <code>register_blueprint</code> 时才合并进主应用，适合按模块拆分；模板由 Jinja2 的 <code>render_template</code> 渲染，默认开启自动转义。</p>
<p>这套设计决定了 Flask 的并发上限：同步 worker 在一个请求完成前不会接手下一个。gunicorn 的 <code>sync</code> worker 是「一个进程一个请求」，4 个 worker 就只能同时服务 4 个慢请求，其余在监听队列里排队；想提并发得换 <code>gthread</code> 线程模型或 <code>gevent</code> 协程模型，或者加进程。一个视图里调用了 30 秒超时的第三方 API，这一个 worker 就被占住 30 秒。Flask 自带的 <code>app.run()</code> 只是开发服务器，生产上要交给 gunicorn 之类的 WSGI 服务器。</p>

<h3>ASGI：把「等待」变成并发</h3>
<p>ASGI 把接口换成 <code>async def application(scope, receive, send)</code>。<code>scope</code> 描述这次连接（<code>type</code> 为 <code>http</code>、<code>websocket</code> 或 <code>lifespan</code>，以及路径、方法、请求头等）；<code>receive</code> 是异步取事件的函数，HTTP 请求体会以 <code>{"type": "http.request", "body": b"...", "more_body": ...}</code> 的形式分块送来；<code>send</code> 是异步发事件的函数，先发 <code>http.response.start</code>（状态码与响应头），再发若干 <code>http.response.body</code>。当应用 <code>await receive()</code> 或 <code>await send(...)</code>、或者 <code>await</code> 网络 I/O 时，控制权回到事件循环，uvicorn 就能去解析别的连接。</p>
<p>uvicorn 是协议服务器：它用 h11 或 httptools 解析 HTTP 字节流，整理成 <code>scope</code> 与事件，再调用应用；同时负责 keep-alive、超时、优雅停机。它默认单进程单事件循环。并发只发生在 <code>await</code> 点这一条决定了所有写法上的成败：</p>
<ul>
<li><code>async def</code> 路由里调用同步阻塞函数，会把整个事件循环卡住——不是卡一个请求，而是卡所有请求。ChatRegistry-AI 的 <code>ai.py</code> 正是这种写法：端点声明为 <code>async def</code>，内部却调用同步的 <code>call_zhipu_ai</code>，里面是 <code>requests.post(..., timeout=30)</code>。等待智谱的那个请求结束后，循环才能处理下一个；而且因为它被声明为 <code>async def</code>，FastAPI 不会把它放进线程池。</li>
<li>普通 <code>def</code> 路由刚好相反：FastAPI 知道它是同步函数，会用 anyio 放进线程池执行，不会阻塞事件循环。ai-rank 里读 SQLite 的 <code>def recommend(...)</code>、<code>def leaderboard(...)</code> 都是同步函数，合理；而 <code>async def refresh(...)</code> 内部从 <code>manager.run_all</code> 一路 <code>await</code> 到 <code>httpx.AsyncClient.get</code>，等待网络期间循环可以去处理别的请求。</li>
<li>所以选 <code>def</code> 还是 <code>async def</code>，标准是「这条链路里有没有阻塞调用」：全链路可 await 才用 <code>async def</code>，否则老实用 <code>def</code> 让框架丢线程池。</li>
</ul>
<p>FastAPI 基于 Starlette：路由、中间件栈、异常处理、<code>lifespan</code> 都来自它。几点在 SynapseMind 里能直接看到：<code>@app.middleware("http")</code> 装饰的是基于 <code>BaseHTTPMiddleware</code> 的中间件，本质是「包裹 <code>call_next</code> 的协程」；<code>app.add_middleware</code> 总是插到栈顶，因此后添加的 <code>CORSMiddleware</code> 在最外层，401 响应也能带上浏览器需要的 CORS 头；<code>lifespan</code> 取代了旧的启动/关闭事件钩子，是一个异步上下文管理器，<code>yield</code> 之前做启动、之后做清理。</p>

<h3>路由、校验与 OpenAPI：类型就是契约</h3>
<p>FastAPI 的装饰器 <code>@router.post("", response_model=SessionOut, status_code=201)</code> 在注册时并不只是记一条路径，而是把函数签名整个读一遍：参数名对应路径参数或查询参数，注解告诉它该用 Pydantic 解析什么。</p>
<ul>
<li><strong>校验</strong>：<code>Query(8, ge=1, le=30)</code>、<code>Field(min_length=1, max_length=4000)</code> 这类约束直接写进声明；请求体注解为 <code>CreateSessionRequest</code> 时，FastAPI 用 Pydantic v2（校验核心是 Rust 写的 pydantic-core）把 JSON 解析成模型实例。不合法时抛 <code>RequestValidationError</code>，统一渲染成 422 和结构化的 <code>detail</code> 列表，路由函数根本不会被调用。Pydantic 还负责「模型之外」的规则：<code>field_validator</code> 做字段级归一化，<code>model_validator(mode="after")</code> 做跨字段校验，<code>ConfigDict(extra="forbid")</code> 拒绝未知字段。</li>
<li><strong>序列化</strong>：声明了 <code>response_model</code> 的函数返回值会再过一遍模型，既裁剪掉多余字段，也保证返回结构与文档一致。</li>
<li><strong>文档</strong>：路由、参数约束、请求/响应模型合起来就是 OpenAPI schema，<code>/openapi.json</code> 自动可得，<code>/docs</code> 是交互式页。对 SynapseMind 来说，这份 schema 还是前后端契约：<code>python scripts/contracts/generate.py</code> 产出 <code>.tmp/openapi.json</code>，<code>npm run generate:api</code> 用 openapi-typescript 生成 <code>src/lib/api/generated.ts</code>，Web 端注释里写着「勿手改」。</li>
</ul>
<p>对比 Flask：Flask 也能用 Pydantic 或 marshmallow，但那是一层要你自己串起来的代码；FastAPI 把「声明即校验、声明即文档、声明即解析」做成了默认路径。</p>

<h3>依赖注入：Depends 是一棵启动时算好的树</h3>
<p><code>service: SessionService = Depends(get_service)</code> 看起来像装饰器魔法，其实是普通的函数调用链。注册路由时，FastAPI 解析处理函数的签名，把每个 <code>Depends(...)</code> 变成一个子依赖节点，得到一棵依赖树；请求到来时按树求解：</p>
<ol>
<li>每个依赖本身也是「带注解的函数」，FastAPI 用同样的规则解析它的参数——如果某个参数的类型是 <code>Request</code>，就把当前请求对象传进去；如果又是 <code>Depends</code>，递归求解。</li>
<li>同步依赖放进线程池调用，异步依赖直接 <code>await</code>；同一个依赖在同一次请求内默认只求值一次（结果按依赖与作用域缓存），所以多个函数都写 <code>Depends(get_service)</code> 时拿到的是同一个服务对象。</li>
<li>依赖返回或抛出 <code>HTTPException</code> 会中止后续步骤；路由级的 <code>dependencies=[Depends(require_authenticated)]</code> 也在处理函数和请求体校验之前执行，所以没登录的请求得到的是 401 而不是 422。</li>
<li>用 <code>yield</code> 写依赖时，<code>yield</code> 之后的部分在响应完成后执行，用于释放资源；这是框架的能力，SynapseMind 的回收放在 <code>lifespan</code> 里，没有用这种写法。</li>
</ol>
<p>依赖函数拿到 <code>Request</code> 之后怎么找服务？SynapseMind 没有引入第三方容器：<code>create_app</code> 在启动时用 <code>build_container()</code> 造好全部适配器，存进 <code>app.state.container</code>；中间件鉴权后把用户写到 <code>request.state.auth_user</code>；<code>get_service</code> 把两者读出，返回 <code>service.with_owner(用户 id)</code>，让别人的会话变成 404。鉴权开启却拿不到用户时它直接抛 401——失败关闭，而不是悄悄返回未绑定的服务。测试时把替身容器传给 <code>create_app(container=...)</code> 即可替换任一适配器，不需要给全局打补丁。</p>

<h3>启动与生命周期</h3>
<p>三个项目启动方式略有不同，但都归结为 uvicorn 导入应用对象：ChatRegistry 是 <code>uvicorn.run(app, ...)</code> 直接传对象；ai-rank 传字符串 <code>"app.main:app"</code>，uvicorn 自己导入模块取属性；SynapseMind 用命令行 <code>--app-dir src</code> 指定导入路径，模块底部的 <code>app = create_app()</code> 在导入时完成组装。导入之后，uvicorn 会走一遍 <code>lifespan</code> 的 startup 事件：ai-rank 在这里建库、注册数据源、用 <code>asyncio.create_task</code> 启动每 15 秒检查一次的刷新循环；停机时 <code>cancel</code> 并等待任务退出。需要注意这套设计隐含「单进程」前提：如果给 uvicorn 加 <code>--workers 4</code>，每个子进程都会跑一个 <code>RefreshManager</code>，定时刷新就重复了。SynapseMind 的进程内登录限流计数也有同样前提，README 里直接写明「本栈只有一个 API 进程，所以够用；多副本部署需要换成 Redis 等共享实现」。</p>

<h3>如果同样两个接口用 Flask 来写（对比示意）</h3>
<p>把 ai-rank 的并发抓取搬到 Flask 里，最直接的写法是每个源一个同步请求，再靠 gunicorn 的线程 worker 或 gevent 撑并发；路由要拆蓝图，CORS 装 flask-cors，校验手写在视图开头，文档另装扩展。Flask 2.x 虽然也允许写 <code>async def</code> 视图，但它仍然是 WSGI 应用，每个请求的异步视图要额外适配，无法像 ASGI 那样从服务器到路由天然共享一个事件循环。这没有绝对的好坏：Flask 生态成熟、同步心智简单，配 SQLAlchemy 同步会话很舒服；FastAPI 的优势在于原生异步 I/O、类型驱动的校验与文档，以及可测试的依赖注入——恰好覆盖了我这三个项目里「大量外部 HTTP 调用 + 强契约」的需求。</p>

<h2>代码讲解</h2>

<h3>1. 同样的聊天接口用 Flask 会长什么样（对比示意）</h3>
<p>下面不是仓库代码，只是为了对照原理写的最小结构：蓝图注册路由，<code>request</code> 从上下文取 JSON，校验手写，错误靠返回元组表达，最后跑在开发服务器或 gunicorn 里。</p>
<pre><code class="language-py">from flask import Flask, Blueprint, request, jsonify

bp = Blueprint("ai", __name__, url_prefix="/ai")

@bp.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"detail": "消息内容不能为空"}), 400
    reply = call_zhipu_ai(message, [])  # 同步阻塞调用
    return jsonify({"reply": reply})

app = Flask(__name__)
app.register_blueprint(bp)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)  # 仅开发服务器，生产交给 gunicorn</code></pre>
<p>注意这里函数体自己承担了参数取值、默认值、校验和错误格式；换成 Flask 后，「增加一个字段并确认前端类型同步」也要人工跑一遍。</p>

<h3>2. ChatRegistry-AI：Pydantic 模型与一个路由</h3>
<pre><code class="language-py">class ChatMessage(BaseModel):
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
    except Exception:
        raise HTTPException(status_code=500, detail="AI服务暂时不可用")</code></pre>
<p>（省略了日志语句。）三个模型就是接口契约：<code>ChatRequest</code> 里的 <code>conversationHistory</code> 有默认空列表，前端不传也能通过；<code>response_model</code> 保证返回一定有 <code>reply</code> 和 <code>timestamp</code>。这里有两个值得拿来当反面的细节：函数声明成 <code>async def</code>，但 <code>call_zhipu_ai</code> 内部是 <code>requests.post(..., timeout=30)</code> 同步调用，会卡住事件循环；并且 <code>HTTPException(400)</code> 写在 <code>try</code> 里面，会被下面的 <code>except Exception</code> 接住再换成 500——这是仓库里的真实行为，正确做法是把 400 判断移到 <code>try</code> 外，或者单独 <code>except HTTPException: raise</code>。也正因为模型里 <code>message: str</code> 是必填，缺字段或类型错误在进入函数前就已经是 422 了。</p>

<h3>3. ai-rank：lifespan 与同步 / 异步路由的分工</h3>
<pre><code class="language-py">@asynccontextmanager
async def lifespan(_: FastAPI):
    db.init_db()
    init_sources()
    manager.start()
    yield
    await manager.stop()

app = FastAPI(title="AI 性能排行榜", version="1.0.0", lifespan=lifespan)
app.mount("/static", StaticFiles(directory=str(config.STATIC_DIR)), name="static")

@app.get("/api/recommend")
def recommend(task: str = Query("coding"), limit: int = Query(8, ge=1, le=30)):
    try:
        return scoring.recommend(task, limit)
    except KeyError:
        raise HTTPException(status_code=404, detail=f"未知任务类型: {task}")

@app.post("/api/refresh")
async def refresh(source: str | None = Query(None)):
    if source and source not in get_sources():
        raise HTTPException(status_code=404, detail="未知数据源")
    results = await manager.run_all(source)
    return {"results": results, "meta": meta()}</code></pre>
<p><code>lifespan</code> 在 <code>yield</code> 之前完成建库、注册 10 个数据源、启动调度任务，之后在停机时 <code>await manager.stop()</code> 取消任务。<code>recommend</code> 是 <code>def</code>：里面是同步的 SQLite 读取和打分，FastAPI 放线程池执行；参数上的 <code>Query(8, ge=1, le=30)</code> 让 <code>limit=0</code> 或 <code>limit=999</code> 直接得到 422，不必写一行 if。<code>refresh</code> 是 <code>async def</code>：整条链路都是 <code>await</code>，请求返回时抓取结果已经落库。</p>

<h3>4. 异步抓取：httpx.AsyncClient 封装</h3>
<pre><code class="language-py">async def get(
    self,
    url: str,
    *,
    use_proxy: bool = False,
    headers: dict[str, str] | None = None,
    timeout: float = 30.0,
) -&gt; httpx.Response:
    proxy = (self.proxy.strip() or None) if use_proxy else None
    try:
        async with httpx.AsyncClient(
            proxy=proxy,
            follow_redirects=True,
            timeout=timeout,
            headers={"User-Agent": USER_AGENT, "Accept": "*/*"},
        ) as client:
            resp = await client.get(url)
            resp.raise_for_status()
            return resp
    except httpx.HTTPError as exc:
        raise SourceError(f"GET {url} 失败: {exc}") from exc</code></pre>
<p>这是 <code>app/sources/base.py</code> 里 <code>FetchContext.get</code> 的节选（省略了把调用方自定义 headers 合并进去的一段）。每次抓取开一个独立的 <code>AsyncClient</code>，带统一的 User-Agent、可选代理和超时，<code>resp.raise_for_status()</code> 把 4xx/5xx 转成 <code>httpx.HTTPError</code>，再统一包装成 <code>SourceError</code> 让上层按「单源失败」处理。OpenRouter 适配器调用它就是 <code>resp = await ctx.get(API_URL, timeout=60)</code>，整个等待期间事件循环都在服务其他协程。</p>

<h3>5. 并发上限：Semaphore 加 gather</h3>
<pre><code class="language-py">async def refresh_all(source_id: str | None = None, progress: dict | None = None) -&gt; list[dict]:
    if source_id:
        return [await refresh_source(source_id, progress=progress)]
    ids = [s.id for s in ALL_SOURCES]
    if progress is not None:
        progress["total"] = len(ids)
    sem = asyncio.Semaphore(MAX_CONCURRENCY)

    async def run(sid: str) -&gt; dict:
        async with sem:
            return await refresh_source(sid, progress=progress)

    return list(await asyncio.gather(*(run(sid) for sid in ids)))</code></pre>
<p><code>MAX_CONCURRENCY</code> 是 4。单个源的 <code>refresh_source</code> 内部还有 <code>entries = await asyncio.wait_for(src.fetch(ctx), timeout=FETCH_TIMEOUT)</code>（<code>FETCH_TIMEOUT</code> 为 150.0 秒），并用 <code>try/except/finally</code> 保证任何异常都只落到该源的状态上。外层 <code>RefreshManager.run_all</code> 用 <code>asyncio.Lock</code> 串行化整次刷新、维护 <code>busy</code> 与 <code>progress</code>，所以定时刷新和手动刷新不会同时跑；调度循环每轮 <code>await asyncio.sleep(15)</code> 后检查 <code>_is_due()</code>，<code>stop()</code> 通过 <code>task.cancel()</code> 退出。这一整套在同步 WSGI 模型里要靠线程池加锁才能近似实现，在 ASGI 里就是几十行 asyncio。</p>

<h3>6. SynapseMind：Pydantic v2 的约束与自定义校验</h3>
<pre><code class="language-py">class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class ProblemIn(StrictModel):
    text: str | None = Field(default=None, min_length=1, max_length=4000)
    image_url: str | None = Field(default=None, max_length=2000)
    subject: str | None = Field(default=None, max_length=32)

    @field_validator("subject")
    @classmethod
    def normalize_subject(cls, value: str | None) -&gt; str | None:
        if value is None:
            return None
        cleaned = " ".join(value.split())
        return cleaned or None

    @model_validator(mode="after")
    def require_text_or_image(self) -&gt; ProblemIn:
        if not self.text and not self.image_url:
            raise ValueError("problem.text or problem.image_url is required")
        return self</code></pre>
<p>（<code>subject</code> 字段的 <code>description</code> 参数省略了。）所有 DTO 都继承 <code>StrictModel</code>，多传一个未知字段就是 422，避免前端把拼错的字段名悄悄吞掉；<code>require_text_or_image</code> 这种跨字段规则写在模型里，对 <code>POST /sessions</code> 与后续所有引用 <code>ProblemIn</code> 的接口同时生效；校验失败抛出的 <code>ValueError</code> 会被 Pydantic 收集成字段级错误，最终由 FastAPI 渲染为 422。</p>

<h3>7. 路由级依赖：进门先过鉴权</h3>
<pre><code class="language-py">router = APIRouter(prefix="/sessions", dependencies=[Depends(require_authenticated)])


@router.post("", response_model=SessionOut, status_code=status.HTTP_201_CREATED)
def create_session(
    request: CreateSessionRequest,
    service: SessionService = Depends(get_service),
) -&gt; SessionOut:
    command = StartSessionCommand(
        problem_text=request.problem.text or "",
        answer=request.attempt.answer,
        work=request.attempt.work,
        stuck_at=request.attempt.stuck_at,
        confidence=request.attempt.confidence,
        self_report=request.attempt.self_report,
        mode=request.mode,
        subject=request.problem.subject,
    )
    try:
        view = service.start(command)
    except (ProblemNotSupported, UnsupportedMode) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except SessionConflict as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"会话创建冲突，请重试（{exc}）。",
        ) from exc
    return _session_out(view, service)</code></pre>
<p>两处 <code>Depends</code> 各司其职：<code>dependencies=[Depends(require_authenticated)]</code> 挂在 router 上，对这个 router 的每条路由都生效，只关心「放行或抛 401」；<code>service = Depends(get_service)</code> 写在函数签名里，结果直接注入参数。处理函数本身很薄：把请求模型翻译成 <code>StartSessionCommand</code>，调用领域服务，把领域异常映射成 HTTP 状态码，最后由 <code>_session_out</code> 组装响应模型。注意这里 <code>def</code> 不是 <code>async def</code>：领域层调用是同步的，交给线程池更合适；需要上下文变量的模型调用路径，则通过中间件先绑定再分派。</p>

<h3>8. get_service：一个普通函数就是一个依赖</h3>
<pre><code class="language-py">def get_service(request: Request) -&gt; SessionService:
    container = cast(Container, request.app.state.container)
    user = cast(AuthUser | None, getattr(request.state, "auth_user", None))
    if container.auth_settings.enabled and user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="需要先登录。",
            headers={"WWW-Authenticate": "Cookie"},
        )
    return container.service.with_owner(user.id if user is not None else None)</code></pre>
<p>这段代码说明了 FastAPI 依赖注入的本质：<code>get_service</code> 没有继承任何基类、没有装饰器、没有注册表，只是一个参数为 <code>Request</code> 的普通函数。<code>app.state.container</code> 来自 <code>create_app</code> 里的组合根；<code>request.state.auth_user</code> 由异步中间件 <code>session_auth_middleware</code> 在分派前写入；<code>with_owner</code> 返回绑定当前用户的会话服务，认证关闭时 owner 为 <code>None</code>，行为回到本地单人模式。鉴权开启但用户为空时抛 401，这就是「失败关闭」：漏挂中间件的路由不会偷偷把所有人的数据端出来。同样的模式还有 <code>get_review_service</code>、<code>get_knowledge_service</code>、<code>get_executor</code>，都是在启动时造好、按请求读取、按需返回。</p>
<p>把三个项目放在一起看：ChatRegistry-AI 展示了「模型加装饰器」的最小闭环，ai-rank 展示了「async 路由 + lifespan + 并发抓取」的正确姿势与阻塞陷阱，SynapseMind 展示了「APIRouter + Depends + 异常映射 + 组合根」如何把一个模块化单体组织起来。从 WSGI 到 ASGI 变的不只是语法，而是并发模型；而路由、校验、依赖注入这些框架能力，归根结底都是对「HTTP 字节 → Python 对象 → 业务调用 → Python 对象 → HTTP 字节」这条转换链的自动化。</p>`;export{e as default};
