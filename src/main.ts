// 样式加载顺序（从低到高）：
// 1) layers.css —— 先声明 @layer 顺序（reset 最低），否则后面 globals.css 的未分层重置
//    会压过组件库的 @layer utilities，把按钮内部的留白清零
// 2) globals.css —— 项目自己的样式，排在最后说了算
// 液态玻璃组件库的样式表由 Contact.vue 随按钮一起按需加载（不进首屏）
import '@/styles/layers.css'
import '@/styles/globals.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { mobileQuery } from './composables/useDevice'
import { shouldSkipCluster } from './utils/clusterGate'

// 导入 AOS 样式
import 'aos/dist/aos.css'

// 桌面首页（WebGPU 开场）在 window.load 前告知加载脚本：等待 3D 小球首帧就绪再收尾，
// 而不是按普通 load 直接结束加载动画。
{
  const hashPath = window.location.hash.replace(/^#/, '') || '/'
  const initialPath = router.resolve(hashPath).path
  if (initialPath === '/' && !shouldSkipCluster()) {
    ;(window as unknown as { __awaitCluster?: boolean }).__awaitCluster = true
  }
}

// 页脚 3D 模型：页面一打开就并行预取（低优先级 fetch，不影响 load 事件
// 与首屏加载动画时长），滚到页脚时直接消费缓存
import { preloadVrmModel, prefetchViewerChunk } from './utils/vrmPreload'
// 移动端页脚使用静态插画，不预取模型或查看器。
if (!mobileQuery.matches) {
  preloadVrmModel()
  prefetchViewerChunk()
}

// 主题初始化.
function applyThemeClass(isDark: boolean) {
	const root = document.documentElement;
	root.classList.remove('theme-day', 'theme-night');
	root.classList.add(isDark ? 'theme-night' : 'theme-day');
}

if (window.matchMedia) {
	const mq = window.matchMedia('(prefers-color-scheme: dark)');
	applyThemeClass(mq.matches);
	// 监听系统主题变化.
	const onChange = (e: MediaQueryListEvent | MediaQueryList) => applyThemeClass('matches' in e ? e.matches : mq.matches);
	if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange as EventListener);
	else if (typeof mq.addListener === 'function') mq.addListener(onChange as any);
} else {
	// 不支持 matchMedia，则默认使用浅色主题.
	applyThemeClass(false);
}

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
router.onError(clearLoadingCursor)

// 全局错误处理器
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err)
  console.error('Error info:', info)
  console.error('Vue instance:', instance)
}

// 集成路由
app.use(router)

app.mount('#app')