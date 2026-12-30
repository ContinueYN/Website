const e=`<p>SynapseMind 是我的开源项目，目标只有一个：当学生把一道题、一段解题过程和一个目标交上来时，用 2–6 轮单问对话找到这段求解链上最早失效的认知动作，并给出一张说得清依据的卡点卡。项目第一行写着它的信条——<strong>确定性诊断内核 · 概率性语言外壳</strong>：大模型只负责提议措辞与候选结构，状态、证据和结论由代码判定。上篇拆诊断内核：显式状态机、认知动作图、假设打分、探针选择与答案隔离。</p>
<h2>实现效果</h2>
<h3>一次诊断从交题到出卡</h3>
<p>学生在前端提交题目、自己的过程与答案（可以只交空白，也可以勾「完全不会」），后端进入 <code>SessionService.start</code>：状态从 <code>INGEST</code> 经 <code>PARSED</code>、<code>ALIGNED</code> 落到 <code>PROBE</code>，返回第一问。一次只问一个问题，选项不超过 4 个；回答不是选项时还能走「不知道」通道。</p>
<p>此后每答一题，<code>submit</code> 先用 <code>observe</code> 把这一选项的似然权重加进各假设的 log-odds，再用 <code>decide</code> 判断是否该收束。达标就出卡点卡；未达标由 <code>HypothesisTargetedPlanner</code> 从尚未问过的探针里挑下一题；到轮次上限 6 仍不够确定就安全收束，不硬给结论。卡点卡上学生看到的是：失效层位（<code>L1</code> 概念 / <code>L2</code> 条件转译 / <code>L4</code> 执行）、一句话结论、最多 4 条证据、被排除的竞争假设、后验置信度及「高 / 中 / 低」标签、下一步 3 分钟微课和 24 小时后的迁移验证。</p>
<p>README 里公开的数字都来自可复算脚本，而不是演示截图：</p>
<ul>
<li>规则基线 10 条 golden 回放：10/10 通过，平均 2.40 轮（上限 6），泄漏降级 0 次。</li>
<li>20 道未见题的首问延迟：p50 4.2 s / p95 4.7 s，预算是 8 s，包含现场建图、对齐与探针规划。</li>
<li>100 道未见数学题的结构化合图：100/100 通过 schema 与结构规则，101 次调用、1 次重试，p50 4.17 s / p95 4.83 s。</li>
<li>知识卡检索（可选 RAG）：92 张卡、107 条固定查询，top-1 93/95、top-3 95/95、subject/verification 过滤 6/6、无关查询拒答 6/6，阈值 0.55。</li>
</ul>
<h3>三条边界路径：空白、做完整、想退出</h3>
<ul>
<li><strong>空白作答</strong>：系统不假装能诊断，从 <code>PROBE</code> 经 <code>SCAFFOLD_READY</code> 转入 <code>SCAFFOLD</code> 给脚手架提示；学生提交一段过程后以 <code>WORK_SUBMITTED</code> 回到 <code>PROBE</code>，继续正常诊断。</li>
<li><strong>过程完整</strong>：对齐返回 <code>first_divergence="none"</code>，回放判定为 <code>no_gap</code>，不出探针也不硬造卡点。</li>
<li><strong>显式退出</strong>：<code>exit {"reveal": true}</code> 才会读取 <code>AnswerStore</code> 返回存储解法，同时会话退出诊断链；生成题没有持久化答案，显式退出也只回答「没有存储解法」。</li>
</ul>
<h3>标注题与现场生成题走同一条管线</h3>
<p>目录里的种子题带人工审过的解法图与对齐规则；没见过的题则现场调用模型生成结构化解法图，再经过容错解析、机械修复、结构规则审查、schema 校验和最多一次重试。两者共用同一套状态机、假设计分和探针规划，只在「对齐策略、先验来源、卡面措辞」处分叉。生成题的首问用确定性渲染，不再花一次模型往返——这是首问 p50 从 6.4 s 降到 4.2–4.4 s、p95 从 9.3–11.9 s 降到 4.6–4.7 s 的关键一步（ADR-0004）。</p>
<h2>技术 / 设计 / 架构要点</h2>
<h3>四条公理</h3>
<table>
<thead><tr><th>公理</th><th>落地方式</th></tr></thead>
<tbody>
<tr><td>模型提议，代码决定</td><td>对话推进只认事件与转移表；LLM 输出仅作为候选措辞或候选图，经修复与校验后才可用</td></tr>
<tr><td>证据门禁</td><td>诊断需后验 ≥ 0.80 且领先第二名 ≥ 0.25；低置信继续问或收束，模型自评不进入判定链</td></tr>
<tr><td>验证分级</td><td>按学科能力分 <code>FORMAL</code> / <code>EXECUTABLE</code> / <code>EMPIRICAL</code> / <code>ARGUMENTATIVE</code>，决定是否追问、是否出卡</td></tr>
<tr><td>答案隔离</td><td><code>AnswerStore</code> 与提示词组装物理分离；学习态 DTO 不含 <code>answer</code> / <code>solution</code>；出口再过禁用词与 5-gram 检查</td></tr>
</tbody>
</table>
<h3>核心组件与职责</h3>
<table>
<thead><tr><th>文件</th><th>职责</th></tr></thead>
<tbody>
<tr><td><code>domain/dialogue/table.py</code></td><td>唯一合法转移表：11 个状态、15 个事件、25 条转移，纯函数 <code>next_state</code></td></tr>
<tr><td><code>domain/diagnosis/hypotheses.py</code></td><td>先验、log-odds 证据表、softmax 与 <code>decide</code> 阈值</td></tr>
<tr><td><code>domain/problem/alignment.py</code></td><td>四种对齐策略：规则、类型线索、子句线索、按题分派</td></tr>
<tr><td><code>application/diagnosis/planner.py</code></td><td><code>HypothesisTargetedPlanner</code>：优先问能区分当前前两名假设的探针</td></tr>
<tr><td><code>application/diagnosis/composer.py</code></td><td><code>GraphProbeComposer</code> 与泄漏、回退、影子、灰度四层装饰器</td></tr>
<tr><td><code>application/diagnosis/card_builder.py</code></td><td>标注题与生成题两种卡面构造，引用真实回答而非套话</td></tr>
<tr><td><code>domain/guard/leak.py</code> + <code>infrastructure/guards.py</code></td><td>答案泄漏规则；唯一读取答案库的适配器</td></tr>
<tr><td><code>infrastructure/llm/graph.py</code></td><td>生成图：容错解析、区间声明修复、预算内重试、审计</td></tr>
<tr><td><code>application/diagnosis/knowledge/service.py</code></td><td>可选 RAG：bge-small-zh 向量、阈值 0.55、最多 3 条、引用必须带 source</td></tr>
</tbody>
</table>
<h3>被否决的方案</h3>
<ul>
<li><strong>LangGraph 式图引擎</strong>：显式转移表可以穷举测试、静态审查、逐轮回放；把「下一步能不能问」藏进图框架不值得。</li>
<li><strong>自由编排的多 Agent</strong>：一次一问、6 轮上限、低置信不硬判必须由工程强制，而不是靠 Agent 自觉。</li>
<li><strong>提前引入外部检索引擎</strong>：几十张卡用内存余弦足够，<code>KnowledgeRetriever</code> 端口保留替换点。</li>
</ul>
<h2>原理拆解</h2>
<h3>状态机：把「能不能问」从提示词里拿出来</h3>
<p>会话对象上的 <code>advance(event)</code> 只做一件事：<code>next_state(self.state, event)</code>。表里查不到组合就抛 <code>IllegalTransition</code>，所以任何提示词注入、模型幻觉都不可能把会话带进不存在的状态。表里有几条值得注意的设计：</p>
<ul>
<li><code>PROBE → PROBE</code> 的自环由 <code>PROBE_ANSWERED</code> 驱动，表示「答完一题仍是追问态」；是否出卡由服务层的 <code>decide</code> 守卫决定，守卫通过才发出 <code>DIAGNOSIS_READY</code>。</li>
<li><code>PROBE → STOP</code> 只留给 <code>TURN_LIMIT</code> 与 <code>ABORT</code>；<code>STOP → CLOSED</code>、<code>CLOSED → CLOSED</code> 的 <code>CLOSE</code> 幂等，关闭会话可以安全重放。</li>
<li>转移表还保留了 <code>ALIGN → DIAGNOSE</code> 的近路；<code>SCAFFOLD</code> 是独立子状态，既可回到 <code>PROBE</code>，也可直接关闭。</li>
</ul>
<p>守卫的优先级也写在代码里：<code>decide</code> 先看 <code>0.80 + 0.25</code>，命中就出卡，哪怕这是第 6 轮；没命中再看轮次上限，此时 <code>≥ 0.55</code> 仍出卡但理由写明「带缺失证据报告最优假设」，低于 <code>0.55</code> 才返回 <code>stop</code>，服务层随即发 <code>TURN_LIMIT</code> 并提示「先不给确定卡点」。这样「轮次上限」不会抢走一个已经收敛的结论，也不会在证据不足时硬判。</p>
<h3>假设计分：log-odds 累加与 softmax</h3>
<p>系统只维护三个诊断假设：<code>H_L2</code>（条件转译 / 参数分类，默认先验 0.55）、<code>H_L1</code>（概念不清，0.25）、<code>H_L4</code>（执行错误，0.20）。初始化时把先验归一化后取自然对数作为 logit：<code>logit = ln(prior)</code>。每收到一个选项，查 <code>EVIDENCE</code> 表里该探针、该选项对每个假设的权重并直接相加；缺失键视为 0。后验用 softmax 归一：</p>
<blockquote><p>logit<sub>i</sub> ← ln prior<sub>i</sub> + Σ w<sub>k</sub>(probe, option, i)；posterior<sub>i</sub> = exp(logit<sub>i</sub> − max_j logit<sub>j</sub>) / Σ<sub>m</sub> exp(logit<sub>m</sub> − max_j logit<sub>j</sub>)</p></blockquote>
<p>减去最大值是标准数值稳定写法，不改变结果。用真实权重算一遍：默认先验下，学生对 <code>p_a0_derivative</code> 选 A（权重 <code>H_L2 +0.30</code>、<code>H_L1 −0.55</code>、<code>H_L4 −0.10</code>），后验变成 0.695 / 0.135 / 0.170，领先第二名 0.526，但置信度不到 0.80，<code>decide</code> 继续问；再对 <code>p_boundary_check</code> 选 A（<code>+0.50 / −0.15 / −0.05</code>），后验为 <code>H_L2</code> 0.805、<code>H_L1</code> 0.082、<code>H_L4</code> 0.113，领先 0.692，第 2 轮就满足 <code>0.80 + 0.25</code> 出卡。log-odds 的好处是证据可交换、可累加、可人工逐项复核；代价是权重只能由领域常量维护。</p>
<p>先验并非固定：<code>from_alignment</code> 支持按「聚焦层」切换 <code>FOCUS_PRIORS</code>（L1 → 0.30/0.45/0.25，L4 → 0.35/0.20/0.45）。生成图没有手写节点 id，就用「首个缺失节点的类型」映射层位：<code>READ</code> / <code>CONCEPT</code> 指向 L1，<code>CONDITION</code> / <code>STRATEGY</code> / <code>TRANSFORM</code> / <code>CHECK</code> 指向 L2，<code>COMPUTE</code> 指向 L4。这只是起始偏置，不是能力测评；最终仍看探针证据。「不知道」也有专门处理：<code>observe_unknown</code> 只轻微利好 L1（<code>H_L1 +0.25</code>，其余 <code>+0.05</code>），不把不知道当错选。</p>
<h3>探针选择与对齐：只问有区分度的，只声称「写没写」</h3>
<p><code>HypothesisTargetedPlanner</code> 从未问过的探针里取候选，计算 <code>targets</code> 与当前 top + runner-up 的交集大小，按 <code>(交集, −顺序)</code> 降序排序：并列时优先图中靠前的探针。语义上就是「这一题答完最可能改变前两名的差距」。图很稀疏时交集全为 0，退化为按顺序取第一个未问探针，且绝不重复提问。</p>
<p>对齐是另一个诚实边界。标注题用 <code>RuleBasedAligner</code>，按人工调过的关键词规则给节点判定，取图顺序里第一个缺失节点；生成题用 <code>TypeCueAligner</code>：按七类节点各自的类型线索（如 CONDITION 的「分类、讨论、边界」）加上「过程里有没有写公式」判断该节点是否被提及，<code>CONDITION</code> 还有一条结构判断——同一字母同时出现两个方向的比较式（如 <code>a&lt;=0</code> 与 <code>a&gt;0</code>）即视为已分类讨论；整节点 3-gram 覆盖 ≥ 50% 作为散文兜底。它只能发现「漏了某步」，发现不了「写错了某步」，所以生成题卡面只写「你的过程里没有出现这一步」。</p>
<p>语文这类 <code>NONE</code> 能力级的长句节点由子类 <code>ClauseCueAligner</code> 处理：先按逗号、分号、句号、冒号、顿号切子句，只保留长度 ≥ 4 的子句；每个子句用 <code>difflib</code> 求与过程的最长公共连续子串，≥ 4 才计入匹配长度；匹配占比 ≥ 75% 判 <code>covered</code>，≥ 15% 判 <code>partial</code>，否则 <code>missing</code>。它没有改父类行为，数学与物理仍保持两态结果，避免新中间态悄悄改变已冻结的评测数字。</p>
<h3>生成图门禁：证据校准与反例声明</h3>
<p>模型写的解法图从不被直接信任。<code>review</code> 先做机械修复（如重编号节点、截断超限节点），再给出问题列表；生成图打开 <code>require_evidence</code>，要求每个选项对至少一个目标假设有权重且权重存在正负对比，否则记为 <code>probe_evidence_no_contrast</code>——没有正负对比的探针答了也不改变后验，等于浪费一轮。另一个常见失败是模型写得「过于保守」，全图最大权重只有 ±0.1，任何后验都推不动。</p>
<p><code>_calibrate_evidence</code> 用一个<strong>全图统一系数</strong>解决：取所有选项、假设权重的最大绝对值 <code>peak</code>，只有当 <code>0 &lt; peak &lt; 0.90</code> 时乘上 <code>0.90 / peak</code>，保留三位小数，并记录修复码 <code>evidence_calibrated</code>。统一系数而不是逐探针缩放，是为了保留模型对「哪个探针更有区分度」的相对判断；不缩小、不翻符号。这一步来自 ADR-0003。</p>
<p>图中的关键声明（claim）会交给验证器做反例搜索，返回三态 <code>pass</code> / <code>fail</code> / <code>unknown</code>：<code>pass</code> 的含义只是「未找到反例」，不是证明。若声明被反例否定，走只重写区间的 <code>graph_claim_repair</code>（<code>max_tokens=400</code>），预算为 <code>graph_retry_budget_s</code>（7.5 s）减去已耗时间，不足 1 s 就跳过并记 <code>retry_skipped_budget</code>；仍被否定则丢弃声明并记 <code>claim_dropped_refuted</code>，图继续可用，答案标记为未验证。这是首问 8 s 预算下的取舍。</p>
<h3>答案隔离：三道门与一个装饰器栈</h3>
<p><code>AnswerStore</code> 在全仓只有两处读取：泄漏守卫工厂 <code>AnswerStoreLeakGuardFactory</code>（只取答案与参考解法构造禁用词和参考文本，不外传）以及 <code>SessionService._reveal</code>（仅显式退出）。装配层用 DTO 的序列化排除规则保证学习态响应没有 <code>answer</code> / <code>solution</code>。最后一道是 <code>AnswerLeakGuard</code>：先做 Unicode 归一化（全角转半角、符号统一、去空白），再检查禁用词；若给定了参考解法，则计算候选文本与参考解法的字符级 5-gram 重合率，即「候选 5-gram 集合中出现在参考解法里的比例」，达到 0.60 即命中。题干与每个选项都要过检查，任一命中就整条提示替换为固定的安全回退问题，并记 <code>LEAK_FALLBACK</code>。</p>
<p>守卫被放在 <code>LeakSafeProbeComposer</code> 里，作为最外层装饰器包住整条组装链：规则、模型回退、影子、灰度都在它里面。这样无论内层怎么换、甚至模型被关掉只剩规则实现，出口检查都在。生成题没有存储答案，5-gram 规则无法开火，工厂会退化为只检查「答案是 / 最终答案 / 正确答案」这类通用短语，并把这个缺口写在注释里，而不是伪造一份答案。</p>
<p>装饰器的分工也很清楚：<code>FallbackProbeComposer</code> 在模型改写抛 <code>CompositionFailed</code> 时回退规则并记 <code>fallback</code>；<code>ShadowProbeComposer</code> 永远返回基线，只把两者问题文本的差异记进审计；<code>CanaryProbeComposer</code> 按 <code>sha256(session_id) % 100 &lt; canary_percent</code> 决定是否走候选，没有追踪上下文时走基线。所有装饰器都不碰状态机——状态只由服务层的事件推进。</p>
<h3>通用入口与可选 RAG</h3>
<p>开放学科标签意味着一定有系统不认识的领域。此时能力级为 <code>NONE</code>，进入通用入口：不生成解法图声明，也不出卡点卡探针，而是用确定性的线索匹配给出「已观察到什么、缺什么」，最多问一个澄清问题、最多三个结构探针，必要时经 <code>GenericReview</code> 复核，最后输出结构缺口与下一步补充建议。验证方式决定入口：<code>FORMAL</code> 走形式化检查与反例搜索，<code>EMPIRICAL</code> 做量纲、单位与数值回代，<code>ARGUMENTATIVE</code> 围绕目标、约束、选项与风险组织对话，<code>EXECUTABLE</code> 只运行用户显式提交的代码与测试。</p>
<p>RAG 默认关闭。开启后用 <code>BAAI/bge-small-zh-v1.5</code>（FastEmbed 本地 CPU，512 维）给 92 张知识卡建内存索引，按查询余弦相似度线性扫描，低于 0.55 不返回，最多 3 条。阈值是标定出来的：这 92 张卡、107 条查询下，无关查询最高分 0.490，最弱相关查询 0.608，取 0.35 会让六条无关查询全部通过。引用必须带 <code>source</code>；内部检索端口支持 <code>kind</code> 过滤，Agent 的 <code>search_sources</code> 只用它取 <code>source</code> 类卡。</p>
<h2>代码讲解</h2>
<h3>1. 转移表：<code>domain/dialogue/table.py</code></h3>
<p>这是全仓最该先读的文件。转移表是一个普通字典，键是 <code>(状态, 事件)</code>，值是下一个状态；<code>next_state</code> 查不到就抛异常。下面按主题节选了部分行：</p>
<pre><code class="language-python">TRANSITIONS: dict[Transition, DialogueState] = {
    (DialogueState.INGEST, DialogueEvent.INGESTED): DialogueState.PARSE,
    (DialogueState.PARSE, DialogueEvent.PARSED): DialogueState.ALIGN,
    (DialogueState.ALIGN, DialogueEvent.ALIGNED): DialogueState.PROBE,
    (DialogueState.ALIGN, DialogueEvent.DIAGNOSIS_READY): DialogueState.DIAGNOSE,
    (DialogueState.ALIGN, DialogueEvent.ABORT): DialogueState.STOP,
    # 空白作答从 PROBE 转入 SCAFFOLD，提交过程后回到 PROBE
    (DialogueState.PROBE, DialogueEvent.SCAFFOLD_READY): DialogueState.SCAFFOLD,
    (DialogueState.SCAFFOLD, DialogueEvent.WORK_SUBMITTED): DialogueState.PROBE,
    (DialogueState.PROBE, DialogueEvent.PROBE_ANSWERED): DialogueState.PROBE,
    (DialogueState.PROBE, DialogueEvent.DIAGNOSIS_READY): DialogueState.DIAGNOSE,
    (DialogueState.PROBE, DialogueEvent.TURN_LIMIT): DialogueState.STOP,
    (DialogueState.DIAGNOSE, DialogueEvent.INTERVENTION_STARTED): DialogueState.INTERVENE,
    (DialogueState.INTERVENE, DialogueEvent.VERIFY_SCHEDULED): DialogueState.VERIFY,
    (DialogueState.VERIFY, DialogueEvent.VERIFIED): DialogueState.CLOSED,
    (DialogueState.STOP, DialogueEvent.CLOSE): DialogueState.CLOSED,
    (DialogueState.CLOSED, DialogueEvent.CLOSE): DialogueState.CLOSED,
}

def next_state(state: DialogueState, event: DialogueEvent) -> DialogueState:
    try:
        return TRANSITIONS[(state, event)]
    except KeyError as exc:
        raise IllegalTransition(state, event) from exc
</code></pre>
<p>表是纯数据，没有条件分支，所以「所有状态 × 所有事件」可以穷举单测；非法组合统一抛 <code>IllegalTransition</code>。会话对象只暴露 <code>advance(event)</code>，把当前状态换成查表结果。由于 <code>ALIGN → DIAGNOSE</code>、<code>SCAFFOLD → CLOSED</code> 这些近路都在表里显式存在，读表就能画出完整状态图，不需要去翻提示词。</p>
<h3>2. 证据累加与归一化：<code>domain/diagnosis/hypotheses.py</code></h3>
<p><code>observe</code> 只做加法，<code>_softmax</code> 只做指数归一；两者都不涉及轮次、不读提示词，因此打分过程可以离线复算：</p>
<pre><code class="language-python">def _softmax(self) -> dict[HypothesisId, float]:
    if not self.states:
        return {}
    max_logit = max(state.logit for state in self.states.values())
    weights = {
        hyp_id: math.exp(state.logit - max_logit) for hyp_id, state in self.states.items()
    }
    total = sum(weights.values()) or 1.0
    return {hyp_id: weight / total for hyp_id, weight in weights.items()}

def observe(self, probe_id: str, option_id: str) -> None:
    weights = self.evidence.get(probe_id, {}).get(option_id, {})
    for hyp_id, weight in weights.items():
        if hyp_id in self.states:
            self.states[hyp_id].logit += weight
</code></pre>
<p>缺失的探针或选项得到空字典，等价于零证据；减去 <code>max_logit</code> 保证多次累加后指数不溢出。证据表 <code>self.evidence</code> 是可注入的：种子题用内置 <code>EVIDENCE</code>，学科插件或生成图为自己的图提供权重，而状态机和后验计算一行都不用改。</p>
<h3>3. 出卡还是继续问：<code>decide</code></h3>
<p>阈值顺序在这里一目了然。注意两个 <code>diagnose</code> 分支理由不同，卡面和日志据此区分「证据充分」与「到顶带缺失证据报告」：</p>
<pre><code class="language-python">def decide(self, turn: int, max_turns: int) -> DiagnosisDecision:
    top_id, confidence = self.top()
    _, second = self.runner_up()
    margin = confidence - second

    if confidence &gt;= 0.80 and margin &gt;= 0.25:
        return DiagnosisDecision(
            kind="diagnose", confidence=confidence, runner_up=second,
            reason=f"{top_id} posterior {confidence:.2f}, margin {margin:.2f}",
        )
    if turn &gt;= max_turns:
        if confidence &gt;= 0.55:
            return DiagnosisDecision(
                kind="diagnose", confidence=confidence, runner_up=second,
                reason="turn limit reached; report the best hypothesis with missing evidence",
            )
        return DiagnosisDecision(
            kind="stop", confidence=confidence, runner_up=second,
            reason="turn limit reached below 0.55; do not assert a diagnosis",
        )
    return DiagnosisDecision(
        kind="probe", confidence=confidence, runner_up=second,
        reason="posterior or margin not high enough",
    )
</code></pre>
<p>服务层拿到 <code>kind == "diagnose"</code> 才发 <code>DIAGNOSIS_READY</code> 并调用卡面构造；拿到 <code>stop</code> 则发 <code>TURN_LIMIT</code> 进入只读收束态。决策函数是纯函数，golden 回放每一轮的 <code>(turn, top1, margin, kind)</code> 表就来自它，便于和人工标注逐行对照。</p>
<h3>4. 子句级对齐：<code>domain/problem/alignment.py</code></h3>
<p>下面是 <code>ClauseCueAligner._status_for</code>。它先继承父类的类型线索与整节点兜底，再在子句层面给出 <code>partial</code> 这个中间答案：</p>
<pre><code class="language-python">_CLAUSE = re.compile(r"[,;.:：、]")
_MIN_CLAUSE = 4
_MIN_MATCH = 4
_COVERED_PERCENT = 75
_PARTIAL_PERCENT = 15
def _status_for(self, node: SolutionNode, node_text: str, haystack: str,
                has_formula: bool) -&gt; MatchStatus:
    if self._mentions_cue(node.type, haystack, has_formula):
        return "covered"
    if self._shares_words(node_text, haystack):
        return "covered"
    clauses = [
        clause for clause in self._CLAUSE.split(node_text) if len(clause) &gt;= self._MIN_CLAUSE
    ]
    if not clauses:
        return "covered" if node_text and node_text in haystack else "missing"
    matched = 0
    total = 0
    for clause in clauses:
        total += len(clause)
        run = _longest_common_run(clause, haystack)
        if run &gt;= self._MIN_MATCH:
            matched += run
    percent = (100 * matched) // total
    if percent &gt;= self._COVERED_PERCENT:
        return "covered"
    if percent &gt;= self._PARTIAL_PERCENT:
        return "partial"
    return "missing"
</code></pre>
<p><code>_longest_common_run</code> 用 <code>difflib.SequenceMatcher(..., autojunk=False)</code>，因为长中文过程里 <code>autojunk</code> 会把常见字当噪声，低估真实匹配。子句长度与匹配长度都设 4 的下限，避免「条件」「讨论」这类短片段刷高覆盖率。结果只说明「这一步的过程文字出现了一部分」，所以调用方对 <code>partial</code> 的措辞是「只写到了这一步的一部分」，不会说成概念错误。</p>
<h3>5. 泄漏检测：<code>domain/guard/leak.py</code></h3>
<p>规则短小、无外部依赖，所以可以单独做单测并复用于任何提示词组装器：</p>
<pre><code class="language-python">def find(self, text: str) -> tuple[LeakHit, ...]:
    hits: list[LeakHit] = []
    normalized = normalize(text)
    for token in self._forbidden:
        if normalize(token) and normalize(token) in normalized:
            hits.append(LeakHit(rule="forbidden_token", detail=token))
    if self._reference:
        overlap = word_overlap(text, self._reference)
        if overlap &gt;= self._threshold:
            hits.append(
                LeakHit(
                    rule="ngram_overlap",
                    detail=f"{overlap:.2f} &gt;= {self._threshold:.2f}",
                )
            )
    return tuple(hits)

def is_safe(self, text: str) -> bool:
    return not self.find(text)
</code></pre>
<p><code>normalize</code> 先做小写、去首尾空白、全角符号映射与去空白，避免全半角混写绕过禁用词。<code>word_overlap</code> 定义在 <code>alignment.py</code> 里，是纯字符串助手：把两边归一化去空白后切成字符 5-gram 集合，返回「候选 5-gram 中出现在参考解法里的比例」，默认阈值 0.60。只有禁用词或重合率触发才判泄漏，误报的代价是换一道更保守的提示，漏报的代价是直接给答案，所以阈值偏严。</p>
<h3>6. 装饰器链的内层：<code>application/diagnosis/composer.py</code></h3>
<p><code>LeakSafeProbeComposer</code> 包在任意 <code>ProbeComposer</code> 外面，对问题与全部选项逐一检查；命中时返回固定的回退提问并把动作降级为 <code>hint</code>：</p>
<pre><code class="language-python">def compose(self, problem, probe, *, confidence: float, hint_level: int = 0) -> ProbePrompt:
    prompt = self._inner.compose(
        problem, probe, confidence=confidence, hint_level=hint_level,
    )
    guard = self._guards.for_problem(problem.id)
    texts = (prompt.question, *prompt.options)
    if any(guard.find(text) for text in texts):
        return ProbePrompt(
            action="hint",
            question="先不急着算。你能指出题目里最容易被忽略的那个条件吗？",
            options=("定义域/边界条件", "参数范围", "最值条件", "不确定"),
            hint_level=max(1, hint_level),
            reason_code="LEAK_FALLBACK",
            confidence=round(confidence, 2),
        )
    return prompt
</code></pre>
<p>被包住的内层不知道守卫存在。装配时它在最外侧：<code>build_composer</code> 负责按模式产出规则实现、<code>Shadow(baseline=rule, experiment=llm)</code> 或 <code>Canary(baseline=rule, candidate=Fallback(primary=llm, fallback=rule))</code>，调用方再统一套一层 <code>LeakSafeProbeComposer</code>。回放脚本统计的泄漏降级次数，就是 <code>reason_code == "LEAK_FALLBACK"</code> 的出现次数，要求为 0。</p>
<h3>7. 探针规划：<code>application/diagnosis/planner.py</code></h3>
<p>规划器只做排序，不生成问题，也不修改任何状态：</p>
<pre><code class="language-python">def next(self, session: DialogueSession, graph: SolutionGraph) -> Probe | None:
    candidates = [probe for probe in graph.probes() if probe.id not in session.asked_probe_ids]
    if not candidates:
        return None

    top_ids = {
        hyp_id for hyp_id, _ in (session.hypotheses.top(), session.hypotheses.runner_up())
    }
    scored: list[tuple[int, int, Probe]] = []
    for index, probe in enumerate(candidates):
        overlap = len(top_ids.intersection(probe.targets))
        scored.append((overlap, -index, probe))
    scored.sort(key=lambda item: (item[0], item[1]), reverse=True)
    return scored[0][2]
</code></pre>
<p><code>targets</code> 是每个探针声明的目标假设集合；与前两名假设交集越大，说明答完后验越可能分开。<code>-index</code> 作为第二排序键，使并列时回到图中靠前的探针，保证确定性。返回 <code>None</code> 时服务层不会出卡，而是以「探针已用完但置信度不够」安全停止——证据不足时不编造结论。</p>
<h3>8. 生成题卡面取证据：<code>application/diagnosis/card_builder.py</code></h3>
<p>生成题没有审过的参考解法，卡面不能套用预设话术。<code>_decisive_turn</code> 从最近一条回答往前找，定位「学生选了某个选项，而该选项恰好正向支持最终胜出的假设」的那一轮，再返回它所属的节点和选项原文：</p>
<pre><code class="language-python">def _decisive_turn(session: DialogueSession, problem: Problem, top_id: str
                   ) -&gt; tuple[SolutionNode | None, str]:
    for record in reversed(session.history):
        if record.option_id is None or record.is_unknown:
            continue
        if top_id not in session.hypotheses.supported_by(record.probe_id, record.option_id):
            continue
        try:
            probe = problem.graph.probe(record.probe_id)
        except KeyError:
            continue
        index = "ABCD".find(record.option_id)
        if not 0 &lt;= index &lt; len(probe.options):
            continue
        node = _node_of(problem, record.probe_id)
        if node is None:
            continue
        return node, probe.options[index]
    return None, ""
</code></pre>
<p>返回值交给 <code>_generated_card</code>：拿到节点与选项，就写「你在某一步选了某个选项，这道题更像是某层面的问题」；拿不到就退回对齐阶段报告的缺失节点，并明确说「过程里没有出现这一步」；连节点都没有，才用固定的兜底句。<code>supported_by</code> 复用了打分时的同一份权重表，取所有正权重对应的假设，所以卡面引用的证据和把后验推过阈值的那一票完全一致。若开启 <code>CHC</code> 归因，卡片版本从 <code>0.1</code> 升到 <code>0.2</code>，只增加该节点需求最高的两维与完整七维向量，并附注「题目需求标签，不是能力测评」。</p>`;export{e as default};
