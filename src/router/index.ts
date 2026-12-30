import { createRouter, createWebHashHistory } from 'vue-router'
import Hero from '@/components/Hero.vue'
import About from '@/components/About.vue'
import Skills from '@/components/Skills.vue'
import Projects from '@/components/Projects.vue'
import Contact from '@/components/Contact.vue'
import { mobileQuery } from '@/composables/useDevice'

// 同一组链接：手机渲染对应组件，桌面定位到长页中的同名区块。
export const sections = [
  { id: 'home', component: Hero },
  { id: 'about', component: About },
  { id: 'skills', component: Skills },
  { id: 'projects', component: Projects },
  { id: 'contact', component: Contact }
]

const routes = [
  ...sections.map(({ id, component }) => ({
    path: id === 'home' ? '/' : `/${id}`,
    name: id === 'home' ? 'Home' : id,
    component,
    meta: { section: id }
  })),
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/Blog.vue')
  },
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: () => import('../views/BlogPost.vue'),
    props: true
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue')
  }
]

// 只记住常驻标签的浏览位置，不缓存仍会运行 WebGL / 计时器的组件。
const tabPositions = new Map<string, number>()
const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }
    if (mobileQuery.matches) {
      return { top: to.path === from.path ? 0 : tabPositions.get(to.path) ?? 0, behavior: 'instant' }
    }
    if (to.meta.section) {
      // 首次访问时区块可能仍在等待加载遮罩；由 DesktopLayout 挂载时定位。
      if (!from.matched.length) return false
      const smooth = from.meta.section && !matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: `#${to.meta.section}`, behavior: smooth ? 'smooth' : 'instant' }
    }
    return { top: 0, behavior: 'instant' }
  }
})

router.beforeEach((to, from) => {
  if (mobileQuery.matches && from.path !== to.path && (from.meta.section || from.name === 'Blog')) {
    tabPositions.set(from.path, window.scrollY)
  }
})

// 每次导航只给目标路由挂载正文，包括同一阅读页内切换 ID。
// 等正文就绪再提交路由，保证首帧目录、滚动恢复和快速连续跳转使用同一篇内容。
router.beforeResolve(async (to) => {
  if (to.name !== 'BlogPost') return
  const { loadArticle } = await import('../composables/useBlogPosts')
  to.meta.article = await loadArticle(Number(to.params.id))
})

export default router
