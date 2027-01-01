<template>
  <section id="projects" class="projects">
    <h1 v-if="isMobile" class="project-heading">项目集 <span>{{ projects.length }} 个项目</span></h1>
    <!-- 上下跑马灯固定，只有卡片轨道横移 -->
    <div class="horizontal-scroll-section" ref="horizontalSectionRef">
      <div class="sticky-wrapper">
        <!-- 连续滚动文字 - 上：卡片行上方，向左 -->
        <div v-if="!isMobile" class="scrolling-text-container marquee-top" aria-hidden="true">
          <div class="scrolling-text scrolling-left" ref="scrollingTextLeftRef">
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
          </div>
        </div>

        <div class="horizontal-container">
          <div class="horizontal-track" ref="horizontalTrackRef">
            <!-- 项目卡片 -->
            <div
              v-for="(project, index) in projects"
              :key="project.id"
              class="project-card"
            >
              <article
                class="card-content"
                :class="{ 'is-menu-open': openMenuId === project.id, 'is-open': expandedCards[project.id] }"
              >
                <!-- 移动端默认折叠成横向长条，点三角标下拉展开为完整卡片 -->
                <button
                  v-if="isMobile"
                  type="button"
                  class="card-bar"
                  :aria-expanded="!!expandedCards[project.id]"
                  :aria-controls="`project-detail-${project.id}`"
                  @click="toggleCard(project.id)"
                >
                  <ProjectMark :motif="project.motif" />
                  <span class="card-bar-title">{{ project.title }}</span>
                  <span class="card-bar-tri" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.4 8.6h13.2a.7.7 0 0 1 .54 1.15l-6.6 7.4a.9.9 0 0 1-1.35 0l-6.6-7.4a.7.7 0 0 1 .54-1.15Z"/></svg>
                  </span>
                </button>

                <div
                  :id="`project-detail-${project.id}`"
                  class="card-detail"
                  :inert="isMobile && !expandedCards[project.id] ? true : undefined"
                >
                  <div class="card-detail-inner">
                    <div class="card-top">
                      <span class="card-index">{{ String(index + 1).padStart(2, '0') }}</span>
                      <span class="card-total">/ {{ String(projects.length).padStart(2, '0') }}</span>
                      <span class="card-top-line" aria-hidden="true"></span>
                      <span class="card-kicker" lang="en">{{ project.category }}</span>
                    </div>
                    <header class="card-head">
                      <ProjectMark v-if="!isMobile" :motif="project.motif" />
                      <h3 class="card-title">{{ project.title }}</h3>
                      <p class="card-summary">{{ project.summary }}</p>
                      <p class="summary-en" lang="en">{{ project.en.summary }}</p>
                    </header>
                    <div class="card-points">
                      <div class="card-point">
                        <span class="point-label">设计缘起 <span lang="en">Challenge</span></span>
                        <p class="point-text">{{ project.problem }}</p>
                        <p class="point-en" lang="en">{{ project.en.problem }}</p>
                      </div>
                      <div class="card-point card-point--highlight">
                        <span class="point-label point-label--highlight">核心亮点 <span lang="en">Highlight</span></span>
                        <p class="point-text">{{ project.highlight }}</p>
                        <p class="point-en" lang="en">{{ project.en.highlight }}</p>
                      </div>
                    </div>
                    <div class="card-foot" aria-hidden="true">
                      <span class="tech-marks"><i v-for="tech in project.technologies" :key="tech"></i></span>
                      {{ String(project.technologies.length).padStart(2, '0') }} TECH
                    </div>
                    <div class="project-menu" :class="{ 'is-open': openMenuId === project.id }">
                      <component
                        :is="panelComponent"
                        class="more-panel"
                        :class="{ 'is-live-glass': isLiveGlass }"
                        :id="`project-more-${project.id}`"
                        v-bind="panelProps"
                      >
                        <span class="glass-stars" aria-hidden="true"></span>
                        <div class="drawer-clip">
                          <div class="drawer-body" :aria-hidden="openMenuId !== project.id">
                            <div class="drawer-head">
                              <span class="drawer-label">技术栈 · <span lang="en">Tech stack</span></span>
                              <span class="drawer-count">{{ String(project.technologies.length).padStart(2, '0') }}</span>
                            </div>
                            <ul class="tech-grid">
                              <li v-for="(tech, techIndex) in project.technologies" :key="tech" class="tech-item">
                                <span class="tech-index">{{ String(techIndex + 1).padStart(2, '0') }}</span>
                                <span class="tech-name">{{ tech }}</span>
                              </li>
                            </ul>
                            <div class="drawer-divider" aria-hidden="true"></div>
                            <a
                              :href="project.githubUrl"
                              class="drawer-github"
                              :tabindex="openMenuId === project.id ? 0 : -1"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span class="github-mark" aria-hidden="true">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.24-.604-.536-1.529.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.648.353 2.572.11 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                              </span>
                              <span class="github-meta">
                                <span class="github-caption">GITHUB</span>
                                <span class="github-repo">{{ repoPath(project.githubUrl) }}</span>
                              </span>
                              <svg class="drawer-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M7 17L17 7M9 7h8v8"/>
                              </svg>
                            </a>
                          </div>
                        </div>
                        <button
                          class="more-trigger"
                          type="button"
                          :aria-expanded="openMenuId === project.id"
                          :aria-controls="`project-more-${project.id}`"
                          @click="toggleMenu(project.id)"
                        >
                          <span>More</span>
                          <svg class="more-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M6 9l6 6 6-6"/>
                          </svg>
                        </button>
                      </component>
                    </div>
                  </div>
                </div>

              </article>
            </div>
          </div>
        </div>

        <!-- 连续滚动文字 - 下：卡片行下方，向右 -->
        <div v-if="!isMobile" class="scrolling-text-container marquee-bottom" aria-hidden="true">
          <div class="scrolling-text scrolling-right" ref="scrollingTextRightRef">
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
          </div>
        </div>
        <svg v-if="!isMobile" ref="meltRef" class="headline-water" aria-hidden="true">
          <defs>
            <linearGradient id="headline-water-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stop-color="var(--liquid-light)" />
              <stop offset=".28" stop-color="var(--liquid-main)" />
              <stop offset=".76" stop-color="var(--liquid-dark)" />
              <stop offset="1" stop-color="var(--accent-start)" />
            </linearGradient>
          </defs>
          <path ref="puddleRef" fill="url(#headline-water-fill)" stroke="var(--liquid-light)" stroke-width="1.3" />
          <path ref="glintRef" fill="none" stroke="white" stroke-linecap="round" stroke-width="2" opacity=".8" />
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, shallowRef, computed, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { smoothstep } from '@/utils/heroShatter'
import { mobileQuery } from '@/composables/useDevice'
import ProjectMark from './ProjectMark.vue'

const isMobile = mobileQuery.matches

const horizontalSectionRef = ref(null)
const horizontalTrackRef = ref(null)
const scrollingTextLeftRef = ref(null)
const scrollingTextRightRef = ref(null)
const meltRef = ref(null)
const puddleRef = ref(null)
const glintRef = ref(null)

// 仅 More 抽屉使用实时折射，外层作品卡始终按静态版面渲染。
const panelComponent = shallowRef('div')
const isLiveGlass = computed(() => panelComponent.value !== 'div')
// 抽屉沿用 GlassButton 的清透质感：低染色、薄磨砂，整块面板从胶囊放大时折射同步重算
const panelGlassOptics = {
  bendDepth: 1,
  bendCurve: 8,
  dark: {
    tint: 0.22,
    tintColor: '#112848',
    borderColor: '#cde6ff',
    borderAlpha: 0.34,
    outlineColor: '#7dd3fc',
    outlineAlpha: 0.12,
  },
}
const panelProps = computed(() =>
  isLiveGlass.value ? { live: true, tint: 0.08, blur: 3, optics: panelGlassOptics } : {}
)

let glassCardPromise = null
let followGlass = null
let disposed = false

function loadGlassCard() {
  if (!glassCardPromise) {
    glassCardPromise = Promise.all([
      import('@techglint/liquid-glass-vue'),
      import('@techglint/liquid-glass-vue/style.css'),
    ]).then(([mod]) => {
      followGlass = mod.followGlass
      return mod.GlassCard
    })
  }
  return glassCardPromise
}

async function syncGlass() {
  if (disposed) return
  if (!glassMedia?.matches) {
    panelComponent.value = 'div'
    return
  }
  const GlassCard = await loadGlassCard()
  if (!disposed && glassMedia.matches) panelComponent.value = GlassCard
}

const glassMedia = isMobile ? null : window.matchMedia('(prefers-reduced-motion: no-preference)')

// 「More」抽屉：同一时间只展开一张卡的子抽屉，点外部或 Esc 收起
const openMenuId = ref(null)

function toggleMenu(id) {
  openMenuId.value = openMenuId.value === id ? null : id
  // 面板尺寸由 CSS 过渡驱动，通知引擎逐帧重测玻璃宿主，折射画面与放大动画同帧
  followGlass?.(horizontalSectionRef.value)
}

function closeMenu() {
  if (openMenuId.value === null) return
  openMenuId.value = null
  followGlass?.(horizontalSectionRef.value)
}

// 移动端折叠卡片：默认只显示横向长条，点三角标下拉展开为完整卡片；收起时一并关掉 More 抽屉
const expandedCards = ref({})

function toggleCard(id) {
  const open = !expandedCards.value[id]
  expandedCards.value[id] = open
  if (!open && openMenuId.value === id) closeMenu()
}

function onDocPointerDown(e) {
  if (openMenuId.value === null) return
  if (e.target instanceof Element && e.target.closest('.project-menu')) return
  closeMenu()
}

function onDocKeydown(e) {
  if (e.key === 'Escape') closeMenu()
}

const repoPath = (url) => url.replace(/^https?:\/\/github\.com\//, '')

let marquee = null
let marqueeObserver = null

const projects = ref([
  {
    id: 1,
    title: 'GomokuMind',
    category: 'Strategy', motif: 'gomoku',
    en: {
      summary: 'Gomoku strategy analysis and coaching',
      problem: 'Five algorithms are hard to compare without a common set of positions.',
      highlight: 'Test the same positions, play against the AI and compare win rates on a chart.'
    },
    summary: '五子棋策略评估与辅助系统',
    problem: '五种博弈算法各有优劣，缺少统一的对照视角，难以看清各自强弱边界。',
    highlight: '同题竞技、人机对弈与胜率可视化，棋力差异一目了然。',
    githubUrl: 'https://github.com/ContinueYN/GomokuMind',
    technologies: ['Go', 'Python', 'React', 'TypeScript', 'MCTS', 'AlphaZero']
  },
  {
    id: 2,
    title: 'SynapseMind',
    category: 'Intelligence', motif: 'synapse',
    en: {
      summary: 'AI learning diagnostics',
      problem: 'AI can answer a question but often misses where the learner first got stuck.',
      highlight: 'A state machine pinpoints the missing step in 2–6 questions, with evidence and a confidence score.'
    },
    summary: 'AI 学习诊断系统',
    problem: '大模型能答疑，却难以定位学习者真正卡住的最早一环。',
    highlight: '用显式状态机在 2–6 轮单问对话中锁定失效的认知动作，输出带证据与置信度的诊断卡。',
    githubUrl: 'https://github.com/ContinueYN/SynapseMind',
    technologies: ['Next.js', 'FastAPI', 'Python', 'LLM', 'RAG', 'SSE']
  },
  {
    id: 3,
    title: 'ChatRegistry AI',
    category: 'Communication', motif: 'chat',
    en: {
      summary: 'Full-stack AI chat and user management',
      problem: 'Switching models complicates chat history, streaming and reasoning displays.',
      highlight: 'One chat interface handles streamed replies, follow-ups, reasoning and Markdown.'
    },
    summary: '全栈 AI 聊天与用户管理',
    problem: '多模型接入与会话管理繁琐，流式体验和推理过程难以兼顾。',
    highlight: '流式对话、多轮会话、思维链与 Markdown 渲染一体化，接入即用。',
    githubUrl: 'https://github.com/ContinueYN/ChatRegistry-AI',
    technologies: ['Vue3', 'TypeScript', 'FastAPI', 'Express', 'GLM-4', 'SSE']
  },
  {
    id: 4,
    title: 'Portfolio 3.0',
    category: 'Experience', motif: 'orbit',
    en: {
      summary: 'Interactive portfolio and blog',
      problem: 'Generic templates leave little room for a personal style or a closer look at each project.',
      highlight: 'Scroll through a starry landscape with particle effects and an interactive 3D character.'
    },
    summary: '个人作品集与博客',
    problem: '千篇一律的模板难以呈现个人气质与作品细节。',
    highlight: '滚动叙事、粒子星空与可交互 3D 角色共筑沉浸式浏览体验。',
    githubUrl: 'https://github.com/ContinueYN/Website',
    technologies: ['Vue3', 'TypeScript', 'GSAP', 'Three.js', 'GLTF', 'CI/CD']
  },
  {
    id: 5,
    title: '诗之古河',
    category: 'Poetry', motif: 'river',
    en: {
      summary: 'The River of Verse · Poetry and calligraphy in 3D',
      problem: 'Flat images lose the texture and form of traditional Chinese poetry collections.',
      highlight: 'Read poems on Tang-style scrolls, silk album leaves or bamboo slips in 3D.'
    },
    summary: '古诗书法立体展示',
    problem: '古诗与书法停留在平面，装帧之美难以被感知。',
    highlight: '唐风卷轴、绢本册页与竹简自由切换，让诗句在立体空间里流动。',
    githubUrl: 'https://github.com/ContinueYN/Poem',
    technologies: ['Three.js', 'Tween.js', 'Canvas', 'CSS3', 'WebGL']
  },
  {
    id: 6,
    title: 'MyWebsite',
    category: 'Platform', motif: 'pages',
    en: {
      summary: 'Full-stack portfolio and blogging platform',
      problem: 'Separate tools make it tedious to manage articles and showcase projects.',
      highlight: 'Manage posts, publish articles and present projects from a single platform.'
    },
    summary: '个人作品集与博客全栈应用',
    problem: '作品展示与内容管理割裂，维护需要来回切换工具。',
    highlight: '博客内容管理与作品展示首尾闭环，一站式完成发布与呈现。',
    githubUrl: 'https://github.com/ContinueYN/MyWebsite',
    technologies: ['Vue3', 'Go', 'PostgreSQL', 'Full-Stack']
  },
  {
    id: 7,
    title: 'PetBattleGame',
    category: 'Game', motif: 'pixel',
    en: {
      summary: 'Turn-based creature battles for desktop',
      problem: 'Hard-coded stats and abilities make it difficult to add creatures or balance battles.',
      highlight: 'Data files define 19 creatures, 18 types and 73 skills for campaign and local matches.'
    },
    summary: '回合制精灵对战桌面游戏',
    problem: '数值与技能体系庞杂，硬编码让扩展和平衡举步维艰。',
    highlight: '19 只精灵、18 种属性与 73 个技能全部数据驱动，闯关与本地对战皆可玩。',
    githubUrl: 'https://github.com/ContinueYN/PetBattleGame',
    technologies: ['Java', 'Swing', 'Gson', 'JSON', 'OOP']
  },
  {
    id: 8,
    title: 'DSH for VS Code',
    category: 'Developer tools', motif: 'terminal',
    en: {
      summary: 'DeepSeek Harness for Visual Studio Code',
      problem: 'A standalone chat model cannot inspect or edit a local project directly.',
      highlight: 'An editor panel and local bridge support file edits, project search, commands and diff previews.'
    },
    summary: 'DeepSeek Harness 的 VS Code 插件',
    problem: '模型只能聊天，无法直接读懂并操作本地工程。',
    highlight: '内嵌面板与本地桥接，让模型可读写文件、全库搜索、执行命令并预览 diff。',
    githubUrl: 'https://github.com/ContinueYN/dsh-vscode',
    technologies: ['JavaScript', 'Node.js', 'VS Code Extension', 'MCP', 'DeepSeek']
  }
])

const phase = (p, start, end) => smoothstep(Math.max(0, Math.min(1, (p - start) / (end - start))))

// 两段飞行都在固定舞台上发生。记录一次未变换的牌位，避免滚动每帧重排八张牌。
let flightLayout = null
function flightGeometry(assembling = false) {
  const vw = window.innerWidth, vh = window.innerHeight
  if (flightLayout && flightLayout.vw === vw && flightLayout.vh === vh && flightLayout.position === progress) return flightLayout
  const track = horizontalTrackRef.value
  const cards = Array.from(track.children)
  const bounds = track.getBoundingClientRect()
  // 旋转只需首两张牌的中心间距；汇合时才测全部牌位和两条跑马灯。
  const w = cards[0].offsetWidth, h = assembling ? cards[0].offsetHeight : 0
  const origins = (assembling ? cards : cards.slice(0, 2)).map(card => bounds.left + card.offsetLeft + w / 2)
  const lines = assembling ? [scrollingTextLeftRef.value, scrollingTextRightRef.value].map(el => {
    const line = el.parentElement
    const center = line.offsetTop + line.offsetHeight / 2
    return { line, center, height: el.offsetHeight }
  }) : null
  flightLayout = {
    vw, vh, track, cards, w, h, lines, origins, position: progress,
    cardStyles: cards.map(() => ({})), trackStyles: {}, sectionStyles: {},
    step: cards.length > 1 ? origins[1] - origins[0] : 0,
    rise: bounds.top + bounds.height / 2 - vh / 2
  }
  return flightLayout
}

// 只记录这段动画独占的样式；换段、缩放或重测文字时随 flightLayout 一起丢弃。
function writeStyle(element, last, name, value) {
  if (last[name] === value) return
  last[name] = value
  element.style.setProperty(name, String(value))
}

// 轨道直接作用于真实卡片。以 08 的最高点为出发点，每转过一个卡位放飞下一张。
function orbitCards(p, section) {
  const { cards, cardStyles, sectionStyles, rise, step, vw, vh } = flightGeometry()
  writeStyle(section, sectionStyles, '--marquee-offset', `${(1 - phase(p, 0.785, 0.985)) * 100}%`)
  const rx = Math.min(vw * 0.29, vh * 0.43)
  const ry = Math.min(vh * 0.245, rx * 0.74)
  const interval = 0.24 / Math.max(1, cards.length - 2)
  const speed = 2 * Math.PI / (cards.length * interval)

  cards.forEach((card, i) => {
    const order = cards.length - 1 - i
    const launch = 0.44 + order * interval
    const flight = Math.max(0, Math.min(1, (p - launch) / 0.15))
    const last = cardStyles[i]
    // 01 单独放大，其余牌在切线飞行结束后完全静止。倒放离开终点时立即恢复计算。
    const settled = i === 0 ? p >= 0.975 : flight === 1
    if (settled && last.settled) return
    last.settled = settled
    const birth = 0.19 + 0.09 * order / cards.length
    const appear = phase(p, birth, birth + 0.115)
    const orbitEnd = i === 0 ? 0.825 : launch
    const angle = -Math.PI / 2 + speed * (Math.min(p, orbitEnd) - launch)
    // 飞出后角度固定，倒放重新进入轨道时再更新。
    if (angle !== last.angle) {
      last.angle = angle
      last.depth = Math.sin(angle)
      last.side = Math.cos(angle)
    }
    const { depth, side } = last
    const radius = appear * (i === 0 ? 1 - phase(p, 0.675, 0.825) : 1)
    const size = (0.26 + 0.06 * depth) * appear * Math.min(1.15, rx / 300)

    // 其余牌从轨道顶点沿切线飞到右侧；01 不出轨，先收至黑洞中心再单独放大。
    const land = i === 0 ? phase(p, 0.835, 0.975) : smoothstep(flight)
    const tangent = i === 0 ? 0 : rx * speed * 0.15 * flight * (1 - flight) ** 2
    const x = rx * radius * side
    const y = ry * radius * depth - 0.1 * x
    const dx = (x - i * step) * (1 - land) + tangent
    const dy = (y - rise) * (1 - land)
    const scale = size + (1 - size) * land
    const roll = (side * 24 + depth * 12 - 48 * (1 - appear)) * (1 - land)
    const yaw = side * 36 * (1 - land)
    card.style.transform = `translate3d(${dx}px, ${dy}px, 0) perspective(1000px) rotate(${roll}deg) rotateY(${yaw}deg) scale(${scale})`
    writeStyle(card, last, 'opacity', phase(appear, 0, 0.35))
    writeStyle(card, last, 'z-index', Math.round(100 + 60 * depth + 150 * land))
    const inFlight = land < 0.68
    if (last.inFlight !== inFlight) {
      card.classList.toggle('in-flight', inFlight)
      last.inFlight = inFlight
    }
    writeStyle(card, last, '--landed', phase(land, 0.76, 1))
  })
}

const mix = (a, b, t) => a + (b - a) * t

// 下行抬到 CONTACT 起笔处，上行落到它上方；两行合拢后绕同一条接缝翻面。
function meltHeadlines(p, layout, box) {
  const [top, bottom] = layout.lines
  const water = meltRef.value
  if (!bottom.height) {
    water.style.opacity = '0'
    return
  }
  const join = phase(p, 0, 0.205)
  const turn = phase(p, 0.205, 0.366)
  const melt = phase(p, 0.253, 0.361)
  const gap = bottom.height * 0.76
  const lowerY = Math.min(bottom.center, box.titleY)
  const seam = lowerY - gap / 2
  if (layout.turn !== turn || layout.join !== join || layout.seam !== seam) {
    for (const row of layout.lines) {
      const upper = row === top
      const y = (lowerY - (upper ? gap : 0) - row.center) * join
      row.line.style.transformOrigin = `50% calc(50% + ${(upper ? 1 : -1) * gap / 2}px)`
      row.line.style.transform = `translateY(${y}px) perspective(850px) rotateX(${turn * 100}deg)`
      row.line.style.opacity = String(1 - melt)
    }
    layout.turn = turn
    layout.join = join
    layout.seam = seam
    // 给上移的标题留出一行文字的空间，四颗水珠从调整后的牌位出发。
    layout.cardLimit = lowerY - gap - bottom.height / 2 - 12
  }
  const gather = phase(p, 0.378, 0.556)
  const flow = phase(p, 0.525, 0.664)
  water.style.opacity = String(melt * (1 - phase(p, 0.61, 0.664)))
  if (!melt || flow === 1) return

  // 水洼的上下轮廓使用不同波形，收束后沿弧线接到 TACT 末字的液面。
  const x = mix(layout.vw / 2, box.titleX, gather)
  const head = mix(seam, box.titleY - 6, phase(p, 0.525, 0.615))
  const tail = mix(seam, box.titleY - 6, phase(p, 0.565, 0.664))
  const y = (head + tail) / 2
  const w = mix(layout.vw * 0.49, 15, gather) * (1 - 0.65 * flow)
  const h = mix(Math.min(24, gap * 0.32), 16, gather) * melt + Math.abs(tail - head) / 2
  const bend = Math.sin(flow * Math.PI) * 18
  const edge = (i, sign) => {
    const t = i / 40 - 1
    const wave = 1 + (1 - gather) * (0.18 * Math.sin(19*t + sign*4 + p*36) + 0.09 * Math.cos(42*t - p*28))
    const dy = Math.sqrt(1 - t*t) * wave * sign
    return `${(x + t*w + bend*(1-dy*dy)).toFixed(1)} ${(y + dy*h).toFixed(1)}`
  }
  let path = 'M', glints = ''
  for (let i = 0; i <= 80; i++) {
    const point = edge(i, -1)
    path += point + ' '
    if (i % 17 < 9 && i > 0) glints += (i === 1 || i % 17 === 0 ? 'M' : 'L') + point
  }
  for (let i = 80; i >= 0; i--) path += edge(i, 1) + ' '
  puddleRef.value.setAttribute('d', path + 'Z')
  glintRef.value.setAttribute('d', glints)
  glintRef.value.setAttribute('transform', `translate(0 ${h * 0.24})`)
}

// 真实卡片的四个内侧节点继续飞行。先移到杯口上方，再错峰落入杯底。
function dropPose(p, box, index, startX, startY) {
  const { cup, diameter } = box
  const size = cup.w * 0.203
  const lane = index - 1.5
  const align = phase(p, 0.355, 0.501)
  const fall = phase(p - index * 0.039, 0.505, 0.684)
  const bounce = Math.sin(Math.PI * phase(p - index * 0.039, 0.684, 0.729))
  const mouth = cup.y - cup.h / 2
  const x = mix(startX, cup.x + lane * cup.w * mix(0.249, 0.215, fall), align)
  const y = mix(startY, mouth - cup.h * 0.36, align) + cup.h * (1.24 * fall - 0.05 * bounce)
  const d = mix(diameter, size, align)
  const stretch = 0.19 * Math.sin(fall * Math.PI) - 0.15 * bounce
  return { x, y, width: d * (1 - stretch), height: d * (1 + stretch) }
}

// 八张项目卡先排成两行，再两两汇成四颗水珠，沿杯口落入杯底。
function assembleCards(p, box, layout) {
  const { midX, diameter, joined } = box
  const { cards, cardStyles, track, trackStyles, w, h, rise, origins } = layout
  const limit = layout.cardLimit
  const pitch = limit ? Math.min(box.pitch, (limit - 96) / 2.1) : box.pitch
  const lift = limit ? Math.max(0, box.midY + pitch * 1.05 - limit) : 0
  const scale = mix(1, pitch * 0.64 / w, phase(p, 0, 0.235))
  const round = phase(p, 0.223, 0.354)
  const sx = mix(scale, diameter / w, round)
  const sy = mix(scale, diameter / h, round)
  const r = mix(18 * scale, diameter / 2, round)
  const borderRadius = `${r / sx}px / ${r / sy}px`
  const outerOpacity = (1 - joined) * (1 - phase(p, 0.29, 0.354))
  writeStyle(track, trackStyles, '--skin', phase(p, 0.015, 0.11))
  writeStyle(track, trackStyles, '--material', phase(p, 0.189, 0.322))

  cards.forEach((card, i) => {
    const vertical = i < 4 ? -1 : 1
    const fan = i % 4 - 1.5
    const delay = (cards.length - 1 - i) * 0.004
    const gather = phase(p, delay, 0.217 + delay)
    const column = mix(fan, Math.sign(fan) * 0.5, round)
    let dx = (midX + pitch * column - origins[i]) * gather
    let dy = (vertical * pitch * 0.6 - rise - lift) * gather
    let scaleX = sx, scaleY = sy
    if (p > 0.354 && Math.abs(fan) < 1) {
      const index = (fan < 0 ? 0 : 2) + (vertical < 0 ? 0 : 1)
      const bead = dropPose(p, box, index, origins[i] + dx, box.midY + rise + dy)
      dx = bead.x - origins[i]
      dy = bead.y - box.midY - rise
      scaleX = bead.width / w
      scaleY = bead.height / h
    }
    const roll = -fan * vertical * 7 * gather * (1 - round)
    const last = cardStyles[i]
    writeStyle(card, last, 'border-radius', borderRadius)
    writeStyle(card, last, 'transform', `translate3d(${dx}px,${dy}px,0) rotate(${roll}deg) scale(${scaleX},${scaleY})`)
    writeStyle(card, last, 'opacity', Math.abs(fan) > 1 ? outerOpacity : 1 - joined)
    writeStyle(card, last, 'z-index', i + 1)
  })
}

function arrive(p, assembly, box) {
  const section = horizontalSectionRef.value
  const waiting = p < 1 || assembly > 0
  if (section.inert !== waiting) {
    section.inert = waiting
    if (waiting) closeMenu()
  }
  if (marquee && marquee.paused() !== waiting) marquee.paused(waiting)
  const flying = p > 0.19 && p < 1
  const joining = !!box
  // 跳转导航可能一帧跨过两个轨道，先清掉上一段写入的卡片样式。
  if ((!flying && section.classList.contains('is-orbiting')) ||
      (!joining && section.classList.contains('is-assembling'))) {
    flightLayout = null
    section.classList.remove('is-orbiting', 'is-assembling')
    section.style.removeProperty('--marquee-offset')
    const track = horizontalTrackRef.value
    for (const prop of ['--skin', '--material']) track.style.removeProperty(prop)
    for (const line of [scrollingTextLeftRef.value, scrollingTextRightRef.value]) {
      line.parentElement.style.transform = ''
      line.parentElement.style.transformOrigin = ''
      line.parentElement.style.opacity = ''
    }
    for (const card of track.children) {
      card.classList.remove('in-flight')
      for (const prop of ['transform', 'opacity', 'z-index', '--landed', 'border-radius']) card.style.removeProperty(prop)
    }
    if (!waiting) followGlass?.(section)
  }
  if (flying) {
    if (progress !== 0) slide(0)
    if (!section.classList.contains('is-orbiting')) section.classList.add('is-orbiting')
    orbitCards(p, section)
  } else if (joining) {
    if (!section.classList.contains('is-assembling')) section.classList.add('is-assembling')
    const layout = flightGeometry(true)
    meltHeadlines(assembly, layout, box)
    assembleCards(assembly, box, layout)
  }
}

defineExpose({ arrive, slide, travel })

function slide(value) {
  const track = horizontalTrackRef.value
  progress = value
  track.style.setProperty('--position', String(progress * (projects.value.length - 1)))
  // 横移不改尺寸或底色，live 已逐帧读取位置。只在两端衔接旋转或汇合时重测整组玻璃。
  if (value === 0 || value === 1) followGlass?.(track)
}

// 以卡片中心间距计算行程，首尾在任意宽度的视口都能精确居中。
let progress = 0
function travel() {
  const track = horizontalTrackRef.value
  if (track.childElementCount < 2) return 0
  return track.lastElementChild.offsetLeft - track.firstElementChild.offsetLeft
}

onMounted(() => {
  window.addEventListener('pointerdown', onDocPointerDown)
  window.addEventListener('keydown', onDocKeydown)

  if (isMobile) return

  // 桌面端非减弱动效下，异步升级 More 面板。
  glassMedia?.addEventListener('change', syncGlass)
  syncGlass()

  // 入场位移交给外框，落位后从暂停时的相位继续循环。
  marquee = gsap.timeline({ repeat: -1, defaults: { ease: 'none', duration: 20 } })
    .to(scrollingTextLeftRef.value, { xPercent: -50 }, 0)
    .fromTo(scrollingTextRightRef.value, { xPercent: -50 }, { xPercent: 0 }, 0)

  // 循环距离是半条完整文本，速度仍按原来每 20 秒移动半屏计算。
  const line = scrollingTextLeftRef.value
  const section = horizontalSectionRef.value
  marqueeObserver = new ResizeObserver(() => {
    flightLayout = null
    const width = line.offsetWidth
    if (width) marquee.timeScale(section.clientWidth / width)
  })
  marqueeObserver.observe(section)
  marqueeObserver.observe(line)
})

onBeforeUnmount(() => {
  disposed = true
  window.removeEventListener('pointerdown', onDocPointerDown)
  window.removeEventListener('keydown', onDocKeydown)
  glassMedia?.removeEventListener('change', syncGlass)
  marqueeObserver?.disconnect()
  marquee?.revert()
  marquee = null
})
</script>

<style scoped>
.projects {
  position: relative;
  overflow: hidden;

  /* 跑马灯纵向尺寸令牌：矮视口档位统一缩放用（默认值 ≈ 单条 122px） */
  --marquee-font-size: 3rem;
  --marquee-pad-y: 2rem;
  --nav-clearance: 96px;
}

/* 连续滚动文字（上下框住卡片行） */
.headline-water { display: none; }
.is-assembling .sticky-wrapper { z-index: 2; }
.is-assembling .headline-water {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.headline-water path { filter: drop-shadow(0 2px 5px #63baff77); }

.scrolling-text-container {
  position: relative;
  width: 100%;
  flex-shrink: 0;
  padding: var(--marquee-pad-y) 0;
  background: transparent;
  overflow: hidden;
}

.marquee-top {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.marquee-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.scrolling-text {
  display: flex;
  width: max-content;
  white-space: nowrap;
  will-change: transform;
}

/* 水平位移只由 GSAP 控制，渐变在文本副本边界同色。 */
.text-repeat {
  display: inline-block;
  font-size: var(--marquee-font-size);
  font-weight: 750;
  color: transparent;
  background: linear-gradient(90deg, #5fb1f2, #93c9f6 22%, #f08cbb 50%, #93c9f6 78%, #5fb1f2) 0 50% / 20% 100% repeat-x;
  background-clip: text;
  -webkit-background-clip: text;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding-right: 2rem;
}

.dark .text-repeat {
  background-image: linear-gradient(90deg, var(--accent-start), var(--accent-mid) 20%,
    var(--accent-pink) 36%, var(--accent-end) 50%, var(--accent-pink) 64%, var(--accent-mid) 80%, var(--accent-start));
}

/* 横向滚动部分 */
.horizontal-scroll-section {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: transparent;
}

/* 纵向三段：上跑马灯 / 卡片行(占余) / 下跑马灯；padding-top 避开悬浮 dock */
.sticky-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-top: var(--nav-clearance);
  overflow: hidden;
}

.horizontal-container {
  position: relative;
  width: 100%;
  flex: 1 1 auto;
  /* 允许在矮视口收缩，避免把下跑马灯挤出 100vh 底缘 */
  min-height: 0;
  display: flex;
  align-items: center;
}

.horizontal-track {
  display: flex;
  width: max-content;
}

/* 外层留给轨道与入杯的几何变换，内层负责阅读时的悬停反馈。 */
.project-card {
  border-radius: 18px;
  width: var(--card-width);
  height: 500px;
  flex-shrink: 0;
  position: relative;
}

@media (min-width: 769px) {
  /* 这些变量只传到实际使用它们的层，避免逐帧重算卡片内所有文字和抽屉内容。
     保留原始值的精度，不支持 @property 的浏览器仍按普通自定义属性继承。 */
  @property --position { syntax: '*'; inherits: false; }
  @property --marquee-offset { syntax: '*'; inherits: false; }
  @property --skin { syntax: '*'; inherits: false; }
  @property --material { syntax: '*'; inherits: false; }
  @property --landed { syntax: '*'; inherits: false; }

  .is-orbiting .sticky-wrapper,
  .is-orbiting .scrolling-text-container {
    --marquee-offset: inherit;
  }

  .is-assembling .project-card,
  .is-assembling .project-card::after,
  .is-assembling .card-content {
    --material: inherit;
  }

  .is-assembling .project-card {
    --skin: inherit;
  }

  .card-content,
  .project-menu,
  .more-panel,
  .card-content :deep(canvas) {
    --skin: inherit;
    --landed: inherit;
  }

  /* 大幅滚动时文档可能先到锚点，未从黑洞出发的卡片不能提前露出。 */
  .horizontal-scroll-section[inert]:not(.is-orbiting):not(.is-assembling) .sticky-wrapper {
    opacity: 0;
  }

  .is-assembling .sticky-wrapper,
  .is-orbiting .sticky-wrapper {
    position: fixed;
    pointer-events: none;
  }

  .is-assembling .scrolling-text-container {
    z-index: 1;
    border-color: transparent;
  }

  /* 抽屉折射只在牌面正放时更新。 */
  .is-assembling .project-card {
    will-change: transform;
  }

  .is-assembling .card-content :deep(canvas) {
    opacity: calc(1 - var(--skin));
  }

  .is-assembling .card-content {
    opacity: calc(1 - var(--material));
  }

  .is-assembling .project-card::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      radial-gradient(ellipse 14% 6% at 29% 20%, rgb(255 255 255 / 88%), transparent),
      radial-gradient(ellipse 46% 32% at 78% 80%, rgba(var(--accent-soft-rgb), .42), transparent),
      radial-gradient(ellipse at 35% 25%, var(--glass-bg) 15%, transparent 68%),
      radial-gradient(closest-side, var(--glass-bg), color-mix(in srgb, var(--liquid-main) 55%, transparent) 86%,
        color-mix(in srgb, var(--liquid-dark) 66%, transparent));
    box-shadow:
      inset 6px 8px 18px rgb(255 255 255 / 66%),
      inset -16px -28px 44px color-mix(in srgb, var(--liquid-dark) 30%, transparent),
      0 38px 74px -30px color-mix(in srgb, var(--liquid-dark) 48%, transparent);
    opacity: var(--material);
  }

  .is-orbiting .marquee-top { transform: translateX(var(--marquee-offset)); }
  .is-orbiting .marquee-bottom { transform: translateX(calc(-1 * var(--marquee-offset))); }

  /* 折射按轴对齐的矩形采样；旋转中的卡片用底色，摆正时恢复实时玻璃。 */
  .is-orbiting .in-flight :deep(canvas) {
    display: none;
  }

  .is-orbiting .project-card :deep(canvas) {
    opacity: var(--landed);
  }

  .is-orbiting .project-card {
    will-change: transform, opacity;
    box-shadow: 0 0 0 3px rgb(133 173 210 / calc(0.8 * (1 - var(--landed))));
  }

  .dark .is-orbiting .project-card {
    box-shadow: 0 0 0 3px rgb(193 225 255 / calc(0.82 * (1 - var(--landed)))),
                0 0 32px rgb(123 196 255 / calc(0.45 * (1 - var(--landed))));
  }

  .horizontal-track {
    --card-width: 400px;
    --gap: 4rem;
    --step: calc(var(--card-width) + var(--gap));
    flex: none;
    gap: var(--gap);
    margin-left: calc(50% - var(--card-width) / 2);
    transform: translate3d(calc(-1 * var(--position, 0) * var(--step)), 0, 0);
    will-change: transform;
  }
}

.card-content {
  --card-paper: #f8faff;
  --card-accent: #355f97;
  --mark-ink: #b34f78;
  --card-line: #29497230;
  --card-pad-x: 2rem;
  --card-pad-b: 1.25rem;
  --translation: #53627a;
  --card-edge: linear-gradient(125deg, #fff, #aecfea 51%, #f3ccdc);
  --card-shade: 0 22px 54px -24px #223f6847, 0 5px 14px -7px #2c476434;
  --more-h: 2.5rem;

  width: 100%;
  height: 100%;
  padding: 1.55rem var(--card-pad-x) var(--card-pad-b);
  border-radius: inherit;
  border: 1px solid transparent;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: visible;
  isolation: isolate;

  /* 不透明纸面和独立的细边，滚动时不需要重新采样背景。 */
  background:
    radial-gradient(ellipse 100% 55% at 0 0, rgba(var(--accent-rgb), .13), transparent 80%) padding-box,
    radial-gradient(ellipse 100% 46% at 100% 100%, var(--corner-tint, #ffdce98c), transparent 80%) padding-box,
    linear-gradient(var(--card-paper), var(--card-paper)) padding-box,
    var(--card-edge) border-box;
  box-shadow: var(--card-shade);
}

.dark .card-content {
  --card-paper: #101a32;
  --corner-tint: #563b692e;
  --translation: #b6c4db;
  --card-accent: #9dcfff;
  --mark-ink: var(--accent-end);
  --card-line: #a7c7ed38;
  --card-edge: linear-gradient(135deg, #93bfe6, #44597a 32%, #324565 68%, #9d82ad);
  --card-shade: 0 24px 54px -22px #010612a6, 0 6px 18px -8px #03071980;
}

.project-card:nth-child(even) .card-content {
  --mark-ink: #305f98;
  --card-accent: #924465;
}
.dark .project-card:nth-child(even) .card-content {
  --mark-ink: var(--accent-mid);
  --card-accent: var(--accent-pink);
}

/* 深色玻璃内的流动星空：星云彩晕缓慢游移，星点分两层闪烁漂移 */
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
    radial-gradient(1.8px 1.8px at 64% 28%, rgba(var(--accent-soft-rgb), 0.8), transparent 65%),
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
    radial-gradient(40% 34% at 20% 26%, rgba(46, 117, 210, 0.4) 0%, rgba(46, 117, 210, 0) 68%),
    radial-gradient(34% 40% at 82% 18%, rgba(56, 189, 248, 0.3) 0%, rgba(56, 189, 248, 0) 70%),
    radial-gradient(46% 38% at 64% 84%, rgba(104, 180, 240, 0.34) 0%, rgba(104, 180, 240, 0) 70%),
    radial-gradient(30% 30% at 8% 86%, rgba(236, 72, 153, 0.22) 0%, rgba(236, 72, 153, 0) 70%);
  animation: glassNebulaFlow 20s ease-in-out infinite alternate;
}

.glass-stars::after {
  background-image:
    radial-gradient(1.8px 1.8px at 33% 24%, rgba(255, 255, 255, 0.95), transparent 60%),
    radial-gradient(1.2px 1.2px at 24% 38%, rgba(191, 219, 254, 0.85), transparent 60%),
    radial-gradient(1.4px 1.4px at 41% 52%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1px 1px at 36% 68%, rgba(255, 230, 175, 0.85), transparent 60%),
    radial-gradient(1.6px 1.6px at 52% 28%, rgba(253, 230, 138, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 58% 44%, rgba(255, 255, 255, 0.8), transparent 60%),
    radial-gradient(1.3px 1.3px at 64% 62%, rgba(165, 243, 252, 0.85), transparent 60%),
    radial-gradient(1px 1px at 49% 78%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.7px 1.7px at 71% 34%, rgba(255, 255, 255, 0.9), transparent 60%),
    radial-gradient(1.2px 1.2px at 76% 54%, rgba(255, 230, 175, 0.8), transparent 60%),
    radial-gradient(1px 1px at 68% 76%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.5px 1.5px at 30% 60%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1px 1px at 44% 36%, rgba(255, 228, 183, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 56% 70%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.4px 1.4px at 22% 50%, rgba(165, 243, 252, 0.7), transparent 60%),
    radial-gradient(1px 1px at 80% 42%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1.3px 1.3px at 62% 30%, rgba(253, 230, 138, 0.7), transparent 60%),
    radial-gradient(1px 1px at 38% 80%, rgba(255, 255, 255, 0.65), transparent 60%),
    radial-gradient(1.2px 1.2px at 72% 68%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.6px 1.6px at 46% 46%, rgba(255, 255, 255, 0.82), transparent 60%),
    radial-gradient(1px 1px at 26% 28%, rgba(255, 230, 175, 0.7), transparent 60%),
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

/* 抽屉展开时的细网格底纹：居中于下方按钮，边缘渐隐（呼应 Liquid Glass 演示） */
.card-content::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s ease;
  background-image:
    linear-gradient(to right, var(--card-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--card-line) 1px, transparent 1px);
  background-size: 26px 26px;
  background-position: center;
  -webkit-mask-image: radial-gradient(ellipse 86% 72% at 50% 78%, #000 0%, rgba(0, 0, 0, 0.6) 46%, transparent 78%);
  mask-image: radial-gradient(ellipse 86% 72% at 50% 78%, #000 0%, rgba(0, 0, 0, 0.6) 46%, transparent 78%);
}

.card-content.is-menu-open::before {
  opacity: 1;
}

.card-top,
.card-head,
.card-points,
.card-foot {
  position: relative;
  z-index: 1;
}

/* 编号、分类和题图共用标题区的左右边线。 */
.card-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 1rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.16em;
  color: var(--translation);
}

.card-index {
  color: var(--card-accent);
  font-size: 1rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.card-total {
  font-variant-numeric: tabular-nums;
  opacity: 0.7;
}

.card-top-line {
  flex: 1 1 auto;
  height: 1px;
  margin: 0 0.35rem;
  background: var(--card-line);
}
.card-top-line::before {
  content: '';
  display: block;
  height: 1px;
  width: 100%;
  background: var(--card-accent);
  transform-origin: left;
  transform: scaleX(.16);
}

.card-kicker {
  font-size: .68rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--card-accent);
}

/* —— 牌面文字：标题 / 定位 / 所解决的痛点 / 核心亮点 —— */
.card-head {
  display: flex;
  flex-direction: column;
  gap: .24rem;
  padding-bottom: .92rem;
  border-bottom: 1px solid var(--card-line);
  margin-bottom: .95rem;
  transition: opacity 0.28s ease, filter 0.28s ease;
}

.card-head .project-mark {
  position: absolute;
  width: 4.25rem;
  height: 4.25rem;
  top: -.15rem;
  right: -.25rem;
}

@media (min-width: 769px) and (hover: hover) and (prefers-reduced-motion: no-preference) {
  .horizontal-scroll-section:not([inert]) .card-content,
  .horizontal-scroll-section:not([inert]) .card-top-line::before {
    transition: transform .32s cubic-bezier(.22, 1, .36, 1);
  }
  .horizontal-scroll-section:not([inert]) .project-card:is(:hover, :focus-within) .card-content {
    transform: translateY(-5px);
  }
  .horizontal-scroll-section:not([inert]) .project-card:is(:hover, :focus-within) .card-top-line::before {
    transform: scaleX(.65);
  }
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.96rem;
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.025em;
  color: var(--text-main);
  text-wrap: balance;
}

@media (min-width: 769px) {
  .card-head > :is(.card-title, .card-summary) { padding-right: 4.25rem; }
}

.card-summary {
  font-size: 0.93rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.05em;
  color: var(--card-accent);
}

.card-points {
  display: flex;
  flex-direction: column;
  transition: opacity 0.28s ease, filter 0.28s ease;
}

.card-point {
  display: flex;
  flex-direction: column;
  gap: .25rem;
}

.card-point + .card-point {
  margin-top: 1.06rem;
}

.point-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.1em;
  color: var(--card-accent);
}

.point-label [lang="en"] {
  font: 600 .67rem/1.2 var(--font-mono);
  letter-spacing: .09em;
  text-transform: uppercase;
  opacity: .88;
}

.summary-en, .point-en {
  font: 400 .84rem/1.38 var(--font-ui);
  color: var(--translation);
  letter-spacing: .005em;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.summary-en { font-size: .82rem; }

.point-label::before {
  content: '01';
  font: 500 .69rem/1 var(--font-mono);
  letter-spacing: .03em;
  border-right: 1px solid var(--card-line);
  padding-right: .48rem;
}
.point-label--highlight::before { content: '02'; }

.point-text {
  font-size: 0.95rem;
  line-height: 1.58;
  color: var(--text-primary);
  text-wrap: pretty;
}

/* 抽屉展开时淡化主文案，让玻璃抽屉成为视觉焦点 */
.card-content.is-menu-open .card-head,
.card-content.is-menu-open .card-points {
  opacity: 0.14;
  filter: blur(2px);
}

.card-foot {
  margin-top: auto;
  padding-top: .65rem;
  min-height: calc(var(--more-h) + .65rem);
  border-top: 1px solid var(--card-line);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: .65rem;
  color: var(--translation);
  font: 500 .69rem/1 var(--font-mono);
  letter-spacing: .09em;
  pointer-events: none;
  transition: opacity .2s ease;
}
.card-content.is-menu-open .card-foot { opacity: 0; }
.tech-marks { display: flex; gap: 3px; }
.tech-marks i {
  width: 2px;
  height: 10px;
  background: var(--card-accent);
  transform: skewX(-18deg);
}

.project-menu {
  --trigger-w: 6.4rem;
  --trigger-h: var(--more-h);
  --trigger-inset: 1rem;
  --panel-radius: 1.5rem;
  position: absolute;
  left: 1rem;
  right: 1rem;
  bottom: var(--card-pad-b);
  z-index: 4;
  pointer-events: none;
  transform: translateY(0);
  transform-origin: bottom left;
  filter: drop-shadow(0 12px 18px rgba(31, 45, 61, 0.22));
  transition: transform 0.58s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.58s ease;
}

.project-menu.is-open {
  transform: translateY(-6px);
  filter: drop-shadow(0 26px 34px rgba(31, 45, 61, 0.36));
}

/* 抽屉与按钮共用同一块玻璃：折叠时用 clip-path 只露出胶囊区域 */
.more-panel {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  border-radius: var(--panel-radius);
  pointer-events: auto;
  clip-path: inset(
    calc(100% - var(--trigger-h)) calc(100% - var(--trigger-inset) - var(--trigger-w)) 0 var(--trigger-inset)
    round 1.25rem
  );
  transition: clip-path 0.56s cubic-bezier(0.22, 0.9, 0.24, 1);
  background:
    radial-gradient(125% 95% at 10% -8%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.2) 38%, rgba(255, 255, 255, 0) 64%),
    radial-gradient(60% 90% at 12% 100%, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      152deg,
      rgba(255, 255, 255, 0.56) 0%,
      rgba(180, 219, 255, 0.32) 32%,
      rgba(242, 128, 176, 0.38) 68%,
      rgba(255, 255, 255, 0.44) 100%
    );
  -webkit-backdrop-filter: blur(24px) saturate(190%);
  backdrop-filter: blur(24px) saturate(190%);
  backdrop-filter: blur(20px) saturate(190%) url(#lg-refract-drawer);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.28),
    inset 0 0 24px rgba(255, 255, 255, 0.1);
  will-change: clip-path;
}

.project-menu.is-open .more-panel {
  clip-path: inset(0 0 0 0 round var(--panel-radius));
}

.more-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  pointer-events: none;
  background:
    radial-gradient(62% 44% at 16% 2%, rgba(255, 255, 255, 0.58), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(255, 255, 255, 0.32) 36%,
      rgba(255, 255, 255, 0.04) 46%,
      rgba(255, 255, 255, 0.16) 58%,
      rgba(255, 255, 255, 0) 72%
    );
  opacity: 0.85;
  transition: opacity 0.3s ease;
}

.project-menu:not(.is-open):hover .more-panel::before {
  opacity: 1;
}

.more-panel::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.96) 0%,
    rgba(255, 255, 255, 0.32) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(255, 255, 255, 0.18) 68%,
    rgba(255, 255, 255, 0.64) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-menu.is-open .more-panel::after {
  opacity: 0.9;
}

/* 抽屉内容：始终位于同一块玻璃内部，展开时从裁切区上方浮现 */
.drawer-clip {
  position: relative;
  z-index: 1;
}

.drawer-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.05rem 1.15rem 0.4rem;
  opacity: 0;
  transform: translateY(12px);
  pointer-events: none;
  transition: opacity 0.28s ease, transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.project-menu.is-open .drawer-body {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
  transition-delay: 0.1s;
}

/* 触发区：折叠态是胶囊按钮本体，展开态化为抽屉左下角的 More + 箭头 */
.more-trigger {
  position: relative;
  z-index: 2;
  align-self: flex-start;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: var(--trigger-w);
  height: var(--trigger-h);
  margin-left: var(--trigger-inset);
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  cursor: pointer;
}

.more-trigger::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.85),
    inset 0 0 14px rgba(255, 255, 255, 0.25);
  opacity: 1;
  transition: opacity 0.26s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.project-menu:not(.is-open):hover .more-trigger::before {
  border-color: rgba(255, 255, 255, 0.85);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 18px rgba(255, 255, 255, 0.35);
}

.project-menu.is-open .more-trigger::before {
  opacity: 0;
}

.more-trigger:focus-visible,
.drawer-github:focus-visible {
  outline: 2px solid var(--card-accent);
  outline-offset: -2px;
}

.drawer-github:focus-visible {
  outline-offset: 2px;
}

.more-chevron {
  width: 0.95rem;
  height: 0.95rem;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.project-menu.is-open .more-chevron {
  transform: rotate(180deg);
}

.dark .project-menu {
  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.42));
}

.dark .project-menu.is-open {
  filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.62));
}

.dark .more-panel {
  background:
    radial-gradient(125% 95% at 10% -8%, rgba(var(--accent-soft-rgb), 0.24) 0%, rgba(var(--accent-soft-rgb), 0.06) 38%, rgba(var(--accent-soft-rgb), 0) 64%),
    radial-gradient(60% 90% at 12% 100%, rgba(125, 211, 252, 0.2), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      152deg,
      rgba(17, 40, 72, 0.72) 0%,
      rgba(17, 14, 48, 0.78) 48%,
      rgba(19, 49, 90, 0.72) 100%
    );
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08),
    inset 0 0 28px rgba(125, 211, 252, 0.14);
}

.dark .more-panel::before {
  background:
    radial-gradient(62% 44% at 16% 2%, rgba(var(--accent-soft-rgb), 0.3), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(255, 255, 255, 0.14) 36%,
      rgba(255, 255, 255, 0.02) 46%,
      rgba(var(--accent-soft-rgb), 0.1) 58%,
      rgba(255, 255, 255, 0) 72%
    );
}

.dark .more-panel::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(var(--accent-soft-rgb), 0.16) 68%,
    rgba(var(--accent-soft-rgb), 0.46) 100%
  );
}

.dark .more-trigger {
  color: #f4f5fc;
}

.dark .more-trigger::before {
  border-color: rgba(255, 255, 255, 0.24);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.32),
    inset 0 0 14px rgba(var(--accent-soft-rgb), 0.18);
}

.dark .project-menu:not(.is-open):hover .more-trigger::before {
  border-color: rgba(255, 255, 255, 0.42);
}

/* 实时玻璃抽屉：面板本身就是按钮——折叠时是胶囊尺寸，点击后整体放大成抽屉面板，
   同一块玻璃随宿主尺寸变化由引擎重算边缘折射，不再是按钮与面板各画各的 */
.more-panel.is-live-glass {
  width: var(--trigger-w);
  margin-left: var(--trigger-inset);
  padding: 0 0 var(--trigger-h);
  border: 0;
  border-radius: 1.25rem;
  overflow: hidden;
  clip-path: none;
  background: rgba(255, 255, 255, 0.08);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
  will-change: auto;
  transition:
    width 0.56s cubic-bezier(0.22, 0.9, 0.24, 1),
    margin-left 0.56s cubic-bezier(0.22, 0.9, 0.24, 1),
    border-radius 0.56s cubic-bezier(0.22, 0.9, 0.24, 1);
}

.dark .more-panel.is-live-glass {
  --glass-tint: #112848;
  background: rgba(17, 40, 72, 0.22);
}

.project-menu.is-open .more-panel.is-live-glass {
  width: 100%;
  margin-left: 0;
  border-radius: var(--panel-radius);
  clip-path: none;
}

.more-panel.is-live-glass::before,
.more-panel.is-live-glass::after {
  display: none;
}

.more-panel.is-live-glass .drawer-clip {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: minmax(0, 100%);
  min-width: 0;
  transition: grid-template-rows 0.56s cubic-bezier(0.22, 0.9, 0.24, 1);
}

.project-menu.is-open .more-panel.is-live-glass .drawer-clip {
  grid-template-rows: 1fr;
}

.more-panel.is-live-glass .drawer-body {
  width: calc(400px - 2rem);
  min-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  overflow: hidden;
  transition:
    opacity 0.28s ease,
    transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    padding 0.56s cubic-bezier(0.22, 0.9, 0.24, 1);
}

.project-menu.is-open .more-panel.is-live-glass .drawer-body {
  padding-top: 1.05rem;
  padding-bottom: 0.4rem;
}

.more-panel.is-live-glass .more-trigger {
  position: absolute;
  left: 0;
  bottom: 0;
  margin-left: 0;
  transition: left 0.56s cubic-bezier(0.22, 0.9, 0.24, 1);
}

.project-menu.is-open .more-panel.is-live-glass .more-trigger {
  left: var(--trigger-inset);
}

.more-panel.is-live-glass .more-trigger::before {
  display: none;
}


/* 实时玻璃抽屉的文字颜色独立于外卡。 */
.dark .card-content .tech-name,
.dark .card-content .github-repo,
.dark .card-content .github-mark {
  color: #f4f5fc;
}

.dark .card-content .drawer-count,
.dark .card-content .github-caption {
  color: #aab2d4;
}

.dark .card-content .drawer-label {
  color: #c3cae6;
}

.dark .card-content .drawer-arrow {
  color: #d2d7ef;
}

.dark .card-content .tech-index {
  color: #deefff;
}

.dark .card-content .tech-index {
  opacity: 1;
}

/* 抽屉头：技术栈 + 数量 */
.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-label {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.2em;
  color: var(--text-secondary);
}

.drawer-count {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* 技术栈：双列规格表排版（序号 + 名称），细线分隔 */
.tech-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 0;
  row-gap: 0;
}

.tech-item {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  min-width: 0;
  padding: 0.42rem 0;
}

.tech-item:nth-child(odd) {
  padding-right: 0.95rem;
}

.tech-item:nth-child(even) {
  padding-left: 0.95rem;
}

.tech-item:nth-child(n + 3) {
  border-top: 1px solid var(--card-line);
}

.tech-index {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.06em;
  color: var(--card-accent);
  opacity: 0.72;
  font-variant-numeric: tabular-nums;
}

.tech-name {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.005em;
  color: var(--text-primary);
  overflow-wrap: anywhere;
}

.drawer-divider {
  height: 1px;
  background: var(--card-line);
}

/* GitHub 入口：图标 + 仓库路径 + 箭头 */
.drawer-github {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.5rem 0.55rem;
  margin: -0.15rem -0.15rem -0.1rem;
  border-radius: 1rem;
  color: var(--text-primary);
  text-decoration: none;
  background: rgba(255, 255, 255, 0.32);
  transition: background 0.25s ease, color 0.25s ease;
}

.drawer-github:hover {
  background: rgba(255, 255, 255, 0.58);
}

.github-mark {
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.55);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
  transition: color 0.25s ease, background 0.25s ease;
}

.github-meta {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
}

.github-caption {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.18em;
  color: var(--text-muted);
}

.github-repo {
  font-size: 0.79rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.25s ease;
}

.drawer-arrow {
  flex-shrink: 0;
  color: var(--text-secondary);
  transition: transform 0.25s ease, color 0.25s ease;
}

.drawer-github:hover .github-mark {
  color: #fff;
  background: var(--card-accent);
}

.drawer-github:hover .github-repo,
.drawer-github:hover .drawer-arrow {
  color: var(--card-accent);
}

.drawer-github:hover .drawer-arrow {
  transform: translate(2px, -2px);
}

.dark .drawer-github {
  background: rgba(255, 255, 255, 0.06);
}

.dark .drawer-github:hover {
  background: rgba(255, 255, 255, 0.12);
}

.dark .github-mark {
  background: rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.dark .drawer-github:hover .github-mark {
  color: #171b38;
}

@media (min-width: 769px) and (prefers-reduced-motion: no-preference) {
  .horizontal-scroll-section:not([inert]) .sticky-wrapper {
    position: fixed;
    touch-action: pan-y pinch-zoom;
  }
}

/* 减弱动效时所有项目随页面正常排版，不需要截获滚轮才能看到后续项目。 */
@media (min-width: 769px) and (prefers-reduced-motion: reduce) {
  .horizontal-scroll-section { height: auto; }
  .sticky-wrapper { position: relative; }
  .horizontal-track {
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
    margin: 0;
    gap: 1.5rem;
    padding: 1.5rem;
    transform: none;
    will-change: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glass-stars,
  .glass-stars::before,
  .glass-stars::after {
    animation: none;
  }

  .project-menu,
  .more-panel,
  .drawer-body,
  .more-chevron,
  .card-content::before,
  .card-head,
  .card-points,
  .card-foot,
  .more-trigger::before,
  .more-panel::before,
  .more-panel::after,
  .drawer-github,
  .github-mark,
  .drawer-arrow,
  .github-repo {
    transition: none;
  }
}

/* 矮视口降级：只压跑马灯、不动卡片尺寸，保证横向滚动观感不变。
   纵向预算 = 避让 96 + 跑马灯×2 + 卡片 500 + 呼吸量 */
@media (min-width: 769px) and (max-height: 860px) {
  .projects {
    --marquee-font-size: 2.25rem;
    --marquee-pad-y: 1.25rem;
  }
}

@media (min-width: 769px) and (max-height: 780px) {
  .projects {
    --marquee-font-size: 1.5rem;
    --marquee-pad-y: 0.75rem;
  }

  .text-repeat {
    letter-spacing: 0.3rem;
  }
}

@media (min-width: 769px) and (max-height: 720px) {
  .projects {
    --marquee-font-size: 1.1rem;
    --marquee-pad-y: 0.35rem;
    --nav-clearance: 80px;
  }
}

@media (min-width: 769px) and (max-height: 655px) {
  .projects {
    --marquee-font-size: 0.9rem;
    --marquee-pad-y: 0px;
    --nav-clearance: 60px;
  }
}

@media (min-width: 769px) and (max-height: 605px) {
  .scrolling-text-container {
    display: none;
  }
}

/* 移动端折叠卡片的展开容器；桌面端用 display: contents 保持原有排版 */
.card-detail,
.card-detail-inner {
  display: contents;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .project-heading {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin: 1.25rem var(--mobile-gutter) 1.5rem;
    font-size: 2rem;
    letter-spacing: .08em;
  }
  .project-heading span { font: 500 .85rem var(--font-body); color: var(--text-secondary); }

  .horizontal-scroll-section {
    height: auto;
    overflow: visible;
  }

  .sticky-wrapper {
    position: relative;
    height: auto;
    padding-top: 0;
    overflow: visible;
  }

  .horizontal-container {
    flex: none;
    height: auto;
  }

  .horizontal-track {
    flex-direction: column;
    gap: 1.25rem;
    padding: 0 var(--mobile-gutter);
    width: 100%;
  }

  .project-card {
    border-radius: 18px;
    width: 100%;
    height: auto;
  }

  .card-content, .dark .card-content {
    height: auto;
    min-height: 0;
    padding: 1.15rem var(--card-pad-x);
    transition: padding 0.42s cubic-bezier(0.4, 0, 0.2, 1);
    --card-pad-x: clamp(1rem, 5vw, 1.5rem);
    --card-pad-b: 1.4rem;
    --more-h: 44px;
  }

  /* 展开后恢复原卡片的内边距 */
  .card-content.is-open {
    padding-top: 1.4rem;
    padding-bottom: var(--card-pad-b);
  }

  /* —— 折叠横向长条：序号 + 标题 + 三角标 —— */
  .card-bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    width: 100%;
    min-height: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .card-bar .project-mark {
    flex: none;
    width: 2.5rem;
    height: 2.5rem;
  }

  .card-bar-title {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: 0.005em;
    color: var(--text-primary);
    transition: font-size 0.34s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .card-content.is-open .card-bar-title {
    font-size: 1.38rem;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .card-bar-tri {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.4rem;
    height: 1.4rem;
    color: var(--mobile-accent);
    transition: transform 0.34s cubic-bezier(0.22, 1.4, 0.36, 1);
  }

  .card-bar-tri svg {
    width: 0.9rem;
    height: 0.9rem;
  }

  .card-content.is-open .card-bar-tri {
    transform: rotate(180deg);
  }

  /* 展开区从 0fr 过渡到 1fr，实现“下拉展开” */
  .card-detail {
    display: grid;
    grid-template-rows: 0fr;
    margin-top: 0;
    opacity: 0;
    transition: grid-template-rows 0.42s cubic-bezier(0.4, 0, 0.2, 1), margin-top 0.42s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
  }

  .card-content.is-open .card-detail {
    grid-template-rows: 1fr;
    margin-top: 1.05rem;
    opacity: 1;
  }

  .card-detail-inner {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }

  /* 标题已由折叠条承载，展开后再显示编号与分类。 */
  .card-detail .card-title {
    display: none;
  }

  .card-foot { margin-top: 1rem; }

  /* More 抽屉定位在 .card-content 上，折叠时单独隐藏 */
  .card-content:not(.is-open) .project-menu {
    display: none;
  }

  .card-title {
    font-size: 1.6rem;
  }

  .card-summary {
    font-size: 0.93rem;
  }

  .point-text {
    font-size: 0.95rem;
  }

  .project-menu {
    --trigger-inset: 0.8rem;
    left: 0.8rem;
    right: 0.8rem;
  }

  .drawer-body {
    padding: 0.95rem 1rem 0.35rem;
  }

  .tech-item:nth-child(odd) {
    padding-right: 0.65rem;
  }

  .tech-item:nth-child(even) {
    padding-left: 0.65rem;
  }

  .tech-name {
    font-size: 0.72rem;
  }

  .github-repo {
    font-size: 0.75rem;
  }
}
</style>
