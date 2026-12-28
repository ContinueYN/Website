<template>
  <header class="header" :class="{ scrolled: isScrolled }">

    <!-- 液态玻璃 dock：初始仅一枚无背景的主题圆钮悬于顶部中心；
         指针进入后玻璃底浮现并向两侧延展出标签（左三右三夹住圆钮），
         下方再垂下一块液态玻璃面板展示诗句；
         滚动进度以圆环形式绕主题圆钮绘制 -->
    <nav
      class="nav-dock"
      :class="{ open: dockOpen }"
      @pointerenter="onDockPointerEnter"
      @pointerleave="onDockPointerLeave"
      @focusin="dockOpen = true"
      @focusout="onDockFocusOut"
    >
      <div class="dock-bar" ref="dockBarEl">
        <!-- 选中透镜：滑到当前标签背后，带折射高光，点击/滚动切换时平滑滑动 -->
        <span
          class="dock-lens"
          :class="{ show: dockOpen && lens.ready }"
          :style="lensStyle"
          aria-hidden="true"
        ></span>
        <div class="dock-group left">
          <RouterLink
            to="/"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'home' }"
            data-nav="home"
            @click="onHomeClick"
          >首页</RouterLink>
          <a
            href="#about"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'about' }"
            data-nav="about"
            @click.prevent="onNavClick('about', '#about')"
          >关于</a>
          <a
            href="#skills"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'skills' }"
            data-nav="skills"
            @click.prevent="onNavClick('skills', '#skills')"
          >技能</a>
        </div>

        <button
          @click="onThemeClick"
          @pointerdown="onThemePointerDown"
          class="theme-toggle"
          aria-label="切换主题"
          :class="{ 'animating': isAnimating }"
        >
          <svg class="progress-ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="dockRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" class="ring-stop-a" />
                <stop offset="55%" class="ring-stop-b" />
                <stop offset="100%" class="ring-stop-c" />
              </linearGradient>
            </defs>
            <circle class="ring-track" cx="50" cy="50" r="46" />
            <circle class="ring-fill" cx="50" cy="50" r="46" :style="ringStyle" />
          </svg>
          <div class="theme-icon-image">
            <img :src="currentIcon" :alt="isDark ? '切换到日间模式' : '切换到夜间模式'" class="theme-icon current" loading="lazy">
            <img :src="isDark ? lightIcon : darkIcon" :alt="isDark ? '日间模式' : '夜间模式'" class="theme-icon next" loading="lazy">
          </div>
        </button>

        <div class="dock-group right">
          <a
            href="#projects"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'projects' }"
            data-nav="projects"
            @click.prevent="onNavClick('projects', '#projects')"
          >项目</a>
          <a
            href="#contact"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'contact' }"
            data-nav="contact"
            @click.prevent="onNavClick('contact', '#contact')"
          >联系</a>
          <RouterLink
            to="/blog"
            class="dock-link"
            :class="{ 'is-active': activeNav === 'blog' }"
            data-nav="blog"
            @click="onNavClick('blog')"
          >文章</RouterLink>
        </div>
      </div>

      <div class="dock-panel">
        <div class="dock-panel-inner">
          <div class="dock-panel-card">
            <span class="poem-mark" aria-hidden="true">「</span>
            <p class="dock-poem">{{ poemContent || '行到水穷处，坐看云起时' }}</p>
            <span class="poem-mark" aria-hidden="true">」</span>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch, nextTick } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

// 导入图片
import lightIcon from '../assets/images/light.png'
import darkIcon from '../assets/images/dark.png'

const route = useRoute()
const router = useRouter()

// 平滑滚动到指定元素；不在首页时先切回首页，等区块挂载后再滚动
const scrollToSection = async (sectionId) => {
  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
    requestAnimationFrame(() => {
      document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return
  }
  document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const props = defineProps({
  isDark: Boolean
})

const emit = defineEmits(['toggle-theme'])

const dockOpen = ref(false)
const poemContent = ref('')
const isAnimating = ref(false)
const scrollProgress = ref(0)
const isScrolled = ref(false)

// 是否支持 hover：决定交互模型（悬停展开 vs 点按展开）
const canHover = ref(true)
// 移动端（≤768px）：导航栏默认直接展开并常驻，不随指针离开/点击外部收起
const isMobile = ref(false)
let mobileMql = null
let dockEl = null

// ---------- 选中透镜：点击/滚动切换标签时滑到当前标签背后 ----------
const activeNav = ref('home')
const dockBarEl = ref(null)
const lens = ref({ x: 0, y: 0, w: 0, h: 0, ready: false })
const lensStyle = computed(() => ({
  width: `${lens.value.w}px`,
  height: `${lens.value.h}px`,
  transform: `translate3d(${lens.value.x}px, ${lens.value.y}px, 0)`,
}))
let lensRaf = 0
let spyLockUntil = 0
const NAV_IDS = ['home', 'about', 'skills', 'projects', 'contact']

// 量取当前标签相对导航条的位置；标签在展开动画中会移动/变宽，因此可重复调用
const updateLens = () => {
  const bar = dockBarEl.value
  if (!bar) return
  const link = bar.querySelector(`.dock-link[data-nav="${activeNav.value}"]`)
  if (!link) {
    if (lens.value.ready) lens.value.ready = false
    return
  }
  const br = bar.getBoundingClientRect()
  const r = link.getBoundingClientRect()
  if (!dockOpen.value || r.width < 4) {
    if (lens.value.ready) lens.value.ready = false
    return
  }
  // 透镜比标签文字区域更高更宽一点，形成饱满的胶囊而不是贴在字上的一条扁条
  const PAD_X = 3
  const MIN_H = 40
  const h = Math.max(r.height + 8, MIN_H)
  const x = r.left - br.left - PAD_X
  const y = r.top - br.top - (h - r.height) / 2
  const w = r.width + PAD_X * 2
  const cur = lens.value
  if (cur.x !== x || cur.y !== y || cur.w !== w || cur.h !== h || !cur.ready) {
    lens.value = { x, y, w, h, ready: true }
  }
}

// 展开期间标签按 stagger 逐个滑出：逐帧重测，让透镜贴着目标标签移动
const animateLens = (ms = 900) => {
  cancelAnimationFrame(lensRaf)
  const start = performance.now()
  const tick = () => {
    updateLens()
    if (performance.now() - start < ms) lensRaf = requestAnimationFrame(tick)
  }
  tick()
}

// 根据当前滚动位置推断所在区块，驱动透镜停在对应标签后
const detectActiveFromScroll = () => {
  if (route.path !== '/') {
    activeNav.value = route.path.startsWith('/blog') ? 'blog' : 'home'
    return
  }
  if (performance.now() < spyLockUntil) return
  let current = 'home'
  const line = window.innerHeight * 0.35
  for (const id of NAV_IDS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= line) current = id
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = 'contact'
  }
  activeNav.value = current
}

// 计算当前显示的图标
const currentIcon = computed(() => {
  return props.isDark ? darkIcon : lightIcon
})

// 滚动进度圆环：绕主题圆钮一圈，dashoffset 随进度缩短
const RING_C = 2 * Math.PI * 46
const ringStyle = computed(() => ({
  strokeDasharray: `${RING_C}`,
  strokeDashoffset: `${RING_C * (1 - scrollProgress.value / 100)}`
}))

// ---------- dock 交互 ----------
// 指针设备：圆钮点击 = 切主题，展开交给 hover / 键盘焦点；
// 触屏设备：首次点按圆钮 = 展开，展开后再点 = 切主题，点外部 / 点链接 = 收起
const onThemeClick = () => {
  if (isMobile.value) {
    handleThemeToggle()
    return
  }
  if (!canHover.value && !dockOpen.value) {
    dockOpen.value = true
    suppressThemeOnce = false
    return
  }
  if (suppressThemeOnce) {
    // 本次点按只负责展开（focusin 已把 dock 打开），不切主题
    suppressThemeOnce = false
    return
  }
  handleThemeToggle()
}

// 触屏首次点按圆钮：pointerdown → focusin（展开）→ click，
// 用此标记让 click 跳过切主题，只保留展开
let suppressThemeOnce = false

const onThemePointerDown = (e) => {
  if (isMobile.value) return
  if (!canHover.value && !dockOpen.value && e.pointerType === 'touch') {
    suppressThemeOnce = true
  }
}

const onDockPointerEnter = (e) => {
  if (e.pointerType !== 'touch') dockOpen.value = true
}

const onDockPointerLeave = (e) => {
  if (isMobile.value || e.pointerType === 'touch') return
  dockOpen.value = false
}

const onDockFocusOut = (e) => {
  if (isMobile.value) return
  if (!e.currentTarget.contains(e.relatedTarget)) dockOpen.value = false
}

// 点击标签：透镜滑过去，再跳转到对应区块或页面
const onNavClick = async (key, sectionId) => {
  activeNav.value = key
  spyLockUntil = performance.now() + 950
  if (!sectionId) spyLockUntil = 0
  if (sectionId) await scrollToSection(sectionId)
  if (!canHover.value && !isMobile.value) dockOpen.value = false
  nextTick(updateLens)
}

// 首页标签兼回顶职责：已在首页时点击平滑回顶，在其他页面走路由回首页
const onHomeClick = (e) => {
  activeNav.value = 'home'
  spyLockUntil = performance.now() + 950
  if (route.path === '/') {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  if (!canHover.value && !isMobile.value) dockOpen.value = false
  nextTick(updateLens)
}

// 触屏：点按 dock 之外收起（移动端常驻展开，不收起）
const onDocPointerDown = (e) => {
  if (isMobile.value) return
  if (dockOpen.value && dockEl && !dockEl.contains(e.target)) {
    dockOpen.value = false
    suppressThemeOnce = false
  }
}

// 修改主题切换处理函数
const handleThemeToggle = () => {
  if (isAnimating.value) return // 如果正在动画中，不执行

  isAnimating.value = true
  emit('toggle-theme')

  // 动画持续时间与CSS中保持一致
  setTimeout(() => {
    isAnimating.value = false
  }, 300) // 300ms与CSS transition时间匹配
}

// 加载诗词
const loadPoem = () => {
  if (window.jinrishici) {
    window.jinrishici.load(result => {
      poemContent.value = result.data.content
    })
  }
}

// 动态加载诗词SDK
const loadPoemSDK = () => {
  // 防止组件重复挂载时重复注入脚本
  if (window.jinrishici || document.querySelector('script[data-poem-sdk]')) {
    loadPoem()
    return
  }

  const script = document.createElement('script')
  script.src = 'https://sdk.jinrishici.com/v2/browser/jinrishici.js'
  script.charset = 'utf-8'
  script.dataset.poemSdk = ''
  script.onload = () => {
    loadPoem()
  }
  script.onerror = () => {
    // 加载失败时保持默认文案，不阻塞导航栏
  }
  document.head.appendChild(script)
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 10

  // 计算滚动进度（圆环绕主题圆钮绘制）
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrolled = (window.scrollY / windowHeight) * 100
  scrollProgress.value = Math.min(100, Math.max(0, scrolled))

  detectActiveFromScroll()
}

const onResize = () => {
  if (dockOpen.value) {
    updateLens()
    animateLens(300)
  }
}

const onMobileChange = (e) => {
  isMobile.value = e.matches
  if (e.matches) {
    dockOpen.value = true
    suppressThemeOnce = false
    nextTick(() => animateLens(900))
  } else {
    dockOpen.value = false
  }
}

watch(dockOpen, (open) => {
  if (open) {
    animateLens(900)
  } else {
    cancelAnimationFrame(lensRaf)
    lens.value = { ...lens.value, ready: false }
  }
})
watch(activeNav, () => nextTick(updateLens))
watch(
  () => route.path,
  () => {
    detectActiveFromScroll()
    nextTick(updateLens)
  }
)

onMounted(() => {
  loadPoemSDK()

  canHover.value = window.matchMedia('(hover: hover)').matches
  mobileMql = window.matchMedia('(max-width: 768px)')
  isMobile.value = mobileMql.matches
  if (mobileMql.addEventListener) mobileMql.addEventListener('change', onMobileChange)
  else if (mobileMql.addListener) mobileMql.addListener(onMobileChange)
  if (isMobile.value) {
    dockOpen.value = true
    suppressThemeOnce = false
  }
  dockEl = document.querySelector('.nav-dock')

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  document.addEventListener('pointerdown', onDocPointerDown)
  onScroll()
  if (dockOpen.value) nextTick(() => animateLens(900))
})

onBeforeUnmount(() => {
  cancelAnimationFrame(lensRaf)
  if (mobileMql) {
    if (mobileMql.removeEventListener) mobileMql.removeEventListener('change', onMobileChange)
    else if (mobileMql.removeListener) mobileMql.removeListener(onMobileChange)
  }
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('pointerdown', onDocPointerDown)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: transparent;
  z-index: 3000;
  animation: appear 2s ease 0.1s 1 normal backwards;
  /* 顶栏大部分是透明留白，不拦截下方内容的点击；交互元素各自恢复 */
  pointer-events: none;
}

@keyframes appear {
  0% {
    opacity: 0;
    transform: translateY(-50px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------- dock 容器：宽度和居中都由内容驱动，
   标签延展时每帧重排 margin auto 始终保持顶部居中，向两边对称生长 ---------- */
.nav-dock {
  position: relative;
  width: fit-content;
  margin: 0.9rem auto 0;
  pointer-events: auto;
}

.dock-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  border-radius: 999px;
  transition: padding 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-dock.open .dock-bar {
  padding: 0.35rem 1.05rem;
}

/* 收起态（无论是否滚动）不画任何底板：玻璃底只在悬停展开时才从圆钮背后伸出 */

/* 液态玻璃底：磨砂 + 半透明渐变边 + 高光描边，透明度渐入即"浮现" */
.dock-bar::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(18px) saturate(1.6);
  backdrop-filter: blur(18px) saturate(1.6);
  border: 1px solid var(--glass-border);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08),
              inset 0 1px 0 rgba(255, 255, 255, 0.35);
  opacity: 0;
  transition: opacity 0.45s ease;
  pointer-events: none;
}

.nav-dock.open .dock-bar::before {
  opacity: 1;
}

/* ---------- 标签：收起时宽度归零（不占位），展开时由内向外逐个弹出 ---------- */
.dock-group {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
}

/* ---------- 选中透镜：滑到当前标签背后的液态玻璃 ----------
   位置/尺寸由脚本量取标签矩形后内联写入（left/top 恒为 0，用 transform 位移）；
   点击标签或滚动切换时，transform/width/height 的过渡让它平滑滑过去 */
.dock-lens {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  border-radius: 999px;
  pointer-events: none;
  opacity: 0;
  background:
    radial-gradient(120% 95% at 28% 10%, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0) 56%),
    linear-gradient(160deg, rgba(255, 255, 255, 0.68) 0%, rgba(255, 255, 255, 0.22) 42%, rgba(255, 255, 255, 0.34) 62%, rgba(255, 255, 255, 0.52) 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 4px 14px rgba(15, 23, 42, 0.14),
    0 1px 3px rgba(15, 23, 42, 0.1),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.95),
    inset 0 -4px 8px rgba(99, 102, 241, 0.12),
    inset 8px 0 10px -6px rgba(255, 255, 255, 0.5),
    inset -8px 0 10px -6px rgba(255, 255, 255, 0.4);
  -webkit-backdrop-filter: blur(8px) saturate(1.8);
  backdrop-filter: blur(8px) saturate(1.8);
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.3s ease;
  will-change: transform, width;
}

/* 镜面高光：透镜上沿的一道反光，给玻璃厚度 */
.dock-lens::before {
  content: '';
  position: absolute;
  left: 6px;
  right: 6px;
  top: 1.5px;
  height: 46%;
  border-radius: 999px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0));
}

/* 下沿折射亮边：底部透出的一道细光，让胶囊看起来有弧度而不是平片 */
.dock-lens::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 1.5px;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.85) 28%, rgba(255, 255, 255, 0.85) 72%, rgba(255, 255, 255, 0));
  opacity: 0.7;
}

.dock-lens.show {
  opacity: 1;
}

.dark .dock-lens {
  background:
    radial-gradient(120% 95% at 28% 10%, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 56%),
    linear-gradient(160deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.06) 42%, rgba(255, 255, 255, 0.1) 62%, rgba(255, 255, 255, 0.17) 100%);
  border-color: rgba(255, 255, 255, 0.28);
  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.42),
    0 1px 3px rgba(0, 0, 0, 0.32),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.36),
    inset 0 -4px 8px rgba(0, 0, 0, 0.26),
    inset 8px 0 10px -6px rgba(255, 255, 255, 0.14),
    inset -8px 0 10px -6px rgba(255, 255, 255, 0.1);
}

.dark .dock-lens::before {
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0));
}

.dark .dock-lens::after {
  opacity: 0.32;
}

.dock-link {
  display: flex;
  align-items: center;
  white-space: nowrap;
  max-width: 0;
  padding-inline: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
  transition:
    max-width 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    padding 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.32s ease,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.25s ease,
    filter 0.3s ease;
}

/* 左侧标签从圆钮方向滑出，右侧镜像，形成"向两边延展"的动势 */
.dock-group.left .dock-link {
  transform: translateX(18px);
}

.dock-group.right .dock-link {
  transform: translateX(-18px);
}

.nav-dock.open .dock-link {
  max-width: 6rem;
  padding: 0.4rem 0.95rem;
  opacity: 1;
  transform: translateX(0);
  pointer-events: auto;
}

/* 电脑端：标签默认重模糊成"点"，指针扫过才对焦显示文字；
   触屏没有 hover，保持清晰可读。filter 不参与弹出 stagger（延迟恒 0） */
@media (hover: hover) {
  .nav-dock.open .dock-link {
    filter: blur(5px);
  }

  .nav-dock.open .dock-link:hover,
  .nav-dock.open .dock-link:focus-visible {
    filter: blur(0);
  }
}

/* 逐个弹出：紧邻圆钮的先出现，最外侧最后，两侧对称 */
.nav-dock.open .dock-group.left .dock-link:nth-child(3),
.nav-dock.open .dock-group.right .dock-link:nth-child(1) {
  transition-delay: 0.05s, 0.05s, 0.09s, 0.05s, 0s, 0s;
}

.nav-dock.open .dock-group.left .dock-link:nth-child(2),
.nav-dock.open .dock-group.right .dock-link:nth-child(2) {
  transition-delay: 0.12s, 0.12s, 0.16s, 0.12s, 0s, 0s;
}

.nav-dock.open .dock-group.left .dock-link:nth-child(1),
.nav-dock.open .dock-group.right .dock-link:nth-child(3) {
  transition-delay: 0.19s, 0.19s, 0.23s, 0.19s, 0s, 0s;
}

.nav-dock.open .dock-link:hover {
  color: var(--primary-color);
}

/* 当前选中标签：透镜在主色下保持清晰可读 */
.nav-dock.open .dock-link.is-active {
  color: var(--primary-color);
}

@media (hover: hover) {
  .nav-dock.open .dock-link.is-active {
    filter: blur(0);
  }
}

/* ---------- 主题圆钮：收起态的主角 ---------- */
.theme-toggle {
  position: relative;
  z-index: 2;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.4rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.theme-toggle:hover {
  transform: scale(1.1);
}

/* 滚动进度圆环：绕圆钮一圈，从 12 点方向顺时针增长；
   底轨保持极淡，滚动时渐变弧线覆盖上来 */
.progress-ring {
  position: absolute;
  inset: -6px;
  width: calc(100% + 12px);
  height: calc(100% + 12px);
  transform: rotate(-90deg);
  pointer-events: none;
  overflow: visible;
}

.progress-ring circle {
  fill: none;
  stroke-width: 4;
}

.ring-track {
  stroke: var(--primary-color);
  opacity: 0.14;
}

.ring-fill {
  stroke: url(#dockRingGrad);
  stroke-linecap: round;
  transition: stroke-dashoffset 0.15s linear;
}

.ring-stop-a { stop-color: #0e9f8e; }
.ring-stop-b { stop-color: #22c3a6; }
.ring-stop-c { stop-color: #f6b93b; }

.dark .ring-stop-a { stop-color: #8b5cf6; }
.dark .ring-stop-b { stop-color: #a78bfa; }
.dark .ring-stop-c { stop-color: #fbbf24; }

/* 主题切换按钮动画状态 */
.theme-toggle.animating {
  pointer-events: none;
}

.theme-toggle.animating .theme-icon.current {
  transform: scale(0.7) !important;
  opacity: 0 !important;
}

.theme-toggle.animating .theme-icon.next {
  opacity: 1 !important;
  transform: scale(1.5) !important;
}

/* 主题图标容器 */
.theme-icon-image {
  position: relative;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 主题图标样式 */
.theme-icon {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: all 0.3s ease;
}

/* 当前显示的图标 - 悬浮效果 */
.theme-icon.current {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}

.theme-toggle:hover .theme-icon.current {
  transform: scale(1.2) rotate(15deg);
  filter: brightness(0.4) contrast(1.2);
}

/* 下一个图标切换效果 */
.theme-icon.next {
  opacity: 0;
  transform: scale(1);
}

/* 点击时的切换效果 */
.theme-toggle:active .theme-icon.current {
  opacity: 0;
  transform: scale(0.7);
}

.theme-toggle:active .theme-icon.next {
  opacity: 1;
  transform: scale(1.5);
}

/* ---------- 诗句面板：从横条下方"滴落"的液态玻璃 ----------
   grid 0fr→1fr 撑开高度；卡片自带 margin-top 的空隙
   绝对定位悬在横条下方并水平居中：不参与 .nav-dock 的宽度计算，
   否则收起时诗句的固有宽度会把横条撑成一条空胶囊；
   仍在 nav-dock 的 DOM 内，指针从横条移到面板不会中途收起 */
.dock-panel {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 86vw;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.14s;
}

.nav-dock.open .dock-panel {
  grid-template-rows: 1fr;
}

.dock-panel-inner {
  min-height: 0;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.dock-panel-card {
  position: relative;
  margin-top: 0.6rem;
  max-width: min(78vw, 620px);
  padding: 0.85rem 1.7rem;
  border-radius: 22px;
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  border: 1px solid var(--glass-border);
  box-shadow: 0 6px 22px rgba(15, 23, 42, 0.1),
              inset 0 1px 0 rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.4rem;
  transform-origin: 50% 0;
  opacity: 0;
  transform: translateY(-12px) scaleY(0.92);
  filter: blur(5px);
  transition:
    opacity 0.4s ease 0.18s,
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.18s,
    filter 0.45s ease 0.18s;
}

.nav-dock.open .dock-panel-card {
  opacity: 1;
  transform: none;
  filter: none;
}

.dock-poem {
  margin: 0;
  font-size: 1.02rem;
  letter-spacing: 0.12em;
  line-height: 1.7;
  text-align: center;
  color: var(--text-primary);
  font-family: 'Kaiti SC', 'STKaiti', 'KaiTi', 'Noto Serif SC', serif;
}

.poem-mark {
  color: var(--primary-color);
  font-size: 0.9rem;
  opacity: 0.8;
  font-family: 'Kaiti SC', 'STKaiti', 'KaiTi', 'Noto Serif SC', serif;
}

/* ---------- 深色模式 ---------- */
.dark .dock-bar::before {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28),
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.dark .dock-panel-card {
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* ---------- 移动端：dock 常驻展开为一条紧凑的玻璃胶囊 ----------
   6 个标签 + 居中主题圆钮排成单行，选中透镜照常在标签背后滑动；
   诗句面板在手机上隐藏，避免占用首屏空间 */
@media (max-width: 768px) {
  .nav-dock {
    margin-top: 0.5rem;
    max-width: calc(100vw - 1rem);
  }

  .dock-bar {
    flex-direction: row;
    gap: 0.02rem;
    padding: 0.28rem 0.32rem;
    border-radius: 999px;
  }

  .nav-dock.open .dock-bar {
    padding: 0.28rem 0.32rem;
  }

  /* 手机上没有 hover：标签直接清晰可读，不做模糊，紧凑排布 */
  .dock-group {
    flex-wrap: nowrap;
    gap: 0.02rem;
  }

  .dock-link,
  .nav-dock.open .dock-link,
  .nav-dock.open .dock-group .dock-link {
    max-width: 4rem;
    padding: 0.6rem 0.42rem;
    font-size: 0.82rem;
    opacity: 1;
    transform: none;
    filter: none;
    pointer-events: auto;
  }

  .nav-dock.open .dock-link.is-active {
    font-weight: 600;
    color: var(--primary-color);
  }

  .dock-bar .theme-toggle {
    order: 0;
    padding: 0.22rem;
  }

  .theme-icon-image {
    width: 26px;
    height: 26px;
  }

  .progress-ring {
    inset: -4px;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
  }

  .dock-panel {
    display: none;
  }
}

@media (max-width: 350px) {
  .dock-link,
  .nav-dock.open .dock-link,
  .nav-dock.open .dock-group .dock-link {
    padding: 0.55rem 0.28rem;
    font-size: 0.75rem;
  }
}

/* 减少动态：所有 dock 过渡就近乎瞬时完成 */
@media (prefers-reduced-motion: reduce) {
  .dock-bar,
  .dock-bar::before,
  .dock-lens,
  .dock-link,
  .dock-panel,
  .dock-panel-card {
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
</style>
