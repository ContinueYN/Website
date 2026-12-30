const e=`<p>PetBattleGame 是我用 Java Swing 写的一个回合制精灵对战桌面游戏：19 只精灵、18 种属性、73 个技能、5 关单人闯关和本地双人对战，内容全部来自 <code>resources/data/</code> 下的四个 JSON 文件，改数据不用改代码。它没有引入任何游戏引擎，战斗循环、伤害公式、克制查表和主题化界面都是手写的，也正因为如此，这个项目成了我把数据驱动、回调解耦和 Swing 自绘一次讲清楚的最好载体。下面按效果、设计要点、原理、代码四部分拆开讲。</p>

<h2>实现效果</h2>

<h3>一个 JFrame，五张路由卡片</h3>
<p>启动后是一个 900×700 的 <code>JFrame</code>（标题「精灵对战」），顶部菜单栏由 <code>MenuManager.createMenuBar()</code> 生成，主区域是 <code>ConsoleUI</code> 持有的一个 <code>CardLayout</code>，挂了五张卡片：首页 <code>home</code>、单人模式 <code>singlePlayer</code>、双人对战 <code>doublePlayer</code>、克制关系 <code>typeChart</code>、精灵介绍 <code>petIntro</code>。首页竖排五个按钮——单人模式、双人对战模式、克制关系介绍、精灵介绍、退出游戏——全部由 <code>UITheme</code> 提供的工厂方法创建，颜色、圆角、悬停态和滚动条样式统一。</p>
<p>需要说明的是：类名叫 <code>ConsoleUI</code>，但它并不是命令行界面，而是整个 Swing 主窗口与页面路由层。项目里没有终端文本模式的战斗，所谓「保留命令行 UI」实际只剩这个类名。</p>

<h3>单人闯关：5 关、最多 6 只、50 回合上限</h3>
<p>点「精灵对战」时，<code>GameController.startSingleBattle</code> 用 <code>JOptionPane.showOptionDialog</code> 列出配置里的全部关卡，选中后进入战斗。关卡阵容完全写在 <code>game_config.json</code> 里：</p>
<table>
<thead><tr><th>关卡</th><th>标题</th><th>NPC</th><th>阵容</th></tr></thead>
<tbody>
<tr><td>1</td><td>初出茅庐</td><td>新手训练师</td><td>normal_cat、grass_bunny</td></tr>
<tr><td>2</td><td>进阶挑战</td><td>进阶训练师</td><td>water_turtle、fire_dragon、grass_bunny</td></tr>
<tr><td>3</td><td>精英试炼</td><td>精英训练师</td><td>light_angel、dark_shadow、ghost_spirit、electric_tiger</td></tr>
<tr><td>4</td><td>大师之路</td><td>大师训练师</td><td>dragon_king、ground_beast、ice_fox、fighting_monkey、flying_eagle</td></tr>
<tr><td>5</td><td>巅峰对决</td><td>冠军</td><td>fairy_pixie、steel_robot、psychic_mind、poison_snake、bug_beetle、dragon_king</td></tr>
</tbody>
</table>
<p>选关之后，玩家用 <code>selectPetsForBattle</code> 的循环下拉框从背包里挑 1~6 只精灵，所有参战精灵先 <code>fullHeal()</code>（回满 HP 和全部技能 PP）再开战。战斗发生在 1100×750 的模态 <code>JDialog</code>（<code>BattlePanel</code>）里：</p>
<ul>
<li>上方两张玩家卡片：左侧是队伍列表，每只精灵一张圆角小卡，当前出战者的名称前带「★」并在边框上用主色描边，HP 条按比例绘制，倒下的精灵额外显示红色的「[已倒下]」；右侧是当前精灵的名称、属性、HP 条与 PP 条（PP 条取该精灵所有技能 <code>pp</code> 之和与 <code>maxPp</code> 之和）。</li>
<li>中间左侧是可滚动的「战斗日志」文本区，右侧是 2×2 的技能按钮网格，按钮文字为 <code>技能名 (当前PP/最大PP)</code>，PP 为 0 时置灰，底部是「关闭战斗」按钮。</li>
<li>单人模式下右侧只显示玩家一的技能面板（<code>GridLayout(isSinglePlayer ? 1 : 2, 1)</code>），NPC 在 <code>startNewTurn</code> 里由 <code>selectNPCSkill()</code> 自动出招，日志会写「NPC的××自动选择了技能：××」。</li>
</ul>
<p>回合结束的判定：一方场上与队伍全部倒下即结束；第 50 回合仍未分胜负，则按双方存活精灵数量裁决，多者胜、相等平局。单人胜利时弹窗「恭喜通过第N关！获得称号：××」并把称号写入 <code>GameData.titles</code>，失败只记录不授称号。</p>

<h3>双人对战：同一套战斗面板，换一个布尔开关</h3>
<p>双人对战入口先用 <code>PetSelectionDialog</code> 依次给玩家一、玩家二各选 1~6 只精灵，可选池是 <code>DataLoader.getAllPets()</code> 给出的全部 19 只模板实例（不是背包）。对话框是左右两个 <code>JList</code>：左边可用、右边已选，配合「添加 →」「← 移除」「确认选择」三个按钮，列表项文本统一是 <code>名称 (属性)</code>。两边都选好后，<code>startDoubleBattle</code> 把双方精灵 <code>fullHeal()</code> 再打开同一个 <code>BattlePanel</code>，只是 <code>isSinglePlayer=false</code>：右侧出现两组技能面板，两位玩家在同一台电脑上轮流点技能，每回合两边都选完才一起结算。</p>

<h3>抽卡、背包、图鉴与克制表</h3>
<ul>
<li><strong>抽卡</strong>：单人页的「精灵抽奖」弹出单抽 / 十连抽两个按钮，抽中的精灵立即加入背包并列出名称与属性。抽卡是从 19 个精灵模板里等概率抽取，允许重复，没有保底、没有稀有度，十连就是连续 10 次单抽。</li>
<li><strong>初始精灵</strong>：<code>singlePlayer.initialPet</code> 指定为 <code>fire_dragon</code>（烈焰龙），所以新开游戏时背包里固定有 1 只。</li>
<li><strong>背包</strong>：卡片形式列出每只精灵的等级、攻击、防御、速度与 HP 条，以及 4 个技能的名称、属性、威力与 PP 条。</li>
<li><strong>精灵介绍（图鉴）</strong>：左侧 <code>JList</code> 列出全部 19 只精灵名，选中后右侧文本区显示属性、等级、HP、攻防速，以及每个技能的威力、命中百分比、最大 PP 和效果标识。</li>
<li><strong>克制关系</strong>：<code>getTypeChartText()</code> 把 <code>type_chart.json</code> 的 18 种属性翻译成「攻击克制 / 攻击被抵抗 / 防守抵抗 / 防守被克制」四行文本。</li>
<li><strong>闯关记录</strong>：每次战斗结束追加一条 <code>{stage, success, title}</code>，用消息框展示「第N关：称号 - 通过/失败」。</li>
</ul>

<table>
<thead><tr><th>维度</th><th>规模</th><th>来源</th></tr></thead>
<tbody>
<tr><td>精灵模板</td><td>19 只，覆盖全部 18 种属性</td><td><code>pets.json</code></td></tr>
<tr><td>技能</td><td>73 个（30 个无特殊效果，43 个带 effect 标识）</td><td><code>skills.json</code></td></tr>
<tr><td>属性克制表</td><td>18 种属性 × 攻防两侧 4 张关系列表</td><td><code>type_chart.json</code></td></tr>
<tr><td>关卡 / 称号</td><td>5 关、5 组成功/失败称号</td><td><code>game_config.json</code></td></tr>
<tr><td>队伍上限 / 技能槽</td><td>每方 6 只、每只 4 个技能</td><td><code>GameController</code> / <code>Pet.addSkill</code></td></tr>
<tr><td>回合上限</td><td>50 回合，超时按存活数判胜</td><td><code>BattlePanel.startNewTurn</code></td></tr>
</tbody>
</table>

<h2>技术 / 设计 / 架构要点</h2>

<h3>分层与目录</h3>
<table>
<thead><tr><th>层</th><th>位置</th><th>职责</th></tr></thead>
<tbody>
<tr><td>入口与控制器</td><td><code>main/app/</code>：<code>Main</code>、<code>GameController</code></td><td>启动、关卡与抽卡流程、称号结算、战斗回调装配</td></tr>
<tr><td>数据层</td><td><code>main/data/</code>：<code>DataLoader</code>、<code>JsonDataManager</code></td><td>Gson 读写 JSON、模板缓存、按 ID 克隆实例、克制倍率查询</td></tr>
<tr><td>模型层</td><td><code>main/model/</code>：<code>Pet</code>、<code>Skill</code>、<code>GameData</code></td><td>精灵/技能实体与玩家数据容器</td></tr>
<tr><td>界面层</td><td><code>main/ui/</code>：<code>ConsoleUI</code>、<code>BattlePanel</code>、<code>PetSelectionDialog</code>、<code>UITheme</code>、<code>MenuManager</code>、<code>InputHandler</code></td><td>路由、战斗对话框与回合循环、选择对话框、主题与自绘</td></tr>
<tr><td>配置</td><td><code>resources/data/*.json</code></td><td>全部内容数据</td></tr>
</tbody>
</table>

<h3>数据驱动的四个关键决定</h3>
<ul>
<li><strong>内容即配置</strong>：精灵的基础属性、技能 ID 列表、技能数值与效果标识、克制表、关卡阵容、称号文本全部在 JSON 里。新增一只精灵只需要在 <code>pets.json</code> 加一条并引用已有技能 ID。</li>
<li><strong>模板与实例分离</strong>：<code>DataLoader</code> 用三个静态 <code>Map</code> 存模板（<code>petTemplates</code>、<code>skillTemplates</code>、<code>typeChart</code>），<code>createPet</code> / <code>getSkill</code> 每次都 <code>new</code> 出新对象并复制字段。这样玩家背包里那只被打到 0 HP 的烈焰龙，不会污染模板池，下一关的 NPC 或新抽到的同名精灵仍是满状态。</li>
<li><strong>Gson 直接映射成 <code>Map&lt;String, Object&gt;</code></strong>：不写一长串 POJO 也行，代价是 JSON 数字全部变成 <code>Double</code>，所有整数都要显式 <code>((Double) x).intValue()</code>，以及中文键名（<code>"攻击方"</code>）直接出现在代码里。这是数据驱动最典型的一笔「税」。</li>
<li><strong>回调解耦战斗</strong>：<code>ConsoleUI.BattleCallback</code> 只有四个方法——<code>getPlayer1Pets</code>、<code>getPlayer2Pets</code>、<code>selectSkill</code>、<code>onBattleEnd</code>。战斗面板只认接口，不知道对面是 NPC 还是玩家二；<code>GameController</code> 用匿名类装配这些回调，把「战斗结果」翻译成「称号 + 记录 + 弹窗」。</li>
</ul>

<h3>模式落地核对：文档写的与代码里真正有的</h3>
<p>仓库里的 <code>md/DESIGN_PATTERNS.md</code> 列了五种模式。我按代码逐条核对后，如实标注实际形态：</p>
<table>
<thead><tr><th>模式</th><th>落地位置</th><th>实际形态与说明</th></tr></thead>
<tbody>
<tr><td>MVC（近似）</td><td>model / data / ui / app</td><td>模型、数据访问、视图确实分层；但回合循环与伤害计算写在 <code>BattlePanel</code> 里，<code>GameController</code> 不跑战斗循环，只做流程编排与结算。文档里的时序图也是这么画的，所以更准确的说法是「模型—视图—控制器 + 视图内战斗循环」。</td></tr>
<tr><td>工厂 / 原型</td><td><code>DataLoader.createPet</code>、<code>getSkill</code></td><td>从模板克隆实例：基础属性走全参构造，技能逐个查表后 <code>addSkill</code>。</td></tr>
<tr><td>静态缓存（单例效果）</td><td><code>DataLoader</code> 的静态 <code>Map</code></td><td>全进程一份缓存，<code>init()</code> 由 <code>GameController.init</code> 调用一次。是真的静态状态，不是带 <code>getInstance()</code> 的经典单例。</td></tr>
<tr><td>回调 / 观察者</td><td><code>BattleCallback</code>、<code>Consumer&lt;List&lt;Pet&gt;&gt;</code>、Swing <code>ActionListener</code></td><td>战斗结束、选精灵完成、按钮点击三处都是回调驱动。</td></tr>
<tr><td>表驱动</td><td><code>type_chart.json</code> + <code>getTypeMultiplier</code></td><td>克制关系是一张查表，不是嵌套 <code>if</code>。</td></tr>
<tr><td>策略（形式化）</td><td><code>Skill.effect</code> 的 <code>switch</code></td><td>目前是 <code>applySkillEffect</code> 里按字符串分支，没有多态的策略类层次；且只有 <code>heal</code> 真的改了状态，其余分支只写日志。文档里「策略模式」指的是这个扩展点，而不是已完成的多态实现。</td></tr>
</tbody>
</table>

<h3>取舍与已知边界</h3>
<ul>
<li><strong>进度不落盘</strong>：<code>JsonDataManager</code> 准备了 <code>saveGameData</code> / <code>loadGameData</code>（读写 <code>save_data.json</code>），<code>GameData</code> 的注释也写着「为未来持久化扩展预留」，但 <code>GameController</code> 没有任何保存/读取调用。背包、称号、闯关记录是纯内存状态，关掉窗口即清空。</li>
<li><strong>配置里有、代码里还没读的字段</strong>：<code>game.maxTurns</code>、<code>game.maxPets</code>、<code>singlePlayer.expPerWin</code> 目前只在 JSON 里；实际上限 50 回合硬编码在 <code>BattlePanel</code>，6 只硬编码在 <code>Math.min(6, availablePets.size())</code>，<code>Pet.gainExp</code> 与升级逻辑写好了但没有调用点，因此战斗后不会升级。</li>
<li><strong>菜单栏是装饰</strong>：<code>MenuManager</code> 的「新游戏 / 退出 / 关于」没有绑定 <code>ActionListener</code>，属于预留骨架。</li>
<li><strong>数据加载路径是相对路径</strong>：<code>JsonDataManager.RESOURCE_PATH = "resources/data/"</code>，所以运行命令必须把 <code>resources</code> 放进 classpath 或作为工作目录，这一点写在 README 的启动命令里。</li>
</ul>

<h2>原理拆解</h2>

<h3>回合循环是一个显式状态机</h3>
<p><code>BattlePanel</code> 没有用线程或死循环，而是把一回合拆成若干由 Swing <code>Timer</code> 推进的状态。状态变量只有几个：<code>turnCount</code>、<code>battleEnded</code>、<code>waitingForPlayer1/2</code>、<code>selectedSkill1/2</code>。流程是：</p>
<ol>
<li><strong>开战</strong>：<code>startBattle()</code> 从回调取双方队伍，<code>currentPet1/2</code> 指向各自 0 号位，打印开场日志，500ms 后进入第一回合。</li>
<li><strong>回合开始</strong>：<code>startNewTurn()</code> 先 <code>turnCount++</code>，若 <code>&gt; 50</code> 直接按存活数结算；否则重置按钮与两个已选技能，置 <code>waitingForPlayer1 = waitingForPlayer2 = true</code>，刷新玩家一技能按钮（双人时刷新玩家二），单人时调用 <code>selectNPCSkill()</code> 填好 <code>selectedSkill2</code> 并把 <code>waitingForPlayer2</code> 置 false。</li>
<li><strong>等待输入</strong>：玩家点按钮触发 <code>handleSkillSelection</code>，从按钮文本 <code>split("\\\\(")</code> 取回技能名，在当前精灵的技能列表里匹配到 <code>Skill</code> 对象，置为 <code>selectedSkill1</code>（或 2）并把按钮染成 <code>UITheme.SUCCESS</code>。只有 <code>waitingForX</code> 为真且尚未选择时才允许写入，防止重复点。</li>
<li><strong>双方就绪</strong>：<code>checkBothSelected()</code> 在两个 <code>selectedSkill</code> 均非空时禁用所有按钮并调用 <code>executeTurn()</code>。</li>
<li><strong>结算</strong>：按速度决定先后（<code>currentPet1.getSpeed() &gt;= currentPet2.getSpeed()</code>，同速玩家一先手），先手方 <code>performAction</code>，若没有结束战斗再让后手方行动；随后 <code>updateStatus()</code> 刷新血条与队伍列表，<code>checkPetSwitch()</code> 把倒下的当前精灵换成队伍中下一只存活的，1500ms 后进入下一回合。</li>
<li><strong>结束</strong>：<code>endBattle(winner)</code> 置 <code>battleEnded</code>、禁用按钮、调 <code>callback.onBattleEnd(winner)</code>，由 <code>GameController</code> 完成称号发放。</li>
</ol>
<p>这套状态机的关键不变量是：<code>executeTurn</code> 只在双方都锁定技能后执行一次，且 <code>battleEnded</code> 一旦为真，<code>startNewTurn</code> 立即返回，避免延迟的 <code>Timer</code> 回调在战斗结束后再推一回合。所有回调都发生在事件分发线程（EDT）上，因此代码里可以直接 <code>setText</code>、<code>repaint</code>，不需要 <code>SwingUtilities.invokeLater</code> 包裹。</p>

<h3>伤害公式：等级、攻防比与克制倍率</h3>
<p>核心就一行公式（<code>calculateDamage</code>）：</p>
<blockquote><p><strong>base = (level × 2 / 5 + 2) × power × (attack / defense) / 50 + 2</strong>，最终伤害 = <strong>(int)(base × typeMultiplier × randomFactor)</strong>，其中 <code>randomFactor ∈ [0.85, 1.0)</code>。</p></blockquote>
<p>把它拆开看：<code>(level × 2 / 5 + 2)</code> 是随等级缓慢增长的等级项，5 级时等于 4.0；<code>power</code> 是技能威力；<code>attack / defense</code> 让攻防变成比值而非差值，防御高 1 倍伤害就减半；<code>/ 50 + 2</code> 把数值压到个位到十位量级。属性克制只有三档：攻击方 <code>克制</code> 列表包含防守方属性 → 2.0；<code>被抵抗</code> 列表包含 → 0.5；其他或属性未收录 → 1.0。注意 <code>getTypeMultiplier</code> 只读 <code>type_chart.json</code> 里每个属性的「攻击方」一侧，<code>被攻击方</code> 一侧只服务于「克制关系介绍」页的文本展示。</p>
<p>代入两组真实数值：</p>
<ul>
<li>5 级烈焰龙（攻击 35）用「火球」（火系，威力 40，命中 100）打水灵龟（防御 40，水系）：base = 4.0 × 40 × (35/40) / 50 + 2 = 4.8；火系打水系在 <code>被抵抗</code> 列表里 → ×0.5 = 2.4；再乘 [0.85, 1.0) → 2.04~2.4，取整后固定为 2 点。这就是「效果不佳...」。</li>
<li>5 级草木兔（攻击 28）用「藤鞭」（草系，威力 40）打水灵龟：base = 4.0 × 40 × (28/40) / 50 + 2 = 4.24；草系 <code>克制</code> 列表含水系 → ×2.0 = 8.48；随机后取整为 7 或 8 点，日志带「效果拔群！」。</li>
</ul>
<p>同一个公式里随机项只占 15% 的浮动，主导伤害的是属性克制（2 倍 / 0.5 倍）和攻防比，这符合「靠克制以弱胜强」的设计意图。取整用 <code>(int)</code> 截断而非四舍五入，所以低威力技能的伤害会被系统性压低一点，这在小数值体系里是可以接受的偏差。</p>

<h3>命中、PP 与技能效果</h3>
<ul>
<li><strong>PP</strong>：<code>performAction</code> 开头先检查 <code>skill.canUse()</code>（即 <code>pp &gt; 0</code>），通过后立刻 <code>usePp()</code> 扣 1。命中判定在扣 PP 之后，所以未命中也会消耗 PP，符合直觉。</li>
<li><strong>命中</strong>：<code>random.nextInt(100) &gt;= accuracy</code> 判为未命中。命中 100 的技能永远不会失手；命中 90 的技能有 10% 概率落空；命中 0–100 之外的值没有做裁剪，由数据文件保证合法。</li>
<li><strong>伤害型 vs 效果型</strong>：<code>skill.getPower() &gt; 0</code> 走伤害分支；<code>power == 0</code> 才进入 <code>applySkillEffect</code>。这带来一个必须如实说明的边界：<code>skills.json</code> 里有 <code>burn</code>、<code>freeze</code>、<code>paralyze</code>、<code>lower_attack</code>、<code>raise_defense</code> 等 43 个带 effect 的技能，但带威力的技能即使写了 <code>effect</code> 也不会触发效果——<code>flame_wave</code>（威力 60，<code>effect: burn</code>，<code>effectChance: 10</code>）实际上只是一次火系攻击。</li>
<li><strong>效果分支的完成度</strong>：<code>applySkillEffect</code> 先掷 <code>effectChance</code>，然后 <code>switch (effect)</code>。<code>heal</code> 是唯一真正改变状态的分支（恢复 <code>maxHp / 2</code>，由 <code>Pet.heal</code> 封顶到最大 HP）；<code>raise_attack</code>、<code>raise_defense</code>、<code>raise_speed</code>、<code>lower_attack</code>、<code>lower_defense</code>、<code>lower_speed</code> 只写一行日志，没有改 <code>Pet</code> 的字段，也没有回合结算的增益表。所以「龟壳防御」这类技能目前是纯提示性的。</li>
</ul>

<h3>抽卡：等概率、可重复、即入包</h3>
<p>抽卡的全部实现是 <code>DataLoader.createRandomPet()</code>：把 <code>petTemplates.keySet()</code> 转成 <code>List</code>，用 <code>random.nextInt(size)</code> 取一个 ID，再 <code>createPet</code> 克隆。它决定了三件事：</p>
<ol>
<li><strong>概率</strong>：19 只精灵各 1/19，没有稀有度权重，也没有 <code>pets.json</code> 里的权重字段可读。</li>
<li><strong>顺序</strong>：<code>petTemplates</code> 是 <code>HashMap</code>，<code>keySet()</code> 的迭代顺序由哈希决定，与 <code>pets.json</code> 的书写顺序无关——抽卡结果不依赖配置顺序，但如果以后要做「按展示顺序的保底计数」，就得改用 <code>LinkedHashMap</code>。</li>
<li><strong>重复</strong>：没有去重，抽到已有的精灵照样进背包。<code>GameData.addPet</code> 只是 <code>playerPets.add(pet)</code>，所以背包可以有两只烈焰龙，它们是两个独立实例，各自有 HP 和 PP。</li>
</ol>
<p>如果以后要加权重，改动范围很小：在 <code>pets.json</code> 为每只精灵加 <code>weight</code> 字段，在 <code>loadPets</code> 里读出来，<code>createRandomPet</code> 改成按权重前缀和取随机数即可，抽卡入口 <code>doSingleGacha</code> / <code>doTenGacha</code> 完全不用动。</p>

<h3>NPC 不是乱点技能</h3>
<p><code>BattlePanel</code> 维护一个 <code>Map&lt;Pet, Integer&gt; npcSkillIndexMap</code>，记录该 NPC 精灵「下次从第几个技能开始找」。每次 <code>selectNPCSkill()</code> 从该索引出发环形遍历 <code>currentPet2.getSkills()</code>，取第一个 <code>canUse()</code> 的技能，并把下次的起始索引设为 <code>(idx + 1) % size</code>。效果是四个技能按顺序轮流出招，某个技能 PP 耗尽会被跳过；只有全部技能都不可用时才返回 <code>null</code>，此时 <code>performAction</code> 会输出「没有可用技能了！」并放弃行动。这套策略简单、可预测，而且不依赖任何随机数，复盘时日志能完整还原 NPC 的行为。</p>
<p>顺带一提：<code>BattleCallback.selectSkill(Pet, String)</code> 在接口里定义，<code>GameController</code> 的两个匿名实现也写了，但 <code>BattlePanel</code> 从未调用它——真人玩家靠点按钮，NPC 靠上面的轮转。这是接口先于实现的一处遗留。</p>

<h3>EDT、Timer 与自绘：Swing 的三条纪律</h3>
<ul>
<li><strong>入口只在 EDT 建 UI</strong>：<code>Main.main</code> 先 <code>UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName())</code> 贴近系统外观，再在 <code>SwingUtilities.invokeLater</code> 里依次创建 <code>GameController</code>、<code>init()</code>、<code>ConsoleUI</code> 并显示。所有后续交互都在 EDT 上，<code>BattlePanel</code> 的 <code>Timer</code> 回调也一样。</li>
<li><strong>节奏靠 <code>javax.swing.Timer</code> 而不是 <code>sleep</code></strong>：开战 500ms、回合间隔 1500ms 都是单次触发的 <code>Timer</code>（<code>setRepeats(false)</code>），回调回到 EDT，既不会阻塞界面重绘，也不需要自己做线程同步。</li>
<li><strong>局部刷新靠 <code>revalidate() + repaint()</code></strong>：<code>updatePlayerPetList</code> 每次都 <code>removeAll()</code> 后按当前状态重建每只精灵的卡片并 <code>revalidate()</code>、<code>repaint()</code>，用「重建」代替「增量改标签」，在队伍不超过 6 只时开销可以忽略。</li>
<li><strong>自定义绘制</strong>：<code>UITheme</code> 没有引入第三方 LookAndFeel，而是把颜色、字体（按 <code>Microsoft YaHei UI → 微软雅黑 → PingFang SC → Noto Sans CJK SC → SimHei → SansSerif</code> 顺序回退）、按钮样式（<code>ButtonType</code> 枚举五种配色）集中管理，按钮和卡片通过重写 <code>paintComponent</code> 用 <code>Graphics2D</code> + <code>RoundRectangle2D</code> 画圆角、边框和文字；滚动条用继承 <code>BasicScrollBarUI</code> 的 <code>ModernScrollBarUI</code> 去掉箭头按钮、把滑块画成圆角色条。<code>applyGlobalTheme()</code> 再把 <code>Panel / TextArea / List / Menu</code> 等 <code>UIManager</code> 键统一成深色，兜住 <code>JOptionPane</code> 这类没被直接样式化的组件。</li>
</ul>
<p>这里有一个我在复盘时发现的已知瑕疵：<code>ConsoleUI.showBattlePanel</code> 先调用 <code>panel.showDialog()</code>，而 <code>showDialog()</code> 内部已经用 <code>SwingUtilities.invokeLater(startBattle)</code> 启动了战斗，并在模态对话框关闭后才返回；返回后 <code>showBattlePanel</code> 又调用了一次 <code>panel.startBattle()</code>。第一次是正常路径，第二次发生在对话框已 <code>dispose</code> 之后，会再次触发一串已失效面板上的 <code>Timer</code> 与刷新。正确做法是删掉 <code>showBattlePanel</code> 里那一行显式调用，让 <code>showDialog</code> 内部统一负责。</p>

<h2>代码讲解</h2>

<h3>1. 配置先行：<code>type_chart.json</code> 的结构</h3>
<p>每种属性是一个键，下面固定两个子对象「攻击方」和「被攻击方」，各带两张属性列表。战斗只查「攻击方」的 <code>克制</code> 与 <code>被抵抗</code>，另外两张是给说明页面用的冗余表达——好处是改表时不容易写反方向。</p>
<pre><code class="language-json">{
  "火系": {
    "攻击方": {
      "克制": ["草系", "冰系", "虫系", "机械系"],
      "被抵抗": ["水系", "地系", "龙系"]
    },
    "被攻击方": {
      "抵抗": ["草系", "冰系", "萌系", "虫系", "机械系"],
      "被克制": ["水系", "地系"]
    }
  },
  "水系": {
    "攻击方": {
      "克制": ["火系", "地系", "机械系"],
      "被抵抗": ["草系", "冰系", "龙系"]
    }
  }
}</code></pre>
<p>18 种属性分别是：火、水、草、光、恶、幽、普通、地、冰、龙、电、毒、虫、武、翼、萌、机械、幻。同一文件里「攻击方」与「被攻击方」是对偶描述，例如火系攻击克制草系，对应草系的「被攻击方.被克制」里包含火系；数据文件目前人工保持一致。</p>

<h3>2. <code>DataLoader</code>：从模板克隆出独立实例</h3>
<p><code>init()</code> 依次加载精灵、技能、克制表。加载精灵时先把每条 JSON 读成 <code>Pet</code> 模板放进 <code>petTemplates</code>（注意 <code>level</code> 用了 <code>getOrDefault(..., 5.0)</code> 兜底）；真正交给游戏逻辑的是 <code>createPet</code> / <code>getSkill</code> 产出的副本：</p>
<pre><code class="language-java">public static Pet createPet(String petId) {
    Pet template = petTemplates.get(petId);
    if (template == null) return null;
    Pet pet = new Pet(template.getId(), template.getName(), template.getType(),
            template.getLevel(), template.getMaxHp(), template.getAttack(),
            template.getDefense(), template.getSpeed());
    pet.setSkillIds(new ArrayList&lt;&gt;(template.getSkillIds()));
    for (String skillId : template.getSkillIds()) {
        Skill skill = getSkill(skillId);
        if (skill != null) {
            pet.addSkill(skill);
        }
    }
    return pet;
}

public static Skill getSkill(String skillId) {
    Skill template = skillTemplates.get(skillId);
    if (template == null) return null;
    return new Skill(template.getId(), template.getName(), template.getType(),
            template.getPower(), template.getAccuracy(), template.getPp(),
            template.getEffect(), template.getEffectChance());
}</code></pre>
<p>全参构造器把 <code>currentHp</code> 初始化为 <code>maxHp</code>、<code>exp</code> 归零、<code>expToLevel = level * 100</code>；每个技能也是新的 <code>Skill</code> 实例，所以战斗里的 <code>usePp()</code> 只影响这一只精灵手里的技能，模板的 25 点 PP 始终是 25。这个「查表 + 克隆」的结构就是文档里所说的工厂/原型，<code>createRandomPet</code> 与 <code>getAllPets</code> 都复用它。</p>

<h3>3. <code>JsonDataManager</code>：Gson 泛型读写与容错</h3>
<p>所有 JSON 读取都收敛到两个泛型方法。注意路径是相对工作目录的 <code>resources/data/</code>，读写都用 try-with-resources 保证关闭；读失败打印堆栈并返回 <code>null</code>，由调用方判空，写失败静默。</p>
<pre><code class="language-java">private static final Gson gson = new GsonBuilder().setPrettyPrinting().create();
private static final String RESOURCE_PATH = "resources/data/";

public static &lt;T&gt; T loadJson(String fileName, Type type) {
    try (Reader reader = new FileReader(RESOURCE_PATH + fileName)) {
        return gson.fromJson(reader, type);
    } catch (IOException e) {
        e.printStackTrace();
        return null;
    }
}

public static &lt;T&gt; void saveJson(String fileName, T data) {
    try (Writer writer = new FileWriter(RESOURCE_PATH + fileName)) {
        gson.toJson(data, writer);
    } catch (IOException e) {
        e.printStackTrace();
    }
}

public static Map&lt;String, Object&gt; loadTypeChart() {
    Type type = new TypeToken&lt;Map&lt;String, Object&gt;&gt;() {}.getType();
    return loadJson("type_chart.json", type);
}</code></pre>
<p><code>TypeToken&lt;Map&lt;String, Object&gt;&gt;</code> 是 Gson 处理泛型擦除的标准写法。因为目标类型是 <code>Object</code>，嵌套数组会变成 <code>ArrayList</code>、数字会变成 <code>Double</code>，这就是 <code>DataLoader</code> 里到处是 <code>((Double) petData.get("maxHp")).intValue()</code> 的原因。同样的 <code>saveJson</code> 也被 <code>saveGameData</code> 用来写 <code>save_data.json</code>，只是目前没有调用方。</p>

<h3>4. <code>GameController</code>：抽卡入口</h3>
<p>抽卡在控制器侧只有「取随机实例 + 入包」两步，单抽与十连的差别只是一个 <code>for</code> 循环。这也意味着重复与不重复的处理完全落在 <code>DataLoader.createRandomPet</code> 与 <code>GameData.addPet</code>，控制器不参与概率计算。</p>
<pre><code class="language-java">public Pet doSingleGacha() {
    Pet pet = DataLoader.createRandomPet();
    if (pet != null) {
        gameData.addPet(pet);
    }
    return pet;
}

public List&lt;Pet&gt; doTenGacha() {
    List&lt;Pet&gt; pets = new ArrayList&lt;&gt;();
    for (int i = 0; i &lt; 10; i++) {
        Pet pet = DataLoader.createRandomPet();
        if (pet != null) {
            pets.add(pet);
            gameData.addPet(pet);
        }
    }
    return pets;
}</code></pre>
<p>界面侧 <code>ConsoleUI.showGacha()</code> 在按钮的 <code>ActionListener</code> 里直接调用这两个方法，把返回结果拼成「恭喜获得：」多行文本。因为 <code>addPet</code> 是 <code>playerPets.add</code>，抽到的每只精灵都立刻出现在背包与战斗选人列表里，没有「临时仓库」这一步。</p>

<h3>5. <code>GameController</code>：战斗回调里的称号结算</h3>
<p>单人关卡战斗的 <code>onBattleEnd</code> 把「谁赢了」翻译成记录与称号。关卡号在启动战斗时从配置里用 <code>((Double) stage.get("stage")).intValue()</code> 取出并捕获到匿名类中；称号表按关卡号匹配，胜取 <code>success</code>、负取 <code>fail</code>。注意 <code>BattlePanel</code> 传给回调的胜者字符串固定是「玩家一 / 玩家二 / 平局」，所以这里用 <code>"玩家".equals(winner) || "玩家一".equals(winner)</code> 同时兼容两种写法。</p>
<pre><code class="language-java">@Override
public void onBattleEnd(String winner) {
    boolean isWin = "玩家".equals(winner) || "玩家一".equals(winner);
    List&lt;Map&lt;String, Object&gt;&gt; titlesList = (List&lt;Map&lt;String, Object&gt;&gt;)gameConfig.get("titles");
    String title = "";
    for (Map&lt;String, Object&gt; t : titlesList) {
        if (((Double)t.get("stage")).intValue() == stageNumber) {
            title = isWin ? (String)t.get("success") : (String)t.get("fail");
            break;
        }
    }
    gameData.addStageRecord(stageNumber, isWin, title);
    if (isWin) {
        gameData.addTitle(title);
        JOptionPane.showMessageDialog(ui.getFrame(), "恭喜通过第" + stageNumber + "关！\\n获得称号：" + title, "胜利", JOptionPane.INFORMATION_MESSAGE);
    } else {
        JOptionPane.showMessageDialog(ui.getFrame(), "很遗憾，挑战失败！", "失败", JOptionPane.WARNING_MESSAGE);
    }
}</code></pre>
<p><code>GameData.addStageRecord</code> 每次追加一条记录（允许同一关重复挑战、重复记录）；<code>addTitle</code> 带 <code>contains</code> 去重，所以同一称号只会出现一次。失败场次也会写入记录但不发称号，于是「闯关记录」里能看到失败史，而称号栏保持干净。</p>

<h3>6. <code>BattlePanel.executeTurn</code>：速度排序与一回合编排</h3>
<p>这是整个回合循环的核心。先比较速度决定先手（<code>&gt;=</code> 让同速时玩家一优先），然后按顺序执行两次 <code>performAction</code>；两次行动之间用 <code>!checkBattleEnd()</code> 短路——先手把后手打倒并导致队伍全灭时，后手不会再出手。结算完刷新状态，若战斗未结束，再处理换宠并用 1500ms 的 <code>Timer</code> 把控制权交回 <code>startNewTurn</code>。</p>
<pre><code class="language-java">private void executeTurn() {
    boolean player1First = currentPet1.getSpeed() &gt;= currentPet2.getSpeed();

    if (player1First) {
        if (selectedSkill1 != null) {
            performAction("玩家一", currentPet1, currentPet2, selectedSkill1);
        }
        if (!checkBattleEnd() &amp;&amp; selectedSkill2 != null) {
            performAction("玩家二", currentPet2, currentPet1, selectedSkill2);
        }
    } else {
        if (selectedSkill2 != null) {
            performAction("玩家二", currentPet2, currentPet1, selectedSkill2);
        }
        if (!checkBattleEnd() &amp;&amp; selectedSkill1 != null) {
            performAction("玩家一", currentPet1, currentPet2, selectedSkill1);
        }
    }

    updateStatus();

    if (!battleEnded) {
        checkPetSwitch();
        Timer timer = new Timer(1500, e -&gt; startNewTurn());
        timer.setRepeats(false);
        timer.start();
    }
}</code></pre>
<p><code>checkBattleEnd</code> 本身有两层职责：用 <code>stream().noneMatch(Pet::isAlive)</code> 判断任一方是否全灭，若全灭就调用 <code>endBattle</code> 并返回 <code>true</code>；否则返回 <code>false</code>。<code>endBattle</code> 会同步调用 <code>callback.onBattleEnd(winner)</code>，所以 <code>battleEnded</code> 在 <code>updateStatus</code> 之前就已经置位。</p>

<h3>7. <code>performAction</code> 与伤害公式</h3>
<p>行动函数把「PP → 命中 → 伤害或效果」串成一条直线。下面是去掉日志与提示后的主体，以及被单独抽出的 <code>calculateDamage</code>；<code>DataLoader.getTypeMultiplier(skill.getType(), defender.getType())</code> 这一行说明克制判定用的是<strong>技能属性</strong>（不是精灵属性）对防守方属性。</p>
<pre><code class="language-java">skill.usePp();
log(String.format("%s的%s使用了%s！", attackerName, attacker.getName(), skill.getName()));

Random random = new Random();
if (random.nextInt(100) &gt;= skill.getAccuracy()) {
    log(String.format("%s的%s没有命中！", attackerName, attacker.getName()));
    return;
}

if (skill.getPower() &gt; 0) {
    double typeMultiplier = main.data.DataLoader.getTypeMultiplier(skill.getType(), defender.getType());
    int damage = calculateDamage(attacker, defender, skill, typeMultiplier);
    defender.takeDamage(damage);
    // 根据 typeMultiplier 输出「效果拔群！」「效果不佳...」并记录伤害与控制倒下
} else {
    applySkillEffect(skill, attacker, defender, attackerName, defender.getName());
}

private int calculateDamage(Pet attacker, Pet defender, Skill skill, double typeMultiplier) {
    Random random = new Random();
    double baseDamage = (attacker.getLevel() * 2.0 / 5 + 2) * skill.getPower() * (attacker.getAttack() * 1.0 / defender.getDefense()) / 50 + 2;
    double randomFactor = 0.85 + random.nextDouble() * 0.15;
    return (int)(baseDamage * typeMultiplier * randomFactor);
}</code></pre>
<p>几个实现细节：<code>attacker.getAttack() * 1.0</code> 是为了避开整数除法；<code>defender.takeDamage(damage)</code> 在 <code>Pet</code> 内部用 <code>Math.max(0, currentHp - damage)</code> 保证 HP 不为负；随机数每次调用新建 <code>Random</code>，在低频的回合制里没有性能问题。未命中时提前 <code>return</code>，等于放弃行动但不影响后续结算。</p>

<h3>8. 技能效果的分发</h3>
<p>效果系统只有两个关卡：先过 <code>effectChance</code> 的概率门，再按效果字符串分支。下面保留了入口与两个分支，其余 <code>raise_*</code> / <code>lower_*</code> 分支结构相同，都只写一行日志。</p>
<pre><code class="language-java">private void applySkillEffect(Skill skill, Pet attacker, Pet defender, String attackerName, String defenderName) {
    String effect = skill.getEffect();
    if (effect == null || effect.isEmpty()) return;

    Random random = new Random();
    if (random.nextInt(100) &gt;= skill.getEffectChance()) {
        return;
    }

    switch (effect) {
        case "heal":
            int healAmount = attacker.getMaxHp() / 2;
            attacker.heal(healAmount);
            log(String.format("%s的%s恢复了%d点HP！", attackerName, attacker.getName(), healAmount));
            break;
        case "raise_attack":
            log(String.format("%s的%s的攻击力提升了！", attackerName, attacker.getName()));
            break;
        // 其余 raise_defense / raise_speed / lower_attack / lower_defense / lower_speed 同样只写日志
    }
}</code></pre>
<p>因为「提升/降低」分支没有改 <code>Pet</code> 字段，也没有对应的回合末结算，想让这些技能真正生效，需要给 <code>Pet</code> 加一层阶段加成（例如 <code>attackStage</code> 与一个 <code>effectiveAttack()</code> 方法）并在 <code>startNewTurn</code> 里处理回合数；这也是从「可演示」走向「可玩」最自然的下一步改动。</p>

<h3>9. <code>UITheme</code>：用 <code>paintComponent</code> 自绘按钮</h3>
<p>项目没有用图片九宫格或外部主题库，所有控件外观都在 <code>UITheme</code> 里。以 <code>createStyledButton</code> 为例：关闭默认填充与边框，按 <code>isEnabled / isPressed / isRollover</code> 选择 <code>ButtonType</code> 里的三档颜色，用 <code>RoundRectangle2D</code> 填圆角再描 1.5px 边框，文字用 <code>FontMetrics</code> 居中绘制。</p>
<pre><code class="language-java">JButton button = new JButton(text) {
    @Override
    protected void paintComponent(Graphics g) {
        Graphics2D g2d = (Graphics2D) g.create();
        g2d.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        Color bgColor = !isEnabled() ? new Color(60, 60, 80)
                : getModel().isPressed() ? type.pressedColor
                : getModel().isRollover() ? type.hoverColor
                : type.normalColor;

        g2d.setColor(bgColor);
        g2d.fill(new RoundRectangle2D.Float(0, 0, getWidth(), getHeight(), 12, 12));

        g2d.setColor(type.borderColor);
        g2d.setStroke(new BasicStroke(1.5f));
        g2d.draw(new RoundRectangle2D.Float(0, 0, getWidth() - 1, getHeight() - 1, 12, 12));

        FontMetrics fm = g2d.getFontMetrics();
        int textX = (getWidth() - fm.stringWidth(getText())) / 2;
        int textY = ((getHeight() - fm.getHeight()) / 2) + fm.getAscent();
        g2d.setColor(isEnabled() ? type.textColor : TEXT_MUTED);
        g2d.drawString(getText(), textX, textY);

        g2d.dispose();
    }
};
button.setContentAreaFilled(false);
button.setBorderPainted(false);
button.setFocusPainted(false);</code></pre>
<p>配套的 <code>ButtonType</code> 枚举把 <code>normalColor / hoverColor / pressedColor / textColor / borderColor</code> 五色打包成 PRIMARY、ACCENT、DANGER、GHOST 四种预设，所以调用方只需要 <code>UITheme.createPrimaryButton("单人模式")</code> 就能得到一致的视觉。<code>createCardPanel()</code>、<code>createStyledProgressBar()</code>、<code>ModernScrollBarUI</code> 是同一思路：把 Java2D 细节关在 <code>UITheme</code> 一个文件里。</p>

<p>回过头看，这个项目真正值得写下来的不是「用了哪些模式」，而是数据、界面与流程三者的边界在哪里：JSON 决定内容，<code>DataLoader</code> 决定实例的生命周期，<code>BattlePanel</code> 决定一回合怎么走，<code>GameController</code> 决定打完以后发生什么。哪里有边界，哪里就能单独替换——这也是我后来把抽卡改成加权、或把战斗循环搬到独立类里时最有用的那份地图。</p>`;export{e as default};
