<template>
  <div class="mobile-layout" @pointerdown.capture.passive="reflectTouch" @pointermove.capture.passive="reflectTouch">
    <header class="mobile-masthead">
      <MobileGlassLink v-if="route.name === 'contact'" to="/about" class="mast-link">
        <ArrowLeft :size="18" /> 返回关于
      </MobileGlassLink>
      <p v-else class="desktop-hint">
        <Monitor :size="16" aria-hidden="true" />更多交互设计请移步桌面端
      </p>
      <ThemeToggle :is-dark="isDark" @toggle-theme="$emit('toggle-theme')" />
    </header>

    <div :key="route.path" class="mobile-page">
      <main v-if="route.meta.section">
        <RouterView />
        <div v-if="route.name === 'about'" class="about-actions">
          <MobileGlassLink to="/contact">
            <Mail :size="18" /> 联系我 <ArrowUpRight :size="16" />
          </MobileGlassLink>
        </div>
      </main>
      <RouterView v-else />
      <Footer v-if="route.name === 'about'" />
    </div>
    <MobileNav />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowUpRight, Mail, Monitor } from 'lucide-vue-next'
import ThemeToggle from '@/components/ThemeToggle.vue'
import MobileGlassLink from '@/components/MobileGlassLink.vue'
import Footer from '@/components/Footer.vue'
import MobileNav from '@/components/MobileNav.vue'
import '@/styles/mobile.css'

defineProps<{ isDark: boolean }>()
defineEmits<{ 'toggle-theme': [] }>()
const route = useRoute()

// 用局部坐标照亮触点；不拦截卡片拖动、页面滚动或输入框的原生手势。
function reflectTouch(event: PointerEvent) {
  if (!event.isPrimary || !event.buttons) return
  const surface = (event.target as Element).closest<HTMLElement>('[data-gleam]')
  if (!surface) return
  const rect = surface.getBoundingClientRect()
  surface.style.setProperty('--touch-x', `${event.clientX - rect.left}px`)
  surface.style.setProperty('--touch-y', `${event.clientY - rect.top}px`)
}

// 桌面长页的绝对滚动距离不适用于独立分区。
onMounted(() => {
  if (route.meta.section) window.scrollTo({ top: 0, behavior: 'instant' })
})
</script>
