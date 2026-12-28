<template>
  <div class="home-content">
    <Header :is-dark="isDark" @toggle-theme="$emit('toggle-theme')" />
    <main v-if="route.meta.section">
      <component v-for="section in sections" :key="section.id" :is="section.component" />
    </main>
    <RouterView v-else />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { sections } from '@/router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

defineProps<{ isDark: boolean }>()
defineEmits<{ 'toggle-theme': [] }>()
const route = useRoute()

// 首次直达分区、从窄屏切回桌面时，等所有区块（含项目 pin 占位）挂载再定位。
onMounted(() => {
  if (route.meta.section) {
    document.getElementById(String(route.meta.section))?.scrollIntoView({ behavior: 'instant' })
  }
})
</script>
