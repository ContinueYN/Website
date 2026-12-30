// 样式加载顺序（从低到高）：
// 1) layers.css —— 先声明 @layer 顺序（reset 最低），否则后面 globals.css 的未分层重置
//    会压过组件库的 @layer utilities，把按钮内部的留白清零
// 2) globals.css —— 项目自己的样式，排在最后说了算
// 液态玻璃组件库与样式在开场期间并行预载。
import '@/styles/layers.css'
import '@/styles/globals.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 导入 AOS 样式
import 'aos/dist/aos.css'

const app = createApp(App)

// 路由切换期间全站切换「旋涡」加载指针（globals.css: html.page-loading）
// afterEach 后延迟一点移除，盖住路由组件的异步加载与淡入淡出空档
const rootEl = document.documentElement
const clearLoadingCursor = () => rootEl.classList.remove('page-loading')
router.beforeEach(() => {
  rootEl.classList.add('page-loading')
})
router.afterEach(() => {
  window.setTimeout(clearLoadingCursor, 400)
})
router.onError(() => {
  clearLoadingCursor()
  if (!window.__loadingComplete) window.__siteLoader.error('加载页面')
})

// 全局错误处理器
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err)
  console.error('Error info:', info)
  // 控制台持有组件代理会连带保留整棵已卸载的页面，只记录组件名。
  if (instance) console.error('Component:', instance.$options.name ?? 'anonymous')
}

// 集成路由
app.use(router)

app.mount('#app')
