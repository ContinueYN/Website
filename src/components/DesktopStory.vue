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
  <canvas ref="sand" class="story-sand" aria-hidden="true" hidden></canvas>
  <canvas ref="curtain" class="story-loop" aria-hidden="true"></canvas>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { smoothstep } from '@/utils/heroShatter'
import { useStageScroll } from '@/composables/useStageScroll'
import { drawLoop } from '@/utils/storyLoop'
import { storySand } from '@/utils/storySand'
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
const sand = ref(null)
let paintSand
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const range = (p, start, end) => Math.min(1, Math.max(0, (p - start) / (end - start)))
let aboutY = 0
let skillsY = 0
let projectsY = 0
let skillsEnd = 0
let projectsEnd = 0
let skillsTravel = 0
let projectsTravel = 0
let anchors = []
let hold = 0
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
let headerEl = null
let loopW = 0
let loopH = 0
const bottom = () => document.documentElement.scrollHeight - innerHeight
const homeSide = () => loopP === null ? window.scrollY <= 1 : loopP >= blackout
function renderLoop(p) {
  const canvas = curtain.value
  const layout = canvas.parentElement
  const header = headerEl?.isConnected ? headerEl : (headerEl = document.querySelector('.header'))
  const wasHome = homeSide()
  loopP = p
  if (wasHome !== homeSide()) {
    cancelAnimationFrame(frame)
    frame = 0
    window.scrollTo({ top: homeSide() ? 0 : bottom(), behavior: 'instant' })
    lastY = window.scrollY
    progress = target = homeSide() ? 0 : footerY
    render(progress)
  }
  // 实时背景先缩在虹膜里，再随镜头展开；不拷贝画布，星光、云层保持运动。
  const sky = document.querySelector('.particle-canvas')
  if (sky) sky.style.scale = p > 0.34 && p < 0.634
    ? String(0.28 + 0.72 * smoothstep(range(p, 0.484, 0.634))) : ''
  const flying = range(p, 0.714, 1)
  hero.value.replayIntro(flying)
  const trackOpacity = homeSide() && !flying ? '0' : ''
  if (track.value.style.opacity !== trackOpacity) track.value.style.opacity = trackOpacity
  if (p === 0 || p === 1) {
    loopP = null
    canvas.style.display = ''
    canvas.width = 0
    loopW = loopH = 0
    layout.inert = false
    if (header?.style.getPropertyValue('--loop-dock')) header.style.removeProperty('--loop-dock')
    return
  }
  if (!layout.inert) layout.inert = true
  if (header) {
    const dock = String(homeSide() ? smoothstep(range(p, 0.84, 0.99)) : 1)
    if (header.style.getPropertyValue('--loop-dock') !== dock) header.style.setProperty('--loop-dock', dock)
  }
  const showCanvas = p < 0.73
  const display = showCanvas ? 'block' : 'none'
  if (canvas.style.display !== display) canvas.style.display = display
  if (showCanvas) {
    // 画布是 fixed 铺满视口；进入循环时量一次，缩放窗口后再由 measure 清空重测。
    if (!loopW || !loopH) {
      loopW = canvas.clientWidth
      loopH = canvas.clientHeight
    }
    if (loopW && loopH) drawLoop(canvas, p, loopW, loopH)
  }
}

function cancelLoop() {
  if (loopP !== null && curtain.value) renderLoop(homeSide() ? 1 : 0)
}

// 两段都沿用真实滚动轴和原动画曲线。滚轮只决定进入哪一段，不决定播放速度。
const dealStart = 0.67
let cues = []
let playing = null
let lastGesture = -Infinity
let gestureDirection = 0
let entryFrame = 0
let entryVisibleAt = -Infinity
function cancelAdvance() {
  cancelAnimationFrame(entryFrame)
  entryFrame = 0
  entryVisibleAt = -Infinity
  lastGesture = -Infinity
  if (!playing) return
  playing = null
  cancelAnimationFrame(frame)
  frame = 0
}

function advance(dy, fresh, source, y = window.scrollY) {
  if (!dy || loopP !== null || resizeFrame || !animated) return false
  const now = performance.now()
  const dir = Math.sign(dy)
  // 吞掉连滚和触控板的同向惯性，避免完成瞬间冲进下一幕。
  const settling = entryFrame || (source === 'wheel' && now - entryVisibleAt < 200)
  if (playing || (dir === gestureDirection && (settling || (!fresh && now - lastGesture < 180)))) {
    lastGesture = now
    return true
  }
  // 一次输入可能跨过两段，按滚动方向只接管沿途遇到的第一段。
  const cue = dir > 0
    ? cues.find(({ start, end }) => y < end - 1 && y + dy >= start - 1)
    : cues.findLast(({ start, end }) => y > start + 1 && y + dy <= end + 1)
  if (!cue) return false
  gestureDirection = dir
  lastGesture = now
  // 到达边界只提交起始帧。丢弃这次输入的余量，下一次独立手势才允许播放。
  const entry = dir > 0 ? cue.start : cue.end
  if ((entry - y) * dir > 1 || (!fresh && Math.abs(y - entry) <= 1)) {
    cancelAnimationFrame(frame)
    frame = 0
    progress = target = entry
    window.scrollTo({ top: entry, behavior: 'instant' })
    lastY = window.scrollY
    render(entry)
    // 大步跳转可能同时唤醒多个画布，等首帧提交后再接受下一轮输入。
    cancelAnimationFrame(entryFrame)
    entryFrame = requestAnimationFrame(() => {
      entryFrame = requestAnimationFrame(() => {
        entryFrame = 0
        entryVisibleAt = performance.now()
      })
    })
    return true
  }
  playCue(cue, dir, now)
  return true
}

function playCue(cue, dir, now) {
  const entry = dir > 0 ? cue.start : cue.end
  const exit = dir > 0 ? cue.end : cue.start
  playing = { index: cues.indexOf(cue), entry, exit, dir, speed: (cue.end - cue.start) / cue.ms }
  lastTime = now
  if (!frame) frame = requestAnimationFrame(tick)
}

const input = useStageScroll({
  enabled: () => animated && motion.matches,
  // 边界停稳后，下一次向外的手势才进入首尾循环。
  edge: () => {
    if (lastY <= 1 && progress === 0) return 1
    if (progress === footerY && lastY >= bottom() - 1) return 0
    return null
  },
  deck: () => lastY >= projectsY - 1 && lastY <= projectsEnd + 1
    ? { start: projectsY + hold, end: projectsEnd - hold } : null,
  renderLoop,
  cancelLoop,
  advance,
  cancelAdvance,
})

function renderHero(p, back, angle) {
  const { cardRef: card, ghostRef: glass } = hero.value
  const scene = about.value.scene
  const arriving = motion.matches && p < 0.97
  const leaving = motion.matches && p > 0
  if (track.value.inert !== leaving) track.value.inert = leaving
  hero.value.setShatter(range(p, 0, 0.245))

  // 背板缩至主牌尺寸，先在画面内转 90°，再绕 Y 轴翻面。
  // 翻到侧面才切换两张真实材质，正反面用相同的透视和旋转中心。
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
    if (!cardOrigin) {
      const rect = card.getBoundingClientRect()
      const poker = about.value.topCard
      cardOrigin = {
        dx: document.documentElement.clientWidth / 2 - rect.left - rect.width / 2,
        dy: window.innerHeight / 2 - rect.top - rect.height / 2,
        sx: poker.offsetHeight / rect.width,
        sy: poker.offsetWidth / rect.height,
      }
    }
    const { dx, dy } = cardOrigin
    const k = smoothstep(range(p, 0.245, 0.385))
    const sx = 1 + k * (cardOrigin.sx - 1)
    const sy = 1 + k * (cardOrigin.sy - 1)
    glass.style.transform = `translate(${dx * k}px, ${dy * k}px) perspective(1200px) rotateY(${turn}deg) rotate(${90 * k}deg) scale(${sx}, ${sy})`
  } else {
    const tilt = smoothstep(range(p, 0.55, 0.695))
    about.value.dealCards(turn, tilt, range(p, dealStart, 0.94), range(p, 0.79, 0.97))
  }
}

// 每段从同一条真实滚动轴取样。只在值变化时让对应组件读写布局，跳转与倒放也会补齐首尾帧。
let previous = {}
let cardOrigin = null
let titleSource = null
let overflow = 0
function render(y) {
  const home = range(y, 0, aboutY)
  const p = range(y, aboutY + 120, skillsY)
  const opening = animated ? range(y, skillsY, skillsEnd - hold) : 1
  const orbit = animated ? range(y, skillsEnd, projectsY) : 0
  const slide = animated ? range(y, projectsY + hold, projectsEnd - hold) : 0
  const assembly = animated ? range(y, projectsEnd, contactY) : 0
  const offset = Math.min(overflow, Math.max(0, y - contactY))
  const tide = animated ? range(y, contactY + overflow + 120, footerY) : 0

  const heroAngle = 180 * smoothstep(range(home, 0.385, 0.525))
  const flip = 180 * smoothstep(range(p, 0.45, 0.65))
  const back = flip >= 90
  if (previous.home !== home || previous.p !== p) {
    const scene = about.value.scene
    const departing = p > 0
    const inert = animated && (home < 0.97 || departing)
    if (scene.inert !== inert) scene.inert = inert
    scene.classList.toggle('is-pinned', animated)
    scene.classList.toggle('is-departing', departing)
    if (previous.home !== home || previous.back !== back) renderHero(home, back, heroAngle)
    if (departing && !back) {
      titleSource ??= about.value.titleSource()
      const sweep = smoothstep(range(p, 0, 0.105))
      const split = smoothstep(range(p, 0.075, 0.15))
      about.value.cutTitle(titleSource.y, sweep, split, range(p, 0.15, 0.3))
      const tilt = 1 - smoothstep(range(p, 0.37, 0.45))
      about.value.poseCards(180 + Math.min(89.5, flip), tilt, 1 - range(p, 0.25, 0.37))
    }
  }
  if (previous.p !== p || previous.orbit !== orbit) {
    skills.value.enter({
      orbit,
      active: animated && y < skillsY,
      // 切线扫完即从切口出砂，在翻牌前凝成左右两组字。
      title: range(p, 0.105, 0.495),
      titleSource,
      card: back ? about.value.topCard : null,
      turn: Math.max(90.5, flip) - 180,
      spin: 90 * (1 - smoothstep(range(p, 0.65, 0.77))),
      grow: smoothstep(range(p, 0.755, 0.91)),
      light: smoothstep(range(p, 0.9, 1)),
    })
  }
  if (animated && previous.opening !== opening) skills.value.renderScene(opening)
  if (previous.slide !== slide) projects.value.slide(slide)

  const updateFoot = previous.tide !== tide || (tide > 0 && tide < 1 && previous.offset !== offset)
  const destination = updateFoot ? footer.value.arrive(tide, animated) : undefined
  let card
  if (previous.assembly !== assembly || previous.tide !== tide || previous.offset !== offset) {
    card = contact.value.assemble(animated ? assembly : 1, tide, offset, destination)
  }
  if (previous.assembly !== assembly || previous.orbit !== orbit) {
    projects.value.arrive(animated ? orbit : 1, assembly, card)
  }
  // 全屏流沙只在黑洞收缩和托杯时使用。
  if (previous.orbit !== orbit || previous.tide !== tide) paintSand?.(animated, orbit, tide)
  previous = { home, p, back, opening, orbit, slide, assembly, offset, tide }
}

// 按时间常数平滑离散滚轮。大步滚动缩短跟随时间，避免反向后还在回放旧位置。
function tick(now) {
  const dt = Math.min(48, Math.max(1, now - lastTime))
  lastTime = now
  if (playing) {
    const { entry, exit, dir, speed } = playing
    const approach = (entry - progress) * dir
    // 追上尚在平滑滚动的前半段，再以固定时间步长通过展开或注水区间。
    if (approach > 0) {
      progress += dir * Math.min(approach, Math.max(speed * dt, approach * (1 - Math.exp(-dt / 36))))
    } else if ((exit - progress) * dir <= speed * dt) {
      progress = exit
      playing = null
    } else {
      progress += dir * speed * dt
    }
    target = progress
    window.scrollTo({ top: progress, behavior: 'instant' })
    lastY = window.scrollY
    render(progress)
    frame = playing ? requestAnimationFrame(tick) : 0
    if (!frame) input.sync()
    return
  }
  const gap = target - progress
  const distance = Math.abs(gap)
  const instant = distance > innerHeight * 1.25
  const tau = 54 - 32 * smoothstep(range(distance, 100, Math.max(400, innerHeight)))
  progress = instant || distance < 0.5 ? target : progress + gap * (1 - Math.exp(-dt / tau))
  render(progress)
  frame = progress === target ? 0 : requestAnimationFrame(tick)
  if (!frame) input.sync()
}

function storyPosition() {
  // 浏览器缩放后，scrollY 和布局坐标可能相差不到一个像素。
  for (const anchor of anchors) if (Math.abs(lastY - anchor) <= 1) return anchor
  for (const cue of cues) if (Math.abs(lastY - cue.start) <= 1) return cue.start
  return Math.min(footerY, Math.max(0, lastY))
}

function onScroll() {
  if (animated !== motion.matches || (resizeFrame && playing)) return
  // 自己写入的滚动位置会被浏览器取整，保留未取整的动画进度。
  if (lastY === window.scrollY) return
  if (input.nativeScrolling() && advance(window.scrollY - lastY, false, 'native', lastY)) {
    // 触屏惯性、按键平滑滚动或不可取消的滚轮事件可能已写入原生位置。
    if (window.scrollY !== lastY) window.scrollTo({ top: lastY, behavior: 'instant' })
    return
  }
  if (playing) cancelAdvance()
  lastY = window.scrollY
  if (!animated || !anchors.length) return
  input.sync()
  if (loopP !== null) return
  const next = storyPosition()
  if (target === next) return
  target = next
  if (!frame) {
    // scroll 事件在本帧 rAF 前触发，先给首帧一个正常步长，避免每次起滚停顿一帧。
    lastTime = performance.now() - 12
    frame = requestAnimationFrame(tick)
  }
}

// 横移的真实距离取首尾两张卡片的中心间距，两端各留一点距离供用户阅读。
function sizeTracks() {
  if (!motion.matches) return
  hold = Math.min(210, Math.max(140, innerHeight * 0.2))
  skillsTravel = Math.max(1200, innerHeight * 1.6) + hold
  projectsTravel = Math.max(1, projects.value.travel()) + hold * 2
  thirdTrack.value.style.setProperty('--travel', `${skillsTravel}px`)
  fourthTrack.value.style.setProperty('--travel', `${projectsTravel}px`)
}

function measure() {
  cancelAnimationFrame(frame)
  frame = 0
  const before = anchors
  const switching = animated !== motion.matches
  const y = animated ? storyPosition() : lastY
  const wasAnimated = animated
  animated = motion.matches
  sizeTracks()
  const scrollY = window.scrollY
  aboutY = secondTrack.value.getBoundingClientRect().top + scrollY
  skillsY = thirdTrack.value.getBoundingClientRect().top + scrollY
  projectsY = fourthTrack.value.getBoundingClientRect().top + scrollY
  contactY = contact.value.stage.parentElement.getBoundingClientRect().top + scrollY
  skillsEnd = skillsY + skillsTravel
  projectsEnd = projectsY + projectsTravel
  cues = animated ? [
    { start: aboutY * dealStart, end: aboutY, ms: 1250 },
    { start: projectsEnd + (contactY - projectsEnd) * contact.value.fillStart, end: contactY, ms: 1650 },
  ] : []
  footerY = animated ? contactY + innerHeight + runway.value.offsetHeight
    : runway.value.getBoundingClientRect().top + scrollY
  overflow = animated ? Math.max(0, contact.value.stage.offsetHeight - innerHeight) : 0
  anchors = animated
    ? [0, aboutY, skillsY, skillsEnd, projectsY, projectsEnd, contactY, footerY]
    : [0, aboutY, skillsY, projectsY, contactY, footerY]

  if (before.length && (switching || animated)) {
    // 缩放保持当前段的比例。运动偏好切换时，落在相邻的实际内容区块。
    const section = Math.max(0, before.findLastIndex(top => top <= y + 1))
    let top
    if (switching) {
      const ratio = range(y, before[section], before[section + 1] ?? Infinity)
      const sectionMap = wasAnimated ? [0, 1, 2, 2, 3, 3, 4, 5] : [0, 1, 2, 4, 6, 7]
      const idx = wasAnimated && ratio > 0.5 ? section + 1 : section
      top = anchors[sectionMap[idx]]
    } else if (section === before.length - 1) {
      top = footerY + Math.max(0, y - before[section])
    } else {
      const ratio = range(y, before[section], before[section + 1])
      top = anchors[section] + ratio * (anchors[section + 1] - anchors[section])
    }
    if (Math.abs(scrollY - top) > 1) window.scrollTo({ top, behavior: 'instant' })
  }
  cardOrigin = titleSource = null
  about.value.resetDealLayout()
  skills.value.resetEntryLayout()
  previous = {}
  lastY = window.scrollY
  target = progress = animated ? storyPosition() : 0
  render(progress)
  // 尺寸变化后从同一段的相对位置继续，不能沿用旧视口的像素终点。
  if (playing && animated) playCue(cues[playing.index], playing.dir, lastTime)
  if (loopP !== null && animated) {
    loopW = loopH = 0
    renderLoop(loopP)
  }
  input.sync()
}

let resizeFrame = 0
let cardObserver
function onResize() {
  if (playing) {
    cancelAnimationFrame(frame)
    frame = 0
  }
  // 滚动回调也可能已经排入下一帧，先使上次布局的尺寸失效。
  about.value.resetDealLayout()
  skills.value.resetEntryLayout()
  if (!resizeFrame) resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0
    measure()
  })
}

function onMotionChange() {
  input.reset()
  onResize()
}

onMounted(() => {
  paintSand = storySand(sand.value, {
    stage: skills.value.sectionRef.querySelector('.curtain-stage'),
    layoutRevision: skills.value.layoutRevision,
    cupPose: contact.value.cupPose,
  })
  // 在 DesktopLayout 首次定位导航锚点前为两段交互分配真实高度。
  sizeTracks()
  nextTick(() => { if (track.value) measure() })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  motion.addEventListener('change', onMotionChange)
  if (typeof ResizeObserver !== 'undefined') {
    // 输入框展开会改变矮屏表单高度，不在滚动热路径中强制布局。
    cardObserver = new ResizeObserver(() => {
      if (!animated || !contact.value) return
      const next = Math.max(0, contact.value.stage.offsetHeight - innerHeight)
      if (overflow === next) return
      overflow = next
      if (progress >= contactY && !frame && !resizeFrame) render(progress)
    })
    cardObserver.observe(contact.value.stage)
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(entryFrame)
  paintSand?.dispose()
  paintSand = undefined
  cancelLoop()
  cardObserver?.disconnect()
  cancelAnimationFrame(frame)
  cancelAnimationFrame(resizeFrame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  motion.removeEventListener('change', onMotionChange)
})
</script>

<style scoped>
.story-sand {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
  z-index: 2200;
}

.story-sand[hidden] { display: none; }

@media (prefers-reduced-motion: reduce) {
  .story-sand { display: none; }
}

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
    height: calc(max(250vh, 1900px) + var(--travel, 0px));
  }

  .orbit-track {
    height: calc(max(230vh, 1800px) + var(--travel, 0px));
  }

  .transition-track > .about,
  .transition-track > .hero {
    position: fixed;
    inset: 0;
    height: 100vh;
  }
}
</style>
