// 坐标单位为视口 CSS 像素；倾倒、绘制法阵、扫描都只从滚动位置求值，可随滚动倒放。
const tau = Math.PI * 2
const { sin, cos, min, max } = Math
export const phase = (p: number, a: number, b: number) => {
  const t = max(0, min(1, (p - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export interface Point { x: number; y: number }

export function clearLayer(canvas: HTMLCanvasElement, width: number, height: number) {
  const dpr = min(2, window.devicePixelRatio || 1)
  const w = Math.round(width * dpr), h = Math.round(height * dpr)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx?.clearRect(0, 0, width, height)
  return ctx
}

// 水流按飞行时间采样：刚离开杯口时向外伸，重力逐渐把它拉直、拉细。
// 头部和尾部独立推进，断流后剩下的一截仍会落到地面。
export function stream(ctx: CanvasRenderingContext2D, from: Point, to: Point,
  p: number, start: number, end: number, size: number, ink: string, seed = 0) {
  const duration = seed ? 0.105 : 0.115
  const head = min(1, (p - start) / duration)
  const tail = max(0, (p - end) / duration)
  if (head <= tail) return
  const dx = to.x - from.x, dy = to.y - from.y
  const body = new Path2D(), glint = new Path2D(), vein = new Path2D()
  const edge: Point[] = []
  const samples = 60
  for (let i = 0; i <= samples; i++) {
    const t = tail + (head - tail) * i / samples
    const time = p - duration * t
    const volume = phase(time, start, start + 0.048) * (1 - phase(time, end - 0.061, end))
    const wobble = sin(t * 14 - 64 * p + seed * 3) + 0.5 * sin(t * 29 - 83 * p + seed)
    const wave = sin(Math.PI * t) * wobble
    const travel = seed ? t ** 3.5 : 1 - (1 - t) ** 2.2
    const x = from.x + dx * travel + wave * (seed ? 1.5 : 2.1)
    const y = from.y + dy * (0.14 * t + 0.86 * t * t)
    const r = size * Math.sqrt(volume) * (1 + wobble * 0.085) *
      (0.47 + 0.56 * (1 - t) ** 4 + 0.26 * t ** 9)
    // 两侧沿法线展开，杯口接近水平的部分也有厚度。
    const vx = dx * (seed ? 3.5 * t ** 2.5 : 2.2 * (1 - t) ** 1.2)
    const vy = dy * (0.14 + 1.72 * t)
    const k = r / max(0.01, Math.hypot(vx, vy))
    const nx = vy * k, ny = -vx * k
    body.lineTo(x - nx, y - ny)
    const sheen = 0.6 + wobble * 0.12
    glint.lineTo(x - nx * sheen, y - ny * sheen)
    vein.lineTo(x + nx * (1 - sheen), y + ny * (1 - sheen))
    edge.push({ x: x + nx, y: y + ny })
  }
  for (let i = samples; i >= 0; i--) body.lineTo(edge[i]!.x, edge[i]!.y)
  body.closePath()
  ctx.save()
  ctx.globalAlpha = (seed ? 0.66 : 0.82) * min(1, (head - tail) * 5)
  // 入水处淡出，起点柔化到卡内的液面，避免一条平切的接缝。
  const fadeY = seed ? to.y : from.y + dy * 0.14 / 2.2
  const gradient = ctx.createLinearGradient(from.x, from.y, to.x, fadeY)
  gradient.addColorStop(0, ink + '00')
  gradient.addColorStop(seed ? 0.13 : 0.07, ink + 'be')
  gradient.addColorStop(0.52, ink)
  gradient.addColorStop(0.94, ink + 'd9')
  gradient.addColorStop(1, ink + '40')
  ctx.fillStyle = gradient
  ctx.fill(body)
  ctx.clip(body)
  const shine = ctx.createLinearGradient(from.x, from.y, to.x, fadeY)
  shine.addColorStop(0, '#ffffff00')
  shine.addColorStop(0.14, '#d5ecffb5')
  shine.addColorStop(0.65, '#ffffffdd')
  shine.addColorStop(1, '#ffffff00')
  ctx.strokeStyle = shine
  ctx.lineWidth = max(1, size * 0.26)
  ctx.globalAlpha *= 0.5
  ctx.stroke(vein)
  ctx.globalAlpha *= 2
  ctx.lineWidth = max(0.8, size * 0.11)
  ctx.stroke(glint)
  ctx.restore()
}

// 法阵以脚底为坐标原点。先在圆形平面绘制，再做透视压扁；光柱不参与压扁。
export function drawPortal(canvas: HTMLCanvasElement, p: number, height: number) {
  const width = canvas.clientWidth
  const layer = clearLayer(canvas, width, canvas.clientHeight)
  if (!layer) return
  const ctx = layer
  const night = document.documentElement.classList.contains('dark')
  const ice = night ? '#a6edff' : '#0889a8'
  const violet = night ? '#d2adff' : '#785dd1'
  const white = night ? '#f3ffff' : '#2388d6'
  const radius = min(174, height * 0.56, width * 0.4)
  const power = phase(p, 0.56, 0.735) * (1 - phase(p, 0.87, 0.97))
  const spin = (p - 0.38) * 1.9 + phase(p, 0.56, 0.91) * 1.85
  const flash = Math.sin(Math.PI * phase(p, 0.655, 0.79))
  ctx.save()
  ctx.translate(width / 2, canvas.clientHeight - 86)
  ctx.scale(radius / 168, radius / 168)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const opacity = phase(p, 0.356, 0.415) * (1 - phase(p, 0.895, 1))
  function glow(x: number, y: number, w: number, h: number, color: string, alpha: number) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(w, h)
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, color + '00')
    ctx.fillStyle = gradient
    ctx.globalAlpha = alpha * opacity
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  const flood = phase(p, 0.36, 0.55)
  glow(0, 0, 26 + 200 * flood, 10 + 70 * flood, night ? '#6768ff' : '#83d6fc', 0.5 + 0.35 * power)
  glow(0, 0, 80 + 66 * power, 16 + 26 * power, '#cdfaff', 0.56 + flash * 0.4)
  ctx.save()
  ctx.scale(1, 0.325)
  ctx.globalAlpha = opacity
  function arc(r: number, amount: number, angle: number, color: string, line: number) {
    if (!amount) return
    ctx.beginPath()
    ctx.arc(0, 0, r, angle, angle + tau * amount)
    ctx.strokeStyle = color
    ctx.lineWidth = line
    ctx.stroke()
  }
  // 撞击处的液纹扩散到外环，双向描出环线。
  for (let i = 0; i < 3; i++) {
    const ripple = phase(p - i * 0.045, 0.358, 0.544)
    ctx.globalAlpha = opacity * (1 - ripple)
    arc(12 + ripple * 154, 1, 0, ice, 3.4)
  }
  ctx.globalAlpha = opacity
  const draw = phase(p, 0.415, 0.635)
  arc(166, draw, spin, ice, 2.8)
  arc(159, draw, -spin - tau * draw, violet, 1.3)
  arc(127, phase(p, 0.465, 0.66), -spin, white, 2.2)
  arc(120, draw, spin + Math.PI, ice, 1.2)
  arc(65, phase(p, 0.39, 0.53), -spin, violet, 2)
  arc(51, draw, spin, ice, 1.7)
  // 反向旋转的刻符与细刻度。用笔画而非字体，避免缺字方框。
  ctx.save()
  ctx.rotate(-spin)
  for (let i = 0; i < 40; i++) {
    ctx.rotate(tau / 40)
    const lit = phase(p, 0.476 + i * 0.0035, 0.515 + i * 0.0035)
    if (!lit) continue
    ctx.globalAlpha = lit * opacity
    ctx.strokeStyle = i % 4 ? ice : violet
    ctx.lineWidth = 1.8
    ctx.beginPath()
    ctx.moveTo(-4, -136); ctx.lineTo(-4, -152); ctx.lineTo(4, -145)
    ctx.lineTo(i % 2 ? -4 : 4, -137)
    if (i % 3) { ctx.moveTo(-7, -143); ctx.lineTo(6, -150) }
    ctx.moveTo(10, -157); ctx.lineTo(10, -151)
    ctx.stroke()
  }
  ctx.restore()
  ctx.rotate(spin)
  for (let i = 0; i < 2; i++) {
    ctx.rotate(Math.PI / 4)
    const amount = phase(p, 0.48 + i * 0.04, 0.66 + i * 0.025)
    if (!amount) continue
    ctx.strokeStyle = i ? violet : ice
    ctx.lineWidth = 2.1
    ctx.beginPath()
    for (let j = 0; j < 4; j++) {
      ctx.rotate(Math.PI / 2)
      ctx.moveTo(0, -118); ctx.lineTo(118 * amount, -118 * (1 - amount))
      ctx.moveTo(0, -118); ctx.lineTo(0, -118 + 68 * amount)
    }
    ctx.stroke()
  }
  ctx.restore()
  // 由法阵升起的光幕与星芒；人物本身不发生位移。
  const beam = phase(p, 0.637, 0.747) * (1 - phase(p, 0.893, 0.966))
  const top = -height * 1.07 * beam * 168 / radius
  if (beam > 0) {
    glow(0, top * 0.34, 148 * beam, -top * 0.77, night ? '#88caff' : '#5acaff', 0.21 + 0.33 * flash)
    const light = ctx.createLinearGradient(0, 0, 0, top)
    light.addColorStop(0, ice)
    light.addColorStop(0.64, violet + '77')
    light.addColorStop(1, violet + '00')
    ctx.strokeStyle = light
    for (let i = 0; i < 29; i++) {
      const a = tau * i / 29 - spin * 0.24
      const x = 107 * cos(a) * beam
      ctx.globalAlpha = opacity * beam * (0.32 + 0.23 * sin(i * 13 + p * 74))
      ctx.lineWidth = i % 3 ? 1.2 : 6
      ctx.beginPath(); ctx.moveTo(x, 32 * sin(a)); ctx.lineTo(x, top); ctx.stroke()
    }
    for (let i = 0; i < 46; i++) {
      const t = ((i * 0.618 + p * 3.7) % 1)
      const x = 127 * sin(i * 39 + t * 0.55) * beam
      const y = top * t
      const r = (1.2 + i % 4) * sin(Math.PI * t)
      ctx.globalAlpha = opacity * beam * sin(Math.PI * t)
      ctx.fillStyle = i % 3 ? white : violet
      ctx.beginPath(); ctx.moveTo(x, y - 1.65 * r); ctx.lineTo(x + r * 0.4, y)
      ctx.lineTo(x, y + r * 1.65); ctx.lineTo(x - r * 0.4, y); ctx.fill()
    }
  }
  ctx.restore()
}
