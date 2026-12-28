import { onBeforeUnmount, ref } from 'vue'

// 布局在断点处整体替换，区块只需在挂载时读取一次当前模式。
export const mobileQuery = window.matchMedia('(max-width: 768px)')

export function useDevice() {
  const isMobile = ref(mobileQuery.matches)
  const sync = () => { isMobile.value = mobileQuery.matches }
  mobileQuery.addEventListener('change', sync)
  onBeforeUnmount(() => mobileQuery.removeEventListener('change', sync))
  return { isMobile }
}
