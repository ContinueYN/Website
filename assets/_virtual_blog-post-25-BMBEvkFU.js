const e=`<p>dsh-vscode 是一个 VS Code 扩展：侧边栏里用 iframe 嵌入 DeepSeek Harness（DSH）的 Web 界面，同时在扩展宿主里起一个只监听 <code>127.0.0.1</code> 的 MCP 服务器，把编辑器能力包装成 <code>mcp__vscode__*</code> 工具交给 DSH 调用。它坚持两条约束：不往用户的 <code>~/.dsh</code> 配置里写任何东西，也不给扩展引入任何 npm 运行时依赖——MCP 的 Streamable HTTP 传输、JSON-RPC 分发、工具注册表、两个可互换的后端全部是手写 CommonJS。这篇文章讲清楚这套桥是怎么搭起来的、为什么这么拆，以及每个环节真实的实现细节与边界。</p>

<h2>实现效果</h2>

<h3>侧边栏面板：一个 iframe 加一条状态栏</h3>
<p>安装后活动栏出现 DSH 图标（视图容器 <code>dsh-activity</code>），点开是 <code>webview</code> 类型的视图 <code>dshPanel</code>。面板本身是 <code>media/panel.html</code> 渲染的三段式布局：</p>
<ul>
<li><strong>工具栏</strong>：品牌图标 + 「⟳ 重新加载」+「↗ 在浏览器打开」+「⧉ 上下文」（把当前文件/选区复制到剪贴板）；只有在受管模式下才显示「▶ 启动」与「■ 停止」。</li>
<li><strong>主体</strong>：一个 <code>&lt;iframe&gt;</code> 直接指向 DSH Web 地址（默认 <code>http://127.0.0.1:3478</code>），带 <code>allow="clipboard-read; clipboard-write; fullscreen"</code>。实例没起来且处于受管模式时，iframe 上方盖一层遮罩，提示「DSH 未启动或不可达」，并给「在浏览器中打开」「启动 DSH 实例」两个按钮。</li>
<li><strong>状态栏</strong>：一个状态圆点（运行中加 <code>ok</code> 类变绿，否则保持默认的黄色，CSS 里还预留了红色的 <code>err</code> 类）、可点击的 URL、以及「桥接 :端口 · N 会话」——后两项分别来自 MCP 服务器的实际监听端口与当前活跃的 MCP 会话数。</li>
</ul>
<p>Webview 选项开了 <code>retainContextWhenHidden: true</code>，切换视图时 iframe 不被销毁，聊天上下文与页面状态得以保留。</p>

<h3>命令、菜单与设置</h3>
<table>
<thead><tr><th>命令 ID</th><th>标题</th><th>行为</th></tr></thead>
<tbody>
<tr><td><code>dsh.openPanel</code></td><td>DSH: Open DSH Panel</td><td>聚焦活动栏视图并 <code>reveal()</code> 面板</td></tr>
<tr><td><code>dsh.startInstance</code> / <code>dsh.stopInstance</code></td><td>Start / Stop DSH Instance</td><td>启动或停止受管 <code>dsh web</code> 实例并刷新面板状态</td></tr>
<tr><td><code>dsh.openInBrowser</code></td><td>DSH: Open DSH in Browser</td><td>用系统浏览器打开当前面板 URL</td></tr>
<tr><td><code>dsh.showStatus</code></td><td>DSH: Show Status</td><td>模态消息框列出模式、URL、实例 PID、MCP 端口与会话数、启动器与最近错误</td></tr>
<tr><td><code>dsh.acceptProposedChanges</code> / <code>dsh.discardProposedChanges</code></td><td>Accept / Discard Proposed Changes</td><td>应用或丢弃 <code>propose_diff</code> 暂存的全部改动</td></tr>
<tr><td><code>dsh.sendContextToChat</code></td><td>DSH: Ask DSH about Current Selection</td><td>把当前文件路径、选区起止行与选中代码拼成提示词复制到剪贴板，并打开面板</td></tr>
<tr><td><code>dsh.reloadPanel</code></td><td>DSH: Reload Panel</td><td>重新生成 Webview HTML（视图标题栏的刷新按钮）</td></tr>
</tbody>
</table>
<p><code>package.json</code> 的 <code>menus</code> 把 <code>dsh.reloadPanel</code> 与 <code>dsh.openInBrowser</code> 放到视图标题栏的 <code>navigation</code> 组，把 <code>dsh.sendContextToChat</code> 放进编辑器右键菜单（<code>editor/context</code>，<code>navigation@10</code>）。激活事件是 <code>onStartupFinished</code> 与 <code>onView:dshPanel</code>：VS Code 启动完成后扩展即激活，若不希望自动拉起实例可关掉 <code>dsh.autoStart</code> 或填写 <code>dsh.url</code> 复用已有实例。</p>
<table>
<thead><tr><th>设置</th><th>默认</th><th>含义</th></tr></thead>
<tbody>
<tr><td><code>dsh.url</code></td><td>空</td><td>覆盖面板地址；留空使用扩展自管实例</td></tr>
<tr><td><code>dsh.port</code></td><td>3478</td><td>受管实例端口，<code>0</code> 表示由系统分配</td></tr>
<tr><td><code>dsh.autoStart</code></td><td>true</td><td>启动时自动拉起受管实例（填写了 <code>dsh.url</code> 时跳过）</td></tr>
<tr><td><code>dsh.mcpPort</code></td><td>0</td><td>MCP 桥端口，<code>0</code> 由系统分配</td></tr>
<tr><td><code>dsh.profile</code></td><td>web</td><td>受管实例使用的 DSH profile</td></tr>
<tr><td><code>dsh.showTerminalCommands</code></td><td>true</td><td>把 DSH 执行的命令回显到集成终端「DSH」</td></tr>
<tr><td><code>dsh.trustCommands</code></td><td>true</td><td>关闭后每次 <code>run_command</code> 前弹出模态确认框</td></tr>
</tbody>
</table>

<h3>DSH 拿到的 12 个工具</h3>
<table>
<thead><tr><th>工具</th><th>作用</th><th>关键行为</th></tr></thead>
<tbody>
<tr><td><code>get_context</code></td><td>当前编辑器上下文</td><td>工作区根、活动文件路径/语言、光标、选区（含最多 20000 字符文本）、可见编辑器文件列表</td></tr>
<tr><td><code>get_workspace</code></td><td>工作区根目录</td><td>返回全部文件夹的绝对路径与名称</td></tr>
<tr><td><code>read_file</code></td><td>读文件</td><td>经编辑器打开文档读取，可选 0 起始的起止行；返回内容、总行数、字节数与截断标记</td></tr>
<tr><td><code>write_file</code></td><td>整文件覆盖写</td><td>已打开的文档用 <code>WorkspaceEdit</code> 替换（可 Ctrl+Z），随后落盘并定位到文件</td></tr>
<tr><td><code>edit_file</code></td><td>精确文本替换</td><td>按顺序把每处 <code>oldText</code> 的首次出现替换为 <code>newText</code>，返回命中次数</td></tr>
<tr><td><code>create_file</code></td><td>新建文件</td><td>文件已存在则报错，自动创建父目录</td></tr>
<tr><td><code>delete_file</code></td><td>删除文件/目录</td><td>路径在工作区之外时直接拒绝</td></tr>
<tr><td><code>list_dir</code></td><td>列目录</td><td>目录优先、同级按名称排序，节点上不带文件大小</td></tr>
<tr><td><code>search_files</code></td><td>全文搜索</td><td><code>findTextInFiles</code>（ripgrep），关闭大小写敏感、按正则匹配，结果上限 500，默认 100</td></tr>
<tr><td><code>run_command</code></td><td>执行 shell 命令</td><td>默认工作目录为工作区根、默认超时 120000ms，输出回显到名为「DSH」的集成终端，返回退出码与 stdout/stderr</td></tr>
<tr><td><code>reveal_file</code></td><td>打开并定位</td><td><code>preview: false</code> 且不抢焦点，行号可选</td></tr>
<tr><td><code>propose_diff</code></td><td>提议修改</td><td>打开「原文件 vs 虚拟文档」的 diff 视图，等待用户执行 Accept / Discard 命令</td></tr>
</tbody>
</table>
<p>在 DSH 对话里输入「用 mcp__vscode__ 工具列出工作区结构」或「读取当前文件，找出 bug 并修复」，模型会先 <code>get_context</code>、再按需 <code>read_file</code> / <code>edit_file</code>，大改动走 <code>propose_diff</code>。整个过程中启动的是一个独立的 <code>dsh web</code> 实例：bridge 补丁写在扩展自己的 <code>globalStorage</code> 里，用户 profile 文件零改动，会话与凭据通过继承的环境变量（同一 <code>$DSH_HOME</code>）共享，受管实例的工作目录等于 VS Code 当前工作区第一个文件夹。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>模块划分与依赖方向</h3>
<table>
<thead><tr><th>文件</th><th>角色</th><th>关键点</th></tr></thead>
<tbody>
<tr><td><code>extension.js</code></td><td>装配层</td><td><code>activate</code> 里按序创建后端 → MCP 服务器 → <code>DshManager</code> 并写补丁 → 注册虚拟文档提供器 → 注册 Webview 与 9 个命令 → 自动启动；<code>deactivate</code> 停实例与服务器</td></tr>
<tr><td><code>lib/mcp-server.js</code></td><td>协议层</td><td>依赖 <code>node:http</code> / <code>node:crypto</code>，实现 Streamable HTTP 的 JSON-RPC 子集、会话表与 SSE 保活</td></tr>
<tr><td><code>lib/tools.js</code></td><td>工具层</td><td><code>makeTools(backend)</code> 返回 12 个 <code>{name, description, inputSchema, handler}</code>，只依赖后端接口</td></tr>
<tr><td><code>lib/dsh-manager.js</code></td><td>进程层</td><td>定位 <code>dsh</code> 启动器、生成 <code>--patch</code> 覆盖层、派生子进程、解析就绪 URL、停止进程</td></tr>
<tr><td><code>lib/vscode-backend.js</code></td><td>编辑器后端</td><td>唯一 <code>require('vscode')</code> 的模块：上下文、读写、搜索、终端、diff 提案</td></tr>
<tr><td><code>lib/fs-backend.js</code></td><td>文件系统后端</td><td>与前者同接口，供无 VS Code 环境做协议与端到端测试；<code>proposeDiff</code> 明确返回不支持</td></tr>
<tr><td><code>media/panel.html</code></td><td>Webview</td><td>占位符模板 + CSP（nonce）+ iframe + 状态渲染脚本</td></tr>
<tr><td><code>scripts/</code></td><td>测试工具</td><td><code>protocol-smoke.js</code> 协议冒烟、<code>standalone.js</code> 无 VS Code 起桥、<code>verify-bridge.js</code> 通过 DSH HTTP API 端到端验证</td></tr>
</tbody>
</table>

<h3>三个核心设计决定</h3>
<ul>
<li><strong>零运行时依赖</strong>：<code>devDependencies</code> 为空，<code>lib/</code> 只用 Node 内置模块，且约定必须能在没有 VS Code 的环境里被 <code>require</code>（<code>vscode</code> 模块只出现在 <code>vscode-backend.js</code>）。好处是安装体积小、没有供应链风险，协议行为完全可控；代价是 MCP 协议里用得上的部分要自己实现并自己写冒烟测试兜底。</li>
<li><strong>后端接口把「工具定义」与「执行环境」解耦</strong>：<code>tools.js</code> 顶部注释写明了后端契约——<code>getContext</code>、<code>getWorkspace</code>、<code>resolvePath</code>、<code>readFile</code>、<code>writeFile</code>、<code>editFile</code>、<code>createFile</code>、<code>deleteFile</code>、<code>listDir</code>、<code>searchFiles</code>、<code>runCommand</code>、<code>revealFile</code>、<code>proposeDiff</code>。同一份工具注册表既能挂真实编辑器，也能挂 <code>FsBackend</code> 在命令行里跑通整条链路。</li>
<li><strong>零侵入地叠加桥</strong>：不改用户 profile，而是给 <code>dsh</code> 传一个只含 <code>insert:</code> 的 <code>--patch</code> 覆盖文件，把 <code>@deepseek-ai/dsh-mcp-client</code> 作为插件行插进去，指向本机 MCP 地址。</li>
</ul>

<h3>边界与取舍</h3>
<ul>
<li>MCP 服务器只 <code>listen(port, '127.0.0.1')</code>，不对外暴露；但响应头仍设置了 <code>Access-Control-Allow-Origin: *</code>（作者注释写明「对本地 DSH 客户端无关，仅为未来预留」）。</li>
<li>工作区边界只落在 <code>delete_file</code>：<code>write_file</code> / <code>edit_file</code> / <code>read_file</code> 对绝对路径照单全收，没有做「必须位于工作区根内」的校验。代码中也没有显式检查 <code>vscode.workspace.isTrusted</code>，信任模型依赖 VS Code 自身的扩展激活与设置。</li>
<li><code>propose_diff</code> 的提案只存在扩展宿主内存的 <code>Map</code> 里（<code>VscodeBackend.proposals</code>），重载窗口即失效；<code>acceptProposals</code> 会一次性应用所有待定文件，单个文件失败只记录在返回的字符串里，不阻断其他文件。</li>
<li>命令回显与命令执行是两条独立进程：集成终端里那条是为了「看得见」，工具返回值来自 <code>exec</code> 那条。两者可能因为 shell 差异出现细微输出差别。</li>
</ul>

<h2>原理拆解</h2>

<h3>MCP Streamable HTTP：一次会话要经过哪些往返</h3>
<p><code>@deepseek-ai/dsh-mcp-client</code> 内部用官方 MCP TypeScript SDK 客户端，它在 Streamable HTTP 传输上发出的请求序列是固定的，<code>McpServer</code> 就精确实现了这个子集：</p>
<ol>
<li><strong><code>POST /mcp</code> · <code>initialize</code></strong>：请求带 <code>protocolVersion</code>。服务器在 <code>SUPPORTED_PROTOCOL_VERSIONS</code>（<code>2024-11-05</code>、<code>2025-03-26</code>、<code>2025-06-18</code>）中匹配，命中则回显，否则回落到默认的 <code>2025-06-18</code>。同时若请求头没有有效 <code>mcp-session-id</code>，用 <code>crypto.randomUUID()</code> 新建会话登记进 <code>sessions</code>，并把新 ID 通过响应头 <code>mcp-session-id</code> 发回。响应体是 <code>{ protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo }</code>。</li>
<li><strong><code>POST /mcp</code> · <code>notifications/initialized</code></strong>：没有 <code>id</code>，属于通知，服务器回 <code>202 Accepted</code> 空体。<code>notifications/cancelled</code>、<code>notifications/roots/list_changed</code> 以及任何其他无 <code>id</code> 消息同样处理。</li>
<li><strong><code>GET /mcp</code> · SSE 流</strong>：返回 <code>text/event-stream</code>，先写 <code>: connected</code>，随后每 15 秒写一行 <code>: keep-alive</code> 注释保活；连接关闭时清理计时器与客户端集合。<code>stop()</code> 时主动 <code>end()</code> 所有 SSE 响应。</li>
<li><strong><code>GET /mcp</code> · <code>tools/list</code></strong>：返回工具名、描述与 <code>inputSchema</code>；DSH 侧据此把工具注册为 <code>mcp__vscode__&lt;name&gt;</code>。</li>
<li><strong><code>POST /mcp</code> · <code>tools/call</code></strong>：按名查找工具，执行 <code>handler(args)</code>，把返回值序列化为 <code>content: [{ type: 'text', text }]</code>，同时在 <code>structuredContent</code> 里附上原始对象；工具内部抛错时返回 <code>isError: true</code> 的文本结果，而不是 JSON-RPC 层错误。只有「未知工具」才回 JSON-RPC 错误 <code>-32602</code>。</li>
<li><strong>其余</strong>：<code>ping</code> 返回空对象；支持 JSON-RPC 批量请求（数组）；<code>resources/list</code>、<code>resources/templates/list</code>、<code>prompts/list</code>、<code>completion/complete</code> 返回空列表，避免客户端报「方法不存在」；<code>DELETE /mcp</code> 按规范回 <code>405</code>（不支持显式终止会话）；请求体上限 16MB，超限直接销毁连接；解析失败回 <code>-32700</code>，格式非法回 <code>-32600</code>，未知方法回 <code>-32601</code>，处理器异常兜底 <code>-32603</code>。</li>
</ol>
<p>为什么不用 SDK：只为了 <code>initialize</code>、<code>tools/list</code>、<code>tools/call</code>、<code>ping</code> 这几个方法就在扩展里引入一整套 SDK 依赖并不划算，而且「零依赖」是写进 CONTRIBUTING 的约定。风险是手写协议容易和客户端预期产生偏差，所以配套了 <code>scripts/protocol-smoke.js</code>：用 Node 内置 <code>fetch</code> 完整走一遍 initialize → notifications/initialized → GET SSE → tools/list → tools/call（read_file、edit_file、未知工具、ping）→ DELETE，逐条断言状态码、响应头与 JSON-RPC 形状。</p>

<h3>桥是怎么「叠」上去的：<code>--patch</code> 与 <code>insert</code></h3>
<p>受管实例的启动命令是 <code>dsh --profile web --patch &lt;globalStorage&gt;/dsh-bridge-patch.yml --port &lt;N&gt;</code>。补丁文件由 <code>DshManager.buildPatch(mcpUrl)</code> 生成，内容是一行 <code>- insert:</code> 加上一条 id 为 <code>mcp-vscode</code> 的插件行。选独立实例而不是改默认配置，是因为 web profile 的 HMR 默认关闭、而 <code>--patch</code> 覆盖层只支持 <code>insert:</code> 语法新增条目——这个组合恰好允许「在不动任何既有条目的前提下追加一个 MCP 客户端」。</p>
<p>插件行的 <code>config.serverName</code> 是 <code>vscode</code>，这就是工具前缀 <code>mcp__vscode__</code> 的来源；<code>transport</code> 为 <code>streamable-http</code>，<code>url</code> 是 <code>http://127.0.0.1:&lt;随机端口&gt;/mcp</code>。顺序上必须先启动 MCP 服务器拿到真实端口（<code>dsh.mcpPort</code> 默认 0 由系统分配），再写补丁，最后才派生实例——所以 <code>activate()</code> 里 <code>await mcpServer.start(...)</code> 在 <code>dshManager.writePatch(...)</code> 之前。</p>

<h3>找 dsh：四级定位与 Windows 的 <code>.cmd</code> 垫片</h3>
<p>扩展不能假设 <code>dsh</code> 在 PATH 里，<code>resolveLauncher()</code> 依次尝试三种命令行方式，每种都以 <code>--version</code> 探活并要求退出码 0 且输出里能匹配到 <code>×.×.×</code> 形态的版本号；成功后把尾部的 <code>--version</code> 去掉，记下 <code>{ cmd, args, version, label }</code>。三条都失败后还有一条兜底：用 PowerShell 的 <code>Get-CimInstance Win32_Process</code> 枚举命令行里同时含 <code>node|bun</code> 与 <code>dsh</code> 的进程，用正则从命令行里抠出 <code>@deepseek-ai/dsh/lib/bin.js</code> 的路径，直接以 <code>process.execPath</code> 启动它。全部失败则把 <code>lastError</code> 设为安装提示，状态命令里能看到 <code>Launcher: unresolved</code>。</p>
<p>Windows 上还有一层麻烦：npm 全局命令是 <code>.cmd</code> 垫片，用 <code>cmd.exe</code> 去 spawn 会碰到引号转义问题，且扩展宿主里 <code>process.execPath</code> 指向的是 <code>Code.exe</code> 而不是 <code>node.exe</code>。解法是 <code>resolveCommand</code> / <code>spawnCli</code> 走「拆垫片」路线：<code>where.exe</code> 找到 <code>dsh.cmd</code>，读文件内容用正则 <code>%dp0%\\\\...\\.js</code>（或绝对路径形式）拿到真实 JS 入口，再找一个真正的 <code>node.exe</code> 直接 <code>spawn(node, [script, ...args])</code>；实在找不到 node 才用 <code>process.execPath</code> 加上 <code>ELECTRON_RUN_AS_NODE=1</code> 让 Electron 以 Node 模式运行。长驻进程需要同步返回子进程句柄，所以 <code>spawnCli</code> 用同步缓存版的 <code>where.exe</code>（<code>execFileSync</code>）解析一次并缓存；一次性的 <code>runCli</code> 则用异步版本，并且 <code>execFile</code> 带超时保护。</p>

<h3>端口、就绪判定与进程清理</h3>
<ul>
<li><strong>端口选择</strong>：<code>dsh.port</code> 默认 3478，设为 0 时由系统分配。若 3478 被别的程序占用，<code>dsh web</code> 会启动失败或在日志里打印实际 URL——这也是 README 建议遇到占用时改成 0 的原因。MCP 桥端口默认就是 0，永远不冲突。</li>
<li><strong>就绪判定分两步</strong>：先监听子进程 stdout，用正则 <code>dsh web:\\s+(https?:\\/\\/\\S+)</code> 抓真实地址；30 秒内抓不到就回落到 <code>http://127.0.0.1:&lt;port || 3080&gt;</code>。拿到 URL 后 <code>waitForUrl(url, 60000)</code> 每 600ms 发一次 <code>http.get</code>，状态码 200 才算就绪，单次请求超时 2500ms；超时未就绪只记一条警告，仍把 <code>running = { url, port, pid }</code> 解析出去（界面会显示实例在跑，iframe 可能稍后才加载出来）。子进程若在就绪前退出，Promise 直接 reject「dsh web exited early」。</li>
<li><strong>停止</strong>：Windows 用 <code>taskkill /pid &lt;pid&gt; /T /F</code> 连整棵进程树杀掉；其他平台先 <code>SIGTERM</code>，2 秒后 <code>SIGKILL</code>。清空 <code>child</code> 与 <code>running</code> 后返回。扩展 <code>deactivate</code> 时同时调用 <code>dshManager.stopInstance()</code> 与 <code>mcpServer.stop()</code>，避免留下孤儿进程与挂着的 SSE 连接。</li>
<li><strong>日志</strong>：子进程 stdout/stderr 按行切分（保留半行缓冲，<code>\\r</code> 结尾兼容）写入「DSH」输出通道，stderr 行带 <code>dsh!</code> 前缀；同样的日志也用于抓取就绪 URL。</li>
</ul>

<h3>读的是编辑器缓冲区，写的是编辑器缓冲 + 磁盘</h3>
<p>所有文件读取都走 <code>vscode.workspace.openTextDocument(uri)</code> 再 <code>doc.getText()</code>，所以用户在编辑器里改了还没保存的内容，DSH 也读得到——这正是「未保存缓冲可见」的实现方式。写入则要同时照顾两件事：编辑器里的撤销栈，以及磁盘上的最终结果。</p>
<ul>
<li>已打开的文档：构造 <code>WorkspaceEdit</code>，空文档用 <code>insert</code>，非空用 <code>replace</code> 覆盖整段（<code>_fullRange</code> 计算从 0,0 到最后一行末列），<code>applyEdit</code> 成功后编辑器立即刷新且支持 Ctrl+Z。</li>
<li>没有打开的文档：直接 <code>vscode.workspace.fs.writeFile</code>（父目录不存在先 <code>createDirectory</code>）。</li>
<li>无论哪条路径，最后都会再 <code>fs.writeFile</code> 一次把内容落盘。原因是 <code>applyEdit</code> 修改的是内存里的 <code>TextDocument</code>，对隐藏/未显示的文档并不会自动保存——不做这一步，DSH 写完的文件在编辑器里看着变了、磁盘上却还是旧的，后续 <code>run_command</code> 会读到旧内容。</li>
</ul>
<p>返回对象里的 <code>revealFile(abs, 0)</code> 用 <code>showTextDocument(doc, { preview: false, preserveFocus: true })</code> 打开文件但不把焦点从 DSH 面板抢走，这样聊天窗口保持可输入。</p>

<h3>Diff 提案：一个 Map、一个虚拟文档 scheme、一条 diff 命令</h3>
<p><code>propose_diff</code> 不改文件，它做三件事：把 <code>abs -&gt; newContent</code> 存进 <code>this.proposals</code>；构造虚拟 URI <code>dsh-proposed:&lt;encodeURIComponent(abs)&gt;</code>；执行 <code>vscode.diff</code> 对比磁盘上的原文件与虚拟文档。虚拟文档的内容由扩展在 <code>activate</code> 时注册的 <code>TextDocumentContentProvider</code>（scheme 为 <code>dsh-proposed</code>）提供：把 URI 路径去掉前导斜杠并 <code>decodeURIComponent</code> 还原成绝对路径，查 <code>backend.proposals</code>，查不到就返回一行占位注释。</p>
<p>用户在 diff 编辑器里看到的是只读的提议版；确认后执行 <code>DSH: Accept Proposed Changes</code>，<code>acceptProposals()</code> 遍历 <code>proposals</code> 逐个调用 <code>writeFile(abs, content, true)</code>——注意这走的正是前面那套「WorkspaceEdit + 落盘」路径，所以接受提案本身也是可撤销的编辑器编辑。全部处理完清空 Map；<code>discardProposals()</code> 只清空 Map。因为提案保存在扩展宿主的内存中，窗口重载或扩展重启后待定提案会丢失，这是有意的简化。</p>

<h3>命令执行：为什么要「双通道」</h3>
<p><code>run_command</code> 先过 <code>trustCommands</code> 开关：设为 <code>false</code> 时弹出模态警告框列出命令前 200 个字符，用户选「允许运行」才继续，否则返回 <code>exitCode: -1</code> 与 <code>error: 'command rejected by user'</code>。通过后：</p>
<ul>
<li><strong>可见性通道</strong>：找名为 <code>DSH</code> 的集成终端，没有就用工作目录 <code>createTerminal</code>，<code>show(true)</code> 后 <code>sendText</code> 一条 <code>cd /d "工作目录" &amp; 命令</code>（Windows）或 <code>cd '工作目录' &amp;&amp; 命令</code>（POSIX），让命令在用户眼前执行、历史可查。路径含空格时会加引号，这一步整体包在 <code>try/catch</code> 里，失败不影响主流程。</li>
<li><strong>结果通道</strong>：<code>child_process.exec</code> 以工作区根（或解析后的 <code>cwd</code>）为工作目录再跑一次，<code>timeout</code> 默认 120000ms、<code>maxBuffer</code> 10MB、<code>windowsHide: true</code>，回调里把 <code>exitCode</code>、<code>stdout</code>、<code>stderr</code> 与可能的 <code>error</code> 直接返回给 DSH。</li>
</ul>
<p>两条通道各司其职：终端负责「人看得见」，<code>exec</code> 负责「模型拿得到完整输出」。代价是同一条命令实际执行了两次（终端一次、exec 一次），对于有副作用的命令并不理想——如果未来要收敛，可以让终端写结果也可读的日志并在 exec 侧复用，但那会失去 <code>exec</code> 的 <code>maxBuffer</code> 与返回码保证，目前保留了简单可靠的写法。</p>

<h3>Webview 与 iframe：nonce、CSP 与消息桥</h3>
<p><code>DshPanelProvider._html()</code> 在扩展宿主里读 <code>media/panel.html</code>，把占位符替换成实际值后整体赋给 <code>webview.html</code>：<code>__NONCE__</code>（32 位随机串）、<code>__DSH_URL__</code>、<code>__MEDIA_ROOT__</code>、<code>__ICON__</code>，以及 <code>__INIT_MODE__</code>、<code>__INIT_RUNNING__</code>、<code>__INIT_MCP_PORT__</code>、<code>__INIT_SESSIONS__</code> 四个初始状态。<code>__DSH_URL__</code>、<code>__MEDIA_ROOT__</code>、<code>__ICON__</code> 三个字符串用 <code>escapeHtml</code> 转义后再注入，四个初始状态值只可能是固定枚举或数字。CSP 是 <code>default-src 'none'</code>，<code>script-src</code> 同时写了 <code>'nonce-__NONCE__'</code> 与 <code>'unsafe-inline'</code>（按规范存在 nonce 时后者被浏览器忽略，等于只放行带 nonce 的脚本），<code>frame-src</code> 放行 <code>http://127.0.0.1:*</code> 与 https，<code>connect-src</code> 额外允许 ws/wss。iframe 加载的是另一个源的页面，Webview 内脚本拿不到它的 DOM，所以扩展与 DSH 页面之间没有任何脚本级耦合——刷新靠重新给 <code>frame.src</code> 赋值，交互全部留在 iframe 内部。</p>
<p>消息桥是双向的、但很薄：页面脚本用 <code>acquireVsCodeApi()</code> 向扩展发 <code>{ type: 'ready' | 'openBrowser' | 'reload' | 'start' | 'stop' | 'copyContext' }</code>；扩展在 <code>_onMessage</code> 里 switch 分发，并在实例/会话状态变化时用 <code>postMessage({ type: 'status', data })</code> 推给页面，页面 <code>render()</code> 据此更新圆点、文案、按钮可见性与遮罩。MCP 服务器的 <code>onSessionChange</code> 回调也接到 <code>postStatus()</code>，所以「N 会话」是实时的。</p>

<h2>代码讲解</h2>

<h3>1. <code>extension.js</code>：三件事的装配顺序</h3>
<p><code>activate()</code> 的前两步决定了后面所有环节的因果：先建后端，再建 MCP 服务器并 <code>await start()</code> 拿到系统分配的真实端口，然后用这个端口构造补丁并写入 <code>context.globalStorageUri.fsPath</code>。第 3 步注册 <code>dsh-proposed</code> 虚拟文档提供器，第 4 步注册 Webview 提供器，第 5 步注册命令，第 6 步按配置自动启动实例。</p>
<pre><code class="language-js">backend = new VscodeBackend(vscode, {
  showTerminalCommands: cfg().get('showTerminalCommands', true),
  trustCommands: cfg().get('trustCommands', true),
});
mcpServer = new McpServer({
  tools: makeTools(backend),
  serverInfo: { name: 'dsh-vscode', version: '0.1.0' },
  log,
  onSessionChange: () =&gt; { if (panelProvider) panelProvider.postStatus(); },
});
const mcpPort = await mcpServer.start(cfg().get('mcpPort', 0));

dshManager = new DshManager({
  log,
  storagePath: context.globalStorageUri.fsPath,
  profile: cfg().get('profile', 'web'),
});
dshManager.writePatch(\`http://127.0.0.1:\${mcpPort}/mcp\`);</code></pre>
<p>自动启动只在 <code>dsh.url</code> 为空且 <code>dsh.autoStart</code> 为真时发生，失败也只弹警告并把错误写进日志，不阻塞 VS Code 启动。<code>panelUrl()</code> 的优先级是：用户填写的 <code>dsh.url</code> &gt; 受管实例的实际 <code>running.url</code> &gt; <code>http://127.0.0.1:\${port || 3478}</code>，所以即使实例还没起来，iframe 也会先指向预期地址，实例就绪后 Webview 收到的状态消息会触发 <code>setUrl</code> 把地址收敛到真实值。</p>

<h3>2. 桥的补丁文件长什么样</h3>
<p><code>buildPatch(mcpUrl)</code> 拼出来的文件（写盘时 <code>url</code> 是实际端口）就是下面这段 YAML，可以直观看出「覆盖层只做追加」：</p>
<pre><code class="language-yaml"># Generated by the "DSH for VS Code" extension — do not edit manually.
# Overlay passed to: dsh --profile web --patch &lt;this file&gt; web
# Attaches the VS Code MCP bridge (tools appear in DSH as mcp__vscode__*).
# The \`insert\` form is the include-plugin patch dialect for adding rows.
- insert:
  - id: mcp-vscode
    name: '@deepseek-ai/dsh-mcp-client'
    config:
      serverName: vscode
      transport: streamable-http
      url: 'http://127.0.0.1:53421/mcp'</code></pre>
<p>它被写到 <code>path.join(storagePath, 'dsh-bridge-patch.yml')</code>，<code>writePatch</code> 先 <code>fs.mkdirSync(..., { recursive: true })</code> 再写文件，并把路径记到 <code>this.patchPath</code>；<code>startInstance</code> 若发现 <code>patchPath</code> 为空会直接抛错，保证「先写补丁、再派生」的时序不被破坏。</p>

<h3>3. <code>resolveLauncher</code>：三级 CLI 尝试 + 运行中进程兜底</h3>
<p>每级尝试都用 15 秒超时的 <code>runCli</code> 跑 <code>--version</code>，输出取 <code>stdout + stderr</code> 合并（因为 <code>npx</code> 会把安装提示打到 stderr），版本号用 <code>/(^|\\s)\\d+\\.\\d+\\.\\d+/</code> 匹配。成功后用 <code>args.slice(0, -1)</code> 去掉 <code>--version</code>，留下真正的启动前缀参数——这就是为什么后面 <code>startInstance</code> 可以直接 <code>launcher.args.concat(args)</code>。</p>
<pre><code class="language-js">const attempts = [
  { cmd: 'dsh', args: ['--version'], label: 'dsh (PATH)' },
  { cmd: 'npx', args: ['--no-install', '@deepseek-ai/dsh', '--version'], label: 'npx cache' },
  { cmd: 'npx', args: ['--yes', '@deepseek-ai/dsh', '--version'], label: 'npx (download)' },
];
for (const a of attempts) {
  this.log('info', \`launcher attempt: \${a.label}\`);
  const r = await runCli(a.cmd, a.args, { timeout: 15000 });
  const out = (r.stdout + r.stderr).trim();
  if (r.code === 0 &amp;&amp; /(^|\\s)\\d+\\.\\d+\\.\\d+/.test(out)) {
    this.launcher = { cmd: a.cmd, args: a.args.slice(0, -1), version: out.split('\\n')[0], label: a.label };
    return this.launcher;
  }
}

const found = await this.findRunningDsh();
for (const p of found) {
  const m = /(?:node|bun)(?:\\\\.exe)?["']?\\s+([^"]*@deepseek-ai[\\\\/]dsh[\\\\/]lib[\\\\/]bin\\.js)/i.exec(p.commandLine);
  if (m) {
    this.launcher = { cmd: process.execPath, args: [m[1]], version: 'from running process', label: 'running dsh process' };
    return this.launcher;
  }
}</code></pre>
<p>兜底分支很有意思：它复用的是正在运行的 <code>dsh web</code> 进程的命令行里找到的 <code>bin.js</code> 路径，用 <code>process.execPath</code>（在扩展宿主里即 Electron）启动。这在「npx 缓存被清但用户已经开着一个 dsh web」时能救回来；如果连这个路径都不是 Node 能执行的（例如用户跑的是其他打包产物），就只得报 <code>lastError</code>。</p>

<h3>4. <code>mcp-server.js</code>：会话建立与工具调用的核心分支</h3>
<p>所有 JSON-RPC 消息都汇入 <code>_processOne(message, req, sessionId)</code>，它返回响应对象或 <code>null</code>（表示通知）。<code>initialize</code> 是唯一会创建会话的分支：协商协议版本、按需登记会话、把新会话 ID 放进返回值的 <code>__sessionId</code> 字段，由 <code>_json()</code> 取出放入响应头再还原载荷。下面把两个最关键的分支合并在一起（省略了日志与 <code>tools/list</code> 分支）：</p>
<pre><code class="language-js">if (method === 'initialize') {
  const requested = message.params &amp;&amp; message.params.protocolVersion;
  const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.has(requested) ? requested : DEFAULT_PROTOCOL_VERSION;
  let sid = sessionId;
  if (!sid || !this.sessions.has(sid)) {
    sid = crypto.randomUUID();
    this.sessions.set(sid, { createdAt: Date.now(), userAgent: (req.headers['user-agent'] || '').slice(0, 200) });
    this._emitSessionChange();
  }
  return { __sessionId: sid, message: rpcResult(id, {
    protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: this.serverInfo }) };
}

if (method === 'tools/call') {
  const name = message.params &amp;&amp; message.params.name;
  const args = (message.params &amp;&amp; message.params.arguments) || {};
  const tool = this.tools.find((t) =&gt; t.name === name);
  if (!tool) {
    return rpcError(id, -32602, \`Unknown tool: \${String(name)}\`);
  }
  try {
    const out = await tool.handler(args);
    return rpcResult(id, {
      content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }],
      isError: false,
      structuredContent: typeof out === 'object' &amp;&amp; out !== null ? out : undefined,
    });
  } catch (err) {
    return rpcResult(id, { content: [{ type: 'text', text: \`Error in \${name}: \${err.message || String(err)}\` }], isError: true });
  }
}</code></pre>
<p>两个细节值得注意。其一，<code>tools/call</code> 的错误分两类：工具业务失败（文件不存在、oldText 没找到）包装成 <code>isError: true</code> 的 content，模型能读到错误文本并自我纠正；协议级错误（未知工具）才回 JSON-RPC error。<code>content[0].text</code> 与 <code>structuredContent</code> 同时给出，既照顾只读文本的客户端，也保留结构化数据。其二，<code>_json()</code> 是在 <code>_handleIncoming</code> 里统一调用的，批量请求时每条消息各自返回，全是通知则整体回 202。</p>

<h3>5. <code>tools.js</code>：Schema 与 handler 的对应关系</h3>
<p>每个工具都是一个四元组，<code>inputSchema</code> 是标准的 JSON Schema（含 <code>additionalProperties: false</code>），handler 只做三件事：用 <code>backend.resolvePath</code> 归一化路径、调用后端、把结果整理成稳定形状。以 <code>edit_file</code> 为例：</p>
<pre><code class="language-js">tool(
  'edit_file',
  "Apply precise text replacements to a file in the VS Code workspace (like Claude Code's edit). Provide one or more edits; each replaces the first occurrence of oldText with newText. Prefer over write_file for small targeted changes.",
  {
    type: 'object',
    properties: {
      path: { type: 'string', description: 'File path, relative to the workspace root or absolute.' },
      edits: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            oldText: { type: 'string', description: 'Exact existing text to replace (must appear at least once).' },
            newText: { type: 'string', description: 'Replacement text.' },
          },
          required: ['oldText', 'newText'],
          additionalProperties: false,
        },
        minItems: 1,
      },
    },
    required: ['path', 'edits'],
    additionalProperties: false,
  },
  async (args) =&gt; {
    const abs = backend.resolvePath(args.path);
    return backend.editFile(abs, args.edits);
  }
)</code></pre>
<p>描述的写法明显是给模型看的提示词：<code>edit_file</code> 的描述里直接建议「小改动优先用它而不是 write_file」，<code>propose_diff</code> 的描述里告诉模型「这是一个需要用户确认的大改动入口」，<code>get_context</code> 的描述里提示「当用户说『当前文件』『选区』时先调这个」。这比在扩展里硬编码决策逻辑更灵活，也不占用扩展侧的状态。</p>

<h3>6. <code>vscode-backend.js</code>：<code>editFile</code> 的顺序替换</h3>
<p>多段替换不能各算各的偏移，实现上维护了一个「演进的文本」<code>next</code> 与游标 <code>cursor</code>：每次在 <code>next</code> 里从 <code>cursor</code> 之后找 <code>oldText</code>，命中后用 <code>doc.positionAt</code> 把偏移换算成行列并写入 <code>WorkspaceEdit</code>，再同步更新 <code>next</code> 与游标。找不到任何一段就整体抛错，保证调用方知道这次编辑没有生效：</p>
<pre><code class="language-js">async editFile(abs, edits) {
  const doc = await this._openDoc(abs);
  const full = doc.getText();
  const edit = new this.vscode.WorkspaceEdit();
  let applied = 0;
  let cursor = 0;
  let next = full;
  for (const e of edits) {
    const at = next.indexOf(e.oldText, cursor);
    if (at === -1) {
      throw new Error(\`edit failed in \${abs}: oldText not found — \${JSON.stringify(String(e.oldText).slice(0, 120))}\`);
    }
    const startPos = doc.positionAt(at);
    const endPos = doc.positionAt(at + e.oldText.length);
    edit.replace(doc.uri, new this.vscode.Range(startPos, endPos), e.newText);
    next = next.slice(0, at) + e.newText + next.slice(at + e.oldText.length);
    cursor = at + e.oldText.length;
    applied += 1;
  }
  const ok = await this.vscode.workspace.applyEdit(edit);
  if (!ok) throw new Error(\`applyEdit failed for \${abs}\`);
  await this.vscode.workspace.fs.writeFile(this.vscode.Uri.file(abs), Buffer.from(next, 'utf8'));
  await this.revealFile(abs, 0);
  return { ok: true, path: abs, applied };
}</code></pre>
<p>这里要坦白一个实现上的边界：<code>at</code> 是在修改后的 <code>next</code> 里找到的偏移，而 <code>doc.positionAt</code> 是按原始文档 <code>full</code> 换算的。当一次调用里的多段编辑长度不等时，后续段的行列可能发生漂移。实践里模型给出的多段编辑往往是零散小替换、且一次只改一处为主，所以没有立刻暴露；要彻底修掉，需要维护「原文档偏移 → 新文档偏移」的映射表，而不是直接拿 <code>next</code> 的下标去查 <code>doc.positionAt</code>。另外，<code>editFile</code> 与 <code>writeFile</code> 在 <code>applyEdit</code> 之后都会补一次 <code>fs.writeFile</code>，原因在原理部分已经说明：隐藏文档的 <code>applyEdit</code> 不会自动落盘。</p>

<h3>7. <code>propose_diff</code> 与 <code>acceptProposals</code></h3>
<p><code>proposeDiff</code> 先用 <code>fs.readFile</code> 取磁盘上的原文（读不到就用空 <code>Buffer</code>，相当于提议新建），记录提案、拼出虚拟 URI，再调用内建命令 <code>vscode.diff</code> 以预览方式打开对比视图；<code>acceptProposals</code> 逐个把提案内容以 <code>overwrite=true</code> 写回，单个失败只把失败原因拼进返回数组，不影响其余文件：</p>
<pre><code class="language-js">async proposeDiff(abs, newContent, title) {
  let original;
  try {
    original = await this.vscode.workspace.fs.readFile(this.vscode.Uri.file(abs));
  } catch {
    original = Buffer.from('');
  }
  this.proposals.set(abs, newContent);
  const originalUri = this.vscode.Uri.file(abs);
  const proposedUri = this.vscode.Uri.parse(\`dsh-proposed:\${encodeURIComponent(abs)}\`);
  const label = title || \`DSH proposed change: \${path.basename(abs)}\`;
  await this.vscode.commands.executeCommand('vscode.diff', originalUri, proposedUri, label, {
    preview: true,
    viewColumn: this.vscode.ViewColumn.Active,
  });
  return { ok: true, path: abs, uri: proposedUri.toString(), note: 'Review the diff and run "DSH: Accept Proposed Changes" (or "Discard Proposed Changes") from the command palette.' };
}

async acceptProposals() {
  const accepted = [];
  for (const [abs, content] of this.proposals) {
    try {
      await this.writeFile(abs, content, true);
      accepted.push(abs);
    } catch (err) {
      accepted.push(\`\${abs} (FAILED: \${err.message})\`);
    }
  }
  this.proposals.clear();
  return accepted;
}</code></pre>
<p>虚拟文档那一侧的内容提供器只有几行：把 <code>uri.path</code> 去掉开头的 <code>/</code>，<code>decodeURIComponent</code> 还原绝对路径，查 <code>backend.proposals</code>，命中就返回提议文本。两边通过「绝对路径编码进 URI」这一个约定对齐，不需要给 <code>propose_diff</code> 的工具接口增加任何额外参数，模型仍然只传 <code>path</code>、<code>newContent</code>、<code>title</code>。</p>

<h3>8. <code>media/panel.html</code>：状态渲染与消息收发</h3>
<p>面板脚本没有框架，核心是 <code>render(s)</code> 一个函数：把扩展推来的状态（或模板注入的初始状态）映射到圆点颜色、实例文案、桥接文案、按钮显隐与遮罩；它同时被三种来源调用——初始的 <code>render(null)</code>、<code>window</code> 的 <code>message</code> 事件、以及每次用户点击后扩展推回的状态。</p>
<pre><code class="language-js">function render(s) {
  const running = s ? s.instanceRunning : init.running;
  const url = s ? s.url : undefined;
  const mcpPort = s ? s.mcpPort : init.mcpPort;
  const sessions = s ? s.mcpSessions : init.sessions;

  if (url) setUrl(url);
  dot.className = 'dot' + (running ? ' ok' : '');
  segInstance.textContent = running ? 'DSH ✓' : 'DSH 未运行';
  segMcp.textContent = '桥接 :' + mcpPort + ' · ' + sessions + ' 会话';
  btnStart.hidden = running || init.mode !== 'managed';
  btnStop.hidden = !running || init.mode !== 'managed';
  overlay.classList.toggle('visible', !running &amp;&amp; init.mode === 'managed');
  btnOverlayStart.hidden = init.mode !== 'managed';
}

window.addEventListener('message', (event) =&gt; {
  const msg = event.data;
  if (msg &amp;&amp; msg.type === 'status') render(msg.data);
});

document.getElementById('btnReload').onclick = () =&gt; {
  const u = frame.src;
  frame.src = u;
  vscode.postMessage({ type: 'reload' });
};
btnStart.onclick = () =&gt; vscode.postMessage({ type: 'start' });
btnStop.onclick = () =&gt; vscode.postMessage({ type: 'stop' });
document.getElementById('btnContext').onclick = () =&gt; vscode.postMessage({ type: 'copyContext' });

render(null);
vscode.postMessage({ type: 'ready' });</code></pre>
<p><code>setUrl(u)</code> 只在 <code>frame.src !== u</code> 时赋值，避免每次状态推送都重载 iframe；状态栏的 URL 文本去掉 <code>http(s)://</code> 前缀显示，点击发 <code>openBrowser</code>。页面加载完立刻 <code>render(null)</code> 并用模板注入的初始值画出第一帧，再发 <code>ready</code> 让扩展推一次最新状态——这是 Webview 里避免「白屏一瞬」的常用写法。另外「⟳」按钮会同时重设 <code>frame.src</code> 并给扩展发 <code>reload</code>，后者会让扩展重新生成整份 HTML，等于连状态栏一起刷新。</p>

<h3>9. <code>scripts/protocol-smoke.js</code>：把协议握手钉成断言</h3>
<p>这个脚本不启动 VS Code，直接用 <code>FsBackend</code> 在临时目录里跑，用 Node 内置 <code>fetch</code> 模拟官方 SDK 客户端的握手。initialize 这一步把会话机制的全部约定都验了一遍——状态码 200、响应头带回 <code>mcp-session-id</code>、协议版本被回显、<code>capabilities.tools</code> 存在：</p>
<pre><code class="language-js">let res = await fetch(base, {
  method: 'POST',
  headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
  body: JSON.stringify({
    jsonrpc: '2.0', id: 1, method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'smoke', version: '1' } },
  }),
});
let body = await res.json();
const sessionId = res.headers.get('mcp-session-id');
assert(res.status === 200, \`initialize HTTP 200 (got \${res.status})\`);
assert(!!sessionId, 'server returned mcp-session-id');
assert(body.result.protocolVersion === '2025-06-18', 'protocol version echoed');
assert(body.result.capabilities.tools, 'tools capability advertised');</code></pre>
<p>后续步骤依次是：带会话头的 <code>notifications/initialized</code> 必须回 202；<code>GET</code> 打开 SSE 必须回 200 且 <code>content-type</code> 含 <code>text/event-stream</code>；<code>tools/list</code> 必须包含 <code>get_context</code>、<code>read_file</code>、<code>run_command</code>；<code>tools/call read_file</code> 返回的文本含预置内容；<code>tools/call edit_file</code> 返回 <code>applied === 1</code> 且磁盘文件真的被改写；未知工具回 <code>-32602</code>；<code>ping</code> 回空对象；<code>DELETE</code> 回 405。再往上一层，<code>standalone.js</code> 用 <code>FsBackend</code> 起 MCP 服务器并用真实 <code>DshManager</code> 拉起带补丁的 <code>dsh web</code>，<code>verify-bridge.js</code> 则通过 DSH 的 HTTP API（<code>session.create</code>、<code>session.prompt</code>、<code>session.history</code>）验证模型真的调用了 <code>mcp__vscode__*</code> 工具。三层测试分别覆盖协议形状、进程装配与真实模型回路，这也是敢用手写 MCP 服务器的底气。</p>

<p>回头看，这个扩展的复杂度几乎全在「边界」上：协议边界（只实现 SDK 客户端用到的子集并用冒烟测试钉死）、进程边界（独立实例 + 补丁覆盖 + 端口与 URL 的就绪判定）、编辑器边界（缓冲区可读、写入可撤销且必落盘）、信任边界（本地回环监听、命令确认开关、diff 先审后写）。把这些边界写清楚，剩下的就是十来个几十行的函数，拼起来就是一个把编码智能体接进编辑器的完整闭环。</p>`;export{e as default};
