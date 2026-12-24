<template>
  <canvas
    ref="canvasRef"
    class="particle-canvas"
    aria-hidden="true"
    :style="canvasStyle"
  ></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import type { CSSProperties } from 'vue'

/**
 * ArtBackground —— 油画家式背景「湖畔昼夜」
 *
 * 浅色「晨曦湖岸」Morning by the Lake
 *   · 浅粉与浅蓝交融的天空 + 大片大片相互遮掩的云（浅蓝 / 浅粉渐变）+ 纷飞的半透明叶片
 *   · 下方是平静的湖面 —— 指针像指尖按入水面：移动处压出一圈随指针
 *     移动的凹痕，按住拖动会留下渐渐愈合的划痕；浮光尘埃被指尖轻轻推开
 *
 * 深色「银河夜」Milky Way Night
 *   · 斜贯夜空的写实银河：低分辨率噪声场烘焙的蓝紫星云 + 暖金核球；半分辨率云粒纹理以星云亮度为遮罩叠回，
 *     再用独立暗尘层（主裂谷 / 丝状暗纹 / 暗云团）剪出发光云与暗尘交织的层次，最后补一层彩色星云薄纱
 *   · 动效：整片夜空缓慢平移微旋摇移、银河各处星云光团呼吸明灭并轻微游移、密集近星闪烁（含光晕与十字星芒）
 *   · 沿银河聚集的密集微星与带光晕亮星；油画尾迹的流星雨（带碎屑星尘），鼠标扫过溅起星屑
 *
 * 性能设计
 *   · 渐变 / 光晕 / 波环 / 流星尾迹 / 星晕 → 全部预烘焙为离屏贴图
 *   · 天空、山峦、村落、星野等静态层一次性绘制，每帧整层贴回
 *   · 银河噪声场按 performance 时间片分帧烘焙并按尺寸缓存；浅色模式下空闲预热，切主题不再同步卡主线程
 *   · DPR 上限 1.75；数量上限 + 距离节流；prefers-reduced-motion 自动降级（摇移/游移停止）
 */

interface Props {
  particleCount?: number
  connectDistance?: number
  isDark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  particleCount: 80,
  connectDistance: 100,
  isDark: false
})

// ---------- 画布基础 ----------
const canvasRef = ref<HTMLCanvasElement | null>(null)
const canvasStyle = computed<CSSProperties>(() => ({
  position: 'fixed',
  top: '0',
  left: '0',
  width: '100%',
  height: '100%',
  zIndex: '-1',
  pointerEvents: 'none'
}))

let ctx: CanvasRenderingContext2D | null = null
let rafId = 0
let cssW = 0
let cssH = 0
let dpr = 1
let time = 0
let lastTs = 0

const isSwitching = ref(false)

const REDUCED = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false

// ---------- 工具 ----------
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!
}

function hexRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ]
}

function rgba(hex: string, a: number): string {
  const [r, g, b] = hexRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${a})`
}


// ============================================================
//  贴图烘焙（sprite）—— 一切渐变与光晕只创建一次
// ============================================================
const spriteCache = new Map<string, HTMLCanvasElement>()

function makeSprite(size: number, draw: (x: CanvasRenderingContext2D, n: number) => void): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const x = c.getContext('2d')
  if (x) draw(x, size)
  return c
}

/** 柔光圆 */
function glowSprite(color: string, size = 128): HTMLCanvasElement {
  const key = `glow:${color}:${size}`
  let s = spriteCache.get(key)
  if (s) return s
  s = makeSprite(size, (x, n) => {
    const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2)
    g.addColorStop(0, rgba(color, 1))
    g.addColorStop(0.28, rgba(color, 0.5))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(0, 0, n, n)
  })
  spriteCache.set(key, s)
  return s
}

/** 水波环：中心柔光 + 三层软波环（最外环即波前亮边） */
function ringSprite(color: string, size = 256): HTMLCanvasElement {
  const key = `ring:${color}:${size}`
  let s = spriteCache.get(key)
  if (s) return s
  s = makeSprite(size, (x, n) => {
    const c = n / 2
    const g = x.createRadialGradient(c, c, 0, c, c, n * 0.22)
    g.addColorStop(0, rgba(color, 0.3))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(0, 0, n, n)
    const rings = [
      { f: 0.24, w: 3.0, a: 0.12 },
      { f: 0.33, w: 4.0, a: 0.24 },
      { f: 0.42, w: 5.5, a: 0.45 }
    ]
    x.lineCap = 'round'
    for (const r of rings) {
      x.strokeStyle = rgba(color, r.a)
      x.lineWidth = r.w
      x.beginPath()
      x.arc(c, c, n * r.f, 0, Math.PI * 2)
      x.stroke()
    }
  })
  spriteCache.set(key, s)
  return s
}

/**
 * 云朵贴图：底部较平、顶部起伏的云团，整体按「上浅下深」着色。
 * 每朵云自带一组浅蓝 / 浅粉渐变（top → bottom），烘焙一次、每帧只做 drawImage。
 */
const cloudCache = new Map<string, HTMLCanvasElement>()
const CLOUD_W = 760
const CLOUD_H = 340

function cloudSprite(top: string, bottom: string, seed: number): HTMLCanvasElement {
  const key = `cloud:${top}:${bottom}:${seed}`
  const hit = cloudCache.get(key)
  if (hit) return hit

  const c = document.createElement('canvas')
  c.width = CLOUD_W
  c.height = CLOUD_H
  const x = c.getContext('2d')
  if (!x) return c

  let sd = seed * 9301 + 49297
  const rnd = () => {
    sd = (sd * 16807) % 2147483647
    return sd / 2147483647
  }

  // 1) 形状：中间高两边低的云团 + 顶上再叠一层小云包 + 一条扁平的云底
  const puffs: Array<[number, number, number, number]> = []
  const n = 11 + Math.floor(rnd() * 5)
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const arch = Math.sin(t * Math.PI)
    const px = CLOUD_W * (0.13 + 0.74 * t) + (rnd() - 0.5) * 34
    const pr = 48 + arch * 62 + rnd() * 26
    const py = CLOUD_H * 0.74 - arch * CLOUD_H * 0.26 - rnd() * 22
    puffs.push([px, py, pr, pr * (0.62 + rnd() * 0.18)])
  }
  const m = 5 + Math.floor(rnd() * 3)
  for (let i = 0; i < m; i++) {
    const t = 0.24 + (i / Math.max(1, m - 1)) * 0.52 + (rnd() - 0.5) * 0.06
    const arch = Math.sin(t * Math.PI)
    const pr = 34 + arch * 30 + rnd() * 18
    puffs.push([
      CLOUD_W * t,
      CLOUD_H * 0.74 - arch * CLOUD_H * 0.4 - rnd() * 20,
      pr,
      pr * (0.7 + rnd() * 0.16)
    ])
  }
  for (const [px, py, rx, ry] of puffs) {
    // 核心实、边缘软：云团之间才有清楚的轮廓，前后遮掩才看得出来
    const g = x.createRadialGradient(px, py, 0, px, py, rx)
    g.addColorStop(0, 'rgba(255, 255, 255, 1)')
    g.addColorStop(0.6, 'rgba(255, 255, 255, 0.94)')
    g.addColorStop(0.86, 'rgba(255, 255, 255, 0.42)')
    g.addColorStop(1, 'rgba(255, 255, 255, 0)')
    x.save()
    x.translate(px, py)
    x.scale(1, ry / rx)
    x.translate(-px, -py)
    x.fillStyle = g
    x.beginPath()
    x.arc(px, py, rx, 0, Math.PI * 2)
    x.fill()
    x.restore()
  }
  // 云底：把下缘补平
  const belly = x.createLinearGradient(0, CLOUD_H * 0.58, 0, CLOUD_H * 0.94)
  belly.addColorStop(0, 'rgba(255, 255, 255, 0)')
  belly.addColorStop(0.5, 'rgba(255, 255, 255, 0.85)')
  belly.addColorStop(1, 'rgba(255, 255, 255, 0)')
  x.fillStyle = belly
  x.beginPath()
  x.ellipse(CLOUD_W * 0.5, CLOUD_H * 0.76, CLOUD_W * 0.38, CLOUD_H * 0.17, 0, 0, Math.PI * 2)
  x.fill()

  // 2) 着色：只给已有的云形上色（source-in），上浅下深
  x.globalCompositeOperation = 'source-in'
  const tint = x.createLinearGradient(0, CLOUD_H * 0.1, 0, CLOUD_H * 0.95)
  tint.addColorStop(0, top)
  tint.addColorStop(1, bottom)
  x.fillStyle = tint
  x.fillRect(0, 0, CLOUD_W, CLOUD_H)

  // 3) 体积：左上受光的柔光（source-atop 只落在云上）
  x.globalCompositeOperation = 'source-atop'
  for (const [px, py, rx] of puffs) {
    const hx = px - rx * 0.28
    const hy = py - rx * 0.34
    const g = x.createRadialGradient(hx, hy, 0, hx, hy, rx * 0.9)
    g.addColorStop(0, 'rgba(255, 255, 255, 0.3)')
    g.addColorStop(1, 'rgba(255, 255, 255, 0)')
    x.fillStyle = g
    x.beginPath()
    x.arc(hx, hy, rx * 0.9, 0, Math.PI * 2)
    x.fill()
  }
  x.globalCompositeOperation = 'source-over'

  cloudCache.set(key, c)
  return c
}

/** 云的配色：浅蓝渐变 / 浅粉渐变 / 蓝粉交融 */
const CLOUD_TINTS: Array<[string, string]> = [
  ['#f2f9ff', '#a9d4f6'],
  ['#e3f1fe', '#8fc4f0'],
  ['#fff3f8', '#f8b9d5'],
  ['#fde6f0', '#f3a5c8'],
  ['#e6f2ff', '#f7c3dc'],
  ['#fdeaf3', '#b7d9f7']
]

/**
 * 叶片贴图：无色透明玻璃叶身（透光渐变、内缘折射亮边、镜面高光、白边切边）
 * + 发光叶脉（粉光 / 蓝光，柔光宽晕 → 饱和光带 → 亮芯，裁切在叶身内不向外晕染）。
 * 两种叶形：卵形锯齿 / 橡叶；每种按随机种子微调轮廓、弯曲与叶脉，
 * 叶尖朝上，绕自身中心旋转 / 翻转使用。
 */
const leafCache = new Map<string, HTMLCanvasElement>()
const LEAF_SIZE = 240
// 贴图实际占用区域（含投影余量）：绘制时只提交这块子矩形，减少逐帧透明像素混合
const LEAF_DRAW = { sx: 44, sy: 32, sw: 160, sh: 208 } as const
const LEAF_SPECIES = ['ovate', 'oak'] as const
type LeafSpecies = (typeof LEAF_SPECIES)[number]

interface LeafTint {
  vein: string
  glow: string
  light: string
}

interface LeafGeometry {
  outline: Path2D
  veins: Array<{ path: Path2D; width: number }>
  stem: Path2D
}

type Pt = [number, number]

/** 二次贝塞尔取点 */
function quadPt(p0: Pt, cp: Pt, p1: Pt, t: number): Pt {
  const u = 1 - t
  return [
    u * u * p0[0] + 2 * u * t * cp[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * cp[1] + t * t * p1[1]
  ]
}

interface PinnateConfig {
  len: number
  W: number
  a: number
  b: number
  teeth: number
  tooth: number
  pairs: number
  reach: number
  lift: number
  ctrl: number
  bend: number
  lobes: number
}

function pinnateConfig(species: LeafSpecies, rnd: () => number): PinnateConfig {
  const j = (v: number, d: number) => v + (rnd() - 0.5) * 2 * d
  if (species === 'oak') {
    return {
      len: j(0.94, 0.02), W: j(0.28, 0.02), a: 0.86, b: 0.8,
      teeth: 0, tooth: 0, pairs: 5, reach: j(0.25, 0.015), lift: j(0.09, 0.01),
      ctrl: 0.52, bend: j(0.07, 0.02), lobes: 4.4
    }
  }
  return {
    len: j(0.96, 0.02), W: j(0.29, 0.02), a: j(0.86, 0.03), b: 0.88,
    teeth: 15, tooth: 0.034, pairs: 6, reach: j(0.22, 0.015), lift: j(0.07, 0.01),
    ctrl: 0.52, bend: j(0.07, 0.02), lobes: 0
  }
}

/** 羽状脉叶形：卵形锯齿 / 橡叶 */
function buildPinnate(species: LeafSpecies, L: number, rnd: () => number): LeafGeometry {
  const cfg = pinnateConfig(species, rnd)
  const baseY = L * 0.5
  const sStart = 0.02
  const bend = cfg.bend

  const cxAt = (s: number) => bend * L * s * s
  const yAt = (s: number) => baseY - s * cfg.len * L
  const widthAt = (s: number) => {
    if (s <= 0 || s >= 1) return 0
    let w = cfg.W * L * Math.pow(Math.sin(Math.PI * Math.pow(s, cfg.a)), cfg.b)
    if (cfg.lobes > 0) {
      w *= 0.72 + 0.28 * Math.abs(Math.sin(Math.PI * (s * cfg.lobes + 0.08)))
    }
    if (cfg.teeth > 0) {
      const f = (s * cfg.teeth) % 1
      const tri = f < 0.5 ? f * 2 : (1 - f) * 2
      w += cfg.tooth * L * tri * Math.sin(Math.PI * s)
    }
    return w
  }

  // 轮廓：右侧由叶基到叶尖，再沿左侧回到叶基
  const N = 140
  const pts: Pt[] = []
  for (let i = 0; i <= N; i++) {
    const s = sStart + (1 - sStart) * (i / N)
    pts.push([cxAt(s) + widthAt(s), yAt(s)])
  }
  for (let i = N; i >= 0; i--) {
    const s = sStart + (1 - sStart) * (i / N)
    pts.push([cxAt(s) - widthAt(s), yAt(s)])
  }

  const outline = new Path2D()
  outline.moveTo(pts[0]![0], pts[0]![1])
  for (let i = 1; i < pts.length; i++) outline.lineTo(pts[i]![0], pts[i]![1])
  outline.closePath()

  // 叶脉：主脉 + 朝叶尖弯曲的羽状侧脉 + 二级小分叉
  const mid = new Path2D()
  const s0 = Math.max(sStart + 0.005, 0.03)
  mid.moveTo(cxAt(s0), yAt(s0))
  const MN = 18
  for (let i = 1; i <= MN; i++) {
    const s = s0 + (0.955 - s0) * (i / MN)
    mid.lineTo(cxAt(s), yAt(s))
  }

  const side = new Path2D()
  const twig = new Path2D()
  const pairs = cfg.pairs
  for (let k = 0; k < pairs; k++) {
    const sA = 0.12 + (k / pairs) * 0.68 + (rnd() - 0.5) * 0.02
    const sB = Math.min(0.95, sA + cfg.reach + (rnd() - 0.5) * 0.04)
    for (const sgn of [-1, 1]) {
      const p0: Pt = [cxAt(sA), yAt(sA)]
      const p1: Pt = [
        cxAt(sB) + sgn * widthAt(sB) * (0.82 + rnd() * 0.06),
        yAt(sB)
      ]
      const cp: Pt = [
        cxAt(sA) + sgn * widthAt(sA) * cfg.ctrl,
        yAt(sA) - cfg.len * L * cfg.lift
      ]
      side.moveTo(p0[0], p0[1])
      side.quadraticCurveTo(cp[0], cp[1], p1[0], p1[1])

      const b0 = quadPt(p0, cp, p1, 0.62)
      const sC = Math.min(0.97, sB + 0.045)
      const b1: Pt = [
        cxAt(sC) + sgn * widthAt(sC) * (0.76 + rnd() * 0.05),
        yAt(sC)
      ]
      twig.moveTo(b0[0], b0[1])
      twig.quadraticCurveTo(
        (b0[0] + b1[0]) * 0.5,
        b0[1] - cfg.len * L * 0.018,
        b1[0],
        b1[1]
      )
    }
  }

  const stem = new Path2D()
  const stemBend = (rnd() - 0.5) * 0.08 * L
  stem.moveTo(0, baseY - 0.035 * L)
  stem.quadraticCurveTo(stemBend * 0.35, baseY + 0.07 * L, stemBend, baseY + 0.155 * L)

  return {
    outline,
    veins: [
      { path: mid, width: 2.1 },
      { path: side, width: 1.25 },
      { path: twig, width: 0.8 }
    ],
    stem
  }
}

function buildLeafGeometry(species: LeafSpecies, L: number, rnd: () => number): LeafGeometry {
  return buildPinnate(species, L, rnd)
}

/** 把玻璃叶身与发光叶脉画到离屏画布 */
function drawLeafSprite(
  x: CanvasRenderingContext2D,
  geo: LeafGeometry,
  tint: LeafTint,
  L: number
): void {
  const half = LEAF_SIZE / 2
  const bounds = -half

  // 1) 极淡投影，交代前后层次
  x.save()
  x.translate(3, 5)
  x.shadowColor = 'rgba(38, 62, 86, 0.22)'
  x.shadowBlur = 8
  x.fillStyle = 'rgba(38, 62, 86, 0.13)'
  x.fill(geo.outline)
  x.restore()

  // 2) 玻璃叶身：无色透明，只叠白色透光 / 反光 / 内缘折射
  x.save()
  x.clip(geo.outline)

  const base = x.createLinearGradient(-0.42 * L, -0.48 * L, 0.4 * L, 0.5 * L)
  base.addColorStop(0, 'rgba(255, 255, 255, 0.44)')
  base.addColorStop(0.24, 'rgba(255, 255, 255, 0.18)')
  base.addColorStop(0.55, 'rgba(255, 255, 255, 0.07)')
  base.addColorStop(0.8, 'rgba(255, 255, 255, 0.15)')
  base.addColorStop(1, 'rgba(255, 255, 255, 0.28)')
  x.fillStyle = base
  x.fillRect(bounds, bounds, LEAF_SIZE, LEAF_SIZE)

  // 左上受光的体积柔光
  const vol = x.createRadialGradient(-0.16 * L, -0.2 * L, 0, -0.16 * L, -0.2 * L, 0.46 * L)
  vol.addColorStop(0, 'rgba(255, 255, 255, 0.5)')
  vol.addColorStop(0.45, 'rgba(255, 255, 255, 0.14)')
  vol.addColorStop(1, 'rgba(255, 255, 255, 0)')
  x.fillStyle = vol
  x.fillRect(bounds, bounds, LEAF_SIZE, LEAF_SIZE)

  // 底部透射焦散：光穿过玻璃在叶缘聚出一抹亮白
  const caustic = x.createLinearGradient(0, 0.08 * L, 0, 0.52 * L)
  caustic.addColorStop(0, 'rgba(255, 255, 255, 0)')
  caustic.addColorStop(0.72, 'rgba(255, 255, 255, 0.16)')
  caustic.addColorStop(1, 'rgba(255, 255, 255, 0.36)')
  x.fillStyle = caustic
  x.fillRect(bounds, bounds, LEAF_SIZE, LEAF_SIZE)

  // 斜向玻璃反光带（一宽一窄）
  const sheen = x.createLinearGradient(-0.42 * L, -0.44 * L, 0.38 * L, 0.44 * L)
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0)')
  sheen.addColorStop(0.32, 'rgba(255, 255, 255, 0.36)')
  sheen.addColorStop(0.42, 'rgba(255, 255, 255, 0.06)')
  sheen.addColorStop(0.58, 'rgba(255, 255, 255, 0.22)')
  sheen.addColorStop(0.66, 'rgba(255, 255, 255, 0)')
  x.fillStyle = sheen
  x.fillRect(bounds, bounds, LEAF_SIZE, LEAF_SIZE)

  // 内缘折射：宽亮边，裁切后只留内侧，形成透镜边缘的厚度
  const rim = x.createLinearGradient(-0.42 * L, -0.46 * L, 0.42 * L, 0.46 * L)
  rim.addColorStop(0, 'rgba(255, 255, 255, 0.94)')
  rim.addColorStop(0.3, 'rgba(255, 255, 255, 0.34)')
  rim.addColorStop(0.55, 'rgba(255, 255, 255, 0.18)')
  rim.addColorStop(0.78, 'rgba(255, 255, 255, 0.42)')
  rim.addColorStop(1, 'rgba(255, 255, 255, 0.78)')
  x.lineJoin = 'round'
  x.lineWidth = L * 0.105
  x.strokeStyle = rim
  x.stroke(geo.outline)

  // 左上椭圆镜面高光
  x.save()
  x.translate(-0.14 * L, -0.2 * L)
  x.rotate(-0.6)
  x.scale(1, 0.36)
  const spec = x.createRadialGradient(0, 0, 0, 0, 0, 0.27 * L)
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.86)')
  spec.addColorStop(0.45, 'rgba(255, 255, 255, 0.26)')
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)')
  x.fillStyle = spec
  x.beginPath()
  x.arc(0, 0, 0.27 * L, 0, Math.PI * 2)
  x.fill()
  x.restore()

  x.restore() // 结束裁切

  // 3) 外轮廓亮线：玻璃切边（纯白，不向外发光）
  x.save()
  x.lineJoin = 'round'
  const edge = x.createLinearGradient(-0.42 * L, -0.46 * L, 0.42 * L, 0.46 * L)
  edge.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
  edge.addColorStop(0.32, 'rgba(255, 255, 255, 0.42)')
  edge.addColorStop(0.62, 'rgba(255, 255, 255, 0.56)')
  edge.addColorStop(1, 'rgba(255, 255, 255, 0.82)')
  x.strokeStyle = edge
  x.lineWidth = 1.8
  x.stroke(geo.outline)
  x.restore()

  // 4) 叶柄：透明玻璃茎 + 一点与叶脉同色的光芯
  x.save()
  x.lineCap = 'round'
  x.strokeStyle = 'rgba(255, 255, 255, 0.38)'
  x.lineWidth = 2.8
  x.stroke(geo.stem)
  x.strokeStyle = rgba(tint.vein, 0.8)
  x.lineWidth = 1.1
  x.stroke(geo.stem)
  x.restore()

  // 5) 发光叶脉：主色向浅色渐变（粉 → 浅粉 / 蓝 → 浅蓝），三段叠加，裁切在叶身轮廓内，避免向外晕染
  x.save()
  x.clip(geo.outline)
  x.lineCap = 'round'
  x.lineJoin = 'round'
  // 沿叶基 → 叶尖的渐变：根部饱和，向叶尖过渡到浅粉 / 浅蓝
  const veinGrad = (a: number) => {
    const g = x.createLinearGradient(0, L * 0.46, L * 0.06, -L * 0.5)
    g.addColorStop(0, rgba(tint.vein, a))
    g.addColorStop(0.18, rgba(tint.glow, a))
    g.addColorStop(0.58, rgba(tint.light, a))
    g.addColorStop(1, rgba(tint.light, a))
    return g
  }
  x.globalCompositeOperation = 'lighter'
  x.shadowColor = rgba(tint.glow, 0.8)
  x.shadowBlur = 13
  x.strokeStyle = veinGrad(0.34)
  for (const v of geo.veins) {
    x.lineWidth = v.width * 2.5
    x.stroke(v.path)
  }
  x.globalCompositeOperation = 'source-over'
  x.shadowColor = rgba(tint.glow, 0.75)
  x.shadowBlur = 6
  x.strokeStyle = veinGrad(0.88)
  for (const v of geo.veins) {
    x.lineWidth = v.width * 1.45
    x.stroke(v.path)
  }
  x.shadowColor = rgba(tint.light, 0.5)
  x.shadowBlur = 2
  x.strokeStyle = veinGrad(0.96)
  for (const v of geo.veins) {
    x.lineWidth = v.width * 0.56
    x.stroke(v.path)
  }
  x.restore()

  x.restore()
}

function leafSprite(tint: LeafTint, seed: number, species: LeafSpecies): HTMLCanvasElement {
  const key = `leaf:${species}:${tint.vein}:${seed}`
  const hit = leafCache.get(key)
  if (hit) return hit

  const n = LEAF_SIZE
  const c = document.createElement('canvas')
  c.width = n
  c.height = n
  const x = c.getContext('2d')
  if (!x) return c

  let sd = seed * 7919 + 104729
  const rnd = () => {
    sd = (sd * 16807) % 2147483647
    return sd / 2147483647
  }

  x.translate(n / 2, n / 2)
  const L = n * 0.69
  const geo = buildLeafGeometry(species, L, rnd)
  drawLeafSprite(x, geo, tint, L)

  leafCache.set(key, c)
  return c
}

/** 叶脉发光色：粉 → 浅粉 / 蓝 → 浅蓝 */
const LEAF_TINTS: LeafTint[] = [
  { vein: '#ff7ab8', glow: '#ff9ecb', light: '#ffd2e8' },
  { vein: '#6fa4ff', glow: '#8fbcff', light: '#cae3ff' }
]


/** 亮星的大气光晕（比 glowSprite 收得更紧，适合自然星空里的星晕） */
function starHaloSprite(color: string, size = 96): HTMLCanvasElement {
  const key = `halo:${color}:${size}`
  let s = spriteCache.get(key)
  if (s) return s
  s = makeSprite(size, (x, n) => {
    const c = n / 2
    const g = x.createRadialGradient(c, c, 0, c, c, c)
    g.addColorStop(0, rgba(color, 1))
    g.addColorStop(0.12, rgba(color, 0.62))
    g.addColorStop(0.32, rgba(color, 0.18))
    g.addColorStop(0.62, rgba(color, 0.04))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(0, 0, n, n)
  })
  spriteCache.set(key, s)
  return s
}

/** 离屏全幅画布 */
function makeFullLayer(): HTMLCanvasElement | null {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(cssW * dpr))
  c.height = Math.max(1, Math.round(cssH * dpr))
  const x = c.getContext('2d')
  if (!x) return null
  x.setTransform(dpr, 0, 0, dpr, 0, 0)
  return c
}

// ============================================================
//  浅色「晨曦湖岸」—— 粉蓝天空 + 层叠的云 + 纷飞叶片 + 湖面涟漪
// ============================================================
interface Cloud {
  x: number
  y: number
  s: number
  vx: number
  /** 0=远（慢、淡、被挡） 1=近（快、实、遮住别人） */
  depth: number
  bob: number
  sprite: HTMLCanvasElement
}
/** 纷飞的液态玻璃叶片：透光叶身 + 发光叶脉，随风斜飘、轻摆，被指针推开 */
interface Leaf {
  x: number
  y: number
  vx: number
  vy: number
  kx: number
  ky: number
  rot: number
  rotBase: number
  rotAmp: number
  flip: number
  flipSpeed: number
  sway: number
  swaySpeed: number
  size: number
  alpha: number
  sprite: HTMLCanvasElement
}
interface Caustic {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  phase: number
  color: string
  alpha: number
}
interface Mote {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  phase: number
  phaseSpeed: number
  color: string
  alpha: number
  depth: number
}
interface Ripple {
  x: number
  y: number
  r: number
  speed: number
  alpha: number
  maxR: number
  seed: number
}
/** 划痕：按住拖动留下的沟线，松手后开始愈合 */
interface Scratch {
  pts: Array<{ x: number; y: number }>
  life: number
  maxLife: number
  done: boolean
}
/** 按压脉冲：按下/进入水面时的一个短促回拢圈 */
interface PressPulse {
  x: number
  y: number
  life: number
  maxLife: number
}

const SCRATCH_MAX_PTS = 160
const SCRATCH_LIFE = 1.0

const MOTE_COLORS = ['#ffd27a', '#8ee8e0', '#f5b5c8', '#b7e9a8', '#a9c8f0']
const CAUSTIC_COLORS = ['#fff1c4', '#bff0e8', '#ffd9a0', '#ffd3e6', '#cfe6ff']

let lightSky: HTMLCanvasElement | null = null
let clouds: Cloud[] = []
let leaves: Leaf[] = []
let caustics: Caustic[] = []
let motes: Mote[] = []
let ripples: Ripple[] = []
let scratches: Scratch[] = []
let pressPulses: PressPulse[] = []
let ambientTimer = 0
let lakeTop = 0.66 // 湖面起始高度（相对画布高）

/** 浅粉浅蓝交融的天空 + 湖面（一次性烘焙的静态层；起伏的山已去掉） */
function buildLightSky() {
  const c = makeFullLayer()
  if (!c) return
  const x = c.getContext('2d')!
  const w = cssW
  const h = cssH
  lakeTop = 0.66

  // 天空：自上而下由浅蓝过渡到浅粉
  const sky = x.createLinearGradient(0, 0, 0, h * 0.74)
  sky.addColorStop(0, '#cfe6fb')
  sky.addColorStop(0.38, '#e2e6fb')
  sky.addColorStop(0.72, '#fbdcea')
  sky.addColorStop(1, '#fdeaf1')
  x.fillStyle = sky
  x.fillRect(0, 0, w, h * 0.74)

  // 交融：几团大色晕互相渗透，浅蓝与浅粉在天空里彼此晕开
  const minSide = Math.min(w, h)
  const wash = (cx: number, cy: number, r: number, color: string, a: number) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r)
    g.addColorStop(0, rgba(color, a))
    g.addColorStop(0.55, rgba(color, a * 0.45))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(cx - r, cy - r, r * 2, r * 2)
  }
  wash(w * 0.16, h * 0.16, minSide * 0.62, '#b9dcfb', 0.6)
  wash(w * 0.74, h * 0.34, minSide * 0.66, '#fbc6dd', 0.55)
  wash(w * 0.46, h * 0.06, minSide * 0.5, '#d5e8fd', 0.5)
  wash(w * 0.92, h * 0.08, minSide * 0.46, '#fddbe9', 0.45)
  wash(w * 0.04, h * 0.48, minSide * 0.48, '#f9cfe2', 0.42)
  wash(w * 0.52, h * 0.42, minSide * 0.42, '#cfe4fb', 0.34)

  // 一道斜向的蓝→粉薄雾，把上下两种颜色再揉一次
  const diag = x.createLinearGradient(0, 0, w, h * 0.7)
  diag.addColorStop(0, 'rgba(186, 219, 250, 0.28)')
  diag.addColorStop(0.5, 'rgba(255, 255, 255, 0)')
  diag.addColorStop(1, 'rgba(251, 198, 221, 0.28)')
  x.fillStyle = diag
  x.fillRect(0, 0, w, h * 0.74)

  // 晨光（右上，柔白偏暖）
  const sunX = w * 0.78
  const sunY = h * 0.17
  const sunR = Math.min(w, h) * 0.42
  const sun = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR)
  sun.addColorStop(0, 'rgba(255, 250, 240, 0.6)')
  sun.addColorStop(0.4, 'rgba(255, 246, 236, 0.2)')
  sun.addColorStop(1, 'rgba(255, 246, 236, 0)')
  x.fillStyle = sun
  x.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2)

  // 湖面：水色薄雾 + 水平水纹（原有水色保留）
  const lakeY = h * lakeTop
  const lakeH = h - lakeY
  const water = x.createLinearGradient(0, lakeY, 0, h)
  water.addColorStop(0, 'rgba(255, 248, 251, 0.88)')
  water.addColorStop(0.25, 'rgba(232, 242, 252, 0.78)')
  water.addColorStop(1, 'rgba(208, 232, 246, 0.82)')
  x.fillStyle = water
  x.fillRect(0, lakeY, w, lakeH)

  // 江面再罩一层浅蓝 / 浅粉的光（像天光洒在水面上）：只叠加，不改原有水色
  x.save()
  x.beginPath()
  x.rect(0, lakeY, w, lakeH)
  x.clip()
  wash(w * 0.2, lakeY + lakeH * 0.32, minSide * 0.58, '#b7dcfb', 0.52)
  wash(w * 0.8, lakeY + lakeH * 0.26, minSide * 0.62, '#fbc2db', 0.52)
  wash(w * 0.48, h * 1.02, minSide * 0.52, '#d3e8fd', 0.42)
  // 自右上（晨光方向）斜洒下来的一片浅色光带
  const spill = x.createLinearGradient(w * 0.96, lakeY, w * 0.22, h)
  spill.addColorStop(0, 'rgba(255, 236, 245, 0.6)')
  spill.addColorStop(0.45, 'rgba(255, 255, 255, 0.14)')
  spill.addColorStop(1, 'rgba(204, 231, 253, 0.36)')
  x.fillStyle = spill
  x.fillRect(0, lakeY, w, lakeH)
  x.restore()

  // 水平线微光
  const hl = x.createLinearGradient(0, lakeY - 3, 0, lakeY + 3)
  hl.addColorStop(0, 'rgba(255,255,255,0)')
  hl.addColorStop(0.5, 'rgba(255,255,255,0.6)')
  hl.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = hl
  x.fillRect(0, lakeY - 3, w, 6)

  // 波光粼粼的水纹带
  for (let i = 0; i < 7; i++) {
    const wy = lakeY + (h - lakeY) * (0.12 + i * 0.13)
    const amp = 3 + (i % 3) * 2
    const wave = x.createLinearGradient(0, wy - amp - 4, 0, wy + amp + 4)
    wave.addColorStop(0, 'rgba(255,255,255,0)')
    wave.addColorStop(0.5, `rgba(255, 255, 255, ${0.1 + (i % 2) * 0.05})`)
    wave.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = wave
    x.fillRect(0, wy - amp - 4, w, amp * 2 + 8)
  }

  lightSky = c
}

/** 叶片基础朝向：以水平飘飞为主（左右横卧），只带少量上下倾斜 */
function leafRotBase(): number {
  const dir = Math.random() < 0.65 ? 1 : -1
  return dir * (Math.PI / 2) + rand(-0.55, 0.55)
}

function buildLight() {
  buildLightSky()

  const moteCount = Math.round(clamp(props.particleCount * 0.5 * (REDUCED ? 0.6 : 1), 20, 46))
  motes = []
  for (let i = 0; i < moteCount; i++) {
    const depth = rand(0.3, 1)
    motes.push({
      x: rand(0, cssW),
      y: rand(0, cssH * 0.85),
      r: rand(0.8, 2.2) * depth + 0.4,
      vx: 0,
      vy: -rand(4, 12) * depth,
      phase: rand(0, Math.PI * 2),
      phaseSpeed: rand(0.4, 1.4),
      color: pick(MOTE_COLORS),
      alpha: rand(0.3, 0.66) * depth,
      depth
    })
  }

  clouds = []
  const cloudCount = REDUCED ? 6 : 9
  for (let i = 0; i < cloudCount; i++) {
    const depth = (i + rand(0, 0.8)) / cloudCount
    const tint = CLOUD_TINTS[i % CLOUD_TINTS.length]!
    clouds.push({
      x: rand(-0.15, 1.15) * cssW,
      y: rand(0.03, 0.42) * cssH,
      // 大片大片的云：近处的更大、更实，会把远处的遮住
      s: lerp(0.55, 1.3, depth) * clamp(cssW / 1440, 0.62, 1.25),
      vx: REDUCED ? 0 : lerp(5, 22, depth),
      depth,
      bob: rand(0, Math.PI * 2),
      sprite: cloudSprite(tint[0], tint[1], i + 1)
    })
  }
  // 由远及近绘制：近处的云压住远处的云，形成层层遮掩
  clouds.sort((a, b) => a.depth - b.depth)

  leaves = []
  const leafCount = Math.round(clamp(cssW / 140, 7, 13) * (REDUCED ? 0.5 : 1))
  for (let i = 0; i < leafCount; i++) {
    const tint = LEAF_TINTS[i % LEAF_TINTS.length]!
    const species = LEAF_SPECIES[i % LEAF_SPECIES.length]!
    const rotBase = leafRotBase()
    leaves.push({
      x: rand(-0.1, 1.1) * cssW,
      y: rand(-0.1, 1.05) * cssH,
      vx: REDUCED ? 0 : rand(26, 74),
      vy: REDUCED ? 0 : rand(16, 48),
      kx: 0,
      ky: 0,
      rot: rotBase,
      rotBase,
      rotAmp: rand(0.22, 0.42),
      flip: rand(0, Math.PI * 2),
      // 缓慢翻转：像被风掀动叶面，而不是持续打转
      flipSpeed: REDUCED ? 0 : rand(0.28, 0.62) * (Math.random() < 0.5 ? -1 : 1),
      sway: rand(0, Math.PI * 2),
      swaySpeed: REDUCED ? 0 : rand(0.7, 1.5),
      size: rand(0.38, 0.7),
      alpha: rand(0.68, 0.95),
      sprite: leafSprite(tint, i + 1, species)
    })
  }

  ripples = []
  scratches = []
  pressPulses = []
  ambientTimer = rand(6, 10)

  caustics = []
  for (let i = 0; i < 3; i++) {
    caustics.push({
      x: rand(0, cssW),
      y: cssH * (lakeTop + rand(0.05, 0.3)),
      r: rand(120, 200),
      vx: rand(-14, 14),
      vy: rand(-8, 8),
      phase: rand(0, Math.PI * 2),
      color: pick(CAUSTIC_COLORS),
      alpha: rand(0.05, 0.09)
    })
  }
  scheduleDarkPrewarm()
}

function spawnRipple(x: number, y: number, strength = 1) {
  // 涟漪仅剩偶发「雨滴」使用：上限收紧，及时回收
  if (ripples.length > 8) ripples.shift()
  const scale = clamp(props.connectDistance / 100, 0.8, 1.4)
  ripples.push({
    x,
    y,
    r: 3,
    speed: rand(70, 110) * strength,
    alpha: rand(0.32, 0.46) * strength,
    maxR: Math.min(cssW, cssH) * rand(0.2, 0.3) * scale,
    seed: rand(0, Math.PI * 2)
  })
}

/** 指尖凹痕（暗部）：水面被按下去的一小片阴影 */
let dentSpr: HTMLCanvasElement | null = null
function dentSprite(): HTMLCanvasElement {
  if (dentSpr) return dentSpr
  dentSpr = makeSprite(128, (x, n) => {
    const c = n / 2
    const g = x.createRadialGradient(c, c, 0, c, c, c)
    g.addColorStop(0, 'rgba(37, 84, 96, 0.4)')
    g.addColorStop(0.5, 'rgba(37, 84, 96, 0.2)')
    g.addColorStop(1, 'rgba(37, 84, 96, 0)')
    x.fillStyle = g
    x.fillRect(0, 0, n, n)
  })
  return dentSpr
}

/** 凹痕反光（亮部）：被压开的水缘一圈细亮环 */
let dimpleRim: HTMLCanvasElement | null = null
function dimpleRimSprite(): HTMLCanvasElement {
  if (dimpleRim) return dimpleRim
  dimpleRim = makeSprite(128, (x, n) => {
    const c = n / 2
    x.strokeStyle = 'rgba(255, 236, 190, 0.26)'
    x.lineWidth = 8
    x.beginPath()
    x.arc(c, c, n * 0.34, 0, Math.PI * 2)
    x.stroke()
    x.strokeStyle = 'rgba(255, 255, 255, 0.85)'
    x.lineWidth = 2.4
    x.beginPath()
    x.arc(c, c, n * 0.34, 0, Math.PI * 2)
    x.stroke()
  })
  return dimpleRim
}

function spawnPressPulse(x: number, y: number) {
  if (pressPulses.length >= 4) pressPulses.shift()
  pressPulses.push({ x, y, life: 0.34, maxLife: 0.34 })
}

function beginScratch(x: number, y: number) {
  if (scratches.length >= 3) scratches.shift()
  scratches.push({ pts: [{ x, y }], life: SCRATCH_LIFE, maxLife: SCRATCH_LIFE, done: false })
}

function appendScratchPoint(x: number, y: number) {
  let cur = scratches[scratches.length - 1]
  if (cur && !cur.done) {
    const last = cur.pts[cur.pts.length - 1]!
    if (Math.hypot(x - last.x, y - last.y) >= 6) {
      if (cur.pts.length < SCRATCH_MAX_PTS) cur.pts.push({ x, y })
      else cur.done = true
    }
  }
  cur = scratches[scratches.length - 1]
  if (!cur || cur.done) beginScratch(x, y)
}

function sealScratch() {
  const cur = scratches[scratches.length - 1]
  if (!cur || cur.done) return
  if (cur.pts.length < 2) scratches.pop() // 只点了一下，不算划痕
  else cur.done = true
}

function updateLight(dt: number) {
  // 浮尘：上浮 + 轻摆 + 被推后的阻尼回落
  for (const m of motes) {
    m.phase += m.phaseSpeed * dt
    m.x += (m.vx + Math.cos(m.phase) * 7 * m.depth) * dt
    m.y += m.vy * dt
    m.vx *= Math.max(0, 1 - 2.6 * dt)
    m.vy *= Math.max(0, 1 - 2.0 * dt)
    if (m.y < -26) { m.y = cssH * 0.85 + 26; m.x = rand(0, cssW) }
    if (m.x < -32) m.x = cssW + 32
    else if (m.x > cssW + 32) m.x = -32
  }

  // 云朵漂移（各自的层深决定速度：近快远慢）
  for (const cl of clouds) {
    cl.x += cl.vx * dt
    const half = (CLOUD_W * cl.s) / 2
    if (cl.x - half > cssW + 40) {
      cl.x = -half - rand(0, 120)
      cl.y = rand(0.03, 0.42) * cssH
    }
  }

  // 叶片：随风斜飘 + 轻摆（角度随风摆来回倾侧，不再持续自转）+ 缓慢翻转，被指针推开后阻尼回落
  for (const lf of leaves) {
    lf.sway += lf.swaySpeed * dt
    lf.flip += lf.flipSpeed * dt
    lf.rot = lf.rotBase + Math.sin(lf.sway) * lf.rotAmp
    lf.x += (lf.vx + lf.kx + Math.sin(lf.sway) * 22) * dt
    lf.y += (lf.vy + lf.ky + Math.cos(lf.sway * 0.8) * 12) * dt
    lf.kx *= Math.max(0, 1 - 1.6 * dt)
    lf.ky *= Math.max(0, 1 - 1.6 * dt)
    const m = 70
    if (lf.x > cssW + m || lf.y > cssH + m) {
      // 从左侧或上缘重新飘入
      if (Math.random() < 0.55) {
        lf.x = -m
        lf.y = rand(-0.1, 0.9) * cssH
      } else {
        lf.x = rand(-0.1, 0.9) * cssW
        lf.y = -m
      }
      lf.kx = 0
      lf.ky = 0
      lf.rotBase = leafRotBase()
    }
  }

  // 涟漪
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i]
    if (!rp) continue
    rp.r += rp.speed * dt
    rp.speed *= Math.max(0.25, 1 - 0.55 * dt)
    rp.alpha *= Math.max(0, 1 - 0.6 * dt)
    if (rp.r >= rp.maxR || rp.alpha < 0.014) ripples.splice(i, 1)
  }

  // 按压脉冲
  for (let i = pressPulses.length - 1; i >= 0; i--) {
    const p = pressPulses[i]
    if (!p) continue
    p.life -= dt
    if (p.life <= 0) pressPulses.splice(i, 1)
  }

  // 划痕：松手后才开始愈合
  for (let i = scratches.length - 1; i >= 0; i--) {
    const sc = scratches[i]
    if (!sc) continue
    if (sc.done) {
      sc.life -= dt
      if (sc.life <= 0) scratches.splice(i, 1)
    }
  }

  // 指尖推开浮尘与叶片（单点 O(n)，取代旧的波前推尘双重循环）
  if (mouse.inWindow) {
    const R = 64 * (pointerDown ? 1.5 : 1)
    const strength = 30 * (pointerDown ? 2.2 : 1)
    for (const m of motes) {
      const dx = m.x - smoothX
      const dy = m.y - smoothY
      const d2 = dx * dx + dy * dy
      if (d2 >= R * R) continue
      const d = Math.sqrt(d2) || 1
      const f = (1 - d / R) * strength * dt
      m.vx += (dx / d) * f * m.depth
      m.vy += (dy / d) * f * m.depth
    }
    const LR = R * 1.8
    for (const lf of leaves) {
      const dx = lf.x - smoothX
      const dy = lf.y - smoothY
      const d2 = dx * dx + dy * dy
      if (d2 >= LR * LR) continue
      const d = Math.sqrt(d2) || 1
      const f = (1 - d / LR) * strength * dt * 6
      lf.kx += (dx / d) * f
      lf.ky += (dy / d) * f
    }
  }

  // 偶发「雨滴」涟漪
  if (!REDUCED) {
    ambientTimer -= dt
    if (ambientTimer <= 0) {
      spawnRipple(rand(0, cssW), cssH * (lakeTop + rand(0.05, 0.35)), rand(0.5, 0.75))
      ambientTimer = rand(8, 14)
    }
  }

  // 粼光
  for (const c of caustics) {
    c.x += c.vx * dt
    c.y += c.vy * dt
    c.phase += dt * 0.35
    const m = c.r + 60
    if (c.x < -m) c.x = cssW + m
    else if (c.x > cssW + m) c.x = -m
    if (c.y < cssH * lakeTop - 20) c.y = cssH * (lakeTop + 0.3)
    else if (c.y > cssH + m) c.y = cssH * (lakeTop + 0.05)
  }
}

function drawLight() {
  const x = ctx
  if (!x) return
  x.clearRect(0, 0, cssW, cssH)

  // 1. 天空 + 湖面（静态层）
  if (lightSky) x.drawImage(lightSky, 0, 0, cssW, cssH)

  // 2. 云：由远及近依次绘制（source-over），近处的云实打实地遮住远处的云
  x.globalCompositeOperation = 'source-over'
  for (const cl of clouds) {
    const w = CLOUD_W * cl.s
    const h = CLOUD_H * cl.s
    const y = cl.y + Math.sin(time * 0.18 + cl.bob) * 5
    x.globalAlpha = lerp(0.7, 0.96, cl.depth)
    x.drawImage(cl.sprite, cl.x - w / 2, y - h / 2, w, h)
  }
  x.globalAlpha = 1

  // 3. 叶片：无色透明玻璃叶身 + 粉 / 蓝发光叶脉；横向按 cos 连续收窄再镜像 = 叶面翻转
  const half = LEAF_SIZE / 2
  for (const lf of leaves) {
    const cs = Math.cos(lf.flip)
    // 正侧对镜头时几乎是一条线，跳过绘制
    if (Math.abs(cs) < 0.04) continue
    x.save()
    x.translate(lf.x, lf.y)
    x.rotate(lf.rot)
    x.scale(lf.size * cs, lf.size)
    x.globalAlpha = lf.alpha
    x.drawImage(
      lf.sprite,
      LEAF_DRAW.sx, LEAF_DRAW.sy, LEAF_DRAW.sw, LEAF_DRAW.sh,
      LEAF_DRAW.sx - half, LEAF_DRAW.sy - half, LEAF_DRAW.sw, LEAF_DRAW.sh
    )
    x.restore()
  }
  x.globalAlpha = 1

  // 4. 湖面粼光
  x.globalCompositeOperation = 'lighter'
  for (const c of caustics) {
    const pulse = 0.7 + 0.3 * Math.sin(c.phase)
    const s = c.r * 2
    x.globalAlpha = c.alpha * pulse
    x.drawImage(glowSprite(c.color), c.x - s / 2, c.y - s / 2, s, s)
  }
  x.globalAlpha = 1

  // 5. 浮光尘埃
  for (const m of motes) {
    const pulse = 0.62 + 0.38 * Math.sin(m.phase * 1.6)
    const s = m.r * 9
    x.globalAlpha = m.alpha * pulse * 0.5
    x.drawImage(glowSprite(m.color), m.x - s / 2, m.y - s / 2, s, s)
    x.globalAlpha = m.alpha * pulse
    x.fillStyle = rgba(m.color, 1)
    x.beginPath()
    x.arc(m.x, m.y, Math.max(0.6, m.r * 0.5), 0, Math.PI * 2)
    x.fill()
  }
  x.globalAlpha = 1

  // 6. 涟漪（偶发雨滴的环境点缀）
  const ring = ringSprite('#d89a4e')
  for (const rp of ripples) {
    const prog = 1 - rp.r / rp.maxR
    if (prog <= 0) continue
    const cs = Math.max(6, rp.r * 0.5)
    x.globalAlpha = rp.alpha * 0.3 * prog
    x.drawImage(glowSprite('#fff3d6'), rp.x - cs / 2, rp.y - cs / 2, cs, cs)
    const s = rp.r / 0.42
    x.globalAlpha = rp.alpha * (0.5 + 0.5 * prog)
    x.save()
    x.translate(rp.x, rp.y)
    x.rotate(rp.seed)
    x.scale(1, 0.9 + 0.1 * Math.sin(rp.seed * 7))
    x.drawImage(ring, -s / 2, -s / 2, s, s)
    x.restore()
  }
  x.globalAlpha = 1

  // 7. 划开水面 · 暗部：指尖凹痕 + 划痕沟（压暗水面 = 按进去的感觉）
  //    注意切回 source-over：前面的云/粼光/浮尘都叠在 lighter 模式上
  x.globalCompositeOperation = 'source-over'
  if (mouse.inWindow) {
    const ds = 30 + smoothSpd * 0.035 + (pointerDown ? 18 : 0)
    x.globalAlpha = 0.5 + (pointerDown ? 0.28 : 0)
    x.drawImage(dentSprite(), smoothX - ds / 2, smoothY - ds / 2, ds, ds)
  }
  x.globalAlpha = 1
  x.lineJoin = 'round'
  x.lineCap = 'round'
  for (const sc of scratches) {
    if (sc.pts.length < 2) continue
    const fade = sc.done ? clamp(sc.life / sc.maxLife, 0, 1) : 1
    x.strokeStyle = `rgba(44, 94, 107, ${0.22 * fade})`
    x.lineWidth = 4.5
    x.beginPath()
    x.moveTo(sc.pts[0]!.x, sc.pts[0]!.y)
    for (let i = 1; i < sc.pts.length; i++) x.lineTo(sc.pts[i]!.x, sc.pts[i]!.y)
    x.stroke()
  }

  // 8. 划开水面 · 亮部：划痕切光 + 凹痕反光 + 按压回拢圈
  x.globalCompositeOperation = 'lighter'
  for (const sc of scratches) {
    if (sc.pts.length < 2) continue
    const fade = sc.done ? clamp(sc.life / sc.maxLife, 0, 1) : 1
    x.strokeStyle = `rgba(255, 247, 224, ${0.4 * fade})`
    x.lineWidth = 1.6
    x.beginPath()
    x.moveTo(sc.pts[0]!.x, sc.pts[0]!.y)
    for (let i = 1; i < sc.pts.length; i++) x.lineTo(sc.pts[i]!.x, sc.pts[i]!.y)
    x.stroke()
  }
  if (mouse.inWindow) {
    const rs = 34 + smoothSpd * 0.045 + (pointerDown ? 20 : 0)
    x.globalAlpha = 0.55 + (pointerDown ? 0.3 : 0)
    x.drawImage(dimpleRimSprite(), smoothX - rs / 2, smoothY - rs / 2, rs, rs)
  }
  for (const p of pressPulses) {
    const f = clamp(p.life / p.maxLife, 0, 1)
    const r = 6 + (1 - f) * 20
    const size = r / 0.42
    x.globalAlpha = 0.55 * f
    x.drawImage(ring, p.x - size / 2, p.y - size / 2, size, size)
  }
  x.globalAlpha = 1
  x.globalCompositeOperation = 'source-over'
}

// ============================================================
//  深色「银河夜」—— 写实银河（星云 + 暗尘 + 密集星野）+ 流星
// ============================================================
interface Star {
  x: number
  y: number
  r: number
  phase: number
  period: number
  color: string
  flare: boolean
  baseAlpha: number
}
interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  len: number
  hue: string
  fireball: boolean
}
interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  r: number
  color: string
}

const STAR_COLORS = ['#ffffff', '#e8ecff', '#c7d4ff', '#fde8c4', '#b9c8ff']
const BAND_STAR_COLORS = ['#ffffff', '#eef3ff', '#dbe6ff', '#fff0d6', '#c3d4ff', '#e6dcff']
const BRIGHT_STAR_COLORS = ['#ffffff', '#e6eeff', '#cfe0ff', '#fff1d8', '#dccdff']


let darkSky: HTMLCanvasElement | null = null
let farStars: HTMLCanvasElement | null = null
let stars: Star[] = []
let nebulaGlows: NebulaGlow[] = []
let bandMotes: BandMote[] = []
let meteors: Meteor[] = []
let sparkles: Spark[] = []
let meteorTimer = 0
let sparkTimer = 0

/** 流动星云团：沿星带坐标来回漂移 + 明灭 + 胀缩，按星带切线方向拉长 */
interface NebulaGlow {
  t: number
  dn: number
  tSwing: number
  dnSwing: number
  r: number
  color: string
  base: number
  speed: number
  phase: number
  stretch: number
}

/** 顺银河漂流的亮星：沿带坐标匀速流动，首尾循环 */
interface BandMote {
  t: number
  dn: number
  speed: number
  size: number
  color: string
  phase: number
  period: number
}

// ---------- 银河几何：自左下向右上斜贯夜空、略带上拱的星带 ----------
const CORE_T = 0.34 // 银心在带上的位置
let bandSpan = 11 // 沿带方向的噪声跨度（单位为星带宽度，按视口比例自适应，保证云团各向同性）
const BAND_T_LO = 0.16 // 星带在屏幕内的可见 t 区间（两端控制点已伸到屏幕外）
const BAND_T_HI = 0.9
let bandW0 = 120 // 星带基准半宽（CSS px）
const BAND_SAMPLES = 64
let bandSampleX = new Float32Array(BAND_SAMPLES)
let bandSampleY = new Float32Array(BAND_SAMPLES)
let bandPts = { x0: 0, y0: 0, x1: 0, y1: 0, x2: 0, y2: 0 }

function bandX(t: number): number {
  const mt = 1 - t
  return mt * mt * bandPts.x0 + 2 * mt * t * bandPts.x1 + t * t * bandPts.x2
}

function bandY(t: number): number {
  const mt = 1 - t
  return mt * mt * bandPts.y0 + 2 * mt * t * bandPts.y1 + t * t * bandPts.y2
}

/** 星带宽度随位置变化：银心附近鼓起，两端收窄 */
function bandHalfWidth(t: number): number {
  const dt = t - CORE_T
  return bandW0 * (0.82 + 0.38 * Math.exp(-(dt * dt) / (2 * 0.16 * 0.16)))
}

let bandCssW = 0
let bandCssH = 0

function setupBand() {
  const w = cssW
  const h = cssH
  // 窄星带：约占视口短边的 1/8 半宽，留出大片深空让银河像一条斜贯天际的光带
  bandW0 = Math.max(44, Math.min(h * 0.125, w * 0.105))
  // 两端都伸到屏幕外，避免星带在视野边缘被「截断」出直边
  bandPts = { x0: w * 0.03, y0: h * 1.28, x1: w * 0.37, y1: h * 0.63, x2: w * 0.8, y2: -h * 0.26 }
  for (let i = 0; i < BAND_SAMPLES; i++) {
    const t = i / (BAND_SAMPLES - 1)
    bandSampleX[i] = bandX(t)
    bandSampleY[i] = bandY(t)
  }
  // 可见段弧长 / 基准半宽 → 噪声跨度：竖屏窄画面上星带更细长，跨度随之增大
  let visibleLen = 0
  for (let i = 1; i < BAND_SAMPLES; i++) {
    const t1 = i / (BAND_SAMPLES - 1)
    if (t1 < BAND_T_LO || t1 - 1 / (BAND_SAMPLES - 1) > BAND_T_HI) continue
    visibleLen += Math.hypot(bandSampleX[i]! - bandSampleX[i - 1]!, bandSampleY[i]! - bandSampleY[i - 1]!)
  }
  bandSpan = clamp((visibleLen / bandW0) * 1.35, 6, 48)
  bandCssW = w
  bandCssH = h
}

/** 星带几何按当前视口惰性重建（尺寸不变时复用） */
function ensureBand() {
  if (bandCssW !== cssW || bandCssH !== cssH) setupBand()
}

/** 全屏范围内连续地求曲线上离 (x, y) 最近的点：粗采样选最近邻，再在邻域内三分细化 */
function nearestBandT(x: number, y: number): number {
  let best = 0
  let bd = Infinity
  for (let i = 0; i < BAND_SAMPLES; i++) {
    const dx = x - bandSampleX[i]!
    const dy = y - bandSampleY[i]!
    const d2 = dx * dx + dy * dy
    if (d2 < bd) {
      bd = d2
      best = i
    }
  }
  const step = 1 / (BAND_SAMPLES - 1)
  let lo = Math.max(0, (best - 1) * step)
  let hi = Math.min(1, (best + 1) * step)
  for (let i = 0; i < 7; i++) {
    const third = (hi - lo) / 3
    const m1 = lo + third
    const m2 = hi - third
    const d1x = x - bandX(m1)
    const d1y = y - bandY(m1)
    const d2x = x - bandX(m2)
    const d2y = y - bandY(m2)
    if (d1x * d1x + d1y * d1y < d2x * d2x + d2y * d2y) hi = m2
    else lo = m1
  }
  return (lo + hi) / 2
}

/** 世界坐标 → 星带坐标（t 沿带位置、d 带符号垂直距离、w 该处半宽） */
function bandCoords(x: number, y: number, out: { t: number; d: number; w: number }) {
  const p = bandPts
  const t = nearestBandT(x, y)
  const mt = 1 - t
  const cx = mt * mt * p.x0 + 2 * mt * t * p.x1 + t * t * p.x2
  const cy = mt * mt * p.y0 + 2 * mt * t * p.y1 + t * t * p.y2
  const tx = 2 * (mt * (p.x1 - p.x0) + t * (p.x2 - p.x1))
  const ty = 2 * (mt * (p.y1 - p.y0) + t * (p.y2 - p.y1))
  const tl = Math.hypot(tx, ty) || 1
  const vx = x - cx
  const vy = y - cy
  // 左法向：沿带前进方向逆时针转 90°
  const side = vx * -ty + vy * tx
  out.t = t
  out.d = side >= 0 ? Math.hypot(vx, vy) : -Math.hypot(vx, vy)
  out.w = bandHalfWidth(t)
}

/** 星带坐标 → 屏幕坐标（dn 为以该处半宽为单位的横向偏移） */
function bandPointAt(t: number, dn: number, out: { x: number; y: number; ang: number; w: number }) {
  const p = bandPts
  const mt = 1 - t
  const cx = mt * mt * p.x0 + 2 * mt * t * p.x1 + t * t * p.x2
  const cy = mt * mt * p.y0 + 2 * mt * t * p.y1 + t * t * p.y2
  const tx = 2 * (mt * (p.x1 - p.x0) + t * (p.x2 - p.x1))
  const ty = 2 * (mt * (p.y1 - p.y0) + t * (p.y2 - p.y1))
  const tl = Math.hypot(tx, ty) || 1
  const w = bandHalfWidth(t)
  out.x = cx + (-ty / tl) * dn * w
  out.y = cy + (tx / tl) * dn * w
  out.ang = Math.atan2(ty, tx)
  out.w = w
}

// ---------- 噪声（银河烘焙专用：整数哈希值噪声 + fBm） ----------
function noiseHash(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1442695041)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) * 2.3283064365386963e-10
}

function valueNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10)
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10)
  const a = noiseHash(ix, iy, seed)
  const b = noiseHash(ix + 1, iy, seed)
  const c = noiseHash(ix, iy + 1, seed)
  const d = noiseHash(ix + 1, iy + 1, seed)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbm(x: number, y: number, seed: number, octaves = 3): number {
  let amp = 0.5
  let sum = 0
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x, y, seed + i * 131)
    norm += amp
    x = x * 2.03 + 17.13
    y = y * 1.97 + 9.71
    amp *= 0.5
  }
  return sum / norm
}

function smoothstep(e0: number, e1: number, v: number): number {
  const t = clamp((v - e0) / (e1 - e0), 0, 1)
  return t * t * (3 - 2 * t)
}

/** 可复现的伪随机序列（银河的丝状暗尘 / 彩纱 / 星点布局每次重建保持一致） */
function seededRng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** 高斯随机（Box-Muller）：星点横向分布用 */
function gauss(rnd: () => number): number {
  const u = Math.max(1e-6, rnd())
  const v = rnd()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v)
}

interface MilkyWayLayers {
  glow: HTMLCanvasElement
  dust: HTMLCanvasElement
}

interface MilkyBake {
  bw: number
  bh: number
  k: number
  py: number
  glow: HTMLCanvasElement
  dust: HTMLCanvasElement
  gx: CanvasRenderingContext2D
  dx: CanvasRenderingContext2D
  gImg: ImageData
  dImg: ImageData
  gd: Uint8ClampedArray
  dd: Uint8ClampedArray
  bc: { t: number; d: number; w: number }
}

/**
 * 烘焙银河的两个低分辨率像素场（逐行分片处理，切主题时不卡主线程）：
 *   glow：蓝紫外晕 → 淡蓝白亮云带 → 暖金核球，再叠玫红 / 青蓝的发射星云斑
 *   dust：穿过银心的主裂谷 + 脊状噪声等值线剪出的丝状暗纹 + 团块暗云
 */
function createMilkyBake(w: number, h: number): MilkyBake | null {
  const bw = Math.round(clamp(w * 0.42, 280, 680))
  const bh = Math.max(1, Math.round((bw * h) / w))
  const glow = document.createElement('canvas')
  glow.width = bw
  glow.height = bh
  const dust = document.createElement('canvas')
  dust.width = bw
  dust.height = bh
  const gx = glow.getContext('2d')
  const dx = dust.getContext('2d')
  if (!gx || !dx) return null
  const gImg = gx.createImageData(bw, bh)
  const dImg = dx.createImageData(bw, bh)
  return {
    bw, bh, k: w / bw, py: 0, glow, dust, gx, dx, gImg, dImg,
    gd: gImg.data, dd: dImg.data, bc: { t: 0, d: 0, w: bandW0 }
  }
}

function bakeMilkyRow(m: MilkyBake, py: number) {
  const { bw, k, gd, dd, bc } = m
  const wy = (py + 0.5) * k
  for (let px = 0; px < bw; px++) {
    const wx = (px + 0.5) * k
    bandCoords(wx, wy, bc)
    const dn = bc.d / bc.w
    if (dn > 3.4 || dn < -3.4) continue
    // 带外边缘渐隐，避免像素场在截止处留下硬边
    const edge = smoothstep(3.4, 2.0, Math.abs(dn))

    const t = bc.t
    const dt = t - CORE_T
    // (U, V) 近似等比例：U 沿带、V 横带，两者同尺度才能长出团块状星云而不是平行条纹
    const U = t * bandSpan
    const V = dn

    // 1) 二维域扭曲：让星带轮廓鼓起、凹进、边缘成絮状
    const warpA = fbm(U * 0.55 + 1.7, V * 0.55 + 3.1, 11, 2) - 0.5
    const warpB = valueNoise(U * 1.35 + 5.2, V * 1.35 + 7.4, 29) - 0.5
    const dW = dn + warpA * 1.15 + warpB * 0.45

    const coreAlong = Math.exp(-(dt * dt) / (2 * 0.11 * 0.11))
    const tight = Math.exp(-0.5 * dW * dW)
    const mid = Math.exp(-0.5 * (dW / 1.05) * (dW / 1.05))
    const halo = Math.exp(-0.5 * (dW / 1.55) * (dW / 1.55))

    // 2) 星云团块（二维噪声）：大星云bank → 团块明暗 → 中尺度斑驳 → 细粒颗粒
    const bank = fbm(U * 0.72 + 13.1 + warpA, V * 0.72 + 2.4 + warpB, 47, 2)
    const bankS = smoothstep(0.32, 0.72, bank)
    const billow = fbm(U * 1.65 + warpA * 2.2 + 4.1, V * 1.65 + warpB * 2.2 + 1.3, 67, 3)
    const billowS = smoothstep(0.3, 0.7, billow)
    const mottle = fbm(U * 4.2 + warpA * 2.6 + 7.7, V * 4.2 + warpB * 2.6 + 3.9, 83, 2)
    const mottleS = smoothstep(0.28, 0.72, mottle)
    const grit = valueNoise(U * 10.5 + 2.9, V * 10.5 + 6.4, 97)
    const gritS = smoothstep(0.22, 0.78, grit)

    // 3) 银心核球：偏左下的一团暖光，中心更亮更白
    const ct = dt / 0.105
    const cv = (dW - 0.04) / 0.72
    const coreBulge = Math.exp(-0.5 * (ct * ct * 0.8 + cv * cv))
    const coreHot = Math.exp(-0.5 * ((dt / 0.058) * (dt / 0.058) + ((dW - 0.04) / 0.4) * ((dW - 0.04) / 0.4)))
    const coreBroken = 0.58 + 0.42 * smoothstep(0.34, 0.68, billow * 0.6 + mottle * 0.4)

    // 4) 三种底色：靛蓝外晕 / 淡蓝白亮云 / 杏橙到暖白的银心
    const violetMix = smoothstep(0.32, 0.74, bank * 0.55 + billow * 0.45)
    const outerR = lerp(42, 100, violetMix)
    const outerG = lerp(74, 102, violetMix)
    const outerB = lerp(198, 240, violetMix)
    const innerR = lerp(196, 232, mottleS)
    const innerG = lerp(212, 232, mottleS)
    const innerB = 255
    const warmHot = smoothstep(0.08, 0.9, coreHot * 0.72 + coreBulge * 0.34)
    const warmR = 255
    const warmG = lerp(150, 226, warmHot)
    const warmB = lerp(74, 164, warmHot)

    // 权重：亮云带只在带内成团；核心区大幅压掉冷云，避免暖光被蓝紫掺成粉色
    const coreBulgeC = clamp(coreBulge, 0, 1)
    const coreSuppress = 1 - 0.74 * coreBulgeC
    const wo = (mid * 0.56 + halo * 0.26) * (0.38 + 0.62 * bankS) * (0.3 + 0.16 * coreAlong) * (0.2 + 0.8 * coreSuppress)
    const cloudEnv = tight * 0.72 + mid * 0.3
    const wi = cloudEnv * (0.42 + 0.58 * billowS) * (0.55 + 0.45 * bankS) * (0.58 + 0.42 * mottleS) * (0.76 + 0.24 * gritS) * 1.5 * coreSuppress
    const ww = (coreBulge * 1.35 + coreHot * 1.05) * coreBroken

    // 5) 彩色星云斑：核心翼侧一点暗玫红发射星云、中上段一点冷青反射星云
    const hiiN = fbm(U * 1.9 + 13.7 + warpA * 1.5, V * 1.9 + 8.1 + warpB * 1.5, 113, 2)
    const hiiM = Math.exp(-0.5 * ((dt - 0.07) / 0.1) * ((dt - 0.07) / 0.1)) * Math.exp(-0.5 * ((dW - 0.3) / 0.65) * ((dW - 0.3) / 0.65))
    const wHii = smoothstep(0.5, 0.72, hiiN) * hiiM * 0.3
    const cyN = fbm(U * 1.8 + 21.3 + warpB * 1.5, V * 1.8 + 2.9 + warpA * 1.5, 131, 2)
    const cyM = Math.exp(-0.5 * ((dt - 0.15) / 0.115) * ((dt - 0.15) / 0.115)) * Math.exp(-0.5 * ((dW + 0.3) / 0.8) * ((dW + 0.3) / 0.8))
    const wCy = smoothstep(0.5, 0.72, cyN) * cyM * 0.34

    const total = wo + wi + ww + wHii + wCy
    const idx = (py * bw + px) * 4
    if (total > 0.004) {
      gd[idx] = (outerR * wo + innerR * wi + warmR * ww + 255 * wHii + 92 * wCy) / total
      gd[idx + 1] = (outerG * wo + innerG * wi + warmG * ww + 124 * wHii + 198 * wCy) / total
      gd[idx + 2] = (outerB * wo + innerB * wi + warmB * ww + 150 * wHii + 255 * wCy) / total
      gd[idx + 3] = (1 - Math.exp(-total * 1.14)) * 255 * edge
    }

    // —— 暗尘层：把发光的星云剪出裂缝与剪影 ——
    // a) 暗云团：二维噪声阈值化后再用中尺度噪声打散，避免出现一整块死黑
    const dMass = fbm(U * 0.9 + 21.3 + warpA * 1.6, V * 0.9 + 4.6 + warpB * 1.6, 151, 3)
    const dMassS = smoothstep(0.54, 0.71, dMass) * (0.35 + 0.65 * smoothstep(0.3, 0.72, valueNoise(U * 2.2 + 1.1, V * 2.2 + 6.3, 157)))
    // b) 暗尘细纹：各向同性的脊状等值线 → 蜿蜒成虫网般的暗纹（不再是顺带平行线）
    const vN = fbm(U * 1.55 + 4.2 + warpA, V * 1.55 + 8.7 + warpB, 163, 3)
    const vein1 = Math.pow(clamp(1 - Math.abs(vN * 2 - 1), 0, 1), 7)
    const vN2 = fbm(U * 3.3 + 9.4 + warpB, V * 3.3 + 2.2 + warpA, 173, 2)
    const vein2 = Math.pow(clamp(1 - Math.abs(vN2 * 2 - 1), 0, 1), 8)
    const veinGate = smoothstep(0.44, 0.66, fbm(U * 0.8 + 6.1, V * 0.8 + 1.4, 179, 2))
    // c) 主裂谷：蜿蜒穿过银心的宽暗带（被噪声打断，不是一条干净的直线）
    const rOff = 0.2 * Math.sin(t * 9.5 + 0.8) + (valueNoise(t * 3.6 + 3.3, 0.5, 181) - 0.5) * 1.6
    const rWid = 0.16 + 0.2 * valueNoise(t * 5.2 + 1.7, 2.2, 191)
    const rq = (dn - rOff) / rWid
    const rift = Math.exp(-0.5 * rq * rq) * (0.45 + 0.55 * smoothstep(0.3, 0.72, valueNoise(U * 1.4 + 7.7, V * 1.4 + 3.3, 193)))
    // 暗尘集中在带内，银心附近更重
    const dustEnv = (tight * 0.72 + mid * 0.46) * (0.4 + 0.6 * Math.exp(-0.5 * (dt / 0.32) * (dt / 0.32)))
    const dustA = clamp((dMassS * 0.46 + vein1 * 0.28 * veinGate + vein2 * 0.12 * veinGate + rift * 0.5) * dustEnv * 0.92 * edge, 0, 0.8)
    if (dustA > 0.01) {
      const warmDust = smoothstep(0.3, 0.85, coreBulge)
      dd[idx] = lerp(5, 24, warmDust)
      dd[idx + 1] = lerp(8, 13, warmDust)
      dd[idx + 2] = lerp(20, 22, warmDust)
      dd[idx + 3] = dustA * 255
    }
  }
}

/** 彩色星云薄纱：玫红 / 青蓝 / 紫 / 琥珀几团低透明度色晕，给银河添照片里的色彩层次 */
function paintBandVeil(x: CanvasRenderingContext2D, w: number, h: number) {
  const rnd = seededRng(778899)
  const bs = { x: 0, y: 0, ang: 0, w: 0 }
  const scale = clamp(Math.min(w, h) / 900, 0.65, 1.4)
  x.save()
  x.globalCompositeOperation = 'lighter'
  const blobs: Array<[number, number, string, number]> = [
    [0.3, -0.35, '#ff7fa8', 0.06],
    [0.37, 0.45, '#ff9b6e', 0.1],
    [0.34, -0.08, '#ffd08a', 0.13],
    [0.5, 0.28, '#c06bff', 0.07],
    [0.6, -0.42, '#5fc4ff', 0.09],
    [0.7, 0.22, '#7b8dff', 0.09],
    [0.8, -0.25, '#6aa8ff', 0.08]
  ]
  for (const [t, dn, color, alpha] of blobs) {
    bandPointAt(t, dn, bs)
    const r = bs.w * lerp(0.55, 1.05, rnd()) * scale
    const g = x.createRadialGradient(bs.x, bs.y, 0, bs.x, bs.y, r)
    g.addColorStop(0, rgba(color, alpha))
    g.addColorStop(0.55, rgba(color, alpha * 0.4))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(bs.x - r, bs.y - r, r * 2, r * 2)
  }
  x.restore()
}

interface GrainBake {
  gw: number
  gh: number
  py: number
  canvas: HTMLCanvasElement
  gx: CanvasRenderingContext2D
  img: ImageData
  d: Uint8ClampedArray
  sx: number
  sy: number
}

/** 半分辨率云粒：逐像素算一层细碎絮状噪声，最后以星云亮度为遮罩，overlay 叠回天幕 */
function createGrainBake(w: number, h: number): GrainBake | null {
  const gw = Math.max(1, Math.round(w * 0.46))
  const gh = Math.max(1, Math.round(h * 0.46))
  const canvas = document.createElement('canvas')
  canvas.width = gw
  canvas.height = gh
  const gx = canvas.getContext('2d')
  if (!gx) return null
  const img = gx.createImageData(gw, gh)
  return { gw, gh, py: 0, canvas, gx, img, d: img.data, sx: gw / w, sy: gh / h }
}

function bakeGrainRow(g: GrainBake, py: number) {
  const { gw, d, sx, sy } = g
  const yy = py / sy
  for (let px = 0; px < gw; px++) {
    const xx = px / sx
    // 两层噪声：横向稍拉长的絮团 + 更细的碎粒
    const big = fbm(xx * 0.034 + 3.7, yy * 0.05 + 1.9, 211, 2)
    const fine = valueNoise(xx * 0.11 + 7.3, yy * 0.15 + 4.1, 223)
    const v = clamp(128 + (big - 0.5) * 200 + (fine - 0.5) * 150, 0, 255)
    const i = (py * gw + px) * 4
    d[i] = v
    d[i + 1] = v
    d[i + 2] = v
    d[i + 3] = 255
  }
}

function finishGrainBake(g: GrainBake, glow: HTMLCanvasElement) {
  g.gx.putImageData(g.img, 0, 0)
  g.gx.globalCompositeOperation = 'destination-in'
  g.gx.imageSmoothingEnabled = true
  g.gx.imageSmoothingQuality = 'high'
  g.gx.drawImage(glow, 0, 0, g.gw, g.gh)
}

/** 夜空合成：深蓝渐变 + 大色晕 + 银河（星云 / 云粒 / 暗尘 / 彩纱）+ 暗角 */
function composeDarkSky(
  w: number,
  h: number,
  band: MilkyWayLayers,
  grain: HTMLCanvasElement | null
): HTMLCanvasElement | null {
  const c = makeFullLayer()
  if (!c) return null
  const x = c.getContext('2d')!

  const sky = x.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#030614')
  sky.addColorStop(0.4, '#060c22')
  sky.addColorStop(0.76, '#0a1230')
  sky.addColorStop(1, '#0f163c')
  x.fillStyle = sky
  x.fillRect(0, 0, w, h)

  // 天穹大色晕：靛蓝 / 紫 / 青，让远离银河的暗处也有层次
  const minSide = Math.min(w, h)
  const wash = (cx: number, cy: number, r: number, color: string, a: number) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r)
    g.addColorStop(0, rgba(color, a))
    g.addColorStop(0.55, rgba(color, a * 0.4))
    g.addColorStop(1, rgba(color, 0))
    x.fillStyle = g
    x.fillRect(cx - r, cy - r, r * 2, r * 2)
  }
  wash(w * 0.12, h * 0.1, minSide * 0.62, '#1b2f80', 0.3)
  wash(w * 0.9, h * 0.86, minSide * 0.66, '#3b2374', 0.24)
  wash(w * 0.56, h * 0.42, minSide * 0.72, '#17225f', 0.2)

  // 银河：低分辨率像素场烘焙 → 放大叠加；中途叠一层云粒纹理，最后压上暗尘
  x.imageSmoothingEnabled = true
  x.imageSmoothingQuality = 'high'
  x.globalCompositeOperation = 'lighter'
  x.drawImage(band.glow, 0, 0, w, h)
  if (grain) {
    x.globalCompositeOperation = 'overlay'
    x.globalAlpha = 0.55
    x.drawImage(grain, 0, 0, w, h)
    x.globalAlpha = 1
  }
  x.globalCompositeOperation = 'source-over'
  x.drawImage(band.dust, 0, 0, w, h)
  paintBandVeil(x, w, h)

  // 暗角：四周稍稍压暗，把视线收向画面中央
  const vg = x.createRadialGradient(w * 0.5, h * 0.46, minSide * 0.32, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62)
  vg.addColorStop(0, 'rgba(2, 4, 12, 0)')
  vg.addColorStop(1, 'rgba(2, 4, 12, 0.4)')
  x.fillStyle = vg
  x.fillRect(0, 0, w, h)
  return c
}

// —— 深色层异步烘焙：按时间片推进，切主题 / 首屏加载都不再一口气阻塞主线程 ——
interface DarkBuildJob {
  w: number
  h: number
  milky: MilkyBake | null
  grain: GrainBake | null
  layers: MilkyWayLayers | null
  grainCanvas: HTMLCanvasElement | null
  sky: HTMLCanvasElement | null
  skyDone: boolean
  cancelled: boolean
  timer: number
}

let darkJob: DarkBuildJob | null = null
let darkLayersW = 0
let darkLayersH = 0
let darkReady = false
let pendingRevealToken = -1
let prewarmTimer = 0

function darkLayersCached(w: number, h: number) {
  return darkReady && darkLayersW === w && darkLayersH === h
}

function cancelDarkJob() {
  if (darkJob) {
    darkJob.cancelled = true
    window.clearTimeout(darkJob.timer)
    darkJob = null
  }
}

function abortDarkJob(job: DarkBuildJob) {
  job.cancelled = true
  window.clearTimeout(job.timer)
  if (darkJob === job) darkJob = null
}

function pumpDarkJob(job: DarkBuildJob, budgetMs: number) {
  if (job.cancelled) return
  const start = performance.now()
  const outOfDate = () => job.w !== cssW || job.h !== cssH

  // 阶段 1：银河像素场逐行
  const milky = job.milky
  if (milky) {
    while (milky.py < milky.bh) {
      bakeMilkyRow(milky, milky.py)
      milky.py++
      if (performance.now() - start >= budgetMs) break
    }
    if (milky.py < milky.bh) {
      job.timer = window.setTimeout(() => pumpDarkJob(job, budgetMs), 0)
      return
    }
    if (outOfDate()) {
      abortDarkJob(job)
      return
    }
    milky.gx.putImageData(milky.gImg, 0, 0)
    milky.dx.putImageData(milky.dImg, 0, 0)
    job.layers = { glow: milky.glow, dust: milky.dust }
    job.milky = null
    if (performance.now() - start >= budgetMs) {
      job.timer = window.setTimeout(() => pumpDarkJob(job, budgetMs), 0)
      return
    }
  }

  // 阶段 2：云粒纹理逐行 → 以星云亮度为遮罩
  if (!job.grain) job.grain = createGrainBake(job.w, job.h)
  const grain = job.grain
  if (grain) {
    while (grain.py < grain.gh) {
      bakeGrainRow(grain, grain.py)
      grain.py++
      if (performance.now() - start >= budgetMs) break
    }
    if (grain.py < grain.gh) {
      job.timer = window.setTimeout(() => pumpDarkJob(job, budgetMs), 0)
      return
    }
    if (outOfDate()) {
      abortDarkJob(job)
      return
    }
    if (job.layers) finishGrainBake(grain, job.layers.glow)
    job.grainCanvas = grain.canvas
    job.grain = null
    if (performance.now() - start >= budgetMs) {
      job.timer = window.setTimeout(() => pumpDarkJob(job, budgetMs), 0)
      return
    }
  }

  // 阶段 3a：合成整层（单独一片，避免与远星层叠加超时）
  if (!job.skyDone) {
    job.sky = job.layers ? composeDarkSky(job.w, job.h, job.layers, job.grainCanvas) : null
    if (job.cancelled) return
    if (outOfDate()) {
      abortDarkJob(job)
      return
    }
    job.skyDone = true
    job.timer = window.setTimeout(() => pumpDarkJob(job, budgetMs), 0)
    return
  }

  // 阶段 3b：远星层 → 写入缓存 → 若正等待切主题则显露画布
  if (outOfDate()) {
    abortDarkJob(job)
    return
  }
  buildFarStars()
  darkJob = null
  if (job.sky) {
    darkSky = job.sky
    darkLayersW = job.w
    darkLayersH = job.h
    darkReady = true
  }
  if (pendingRevealToken >= 0) {
    const tk = pendingRevealToken
    pendingRevealToken = -1
    if (props.isDark) revealCanvasAfterSwitch(tk)
  }
}

function ensureDarkLayers(budgetMs = 7) {
  if (darkLayersCached(cssW, cssH)) return
  if (darkJob && !darkJob.cancelled && darkJob.w === cssW && darkJob.h === cssH) return
  cancelDarkJob()
  ensureBand()
  const milky = createMilkyBake(cssW, cssH)
  if (!milky) return
  const job: DarkBuildJob = {
    w: cssW,
    h: cssH,
    milky,
    grain: null,
    layers: null,
    grainCanvas: null,
    sky: null,
    skyDone: false,
    cancelled: false,
    timer: 0
  }
  darkJob = job
  pumpDarkJob(job, budgetMs)
}

/** 浅色模式下空闲预热深色层：之后首次切到深色主题直接命中缓存，无等待无卡顿 */
function scheduleDarkPrewarm() {
  window.clearTimeout(prewarmTimer)
  if (darkLayersCached(cssW, cssH)) return
  prewarmTimer = window.setTimeout(() => {
    if (props.isDark || document.hidden) return
    if (darkLayersCached(cssW, cssH)) return
    ensureDarkLayers(4)
  }, 1600)
}

/** 远星层（静态）：全天稀疏微星 + 沿银河聚集的密集微星 + 带大气光晕的亮星 */
function buildFarStars() {
  const c = makeFullLayer()
  if (!c) return
  const x = c.getContext('2d')!
  x.globalCompositeOperation = 'lighter'
  const density = REDUCED ? 0.72 : 1
  const area = cssW * cssH
  const rnd = seededRng(424242)

  // 1) 全天稀疏微星
  const skyCount = Math.round(clamp(area / 1500, 260, 950) * density)
  const skyPalette = ['#ffffff', '#dfe8ff', '#c9d8ff', '#f6f1ff', '#ffeccb']
  for (let i = 0; i < skyCount; i++) {
    const sx = rnd() * cssW
    const sy = rnd() * cssH
    const a = 0.1 + Math.pow(rnd(), 2) * 0.5
    const r = 0.35 + Math.pow(rnd(), 3) * 1.15
    x.fillStyle = rgba(skyPalette[Math.floor(rnd() * skyPalette.length)]!, a)
    if (r < 0.85) {
      const sz = 0.7 + r * 0.85
      x.fillRect(sx, sy, sz, sz)
    } else {
      x.beginPath()
      x.arc(sx, sy, r, 0, Math.PI * 2)
      x.fill()
    }
  }

  // 2) 银河里的密集微星：横向按星带半宽的高斯分布，越靠带心越亮、越密
  const bandCount = Math.round(clamp(area / 210, 2200, 8200) * density)
  const bs = { x: 0, y: 0, ang: 0, w: 0 }
  for (let i = 0; i < bandCount; i++) {
    const t = BAND_T_LO - 0.02 + rnd() * (BAND_T_HI - BAND_T_LO + 0.04)
    const dnRaw = gauss(rnd)
    const dn = dnRaw * 0.62
    // 星带隆起段更密
    const bulge = 0.65 + 0.35 * Math.exp(-((t - CORE_T) ** 2) / (2 * 0.22 * 0.22))
    if (rnd() > bulge) continue
    bandPointAt(t, dn, bs)
    const falloff = Math.exp(-0.32 * dnRaw * dnRaw)
    const a = (0.2 + Math.pow(rnd(), 2.2) * 0.8) * (0.42 + 0.58 * falloff)
    const r = 0.3 + Math.pow(rnd(), 3.2) * 1.35
    const col = BAND_STAR_COLORS[Math.floor(rnd() * BAND_STAR_COLORS.length)]!
    x.fillStyle = rgba(col, a)
    if (r < 0.9) {
      const sz = 0.65 + r * 0.75
      x.fillRect(bs.x, bs.y, sz, sz)
    } else {
      x.beginPath()
      x.arc(bs.x, bs.y, r, 0, Math.PI * 2)
      x.fill()
    }
    // 稍大的星带一点小光晕
    if (r > 1.05) {
      const hs = r * 9
      x.globalAlpha = a * 0.34
      x.drawImage(starHaloSprite(col), bs.x - hs / 2, bs.y - hs / 2, hs, hs)
      x.globalAlpha = 1
    }
  }

  // 3) 带大气光晕的亮星（多数在银河两侧，少数散落全天）
  const brightCount = Math.round((REDUCED ? 52 : 86) * clamp(cssW / 1440, 0.7, 1.2))
  for (let i = 0; i < brightCount; i++) {
    let bx: number
    let by: number
    let bw = bandW0
    if (i < brightCount * 0.68) {
      bandPointAt(BAND_T_LO + rnd() * (BAND_T_HI - BAND_T_LO), gauss(rnd) * 0.72, bs)
      bx = bs.x
      by = bs.y
      bw = bs.w
    } else {
      bx = rnd() * cssW
      by = rnd() * cssH * 0.95
    }
    const col = BRIGHT_STAR_COLORS[Math.floor(rnd() * BRIGHT_STAR_COLORS.length)]!
    const hero = rnd() < 0.055
    const r = hero ? lerp(2.2, 3, rnd()) : lerp(0.95, 2.1, Math.pow(rnd(), 1.5))
    const peak = lerp(0.5, 0.88, rnd())
    const hs = r * (hero ? 24 : 14) * clamp(bw / 120, 0.85, 1.25)
    x.globalAlpha = peak * 0.5
    x.drawImage(starHaloSprite(col), bx - hs / 2, by - hs / 2, hs, hs)
    x.globalAlpha = peak * 0.5
    const hs2 = hs * 0.45
    x.drawImage(starHaloSprite('#ffffff'), bx - hs2 / 2, by - hs2 / 2, hs2, hs2)
    x.globalAlpha = 1
    // 星芯
    x.fillStyle = `rgba(255, 255, 255, ${Math.min(1, peak + 0.12)})`
    x.beginPath()
    x.arc(bx, by, r * 0.62, 0, Math.PI * 2)
    x.fill()
    x.fillStyle = rgba(col, peak * 0.85)
    x.beginPath()
    x.arc(bx, by, r, 0, Math.PI * 2)
    x.fill()
    // 最亮的几颗带一点很淡的十字星芒
    if (hero) {
      const fl = r * 5.5
      x.strokeStyle = rgba(col, 0.2)
      x.lineWidth = 0.8
      x.beginPath()
      x.moveTo(bx - fl, by)
      x.lineTo(bx + fl, by)
      x.moveTo(bx, by - fl)
      x.lineTo(bx, by + fl)
      x.stroke()
    }
  }
  x.globalAlpha = 1
  x.globalCompositeOperation = 'source-over'
  farStars = c
}

/** 深色动效参数：闪烁近星、流动星云团、顺银河漂流的亮星、流星与星屑 */
function initDarkDynamics() {
  const bs = { x: 0, y: 0, ang: 0, w: 0 }

  // 近星闪烁：过半落在银河附近，其余散在全天
  const starCount = Math.round(clamp((cssW * cssH) / 7500, 40, 190) * (REDUCED ? 0.55 : 1))
  stars = []
  for (let i = 0; i < starCount; i++) {
    let sx: number
    let sy: number
    if (i < starCount * 0.62) {
      bandPointAt(BAND_T_LO + Math.random() * (BAND_T_HI - BAND_T_LO), rand(-1.8, 1.8), bs)
      sx = bs.x
      sy = bs.y
    } else {
      sx = rand(0, cssW)
      sy = rand(0, cssH * 0.9)
    }
    stars.push({
      x: sx,
      y: sy,
      r: rand(0.5, 1.65) + (Math.random() < 0.12 ? 0.9 : 0),
      phase: rand(0, Math.PI * 2),
      period: rand(0.9, 3.6),
      color: pick(STAR_COLORS),
      flare: Math.random() < 0.09,
      baseAlpha: rand(0.45, 1)
    })
  }

  // 流动星云团：核球暖光 + 玫红 / 蓝 / 紫 / 金几团色晕，沿星带漂移、明灭、胀缩
  const glowDefs: Array<[number, number, string, number, number, number, number, number]> = [
    [CORE_T, 0.02, '#ffb469', 2.3, 0.11, 0, 0.032, 0.1],
    [CORE_T - 0.06, 0.3, '#ff8f6a', 1.6, 0.075, 1.7, 0.045, 0.16],
    [0.52, -0.2, '#7d9cff', 1.6, 0.07, 3.1, 0.05, 0.18],
    [0.42, 0.35, '#6f9bff', 1.5, 0.06, 2.4, 0.045, 0.16],
    [0.62, 0.24, '#b07cff', 1.55, 0.07, 4.4, 0.05, 0.18],
    [0.28, -0.3, '#ff7fa8', 1.35, 0.06, 5.2, 0.04, 0.15],
    [0.75, -0.14, '#9fc4ff', 1.55, 0.075, 5.6, 0.05, 0.18],
    [0.24, 0.16, '#ffc27a', 1.45, 0.065, 0.9, 0.04, 0.14],
    [0.85, 0.2, '#8f96ff', 1.3, 0.055, 2.9, 0.045, 0.15],
    [0.47, 0.08, '#7fb8ff', 1.3, 0.05, 4.0, 0.045, 0.16]
  ]
  nebulaGlows = glowDefs.map(([t, dn, color, rm, base, phase, tSwing, dnSwing]) => {
    bandPointAt(t, dn, bs)
    return {
      t,
      dn,
      tSwing,
      dnSwing,
      r: bs.w * rm,
      color,
      base,
      speed: rand(0.6, 1),
      phase,
      stretch: rand(1.35, 1.85)
    }
  })

  // 顺银河漂流的亮星：多数从带尾流向带头，少数逆向慢漂
  const moteCount = Math.round(clamp((cssW * cssH) / 34000, 10, 44) * (REDUCED ? 0.6 : 1))
  bandMotes = []
  for (let i = 0; i < moteCount; i++) {
    bandMotes.push({
      t: BAND_T_LO - 0.08 + Math.random() * (BAND_T_HI - BAND_T_LO + 0.16),
      dn: rand(-0.9, 0.9) * (Math.random() < 0.2 ? 1.8 : 1),
      speed: rand(0.004, 0.01) * (Math.random() < 0.25 ? -0.55 : 1),
      size: rand(1.1, 2.3) + (Math.random() < 0.15 ? 1.1 : 0),
      color: pick(BAND_STAR_COLORS),
      phase: rand(0, Math.PI * 2),
      period: rand(1.6, 4.2)
    })
  }

  meteors = []
  meteorTimer = rand(1.6, 3.6)
  sparkles = []
  sparkTimer = 0

}

function buildDark() {
  ensureBand()
  initDarkDynamics()
  // 静态层（夜空 + 银河 + 远星）按尺寸缓存、时间片烘焙；命中缓存时这一句直接返回
  ensureDarkLayers()
}

function spawnMeteor(delayOffset = 0) {
  const fireball = Math.random() < 0.08
  const x = rand(0, cssW)
  const y = rand(-40, cssH * 0.22)
  const ang = rand(0.42, 1.05)
  const speed = fireball ? rand(320, 430) : rand(460, 700)
  const life = Math.max(0.5, rand(0.9, 1.5) - delayOffset)
  const hueRoll = Math.random()
  const hue = hueRoll < 0.68 ? '#ffffff' : hueRoll < 0.88 ? '#ffe9b8' : '#d9c9ff'
  meteors.push({
    x,
    y,
    vx: Math.cos(ang) * speed,
    vy: Math.sin(ang) * speed,
    life,
    maxLife: life,
    len: fireball ? rand(280, 420) : rand(160, 260),
    hue,
    fireball
  })
}

function spawnSpark() {
  if (sparkles.length > 20) sparkles.shift()
  const spread = rand(-1.7, 1.7)
  const speed = rand(6, 22)
  const life = rand(0.35, 0.7)
  sparkles.push({
    x: smoothX,
    y: smoothY,
    vx: Math.cos(spread) * speed * 0.7,
    vy: Math.sin(spread) * speed * 0.7 - 6,
    life,
    maxLife: life,
    r: rand(0.7, 1.7),
    color: Math.random() < 0.72 ? '#c4b5fd' : '#ffffff'
  })
}

function updateDark(dt: number) {
  for (const s of stars) {
    s.phase += (dt * Math.PI * 2) / s.period
  }
  // 顺银河漂流的亮星：沿带流动并首尾循环
  for (const m of bandMotes) {
    if (!REDUCED) {
      m.t += m.speed * dt
      if (m.t > BAND_T_HI + 0.08) m.t = BAND_T_LO - 0.08
      else if (m.t < BAND_T_LO - 0.08) m.t = BAND_T_HI + 0.08
    }
    m.phase += (dt * Math.PI * 2) / m.period
  }

  // 流星
  if (!REDUCED) {
    meteorTimer -= dt
    if (meteorTimer <= 0) {
      const burst = Math.random() < 0.1 ? 2 : 1
      for (let b = 0; b < burst; b++) spawnMeteor(b * 0.1)
      meteorTimer = rand(2.6, 5.4)
    }
  }
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i]
    if (!m) continue
    m.x += m.vx * dt
    m.y += m.vy * dt
    m.life -= dt
    // 流星碎屑：拖尾迸出的星尘
    if (!REDUCED && Math.random() < dt * 26) {
      if (sparkles.length > 36) sparkles.shift()
      const mv = Math.hypot(m.vx, m.vy) || 1
      sparkles.push({
        x: m.x - (m.vx / mv) * 10,
        y: m.y - (m.vy / mv) * 10,
        vx: m.vx * 0.12 + rand(-20, 20),
        vy: m.vy * 0.12 + rand(-20, 20) - 6,
        life: rand(0.3, 0.6),
        maxLife: 0.6,
        r: rand(0.6, 1.5),
        color: m.hue
      })
    }
    if (m.life <= 0 || m.x < -m.len - 60 || m.x > cssW + m.len + 60 || m.y > cssH + m.len + 60) {
      meteors.splice(i, 1)
    }
  }

  // 星屑
  if (!REDUCED && mouse.inWindow) {
    sparkTimer -= dt
    if (sparkTimer <= 0) {
      if (Math.random() < 0.55) spawnSpark()
      sparkTimer = 0.045
    }
  }
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const sp = sparkles[i]
    if (!sp) continue
    sp.x += sp.vx * dt
    sp.y += sp.vy * dt
    sp.life -= dt
    if (sp.life <= 0) sparkles.splice(i, 1)
  }
}

function drawDark() {
  const x = ctx
  if (!x) return
  const w = cssW
  const h = cssH
  x.clearRect(0, 0, w, h)
  x.globalCompositeOperation = 'source-over'
  x.globalAlpha = 1

  // 0. 整片夜空缓慢浮游：平移 + 小幅旋转 + 呼吸缩放；过扫量按视口算，旋转/平移后不露边
  const S0 = 1.17
  const Samp = 0.015
  const Sfloor = S0 - Samp
  const panAx = Math.min(34, w * 0.03)
  const panAy = Math.min(18, h * 0.02)
  const thetaMax = Math.max(
    0,
    Math.min(
      0.055,
      (Sfloor * w * 0.5 - w * 0.5 - panAx - 4) / (Sfloor * h * 0.5),
      (Sfloor * h * 0.5 - h * 0.5 - panAy - 4) / (Sfloor * w * 0.5)
    )
  )
  const s1 = REDUCED ? 0 : Math.sin(time * 0.24)
  const s2 = REDUCED ? 0 : Math.sin(time * 0.117 + 1.3)
  const s3 = REDUCED ? 0 : Math.sin(time * 0.073 + 0.6)
  const ang = thetaMax * (0.74 * s1 + 0.26 * s2)
  const panX = REDUCED ? 0 : panAx * (0.72 * Math.sin(time * 0.21 + 0.4) + 0.28 * s3)
  const panY = REDUCED ? 0 : panAy * (0.7 * s2 + 0.3 * Math.sin(time * 0.061 + 2.2))
  const zoom = REDUCED ? 1 : S0 + Samp * Math.sin(time * 0.12 + 0.9)
  x.save()
  x.translate(w / 2 + panX, h / 2 + panY)
  x.rotate(ang)
  x.scale(zoom, zoom)
  x.translate(-w / 2, -h / 2)

  // 1. 夜空 + 银河 + 暗角（整层烘焙）
  if (darkSky) {
    x.drawImage(darkSky, 0, 0, w, h)
  } else {
    // 像素场还在分片烘焙时的兜底底色
    const fb = x.createLinearGradient(0, 0, 0, h)
    fb.addColorStop(0, '#030614')
    fb.addColorStop(0.5, '#070d25')
    fb.addColorStop(1, '#0f163c')
    x.fillStyle = fb
    x.fillRect(0, 0, w, h)
  }

  // 2. 远星（全天微星 + 银河密集星 + 亮星光晕）
  if (farStars) x.drawImage(farStars, 0, 0, w, h)

  // 3. 流动星云团 + 沿银河漂流的亮星 + 近星闪烁
  x.globalCompositeOperation = 'lighter'
  const bs = { x: 0, y: 0, ang: 0, w: 0 }
  for (const g of nebulaGlows) {
    const w1 = time * g.speed * 0.32 + g.phase
    const w2 = time * g.speed * 0.9 + g.phase * 1.7
    const tt = g.t + (REDUCED ? 0 : Math.sin(w1) * g.tSwing)
    const dd = g.dn + (REDUCED ? 0 : Math.cos(w1 * 0.83 + 1.1) * g.dnSwing)
    bandPointAt(tt, dd, bs)
    const pulse = REDUCED ? 0.62 : 0.5 + 0.5 * Math.sin(w2)
    const a = g.base * (0.22 + 0.78 * pulse)
    const r = g.r * (REDUCED ? 1 : 0.86 + 0.2 * Math.sin(time * g.speed * 0.55 + g.phase + 1.1))
    x.globalAlpha = a
    x.save()
    x.translate(bs.x, bs.y)
    x.rotate(bs.ang)
    x.drawImage(glowSprite(g.color), -r * g.stretch, -r, r * 2 * g.stretch, r * 2)
    x.restore()
  }
  x.globalAlpha = 1
  for (const m of bandMotes) {
    bandPointAt(m.t, m.dn, bs)
    const tw = Math.sin(m.phase) * 0.5 + 0.5
    const a = 0.35 + 0.65 * tw
    const gr = m.size * 7
    x.globalAlpha = a * 0.5
    x.drawImage(glowSprite(m.color), bs.x - gr / 2, bs.y - gr / 2, gr, gr)
    x.globalAlpha = a
    x.fillStyle = rgba(m.color, 1)
    x.beginPath()
    x.arc(bs.x, bs.y, m.size * 0.52, 0, Math.PI * 2)
    x.fill()
  }
  x.globalAlpha = 1
  for (const s of stars) {
    const tw = Math.sin(s.phase) * 0.5 + 0.5
    const a = s.baseAlpha * (0.18 + 0.82 * Math.pow(tw, 1.25))
    if (s.r > 1.15) {
      const gs = s.r * 12
      x.globalAlpha = a * 0.45
      x.drawImage(starHaloSprite(s.color), s.x - gs / 2, s.y - gs / 2, gs, gs)
      x.globalAlpha = 1
    }
    x.fillStyle = rgba(s.color, a)
    x.beginPath()
    x.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    x.fill()
    if (s.flare && a > 0.25) {
      const fl = s.r * 6
      x.strokeStyle = rgba(s.color, a * 0.5)
      x.lineWidth = 0.8
      x.beginPath()
      x.moveTo(s.x - fl, s.y)
      x.lineTo(s.x + fl, s.y)
      x.moveTo(s.x, s.y - fl)
      x.lineTo(s.x, s.y + fl)
      x.stroke()
    }
  }
  x.restore()
  x.globalAlpha = 1

  // 4. 流星（油画尾迹 + 碎屑）
  x.globalCompositeOperation = 'lighter'
  x.lineCap = 'round'
  for (const m of meteors) {
    const fade = clamp(m.life / m.maxLife, 0, 1)
    const vel = Math.hypot(m.vx, m.vy)
    if (vel < 1 || fade <= 0.01) continue
    const ang = Math.atan2(m.vy, m.vx)
    const l = m.len * (0.6 + 0.4 * fade)
    const headR = m.fireball ? 5.5 : 3.2

    x.save()
    x.translate(m.x, m.y)
    x.rotate(ang)

    // 宽而柔的外层尾迹
    const outer = x.createLinearGradient(0, 0, -l, 0)
    outer.addColorStop(0, rgba(m.hue, fade * 0.3))
    outer.addColorStop(0.55, rgba(m.hue, fade * 0.08))
    outer.addColorStop(1, rgba(m.hue, 0))
    x.strokeStyle = outer
    x.lineWidth = m.fireball ? 9 : 6
    x.beginPath()
    x.moveTo(0, 0)
    x.lineTo(-l, 0)
    x.stroke()

    // 明亮的芯线
    const core = x.createLinearGradient(0, 0, -l * 0.6, 0)
    core.addColorStop(0, rgba(m.hue, fade * 0.9))
    core.addColorStop(1, rgba(m.hue, 0))
    x.strokeStyle = core
    x.lineWidth = m.fireball ? 3.2 : 1.9
    x.beginPath()
    x.moveTo(0, 0)
    x.lineTo(-l * 0.6, 0)
    x.stroke()
    x.restore()

    // 亮头
    const hs = headR * 6 * fade
    x.globalAlpha = fade * 0.95
    x.drawImage(glowSprite(m.hue), m.x - hs / 2, m.y - hs / 2, hs, hs)
    x.globalAlpha = fade
    x.fillStyle = '#ffffff'
    x.beginPath()
    x.arc(m.x, m.y, headR * fade * 0.5 + 0.4, 0, Math.PI * 2)
    x.fill()
  }
  x.globalAlpha = 1

  // 5. 星屑 + 光标辉光
  for (const sp of sparkles) {
    const f = clamp(sp.life / sp.maxLife, 0, 1)
    const s = sp.r * 7
    x.globalAlpha = f * 0.55
    x.drawImage(glowSprite(sp.color), sp.x - s / 2, sp.y - s / 2, s, s)
    x.globalAlpha = f * 0.9
    x.fillStyle = rgba(sp.color, 1)
    x.beginPath()
    x.arc(sp.x, sp.y, Math.max(0.5, sp.r * 0.5), 0, Math.PI * 2)
    x.fill()
  }
  if (mouse.inWindow) {
    const s = 220
    x.globalAlpha = 0.045
    x.drawImage(glowSprite('#8b7cf6'), smoothX - s / 2, smoothY - s / 2, s, s)
  }
  x.globalAlpha = 1
  x.globalCompositeOperation = 'source-over'
}

// ============================================================
//  鼠标 & 触屏
// ============================================================
const mouse = { x: -9999, y: -9999, inWindow: false }
let smoothX = -9999
let smoothY = -9999
let prevSx = -9999
let prevSy = -9999
let smoothSpd = 0
let lastMouseX = -9999
let lastMouseY = -9999
let pointerDown = false

/** 指针在湖面上移动：首次进入给一个回拢圈；按住时追加划痕 */
function interactMove(px: number, py: number) {
  if (lastMouseX < -500) {
    // 首次进入只对位 + 一个轻轻的回拢圈
    spawnPressPulse(px, py)
    return
  }
  if (!pointerDown) return
  appendScratchPoint(px, py)
}

function pointerPressAt(px: number, py: number) {
  pointerDown = true
  if (props.isDark) return
  spawnPressPulse(px, py)
  beginScratch(px, py)
}

function pointerRelease() {
  pointerDown = false
  sealScratch()
}

function handleMouseMove(e: MouseEvent) {
  mouse.x = e.clientX
  mouse.y = e.clientY
  mouse.inWindow = true
  if (!props.isDark) interactMove(e.clientX, e.clientY)
  lastMouseX = e.clientX
  lastMouseY = e.clientY
}

function handleMouseDown(e: MouseEvent) {
  pointerPressAt(e.clientX, e.clientY)
}

function handleMouseUp() {
  pointerRelease()
}

function handleMouseLeave() {
  mouse.x = -9999
  mouse.y = -9999
  mouse.inWindow = false
  lastMouseX = -9999
  lastMouseY = -9999
  smoothSpd = 0
  pointerRelease()
}

function handleTouchStart(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  mouse.x = t.clientX
  mouse.y = t.clientY
  mouse.inWindow = true
  pointerPressAt(t.clientX, t.clientY)
  lastMouseX = t.clientX
  lastMouseY = t.clientY
}

function handleTouchMove(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  mouse.x = t.clientX
  mouse.y = t.clientY
  mouse.inWindow = true
  if (!props.isDark) interactMove(t.clientX, t.clientY)
  lastMouseX = t.clientX
  lastMouseY = t.clientY
}

function handleTouchEnd() {
  mouse.x = -9999
  mouse.y = -9999
  mouse.inWindow = false
  lastMouseX = -9999
  lastMouseY = -9999
  pointerRelease()
}

// ============================================================
//  生命周期
// ============================================================
function initCanvas() {
  const c = canvasRef.value
  if (!c) return
  cssW = window.innerWidth
  cssH = window.innerHeight
  dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  c.width = Math.round(cssW * dpr)
  c.height = Math.round(cssH * dpr)
  ctx = c.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function rebuildScene() {
  if (props.isDark) buildDark()
  else buildLight()
}

// 银河像素场烘焙较重：窗口缩放做防抖，拖拽过程中不反复重建；旧层在新层烤好前先拉伸顶上
let resizeTimer = 0
function handleResize() {
  window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => {
    initCanvas()
    cancelDarkJob()
    rebuildScene()
  }, 140)
}

function animate(ts: number) {
  rafId = requestAnimationFrame(animate)
  if (document.hidden) return
  if (lastTs === 0) lastTs = ts
  const dtMs = Math.min(ts - lastTs, 50)
  lastTs = ts
  const dt = dtMs / 1000
  time += dt

  if (mouse.inWindow) {
    if (smoothX < -500) {
      smoothX = mouse.x
      smoothY = mouse.y
      prevSx = smoothX
      prevSy = smoothY
    }
    const k = Math.min(1, 7 * dt)
    smoothX += (mouse.x - smoothX) * k
    smoothY += (mouse.y - smoothY) * k
    // 平滑指针速度：驱动凹痕/水痕的大小（划得越快，水面开得越大）
    const inst = Math.hypot(smoothX - prevSx, smoothY - prevSy) / Math.max(dt, 1e-3)
    smoothSpd += (Math.min(inst, 2600) - smoothSpd) * Math.min(1, 8 * dt)
    prevSx = smoothX
    prevSy = smoothY
  } else {
    smoothSpd *= Math.max(0, 1 - 6 * dt)
  }

  if (!isSwitching.value) {
    if (props.isDark) {
      updateDark(dt)
      drawDark()
    } else {
      updateLight(dt)
      drawLight()
    }
  }
}

let switchToken = 0
function revealCanvasAfterSwitch(token: number) {
  if (token !== switchToken) return
  const c = canvasRef.value
  if (c) c.style.opacity = '1'
  isSwitching.value = false
}

// 主题切换：淡出 → 重建 → 淡入；切到深色时若静态层还没Ready，就等分片烘焙完成再淡入
watch(() => props.isDark, (val, oldVal) => {
  if (val === oldVal) return
  isSwitching.value = true
  pendingRevealToken = -1
  const token = ++switchToken
  const c = canvasRef.value
  if (c) c.style.opacity = '0'
  window.setTimeout(() => {
    if (token !== switchToken) return
    rebuildScene()
    if (!val) {
      revealCanvasAfterSwitch(token)
    } else if (darkLayersCached(cssW, cssH)) {
      revealCanvasAfterSwitch(token)
    } else if (darkJob && !darkJob.cancelled) {
      pendingRevealToken = token
    } else {
      // 烘焙失败（拿不到 2D 上下文等）：直接亮出兜底夜空，别把画布卡在黑屏
      revealCanvasAfterSwitch(token)
    }
  }, 260)
})

onMounted(() => {
  initCanvas()
  rebuildScene()
  lastTs = performance.now()
  rafId = requestAnimationFrame(animate)

  window.addEventListener('resize', handleResize)
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('mousedown', handleMouseDown)
  window.addEventListener('mouseup', handleMouseUp)
  window.addEventListener('mouseleave', handleMouseLeave)
  window.addEventListener('touchstart', handleTouchStart, { passive: true })
  window.addEventListener('touchmove', handleTouchMove, { passive: true })
  window.addEventListener('touchend', handleTouchEnd, { passive: true })
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  window.clearTimeout(resizeTimer)
  window.clearTimeout(prewarmTimer)
  cancelDarkJob()
  pendingRevealToken = -1
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mousedown', handleMouseDown)
  window.removeEventListener('mouseup', handleMouseUp)
  window.removeEventListener('mouseleave', handleMouseLeave)
  window.removeEventListener('touchstart', handleTouchStart)
  window.removeEventListener('touchmove', handleTouchMove)
  window.removeEventListener('touchend', handleTouchEnd)
  scratches = []
  pressPulses = []
  leaves = []
})
</script>

<style scoped>
.particle-canvas {
  transition: opacity 0.5s ease;
}
</style>
