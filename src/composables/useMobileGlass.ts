import { onMounted, shallowRef } from 'vue'

// 只在有实时玻璃的分区加载引擎。加载前或失败时保留普通链接和 CSS 玻璃。
type Glass = Pick<typeof import('@techglint/liquid-glass-vue'), 'GlassButton' | 'GlassCard'>
const glass = shallowRef<Glass>()
let loading: Promise<void> | undefined

export function useMobileGlass() {
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    loading ??= Promise.all([
      import('@techglint/liquid-glass-vue'),
      import('@techglint/liquid-glass-vue/style.css')
    ]).then(([{ GlassButton, GlassCard }]) => {
      glass.value = { GlassButton, GlassCard }
    }).catch(() => { loading = undefined })
  })
  return glass
}
