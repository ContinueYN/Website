<template>
  <div :class="{ 'dark': isDark }">
    <!-- 艺术背景 - 所有页面都显示 -->
    <ArtBackground
      ref="background"
      :particle-count="isDark ? 120 : 60"
      :is-dark="isDark"
    />

    <!-- Liquid Glass 折射滤镜定义（隐藏 SVG defs，全站复用） -->
    <GlassDefs />

    <!-- 3D 碎片球开场转场（加载动画结束后、首页内容前）；
         mode=return 时为「回归」流程：About 连点 3 次触发全站故障后，
         满屏马赛克（碎开的页面）反向拼回小球，再点击小球重新进入网站 -->
    <ClusterIntro
      v-if="showIntro"
      :mode="introMode"
      @ready="onIntroReady"
      @reveal="onIntroReveal"
      @fading="onIntroFading"
      @done="onIntroDone"
    />

    <!-- 全站故障闪烁层：回归流程的最外层，马赛克首帧就绪后淡出 -->
    <GlitchStorm v-if="glitchStorm" :leaving="glitchLeaving" />

    <template v-if="showContent">
      <MobileLayout v-if="isMobile" :is-dark="isDark" @toggle-theme="toggleTheme" />
      <DesktopLayout v-else :class="{ 'content-ready': contentReady }"
        :is-dark="isDark" @toggle-theme="toggleTheme" />
    </template>
  </div>
</template>

<script setup lang="ts">
/// <reference types="vite/client" />
import '@/styles/globals.css'
import { ref, onMounted, onUnmounted, nextTick, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DesktopLayout from './layouts/DesktopLayout.vue'
import MobileLayout from './layouts/MobileLayout.vue'
import { useDevice } from './composables/useDevice'
import ArtBackground from './components/ArtBackground.vue'
import GlassDefs from './components/GlassDefs.vue'
import ClusterIntro from './components/ClusterIntro.vue'
import GlitchStorm from './components/GlitchStorm.vue'
import AOS from 'aos'
import { useTheme } from './composables/useTheme'
import { useScrollLock } from './composables/useScrollLock'
import { shouldSkipCluster } from './utils/clusterGate'
import { prepareSite } from './utils/siteLoading'
import { prepareFooter } from './utils/characterPreload'
import { initClickBurst } from './utils/clickBurst'

const { isDark, toggleTheme } = useTheme()
const { isMobile } = useDevice()
let stopClickBurst: (() => void) | undefined
const { lock: lockScroll, unlock: unlockScroll } = useScrollLock()
const route = useRoute()
const router = useRouter()

// 控制主页内容是否渲染（等待加载动画完成）
const showContent = ref(false)
const background = ref<InstanceType<typeof ArtBackground>>()
let clusterReady = false
// 控制内容淡入过渡（showContent 后下一帧触发，消除卡顿）
const contentReady = ref(false)
// 控制 3D 开场转场是否显示（加载完成后、支持 WebGPU 且非移动端时）
const showIntro = ref(false)
// 转场模式：intro=开场（默认）；return=About 连点触发的回归流程
const introMode = ref<'intro' | 'return'>('intro')
// 全站故障闪烁层状态（回归流程第一阶段）
const glitchStorm = ref(false)
const glitchLeaving = ref(false)
// 回归流程互斥：进行中忽略再次触发，避免叠加
let stormRunning = false
let stormTimer = 0
function clearStormOverlay() {
  window.clearTimeout(stormTimer)
  glitchStorm.value = false
  glitchLeaving.value = false
}
// 滚动锁协调：入场（转场 + Hero 飞入）与回归故障各持一把锁，配对释放避免锁死
let introLocked = false
let glitchLocked = false
let heroIntroRunning = false
let heroIntroFallbackTimer = 0
// AOS 只初始化一次（intro 正常/降级两条路径都会走到）
let aosInited = false

function lockIntroScroll() {
  if (introLocked) return
  introLocked = true
  lockScroll()
}
function unlockIntroScroll() {
  if (!introLocked) return
  introLocked = false
  unlockScroll()
}
function lockGlitchScroll() {
  if (glitchLocked) return
  glitchLocked = true
  lockScroll()
}
function releaseGlitchLock() {
  if (!glitchLocked) return
  glitchLocked = false
  unlockScroll()
}

// Hero 入场动画（碎片飞入 + 书法绘制归位）开始/结束：期间持续保持滚动锁，结束才解锁
function onHeroIntroStart() {
  heroIntroRunning = true
  lockIntroScroll()
  window.clearTimeout(heroIntroFallbackTimer)
  // 兜底：异常情况下 hero-intro-done 丢失也不让页面锁死
  heroIntroFallbackTimer = window.setTimeout(() => {
    heroIntroRunning = false
    unlockIntroScroll()
    releaseGlitchLock()
  }, 8000)
}
function onHeroIntroDone() {
  heroIntroRunning = false
  window.clearTimeout(heroIntroFallbackTimer)
  // 转场还没结束时继续由转场锁着，等 showIntro 变 false / onIntroDone 再释放
  if (showIntro.value) return
  unlockIntroScroll()
  releaseGlitchLock()
}

// 转场挂载即锁滚动，直到 Hero 入场动画彻底结束
watch(showIntro, (v) => {
  if (v) lockIntroScroll()
  else if (!heroIntroRunning) unlockIntroScroll()
})

// 首轮导航可能还在加载异步组件，不能把此时的默认路径误判为桌面首页。
const isDesktopHome = computed(() => {
  const path = route.matched.length ? route.path : router.resolve(location.hash.slice(1) || '/').path
  return !isMobile.value && path === '/'
})

// 首屏放行后再安排预热。博客按页脚距离加载；省流模式跳过推测性下载。
const booted = ref(false)
watch([booted, isMobile, () => route.meta.section], ([ready, mobile, section], _, onCleanup) => {
  if (!ready || mobile || !section) return
  if (section === 'contact') {
    prepareFooter('high')
    return
  }
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return
  if (typeof requestIdleCallback === 'function') {
    const id = requestIdleCallback(() => prepareFooter(), { timeout: 1800 })
    onCleanup(() => cancelIdleCallback(id))
  } else {
    const id = window.setTimeout(() => prepareFooter(), 500)
    onCleanup(() => window.clearTimeout(id))
  }
})

// 挂载主页内容（内容淡入；AOS 由 initAOS 单独触发，保证 intro 遮罩未揭时入场动画不被吞掉）
function revealContent() {
  if (showContent.value) return
  showContent.value = true
  // nextTick + RAF：让浏览器先完成 layout，再触发淡入过渡，消除卡顿
  nextTick(() => {
    requestAnimationFrame(() => {
      contentReady.value = true
    })
  })
}

// 初始化 AOS（幂等）
function initAOS() {
  if (aosInited) return
  aosInited = true
  AOS.init({
    duration: 600,
    offset: 50,
    once: true,
    mirror: false,
    easing: 'ease-out',
    delay: 0,
    throttleDelay: 99
  })
}

// 保留原来的入场通知。开场遮罩的收尾由 boot 统一触发。
function notifyIntroReady() {
  window.dispatchEvent(new Event('intro-ready'))
}

// intro 事件：马赛克盖满屏幕 → 挂载内容；开始淡出 → 播 AOS；结束 → 卸载
const onIntroReady = () => {
  // 回归流程：马赛克首帧已渲染且 fixed 全屏盖住视口，此刻回顶不可见
  // （小球重进网站时即处于顶部；闪烁期间不回顶，页面停在用户当前浏览位置）
  if (glitchStorm.value) {
    notifyIntroReady()
    window.scrollTo(0, 0)
    glitchLeaving.value = true
    stormTimer = window.setTimeout(clearStormOverlay, 480)
    return
  }
  // 首帧只满足一个条件，不能绕过其他资源。
  clusterReady = true
  window.dispatchEvent(new Event('cluster-ready'))
}
const onIntroReveal = () => revealContent()
const onIntroFading = () => {
  initAOS()
  // 通知 Hero：首屏卡片以碎片从四周飞入拼合（与马赛克溶解同步）
  window.dispatchEvent(new Event('hero-fly-in'))
}
const onIntroDone = () => {
  showIntro.value = false
  introMode.value = 'intro'
  stormRunning = false
  clearStormOverlay()
  releaseGlitchLock()
  // Hero 飞入/书法还在进行时保留 intro 锁，由 hero-intro-done 释放
  if (!heroIntroRunning) unlockIntroScroll()
  // 通知 About：回归流程结束，连点计数重新武装
  window.dispatchEvent(new Event('cluster-reset'))
  if (!window.__loadingComplete) {
    window.dispatchEvent(new Event('cluster-failed'))
    return
  }
  if (!showContent.value) revealContent()
  initAOS()
  notifyIntroReady()
}

// About 标题连点 3 次 → 全站故障闪烁 → 「碎开」成马赛克 → 反向拼回 3D 小球
function startGlitchStorm() {
  if (stormRunning || showIntro.value) return
  stormRunning = true
  glitchStorm.value = true
  // 只锁滚动（无视觉跳变），不回顶：故障层是 fixed 全屏，直接盖在当前视口上闪烁；
  // 回顶推迟到马赛克首帧盖满屏幕后（见 onIntroReady）
  lockGlitchScroll()
  if (shouldSkipCluster()) {
    // 不支持 WebGPU / 移动端：无法播 3D 回归动画，故障闪烁后直接刷新走加载流程
    stormTimer = window.setTimeout(() => window.location.reload(), 1100)
    return
  }
  // 故障闪烁约 0.65s 后挂载回归版转场：首帧满屏马赛克即「碎开」，
  // 其 ready 事件再淡出故障层（见 onIntroReady）
  stormTimer = window.setTimeout(() => {
    introMode.value = 'return'
    showIntro.value = true
    void import('./utils/clusterIntro').catch(() => {})
  }, 650)
}

// 3D 路径只等待首帧，不等待访客点击。其余页面先挂载到遮罩后面，再揭开。
async function boot() {
  if (isDesktopHome.value && !shouldSkipCluster()) showIntro.value = true
  await prepareSite(router, () => !!background.value?.frameReady() && (!showIntro.value || clusterReady))
  if (!showIntro.value) {
    revealContent()
    await nextTick()
    initAOS()
    await document.fonts.ready
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
    notifyIntroReady()
  }
  window.__siteLoader.finish()
  booted.value = true
}

onMounted(() => {
  void boot().catch(error => {
    console.error('开场加载失败', error)
    window.__siteLoader.error('准备页面')
  })

  // About 连点 3 次触发的全站故障回归流程
  window.addEventListener('glitch-storm', startGlitchStorm)
  // Hero 入场滚动画守卫起止（碎片飞入 + 书法绘制归位）
  window.addEventListener('hero-intro-start', onHeroIntroStart)
  window.addEventListener('hero-intro-done', onHeroIntroDone)

  stopClickBurst = initClickBurst()
})

onUnmounted(() => {
  clearStormOverlay()
  stopClickBurst?.()
  stopClickBurst = undefined
  window.removeEventListener('glitch-storm', startGlitchStorm)
  window.removeEventListener('hero-intro-start', onHeroIntroStart)
  window.removeEventListener('hero-intro-done', onHeroIntroDone)
  window.clearTimeout(heroIntroFallbackTimer)
  unlockIntroScroll()
  releaseGlitchLock()
})

// 加载时切换到分区或切到窄屏，不再等待已卸载的 3D 转场发出 ready。
watch([isDesktopHome, () => route.path, isMobile], ([home, path, mobile], [, oldPath, oldMobile]) => {
  // 移动分区之间跳转时 home 始终为 false，仍需撤销上一个分区排队的刷新。
  if ((!home && showIntro.value) || (stormRunning && (path !== oldPath || mobile !== oldMobile))) {
    onIntroDone()
  }
})

watch([showContent, isMobile, () => route.path], () => {
  if (aosInited && showContent.value) AOS.refreshHard()
}, { flush: 'post' })
</script>

<style>
#app {
  min-height: 100vh;
  min-height: 100dvh;
  position: relative;
  background: transparent;
  transition: background-color 0.3s ease;
}

/* 首页内容淡入过渡 */
.home-content {
  opacity: 0;
  transition: opacity 0.4s ease;
}
.home-content.content-ready {
  opacity: 1;
}

/* 仅提升页面布局，不能覆盖隐藏 SVG 定义和全屏特效的定位。 */
.home-content,
.mobile-layout {
  position: relative;
  z-index: 1;
}
</style>
