<template>
  <nav class="mobile-nav" aria-label="主导航">
    <div class="tab-track" :class="{ holding: preview !== null, dragging }"
      @pointerdown="press" @pointermove="move" @pointerup="release"
      @pointercancel="reset" @lostpointercapture="reset" @click.capture="guardClick" @dragstart.prevent>
      <span v-if="position >= 0" class="tab-lens" aria-hidden="true"
        :style="{ translate: `${position * 100}% 0` }" />
      <RouterLink v-for="(tab, index) in tabs" :key="tab.path" :to="tab.path"
        :class="{ selected: Math.round(position) === index }"
        :aria-current="activeIndex === index ? 'page' : undefined">
        <component :is="tab.icon" :size="21" :stroke-width="1.8" aria-hidden="true" />
        {{ tab.label }}
      </RouterLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { House, UserRound, SquareTerminal, Layers, BookOpen } from 'lucide-vue-next'

const tabs = [
  { path: '/', label: '首页', icon: House },
  { path: '/about', label: '关于', icon: UserRound },
  { path: '/skills', label: '技能', icon: SquareTerminal },
  { path: '/projects', label: '项目', icon: Layers },
  { path: '/blog', label: '文章', icon: BookOpen }
]
const route = useRoute()
const activeIndex = computed(() => {
  const path = route.name === 'BlogPost' ? '/blog' : route.name === 'contact' ? '/about' : route.path
  return tabs.findIndex(tab => tab.path === path)
})

// 拖动只预览目标，松手再导航。普通轻点仍交给链接，保留键盘及修饰键行为。
const router = useRouter()
const preview = ref<number | null>(null)
const position = computed(() => preview.value ?? activeIndex.value)
const dragging = ref(false)
let gesture: { id: number; start: number; left: number; step: number } | undefined
let suppressClick = false

function press(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || gesture) return
  const track = event.currentTarget as HTMLElement
  const target = (event.target as Element).closest('a')
  if (!target) return
  const { left, width } = track.getBoundingClientRect()
  const step = width / tabs.length
  gesture = { id: event.pointerId, start: event.clientX, left, step }
  suppressClick = false
  target.setPointerCapture(event.pointerId)
  preview.value = Math.min(tabs.length - 1, Math.max(0, Math.floor((event.clientX - left) / step)))
}

function move(event: PointerEvent) {
  if (!gesture || event.pointerId !== gesture.id) return
  if (!dragging.value && Math.abs(event.clientX - gesture.start) < 6) return
  dragging.value = true
  const x = (event.clientX - gesture.left) / gesture.step - .5
  preview.value = Math.max(0, Math.min(tabs.length - 1, x))
}

function release(event: PointerEvent) {
  if (gesture?.id !== event.pointerId) return
  if (dragging.value) {
    suppressClick = true
    const tab = tabs[Math.round(position.value)]
    if (tab) void router.push(tab.path)
  }
  reset(event)
}

function reset(event: PointerEvent) {
  if (gesture?.id !== event.pointerId) return
  gesture = undefined
  dragging.value = false
  preview.value = null
}

function guardClick(event: MouseEvent) {
  if (!suppressClick || event.detail === 0) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
}
</script>

<style scoped>
.mobile-nav {
  position: fixed;
  z-index: 1000;
  left: 50%;
  bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  width: min(28rem, calc(100% - 2 * var(--mobile-gutter)));
  padding: 5px;
  border-radius: 34px;
  border: 1px solid var(--lens-edge);
  background: linear-gradient(170deg, var(--lens-edge), transparent 46%),
    color-mix(in srgb, var(--bg-card) 62%, var(--lens-tint));
  box-shadow: var(--lens-rim), 0 12px 32px var(--lens-depth);
  -webkit-backdrop-filter: blur(23px) saturate(190%);
  backdrop-filter: blur(23px) saturate(190%);
  backdrop-filter: blur(18px) saturate(190%) url(#lg-refract-pill);
}
.tab-track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  touch-action: pan-y pinch-zoom;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  position: relative;
}
.tab-lens {
  position: absolute;
  inset: 0 auto 0 0;
  width: 20%;
  border-radius: 27px;
  pointer-events: none;
  background: var(--control-fill);
  border: 1px solid var(--lens-edge);
  box-shadow: var(--lens-rim), 0 3px 9px var(--lens-depth);
  transition: translate .42s var(--lens-spring), scale .38s var(--lens-spring), box-shadow .25s;
}
.holding .tab-lens {
  scale: 1.08 1.1;
  box-shadow: var(--lens-rim), inset 0 0 10px var(--lens-edge), 0 6px 16px var(--lens-depth);
}
.dragging .tab-lens {
  scale: 1.16 1.04;
  transition-property: scale, box-shadow;
}
.tab-track a {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 54px;
  gap: 4px;
  color: var(--text-secondary);
  font-size: 0.7rem;
  line-height: 1.15;
  font-weight: 500;
  text-decoration: none;
  border-radius: 27px;
  transition: scale .35s var(--lens-spring), color .18s;
}
.holding .selected { scale: 1.08; }
.tab-track .selected { color: var(--mobile-accent); font-weight: 700; }
@media (prefers-reduced-motion: reduce) {
  .tab-track .tab-lens, .tab-track a { transition: none; scale: none; }
}
</style>
