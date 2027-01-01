<template>
  <footer ref="root" class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-logo">Portfolio</h3>
          <img
            v-if="isMobile"
            class="footer-chibi"
            :src="pictures.chibi"
            alt="叉腰的 Q 版猫耳少女"
            width="440"
            height="698"
            loading="lazy"
            decoding="async"
          />
          <div v-else class="footer-description-wrapper" ref="viewerZone">
            <canvas ref="portal" class="portal" aria-hidden="true"></canvas>
            <img v-if="!viewerReady" class="actor-placeholder" :src="pictures.chibi"
              alt="叉腰的 Q 版猫耳少女" :style="{ opacity: scan }" />
            <component v-if="viewer" :is="viewer" :farewell="farewell" :scan="scan"
              :inert="!viewerReady" @ready="onViewerReady" @failed="onViewerFailed" />
            <button v-if="viewerFailed" type="button" class="actor-retry" @click="mountViewer">重新加载 3D 角色</button>
          </div>
        </div>

        <div class="footer-section">
          <h3>联系信息</h3>
          <div ref="contacts" class="contact-info">
            <p><Mail :size="16" class="inline-icon" /> 3258664928@qq.com</p>
            <p><Phone :size="16" class="inline-icon" /> +86 183 1686 5751</p>
            <p><MapPin :size="16" class="inline-icon" /> 中国，汕头市</p>
          </div>
          <div ref="social" class="footer-social">
            <a href="https://github.com/ContinueYN" class="social-icon" data-gleam>GitHub</a>
            <a href="https://blog.csdn.net" class="social-icon" data-gleam>CSDN</a>
            <a href="127.0.0.1" class="social-icon" data-gleam>Telegram</a>
          </div>
          <br>
          <h3>友情链接</h3>
          <div class="friend-links" ref="friendLinksRef">
            <div class="friend-links-track" ref="trackRef">
              <div v-for="n in trackCopies" :key="n" class="friend-links-group" :aria-hidden="n > 1 ? 'true' : undefined">
                <a v-for="link in links" :key="link.name" :href="link.url" class="friend-link"
                  target="_blank" rel="noopener" :tabindex="n > 1 ? -1 : undefined">{{ link.name }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2025 余诺个人作品集. 保留所有权利.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { pictures } from '@/utils/siteMedia'
import { ref, shallowRef, onMounted, onBeforeUnmount } from 'vue'
import { Mail, Phone, MapPin } from 'lucide-vue-next'
import { drawPortal, phase } from '@/utils/farewell'
import { setMotionStyle } from '@/utils/motionStyle'
import { mobileQuery } from '@/composables/useDevice'
import { preloadVrmModel } from '@/utils/vrmPreload'

// 只有桌面端渲染 viewerZone，接近视口时再初始化场景。
const isMobile = mobileQuery.matches
const viewerZone = ref(null)
const viewer = shallowRef(null)
const viewerReady = ref(false)
const viewerFailed = ref(false)
let mounting = false
let disposed = false
let viewerObserver = null

const root = ref(null)
const contacts = ref(null)
const social = ref(null)
const portal = ref(null)
const scan = ref(1)
const farewell = ref(false)
let actorRect = null
let layoutObserver = null

async function mountViewer() {
  if (isMobile || disposed || mounting || viewer.value) return
  mounting = true
  viewerFailed.value = false
  viewerObserver?.disconnect()
  try {
    // 等待包就绪后再占用 WebGL 上下文。与后台预取、快速直达共享同一份数据。
    const [mod] = await Promise.all([import('./VRoidViewer.vue'), preloadVrmModel()])
    if (!disposed) viewer.value = mod.default
  } catch (error) {
    if (!disposed) {
      console.warn('页脚角色暂时不可用', error)
      onViewerFailed()
    }
  } finally {
    mounting = false
  }
}

function onViewerFailed() {
  viewer.value = null
  viewerReady.value = false
  viewerFailed.value = true
}

function onViewerReady() {
  viewerReady.value = true
}

// 用实际页脚作终点，不复制模型、链接或联系信息。仅桌面首页驱动此方法。
function arrive(p, animated) {
  const el = root.value
  const moving = animated && p > 0 && p < 1
  el.classList.toggle('is-summoning', moving)
  const inert = animated && p < 1
  if (el.inert !== inert) el.inert = inert
  el.style.visibility = animated && p === 0 ? 'hidden' : ''
  scan.value = animated ? phase(p, 0.713, 0.914) : 1
  if (animated && p > 0 && !viewerFailed.value) void mountViewer()
  if (p === 1) farewell.value = true
  else if (p < 0.89) farewell.value = false
  if (!moving) {
    actorRect = null
    return
  }

  // 只在切换到固定布局或尺寸发生变化后重新取样。扫描带与联系栏都不改变落点。
  const actor = actorRect ??= viewerZone.value.getBoundingClientRect()
  if (p > 0.35) drawPortal(portal.value, p, actor.height)
  portal.value.style.visibility = p > 0.35 ? '' : 'hidden'
  setMotionStyle(el, '--scan', scan.value)
  setMotionStyle(el, '--pulse', Math.sin(Math.PI * scan.value))
  setMotionStyle(el, '--logo', phase(p, 0.889, 0.971))
  setMotionStyle(el, '--info', phase(p, 0.834, 0.912))
  setMotionStyle(el, '--friends', phase(p, 0.904, 0.982))
  setMotionStyle(el, '--credit', phase(p, 0.935, 1))
  setMotionStyle(el, '--line', phase(p, 0.93, 1))
  const rows = contacts.value.children
  for (let i = 0; i <= rows.length; i++) {
    setMotionStyle(rows[i] ?? social.value, '--show', phase(p, 0.85 + i * 0.017, 0.93 + i * 0.017))
  }
  return { x: actor.left + actor.width / 2, y: actor.top + actor.height * 0.935 }
}

defineExpose({ arrive })

// ===== 友情链接：无缝横向滚动 =====
const friendLinksRef = ref(null)
const trackRef = ref(null)
const trackCopies = ref(2)

const links = [
  { name: 'QQHamburger', url: 'https://qqhamburger.top' },
  { name: 'PresentBox', url: 'https://mypresentboxes.com' },
  { name: 'xrk', url: 'https://xrk-hhh.github.io/starlight/' },
  { name: 'Jizen', url: 'https://jizen-066.github.io/Jizen066/' },
  { name: 'DMW', url: 'https://chijysmile.github.io/duanmw01/' },
  { name: 'qikiil', url: 'https://qikiil.github.io/blog/' }
]

let linkObserver = null
const MARQUEE_SPEED = 45 // px/s

function setupMarquee() {
  const track = trackRef.value
  if (!track) return
  const group = track.querySelector('.friend-links-group')
  if (!group) return
  const groupW = group.getBoundingClientRect().width
  const containerW = track.parentElement ? track.parentElement.getBoundingClientRect().width : 0
  if (groupW <= 0 || containerW <= 0) return
  // 复制份数：保证任意滚动位置都有内容覆盖、右侧不露底
  trackCopies.value = Math.max(2, Math.ceil(containerW / groupW) + 1)
  track.style.setProperty('--link-width', `${groupW}px`)
  track.style.setProperty('--link-duration', `${groupW / MARQUEE_SPEED}s`)
}

function handleResize() {
  actorRect = null
  if (!layoutObserver) setupMarquee()
}

onMounted(() => {
  if (viewerZone.value) {
    viewerObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void mountViewer()
      }
    }, { rootMargin: root.value.classList.contains('story-footer') ? '200% 0px' : '400px 0px' })
    viewerObserver.observe(viewerZone.value)
  }

  const linksEl = friendLinksRef.value
  if (typeof ResizeObserver !== 'undefined') {
    layoutObserver = new ResizeObserver(() => {
      actorRect = null
      setupMarquee()
    })
    for (const el of [viewerZone.value, root.value, root.value.querySelector('.footer-content'),
      linksEl, linksEl.querySelector('.friend-links-group')]) {
      if (el) layoutObserver.observe(el)
    }
  } else setupMarquee()
  linkObserver = new IntersectionObserver(([entry]) => {
    linksEl.classList.toggle('is-visible', entry.isIntersecting)
  })
  linkObserver.observe(linksEl)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  disposed = true
  viewerObserver?.disconnect()
  viewerObserver = null

  layoutObserver?.disconnect()
  linkObserver?.disconnect()
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.footer {
  background: transparent;
  padding: 3rem 0 1rem;
  border-top: 1px solid var(--border-color);
  animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  align-items: start;
  /* 收窄并居中：让左右两个区域互相贴近 */
  max-width: 780px;
  margin-left: auto;
  margin-right: auto;
}

.footer-section {
  animation: fadeInUp 0.8s ease-out both;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-items: center;
}

.footer-section:nth-child(1) {
  animation-delay: 0.1s;
}

.footer-section:nth-child(2) {
  animation-delay: 0.2s;
}

.footer-section h3,
.footer-section h4 {
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.footer-logo {
  font-size: 1.5rem;
  font-weight: 700;
}

.footer-description-wrapper {
  position: relative;
  min-width: min(280px, 100%);
  height: 320px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  justify-content: center;
}

.actor-placeholder {
  position: absolute;
  width: 158px;
  max-height: 85%;
  object-fit: contain;
  pointer-events: none;
}
.actor-retry {
  position: absolute;
  bottom: 0;
  padding: .4rem .9rem;
  border-radius: 2rem;
  border: 1px solid var(--glass-border);
  background: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
}

.portal { display: none; }

.footer-social {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.social-icon {
  padding: 0.5rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
}

.social-icon:hover {
  color: var(--primary-color);
  transform: translateY(-5px) scale(1.1);
}

/* 友情链接：按一组链接的实际宽度匀速平移，隐藏时暂停。 */
.friend-links {
  position: relative;
  width: 100%;
  max-width: 400px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}

.friend-links-track {
  display: flex;
  width: max-content;
}

@keyframes link-slide {
  to { transform: translate3d(calc(-1 * var(--link-width)), 0, 0); }
}

@media (prefers-reduced-motion: no-preference) {
  .friend-links-track {
    animation: link-slide var(--link-duration, 0s) linear infinite paused;
  }
  .footer:not([inert]) .friend-links.is-visible:not(:hover):not(:focus-within) .friend-links-track {
    animation-play-state: running;
  }
}

.friend-links-group {
  display: flex;
  align-items: center;
}

.friend-link {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  padding: 0.35rem 0;
  margin-right: 1.6rem;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 1.05rem;
  font-weight: 500;
  transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.friend-link:hover {
  color: var(--primary-color);
  transform: translateY(-2px);
}

/* 系统开启"减少动态效果"时：停止自动滚动，改为手动横向滑动 */
@media (prefers-reduced-motion: reduce) {
  .friend-links {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }
}

.contact-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.contact-info p {
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.contact-info p:hover {
  transform: translateX(5px);
  color: var(--text-primary);
}

.inline-icon {
  color: var(--primary-color);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.contact-info p:hover .inline-icon {
  transform: scale(1.2);
}

.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
  text-align: center;
  color: var(--text-secondary);
  animation: fadeIn 1s ease-out 0.4s both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  @property --show { syntax: '*'; inherits: false; }

  .story-footer, .story-footer .footer-section, .story-footer .footer-bottom {
    animation: none;
  }
  .story-footer {
    padding: 0;
    min-height: 100vh;
    border: none;
    overflow-anchor: none;
  }
  .story-footer > .container {
    display: grid;
    align-content: center;
    min-height: 100vh;
    padding-block: 4rem 1rem;
    overflow: clip;
  }
  .story-footer .footer-content { width: 100%; }
  .story-footer .footer-description-wrapper { height: 320px; width: 100%; position: relative; }
  .is-summoning > .container { position: fixed; inset: 0 0 auto; pointer-events: none; }
  .is-summoning .portal {
    display: block;
    pointer-events: none;
    position: absolute;
    width: 490px;
    height: calc(100% + 170px);
    bottom: calc(6.5% - 86px);
    left: 50%;
    transform: translateX(-50%);
  }
  .is-summoning :deep(.vroid-viewer) { opacity: clamp(0, calc(var(--scan) * 40), 1); }
  .is-summoning .footer-description-wrapper::after {
    content: '';
    position: absolute;
    pointer-events: none;
    width: 72%;
    height: 3px;
    bottom: calc(100% * var(--scan) - 1.5px);
    opacity: var(--pulse);
    background: linear-gradient(90deg, transparent, #86ddff 22%, white 48% 52%, var(--accent-pink) 67%, #ffd88a 81%, transparent);
    filter: drop-shadow(0 0 4px #78caff) drop-shadow(0 0 9px #7cc4ff);
  }
  .is-summoning .footer-logo {
    opacity: var(--logo);
    transform: translateY(calc((1 - var(--logo)) * 36px));
  }
  .is-summoning .footer-section + .footer-section h3:first-child { opacity: var(--info); }
  .is-summoning .contact-info p, .is-summoning .footer-social {
    opacity: var(--show);
    clip-path: inset(0 calc((1 - var(--show)) * 100%) 0 0);
    transition: none;
  }
  .is-summoning .footer-section h3:nth-of-type(2), .is-summoning .friend-links {
    opacity: var(--friends);
    transform: translateY(calc((1 - var(--friends)) * 24px));
  }
  .is-summoning .footer-bottom { border-color: color-mix(in srgb, var(--border-color) calc(100% * var(--line)), transparent); }
  .is-summoning .footer-bottom p { opacity: var(--credit); }
}
@media (prefers-reduced-motion: no-preference) and (max-height: 620px) {
  .story-footer > .container { padding-block: 3.5rem 0.5rem; }
  .story-footer .footer-content, .story-footer .footer-description-wrapper { margin-bottom: 0; }
  .story-footer .footer-description-wrapper,
  .story-footer :deep(.vroid-viewer) { height: clamp(230px, 100vh - 190px, 320px); }
  .story-footer .footer-bottom { padding-top: 0.75rem; }
}

@media (max-width: 768px) {
  .footer-chibi {
    width: min(48vw, 176px);
    height: auto;
    filter: drop-shadow(0 8px 9px rgb(39 26 57 / 18%));
  }

  .footer-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
