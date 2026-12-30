const t=`<p>五个五子棋 AI 放在同一张 15×15 棋盘上打双循环，83 局打完，第一名不是搜得最深的那个，也不是响应最快的那个——而是一个依赖 PyTorch、模型文件 176 MiB 的 AlphaZero。更值得琢磨的是：同样标称 depth=4 的两个 Alpha-Beta 实现，一个 6.1% 胜率垫底，另一个 53.1% 排进中游。GomokuMind 是我和组员合作完成的五子棋策略评估项目，这篇先讲清五种策略的搜索算法、评估函数与实测性能，服务端和前端放在下一篇。</p>

<h2>实现效果</h2>

<h3>83 局双循环锦标赛的最终排名</h3>

<p>赛制是 5 种策略两两配对共 10 组，每组交战 4 局并轮流执黑执白（80 局），另加 3 场历史验证对局，合计 83 局，全部记录写入 <code>records.json</code> 并通过 <code>/api/stats</code> 聚合。结果如下（胜率 = 胜 / 总局数，平局按半场计但这里按简单胜率展示）：</p>

<table>
<thead><tr><th>排名</th><th>策略</th><th>胜</th><th>负</th><th>平</th><th>胜率</th><th>执黑胜率</th><th>执白胜率</th></tr></thead>
<tbody>
<tr><td>1</td><td>AlphaZero</td><td>20</td><td>11</td><td>1</td><td>62.5%</td><td>88%</td><td>40%</td></tr>
<tr><td>2</td><td>MCTS</td><td>19</td><td>9</td><td>6</td><td>55.9%</td><td>77%</td><td>60%</td></tr>
<tr><td>3</td><td>Heuristic</td><td>19</td><td>12</td><td>4</td><td>54.3%</td><td>94%</td><td>27%</td></tr>
<tr><td>4</td><td>Minimax</td><td>17</td><td>14</td><td>1</td><td>53.1%</td><td>81%</td><td>27%</td></tr>
<tr><td>5</td><td>Alpha-Beta</td><td>2</td><td>31</td><td>0</td><td>6.1%</td><td>—</td><td>—</td></tr>
</tbody>
</table>

<p>这张表可以先做一次对账：五行的胜场相加是 77，负场相加也是 77，平局按每局双方各记一次共 12 次即 6 局，77 + 6 = 83，与总对局数吻合；各行总局数（32 / 34 / 35 / 32 / 33）相加除以 2 同样等于 83。实践报告的排名表把 Minimax 排在 Heuristic 之前，但两者胜率只差 1.2 个百分点、样本只有三十几局，我倾向于把它们看作同一档。</p>

<h3>五个能直接读出来的结论</h3>

<ul>
<li><strong>先手优势大得离谱。</strong>无禁手规则下，Heuristic 执黑 94%（15 胜 1 负），AlphaZero 执黑 88%，Minimax 执黑 81%；而同一批策略执白普遍只有 27%–40%。唯一例外是 MCTS：执黑 77%、执白 60%，是五种策略里唯一先后手相对均衡的。</li>
<li><strong>MCTS 是最难被击败的策略。</strong>只输 9 场，为全场最少；平局 6 场，为全场最多；纯 Go 实现，单步 500 次模拟的响应在 3ms 量级（实践报告给出的平均响应为 &lt; 5ms）。</li>
<li><strong>AlphaZero 赢得多，输得也不少。</strong>综合胜率最高，但 11 场负局比 MCTS 多 2 场。实践报告记载它对 Heuristic、Minimax、Alpha-Beta 都是 8-0，唯独对 MCTS 是 2 胜 2 负——训练到第 11 个 checkpoint 的网络，估值噪声仍然会让它在某些局部局面里选错。</li>
<li><strong>评估函数质量比搜索深度更值钱。</strong>Go 版 Alpha-Beta 与 Python 版 Minimax 都是 depth=4，后者凭静态搜索和更细的评估函数以 8-0 完胜前者。</li>
<li><strong>平局率约 7.2%。</strong>83 局里只有 6 盘握手言和，其余 77 局都分出了胜负；6 场平局全部有 MCTS 参与，其中 4 场是对 Heuristic，另外两场分别对 AlphaZero 与 Minimax——偏稳的策略之间才容易把棋走满。</li>
</ul>

<h3>响应时间：从 1 毫秒到 2 秒的断层</h3>

<table>
<thead><tr><th>策略</th><th>实现位置</th><th>搜索预算</th><th>实测响应</th><th>外部依赖</th></tr></thead>
<tbody>
<tr><td>Heuristic</td><td>Go 进程内</td><td>两轮静态评估</td><td>&lt; 1 ms</td><td>无</td></tr>
<tr><td>MCTS</td><td>Go 进程内</td><td>500 次模拟 / 步</td><td>&lt; 5 ms（README 记 3ms）</td><td>无</td></tr>
<tr><td>Alpha-Beta</td><td>Go 进程内</td><td>迭代加深到 depth=4，2s 时限</td><td>中盘约 30 ms</td><td>无</td></tr>
<tr><td>Minimax</td><td>Python 持久子进程</td><td>迭代加深到 depth=4，2s 时限</td><td>&lt; 2 s</td><td>NumPy</td></tr>
<tr><td>AlphaZero</td><td>Python 持久子进程</td><td>400 次 MCTS 模拟 / 步（训练时 800）</td><td>&lt; 2 s，单次前向 &lt; 50 ms（CPU）</td><td>PyTorch，176 MiB 模型</td></tr>
</tbody>
</table>

<h3>玩家实际看到的行为</h3>

<p>前端创建对局时可以从五个策略里任选对手，也可以让黑白双方都由 AI 出战。对局中「AI 代下」下拉框同样列出这五个选项，点一下就让选中的策略替你走一手。实际体验上的差别很直观：Heuristic、MCTS、Alpha-Beta 几乎在你手抬起来的瞬间就落子；Minimax 会停顿不到一秒到两秒；AlphaZero 通常要等一到两秒，因为它在 Python 进程里跑 400 次带神经网络前向的模拟。所有策略都返回同样的 <code>Move{Row, Col}</code>，前端完全不需要知道背后是树搜索还是神经网络。</p>

<h2>技术 / 设计 / 架构要点</h2>

<h3>棋盘模型与统一策略接口</h3>

<ul>
<li><strong>棋盘</strong>：<code>game-engine/engine.go</code> 里 <code>BoardSize = 15</code>，<code>CellState</code> 用 iota 定义 <code>Empty=0 / Black=1 / White=2</code>；引擎结构体 <code>GameEngine</code> 持有 <code>Board [15][15]CellState</code>、<code>CurrentTurn</code>、<code>MoveHistory</code>、<code>Winner</code>、<code>GameOver</code>。</li>
<li><strong>规则</strong>：15×15 自由落子，无三三/四四/长连禁手；<code>MakeMove</code> 依次校验对局是否结束、坐标越界、是否已有棋子，落子后从最后一步出发增量判胜，未分胜负且手数达到 <code>BoardSize*BoardSize</code>（225）判平局。</li>
<li><strong>接口</strong>：<code>game-engine/strategy.go</code> 只有两个方法——<code>Name() string</code> 和 <code>GetMove(board [15][15]int, player int) Move</code>。策略接收的是纯值数组，不持有引擎指针，因此既可以在 HTTP 请求里被调用，也可以在锦标赛里独立循环调用。</li>
<li><strong>策略工厂</strong>：服务端 <code>getStrategy</code> 把字符串键映射到具体实现，MCTS 固定 500 次模拟、Alpha-Beta 固定 depth=4、AlphaZero 与 Minimax 复用启动时创建的单例；<code>alphazero</code> 或 <code>minimax</code> 初始化失败时统一降级为 Heuristic。</li>
<li><strong>语言分工</strong>：三种需要毫秒级响应的策略用 Go 原生实现；两种需要 numpy/PyTorch 生态的策略用 Python 实现，由 Go 通过持久子进程的 JSON Lines 管道调用（桥接细节在下一篇展开）。</li>
</ul>

<h3>五种策略一览</h3>

<table>
<thead><tr><th>策略</th><th>核心思想</th><th>关键工程手段</th><th>综合胜率</th></tr></thead>
<tbody>
<tr><td>Heuristic</td><td>对每个候选位做一步静态棋型评分</td><td>两轮评估、动态防守权重、双重威胁 ×1.5、单 gap 检测</td><td>54.3%</td></tr>
<tr><td>MCTS</td><td>启发式先验 + PUCT 树搜索 + 启发式推演</td><td>根节点 top-30 / 子节点 top-12、softmax 先验、24 步截断推演</td><td>55.9%</td></tr>
<tr><td>Alpha-Beta</td><td>Negamax + 迭代加深 + 剪枝</td><td>11 种棋型识别、杀手/历史启发、512 节点一次超时检查</td><td>6.1%</td></tr>
<tr><td>Minimax</td><td>Negamax + Alpha-Beta + 静态搜索（Python）</td><td>NumPy 预计算邻域掩码与中心权重、迫选延伸、迭代加深估算耗时</td><td>53.1%</td></tr>
<tr><td>AlphaZero</td><td>策略-价值网络 + 带先验的 MCTS，自对弈训练</td><td>8 对称增强、多进程自对弈与竞技场、checkpoint 淘汰制</td><td>62.5%</td></tr>
</tbody>
</table>

<h3>几个共通的工程取舍</h3>

<ul>
<li><strong>候选位裁剪到棋子附近。</strong>五种策略都不在全盘 225 个空位里搜索，只考虑已有棋子附近两格以内的空位；MCTS 更进一步，根节点只保留启发式评分前 30 个候选。需要说明的是：Go 侧三个策略的代码实际是按 5×5 方形窗口（切比雪夫距离 ≤ 2）生成候选，注释里写的「曼哈顿距离 ≤ 2」并不准确；Python 版 Minimax 的 <code>_NEAR_MASK</code> 才是严格的曼哈顿距离 ≤ 2。</li>
<li><strong>棋型分值之间保持约 10 倍量级差。</strong>Heuristic 里成五 10,000,000、活四 100,000、冲四 10,000、活三 5,000……MCTS 用同一套思路但整体缩小一个量级（成五 100,000、活四 50,000……）。目的都是让若干个低级棋型累加也压不过一个高级棋型。</li>
<li><strong>先查必胜必防，再进搜索。</strong>MCTS 和 Alpha-Beta 在搜索前都会用 <code>findWinningMove</code> 扫一遍候选：自己能成五直接下，对手能成五直接堵，把最确定的情况挡在昂贵的搜索之外。</li>
<li><strong>慢策略一律用持久子进程。</strong>PyTorch 导入和模型加载是秒级的，不能每次落子重启进程；Minimax 和 AlphaZero 的 Go 包装器在服务启动时各拉起一个 Python 进程，之后一直复用。</li>
</ul>

<h3>文档与代码的出入</h3>

<blockquote>实践报告里列出的启发式评分表（五连 100000、活四 10000、活三 500……）和 AlphaZero 训练配置（3 层残差块、256 通道、SGD lr 0.01、batch 512）对应的是早期版本。仓库里现行的 <code>heuristic.go</code> 与 <code>alphazero_train.py</code> 实际使用的是另一套常量和结构（见下文代码），本文所有数值与结构均以仓库代码为准，锦标赛战绩则来自 README 与实践报告。</blockquote>

<h2>原理拆解</h2>

<h3>为什么不能穷举</h3>

<p>15×15 棋盘开局的分支因子是 225，哪怕按每层平均 40 个有效候选估算，4 层就是 256 万、6 层超过 40 亿个叶子，而每评估一个局面都要扫棋盘；反过来走「预存所有必胜棋谱」这条路，合法棋局的数量远超可观测宇宙的原子数（约 10<sup>80</sup>）。所以五种策略本质上都在回答同一个问题：<strong>在有限的评估次数里，把预算花在哪些局面上</strong>。启发式和 Alpha-Beta 选择「花在评估函数上」，MCTS 选择「花在采样上」，AlphaZero 选择「让网络学会评估」。</p>

<h3>Heuristic：一步静态评估 + 动态防守权重</h3>

<p>启发式策略把落子决策拆成两轮。第一轮遍历所有候选位：如果己方在这里能直接成五，立刻返回；否则同时算两个分数——<code>attackScore</code>（假设己方落子后形成的棋型分）和 <code>defenseScore</code>（假设对手落子后形成的棋型分，即这个位置的防守价值）。第二轮按综合分选最高：</p>

<p><code>总分 = 攻击分 + 防守分 × 动态防守权重 + 位置权重</code></p>

<p>棋型分值定义在 <code>heuristic.go</code> 常量区：<code>scoreFive 10000000</code>、<code>scoreLiveFour 100000</code>、<code>scoreRushFour 10000</code>、<code>scoreLiveThree 5000</code>、<code>scoreSleepThree 500</code>、<code>scoreLiveTwo 200</code>、<code>scoreSleepTwo 50</code>、<code>scoreLiveOne 20</code>。位置权重矩阵 <code>positionWeight</code> 用切比雪夫距离计算 <code>(center - d) * 3</code>：中心 (7,7) 得 21 分，四角得 0 分，只在攻防分接近时起破平局的作用。</p>

<p>防守权重是这个策略最有意思的部分：对手的最大威胁不到活三时权重取 0.9——刻意低于 1，意味着同等棋型下优先进攻而非跟着对手走；对手有活三时提到 1.1，有冲四时 1.5，有活四时直接拉到 10.0，几乎不惜牺牲自己的进攻去堵。另外 <code>evaluateMove</code> 会在四个方向里统计「活三及以上」的方向数，两个方向同时构成威胁时总分再乘 3/2，对应实战里的双三、冲四活三这类对手无法同时防守的杀招。</p>

<p>棋型识别靠 <code>countWithJump</code>：每个方向从落子点向两侧扫描，遇到空格时允许「跳过一次」——如果空格后面紧跟己方棋子，就把它算进连子数并打上 <code>hasGap</code> 标记，但每个方向最多跳一次。于是 <code>X_XXX</code> 这样带洞的四连也能被识别出来，在 <code>patternScore</code> 里按「冲四 + 活二」折算，避免把跳四当成真活四。</p>

<h3>MCTS：PUCT + 启发式推演</h3>

<p>MCTS 的每轮迭代是标准的四段：Selection 沿树用 PUCT 选到可展开节点，Expansion 从 <code>untried</code> 列表头部取出一个走法建子节点，Rollout 从子节点推演到终局或截断，Backprop 把胜负沿父指针回传。和教科书版随机 MCTS 相比，它做了三处改造：</p>

<ul>
<li><strong>先验来自启发式。</strong>根节点用 <code>genUntried</code> 对候选同时算攻击分与防守分（<code>atk + def*0.9</code>），按分数降序截断到前 30；子节点用 <code>genChildUntried</code> 只算攻击分，截断到前 12。两组分数分别经温度 5000 和 3000 的 softmax 归一化成 <code>prior</code>，作为 PUCT 探索项的系数。</li>
<li><strong>选择公式是 PUCT 而非纯 UCT。</strong>在 <code>selectChild</code> 里，<code>Q</code> 是从己方视角看的胜率：<code>wins</code> 按节点 <code>player</code> 视角记录，所以子节点由对手走时要做 <code>q = 1 - wins/visits</code> 的视角翻转；探索项为 <code>c_puct × prior × √(parentVisits) / (1 + visits)</code>，默认 <code>c_puct = 1.5</code>。访问次数为 0 的子节点直接返回，保证每个已展开的走法至少被试一次。</li>
<li><strong>推演是启发式的，而且会截断。</strong><code>heuristicRollout</code> 最多走 24 步，每一步按固定优先级选点：己方成五 &gt; 堵对方成五 &gt; 堵对方冲四/活四 &gt; 己方冲四/活四 &gt; 堵对方活三 &gt; 己方活三 &gt; 指数加权随机。24 步内没人赢，就用 <code>evalWinner</code> 全盘扫描双方棋段累加 <code>lineValue</code>，一方分值超过另一方 1.15 倍才判胜，否则按平局（双方各得 0.5）。</li>
</ul>

<p>最终落子不看 Q 值而看访问次数（<code>bestChild</code> 取 <code>visits</code> 最大者）。这解释了它为什么「输得最少」：大量模拟的访问计数倾向于集中在无论对手怎么应对都不吃亏的走法上，而不是某条看起来最锋利、但可能漏算的分支。加上推演本身带启发式，它执白也能保持 60% 胜率，是五种策略里唯一先后手均衡的。</p>

<h3>Alpha-Beta：迭代加深 + 杀手/历史，但评估拖了后腿</h3>

<p>Go 版 Alpha-Beta 的框架是完整的：<code>abSearcher.search</code> 从 depth=1 迭代加深到目标深度，浅层积累的杀手走法与历史得分用来给深层搜索排序；<code>alphaBeta</code> 采用 negamax 视角，递归时取负并交换 alpha/beta，在 <code>alpha &gt;= beta</code> 时剪枝，并把触发剪枝的走法写入 <code>killers[depth]</code>（主杀手 +500、副杀手 +300 的排序加成）以及 <code>history[moveKey] += depth*depth</code>（深度平方加权，深层剪枝更有价值）；每 512 个节点检查一次 <code>timeLimit</code>，超时立即回卷。评估器 <code>boardEval</code> 做四方向全盘扫描，用 <code>analysisLine</code> 识别五连、活四、冲四、活三、冲三、活二、冲二及跳四等 11 类棋型，再按优先级链打分。</p>

<p>它只拿到 2 胜 31 负，实践报告给了三条原因，我读代码后认为还可以补两条：</p>

<ol>
<li><strong>depth=4 在五子棋里只够看两步。</strong>一层是己方、一层是对方，4 层意味着「我走、你走、我走、你走」，很多四手之后才成立的杀棋根本不在视野内。</li>
<li><strong>没有静态搜索。</strong>固定深度截断会停在一个静态评估看着不错、但下一手就被冲四逼死的局面上，也就是地平线效应。</li>
<li><strong>评估函数直接返回硬编码常量。</strong><code>evalRaw</code> 的优先级链在「己方有单个活三且对手无冲四」时直接返回 9950，在「己方有活四」时返回 9990，细化差异只能靠 4 层以下的分支体现，中盘里大量局面都被压成同一个分数。</li>
<li><strong>走法排序没有用到棋型分。</strong><code>genMoves</code> 的排序依据只有位置权重、历史表与杀手表，搜索初期的候选顺序接近随机，剪枝效率上不去；而好的走法排序恰恰是 Alpha-Beta 的生命线。</li>
<li><strong>每个节点都要做一次全盘评估。</strong><code>alphaBeta</code> 在生成走法前就调用 <code>s.eval.evaluate</code>，每次 <code>evalRaw</code> 都要重置 <code>record</code>/<code>count</code> 并对所有棋子做四方向分析；<code>genMoves</code> 还每次分配 <code>seen</code> 切片与走法切片再排序，节点开销偏高。</li>
</ol>

<p>还有一个容易被文档掩盖的细节：<code>search</code> 里「紧急局面加深」分支在 <code>|bestScore| &gt; 8000</code> 时把 <code>maxDepth</code> 设为 <code>depth+1</code>，但随后调用的是 <code>s.alphaBeta(turn, 1, ...)</code>——也就是用 depth=1 重搜一遍。它的实际效果是借助已经积累的历史表和杀手表重新挑一手，而不是真的多算一整层。注释写的「再多搜一层确认」与代码行为有出入，这里如实记下。</p>

<h3>Minimax：同深度下评估函数与静态搜索的胜利</h3>

<p>Python 版 Minimax 同样是 negamax + alpha-beta + 迭代加深，但它把功夫下在了评估和延伸上。<code>_WEIGHTS</code> 用「连子长度 × 开放端数」查表：4 连两端开 10,000,000、4 连一端开 500,000、3 连两端开 100,000、3 连一端开 10,000、2 连两端开 500……<code>_score_player</code> 遍历该方每一颗棋子，沿四方向只在棋段起点计数一次，累计得分后 <code>evaluate</code> 返回己方减对方。</p>

<p>静态搜索是它和 Go 版拉开差距的关键。<code>_negamax</code> 用 <code>in_quiescence = depth &lt;= 0</code> 标记进入延伸阶段，延伸阶段只在局面「不平静」时继续展开：估值绝对值小于 <code>_QUIESCENCE_THRESHOLD</code>（等于 <code>_WEIGHTS[4][1] = 500_000</code>，即冲四量级）就直接返回静态分；否则只考虑「己方五连 / 堵对方五连 / 靠中心」排序靠前的走法，跳过那些走完之后对手能立刻成五的位置（<code>_can_win_now</code>），并把下一层深度固定为 -1，最多延申一层。另外迭代加深会在上一层耗时 ×6 已超出剩余时间时提前结束，并且在总耗时超过时限一半时停手，保证单步稳定落在 2 秒内。</p>

<p>它的 17 胜 14 负里有 8 场胜利来自对 Alpha-Beta 的 8-0。两者搜索深度相同，差别只在评估函数与静态搜索，这个对照是整份实践报告里最有说服力的数据。</p>

<h3>AlphaZero：单通道规范棋盘、双头网络与带先验的 MCTS</h3>

<p>仓库里的 AlphaZero 训练脚本 <code>alphazero_train.py</code> 是一个能在单文件里跑完整闭环的实现（环境 + 网络 + MCTS + 竞技场 + 训练器）：</p>

<ul>
<li><strong>棋盘编码。</strong>输入不是原始 17 通道历史平面，而是单通道规范棋盘：<code>getCanonicalForm</code> 直接返回 <code>player * board</code>，把「当前玩家」的棋子统一成 +1、对手成 -1、空位 0，网络看到的所有局面都是「轮到我了」的视角。</li>
<li><strong>网络。</strong><code>GomokuNNet</code> 是共享卷积主干 + 双头：1 个输入平面 → 4 层 128 通道 3×3 卷积（same padding，各带 BatchNorm + ReLU，不池化）→ 展平 28800 维 → FC 512 → FC 256（各带 BatchNorm + Dropout 0.3）→ 策略头 <code>Linear(256, 225)</code> + softmax、价值头 <code>Linear(256, 1)</code> + tanh。超参在 <code>NET_ARGS</code>：<code>lr 0.0001</code>、<code>batch_size 64</code>、<code>epochs 2</code>、<code>value_loss_weight 0.5</code>、<code>grad_clip 1.0</code>，优化器是 Adam（不是报告写的 SGD + momentum），CUDA 下还会启用 <code>torch.compile(mode="reduce-overhead")</code> 与 TF32。</li>
<li><strong>自对弈。</strong><code>Coach._run_episode</code> 每一步用 MCTS（训练时 <code>numMCTSSims = 800</code>、<code>cpuct = 1.0</code>）得到访问计数分布 <code>pi</code>：前 15 步（<code>tempThreshold</code>）按 <code>temp=1</code> 采样并加狄利克雷噪声（<code>alpha=1.0</code>、<code>epsilon=0.25</code>），之后 <code>temp=0</code> 贪心；每个局面过 <code>getSymmetries</code> 生成 8 种对称样本，终局后按胜负给每个样本标注价值。</li>
<li><strong>训练与淘汰。</strong>每轮（默认 200 轮、每轮 200 局）用最近 5 轮的样本训练，然后在竞技场里让新网络和旧网络下 40 局；新网络胜率不足 <code>updateThreshold = 0.55</code> 就回滚，否则保存 <code>checkpoint_{i}.pth.tar</code> 并覆盖 <code>best.pth.tar</code>。自对弈和竞技场都走 <code>ProcessPoolExecutor(spawn)</code> 多进程，权重以 CPU 拷贝的 <code>state_dict</code> 传给 worker。仓库里的 <code>checkpoint_11.pth.tar</code> 是第 11 轮接受下来的模型，以 Git LFS 托管（约 1.85 亿字节）。</li>
<li><strong>推理。</strong><code>infer.py</code> 里的 <code>InferenceEngine.predict</code> 每次先把 Go 棋盘转成规范形式，<code>mcts.reset()</code> 清空缓存字典，再跑 <code>MCTS_SIMS = 400</code> 次模拟、<code>temp=0</code> 取访问次数最多的走法。模拟次数从训练的 800 砍到 400，是延迟与棋力之间的直接折中。</li>
</ul>

<h3>性能账本：快在哪里，慢在哪里</h3>

<ul>
<li><strong>Go 原生策略零 IPC。</strong>棋盘是 <code>[15][15]int</code> 值类型，MCTS 的 <code>fastBoard</code> 也是值类型数组，每轮模拟复制一份只需一次内存拷贝且不产生堆分配；500 次模拟在 Go 里跑完只需几毫秒。</li>
<li><strong>MCTS 的开销分布。</strong>每次模拟是一条短选择路径 + 一次 Expansion（要对新局面的所有候选算 <code>evalPos</code>，每个候选 4 个方向 × 两侧各最多 5 格扫描）+ 一次最多 24 步的推演；推演每步都要全盘生成候选并调用 <code>findWinningMove</code>。能压到 3ms 靠的是候选裁剪、24 步截断和值拷贝棋盘。</li>
<li><strong>Heuristic 最便宜。</strong>候选位每个做两次 <code>evaluateMove</code>（攻击与防守各一次），每次只扫四个方向各最多 9 格，整体不到 1ms。</li>
<li><strong>Alpha-Beta 的毫秒级是有代价的。</strong>中盘 depth=4 约 30ms，主要花在每节点的全盘评估与切片分配上；它有 2 秒时限兜底，但实际很少触碰。</li>
<li><strong>Python 侧被两件事支配。</strong>一是启动成本（导入 torch + 加载 176 MiB 模型，实践报告说模型加载 + CUDA 初始化可达 5–15 秒），所以必须用持久子进程，Go 端给 AlphaZero 的就绪超时是 60 秒、给 Minimax 的是 30 秒；二是单步计算成本，Minimax 在 Python 里用 NumPy 预计算的 <code>_NEAR_MASK</code>（225×225 布尔矩阵）和 <code>_CENTER_WEIGHT</code> 查表抵消解释器开销，但每步仍需秒级预算，AlphaZero 则是 400 次 MCTS 模拟里每次叶子展开都要跑一次单样本前向（CPU 下 &lt; 50ms）。</li>
<li><strong>部署成本。</strong>纯 Go 策略编进同一个二进制就能跑；Minimax 需要 NumPy，AlphaZero 需要 PyTorch 和模型文件。Docker 镜像默认只包含 Go 策略与前端静态文件，Python 相关文件全部以注释形式预留，镜像内 AlphaZero/Minimax 会按策略工厂逻辑降级为 Heuristic——棋力与部署便利性在这里做了一次明确的取舍。</li>
</ul>

<h2>代码讲解</h2>

<h3>1. Heuristic 的综合评分（strategies/heuristic/heuristic.go）</h3>

<p>第一轮会把每个候选的 <code>attackScore</code> 与 <code>defenseScore</code> 存入 <code>evals</code>，第二轮才做加权合成。下面这段是决定落子的核心：防守权重按对手威胁级别分档，<code>0.9</code> 的默认值让同等棋型下偏向进攻；位置权重只加一次，作为破平局项；攻击分达到两个活三量级时整体再乘 1.05。</p>

<pre><code class="language-go">	// ---- 第二轮：综合评分选最优 ----
	bestScore := -math.MaxInt64
	bestMove := evals[0].move

	for _, e := range evals {
		// 动态防守权重：对手威胁越大，防守越重要
		defenseWeight := 0.9
		if e.defenseScore &gt;= scoreLiveFour {
			defenseWeight = 10.0 // 对手活四必须堵，不惜牺牲进攻
		} else if e.defenseScore &gt;= scoreRushFour {
			defenseWeight = 1.5
		} else if e.defenseScore &gt;= scoreLiveThree {
			defenseWeight = 1.1
		}

		score := e.attackScore + int(float64(e.defenseScore)*defenseWeight)
		score += positionWeight[e.move.Row][e.move.Col]

		// 双重威胁加成：攻击分本身已很高时，再乘 ×1.05 让真正有威胁的走法脱颖而出
		if e.attackScore &gt;= scoreLiveThree*2 {
			score = score * 105 / 100
		}

		if score &gt; bestScore {
			bestScore = score
			bestMove = e.move
		}
	}</code></pre>

<h3>2. 带跳棋检测的连子计数（strategies/heuristic/heuristic.go）</h3>

<p><code>countWithJump</code> 正向与反向各扫一次，下面只截取正向部分。关键在于遇到空格时多看一眼下一格：若还是己方棋子，就消耗掉本方向唯一的一次 gap 机会，把 gap 后的第一颗子计入 <code>count</code>，并检查再后一格是否为空来决定这一侧的开放端；否则该空格就是一个普通开放端并结束扫描。每个方向最多跳一次，防止长距离跳跃把无关棋子串成「连子」。</p>

<pre><code class="language-go">	// 正向扫描
	for i := 1; i &lt; 9; i++ {
		r, c := row+dr*i, col+dc*i
		if r &lt; 0 || r &gt;= game_engine.BoardSize || c &lt; 0 || c &gt;= game_engine.BoardSize {
			break
		}
		if board[r][c] == player {
			count++
		} else if board[r][c] == 0 &amp;&amp; !gapUsed {
			// 尝试跳过 1 格 gap
			nr, nc := row+dr*(i+1), col+dc*(i+1)
			if nr &gt;= 0 &amp;&amp; nr &lt; game_engine.BoardSize &amp;&amp;
				nc &gt;= 0 &amp;&amp; nc &lt; game_engine.BoardSize &amp;&amp;
				board[nr][nc] == player {
				gapUsed = true
				hasGap = true
				count++ // 只数 gap 后第一个棋子
				nnr, nnc := row+dr*(i+2), col+dc*(i+2)
				if nnr &gt;= 0 &amp;&amp; nnr &lt; game_engine.BoardSize &amp;&amp;
					nnc &gt;= 0 &amp;&amp; nnc &lt; game_engine.BoardSize &amp;&amp;
					board[nnr][nnc] == 0 {
					openEnds++
				}
				break
			}
			openEnds++
			break
		} else {
			break // 遇到对方棋子
		}
	}</code></pre>

<h3>3. MCTS 主循环（strategies/mcts/mcts.go）</h3>

<p>主循环把每轮模拟写成 Selection → Expansion → Rollout → Backprop 四段。每轮开头把 <code>rootBoard</code> 值拷贝给 <code>simBoard</code>，Selection 阶段一边沿树下行一边在 <code>simBoard</code> 上补落子，一旦某步直接成五就标记终局并跳过 Expansion。Expansion 取 <code>untried[0]</code>（列表已按启发式分降序），新节点的 <code>player</code> 由 <code>opponentOf</code> 推出，根节点特殊处理为 <code>self</code>；如果展开的这步直接获胜，就把子节点记成 1 访问 1 胜并立刻回传。否则为子节点生成 top-12 候选并进入推演。</p>

<pre><code class="language-go">	for sim := 0; sim &lt; m.simulations; sim++ {
		simBoard := rootBoard // 值拷贝，开销很低
		node := root
		terminal := false

		// ---- Selection：沿树走到可展开或终端节点 ----
		for len(node.untried) == 0 &amp;&amp; len(node.children) &gt; 0 {
			node = m.selectChild(node, self)
			simBoard[node.move.Row][node.move.Col] = node.player
			if isWinAt(&amp;simBoard, node.move) {
				terminal = true
				break
			}
		}
		if terminal {
			m.backprop(node, node.player)
			continue
		}

		// ---- Expansion：展开优先级最高的未尝试走法 ----
		if len(node.untried) &gt; 0 {
			um := node.untried[0]
			node.untried = node.untried[1:]
			nextPlayer := opponentOf(node.player, self, opp)
			if node.player == game_engine.Empty {
				nextPlayer = self
			}
			child := &amp;mctsNode{move: um.move, player: nextPlayer, parent: node, prior: um.prior}
			simBoard[um.move.Row][um.move.Col] = nextPlayer
			if isWinAt(&amp;simBoard, um.move) {
				child.visits, child.wins = 1, 1
				node.children = append(node.children, child)
				m.backprop(child, nextPlayer)
				continue
			}
			child.untried = genChildUntried(simBoard, opponentOf(nextPlayer, self, opp), 12)
			node.children = append(node.children, child)

			// ---- Rollout + Backprop ----
			rolloutPlayer := opponentOf(nextPlayer, self, opp)
			winner := m.heuristicRollout(&amp;simBoard, rolloutPlayer)
			m.backprop(child, winner)
		}
	}</code></pre>

<h3>4. PUCT 子节点选择（strategies/mcts/tree.go）</h3>

<p>这段对应公式 <code>PUCT = Q + c_puct × prior × √(parentVisits) / (1 + visits)</code>。注意三处细节：<code>parentVisits</code> 用 <code>node.visits + 1</code> 避免根节点 visits 为 0 时开方后分母失衡；<code>Q</code> 需要按 <code>child.player != self</code> 做 <code>1 - q</code> 的视角翻转；<code>prior</code> 缺失时退化为均匀分布 <code>1/len(children)</code>。</p>

<pre><code class="language-go">func (m *MCTSStrategy) selectChild(node *mctsNode, self game_engine.CellState) *mctsNode {
	parentVisits := float64(node.visits + 1) // +1 避免根节点 visits=0 时除零
	bestScore := -math.MaxFloat64
	var best *mctsNode

	for _, child := range node.children {
		// 未访问过的节点优先：确保探索完整性
		if child.visits == 0 {
			return child
		}
		// 从己方视角计算 Q 值
		q := child.wins / float64(child.visits)
		if child.player != self {
			q = 1.0 - q // 子节点是对手下棋 → 对手胜率高 = 己方不利
		}
		prior := child.prior
		if prior &lt;= 0 {
			prior = 1.0 / float64(len(node.children)) // fallback：均匀分布
		}
		explore := m.cpuct * prior * math.Sqrt(parentVisits) / (1.0 + float64(child.visits))
		score := q + explore
		if score &gt; bestScore {
			bestScore = score
			best = child
		}
	}
	if best == nil {
		return node.children[0] // 极端情况回退
	}
	return best
}</code></pre>

<h3>5. Alpha-Beta 的 negamax 递归（strategies/alphabeta/search.go）</h3>

<p>下面是核心递归的浓缩版（省略了杀手表写入前「避免同一走法重复占位」的判重分支，其余保持原样）。可以看到三件事：超时检查按 <code>nodes%512</code> 节流；进节点先做一次全盘评估，既用于终局截断也用于叶子返回；递归调用 <code>-s.alphaBeta(opp, depth-1, -beta, -alpha)</code> 是标准的 negamax 取反写法。</p>

<pre><code class="language-go">func (s *abSearcher) alphaBeta(turn int, depth int, alpha int, beta int) int {
	// 超时检查（每 512 节点检查一次，避免高频 syscall）
	if s.nodes%512 == 0 &amp;&amp; time.Since(s.startTime) &gt; s.timeLimit {
		s.timedOut = true
		return 0
	}
	s.nodes++

	// 叶子节点：直接静态评估
	if depth &lt;= 0 {
		return s.eval.evaluate(&amp;s.board, turn)
	}
	// 终局检测：任一方已成五 → 不再深入
	sc := s.eval.evaluate(&amp;s.board, turn)
	if intAbs(sc) &gt;= 9999 &amp;&amp; depth &lt; s.maxDepth {
		return sc
	}

	moves := s.genMoves(turn)
	if len(moves) == 0 {
		return sc
	}
	opp := opponentOf(turn)
	for _, mv := range moves {
		s.board[mv.row][mv.col] = turn
		// negamax：取反并交换 alpha/beta
		val := -s.alphaBeta(opp, depth-1, -beta, -alpha)
		s.board[mv.row][mv.col] = 0
		if s.timedOut {
			return 0
		}
		if val &gt; alpha {
			alpha = val
			if depth == s.maxDepth { // 根节点更新最佳走法
				s.bestRow, s.bestCol = mv.row, mv.col
				s.bestScore = val
			}
			if alpha &gt;= beta { // Beta 剪枝：记录杀手走法 + 历史启发式
				s.killers[depth][1] = s.killers[depth][0]
				s.killers[depth][0] = &amp;[2]int{mv.row, mv.col}
				mk := moveKey{mv.row, mv.col, turn}
				s.history[mk] = s.history[mk] + depth*depth
				break
			}
		}
	}
	return alpha
}</code></pre>

<h3>6. Python Minimax 的静态搜索延伸（strategies/minimax/minimax.py）</h3>

<p>函数的头尾值得逐行看：<code>in_quiescence = depth &lt;= 0</code> 表示进入延伸；延伸的终止条件是「深度已经小于 0」或「静态分绝对值低于 <code>_QUIESCENCE_THRESHOLD</code>」，也就是局面平静；延伸阶段里 <code>best_score</code> 初始化为静态分本身，因此延伸只会让分数变好，不会凭空发明更差的分支；每一手落子后先判直接获胜、再检查 <code>_can_win_now(board, opp)</code>，如果对手下一手就能成五，这个落子直接跳过；递归的下一层深度在延伸阶段固定传 <code>-1</code>。</p>

<pre><code class="language-python">def _negamax(board, depth, alpha, beta, player):
    avail = np.flatnonzero(board.ravel() == 0)
    if len(avail) == 0:
        return 0, None

    static_score = evaluate(board, player)
    in_quiescence = depth &lt;= 0

    # 静态搜索终止：深度耗尽且局面平静 → 直接返回评估值
    if in_quiescence and (depth &lt; 0 or abs(static_score) &lt; _QUIESCENCE_THRESHOLD):
        return static_score, None

    opp = 3 - player
    search = _relevant_moves(board, avail)
    best_score = static_score if in_quiescence else -float('inf')
    best_action = search[0]

    for action in _order_moves(board, search, player):
        r, c = _ROW[action], _COL[action]
        board[r, c] = player
        # 直接获胜 → 立即返回
        if check_winner_from(board, player, r, c, GomokuEnv.CONNECT):
            board[r, c] = 0
            return _WIN_SCORE, action
        # 静态搜索中：跳过会被对手立刻反击取胜的落子
        if in_quiescence and _can_win_now(board, opp):
            board[r, c] = 0
            continue
        next_depth = -1 if in_quiescence else depth - 1
        val, _ = _negamax(board, next_depth, -beta, -alpha, opp)
        val = -val
        board[r, c] = 0
        if val &gt; best_score:
            best_score = val
            best_action = action
        alpha = max(alpha, val)
        if beta &lt;= alpha:
            break

    return best_score, best_action</code></pre>

<h3>7. AlphaZero 的前向与损失（strategies/alphazero/alphazero_train.py）</h3>

<p><code>forward</code> 把输入统一 reshape 成 <code>(B, 1, 15, 15)</code>，过四层卷积主干后展平走两层全连接，最后分出 softmax 策略头与 tanh 价值头。训练时的损失是策略交叉熵加 0.5 倍价值均方误差，配合梯度裁剪与余弦退火学习率。</p>

<pre><code class="language-python">    def forward(self, x):
        # 统一 reshape 为 (B, 1, rows, cols)
        x = x.view(-1, 1, self.board_x, self.board_y)
        x = F.relu(self.bn1(self.conv1(x)))
        x = F.relu(self.bn2(self.conv2(x)))
        x = F.relu(self.bn3(self.conv3(x)))
        x = F.relu(self.bn4(self.conv4(x)))
        x = x.view(x.size(0), -1)
        x = F.relu(self.bn_fc1(self.fc1(x)))
        x = self.dropout1(x)
        x = F.relu(self.bn_fc2(self.fc2(x)))
        x = self.dropout2(x)
        # 双头：softmax 策略 + tanh 价值
        pi = F.softmax(self.pi_head(x), dim=1)
        v = torch.tanh(self.v_head(x))
        return pi, v

# NNetWrapper.train 中的一轮损失计算
loss_pi = -torch.sum(batch_pis * torch.log(pred_pis + 1e-8)) / batch_pis.size(0)
loss_v = F.mse_loss(pred_vs, batch_vs)
loss = loss_pi + NET_ARGS.value_loss_weight * loss_v</code></pre>

<h3>8. Python 侧 MCTS 的 PUCT 与增量 Q（strategies/alphazero/alphazero_train.py）</h3>

<p>与 Go 版 MCTS 不同，这里的先验 <code>P</code> 来自网络输出，<code>Q</code> 按 <code>(n*Q + v)/(n+1)</code> 做增量平均，<code>v</code> 是递归返回值取负后的当前玩家视角价值。非法走法通过 <code>u_arr[valids == 0] = -np.inf</code> 屏蔽，状态以 <code>stringRepresentation(board)</code>（棋盘字节串）作为各缓存字典的键。</p>

<pre><code class="language-python">        # ── 内部节点：SELECT ──
        valids = self.Vs[s]
        # PUCT 公式：Q + cpuct * P * sqrt(N_parent) / (1 + N_child)
        ns_sqrt = math.sqrt(self.Ns[s])
        u_arr = self._Qsa[s] + self.args.cpuct * self.Ps[s] * ns_sqrt / (1.0 + self._Nsa[s])
        u_arr[valids == 0] = -np.inf  # 屏蔽非法走法
        a = int(np.argmax(u_arr))

        # 执行动作并切换视角（取反玩家 + 转规范形式）
        next_s, next_player = self.game.getNextState(canonicalBoard, 1, a)
        next_s = self.game.getCanonicalForm(next_s, next_player)

        # 递归搜索
        v = self.search(next_s)

        # ── BACKUP：增量更新 Q = 累加平均 ──
        n = self._Nsa[s][a]
        self._Qsa[s][a] = (n * self._Qsa[s][a] + v) / (n + 1)
        self._Nsa[s][a] = n + 1
        self.Ns[s] += 1
        return -v</code></pre>

<p>把五种策略放在一起回看，这份数据的价值不在于排出了名次，而在于它把几个常被口头重复的判断变成了可核对的数字：MCTS 的稳定性来自采样与「按访问次数落子」的保守；Alpha-Beta 的失败不是剪枝写错了，而是深度、评估与静态搜索三件事同时欠账；AlphaZero 的上限最高，但 176 MiB 模型、PyTorch 依赖和每秒级的响应让它更适合作为基准而不是默认对手。服务端如何把 Go 原生策略与两个 Python 进程编排在同一个 HTTP 服务里、前端又如何把四种对局模式做成可用的产品，见下一篇《GomokuMind（下）：Go 服务编排、统一策略接口与 React 可视化对弈》。</p>`;export{t as default};
