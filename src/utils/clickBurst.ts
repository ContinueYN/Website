type Tone = [number, number, number]

interface BurstParticle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  size: number
  tone: Tone
}

const DARK_TONES: Tone[] = [
  [124, 196, 255],
  [220, 234, 255],
  [230, 180, 239],
  [255, 216, 138],
]

const LIGHT_TONES: Tone[] = [
  [143, 211, 255],
  [183, 221, 255],
  [244, 120, 176],
  [255, 184, 211],
]

function toneFor(t: number, tones: Tone[]): Tone {
  const i = Math.min(tones.length - 2, Math.floor(t * (tones.length - 1)))
  const f = t * (tones.length - 1) - i
  const a = tones[i]!
  const b = tones[i + 1]!
  return [
    Math.round(a[0] + (b[0] - a[0]) * f),
    Math.round(a[1] + (b[1] - a[1]) * f),
    Math.round(a[2] + (b[2] - a[2]) * f),
  ]
}

export function initClickBurst(): () => void {
  const noop = () => {}
  if (typeof window === 'undefined') return noop
  if (window.matchMedia('(pointer: coarse)').matches) return noop
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return noop

  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let raf = 0
  let lastTime = 0
  let particles: BurstParticle[] = []
  let flashes: { x: number; y: number; life: number; dark: boolean }[] = []
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  function resize() {
    if (!canvas || !ctx) return
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function ensureCanvas() {
    if (canvas) return
    canvas = document.createElement('canvas')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9997;'
    ctx = canvas.getContext('2d')
    if (!ctx) {
      canvas = null
      return
    }
    document.body.appendChild(canvas)
    resize()
  }

  function schedule() {
    if (!raf) {
      lastTime = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }

  function onDown(e: MouseEvent) {
    if (e.button !== 0) return
    ensureCanvas()
    if (!ctx) return
    const x = e.clientX
    const y = e.clientY
    const dark = document.documentElement.classList.contains('dark')
    const tones = dark ? DARK_TONES : LIGHT_TONES
    flashes.push({ x, y, life: 1, dark })
    for (let k = 0; k < 46; k++) {
      const a = Math.random() * Math.PI * 2
      const sp = 0.6 + Math.random() * 3.4
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        size: 0.7 + Math.random() * 1.6,
        tone: toneFor(Math.random(), tones),
      })
    }
    schedule()
  }

  function onVisibilityChange() {
    if (document.hidden) {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    } else if (particles.length || flashes.length) {
      schedule()
    }
  }

  function frame(now: number) {
    raf = 0
    if (!ctx) return
    const dt = Math.min(50, now - lastTime) / 16.7
    lastTime = now
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

    flashes = flashes.filter((f) => f.life > 0)
    for (const f of flashes) {
      const r = 16 + (1 - f.life) * 34
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r)
      if (f.dark) {
        g.addColorStop(0, `rgba(255,240,210,${(0.22 * f.life).toFixed(3)})`)
        g.addColorStop(0.45, `rgba(190,170,255,${(0.09 * f.life).toFixed(3)})`)
        g.addColorStop(1, 'rgba(120,100,255,0)')
      } else {
        g.addColorStop(0, `rgba(255,213,128,${(0.22 * f.life).toFixed(3)})`)
        g.addColorStop(0.45, `rgba(247,168,205,${(0.11 * f.life).toFixed(3)})`)
        g.addColorStop(1, 'rgba(125,200,240,0)')
      }
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(f.x, f.y, r, 0, Math.PI * 2)
      ctx.fill()
      f.life -= 0.07 * dt
    }

    particles = particles.filter((p) => p.life > 0)
    for (const p of particles) {
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vx *= Math.pow(0.94, dt)
      p.vy *= Math.pow(0.94, dt)
      p.life -= 0.02 * dt
      const alpha = Math.max(0, p.life) * 0.68
      const radius = p.size * alpha
      if (radius <= 0) continue
      ctx.fillStyle = `rgba(${p.tone[0]},${p.tone[1]},${p.tone[2]},${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    if (particles.length || flashes.length) {
      raf = requestAnimationFrame(frame)
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
  }

  window.addEventListener('resize', resize)
  window.addEventListener('mousedown', onDown, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)

  return function stop() {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousedown', onDown)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    canvas?.remove()
    canvas = null
    ctx = null
    particles = []
    flashes = []
  }
}
