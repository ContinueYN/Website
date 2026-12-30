const e=`<p>做模型选型时最耗时的往往不是读榜单，而是对齐榜单：SWE-bench 给的是解决率，Design Arena 给的是 Elo，Epoch AI 给的是指数，LiveBench 甚至只提供一份 CSV，而同一个模型在不同站点还叫不同的名字。ai-rank 就是我为解决这件事写的聚合服务——后端用 FastAPI + httpx + SQLite，抓取 10 个公开 AI 榜单，把模型名归一化、把不同量纲的分数换算成榜内百分位，再按九类任务画像加权打分。整个推荐引擎是纯规则的，不调用任何 LLM API，每一条推荐都能追溯到具体榜单的名次与原始分。</p>

<h2>实现效果</h2>

<h3>启动之后能看到什么</h3>
<p>安装依赖后执行 <code>python run.py</code>，终端会打印监听地址，默认是 <code>http://127.0.0.1:8000</code>。首次启动会自动抓取全部数据源（README 给出的估算是 30–120 秒），这段时间页面停在「正在首次抓取各榜单数据」的加载态，前端每 2 秒轮询一次 <code>/api/meta</code> 和 <code>/api/sources</code>，等条目数大于 0 且不再有数据源处于 <code>running</code> 或 <code>pending</code> 后，自动切换到推荐结果。之后默认每 30 分钟自动刷新一轮，右上角「立即刷新」可以随时触发全量抓取，按钮会禁用并显示「刷新中…」。</p>

<h3>三个标签页</h3>
<ul>
  <li><strong>智能推荐</strong>：顶部是九张任务卡片——编程开发、智能体与自动化、3D 建模、设计创意、数学推理、通用推理、写作表达、数据分析、综合全能，每张卡片都显示「榜单 x/y」的覆盖情况；没有任何可用榜单的任务会标上「待启用」。选中任务后请求 <code>/api/recommend?task=…&amp;limit=8</code>，前三名以领奖台卡片展示综合分（满分 100）、权重覆盖率、命中的榜单数，以及从 OpenRouter 目录匹配到的上下文长度、价格、是否开源权重；第 4 名之后是带进度条的列表行，默认显示第一条理由；「查看更多推荐」每次追加 7 条，上限 30 条。当前任务会写进 <code>localStorage</code>，下次打开保持上次选择。</li>
  <li><strong>榜单明细</strong>：先选数据源，再选该源下的子榜，输入框输入关键字时做 250ms 防抖搜索，匹配 <code>model_name</code>、<code>model_id</code> 和原始名 <code>model_raw</code>。表格列为排名、模型（带厂商色点）、榜单、分数、更新时间；分数按 <code>score_unit</code> 格式化，百分制显示 <code>72.4%</code>，Elo 显示 <code>1412 Elo</code>，指数显示一位小数。</li>
  <li><strong>数据源与设置</strong>：四张统计卡分别是「正常数据源（正常 / 已启用）」「已采集子榜单」「收录模型（去重后）」「榜单成绩条目」；可以填写代理地址、选择自动刷新间隔（15 / 30 / 60 / 180 / 720 分钟）；下面每个数据源一张卡片，带状态徽标（正常 / 失败 / 已跳过 / 已停用 / 更新中 / 待抓取）、启停开关、「刷新此源」按钮、子榜条目数和上一次的错误信息。</li>
</ul>

<h3>点开任意模型</h3>
<p>推荐卡片、榜单行都能点开同一个详情弹窗：调用 <code>/api/models/{model_id}</code>，列出这个模型在所有榜单上的名次、原始名、百分位和格式化分数，按百分位从高到低排序；如果它在 OpenRouter 目录里有记录，还会额外显示上下文长度、输入/输出价格、开源权重标记和模态。</p>

<h3>接口一览</h3>
<table>
  <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>GET</td><td><code>/api/meta</code></td><td>最近刷新时间、统计信息、是否正在刷新</td></tr>
    <tr><td>GET</td><td><code>/api/tasks</code></td><td>所有任务画像及各自榜单覆盖情况</td></tr>
    <tr><td>GET</td><td><code>/api/recommend?task=coding&amp;limit=8</code></td><td>任务推荐（含理由、命中的榜单、目录信息）</td></tr>
    <tr><td>GET</td><td><code>/api/models/{model_id}</code></td><td>单模型在全部榜单上的成绩与目录信息</td></tr>
    <tr><td>GET</td><td><code>/api/boards</code></td><td>所有子榜摘要（数量、最高分、更新时间）</td></tr>
    <tr><td>GET</td><td><code>/api/leaderboard?source=&amp;category=&amp;q=&amp;limit=</code></td><td>榜单明细，支持搜索</td></tr>
    <tr><td>GET / PUT</td><td><code>/api/sources</code> · <code>/api/sources/{id}</code></td><td>数据源状态；启停单个数据源</td></tr>
    <tr><td>POST</td><td><code>/api/refresh?source=</code></td><td>立即刷新全部或指定数据源</td></tr>
    <tr><td>GET / PUT</td><td><code>/api/settings</code></td><td>读取 / 保存代理地址与刷新间隔（5–1440 分钟）</td></tr>
  </tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<h3>选型与约束</h3>
<table>
  <thead><tr><th>层面</th><th>选型</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>后端</td><td>Python 3.11+ / FastAPI / uvicorn</td><td>路由函数大多同步读 SQLite，只有刷新接口是 <code>async</code></td></tr>
    <tr><td>抓取</td><td>httpx.AsyncClient</td><td>每次请求带统一的桌面浏览器 UA，<code>follow_redirects=True</code></td></tr>
    <tr><td>解析</td><td>json / csv / BeautifulSoup + lxml / zipfile</td><td>SWE-rebench 需要从 Next.js RSC 数据流里手写提取</td></tr>
    <tr><td>缓存</td><td>SQLite（WAL）</td><td>默认落在 <code>data/ai_rank.db</code>，已 gitignore</td></tr>
    <tr><td>前端</td><td>原生 HTML / CSS / JS 单页</td><td>无构建步骤，由 FastAPI 通过 <code>/static</code> 与 <code>/</code> 直接托管</td></tr>
    <tr><td>推荐引擎</td><td>纯规则加权</td><td>榜内百分位 × 新鲜度 × 任务画像权重，零外部 API 依赖</td></tr>
    <tr><td>调度</td><td>asyncio 后台任务</td><td>每 15 秒检查一次是否到点，<code>asyncio.Lock</code> 防止重入</td></tr>
  </tbody>
</table>

<h3>适配器模式：10 个源，一套契约</h3>
<p>每个数据源是一个继承 <code>BaseSource</code> 的类，实现 <code>id / name / homepage / description / requires_proxy</code> 五个类属性和一个异步方法 <code>fetch(ctx) -&gt; list[Entry]</code>。抓取器只认两样东西：<code>FetchContext</code>（带代理配置和 <code>get</code> / <code>post_json</code> 两个封装）和 <code>Entry</code> 数据类（<code>category</code>、<code>category_label</code>、<code>model</code>、<code>score</code>、<code>score_unit</code>、<code>meta</code>）。榜单的 URL、翻页、HTML 解析、字段名差异全部关在各自的模块里，流水线只处理 <code>Entry</code>。新增一个数据源只需要写一个文件、在 <code>ALL_SOURCES</code> 里加一行实例，注册、建表、归一化、去重、排名、接入推荐都会自动发生。</p>

<table>
  <thead><tr><th>数据源（id）</th><th>覆盖内容</th><th>解析方式</th></tr></thead>
  <tbody>
    <tr><td>LiveBench（livebench）</td><td>7 个客观类别 + 加权综合</td><td>探测最新快照后读 <code>/data/{snapshot}/table.csv</code></td></tr>
    <tr><td>SWE-bench（swebench）</td><td>Verified / Lite / Multimodal / Multilingual</td><td>页面内嵌 <code>&lt;script type="application/json" id="leaderboard-data"&gt;</code></td></tr>
    <tr><td>LiveCodeBench（livecodebench）</td><td>Overall / Easy / Medium / Hard pass@1</td><td><code>performances_generation.json</code>，按模型和难度分桶求均值</td></tr>
    <tr><td>SWE-rebench（swerebench）</td><td>真实仓库任务解决率</td><td>解码 <code>self.__next_f.push</code> 数据流后括号匹配出 items 数组</td></tr>
    <tr><td>Design Arena（designarena）</td><td>3D、网站、图像、Logo、游戏、视频、配音、PPT、人类智能指数、表格 Agent、全栈 Agent</td><td>内部 JSON API，11 个分类并发抓取、单分类最多重试 3 次</td></tr>
    <tr><td>EQ-Bench（eqbench）</td><td>Creative Writing v3 的 Elo 与评分</td><td>从 <code>creative_writing.js</code> 的模板字符串里取 CSV</td></tr>
    <tr><td>Terminal-Bench（terminalbench）</td><td>终端 Agent 准确率</td><td>POST Supabase 函数，按 4.1 → 4.0 → 3.0 回退探测</td></tr>
    <tr><td>MathArena（matharena）</td><td>SmallMath / 竞赛综合 / ArXivMath / AIME 2026</td><td>接口返回 HTML 表格，交给 BeautifulSoup 选 <code>tr.model-row</code></td></tr>
    <tr><td>Epoch AI（epoch）</td><td>GPQA Diamond、FrontierMath、ARC-AGI-2、DeepSWE、FrontierCode、APEX-Agents、ECI</td><td>下载 <code>benchmark_data.zip</code> 后逐个读 CSV</td></tr>
    <tr><td>OpenRouter（openrouter）</td><td>模型目录（价格 / 上下文 / 模态）+ 内嵌 Artificial Analysis 三个指数</td><td><code>/api/v1/models</code>，同时写 <code>catalog</code> 表</td></tr>
  </tbody>
</table>

<h3>数据流</h3>
<pre><code class="language-text">10 个 Source 适配器 --fetch(ctx)--&gt; Entry[]
        │
        ▼  _prepare_rows()   归一化 · 过滤匿名代号 · 同榜同模型取最高分 · 排名
   entries 表 (SQLite)  &lt;--  replace_entries() 按 category 原子替换
        │
        ▼  build_boards()    每个 (source, category) 计算百分位与新鲜度
_evaluate_profile()  --recommend()--&gt;  /api/recommend</code></pre>

<h3>环境变量与配置</h3>
<table>
  <thead><tr><th>变量</th><th>默认值</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>AI_RANK_HOST</code></td><td><code>127.0.0.1</code></td><td>监听地址</td></tr>
    <tr><td><code>AI_RANK_PORT</code></td><td><code>8000</code></td><td>监听端口</td></tr>
    <tr><td><code>AI_RANK_REFRESH_MINUTES</code></td><td><code>30</code></td><td>默认自动刷新间隔；页面保存的值存在 <code>settings</code> 表里并优先</td></tr>
    <tr><td><code>AI_RANK_DATA_DIR</code></td><td><code>./data</code></td><td>SQLite 所在目录</td></tr>
    <tr><td><code>AI_RANK_PROXY</code></td><td>空</td><td>仅对声明了 <code>requires_proxy = True</code> 的数据源生效</td></tr>
  </tbody>
</table>

<h3>几个关键的取舍</h3>
<ul>
  <li><strong>同步路由 + 同步 SQLite</strong>：数据量在万级条目，读路径全部走内存中的一次查询，没必要上 ORM 或连接池；用一把 <code>threading.RLock</code> 串行化写连接，开启 WAL 让读不挡写。</li>
  <li><strong>失败不清库</strong>：抓取失败只更新 <code>sources</code> 表的状态与错误，<code>entries</code> 原样保留；部分子榜失败时，按「新数据里出现过的 category」做替换，缺失的子榜继续用旧数据。</li>
  <li><strong>缓存即数据库</strong>：没有额外的 Redis 或 JSON 文件，首次刷新完成后所有接口都只读 SQLite；重启进程不会丢数据，<code>last_refresh_at</code> 也持久化在 <code>settings</code> 表里。</li>
  <li><strong>匿名模型直接丢弃</strong>：对战类榜单里常有厂商未公开的代号模型，用户根本选不到，留进推荐只会占位。</li>
</ul>

<h2>原理拆解</h2>

<h3>一、模型名归一化：先能对齐，才谈得上比较</h3>
<p><code>normalize_model()</code> 是一条确定性的字符串流水线：转小写去空白 → 截掉 <code>:</code> 之后的 OpenRouter 变体后缀（<code>:free</code>、<code>:thinking</code>、<code>:nitro</code>）→ 把 <code>(high)</code>、<code>[thinking]</code> 这类括号装饰替换成连字符 → 有 <code>/</code> 时只取最后一段（<code>openai/gpt-4o</code> 变成 <code>gpt-4o</code>）→ 把空格、下划线、点统一成连字符并合并连续的连字符 → 去掉开头的厂商前缀（<code>openai-</code>、<code>google-</code>、<code>anthropic-</code> 等）→ 进入 <code>_strip_suffixes()</code> 循环剥离。</p>
<p><code>_strip_suffixes()</code> 的核心是「反复剥到没有规则命中为止」，因为真实名字经常叠着多层修饰，比如 <code>gpt-4-1106-preview</code> 要先把日期和 <code>-preview</code> 都剥掉。它处理三类东西：日期（<code>[-@]YYYY-MM-DD</code>、<code>YYYYMMDD</code>、纯 8 位数字、<code>gpt-4-1106</code> 这种 MMDD、<code>mistral-large-2411</code> 这种 YYMM、<code>command-r-08-2024</code> 这种 MM-YYYY）；装饰与量化后缀（<code>latest</code>、<code>thinking</code>、<code>non-thinking</code>、<code>reasoning</code>、<code>think</code>、<code>high</code>、<code>medium</code>、<code>low</code>、<code>minimal</code>、<code>xhigh</code>、<code>extra-high</code>、<code>fp8</code>、<code>fp16</code>、<code>bf16</code>、<code>int4</code>、<code>int8</code>、<code>awq</code>、<code>gguf</code>、<code>qat</code>）；以及 <code>-instruct</code> / <code>-it</code>，但只在 <code>-70b</code>、<code>-8b</code> 这类参数量后面才剥，避免误伤其他名字。</p>
<p>剥完之后是一组厂商别名规则：<code>chatgpt-</code> 改写成 <code>gpt-</code>；某些榜单直接写 <code>4o</code> 或 <code>4o-mini</code>，补成 <code>gpt-4o</code>；Claude 统一成 <code>claude-&lt;tier&gt;-&lt;版本&gt;</code>，所以 <code>claude-3-5-sonnet-20241022</code> 和 <code>claude-sonnet-4-5</code>、<code>opus-4-1</code> 都能落到同一套命名；<code>qwen-2-5</code> 合并成 <code>qwen2-5</code>；<code>gemini</code> 系列的日期与 <code>-preview</code>/<code>-exp</code> 视为同一模型家族；以 <code>-max</code> 结尾的推理档只对 <code>claude / gpt / gemini</code> 等家族剥离，<code>qwen-max</code> 这种真实型号保持不动。厂商识别用一张有序的正则表，例如 <code>claude</code> → Anthropic、<code>deepseek</code> → DeepSeek、<code>qwen|qwq|qvq|codeqwen|wan-</code> → 阿里通义，命中不了归为 <code>Other</code>。展示名 <code>pretty_name()</code> 则把 <code>claude-sonnet-3-5</code> 还原成「Claude Sonnet 3.5」这样可读的写法。</p>
<p>两个边界情况值得一提。Epoch AI 的 CSV 里同一个模型会以 <code>Model_version</code> 加推理档位出现（如 <code>xxx_high</code>、<code>xxx_max</code>），适配器先用 <code>_base_model()</code> 把 <code>_</code> 后面的档位摘掉，再交给归一化；而匿名代号（Design Arena 这类盲测榜上厂商是 <code>Other</code>、且 <code>model_id</code> 完全由小写字母组成）在 <code>_prepare_rows()</code> 里直接丢弃。</p>

<h3>二、去重、排名与百分位</h3>
<p>去重发生在两个层面。入库前，<code>_prepare_rows()</code> 以 <code>(category, model_id)</code> 为键保留 <code>score</code> 最大的一条——同一模型在多个配置、多个 Agent 下的成绩只认最高分；排名用「并列同名次」的竞争排名：按分数降序，分数与前一名相同的行直接复用前一个 <code>rank</code>。构建榜单时，<code>build_boards()</code> 会再按 <code>model_id</code> 取一次最大值，保证同一 <code>(source, category)</code> 下每个模型只有一行。</p>
<p>真正用于打分的是榜内百分位，而不是原始分。原因很直接：百分制、Elo、指数三种量纲无法相加，甚至同为百分制，不同榜的难度分布也差别巨大。公式是：</p>
<blockquote>percentile = 100 × (n − avg_rank) / (n − 1)</blockquote>
<p>其中 <code>n</code> 是该子榜去重后的模型数，<code>avg_rank</code> 是并列名次区间的平均值——如果第 3、4、5 名分数相同，就都按第 4 名计算百分位，于是三行得到同一个百分位。只有一个模型的榜直接给 100.0；<code>n == 0</code> 时该榜视为无数据。这样一来，第 1 名永远是 100，最后一名永远是 0，中间模型的排序信息被完整保留。</p>

<h3>三、新鲜度衰减</h3>
<p>每个数据源在 <code>sources.last_updated</code> 里记录了最近一次成功入库的时间，<code>_freshness_factor()</code> 把它折算成一个权重系数：距今不超过 3 天为 1.0，不超过 14 天为 0.95，更早为 0.88；时间缺失或解析失败时取 0.9。<code>_evaluate_profile()</code> 里每个权重项的有效权重是 <code>w.weight × b.freshness</code>，也就是说一个两周没更新过的榜单，说话的分量会被整体压低，而且因为分母 <code>total_eff</code> 也同步变小，它不会额外稀释其他榜单。</p>

<h3>四、任务画像与综合分</h3>
<p>画像定义在 <code>app/profiles.py</code> 的 <code>TASK_PROFILES</code> 里，每个 <code>Weight(source, category, weight, label)</code> 指向某个源的某个子榜。以「编程开发」为例：SWE-bench Verified 0.18、SWE-rebench 0.14、LiveBench 编程 0.14、LiveCodeBench 0.12、Terminal-Bench 0.10、AA 编程 Agent 指数 0.10、DeepSWE 0.08、FrontierCode 0.08、Design Arena 全栈 Agent 0.06；「3D 建模」把 0.55 押在 Design Arena 3D 上；「写作表达」有 0.70 在 EQ-Bench 写作 Elo 上；「通用推理」则由 LiveBench Reasoning 0.25、GPQA Diamond 0.20、AA 智能指数 0.20、ARC-AGI-2 0.15、FrontierMath 0.12、ArXivMath 0.08 组成。</p>
<p>给一个模型打分时，遍历画像里所有「当前有数据」的榜单：<code>sum += eff × percentile</code>，<code>covered += eff</code>；最终</p>
<blockquote>avg_pct = sum / covered<br>coverage = covered / total_eff<br>final = avg_pct × (0.70 + 0.30 × coverage)</blockquote>
<p>这里的 <code>coverage</code> 是「该模型命中的有效权重 / 所有可用榜单的有效权重」，而不是相对画像总权重的覆盖率——后者是响应里的 <code>board_weight_coverage</code>，反映当前有多少画像权重真正有数据支撑。这样拆开的好处是：只在一个榜上出现的模型，<code>coverage</code> 必然偏低，最高只能拿到 <code>avg_pct × 1.0</code> 的 70% 左右，不会掀翻在多个榜上都稳定靠前的模型；但 0.30 的保底系数又保证单榜冠军仍然能排进候选列表，而不会直接消失。排序键是 <code>(-score, -coverage, model_name)</code>，同分时优先覆盖更广的模型。</p>
<p>可解释性也来自同一份中间结果。每个模型在聚合时都会留下 <code>signals</code>，包含来源名、子榜名、百分位、原始分、名次、该榜总数，以及按画像总权重归一化后的 <code>weight</code>。理由字符串取 <code>percentile × weight</code> 最高的前三条，格式形如「SWE-bench·SWE-bench Verified 第 3/45 名（72.4%）」；如果最强的那条信号百分位不低于 95，还会追加一句「在其最强榜单中处于前 N% 水平」（N 取 <code>max(1, round(100 − percentile))</code>）。</p>

<h3>五、失败降级：一个源挂了，整个站不能挂</h3>
<p>整条链路对失败的处理是分层的。最底层，<code>FetchContext.get()</code> 捕获 <code>httpx.HTTPError</code> 并抛出带 URL 的 <code>SourceError</code>；适配器层允许局部失败，比如 Design Arena 用 <code>asyncio.gather(..., return_exceptions=True)</code> 并发抓 11 个分类，单个分类最多重试 3 次（每次间隔 1、2、3 秒），失败分类记日志，其他分类照常返回，只有全部失败才抛错；MathArena、Terminal-Bench 也是同样的思路（前者按分类收集异常，后者按版本回退）。</p>
<p>再往上一层，<code>refresh_source()</code> 用 <code>asyncio.wait_for(src.fetch(ctx), timeout=150)</code> 给单个源设 150 秒硬超时，解析结果为空也会被当作失败（「解析结果为空（数据格式可能已变更）」）。任何异常都会被记到 <code>sources.last_status = 'error'</code> 与 <code>last_error</code>，返回值里带上旧的 <code>cached_count</code>，旧数据一行不动。停用的源标 <code>disabled</code>，声明需要代理但没配代理的源标 <code>skipped</code>，都不会被当作错误。全量刷新用容量为 4 的信号量限流，避免 10 个源同时打满网络。</p>
<p>入库这一步保证了「部分成功」不会变成「部分丢失」：<code>replace_entries()</code> 只删除新数据中出现过的 <code>category</code>，再批量插入；某条子榜这次没抓到，它的旧行就继续留在表里。最后在前端，失败源的错误文本会直接显示在卡片上，缺失的榜单在推荐页以「待启用」chip 列出，提示用户去「数据源与设置」查看。</p>

<h3>六、调度：15 秒 tick 与防重入</h3>
<p>调度器没有用外部定时库，而是应用启动时（FastAPI 的 <code>lifespan</code>）创建一个常驻协程：每 15 秒醒来一次，读 <code>settings.last_refresh_at</code>，与 <code>refresh_minutes × 60</code> 比较，到点就调用一次全量刷新。所有刷新入口——定时、点击「立即刷新」、刷新单个源——最终都走 <code>RefreshManager.run_all()</code>，内部由 <code>asyncio.Lock</code> 串行化，所以手动刷新撞上定时刷新时，后来的那个会等前一个结束，不会并发写库；等待期间它也会通过 <code>busy</code> 标志反馈给 <code>/api/meta</code>，前端据此展示「刷新中…」。<code>last_refresh_at</code> 只在全量刷新时更新，单源刷新不会重置定时器的节拍。循环体里 <code>CancelledError</code> 直接向上抛，其他异常只记日志然后继续下一轮，保证后台任务不会因为一次网络抖动而退出。</p>

<h2>代码讲解</h2>

<h3>1. 契约与注册表：base.py + registry.py</h3>
<p>先看数据源契约。<code>Entry</code> 是所有适配器的唯一输出；<code>FetchContext</code> 封装 httpx 客户端，默认超时 30 秒，只有显式 <code>use_proxy=True</code> 时才带上代理；<code>BaseSource</code> 定义元数据和异步 <code>fetch</code>。注意这里的 <code>AsyncClient</code> 是每次调用新建的，适配器拿到的是「一次请求」的语义，而不是共享连接池。</p>
<pre><code class="language-python"># app/sources/base.py
@dataclass
class Entry:
    category: str
    category_label: str
    model: str
    score: float
    score_unit: str = "percent"  # percent | elo | index | usd
    meta: dict[str, Any] = field(default_factory=dict)

@dataclass
class FetchContext:
    proxy: str = ""

    async def get(self, url: str, *, use_proxy: bool = False,
                  headers: dict[str, str] | None = None, timeout: float = 30.0):
        proxy = (self.proxy.strip() or None) if use_proxy else None
        try:
            async with httpx.AsyncClient(proxy=proxy, follow_redirects=True, timeout=timeout,
                    headers={"User-Agent": USER_AGENT, "Accept": "*/*", **(headers or {})}) as client:
                resp = await client.get(url)
                resp.raise_for_status()
                return resp
        except httpx.HTTPError as exc:
            raise SourceError(f"GET {url} 失败: {exc}") from exc

class BaseSource:
    id: str = ""
    name: str = ""
    homepage: str = ""
    description: str = ""
    requires_proxy: bool = False

    async def fetch(self, ctx: FetchContext) -&gt; list[Entry]:
        raise NotImplementedError

# app/sources/registry.py
ALL_SOURCES: list[BaseSource] = [
    LiveBenchSource(), SWEBenchSource(), LiveCodeBenchSource(), SWERebenchSource(),
    DesignArenaSource(), EQBenchSource(), TerminalBenchSource(), MathArenaSource(),
    EpochAISource(), OpenRouterSource(),
]</code></pre>
<p>注册表就是一个模块级列表。应用启动时 <code>init_sources()</code> 遍历 <code>ALL_SOURCES</code>，把每个实例的 <code>meta()</code> 写进 <code>sources</code> 表——<code>ON CONFLICT(id) DO UPDATE</code>，只刷新名称、主页、描述、是否需要代理，不会覆盖用户的 <code>enabled</code> 开关和上次状态。</p>

<h3>2. 适配器示例一：SWE-bench 的页面内嵌 JSON</h3>
<p>SWE-bench 官网把数据放在 <code>&lt;script type="application/json" id="leaderboard-data"&gt;</code> 里。适配器先用正则把这段 JSON 抠出来，再按榜名映射成四个 category；模型名优先取 <code>tags</code> 里 <code>Model: </code> 前缀的值，因为它比 <code>model_display</code> 更干净；<code>resolved</code> 不是数值的条目（例如缺测）直接跳过。</p>
<pre><code class="language-python"># app/sources/swebench.py
BOARDS = {
    "Verified": ("verified", "SWE-bench Verified"),
    "Lite": ("lite", "SWE-bench Lite"),
    "Multimodal": ("multimodal", "SWE-bench Multimodal"),
    "Multilingual": ("multilingual", "SWE-bench Multilingual"),
}
_DATA_RE = re.compile(r'&lt;script type="application/json" id="leaderboard-data"&gt;(.*?)&lt;/script&gt;', re.S)

class SWEBenchSource(BaseSource):
    id = "swebench"
    # ... name / homepage / description / requires_proxy = False

    async def fetch(self, ctx: FetchContext) -&gt; list[Entry]:
        resp = await ctx.get("https://www.swebench.com/", timeout=150)
        m = _DATA_RE.search(resp.text)
        if not m:
            raise SourceError("SWE-bench: 页面中未找到 leaderboard-data 数据块")
        try:
            data = json.loads(m.group(1))
        except json.JSONDecodeError as exc:
            raise SourceError(f"SWE-bench: leaderboard-data 解析失败: {exc}") from exc

        entries: list[Entry] = []
        for board in data if isinstance(data, list) else []:
            mapped = BOARDS.get(board.get("name"))
            if not mapped:
                continue
            cat, label = mapped
            for r in board.get("results") or []:
                score = r.get("resolved")
                if not isinstance(score, (int, float)):
                    continue
                model = ""
                for tag in r.get("tags") or []:
                    if isinstance(tag, str) and tag.startswith("Model: "):
                        model = tag[len("Model: "):].strip()
                        break
                if not model:
                    model = (r.get("model_display") or r.get("name") or "").strip()
                if not model:
                    continue
                entries.append(Entry(
                    cat, label, model, float(score), "percent",
                    {"agent": r.get("agent"), "date": r.get("date"), "entry": r.get("name")},
                ))
        return entries</code></pre>

<h3>3. 适配器示例二：Design Arena 的并发与重试</h3>
<p>Design Arena 有 11 个子榜，每个子榜一个接口。适配器用容量为 3 的信号量限制并发，<code>gather</code> 时打开 <code>return_exceptions=True</code>；单个分类内部对网络抖动最多重试 3 次，退避间隔是 <code>1.0 + attempt</code> 秒。只要有一个分类拿到数据，<code>fetch</code> 就正常返回；失败分类只记一条 warning，不会连累其他分类。这正是「子榜级降级」能落地的前提。</p>
<pre><code class="language-python"># app/sources/designarena.py
API_URL = "https://designarena.ai/api/leaderboard?arenaType={arena}&amp;category={category}"
MAX_PARALLEL = 3

class DesignArenaSource(BaseSource):
    id = "designarena"
    # ... 元数据略

    async def fetch(self, ctx: FetchContext) -&gt; list[Entry]:
        sem = asyncio.Semaphore(MAX_PARALLEL)

        async def run(cat):
            async with sem:
                return await self._fetch_category(ctx, *cat)

        results = await asyncio.gather(*(run(c) for c in CATEGORIES), return_exceptions=True)
        entries: list[Entry] = []
        errors: list[str] = []
        for cat, res in zip(CATEGORIES, results):
            if isinstance(res, Exception):
                errors.append(f"{cat[0]}: {res}")
            else:
                entries.extend(res)
        if errors:
            log.warning("Design Arena 部分分类失败: %s", "; ".join(errors)[:400])
        if not entries:
            raise SourceError("Design Arena: 所有分类均未获取到数据 " + "; ".join(errors)[:300])
        return entries

    # _fetch_category 内部：最多 3 次尝试，失败后退避 1s / 2s / 3s
    # for attempt in range(3):
    #     try:
    #         resp = await ctx.get(url, timeout=35)
    #         payload = resp.json()
    #         break
    #     except Exception as exc:
    #         last_exc = exc
    #         await asyncio.sleep(1.0 + attempt)</code></pre>

<h3>4. 归一化：后缀剥离循环</h3>
<p>下面是 <code>_strip_suffixes()</code> 的核心。外层 <code>while changed</code> 让规则可以叠加生效；日期正则用 <code>[-@]</code> 作分隔符，避免误伤版本号；<code>len(s) &gt; len(suf) + 2</code> 的约束保证不会把整个名字剥空。</p>
<pre><code class="language-python"># app/normalize.py（节选）
_DATE_PATTERNS = [
    re.compile(r"[-@](20\\d{2}-\\d{2}-\\d{2})$"),
    re.compile(r"[-@](20\\d{2}\\d{2}\\d{2})$"),
    re.compile(r"[-@](\\d{8})$"),
    re.compile(r"[-@](0[1-9]\\d{2}|1[0-2]\\d{2})$"),  # MMDD，如 gpt-4-1106
    re.compile(r"[-@](2[4-9]\\d{2})$"),              # YYMM，如 mistral-large-2411
    re.compile(r"-(0[1-9]|1[0-2])-(20\\d{2})$"),     # MM-YYYY，如 command-r-08-2024
]

def _strip_suffixes(s: str) -&gt; str:
    changed = True
    while changed:
        changed = False
        for pat in _DATE_PATTERNS:
            new = pat.sub("", s)
            if new != s and new:
                s, changed = new, True
        for suf in _DECOR_SUFFIXES:  # latest / thinking / high / fp8 / int4 / awq / gguf ...
            if s.endswith("-" + suf) and len(s) &gt; len(suf) + 2:
                s = s[: -(len(suf) + 1)]
                changed = True
        # -instruct / -it 只在 70b / 8b 这类参数量后面剥离
        new = re.sub(r"-(\\d+(?:x\\d+)?b|a\\d+b)-(instruct|it)$", r"-\\1", s)
        if new != s:
            s, changed = new, True
        # "&lt;date&gt;-preview" 与 gemini 的 -MM-DD / -preview / -exp 变体
        new = re.sub(r"-(0[1-9]\\d{2}|1[0-2]\\d{2}|2[4-9]\\d{2})-preview$", "", s)
        if new != s:
            s, changed = new, True
        if re.match(r"^gemini", s):
            new = re.sub(r"-(preview|exp)(-\\d+)?$", "", s)
            if new != s:
                s, changed = new, True
    return s</code></pre>
<p>规范化之后，<code>display_info()</code> 一次返回 <code>model_id</code>（规范名）、<code>model_name</code>（展示名）和 <code>vendor</code>（厂商标识），后续所有去重、排名、打分都以 <code>model_id</code> 为准。</p>

<h3>5. 入库前处理：过滤、去重、排名</h3>
<p><code>_prepare_rows()</code> 是适配器输出和数据库之间唯一的漏斗。它做四件事：丢弃非法条目（不是 <code>Entry</code>、模型名为空、分数不能转 <code>float</code>、<code>NaN</code>/<code>±inf</code>）；对每个名字跑 <code>display_info()</code>，厂商为 <code>Other</code> 且规范名匹配 <code>^[a-z]+$</code> 的匿名代号直接跳过；以 <code>(category, model_id)</code> 为键保留最高分；最后按 category 分组降序排序，写入并列同名次的 <code>rank</code>。</p>
<pre><code class="language-python"># app/sources/__init__.py
_CODENAME_RE = re.compile(r"^[a-z]+$")

def _prepare_rows(entries: list[Entry]) -&gt; list[dict]:
    dedup: dict[tuple[str, str], dict] = {}
    labels: dict[str, str] = {}
    for e in entries:
        if not isinstance(e, Entry) or not isinstance(e.model, str) or not e.model.strip():
            continue
        try:
            score = float(e.score)
        except (TypeError, ValueError):
            continue
        if score != score or score in (float("inf"), float("-inf")):
            continue
        cat = str(e.category).strip() or "default"
        if e.category_label:
            labels[cat] = e.category_label
        labels.setdefault(cat, cat)
        info = display_info(e.model)
        if info["vendor"] == "Other" and _CODENAME_RE.match(info["model_id"]):
            continue
        key = (cat, info["model_id"])
        row = {
            "category": cat, "category_label": labels[cat], "model_raw": e.model.strip(),
            "model_id": info["model_id"], "model_name": info["model_name"],
            "vendor": info["vendor"], "score": score, "score_unit": e.score_unit or "percent",
            "meta": json.dumps(e.meta or {}, ensure_ascii=False),
        }
        prev = dedup.get(key)
        if prev is None or score &gt; prev["score"]:
            dedup[key] = row

    rows = list(dedup.values())
    by_cat: dict[str, list[dict]] = defaultdict(list)
    for r in rows:
        by_cat[r["category"]].append(r)
    for cat, items in by_cat.items():
        items.sort(key=lambda r: -r["score"])
        prev_score: float | None = None
        prev_rank = 0
        for idx, r in enumerate(items, 1):
            r["rank"] = prev_rank if r["score"] == prev_score else idx
            prev_score, prev_rank = r["score"], r["rank"]
            r["category_label"] = labels.get(cat) or cat
    return rows</code></pre>

<h3>6. 百分位：并列取平均名次</h3>
<p><code>_board_percentiles()</code> 先按分数降序排，然后用两个指针 <code>i</code>、<code>j</code> 找出分数相同的区间 <code>[i, j]</code>，区间内平均名次是 <code>((i + 1) + (j + 1)) / 2</code>，代入公式后同一区间所有模型拿到同一个百分位。单模型榜返回 100.0，这是为了避免除零，也符合「唯一入选即第一名」的直觉。</p>
<pre><code class="language-python"># app/scoring.py
def _board_percentiles(by_model: dict[str, dict]) -&gt; dict[str, float]:
    """Map model_id -&gt; 0..100 percentile within a board (ties share average rank)."""
    n = len(by_model)
    if n == 0:
        return {}
    if n == 1:
        return {next(iter(by_model)): 100.0}
    ordered = sorted(by_model.items(), key=lambda kv: -kv[1]["score"])
    pct: dict[str, float] = {}
    i = 0
    while i &lt; n:
        j = i
        while j + 1 &lt; n and ordered[j + 1][1]["score"] == ordered[i][1]["score"]:
            j += 1
        avg_rank = (i + 1 + j + 1) / 2.0
        p = round(100.0 * (n - avg_rank) / (n - 1), 2)
        for k in range(i, j + 1):
            pct[ordered[k][0]] = p
        i = j + 1
    return pct</code></pre>

<h3>7. 新鲜度与画像打分</h3>
<p>前半段是新鲜度系数；后半段是 <code>_evaluate_profile()</code> 的核心循环。有效权重 <code>eff = w.weight * b.freshness</code> 在选取可用榜单时就已算好并放进 <code>active</code>，所以聚合阶段只需做 <code>eff × percentile</code> 的累加和 <code>covered</code> 的累加。注意 <code>total_eff</code> 是「有数据的榜单」的有效权重之和，因此缺失的榜单不会让所有人的 <code>coverage</code> 凭空变低，它只影响响应顶层的 <code>board_weight_coverage</code>。</p>
<pre><code class="language-python"># app/scoring.py
FRESH_DAYS_FULL = 3
FRESH_DAYS_LOW = 14

def _freshness_factor(updated_at: str | None, now: datetime) -&gt; float:
    if not updated_at:
        return 0.9
    try:
        dt = datetime.fromisoformat(updated_at)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        age_days = (now - dt).total_seconds() / 86400
    except ValueError:
        return 0.9
    if age_days &lt;= FRESH_DAYS_FULL:
        return 1.0
    if age_days &lt;= FRESH_DAYS_LOW:
        return 0.95
    return 0.88

# _evaluate_profile() 内
active.append((w, b, w.weight * b.freshness))          # 只收有数据的榜单
total_eff = sum(eff for _, _, eff in active)

agg: dict[str, dict[str, Any]] = {}
for w, b, eff in active:
    for mid, p in b.pct.items():
        a = agg.setdefault(mid, {"sum": 0.0, "covered": 0.0, "signals": []})
        a["sum"] += eff * p
        a["covered"] += eff
        a["signals"].append({...})                      # 来源 / 子榜 / 名次 / 原始分 / 百分位

for mid, a in agg.items():
    coverage = a["covered"] / total_eff
    avg_pct = a["sum"] / a["covered"]
    final = avg_pct * (0.70 + 0.30 * coverage)
    signals = sorted(a["signals"], key=lambda s: s["percentile"] * s["weight"], reverse=True)
    scored.append({
        "model_id": mid, "model_name": pretty_name(mid), "vendor": detect_vendor(mid),
        "score": round(final, 1), "raw_avg_percentile": round(avg_pct, 1),
        "coverage": round(coverage, 2), "boards_hit": len(signals), "signals": signals,
    })
scored.sort(key=lambda m: (-m["score"], -m["coverage"], m["model_name"]))</code></pre>

<h3>8. 按 category 原子替换</h3>
<p><code>replace_entries()</code> 在一个连接、一次提交里完成：删除「本次新数据里出现过的 category」的旧行 → <code>executemany</code> 批量插入 → 重新统计该源总条目数 → 把 <code>sources</code> 行更新为 <code>ok</code>、清空错误、写入 <code>last_updated</code>、耗时和条目数。注释里写得很清楚：只替换新 payload 里有的分类，所以某个子榜这次超时，它上一次的数据会原样保留。</p>
<pre><code class="language-python"># app/db.py
def replace_entries(source_id: str, rows: list[dict], duration_ms: int) -&gt; None:
    ts = now_iso()
    cats = sorted({r["category"] for r in rows})
    with _lock, db() as conn:
        if cats:
            marks = ",".join("?" for _ in cats)
            conn.execute(
                f"DELETE FROM entries WHERE source_id = ? AND category IN ({marks})",
                [source_id, *cats],
            )
        conn.executemany(
            """
            INSERT INTO entries(source_id, category, category_label, model_raw, model_id,
                                model_name, vendor, score, score_unit, rank, meta, updated_at)
            VALUES(:source_id, :category, :category_label, :model_raw, :model_id,
                   :model_name, :vendor, :score, :score_unit, :rank, :meta, :updated_at)
            """,
            [{**r, "source_id": source_id, "updated_at": ts} for r in rows],
        )
        total = conn.execute(
            "SELECT COUNT(*) AS c FROM entries WHERE source_id = ?", (source_id,)
        ).fetchone()["c"]
        conn.execute(
            "UPDATE sources SET last_status = 'ok', last_error = NULL, last_updated = ?, "
            "last_duration_ms = ?, entry_count = ? WHERE id = ?",
            (ts, duration_ms, total, source_id),
        )</code></pre>

<h3>9. 刷新管理器</h3>
<p><code>RefreshManager</code> 持有后台协程、互斥锁和进度字典。<code>run_all()</code> 在锁内把 <code>busy</code> 置真、重置进度、委托给 <code>refresh_all()</code>，<code>finally</code> 里复位；只有全量刷新（<code>source_id is None</code>）才写 <code>last_refresh_at</code>。<code>_loop()</code> 每 15 秒检查一次 <code>_is_due()</code>，时间字符串解析失败或缺失时视为「立刻到期」，<code>stop()</code> 取消任务并吞掉 <code>CancelledError</code>。</p>
<pre><code class="language-python"># app/scheduler.py
class RefreshManager:
    def __init__(self) -&gt; None:
        self._task: asyncio.Task | None = None
        self._lock = asyncio.Lock()
        self.busy = False
        self.progress: dict = {"running": [], "done": [], "total": 0}

    async def run_all(self, source_id: str | None = None) -&gt; list[dict]:
        async with self._lock:
            self.busy = True
            self.progress = {"running": [], "done": [], "total": 0}
            try:
                results = await refresh_all(source_id, progress=self.progress)
            finally:
                self.busy = False
                self.progress = {"running": [], "done": [], "total": 0}
            if source_id is None:
                db.set_setting("last_refresh_at", db.now_iso())
            return results

    def _is_due(self) -&gt; bool:
        last = _parse_iso(db.get_setting("last_refresh_at", ""))
        if last is None:
            return True
        elapsed = (datetime.now(timezone.utc) - last).total_seconds()
        return elapsed &gt;= db.get_refresh_minutes() * 60

    async def _loop(self) -&gt; None:
        while True:
            try:
                if self._is_due():
                    log.info("scheduled refresh starting")
                    await self.run_all()
                    log.info("scheduled refresh finished")
            except asyncio.CancelledError:
                raise
            except Exception:
                log.exception("scheduled refresh failed")
            await asyncio.sleep(15)

    def start(self) -&gt; None:
        if self._task is None or self._task.done():
            self._task = asyncio.create_task(self._loop())

manager = RefreshManager()</code></pre>

<h3>10. FastAPI 路由与生命周期</h3>
<p>路由层很薄：模型详情找不到返回 404，未知任务返回 404，<code>limit</code> 由 <code>Query(8, ge=1, le=30)</code> 约束；<code>/api/refresh</code> 是唯一的异步路由，直接 <code>await manager.run_all(source)</code>；设置接口把 <code>refresh_minutes</code> 夹在 5–1440 之间，并对代理地址做前缀校验。启动钩子用 <code>lifespan</code> 完成建表、注册数据源、拉起调度器三件事。</p>
<pre><code class="language-python"># app/main.py
@asynccontextmanager
async def lifespan(_: FastAPI):
    db.init_db()
    init_sources()
    manager.start()
    yield
    await manager.stop()

app = FastAPI(title="AI 性能排行榜", version="1.0.0", lifespan=lifespan)
app.mount("/static", StaticFiles(directory=str(config.STATIC_DIR)), name="static")

@app.get("/")
def index():
    return FileResponse(config.STATIC_DIR / "index.html")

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

<h3>11. 前端：请求封装与推荐加载</h3>
<p>前端只有一个全局 <code>state</code> 对象和一组纯函数。<code>api()</code> 统一处理非 2xx 响应并优先读取 FastAPI 的 <code>detail</code> 字段；<code>loadRecommend()</code> 用 <code>state.recLoading</code> 做节流，只有在任务、条数都匹配且不是强制刷新时才跳过加载态，请求回来后挂上 <code>_limit</code> 标记，便于下一次点击「查看更多」时判断要不要重绘。渲染时所有动态字符串都经过 <code>esc()</code> 转义，厂商颜色由名字哈希到 <code>hsl()</code> 色相生成，不依赖写死的配色表。</p>
<pre><code class="language-js">// app/static/app.js
async function api(path, options = {}) {
  const resp = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
  if (!resp.ok) {
    let msg = \`请求失败 (\${resp.status})\`;
    try {
      const data = await resp.json();
      if (data &amp;&amp; data.detail) msg = typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail);
    } catch (e) { /* ignore */ }
    throw new Error(msg);
  }
  return resp.json();
}

async function loadRecommend(force = false) {
  if (state.recLoading) return;
  state.recLoading = true;
  try {
    if (!state.rec || force || state.rec.task.id !== state.currentTask || state.rec._limit !== state.limit) {
      showRecLoading();
    }
    const data = await api(\`/api/recommend?task=\${encodeURIComponent(state.currentTask)}&amp;limit=\${state.limit}\`);
    data._limit = state.limit;
    state.rec = data;
    renderRecommend(data);
  } catch (e) {
    showRecEmpty("加载推荐失败：" + e.message);
  } finally {
    state.recLoading = false;
  }
}</code></pre>
<p>再配合 <code>boot()</code> 里的逻辑：首次打开且 <code>stats.entries === 0</code> 时启动 2 秒轮询并显示「正在首次抓取各榜单数据」；已有数据时最后还会挂一个 3 秒的 <code>/api/meta</code> 轻量轮询，用来感知其他标签页或后台调度触发的刷新，一旦发现 <code>refreshing</code> 从真变假就整体重载。整个项目从后端到前端没有任何构建工具，改一行 JS 刷新页面即可看到效果。</p>`;export{e as default};
