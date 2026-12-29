<template>
  <div class="home-content">
    <Header :is-dark="isDark" @toggle-theme="$emit('toggle-theme')" />
    <DesktopStory v-if="route.meta.section" />
    <template v-else>
      <RouterView />
      <Footer />
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { provideStageScroll } from '@/composables/useStageScroll'
import DesktopStory from '@/components/DesktopStory.vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

defineProps<{ isDark: boolean }>()
defineEmits<{ 'toggle-theme': [] }>()
const route = useRoute()
provideStageScroll()

// 首次直达分区、从窄屏切回桌面时，等所有区块挂载再定位。
onMounted(() => {
  if (route.meta.section) {
    document.getElementById(String(route.meta.section))?.scrollIntoView({ behavior: 'instant' })
  }
})
</script>
