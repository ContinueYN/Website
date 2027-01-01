<template>
  <button
    type="button"
    @click="!isAnimating && $emit('toggle-theme')"
    class="theme-toggle"
    :aria-label="isDark ? '切换到日间模式' : '切换到夜间模式'"
    :class="{ 'animating': isAnimating }"
  >
    <svg class="progress-ring" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="dockRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" class="ring-stop-a" />
          <stop :offset="isDark ? '40%' : '46%'" class="ring-stop-b" />
          <stop :offset="isDark ? '69%' : '74%'" class="ring-stop-pink" />
          <stop offset="100%" class="ring-stop-c" />
        </linearGradient>
      </defs>
      <circle class="ring-track" cx="50" cy="50" r="46" />
      <circle class="ring-fill" cx="50" cy="50" r="46" pathLength="100"
        :style="{ strokeDashoffset: 100 - progress }" />
    </svg>
    <div class="theme-icon-image">
      <img :src="isDark ? pictures.dark : pictures.light" alt="" class="theme-icon current" loading="lazy">
      <img :src="isDark ? pictures.light : pictures.dark" alt="" class="theme-icon next" loading="lazy">
    </div>
  </button>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
// 导入图片
import { pictures } from '@/utils/siteMedia'

const props = defineProps<{ isDark: boolean }>()
defineEmits<{ 'toggle-theme': [] }>()
const isAnimating = ref(false)
let animationTimer: number
watch(() => props.isDark, () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  isAnimating.value = true
  clearTimeout(animationTimer)
  animationTimer = window.setTimeout(() => { isAnimating.value = false }, 300)
})

const progress = ref(0)
let distance = 0
let progressFrame = 0
let pageObserver: ResizeObserver | undefined
function updateProgress() {
  progressFrame = 0
  progress.value = distance > 0 ? Math.min(100, Math.max(0, window.scrollY * 100 / distance)) : 0
}
function scheduleProgress() {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress)
}
function measurePage() {
  const root = document.documentElement
  distance = root.scrollHeight - root.clientHeight
  scheduleProgress()
}

onMounted(() => {
  // 支持原生滚动时间轴时，圆环无需监听滚动或触发 Vue 更新。
  if (CSS.supports('animation-timeline', 'scroll(root block)')) return
  measurePage()
  if (typeof ResizeObserver !== 'undefined') {
    pageObserver = new ResizeObserver(measurePage)
    pageObserver.observe(document.body)
  }
  window.addEventListener('scroll', scheduleProgress, { passive: true })
  window.addEventListener('resize', measurePage)
})
onBeforeUnmount(() => {
  clearTimeout(animationTimer)
  pageObserver?.disconnect()
  cancelAnimationFrame(progressFrame)
  window.removeEventListener('scroll', scheduleProgress)
  window.removeEventListener('resize', measurePage)
})
</script>

<style scoped>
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

@media (hover: hover) {
  .theme-toggle:hover {
    transform: scale(1.1);
  }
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
  stroke-dasharray: 100;
  stroke-linecap: round;
}

@keyframes fill-progress {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}

@supports (animation-timeline: scroll(root block)) {
  .ring-fill {
    animation: fill-progress auto linear both;
    animation-timeline: scroll(root block);
  }
}

/* 浅色：更浅、更明确的浅蓝 → 浅粉；深色沿用夜空高光色 */
.ring-stop-a { stop-color: #72c6ff; }
.ring-stop-b { stop-color: #b9e7ff; }
.ring-stop-pink { stop-color: #ffc4de; }
.ring-stop-c { stop-color: #ff9bc4; }

.dark .ring-stop-a { stop-color: var(--accent-start); }
.dark .ring-stop-b { stop-color: var(--accent-mid); }
.dark .ring-stop-pink { stop-color: var(--accent-pink); }
.dark .ring-stop-c { stop-color: var(--accent-end); }
.ring-fill { filter: drop-shadow(0 1px 1.5px #1f456f73); }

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

@media (hover: hover) {
  .theme-toggle:hover .theme-icon.current {
    transform: scale(1.2) rotate(15deg);
    filter: brightness(0.4) contrast(1.2);
  }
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

@media (prefers-reduced-motion: reduce) {
  .theme-toggle, .theme-icon, .ring-fill { transition: none; }
}
</style>
