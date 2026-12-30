import { phase } from './farewell'

// 以 100 为大写字高。outline 是最终字面，pen 是星砂抵达各笔画的先后顺序。
interface Letter {
  width: number
  duration: number
  outline: string
  pen: string
}

const M: Letter = {
  width: 124, duration: 0.62,
  outline: 'M0 100V97Q12 96 13 83L16 13Q15 4 3 3V0H32L64 74L96 0H122V3Q110 4 111 14L114 85Q115 96 125 97V100H86V97Q97 96 97 85L94 17L58 101H55L21 18L19 83Q18 96 31 97V100Z',
  pen: 'M15 98L18 3L59 94L99 4L107 98',
}
const Y: Letter = {
  width: 104, duration: 0.46,
  outline: 'M0 0H43V3Q30 4 36 15L57 51L78 14Q84 4 71 3V0H104V3Q94 4 86 16L61 58V82C61 99 51 106 30 111C43 103 44 95 44 82V60L16 14Q10 4 0 3Z',
  pen: 'M12 2L53 58M89 2L53 58L52 89Q50 102 36 107',
}
const S: Letter = {
  width: 74, duration: 0.47,
  outline: 'M65 24H62C56 8 47 3 34 3C22 3 14 10 14 19C14 42 70 39 70 72C70 91 54 103 33 103Q15 103 4 96L2 73H5C11 90 20 98 35 98C48 98 57 91 57 81C57 57 2 60 2 26C2 10 16 -3 35 -3C49 -3 57 3 64 -2H66Z',
  pen: 'M63 21C57 -6 9 -8 9 22C9 51 63 46 63 77C63 106 13 108 4 79',
}
const K: Letter = {
  width: 107, duration: 0.48,
  outline: 'M0 0H41V3Q29 4 29 14V52L68 12Q76 3 64 3V0H101V3Q89 3 77 14L47 44L85 86Q95 97 106 98V101C80 103 73 99 62 86L35 54L29 60V86Q29 96 41 97V100H0V97Q12 96 12 86V14Q12 4 0 3Z',
  pen: 'M20 2V99M87 2L27 58M38 49L73 88Q84 99 102 99',
}
const I: Letter = {
  width: 43, duration: 0.22,
  outline: 'M0 0H43V3Q30 4 30 14V86Q30 96 43 97V100H0V97Q13 96 13 86V14Q13 4 0 3Z',
  pen: 'M21 0V100',
}
const L: Letter = {
  width: 82, duration: 0.33,
  outline: 'M0 0H43V3Q29 4 29 15V85Q29 95 40 95H50Q71 95 79 74H82L75 100H0V97Q12 96 12 86V14Q12 4 0 3Z',
  pen: 'M20 1V89Q20 98 34 98H60Q74 98 79 81',
}

const words = [[M, Y], [S, K, I, L, L]]
const tracking = 17
const duration = 3.6
const { cos, sin, PI, max, min } = Math

// 字形只采样一次。按与落笔轨迹的距离分派砂粒，曲线和折笔也沿真实笔顺显现。
function lettering() {
  const mask = document.createElement('canvas')
  mask.width = 132
  mask.height = 124
  const ctx = mask.getContext('2d', { willReadFrequently: true })!
  ctx.translate(3, 6)
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  const masks = new Map<Letter, { outline: Path2D; pixels: Uint8ClampedArray; pen: Float64Array }>()
  function sample(letter: Letter) {
    const cached = masks.get(letter)
    if (cached) return cached
    const outline = new Path2D(letter.outline)
    ctx.clearRect(-3, -6, mask.width, mask.height)
    ctx.fill(outline)
    const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data
    path.setAttribute('d', letter.pen)
    const length = path.getTotalLength()
    // 连续存放 101 对坐标，避免每粒砂都跨 DOM 边界读取 SVGPoint。
    const pen = new Float64Array(202)
    for (let i = 0; i <= 100; i++) {
      const p = path.getPointAtLength(length*i/100)
      pen[2*i] = p.x
      pen[2*i+1] = p.y
    }
    const glyph = { outline, pixels, pen }
    masks.set(letter, glyph)
    return glyph
  }
  let state = 2203
  const random = () => (state = Math.imul(1664525, state) + 1013904223 >>> 0) / 4294967296
  function makeGlyph(letter: Letter, x: number, start: number, end: number) {
    const { outline, pixels, pen } = sample(letter)
    const grains = []
    for (let j = 3; j < pixels.length; j += 4) {
      if (pixels[j]! < 90 || random() > 0.61) continue
      const px = (j >> 2) % mask.width - 3, py = Math.floor((j >> 2)/mask.width) - 6
      let nearest = Infinity, step = 0
      for (let k = 0; k < pen.length; k += 2) {
        const d = (pen[k]!-px)**2 + (pen[k+1]!-py)**2
        if (d < nearest) {
          nearest = d
          step = k/200
        }
      }
      const at = start + step*(end-start) + (random()-0.5)*0.052
      const seed = random(), weight = random()
      // 速度和横向散布独立取样，切口两端自然稀疏，避免形成两条硬边色块。
      const home = (random()+random())*0.57 - 0.09
      const scatter = (random() + random() + random() - 1.5) * (random() < 0.17 ? 2.2 : 0.8)
      const lane = random()
      grains.push({
        x: px, y: py, at, leave: weight*0.22 + (at-0.43)*0.23,
        home, scatter, ridge: lane < 0.65 ? 0 : lane < 0.85 ? -1 : 1,
        seed, weight, tone: Math.floor(random()*5),
      })
    }
    const flight = new Float64Array(grains.length*2)
    return { x, start, end, outline, pen, grains, flight, lastProgress: NaN }
  }
  // 两股砂流同时起笔。按每个词的笔画长度分配落砂时间，左边稍早完成。
  return words.map((letters, i) => {
    const width = letters.reduce((n, letter) => n + letter.width, 0) + tracking*(letters.length-1)
    const length = letters.reduce((n, letter) => n + letter.duration, 0)
    let x = -width/2, start = 0.46
    const glyphs = letters.map(letter => {
      const end = start + (i ? 0.43 : 0.34) * letter.duration / length
      const glyph = makeGlyph(letter, x, start, end)
      start = end
      x += letter.width + tracking
      return glyph
    })
    return { side: i ? 1 : -1, width, glyphs }
  })
}

const twilight = {
  top: '#75caff', mid: '#b8ceff', base: '#ffacca', edge: '#6586b1',
  stars: ['#60b7ed', '#97baf5', '#f598bd', '#a2d9ff', '#ffffff'], light: '#ef92b8',
  dust: ['#ff75ac', '#ffbad3', '#ff95be', '#f36e9f', '#fff6fb', '#298fd2', '#86ceff', '#56baff', '#79cdfa', '#edfbff'],
}
const midnight = {
  top: '#fff3ce', mid: '#d9f6ff', base: '#aca2ff', edge: '#171139',
  stars: ['#98defb', '#ffdc97', '#e1caff', '#96a4ff', '#ffffff'], light: '#ffdfa1',
  dust: ['#5336d8', '#6971ff', '#91acff', '#ffbc48', '#eefaff', '#4789ff', '#3658ea', '#aadfff', '#ffc55a', '#ebf8ff'],
}
type Colors = typeof twilight
type Context = CanvasRenderingContext2D

function flare(ctx: Context, x: number, y: number, radius: number, color: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(radius, radius)
  ctx.beginPath()
  ctx.moveTo(0, -1)
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(0.08, -0.08, 1, 0)
    ctx.rotate(PI/2)
  }
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

// 两侧星轨共用同一组基础高度，只有最后一项随时间摆动。
const starCount = 95
const starHeights = Array.from({ length: starCount }, (_, i) => 25*cos(i/starCount*PI) + 11*sin(i*6.14))

// 字形两侧的星轨和碎星，随书写的光点从左向右点亮。
function constellation(ctx: Context, colors: Colors, time: number, side: number, width: number, progress: number) {
  const reveal = phase(progress, side < 0 ? 0.66 : 0.75, 1)
  if (!reveal) return
  ctx.save()
  ctx.translate(side*width/2, 50)
  ctx.scale(side, side)
  ctx.globalAlpha = 0.76*reveal
  ctx.lineWidth = 1.6
  const gradient = ctx.createLinearGradient(16,0,181,0)
  gradient.addColorStop(0, 'transparent')
  gradient.addColorStop(0.5, colors.stars[1]!)
  gradient.addColorStop(1, 'transparent')
  ctx.strokeStyle = gradient
  ctx.beginPath()
  ctx.moveTo(15, 26)
  ctx.bezierCurveTo(76, 26, 102, -38, 188, -20)
  ctx.stroke()
  for (let i = 0; i < starCount; i++) {
    const a = i/starCount
    const x = 22 + 149*a
    const y = starHeights[i]! + 9*sin(i*2.86 + time*0.44)
    ctx.fillStyle = colors.stars[i%5]!
    ctx.globalAlpha = reveal*(0.42 + 0.32*cos(1.6*time+i))
    ctx.fillRect(x,y,i%3+1,i%3+1)
  }
  ctx.globalAlpha = reveal
  flare(ctx, 91, 1, 15 + 3*cos(time*1.8), colors.light)
  flare(ctx, 130, -32, 7, colors.stars[0]!)
  ctx.restore()
}

type Glyph = ReturnType<typeof lettering>[number]['glyphs'][number]

// 切口和落点都换算到字形坐标。每粒砂沿自己的弧线飞向预先采样的笔画，
// 滚动决定行程，时钟只扰动散砂和星光，因此停滚、倒滚不需要重启书写。
function drawLetter(ctx: Context, glyph: Glyph, colors: Colors, ink: CanvasGradient,
  time: number, progress: number, side: number, originX: number, originY: number, reach: number) {
  const { start, end, outline, pen, grains } = glyph
  const fill = phase(progress, end - 0.018, end + 0.092)
  ctx.lineJoin = 'round'
  if (fill > 0) {
    ctx.strokeStyle = colors.edge
    ctx.lineWidth = colors === midnight ? 3.2 : 2.5
    ctx.globalAlpha = 0.8*fill
    ctx.stroke(outline)
    ctx.globalAlpha = fill
    ctx.fillStyle = ink
    ctx.fill(outline)
  }
  let lastColor = ''
  if (fill < 1) {
    const dustOffset = side < 0 ? 0 : 5
    const reveal = phase(progress, 0, 0.115)
    // 停滚时复用弧线和纵向进度。起点、尺寸与时钟扰动仍按当前帧计算。
    const { flight } = glyph
    const changed = progress !== glyph.lastProgress
    glyph.lastProgress = progress
    for (let i = 0; i < grains.length; i++) {
      const g = grains[i]!
      const fly = phase(progress, g.leave, g.at)
      const loose = 1 - fly
      let x = g.x, y = g.y
      if (loose > 0) {
        const k = 2*i
        if (changed) {
          flight[k] = sin(PI*fly)
          flight[k+1] = fly**3
        }
        const wave = flight[k]!
        const curl = sin(8*fly - 2.2*time + 4*g.home + 1.5*g.ridge)
        const jitter = sin(3.1*time + 27*g.seed)
        x += loose*(originX + side*reach*g.home - x + 11*jitter)
          + wave*(14*g.scatter + 24*(g.weight-0.5))
        y = 50 + (y-50)*flight[k+1]! + originY*loose
          + loose*(g.scatter*(9 + 13*reveal) + 8*curl + 5*jitter)
          + wave*(side*55 + 21*curl + 29*g.ridge + g.scatter*18)
      }
      const d = 1.8 + g.weight*2.9 + loose*0.8
      const color = loose > 0.015 ? colors.dust[dustOffset + g.tone]!
        : g.tone === 4 ? colors.stars[4]! : colors.mid
      if (color !== lastColor) ctx.fillStyle = lastColor = color
      ctx.globalAlpha = reveal * (1-fill) * (0.16 + 0.84*fly) * (0.52 + 0.46*g.seed)
      ctx.fillRect(x,y,d,d)
    }
    if (progress > start && progress < end) {
      const cursor = (progress-start)/(end-start)
      const tip = Math.round(cursor*100)*2
      ctx.globalAlpha = sin(PI*cursor)
      flare(ctx,pen[tip]!,pen[tip+1]!,15,colors.light)
      flare(ctx,pen[tip]!,pen[tip+1]!,9,'#ffffff')
    }
  }
  if (!fill) return
  // 轻微的晶砂反光与印在笔画内的小星点。
  for (let i = 4; i < grains.length; i += 21) {
    const g = grains[i]!
    const shine = 0.5 + 0.5 * cos(time*1.54 + g.seed*47)
    ctx.globalAlpha = fill * (0.18 + 0.58 * shine)
    const color = i%2 ? '#ffffff' : colors.stars[g.tone]!
    if (color !== lastColor) ctx.fillStyle = lastColor = color
    ctx.fillRect(g.x-1,g.y-1,2,2)
  }
  const glint = grains[23]!
  const twinkle = max(0, cos(time*1.37 + glyph.x*0.078)) ** 8
  ctx.globalAlpha = twinkle*fill
  flare(ctx, glint.x, glint.y, 8, '#ffffff')
}

export function skillStardust(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const host = canvas.parentElement!
  const groups = lettering()
  let width = 0, height = 0, cap = 0
  let frame = 0, started = 0, last = 0, split = 0
  let active = false, reduced = false
  let scroll: number | undefined, cutY = 0, cutWidth = 0

  function resize() {
    width = canvas.clientWidth
    // 只在飞砂时为切口与两条弧线扩展画布，字号始终由标题容器决定。
    cap = min(host.clientHeight/1.06, width / 1530 * 100)
    const extra = !reduced && (scroll === undefined || (scroll > 0 && scroll < 1))
      ? Math.abs(cutY) + cap : 0
    height = 2 * Math.ceil(cap + extra)
    canvas.style.height = height + 'px'
    const dpr = min(2.5, max(1.5, devicePixelRatio))
    canvas.width = Math.round(width*dpr)
    canvas.height = Math.round(height*dpr)
  }

  function draw(now: number) {
    if (!ctx || !width || !height) return
    last = now
    const time = reduced ? duration : max(0, (now-started)/1000)
    const progress = reduced ? 1 : scroll ?? min(1, time/duration)
    const colors = document.documentElement.classList.contains('dark') ? midnight : twilight
    ctx.resetTransform()
    ctx.clearRect(0,0,canvas.width,canvas.height)
    const unit = cap / 100
    const scale = unit * canvas.width / width
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2 - 50*scale)
    // 让两组字靠近中轴，同时给较长的 SKILL 和内侧星点留出空间。
    const offset = (max(2.9*cap, min(width*0.17, 130)) + split*width) / unit
    const ink = ctx.createLinearGradient(0, 0, 0, 100)
    ink.addColorStop(0, colors.top)
    ink.addColorStop(0.52, colors.mid)
    ink.addColorStop(1, colors.base)
    for (const group of groups) {
      const { side, glyphs } = group
      const center = side * offset
      ctx.save()
      ctx.translate(center,0)
      constellation(ctx,colors,time,side,group.width,progress)
      for (const glyph of glyphs) {
        ctx.save()
        ctx.translate(glyph.x,0)
        drawLetter(ctx, glyph, colors, ink, time, progress, side, -center-glyph.x,
          cutY/unit, cutWidth ? cutWidth/unit : 118)
        ctx.restore()
      }
      ctx.globalAlpha = phase(progress, 0.78, 1)
      flare(ctx, -side*(group.width/2+43), 50, 13+2*sin(time*1.6), colors.light)
      ctx.restore()
    }
  }

  function tick(now: number) {
    const writing = scroll === undefined ? now-started < duration*1000 : scroll < 1
    if (now-last >= 1000/(writing ? 48 : 16)) draw(now)
    frame = requestAnimationFrame(tick)
  }

  // 桌面按切字转场进度采样，移动端没有这段滚动轨道，沿用按时间拼字。
  function update(show: boolean, staticTitle: boolean, separation = 0,
    progress?: number, originY = 0, halfWidth = 0) {
    if (show === active && staticTitle === reduced && separation === split &&
        progress === scroll && originY === cutY && halfWidth === cutWidth) return
    const resizeNeeded = !active || staticTitle !== reduced || originY !== cutY || (progress === 1) !== (scroll === 1)
    split = separation
    reduced = staticTitle
    scroll = progress
    cutY = originY
    cutWidth = halfWidth
    const now = performance.now()
    if (show && !active) started = now
    if (show !== active) canvas.style.visibility = show ? '' : 'hidden'
    active = show
    if (!active || reduced) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    if (!active) return
    if (resizeNeeded || !width || !height) resize()
    draw(now)
    if (!reduced && !frame) frame = requestAnimationFrame(tick)
  }

  const bounds = new ResizeObserver(() => {
    resize()
    if (active) draw(performance.now())
  })
  bounds.observe(host)
  const theme = new MutationObserver(() => {
    if (active) draw(performance.now())
  })
  theme.observe(document.documentElement, { attributeFilter: ['class'] })
  host.classList.add('has-stardust')

  return {
    update,
    dispose() {
      cancelAnimationFrame(frame)
      bounds.disconnect()
      theme.disconnect()
      host.classList.remove('has-stardust')
    },
  }
}
