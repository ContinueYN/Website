import type { Point } from './farewell'

export interface Flow {
  motion: 'wind' | 'vortex' | 'water'
  path: (t: number) => Point
  width: number
  opacity: number
  travel: number
  gravity?: number
  count: number
  seed: number
}

const { sin, cos, PI, min, max, floor } = Math
const samples = 180
const bandTint = [0, 0.24, -0.28, 0]
const capacity = 12000
// 只放慢砂粒、起伏和余砂的时间，卡牌、幕布和水柱仍然使用原始滚动位置。
const tempo = 0.44
// 相位和粒龄均为非负数，直接扣除整数部分，与 % 1 等价。
const fraction = (value: number) => value - Math.trunc(value)

// 离开砂层的颗粒会带走一部分水平速度，之后只受阻力和重力影响。
interface Release extends Point {
  vx: number
  vy: number
  age: number
  fade: number
  hue: number
}

// 固定每粒砂的相位、落速和明暗。换主题或往回滚动时不会重新撒一层随机噪点。
function particles() {
  let state = 12673
  const random = () => (state = Math.imul(1664525, state) + 1013904223 >>> 0) / 4294967296
  // 按粒子索引顺序读取各列。除分类外保留原有的双精度和随机数调用顺序。
  const band = new Uint8Array(capacity), tone = new Uint8Array(capacity)
  const offset = new Float64Array(capacity), phase = new Float64Array(capacity)
  const speed = new Float64Array(capacity), birth = new Float64Array(capacity)
  const weight = new Float64Array(capacity), width = new Float64Array(capacity)
  const tint = new Float64Array(capacity)
  const spreads = [0.29, 0.17, 0.1, 1.1]
  for (let i = 0; i < capacity; i++) {
    const kind = random()
    const spread = random() + random() + random() - 1.5
    const lane = kind < 0.54 ? 0 : kind < 0.71 ? 1 : kind < 0.79 ? 2 : 3
    const dust = lane === 3
    const color = random()
    band[i] = lane
    offset[i] = spread * spreads[lane]!
    phase[i] = random()
    speed[i] = (dust ? 0.15 : 0.32) + random() * 0.17
    birth[i] = random()
    weight[i] = 0.55 + 0.9 * random()
    width[i] = 0.78 + 1.32 * random() ** 2 + (dust ? 0.24 : 0)
    tone[i] = color < 0.14 ? 0 : color < 0.63 ? 1 : color < 0.88 ? 2 : 3
    tint[i] = (random() - 0.5) * 0.24
  }
  return { band, offset, phase, speed, birth, weight, width, tone, tint }
}

// 浅色砂的阴面保留一点玫红和天蓝，在白色牌面上也读得到细颗粒。
// 夜间以紫蓝星云为底，最亮的一小撮是暖色星屑。
function palette(stops: number[][]) {
  return stops.map(row => Array.from({ length: 32 }, (_, i) => {
    const f = (i / 31) * (row.length - 1)
    const k = min(floor(f), row.length - 2)
    const a = row[k]!, b = row[k + 1]!
    const channel = (s: number) => Math.round(((a >> s) & 255) * (1 - f + k) + ((b >> s) & 255) * (f - k))
    return `rgb(${channel(16)},${channel(8)},${channel(0)})`
  }))
}
const day = palette([
  [0xd24c8b, 0xec6696, 0x7864b5, 0x2491cd],
  [0xff82ae, 0xffb5cc, 0xffcce0, 0xaddfff, 0x60c8ff],
  [0xffdeeb, 0xffeff6, 0xd0f5ff],
  [0xfff4ef, 0xffffff, 0xf5ffff],
])
const night = palette([
  [0x412392, 0x3039b3, 0x1967b7],
  [0x8060fc, 0x5066ee, 0x328dea, 0x50ceff],
  [0xbbcaff, 0xd6efff, 0xeffaff],
  [0xffab42, 0xffcd63, 0xffeab1],
])

// 细粉的漫反射单独预绘。滚动帧只在砂脊下铺一层淡色，最上面的砂粒保持清晰。
function powder(colors: string[][]) {
  const sheet = document.createElement('canvas')
  sheet.width = 32 * 64
  sheet.height = 64
  const ctx = sheet.getContext('2d')!
  colors[1]!.forEach((color, i) => {
    const x = i*64 + 32
    const wash = ctx.createRadialGradient(x,32,0,x,32,32)
    wash.addColorStop(0, color)
    wash.addColorStop(1, color.replace('rgb(', 'rgba(').replace(')', ',0)'))
    ctx.fillStyle = wash
    ctx.fillRect(i*64,0,64,64)
  })
  return sheet
}

function createSpine() {
  return Array.from({ length: samples + 1 }, () => ({
    x: 0, y: 0, nx: 0, ny: 0, size: 0, baseSize: 0, fade: 0, dx: 0, dy: 0, df: 0, distance: 0,
    ridges: [0, 0, 0, 0],
  }))
}

function samplePath(spine: ReturnType<typeof createSpine>, { path, motion, width }: Flow) {
  const liquid = motion === 'water'
  const swirl = motion === 'vortex'
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const s = spine[i]!
    const point = path(t)
    s.x = point.x
    s.y = point.y
    // 风沙两端扬散，中段有密实的砂丘。旋涡由外向内收紧。
    s.fade = min(1, t * (liquid ? 16 : 5), (1 - t) * (swirl || liquid ? 12 : 4.5))
    s.baseSize = width * (swirl ? 1.3 - 0.92*t : 1.14 - 0.36*sin(PI*t))
  }
  for (let i = 0; i <= samples; i++) {
    const a = spine[max(0, i - 1)]!, b = spine[min(samples, i + 1)]!
    const s = spine[i]!
    // 同一段上的砂粒共享法线和插值增量。
    s.distance = max(0.001, Math.hypot(b.x - a.x, b.y - a.y))
    s.dx = b.x - s.x
    s.dy = b.y - s.y
    s.df = b.fade - s.fade
    s.nx = (a.y - b.y) / s.distance
    s.ny = (b.x - a.x) / s.distance
  }
}

export function sandStream(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const grains = particles()
  const dustDay = powder(day), dustNight = powder(night)
  // 同色的细砂一起画，避免每一粒都需要解析颜色。
  // 桶内索引范围为 -1 到 11999。
  const heads = new Int16Array(128)
  const nextGrain = new Int16Array(capacity)
  const dots = new Float32Array(capacity*5)
  const spines: ReturnType<typeof createSpine>[] = []
  const released = new Map<number, Release[]>()
  let streams: Flow[] = []
  let frame = 0, last = 0, clock = 0, lastScroll = 0
  let width = 0, height = 0, scale = 1

  let x0 = 0, y0 = 0, x1 = 0, y1 = 0
  let fullClear = true

  function includePath(spine: ReturnType<typeof createSpine>, w: number) {
    // 横移最多为流宽的 1.3 × 1.12 × (1.65 + 0.7 × 0.65) 倍，另留星芒和抗锯齿边缘。
    const margin = 3.2 * w + 24
    for (let i = 0; i <= samples; i++) {
      const p = spine[i]!
      x0 = min(x0, p.x - margin)
      y0 = min(y0, p.y - margin)
      x1 = max(x1, p.x + margin)
      y1 = max(y1, p.y + margin)
    }
  }

  function draw(flow: Flow, index: number, dark: boolean, updated: boolean) {
    const { width: w, opacity, travel, count, motion, seed, gravity = 0 } = flow
    if (opacity < 0.002 || count < 1) return
    const colors = dark ? night : day
    const powderMap = dark ? dustNight : dustDay
    const wind = clock * 1.48 + travel * tempo * 3.4 + seed
    const liquid = motion === 'water'
    const swirl = motion === 'vortex'
    const speed = liquid ? 2.68 : swirl ? 1.27 : 0.51
    const drops = released.get(seed)
    // 停滚时杯身和其他轨迹都保持不变，只推进砂脊和颗粒。
    const spine = spines[index] ??= createSpine()
    if (updated) {
      samplePath(spine, flow)
      if (!fullClear) includePath(spine, w)
    }
    for (let i = 0; i <= samples; i++) {
      const t = i / samples
      const a = spine[i]!
      const wave = t * 11 - wind
      const roll = 0.48 * sin(wave) + 0.17 * cos(1.71 * wave)
      a.size = a.baseSize * (1 + 0.12 * sin(1.7 * wave))
      if (liquid) {
        a.ridges[0] = 0.16 * roll
        a.ridges[1] = 0.4 + 0.12 * sin(wave * 0.61)
        a.ridges[2] = -0.44 + 0.08 * cos(wave * 0.85)
      } else {
        a.ridges[0] = roll
        a.ridges[1] = 0.38 * sin(0.61 * wave - 1.1) - 0.27
        a.ridges[2] = 0.53 * sin(wave * 0.84 - 1.48) + 0.26
      }
      a.ridges[3] = a.ridges[0]! * 0.7
    }
    if (count >= 3000) {
      for (let i = 0; i <= samples; i += 3) {
        const s = spine[i]!
        const r = s.size * 0.84
        const offset = s.ridges[0]! * s.size
        ctx.globalAlpha = opacity * s.fade * min(0.34, 0.64 * s.distance / r)
        ctx.drawImage(powderMap, Math.round(31*i/samples)*64,0,64,64,
          s.x+s.nx*offset-r, s.y+s.ny*offset-r, r*2,r*2)
      }
    }

    heads.fill(-1)
    const size = min(1.22, max(0.88, height / 840))
    // 托杯的砂流只沿杯底向上绕行，倒滚时也保持流向。
    const elapsed = clock * speed + (liquid ? 0 : travel * tempo)
    const limit = min(count, capacity)
    const right = width + 4, bottom = height + 4
    let g = floor(seed * 677) % capacity
    for (let i = 0; i < limit; i++, g++) {
      if (g === capacity) g = 0
      const t = fraction(grains.phase[g]! + elapsed * grains.speed[g]!)
      const k = t * samples
      const j = floor(k), f = k - j
      const a = spine[j]!
      const band = grains.band[g]!, tone = grains.tone[g]!, weight = grains.weight[g]!
      const loose = band === 3
      const age = fraction(grains.birth[g]! + clock * (1.25 + 0.6*weight))
      const lateral = (a.ridges[band]! + grains.offset[g]!) * a.size
      let x = a.x + f * a.dx + a.nx * lateral
      let y = a.y + f * a.dy + a.ny * lateral
      let hue = t
      let fade = a.fade + f * a.df
      if (loose && drops) {
        const drop = drops[i] ??= { x, y, vx: 0, vy: 0, age: 1, hue, fade }
        if (age < drop.age) {
          const inertia = samples * grains.speed[g]! * 0.48
          drop.fade = fade
          drop.hue = hue
          drop.x = x
          drop.y = y
          drop.vx = a.dx * inertia + w * grains.offset[g]!
          drop.vy = a.dy * inertia - w * weight
        }
        fade = drop.fade
        hue = drop.hue
        drop.age = age
        const coast = age * (1 - 0.46 * age)
        x = drop.x + drop.vx * coast
        y = drop.y + drop.vy * coast + gravity * age * age * weight
      }
      if (x < -4 || x > right || y < -4 || y > bottom) continue
      const tint = hue + grains.tint[g]! + bandTint[band]!
      // 先截掉最低色阶，避免 0.5 的前一个浮点数加 0.5 时被舍入到 1。
      const level = 31 * tint
      const shade = tone * 32 + (level < 0.5 ? 0 : min(31, (level + 0.5) | 0))
      const r = size * grains.width[g]!
      const flicker = tone === 3 ? 0.7 + 0.3 * cos(19 * age) : 1
      const alpha = opacity * fade * flicker
      const pos = i*5
      dots[pos] = x - r/2
      dots[pos+1] = y - r/2
      dots[pos+2] = r
      dots[pos+3] = r * (loose && drops ? 1 + age * 0.72 : weight)
      dots[pos+4] = alpha * (loose ? 0.85 * sin(PI * age) : 0.93)
      nextGrain[i] = heads[shade]!
      heads[shade] = i
    }
    for (let shade = 0; shade < heads.length; shade++) {
      // 跳过空色组，保留最后一次赋值以维持画布的结束状态。
      if (heads[shade] === -1 && shade !== heads.length - 1) continue
      ctx.fillStyle = colors[shade >> 5]![shade & 31]!
      for (let i = heads[shade]!; i !== -1; i = nextGrain[i]!) {
        const pos = i*5
        const x = dots[pos]!, y = dots[pos+1]!, r = dots[pos+2]!
        ctx.globalAlpha = dots[pos+4]!
        ctx.fillRect(x, y, r, dots[pos+3]!)
        if (shade >= 96 && i % 41 === 0 && ctx.globalAlpha > 0.62) {
          const ray = (ctx.globalAlpha - 0.62) * 18 * r
          ctx.fillRect(x - ray * 0.65, y, ray * 1.3, 0.9)
          ctx.fillRect(x, y - ray, 0.9, ray * 2)
        }
      }
    }
  }

  // 滚动时与页面同帧更新，停在转场中时只维持低帧率的细砂流动。
  let lastDark = false
  function paint(now: number, updated: boolean, dark: boolean) {
    if (last) clock += tempo * min(0.075, (now - last) / 1000)
    last = now
    lastDark = dark
    // 停滚时复用上帧范围。存在散落的砂粒或画布边界落在小数像素时仍清整屏。
    if (fullClear) ctx.clearRect(0, 0, width, height)
    else if (x1 > x0 && y1 > y0) ctx.clearRect(x0, y0, x1 - x0, y1 - y0)
    if (updated) {
      fullClear = released.size > 0 || !Number.isInteger(width * scale) || !Number.isInteger(height * scale)
      x0 = width
      y0 = height
      x1 = y1 = 0
    }
    for (let i = 0; i < streams.length; i++) draw(streams[i]!, i, dark, updated)
    if (updated && !fullClear) {
      x0 = max(0, floor(x0))
      y0 = max(0, floor(y0))
      x1 = min(width, Math.ceil(x1))
      y1 = min(height, Math.ceil(y1))
    }
  }
  function tick(now: number) {
    // 切换主题不等停滚限帧，下一帧直接用新色表重画同一条轨迹。
    const dark = document.documentElement.classList.contains('dark')
    if (dark !== lastDark || (now - lastScroll > 76 && now - last >= 32)) paint(now, false, dark)
    frame = requestAnimationFrame(tick)
  }
  function stop() {
    if (!frame) return
    cancelAnimationFrame(frame)
    frame = last = 0
    streams = []
    released.clear()
    canvas.hidden = true
    ctx.clearRect(0, 0, width, height)
  }
  function update(next: Flow[]) {
    if (!next.length) return stop()
    // 跳转、换段、窗口缩放时丢弃旧坐标。连续滚动时保留上帧脱离的砂粒。
    const viewportWidth = innerWidth, viewportHeight = innerHeight
    const resized = width !== viewportWidth || height !== viewportHeight
    if (resized) released.clear()
    for (const key of released.keys()) {
      if (!next.some(flow => flow.seed === key)) released.delete(key)
    }
    for (const flow of next) {
      if (!flow.gravity) continue
      const previous = streams.find(old => old.seed === flow.seed)
      if (!previous || Math.abs(previous.travel - flow.travel) > 0.34 || !released.has(flow.seed)) {
        released.set(flow.seed, [])
      }
    }
    streams = next
    const dpr = min(1.75, devicePixelRatio || 1)
    if (resized || dpr !== scale) {
      width = viewportWidth
      height = viewportHeight
      scale = dpr
      canvas.width = Math.ceil(width * scale)
      canvas.height = Math.ceil(height * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }
    if (!frame) {
      canvas.hidden = false
      frame = requestAnimationFrame(tick)
    }
    lastScroll = Number(document.timeline.currentTime ?? performance.now())
    paint(lastScroll, true, document.documentElement.classList.contains('dark'))
  }
  return { update, stop }
}
