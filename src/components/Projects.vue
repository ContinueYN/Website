<template>
  <section id="projects" class="projects">
    <!-- 横向滚动容器（pin 视口）：两条跑马灯迁入内部，上下框住卡片行，
         整段横向滚动旅程中随 pin 一同钉在视口内 -->
    <div class="horizontal-scroll-section" ref="horizontalSectionRef">
      <div class="sticky-wrapper">
        <!-- 连续滚动文字 - 上：卡片行上方，向左 -->
        <div class="scrolling-text-container marquee-top" aria-hidden="true">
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
              <component
                :is="cardComponent"
                class="card-content"
                :class="{ 'is-menu-open': openMenuId === project.id, 'is-live-glass': isLiveGlass }"
                v-bind="cardProps"
              >
                <span class="glass-stars" aria-hidden="true"></span>
                <div class="card-top">
                  <span class="card-index">{{ String(index + 1).padStart(2, '0') }}</span>
                  <span class="card-total">/ {{ String(projects.length).padStart(2, '0') }}</span>
                  <span class="card-top-line" aria-hidden="true"></span>
                  <span class="card-kicker">PROJECT</span>
                </div>
                <header class="card-head">
                  <h3 class="card-title">{{ project.title }}</h3>
                  <p class="card-summary">{{ project.summary }}</p>
                </header>
                <div class="card-points">
                  <div class="card-point">
                    <span class="point-label">所解决的痛点</span>
                    <p class="point-text">{{ project.problem }}</p>
                  </div>
                  <div class="card-point card-point--highlight">
                    <span class="point-label point-label--highlight">核心亮点</span>
                    <p class="point-text">{{ project.highlight }}</p>
                  </div>
                </div>
                <div class="card-foot" aria-hidden="true"></div>
                <div class="project-menu" :class="{ 'is-open': openMenuId === project.id }">
                  <component
                    :is="cardComponent"
                    class="more-panel"
                    :class="{ 'is-live-glass': isLiveGlass }"
                    :id="`project-more-${project.id}`"
                    v-bind="panelProps"
                  >
                    <span class="glass-stars" aria-hidden="true"></span>
                    <div class="drawer-clip">
                      <div class="drawer-body" :aria-hidden="openMenuId !== project.id">
                        <div class="drawer-head">
                          <span class="drawer-label">技术栈</span>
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

              </component>
            </div>
          </div>
        </div>

        <!-- 连续滚动文字 - 下：卡片行下方，向右 -->
        <div class="scrolling-text-container marquee-bottom" aria-hidden="true">
          <div class="scrolling-text scrolling-right" ref="scrollingTextRightRef">
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
            <span class="text-repeat">PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ PROJECT //\\ </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, shallowRef, computed, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const horizontalSectionRef = ref(null)
const horizontalTrackRef = ref(null)
const scrollingTextLeftRef = ref(null)
const scrollingTextRightRef = ref(null)

// —— 实时液体玻璃卡片 ——
// 卡片默认走样式表里的 SVG 折射；桌面端挂载后再异步拉取组件库的 GlassCard，
// 用它的 WebGL 实时重绘替代贴膜式模糊，避免组件库进入首屏关键路径；
// 移动端与减少动效保持原有轻量玻璃。
const cardComponent = shallowRef('div')
const isLiveGlass = computed(() => cardComponent.value !== 'div')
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
const cardProps = computed(() =>
  cardComponent.value === 'div' ? {} : { live: true, tint: 0.26, blur: 5, optics: liveGlassOptics }
)
// 抽屉沿用 GlassButton 的清透质感：低染色、薄磨砂，整块面板从胶囊放大时折射同步重算
const panelGlassOptics = {
  bendDepth: 1,
  bendCurve: 8,
  dark: {
    tint: 0.22,
    tintColor: '#1b1648',
    borderColor: '#c4b5fd',
    borderAlpha: 0.34,
    outlineColor: '#7dd3fc',
    outlineAlpha: 0.12,
  },
}
const panelProps = computed(() =>
  cardComponent.value === 'div' ? {} : { live: true, tint: 0.08, blur: 3, optics: panelGlassOptics }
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
    cardComponent.value = 'div'
    return
  }
  const GlassCard = await loadGlassCard()
  if (!disposed && glassMedia.matches) cardComponent.value = GlassCard
}

const glassMedia =
  typeof window !== 'undefined'
    ? window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)')
    : null

function onGlassMediaChange() {
  syncGlass()
}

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

function onDocPointerDown(e) {
  if (openMenuId.value === null) return
  if (e.target instanceof Element && e.target.closest('.project-menu')) return
  closeMenu()
}

function onDocKeydown(e) {
  if (e.key === 'Escape') closeMenu()
}

const repoPath = (url) => url.replace(/^https?:\/\/github\.com\//, '')

// gsap.matchMedia 上下文：横向滚动仅桌面创建，断点切换时自动建/撤
let mm = null

const projects = ref([
  {
    id: 1,
    title: 'GomokuMind',
    summary: '五子棋策略评估与辅助系统',
    problem: '五种博弈算法各有优劣，缺少统一的对照视角，难以看清各自强弱边界。',
    highlight: '同题竞技、人机对弈与胜率可视化，棋力差异一目了然。',
    githubUrl: 'https://github.com/ContinueYN/GomokuMind',
    technologies: ['Go', 'Python', 'React', 'TypeScript', 'MCTS', 'AlphaZero']
  },
  {
    id: 2,
    title: 'SynapseMind',
    summary: 'AI 学习诊断系统',
    problem: '大模型能答疑，却难以定位学习者真正卡住的最早一环。',
    highlight: '用显式状态机在 2–6 轮单问对话中锁定失效的认知动作，输出带证据与置信度的诊断卡。',
    githubUrl: 'https://github.com/ContinueYN/SynapseMind',
    technologies: ['Next.js', 'FastAPI', 'Python', 'LLM', 'RAG', 'SSE']
  },
  {
    id: 3,
    title: 'ChatRegistry AI',
    summary: '全栈 AI 聊天与用户管理',
    problem: '多模型接入与会话管理繁琐，流式体验和推理过程难以兼顾。',
    highlight: '流式对话、多轮会话、思维链与 Markdown 渲染一体化，接入即用。',
    githubUrl: 'https://github.com/ContinueYN/ChatRegistry-AI',
    technologies: ['Vue3', 'TypeScript', 'FastAPI', 'Express', 'GLM-4', 'SSE']
  },
  {
    id: 4,
    title: 'Portfolio 3.0',
    summary: '个人作品集与博客',
    problem: '千篇一律的模板难以呈现个人气质与作品细节。',
    highlight: '滚动叙事、粒子星空与可交互 3D 角色共筑沉浸式浏览体验。',
    githubUrl: 'https://github.com/ContinueYN/Website',
    technologies: ['Vue3', 'TypeScript', 'GSAP', 'Three.js', 'VRM', 'CI/CD']
  },
  {
    id: 5,
    title: '诗之古河',
    summary: '古诗书法立体展示',
    problem: '古诗与书法停留在平面，装帧之美难以被感知。',
    highlight: '唐风卷轴、绢本册页与竹简自由切换，让诗句在立体空间里流动。',
    githubUrl: 'https://github.com/ContinueYN/Poem',
    technologies: ['Three.js', 'Tween.js', 'Canvas', 'CSS3', 'WebGL']
  },
  {
    id: 6,
    title: 'MyWebsite',
    summary: '个人作品集与博客全栈应用',
    problem: '作品展示与内容管理割裂，维护需要来回切换工具。',
    highlight: '博客内容管理与作品展示首尾闭环，一站式完成发布与呈现。',
    githubUrl: 'https://github.com/ContinueYN/MyWebsite',
    technologies: ['Vue3', 'Go', 'PostgreSQL', 'Full-Stack']
  },
  {
    id: 7,
    title: 'PetBattleGame',
    summary: '回合制精灵对战桌面游戏',
    problem: '数值与技能体系庞杂，硬编码让扩展和平衡举步维艰。',
    highlight: '19 只精灵、18 种属性与 73 个技能全部数据驱动，闯关与本地对战皆可玩。',
    githubUrl: 'https://github.com/ContinueYN/PetBattleGame',
    technologies: ['Java', 'Swing', 'Gson', 'JSON', 'OOP']
  },
  {
    id: 8,
    title: 'DSH for VS Code',
    summary: 'DeepSeek Harness 的 VS Code 插件',
    problem: '模型只能聊天，无法直接读懂并操作本地工程。',
    highlight: '内嵌面板与本地桥接，让模型可读写文件、全库搜索、执行命令并预览 diff。',
    githubUrl: 'https://github.com/ContinueYN/dsh-vscode',
    technologies: ['JavaScript', 'Node.js', 'VS Code Extension', 'MCP', 'DeepSeek']
  }
])

onMounted(() => {
  window.addEventListener('pointerdown', onDocPointerDown)
  window.addEventListener('keydown', onDocKeydown)

  // 桌面端非减弱动效下，异步升级为实时液体玻璃卡片
  glassMedia?.addEventListener('change', onGlassMediaChange)
  syncGlass()

  // 连续滚动文字动画 - 向左
  if (scrollingTextLeftRef.value) {
    gsap.to(scrollingTextLeftRef.value, {
      xPercent: -50,
      ease: 'none',
      duration: 20,
      repeat: -1
    })
  }

  // 连续滚动文字动画 - 向右
  if (scrollingTextRightRef.value) {
    gsap.fromTo(scrollingTextRightRef.value,
      { xPercent: -50 },
      {
        xPercent: 0,
        ease: 'none',
        duration: 20,
        repeat: -1
      }
    )
  }

  // 横向滚动：仅 ≥769px 创建（与 CSS 移动端 max-width:768px 互补）。
  // 移动端不建触发器，避免无意义的 pin 包裹与假滚动；
  // 距离必须在函数内实时测量：invalidateOnRefresh 重执行的正是这些函数，
  // 若捕获挂载时的常量，跨断点 resize 后 pin 距离会停留在旧值
  // （桌面→移动残留千余像素固定区，移动→桌面则横向滚动失灵）。
  mm = gsap.matchMedia()

  mm.add('(min-width: 769px)', () => {
    const track = horizontalTrackRef.value
    const section = horizontalSectionRef.value
    if (!track || !section) return

    // clientWidth 相对视口不含滚动条，保证末张卡片能滚到右缘贴齐；
    // 超宽屏下 track 可能整个放得下，钳为 0 避免负的 pin 距离
    const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)

    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    })
  })
})

onBeforeUnmount(() => {
  disposed = true
  window.removeEventListener('pointerdown', onDocPointerDown)
  window.removeEventListener('keydown', onDocKeydown)
  glassMedia?.removeEventListener('change', onGlassMediaChange)
  // 离开首页后停止无限滚动动画并解除 pin，否则 tween 会在后台持续运行。
  // 只回收本组件的上下文；mm.revert 同时撤销 pin、触发器与行内样式
  // （此前 ScrollTrigger.getAll().forEach(kill) 会误杀其他组件的触发器）
  mm?.revert()
  mm = null
  gsap.killTweensOf([scrollingTextLeftRef.value, scrollingTextRightRef.value])
})
</script>

<style scoped>
.projects {
  position: relative;
  overflow: hidden;

  /* 跑马灯纵向尺寸令牌：矮视口档位统一缩放用（默认值 ≈ 单条 122px） */
  --marquee-font-size: 3rem;
  --marquee-pad-y: 2rem;
  /* 桌面悬浮导航 dock 的避让高度，仅 ≥769px 定义（见下方媒体查询） */
  --nav-clearance: 0px;
}

/* 连续滚动文字（位于 pin 视口内，上下框住卡片行） */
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
  white-space: nowrap;
  will-change: transform;
}

.scrolling-left {
  transform: translateX(0);
}

.scrolling-right {
  transform: translateX(-50%);
}

.text-repeat {
  display: inline-block;
  font-size: var(--marquee-font-size);
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1px var(--primary-color);
  text-transform: uppercase;
  letter-spacing: 0.5rem;
  padding-right: 2rem;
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
  gap: 4rem;
  padding: 0 10vw;
  width: max-content;
}

/* 项目卡片：静态玻璃面板，卡片本身不承载点击、悬停或倾斜交互 */
.project-card {
  width: 400px;
  height: 500px;
  flex-shrink: 0;
  position: relative;
}

.card-content {
  --card-accent: #0b8f80;
  --card-accent-soft: rgba(15, 159, 142, 0.12);
  --card-accent-border: rgba(15, 159, 142, 0.28);
  --card-line: rgba(23, 34, 44, 0.09);
  --card-pad-x: 2rem;
  --card-pad-b: 1.6rem;
  --more-h: 2.5rem;

  width: 100%;
  height: 100%;
  padding: 1.85rem var(--card-pad-x) var(--card-pad-b);
  border-radius: 28px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: visible;
  isolation: isolate;

  /* Liquid Glass：透光冷白渐变 + 斜向镜面光带 + 真实边缘折射 + 多层内阴影 */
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
    linear-gradient(
      140deg,
      rgba(255, 255, 255, 0.32) 0%,
      rgba(255, 255, 255, 0.09) 48%,
      rgba(255, 255, 255, 0.2) 100%
    );
  /* 先写纯模糊的降级声明，再叠加 SVG 位移折射 */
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

.dark .card-content {
  --card-accent: #b6a2ff;
  --card-accent-soft: rgba(167, 139, 250, 0.16);
  --card-accent-border: rgba(196, 181, 253, 0.34);
  --card-line: rgba(255, 255, 255, 0.11);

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
    linear-gradient(
      140deg,
      rgba(27, 23, 72, 0.72) 0%,
      rgba(17, 14, 48, 0.78) 48%,
      rgba(42, 27, 90, 0.72) 100%
    );
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08),
    inset 0 0 34px rgba(125, 211, 252, 0.12),
    0 32px 72px -22px rgba(0, 0, 0, 0.72),
    0 10px 24px -12px rgba(0, 0, 0, 0.36);
}

/* 实时玻璃宿主必须是纯色底：引擎要读取宿主的背景色作为取样，
   渐变背景会被判定为不可绘制而退回静态外观；就绪后由组件库接管透明底并绘制玻璃 */
.card-content.is-live-glass {
  background: rgba(255, 255, 255, 0.26);
}

.dark .card-content.is-live-glass {
  --glass-tint: #191545;
  background: rgba(25, 21, 69, 0.42);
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

/* 玻璃切边高光：1px 渐变亮环（遮罩挖空中间，只留边缘） */
.card-content::after {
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

.dark .card-content::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(196, 181, 253, 0.16) 68%,
    rgba(196, 181, 253, 0.46) 100%
  );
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

/* —— 顶部题注：序号 / 分隔线 / PROJECT —— */
.card-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.16em;
  color: var(--text-muted);
}

.card-index {
  color: var(--card-accent);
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
  background: currentColor;
  opacity: 0.22;
}

.card-kicker {
  opacity: 0.8;
}

/* —— 牌面文字：标题 / 定位 / 所解决的痛点 / 核心亮点 —— */
.card-head {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  transition: opacity 0.28s ease, filter 0.28s ease;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.85rem;
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: 0.005em;
  color: var(--text-primary);
  text-wrap: balance;
}

.card-summary {
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.09em;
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
  gap: 0.4rem;
}

.card-point + .card-point {
  margin-top: 1.05rem;
  padding-top: 1.05rem;
  border-top: 1px solid var(--card-line);
}

.point-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.2em;
  color: var(--text-muted);
}

.point-label::before {
  content: '';
  width: 0.75rem;
  height: 1px;
  background: currentColor;
  opacity: 0.55;
}

.point-label--highlight {
  color: var(--card-accent);
}

.point-text {
  font-size: 0.9rem;
  line-height: 1.72;
  color: var(--text-secondary);
  text-wrap: pretty;
}

.card-point--highlight .point-text {
  color: var(--text-primary);
}

/* 抽屉展开时淡化主文案，让玻璃抽屉成为视觉焦点 */
.card-content.is-menu-open .card-head,
.card-content.is-menu-open .card-points {
  opacity: 0.14;
  filter: blur(2px);
}

.card-foot {
  margin-top: auto;
  padding-top: 1rem;
  min-height: calc(var(--more-h) + 1rem);
  display: flex;
  justify-content: flex-start;
  pointer-events: none;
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
      rgba(170, 246, 234, 0.32) 32%,
      rgba(28, 176, 158, 0.38) 68%,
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
    radial-gradient(125% 95% at 10% -8%, rgba(196, 181, 253, 0.24) 0%, rgba(196, 181, 253, 0.06) 38%, rgba(196, 181, 253, 0) 64%),
    radial-gradient(60% 90% at 12% 100%, rgba(125, 211, 252, 0.2), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      152deg,
      rgba(27, 23, 72, 0.72) 0%,
      rgba(17, 14, 48, 0.78) 48%,
      rgba(42, 27, 90, 0.72) 100%
    );
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08),
    inset 0 0 28px rgba(125, 211, 252, 0.14);
}

.dark .more-panel::before {
  background:
    radial-gradient(62% 44% at 16% 2%, rgba(196, 181, 253, 0.3), rgba(255, 255, 255, 0) 70%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(255, 255, 255, 0.14) 36%,
      rgba(255, 255, 255, 0.02) 46%,
      rgba(196, 181, 253, 0.1) 58%,
      rgba(255, 255, 255, 0) 72%
    );
}

.dark .more-panel::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(196, 181, 253, 0.16) 68%,
    rgba(196, 181, 253, 0.46) 100%
  );
}

.dark .more-trigger {
  color: #f4f5fc;
}

.dark .more-trigger::before {
  border-color: rgba(255, 255, 255, 0.24);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.32),
    inset 0 0 14px rgba(196, 181, 253, 0.18);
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
  --glass-tint: #1b1648;
  background: rgba(27, 22, 72, 0.22);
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


/* 深色模式玻璃透光偏暗：提亮卡片与抽屉内的文字层级，避免和背景糊在一起 */
.dark .card-content .card-title,
.dark .card-content .card-point--highlight .point-text,
.dark .card-content .tech-name,
.dark .card-content .github-repo,
.dark .card-content .github-mark {
  color: #f4f5fc;
}

.dark .card-content .card-top,
.dark .card-content .drawer-count,
.dark .card-content .github-caption {
  color: #aab2d4;
}

.dark .card-content .point-label,
.dark .card-content .drawer-label {
  color: #c3cae6;
}

.dark .card-content .point-text,
.dark .card-content .drawer-arrow {
  color: #d2d7ef;
}

.dark .card-content .card-index,
.dark .card-content .card-summary,
.dark .card-content .point-label--highlight,
.dark .card-content .tech-index {
  color: #e4dcff;
}

.dark .card-content .tech-index {
  opacity: 1;
}

.dark .card-content .card-total {
  opacity: 0.85;
}

.dark .card-content .card-kicker {
  opacity: 0.95;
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

/* 桌面：dock 视觉底缘 ≈61px（0.9rem margin + ~46px bar），展开态 ~71px，取 96px 留余量 */
@media (min-width: 769px) {
  .projects {
    --nav-clearance: 96px;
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
  .scrolling-text-container {
    display: none;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .projects {
    --marquee-font-size: 1.5rem;
    --marquee-pad-y: 1rem;
  }

  .text-repeat {
    letter-spacing: 0.2rem;
  }

  .horizontal-scroll-section {
    height: auto;
    padding: 3rem 0;
    background:transparent;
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
    gap: 2rem;
    padding: 0 1.5rem;
    width: 100%;
    transform: none !important;
  }

  .project-card {
    width: 100%;
    height: auto;
    min-height: 400px;
  }

  .card-content {
    height: auto;
    min-height: 400px;
    padding: 1.55rem 1.5rem 1.4rem;
    border-radius: 24px;
    --card-pad-x: 1.5rem;
    --card-pad-b: 1.4rem;
    --more-h: 2.45rem;
    /* 移动端关闭 SVG 折射，退回轻量模糊 */
    -webkit-backdrop-filter: blur(16px) saturate(170%);
    backdrop-filter: blur(16px) saturate(170%);
  }

  .card-title {
    font-size: 1.6rem;
  }

  .card-summary {
    font-size: 0.82rem;
  }

  .point-text {
    font-size: 0.88rem;
  }

  .project-menu {
    --trigger-inset: 0.8rem;
    left: 0.8rem;
    right: 0.8rem;
  }

  .more-panel {
    /* 移动端同样退回纯模糊 */
    -webkit-backdrop-filter: blur(18px) saturate(180%);
    backdrop-filter: blur(18px) saturate(180%);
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
