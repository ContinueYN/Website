<template>
  <div id="app" :class="{ 'dark': isDark }">
    <!-- 艺术背景 - 所有页面都显示 -->
    <ArtBackground
      :particle-count="isDark ? 120 : 60"
      :connect-distance="isDark ? 150 : 100"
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

    <!-- 博客相关页面 -->
    <template v-if="isBlogPath">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </template>
    
    <!-- 首页内容 - 等待加载动画完成后才渲染，带淡入过渡 -->
    <template v-else-if="showContent">
      <div class="home-content" :class="{ 'content-ready': contentReady }">
        <Header :isDark="isDark" @toggle-theme="toggleTheme" />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </template>

    <!-- 加载中：显示空白（loadback 覆盖层正在播放动画） -->
    <template v-else>
    </template>
  </div>
</template>

<script setup lang="ts">
/// <reference types="vite/client" />
import '@/styles/globals.css'
import { ref, onMounted, onUnmounted, nextTick, computed, provide, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import ArtBackground from './components/ArtBackground.vue'
import GlassDefs from './components/GlassDefs.vue'
import ClusterIntro from './components/ClusterIntro.vue'
import GlitchStorm from './components/GlitchStorm.vue'
import AOS from 'aos'
import { useTheme } from './composables/useTheme'
import { useScrollLock } from './composables/useScrollLock'
import { shouldSkipCluster } from './utils/clusterGate'
import { initClickBurst } from './utils/clickBurst'

const { isDark, toggleTheme } = useTheme()
let stopClickBurst: (() => void) | undefined
const { lock: lockScroll, unlock: unlockScroll } = useScrollLock()
const route = useRoute()
const router = useRouter()

// 控制主页内容是否渲染（等待加载动画完成）
const showContent = ref(false)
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

// 计算是否是博客相关路径
// 直接访问 /#/blog 时，Blog.vue 是异步路由组件，首次导航完成前 route.path 仍是 '/'
// （matched 为空），会导致加载收尾误判为首页并进入 3D 转场；此时回退到 location.hash 判断
const isBlogPath = computed(() => {
  if (route.matched.length > 0) return route.path.startsWith('/blog')
  const hashPath = window.location.hash.replace(/^#/, '') || '/'
  return hashPath.startsWith('/blog')
})

// 提供主题状态和切换函数给所有子组件
provide('theme', {
  isDark,
  toggleTheme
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

// 通知 index.html 淡出加载遮罩（intro 首帧已渲染 / 内容已直接显示），避免黑屏空档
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
    window.setTimeout(() => {
      glitchStorm.value = false
      glitchLeaving.value = false
    }, 480)
    return
  }
  // 开场小球首帧已渲染：通知 index.html 等当前诗句展示完，再自然衔接欢迎语并淡出遮罩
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
  releaseGlitchLock()
  // Hero 飞入/书法还在进行时保留 intro 锁，由 hero-intro-done 释放
  if (!heroIntroRunning) unlockIntroScroll()
  // 通知 About：回归流程结束，连点计数重新武装
  window.dispatchEvent(new Event('cluster-reset'))
  // 兜底：intro 中途失败/降级时也保证内容出现并播动画、遮罩淡出
  if (!showContent.value) revealContent()
  initAOS()
  if (!(window as unknown as { __loadingComplete?: boolean }).__loadingComplete) {
    // 小球初始化失败/异常，尚未完成加载收尾：让加载脚本走不突兀的优雅收尾
    window.dispatchEvent(new Event('cluster-failed'))
  } else {
    notifyIntroReady()
  }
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
    window.setTimeout(() => window.location.reload(), 1100)
    return
  }
  // 故障闪烁约 0.65s 后挂载回归版转场：首帧满屏马赛克即「碎开」，
  // 其 ready 事件再淡出故障层（见 onIntroReady）
  window.setTimeout(() => {
    introMode.value = 'return'
    showIntro.value = true
    void import('./utils/clusterIntro').catch(() => {})
  }, 650)
}

onMounted(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const win: any = window
  // 桌面端 WebGPU 开场：加载遮罩（z-index 9999）还在时先挂载并渲染 3D 小球
  //（转场层 z-index 9998 位于遮罩后方），由小球首帧就绪驱动加载收尾
  if (win.__awaitCluster) {
    showIntro.value = true
    void import('./utils/clusterIntro').catch(() => {})
  }
  // 等待加载动画完成后决定走哪条路
  const onLoadComplete = () => {
    if (isBlogPath.value) {
      // 博客路径不经 intro：直接让加载遮罩淡出
      // 博客页面同样使用 data-aos 动画，必须初始化 AOS，否则元素停留在 opacity:0（空白）
      initAOS()
      // 路由组件尚未加载完成时，等首轮导航就绪再淡出，避免露出空白
      if (route.matched.length > 0) notifyIntroReady()
      else router.isReady().finally(notifyIntroReady)
      return
    }
    if (shouldSkipCluster()) {
      // 不支持 WebGPU / 移动端：跳过 3D 转场，直接显示内容（保持原行为）。
      // 内容先在遮罩后挂载好，让加载结束时的欢迎语录停留片刻再淡出遮罩，
      // 与桌面端 intro 首帧就绪前的停留观感对齐
      revealContent()
      initAOS()
      window.setTimeout(notifyIntroReady, 650)
    } else {
      showIntro.value = true
      // 预热 three/webgpu 大 chunk，让转场尽快就绪
      void import('./utils/clusterIntro').catch(() => {})
    }
  }

  if (win.__loadingComplete) {
    onLoadComplete()
  } else {
    window.addEventListener('loading-complete', onLoadComplete)
  }

  // About 连点 3 次触发的全站故障回归流程
  window.addEventListener('glitch-storm', startGlitchStorm)
  // Hero 入场滚动画守卫起止（碎片飞入 + 书法绘制归位）
  window.addEventListener('hero-intro-start', onHeroIntroStart)
  window.addEventListener('hero-intro-done', onHeroIntroDone)

  stopClickBurst = initClickBurst()
})

onUnmounted(() => {
  stopClickBurst?.()
  stopClickBurst = undefined
  window.removeEventListener('glitch-storm', startGlitchStorm)
  window.removeEventListener('hero-intro-start', onHeroIntroStart)
  window.removeEventListener('hero-intro-done', onHeroIntroDone)
  window.clearTimeout(heroIntroFallbackTimer)
  unlockIntroScroll()
  releaseGlitchLock()
})

// 监听路由变化，刷新 AOS；intro 期间跳到博客则卸载转场
watch(route, () => {
  if (isBlogPath.value) {
    const introWasRunning = showIntro.value
    showIntro.value = false
    // 切到博客时转场被卸载，不再等 done：释放回归锁；Hero 若已卸载其 unmount 会释放 intro 锁
    releaseGlitchLock()
    if (!heroIntroRunning) unlockIntroScroll()
    initAOS()
    // 加载/转场进行中直接改 hash 到博客：卸载转场会中断它的 ready 信号，
    // 主动走加载收尾，避免遮罩一直停在加载界面
    if (introWasRunning) {
      if (!(window as unknown as { __loadingComplete?: boolean }).__loadingComplete) {
        window.dispatchEvent(new Event('cluster-failed'))
      } else {
        notifyIntroReady()
      }
    }
  }
  setTimeout(() => {
    AOS.refresh()
  }, 300)
})
</script>

<style>
#app {
  min-height: 100vh;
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

/* 确保内容在背景之上；排除 header，避免覆盖 header 的 fixed 定位；
   排除 cluster-intro（3D 开场转场需盖在内容之上） */
#app > *:not(.particle-canvas):not(.header):not(.cluster-intro) {
  position: relative;
  z-index: 1;
}

/* 移动端地址栏收起/展开时避免首屏高度跳动 */
@media (max-width: 768px) {
  #app {
    min-height: 100svh;
    min-height: 100dvh;
  }

  /* 主页内容整体横向裁切，从根上杜绝移动端左右滚动：
     - clip 不产生滚动容器，body 不会退化成滚动容器，fixed 导航栏仍相对视口固定（不被压缩/藏起）
     - 导航栏 / 弹窗的包含块是视口，本规则不会裁掉它们
     - hidden 作为旧浏览器（<iOS16）回退，clip 覆盖它 */
  .home-content {
    overflow-x: hidden;
    overflow-x: clip;
  }
}
</style>
