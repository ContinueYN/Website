<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="contact-stage">
        <!-- 竖排大标题放到卡片左侧：CON 一列，TACT 从 N 的右下方接下去，连成一条 CONTACT 阶梯。
             底部垫一块 Projects 同质感玻璃卡片，再从卡片的材质里把字形直接镂空挖掉 -->
        <h2 class="side-title" aria-label="CONTACT">
          <span class="title-card" :style="{ '--title-card-mask': cardMask }" aria-hidden="true">
            <component
              :is="titleCardComponent"
              class="title-card-fill"
              :class="{ 'is-live-glass': isLiveTitleGlass }"
              v-bind="titleCardProps"
            >
              <span class="title-stars"></span>
            </component>
            <span class="title-liquid" :style="{ '--title-liquid-mask': titleLiquidMask }">
              <canvas ref="titleLiquidRef" class="title-liquid-canvas"></canvas>
            </span>
          </span>
          <span class="title-col title-col--con" aria-hidden="true"></span>
          <span class="title-col title-col--tact" aria-hidden="true"></span>
        </h2>

        <!-- 圆钮表单卡：四个字段默认是圆形按钮，点击后延展成输入框 -->
        <form
          ref="cardRef"
          class="contact-card"
          :class="{ warping }"
          novalidate
          @submit.prevent="onFormSubmit"
          @pointermove="onPointerMove"
          @pointerdown="onPointerDown"
        >
          <!-- 卡内液体：初始没过姓名球，展开某栏即被撑到该栏下方，收起又涨回 -->
          <div class="card-liquid" aria-hidden="true">
            <canvas ref="poolRef" class="card-pool"></canvas>
          </div>

          <p class="card-caption">想发什么到我的邮箱？</p>

          <!-- Honeypot 反垃圾字段：真实用户不可见，机器人填写后提交会被 Web3Forms 丢弃 -->
          <input
            type="text"
            name="botcheck"
            v-model="form.botcheck"
            class="hp-field"
            tabindex="-1"
            autocomplete="off"
          >

          <div
            v-for="f in fields"
            :key="f.key"
            :ref="(el) => setRowRef(el, f.key)"
            class="field-row"
            :class="{ 'row-open-msg': f.key === 'message' && expanded === 'message' }"
          >
            <div
              class="morph"
              :class="{
                open: expanded === f.key,
                'is-message': f.key === 'message',
                shake: shakeField === f.key
              }"
            >
              <button
                type="button"
                class="morph-btn"
                :tabindex="expanded === f.key ? -1 : 0"
                :aria-label="`展开「${f.label}」输入框`"
                @click="expand(f.key)"
              >
                <span class="morph-label">{{ f.label }}</span>
              </button>

              <div class="morph-clip">
                <!-- 液体层：真实水面模拟（弹簧-波动高度场），平时微荡，展开/输入时晃荡 -->
                <div class="morph-liquid" aria-hidden="true">
                  <canvas :ref="(el) => setLiquidRef(el, f.key)" class="liquid-canvas"></canvas>
                </div>
                <textarea
                  v-if="f.type === 'textarea'"
                  :ref="(el) => setFieldRef(el, f.key)"
                  v-model="form[f.key]"
                  class="morph-input morph-textarea"
                  :placeholder="f.placeholder"
                  rows="3"
                  :tabindex="expanded === f.key ? 0 : -1"
                  :aria-label="f.label"
                  @input="onType(f.key)"
                  @blur="onFieldBlur"
                  @keydown.esc="onEsc"
                ></textarea>
                <input
                  v-else
                  :ref="(el) => setFieldRef(el, f.key)"
                  v-model="form[f.key]"
                  :type="f.type"
                  class="morph-input"
                  :placeholder="f.placeholder"
                  :tabindex="expanded === f.key ? 0 : -1"
                  :aria-label="f.label"
                  @input="onType(f.key)"
                  @blur="onFieldBlur"
                  @keydown.esc="onEsc"
                >
              </div>
            </div>
          </div>

          <!-- 按钮按需加载：先占住高度，滚到附近才拉 chunk，换上后不跳版 -->
          <div class="btn-slot">
            <GlassActionButton
              v-if="btnReady"
              ref="btnRef"
              type="button"
              size="lg"
              material="tinted"
              class="btn-send"
              pending-label="发送中"
              success-label="已发送"
              error-label="没发出去，再试一次"
              :reset-after="3200"
              :on-action="submitAction"
            >
              发送消息
            </GlassActionButton>
          </div>

          <!-- 震荡圈：波前从按钮中心荡开，扫过卡内内容（盖在内容之上，不拦点击） -->
          <canvas ref="shockRef" class="card-shock" aria-hidden="true"></canvas>

          <!-- 空间扭曲：位移贴图每帧由 canvas 生成（环形矢量场），把波前经过处的像素推开 -->
          <svg class="warp-defs" aria-hidden="true" focusable="false">
            <filter
              id="blast-warp"
              ref="warpFilterRef"
              filterUnits="userSpaceOnUse"
              primitiveUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feImage
                ref="warpMapRef"
                preserveAspectRatio="none"
                result="map"
              />
              <feDisplacementMap
                ref="warpScaleRef"
                in="SourceGraphic"
                in2="map"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </svg>
        </form>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import {
  ref,
  reactive,
  computed,
  shallowRef,
  nextTick,
  onMounted,
  onBeforeUnmount,
  defineAsyncComponent,
  type Component,
} from 'vue'
import { Liquid } from '@/utils/liquid'
import { Shockwave } from '@/utils/shockwave'

// 液态玻璃按钮库有 190 kB（gzip 70 kB）且只服务页面最底部的一个按钮，
// 所以按需加载：组件与它的样式表一起拆成独立 chunk，不进首屏关键路径。
const GlassActionButton = defineAsyncComponent(async () => {
  const [mod] = await Promise.all([
    import('@techglint/liquid-glass-vue'),
    import('@techglint/liquid-glass-vue/style.css'),
  ])
  return mod.GlassActionButton
})

// 标题背景卡与 Projects 卡片共用实时液体玻璃组件：桌面端非减弱动效下异步升级，
// 其余环境保留 CSS 玻璃外观；字母镂空蒙版直接作用在这层宿主上
const titleCardComponent = shallowRef<Component | string>('div')
const isLiveTitleGlass = computed(() => titleCardComponent.value !== 'div')
const titleGlassOptics = {
  bendDepth: 1,
  bendCurve: 8,
  dark: {
    tint: 0.58,
    tintColor: '#232238',
    borderColor: '#c4b5fd',
    borderAlpha: 0.34,
    outlineColor: '#c4b5fd',
    outlineAlpha: 0.1,
  },
}
const titleCardProps = computed(() =>
  titleCardComponent.value === 'div'
    ? {}
    : { live: true, tint: 0.52, blur: 5, optics: titleGlassOptics }
)
const titleGlassMedia =
  typeof window !== 'undefined'
    ? window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)')
    : null
let titleGlassPromise: Promise<Component> | null = null
let titleGlassDisposed = false
const syncTitleGlass = async () => {
  if (!titleGlassMedia?.matches) {
    titleCardComponent.value = 'div'
    return
  }
  if (!titleGlassPromise) {
    titleGlassPromise = Promise.all([
      import('@techglint/liquid-glass-vue'),
      import('@techglint/liquid-glass-vue/style.css'),
    ]).then(([mod]) => mod.GlassCard)
  }
  const Card = await titleGlassPromise
  if (!titleGlassDisposed && titleGlassMedia.matches) titleCardComponent.value = Card
}

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
  botcheck: string
}

type FieldKey = 'name' | 'email' | 'subject' | 'message'

// 标题字形蒙版：列宽 100、每字占 88 单位（字号 96），与 CSS 里的宽高比一一对应。
// SVG 作为图片加载时读不到页面 CSS 变量，字体栈必须与 globals 里的 --font-display 保持一致。
const TITLE_MASK_FONT =
  "'Iowan Old Style','Palatino Linotype','Book Antiqua',Palatino,Charter,Georgia,'Noto Serif SC','Source Han Serif SC','Songti SC','STZhongsong','STSong','SimSun','Times New Roman',serif"
// 卡片镂空蒙版：白色区域保留玻璃材质，字母处透明（直接从卡片里挖掉）。
// 坐标与 CSS 中的 em 几何一一对应：缩放随 --title-fs 等比变化。
const TITLE_CARD_MASK_W = 244.32
const TITLE_CARD_MASK_H = 729.21
const TITLE_COL_SCALE = 1.04158
const titleGlyphs = (word: string) =>
  [...word]
    .map((ch, i) => {
      const y = 78 + i * 88
      if (ch === '~') {
        // 波浪号放大并顺着阶梯的斜向旋转，作为 N 与 T 之间的连接符
        return `<text x='50' y='${y}' text-anchor='middle' font-size='108' transform='rotate(45 50 ${y - 32})'>${ch}</text>`
      }
      return `<text x='50' y='${y}' text-anchor='middle'>${ch}</text>`
    })
    .join('')
const titleGlyphGroup = (word: string, x: number, y: number, fill: string) =>
  `<g transform='translate(${x} ${y}) scale(${TITLE_COL_SCALE})'>` +
  `<g fill='${fill}' stroke='${fill}' stroke-width='5' stroke-linejoin='round' font-family="${TITLE_MASK_FONT}" font-size='96' font-weight='700'>${titleGlyphs(word)}</g></g>`
const cardMask = (() => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${TITLE_CARD_MASK_W} ${TITLE_CARD_MASK_H}'>` +
    `<defs><mask id='cut' maskUnits='userSpaceOnUse' x='0' y='0' width='${TITLE_CARD_MASK_W}' height='${TITLE_CARD_MASK_H}'>` +
    `<rect width='${TITLE_CARD_MASK_W}' height='${TITLE_CARD_MASK_H}' fill='#fff'/>` +
    titleGlyphGroup('CON~', 34, 56, '#000') +
    titleGlyphGroup('~TACT', 106.16, 218.96, '#000') +
    `</mask></defs>` +
    `<rect width='${TITLE_CARD_MASK_W}' height='${TITLE_CARD_MASK_H}' fill='#fff' mask='url(#cut)'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()

// 与卡片镂空同几何的字形蒙版：把标题液体只注入被挖空的字形里
const titleLiquidMask = (() => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${TITLE_CARD_MASK_W} ${TITLE_CARD_MASK_H}'>` +
    titleGlyphGroup('CON~', 34, 56, '#fff') +
    titleGlyphGroup('~TACT', 106.16, 218.96, '#fff') +
    `</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()

const fields: Array<{
  key: FieldKey
  label: string
  placeholder: string
  type: 'text' | 'email' | 'textarea'
}> = [
  { key: 'name', label: '姓名', placeholder: '请输入您的姓名', type: 'text' },
  { key: 'email', label: '邮箱', placeholder: '请输入您的邮箱', type: 'email' },
  { key: 'subject', label: '主题', placeholder: '请输入主题', type: 'text' },
  { key: 'message', label: '消息', placeholder: '想说的都写在这里…', type: 'textarea' }
]

const form = reactive<ContactForm>({
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: ''
})

// 当前展开的字段（一次只展开一个；失焦即收起，内容保留但不可见）
const expanded = ref<FieldKey | null>(null)
const shakeField = ref<FieldKey | null>(null)
const loading = ref(false)

// 液态玻璃按钮的 chunk：滚到联系区附近才加载（不看的访客完全不用下载）
const btnReady = ref(false)

// ============ 液体：卡内液池 + 每个胶囊里的小液面 ============
// 真实水面模拟（见 utils/liquid.ts）：液面是一排带速度的水柱，扰动会传播、反射、衰减。
const cardRef = ref<HTMLFormElement | null>(null)
const poolRef = ref<HTMLCanvasElement | null>(null)
const titleLiquidRef = ref<HTMLCanvasElement | null>(null)
const shockRef = ref<HTMLCanvasElement | null>(null)
const warpMapRef = ref<SVGFEImageElement | null>(null)
const warpScaleRef = ref<SVGFEDisplacementMapElement | null>(null)
const warpFilterRef = ref<SVGFilterElement | null>(null)
// 空间扭曲只在震荡进行时打开（滤镜有开销）
const warping = ref(false)

const rowRefs: Partial<Record<FieldKey, HTMLElement | null>> = {}
const setRowRef = (el: unknown, key: FieldKey) => {
  rowRefs[key] = (el as HTMLElement | null) || null
}

const pillCanvases: Partial<Record<FieldKey, HTMLCanvasElement>> = {}
const setLiquidRef = (el: unknown, key: FieldKey) => {
  if (el) pillCanvases[key] = el as HTMLCanvasElement
  else delete pillCanvases[key]
}

let pool: Liquid | null = null
let titleLiquid: Liquid | null = null
let titleLiquidHost: HTMLElement | null = null
const pillLiquids: Partial<Record<FieldKey, Liquid>> = {}
const morphEls: Partial<Record<FieldKey, HTMLElement>> = {}

// 震荡圈（盖在卡内内容之上）+ 被波前推开的内容
let shock: Shockwave | null = null
interface Pushed {
  el: HTMLElement
  /** 元素中心（相对卡片左上角） */
  cx: number
  cy: number
  dx: number
  dy: number
  vx: number
  vy: number
}
let pushed: Pushed[] = []
let shockX = 0
let shockY = 0
let pushActive = false

const reducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null

const allLiquids = (): Liquid[] => [
  ...(pool ? [pool] : []),
  ...(titleLiquid ? [titleLiquid] : []),
  ...(Object.keys(pillLiquids) as FieldKey[]).map((k) => pillLiquids[k]!),
]

const redraw = () => {
  allLiquids().forEach((l) => l.draw())
  shock?.draw()
}

// 液面规则：初始没过姓名球上方（球泡在水里）；展开某栏即撑到该栏下方；收起涨回初始
const setLevel = (key: FieldKey | null) => {
  const card = cardRef.value
  const row = rowRefs[key ?? 'name']
  if (!card || !row || !pool) return

  const cardTop = card.getBoundingClientRect().top
  const rowRect = row.getBoundingClientRect()

  let level: number
  if (!key) {
    // 收起态：液面高过姓名球顶，姓名球浸没在液体里
    level = rowRect.top - cardTop - 10
  } else {
    level = rowRect.bottom - cardTop + 2
    // 消息栏展开时行高会增高，液面目标需加上增高量（行高过渡中即开始移动，曲线一致）
    if (key === 'message') {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const delta = window.matchMedia('(max-width: 768px)').matches ? 4.9 : 5.2
      level += delta * rem
    }
  }

  pool.setLevel(level)
  if (reducedMotion?.matches) redraw()
}

const initLiquids = () => {
  const card = cardRef.value
  const poolCanvas = poolRef.value
  if (!card || !poolCanvas) return

  pool = new Liquid(poolCanvas, {
    columns: 56,
    fill: 0.3,
    couple: 4200,
    alpha: 0.92,
    wallClimb: 3,
    idle: 0.12,
    ambient: 1.15,
    surfaceDepth: 8,
  })
  pool.resize(card.clientWidth, card.clientHeight)

  // 标题镂空处的液体：与右侧卡内液池同源同色，注满字形洞穴
  const titleCanvas = titleLiquidRef.value
  titleLiquidHost = titleCanvas?.closest('.title-card') as HTMLElement | null
  if (titleCanvas && titleLiquidHost) {
    titleLiquid = new Liquid(titleCanvas, {
      columns: 16,
      fill: -0.5,
      couple: 2200,
      alpha: 1.8,
      wallClimb: 2,
      idle: 0.35,
      ambient: 1.0,
      surfaceDepth: 5,
    })
    titleLiquid.resize(titleLiquidHost.clientWidth, titleLiquidHost.clientHeight)
  }

  for (const f of fields) {
    const canvas = pillCanvases[f.key]
    const morph = rowRefs[f.key]?.querySelector('.morph') as HTMLElement | null
    if (!canvas || !morph) continue
    morphEls[f.key] = morph
    const liquid = new Liquid(canvas, {
      columns: 18,
      fill: 0.52,
      couple: 1500,
      wallClimb: 1.6,
      idle: 0.08,
      ambient: 0.55,
      surfaceDepth: 3,
    })
    liquid.resize(morph.clientWidth, morph.clientHeight)
    pillLiquids[f.key] = liquid
  }

  applyReducedMotion()
  setLevel(expanded.value)
  redraw()
}

// 震荡圈画布：盖在内容之上，跟随卡片尺寸与主题色
const initShock = () => {
  const card = cardRef.value
  const canvas = shockRef.value
  if (!card || !canvas) return
  shock = new Shockwave(canvas, { rings: 4 })
  shock.resize(card.clientWidth, card.clientHeight)
  shock.setColor(getComputedStyle(document.documentElement).getPropertyValue('--primary-color'))
}

// ---- 空间扭曲：每帧生成一张环形矢量位移贴图，喂给 SVG feDisplacementMap ----
// 贴图 R/G 通道 = 该像素被推开的方向与强度（0.5 为不动），于是波前经过处真的发生折射。
const WARP_N = 96 // 贴图边长（像素）；矢量场很平滑，小图足够
// 滤镜区域向外扩一圈（px）：卡片的阴影（0 20px 60px）和被推开的像素不能被裁掉
const WARP_PAD = 100
// feDisplacementMap 的 scale：最大位移 ≈ scale / 2（px）。按卡片宽度取，窄卡不至于被扭坏
const warpScaleFor = (w: number) => Math.max(34, Math.min(110, w * 0.15))
let warpCanvas: HTMLCanvasElement | null = null
let warpCtx: CanvasRenderingContext2D | null = null

// 滤镜区域与位移贴图必须用「同一块明确的像素矩形」。
// 用百分比时 feImage 只会铺到卡片边框盒，盒外 in2 是透明黑（=0），
// feDisplacementMap 把它读成「往右下推 scale/2」，卡片外面就会多出一份整体平移的重影。
const syncWarpGeometry = (): boolean => {
  const card = cardRef.value
  const filter = warpFilterRef.value
  const img = warpMapRef.value
  if (!card || !filter || !img) return false
  const w = card.clientWidth
  const h = card.clientHeight
  if (!w || !h) return false
  const W = w + WARP_PAD * 2
  const H = h + WARP_PAD * 2
  filter.setAttribute('filterUnits', 'userSpaceOnUse')
  filter.setAttribute('x', String(-WARP_PAD))
  filter.setAttribute('y', String(-WARP_PAD))
  filter.setAttribute('width', String(W))
  filter.setAttribute('height', String(H))
  img.setAttribute('x', String(-WARP_PAD))
  img.setAttribute('y', String(-WARP_PAD))
  img.setAttribute('width', String(W))
  img.setAttribute('height', String(H))
  return true
}

const updateWarp = (): boolean => {
  const card = cardRef.value
  const img = warpMapRef.value
  const disp = warpScaleRef.value
  if (!card || !img || !disp || !shock) return false
  if (!syncWarpGeometry()) return false

  const fronts = shock.wavefronts
  const charge = shock.chargeProgress
  if (!fronts.length && charge <= 0) return false

  if (!warpCanvas) {
    warpCanvas = document.createElement('canvas')
    warpCanvas.width = warpCanvas.height = WARP_N
    warpCtx = warpCanvas.getContext('2d')
  }
  if (!warpCtx) return false

  const w = card.clientWidth
  const h = card.clientHeight
  if (!w || !h) return false
  const W = w + WARP_PAD * 2
  const H = h + WARP_PAD * 2
  const cx = shockX
  const cy = shockY
  const far = Math.max(
    Math.hypot(cx, cy),
    Math.hypot(w - cx, cy),
    Math.hypot(cx, h - cy),
    Math.hypot(w - cx, h - cy)
  )
  const ease = charge * charge
  const data = warpCtx.createImageData(WARP_N, WARP_N)
  const px = data.data

  for (let j = 0; j < WARP_N; j++) {
    const y = -WARP_PAD + (j / (WARP_N - 1)) * H
    for (let i = 0; i < WARP_N; i++) {
      const x = -WARP_PAD + (i / (WARP_N - 1)) * W
      const dx = x - cx
      const dy = y - cy
      const d = Math.hypot(dx, dy) || 1
      let m = 0
      if (charge > 0) {
        // 蓄力：几圈波前往震源收拢，空间往里塌
        for (let k = 0; k < 4; k++) {
          const r = far * 0.95 * (1 - ease) * (1 - k * 0.2) + 6
          const gap = d - r
          m -= (0.4 + 0.5 * charge) * (1 - k * 0.18) * Math.exp(-(gap * gap) / (2 * 48 * 48))
        }
      }
      for (const f of fronts) {
        if (f.r <= 0) continue
        const gap = d - f.r
        const s = f.width * 0.45
        const fade = Math.pow(Math.max(0, 1 - f.r / f.max), 1.15) * f.alpha
        m += fade * Math.exp(-(gap * gap) / (2 * s * s))
      }
      const k = (j * WARP_N + i) * 4
      px[k] = 128 + 127 * Math.max(-1, Math.min(1, (dx / d) * m))
      px[k + 1] = 128 + 127 * Math.max(-1, Math.min(1, (dy / d) * m))
      px[k + 2] = 128
      px[k + 3] = 255
    }
  }

  warpCtx.putImageData(data, 0, 0)
  img.setAttribute('href', warpCanvas.toDataURL('image/png'))
  disp.setAttribute('scale', String(Math.round(warpScaleFor(w))))
  return true
}

// 波前扫过时把卡内内容推开（远离震源），再由弹簧拉回原位 —— 原版 sweep 的「折射位移」
// 蓄力阶段则相反：内容被微微吸向震源，蓄满才炸开
const stepPush = (dt: number) => {
  if (!pushActive || !shock) return
  const span = Math.min(Math.max(dt, 0), 0.05)
  const charge = shock.chargeProgress
  let alive = false
  for (const p of pushed) {
    const d = Math.hypot(p.cx - shockX, p.cy - shockY) || 1
    const ux = (p.cx - shockX) / d
    const uy = (p.cy - shockY) / d
    if (charge > 0) {
      // 蓄力：往震源方向吸，越蓄越紧
      const pull = 1500 * charge * charge
      p.vx -= ux * pull * span
      p.vy -= uy * pull * span
    }
    for (const f of shock.wavefronts) {
      if (f.r <= 0) continue
      const gap = d - f.r
      if (Math.abs(gap) > f.width) continue
      const k = Math.exp(-(gap * gap) / (2 * (f.width * 0.5) ** 2))
      const acc = 9000 * f.alpha * k
      p.vx += ux * acc * span
      p.vy += uy * acc * span
    }
    // 弹簧回位（欠阻尼：推出去再荡回来）
    p.vx += (-p.dx * 210 - p.vx * 15) * span
    p.vy += (-p.dy * 210 - p.vy * 15) * span
    p.dx += p.vx * span
    p.dy += p.vy * span
    if (Math.abs(p.dx) > 0.05 || Math.abs(p.dy) > 0.05 || Math.abs(p.vx) > 0.5 || Math.abs(p.vy) > 0.5) {
      alive = true
      // 被推开时略微放大：读作「被波顶起来」
      const s = 1 + Math.min(0.08, Math.hypot(p.dx, p.dy) * 0.006)
      p.el.style.transform = `translate3d(${p.dx.toFixed(2)}px, ${p.dy.toFixed(2)}px, 0) scale(${s.toFixed(3)})`
    } else if (p.el.style.transform) {
      p.el.style.transform = ''
    }
  }
  if (!alive && !shock.active) {
    pushActive = false
    for (const p of pushed) p.el.style.transform = ''
  }
}

// ---- 尺寸 / 可见性 / 主题 ----
let sizeObserver: ResizeObserver | null = null
let viewObserver: IntersectionObserver | null = null
let themeObserver: MutationObserver | null = null
let rafId = 0
let lastT = 0
let inView = true
let calmClock = 0

// 平静时的常驻微动：以 0.38 倍速推进、最多 30fps 重绘；交互余波期间恢复全速逐帧
const CALM_SPEED = 0.38
const CALM_FRAME = 1 / 30

const onResize = () => setLevel(expanded.value)

const tick = (now: number) => {
  rafId = requestAnimationFrame(tick)
  const dt = (now - lastT) / 1000
  lastT = now
  if (!inView) return
  calmClock += dt
  const calmDraw = calmClock >= CALM_FRAME
  if (calmDraw) calmClock = 0
  for (const l of allLiquids()) {
    const active = l.isActive()
    l.step(dt * (active ? 1 : CALM_SPEED))
    if (active || calmDraw) l.draw()
  }
  if (shock?.active) {
    shock.step(dt)
    shock.draw()
    // 空间扭曲：只在震荡进行时挂上滤镜，结束后摘掉
    if (updateWarp()) warping.value = true
  } else if (warping.value) {
    warping.value = false
  }
  stepPush(dt)
}

const applyReducedMotion = () => {
  const on = !!reducedMotion?.matches
  allLiquids().forEach((l) => l.setStatic(on))
  if (on) {
    shock?.clear()
    pushActive = false
    warping.value = false
    for (const p of pushed) p.el.style.transform = ''
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    redraw()
  } else if (!rafId) {
    lastT = performance.now()
    rafId = requestAnimationFrame(tick)
  }
}

const onThemeChange = () => {
  allLiquids().forEach((l) => l.refreshTheme())
  shock?.setColor(getComputedStyle(document.documentElement).getPropertyValue('--primary-color'))
  redraw()
}

onMounted(() => {
  nextTick(() => {
    initLiquids()
    initShock()

    const card = cardRef.value
    if (card && typeof ResizeObserver !== 'undefined') {
      sizeObserver = new ResizeObserver(() => {
        const c = cardRef.value
        if (c && pool) pool.resize(c.clientWidth, c.clientHeight)
        if (titleLiquidHost && titleLiquid) {
          titleLiquid.resize(titleLiquidHost.clientWidth, titleLiquidHost.clientHeight)
        }
        if (c && shock) shock.resize(c.clientWidth, c.clientHeight)
        for (const key of Object.keys(morphEls) as FieldKey[]) {
          const el = morphEls[key]
          const liquid = pillLiquids[key]
          if (el && liquid) liquid.resize(el.clientWidth, el.clientHeight)
        }
        if (!expanded.value) setLevel(null)
        redraw()
      })
      sizeObserver.observe(card)
      if (titleLiquidHost) sizeObserver.observe(titleLiquidHost)
      for (const key of Object.keys(morphEls) as FieldKey[]) {
        sizeObserver.observe(morphEls[key]!)
      }
    }

    if (card && typeof IntersectionObserver !== 'undefined') {
      viewObserver = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true
        },
        { rootMargin: '200px' }
      )
      viewObserver.observe(card)
    }

    // 按钮的 chunk：首屏渲染完就预取（不等滚到联系区，用的时候才不用等）
    const startPreload = () => {
      const run = () => { btnReady.value = true }
      if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 2500 })
      else window.setTimeout(run, 1200)
    }
    if (document.readyState === 'complete') startPreload()
    else window.addEventListener('load', startPreload, { once: true })

    themeObserver = new MutationObserver(onThemeChange)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  })
})

onBeforeUnmount(() => {
  titleGlassDisposed = true
  titleGlassMedia?.removeEventListener('change', syncTitleGlass)
  window.removeEventListener('resize', onResize)
  reducedMotion?.removeEventListener('change', applyReducedMotion)
  if (rafId) cancelAnimationFrame(rafId)
  sizeObserver?.disconnect()
  viewObserver?.disconnect()
  themeObserver?.disconnect()
})

onMounted(() => window.addEventListener('resize', onResize))
onMounted(() => reducedMotion?.addEventListener('change', applyReducedMotion))
onMounted(() => {
  titleGlassMedia?.addEventListener('change', syncTitleGlass)
  syncTitleGlass()
})

// ---- 交互：指针划过液面会推开水，输入时液面起涟漪，按发送按钮搅动液池 ----
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
let lastPlunge = 0

const hitLiquid = (e: PointerEvent) => {
  for (const key of Object.keys(morphEls) as FieldKey[]) {
    const el = morphEls[key]
    const liquid = pillLiquids[key]
    if (!el || !liquid) continue
    const r = el.getBoundingClientRect()
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
      const x = (e.clientX - r.left) / r.width
      return { liquid, x, dy: e.clientY - r.top - liquid.surfaceAt(x), reach: 22 }
    }
  }
  const card = cardRef.value
  if (!card || !pool) return null
  const r = card.getBoundingClientRect()
  const x = clamp((e.clientX - r.left) / r.width, 0, 1)
  return { liquid: pool, x, dy: e.clientY - r.top - pool.surfaceAt(x), reach: 56 }
}

const onPointerMove = (e: PointerEvent) => {
  const now = performance.now()
  if (now - lastPlunge < 45) return
  const hit = hitLiquid(e)
  if (!hit || Math.abs(hit.dy) > hit.reach) return
  const speed = Math.hypot(e.movementX || 0, e.movementY || 0)
  lastPlunge = now
  // 指针在液面上方 → 把液面往下按；在液体里 → 把水往上顶
  hit.liquid.plunge(hit.x, clamp(speed * 8, 40, 260) * (hit.dy > 0 ? -1 : 1))
}

const onPointerDown = (e: PointerEvent) => {
  const hit = hitLiquid(e)
  if (!hit) return
  hit.liquid.plunge(hit.x, hit.dy > 0 ? -260 : 380)
}

const onType = (key: FieldKey) => {
  pillLiquids[key]?.plunge(0.15 + Math.random() * 0.7, 40 + Math.random() * 40)
}

// 按压发送按钮：搅动一次液池
const stirPool = () => {
  pool?.slosh(220)
  pool?.plunge(0.5, 140)
}

const fieldRefs: Partial<Record<FieldKey, HTMLInputElement | HTMLTextAreaElement | null>> = {}
const setFieldRef = (el: unknown, key: FieldKey) => {
  fieldRefs[key] = (el as HTMLInputElement | HTMLTextAreaElement | null) || null
}

const expand = (key: FieldKey) => {
  if (expanded.value === key) return
  expanded.value = key
  nextTick(() => {
    fieldRefs[key]?.focus()
    setLevel(key)
    pillLiquids[key]?.slosh(130)
  })
}

const onFieldBlur = () => {
  expanded.value = null
  nextTick(() => setLevel(null))
}

const onEsc = (e: KeyboardEvent) => {
  ;(e.target as HTMLInputElement | HTMLTextAreaElement).blur()
}

// 未通过校验的字段：展开 + 抖动提示，并抛错让按钮进入失败态（显示 errorLabel）
const reject = (key: FieldKey): never => {
  expand(key)
  shakeField.value = key
  window.setTimeout(() => {
    if (shakeField.value === key) shakeField.value = null
  }, 600)
  throw new Error(`invalid:${key}`)
}

// Web3Forms 访问密钥：https://web3forms.com/
// 也可以放入环境变量 VITE_WEB3FORMS_ACCESS_KEY（.env.development / .env.production）
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '096a318a-081f-403d-8087-bf1501030837'

const btnRef = ref<{ $el?: HTMLElement } | null>(null)

// 回车提交：借按钮自己的点击走一遍，按钮的 pending / success 状态才会跟着变
const onFormSubmit = () => {
  const el = btnRef.value?.$el as HTMLElement | undefined
  el?.click()
}

// 发送成功：先蓄力（波前往按钮收拢、液面向按钮下陷），蓄满再震开卡内液体
const CHARGE_SEC = 0.62
const blastLiquids = () => {
  const card = cardRef.value
  if (!card || !pool) return
  const cr = card.getBoundingClientRect()
  const btn = btnRef.value?.$el as HTMLElement | undefined
  const br = btn?.getBoundingClientRect()
  const bx = br ? br.left + br.width / 2 : cr.left + cr.width / 2
  const by = br ? br.top + br.height / 2 : cr.bottom
  const ox = bx - cr.left
  const oy = by - cr.top

  // 1) 蓄力 → 炸开
  const detonate = () => {
    // 震荡圈：从按钮中心荡开，盖在内容之上（减弱动态偏好下不播）
    if (shock && !reducedMotion?.matches) shock.fire(ox, oy)

    // 卡内液池：只让它「被震开」而不是被灌满 —— 气势交给上面那层波前环
    pool?.blast(ox / cr.width, 1500, {
      y: oy,
      lift: Math.min(72, cr.height * 0.11),
      hold: 1,
      rings: 3,
    })

    // 胶囊里的小液面：冲击波扫到时依次晃一下，并带一圈小震荡
    for (const key of Object.keys(morphEls) as FieldKey[]) {
      const el = morphEls[key]
      const liquid = pillLiquids[key]
      if (!el || !liquid) continue
      const r = el.getBoundingClientRect()
      const dist = Math.hypot(r.left + r.width / 2 - bx, r.top + r.height / 2 - by)
      window.setTimeout(() => {
        // 震源落在胶囊外（下方），波前从那个方向扫进来
        liquid.blast(clamp((bx - r.left) / r.width, -0.5, 1.5), 1500, {
          y: by - r.top,
          rings: 2,
        })
      }, Math.min(650, dist * 0.9))
    }
  }

  // 蓄力期间：液面往按钮方向下陷、内容被吸向震源（stepPush 里处理）
  const gather = (k: number) => {
    pool?.plunge(clamp(ox / cr.width, 0, 1), 260 + 160 * k)
    pool?.slosh(-70)
  }

  if (!shock || reducedMotion?.matches) {
    detonate()
    return
  }

  shockX = ox
  shockY = oy
  // 波前扫到谁，就把谁推开（标题 + 四个字段行；按钮是震源，不动）
  pushed = Array.from(card.querySelectorAll<HTMLElement>('.card-caption, .field-row')).map((el) => {
    const r = el.getBoundingClientRect()
    return {
      el,
      cx: r.left + r.width / 2 - cr.left,
      cy: r.top + r.height / 2 - cr.top,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
    }
  })
  pushActive = true

  shock.charge(ox, oy, CHARGE_SEC, detonate)
  for (let i = 0; i < 4; i++) window.setTimeout(() => gather(i / 3), (i * CHARGE_SEC * 1000) / 4)
}

const onSent = () => {
  // 重置表单并收起所有字段
  Object.assign(form, {
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: ''
  })
  expanded.value = null
  nextTick(() => setLevel(null))
  blastLiquids()
}

// 按钮的 onAction：返回 Promise → 按钮保持 pending；抛错 → 按钮进入失败态
const submitAction = async () => {
  if (loading.value) return
  stirPool()

  if (!form.name.trim()) reject('name')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) reject('email')
  if (!form.subject.trim()) reject('subject')
  if (!form.message.trim()) reject('message')

  loading.value = true
  try {
    // Web3Forms：无需后端，直接向表单服务提交，邮件会发到你在 web3forms.com 确认过的收件邮箱
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
        botcheck: form.botcheck
      })
    })

    const result = await response.json()
    if (!result.success) throw new Error(result.message || '发送失败，请重试')
    onSent()
  } catch (error) {
    console.error('提交表单失败:', error)
    throw error
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Honeypot 字段对用户完全不可见 */
.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.contact {
  padding: 5rem 0;
  background: transparent;
  position: relative;
  overflow: hidden;
}

/* ============ 舞台：卡片 + 竖排标题 ============ */
.container {
  position: relative;
  z-index: 1;
}

.contact-stage {
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: clamp(0.9rem, 2.5vw, 1.8rem);
  max-width: 680px;
  margin: 0 auto;
}

/* ============ 表单卡片 ============ */
.contact-card {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: clamp(1.6rem, 4vw, 2.6rem) clamp(1.2rem, 4vw, 2.4rem);
  border-radius: clamp(1.8rem, 6vw, 3rem);
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-lg);
}

/* 卡片的毛玻璃模糊放在伪元素上，而不是卡片本身：
   液态玻璃按钮（GlassActionButton）的引擎在宿主祖先带 backdrop-filter 时会放弃「液滴分离」，
   按钮会退化成一条合并的胶囊。伪元素不参与按钮的祖先链，模糊照旧、液滴也照旧分开。 */
.contact-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: -1;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.card-caption {
  margin: 0 0 0.4rem;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.6vw, 1.35rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  text-align: center;
}

/* ============ 卡内液体：液面跟随展开字段升降 ============ */
.card-liquid {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}

/* 液面由 canvas 实时绘制（utils/liquid.ts），这里只负责铺满容器 */
.card-pool,
.liquid-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

/* 震荡圈画布：盖在卡内内容之上，不拦点击 */
.card-shock {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  pointer-events: none;
  z-index: 6;
}

/* ============ 字段行：默认圆钮，点击延展 ============ */
.field-row {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 5.8rem;
  transition: height 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 消息字段展开时行高变大，其余行高恒定避免跳动 */
.field-row.row-open-msg {
  height: 11rem;
}

.morph {
  position: relative;
  width: 5.4rem;
  height: 5.4rem;
  border-radius: 999px;
  /* 更透的液态玻璃：底色减淡 + 背景模糊托底 */
  background: color-mix(in srgb, var(--bg-card) 52%, transparent);
  backdrop-filter: blur(8px) saturate(140%);
  -webkit-backdrop-filter: blur(8px) saturate(140%);
  border: 1.5px solid var(--glass-border);
  transition:
    width 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    margin-top 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    box-shadow 0.35s ease;
}

.morph.open {
  width: min(420px, 100%);
  height: 4.1rem;
  /* 下移一点，给上浮的字段名留出头顶空间 */
  margin-top: 1.15rem;
  border-radius: 999px;
  border-color: var(--primary-color);
  box-shadow: 0 6px 24px color-mix(in srgb, var(--primary-color) 22%, transparent);
}

.morph.is-message.open {
  height: 9.4rem;
  border-radius: 1.6rem;
}

/* 未通过校验：抖动 */
.morph.shake {
  animation: morph-shake 0.55s ease;
}

@keyframes morph-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-9px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(3px); }
}

/* 圆钮本体：展开时被输入框覆盖，不可再点 */
.morph-btn {
  position: absolute;
  inset: 0;
  width: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

.morph:not(.open) .morph-btn:hover {
  border-radius: inherit;
  box-shadow:
    0 0 0 4px color-mix(in srgb, var(--primary-color) 14%, transparent),
    0 10px 24px color-mix(in srgb, var(--primary-color) 20%, transparent);
}

.morph:not(.open) .morph-btn:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
  border-radius: inherit;
}

/* 字段名：圆态居中大字，展开后上浮到输入框正上方（不占框内空间） */
.morph-label {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.18rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--text-primary);
  pointer-events: none;
  transition:
    inset 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    font-size 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.3s ease,
    letter-spacing 0.45s ease;
}

.morph.open .morph-label {
  inset: auto;
  top: -0.98rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  color: var(--primary-color);
  white-space: nowrap;
}

/* 裁剪层：收起时把输入内容裁在圆框之内；事件穿透给圆钮 */
.morph-clip {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
}

/* ============ 液体层（canvas 实时液面，跟随圆/胶囊外形裁剪） ============ */
.morph-liquid {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
}

/* 输入框：展开时淡入可输入，内容居中显示 */
.morph-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0 1.4rem;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1rem;
  line-height: 1.6;
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease 0.14s;
}

.morph.open .morph-input {
  opacity: 1;
  pointer-events: auto;
}

.morph-textarea {
  padding: 1.25rem 1.2rem 0.6rem;
  resize: none;
}

/* 占位文字叠在流动液面上，需比正文略亮一档并加重字重，避免被高光吞掉 */
.morph-input::placeholder {
  color: color-mix(in srgb, var(--text-primary) 72%, transparent);
  font-weight: 500;
  opacity: 1;
  -webkit-text-fill-color: color-mix(in srgb, var(--text-primary) 72%, transparent);
}

.dark .morph-input::placeholder {
  color: rgba(244, 245, 252, 0.78);
  -webkit-text-fill-color: rgba(244, 245, 252, 0.78);
}

/* ============ 发送按钮：液态玻璃（GlassActionButton） ============ */
/* 按钮按需加载，槽位先占住高度（按钮自身 48px + 上间距），chunk 到了不跳版 */
.btn-slot {
  display: flex;
  justify-content: center;
  min-height: calc(48px + 0.4rem);
  margin-top: 0.4rem;
}

/* tinted 材质从宿主自身的 CSS 背景取色，所以底色写在这里 */
.btn-send {
  margin-top: 0;
  background: var(--primary-color);
  color: #fff;
  font-family: inherit;
  letter-spacing: 0.06em;
}

/* ============ 竖排大标题：CON / TACT 双列阶梯错落 ============ */
/* 标题背后垫一层 Projects 同质感玻璃卡片，字母玻璃再用字形蒙版裁进各列字形内部。 */
.side-title {
  --title-fs: clamp(2.5rem, 4.8vw, 3.8rem);
  position: relative;
  display: flex;
  align-items: flex-start;
  align-self: center;
  flex: none;
  margin: 0;
  padding: 0.12em 0;
  font-size: var(--title-fs);
  line-height: 1;
  user-select: none;
}

/* 背景卡片：复刻 Projects/.card-content 的透光渐变、斜向镜面光带、边缘位移折射与内阴影。
   玻璃材质铺在 .title-card-fill 上，再用蒙版把字母位置挖空，洞口直接露出页面背景 */
.title-card {
  position: absolute;
  inset: -0.44em -0.34em -0.4em -0.34em;
  z-index: 0;
  border-radius: clamp(1.05rem, 3.6vw, 1.75rem);
  pointer-events: none;
  isolation: isolate;
  box-shadow:
    0 30px 68px -22px rgba(31, 45, 61, 0.44),
    0 10px 24px -12px rgba(31, 45, 61, 0.16);
}

.title-card-fill {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  isolation: isolate;
  background:
    radial-gradient(130% 115% at 12% 4%, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.16) 38%, rgba(255, 255, 255, 0) 64%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(255, 255, 255, 0.24) 36%,
      rgba(255, 255, 255, 0.04) 47%,
      rgba(255, 255, 255, 0.14) 59%,
      rgba(255, 255, 255, 0) 74%
    ),
    linear-gradient(
      140deg,
      rgba(252, 250, 255, 0.64) 0%,
      rgba(246, 241, 250, 0.5) 48%,
      rgba(255, 248, 252, 0.58) 100%
    );
  -webkit-backdrop-filter: blur(22px) saturate(140%);
  backdrop-filter: blur(22px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%) url(#lg-refract-card);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.28),
    inset 0 0 32px rgba(255, 255, 255, 0.12);
  -webkit-mask-image: var(--title-card-mask);
  mask-image: var(--title-card-mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

.dark .title-card {
  box-shadow:
    0 32px 72px -22px rgba(0, 0, 0, 0.72),
    0 10px 24px -12px rgba(0, 0, 0, 0.36);
}

.dark .title-card-fill {
  background:
    radial-gradient(130% 115% at 12% 4%, rgba(236, 232, 255, 0.16) 0%, rgba(236, 232, 255, 0.04) 38%, rgba(236, 232, 255, 0) 64%),
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0) 22%,
      rgba(226, 232, 240, 0.1) 36%,
      rgba(255, 255, 255, 0.02) 47%,
      rgba(203, 213, 225, 0.08) 59%,
      rgba(255, 255, 255, 0) 74%
    ),
    linear-gradient(
      140deg,
      rgba(42, 40, 60, 0.84) 0%,
      rgba(24, 23, 36, 0.88) 48%,
      rgba(50, 46, 72, 0.84) 100%
    );
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.36),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08),
    inset 0 0 34px rgba(214, 206, 232, 0.1);
}

/* 实时玻璃宿主必须是纯色底：引擎要读取宿主背景色作为取样，渐变底会退回静态外观；
   就绪后组件库接管透明底并绘制实时折射玻璃（与 Projects .card-content.is-live-glass 一致）。
   染色：浅色取乳白微粉玻璃，与蓝色液体镂空字拉开对比；深色取烟灰紫炭玻璃（区别于 Projects 紫蓝星河） */
.title-card-fill.is-live-glass {
  --glass-tint: #f6f2f8;
  background: rgba(246, 242, 248, 0.58);
}

.dark .title-card-fill.is-live-glass {
  --glass-tint: #232238;
  background: rgba(35, 34, 56, 0.66);
}

/* 玻璃切边高光：复刻 Projects/.card-content::after 的 1px 渐变亮环 */
.title-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.96) 0%,
    rgba(255, 255, 255, 0.3) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(255, 255, 255, 0.16) 68%,
    rgba(255, 255, 255, 0.6) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0.88;
}

.dark .title-card::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(196, 181, 253, 0.16) 68%,
    rgba(196, 181, 253, 0.46) 100%
  );
}

/* 卡内晕染：浅色为乳白微粉柔光（把舞台让给蓝色液体字），深色为低饱和烟灰紫柔光；
   星点只在深色显示并压低饱和度，避免与 Projects 的紫蓝星河撞色 */
.title-stars {
  display: block;
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  background-repeat: no-repeat;
}

.dark .title-stars {
  filter: saturate(0.3);
  background-image:
    radial-gradient(2px 2px at 32% 32%, rgba(255, 255, 255, 0.85), transparent 65%),
    radial-gradient(1.8px 1.8px at 64% 28%, rgba(196, 181, 253, 0.8), transparent 65%),
    radial-gradient(1.8px 1.8px at 48% 62%, rgba(125, 211, 252, 0.75), transparent 65%),
    radial-gradient(2px 2px at 74% 74%, rgba(255, 255, 255, 0.7), transparent 65%),
    radial-gradient(1.6px 1.6px at 26% 74%, rgba(253, 230, 138, 0.7), transparent 65%);
}

.title-stars::before,
.title-stars::after {
  content: '';
  position: absolute;
  inset: -25%;
  pointer-events: none;
}

.title-stars::before {
  background:
    radial-gradient(42% 36% at 18% 24%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 70%),
    radial-gradient(36% 42% at 84% 18%, rgba(255, 236, 244, 0.22) 0%, rgba(255, 236, 244, 0) 70%),
    radial-gradient(48% 40% at 64% 86%, rgba(240, 232, 255, 0.18) 0%, rgba(240, 232, 255, 0) 72%),
    radial-gradient(30% 30% at 8% 86%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 70%);
}

.dark .title-stars::before {
  background:
    radial-gradient(40% 34% at 20% 26%, rgba(214, 206, 232, 0.12) 0%, rgba(214, 206, 232, 0) 68%),
    radial-gradient(34% 40% at 82% 18%, rgba(203, 213, 225, 0.09) 0%, rgba(203, 213, 225, 0) 70%),
    radial-gradient(46% 38% at 64% 84%, rgba(168, 162, 184, 0.08) 0%, rgba(168, 162, 184, 0) 70%),
    radial-gradient(30% 30% at 8% 86%, rgba(12, 10, 20, 0.34) 0%, rgba(12, 10, 20, 0) 70%);
  animation: titleNebulaFlow 20s ease-in-out infinite alternate;
}

.title-stars::after {
  display: none;
  background-image:
    radial-gradient(1.8px 1.8px at 33% 24%, rgba(255, 255, 255, 0.95), transparent 60%),
    radial-gradient(1.2px 1.2px at 24% 38%, rgba(191, 219, 254, 0.85), transparent 60%),
    radial-gradient(1.4px 1.4px at 41% 52%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1px 1px at 36% 68%, rgba(233, 213, 255, 0.85), transparent 60%),
    radial-gradient(1.6px 1.6px at 52% 28%, rgba(253, 230, 138, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 58% 44%, rgba(255, 255, 255, 0.8), transparent 60%),
    radial-gradient(1.3px 1.3px at 64% 62%, rgba(165, 243, 252, 0.85), transparent 60%),
    radial-gradient(1px 1px at 49% 78%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.7px 1.7px at 71% 34%, rgba(255, 255, 255, 0.9), transparent 60%),
    radial-gradient(1.2px 1.2px at 76% 54%, rgba(233, 213, 255, 0.8), transparent 60%),
    radial-gradient(1px 1px at 68% 76%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.5px 1.5px at 30% 60%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1px 1px at 44% 36%, rgba(245, 208, 254, 0.8), transparent 60%),
    radial-gradient(1.1px 1.1px at 56% 70%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1.4px 1.4px at 22% 50%, rgba(165, 243, 252, 0.7), transparent 60%),
    radial-gradient(1px 1px at 80% 42%, rgba(255, 255, 255, 0.75), transparent 60%),
    radial-gradient(1.3px 1.3px at 62% 30%, rgba(253, 230, 138, 0.7), transparent 60%),
    radial-gradient(1px 1px at 38% 80%, rgba(255, 255, 255, 0.65), transparent 60%),
    radial-gradient(1.2px 1.2px at 72% 68%, rgba(191, 219, 254, 0.75), transparent 60%),
    radial-gradient(1.6px 1.6px at 46% 46%, rgba(255, 255, 255, 0.82), transparent 60%),
    radial-gradient(1px 1px at 26% 28%, rgba(233, 213, 255, 0.7), transparent 60%),
    radial-gradient(1.1px 1.1px at 82% 78%, rgba(255, 255, 255, 0.65), transparent 60%),
    radial-gradient(1px 1px at 54% 58%, rgba(255, 255, 255, 0.6), transparent 60%);
  background-repeat: no-repeat;
}

.dark .title-stars::after {
  display: block;
  animation:
    titleStarDrift 32s ease-in-out infinite alternate,
    titleStarTwinkle 5.2s ease-in-out infinite alternate;
}

@keyframes titleNebulaFlow {
  0% { transform: translate3d(-3%, -2%, 0) rotate(-6deg) scale(1.08); }
  50% { transform: translate3d(3%, 2%, 0) rotate(4deg) scale(1.16); }
  100% { transform: translate3d(-1%, 3%, 0) rotate(10deg) scale(1.1); }
}

@keyframes titleStarDrift {
  0% { transform: translate3d(-3%, -2%, 0); }
  100% { transform: translate3d(3%, 2.5%, 0); }
}

@keyframes titleStarTwinkle {
  0% { opacity: 0.55; }
  100% { opacity: 1; }
}

.title-col {
  position: relative;
  z-index: 1;
  display: block;
  width: 1.0417em; /* 100 / 96：与蒙版 viewBox 同宽高比，缩放不变形 */
  aspect-ratio: 100 / 352;
}

.title-col--tact {
  aspect-ratio: 100 / 440;
  margin-top: 1.63em; /* 首个 T 落在 N 的右下方，整串 CONTACT 连成阶梯 */
  margin-left: -0.32em;
}

/* 标题液体：与右侧表单卡内液池同一套实时水面模拟，只沿字形蒙版注入镂空处 */
.title-liquid {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  pointer-events: none;
  -webkit-mask-image: var(--title-liquid-mask);
  mask-image: var(--title-liquid-mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

.title-liquid-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

/* ============ 响应式 ============ */
@media (max-width: 768px) {
  .contact {
    padding: 3.5rem 0;
  }

  .contact-card {
    gap: 0.7rem;
  }

  .field-row {
    height: 5.1rem;
  }

  .field-row.row-open-msg {
    height: 10rem;
  }

  .morph {
    width: 4.6rem;
    height: 4.6rem;
  }

  .morph.open {
    height: 3.9rem;
    margin-top: 1.05rem;
  }

  .morph.is-message.open {
    height: 8.4rem;
    border-radius: 1.4rem;
  }

  .morph-label {
    font-size: 1.05rem;
  }

  .morph.open .morph-label {
    top: -0.92rem;
  }

  .morph-input {
    font-size: 16px; /* 防 iOS 聚焦缩放 */
  }

  .side-title {
    --title-fs: 1.85rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .morph,
  .morph-label,
  .field-row,
  .morph-input {
    animation: none !important;
    transition: none !important;
  }

  .title-stars,
  .title-stars::before,
  .title-stars::after {
    animation: none;
  }
}
</style>

<!-- 空间扭曲的滤镜引用不能放进 scoped 样式（scoped 会把 url(#id) 改写坏），单独放一个全局块 -->
<style>
.warp-defs {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}

/* 震荡进行时：整张卡（边框、液体、字段、按钮）一起被位移贴图折射 —— 空间真的被扭了一下。
   实测祖先链上挂 SVG 滤镜不会让玻璃按钮放弃「液滴分离」（只有 backdrop-filter / isolation 会）。 */
.contact-card.warping {
  filter: url(#blast-warp);
}
</style>
