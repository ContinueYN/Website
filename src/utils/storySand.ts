import { phase, type Point } from './farewell'
import { release } from './pour'
import { sandStream, type Flow } from './sandStream'

interface Props {
  glass: HTMLElement
  lead: HTMLElement
  stage: HTMLElement
  layoutRevision: () => number
  cupPose: () => CupPose | undefined
}

const { sin, cos, PI, min, max } = Math
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const unit = () => min(1.24, innerWidth / 1110, innerHeight / 810)

interface Dune {
  x: number
  y: number
  span: number
  depth: number
  slope: number
  scatter: number
}

// 两层错开的风沙横穿整个画面。迎风坡缓，背风面陡，减速后松散的砂粒从脊线滑落。
function sweep(dune: Dune, travel: number, opacity: number, flows: Flow[]) {
  const { x, y, span, depth, slope, scatter } = dune
  const u = unit()
  const bank = 0.74*sin(1.75*travel - 1.32)
  const phase1 = 2.1*travel, phase2 = 0.55*travel
  for (const veil of [0, 1]) {
    const amplitude = u*(21 + 19*veil) + depth*0.18
    const stretch = 0.5 + 0.058*veil
    const shift = 0.042*veil
    flows.push({
      motion: 'wind',
      path(t) {
        const s = 2*t - 1
        const ripple = sin(2.65*PI*t - phase1 + veil) + 0.36*sin(5.7*PI*t - phase2)
        const crest = 0.16 - 1.18*s*s*(1 + bank*s)
        return {
          x: x - span * (s*stretch - shift),
          y: y + depth*crest + s*slope + amplitude*ripple
            + u*(scatter*(86 + 48*t) - veil*20),
        }
      },
      travel: travel * (1 - 0.27*veil),
      seed: 1 + veil,
      width: u * (42 - 13*veil + 46*scatter),
      gravity: u * (143 + 97*scatter),
      count: veil ? 6600 : 11800,
      opacity: opacity * (veil ? 0.75 : 1),
    })
  }
}

// 翻到侧面时改跟主牌，砂粒随翻面松散下落，正面朝向观众时完全消失。
function deal({ glass, lead }: Props, p: number, angle: number, flows: Flow[]) {
  const u = unit()
  const box = (angle < 90 ? glass : lead).getBoundingClientRect()
  const enter = phase(p, 0.085, 0.377)
  const turn = phase(p, 0.235, 0.52)
  const fade = phase(angle, 36, 180)
  const scatter = 0.36 * fade
  const span = max(box.width*1.52, 814*u)
  const center = box.left + box.width/2
  sweep({
    x: mix(innerWidth - 0.08*span, center, enter) + (76 - 115*scatter)*u,
    y: mix(innerHeight*0.27, min(box.bottom - 30*u, innerHeight - 145*u), enter)
      - 31*u*sin(turn*PI),
    span: span + 148*u*scatter,
    depth: u*(192 + 63*sin(PI*turn)),
    slope: 100*u*cos(PI*turn),
    scatter,
  }, 2.15*p, phase(p,0.085,0.2)*(1-fade), flows)
}

// 塌缩时舞台固定，只有黑洞在旋转、缩放。复用舞台的尺寸失效通知，避免每帧强制布局。
function measureVortex(stage: HTMLElement, hole: HTMLElement, orb: HTMLElement | null, revision: number) {
  const rect = stage.getBoundingClientRect()
  const height = orb ? 0 : hole.clientHeight
  return {
    revision, hole, orb, diameter: orb?.style.width,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    offset: height * 0.02,
    radius: orb ? orb.offsetWidth / 2 : 0.17 * Math.hypot(hole.clientWidth / 2, height * 0.52),
  }
}

// 同一片砂云被卷入吸积盘。半径越小，角速度越高，进入黑洞后逐渐消隐。
function vortex(base: ReturnType<typeof measureVortex>, p: number, flows: Flow[]) {
  const u = unit()
  const { hole } = base
  const scale = Number(hole.style.getPropertyValue('--shrink'))
  const twist = parseFloat(hole.style.getPropertyValue('--twist')) * Math.PI/180
  const offset = base.offset * scale
  const cx = base.x + offset*Math.sin(twist)
  const cy = base.y - offset*Math.cos(twist)
  const radius = scale * base.radius
  const squeeze = phase(p, 0, 0.2)
  const fade = phase(p, 0.19, 0.292)
  const outer = u*(326 - 143*squeeze)*(1 - 0.88*fade)
  const inner = max(1, radius*(0.88 - 0.28*fade))
  for (const [i, start] of [0, 2.57, 4.13].entries()) {
    const reach = outer * (1 - i*0.14)
    flows.push({
      motion: 'vortex',
      path(t) {
        const r = inner + reach*(1-t)
        const angle = start + twist + 2.84*Math.log((inner + reach)/r)
        return { x: cx + cos(angle)*r, y: cy + sin(angle)*r }
      },
      width: u*(59 - 19*squeeze + 4*i), seed: 8+i,
      opacity: phase(p, 0, 0.066)*(1-fade)*(1 - i*0.22),
      travel: p*2.7, count: 8400 - 1750*i,
    })
  }
}

// 杯身中心为屏幕坐标，宽高和圆角半径已应用当前缩放。
export interface CupPose extends Point {
  cos: number
  sin: number
  tilt: number
  radius: number
  w: number
  h: number
}

// 沿同一条路径推进砂头、收起砂尾。负距离在屏幕底边与杯底之间，
// 正距离沿杯底、右下圆角和右壁延伸。倒滚时按原路退回屏幕下方。
function supportCup(cup: CupPose, p: number, flows: Flow[]) {
  const { radius, w, h, tilt } = cup
  const u = unit()
  const lift = phase(p, 0, 0.137)
  const base = w * (0.67 - 0.055 * tilt)
  const side = h * (0.56 + 0.055 * tilt)
  const r = radius + u * 12
  const arc = r * PI / 2
  const cx = w / 2 - radius, cy = h / 2 - radius
  const dip = u * 18
  const project = (dx: number, dy: number) => ({
    x: cup.x + dx * cup.cos + dy * cup.sin,
    y: cup.y + dy * cup.cos - dx * cup.sin,
  })

  // 入场的弧线从视口外起步，末端切线与倾斜杯底一致。
  const join = project(cx - base, cy + r + dip)
  const fromX = join.x - min(0.16 * innerWidth, 178 * u)
  const fromY = max(innerHeight + 28 * u, join.y + 36 * u)
  const approach = 1.12 * Math.hypot(join.x - fromX, join.y - fromY)
  const slope = 2 * dip / base
  const handle = approach / (3 * Math.hypot(1, slope))
  const controlX = join.x - handle * (cup.cos - slope * cup.sin)
  const controlY = join.y + handle * (cup.sin + slope * cup.cos)
  const tail = -approach * (1 - phase(p, 0.102, 0.248))
  const head = -approach * (1 - phase(p, 0, 0.082))
    + (base + arc + side) * phase(p, 0.034, 0.198)
  const length = head - tail
  flows.push({
    motion: 'water', seed: 12, travel: p,
    path(t) {
      const distance = tail + t * length
      if (distance < 0) {
        const b = -distance / approach, a = 1 - b
        const k0 = a*a*a, k1 = 3*a*a*b, k2 = 3*a*b*b, k3 = b*b*b
        return {
          x: k0*join.x + k1*controlX + k2*(fromX + 14*u) + k3*fromX,
          y: k0*join.y + k1*controlY + k2*mix(fromY, join.y, 0.56) + k3*fromY,
        }
      }
      const d = distance - base
      let dx, dy
      if (d < 0) {
        dx = cx + d
        dy = cy + r + dip * (d / base) ** 2
      } else if (d <= arc) {
        dx = cx + r * sin(d / r)
        dy = cy + r * cos(d / r)
      } else {
        const f = (d - arc) / side
        dx = cx + r + u * (7 * sin(PI * f) ** 2 + 13 * f ** 3)
        dy = cy - (d - arc)
      }
      return project(dx, dy)
    },
    width: u * (25 + 10 * lift),
    count: min(11500, length * 17),
    opacity: phase(p, 0, 0.075) * (1 - phase(p, release - 0.107, release)),
  })
}

export function storySand(canvas: HTMLCanvasElement, props: Props) {
  const sand = sandStream(canvas)
  let base: ReturnType<typeof measureVortex> | undefined
  function render(enabled: boolean, home: number, heroAngle: number, orbit: number, tide: number) {
    const flows: Flow[] = []
    if (!enabled || orbit <= 0 || orbit >= 0.292) base = undefined
    if (enabled) {
      if (home > 0.085 && heroAngle < 180) deal(props, home, heroAngle, flows)
      else if (orbit > 0 && orbit < 0.292) {
        const hole = base?.hole ?? props.stage.querySelector<HTMLElement>('.black-hole')!
        const orb = hole.querySelector<HTMLElement>('.bh-orb')
        const revision = props.layoutRevision()
        // WebGL 延迟挂载、降级或重新适配尺寸时，核心的半径也会变化。
        if (!base || base.revision !== revision || base.orb !== orb || base.diameter !== orb?.style.width) {
          base = measureVortex(props.stage, hole, orb, revision)
        }
        vortex(base, orbit, flows)
      } else if (tide > 0 && tide < release) {
        const cup = props.cupPose()
        if (cup) supportCup(cup, tide, flows)
      }
    }
    sand.update(flows)
  }
  return Object.assign(render, { dispose: sand.stop })
}
