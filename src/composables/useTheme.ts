import { ref } from 'vue'
import { storage } from '../utils/storage'
import { STORAGE_KEYS } from '../constants'

export function useTheme() {
  // 沿用开场首帧的主题，避免深色页面先生成一次浅色背景再切换。
  const root = document.documentElement
  const isDark = ref(root.dataset.theme === 'dark')
  root.classList.add(isDark.value ? 'theme-night' : 'theme-day')

  const toggleTheme = () => {
    isDark.value = !isDark.value
    const theme = isDark.value ? 'dark' : 'light'
    root.dataset.theme = theme
    root.classList.toggle('dark', isDark.value)
    root.classList.toggle('theme-night', isDark.value)
    root.classList.toggle('theme-day', !isDark.value)
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (bar) bar.content = isDark.value ? '#090e24' : '#c3e3ff'
    try {
      storage.set(STORAGE_KEYS.THEME, theme)
    } catch { /* 浏览器禁止存储时，仍允许本次访问切换主题。 */ }
  }

  return {
    isDark,
    toggleTheme
  }
}
