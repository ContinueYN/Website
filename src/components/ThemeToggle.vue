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
          <stop offset="55%" class="ring-stop-b" />
          <stop offset="100%" class="ring-stop-c" />
        </linearGradient>
      </defs>
      <circle class="ring-track" cx="50" cy="50" r="46" />
      <circle class="ring-fill" cx="50" cy="50" r="46" :style="ringStyle" />
    </svg>
    <div class="theme-icon-image">
      <img :src="isDark ? darkIcon : lightIcon" alt="" class="theme-icon current" loading="lazy">
      <img :src="isDark ? lightIcon : darkIcon" alt="" class="theme-icon next" loading="lazy">
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
// 导入图片
import lightIcon from '../assets/images/light.png'
import darkIcon from '../assets/images/dark.png'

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
const circumference = 2 * Math.PI * 46
const ringStyle = computed(() => ({
  strokeDasharray: circumference,
  strokeDashoffset: circumference * (1 - progress.value)
}))
function updateProgress() {
  const root = document.documentElement
  const distance = root.scrollHeight - root.clientHeight
  progress.value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
})
onBeforeUnmount(() => {
  clearTimeout(animationTimer)
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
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
