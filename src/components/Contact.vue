<template>
  <section ref="sectionRef" id="contact" class="contact">
    <div ref="stage" class="container">
      <!-- 移动端横排标题（桌面端由左侧液体竖排 CONTACT 承担） -->
      <h1 v-if="isMobile" class="mobile-contact-title">联系我</h1>
      <canvas v-if="!isMobile" ref="flowRef" class="pouring" aria-hidden="true"></canvas>
      <div class="contact-stage">
        <!-- 竖排大标题放到卡片左侧：CON 一列，TACT 从 N 的右下方接下去，连成一条 CONTACT 阶梯。
             字形本身由实时液体着色器填充，直接浮在页面背景上 -->
        <h2 v-if="!isMobile" class="side-title" aria-label="CONTACT">
          <span class="title-card" aria-hidden="true">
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
          class="contact-card" data-gleam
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
  nextTick,
  onMounted,
  onBeforeUnmount,
  defineAsyncComponent,
} from 'vue'
import { phase, type Point } from '@/utils/farewell'
import { setMotionStyle } from '@/utils/motionStyle'
import { PourLayer, release } from '@/utils/pour'
import type { CupPose } from '@/utils/storySand'
import { Liquid } from '@/utils/liquid'
import { DisplacementField, Shockwave } from '@/utils/shockwave'

import { mobileQuery } from '@/composables/useDevice'

const isMobile = mobileQuery.matches
// 液态玻璃按钮库有 190 kB（gzip 70 kB）且只服务页面最底部的一个按钮，
// 所以按需加载：组件与它的样式表一起拆成独立 chunk，不进首屏关键路径。
const GlassActionButton = defineAsyncComponent(async () => {
  const [mod] = await Promise.all([
    import('@techglint/liquid-glass-vue'),
    import('@techglint/liquid-glass-vue/style.css'),
  ])
  return mod.GlassActionButton
})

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
// 字形蒙版几何：与 CSS 中 .title-card 的宽高比一一对应，缩放随 --title-fs 等比变化。
// 每个字占 88 单位（字号 96），CON 一列、TACT 从 N 的右下方接续。
const TITLE_CARD_MASK_W = 244.32
const TITLE_CARD_MASK_H = 729.21
const TITLE_COL_SCALE = 1.04158
const TITLE_DRIFT = 24
const glyphBaseline = (index: number) => 78 + index * 88
const columns = [
  { word: 'CON~', x: 34, y: 56, start: 0 },
  { word: '~TACT', x: 106.16, y: 218.96, start: 3 },
]
const titleGlyphs = (word: string) =>
  [...word]
    .map((ch, i) => {
      const y = glyphBaseline(i)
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
// 标题液体蒙版：液体只注入字形区域
const titleLiquidMask = (() => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${TITLE_CARD_MASK_W} ${TITLE_CARD_MASK_H}'>` +
    columns.map(col => titleGlyphGroup(col.word, col.x, col.y, '#fff')).join('') +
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
const stage = ref<HTMLElement | null>(null)
const flowRef = ref<HTMLCanvasElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)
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
  /** 同一次冲击中，初始中心到震源的距离和方向保持不变。 */
  d: number
  ux: number
  uy: number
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

// 模拟器与组件同寿命，按水池、标题、字段的原顺序更新。
const liquids: Liquid[] = []

// 取未受杯身缩放影响的布局坐标。标题和杯口都以视口为参照。
function measureAssembly() {
  const card = cardRef.value!
  const stageBox = card.parentElement!.getBoundingClientRect()
  const width = card.offsetWidth, height = card.offsetHeight
  const left = stageBox.right - width, top = stageBox.top
  // 从蒙版最后一个 T 的基线反推首次露出液体的位置。只读未变换的布局，倒滚时也一致。
  const title = card.previousElementSibling!
  const mask = title.querySelector<HTMLElement>('.title-card')!
  const titleBox = title.getBoundingClientRect()
  const last = columns[columns.length - 1]!
  const titleX = titleBox.left + mask.offsetLeft + (last.x + 50 * TITLE_COL_SCALE) * mask.offsetWidth / TITLE_CARD_MASK_W
  const baseline = last.y + glyphBaseline(last.word.length - 1) * TITLE_COL_SCALE
  const titleY = titleBox.top + mask.offsetTop + baseline * mask.offsetHeight / TITLE_CARD_MASK_H + TITLE_DRIFT
  const cupH = Math.min(innerHeight * 0.36, height * 0.54, 310)
  const cupW = Math.min(width * 0.52, cupH * 0.77)
  const cup = { x: left + width / 2, y: innerHeight * 0.57, w: cupW, h: cupH }
  const midX = document.documentElement.clientWidth / 2
  const midY = window.innerHeight / 2
  const diameter = Math.min(...fields.map(({ key }) =>
    (rowRefs[key]!.firstElementChild as HTMLElement).offsetWidth))
  // 矮窗口下仍给两列和入场的弧线留出间距。
  const pitch = Math.max(1.56 * diameter, Math.min(midX * 0.39, midY * 0.54, 235))
  const rows = fields.map(({ key }) => rowRefs[key]!)
  return { midX, midY, pitch, rows, diameter, viewportWidth: window.innerWidth,
    cup, width, height, cy: top + height / 2, titleX, titleY }
}

let assemblyLayout: ReturnType<typeof measureAssembly> | undefined
let assemblyProgress = 1
const fillStart = 0.86
function applyAssemblyFill(p: number) {
  assemblyProgress = p
  for (const [i, f] of fields.entries()) {
    pillLiquids[f.key]?.setReveal(phase(p - 0.006 * i, 0.92, 0.98))
  }
  titleLiquid?.setReveal(phase(p, 0.565, fillStart))
  pool?.setReveal(phase(p, fillStart, 0.976))
}

function catchDrops(p: number, layout: ReturnType<typeof measureAssembly>) {
  const { cup, width, height, cy, rows } = layout
  const card = cardRef.value!
  const appear = phase(p, 0.395, 0.52)
  const unfold = phase(p, 0.902, 0.991)
  const sx = mix(cup.w / width, 1, unfold)
  const sy = mix(cup.h / height, 1, unfold)
  const dy = (cup.y - cy) * (1 - unfold) + (1 - appear) * cup.h * 0.48
  setMotionStyle(card, '--vessel', `translateY(${dy}px) scale(${sx},${sy})`)
  setMotionStyle(card, '--glass', appear)
  setMotionStyle(card, '--rim', 1 - unfold)
  setMotionStyle(card, '--details', phase(p, 0.966, 1))
  for (const [i, row] of rows.entries()) {
    const show = phase(p - i * 0.006, 0.933, 0.982)
    setMotionStyle(row, '--field-show', show)
    setMotionStyle(row, '--readable', show)
    setMotionStyle(row, '--drift', `translateY(${(1 - show) * 18}px) scale(${0.72 + 0.28 * show})`)
  }
  // 杯底的四颗水珠在水面覆盖时融入液池。此前继续由真实项目卡绘制。
  return p < 0.91 ? { ...layout, joined: phase(p, 0.878, 0.91) } : undefined
}

function assemble(p: number, tide: number, offset: number, destination?: Point) {
  const section = sectionRef.value!
  const active = p > 0 && p < 1
  section.classList.toggle('is-weaving', active)
  section.classList.toggle('is-pinned', p > 0 && !reducedMotion?.matches)
  section.style.visibility = p === 0 || tide >= 0.69 ? 'hidden' : ''
  const inert = p < 1 || tide > 0
  if (section.inert !== inert) section.inert = inert
  stage.value!.style.top = offset ? `-${offset}px` : ''
  if (tide !== lastTide || (tide > 0 && tide < 0.69)) drain(tide, destination)
  if (p !== assemblyProgress) applyAssemblyFill(p)
  syncTicker()
  if (!active) {
    assemblyLayout = undefined
    return
  }

  // 字段位置取未变换的布局坐标。只在进场、重排或视口变化时测量。
  if (!assemblyLayout || assemblyLayout.viewportWidth !== window.innerWidth || assemblyLayout.midY !== window.innerHeight / 2) {
    assemblyLayout = measureAssembly()
  }
  if (titleLiquidHost) {
    setMotionStyle(titleLiquidHost, '--title-drift', `${TITLE_DRIFT * (1 - phase(p, 0.565, 0.84))}px`)
  }
  return catchDrops(p, assemblyLayout)
}

defineExpose({
  assemble,
  fillStart,
  stage,
  cupPose: () => cupPose,
})

const mix = (a: number, b: number, t: number) => a + (b - a) * t
let lastTide = 0

// 先测未变换的父级，避免每帧从已经旋转的玻璃上反推杯口。
function measurePour(card: HTMLElement, foot: Point) {
  const box = card.parentElement!.getBoundingClientRect()
  const host = titleLiquidHost!
  const title = host.parentElement!.getBoundingClientRect()
  const tw = host.offsetWidth, th = host.offsetHeight
  const tx = title.left + host.offsetLeft + tw / 2
  const ty = title.top + host.offsetTop + th / 2
  const w = card.offsetWidth, h = card.offsetHeight
  const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius)
  const lip = radius * (1 - Math.SQRT1_2)
  const level = rowRefs.name!.offsetTop + card.clientTop - 10
  // 解出水面首次触及圆角的倾角，再用 smoothstep 的反函数还原出水时刻。
  const contactAngle = Math.atan2(level - lip, w / 2 - lip)
  const start = tiltStart + (release - tiltStart) * (0.5 - Math.sin(Math.asin(1 - 2 * contactAngle / maxTilt) / 3))
  const width = window.innerWidth, height = window.innerHeight
  const titleScale = Math.min(0.82, height * 0.49 / th)
  const targetY = Math.min(0.39 * height, foot.y - th * titleScale * 0.42 - 58)
  const glyphs = columns.flatMap((col, j) => [...col.word].map((ch, i) => ({
    ch,
    x: (col.x - TITLE_CARD_MASK_W / 2) / TITLE_COL_SCALE + 50,
    y: (col.y - TITLE_CARD_MASK_H / 2) / TITLE_COL_SCALE + 46 + i * 88,
    start: (j ? 0.219 : 0.268) + (col.word.length - i - 1) * (j ? 0.043 : 0.055),
  })))
  pourLayer ??= new PourLayer(flowRef.value!)
  pourLayer.resize(foot, tx - tw / 2, pool!.palette)
  return { width, height, w, h, cx: box.right - w / 2, cy: box.top + h / 2, radius, lip, level, start,
    tx, ty, tw, titleScale, targetY, glyphs, footX: foot.x, footY: foot.y }
}

const tiltStart = 0.137
const maxTilt = Math.PI / 2 - 0.009
let pourLayout: ReturnType<typeof measurePour> | undefined
let cupPose: CupPose | undefined
let pourLayer: PourLayer | undefined
let lastPourDraw = 0

function drain(p: number, foot?: Point) {
  const section = sectionRef.value!
  const moving = !!foot && p > 0 && p < 0.69
  section.classList.toggle('is-draining', moving)
  lastTide = p
  cupPose = undefined
  if (!moving || !pool || !titleLiquidHost) {
    pool?.setPour(null)
    pourLayout = undefined
    return
  }
  if (!pourLayout || pourLayout.width !== window.innerWidth || pourLayout.height !== window.innerHeight
    || pourLayout.footX !== foot.x || pourLayout.footY !== foot.y) {
    pourLayout = measurePour(cardRef.value!, foot)
  }
  const { width, height, w, h, cx, cy, lip, level, start, tx, ty, tw, titleScale, targetY, glyphs } = pourLayout
  const lift = phase(p, 0, 0.214)
  const tilt = phase(p, tiltStart, release)
  const empty = phase(p, release, 0.643)
  const angle = tilt * maxTilt - 0.048 * Math.sin(lift * Math.PI)
  const sin = Math.sin(angle), cos = Math.cos(angle)
  const scale = mix(1, Math.min(0.6, height * 0.49 / h, width * 0.39 / w), lift) * (1 - 0.17 * tilt)
  const rimX = ((lip - w / 2) * cos + (lip - h / 2) * sin) * scale
  const rimY = ((lip - h / 2) * cos - (lip - w / 2) * sin) * scale
  const x = mix(cx, foot.x + Math.min(152, width * 0.144) - rimX, lift)
  const y = mix(cy, Math.max(height * 0.305, 66 + scale * (w * sin + h * cos) / 2), lift)
  // 以杯身中心定位底部的砂流，倾斜与缩放使用玻璃本身的变换。
  if (p < release) {
    cupPose = { x, y, cos, sin, tilt,
      w: w * scale, h: h * scale, radius: pourLayout.radius * scale }
  }
  const card = cardRef.value!
  card.style.setProperty('--cup', `translate3d(${x - cx + empty * 48}px, ${y - cy - empty * 38}px, 0) rotate(${-angle - 0.18 * empty}rad) scale(${scale})`)
  setMotionStyle(card, '--cup-alpha', 1 - phase(p, 0.526, 0.643))
  setMotionStyle(section, '--contents', 1 - phase(p, 0.083, 0.245))
  setMotionStyle(section, '--residue', 1 - phase(p, 0.506, release))
  const handoff = phase(p, 0.155, 0.216)
  const raise = (targetY - ty) * lift
  const titleZoom = mix(1, titleScale, lift)
  setMotionStyle(titleLiquidHost, '--title-alpha', 1 - handoff)
  setMotionStyle(flowRef.value!, '--water-alpha', handoff)
  setMotionStyle(titleLiquidHost, '--title-lift', `translateY(${raise}px) scale(${titleZoom})`)

  // 杯口是水位的约束点。流量增加时液面稍高过杯沿，末段沿内壁排空。
  const slope = Math.tan(angle)
  const pressure = phase(p, start, start + 0.048) * (1 - phase(p, release - 0.11, release))
  const surface = Math.max(level - w / 2 * slope, lip * (1 - slope) - 16 * pressure / cos)
  pool.setPour({ surface, slope, lift, progress: p })
  if (!handoff) return

  pourLayer!.draw({ x: x + rimX + 10, y: y + rimY }, foot, p, start,
    Math.min(18, scale * 39), {
      x: tx, y: ty + raise, unit: titleZoom * tw / TITLE_CARD_MASK_W * TITLE_COL_SCALE,
      glyphs, font: TITLE_MASK_FONT,
    }, pool.palette)
  lastPourDraw = performance.now()
}

const redraw = () => {
  liquids.forEach((l) => l.draw())
  shock?.draw()
}

// 液面规则：初始没过姓名球上方（球泡在水里）；展开某栏即撑到该栏下方；收起涨回初始
const setLevel = (key: FieldKey | null) => {
  const card = cardRef.value
  const row = rowRefs[key ?? 'name']
  if (!card || !row || !pool) return

  // 使用未旋转的布局坐标，避免在倾倒过程中调整窗口导致水位跳变。
  const rowTop = row.offsetTop + card.clientTop

  let level: number
  if (!key) {
    // 收起态：液面高过姓名球顶，姓名球浸没在液体里
    level = rowTop - 10
  } else {
    level = rowTop + row.offsetHeight + 2
    // 消息栏展开时行高会增高，液面目标需加上增高量（行高过渡中即开始移动，曲线一致）
    if (key === 'message') {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const delta = 5.2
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
  liquids.push(pool)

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
    liquids.push(titleLiquid)
  }

  let firstPill: Liquid | undefined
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
    }, firstPill)
    firstPill ??= liquid
    liquid.resize(morph.clientWidth, morph.clientHeight)
    pillLiquids[f.key] = liquid
    liquids.push(liquid)
  }

  applyAssemblyFill(assemblyProgress)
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

let warpField: DisplacementField | undefined
let warpWidth = 0
let warpHeight = 0

const updateWarp = (): boolean => {
  const card = cardRef.value
  const filter = warpFilterRef.value
  const img = warpMapRef.value
  const disp = warpScaleRef.value
  if (!card || !filter || !img || !disp || !shock) return false

  const fronts = shock.wavefronts
  const charge = shock.chargeProgress
  if (!fronts.length && charge <= 0) return false

  const w = card.clientWidth
  const h = card.clientHeight
  if (!w || !h) return false
  // 滤镜和位移贴图共用同一块像素矩形。尺寸不变时避免反复使 SVG 滤镜失效。
  if (warpWidth !== w || warpHeight !== h) {
    warpWidth = w
    warpHeight = h
    for (const node of [filter, img]) {
      node.setAttribute('x', String(-WARP_PAD))
      node.setAttribute('y', String(-WARP_PAD))
      node.setAttribute('width', String(w + WARP_PAD * 2))
      node.setAttribute('height', String(h + WARP_PAD * 2))
    }
    disp.setAttribute('scale', String(Math.round(warpScaleFor(w))))
  }
  if (!warpCanvas) {
    warpCanvas = document.createElement('canvas')
    warpCanvas.width = warpCanvas.height = WARP_N
    warpCtx = warpCanvas.getContext('2d')
  }
  if (!warpCtx) return false

  warpField ??= new DisplacementField(warpCtx.createImageData(WARP_N, WARP_N), WARP_PAD)
  warpField.update(w, h, shockX, shockY, charge, fronts)
  warpCtx.putImageData(warpField.image, 0, 0)
  img.setAttribute('href', warpCanvas.toDataURL('image/png'))
  return true
}

// 波前扫过时把卡内内容推开（远离震源），再由弹簧拉回原位 —— 原版 sweep 的「折射位移」
// 蓄力阶段则相反：内容被微微吸向震源，蓄满才炸开
const stepPush = (dt: number) => {
  if (!pushActive || !shock) return
  const span = Math.min(Math.max(dt, 0), 0.05)
  const charge = shock.chargeProgress
  const pull = 1500 * charge * charge
  const fronts = shock.wavefronts
  let alive = false
  for (const p of pushed) {
    const { d, ux, uy } = p
    if (charge > 0) {
      // 蓄力：往震源方向吸，越蓄越紧
      p.vx -= ux * pull * span
      p.vy -= uy * pull * span
    }
    for (const f of fronts) {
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
let warmup = 0

// 平静时的常驻微动：以 0.38 倍速推进、最多 30fps 重绘；交互余波期间恢复全速逐帧
const CALM_SPEED = 0.38
const CALM_FRAME = 1 / 30

const onResize = () => setLevel(expanded.value)

// is-pinned 的卡片可能在视口内但完全透明，不能单靠 IntersectionObserver 判断。
function syncTicker() {
  if (!pool || !inView || assemblyProgress <= 0.565 || lastTide >= 0.69 || document.hidden || reducedMotion?.matches) {
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    return
  }
  if (rafId) return
  lastT = performance.now()
  rafId = requestAnimationFrame(tick)
  if (!pourLayer && !warmup && flowRef.value && typeof requestIdleCallback === 'function') {
    warmup = requestIdleCallback(() => {
      warmup = 0
      if (flowRef.value && !reducedMotion?.matches) pourLayer ??= new PourLayer(flowRef.value)
    })
  }
}

const tick = (now: number) => {
  rafId = requestAnimationFrame(tick)
  const dt = (now - lastT) / 1000
  lastT = now
  calmClock += dt
  const calmDraw = calmClock >= CALM_FRAME
  if (calmDraw) calmClock %= CALM_FRAME
  if (lastTide > 0.155 && now - lastPourDraw >= 1000 / 30) {
    pourLayer?.shimmer()
    lastPourDraw = now
  }
  for (const l of liquids) {
    if (lastTide >= release || (lastTide >= 0.245 && l !== pool)) continue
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
    warpField = undefined
    warping.value = false
  }
  stepPush(dt)
}

const applyReducedMotion = () => {
  const on = !!reducedMotion?.matches
  liquids.forEach((l) => l.setStatic(on))
  if (on) {
    shock?.clear()
    warpField = undefined
    pushActive = false
    warping.value = false
    for (const p of pushed) p.el.style.transform = ''
    redraw()
  }
  syncTicker()
}

const onThemeChange = () => {
  liquids.forEach((l) => l.refreshTheme())
  if (pool) pourLayer?.setColors(pool.palette)
  shock?.setColor(getComputedStyle(document.documentElement).getPropertyValue('--primary-color'))
  redraw()
}

onMounted(() => {
  document.addEventListener('visibilitychange', syncTicker)
  nextTick(() => {
    if (!cardRef.value) return
    initLiquids()
    initShock()

    const card = cardRef.value
    if (card && typeof ResizeObserver !== 'undefined') {
      sizeObserver = new ResizeObserver(() => {
        assemblyLayout = undefined
        pourLayout = undefined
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
          syncTicker()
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
  document.removeEventListener('visibilitychange', syncTicker)
  window.removeEventListener('resize', onResize)
  reducedMotion?.removeEventListener('change', applyReducedMotion)
  if (rafId) cancelAnimationFrame(rafId)
  if (warmup) cancelIdleCallback(warmup)
  pourLayer?.dispose()
  liquids.forEach(l => l.dispose())
  sizeObserver?.disconnect()
  viewObserver?.disconnect()
  themeObserver?.disconnect()
})

onMounted(() => window.addEventListener('resize', onResize))
onMounted(() => reducedMotion?.addEventListener('change', applyReducedMotion))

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
    const x = r.left + r.width / 2 - cr.left - ox
    const y = r.top + r.height / 2 - cr.top - oy
    const d = Math.hypot(x, y) || 1
    return {
      el,
      d,
      ux: x / d,
      uy: y / d,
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

/* 桌面转场固定内层，保留 #contact 在文档里的真实锚点。 */
@media (min-width: 769px) and (prefers-reduced-motion: no-preference) {
  /* 杯身和水珠的变换只作用于自身，无需让输入框、图标等后代继承。 */
  @property --cup { syntax: '*'; inherits: false; }
  @property --cup-alpha { syntax: '*'; inherits: false; }
  @property --drift { syntax: '*'; inherits: false; }

  .contact {
    padding: 0;
    min-height: 100vh;
    overflow-anchor: none;
  }
  .contact > .container {
    display: grid;
    align-items: center;
    min-height: 100vh;
    padding-block: 3.5rem 2rem;
  }
  .contact-stage { width: 100%; }
  .contact.is-pinned > .container {
    position: fixed;
    inset: 0 0 auto;
  }
}

.pouring { display: none; }

/* 杯壁、杯底和液池共用表单的缩放中心；开口的椭圆随杯身展开而收平。 */
.is-weaving .contact-card {
  --lip: #fff;
  --rim-fill: linear-gradient(#8bc3ef94, #ffdaec88);
  --rim-edge: #6ba3cf;
  transform: var(--vessel);
  opacity: var(--glass);
  border-top-left-radius: calc(3rem - 2.3rem * var(--rim));
  border-top-right-radius: calc(3rem - 2.3rem * var(--rim));
  border-color: color-mix(in srgb, var(--rim-edge) calc(75% * var(--rim)), var(--glass-border));
}
.dark .is-weaving .contact-card {
  --lip: #c6ecff;
  --rim-fill: linear-gradient(#051f49a8, #98d9ff44);
  --rim-edge: #cceaff;
}
.is-weaving .contact-card::before {
  background: linear-gradient(90deg, #9bd9ff38, #e0f3ff14 7%, transparent 25% 78%, rgba(var(--accent-soft-rgb), .22) 96%, #d4f4ff4d);
  box-shadow: inset 0 -10px 8px #b9e2ff42, inset 0 -2px 2px white, inset 0 0 24px #83c3ff55;
  opacity: var(--rim);
}
.is-weaving .contact-card::after {
  content: '';
  position: absolute;
  inset: -4% -1% auto;
  height: 8%;
  border-radius: 50%;
  border: 3px solid var(--lip);
  background: var(--rim-fill);
  box-shadow: 0 0 12px #86cfff99, inset 0 4px 7px #c0eaff66;
  opacity: var(--rim);
}
.is-weaving .field-row {
  transform: var(--drift);
  opacity: var(--field-show);
}
.is-weaving .morph-label { opacity: var(--readable); }
.is-weaving .title-card {
  transform: translateY(var(--title-drift));
}
.is-weaving :is(.card-caption, .btn-slot) {
  opacity: var(--details);
  transform: translateY(calc((1 - var(--details)) * 8px));
}

.is-draining .pouring {
  display: block;
  position: fixed;
  opacity: var(--water-alpha);
  z-index: 3;
  pointer-events: none;
}
.is-draining .title-card {
  transform: var(--title-lift);
  opacity: var(--title-alpha);
}
.is-draining .contact-card {
  transform: var(--cup);
  opacity: var(--cup-alpha);
  will-change: transform;
}
.is-draining .card-liquid { opacity: var(--residue); }
.is-draining :is(.card-caption, .field-row, .btn-slot, .card-shock) {
  opacity: var(--contents);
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
.contact canvas[hidden] { display: none; }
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
  z-index: 3;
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

.morph:not(.open) {
  border-color: color-mix(in srgb, var(--liquid-light) 55%, white);
  background:
    radial-gradient(90% 80% at 32% 8%, rgb(255 255 255 / 65%), transparent 66%),
    radial-gradient(68% 75% at 70% 90%, color-mix(in srgb, var(--liquid-light) 88%, transparent), transparent 78%),
    radial-gradient(closest-side, var(--glass-bg) 20%, color-mix(in srgb, var(--liquid-main) 32%, transparent) 84%,
      color-mix(in srgb, var(--liquid-dark) 46%, transparent));
  box-shadow:
    inset 2px 3px 4px rgb(255 255 255 / 68%),
    inset -4px -7px 11px color-mix(in srgb, var(--liquid-dark) 32%, transparent),
    0 9px 17px -8px color-mix(in srgb, var(--liquid-dark) 52%, transparent),
    0 2px 4px rgb(45 90 145 / 13%);
}

.dark .morph:not(.open) {
  border-color: rgb(181 204 255 / 55%);
  background:
    radial-gradient(88% 74% at 32% 8%, rgb(178 208 255 / 38%), transparent 68%),
    radial-gradient(70% 70% at 74% 98%, rgb(184 224 255 / 48%), transparent 76%),
    radial-gradient(closest-side, var(--glass-bg), rgb(69 139 226 / 32%) 84%, rgb(135 193 255 / 54%));
}

.morph::before,
.morph::after {
  content: '';
  position: absolute;
  pointer-events: none;
  transition: opacity 0.2s ease 0.12s;
}

.morph::before {
  width: 22%;
  height: 8%;
  left: 19%;
  top: 13%;
  border-radius: 50%;
  transform: rotate(-28deg);
  background: radial-gradient(closest-side, white 28%, rgb(255 255 255 / 78%) 66%, transparent);
}

.morph::after {
  inset: 0;
  border-radius: inherit;
  background:
    radial-gradient(circle at 16% 28%, rgb(255 255 255 / 95%) 1.7%, transparent 3.7%),
    radial-gradient(ellipse 42% 41% at 55% 52%, transparent 86%, rgb(255 255 255 / 35%) 96%, transparent);
  box-shadow: inset -1px -2px 3px rgb(239 252 255 / 70%);
}

.morph.open::before,
.morph.open::after {
  opacity: 0;
  transition-delay: 0s;
}

.morph:not(.open) .morph-btn {
  z-index: 1;
  text-shadow: 0 1px 2px var(--bg-card);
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
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color) 14%, transparent),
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
  color: var(--text-main);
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
  top: -1.1rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  color: var(--text-main);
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
  background: color-mix(in srgb, var(--bg-card) 60%, transparent);
  color: var(--text-main);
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
  z-index: 3;
  display: flex;
  justify-content: center;
  min-height: calc(48px + 0.4rem);
  margin-top: 0.4rem;
}

/* tinted 材质从宿主自身的 CSS 背景取色，所以底色写在这里 */
.btn-send {
  margin-top: 0;
  /* 浅色：更浅的浅蓝 → 浅粉渐变，配深蓝字保证对比度 */
  background: linear-gradient(115deg, #9bd7ff 0%, #c7ecff 36%, #ffc9e0 70%, #ffa6cb 100%);
  color: #16365f;
  font-family: inherit;
  letter-spacing: 0.06em;
}

.dark .btn-send {
  background: var(--accent-start) var(--gradient-primary);
  color: var(--on-accent);
}

/* 左侧文案区到箭头分割线为止：库默认文字中心比该区域中心偏左 3px，
   保留原有留白和箭头位置，只把文字在分割线左侧区域居中。 */
.btn-send > :deep(span.relative) {
  translate: 3px 0;
}

/* ============ 竖排大标题：CON / TACT 双列阶梯错落 ============ */
/* 竖排标题：字形由实时液体着色器直接填充，不垫背景卡片。 */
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

/* 液体宿主：铺满字形蒙版区域，只用来裁剪液体画布，不绘制任何底板 */
.title-card {
  position: absolute;
  inset: -0.44em -0.34em -0.4em -0.34em;
  z-index: 0;
  pointer-events: none;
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

.title-card {
  filter: saturate(1.15) brightness(.78) drop-shadow(0 1px 2px #ffffffb0);
}
.dark .title-card {
  filter: brightness(1.55) drop-shadow(0 1px 2px #041432) drop-shadow(0 0 7px #68bcff50);
}

/* ============ 响应式 ============ */
@media (max-width: 768px) {
  .contact {
    padding: 1.25rem 0;
  }

  .mobile-contact-title {
    text-align: center;
    margin-bottom: 1.5rem;
    font-size: 2rem;
    letter-spacing: .12em;
    color: var(--text-primary);
  }

  .contact-stage {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    max-width: 30rem;
  }

  .contact-card {
    gap: 0.55rem;
    padding: 1.35rem 1.05rem 1.3rem;
    border-radius: 26px;
    background: var(--lens-fill);
    border-color: var(--lens-edge);
    box-shadow: var(--lens-shadow);
  }

  .contact-card::before {
    -webkit-backdrop-filter: var(--lens-blur);
    backdrop-filter: var(--lens-blur);
    backdrop-filter: blur(10px) saturate(165%) url(#lg-refract-card);
  }

  .card-caption {
    margin-bottom: 0.35rem;
    font-size: 1.02rem;
    letter-spacing: 0.05em;
  }

  /* 字段保留桌面端的圆形按钮形态，点击后延展为输入框 */
  .morph-input {
    font-size: 16px; /* 防 iOS 聚焦缩放 */
  }

  .btn-slot {
    margin-top: 0.2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .morph,
  .morph::before,
  .morph::after,
  .morph-label,
  .field-row,
  .morph-input {
    animation: none !important;
    transition: none !important;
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
