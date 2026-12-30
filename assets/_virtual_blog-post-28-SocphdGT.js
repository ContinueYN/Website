const e=`<p>宿舍的校园网每天零点准时掉线：锐捷认证网关清掉了 cookie，浏览器里看着还登着，网关上会话已经没了。STU-auto-auth 就是为这件事写的：一个 218 行的单文件 Python 守护进程，定时 ping 两个 DNS 判断连通性，断了就重新走一遍认证门户的登录流程，再等下一分钟。</p>

<h2>实现效果</h2>

<h3>运行方式与配置文件</h3>
<p>整个程序只有两样东西：<code>StuNetworkDaemon.py</code> 和一份两行的配置文件 <code>stu-network.conf</code>。第一行是校园网账号（学号），第二行是密码，仓库里自带的示例就是占位符；下面用占位符演示完整流程，真实文件请只留在自己机器上：</p>
<pre><code class="language-text"># stu-network.conf（示例占位符，请替换为自己的账号与密码）
你的账号
你的密码

# 运行
python StuNetworkDaemon.py stu-network.conf

# 日志示例
[2024-01-15 10:30:00] 汕头大学校园网自动认证守护进程启动
[2024-01-15 10:30:00] 用户名: 2023XXXXXXXX
[2024-01-15 10:30:00] 检测间隔: 60秒
[2024-01-15 10:31:00] 网络正常
[2024-01-15 10:32:00] 网络断开，尝试重新认证
[2024-01-15 10:32:01] 认证成功: 登录成功
[2024-01-15 10:32:01] 认证成功，网络已恢复</code></pre>

<h3>一次检测里发生什么</h3>
<ul>
  <li><strong>启动</strong>：校验参数个数，读取配置文件前两行并去掉首尾空白；账号或密码为空、文件不存在都直接报错退出，退出码为 1。</li>
  <li><strong>每一轮</strong>：先 ping 汕头大学 DNS（<code>202.192.240.87</code>），不通再 ping 阿里 DNS（<code>223.5.5.5</code>），任一个能通就输出「网络正常」。</li>
  <li><strong>断网时</strong>：输出「网络断开，尝试重新认证」，先访问 <code>http://1.1.1.2</code> 取认证页跳转地址，再向认证接口 POST 账号密码；成功时连续打印「认证成功: 登录成功」和「认证成功，网络已恢复」，失败则打印服务端返回的消息（或响应内容）并等下一轮。</li>
  <li><strong>间隔</strong>：每轮结束后固定 <code>time.sleep(60)</code>，检测间隔由实例属性 <code>check_interval = 60</code> 决定，README 也说明想改间隔就改这一行。</li>
  <li><strong>停止</strong>：终端里按 <code>Ctrl+C</code>，主循环捕获 <code>KeyboardInterrupt</code>，打印「用户中断，程序退出」后退出；其他异常不会让程序退出，只会记一行日志并等下一个 60 秒。</li>
</ul>

<h2>技术 / 设计 / 架构要点</h2>

<h3>选型一览</h3>
<table>
  <thead><tr><th>维度</th><th>做法</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>形态</td><td>单文件 218 行，<code>StuNetworkDaemon</code> 类 + <code>main()</code></td><td>四个方法各管一件事：探测、查状态、取门户地址、登录；无配置文件以外的状态</td></tr>
    <tr><td>依赖</td><td>Python 3.6+、<code>requests</code>、<code>urllib3</code></td><td>用了 f-string；<code>urllib3</code> 只用来关掉 <code>InsecureRequestWarning</code>；ping 通过 <code>subprocess</code> 调系统命令</td></tr>
    <tr><td>会话模型</td><td>不建 <code>Session</code>，直接用 <code>requests.get</code> / <code>requests.post</code></td><td>在线状态由网关持有，程序只负责在探测失败时「触发一次重新登录」</td></tr>
    <tr><td>HTTP 细节</td><td><code>proxies={'http': None, 'https': None}</code>、<code>verify=False</code></td><td>认证请求不走系统代理；接受内网自签证书，不校验证书</td></tr>
    <tr><td>探测</td><td>ping 两个 DNS，各 2 个包、单包超时 1 秒</td><td>Windows 用 <code>ping -n 2 -w 1000</code> 加 <code>CREATE_NO_WINDOW</code>，其他平台用 <code>ping -c 2 -W 1</code></td></tr>
    <tr><td>重试</td><td>固定间隔 60 秒，无上限、无退避</td><td>失败也按同一节奏重来，逻辑最简单</td></tr>
    <tr><td>日志</td><td><code>print</code> 到标准输出，格式 <code>[YYYY-MM-DD HH:MM:SS] 消息</code></td><td>交给终端、systemd journal 或重定向文件收集，自己不管轮转</td></tr>
    <tr><td>部署</td><td>命令行直接跑</td><td>README 建议挂成后台服务或任务计划程序，并提到 <code>run_stu_daemon.bat</code>；当前仓库快照里并没有这个批处理文件</td></tr>
  </tbody>
</table>

<h3>几个设计决定</h3>
<ul>
  <li><strong>用 ping 而不是 HTTP 探测</strong>：实现最短，不依赖 HTTP 库的状态码语义，而且能区分「链路通不通」和「认证过没过」。代价是依赖系统 <code>ping</code> 命令和 ICMP 权限，且两个 DNS 只要有一个能通就判定在线。</li>
  <li><strong>固定 60 秒轮询</strong>：午夜掉线后最迟约一分钟恢复，足够日常使用；代价是日志噪音（网络正常时每小时 60 行）和用「循环体末尾 sleep」带来的相位漂移。</li>
  <li><strong>每次失败都完整重登</strong>：不缓存 token、不解析 cookie、不判断是不是已经登录过；登录接口本身是幂等的，重复调用只是多一次请求。</li>
  <li><strong>配置与代码分离</strong>：账号密码不进代码，也不进命令行参数；但 <code>stu-network.conf</code> 是明文两行，仓库里的 <code>.gitignore</code> 是一份通用的 Node 模板、并没有忽略它，所以自己提交前最好补一行 <code>stu-network.conf</code>，并注意文件权限。</li>
</ul>

<h2>原理拆解</h2>

<h3>一、午夜为什么会掉线</h3>
<p>校园网的锐捷认证是网关（AC）侧的 Web 认证：浏览器登录成功后，网关用 cookie 和会话表记住这台设备在线。午夜网关集中清理会话，网关这边已经不认这台设备了，而浏览器、电脑上的旧 cookie 还留着，于是「显示已连接、打开网页被重定向到认证页」。守护进程的做法是把「是否在线」的判断从浏览器会话换成「此刻能否 ping 通外网 DNS」：一旦 ping 不通，就当作会话已失效，主动重新登录，而不是等到用户发现打不开网页。</p>

<h3>二、从 1.1.1.2 到 login.php：拿到认证入口</h3>
<p>未认证的设备访问任意 HTTP 地址都会被网关劫持到认证页，所以 <code>_get_auth_info()</code> 直接 GET <code>http://1.1.1.2</code>——选纯 HTTP 地址是为了避开 HTTPS 证书问题。认证页 HTML 里有一段 JS 跳转，形如 <code>href='…/ac_portal/…'</code>，代码用正则 <code>r"href='(.+)'"</code> 取出跳转地址存进 <code>referer</code>，再用 <code>split("/ac_portal/")[0]</code> 切出站点 origin，拼上 <code>/ac_portal/login.php</code> 得到登录接口。如果页面里没有匹配到 href，就退回到写死的 <code>https://a.stu.edu.cn/ac_portal/20170602150308/pc.html</code> 推导出同一套地址。这里有两个隐患：正则里的 <code>.+</code> 是贪婪的，页面里有多个带单引号的 href 时可能会把后面的内容一起吞进来；而且取到的 <code>origin</code> 只用于拼 <code>auth_url</code>，登录请求头里的 <code>Host</code>、<code>Origin</code>、<code>Referer</code> 仍然是写死的 <code>a.stu.edu.cn</code>，当前校园网正好就是它，所以能工作。</p>

<h3>三、登录请求与响应解析</h3>
<p>登录是普通的表单 POST：<code>opr=pwdLogin</code> 表示密码登录，<code>userName</code> 是账号，<code>pwd</code> 是密码，<code>ipv4or6</code> 留空，<code>rememberPwd=1</code> 对应认证页上「记住密码」的勾选。请求头照抓包抄成浏览器 XHR 的样子：<code>Content-Type</code> 是表单编码、<code>X-Requested-With: XMLHttpRequest</code>、<code>Origin</code> 与 <code>Referer</code> 指向认证页、<code>Host</code> 写死 <code>a.stu.edu.cn</code>。锐捷的返回体是类 JSON 文本，成功时包含 <code>success: True</code> 和 <code>msg</code>。代码没有直接 <code>json.loads</code>，而是先判断响应是否以 <code>{</code> 开头、以 <code>}</code> 结尾，再把所有单引号替换成双引号后解析——这是对返回体不是严格 JSON 的兼容；如果 <code>msg</code> 文本里本来带单引号，替换会破坏结构而解析失败，此时代码会把原始响应打印出来，如果是 HTML 错误页则走非 JSON 分支，打印前 200 个字符并返回失败。取到结果后只看 <code>result.get("success")</code>，打印 <code>msg</code> 作为成功或失败说明。</p>

<h3>四、探测与循环的失败模式</h3>
<ul>
  <li><strong>两个 DNS 任一可达即算在线</strong>：如果网关在未认证时仍放行 <code>223.5.5.5</code>，探测会一直返回「网络正常」，程序永远不会触发登录。这是「或」逻辑的代价，要更严格可以改成只探测校内 DNS 或加一个 HTTP 探测。</li>
  <li><strong>ping 失败不等于一定是掉线</strong>：DNS 暂时不回 ICMP、系统禁 ping 都会造成误判，但误判的后果只是多试一次登录，所以接受。</li>
  <li><strong>HTTP 调用没有设置超时</strong>：<code>requests.get</code> 和 <code>requests.post</code> 都没有传 <code>timeout</code>，如果认证页或网关挂住连接，整个循环会被卡在这里，只能靠手动重启进程恢复。</li>
  <li><strong>固定间隔 + 顺序耗时</strong>：一轮的最长耗时约等于两次 ping 加一次探测请求加一次登录请求再加 60 秒，所以「每 60 秒」只是下限，节奏并不对齐整点。</li>
  <li><strong>异常分层</strong>：<code>KeyboardInterrupt</code> 单独捕获后跳出循环；其他 <code>Exception</code> 记日志、等 60 秒继续。探测阶段抛出的异常（比如系统没有 ping 命令）也落在这条兜底路径里，程序不会退出。</li>
</ul>

<h3>五、安全边界</h3>
<p>账号密码只存在本地配置文件里，程序不写日志、不上报；所有请求都直连网关（<code>proxies</code> 把 http 和 https 都设为 <code>None</code>，避免被系统代理带去别处）。<code>verify=False</code> 关闭了 TLS 证书校验，因为认证页用的是内网自签证书，代价是接受被中间人替换的风险——在校园网内网环境下这是常见取舍。另外日志会打印用户名，如果打算把 stdout 重定向到共享文件，记得先脱敏。</p>

<h2>代码讲解</h2>

<h3>1. 启动与配置加载</h3>
<p><code>main()</code> 先检查参数个数恰好为 1，否则打印用法和配置格式后退出；然后用 <code>readline().strip()</code> 读前两行，校验非空，构造守护进程并进入 <code>run()</code>。其余的 <code>except</code> 只负责把 <code>FileNotFoundError</code> 和未知错误转成一行提示加退出码 1。</p>
<pre><code class="language-python">def main():
    """主函数"""
    if len(sys.argv) != 2:
        print("用法: python StuNetworkDaemon.py 配置文件")
        print("配置文件格式:")
        print("第一行: 校园网账号")
        print("第二行: 校园网密码")
        sys.exit(1)
    
    config_file = sys.argv[1]
    
    try:
        with open(config_file, 'r', encoding='utf-8') as f:
            username = f.readline().strip()
            password = f.readline().strip()
            
        if not username or not password:
            print("错误: 配置文件中账号或密码为空")
            sys.exit(1)
            
        daemon = StuNetworkDaemon(username, password)
        daemon.run()</code></pre>
<p>配置在启动时一次性读入内存，此后运行期间修改配置文件不会生效，需要重启进程。</p>

<h3>2. 连通性探测：<code>_ping</code> 与 <code>_check_status</code></h3>
<p>两个方法合起来不到 20 行：<code>_ping</code> 按平台拼命令，用 <code>Popen</code> 把输出丢进 <code>DEVNULL</code>（Windows 还加 <code>CREATE_NO_WINDOW</code> 避免闪黑框），只关心退出码是否为 0；<code>_check_status</code> 则是「校内 DNS 通 或 阿里 DNS 通」。</p>
<pre><code class="language-python">    def _ping(self, host):
        """利用 ping 判断网络状态"""
        if sys.platform.lower() == "win32":
            cmd = f"ping -n 2 -w 1000 {host}"
            creation_flags = subprocess.CREATE_NO_WINDOW
        else:
            cmd = f"ping -c 2 -W 1 {host}"
            creation_flags = 0
        
        args = cmd.split(' ')
        th = subprocess.Popen(args, stdout=subprocess.DEVNULL, 
                             stderr=subprocess.DEVNULL, creationflags=creation_flags)
        return (th.wait() == 0)

    def _check_status(self):
        """检测网络状态"""
        return self._ping(self.stu_dns) or self._ping(self.other_dns)</code></pre>
<p>因为用了 <code>or</code> 短路，校内 DNS 能通时第二次 ping 不会执行；两次都失败时这一轮探测最坏要等约四秒。</p>

<h3>3. 发现认证门户：<code>_get_auth_info</code></h3>
<p>这个方法只做三件事：访问 <code>http://1.1.1.2</code>、用正则找 <code>href='…'</code>、切出 origin 并拼出 <code>auth_url</code>；没找到 href 时用硬编码的地址兜底；任何网络异常都会被捕获、记日志并返回 <code>False</code>。</p>
<pre><code class="language-python">    def _get_auth_info(self):
        """获取认证信息"""
        try:
            response = requests.get(self.test_url, proxies=self.proxies, verify=False)
            response.encoding = 'utf8'
            
            # 获取跳转链接
            href = re.findall(r"href='(.+)'", response.text)
            if href:
                self.referer = href[0]
                self.origin = self.referer.split("/ac_portal/")[0]
                self.auth_url = self.origin + "/ac_portal/login.php"
            else:
                # 使用已知的认证页面
                self.referer = "https://a.stu.edu.cn/ac_portal/20170602150308/pc.html"
                self.origin = "https://a.stu.edu.cn"
                self.auth_url = self.origin + "/ac_portal/login.php"
                
            return True
        except Exception as e:
            self._log(f"获取认证信息失败: {e}")
            return False</code></pre>
<p><code>self.auth_url</code> 是实例属性，所以第一次成功后，后续 <code>_authenticate()</code> 会直接复用它，不再重复探测；只有它还是 <code>None</code>（首次调用失败）时才会再次 <code>_get_auth_info()</code>。</p>

<h3>4. 登录表单、请求头与发送</h3>
<p>表单字段就是认证页的五个输入项，<code>pwd</code> 取自实例属性而不是字面量。请求头来自实际抓包，下面列出起决定作用的几项，完整字典里还有 <code>Accept</code>、<code>Accept-Encoding</code>、<code>Accept-Language</code>、<code>Priority</code> 和三条 <code>Sec-Fetch-*</code> 字段。</p>
<pre><code class="language-python">        # 汕头大学锐捷系统认证数据
        data = {
            "opr": "pwdLogin",
            "userName": self.username,
            "pwd": self.password,
            "ipv4or6": "",
            "rememberPwd": "1"
        }

        # 请求头 - 基于实际抓包信息
        headers = {
            "Host": "a.stu.edu.cn",
            "Origin": "https://a.stu.edu.cn",
            "Referer": "https://a.stu.edu.cn/ac_portal/20170602150308/pc.html?template=20170602150308&amp;tabs=pwd&amp;vlanid=0&amp;_ID_=0&amp;switch_url=&amp;url=",
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            "X-Requested-With": "XMLHttpRequest",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0",
        }

        try:
            response = requests.post(self.auth_url, data=data, headers=headers, proxies=self.proxies, verify=False)
            response.encoding = response.apparent_encoding</code></pre>
<p><code>verify=False</code> 与 <code>proxies</code> 的用意在前面已经说过；<code>response.encoding</code> 用 <code>apparent_encoding</code> 是因为服务端返回的中文提示不一定声明 UTF-8，交给 <code>requests</code> 猜测更稳。紧接着两行 <code>_log</code> 会打印状态码和 <code>content-type</code>，方便排查认证页改版。</p>

<h3>5. 解析登录结果</h3>
<p>响应去掉首尾空白后，如果被 <code>{}</code> 包住就进入解析分支：把所有单引号替换成双引号后 <code>json.loads</code>，按 <code>success</code> 字段判断成败，成功返回 <code>True</code>、失败返回 <code>False</code> 并把 <code>msg</code> 写进日志。</p>
<pre><code class="language-python">            # 尝试解析JSON，如果失败则手动处理JSON字符串
            response_text = response.text.strip()
            
            # 检查响应内容是否包含JSON格式
            if response_text.startswith('{') and response_text.endswith('}'):
                try:
                    # 手动解析JSON（处理单引号问题）
                    import json
                    # 将单引号替换为双引号
                    json_text = response_text.replace("'", '"')
                    result = json.loads(json_text)
                    
                    if result.get("success"):
                        self._log(f"认证成功: {result.get('msg', '')}")
                        return True
                    else:
                        self._log(f"认证失败: {result.get('msg', '')}")
                        return False</code></pre>
<p>解析失败时 <code>except</code> 会再打两行：<code>JSON解析失败: …</code> 和 <code>原始响应: …</code>；响应不是 <code>{}</code> 包裹时则打印 <code>响应内容不是JSON: …</code> 并截断到 200 个字符。注意 <code>_authenticate()</code> 自己的返回值只影响日志文案：无论成功还是失败，<code>run()</code> 都会继续循环。</p>

<h3>6. 主循环：<code>run</code></h3>
<p>主循环是一个没有退出条件的 <code>while True</code>：检测、按结果记日志、固定休眠 60 秒；<code>KeyboardInterrupt</code> 退出，其他异常记日志后同样休眠再继续。</p>
<pre><code class="language-python">    def run(self):
        """主循环"""
        self._log("汕头大学校园网自动认证守护进程启动")
        self._log(f"用户名: {self.username}")
        self._log(f"检测间隔: {self.check_interval}秒")
        
        while True:
            try:
                # 检测网络状态
                network_status = self._check_status()
                
                if not network_status:
                    self._log("网络断开，尝试重新认证")
                    if self._authenticate():
                        self._log("认证成功，网络已恢复")
                    else:
                        self._log("认证失败，等待下次检测")
                else:
                    self._log("网络正常")
                
                # 等待下次检测
                time.sleep(self.check_interval)
                
            except KeyboardInterrupt:
                self._log("用户中断，程序退出")
                break
            except Exception as e:
                self._log(f"运行异常: {e}")
                time.sleep(self.check_interval)</code></pre>
<p>启动时会连续打印三行：进程名、用户名、检测间隔；此后每轮至少一行日志。由于日志走 <code>print</code>（<code>_log</code> 只是拼上 <code>time.strftime("%Y-%m-%d %H:%M:%S", time.localtime())</code> 前缀），在终端里直接看，或者重定向到文件、交给 systemd journal。</p>

<h3>7. 托管建议（示例，不在仓库内）</h3>
<p>README 的注意事项里写了「程序需要持续运行，建议使用后台服务或任务计划程序」。如果要在 Linux 上挂成服务，可以写一个这样的 unit 文件（仅为建议，仓库快照里没有这个文件）：</p>
<pre><code class="language-ini"># /etc/systemd/system/stu-auto-auth.service
[Unit]
Description=STU campus network auto auth daemon
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/bin/python3 /opt/stu-auto-auth/StuNetworkDaemon.py /etc/stu-auto-auth.conf
Restart=always
RestartSec=10
User=stu

[Install]
WantedBy=multi-user.target</code></pre>
<p>Windows 下则可以用任务计划程序，或一条 <code>schtasks</code> 命令注册开机任务：<code>schtasks /create /tn "STU Auto Auth" /tr "python C:\\stu-auto-auth\\StuNetworkDaemon.py C:\\stu-auto-auth\\stu-network.conf" /sc onstart /ru SYSTEM</code>。两种方式都把 stdout 交给宿主收集，程序本身不需要改；<code>Restart=always</code> 也正好补上了「requests 没有 timeout、进程卡死只能靠重启」这个短板。</p>`;export{e as default};
