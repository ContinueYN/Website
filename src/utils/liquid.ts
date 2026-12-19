/**
 * 容器内的液体：一维弹簧-波动高度场 + Canvas 渲染。
 *
 * 物理：把液面离散成 n 根水柱，每根有偏移 hgt 与速度 vel。
 *   acc = -TENSION * hgt + COUPLE * (左邻 + 右邻 - 2 * 自己) + 环境扰动
 * 前一项是"回到静止液面"的回复力（重力 + 容器），后一项是相邻水柱的耦合，
 * 也就是真正的波动方程：扰动会以波的形式向两侧传播，在壁上反射、叠加，
 * 于是液面会晃荡、回弹、逐渐平息——而不是一条被 skew 出来的固定弧线。
 *
 * 渲染：液面曲线 → 液面顶面（略带俯视的透视带）→ 深度渐变本体 → 壁面加深
 *       → 液面下受光带 → 气泡 → 弯月面亮线 + 迎光面闪光。
 */

type RGB = [number, number, number]

const hexToRgb = (v: string, fallback: RGB): RGB => {
  const m = v.trim().match(/^#([0-9a-f]{3,8})$/i)
  if (!m) return fallback
  let s: string = m[1]!
  if (s.length === 3) s = s.split('').map((c) => c + c).join('')
  const n = parseInt(s.slice(0, 6), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const rgba = (c: RGB, a: number) =>
  `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${Math.max(0, Math.min(1, a)).toFixed(3)})`

const WHITE: RGB = [255, 255, 255]

export interface LiquidOptions {
  /** 水柱数量：越多波越细腻，代价是每帧计算量 */
  columns?: number
  /** 静止液面距容器顶部的比例（0 = 满，1 = 空） */
  fill?: number
  /** 波速系数（列/秒²），越大波跑得越快 */
  couple?: number
  /** 同时存在的气泡上限（0 = 不要气泡） */
  bubbles?: number
  /** 气泡半径范围（px） */
  bubbleSize?: [number, number]
  /** 整体浓度系数 */
  alpha?: number
  /** 壁面爬升（px）：液体在容器壁上略微上扬 */
  wallClimb?: number
  /** 平时自发的轻微涟漪强度（0 = 静止时完全不动） */
  idle?: number
  /** 常态微波的幅度（px）：让液面永远有轻微起伏，0 = 静止时完全平 */
  ambient?: number
  /** 液面顶面的透视厚度（px）：0 = 正侧面看，不画顶面 */
  surfaceDepth?: number
  maxDpr?: number
}

interface Bubble {
  x: number
  y: number
  r: number
  vy: number
  ph: number
}

/** 一圈正在扩散的冲击波（CSS 像素坐标） */
interface Ring {
  x: number
  y: number
  /** 当前半径；负数 = 还没出生（尾随的那一圈） */
  r: number
  /** 扩散速度（px/s） */
  speed: number
  /** 消失半径 */
  max: number
  /** 扫过液面时给水柱的加速度（px/s²） */
  strength: number
  /** 波前厚度（px） */
  width: number
  /** 亮度系数 */
  alpha: number
}

const SUB_DT = 1 / 240 // 物理子步长（显式积分的稳定上限约 1/120）
const TENSION = 62 // 回复力：决定晃荡周期（约 0.8s）
const DAMP = 1.9 // 速度阻尼（1/s）：波大约 1.5s 平息
const LEVEL_K = 120 // 液面升降弹簧刚度
const LEVEL_C = 22 // 液面升降阻尼（临界阻尼 ≈ 2√K）
const TURBULENCE = 0.055 // 液面升降时带出的湍流强度
const GRAVITY = 2600 // 自由落体加速度（px/s²）：比真实值大，落得干脆

export class Liquid {
  readonly canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private o: Required<LiquidOptions>
  private w = 0
  private h = 0
  private dpr = 1
  private n: number
  private hgt: Float32Array
  private vel: Float32Array
  private ys: Float32Array
  private yb: Float32Array
  private turb: Float32Array
  private levelY = 0
  private targetY = 0
  private levelVel = 0
  private explicitLevel = false
  private liftPx = 0 // 震开时液面被抬高的像素
  private holdTimer = 0 // 抬高后还要保持多久（秒）
  private ballistic = false // true = 液面只受重力（自由落体）
  private rings: Ring[] = [] // 正在扩散的冲击波圈
  private bubbles: Bubble[] = []
  private spawnTimer = 0
  private idleTimer = 1
  private time = 0
  private isStatic = false
  private themeAlpha = 1
  private light: RGB = [210, 236, 255]
  private main: RGB = [141, 203, 255]
  private dark: RGB = [77, 147, 223]

  constructor(canvas: HTMLCanvasElement, opts: LiquidOptions = {}) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvas 2d context unavailable')
    this.ctx = ctx
    this.o = {
      columns: 48,
      fill: 0.5,
      couple: 4000,
      bubbles: 0,
      bubbleSize: [1.4, 3.4],
      alpha: 1,
      wallClimb: 2.5,
      idle: 1,
      ambient: 2.5,
      surfaceDepth: 0,
      maxDpr: 2,
      ...opts,
    }
    const n = (this.n = this.o.columns)
    this.hgt = new Float32Array(n)
    this.vel = new Float32Array(n)
    this.ys = new Float32Array(n)
    this.yb = new Float32Array(n)
    this.turb = new Float32Array(n)
    // 固定的湍流图样：液面升降时按它给各水柱加速度，看起来像整体翻涌而不是整齐平移
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1)
      this.turb[i] =
        Math.sin(t * Math.PI * 2.3 + 0.6) * 0.6 + Math.sin(t * Math.PI * 5.1 + 2.1) * 0.4
    }
    this.refreshTheme()
  }

  /** 读取主题色（优先 --liquid-*，缺失时退回全局 --primary-*） */
  refreshTheme() {
    if (typeof window === 'undefined') return
    const cs = getComputedStyle(document.documentElement)
    const read = (name: string, fallback: RGB): RGB => {
      const v = cs.getPropertyValue(name).trim()
      return v ? hexToRgb(v, fallback) : fallback
    }
    this.light = read('--liquid-light', hexToRgb(cs.getPropertyValue('--primary-light'), this.light))
    this.main = read('--liquid-main', hexToRgb(cs.getPropertyValue('--primary-color'), this.main))
    this.dark = read('--liquid-dark', hexToRgb(cs.getPropertyValue('--primary-dark'), this.dark))
    // 深色底上液体太浓会糊成一片，整体调淡一档
    this.themeAlpha = document.documentElement.classList.contains('dark') ? 0.82 : 1
  }

  /** 容器尺寸变化（CSS 像素） */
  resize(w: number, h: number) {
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, this.o.maxDpr)
    if (w === this.w && h === this.h && dpr === this.dpr) return
    this.w = w
    this.h = h
    this.dpr = dpr
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(h * dpr)
    if (!this.explicitLevel) {
      this.levelY = this.targetY = h * this.o.fill
      this.levelVel = 0
    }
  }

  /** 设置液面目标高度（距容器顶部，px）。液面带弹簧地升降到目标，途中会带出波浪 */
  setLevel(y: number, instant = false) {
    this.explicitLevel = true
    this.targetY = Math.max(-40, Math.min(this.h + 40, y))
    if (instant || this.isStatic) {
      this.levelY = this.targetY
      this.levelVel = 0
      this.ballistic = false
      this.liftPx = 0
      this.holdTimer = 0
    }
  }

  /** 关闭动态：液面定格成一条轻微起伏的曲线（prefers-reduced-motion） */
  setStatic(on: boolean) {
    this.isStatic = on
    this.rings = []
    this.ballistic = false
    this.liftPx = 0
    this.holdTimer = 0
    if (!on) return
    this.vel.fill(0)
    for (let i = 0; i < this.n; i++) {
      this.hgt[i] = Math.sin((i / (this.n - 1)) * Math.PI * 1.6 + 0.4) * 2.2
    }
    this.levelY = this.targetY
    this.levelVel = 0
  }

  /** 在 x（0~1）处按一下：给附近水柱一个向下的初速度，波会向两侧传开 */
  plunge(x: number, strength: number) {
    if (this.isStatic) return
    const { n, vel } = this
    const sigma = Math.max(1.2, n * 0.07)
    for (let i = 0; i < n; i++) {
      const d = (i / (n - 1) - x) * n
      vel[i] = vel[i]! + strength * Math.exp(-(d * d) / (2 * sigma * sigma))
    }
  }

  /** 整体晃荡：按一阶模态（cos）给速度，液面先倾斜再回来荡几次 */
  slosh(strength: number) {
    if (this.isStatic) return
    const { n, vel } = this
    for (let i = 0; i < n; i++) {
      vel[i] = vel[i]! + strength * Math.cos((i / (n - 1)) * Math.PI)
    }
  }

  /**
   * 震开：以 (x, y) 为震源（x 为 0~1 的横向比例，y 为距容器顶部的像素，缺省取当前液面），
   * 向外扩散一圈圈冲击波；波前扫过液面时把水推开。
   * 液面整体被抬高 lift 像素并保持 hold 秒，然后自由落体落回原液面，落地时溅起。
   */
  blast(
    x: number,
    strength: number,
    opts: { lift?: number; hold?: number; y?: number; rings?: number } = {}
  ) {
    if (this.isStatic) return
    const cx = x * this.w // 震源允许落在容器外（波从外面扫进来）
    const cy = opts.y ?? this.surfaceAt(x)
    // 震源到容器四角的最远距离：波要跑这么远才把容器扫完
    const far = Math.max(
      Math.hypot(cx, cy),
      Math.hypot(this.w - cx, cy),
      Math.hypot(cx, this.h - cy),
      Math.hypot(this.w - cx, this.h - cy)
    )
    const speed = Math.max(520, far * 1.35)
    const count = Math.max(1, opts.rings ?? 3)
    for (let k = 0; k < count; k++) {
      // 尾随的几圈：稍晚出发、稍慢、稍弱 —— 读作「一圈圈荡开」而不是单个脉冲
      this.rings.push({
        x: cx,
        y: cy,
        r: -k * speed * 0.11,
        speed: speed * (1 - k * 0.06),
        max: far * 1.05 + 60,
        strength: strength * (k === 0 ? 1 : 0.55 / k),
        width: Math.max(16, this.w * 0.035) * (1 + k * 0.25),
        alpha: k === 0 ? 1 : 0.6,
      })
    }
    const lift = opts.lift ?? 0
    const hold = opts.hold ?? 0
    if (lift > 0 && hold > 0) {
      this.liftPx = Math.min(lift, this.h * 0.45)
      this.holdTimer = hold
      this.ballistic = false
    }
  }

  /** 自由落体落地：把下落速度转成液面波动（溅起） */
  private land(v: number) {
    const k = Math.min(v, 1200)
    this.slosh(k * 0.045)
    this.plunge(0.28, k * 0.05)
    this.plunge(0.72, k * 0.05)
  }

  /** 液面在 x（0~1）处的 y（CSS 像素，相对容器顶部） */
  surfaceAt(x: number): number {
    const f = Math.max(0, Math.min(1, x)) * (this.n - 1)
    const i = Math.min(this.n - 2, Math.floor(f))
    const a = this.hgt[i]!
    const b = this.hgt[i + 1]!
    return this.levelY + a + (b - a) * (f - i)
  }

  step(dt: number) {
    if (this.isStatic || !this.w) return
    const span = Math.min(Math.max(dt, 0), 0.05)
    const steps = Math.max(1, Math.round(span / SUB_DT))
    const h = span / steps
    const damp = Math.exp(-DAMP * h)
    const { n, hgt, vel, turb } = this
    const couple = this.o.couple
    const amb = this.o.ambient
    const limit = this.h * (this.rings.length || this.ballistic ? 0.7 : 0.45)
    // 常态微波：两列不同波长/方向的行波。驱动力按"想要多少像素的起伏"反推，
    // 这样不管容器多大、波速多快，液面的起伏幅度都一致。
    const k1 = 5.2 / (n - 1)
    const k2 = 9.4 / (n - 1)
    const f1 = amb * (TENSION + couple * k1 * k1)
    const f2 = amb * 0.55 * (TENSION + couple * k2 * k2)

    for (let s = 0; s < steps; s++) {
      this.time += h
      // 液面基准升降：平时是临界阻尼弹簧；震开保持结束后只受重力（自由落体）
      if (this.ballistic) {
        this.levelVel += GRAVITY * h
        this.levelY += this.levelVel * h
        if (this.levelY >= this.targetY) {
          const v = this.levelVel
          this.levelY = this.targetY
          this.levelVel = 0
          this.ballistic = false
          this.land(v)
        }
      } else {
        const ty = this.targetY - this.liftPx
        this.levelVel += ((ty - this.levelY) * LEVEL_K - this.levelVel * LEVEL_C) * h
        this.levelY += this.levelVel * h
      }
      const push = this.levelVel * TURBULENCE * h
      const t = this.time

      // 环形冲击波：真正的圆波前，从震源向四周扩散；
      // 波前扫到液面某点时，把该处的水柱向外推开（远离震源的方向）
      for (let k = this.rings.length - 1; k >= 0; k--) {
        const ring = this.rings[k]!
        ring.r += ring.speed * h
        if (ring.r > ring.max) {
          this.rings.splice(k, 1)
          continue
        }
        if (ring.r <= 0) continue
        const fade = 1 - ring.r / ring.max // 越远越弱
        const w2 = ring.width * ring.width
        for (let i = 0; i < n; i++) {
          const px = (i / (n - 1)) * this.w
          const py = this.levelY + hgt[i]!
          const dist = Math.hypot(px - ring.x, py - ring.y)
          const d = dist - ring.r
          if (d > ring.width || d < -ring.width) continue
          const kk = Math.exp(-(d * d) / (0.5 * w2))
          // 波前把水顶起来（液面整体向上），横向分量由相邻水柱的耦合自然带出
          vel[i] = vel[i]! - ring.strength * fade * kk * h
        }
      }

      for (let i = 0; i < n; i++) {
        const self = hgt[i]!
        const left = i > 0 ? hgt[i - 1]! : self // 壁面：镜像 → 反射
        const right = i < n - 1 ? hgt[i + 1]! : self
        const x = i / (n - 1)
        // 常态微波：两列不同波长/方向的行波，液面永远不会是一条死板的直线
        const wave = f1 * Math.sin(t * 1.7 + x * 5.2) + f2 * Math.sin(t * 2.9 - x * 9.4 + 1.3)
        const acc = -TENSION * self + couple * (left + right - 2 * self) + wave
        vel[i] = (vel[i]! + (acc + push * turb[i]!) * h) * damp
      }
      for (let i = 0; i < n; i++) {
        const v = hgt[i]! + vel[i]! * h
        hgt[i] = v > limit ? limit : v < -limit ? -limit : v
      }
    }

    // 震开后的保持时间到点：放开液面，让它自由落体
    if (this.holdTimer > 0) {
      this.holdTimer -= span
      if (this.holdTimer <= 0) {
        this.holdTimer = 0
        this.liftPx = 0
        this.ballistic = true
        this.levelVel = 0
      }
    }

    // 气泡：自底部上浮，浮到液面破裂并激起一个小涟漪
    if (this.o.bubbles > 0) {
      this.spawnTimer -= span
      if (this.spawnTimer <= 0 && this.bubbles.length < this.o.bubbles) {
        const [rMin, rMax] = this.o.bubbleSize
        const r = rMin + Math.random() * (rMax - rMin)
        this.bubbles.push({
          x: (0.06 + Math.random() * 0.88) * this.w,
          y: this.h + r,
          r,
          vy: 13 + r * 7 + Math.random() * 8,
          ph: Math.random() * Math.PI * 2,
        })
        this.spawnTimer = 0.35 + Math.random() * 1.1
      }
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i]!
        b.y -= b.vy * span
        b.ph += span * 4
        b.x += Math.sin(b.ph) * 6 * span
        if (b.y - b.r <= this.surfaceAt(b.x / this.w)) {
          this.plunge(b.x / this.w, b.r * 7)
          this.bubbles.splice(i, 1)
        }
      }
    }

    // 平时偶尔起一点涟漪
    if (this.o.idle > 0) {
      this.idleTimer -= span
      if (this.idleTimer <= 0) {
        this.plunge(0.08 + Math.random() * 0.84, (60 + Math.random() * 80) * this.o.idle)
        this.idleTimer = 1.8 + Math.random() * 2.8
      }
    }
  }

  draw() {
    const { ctx, w, h, n, ys, yb, hgt } = this
    if (!w || !h) return
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)

    const dx = w / (n - 1)
    const climb = this.o.wallClimb
    const depth = this.o.surfaceDepth
    const shift = Math.max(1, Math.round(n * 0.05)) // 顶面用稍滞后的波形 → 视差
    let top = Infinity
    let front = Infinity
    for (let i = 0; i < n; i++) {
      const e = Math.min(i, n - 1 - i)
      const c = climb * Math.exp(-e / 1.4)
      const y = this.levelY + hgt[i]! - c
      const b = this.levelY + hgt[Math.min(n - 1, i + shift)]! - c - depth
      ys[i] = y
      yb[i] = b
      if (y < front) front = y
      if (b < top) top = b
    }
    if (front > h) {
      // 液面在容器下方：液体不用画，但震荡圈仍然要画
      this.drawRings(this.o.alpha * this.themeAlpha)
      return
    }

    const a = this.o.alpha * this.themeAlpha

    // 1) 液体本体：越深越浓
    const body = new Path2D()
    this.curve(body, ys, true)
    body.lineTo(w + 2, h + 2)
    body.lineTo(-2, h + 2)
    body.closePath()
    const g = ctx.createLinearGradient(0, front, 0, h)
    g.addColorStop(0, rgba(this.light, 0.22 * a))
    g.addColorStop(0.2, rgba(this.main, 0.3 * a))
    g.addColorStop(0.82, rgba(this.main, 0.44 * a))
    g.addColorStop(1, rgba(this.dark, 0.5 * a))
    ctx.fillStyle = g
    ctx.fill(body)

    // 2) 液面顶面：略带俯视看到的那一层液面，比本体亮、偏浅
    let plane: Path2D | null = null
    if (depth > 0) {
      plane = new Path2D()
      this.curve(plane, yb, true)
      this.curve(plane, ys, false)
      plane.closePath()
      const pg = ctx.createLinearGradient(0, top, 0, front)
      pg.addColorStop(0, rgba(this.light, 0.5 * a))
      pg.addColorStop(1, rgba(WHITE, 0.28 * a))
      ctx.fillStyle = pg
      ctx.fill(plane)
    }

    // 3) 以下只画在已有液体像素上：壁面加深 → 液面下受光带 → 气泡
    ctx.globalCompositeOperation = 'source-atop'

    const eg = ctx.createLinearGradient(0, 0, w, 0)
    eg.addColorStop(0, rgba(this.dark, 0.16 * a))
    eg.addColorStop(0.1, rgba(this.dark, 0))
    eg.addColorStop(0.9, rgba(this.dark, 0))
    eg.addColorStop(1, rgba(this.dark, 0.16 * a))
    ctx.fillStyle = eg
    ctx.fillRect(0, 0, w, h)

    const bandDepth = Math.min(46, Math.max(14, (h - front) * 0.25))
    const band = ctx.createLinearGradient(0, front, 0, front + bandDepth)
    band.addColorStop(0, rgba(WHITE, 0.34 * a))
    band.addColorStop(0.35, rgba(WHITE, 0.1 * a))
    band.addColorStop(1, rgba(WHITE, 0))
    ctx.fillStyle = band
    ctx.fill(body)

    if (this.bubbles.length) {
      ctx.lineWidth = 1.1
      for (const b of this.bubbles) {
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = rgba(WHITE, 0.16 * a)
        ctx.fill()
        ctx.strokeStyle = rgba(WHITE, 0.62 * a)
        ctx.stroke()
        // 气泡左上角的小高光
        ctx.beginPath()
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2)
        ctx.fillStyle = rgba(WHITE, 0.8 * a)
        ctx.fill()
      }
    }
    ctx.globalCompositeOperation = 'source-over'

    // 4) 液面线：顶面后缘 → 前缘折射暗边 → 柔光 → 弯月面亮线
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    if (plane) {
      const back = new Path2D()
      this.curve(back, yb, true)
      ctx.strokeStyle = rgba(WHITE, 0.55 * a)
      ctx.lineWidth = 1.1
      ctx.stroke(back)
    }

    const surface = new Path2D()
    this.curve(surface, ys, true)

    ctx.save()
    ctx.translate(0, 1.8)
    ctx.strokeStyle = rgba(this.dark, 0.22 * a)
    ctx.lineWidth = 1.3
    ctx.stroke(surface)
    ctx.restore()

    ctx.strokeStyle = rgba(WHITE, 0.22 * a)
    ctx.lineWidth = 5.5
    ctx.stroke(surface)
    ctx.strokeStyle = rgba(WHITE, 0.62 * a)
    ctx.lineWidth = 1.5
    ctx.stroke(surface)

    // 5) 迎光面闪光：液面朝光一侧倾斜时更亮
    ctx.lineCap = 'butt'
    ctx.lineWidth = 2.2
    for (let i = 0; i < n - 1; i++) {
      const y0 = ys[i]!
      const y1 = ys[i + 1]!
      const slope = (y1 - y0) / dx
      const glint = 1 - Math.abs(slope - 0.09) / 0.2
      if (glint <= 0.05) continue
      ctx.strokeStyle = rgba(WHITE, 0.85 * glint * a)
      ctx.beginPath()
      ctx.moveTo(i * dx, y0)
      ctx.lineTo((i + 1) * dx, y1)
      ctx.stroke()
    }

    // 6) 震荡圈：一圈圈向外扩散的冲击波（亮环 + 内侧暗边 + 柔光）
    this.drawRings(a)
  }

  /** 画出正在扩散的冲击波圈 */
  private drawRings(a: number) {
    if (!this.rings.length) return
    const { ctx } = this
    ctx.save()
    ctx.lineCap = 'round'
    for (const ring of this.rings) {
      if (ring.r <= 0) continue
      const t = ring.r / ring.max
      const fade = Math.pow(Math.max(0, 1 - t), 1.4) * ring.alpha
      if (fade <= 0.01) continue
      const lw = 2 + t * 5

      // 外圈柔光
      ctx.beginPath()
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(this.light, 0.22 * fade * a)
      ctx.lineWidth = lw * 4.5
      ctx.stroke()

      // 内侧暗边（波谷）：让亮环有厚度
      ctx.beginPath()
      ctx.arc(ring.x, ring.y, Math.max(0, ring.r - lw * 1.3), 0, Math.PI * 2)
      ctx.strokeStyle = rgba(this.dark, 0.2 * fade * a)
      ctx.lineWidth = lw * 1.2
      ctx.stroke()

      // 亮环本体
      ctx.beginPath()
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(WHITE, 0.78 * fade * a)
      ctx.lineWidth = lw
      ctx.stroke()
    }
    ctx.restore()
  }

  /** 沿一组高度描平滑曲线；forward=false 时从右往左描（用于闭合顶面） */
  private curve(p: Path2D, arr: Float32Array, forward: boolean) {
    const { w, n } = this
    const dx = w / (n - 1)
    if (forward) {
      p.moveTo(0, arr[0]!)
      for (let i = 1; i < n - 1; i++) {
        p.quadraticCurveTo(i * dx, arr[i]!, i * dx + dx / 2, (arr[i]! + arr[i + 1]!) / 2)
      }
      p.lineTo(w, arr[n - 1]!)
    } else {
      p.lineTo(w, arr[n - 1]!)
      for (let i = n - 2; i > 0; i--) {
        p.quadraticCurveTo(i * dx, arr[i]!, i * dx - dx / 2, (arr[i]! + arr[i - 1]!) / 2)
      }
      p.lineTo(0, arr[0]!)
    }
  }
}
