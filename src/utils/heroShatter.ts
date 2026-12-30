/**
 * Hero 卡片碎裂几何
 *
 * 裂缝按参考图手工定义（归一化坐标 u∈[0,1] 向右、v∈[0,1] 向下，卡片左上角为原点）：
 *   main     —— 贯穿上下的锯齿主裂缝
 *   chip-bl  —— 左下角直线裂缝，切下一枚小碎片
 *   chip-br  —— 右下角直线裂缝，切下一枚小碎片
 *   chip-tl  —— 左上角锯齿小缺口
 *
 * 碎片 = 这些裂缝把卡片矩形切出的 5 块多边形；相邻碎片共用同一批顶点，
 * 保证拼回去时不漏缝。裂缝本身不画线，只作为碎片边界。
 */

type Pt = [number, number]

interface ShardDef {
  id: string
  /** 闭合多边形（归一化），相邻碎片共用同一批顶点 */
  outline: Pt[]
  /** 落在本碎片边界上的裂缝折线（用来画断面高光） */
  runs: Pt[][]
  /** 最大位移：dx 相对卡片宽、dy 相对卡片高，rot 为角度 */
  dx: number
  dy: number
  rot: number
}

/** 滚动进度 p∈[0,1] 的时间轴分段 */
const TIMELINE = {
  /** 进度越过它：碎片开始淡出，p=1 时必须完全消失 */
  fadeStart: 0.5,
}

// ---------- 共享顶点（相邻碎片必须逐字相同，否则会漏缝） ----------
/** 固定长度顶点表：元组类型保留下标访问（noUncheckedIndexedAccess 下不会退化成 undefined） */
const tuple = <T extends Pt[]>(a: [...T]): T => a

/** 贯穿上下的锯齿主裂缝（自上而下） */
const M = tuple([
  [0.585, 0],
  [0.6, 0.07],
  [0.552, 0.125],
  [0.57, 0.205],
  [0.528, 0.275],
  [0.548, 0.335],
  [0.5, 0.405],
  [0.47, 0.52],
  [0.492, 0.585],
  [0.44, 0.665],
  [0.4, 0.745],
  [0.362, 0.805],
  [0.335, 0.9],
  [0.31, 1],
])
/** 左上角锯齿缺口（自左缘向顶缘） */
const TL = tuple([
  [0, 0.11],
  [0.032, 0.085],
  [0.048, 0.03],
  [0.085, 0],
])
/** 左下角直线（自左缘向底缘） */
const BL = tuple([
  [0, 0.815],
  [0.072, 1],
])
/** 右下角直线（自底缘向右缘） */
const BR = tuple([
  [0.8, 1],
  [1, 0.69],
])

const rev = (a: Pt[]): Pt[] => [...a].reverse()

const SHARDS: ShardDef[] = [
  {
    id: 'tl',
    outline: [[0, 0], TL[3], TL[2], TL[1], TL[0]],
    runs: [[TL[3], TL[2], TL[1], TL[0]]],
    dx: -0.085,
    dy: -0.16,
    rot: -18,
  },
  {
    id: 'left',
    outline: [TL[0], BL[0], BL[1], ...rev(M), TL[3], TL[2], TL[1]],
    runs: [[BL[0], BL[1]], rev(M), [TL[3], TL[2], TL[1], TL[0]]],
    dx: -0.04,
    dy: 0.035,
    rot: -2.4,
  },
  {
    id: 'bl',
    outline: [BL[0], [0, 1], BL[1]],
    runs: [[BL[1], BL[0]]],
    dx: -0.075,
    dy: 0.2,
    rot: 13,
  },
  {
    id: 'right',
    outline: [M[0], [1, 0], BR[1], BR[0], ...rev(M)],
    runs: [[BR[1], BR[0]], rev(M)],
    dx: 0.045,
    dy: 0.05,
    rot: 2.8,
  },
  {
    id: 'br',
    outline: [BR[0], BR[1], [1, 1]],
    runs: [[BR[0], BR[1]]],
    dx: 0.08,
    dy: 0.19,
    rot: -15,
  },
]

const f = (n: number) => n.toFixed(1)
const toPath = (pts: Pt[], w: number, h: number) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${f(p[0] * w)} ${f(p[1] * h)}`).join(' ')

interface ShardGeo {
  id: string
  /** 卡片坐标中的横向范围，用于排除与声纹画布无交集的碎片 */
  minX: number
  maxX: number
  /** CSS clip-path: polygon(...) */
  clip: string
  /** 本碎片断面（裂缝边）的 SVG path d，用来画玻璃边缘高光 */
  crack: string
  /** 碎片重心（作为旋转中心） */
  cx: number
  cy: number
  /** 最大位移（px）与旋转角（度） */
  dx: number
  dy: number
  rot: number
}

export function buildShards(w: number, h: number): ShardGeo[] {
  return SHARDS.map((s) => {
    const n = s.outline.length
    const xs = s.outline.map(p => p[0] * w)
    const cx = (s.outline.reduce((a, p) => a + p[0], 0) / n) * w
    const cy = (s.outline.reduce((a, p) => a + p[1], 0) / n) * h
    return {
      id: s.id,
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      clip: `polygon(${s.outline.map((p) => `${f(p[0] * w)}px ${f(p[1] * h)}px`).join(', ')})`,
      crack: s.runs.map((r) => toPath(r, w, h)).join(' '),
      cx,
      cy,
      dx: s.dx * w,
      dy: s.dy * h,
      rot: s.rot,
    }
  })
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t)
export const smoothstep = (t: number) => t * t * (3 - 2 * t)

/** 碎片分离进度：p=0 时为 0（与完整卡片逐像素一致），p=1 时到位 */
export const separation = (p: number) => easeOutQuad(clamp01(p))

/** 碎片不透明度：p=fadeStart 起淡出，p=1 时严格为 0 */
export const shardOpacity = (p: number) =>
  1 - smoothstep(clamp01((p - TIMELINE.fadeStart) / (1 - TIMELINE.fadeStart)))
