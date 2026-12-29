import { inject, onBeforeUnmount, onMounted, provide, type InjectionKey } from 'vue'
import { useRouter } from 'vue-router'

interface Stage {
  anchor: () => number
  travel: () => number
  progress: () => number
  render: (progress: number) => void
  enabled?: () => boolean
  ready?: () => boolean
  horizontalSection?: string
  // 首尾连接段只接收已停在边界的输入，黑场时切换真实锚点。
  wrap?: boolean
  cancel?: () => void
}

const stagesKey: InjectionKey<Set<Stage>> = Symbol('scroll stages')

export function useScrollStage(stage: Stage) {
  const stages = inject(stagesKey, null)
  if (!stages) return // 移动端没有桌面滚动控制器
  onMounted(() => stages.add(stage))
  onBeforeUnmount(() => stages.delete(stage))
}

// 连滚时最多预存约一张卡片的位移，掉帧时也不能一帧跨过整张卡片。
const maxLeadPx = 420
const maxSpeedPx = 2400
const clamp01 = (n: number) => Math.max(0, Math.min(1, n))
const scrollToY = (top: number) => window.scrollTo({ top, behavior: 'instant' })
const interactive = (target: EventTarget | null) =>
  target instanceof Element && target.closest('a, button, input, textarea, select, [contenteditable], [role="button"]')

// Skills、Projects 与首尾循环共用一份输入和一把锁。只消费到达舞台之后的滚动量，
// 不增加文档高度；到达首尾的最后一帧才归还原生滚动。
export function provideStageScroll() {
  const stages = new Set<Stage>()
  provide(stagesKey, stages)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let reducedMode = reduced.matches
  let active: Stage | null = null
  let navigatingTo: string | undefined
  let target = 0
  let travel = 0
  let previousOverflow = ''
  let lastY = window.scrollY
  let lastInput = -Infinity
  let frame = 0
  let lastTime = 0
  let touchY: number | null = null
  let auto: { origin: number; y: number } | null = null

  function release() {
    if (!active) return
    active = null
    document.documentElement.style.overflow = previousOverflow
  }

  function requestTick() {
    if (frame) return
    lastTime = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function tick(now: number) {
    const dt = Math.max(0, (now - lastTime) / 1000)
    lastTime = now
    if (auto) {
      const offset = auto.y - auto.origin
      const power = clamp01((Math.abs(offset) - 16) / 220)
      scrollManually(Math.sign(offset) * power * power * 2600 * Math.min(dt, 0.05))
    }
    // 到达锚点的滚轮余量照常记录，等前一段转场真正落位才开始消费。
    if (active && active.progress() !== target && active.ready?.() !== false) {
      const current = active.progress()
      const distance = target - current
      const eased = Math.abs(distance) * (1 - Math.exp(-dt * 14))
      const step = active.horizontalSection || active.wrap ? Math.min(eased, maxSpeedPx * Math.min(dt, 0.05) / travel) : eased
      const next = current + Math.sign(distance) * step
      active.render(reduced.matches || Math.abs(target - next) * travel < 0.5 ? target : next)
    }
    // 换端是一次定位，不是反方向的滚轮输入，不能重新触发中间的卡片锁。
    if (active?.wrap && Math.abs(active.anchor() - window.scrollY) > 1) {
      scrollToY(active.anchor())
      lastY = window.scrollY
      for (const stage of stages) {
        if (stage.horizontalSection) stage.render(lastY > stage.anchor() ? 1 : 0)
      }
    }
    if (active && active.progress() === target && (target === 0 || target === 1)) release()
    frame = auto || (active && active.progress() !== target) ? requestAnimationFrame(tick) : 0
  }

  function advance(delta: number, byKey: boolean) {
    if ((active?.horizontalSection || active?.wrap) && !byKey) {
      // 相对屏幕上实际显示的位置限幅；反向滚动先丢掉尚未播放的惯性。
      const current = active.progress()
      const pending = (target - current) * travel
      const lead = pending * delta < 0 ? delta : pending + delta
      target = clamp01(current + Math.max(-maxLeadPx, Math.min(maxLeadPx, lead)) / travel)
    } else {
      target = clamp01(target + delta / travel)
    }
    requestTick()
  }

  // 按滚动方向选最近的舞台，大幅滚动或 Home/End 也只会命中一个。
  function consume(dy: number, y = window.scrollY, input: 'vertical' | 'horizontal' | 'key' | 'jump' = 'vertical') {
    const horizontal = input === 'horizontal'
    const byKey = input === 'key' || input === 'jump'
    if (!dy || !stages.size || document.body.style.overflow === 'hidden') return false
    navigatingTo = undefined
    if (active) {
      if (horizontal && !active.horizontalSection) return false
      advance(dy, byKey)
      return true
    }
    const dir = Math.sign(dy)
    let nearest: Stage | null = null
    let distance = Infinity
    for (const stage of stages) {
      if (stage.enabled?.() === false || (horizontal && !stage.horizontalSection)) continue
      const gap = (Math.round(stage.anchor()) - y) * dir
      if (stage.wrap && (Math.abs(gap) > 1 || input === 'jump')) continue
      // 原生惯性或布局取整可能让页面已经越过起点少许，允许下一次输入接回轨道。
      const tolerance = stage.horizontalSection ? 48 : 1
      if (gap < -tolerance || gap > (horizontal ? 1 : Math.abs(dy)) || gap >= distance) continue
      if (stage.progress() === (dir > 0 ? 1 : 0) || stage.travel() <= 0) continue
      nearest = stage
      distance = gap
    }
    if (!nearest) return false
    enterStage(nearest, dy - dir * Math.max(0, distance), byKey)
    return true
  }

  function enterStage(stage: Stage, delta: number, byKey: boolean) {
    scrollToY(stage.anchor())
    // 记录浏览器取整后的落点，回正产生的 scroll 事件不是新的反向输入。
    lastY = window.scrollY
    // 进场惯性只送到 Projects 锚点，01 落稳后下一次输入才开始横移。
    if (stage.horizontalSection && delta >= 0 && !byKey && stage.ready?.() === false) return
    active = stage
    travel = stage.travel()
    target = stage.progress()
    previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    advance(delta, byKey)
  }

  function onScroll(event: Event) {
    // 动效模式改变会先压缩文档高度。忽略这次临时滚动，避免误判 Projects 已离屏。
    if (reducedMode !== reduced.matches) return
    const from = lastY
    lastY = window.scrollY
    if (active) {
      const anchor = active.anchor()
      if (Math.abs(lastY - anchor) > 1) {
        scrollToY(anchor)
        lastY = window.scrollY
      }
      return
    }
    const scrolling = event.type === 'scroll'
    if (scrolling && !navigatingTo && performance.now() - lastInput < 320 && consume(lastY - from, from)) return
    for (const stage of stages) {
      if (!stage.horizontalSection || stage.horizontalSection === navigatingTo) continue
      const anchor = stage.anchor()
      const gap = anchor - lastY
      const offscreen = Math.abs(gap) >= window.innerHeight - 1
      // 原生惯性可能晚于滚轮事件几百毫秒。按实际越界判断，不能把一次小幅
      // 下滑当成已经看完 08；从 Contact 回来同理。跨页直达不拦截。
      if (scrolling && !navigatingTo && (!offscreen || Math.abs(from - anchor) < window.innerHeight)) {
        const forward = gap < -1 && from <= anchor + 1 && stage.progress() < 1
        const backward = gap > 1 && from >= anchor - 1 && stage.progress() > 0
        if ((forward || backward) && stage.travel() > 0) {
          enterStage(stage, -gap, false)
          return
        }
      }
      // 只有显式导航或已离屏时才允许直接定位到首尾卡片。
      const skipToContact = navigatingTo && !reducedMode && gap < -1 && scrolling
      if (!offscreen && !skipToContact) continue
      const side = gap > 0 ? 0 : 1
      if (stage.progress() !== side) stage.render(side)
    }
  }

  function onWheel(e: WheelEvent) {
    if (e.ctrlKey || e.defaultPrevented) return
    auto = null
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
    lastInput = performance.now()
    if (!e.cancelable) return // 由 onScroll 接管无法取消的原生惯性
    const delta = (horizontal ? e.deltaX : e.deltaY) * unit
    if (consume(delta, window.scrollY, horizontal ? 'horizontal' : 'vertical')) e.preventDefault()
  }

  function onKey(e: KeyboardEvent) {
    auto = null
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    const jump = e.key === 'Home' || e.key === 'End'
    if (active?.wrap && (e.key === 'Escape' || jump)) {
      active.cancel?.()
      release()
      if (e.key === 'Escape') return
    }
    const el = e.target
    if (el instanceof HTMLElement && (el.isContentEditable || el.matches('input, textarea, select'))) return
    if (e.key === ' ' && interactive(el)) return
    const page = window.innerHeight * 0.85
    const deltas: Record<string, number> = {
      ArrowDown: 96, ArrowUp: -96, PageDown: page, PageUp: -page,
      ' ': e.shiftKey ? -page : page, Home: -1e7, End: 1e7,
    }
    const dy = deltas[e.key]
    if (!dy) return
    lastInput = performance.now()
    if (consume(dy, window.scrollY, jump ? 'jump' : 'key')) e.preventDefault()
  }

  // 中键自动滚动及触屏的纵向位移手动交接，避免与原生惯性争夺滚动位置。
  function scrollManually(dy: number) {
    if (document.body.style.overflow === 'hidden') return
    if (dy && !consume(dy)) scrollToY(window.scrollY + dy)
  }

  function onMouseDown(e: MouseEvent) {
    const wasAuto = auto !== null
    auto = null
    if (e.button !== 1 || interactive(e.target) || !stages.size || document.body.style.overflow === 'hidden') return
    e.preventDefault()
    if (!wasAuto) {
      auto = { origin: e.clientY, y: e.clientY }
      requestTick()
    }
  }
  function onAuxClick(e: MouseEvent) {
    if (e.button === 1 && stages.size && !interactive(e.target)) e.preventDefault()
  }
  function onMouseMove(e: MouseEvent) { if (auto) auto.y = e.clientY }
  function stopAuto() { auto = null }
  function onTouchStart(e: TouchEvent) {
    auto = null
    touchY = stages.size && e.touches.length === 1 ? e.touches[0]!.clientY : null
  }
  function onTouchEnd() { touchY = null }
  function onTouchMove(e: TouchEvent) {
    if (touchY === null || e.touches.length !== 1 || !e.cancelable || document.body.style.overflow === 'hidden') return
    const y = e.touches[0]!.clientY
    e.preventDefault()
    scrollManually((touchY - y) * 1.2)
    touchY = y
  }

  function reset() {
    reducedMode = reduced.matches
    navigatingTo = undefined
    lastInput = -Infinity
    auto = null
    touchY = null
    cancelAnimationFrame(frame)
    frame = 0
    active?.cancel?.()
    release()
  }
  const removeHook = useRouter().afterEach((to) => {
    reset()
    // 显式导航始终从首张开始；只有向上滚回舞台时才从末张接续。
    navigatingTo = typeof to.meta.section === 'string' ? to.meta.section : undefined
    for (const stage of stages) {
      if (stage.horizontalSection && stage.horizontalSection === navigatingTo) stage.render(0)
    }
  })
  const events = new AbortController()
  const { signal } = events
  onMounted(() => {
    lastY = window.scrollY
    window.addEventListener('wheel', onWheel, { passive: false, signal })
    window.addEventListener('keydown', onKey, { signal })
    window.addEventListener('mousedown', onMouseDown, { signal })
    window.addEventListener('auxclick', onAuxClick, { signal })
    window.addEventListener('mousemove', onMouseMove, { signal })
    window.addEventListener('blur', stopAuto, { signal })
    window.addEventListener('touchstart', onTouchStart, { passive: true, signal })
    window.addEventListener('touchmove', onTouchMove, { passive: false, signal })
    window.addEventListener('touchend', onTouchEnd, { signal })
    window.addEventListener('touchcancel', onTouchEnd, { signal })
    // 文档滚动先到 document 再冒泡到 window，确保 DesktopStory 不会先倒放并复位卡片。
    document.addEventListener('scroll', onScroll, { passive: true, signal })
    document.addEventListener('scrollend', () => { navigatingTo = undefined }, { signal })
    window.addEventListener('resize', onScroll, { signal })
    reduced.addEventListener('change', reset, { signal })
  })
  onBeforeUnmount(() => {
    reset()
    removeHook()
    events.abort()
  })
}
