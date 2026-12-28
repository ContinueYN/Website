<template>
  <section id="skills" class="skills">
    <div ref="shellRef" class="skills-shell">
      <!-- 标题分列中轴白光两侧 -->
      <div class="skills-head" role="heading" aria-level="2" aria-label="我的技能">
        <span class="skills-word skills-word--left">MY</span>
        <span class="skills-word skills-word--right">SKILLS</span>
      </div>

      <!-- 帷幕舞台：左右两片帷幕合于中轴，滚动驱动拉开 -->
      <div ref="stageRef" class="curtain-stage" :class="{ visible: isVisible }">
        <div class="stage-interior">
          <!-- 三个不同风格的星球：故障 / 液态玻璃 / About 卡牌 -->
          <div
            v-for="(planet, i) in isMobile ? [] : planets"
            :key="planet.id"
            :ref="(el) => { if (el) planetEls[i] = el }"
            class="planet"
            :class="'planet--' + planet.id"
            aria-hidden="true"
          >
            <div class="sphere">
              <img class="ball-img" :src="planet.img" alt="" draggable="false" />
            </div>
          </div>

          <!-- 融合后的黑洞星体（WebGL2 实时渲染） -->
          <div ref="bhRef" class="black-hole" aria-hidden="true">
            <div class="bh-fallback"></div>
          </div>
          <div class="bh-flash" aria-hidden="true"></div>

          <button
            type="button"
            v-if="!isMobile"
            class="merge-trigger"
            :class="{ 'is-ready': mergeReady }"
            :aria-disabled="!mergeReady"
            :tabindex="mergeReady ? 0 : -1"
            aria-label="启动技能终端"
            @click="onMergeClick"
          ></button>
          <span class="merge-aura" aria-hidden="true"></span>

          <!-- 移动端专用入口：常驻可见的「启动技能终端」胶囊（桌面端隐藏，由整块舞台接管点击） -->
          <MobileGlassLink v-if="isMobile" class="mobile-term-entry" @click="onMergeClick">
            <span class="mte-dot" aria-hidden="true"></span>
            <span class="mte-text">启动技能终端</span>
            <span class="mte-arrow" aria-hidden="true">→</span>
          </MobileGlassLink>
        </div>

        <!-- 左帷幕：保留原先的薄荷玻璃样式 -->
        <div v-if="!isMobile" class="curtain-half curtain-left" aria-hidden="true">
          <span class="curtain-fold curtain-fold--a"></span>
          <span class="curtain-fold curtain-fold--b"></span>
        </div>

        <!-- 右帷幕：Project 卡片同款 Liquid Glass -->
        <div v-if="!isMobile" class="curtain-half curtain-right" aria-hidden="true">
          <component
            :is="curtainComponent"
            class="curtain-glass"
            :class="{ 'is-live-glass': isLiveGlass }"
            v-bind="curtainGlassProps"
          >
            <span class="glass-stars"></span>
          </component>
        </div>

        <!-- 拉开幕布瞬间的中缝溢光 -->
        <div v-if="!isMobile" class="open-flash" aria-hidden="true"></div>
      </div>

      <!-- 垂直白光分界线（参照光束图样） -->
      <div v-if="!isMobile" class="beam" aria-hidden="true">
        <span class="beam-halo"></span>
        <span class="beam-glow"></span>
        <span class="beam-core"></span>
        <span class="beam-flare"></span>
        <span class="beam-streak"></span>
      </div>
    </div>

    <div v-if="isMobile" class="skill-list">
      <div v-for="cat in skillCategories" :key="cat.id" class="skill-card" data-gleam>
        <button
          type="button"
          class="skill-toggle"
          :aria-expanded="!!expandedSkills[cat.id]"
          :aria-controls="`skill-panel-${cat.id}`"
          @click="expandedSkills[cat.id] = !expandedSkills[cat.id]"
        >
          <strong>{{ cat.name }}</strong>
          <span class="skill-count">{{ cat.skills.length }} 项能力</span>
          <ChevronDown :size="18" aria-hidden="true" />
          <span class="skill-description">{{ cat.description }}</span>
        </button>
        <div :id="`skill-panel-${cat.id}`" class="skill-panel" :aria-hidden="!expandedSkills[cat.id]">
          <div class="skill-panel-inner">
            <ol><li v-for="skill in cat.skills" :key="skill">{{ skill }}</li></ol>
          </div>
        </div>
      </div>
    </div>

    <!-- 技能终端：CRT 开机动画 + 居中输出 + 命令交互 -->
    <Teleport to="body">
      <Transition name="term" :duration="{ enter: 520, leave: 320 }">
        <div v-if="terminalVisible" class="term-root">
          <!-- 深空遮罩：点击空白处关闭 -->
          <div class="term-mask" @click="closeTerminal" aria-hidden="true"></div>

          <div
            class="term-window"
            role="dialog"
            aria-modal="true"
            aria-label="技能终端"
            @click="onWindowClick"
          >
            <!-- 四角 HUD 括号 -->
            <i class="hud hud-tl" aria-hidden="true"></i>
            <i class="hud hud-tr" aria-hidden="true"></i>
            <i class="hud hud-bl" aria-hidden="true"></i>
            <i class="hud hud-br" aria-hidden="true"></i>

            <!-- 顶栏：快捷关闭按钮位于正中间 -->
            <header class="term-header">
              <span class="term-header-tag tag-left">yuno@sys · ~/skills</span>
              <i class="term-header-line line-left" aria-hidden="true"></i>
              <button
                type="button"
                class="term-close"
                @click.stop="closeTerminal"
                aria-label="关闭终端"
              >
                ×
              </button>
              <i class="term-header-line line-right" aria-hidden="true"></i>
              <span class="term-header-tag tag-right">UTF-8 · ZSH</span>
            </header>

            <!-- 屏幕：扫描线 + 字符雨 + 居中内容 -->
            <div class="term-screen">
              <canvas ref="rainRef" class="term-rain" aria-hidden="true"></canvas>
              <div class="term-body" ref="bodyRef" @wheel.passive="scrollStick" @touchmove.passive="scrollStick">
                <div
                  v-for="(line, i) in lines"
                  :key="i"
                  class="term-line"
                  :class="'t-' + line.t"
                >
                  <template v-if="line.t === 'rule'">
                    <span class="term-rule" aria-hidden="true"></span>
                  </template>
                  <template v-else-if="line.t === 'kv'">
                    <span class="term-kv-k">{{ line.key }}</span>
                    <span class="term-kv-v">{{ line.val }}</span>
                  </template>
                  <template v-else-if="line.t === 'item'">
                    <span class="term-item-k">{{ line.key }}</span>
                    <span class="term-item-v">{{ line.text }}</span>
                  </template>
                  <template v-else-if="line.t === 'in'">
                    <span class="term-in-prompt">visitor@yuno:~$</span>
                    <span class="term-in-cmd">{{ line.text }}</span>
                  </template>
                  <template v-else>
                    <span v-if="line.label" class="term-line-label">{{ line.label }}</span>
                    <span class="term-line-text">{{ line.text }}</span>
                  </template>
                </div>
              </div>

              <!-- 输入行（同样居中） -->
              <div class="term-input-row" :class="{ muted: !bootDone }">
                <span class="term-prompt">visitor@yuno<span class="term-prompt-sep">:~$</span></span>
                <input
                  ref="inputRef"
                  v-model="inputText"
                  class="term-input"
                  type="text"
                  :disabled="!bootDone"
                  placeholder="help"
                  autocomplete="off"
                  autocapitalize="off"
                  spellcheck="false"
                  aria-label="终端命令输入"
                  @keydown="onInputKeydown"
                />
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, shallowRef, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { useScrollLock } from '../composables/useScrollLock'
import { createBlackHole } from '../utils/blackHole'
import ballGlitch from '../assets/images/style-balls/ball-glitch.webp'
import ballGlass from '../assets/images/style-balls/ball-liquid-glass.webp'
import ballCard from '../assets/images/style-balls/ball-card-magic.webp'

import { useRoute } from 'vue-router'
import MobileGlassLink from './MobileGlassLink.vue'
import { ChevronDown } from 'lucide-vue-next'
import { mobileQuery } from '@/composables/useDevice'

const isMobile = mobileQuery.matches
const expandedSkills = ref({})
const { lock: lockScroll, unlock: unlockScroll } = useScrollLock()

const shellRef = ref(null)
const stageRef = ref(null)
const bhRef = ref(null)
const isVisible = ref(false)
const staticMode = ref(isMobile)
const mergeReady = ref(false)

// 三颗不同材质的行星：初始相位错开，角速度略异，形成三体公转
const planets = [
  { id: 'glitch', phase: -Math.PI / 2, speed: 1.0, img: ballGlitch },
  { id: 'glass', phase: Math.PI / 6, speed: 1.16, img: ballGlass },
  { id: 'about', phase: (Math.PI * 5) / 6, speed: 0.88, img: ballCard }
]
const planetEls = []

// ============ 右帷幕：与 Projects 相同的实时玻璃 ============
const curtainComponent = shallowRef('div')
const isLiveGlass = computed(() => curtainComponent.value !== 'div')
const liveGlassOptics = {
  bendDepth: 1,
  bendCurve: 8,
  dark: {
    tint: 0.42,
    tintColor: '#191545',
    borderColor: '#c4b5fd',
    borderAlpha: 0.38,
    outlineColor: '#7dd3fc',
    outlineAlpha: 0.12,
  },
}
const curtainGlassProps = computed(() =>
  curtainComponent.value === 'div' ? {} : { live: true, tint: 0.26, blur: 5, optics: liveGlassOptics }
)

let glassCardPromise = null
let disposed = false

function loadGlassCard() {
  if (!glassCardPromise) {
    glassCardPromise = Promise.all([
      import('@techglint/liquid-glass-vue'),
      import('@techglint/liquid-glass-vue/style.css'),
    ]).then(([mod]) => mod.GlassCard)
  }
  return glassCardPromise
}

async function syncGlass() {
  if (disposed) return
  if (!motionMedia?.matches) {
    curtainComponent.value = 'div'
    return
  }
  const GlassCard = await loadGlassCard()
  if (!disposed && motionMedia?.matches) curtainComponent.value = GlassCard
}

// ============ 终端状态 ============
const terminalVisible = ref(false)
const bootDone = ref(false)
const lines = ref([])
const inputText = ref('')
const bodyRef = ref(null)
const inputRef = ref(null)
const rainRef = ref(null)
const history = ref([])
const historyIndex = ref(0)

const pad = (n) => String(n).padStart(2, '0')
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 会话号：每次开/关终端自增，让进行中的异步打字链失效
let session = 0
const timers = new Set()
const later = (fn, ms) => {
  const id = setTimeout(() => {
    timers.delete(id)
    fn()
  }, ms)
  timers.add(id)
  return id
}
const sleep = (ms) => new Promise((resolve) => later(resolve, ms))
const clearTimers = () => {
  timers.forEach(clearTimeout)
  timers.clear()
}

// ============ 能力数据 ============
const skillCategories = [
  {
    id: 'dev',
    name: '开发技术',
    description: '从单体到微服务，从数据库到监控告警，构建可靠的后端基础设施能力。',
    skills: [
      '熟练运用 AI 辅助编程，能根据项目需求快速上手 Java、Python、Go 等语言，利用 Hutool、Lombok 等工具库提升编码效率，确保代码规范与可维护性。',
      '具备微服务架构设计思维，能借助 AI 快速理解 Spring Cloud、MyBatis 等框架生态，独立完成从单体拆分为微服务的技术选型与落地治理。',
      '熟悉 MySQL 数据库设计和 SQL 调优，实践过分库分表、索引优化，能使用 Druid 进行 SQL 监控和慢查询分析。',
      '熟悉 Redis 缓存中间件，实践过 Caffeine 多级缓存架构、分布式锁、缓存雪崩/穿透解决方案、哨兵集群搭建。',
      '熟悉 Docker 容器化和 Nginx 反向代理部署，能编写 Dockerfile 打包项目并通过 Serverless 平台快速上线。',
      '熟悉 Prometheus + Grafana + 阿里云 ARMS 监控告警体系，能构建从网关到数据库的全链路追踪和 JVM 诊断大盘。',
      '掌握 SEO 搜索引擎优化和 GEO 生成式引擎优化，能通过结构化内容和 TDK 优化等手段提升搜索收录和 AI 推荐排名。'
    ]
  },
  {
    id: 'ai',
    name: 'AI 应用开发',
    description: '拥抱 AI 原生开发，构建企业级智能体与 RAG 知识库应用。',
    skills: [
      '熟悉 Spring AI、LangChain4j 等 AI 开发框架，独立开发过涉及 RAG、工具调用、MCP、多 Agent 协作的企业级 AI 智能体应用。',
      '掌握 Prompt 工程和优化技巧，能基于 PGvector 向量数据库构建 RAG 知识库，实现文档 ETL、向量检索和查询增强的完整流程。',
      '能利用 Cursor / Claude Code / GitHub Copilot 等 AI 编程工具开发全栈项目，掌握 MCP Server 和 Agent Skills 的开发和发布。',
      '熟悉 Vibe Coding、SDD、Harness Engineering 等多种 AI 编程模式，能利用 Spec-Kit、OpenSpec 等工具驱动 AI 完成大型项目。'
    ]
  }
]

// ============ 命令表 ============
const COMMAND_ALIASES = {
  help: 'help', '?': 'help', 帮助: 'help',
  ls: 'ls', list: 'ls', 能力: 'ls', modules: 'ls',
  cat: 'cat',
  clear: 'clear', cls: 'clear', 清空: 'clear',
  exit: 'exit', quit: 'exit', q: 'exit', 退出: 'exit'
}
const COMPLETIONS = ['help', 'ls', 'cat', 'clear', 'exit']
const catFile = (cat) => `${cat.id}.md`
const CAT_TARGETS = skillCategories.map(catFile)

const helpLines = () => [
  { t: 'title', text: '可用命令' },
  { t: 'kv', key: 'help', val: '查看所有命令' },
  { t: 'kv', key: 'ls', val: '列出能力文档（dev.md / ai.md）' },
  { t: 'kv', key: 'cat dev.md', val: '查看「开发技术」完整能力清单' },
  { t: 'kv', key: 'cat ai.md', val: '查看「AI 应用开发」完整能力清单' },
  { t: 'kv', key: 'clear', val: '清空终端屏幕' },
  { t: 'kv', key: 'exit', val: '退出终端' }
]

const lsLines = () => [
  { t: 'title', text: '能力文档' },
  ...skillCategories.map((cat) => ({
    t: 'kv',
    key: catFile(cat),
    val: `${cat.name} — ${cat.skills.length} 项能力`
  })),
  { t: 'dim', text: '输入 cat dev.md / cat ai.md 查看完整内容' }
]

const moduleLines = (cat) => [
  { t: 'rule' },
  { t: 'title', text: `${cat.name} · ${cat.id.toUpperCase()}` },
  { t: 'desc', text: cat.description },
  { t: 'rule' },
  ...cat.skills.map((skill, i) => ({ t: 'item', key: pad(i + 1), text: skill })),
  { t: 'rule' }
]

// ============ 打字机 / 输出引擎 ============
const scrollBottom = () => {
  nextTick(() => {
    const el = bodyRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

// 手动滚动时暂停自动吸底，避免抢滚动条
const userScrolling = ref(false)
const scrollStick = () => {
  const el = bodyRef.value
  if (!el) return
  const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 48
  userScrolling.value = !nearBottom
}

async function typeLine(line, cps = 110) {
  const my = session
  const idx = lines.value.push({ ...line, text: line.text ? '' : line.text }) - 1
  scrollBottom()
  const full = line.text || ''
  if (!full || prefersReducedMotion()) {
    lines.value[idx].text = full
    scrollBottom()
    await sleep(90)
    return
  }
  for (let i = 1; i <= full.length; i++) {
    if (session !== my) return
    lines.value[idx].text = full.slice(0, i)
    if (i % 2 === 0) scrollBottom()
    await sleep(1000 / cps)
  }
}

async function respond(list, stagger = 28) {
  const my = session
  for (const line of list) {
    if (session !== my) return
    lines.value.push(line)
    if (!userScrolling.value) scrollBottom()
    await sleep(stagger)
  }
}

// ============ 开机序列 ============
async function boot() {
  const my = session
  bootDone.value = false
  lines.value = []
  await typeLine({ t: 'ok', label: '[ OK ]', text: 'YUNO.SYS v3.0 内核加载完成' })
  await typeLine({ t: 'ok', label: '[ OK ]', text: '挂载能力模块 · dev / ai' })
  await typeLine({ t: 'ok', label: '[ OK ]', text: '安全信道已建立 · TLS 1.3' })
  await typeLine({ t: 'dim', text: ' ' })
  await typeLine({ t: 'accent', text: '欢迎访问, visitor' })
  await typeLine({ t: 'accent', text: '输入 help 查看所有命令' })
  if (session !== my) return
  bootDone.value = true
  userScrolling.value = false
  focusInput()
}

// ============ 开 / 关终端 ============
const openTerminal = () => {
  session++
  clearTimers()
  terminalVisible.value = true
  lockScroll()
  boot()
}

const closeTerminal = () => {
  session++
  clearTimers()
  terminalVisible.value = false
  bootDone.value = false
  unlockScroll()
}

// ============ 输入处理 ============
const focusInput = () => {
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    nextTick(() => inputRef.value?.focus())
  }
}

const onWindowClick = () => {
  const selection = window.getSelection()
  if (selection && String(selection).length) return
  focusInput()
}

const submit = () => {
  const raw = inputText.value
  const trimmed = raw.trim()
  const [rawCmd = '', rawArg = ''] = trimmed.split(/\s+/)
  const cmd = rawCmd.toLowerCase()
  const arg = rawArg.toLowerCase()
  lines.value.push({ t: 'in', text: raw })
  scrollBottom()
  inputText.value = ''

  if (!cmd) return
  history.value.push(trimmed)
  historyIndex.value = history.value.length

  const action = COMMAND_ALIASES[cmd]
  if (!action) {
    respond([
      { t: 'err', text: `command not found: ${cmd}` },
      { t: 'dim', text: '输入 help 查看可用命令' }
    ])
    return
  }

  if (action === 'help') respond(helpLines())
  else if (action === 'ls') respond(lsLines())
  else if (action === 'cat') {
    if (!arg) {
      respond([
        { t: 'err', text: 'cat: missing operand' },
        { t: 'dim', text: '用法：cat dev.md | cat ai.md' }
      ])
      return
    }
    const cat = skillCategories.find((c) => catFile(c) === arg)
    if (cat) respond(moduleLines(cat))
    else respond([{ t: 'err', text: `cat: ${arg}: No such file or directory` }])
  } else if (action === 'clear') {
    lines.value = []
    userScrolling.value = false
  } else if (action === 'exit') {
    respond([{ t: 'dim', text: '正在断开会话…' }])
    later(closeTerminal, 520)
  }
}

const onInputKeydown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    submit()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (historyIndex.value > 0) {
      historyIndex.value--
      inputText.value = history.value[historyIndex.value]
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (historyIndex.value < history.value.length) {
      historyIndex.value++
      inputText.value = history.value[historyIndex.value] || ''
    }
  } else if (e.key === 'Tab') {
    e.preventDefault()
    const v = inputText.value.trimStart()
    const lower = v.toLowerCase()
    if (!lower) return
    if (lower.startsWith('cat ')) {
      const file = lower.slice(4)
      if (!file || file.includes(' ')) return
      const hit = CAT_TARGETS.find((c) => c.startsWith(file))
      if (hit) inputText.value = `cat ${hit}`
      return
    }
    const hit = COMPLETIONS.find((c) => c.startsWith(lower))
    if (hit) inputText.value = hit === 'cat' ? 'cat ' : hit
  }
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && terminalVisible.value) closeTerminal()
}

// ============ 终端字符雨 ============
const RAIN_CHARS = '0101010101abcdefghijklmnopqrstuvwxyz0123456789'

function createTermRain(canvas) {
  const screen = canvas.parentElement
  const ctx = canvas.getContext('2d')
  if (!screen || !ctx) return { stop() {} }

  const channel = (() => {
    const m = getComputedStyle(canvas).color.match(/\d+(\.\d+)?/g)
    return m ? m.slice(0, 3).join(', ') : '120, 200, 255'
  })()
  const HEAD = getComputedStyle(canvas).getPropertyValue('--rain-head').trim() || '230, 246, 255'
  const FONT_STACK =
    "'Cascadia Code', 'JetBrains Mono', 'Fira Code', Consolas, monospace"
  const MAX_TRAIL = 14
  const GLYPH_STEP = 0.88

  const randChar = () => RAIN_CHARS[(Math.random() * RAIN_CHARS.length) | 0]
  // 字号越大越靠前：更亮、辉光更强
  const randSize = () => {
    const r = Math.random()
    return r < 0.35 ? 10 : r < 0.78 ? 13 : 17
  }
  const randAlpha = (size) =>
    Math.min(0.9, 0.3 + Math.random() * 0.35 + (size - 10) * 0.03)

  // 字形贴图缓存：把字形（含辉光）预渲染成小位图，逐帧只做 drawImage
  const headSprites = new Map()
  const trailSprites = new Map()
  const spriteScale = Math.min(window.devicePixelRatio || 1, 2)

  const getSprite = (cache, glyph, size, isHead) => {
    const key = `${size}:${glyph}`
    let sp = cache.get(key)
    if (sp) return sp
    const pad = Math.ceil(size * 0.55)
    const cw = Math.ceil(size * 0.8) + pad * 2
    const ch = Math.ceil(size * 1.1) + pad * 2
    const oc = document.createElement('canvas')
    oc.width = Math.ceil(cw * spriteScale)
    oc.height = Math.ceil(ch * spriteScale)
    const octx = oc.getContext('2d')
    octx.scale(spriteScale, spriteScale)
    octx.font = `600 ${size}px ${FONT_STACK}`
    octx.textAlign = 'center'
    octx.textBaseline = 'middle'
    if (isHead) {
      octx.shadowBlur = size * 0.5
      octx.shadowColor = `rgba(${channel}, 0.9)`
      octx.fillStyle = `rgb(${HEAD})`
    } else {
      octx.fillStyle = `rgb(${channel})`
    }
    octx.fillText(glyph, cw / 2, ch / 2)
    sp = { canvas: oc, w: cw, h: ch }
    cache.set(key, sp)
    return sp
  }

  let cols = []
  let W = 0
  let H = 0
  let raf = 0
  let last = 0
  let running = true

  const setup = () => {
    const w = screen.clientWidth
    const h = screen.clientHeight
    if (!w || !h || (w === W && h === H)) return
    W = w
    H = h
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    cols = []
    let x = Math.random() * 28
    while (x < W) {
      const size = randSize()
      const lineH = size * 1.16
      const tail = []
      for (let i = 0; i < MAX_TRAIL; i++) tail.push(randChar())
      cols.push({
        x: x + size * 0.5,
        size,
        lineH,
        y: -Math.random() * H,
        vy: (10 + Math.random() * 12) * lineH,
        glyph: randChar(),
        tail,
        alpha: randAlpha(size),
        morphT: Math.random() * 0.1
      })
      // wide, uneven gaps between streams keep the rain sparse
      x += size * (2.0 + Math.random() * 2.6)
    }
    ctx.clearRect(0, 0, W, H)
  }

  const frame = (now) => {
    if (!running) return
    const dt = Math.min((now - last) / 1000 || 0, 0.05)
    last = now

    // 每帧整屏清空后重绘，避免低透明度擦除留下的残影
    ctx.clearRect(0, 0, W, H)

    for (const c of cols) {
      // 整列按像素连续下滑，不再按字符格整格跳步
      c.y += c.vy * dt
      if (c.y > H + c.lineH * (MAX_TRAIL + 2)) {
        c.y = -c.lineH * (2 + Math.random() * 10)
        c.vy = (10 + Math.random() * 12) * c.lineH
        c.alpha = randAlpha(c.size)
        c.glyph = randChar()
        for (let i = 0; i < c.tail.length; i++) c.tail[i] = randChar()
        continue
      }

      // 头部字符以与原先逐格刷新相近的频率更替
      c.morphT -= dt
      if (c.morphT <= 0) {
        c.morphT = 0.05 + Math.random() * 0.06
        c.glyph = randChar()
      }

      // 头字符高亮 + 辉光
      if (c.y > -c.lineH * 1.5 && c.y < H + c.lineH * 1.5) {
        const sp = getSprite(headSprites, c.glyph, c.size, true)
        ctx.globalAlpha = Math.min(1, c.alpha + 0.35)
        ctx.drawImage(sp.canvas, c.x - sp.w / 2, c.y - sp.h / 2, sp.w, sp.h)
      }

      // 尾迹随整列一起平滑下滑，按与头部相隔的格距指数衰减
      let a = c.alpha
      for (let i = 0; i < c.tail.length; i++) {
        a *= GLYPH_STEP
        if (a < 0.012) break
        const y = c.y - (i + 1) * c.lineH
        if (y < -c.lineH * 1.5 || y > H + c.lineH * 1.5) continue
        const sp = getSprite(trailSprites, c.tail[i], c.size, false)
        ctx.globalAlpha = a
        ctx.drawImage(sp.canvas, c.x - sp.w / 2, y - sp.h / 2, sp.w, sp.h)
      }
    }
    ctx.globalAlpha = 1

    raf = requestAnimationFrame(frame)
  }

  const onResize = () => setup()
  let observer = null
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(onResize)
    observer.observe(screen)
  } else {
    window.addEventListener('resize', onResize)
  }

  setup()
  last = performance.now()
  raf = requestAnimationFrame(frame)

  return {
    stop() {
      running = false
      cancelAnimationFrame(raf)
      if (observer) observer.disconnect()
      else window.removeEventListener('resize', onResize)
      ctx.clearRect(0, 0, W, H)
    }
  }
}

let rain = null
const stopRain = () => {
  if (rain) {
    rain.stop()
    rain = null
  }
}
const startRain = () => {
  stopRain()
  nextTick(() => {
    if (!terminalVisible.value || !rainRef.value || prefersReducedMotion()) return
    rain = createTermRain(rainRef.value)
  })
}

watch(terminalVisible, (visible) => {
  if (visible) startRain()
  else stopRain()
  updateBlackHole()
})

// ============ 帷幕 / 行星 / 融合星体（滚动驱动） ============
const OPEN_END = 0.34
const MERGE_START = 0.6
const MERGE_END = 0.84

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
const easeInCubic = (t) => t * t * t

let blackHole = null
let metrics = { w: 0, h: 0, R0: 0 }
let curP = 0
let raf = 0
let lastNow = 0
let stageVisible = false
let io = null
let ro = null
let motionMedia = null

// ============ 滚动输入拦截 ============
// 不改动页面排版与总高度：滚到舞台居中时锁住滚动条，把滚轮/触摸/键盘输入
// 转成 0→1 的动画进度；视觉动画真正结束后才松开滚动条，按原来的排版继续滚动
let driver = null
let lastInputAt = 0
let nativeLocked = false

// 通过桌面导航离开钉住的舞台时，先归还滚动控制权，让路由能定位到目标区块。
const route = useRoute()
watch(() => route.path, () => {
  lastInputAt = -Infinity
  stopAutoScroll()
  if (driver?.locked) releaseLock(driver)
})

function scrollInstant(y) {
  window.scrollTo({ top: y, left: 0, behavior: 'instant' })
}

// 锁住浏览器原生滚动：Windows 的平滑滚动惯性与中键自动滚动都在合成器线程运行，
// 只靠 scroll 事件回拉会与原生滚动互相争夺滚动位置，产生可见抖动
function setNativeLock(on) {
  if (nativeLocked === on) return
  nativeLocked = on
  document.documentElement.style.overflow = on ? 'hidden' : ''
}

function forceScroll(y) {
  if (!nativeLocked) {
    scrollInstant(y)
    return
  }
  document.documentElement.style.overflow = ''
  scrollInstant(y)
  document.documentElement.style.overflow = 'hidden'
}

function releaseLock(ctl) {
  ctl.locked = false
  if (Math.abs(window.scrollY - ctl.anchor) > 1) forceScroll(ctl.anchor)
  setNativeLock(false)
}

// 舞台中心恰好位于视口正中时的原生滚动位置
function getAnchor() {
  const shell = shellRef.value
  const stage = stageRef.value
  if (!shell || !stage) return 0
  const top = shell.getBoundingClientRect().top + window.scrollY + stage.offsetTop
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  return Math.max(0, Math.min(top + stage.offsetHeight / 2 - window.innerHeight / 2, max))
}

function applyScrollDelta(dy) {
  const ctl = driver
  if (!ctl || terminalVisible.value || !dy) return false
  const y = window.scrollY
  const EPS = 2

  // 已锁住：原生滚动已禁用，输入只推动/回退动画进度
  if (ctl.locked) {
    if (Math.abs(y - ctl.anchor) > 1) forceScroll(ctl.anchor)
    ctl.target = clamp01(ctl.target + dy / ctl.travel)
    return true
  }

  const anchor = getAnchor()
  let delta = 0
  if (dy > 0) {
    if (y > anchor + EPS) return false
    if (y < anchor - EPS && y + dy <= anchor) return false
    if (ctl.target >= 1 - 1e-4) return false
    delta = y < anchor - EPS ? y + dy - anchor : dy
  } else {
    if (y < anchor - EPS) return false
    if (y > anchor + EPS && y + dy >= anchor) return false
    if (ctl.target <= 1e-4) return false
    delta = y > anchor + EPS ? y + dy - anchor : dy
  }

  ctl.anchor = anchor
  ctl.travel = Math.max(1200, window.innerHeight * 1.6)
  ctl.locked = true
  ctl.target = clamp01(ctl.target + delta / ctl.travel)
  scrollInstant(anchor)
  setNativeLock(true)
  return true
}

// 中键自动滚动改由滚动控制器驱动，避免原生自动滚动与锁定冲突
const autoScroll = { active: false, originY: 0, pointerY: 0 }

function onAutoMove(e) {
  autoScroll.pointerY = e.clientY
}

function stopAutoScroll() {
  if (!autoScroll.active) return
  autoScroll.active = false
  window.removeEventListener('mousemove', onAutoMove)
}

function onMouseDown(e) {
  if (e.button !== 1) {
    stopAutoScroll()
    return
  }
  if (!driver || terminalVisible.value) return
  if (e.target?.closest?.('a, button, input, textarea, select')) return
  e.preventDefault()
  if (autoScroll.active) {
    stopAutoScroll()
    return
  }
  autoScroll.active = true
  autoScroll.originY = e.clientY
  autoScroll.pointerY = e.clientY
  window.addEventListener('mousemove', onAutoMove, { passive: true })
}

const onAuxClick = (e) => {
  if (e.button !== 1 || !driver || terminalVisible.value) return
  if (e.target?.closest?.('a, button, input, textarea, select')) return
  e.preventDefault()
}

const onWindowBlur = () => stopAutoScroll()

const onWheelCapture = (e) => {
  if (e.ctrlKey || e.defaultPrevented) return
  let dy = e.deltaY
  if (e.deltaMode === 1) dy *= 16
  else if (e.deltaMode === 2) dy *= window.innerHeight
  if (!dy) return
  stopAutoScroll()
  lastInputAt = performance.now()
  if (applyScrollDelta(dy)) e.preventDefault()
}

// 兜底：原生滚动（平滑滚动惯性等）越过锚点时立即拉回并锁住，避免直接划走跳过动画
function onScrollGuard() {
  const ctl = driver
  if (!ctl || terminalVisible.value) return
  if (ctl.locked) {
    if (Math.abs(window.scrollY - ctl.anchor) > 1) forceScroll(ctl.anchor)
    return
  }
  if (performance.now() - lastInputAt > 320) return
  const y = window.scrollY
  const EPS = 2
  const anchor = getAnchor()
  const reach = window.innerHeight * 0.5
  if (ctl.target < 1 - 1e-4) {
    if (y > anchor + EPS && y < anchor + reach) {
      ctl.anchor = anchor
      ctl.travel = Math.max(1200, window.innerHeight * 1.6)
      ctl.locked = true
      scrollInstant(anchor)
      setNativeLock(true)
    }
  } else if (ctl.target > 1e-4) {
    if (y < anchor - EPS && y > anchor - reach) {
      ctl.anchor = anchor
      ctl.travel = Math.max(1200, window.innerHeight * 1.6)
      ctl.locked = true
      scrollInstant(anchor)
      setNativeLock(true)
    }
  }
}

let touchLastY = null
const onTouchStart = (e) => {
  stopAutoScroll()
  touchLastY = driver && !terminalVisible.value && e.touches.length === 1 ? e.touches[0].clientY : null
}
const onTouchMove = (e) => {
  if (touchLastY === null || !driver || terminalVisible.value || e.touches.length !== 1) return
  if (!e.cancelable) return
  const clientY = e.touches[0].clientY
  const dy = (touchLastY - clientY) * 1.2
  touchLastY = clientY
  if (!dy) return
  lastInputAt = performance.now()
  e.preventDefault()
  if (applyScrollDelta(dy)) return
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrollInstant(Math.max(0, Math.min(window.scrollY + dy, max)))
}
const onTouchEnd = () => {
  touchLastY = null
}

const SCROLL_KEYS = { ArrowDown: 1, ArrowUp: -1, PageDown: 2, PageUp: -2, ' ': 2, Spacebar: 2 }
const onScrollKey = (e) => {
  stopAutoScroll()
  if (!driver || terminalVisible.value || e.defaultPrevented) return
  if (e.altKey || e.ctrlKey || e.metaKey) return
  const el = e.target
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return
  const isSpace = e.key === ' ' || e.key === 'Spacebar'
  if (isSpace && el?.closest?.('button, a, [role="button"]')) return
  if (e.key === 'Home' || e.key === 'End') {
    lastInputAt = performance.now()
    if (applyScrollDelta(e.key === 'Home' ? -1e7 : 1e7)) e.preventDefault()
    return
  }
  let dir = SCROLL_KEYS[e.key]
  if (!dir) return
  if (isSpace && e.shiftKey) dir = -2
  const step = Math.abs(dir) === 1 ? 96 : window.innerHeight * 0.85
  lastInputAt = performance.now()
  if (applyScrollDelta(Math.sign(dir) * step)) e.preventDefault()
}

function measure() {
  const stage = stageRef.value
  if (!stage) return
  const w = stage.clientWidth
  const h = stage.clientHeight
  if (!w || !h) return
  metrics = { w, h, R0: Math.min(w * 0.29, h * 0.46) }
}

function renderScene(p) {
  curP = p
  const stage = stageRef.value
  const shell = shellRef.value
  if (!stage || !shell) return

  const open = easeInOut(clamp01(p / OPEN_END))
  // 帷幕一开始拉开，中轴白光即刻收束消失；合上时在最后一段平滑回现
  const beam = 1 - easeOutCubic(clamp01(open / 0.05))
  const seam = Math.max(0, Math.sin(clamp01((p - 0.02) / 0.22) * Math.PI))
  stage.style.setProperty('--open', open.toFixed(4))
  stage.style.setProperty('--seam', seam.toFixed(4))
  // 舞台底板随揭幕淡出，避免融合星体外圈残留卡片边框
  const panel = 1 - easeInOut(clamp01((open - 0.04) / 0.46))
  stage.style.setProperty('--panel', panel.toFixed(4))
  stage.classList.toggle('is-open', open > 0.995)
  shell.style.setProperty('--beam', beam.toFixed(4))

  const mergeT = clamp01((p - MERGE_START) / (MERGE_END - MERGE_START))
  const shrink = (1 - 0.26 * easeInOut(clamp01(p / MERGE_START))) * (1 - easeInOut(mergeT))
  // 行星随帷幕拉开才显现，避免闭合时透过半透明帷幕露出
  const appear = easeInOut(clamp01((open - 0.12) / 0.5))
  const baseAng = p * Math.PI * 3.1
  const R0 = metrics.R0
  // 三球先滑轮向中心完成融合，融合结束后才开始淡出
  const ballFade = 1 - easeInOut(clamp01((p - MERGE_END) / 0.07))

  for (let i = 0; i < planetEls.length; i++) {
    const el = planetEls[i]
    if (!el) continue
    const pl = planets[i]
    const ang = pl.phase + baseAng * pl.speed
    const r = R0 * shrink
    const x = Math.cos(ang) * r
    const y = Math.sin(ang) * r * 0.58
    const s = 1 - 0.45 * easeInCubic(mergeT)
    const op = appear * ballFade
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`
    el.style.opacity = clamp01(op).toFixed(3)
    el.style.zIndex = Math.sin(ang) > 0 ? '4' : '2'
  }

  // 融合完成后，黑洞星体从中心径向扩散到全尺寸
  const starT = clamp01((p - MERGE_END) / (1 - MERGE_END))
  const starEase = easeOutCubic(starT)
  const starOp = easeOutCubic(clamp01(starT / 0.55))
  if (bhRef.value) {
    bhRef.value.style.opacity = starOp.toFixed(3)
    bhRef.value.style.transform = `scale(${(0.18 + 0.82 * starEase).toFixed(4)})`
  }

  const ready = p >= 0.97
  if (mergeReady.value !== ready) mergeReady.value = ready

  const ft = clamp01((p - (MERGE_END - 0.08)) / 0.16)
  stage.style.setProperty('--merge-flash', Math.sin(ft * Math.PI).toFixed(4))
  updateBlackHole()
}

function updateBlackHole() {
  if (!blackHole) return
  blackHole.setActive(
    !staticMode.value && stageVisible && !terminalVisible.value && curP > MERGE_END - 0.04
  )
}

function tick(now) {
  raf = requestAnimationFrame(tick)
  const dt = Math.min(0.05, (now - lastNow) / 1000 || 0)
  lastNow = now
  if (driver && curP !== driver.target) {
    const k = 1 - Math.exp(-dt * 14)
    let next = curP + (driver.target - curP) * k
    if (Math.abs(driver.target - next) < 0.0008) next = driver.target
    renderScene(next)
    if (driver.locked) {
      if (driver.target >= 1 && next >= 0.995) releaseLock(driver)
      else if (driver.target <= 0 && next <= 0.005) releaseLock(driver)
    }
  }
  if (autoScroll.active) {
    if (!driver || terminalVisible.value || !stageRef.value) {
      stopAutoScroll()
    } else {
      const offset = autoScroll.pointerY - autoScroll.originY
      const dist = Math.abs(offset)
      const dead = 16
      if (dist > dead) {
        const power = Math.min(1, (dist - dead) / 220)
        const speed = Math.sign(offset) * power * power * 2600
        const dy = speed * dt
        if (dy) {
          lastInputAt = performance.now()
          if (!applyScrollDelta(dy)) {
            const max = document.documentElement.scrollHeight - window.innerHeight
            scrollInstant(Math.max(0, Math.min(window.scrollY + dy, max)))
          }
        }
      }
    }
  }
}

function syncMotionMode() {
  syncGlass()
  if (motionMedia?.matches) {
    staticMode.value = false
    blackHole?.setStatic(false)
    if (!driver) {
      driver = { target: 0, locked: false, anchor: 0, travel: 1600 }
      renderScene(0)
    }
    updateBlackHole()
  } else {
    staticMode.value = true
    stopAutoScroll()
    if (driver?.locked) releaseLock(driver)
    setNativeLock(false)
    driver = null
    blackHole?.setStatic(true)
    renderScene(1)
  }
}

const onMergeClick = () => {
  if (!mergeReady.value) return
  openTerminal()
}

function onSceneResize() {
  measure()
  blackHole?.resize()
  renderScene(curP)
}

onMounted(() => {
  if (bhRef.value) blackHole = createBlackHole(bhRef.value)
  measure()
  renderScene(staticMode.value ? 1 : 0)

  // 跟踪舞台可见性：进入视口淡入上浮，离屏时暂停环境动画
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        stageVisible = entry.isIntersecting
        if (entry.isIntersecting) isVisible.value = true
        updateBlackHole()
      })
    },
    { threshold: 0.05 }
  )
  if (stageRef.value) io.observe(stageRef.value)

  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(onSceneResize)
    if (stageRef.value) ro.observe(stageRef.value)
  } else {
    window.addEventListener('resize', onSceneResize)
  }

  window.addEventListener('keydown', onKeydown)
  if (isMobile) {
    syncMotionMode()
    return
  }

  // 桌面端：滚动锁住舞台位置，输入驱动动画；移动端 / 减弱动效：展示融合后的星体静帧
  motionMedia = window.matchMedia('(prefers-reduced-motion: no-preference)')
  motionMedia.addEventListener('change', syncMotionMode)
  syncMotionMode()

  window.addEventListener('keydown', onScrollKey)
  window.addEventListener('wheel', onWheelCapture, { passive: false })
  window.addEventListener('mousedown', onMouseDown)
  window.addEventListener('auxclick', onAuxClick)
  window.addEventListener('blur', onWindowBlur)
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  window.addEventListener('scroll', onScrollGuard, { passive: true })
  window.addEventListener('touchend', onTouchEnd)
  window.addEventListener('touchcancel', onTouchEnd)
  lastNow = performance.now()
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(raf)
  if (io) io.disconnect()
  io = null
  if (ro) ro.disconnect()
  else window.removeEventListener('resize', onSceneResize)
  ro = null
  motionMedia?.removeEventListener('change', syncMotionMode)
  motionMedia = null
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('keydown', onScrollKey)
  window.removeEventListener('wheel', onWheelCapture)
  window.removeEventListener('mousedown', onMouseDown)
  window.removeEventListener('auxclick', onAuxClick)
  window.removeEventListener('blur', onWindowBlur)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('scroll', onScrollGuard)
  window.removeEventListener('touchend', onTouchEnd)
  window.removeEventListener('touchcancel', onTouchEnd)
  stopAutoScroll()
  if (driver?.locked) releaseLock(driver)
  setNativeLock(false)
  driver = null
  if (blackHole) {
    blackHole.destroy()
    blackHole = null
  }
  stopRain()
  clearTimers()
})
</script>

<style scoped>
.skills {
  padding: 6rem 0;
  background: transparent;
}

/* ============ 舞台外壳：标题分列中轴两侧，舞台严格居中 ============ */
.skills-shell {
  position: relative;
  width: 100%;
  max-width: 1032px;
  margin: 0 auto;
  padding: 0 1rem;
}

.skills-head {
  display: flex;
  align-items: center;
  width: 100%;
  margin-bottom: 1.4rem;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.5em;
  color: var(--text-muted);
  user-select: none;
}

.skills-word {
  flex: 1 1 0;
}

.dark .skills-head {
  color: rgba(226, 236, 255, 0.78);
  text-shadow: 0 0 18px rgba(125, 170, 255, 0.45);
}

.skills-word--left {
  text-align: right;
  padding-right: 1.7rem;
}

.skills-word--right {
  text-align: left;
  padding-left: 1.7rem;
}

/* ============ 帷幕舞台 ============ */
.curtain-stage {
  --open: 0;
  --seam: 0;
  --panel: 1;
  --merge-flash: 0;
  --planet: clamp(92px, 15vw, 150px);

  position: relative;
  width: 100%;
  height: clamp(320px, 62vw, 560px);
  max-height: 72vh;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--glass-border) calc(var(--panel) * 100%), transparent);
  background: rgba(255, 255, 255, calc(0.16 * var(--panel)));
  box-shadow: 0 24px 58px -26px rgba(31, 45, 61, calc(0.34 * var(--panel)));
  user-select: none;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.curtain-stage.visible {
  opacity: 1;
  transform: translateY(0);
}

/* 桌面 pin 模式下由脚本接管触摸滚动，舞台手势不再触发原生滚动 */
@media (min-width: 769px) and (prefers-reduced-motion: no-preference) {
  .curtain-stage {
    touch-action: none;
  }
}

.stage-interior {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  border-radius: inherit;
}

/* ============ 行星（位置由滚动进度驱动） ============ */
.planet {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 3;
  width: var(--planet);
  height: var(--planet);
  margin-left: calc(var(--planet) / -2);
  margin-top: calc(var(--planet) / -2);
  opacity: 0;
  will-change: transform, opacity;
}

.sphere {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  overflow: hidden;
  isolation: isolate;
}

/* —— 三颗风格小球：直接使用 style-balls 图片 —— */
.planet .sphere {
  overflow: visible;
  background: none;
  box-shadow: none;
}

.ball-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  filter: drop-shadow(0 14px 24px rgba(24, 36, 58, 0.3));
}

.dark .ball-img {
  filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.55));
}

/* ============ 深色玻璃内的流动星空（同 Projects） ============ */
.glass-stars {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  background-image:
    radial-gradient(2px 2px at 32% 32%, rgba(255, 255, 255, 0.85), transparent 65%),
    radial-gradient(1.8px 1.8px at 64% 28%, rgba(196, 181, 253, 0.8), transparent 65%),
    radial-gradient(1.8px 1.8px at 48% 62%, rgba(125, 211, 252, 0.75), transparent 65%),
    radial-gradient(2px 2px at 74% 74%, rgba(255, 255, 255, 0.7), transparent 65%),
    radial-gradient(1.6px 1.6px at 26% 74%, rgba(253, 230, 138, 0.7), transparent 65%);
  background-repeat: no-repeat;
}

.dark .glass-stars {
  display: block;
}

.glass-stars::before,
.glass-stars::after {
  content: '';
  position: absolute;
  inset: -25%;
  pointer-events: none;
}

.glass-stars::before {
  background:
    radial-gradient(40% 34% at 20% 26%, rgba(109, 76, 224, 0.4) 0%, rgba(109, 76, 224, 0) 68%),
    radial-gradient(34% 40% at 82% 18%, rgba(56, 189, 248, 0.3) 0%, rgba(56, 189, 248, 0) 70%),
    radial-gradient(46% 38% at 64% 84%, rgba(168, 85, 247, 0.34) 0%, rgba(168, 85, 247, 0) 70%),
    radial-gradient(30% 30% at 8% 86%, rgba(236, 72, 153, 0.22) 0%, rgba(236, 72, 153, 0) 70%);
  animation: glassNebulaFlow 20s ease-in-out infinite alternate;
}

.glass-stars::after {
  background-image:
    radial-gradient(1.8px 1.8px at 33% 24%, rgba(255, 255, 255, 0.95), transparent 60%),
    radial-gradient(1.2px 1.2px at 24% 38%, rgba(191, 219, 254, 0.85), transparent 60%),
    radial-gradient(1.4px 1.4px at 41% 52%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1px 1px at 36% 68%, rgba(233, 213, 255, 0.85), transparent 60%),
    radial-gradient(1.6px 1.6px at 52% 28%, rgba(253, 230, 138, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 58% 44%, rgba(255, 255, 255, 0.8), transparent 60%),
    radial-gradient(1.3px 1.3px at 64% 62%, rgba(165, 243, 252, 0.85), transparent 60%),
    radial-gradient(1px 1px at 49% 78%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.7px 1.7px at 71% 34%, rgba(255, 255, 255, 0.9), transparent 60%),
    radial-gradient(1.2px 1.2px at 76% 54%, rgba(233, 213, 255, 0.8), transparent 60%),
    radial-gradient(1px 1px at 68% 76%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.5px 1.5px at 30% 60%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1px 1px at 44% 36%, rgba(245, 208, 254, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 56% 70%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.4px 1.4px at 22% 50%, rgba(165, 243, 252, 0.7), transparent 60%),
    radial-gradient(1px 1px at 80% 42%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1.3px 1.3px at 62% 30%, rgba(253, 230, 138, 0.7), transparent 60%),
    radial-gradient(1px 1px at 38% 80%, rgba(255, 255, 255, 0.65), transparent 60%),
    radial-gradient(1.2px 1.2px at 72% 68%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.6px 1.6px at 46% 46%, rgba(255, 255, 255, 0.82), transparent 60%),
    radial-gradient(1px 1px at 26% 28%, rgba(233, 213, 255, 0.7), transparent 60%),
    radial-gradient(1.1px 1.1px at 82% 78%, rgba(255, 255, 255, 0.65), transparent 60%),
    radial-gradient(1px 1px at 54% 58%, rgba(255, 255, 255, 0.6), transparent 60%);
  background-repeat: no-repeat;
  animation:
    glassStarDrift 32s ease-in-out infinite alternate,
    glassStarTwinkle 5.2s ease-in-out infinite alternate;
}

@keyframes glassNebulaFlow {
  0% { transform: translate3d(-3%, -2%, 0) rotate(-6deg) scale(1.08); }
  50% { transform: translate3d(3%, 2%, 0) rotate(4deg) scale(1.16); }
  100% { transform: translate3d(-1%, 3%, 0) rotate(10deg) scale(1.1); }
}

@keyframes glassStarDrift {
  0% { transform: translate3d(-3%, -2%, 0); }
  100% { transform: translate3d(3%, 2.5%, 0); }
}

@keyframes glassStarTwinkle {
  0% { opacity: 0.55; }
  100% { opacity: 1; }
}

/* ============ 融合星体：实时黑洞视界 ============ */
.black-hole {
  position: absolute;
  inset: 0;
  z-index: 5;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}

.black-hole .bh-host {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* 浅色模式：中心磨砂玻璃球，真实模糊舞台背景（位于画布之下） */
.black-hole :deep(.bh-host) {
  position: relative;
  z-index: 2;
}

.black-hole :deep(.bh-orb) {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 1;
  width: 0;
  height: 0;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.6s ease;
  background:
    radial-gradient(circle at 34% 28%, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.34) 36%, rgba(255, 255, 255, 0.22) 58%, rgba(255, 255, 255, 0.36) 82%, rgba(255, 255, 255, 0.62) 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.56),
    inset 0 -14px 30px rgba(255, 158, 206, 0.18),
    inset 0 14px 30px rgba(150, 208, 255, 0.22),
    0 0 36px rgba(255, 255, 255, 0.34);
  -webkit-backdrop-filter: blur(34px) saturate(1.5) brightness(1.08);
  backdrop-filter: blur(34px) saturate(1.5) brightness(1.08);
}

.black-hole.is-light :deep(.bh-orb) {
  opacity: 1;
}

.black-hole.is-fallback :deep(.bh-orb) {
  display: none;
}

/* WebGL2 不可用时的静态兜底：黑核 + 倾斜白环 + 蓝紫光环 */
.bh-fallback {
  display: none;
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 48%, #000 0 17%, rgba(24, 44, 150, 0.55) 20%, rgba(24, 44, 150, 0) 27%),
    radial-gradient(90% 70% at 50% 48%, rgba(70, 90, 230, 0.28), rgba(70, 90, 230, 0) 65%);
}

.bh-fallback::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 48%;
  width: 78%;
  height: 44%;
  transform: translate(-50%, -50%) rotate(-16deg);
  border-radius: 50%;
  border: 4vmin solid rgba(236, 243, 255, 0.88);
  filter: blur(14px);
  box-shadow: 0 0 60px rgba(120, 140, 255, 0.85), inset 0 0 46px rgba(150, 130, 255, 0.6);
  -webkit-mask-image: linear-gradient(180deg, #000 52%, transparent 82%);
  mask-image: linear-gradient(180deg, #000 52%, transparent 82%);
}

.black-hole.is-fallback .bh-fallback {
  display: block;
}

/* 三颗行星融合成星体瞬间的闪光 */
.bh-flash {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
  opacity: var(--merge-flash);
  background: radial-gradient(
    50% 62% at 50% 50%,
    rgba(238, 232, 255, 0.8),
    rgba(170, 146, 255, 0.38) 34%,
    transparent 68%
  );
  mix-blend-mode: screen;
}

/* ============ 点击入口 ============ */
.merge-trigger {
  position: absolute;
  inset: 0;
  z-index: 7;
  background: transparent;
  border: none;
  outline: none;
  cursor: default;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.35s ease;
}

.merge-trigger.is-ready {
  pointer-events: auto;
  cursor: pointer;
  opacity: 1;
}

.merge-trigger:focus-visible {
  outline: 2px solid rgba(214, 232, 255, 0.6);
  outline-offset: -8px;
  border-radius: 1.2rem;
}

.merge-aura {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 6;
  width: min(72%, 640px);
  aspect-ratio: 1.6 / 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(
    ellipse at 50% 50%,
    rgba(255, 244, 250, 0.38) 0%,
    rgba(255, 212, 232, 0.24) 34%,
    rgba(255, 188, 218, 0.12) 52%,
    transparent 70%
  );
  mix-blend-mode: normal;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.dark .merge-aura {
  background: radial-gradient(
    ellipse at 50% 50%,
    rgba(208, 198, 255, 0.34),
    rgba(152, 132, 255, 0.14) 42%,
    transparent 70%
  );
  mix-blend-mode: screen;
}

.merge-trigger.is-ready:hover + .merge-aura,
.merge-trigger.is-ready:focus-visible + .merge-aura {
  opacity: 1;
}

/* ============ 左右帷幕 ============ */
.curtain-half {
  position: absolute;
  top: 0;
  z-index: 10;
  width: 50%;
  height: 100%;
  will-change: transform;
  transition: opacity 0.2s ease;
}

/* 完全拉开后藏起帷幕，避免其阴影在舞台边缘留下细线 */
.curtain-stage.is-open .curtain-half {
  opacity: 0;
}

/* 左帷幕：原本的薄荷玻璃织物质感 */
.curtain-left {
  left: 0;
  overflow: hidden;
  border-radius: 20px 0 0 20px;
  transform: translateX(calc(var(--open) * -100%));
  border: 1px solid var(--glass-border);
  border-right: none;
  background:
    radial-gradient(120% 95% at 18% 24%, rgba(94, 234, 212, 0.5) 0%, rgba(94, 234, 212, 0) 58%),
    radial-gradient(100% 90% at 86% 84%, rgba(20, 184, 166, 0.34) 0%, rgba(20, 184, 166, 0) 62%),
    repeating-linear-gradient(105deg, rgba(255, 255, 255, 0.5) 0 2px, transparent 2px 14px),
    repeating-linear-gradient(-75deg, rgba(255, 255, 255, 0.26) 0 2px, transparent 2px 10px),
    linear-gradient(135deg, rgba(255, 255, 255, 0.86) 0%, rgba(214, 248, 242, 0.72) 48%, rgba(178, 240, 230, 0.66) 100%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.35),
    0 22px 46px -20px rgba(20, 70, 66, 0.38);
}

.dark .curtain-left {
  background:
    radial-gradient(120% 95% at 18% 24%, rgba(139, 92, 246, 0.42) 0%, rgba(139, 92, 246, 0) 58%),
    radial-gradient(100% 90% at 86% 84%, rgba(56, 189, 248, 0.26) 0%, rgba(56, 189, 248, 0) 62%),
    repeating-linear-gradient(105deg, rgba(255, 255, 255, 0.08) 0 2px, transparent 2px 14px),
    repeating-linear-gradient(-75deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 10px),
    linear-gradient(135deg, rgba(64, 48, 148, 0.72) 0%, rgba(24, 26, 74, 0.8) 52%, rgba(16, 21, 51, 0.86) 100%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.24),
    0 22px 50px -20px rgba(0, 0, 0, 0.7);
}

/* 原样式里的薄荷色斜向折面 */
.curtain-fold {
  position: absolute;
  pointer-events: none;
  mix-blend-mode: soft-light;
}

.curtain-fold--a {
  top: -30%;
  left: -46%;
  width: 110%;
  height: 160%;
  background: linear-gradient(
    100deg,
    transparent 34%,
    rgba(20, 184, 166, 0.5) 47%,
    rgba(94, 234, 212, 0.68) 50%,
    rgba(20, 184, 166, 0.4) 53%,
    transparent 66%
  );
  transform: rotate(8deg);
}

.curtain-fold--b {
  bottom: -34%;
  left: -38%;
  width: 100%;
  height: 150%;
  background: linear-gradient(
    76deg,
    transparent 38%,
    rgba(94, 234, 212, 0.4) 49%,
    rgba(20, 184, 166, 0.34) 52%,
    transparent 64%
  );
  transform: rotate(-6deg);
}

/* 右帷幕：Project 卡片同款 Liquid Glass（整块玻璃铺满舞台，裁出右半） */
.curtain-right {
  right: 0;
  overflow: hidden;
  border-radius: 0 20px 20px 0;
  transform: translateX(calc(var(--open) * 100%));
  box-shadow: 0 22px 46px -20px rgba(31, 45, 61, 0.38);
}

.curtain-right .curtain-glass {
  position: absolute;
  top: 0;
  left: -100%;
  width: 200%;
  height: 100%;
  border-radius: 20px;
  isolation: isolate;
  background:
    radial-gradient(130% 115% at 12% 4%, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.14) 38%, rgba(255, 255, 255, 0) 64%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(255, 255, 255, 0.24) 36%,
      rgba(255, 255, 255, 0.04) 47%,
      rgba(255, 255, 255, 0.14) 59%,
      rgba(255, 255, 255, 0) 74%
    ),
    linear-gradient(140deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.09) 48%, rgba(255, 255, 255, 0.2) 100%);
  -webkit-backdrop-filter: blur(22px) saturate(185%);
  backdrop-filter: blur(22px) saturate(185%);
  backdrop-filter: blur(18px) saturate(185%) url(#lg-refract-card);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.28),
    inset 0 0 32px rgba(255, 255, 255, 0.12),
    0 30px 68px -22px rgba(31, 45, 61, 0.44),
    0 10px 24px -12px rgba(31, 45, 61, 0.16);
}

.dark .curtain-right .curtain-glass {
  background:
    radial-gradient(130% 115% at 12% 4%, rgba(196, 181, 253, 0.2) 0%, rgba(196, 181, 253, 0.06) 38%, rgba(196, 181, 253, 0) 64%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(125, 211, 252, 0.12) 36%,
      rgba(255, 255, 255, 0.02) 47%,
      rgba(196, 181, 253, 0.1) 59%,
      rgba(255, 255, 255, 0) 74%
    ),
    linear-gradient(140deg, rgba(27, 23, 72, 0.72) 0%, rgba(17, 14, 48, 0.78) 48%, rgba(42, 27, 90, 0.72) 100%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08),
    inset 0 0 34px rgba(125, 211, 252, 0.12),
    0 32px 72px -22px rgba(0, 0, 0, 0.72),
    0 10px 24px -12px rgba(0, 0, 0, 0.36);
}

/* 实时玻璃宿主纯色底：与 Projects 卡片一致 */
.curtain-right .curtain-glass.is-live-glass {
  background: rgba(255, 255, 255, 0.26);
}

.dark .curtain-right .curtain-glass.is-live-glass {
  --glass-tint: #191545;
  background: rgba(25, 21, 69, 0.42);
}

/* 玻璃切边高光：1px 渐变亮环 */
.curtain-right .curtain-glass::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.96) 0%,
    rgba(255, 255, 255, 0.3) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(255, 255, 255, 0.16) 68%,
    rgba(255, 255, 255, 0.6) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0.88;
}

.dark .curtain-right .curtain-glass::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(196, 181, 253, 0.16) 68%,
    rgba(196, 181, 253, 0.46) 100%
  );
}

/* 拉开瞬间从缝隙溢出的光 */
.open-flash {
  position: absolute;
  inset: 0;
  z-index: 11;
  pointer-events: none;
  opacity: var(--seam);
  background: radial-gradient(
    60% 80% at 50% 50%,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(210, 245, 255, 0.35) 34%,
    transparent 68%
  );
  mix-blend-mode: screen;
}

/* ============ 垂直白光分界线 ============ */
.skills-shell { --beam: 1; }

.beam {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: -1.1rem;
  z-index: 30;
  width: 0;
  pointer-events: none;
  opacity: var(--beam);
  will-change: opacity;
}

.beam > span {
  position: absolute;
  left: 50%;
  pointer-events: none;
}

.beam-core,
.beam-glow,
.beam-halo {
  top: 0;
  bottom: 0;
  transform: translateX(-50%);
}

.beam-core {
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.2) 8%,
    rgba(255, 255, 255, 0.92) 42%,
    #ffffff 50%,
    rgba(255, 255, 255, 0.92) 58%,
    rgba(255, 255, 255, 0.2) 92%,
    rgba(255, 255, 255, 0) 100%
  );
  box-shadow:
    0 0 6px rgba(255, 255, 255, 0.95),
    0 0 18px rgba(190, 240, 255, 0.8);
}

.beam-glow {
  width: 12px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(210, 248, 255, 0.16) 10%,
    rgba(255, 255, 255, 0.8) 44%,
    #ffffff 50%,
    rgba(255, 255, 255, 0.8) 56%,
    rgba(210, 248, 255, 0.16) 90%,
    rgba(255, 255, 255, 0) 100%
  );
  filter: blur(3.5px);
  opacity: 0.9;
}

.beam-halo {
  width: 68px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(200, 245, 240, 0.1) 12%,
    rgba(220, 248, 255, 0.4) 44%,
    rgba(255, 255, 255, 0.62) 50%,
    rgba(220, 248, 255, 0.4) 56%,
    rgba(200, 245, 240, 0.1) 88%,
    rgba(255, 255, 255, 0) 100%
  );
  filter: blur(16px);
  opacity: 0.8;
}

.beam .beam-flare,
.beam .beam-streak {
  top: 50%;
  transform: translate(-50%, -50%);
}

.beam .beam-flare {
  width: 170px;
  height: 170px;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.9) 0%,
    rgba(255, 255, 255, 0.35) 18%,
    rgba(210, 245, 255, 0.14) 38%,
    transparent 66%
  );
  filter: blur(2px);
  mix-blend-mode: screen;
}

.beam .beam-streak {
  width: 240px;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.35) 24%,
    #ffffff 50%,
    rgba(255, 255, 255, 0.35) 76%,
    transparent 100%
  );
  filter: blur(1.2px);
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
}

/* ================================================================ */
/* ============ 技能终端（CRT 风格，内容全部居中） ================== */
/* ================================================================ */
.term-root {
  /* 浅色：灰白亚克力板 + 浅蓝→浅粉渐变，深色字保证可读性 */
  --ta: #0b6e78;
  --ta-deep: #085962;
  --t-fg: #34444d;
  --t-bright: #12222b;
  --t-dim: #5c6c76;
  --t-desc: #4b5b65;
  --t-ok: #147a4a;
  --t-err: #bf2f3b;
  --t-mask: rgba(228, 237, 247, 0.4);
  --t-mask-bf: blur(10px) saturate(140%);
  --t-shadow: rgba(84, 112, 142, 0.3);
  --t-win-bg:
    linear-gradient(135deg, #b9d9ff 0%, #dbe6f5 44%, #ffcfe2 100%);
  --t-win-bd: rgba(255, 255, 255, 0.74);
  --t-win-shadow:
    0 26px 72px var(--t-shadow),
    0 2px 8px rgba(110, 140, 172, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(255, 255, 255, 0.6),
    inset 0 0 44px rgba(255, 255, 255, 0.42);
  --t-win-bf: blur(26px) saturate(165%) brightness(1.04);
  --t-sheen: linear-gradient(
    150deg,
    rgba(255, 255, 255, 0.5) 0%,
    rgba(255, 255, 255, 0) 26%,
    rgba(255, 255, 255, 0) 78%,
    rgba(255, 255, 255, 0.32) 100%
  );
  --t-header-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.36), rgba(255, 255, 255, 0.08));
  --t-header-bd: rgba(136, 158, 180, 0.28);
  --t-screen-bg: radial-gradient(
    80% 84% at 50% 50%,
    rgba(243, 245, 247, 0.96) 0%,
    rgba(236, 240, 243, 0.92) 56%,
    rgba(234, 238, 243, 0.62) 84%,
    rgba(234, 238, 243, 0.36) 100%
  );
  --t-screen-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 1px rgba(255, 255, 255, 0.34),
    inset 0 -12px 26px rgba(150, 172, 194, 0.08);
  --t-scan: repeating-linear-gradient(
    0deg,
    rgba(70, 90, 112, 0.045) 0 1px,
    transparent 1px 3px
  );
  --t-close-bg: rgba(255, 255, 255, 0.64);
  --t-close-bd: color-mix(in srgb, var(--ta) 42%, transparent);
  --t-close-shadow:
    0 4px 12px rgba(90, 120, 150, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 8px rgba(255, 255, 255, 0.46);
  --t-input-bg: rgba(255, 255, 255, 0.32);
  --t-input-bd: rgba(120, 145, 168, 0.3);
  --t-placeholder: #5f6f79;
  --t-hud-filter: none;
  --t-glow-accent: none;
  --t-glow-title: none;
  --t-glow-kv: none;
  --t-glow-item: none;
  --t-glow-prompt: none;
  --t-glow-cmd: none;
  --t-glow-close: none;
  --t-ok-glow: none;
  --t-err-glow: none;
  --t-rain-op: 0.22;
  --font-term: 'Cascadia Code', 'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas,
    'Courier New', monospace;

  position: fixed;
  inset: 0;
  z-index: 4000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.dark .term-root {
  --ta: var(--primary-light);
  --ta-deep: var(--primary-color);
  --t-fg: #b9b6de;
  --t-bright: #f2f0ff;
  --t-dim: color-mix(in srgb, var(--t-fg) 55%, transparent);
  --t-desc: color-mix(in srgb, var(--t-fg) 68%, transparent);
  --t-ok: #37d67a;
  --t-err: #ff6b6b;
  --t-bg-0: #141430;
  --t-bg-1: #0c0c22;
  --t-bg-2: #070818;
  --t-mask: rgba(4, 5, 16, 0.62);
  --t-mask-bf: blur(6px) saturate(120%);
  --t-glow: rgba(34, 24, 80, 0.55);
  --t-shadow: rgba(4, 4, 16, 0.6);
  --t-win-bg:
    radial-gradient(90% 55% at 50% 0%, color-mix(in srgb, var(--ta) 9%, transparent), transparent 70%),
    radial-gradient(120% 120% at 50% 115%, var(--t-glow), transparent 60%),
    linear-gradient(180deg, var(--t-bg-0), var(--t-bg-1) 70%, var(--t-bg-2));
  --t-win-bd: color-mix(in srgb, var(--ta) 32%, transparent);
  --t-win-shadow:
    0 24px 80px var(--t-shadow),
    0 0 56px color-mix(in srgb, var(--ta) 16%, transparent),
    inset 0 0 60px rgba(0, 0, 0, 0.45);
  --t-win-bf: none;
  --t-sheen: none;
  --t-header-bg: color-mix(in srgb, var(--ta) 7%, transparent);
  --t-header-bd: color-mix(in srgb, var(--ta) 22%, transparent);
  --t-screen-bg: transparent;
  --t-screen-shadow: none;
  --t-scan: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.03) 0 1px,
    transparent 1px 3px
  );
  --t-close-bg: rgba(0, 0, 0, 0.4);
  --t-close-bd: color-mix(in srgb, var(--ta) 55%, transparent);
  --t-close-shadow:
    0 0 12px color-mix(in srgb, var(--ta) 30%, transparent),
    inset 0 0 6px color-mix(in srgb, var(--ta) 18%, transparent);
  --t-input-bg: color-mix(in srgb, var(--ta) 4%, transparent);
  --t-input-bd: color-mix(in srgb, var(--ta) 22%, transparent);
  --t-placeholder: color-mix(in srgb, var(--t-fg) 38%, transparent);
  --t-hud-filter: drop-shadow(0 0 5px var(--ta));
  --t-glow-accent: 0 0 10px color-mix(in srgb, var(--ta) 60%, transparent);
  --t-glow-title: 0 0 12px color-mix(in srgb, var(--ta) 55%, transparent);
  --t-glow-kv: 0 0 8px color-mix(in srgb, var(--ta) 45%, transparent);
  --t-glow-item: 0 0 8px color-mix(in srgb, var(--ta) 35%, transparent);
  --t-glow-prompt: 0 0 10px color-mix(in srgb, var(--ta) 50%, transparent);
  --t-glow-cmd: 0 0 6px color-mix(in srgb, var(--ta) 30%, transparent);
  --t-glow-close: 0 0 8px var(--ta);
  --t-ok-glow: 0 0 8px rgba(55, 214, 122, 0.4);
  --t-err-glow: 0 0 8px rgba(255, 80, 80, 0.35);
  --t-rain-op: 0.46;
}

.term-mask {
  position: absolute;
  inset: 0;
  background: var(--t-mask);
  -webkit-backdrop-filter: var(--t-mask-bf);
  backdrop-filter: var(--t-mask-bf);
}

/* ============ 终端窗体 ============ */
.term-window {
  position: relative;
  width: min(880px, 94vw);
  height: min(640px, 82vh);
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  font-family: var(--font-term);
  background: var(--t-win-bg);
  border: 1px solid var(--t-win-bd);
  box-shadow: var(--t-win-shadow);
  -webkit-backdrop-filter: var(--t-win-bf);
  backdrop-filter: var(--t-win-bf);
  overflow: hidden;
}

/* 亚克力表面斜向高光 */
.term-window::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  border-radius: inherit;
  background: var(--t-sheen);
}

/* ============ 四角 HUD 括号 ============ */
.hud {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 2px solid var(--ta);
  opacity: 0.85;
  filter: var(--t-hud-filter);
  pointer-events: none;
  z-index: 5;
}

.hud-tl { top: -3px; left: -3px; border-right: none; border-bottom: none; border-top-left-radius: 6px; }
.hud-tr { top: -3px; right: -3px; border-left: none; border-bottom: none; border-top-right-radius: 6px; }
.hud-bl { bottom: -3px; left: -3px; border-right: none; border-top: none; border-bottom-left-radius: 6px; }
.hud-br { bottom: -3px; right: -3px; border-left: none; border-top: none; border-bottom-right-radius: 6px; }

/* ============ 顶栏：关闭按钮位于正中间 ============ */
.term-header {
  position: relative;
  flex: none;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--t-header-bd);
  background: var(--t-header-bg);
}

/* 关闭按钮两侧的对称渐隐光线 */
.term-header-line {
  position: absolute;
  top: 50%;
  height: 1px;
  width: calc(50% - 64px);
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ta) 45%, transparent));
  pointer-events: none;
}

.line-left { left: 14px; }
.line-right { right: 14px; transform: scaleX(-1); }

.term-header-tag {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.66rem;
  letter-spacing: 0.16em;
  color: color-mix(in srgb, var(--ta) 62%, var(--t-fg));
  white-space: nowrap;
}

.tag-left { left: 18px; }
.tag-right { right: 18px; }

/* 快捷关闭按钮：终端顶部正中间 */
.term-close {
  position: relative;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--t-close-bd);
  background: var(--t-close-bg);
  color: var(--ta);
  font-size: 1.35rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-shadow: var(--t-glow-close);
  box-shadow: var(--t-close-shadow);
  transition: all 0.28s ease;
}

.term-close:hover {
  background: #ff4757;
  border-color: #ff6b81;
  color: #fff;
  text-shadow: none;
  box-shadow: 0 0 20px rgba(255, 71, 87, 0.65);
  transform: rotate(90deg);
}

/* ============ 屏幕（扫描线 + 巡逻光束） ============ */
.term-screen {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--t-screen-bg);
  box-shadow: var(--t-screen-shadow);
}

/* 横向扫描线 */
.term-screen::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: var(--t-scan);
}

/* 字符雨背景层 */
.term-rain {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  pointer-events: none;
  color: var(--ta);
  opacity: var(--t-rain-op);
  --rain-head: 11, 96, 106;
}

.dark .term-rain {
  --rain-head: 240, 236, 255;
}

/* ============ 输出区：一反常规，全部居中 ============ */
.term-body {
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 1.5rem 1.25rem 1rem;
  text-align: center;
  font-size: 0.92rem;
  line-height: 1.9;
  color: var(--t-fg);
  -webkit-mask-image: linear-gradient(transparent, #000 26px, #000 calc(100% - 10px), transparent);
  mask-image: linear-gradient(transparent, #000 26px, #000 calc(100% - 10px), transparent);
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--ta) 35%, transparent) transparent;
}

.term-body::-webkit-scrollbar {
  width: 5px;
}

.term-body::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--ta) 35%, transparent);
  border-radius: 999px;
}

.term-line {
  animation: term-line-in 0.18s ease both;
}

@keyframes term-line-in {
  from {
    opacity: 0;
    transform: translateY(3px);
  }
}

/* 普通输出 */
.t-text {
  color: var(--t-fg);
}

/* 弱化 / 注释 */
.t-dim {
  color: var(--t-dim);
}

/* 强调（霓虹发光） */
.t-accent {
  color: var(--ta);
  text-shadow: var(--t-glow-accent);
}

/* 开机自检行 */
.t-ok .term-line-label {
  color: var(--t-ok);
  text-shadow: var(--t-ok-glow);
  margin-right: 0.6em;
}

.t-ok .term-line-text {
  color: var(--t-fg);
}

/* 错误 */
.t-err {
  color: var(--t-err);
  text-shadow: var(--t-err-glow);
}

/* 章节标题：两侧菱形装饰 */
.t-title {
  color: var(--ta);
  letter-spacing: 0.28em;
  text-indent: 0.28em;
  text-shadow: var(--t-glow-title);
  margin: 0.7em 0 0.3em;
}

.t-title::before,
.t-title::after {
  content: '◆';
  font-size: 0.55em;
  opacity: 0.75;
  margin: 0 0.9em;
  vertical-align: 0.22em;
}

/* 描述行 */
.t-desc {
  color: var(--t-desc);
  font-style: italic;
  max-width: 56ch;
  margin: 0 auto;
}

/* 分隔光线 */
.t-rule {
  display: block;
  width: min(420px, 72%);
  height: 1px;
  margin: 0.9em auto;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--ta) 45%, transparent),
    transparent
  );
}

/* 命令说明对（key 列右对齐定宽，整行居中） */
.t-kv {
  display: flex;
  justify-content: center;
  gap: 1.3em;
}

.term-kv-k {
  color: var(--ta);
  text-shadow: var(--t-glow-kv);
  min-width: 7ch;
  text-align: right;
}

.term-kv-v {
  color: var(--t-fg);
  text-align: left;
}

/* 能力条目（编号 + 正文，整块居中） */
.t-item {
  display: flex;
  justify-content: center;
  gap: 1em;
  max-width: 62ch;
  margin: 0.35em auto;
}

.term-item-k {
  flex: none;
  color: color-mix(in srgb, var(--ta) 75%, var(--t-fg));
  text-shadow: var(--t-glow-item);
  font-variant-numeric: tabular-nums;
}

.term-item-v {
  text-align: center;
  color: var(--t-fg);
}

/* 用户输入回显 */
.t-in {
  color: var(--t-bright);
}

.term-in-prompt {
  color: color-mix(in srgb, var(--ta) 65%, var(--t-fg));
  margin-right: 0.7em;
}

.term-in-cmd {
  color: var(--t-bright);
  text-shadow: var(--t-glow-cmd);
}

/* ============ 输入行（居中） ============ */
.term-input-row {
  position: relative;
  z-index: 2;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.7em;
  padding: 0.95rem 1.25rem calc(0.95rem + env(safe-area-inset-bottom, 0px));
  border-top: 1px dashed var(--t-input-bd);
  background: var(--t-input-bg);
  transition: opacity 0.3s ease;
}

.term-input-row.muted {
  opacity: 0.35;
}

.term-prompt {
  color: var(--ta);
  text-shadow: var(--t-glow-prompt);
  white-space: nowrap;
}

.term-prompt-sep {
  color: color-mix(in srgb, var(--ta) 65%, var(--t-fg));
}

.term-input {
  background: transparent;
  border: none;
  outline: none;
  color: var(--t-bright);
  caret-color: var(--ta);
  font-family: inherit;
  font-size: 0.95rem;
  min-width: 0;
  width: min(46ch, 58vw);
  text-align: left;
}

.term-input::placeholder {
  color: var(--t-placeholder);
}

.term-input:disabled {
  cursor: not-allowed;
}

/* ============ CRT 开机 / 关机动画 ============ */
.term-enter-active .term-window {
  animation: crt-on 0.5s cubic-bezier(0.2, 0.8, 0.25, 1) both;
}

.term-leave-active .term-window {
  animation: crt-off 0.3s ease both;
}

.term-enter-from .term-mask {
  opacity: 0;
}

.term-enter-active .term-mask {
  transition: opacity 0.45s ease;
}

.term-leave-to .term-mask {
  opacity: 0;
}

.term-leave-active .term-mask {
  transition: opacity 0.3s ease;
}

@keyframes crt-on {
  0% {
    transform: scale(1, 0.004);
    filter: brightness(4) saturate(1.6);
    opacity: 0.9;
  }
  50% {
    transform: scale(1, 0.004);
    filter: brightness(4);
  }
  62% {
    transform: scale(1.02, 0.55);
    filter: brightness(1.8);
  }
  100% {
    transform: scale(1, 1);
    filter: brightness(1);
  }
}

@keyframes crt-off {
  0% {
    transform: scale(1, 1);
    filter: brightness(1);
    opacity: 1;
  }
  45% {
    transform: scale(1, 0.004);
    filter: brightness(4);
    opacity: 1;
  }
  100% {
    transform: scale(0.6, 0.004);
    filter: brightness(6);
    opacity: 0;
  }
}

@keyframes mte-pulse {
  0%, 100% {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 24%, transparent);
    opacity: 1;
  }
  50% {
    box-shadow: 0 0 0 7px color-mix(in srgb, var(--primary-color) 6%, transparent);
    opacity: 0.75;
  }
}

/* ============ 响应式 ============ */
@media (max-width: 768px) {
  .skills {
    padding: 1.5rem 0 0;
  }

  .skill-list {
    display: grid;
    gap: .85rem;
    margin: 1.5rem var(--mobile-gutter) 0;
  }
  .skill-card { border-radius: 26px; }
  .skill-toggle strong { font-size: 1.05rem; }
  .skill-toggle svg {
    box-sizing: content-box;
    padding: 5px;
    border-radius: 50%;
    background: var(--control-fill);
    box-shadow: var(--lens-rim);
    color: var(--mobile-accent);
    transition: transform .32s ease;
  }
  .skill-toggle {
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: center;
    gap: .45rem;
    width: 100%;
    padding: 1.1rem 1.2rem;
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .skill-toggle[aria-expanded="true"] svg { transform: rotate(180deg); }
  .skill-count { font-size: .78rem; color: var(--mobile-accent); }
  .skill-description { grid-column: 1 / -1; font-size: .88rem; line-height: 1.65; color: var(--text-secondary); }
  .skill-panel {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows .38s cubic-bezier(.4, 0, .2, 1), opacity .28s ease;
  }
  .skill-panel[aria-hidden="false"] {
    grid-template-rows: 1fr;
    opacity: 1;
  }
  .skill-panel-inner { min-height: 0; overflow: hidden; }
  .skill-list ol { margin: 0 1.2rem 1.1rem 2.2rem; font-size: .9rem; }
  .skill-list li + li { margin-top: .8rem; }
  .skill-list li::marker { color: var(--mobile-accent); }
  .skill-list li { overflow-wrap: anywhere; }

  .skills-shell {
    padding: 0 var(--mobile-gutter);
  }

  .skills-head {
    font-size: 0.78rem;
    margin-bottom: 1rem;
  }

  .skills-word--left {
    padding-right: 1.1rem;
  }

  .skills-word--right {
    padding-left: 1.1rem;
  }

  .curtain-stage {
    height: clamp(270px, 74vw, 360px);
    border-radius: 24px;
  }

  /* 移动端：黑洞静帧下方常驻一枚玻璃胶囊作为终端入口 */
  .mobile-term-entry {
    position: absolute;
    left: 50%;
    bottom: 1.1rem;
    translate: -50% 0;
    z-index: 9;
    white-space: nowrap;
    cursor: pointer;
  }

  .mte-dot {
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--primary-color);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color) 22%, transparent);
    animation: mte-pulse 2s ease-in-out infinite;
  }

  .mte-arrow {
    color: var(--primary-color);
    font-size: 0.95rem;
    line-height: 1;
  }

  .term-root {
    padding: 0.75rem;
  }

  .term-window {
    width: 100%;
    height: 84vh;
    height: 84dvh;
    border-radius: 26px;
    box-shadow: inset 0 1px 1px #ffffff80, inset 0 -1px 2px #ffffff40, var(--t-win-shadow);
  }

  .term-close {
    background: linear-gradient(145deg, #ffffff38, #ffffff09);
    box-shadow: inset 0 1px 1px #ffffff80, 0 3px 8px #0002;
    border-radius: 50%;
  }

  .term-header {
    height: 44px;
  }

  /* 顶栏左右标签太挤，仅留光线与中央关闭钮 */
  .term-header-tag {
    display: none;
  }

  .term-header-line {
    width: calc(50% - 54px);
  }

  .term-body {
    font-size: 0.85rem;
    line-height: 1.8;
    padding: 1.1rem 0.9rem 0.8rem;
  }

  .term-input {
    font-size: 16px; /* 防 iOS 聚焦缩放 */
  }

  .term-item-v {
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skill-panel,
  .skill-toggle svg,
  .curtain-stage,
  .curtain-half,
  .planet,
  .glass-stars::before,
  .glass-stars::after,
  .merge-trigger,
  .merge-aura,
  .mte-dot,
  .bh-flash,
  .term-window,
  .term-line,
  .term-close {
    animation: none !important;
    transition: none !important;
  }
}
</style>
