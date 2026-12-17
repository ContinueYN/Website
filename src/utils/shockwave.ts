/**
 * 容器内的震荡圈。
 *
 * 原版 glass-sweep 是「整页」的：DOM 快照 + WebGL 波 + View Transitions，
 * 波前扫过时把页面内容推开（折射位移），并带一层颜色荡开。
 * 这里把同一套观感限制在一个容器里：
 *   1) 叠加发光的粗波前环（外发光 + 亮芯 + 内侧暗边，读作有厚度的玻璃波）
 *   2) 随波前扩散的色晕（颜色荡开）
 *   3) 震源处的一下闪光
 * 波前列表对外暴露，宿主可以拿它把容器里的内容真的推开、再弹回。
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

export interface ShockOptions {
  /** 主色（十六进制）。缺省用青色系 */
  color?: string
  /** 一次发几圈 */
  rings?: number
  /** 波速（px/s）。缺省按容器尺寸自动取 */
  speed?: number
  maxDpr?: number
}
/** 一圈正在扩散的波前 */
export interface Front {
  x: number
  y: number
  /** 当前半径；负数 = 还没出发 */
  r: number
  speed: number
  /** 消失半径 */
  max: number
  /** 波前厚度（px） */
  width: number
  /** 亮度系数 */
  alpha: number
}

const FLASH_TIME = 0.32 // 震源闪光持续多久（秒）

export class Shockwave {
  readonly canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private w = 0
  private h = 0
  private dpr = 1
  private maxDpr: number
  private fronts: Front[] = []
  private flash = 0
  private fx = 0
  private fy = 0
  /** 蓄力中：波前从四周向震源收拢，蓄满才炸开 */
  private charging: { x: number; y: number; t: number; dur: number; onFire?: () => void } | null = null
  private color: RGB = [20, 184, 166]
  private light: RGB = [94, 234, 212]
  private ringCount: number
  private speedOpt: number

  constructor(canvas: HTMLCanvasElement, opts: ShockOptions = {}) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvas 2d context unavailable')
    this.ctx = ctx
    this.maxDpr = opts.maxDpr ?? 2
    this.ringCount = opts.rings ?? 3
    this.speedOpt = opts.speed ?? 0
    if (opts.color) this.setColor(opts.color)
  }

  setColor(hex: string) {
    this.color = hexToRgb(hex, this.color)
    // 亮色：往白里提，色晕和发光用
    this.light = [
      Math.min(255, this.color[0] + (255 - this.color[0]) * 0.55),
      Math.min(255, this.color[1] + (255 - this.color[1]) * 0.55),
      Math.min(255, this.color[2] + (255 - this.color[2]) * 0.55),
    ]
  }

  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr)
    this.canvas.width = Math.max(1, Math.round(w * this.dpr))
    this.canvas.height = Math.max(1, Math.round(h * this.dpr))
  }

  get active() {
    return this.fronts.length > 0 || this.flash > 0 || !!this.charging
  }

  /** 蓄力进度 0~1（没在蓄力时为 0） */
  get chargeProgress() {
    return this.charging ? Math.min(1, this.charging.t / this.charging.dur) : 0
  }

  /** 蓄力震源（CSS 像素）；没在蓄力时为 null */
  get chargeOrigin() {
    return this.charging ? { x: this.charging.x, y: this.charging.y } : null
  }

  /**
   * 蓄力：几圈波前从四周向 (x, y) 收拢、中心越来越亮，
   * 蓄满（dur 秒）后自动 fire()，并回调 onFire。
   */
  charge(x: number, y: number, dur = 0.62, onFire?: () => void) {
    this.fronts = []
    this.flash = 0
    this.charging = { x, y, t: 0, dur, onFire }
  }

  /** 正在扩散的波前（宿主用它把内容推开） */
  get wavefronts(): readonly Front[] {
    return this.fronts
  }

  /** 在 (x, y)（容器内 CSS 像素）引爆：发几圈波前 + 一记闪光 */
  fire(x: number, y: number) {
    const far = Math.max(
      Math.hypot(x, y),
      Math.hypot(this.w - x, y),
      Math.hypot(x, this.h - y),
      Math.hypot(this.w - x, this.h - y)
    )
    // 慢到能看清它扫过整张卡：约 0.9 秒走完
    const speed = this.speedOpt || Math.max(520, far * 1.15)
    for (let k = 0; k < this.ringCount; k++) {
      // 尾随的几圈：稍晚出发、稍慢、稍弱 —— 读作「一圈圈荡开」
      this.fronts.push({
        x,
        y,
        r: -k * speed * 0.14,
        speed: speed * (1 - k * 0.06),
        max: far * 1.08 + 40,
        width: Math.max(40, this.w * 0.1) * (1 + k * 0.2),
        alpha: k === 0 ? 1 : 0.8 / k,
      })
    }
    this.flash = FLASH_TIME
    this.fx = x
    this.fy = y
  }

  clear() {
    this.fronts = []
    this.flash = 0
    this.charging = null
  }

  step(dt: number) {
    const span = Math.min(Math.max(dt, 0), 0.05)
    if (this.charging) {
      const c = this.charging
      c.t += span
      if (c.t >= c.dur) {
        this.charging = null
        this.fire(c.x, c.y)
        c.onFire?.()
      }
      return
    }
    for (let k = this.fronts.length - 1; k >= 0; k--) {
      const f = this.fronts[k]!
      f.r += f.speed * span
      if (f.r > f.max) this.fronts.splice(k, 1)
    }
    if (this.flash > 0) this.flash = Math.max(0, this.flash - span)
  }

  draw() {
    const { ctx, w, h } = this
    if (!w || !h) return
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    if (!this.fronts.length && this.flash <= 0 && !this.charging) return

    if (this.charging) this.drawCharge()

    // 1) 震源闪光
    if (this.flash > 0) {
      const k = this.flash / FLASH_TIME
      const r = 60 + (1 - k) * Math.min(w, h) * 0.35
      const g = ctx.createRadialGradient(this.fx, this.fy, 0, this.fx, this.fy, r)
      g.addColorStop(0, rgba(WHITE, 0.85 * k))
      g.addColorStop(0.4, rgba(this.light, 0.42 * k))
      g.addColorStop(1, rgba(this.light, 0))
      ctx.globalCompositeOperation = 'lighter'
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(this.fx, this.fy, r, 0, Math.PI * 2)
      ctx.fill()
    }

    for (const f of this.fronts) {
      if (f.r <= 0) continue
      const t = f.r / f.max
      const fade = Math.pow(Math.max(0, 1 - t), 1.15) * f.alpha
      if (fade <= 0.01) continue
      const lw = 5 + t * 9

      ctx.globalCompositeOperation = 'lighter'

      // 2) 颜色荡开：波前内侧拖着一层色晕
      const inner = Math.max(0, f.r - f.width * 2.4)
      const wash = ctx.createRadialGradient(f.x, f.y, inner, f.x, f.y, f.r)
      wash.addColorStop(0, rgba(this.color, 0))
      wash.addColorStop(0.72, rgba(this.color, 0.2 * fade))
      wash.addColorStop(1, rgba(this.light, 0))
      ctx.fillStyle = wash
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.fill()

      // 3) 波前外发光（宽、淡）
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(this.light, 0.26 * fade)
      ctx.lineWidth = lw * 5
      ctx.stroke()

      // 4) 波前亮带
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(this.light, 0.5 * fade)
      ctx.lineWidth = lw * 1.9
      ctx.stroke()

      // 5) 内侧暗边（波谷）：让亮环有厚度，读作玻璃波而不是一条线
      ctx.globalCompositeOperation = 'source-over'
      ctx.beginPath()
      ctx.arc(f.x, f.y, Math.max(0, f.r - lw * 1.5), 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(8, 30, 40, ${(0.16 * fade).toFixed(3)})`
      ctx.lineWidth = lw * 1.3
      ctx.stroke()

      // 6) 亮芯
      ctx.globalCompositeOperation = 'lighter'
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(WHITE, 0.9 * fade)
      ctx.lineWidth = Math.max(1.6, lw * 0.42)
      ctx.stroke()
    }

    ctx.globalCompositeOperation = 'source-over'
  }

  /** 蓄力：几圈波前往震源收拢，中心光球越涨越亮 */
  private drawCharge() {
    const c = this.charging
    if (!c) return
    const { ctx, w, h } = this
    const p = Math.min(1, c.t / c.dur)
    const far = Math.max(
      Math.hypot(c.x, c.y),
      Math.hypot(w - c.x, c.y),
      Math.hypot(c.x, h - c.y),
      Math.hypot(w - c.x, h - c.y)
    )
    const ease = p * p // 越收越快
    ctx.globalCompositeOperation = 'lighter'

    // 向内收拢的波前
    for (let i = 0; i < 4; i++) {
      const k = 1 - i * 0.2
      const r = far * 0.95 * (1 - ease) * k + 6
      if (r <= 8) continue
      const a = (0.25 + 0.6 * p) * (1 - i * 0.18)
      ctx.beginPath()
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(this.light, 0.3 * a)
      ctx.lineWidth = 14 + 10 * p
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2)
      ctx.strokeStyle = rgba(WHITE, 0.75 * a)
      ctx.lineWidth = 2.4
      ctx.stroke()
    }

    // 中心光球：越蓄越亮、越涨越大
    const cr = 26 + 74 * ease
    const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, cr)
    g.addColorStop(0, rgba(WHITE, 0.35 + 0.6 * p))
    g.addColorStop(0.45, rgba(this.light, 0.2 + 0.45 * p))
    g.addColorStop(1, rgba(this.light, 0))
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(c.x, c.y, cr, 0, Math.PI * 2)
    ctx.fill()

    ctx.globalCompositeOperation = 'source-over'
  }
}
