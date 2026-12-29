<template>
  <main>
    <!-- 锚点留在文档流中，滚动条、头像进度环和导航都沿用真实页面位置。 -->
    <div id="home" ref="track" class="transition-track">
      <Hero ref="hero" />
    </div>
    <div id="about" ref="secondTrack" class="transition-track">
      <About ref="about" />
    </div>
    <div ref="thirdTrack" class="transition-track orbit-track">
      <Skills ref="skills" />
    </div>
    <div ref="fourthTrack" class="transition-track assembly-track">
      <Projects ref="projects" />
    </div>
    <Contact ref="contact" />
    <div ref="runway" class="tide-runway" aria-hidden="true"></div>
  </main>
  <Footer ref="footer" class="story-footer" />
  <canvas ref="curtain" class="story-loop" aria-hidden="true"></canvas>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { smoothstep } from '@/utils/heroShatter'
import { useScrollStage } from '@/composables/useStageScroll'
import { drawLoop } from '@/utils/storyLoop'
import Hero from './Hero.vue'
import About from './About.vue'
import Skills from './Skills.vue'
import Projects from './Projects.vue'
import Contact from './Contact.vue'
import Footer from './Footer.vue'

const footer = ref(null)
const runway = ref(null)

const track = ref(null)
const secondTrack = ref(null)
const thirdTrack = ref(null)
const fourthTrack = ref(null)
const contact = ref(null)
const skills = ref(null)
const projects = ref(null)
const hero = ref(null)
const about = ref(null)
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const range = (p, start, end) => Math.min(1, Math.max(0, (p - start) / (end - start)))
let aboutY = 0
let skillsY = 0
let projectsY = 0
let contactY = 0
let footerY = 0
let lastY = 0
let animated = motion.matches
let progress = 0
let target = 0
let frame = 0
let lastTime = 0

// 循环沿用页面两端的真实坐标。黑帷幕完全合上后才交换舞台和进度环。
const curtain = ref(null)
const blackout = 0.31
let loopP = null
const bottom = () => document.documentElement.scrollHeight - innerHeight
const homeSide = () => loopP === null ? window.scrollY <= 1 : loopP >= blackout
function renderLoop(p) {
  const canvas = curtain.value
  const layout = canvas.parentElement
  const wasHome = homeSide()
  loopP = p
  if (wasHome !== homeSide()) {
    cancelAnimationFrame(frame)
    frame = 0
    lastY = progress = target = homeSide() ? 0 : footerY
    render(progress)
  }
  // 实时背景先缩在虹膜里，再随镜头展开；不拷贝画布，星光、云层保持运动。
  const sky = document.querySelector('.particle-canvas')
  if (sky) sky.style.scale = p > 0.34 && p < 0.634
    ? String(0.28 + 0.72 * smoothstep(range(p, 0.484, 0.634))) : ''
  const flying = range(p, 0.714, 1)
  hero.value.replayIntro(flying)
  track.value.style.opacity = homeSide() && !flying ? '0' : ''
  if (p === 0 || p === 1) {
    loopP = null
    canvas.style.display = ''
    canvas.width = 0
    layout.inert = false
    layout.style.removeProperty('--loop-dock')
    return
  }
  if (!layout.inert) layout.inert = true
  layout.style.setProperty('--loop-dock', String(homeSide() ? smoothstep(range(p, 0.84, 0.99)) : 1))
  canvas.style.display = p < 0.73 ? 'block' : 'none'
  if (p < 0.73) drawLoop(canvas, p)
}

function cancelLoop() {
  if (loopP !== null && curtain.value) renderLoop(homeSide() ? 1 : 0)
}
useScrollStage({
  wrap: true,
  enabled: () => animated && (window.scrollY <= 1 || window.scrollY >= bottom() - 1),
  anchor: () => homeSide() ? 0 : bottom(),
  progress: () => loopP ?? (homeSide() ? 1 : 0),
  ready: () => progress === (homeSide() ? 0 : footerY),
  travel: () => Math.max(3420, innerHeight * 4),
  render: renderLoop,
  cancel: cancelLoop,
})

function renderHero(p, back) {
  const { cardRef: card, ghostRef: glass } = hero.value
  const scene = about.value.scene
  const arriving = motion.matches && p < 0.97
  const leaving = motion.matches && p > 0
  if (track.value.inert !== leaving) track.value.inert = leaving
  hero.value.setShatter(range(p, 0, 0.245))

  // 背板缩至主牌尺寸，先在画面内转 90°，再绕 Y 轴翻面。
  // 翻到侧面才切换两张真实材质，正反面用相同的透视和旋转中心。
  const angle = 180 * smoothstep(range(p, 0.385, 0.525))
  const front = angle < 90
  scene.classList.toggle('is-arriving', arriving && !front)
  // 停在交接帧时仍有约 3px 的牌边，不让画面空掉。
  const turn = front ? Math.min(angle, 89.5) : Math.max(angle, 90.5)
  track.value.style.visibility = front ? '' : 'hidden'
  glass.classList.toggle('is-turning', p > 0.16)
  glass.style.visibility = motion.matches && front ? 'visible' : 'hidden'
  scene.style.visibility = (arriving && front) || back ? 'hidden' : ''
  if (!arriving) return
  if (front) {
    glass.style.setProperty('--sheen', String(smoothstep(range(p, 0.08, 0.27))))
    if (p <= 0.245) {
      glass.style.transform = ''
      return
    }
    const rect = card.getBoundingClientRect()
    const poker = about.value.topCard
    const k = smoothstep(range(p, 0.245, 0.385))
    const dx = document.documentElement.clientWidth / 2 - rect.left - rect.width / 2
    const dy = window.innerHeight / 2 - rect.top - rect.height / 2
    const sx = 1 + k * (poker.offsetHeight / rect.width - 1)
    const sy = 1 + k * (poker.offsetWidth / rect.height - 1)
    glass.style.transform = `translate(${dx * k}px, ${dy * k}px) perspective(1200px) rotateY(${turn}deg) rotate(${90 * k}deg) scale(${sx}, ${sy})`
  } else {
    const tilt = smoothstep(range(p, 0.55, 0.695))
    about.value.dealCards(turn, tilt, range(p, 0.67, 0.94), range(p, 0.79, 0.97))
  }
}

// 各段共用真实滚动坐标。About 落位后留出一次滚轮的停顿，方便换牌和抽牌。
function render(y) {
  const scene = about.value.scene
  const home = range(y, 0, aboutY)
  const p = range(y, aboutY + 120, skillsY)
  const departing = p > 0
  // 标题稳定后立即开放交互，不要求滚轮恰好停在锚点那一像素。
  const inert = motion.matches && (home < 0.97 || departing)
  if (scene.inert !== inert) scene.inert = inert
  scene.classList.toggle('is-pinned', motion.matches)
  scene.classList.toggle('is-departing', departing)

  // 翻到侧边时交给真正的 Skills 舞台，左右两幅帷幕此时正好上下排列。
  const flip = 180 * smoothstep(range(p, 0.45, 0.65))
  const back = flip >= 90
  renderHero(home, back)
  const originY = departing && p < 0.32 ? about.value.titleCenter() : 0
  if (departing && !back) {
    const sweep = smoothstep(range(p, 0, 0.105))
    const split = smoothstep(range(p, 0.075, 0.15))
    about.value.cutTitle(originY, sweep, split, range(p, 0.15, 0.3))
    const tilt = 1 - smoothstep(range(p, 0.37, 0.45))
    about.value.poseCards(180 + Math.min(89.5, flip), tilt, 1 - range(p, 0.25, 0.37))
  }
  // Skills 先在自己的锚点完成融合，离开锚点后才使用真实滚动距离塌缩。
  const orbit = range(y, skillsY, projectsY)
  const assembly = motion.matches ? range(y, projectsY, contactY) : 0
  // 矮屏先滚完表单，额外留一次滚轮的停顿，再开始举杯倾倒。
  const offset = motion.matches ? Math.max(0, y - contactY) : 0
  const overflow = offset ? Math.max(0, contact.value.stage.offsetHeight - innerHeight) : 0
  const tide = motion.matches ? range(y, contactY + overflow + 120, footerY) : 0
  const destination = footer.value.arrive(tide, motion.matches)
  const card = contact.value.assemble(motion.matches ? assembly : 1, tide, Math.min(offset, overflow), destination)
  projects.value.arrive(motion.matches ? orbit : 1, assembly, card)
  skills.value.enter({
    orbit,
    active: motion.matches && y < skillsY,
    title: smoothstep(range(p, 0.095, 0.15)),
    spread: smoothstep(range(p, 0.17, 0.32)),
    originY,
    card: back ? about.value.topCard : null,
    turn: Math.max(90.5, flip) - 180,
    spin: 90 * (1 - smoothstep(range(p, 0.65, 0.77))),
    grow: smoothstep(range(p, 0.755, 0.91)),
    light: smoothstep(range(p, 0.9, 1)),
  })
}

// 平滑离散的滚轮步长，抵达 Skills 时让白光完成最后一段伸展。
function tick(now) {
  const dt = Math.max(0, now - lastTime)
  lastTime = now
  const delta = (target - progress) * (1 - Math.exp(-dt / 68))
  // 大步滚动也留出绕行和倒序落位的时间；正常滚轮仍跟随原本的缓动。
  const start = Math.min(progress, target)
  const limit = start >= contactY ? (footerY - contactY) * Math.min(dt, 64) / 2250
    : start >= projectsY ? (contactY - projectsY) * dt / 950
    : start >= skillsY ? (projectsY - skillsY) * dt / 750 : Infinity
  progress += Math.max(-limit, Math.min(limit, delta))
  if (Math.abs(target - progress) < (target === skillsY || target === projectsY || target === contactY || target === footerY ? 3 : 0.5)) progress = target
  render(progress)
  frame = progress === target ? 0 : requestAnimationFrame(tick)
}

// 浏览器缩放下 scrollY 可能是小数，锁滚动和转场须认同同一个落点。
function storyPosition() {
  if (Math.abs(lastY - skillsY) <= 1) return skillsY
  if (Math.abs(lastY - projectsY) <= 1) return projectsY
  if (Math.abs(lastY - contactY) <= 1) return contactY
  return lastY >= footerY - 1 ? footerY : Math.max(0, lastY)
}

function onScroll() {
  // 媒体查询切换时，浏览器可能在触发 change 之前把滚动位置截到新的文档末尾。
  if (animated !== motion.matches) return
  lastY = window.scrollY
  if (!animated || loopP !== null) return
  const next = storyPosition()
  if (target === next) return
  target = next
  const atAnchor = next === 0 || next === aboutY || (next === skillsY && progress < skillsY)
  // 导航直达时不强制回放途中经过的所有舞台。
  if ((lastY > contactY + 1 && progress < projectsY) || (atAnchor && Math.abs(next - progress) > aboutY / 4)) {
    cancelAnimationFrame(frame)
    frame = 0
    progress = target
    render(progress)
  } else if (!frame) {
    // 离开锚点的首帧就固定舞台，避免原页面先随原生滚动偏移一帧。
    if (progress === skillsY || progress === projectsY || progress === contactY || progress === footerY) {
      progress += Math.sign(target - progress) * Math.min(1, Math.abs(target - progress))
      render(progress)
    }
    lastTime = performance.now()
    frame = requestAnimationFrame(tick)
  }
}

function measure() {
  cancelAnimationFrame(frame)
  frame = 0
  const resizing = animated && motion.matches && projectsY > skillsY
  const offset = lastY - contactY
  const tide = resizing ? range(lastY, contactY, footerY) : 0
  const inAssembly = resizing && lastY >= projectsY - 1
  const assembly = resizing ? range(lastY, projectsY, contactY) : 0
  const orbit = resizing ? range(lastY, skillsY, projectsY) : 0
  const inOrbit = resizing && lastY >= skillsY - 1
  aboutY = track.value.offsetHeight
  const orbitTrack = thirdTrack.value.getBoundingClientRect()
  skillsY = orbitTrack.top + window.scrollY
  projectsY = skillsY + orbitTrack.height
  contactY = projectsY + fourthTrack.value.getBoundingClientRect().height
  footerY = contactY + innerHeight + runway.value.offsetHeight
  // 缩放时保留轨道相位，也不要把锁在任一端的舞台挪离锚点。
  if (inOrbit) {
    const top = offset >= -1 ? contactY + tide * (footerY - contactY)
      : inAssembly ? projectsY + assembly * (contactY - projectsY)
      : skillsY + orbit * (projectsY - skillsY)
    if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: 'instant' })
  }
  animated = motion.matches
  lastY = window.scrollY
  target = progress = animated ? storyPosition() : 0
  render(progress)
  if (loopP !== null && animated) renderLoop(loopP)
}

// 切换「减少动态效果」时保留后续区块相对视口的位置，转场中则落在较近的一页。
function onMotionChange() {
  cancelLoop()
  const y = lastY
  const aboutTop = track.value.offsetHeight
  const skillsTop = aboutTop + secondTrack.value.offsetHeight
  const end = skillsTop + thirdTrack.value.offsetHeight
  const contactTop = end + fourthTrack.value.offsetHeight
  let top = y
  if (y >= contactY) {
    const toFooter = motion.matches ? y - contactY >= contact.value.stage.offsetHeight * 0.75 : y >= (contactY + footerY) / 2
    top = contactTop + (toFooter ? (motion.matches ? innerHeight + runway.value.offsetHeight : contact.value.stage.offsetHeight) : 0)
  }
  else if (y >= projectsY) top = y < (projectsY + contactY) / 2 ? end : contactTop
  else if (y >= skillsY) top = y < (skillsY + projectsY) / 2 ? skillsTop : end
  else if (y >= aboutY) top = y < (aboutY + skillsY) / 2 ? aboutTop : skillsTop
  else if (!motion.matches) top = y < 0.455 * aboutY ? 0 : aboutTop
  window.scrollTo({ top, behavior: 'instant' })
  measure()
}

onMounted(() => {
  // 先让桌面布局完成首次锚点定位，直达 About 时不先画一帧 Hero。
  nextTick(() => { if (track.value) measure() })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  motion.addEventListener('change', onMotionChange)
})
onBeforeUnmount(() => {
  cancelLoop()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measure)
  motion.removeEventListener('change', onMotionChange)
})
</script>

<style scoped>
.story-loop {
  display: none;
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 8000;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .transition-track {
    height: max(200vh, 1440px);
    overflow-anchor: none;
  }

  .tide-runway { height: max(145vh, 1240px); overflow-anchor: none; }

  .assembly-track {
    height: max(250vh, 1900px);
  }

  .orbit-track {
    height: max(230vh, 1800px);
  }

  .transition-track > .about,
  .transition-track > .hero {
    position: fixed;
    inset: 0;
    height: 100vh;
  }
}
</style>
