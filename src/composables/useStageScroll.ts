import { onBeforeUnmount, onMounted } from 'vue'
import { useRouter } from 'vue-router'

interface StoryInput {
  enabled: () => boolean
  edge: () => number | null
  deck: () => { start: number; end: number } | null
  advance: (dy: number) => boolean
  cancelAdvance: () => void
  renderLoop: (p: number) => void
  cancelLoop: () => void
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const scrollToY = (top: number) => window.scrollTo({ top, behavior: 'instant' })
const isEditing = (target: EventTarget | null) =>
  target instanceof Element && !!target.closest('input, textarea, select, [contenteditable], [role="textbox"]')

// 除了两段自动播放、项目横移和首尾循环，其余滚动交给浏览器。
// 不改 html/body 的 overflow，避免与弹层、焦点滚动、浏览器前进后退互相争夺位置。
export function useStageScroll(input: StoryInput) {
  let listening = false
  let loop: { from: number; current: number; target: number } | null = null
  let frame = 0
  let lastTime = 0
  let lastMove = 0
  let lastWheel = -Infinity
  let wheelDistance = 0
  let touchUntil = 0
  let touch: { x: number; y: number; axis?: 'x' | 'y' } | null = null

  const blocked = (e: Event) =>
    e.defaultPrevented || !input.enabled() || document.body.style.overflow === 'hidden' || isEditing(e.target)

  function reset() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    touch = null
    touchUntil = 0
    input.cancelAdvance()
    if (loop) input.cancelLoop()
    loop = null
  }

  function tick(now: number) {
    frame = 0
    if (!loop) return
    if (!input.enabled() || input.edge() === null) {
      reset()
      return
    }
    const dt = clamp(now - lastTime, 1, 48)
    lastTime = now
    // 轻轻越界后回弹。松手时完成已明确启动的循环，不把页面停在黑场。
    if (now - lastMove > 185) {
      loop.target = Math.abs(loop.target - loop.from) < 0.13 ? loop.from : 1 - loop.from
    }
    const distance = loop.target - loop.current
    const step = distance * (1 - Math.exp(-dt / 65))
    // 首尾转场约 2.9 秒。收幕稍快，睁眼、穿过虹膜和首屏笔画归位逐渐放慢。
    // 速度随画面位置变化，反向滚动沿同一节奏倒放。
    const maxStep = dt / (2000 + 1600 * loop.current)
    loop.current += clamp(step, -maxStep, maxStep)
    if (Math.abs(loop.target - loop.current) < 0.001) loop.current = loop.target
    if (loop.current === loop.target && (loop.current === 0 || loop.current === 1)) {
      const p = loop.current
      loop = null
      input.renderLoop(p)
      return
    }
    input.renderLoop(loop.current)
    frame = requestAnimationFrame(tick)
  }

  function flip(dy: number, fresh: boolean) {
    const edge = input.edge()
    if (!dy || edge === null) return false
    if (!loop) {
      if (!fresh || (edge === 0 ? dy < 0 : dy > 0)) return false
      loop = { from: edge, current: edge, target: edge }
    }
    const { current, target } = loop
    const base = (target - current) * dy < 0 ? current : target
    loop.target = clamp(base + dy / Math.max(1450, innerHeight * 1.6), 0, 1)
    lastMove = performance.now()
    if (!frame) {
      lastTime = lastMove
      frame = requestAnimationFrame(tick)
    }
    return true
  }

  function slide(dx: number) {
    const deck = input.deck()
    if (!deck || !dx) return false
    // 两端为竖直滚动留的停顿不计入水平手势。
    const x = clamp(window.scrollY, deck.start, deck.end)
    const next = clamp(x + dx, deck.start, deck.end)
    if (x === next) return false
    scrollToY(next)
    return true
  }

  function onWheel(e: WheelEvent) {
    if (e.ctrlKey || e.metaKey || !e.cancelable || blocked(e)) return
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1
    const dx = (e.deltaX || (e.shiftKey ? e.deltaY : 0)) * unit
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      if (slide(dx)) e.preventDefault()
      return
    }
    const dy = e.deltaY * unit
    const now = performance.now()
    // 触控板首个事件可能不到一像素，按同向手势累计，过滤抵达页尾后的惯性尾音。
    if (now - lastWheel > 150 || dy * wheelDistance < 0) wheelDistance = 0
    wheelDistance += dy
    lastWheel = now
    if (flip(dy, Math.abs(wheelDistance) >= 14) || input.advance(dy)) e.preventDefault()
  }

  function onKey(e: KeyboardEvent) {
    if (blocked(e) || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === 'Escape' || e.key === 'Home' || e.key === 'End' || e.key === 'Tab') {
      reset()
      return
    }
    if (e.key === ' ' && e.target instanceof Element && e.target.closest('button, a, [role="button"]')) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (slide(e.key === 'ArrowLeft' ? -120 : 120)) e.preventDefault()
      return
    }
    const page = innerHeight * 0.85
    const deltas: Record<string, number> = {
      ArrowDown: 96, ArrowUp: -96, PageDown: page, PageUp: -page, ' ': e.shiftKey ? -page : page,
    }
    const dy = deltas[e.key]
    if (dy && (flip(dy, !e.repeat) || input.advance(dy))) e.preventDefault()
  }

  function onTouchStart(e: TouchEvent) {
    touchUntil = 0
    const first = e.touches[0]
    touch = first && e.touches.length === 1 && !blocked(e) ? { x: first.clientX, y: first.clientY } : null
  }
  function onTouchMove(e: TouchEvent) {
    const pos = e.touches[0]
    if (!touch || !pos || e.touches.length !== 1 || blocked(e)) return
    const dx = touch.x - pos.clientX, dy = touch.y - pos.clientY
    if (!touch.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return
      touch.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }
    if (touch.axis === 'y') touchUntil = performance.now() + 450
    if (!e.cancelable) return
    const handled = touch.axis === 'x' ? slide(dx) : flip(dy * 1.35, true) || input.advance(dy)
    if (handled) e.preventDefault()
    touch.x = pos.clientX
    touch.y = pos.clientY
  }

  let handlers: AbortController | undefined
  function sync() {
    const edge = input.edge()
    if (loop && edge === null) reset()
    // 大滚轮事件可能直接越过整段，必须在浏览器应用位移之前判断。
    const needed = input.enabled()
    if (listening === needed) return
    listening = needed
    wheelDistance = 0
    touch = null
    if (!needed) {
      handlers?.abort()
      return
    }
    handlers = new AbortController()
    const { signal } = handlers
    window.addEventListener('wheel', onWheel, { passive: false, signal })
    window.addEventListener('keydown', onKey, { signal })
    window.addEventListener('touchstart', onTouchStart, { passive: true, signal })
    window.addEventListener('touchmove', onTouchMove, { passive: false, signal })
  }

  const removeHook = useRouter().beforeEach(() => { reset() })
  onMounted(() => window.addEventListener('blur', reset))
  onBeforeUnmount(() => {
    reset()
    window.removeEventListener('blur', reset)
    handlers?.abort()
    removeHook()
  })
  return { sync, reset, touchScrolling: () => performance.now() < touchUntil }
}
