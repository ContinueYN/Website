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
 * 深色「星月夜」Starry Night
 *   · 圆润的旋涡星涡（螺旋星臂 + 明亮核心，整图烘焙、缓缓旋转）
 *   · 斜贯夜空的银河星尘带 + 满月 + 画出来般的大星星
 *   · 油画尾迹的流星雨（带碎屑星尘），鼠标扫过溅起星屑
 *
 * 性能设计
 *   · 渐变 / 光晕 / 波环 / 月亮 / 流星尾迹 / 星晕 → 全部预烘焙为离屏贴图
 *   · 天空、山峦、村落、星野等静态层一次性绘制，每帧整层贴回
 *   · DPR 上限 1.75；数量上限 + 距离节流；prefers-reduced-motion 自动降级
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
 * 叶片贴图：半透明的叶身 + 发光叶脉（粉光或蓝光，比浅粉/浅蓝深一档）。
 * 叶尖朝上，绕自身中心旋转 / 翻转使用。
 */
const leafCache = new Map<string, HTMLCanvasElement>()
const LEAF_SIZE = 160

function leafSprite(vein: string, body: string, seed: number): HTMLCanvasElement {
  const key = `leaf:${vein}:${body}:${seed}`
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
  const L = n * 0.78 // 叶长
  const Wd = n * (0.3 + rnd() * 0.08) // 叶宽
  const bend = (rnd() - 0.5) * 0.16 // 叶尖略偏

  const outline = () => {
    x.beginPath()
    x.moveTo(bend * L, -L / 2)
    x.bezierCurveTo(Wd * 0.95, -L * 0.22, Wd * 0.72, L * 0.3, 0, L / 2)
    x.bezierCurveTo(-Wd * 0.72, L * 0.3, -Wd * 0.95, -L * 0.22, bend * L, -L / 2)
    x.closePath()
  }

  // 叶身：半透明，两侧略深、中间通透
  const bodyGrad = x.createLinearGradient(-Wd / 2, 0, Wd / 2, 0)
  bodyGrad.addColorStop(0, rgba(body, 0.46))
  bodyGrad.addColorStop(0.5, rgba(body, 0.24))
  bodyGrad.addColorStop(1, rgba(body, 0.42))
  x.fillStyle = bodyGrad
  outline()
  x.fill()

  // 叶缘一道细亮边
  x.strokeStyle = rgba(vein, 0.5)
  x.lineWidth = 1.4
  outline()
  x.stroke()

  // 叶脉：主脉 + 两侧羽状侧脉，先画一层宽的柔光再画细亮芯（发光感）
  const veins = () => {
    x.beginPath()
    x.moveTo(0, L / 2)
    x.quadraticCurveTo(bend * L * 0.4, 0, bend * L, -L / 2)
    const pairs = 5 + Math.floor(rnd() * 2)
    for (let i = 0; i < pairs; i++) {
      const t = 0.14 + (i / pairs) * 0.72
      const y0 = L / 2 - L * t
      const reach = Wd * 0.44 * (1 - t * 0.62)
      const rise = L * 0.12
      for (const sgn of [-1, 1]) {
        x.moveTo(bend * L * t * t, y0)
        x.quadraticCurveTo(sgn * reach * 0.55, y0 - rise * 0.35, sgn * reach, y0 - rise)
      }
    }
  }
  x.lineCap = 'round'
  x.shadowColor = rgba(vein, 0.9)
  x.shadowBlur = 9
  x.strokeStyle = rgba(vein, 0.46)
  x.lineWidth = 4.4
  veins()
  x.stroke()
  x.shadowBlur = 0
  x.strokeStyle = rgba(vein, 0.95)
  x.lineWidth = 1.5
  veins()
  x.stroke()

  leafCache.set(key, c)
  return c
}

/** 叶脉发光色（比浅粉 / 浅蓝深一档）与对应的半透明叶身色 */
const LEAF_TINTS: Array<{ vein: string; body: string }> = [
  { vein: '#f07fb0', body: '#ffd9ea' }, // 粉光
  { vein: '#ee6fa9', body: '#ffd3e6' }, // 粉光
  { vein: '#5fa8e8', body: '#d6ebff' }, // 蓝光
  { vein: '#6fb4ee', body: '#dcf0ff' } // 蓝光
]


/** 满月：写实月面 —— 高地/月海明暗、辐射纹、环形山、细颗粒质感（整图只烘焙一次） */
let moonSprite: HTMLCanvasElement | null = null
function getMoonSprite(): HTMLCanvasElement {
  if (moonSprite) return moonSprite
  const n = 560
  moonSprite = makeSprite(n, (x, s) => {
    const c = s / 2
    const mr = s * 0.21

    // 1) 月晕：只留一层很淡的大气辉光，不画任何同心圆环
    const halo = x.createRadialGradient(c, c, mr * 0.92, c, c, s * 0.5)
    halo.addColorStop(0, 'rgba(248, 232, 186, 0.17)')
    halo.addColorStop(0.3, 'rgba(248, 232, 186, 0.055)')
    halo.addColorStop(1, 'rgba(248, 232, 186, 0)')
    x.fillStyle = halo
    x.fillRect(0, 0, s, s)

    x.save()
    x.beginPath()
    x.arc(c, c, mr, 0, Math.PI * 2)
    x.clip()

    // 2) 月盘底色：满月几乎没有临边昏暗，只在最外缘收一点
    const base = x.createRadialGradient(c, c, mr * 0.2, c, c, mr)
    base.addColorStop(0, '#f4efe0')
    base.addColorStop(0.72, '#e9e1cb')
    base.addColorStop(0.93, '#d8cbaa')
    base.addColorStop(1, '#bfae8b')
    x.fillStyle = base
    x.fillRect(c - mr, c - mr, mr * 2, mr * 2)

    // 3) 月海：多团软椭圆叠出不规则暗区（坐标单位 = 月半径）
    const mare = (dx: number, dy: number, rx: number, ry: number, a: number, rot = 0) => {
      const g = x.createRadialGradient(0, 0, 0, 0, 0, rx * mr)
      g.addColorStop(0, `rgba(106, 101, 94, ${a})`)
      g.addColorStop(0.62, `rgba(106, 101, 94, ${a * 0.82})`)
      g.addColorStop(1, 'rgba(106, 101, 94, 0)')
      x.save()
      x.translate(c + dx * mr, c + dy * mr)
      x.rotate(rot)
      x.scale(1, ry / rx)
      x.fillStyle = g
      x.beginPath()
      x.arc(0, 0, rx * mr, 0, Math.PI * 2)
      x.fill()
      x.restore()
    }
    // 雨海 / 澄海 / 静海 / 危海 / 风暴洋 / 云海 / 丰富海 / 湿海 / 冷海
    mare(-0.3, -0.36, 0.32, 0.25, 0.48, -0.2)
    mare(-0.06, -0.26, 0.22, 0.18, 0.38, 0.1)
    mare(0.16, -0.2, 0.19, 0.17, 0.44, 0)
    mare(0.34, -0.05, 0.21, 0.17, 0.46, 0.3)
    mare(0.57, -0.22, 0.11, 0.13, 0.46, 0)
    mare(-0.56, 0.02, 0.22, 0.38, 0.42, 0.1)
    mare(-0.3, 0.26, 0.22, 0.18, 0.38, -0.3)
    mare(0.26, 0.3, 0.18, 0.14, 0.36, 0.2)
    mare(-0.02, 0.42, 0.15, 0.1, 0.28, 0)
    mare(-0.74, -0.2, 0.15, 0.22, 0.34, 0)
    // 几处零碎的小暗区，把大块月海的边缘打散
    mare(0.02, -0.02, 0.1, 0.08, 0.22, 0.4)
    mare(-0.18, -0.58, 0.14, 0.07, 0.24, -0.1)
    mare(0.46, 0.14, 0.09, 0.07, 0.2, 0.5)
    mare(-0.44, -0.12, 0.1, 0.08, 0.2, 0)

    // 4) 辐射纹：第谷（下方）、哥白尼与开普勒（左侧）甩出的亮纹
    const rays = (dx: number, dy: number, count: number, len: number, a: number, seed: number) => {
      const px = c + dx * mr
      const py = c + dy * mr
      let sd = seed
      const rnd = () => {
        sd = (sd * 16807) % 2147483647
        return sd / 2147483647
      }
      x.lineCap = 'round'
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + rnd() * 0.5
        const l = len * mr * (0.45 + 0.55 * rnd())
        const g = x.createLinearGradient(px, py, px + Math.cos(ang) * l, py + Math.sin(ang) * l)
        g.addColorStop(0, `rgba(255, 253, 244, ${a})`)
        g.addColorStop(1, 'rgba(255, 253, 244, 0)')
        x.strokeStyle = g
        x.lineWidth = Math.max(1, mr * 0.014 * (0.6 + rnd()))
        x.beginPath()
        x.moveTo(px, py)
        x.lineTo(px + Math.cos(ang) * l, py + Math.sin(ang) * l)
        x.stroke()
      }
    }
    rays(-0.1, 0.62, 16, 0.78, 0.42, 7)
    rays(-0.34, -0.1, 10, 0.3, 0.34, 23)
    rays(-0.62, -0.02, 8, 0.24, 0.3, 41)

    // 5) 环形山：亮斑（带辐射纹的小坑）+ 暗底亮缘的大坑
    const spot = (dx: number, dy: number, r: number, a: number) => {
      const px = c + dx * mr
      const py = c + dy * mr
      const g = x.createRadialGradient(px, py, 0, px, py, r * mr)
      g.addColorStop(0, `rgba(255, 254, 246, ${a})`)
      g.addColorStop(0.55, `rgba(255, 254, 246, ${a * 0.5})`)
      g.addColorStop(1, 'rgba(255, 254, 246, 0)')
      x.fillStyle = g
      x.beginPath()
      x.arc(px, py, r * mr, 0, Math.PI * 2)
      x.fill()
    }
    spot(-0.1, 0.62, 0.085, 0.75) // 第谷
    spot(-0.34, -0.1, 0.07, 0.7) // 哥白尼
    spot(-0.62, -0.02, 0.055, 0.65) // 开普勒
    spot(-0.66, -0.34, 0.045, 0.8) // 阿里斯塔克（最亮）
    spot(0.06, 0.2, 0.04, 0.4)
    spot(0.44, 0.46, 0.045, 0.42)
    spot(-0.42, 0.52, 0.04, 0.4)
    const pit = (dx: number, dy: number, r: number) => {
      const px = c + dx * mr
      const py = c + dy * mr
      const R = r * mr
      x.fillStyle = 'rgba(116, 109, 96, 0.26)'
      x.beginPath()
      x.arc(px, py, R, 0, Math.PI * 2)
      x.fill()
      x.strokeStyle = 'rgba(255, 253, 244, 0.5)'
      x.lineWidth = Math.max(0.8, R * 0.2)
      x.beginPath()
      x.arc(px, py, R, 0, Math.PI * 2)
      x.stroke()
    }
    pit(0.24, 0.56, 0.075)
    pit(-0.2, 0.06, 0.06)
    pit(0.5, 0.12, 0.05)
    pit(-0.48, 0.44, 0.055)

    // 6) 一点点体积感：左上受光、右下略暗（满月本身很平，只给一点）
    const vol = x.createRadialGradient(c - mr * 0.3, c - mr * 0.35, mr * 0.2, c, c, mr * 1.05)
    vol.addColorStop(0, 'rgba(255, 255, 255, 0.06)')
    vol.addColorStop(0.6, 'rgba(255, 255, 255, 0)')
    vol.addColorStop(1, 'rgba(52, 44, 32, 0.16)')
    x.fillStyle = vol
    x.fillRect(c - mr, c - mr, mr * 2, mr * 2)

    // 7) 细颗粒：月面粗糙的质感（putImageData 不受 clip 影响，alpha 原样保留）
    const bx = Math.floor(c - mr)
    const size = Math.ceil(mr * 2)
    const img = x.getImageData(bx, bx, size, size)
    const d = img.data
    let sd = 12345
    for (let i = 0; i < d.length; i += 4) {
      sd = (sd * 1103515245 + 12345) & 0x7fffffff
      const nz = (sd / 0x7fffffff - 0.5) * 15
      d[i] = clamp(d[i]! + nz, 0, 255)
      d[i + 1] = clamp(d[i + 1]! + nz, 0, 255)
      d[i + 2] = clamp(d[i + 2]! + nz * 0.9, 0, 255)
    }
    x.putImageData(img, bx, bx)

    x.restore()
  })
  return moonSprite
}

/** 「画出来」的大星星：只留一层柔和的辉光（同心晕环已去掉——太机械） */
function paintedStarSprite(color: string, size = 256): HTMLCanvasElement {
  const key = `pstar:${color}:${size}`
  let s = spriteCache.get(key)
  if (s) return s
  s = makeSprite(size, (x, n) => {
    const c = n / 2
    const g = x.createRadialGradient(c, c, 0, c, c, n * 0.48)
    g.addColorStop(0, rgba(color, 0.95))
    g.addColorStop(0.1, rgba(color, 0.52))
    g.addColorStop(0.34, rgba(color, 0.13))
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
/** 纷飞的叶片：半透明叶身 + 发光叶脉，随风斜飘、翻转，被指针推开 */
interface Leaf {
  x: number
  y: number
  vx: number
  vy: number
  kx: number
  ky: number
  rot: number
  vrot: number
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

  // 晨光（右上，与深色的月亮同位置 = 昼夜呼应），柔白偏暖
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
  const leafCount = Math.round(clamp(cssW / 90, 10, 20) * (REDUCED ? 0.5 : 1))
  for (let i = 0; i < leafCount; i++) {
    const tint = LEAF_TINTS[i % LEAF_TINTS.length]!
    leaves.push({
      x: rand(-0.1, 1.1) * cssW,
      y: rand(-0.1, 1.05) * cssH,
      vx: REDUCED ? 0 : rand(26, 74),
      vy: REDUCED ? 0 : rand(16, 48),
      kx: 0,
      ky: 0,
      rot: rand(0, Math.PI * 2),
      vrot: REDUCED ? 0 : rand(-1.1, 1.1),
      flip: rand(0, Math.PI * 2),
      flipSpeed: REDUCED ? 0 : rand(0.9, 2.4) * (Math.random() < 0.5 ? -1 : 1),
      sway: rand(0, Math.PI * 2),
      swaySpeed: REDUCED ? 0 : rand(0.6, 1.5),
      size: rand(0.5, 1),
      alpha: rand(0.55, 0.9),
      sprite: leafSprite(tint.vein, tint.body, i + 1)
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

  // 叶片：随风斜飘 + 翻转 + 轻摆，被指针推开后阻尼回落到风速
  for (const lf of leaves) {
    lf.sway += lf.swaySpeed * dt
    lf.flip += lf.flipSpeed * dt
    lf.rot += lf.vrot * dt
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

  // 3. 叶片：半透明叶身 + 发光叶脉；横向按 cos 压缩 = 叶片在空中翻转
  for (const lf of leaves) {
    const cs = Math.cos(lf.flip)
    const squash = Math.abs(cs) < 0.28 ? (cs < 0 ? -0.28 : 0.28) : cs
    x.save()
    x.translate(lf.x, lf.y)
    x.rotate(lf.rot)
    x.scale(lf.size * squash, lf.size)
    x.globalAlpha = lf.alpha
    x.drawImage(lf.sprite, -LEAF_SIZE / 2, -LEAF_SIZE / 2)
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
//  深色「星月夜」—— 厚涂星涡 + 星野 + 新月 + 村落 + 流星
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
interface PaintedStar {
  x: number
  y: number
  r: number
  phase: number
  color: string
}
interface FlowStar {
  t: number
  arm: number
  speed: number
  size: number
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

const STAR_COLORS = ['#ffffff', '#e8ecff', '#c4b5fd', '#fde68a', '#93c5fd']
const GALAXY_STAR_COLORS = ['#ffffff', '#e8ecff', '#c7d2fe', '#a5b4fc', '#fde68a']
const GALAXY_TURNS = 1.9

const moon = { x: 0, y: 0, r: 40 }

let darkSky: HTMLCanvasElement | null = null
let farStars: HTMLCanvasElement | null = null
let stars: Star[] = []
let paintedStars: PaintedStar[] = []
let galaxySprite: HTMLCanvasElement | null = null
let flowStars: FlowStar[] = []
let meteors: Meteor[] = []
let sparkles: Spark[] = []
let meteorTimer = 0
let sparkTimer = 0
let galaxyCx = 0
let galaxyCy = 0
let galaxyR = 200

/** 夜空：底色渐变 + 斜贯银河（星尘带）+ 天穹深处的星云色晕 */
function buildDarkSky() {
  const c = makeFullLayer()
  if (!c) return
  const x = c.getContext('2d')!
  const w = cssW
  const h = cssH

  const sky = x.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#060a1c')
  sky.addColorStop(0.45, '#10162f')
  sky.addColorStop(0.8, '#1c1a44')
  sky.addColorStop(1, '#241f52')
  x.fillStyle = sky
  x.fillRect(0, 0, w, h)

  // —— 银河：斜贯夜空的星尘带 ——
  const ax = w * 0.5
  const ay = h * 0.5
  const ang = -0.42
  const bandLen = Math.hypot(w, h) * 0.95
  x.save()
  x.translate(ax, ay)
  x.rotate(ang)
  x.globalCompositeOperation = 'lighter'

  // 朦胧星尘：一串大小不一的柔光团
  const dustColors = ['rgba(178, 170, 255,', 'rgba(140, 210, 235,', 'rgba(255, 220, 170,']
  const clumpCount = Math.round(clamp(bandLen / 240, 6, 12))
  for (let i = 0; i < clumpCount; i++) {
    const cx = -bandLen / 2 + (i / (clumpCount - 1)) * bandLen + rand(-bandLen * 0.06, bandLen * 0.06)
    const cy = rand(-1, 1) * bandLen * 0.05
    const cr = rand(bandLen * 0.06, bandLen * 0.14)
    const col = pick(dustColors)
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, cr)
    g.addColorStop(0, `${col} ${rand(0.05, 0.1)})`)
    g.addColorStop(1, `${col} 0)`)
    x.fillStyle = g
    x.fillRect(cx - cr, cy - cr, cr * 2, cr * 2)
  }

  // 银河中的星尘小星
  const speckle = Math.round(clamp(bandLen / 4, 120, 260))
  for (let i = 0; i < speckle; i++) {
    const sx = rand(-bandLen / 2, bandLen / 2)
    const sy = rand(-1, 1) * bandLen * 0.055
    const a = rand(0.2, 0.7)
    x.fillStyle = `rgba(255, 255, 255, ${a})`
    x.fillRect(sx, sy, rand(0.5, 1.4), rand(0.5, 1.4))
  }
  x.restore()
  x.globalCompositeOperation = 'source-over'

  // 天穹深处的星云色晕（低饱和，与夜色融为一体）
  x.globalCompositeOperation = 'lighter'
  const nbg: Array<[number, number, number, string, number]> = [
    [w * 0.18, h * 0.22, Math.min(w, h) * 0.3, '#5b21b6', 0.05],
    [w * 0.82, h * 0.42, Math.min(w, h) * 0.34, '#155e75', 0.045],
    [w * 0.55, h * 0.78, Math.min(w, h) * 0.3, '#4c1d95', 0.05]
  ]
  for (const [nx, ny, nr, ncol, na] of nbg) {
    const g = x.createRadialGradient(nx, ny, 0, nx, ny, nr)
    g.addColorStop(0, rgba(ncol, na))
    g.addColorStop(1, rgba(ncol, 0))
    x.fillStyle = g
    x.fillRect(nx - nr, ny - nr, nr * 2, nr * 2)
  }
  x.globalCompositeOperation = 'source-over'

  darkSky = c
}

/** 远星层（静态） */
function buildFarStars() {
  const c = makeFullLayer()
  if (!c) return
  const x = c.getContext('2d')!
  const count = Math.round(clamp((cssW * cssH) / 3600, 150, 480) * (REDUCED ? 0.7 : 1))
  const palette = ['#ffffff', '#dfe6ff', '#cbd5e1', '#f5f3ff', '#fde68a']
  for (let i = 0; i < count; i++) {
    x.fillStyle = rgba(pick(palette), rand(0.1, 0.5))
    x.beginPath()
    x.arc(rand(0, cssW), rand(0, cssH), rand(0.4, 1.5), 0, Math.PI * 2)
    x.fill()
  }
  farStars = c
}

/** 圆星涡（旋涡星系）：螺旋星臂 + 明亮核心 —— 整张贴图一次烘焙，每帧只旋转贴图 */
function buildGalaxy() {
  galaxyCx = cssW * 0.45
  galaxyCy = cssH * 0.26
  galaxyR = Math.min(cssW, cssH) * 0.34 * clamp(props.connectDistance / 100, 0.85, 1.1)

  // —— 烘焙星涡贴图（一次绘制，每帧零逐星计算）——
  const S = Math.ceil(galaxyR * 2.2)
  const c = document.createElement('canvas')
  c.width = S
  c.height = S
  const x = c.getContext('2d')
  if (!x) return
  const cx = S / 2
  const cy = S / 2
  const maxR = S * 0.46
  const turns = GALAXY_TURNS
  const armCount = 2

  // 明亮核心
  const coreR = maxR * 0.16
  const core = x.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3)
  core.addColorStop(0, 'rgba(205, 212, 255, 0.55)')
  core.addColorStop(0.35, 'rgba(150, 160, 245, 0.18)')
  core.addColorStop(1, 'rgba(150, 160, 245, 0)')
  x.fillStyle = core
  x.fillRect(0, 0, S, S)

  // 螺旋星臂：由一颗颗小星点组成（圆润、干净）
  const starsPerArm = Math.round(64 * (REDUCED ? 0.7 : 1))
  const dustPerArm = Math.round(110 * (REDUCED ? 0.6 : 1))
  for (let a = 0; a < armCount; a++) {
    // 较亮的星点
    for (let i = 0; i < starsPerArm; i++) {
      const t = Math.pow(Math.random(), 0.85)
      const ang = a * Math.PI + 0.4 + t * turns * Math.PI * 2
      const rr = maxR * Math.pow(t, 1.3)
      const jit = maxR * (0.012 + t * 0.03) * (Math.random() * 2 - 1)
      const px = cx + Math.cos(ang) * (rr + jit)
      const py = cy + Math.sin(ang) * (rr + jit)
      const r0 = lerp(0.5, 1.6, t) * (0.6 + Math.random() * 0.8)
      const alpha = lerp(0.85, 0.35, t) * (0.6 + Math.random() * 0.4)
      x.fillStyle = rgba(pick(GALAXY_STAR_COLORS), alpha)
      x.beginPath()
      x.arc(px, py, r0, 0, Math.PI * 2)
      x.fill()
    }
    // 稀疏的星尘
    for (let i = 0; i < dustPerArm; i++) {
      const t = Math.pow(Math.random(), 0.8)
      const ang = a * Math.PI + 0.4 + t * turns * Math.PI * 2
      const rr = maxR * Math.pow(t, 1.3)
      const jit = maxR * (0.02 + t * 0.045) * (Math.random() * 2 - 1)
      const px = cx + Math.cos(ang) * (rr + jit)
      const py = cy + Math.sin(ang) * (rr + jit)
      x.fillStyle = `rgba(255, 255, 255, ${rand(0.12, 0.38)})`
      x.fillRect(px, py, rand(0.4, 0.9), rand(0.4, 0.9))
    }
  }

  galaxySprite = c

  // 沿臂流动的星光（少量动态点缀）
  flowStars = []
  const flowCount = Math.round(10 * (REDUCED ? 0.5 : 1))
  for (let i = 0; i < flowCount; i++) {
    flowStars.push({
      t: rand(0.05, 0.95),
      arm: Math.random() < 0.5 ? 0 : 1,
      speed: rand(0.05, 0.11),
      size: rand(1.2, 2.4)
    })
  }
}

function buildDark() {
  buildDarkSky()
  buildFarStars()

  const starCount = Math.round(clamp(props.particleCount * 0.42 * (REDUCED ? 0.6 : 1), 26, 58))
  stars = []
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: rand(0, cssW),
      y: rand(0, cssH * 0.86),
      r: rand(0.5, 1.9) + (Math.random() < 0.06 ? 0.9 : 0),
      phase: rand(0, Math.PI * 2),
      period: rand(1.2, 4.2),
      color: pick(STAR_COLORS),
      flare: Math.random() < 0.07,
      baseAlpha: rand(0.3, 0.85)
    })
  }

  // 画出来般的大星星
  paintedStars = []
  const pCols = ['#fde68a', '#ffffff', '#e9d5ff']
  const psCount = Math.round(clamp(props.particleCount / 24, 4, 7))
  for (let i = 0; i < psCount; i++) {
    paintedStars.push({
      x: rand(0.08, 0.92) * cssW,
      y: rand(0.05, 0.5) * cssH,
      r: rand(16, 30),
      phase: rand(0, Math.PI * 2),
      color: pick(pCols)
    })
  }

  buildGalaxy()

  meteors = []
  meteorTimer = rand(1.2, 3.2)
  sparkles = []
  sparkTimer = 0

  moon.x = cssW * 0.78
  moon.y = cssH * 0.16
  moon.r = Math.max(32, Math.min(cssW, cssH) * 0.055)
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
  for (const p of paintedStars) {
    p.phase += dt * 1.4
  }

  // 星涡中的流动星光
  for (const f of flowStars) {
    f.t += f.speed * dt
    if (f.t > 1) f.t = 0.03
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

function drawGalaxy(x: CanvasRenderingContext2D) {
  const rot = time * (REDUCED ? 0.004 : 0.045)
  x.globalCompositeOperation = 'lighter'

  // 整张星涡贴图：一次旋转绘制
  if (galaxySprite) {
    const s = galaxySprite.width
    x.save()
    x.translate(galaxyCx, galaxyCy)
    x.rotate(rot)
    x.drawImage(galaxySprite, -s / 2, -s / 2)
    x.restore()
  }

  // 沿臂流动的星光
  const maxR = galaxyR * 1.05
  for (const f of flowStars) {
    const ang = f.arm * Math.PI + 0.4 + f.t * GALAXY_TURNS * Math.PI * 2 + rot
    const rr = maxR * Math.pow(f.t, 1.3)
    const fx = galaxyCx + Math.cos(ang) * rr
    const fy = galaxyCy + Math.sin(ang) * rr
    const fade = Math.sin(f.t * Math.PI) * 0.9
    const s = f.size * 6
    x.globalAlpha = fade * 0.5
    x.drawImage(glowSprite('#dfe6ff'), fx - s / 2, fy - s / 2, s, s)
    x.globalAlpha = fade * 0.9
    x.fillStyle = '#ffffff'
    x.beginPath()
    x.arc(fx, fy, f.size * 0.45, 0, Math.PI * 2)
    x.fill()
  }
  x.globalAlpha = 1
}

function drawDark() {
  const x = ctx
  if (!x) return
  const w = cssW
  const h = cssH
  x.clearRect(0, 0, w, h)

  // 1. 夜空
  if (darkSky) x.drawImage(darkSky, 0, 0, w, h)

  // 2. 远星
  if (farStars) x.drawImage(farStars, 0, 0, w, h)

  // 3. 厚涂星涡
  drawGalaxy(x)

  // 4. 画出来的大星星
  x.globalCompositeOperation = 'lighter'
  for (const p of paintedStars) {
    const tw = Math.sin(p.phase) * 0.5 + 0.5
    const s = p.r * 5
    x.globalAlpha = 0.6 + 0.4 * tw
    x.drawImage(paintedStarSprite(p.color), p.x - s / 2, p.y - s / 2, s, s)
    x.globalAlpha = 0.95
    x.fillStyle = '#ffffff'
    x.beginPath()
    x.arc(p.x, p.y, p.r * 0.16, 0, Math.PI * 2)
    x.fill()
  }
  x.globalAlpha = 1

  // 5. 近星闪烁
  x.globalCompositeOperation = 'lighter'
  for (const s of stars) {
    const tw = Math.sin(s.phase) * 0.5 + 0.5
    const a = s.baseAlpha * (0.35 + 0.65 * tw)
    if (s.r > 1.5) {
      const gs = s.r * 8
      x.globalAlpha = a * 0.5
      x.drawImage(glowSprite(s.color), s.x - gs / 2, s.y - gs / 2, gs, gs)
      x.globalAlpha = 1
    }
    x.fillStyle = rgba(s.color, a)
    x.beginPath()
    x.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    x.fill()
    if (s.flare && a > 0.3) {
      const fl = s.r * 5
      x.strokeStyle = rgba(s.color, a * 0.45)
      x.lineWidth = 0.8
      x.beginPath()
      x.moveTo(s.x - fl, s.y)
      x.lineTo(s.x + fl, s.y)
      x.moveTo(s.x, s.y - fl)
      x.lineTo(s.x, s.y + fl)
      x.stroke()
    }
  }

  // 6. 满月
  const breathing = 1 + 0.015 * Math.sin(time * 0.5)
  const ms = moon.r * 4.8 * breathing
  x.globalAlpha = 1
  x.drawImage(getMoonSprite(), moon.x - ms / 2, moon.y - ms / 2, ms, ms)

  // 7. 流星（油画尾迹 + 碎屑）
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

  // 9. 星屑 + 光标辉光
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
  dpr = Math.min(window.devicePixelRatio || 1, 1.75)
  c.width = Math.round(cssW * dpr)
  c.height = Math.round(cssH * dpr)
  ctx = c.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function rebuildScene() {
  if (props.isDark) buildDark()
  else buildLight()
}

function handleResize() {
  initCanvas()
  rebuildScene()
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

// 主题切换：淡出 → 重建 → 淡入
watch(() => props.isDark, (val, oldVal) => {
  if (val === oldVal) return
  isSwitching.value = true
  const c = canvasRef.value
  if (c) c.style.opacity = '0'
  window.setTimeout(() => {
    rebuildScene()
    if (c) c.style.opacity = '1'
    isSwitching.value = false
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
