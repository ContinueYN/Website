<template>
  <component :is="glass?.GlassButton ?? element" class="mobile-glass-link"
    v-bind="to ? { to } : { type: 'button' }"
    :as="glass ? element : undefined" :size="glass ? 'lg' : undefined" :tint="glass ? .32 : undefined">
    <span class="link-label"><slot /></span>
  </component>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useMobileGlass } from '@/composables/useMobileGlass'

const { to } = defineProps<{ to?: string }>()
const element = to ? RouterLink : 'button'
const glass = useMobileGlass()
</script>

<style scoped>
.mobile-glass-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--mobile-accent);
  text-decoration: none;
  background: var(--lens-tint);
  border: 1px solid var(--lens-edge);
  box-shadow: var(--lens-shadow);
  -webkit-backdrop-filter: var(--lens-blur);
  backdrop-filter: var(--lens-blur);
}
.mobile-glass-link:not([data-glass-host]) {
  min-height: 48px;
  padding-inline: 1.5rem;
  background: var(--lens-fill);
}
.link-label {
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  font: 600 .95rem var(--font-body);
  letter-spacing: .06em;
}
</style>
