<template>
  <div
    ref="container"
    class="vroid-viewer"
    :class="{ 'is-ready': !loading && !error, 'wheel-open': wheelOpen, 'has-caption': !!caption }"
    role="button"
    tabindex="0"
    :aria-label="wheelOpen ? '动作转盘已打开，按 Esc 关闭' : '点击角色打开动作转盘，拖拽可旋转'"
    :aria-expanded="wheelOpen"
    @keydown="onKeydown"
  >
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>加载模型中...</p>
    </div>
    <div v-if="error" class="error-state">
      <p>模型加载失败</p>
      <p class="error-message">{{ error }}</p>
    </div>

    <transition name="caption">
      <div v-if="caption" class="action-caption" aria-live="polite">{{ caption }}</div>
    </transition>

    <div v-if="!loading && !error" class="drag-hint" aria-hidden="true">点我互动 · 拖拽旋转</div>

    <!-- 动作转盘：五片半透明磨砂玻璃扇区 -->
    <div class="wheel-layer" :class="{ open: wheelOpen }" :aria-hidden="!wheelOpen">
      <div ref="wheelEl" class="wheel" role="menu" aria-label="动作选择转盘">
        <div class="wheel-halo" aria-hidden="true"></div>

        <button
          v-for="(a, i) in ACTIONS"
          :key="a.id"
          type="button"
          class="sector"
          :class="{ hot: hoverIndex === i }"
          role="menuitem"
          :aria-label="a.label + '：' + a.caption"
          :tabindex="wheelOpen ? 0 : -1"
          :style="{ clipPath: a.clip, '--mx': a.mx + 'px', '--my': a.my + 'px', '--d': i * 42 + 'ms', '--i': i }"
          @pointerenter="onSectorEnter(i)"
          @focus="onSectorEnter(i)"
          @blur="onSectorLeave(i)"
          @click.stop="chooseAction(a.id)"
        >
          <span class="sector-sheen" aria-hidden="true"></span>
          <span class="sector-inner">
            <component :is="a.icon" :size="22" :stroke-width="1.9" class="sector-icon" aria-hidden="true" />
            <span class="sector-label">{{ a.label }}</span>
          </span>
        </button>

        <svg class="wheel-rim" viewBox="0 0 268 268" aria-hidden="true">
          <path
            v-for="(a, i) in ACTIONS"
            :key="a.id"
            :d="a.rim"
            class="rim-wedge"
            :class="{ hot: hoverIndex === i }"
          />
        </svg>

        <button
          type="button"
          class="hub"
          aria-label="关闭动作转盘"
          :tabindex="wheelOpen ? 0 : -1"
          @click.stop="closeWheel"
        >
          <PawPrint :size="23" :stroke-width="1.75" class="hub-paw" aria-hidden="true" />
          <span class="hub-label">{{ hoverIndex >= 0 ? ACTIONS[hoverIndex].label : '动作' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Hand, Smile, RotateCw, ArrowUpFromLine, Heart, PawPrint } from 'lucide-vue-next'
import { preloadVrmModel } from '../utils/vrmPreload'

const container = ref(null)
const wheelEl = ref(null)
const loading = ref(true)
const error = ref(null)
const wheelOpen = ref(false)
const hoverIndex = ref(-1)
const caption = ref('')
const activeId = ref('')

// =====================================================================
// 基础参数
// =====================================================================
const CAMERA_FOV = 28
const MOTION = (typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 0.3 : 1
const D = Math.PI / 180
// 眨眼 morph 的常驻值：让眼睛平时略呈杏仁形，避免瞪圆感
const LID_REST = 0.30

const BONE_NAMES = [
  'root', 'hips', 'skirt', 'spine', 'chest', 'neck', 'head',
  'earL', 'earR', 'hairL', 'hairR', 'ribbon',
  'upperArmL', 'lowerArmL', 'handL', 'upperArmR', 'lowerArmR', 'handR',
  'tail1', 'tail2', 'tail3', 'tail4', 'tail5',
]
const NB = BONE_NAMES.length
const BONE_INDEX = Object.fromEntries(BONE_NAMES.map((n, i) => [n, i]))

// 模型姿态约定（three 模型空间：+X 角色左手 / 屏幕右，+Y 上，+Z 面向观众）：
//   rx 绕 +X：正值低头前倾；ry 绕 +Y：正值脸转向 +X；rz 绕 +Z：正值左臂侧举、头顶倾向 -X
const AX = new THREE.Vector3(1, 0, 0)
const AY = new THREE.Vector3(0, 1, 0)
const AZ = new THREE.Vector3(0, 0, 1)

// =====================================================================
// 动作转盘数据与扇区几何（逻辑尺寸 268×268，移动端整体缩放）
// =====================================================================
const WHEEL_SIZE = 268
const WHEEL_C = WHEEL_SIZE / 2
const WHEEL_R = 124
const WHEEL_R0 = 46
const WHEEL_GAP = 5.2

const ACTIONS = [
  { id: 'wave', label: '招手', caption: '挥挥手，你好呀～', icon: Hand },
  { id: 'smile', label: '微笑', caption: '嘿嘿，心情不错～', icon: Smile },
  { id: 'spin', label: '转圈', caption: '转个圈圈～', icon: RotateCw },
  { id: 'jump', label: '蹦跳', caption: '蹦蹦跳跳！', icon: ArrowUpFromLine },
  { id: 'tilt', label: '卖萌', caption: '歪头看着你～', icon: Heart },
]

function polar(r, deg) {
  const a = deg * D
  return [WHEEL_C + r * Math.cos(a), WHEEL_C + r * Math.sin(a)]
}

function buildWheelGeometry() {
  const SEG = 12
  ACTIONS.forEach((a, i) => {
    const mid = -90 + i * 72
    const span = 72 - WHEEL_GAP
    const a0 = mid - span / 2
    const a1 = mid + span / 2
    a.mid = mid
    const pts = []
    for (let k = 0; k <= SEG; k++) pts.push(polar(WHEEL_R, a0 + (span * k) / SEG))
    for (let k = SEG; k >= 0; k--) pts.push(polar(WHEEL_R0, a0 + (span * k) / SEG))
    a.clip = `polygon(${pts.map((p) => `${p[0].toFixed(2)}px ${p[1].toFixed(2)}px`).join(', ')})`
    const [ox0, oy0] = polar(WHEEL_R, a0)
    const [ox1, oy1] = polar(WHEEL_R, a1)
    const [ix1, iy1] = polar(WHEEL_R0, a1)
    const [ix0, iy0] = polar(WHEEL_R0, a0)
    a.rim = `M${ox0.toFixed(2)} ${oy0.toFixed(2)} A${WHEEL_R} ${WHEEL_R} 0 0 1 ${ox1.toFixed(2)} ${oy1.toFixed(2)} ` +
      `L${ix1.toFixed(2)} ${iy1.toFixed(2)} A${WHEEL_R0} ${WHEEL_R0} 0 0 0 ${ix0.toFixed(2)} ${iy0.toFixed(2)} Z`
    const rm = (WHEEL_R + WHEEL_R0) / 2 - 1
    const rad = mid * D
    a.mx = WHEEL_C + Math.cos(rad) * rm
    a.my = WHEEL_C + Math.sin(rad) * rm
  })
}
buildWheelGeometry()

// =====================================================================
// three.js 场景变量
// =====================================================================
let scene, camera, renderer
let modelRoot = null       // 垂直位移（起跳/呼吸起伏）
let squashGroup = null     // 挤压拉伸
let spinGroup = null       // 拖拽旋转 + 转圈偏航
let mixerRoot = null       // gltf.scene
let camFit = null
let shadowMesh = null
let shadowMat = null
let resizeObserver = null
let viewObserver = null
let animationId = null
let disposed = false
let isActive = true
let canvasHandlers = null
let debugApi = null
let modelReady = false

// 骨骼 / 形态键
const rests = {}           // name -> { node, rest, B, conjB }
const morphEyes = []       // { mesh, index }
const morphMouth = []      // { mesh, index }

// 交互状态
let isDragging = false
let isHovering = false
let dragDistance = 0
let dragStartTime = 0
let lastPointer = { x: 0, y: 0 }
let targetRotation = 0
let currentRotation = 0
let rotationVelocity = 0
let pointerTargetX = 0
let pointerTargetY = 0
let lookTargetX = 0
let lookTargetY = 0
let lookX = 0
let lookY = 0
let wheelEnv = 0

// 时间与程序动画状态
let time = 0
let previousFrameTime = 0
let blinkActive = false
let blinkTimer = 0
let blinkCountdown = 1.6
let blinkValue = 0
let doubleBlink = false
let earTwitchTimer = 3.6
let earTwitchT = -1
let earTwitchValue = 0

// 动作层
const actionLayers = []
let activeLayer = null
let captionTimer = 0

// =====================================================================
// 姿态缓冲与层
// =====================================================================
function makeOut() {
  return {
    b: new Float32Array(NB * 3),
    ex: { rootY: 0, yaw: 0, smile: 0, blink: 0, autoBlink: 0, suppress: 0, stretch: 0 },
    reset() {
      this.b.fill(0)
      const e = this.ex
      e.rootY = 0; e.yaw = 0; e.smile = 0; e.blink = 0; e.autoBlink = 0; e.suppress = 0; e.stretch = 0
    },
    add(name, rx, ry, rz) {
      const i = BONE_INDEX[name]
      if (i === undefined) return
      const o = i * 3
      this.b[o] += rx
      this.b[o + 1] += ry
      this.b[o + 2] += rz
    },
  }
}

const accOut = makeOut()
const idleLayer = { id: 'idle', out: makeOut(), sampleFn: sampleIdle, weight: 1, t: 0, fading: false }

function accumInto(acc, out, w) {
  const ab = acc.b, ob = out.b
  for (let i = 0; i < ab.length; i++) ab[i] += ob[i] * w
  const ae = acc.ex, oe = out.ex
  ae.rootY += oe.rootY * w
  ae.yaw += oe.yaw * w
  ae.smile += oe.smile * w
  ae.blink += oe.blink * w
  ae.autoBlink += oe.autoBlink * w
  ae.suppress += oe.suppress * w
  ae.stretch += oe.stretch * w
}

// =====================================================================
// 数学小工具
// =====================================================================
function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v
}
function smooth01(x) {
  x = clamp(x, 0, 1)
  return x * x * (3 - 2 * x)
}
function envInOut(t, rise, holdEnd, fall) {
  if (t <= 0 || t >= holdEnd + fall) return 0
  return smooth01(t / rise) * (1 - smooth01((t - holdEnd) / fall))
}
function pulse(t, t0, dur) {
  const p = (t - t0) / dur
  if (p <= 0 || p >= 1) return 0
  if (p < 0.38) return smooth01(p / 0.38)
  if (p < 0.52) return 1
  return 1 - smooth01((p - 0.52) / 0.48)
}
function hopArc(t, t0, dur) {
  const p = (t - t0) / dur
  return p > 0 && p < 1 ? 4 * p * (1 - p) : 0
}
function easeInOutCubic(x) {
  x = clamp(x, 0, 1)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}
// 吸气略快、呼气略慢的呼吸曲线（约 4 秒一个周期）
function breathingCurve(t) {
  const primary = Math.sin(t * 1.5)
  const secondary = Math.sin(t * 3.0 + 1.2) * 0.22
  return Math.pow(Math.abs((primary + 1) / 2), 0.7) * 2 - 1 + secondary * 0.15
}

// =====================================================================
// 常驻空闲层：呼吸、重心、视线跟随、眨眼、耳朵抖动、尾巴与头发摆动
// =====================================================================
function updateBlinkClock(dt) {
  if (!blinkActive) {
    blinkCountdown -= dt
    if (blinkCountdown > 0) {
      blinkValue = 0
      return
    }
    blinkActive = true
    blinkTimer = 0
  }
  blinkTimer += dt
  const p = blinkTimer / 0.17
  if (p >= 1) {
    blinkActive = false
    blinkTimer = 0
    blinkValue = 0
    if (doubleBlink) {
      doubleBlink = false
      blinkCountdown = 0.24
    } else {
      blinkCountdown = 2.4 + Math.random() * 3.2
      doubleBlink = Math.random() < 0.16
    }
    return
  }
  if (p < 0.38) blinkValue = smooth01(p / 0.38)
  else if (p < 0.52) blinkValue = 1
  else blinkValue = 1 - smooth01((p - 0.52) / 0.48)
}

function updateEarTwitch(dt) {
  if (earTwitchT < 0) {
    earTwitchTimer -= dt
    if (earTwitchTimer <= 0) earTwitchT = 0
    earTwitchValue = 0
    return
  }
  earTwitchT += dt
  const p = earTwitchT / 0.5
  if (p >= 1) {
    earTwitchT = -1
    earTwitchTimer = 4 + Math.random() * 5
    earTwitchValue = 0
    return
  }
  earTwitchValue = Math.sin(p * Math.PI * 4) * (1 - p) * (1 - p) * 0.16
}

function sampleIdle(t, dt, layer) {
  const o = layer.out
  o.reset()
  const m = MOTION
  const breath = breathingCurve(t)
  const weight = Math.sin(t * 0.62) * 0.65 + Math.sin(t * 0.37 + 1.4) * 0.35
  const excite = wheelEnv

  const br = breath * m
  // 腿脚与髋部刚性相连，重心起伏全部交给脊柱以上，脚掌保持贴地
  o.add('spine', br * 0.010, 0, weight * 0.020 * m + lookX * 0.03)
  o.add('chest', -br * 0.020, weight * 0.008 * m, weight * 0.010 * m)
  o.add('neck', br * 0.006, 0, -weight * 0.008 * m)
  o.add('head', br * 0.006, 0, weight * 0.012 * m)

  // 头部：慢摆 + 跟随指针 / 转盘悬停方向
  const slowYaw = Math.sin(t * 0.29) * 0.05 + Math.sin(t * 0.71 + 1.3) * 0.018
  const slowPitch = Math.sin(t * 0.37 + 0.6) * 0.022 + Math.sin(t * 0.83 + 2.0) * 0.008
  const slowRoll = Math.sin(t * 0.23 + 1.7) * 0.03
  const micro = Math.sin(t * 4.3 + 0.6) * 0.004 * m
  const yaw = slowYaw * m + lookX * 0.24
  const pitch = slowPitch * m - lookY * 0.13
  const roll = slowRoll * m + micro
  o.add('neck', pitch * 0.32, yaw * 0.34, roll * 0.3)
  o.add('head', pitch * 0.85 + micro * 0.5, yaw * 0.9, roll)

  // 兽耳：轻微呼吸摆动 + 随机抖动 + 转盘打开时竖起
  updateEarTwitch(dt)
  const tw = earTwitchValue
  o.add('earL', -0.05 * excite, 0.02 * Math.sin(t * 2.1) * m + 0.10 * excite, 0.025 * Math.sin(t * 1.7) * m - 0.10 * excite - tw)
  o.add('earR', -0.05 * excite, -0.02 * Math.sin(t * 2.3) * m - 0.10 * excite, -0.025 * Math.sin(t * 1.9 + 0.5) * m + 0.10 * excite + tw * 0.75)

  // 手臂随呼吸轻摆；转盘打开时手臂略张开一点
  o.add('upperArmL', 0, -0.02 * br, -0.012 * br - 0.010 * weight * m + 0.03 * excite)
  o.add('upperArmR', 0, 0.02 * br, 0.012 * br + 0.010 * weight * m - 0.03 * excite)
  o.add('lowerArmL', -0.012 * br, 0, 0.02 * excite)
  o.add('lowerArmR', -0.012 * br, 0, -0.02 * excite)

  // 尾巴：沿骨链相位滞后的波动，兴奋时更快更大
  const tSpeed = 1 + excite * 0.35
  const tAmp = m * (1 + excite * 0.9)
  for (let k = 1; k <= 5; k++) {
    const ph = t * 1.9 * tSpeed - k * 0.55
    o.add('tail' + k, 0, Math.sin(ph) * (0.045 + k * 0.020) * tAmp, Math.sin(ph * 0.7 + 1.0) * 0.012 * k * m)
  }

  // 头发 / 丝带 / 裙摆的次级摆动
  const lag = Math.sin(t * 1.1 - 1.0) * m
  o.add('hairL', 0, lag * 0.028, 0.018 * Math.sin(t * 0.9 + 0.4) * m + 0.02 * br)
  o.add('hairR', 0, lag * 0.028, -0.018 * Math.sin(t * 0.9 + 0.7) * m - 0.02 * br)
  o.add('ribbon', -0.05 + Math.sin(t * 1.6) * 0.04 * m + 0.05 * excite, 0, Math.sin(t * 1.1 + 0.5) * 0.035 * m + 0.03 * excite)
  o.add('skirt', 0, Math.sin(t * 0.62 + 0.4) * 0.035 * m, weight * 0.015 * m)

  updateBlinkClock(dt)
  o.ex.autoBlink = blinkValue
  o.ex.rootY = br * 0.0035 + Math.sin(t * 1.1) * 0.0015 * m + excite * 0.004 * Math.abs(Math.sin(t * 3.4))
}

// =====================================================================
// 五个动作（姿态角均经 Blender 姿态预览校准）
// =====================================================================
// 招手手型：静止时手指方向 (-0.81,0.02,0.58)、手背法线 (0.48,0.60,0.65)，
// 抬臂（Rx-10° Ry-0.22 Rz60°）+ 屈肘（Rz132°）后要让手指竖直向上、掌心朝向镜头，
// 手骨需补的局部旋转 R_h = P⁻¹ · Rz(θ) · W0（θ 为模型空间里的手腕左右摆动角）
const WAVE_HAND_W0 = new THREE.Quaternion(0.649479, -0.616621, -0.016137, -0.44463).normalize()
const WAVE_HAND_PINV = new THREE.Quaternion(0.099706, -0.097586, -0.983749, -0.113017).normalize()
const _waveQ = new THREE.Quaternion()
const _waveQz = new THREE.Quaternion()
const _waveQid = new THREE.Quaternion()
const _waveEuler = new THREE.Euler()
function waveHandEuler(E, theta) {
  _waveQz.setFromAxisAngle(AZ, theta)
  _waveQ.copy(_waveQz).multiply(WAVE_HAND_W0).premultiply(WAVE_HAND_PINV)
  if (_waveQ.w < 0) _waveQ.set(-_waveQ.x, -_waveQ.y, -_waveQ.z, -_waveQ.w)
  if (E < 0.999) _waveQ.slerpQuaternions(_waveQid, _waveQ, E)
  _waveEuler.setFromQuaternion(_waveQ, 'XYZ')
  return [_waveEuler.x, _waveEuler.y, _waveEuler.z]
}

// 招手：左臂（画面右侧）抬起、前臂与手腕滞后摆动，头轻歪、尾巴加速摇摆
function sampleWave(t, dt, layer) {
  const o = layer.out
  o.reset()
  const E = envInOut(t, 0.45, 3.5, 0.7)
  if (E <= 0) { o.ex.suppress = 0.5; return }
  const ph = Math.max(0, t - 0.42) * 6.6
  const sw = Math.sin(ph) * E

  o.add('upperArmL', -10 * D * E, -0.22 * E, 60 * D * E)
  o.add('lowerArmL', 0, 0, 132 * D * E + 0.10 * sw)
  const [hrx, hry, hrz] = waveHandEuler(E, 0.30 * sw)
  o.add('handL', hrx, hry, hrz)
  o.add('upperArmR', 0, 0.05 * E, -6 * D * E)
  o.add('lowerArmR', -0.10 * E, 0, -0.06 * E)
  o.add('spine', 0, -5 * D * E, 0.03 * sw)
  o.add('chest', -0.02 * E, 0, 0)
  o.add('neck', 0, 0, 0.04 * E)
  o.add('head', -0.04 * E, 0.03 * E, 7 * D * E + 0.02 * sw)
  o.add('earL', 0, 0.05 * sw, -8 * D * E + 0.05 * sw)
  o.add('earR', 0, 0.05 * sw, 8 * D * E + 0.05 * sw)
  for (let k = 1; k <= 5; k++) {
    o.add('tail' + k, 0, 0.15 * E * Math.sin(t * 5.6 - k * 0.5), 0)
  }
  o.ex.smile = 0.6 * E
  o.ex.suppress = 0.7 * E
  o.ex.rootY = 0.007 * E * (0.5 - 0.5 * Math.cos(ph))
}

// 微笑：头轻歪、双手在身前轻拢、身体小幅左右晃、嘴角上扬
function sampleSmile(t, dt, layer) {
  const o = layer.out
  o.reset()
  const E = envInOut(t, 0.45, 2.7, 0.65)
  if (E <= 0) { o.ex.suppress = 0.5; return }
  const sway = Math.sin(t * 2.1) * E

  o.add('spine', 0, 0.02 * E, 4 * D * E + 0.03 * sway)
  o.add('chest', -3 * D * E, 0, 0.02 * sway)
  o.add('neck', 0.03 * E, 0, -0.05 * E)
  o.add('head', 5 * D * E, 2 * D * E, -10 * D * E + 0.035 * sway)
  o.add('earL', 0, 14 * D * E + 0.07 * sway, -4 * D * E)
  o.add('earR', 0, -14 * D * E - 0.07 * sway, 4 * D * E)
  o.add('upperArmL', 0, -0.10 * E, 12 * D * E)
  o.add('upperArmR', 0, 0.10 * E, -12 * D * E)
  o.add('lowerArmL', -25 * D * E, -0.25 * E, 0.10 * E)
  o.add('lowerArmR', -25 * D * E, 0.25 * E, -0.10 * E)
  o.add('handL', 0, 0, 0.20 * E)
  o.add('handR', 0, 0, -0.20 * E)
  for (let k = 1; k <= 5; k++) {
    o.add('tail' + k, 0, 0.10 * E * Math.sin(t * 3.6 - k * 0.6), 0)
  }
  o.ex.smile = 0.9 * E
  o.ex.blink = 0.28 * E
  o.ex.suppress = 0.95 * E
  o.ex.rootY = -0.004 * E + 0.007 * E * Math.pow(Math.abs(Math.sin(t * 2.0)), 2)
}

// 转圈：下蹲蓄力 → 偏航整整一圈（头发/裙摆/尾巴滞后甩动、双臂张开）→ 落地缓冲
const SPIN_START = 0.34
const SPIN_DUR = 1.45
function sampleSpin(t, dt, layer) {
  const o = layer.out
  o.reset()
  const p = clamp((t - SPIN_START) / SPIN_DUR, 0, 1)
  o.ex.yaw = Math.PI * 2 * easeInOutCubic(p)
  const air = Math.sin(Math.PI * p)
  const vel = Math.sin(Math.PI * clamp(p, 0, 1)) * (p > 0 && p < 1 ? 1 : 0)
  const open = smooth01(p / 0.22) * (1 - smooth01((p - 0.76) / 0.24))
  const antic = smooth01((t - 0.04) / 0.24) * (1 - smooth01((t - 0.30) / 0.10))
  const land = smooth01((t - (SPIN_START + SPIN_DUR - 0.06)) / 0.16) * (1 - smooth01((t - (SPIN_START + SPIN_DUR + 0.08)) / 0.40))

  o.add('upperArmL', 0, -0.10 * open, 27 * D * open + 0.08 * air)
  o.add('upperArmR', 0, 0.10 * open, -27 * D * open - 0.08 * air)
  o.add('lowerArmL', 0, 0, -6 * D * open)
  o.add('lowerArmR', 0, 0, 6 * D * open)
  o.add('handL', 0, 0, 12 * D * open)
  o.add('handR', 0, 0, -12 * D * open)

  o.add('spine', -0.05 * air, -0.16 * antic, 0.10 * antic)
  o.add('chest', -0.03 * air, -0.06 * antic, 0)
  o.add('head', -0.06 * air, 0.10 * vel, 0.05 * air)
  o.add('earL', 0, 0, -0.16 * air - 0.22 * vel)
  o.add('earR', 0, 0, 0.16 * air + 0.22 * vel)

  // 惯性滞后：身体向 +Y 旋转时，头发 / 裙摆 / 尾巴反向拖拽
  o.add('skirt', 0, -0.30 * vel + 0.12 * antic, 0)
  o.add('hairL', 0, -0.36 * vel + 0.10 * antic, -0.16 * air - 0.08 * antic)
  o.add('hairR', 0, -0.36 * vel + 0.10 * antic, 0.16 * air + 0.08 * antic)
  o.add('tail1', -0.12 * air, -0.55 * vel + 0.18 * antic, 0)
  o.add('tail2', -0.08 * air, -0.36 * vel + 0.10 * antic, 0)
  o.add('tail3', 0, -0.22 * vel, 0)
  o.add('tail4', 0, -0.12 * vel, 0)
  o.add('tail5', 0, -0.06 * vel, 0)
  o.add('ribbon', -0.20 * air, -0.30 * vel, 0)

  o.ex.rootY = 0.055 * air - 0.036 * antic - 0.030 * land
  o.ex.stretch = 0.035 * air - 0.040 * (antic + land)
  o.ex.smile = 0.55 * Math.max(air, antic * 0.5)
  o.ex.suppress = 0.8 * air
}

// 蹦跳：两次连跳（蓄力下蹲 → 腾空展臂 → 落地挤压），落地时头发/尾巴/丝带甩动
function sampleJump(t, dt, layer) {
  const o = layer.out
  o.reset()
  const a1 = hopArc(t, 0.34, 0.62)
  const a2 = hopArc(t, 1.22, 0.50)
  const air = Math.max(a1, a2)
  const airH = 0.15 * a1 + 0.095 * a2
  const c1 = smooth01((t - 0.05) / 0.16) * (1 - smooth01((t - 0.28) / 0.10))
  const c2 = smooth01((t - 0.93) / 0.08) * (1 - smooth01((t - 1.01) / 0.14))
  const c3 = smooth01((t - 1.02) / 0.11) * (1 - smooth01((t - 1.17) / 0.09))
  const c4 = smooth01((t - 1.69) / 0.08) * (1 - smooth01((t - 1.77) / 0.14))
  const crouch = c1 + c3
  const land = c2 + c4
  const up1 = smooth01((t - 0.28) / 0.26) * (1 - smooth01((t - 0.84) / 0.22))
  const up2 = smooth01((t - 1.16) / 0.18) * (1 - smooth01((t - 1.60) / 0.22))
  const armUp = Math.max(up1, up2 * 0.86)
  const wob = Math.sin(t * 13) * air

  o.add('upperArmL', -0.14 * armUp, -0.30 * armUp, 125 * D * armUp + 0.10 * wob)
  o.add('upperArmR', -0.14 * armUp, 0.30 * armUp, -125 * D * armUp - 0.10 * wob)
  o.add('lowerArmL', 0, 0, 20 * D * armUp - 0.25 * crouch)
  o.add('lowerArmR', 0, 0, -20 * D * armUp + 0.25 * crouch)
  o.add('handL', 0, 0, 60 * D * armUp + 0.12 * wob)
  o.add('handR', 0, 0, -60 * D * armUp - 0.12 * wob)

  o.add('spine', 0.06 * crouch - 0.05 * air, 0, 0.03 * Math.sin(t * 3.1) * air)
  o.add('chest', 0.04 * crouch - 0.06 * air, 0, 0)
  o.add('head', -10 * D * armUp + 0.07 * land + 0.04 * crouch, 0, 0.03 * Math.sin(t * 3.1) * air)
  o.add('earL', -15 * D * air + 0.26 * land, 0, -0.10 * air - 0.14 * land)
  o.add('earR', -15 * D * air + 0.26 * land, 0, 0.10 * air + 0.14 * land)

  o.add('tail1', -18 * D * air + 0.22 * land, 0, 0)
  o.add('tail2', -18 * D * air + 0.16 * land, 0, 0)
  o.add('tail3', -12 * D * air + 0.10 * land, 0, 0)
  o.add('tail4', -0.10 * air, 0, 0)
  for (let k = 1; k <= 5; k++) {
    o.add('tail' + k, 0, 0.10 * air * Math.sin(t * 9 - k * 0.6), 0)
  }
  o.add('ribbon', -0.25 * air + 0.14 * land, 0, 0.05 * wob)
  o.add('hairL', 0.10 * air - 0.06 * land, 0, -0.10 * air + 0.06 * land)
  o.add('hairR', 0.10 * air - 0.06 * land, 0, 0.10 * air - 0.06 * land)
  o.add('skirt', 0, 0, 0)

  o.ex.rootY = airH - 0.042 * crouch - 0.030 * land
  o.ex.stretch = 0.055 * air - 0.055 * (crouch + land)
  o.ex.smile = 0.75 * Math.max(armUp, 0.25 * air)
  o.ex.blink = 0.35 * air
  o.ex.suppress = 0.85 * air
}

// 卖萌：大幅歪头 + 双手在身前交握 + 耳朵一高一低 + 连眨两次眼
function sampleTilt(t, dt, layer) {
  const o = layer.out
  o.reset()
  const E = envInOut(t, 0.42, 2.7, 0.7)
  if (E <= 0) { o.ex.suppress = 0.5; return }
  const sp = Math.sin((t - 0.42) * 6.4) * Math.exp(-Math.max(0, t - 0.42) * 2.2) * E
  const sway = Math.sin(t * 2.4) * E

  o.add('spine', 0, 0.05 * E, -6 * D * E + 0.03 * sway)
  o.add('chest', 0, 0, -0.08 * E)
  o.add('neck', 0.02 * E, -0.05 * E, -0.10 * E)
  o.add('head', 5 * D * E, -6 * D * E, -16 * D * E + 0.05 * sp)
  o.add('earL', 0, 10 * D * E + 0.08 * sp, -18 * D * E + 0.05 * sp)
  o.add('earR', 0, -8 * D * E - 0.08 * sp, 4 * D * E + 0.03 * sp)

  o.add('upperArmL', 0, -0.30 * E, -0.10 * E)
  o.add('upperArmR', 0, 0.30 * E, 0.10 * E)
  o.add('lowerArmL', -0.35 * E, -0.45 * E, -0.35 * E)
  o.add('lowerArmR', -0.35 * E, 0.45 * E, 0.35 * E)
  o.add('handL', 0, 0, 0.25 * E)
  o.add('handR', 0, 0, -0.25 * E)

  o.add('ribbon', -12 * D * E + 0.05 * sp, 0, 0.04 * sp)
  o.add('skirt', 0, 0.10 * sp, 0)
  o.add('hairL', 0, 0, 0.05 * sp)
  o.add('hairR', 0, 0, 0.05 * sp)
  for (let k = 1; k <= 5; k++) {
    o.add('tail' + k, 0, 0.08 * E * Math.sin(t * 4.2 - k * 0.6), 0)
  }

  const bl = pulse(t, 0.62, 0.2) + pulse(t, 0.94, 0.22)
  o.ex.blink = Math.min(1, bl)
  o.ex.suppress = 0.95 * E
  o.ex.smile = 0.8 * E
  o.ex.rootY = 0.008 * E * Math.abs(Math.sin(t * 2.2)) - 0.005 * E
}

const ACTION_DEFS = {
  wave: { duration: 4.2, fadeIn: 0.25, fadeOut: 0.35, sample: sampleWave, spin: false, caption: '挥挥手，你好呀～' },
  smile: { duration: 3.4, fadeIn: 0.30, fadeOut: 0.40, sample: sampleSmile, spin: false, caption: '嘿嘿，心情不错～' },
  spin: { duration: 2.75, fadeIn: 0.12, fadeOut: 0.20, sample: sampleSpin, spin: true, caption: '转个圈圈～' },
  jump: { duration: 2.9, fadeIn: 0.18, fadeOut: 0.30, sample: sampleJump, spin: false, caption: '蹦蹦跳跳！' },
  tilt: { duration: 3.4, fadeIn: 0.28, fadeOut: 0.40, sample: sampleTilt, spin: false, caption: '歪头看着你～' },
}

// =====================================================================
// 动作播放 / 转盘开关
// =====================================================================
function playAction(id) {
  const def = ACTION_DEFS[id]
  if (!def || !modelReady) return false
  for (const L of actionLayers) {
    if (!L.fading) {
      // 打断进行中的转圈：把当前偏航角结算进基础旋转，避免倒转回正
      if (L.spin) {
        const yaw = L.out.ex.yaw
        targetRotation += yaw
        currentRotation += yaw
        L.spin = false
        L.out.ex.yaw = 0
      }
      L.fading = true
    }
  }
  const layer = {
    id,
    out: makeOut(),
    sampleFn: def.sample,
    t: 0,
    weight: 0,
    fading: false,
    spin: !!def.spin,
    fadeIn: def.fadeIn,
    fadeOut: def.fadeOut,
    duration: def.duration,
  }
  actionLayers.push(layer)
  activeLayer = layer
  activeId.value = id
  caption.value = `${def.caption}`
  clearTimeout(captionTimer)
  captionTimer = window.setTimeout(() => {
    if (caption.value === def.caption) caption.value = ''
  }, Math.max(900, def.duration * 1000 - 650))
  return true
}

function updateActionLayers(dt) {
  for (let i = actionLayers.length - 1; i >= 0; i--) {
    const L = actionLayers[i]
    L.t += dt
    if (L.fading) {
      L.weight = Math.max(0, L.weight - dt / 0.24)
      if (L.weight <= 0) {
        L.out.reset()
        actionLayers.splice(i, 1)
      }
    } else {
      const inW = smooth01(L.t / L.fadeIn)
      const outW = smooth01((L.duration - L.t) / L.fadeOut)
      L.weight = Math.min(inW, outW)
      if (L.t >= L.duration) {
        actionLayers.splice(i, 1)
        if (activeLayer === L) {
          activeLayer = null
          activeId.value = ''
        }
      }
    }
  }
}

function openWheel() {
  if (wheelOpen.value || !modelReady) return
  wheelOpen.value = true
  hoverIndex.value = -1
}

function closeWheel() {
  if (!wheelOpen.value) return
  wheelOpen.value = false
  hoverIndex.value = -1
  const el = wheelEl.value
  if (el && document.activeElement && el.contains(document.activeElement)) {
    document.activeElement.blur()
  }
}

function toggleWheel() {
  if (wheelOpen.value) closeWheel()
  else {
    openWheel()
    nextTick(() => {
      const first = wheelEl.value && wheelEl.value.querySelector('.sector')
      if (first && document.activeElement === container.value) first.focus()
    })
  }
}

function onSectorEnter(i) {
  hoverIndex.value = i
}
function onSectorLeave(i) {
  if (hoverIndex.value === i) hoverIndex.value = -1
}

function chooseAction(id) {
  closeWheel()
  playAction(id)
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    if (wheelOpen.value) {
      e.stopPropagation()
      closeWheel()
    }
    return
  }
  if (e.key === 'Enter' || e.key === ' ') {
    if (e.target === container.value) {
      e.preventDefault()
      toggleWheel()
    }
  }
}

function onWindowPointerDown(e) {
  if (!wheelOpen.value) return
  const el = wheelEl.value
  if (el && el.contains(e.target)) return
  closeWheel()
}

// =====================================================================
// three.js 场景初始化
// =====================================================================
onMounted(() => {
  initScene()
  loadModel()
  setupCanvasControls()
  setupResizeObserver()
  window.addEventListener('pointerdown', onWindowPointerDown, true)
  previousFrameTime = 0
  animationId = requestAnimationFrame(animate)
})

onBeforeUnmount(() => {
  disposed = true
  if (animationId) cancelAnimationFrame(animationId)
  animationId = null
  clearTimeout(captionTimer)
  window.removeEventListener('pointerdown', onWindowPointerDown, true)
  if (resizeObserver) resizeObserver.disconnect()
  resizeObserver = null
  if (viewObserver) viewObserver.disconnect()
  viewObserver = null
  removeCanvasControls()
  removeDebugApi()
  if (modelRoot && scene) {
    scene.remove(modelRoot)
    modelRoot.traverse((obj) => {
      if (obj.isMesh) {
        obj.geometry && obj.geometry.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((mat) => {
          if (!mat) return
          if (mat.map) mat.map.dispose()
          mat.dispose()
        })
      }
    })
    modelRoot = null
  }
  if (mixerRoot) mixerRoot = null
  if (shadowMesh && scene) {
    scene.remove(shadowMesh)
    shadowMesh.geometry.dispose()
    shadowMat && shadowMat.map && shadowMat.map.dispose()
    shadowMat && shadowMat.dispose()
    shadowMesh = null
    shadowMat = null
  }
  if (renderer) {
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
    renderer = null
  }
  scene = null
  camera = null
  modelReady = false
  for (const k of Object.keys(rests)) delete rests[k]
  morphEyes.length = 0
  morphMouth.length = 0
  actionLayers.length = 0
  activeLayer = null
})

function initScene() {
  scene = new THREE.Scene()

  camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.2, 20)
  camera.position.set(0, 0.8, 3.2)

  renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.setSize(200, 200)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.enabled = false
  if (container.value) container.value.appendChild(renderer.domElement)

  // 柔和棚拍光：半球环境光 + 主光 + 冷色补光 + 逆光轮廓光
  scene.add(new THREE.HemisphereLight(0xfff6ee, 0x8f9bb8, 1.15))

  const keyLight = new THREE.DirectionalLight(0xfff8f0, 2.1)
  keyLight.position.set(1.2, 2.4, 3.2)
  scene.add(keyLight)

  const fillLight = new THREE.DirectionalLight(0xcfe0ff, 0.75)
  fillLight.position.set(-2.0, 1.0, 1.8)
  scene.add(fillLight)

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.3)
  rimLight.position.set(-0.6, 1.8, -2.6)
  scene.add(rimLight)
}

function setupResizeObserver() {
  if (!container.value) return
  resizeObserver = new ResizeObserver(() => updateRendererSize())
  resizeObserver.observe(container.value)
  // 离开视口时暂停渲染，滚回页脚再恢复
  if ('IntersectionObserver' in window) {
    viewObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isActive = entry.isIntersecting
        previousFrameTime = 0
      })
    }, { rootMargin: '120px 0px' })
    viewObserver.observe(container.value)
  }
}

function updateRendererSize() {
  if (!container.value || !renderer || !camera) return
  const rect = container.value.getBoundingClientRect()
  const w = Math.max(1, Math.round(rect.width))
  const h = Math.max(1, Math.round(rect.height))
  renderer.setSize(w, h)
  camera.aspect = w / h
  if (camFit) fitCamera(camFit)
  camera.updateProjectionMatrix()
}

// =====================================================================
// 模型加载
// =====================================================================
function loadModel() {
  const loader = new GLTFLoader()
  preloadVrmModel()
    .then((buffer) => {
      if (disposed) return
      try {
        loader.parse(buffer, '', (gltf) => {
          if (disposed) return
          try {
            handleModelLoaded(gltf)
          } catch (err) {
            handleModelError(err)
          }
        }, handleModelError)
      } catch (err) {
        handleModelError(err)
      }
    })
    .catch((err) => {
      if (disposed) return
      handleModelError(err)
    })
}

function handleModelLoaded(gltf) {
  mixerRoot = gltf.scene
  mixerRoot.updateMatrixWorld(true)

  // 层级：modelRoot(升降) → squashGroup(挤压拉伸) → spinGroup(拖拽旋转 + 转圈偏航) → gltf.scene
  modelRoot = new THREE.Group()
  squashGroup = new THREE.Group()
  spinGroup = new THREE.Group()
  modelRoot.add(squashGroup)
  squashGroup.add(spinGroup)
  spinGroup.add(mixerRoot)
  scene.add(modelRoot)

  // 收集骨骼静止姿态（模型空间四元数），供世界轴旋转换算
  mixerRoot.traverse((obj) => {
    if (obj.isBone && BONE_NAMES.includes(obj.name)) {
      const B = new THREE.Quaternion()
      obj.getWorldQuaternion(B)
      rests[obj.name] = {
        node: obj,
        rest: obj.quaternion.clone(),
        B,
        conjB: B.clone().invert(),
      }
    }
    if (obj.isSkinnedMesh) {
      obj.frustumCulled = false
      const dict = obj.morphTargetDictionary
      if (dict) {
        if (dict.blink !== undefined) morphEyes.push({ mesh: obj, index: dict.blink })
        if (dict.smile !== undefined) morphMouth.push({ mesh: obj, index: dict.smile })
      }
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((mat) => {
        if (!mat) return
        if ('roughness' in mat) mat.roughness = Math.max(mat.roughness, 0.82)
        if ('metalness' in mat) mat.metalness = 0
      })
    }
  })

  // 按真实包围盒取景（预留起跳头部空间与底部空气）
  const box = new THREE.Box3()
  mixerRoot.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox()
      if (obj.geometry.boundingBox) box.union(obj.geometry.boundingBox)
    }
  })
  if (box.isEmpty()) box.set(new THREE.Vector3(-0.34, 0, -0.34), new THREE.Vector3(0.34, 1.46, 0.34))
  camFit = {
    top: box.max.y + 0.15,
    bottom: box.min.y - 0.03,
    centerX: (box.min.x + box.max.x) / 2,
    halfWidth: Math.max(Math.abs(box.min.x), Math.abs(box.max.x)) + 0.06,
  }

  // 脚下软阴影
  const cvs = document.createElement('canvas')
  cvs.width = cvs.height = 128
  const ctx = cvs.getContext('2d')
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(22, 26, 42, 0.62)')
  grad.addColorStop(0.5, 'rgba(22, 26, 42, 0.30)')
  grad.addColorStop(1, 'rgba(22, 26, 42, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  shadowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(cvs),
    transparent: true,
    depthWrite: false,
    opacity: 0.36,
    toneMapped: false,
  })
  shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), shadowMat)
  shadowMesh.rotation.x = -Math.PI / 2
  shadowMesh.position.set(0.01, box.min.y + 0.004, 0.03)
  scene.add(shadowMesh)

  updateRendererSize()

  // 初始化状态
  pointerTargetX = 0
  pointerTargetY = 0
  lookTargetX = 0
  lookTargetY = 0
  lookX = 0
  lookY = 0
  rotationVelocity = 0
  targetRotation = 0
  currentRotation = 0
  blinkCountdown = 1.2 + Math.random() * 1.8
  earTwitchTimer = 3 + Math.random() * 2.5
  modelReady = true

  evaluateFrame(0)
  renderer.render(scene, camera)
  loading.value = false
  setupDebugApi()
}

function fitCamera(fit) {
  const halfHeight = (fit.top - fit.bottom) / 2
  const centerY = (fit.top + fit.bottom) / 2
  const halfFovTan = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV) / 2)
  const aspect = camera.aspect || 1
  const fitDistance = Math.max(halfHeight / halfFovTan, fit.halfWidth / (halfFovTan * aspect))
  const distance = fitDistance * 1.02
  camera.position.set(fit.centerX, centerY, distance)
  camera.lookAt(fit.centerX, centerY, 0)
  camera.near = Math.max(0.2, distance - 1.6)
  camera.far = distance + 4
}

function handleModelError(err) {
  if (disposed) return
  loading.value = false
  error.value = '角色模型加载失败，请刷新重试'
  if (import.meta.env.DEV) {
    console.warn('[VRoidViewer] 模型加载失败', err)
  }
}

// =====================================================================
// 指针交互：拖拽旋转 / 轻点开转盘 / 悬停视线跟随
// =====================================================================
function setupCanvasControls() {
  const canvas = renderer.domElement
  canvas.style.touchAction = 'none'
  canvasHandlers = {
    pointerdown: (e) => {
      if (wheelOpen.value) return
      if (e.pointerType === 'mouse' && e.button !== 0) return
      isDragging = true
      dragDistance = 0
      dragStartTime = performance.now()
      rotationVelocity = 0
      lastPointer = { x: e.clientX, y: e.clientY }
      try { canvas.setPointerCapture(e.pointerId) } catch (_) { /* noop */ }
    },
    pointermove: (e) => {
      if (!modelReady) return
      if (isDragging) {
        const dx = e.clientX - lastPointer.x
        const dy = e.clientY - lastPointer.y
        dragDistance += Math.abs(dx) + Math.abs(dy)
        rotationVelocity = dx * 0.007
        targetRotation += rotationVelocity
        lastPointer = { x: e.clientX, y: e.clientY }
      } else if (e.pointerType === 'mouse') {
        const r = canvas.getBoundingClientRect()
        if (r.width <= 0 || r.height <= 0) return
        pointerTargetX = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1)
        pointerTargetY = clamp(-(e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1)
      }
    },
    pointerup: (e) => {
      if (!isDragging) return
      isDragging = false
      try { canvas.releasePointerCapture(e.pointerId) } catch (_) { /* noop */ }
      if (dragDistance < 7 && performance.now() - dragStartTime < 500) {
        toggleWheel()
      }
    },
    pointercancel: () => { isDragging = false },
    pointerenter: (e) => { if (e.pointerType === 'mouse') isHovering = true },
    pointerleave: () => {
      isDragging = false
      isHovering = false
      pointerTargetX = 0
      pointerTargetY = 0
    },
  }
  Object.entries(canvasHandlers).forEach(([evt, fn]) => canvas.addEventListener(evt, fn))
}

function removeCanvasControls() {
  if (!canvasHandlers || !renderer) {
    canvasHandlers = null
    return
  }
  const canvas = renderer.domElement
  Object.entries(canvasHandlers).forEach(([evt, fn]) => canvas.removeEventListener(evt, fn))
  canvasHandlers = null
}

// =====================================================================
// 每帧姿态求值
// =====================================================================
const _qx = new THREE.Quaternion()
const _qy = new THREE.Quaternion()
const _qz = new THREE.Quaternion()
const _qR = new THREE.Quaternion()
const _qL = new THREE.Quaternion()

function updateLookTargets(dt) {
  if (wheelOpen.value) {
    const hi = hoverIndex.value
    if (hi >= 0) {
      const a = ACTIONS[hi].mid * D
      lookTargetX = clamp(Math.cos(a) * 0.95, -1, 1)
      lookTargetY = clamp(-Math.sin(a) * 0.85 + 0.12, -1, 1)
    } else {
      lookTargetX = 0
      lookTargetY = 0.12
    }
  } else {
    lookTargetX = pointerTargetX
    lookTargetY = pointerTargetY
  }
  const k = dt > 0 ? 1 - Math.exp(-9 * dt) : 0
  lookX += (lookTargetX - lookX) * k
  lookY += (lookTargetY - lookY) * k
  wheelEnv += ((wheelOpen.value ? 1 : 0) - wheelEnv) * (dt > 0 ? 1 - Math.exp(-8 * dt) : 0)
}

function evaluateFrame(dt) {
  updateLookTargets(dt)
  updateActionLayers(dt)

  idleLayer.sampleFn(time, dt, idleLayer)
  const acc = accOut
  acc.reset()
  accumInto(acc, idleLayer.out, 1)
  let spinYaw = 0
  for (const L of actionLayers) {
    L.sampleFn(L.t, dt, L)
    accumInto(acc, L.out, L.weight)
    if (L.spin && !L.fading) spinYaw += L.out.ex.yaw
  }

  // 拖拽旋转与惯性（松手后按 0.88/帧 衰减甩动）
  if (!isDragging && Math.abs(rotationVelocity) > 0.0004) {
    targetRotation += rotationVelocity * (dt * 60)
  }
  rotationVelocity *= Math.pow(0.88, dt * 60)
  if (Math.abs(rotationVelocity) < 0.0004) rotationVelocity = 0
  const rk = dt > 0 ? 1 - Math.exp(-6 * dt) : 1
  currentRotation += (targetRotation - currentRotation) * rk

  applyPose(acc)
  applyMorphs(acc)
  applyRoot(acc, spinYaw)
}

function applyPose(acc) {
  for (let i = 0; i < NB; i++) {
    const r = rests[BONE_NAMES[i]]
    if (!r) continue
    const rx = acc.b[i * 3]
    const ry = acc.b[i * 3 + 1]
    const rz = acc.b[i * 3 + 2]
    if (rx === 0 && ry === 0 && rz === 0) {
      r.node.quaternion.copy(r.rest)
      continue
    }
    // 模型空间旋转 R 换算成骨骼局部增量：L = B⁻¹ · R · B
    _qx.setFromAxisAngle(AX, rx)
    _qy.setFromAxisAngle(AY, ry)
    _qz.setFromAxisAngle(AZ, rz)
    _qR.copy(_qx).multiply(_qy).multiply(_qz)
    _qL.copy(r.conjB).multiply(_qR).multiply(r.B)
    r.node.quaternion.copy(r.rest).multiply(_qL)
  }
}

function applyMorphs(acc) {
  const smile = clamp(acc.ex.smile, 0, 1)
  const suppress = clamp(acc.ex.suppress, 0, 1)
  const blink = clamp(LID_REST + acc.ex.autoBlink * (1 - suppress) + acc.ex.blink, 0, 1)
  for (const m of morphEyes) {
    if (m.mesh.morphTargetInfluences) m.mesh.morphTargetInfluences[m.index] = blink
  }
  for (const m of morphMouth) {
    if (m.mesh.morphTargetInfluences) m.mesh.morphTargetInfluences[m.index] = smile
  }
}

function applyRoot(acc, spinYaw) {
  const s = 1 + clamp(acc.ex.stretch, -0.15, 0.15)
  modelRoot.position.y = acc.ex.rootY
  squashGroup.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s))
  spinGroup.rotation.y = currentRotation + spinYaw

  if (shadowMesh && shadowMat) {
    const lift = clamp(acc.ex.rootY / 0.16, 0, 1)
    shadowMesh.scale.setScalar(1 - lift * 0.30)
    shadowMat.opacity = 0.36 * (1 - lift * 0.55)
  }
}

function animate(frameTime) {
  animationId = requestAnimationFrame(animate)
  if (!previousFrameTime) previousFrameTime = frameTime
  const dt = Math.min(Math.max((frameTime - previousFrameTime) / 1000, 0), 0.05)
  previousFrameTime = frameTime
  if (!renderer || !scene || !camera) return
  if (!isActive || (typeof document !== 'undefined' && document.hidden)) return

  time += dt
  if (modelReady) evaluateFrame(dt)
  renderer.render(scene, camera)
}

// =====================================================================
// 仅开发环境可用的验收接口（生产构建会被移除）
// =====================================================================
function setupDebugApi() {
  if (!import.meta.env.DEV || typeof window === 'undefined') return
  debugApi = {
    get scene() { return scene },
    get camera() { return camera },
    get renderer() { return renderer },
    get bones() { return rests },
    get state() {
      return {
        loading: loading.value,
        error: error.value,
        time,
        wheelOpen: wheelOpen.value,
        hoverIndex: hoverIndex.value,
        caption: caption.value,
        activeId: activeId.value,
        activeLayers: actionLayers.map((L) => ({ id: L.id, t: L.t, weight: L.weight, fading: L.fading })),
        rotationY: spinGroup ? spinGroup.rotation.y : 0,
        targetRotation,
        rootY: modelRoot ? modelRoot.position.y : 0,
        lookX,
        lookY,
        blink: morphEyes[0]?.mesh.morphTargetInfluences?.[morphEyes[0].index] ?? null,
        smile: morphMouth[0]?.mesh.morphTargetInfluences?.[morphMouth[0].index] ?? null,
        boneCount: Object.keys(rests).length,
        camera: camera ? { pos: camera.position.toArray(), fov: camera.fov, aspect: camera.aspect } : null,
      }
    },
    trigger(id) { return playAction(id) },
    openWheel,
    closeWheel,
    toggleWheel,
    hover(i) { hoverIndex.value = i ?? -1 },
    setPointer(x, y) { pointerTargetX = x; pointerTargetY = y },
    setRotation(y) { targetRotation = y; currentRotation = y },
    snapshot() {
      if (!renderer || !scene || !camera) return null
      renderer.render(scene, camera)
      return renderer.domElement.toDataURL('image/png')
    },
  }
  window.__VRoidViewer = debugApi
}

function removeDebugApi() {
  if (debugApi && typeof window !== 'undefined' && window.__VRoidViewer === debugApi) {
    delete window.__VRoidViewer
  }
  debugApi = null
}
</script>

<style scoped>
.vroid-viewer {
  /* 玻璃转盘主题变量（浅色日间） */
  --wg-hi: rgba(255, 255, 255, 0.78);
  --wg-a: rgba(255, 255, 255, 0.62);
  --wg-b: rgba(255, 255, 255, 0.26);
  --wg-c: rgba(255, 255, 255, 0.46);
  --wg-hover-a: rgba(255, 255, 255, 0.88);
  --wg-hover-b: rgba(255, 255, 255, 0.50);
  --whub: rgba(255, 255, 255, 0.68);
  --wrim: rgba(255, 255, 255, 0.95);
  --wline: rgba(76, 90, 118, 0.22);
  --wing: #263149;
  --wshadow: rgba(36, 46, 74, 0.30);
  --whalo: rgba(255, 255, 255, 0.55);
  --ws: 1;

  width: 280px;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin: 0 auto;
  cursor: default;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
.vroid-viewer.is-ready { cursor: grab; }
.vroid-viewer.is-ready:active { cursor: grabbing; }
.vroid-viewer.is-ready.wheel-open { cursor: default; }
.vroid-viewer:focus-visible {
  border-radius: 18px;
  box-shadow: 0 0 0 2px var(--primary-color);
}

:global(html.dark) .vroid-viewer {
  --wg-hi: rgba(255, 255, 255, 0.42);
  --wg-a: rgba(255, 255, 255, 0.34);
  --wg-b: rgba(255, 255, 255, 0.10);
  --wg-c: rgba(255, 255, 255, 0.22);
  --wg-hover-a: rgba(255, 255, 255, 0.52);
  --wg-hover-b: rgba(255, 255, 255, 0.24);
  --whub: rgba(255, 255, 255, 0.30);
  --wrim: rgba(255, 255, 255, 0.66);
  --wline: rgba(255, 255, 255, 0.28);
  --wing: #f2f4ff;
  --wshadow: rgba(4, 6, 20, 0.55);
  --whalo: rgba(190, 200, 255, 0.30);
}

.vroid-viewer canvas {
  display: block;
  border-radius: 18px;
  transition: box-shadow 0.3s ease;
}
.vroid-viewer.is-ready:hover canvas {
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.10);
}

.loading-state,
.error-state {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-radius: 16px;
  text-align: center;
  padding: 1rem;
  color: var(--text-primary);
  z-index: 10;
}
.dark .loading-state,
.dark .error-state { background: rgba(15, 15, 25, 0.9); }

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 0.75rem;
}
@keyframes spin { to { transform: rotate(360deg); } }
.error-message { font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem; }

/* ===== 悬停提示 ===== */
.drag-hint {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%) translateY(-4px);
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(6px);
  color: rgba(255, 255, 255, 0.88);
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.72rem;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.35s ease, transform 0.35s ease;
  z-index: 5;
  white-space: nowrap;
}
.vroid-viewer.is-ready:hover .drag-hint { opacity: 1; transform: translateX(-50%) translateY(0); }
.vroid-viewer.wheel-open .drag-hint,
.vroid-viewer.has-caption .drag-hint { opacity: 0; transform: translateX(-50%) translateY(-4px); }

/* ===== 动作气泡 ===== */
.action-caption {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(26, 30, 46, 0.66);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #fff;
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  white-space: nowrap;
  pointer-events: none;
  z-index: 18;
  box-shadow: 0 6px 18px rgba(10, 14, 28, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18);
}
.caption-enter-active { transition: opacity 0.28s ease, transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1); }
.caption-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.caption-enter-from { opacity: 0; transform: translateX(-50%) translateY(8px) scale(0.86); }
.caption-leave-to { opacity: 0; transform: translateX(-50%) translateY(4px) scale(0.94); }

/* ===== 动作转盘 ===== */
.wheel-layer {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 20;
  pointer-events: none;
}
.wheel-layer.open { pointer-events: auto; }

.wheel {
  position: relative;
  width: 268px;
  height: 268px;
  flex: none;
  transform: scale(calc(var(--ws) * 0.68)) rotate(-18deg);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.5s cubic-bezier(0.34, 1.45, 0.64, 1), opacity 0.3s ease;
  filter: drop-shadow(0 14px 24px var(--wshadow));
  will-change: transform, opacity;
}
.wheel-layer.open .wheel {
  transform: scale(var(--ws)) rotate(0deg);
  opacity: 1;
  pointer-events: auto;
}

.wheel-halo {
  position: absolute;
  inset: -16%;
  border-radius: 50%;
  background: radial-gradient(circle, var(--whalo) 0%, transparent 66%);
  opacity: 0.9;
  pointer-events: none;
  filter: blur(2px);
}

/* 扇区按钮：clip-path 裁成环形楔片，自身带 backdrop 磨砂 */
.sector {
  position: absolute;
  inset: 0;
  padding: 0;
  margin: 0;
  border: 0;
  background:
    radial-gradient(130% 130% at 30% 16%, var(--wg-hi) 0%, transparent 52%),
    linear-gradient(165deg, var(--wg-a) 0%, var(--wg-b) 48%, var(--wg-c) 100%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  backdrop-filter: blur(14px) saturate(150%);
  color: var(--wing);
  cursor: pointer;
  outline: none;
  transform-origin: 50% 50%;
  transform: scale(0.55) rotate(-28deg);
  opacity: 0;
  transition:
    transform 0.5s cubic-bezier(0.3, 1.5, 0.6, 1) var(--d),
    opacity 0.28s ease var(--d),
    background 0.22s ease,
    filter 0.22s ease;
  will-change: transform, opacity;
  -webkit-tap-highlight-color: transparent;
}
.wheel-layer.open .sector {
  transform: scale(1) rotate(0deg);
  opacity: 1;
}
.wheel-layer.open .sector.hot {
  background:
    radial-gradient(130% 130% at 30% 16%, var(--wg-hi) 0%, transparent 56%),
    linear-gradient(165deg, var(--wg-hover-a) 0%, var(--wg-hover-b) 52%, var(--wg-hover-a) 100%);
  transform: scale(1.055);
  filter: brightness(1.06);
  transition-delay: 0s;
  transition-duration: 0.22s, 0.22s, 0.22s, 0.22s;
  z-index: 3;
}
.sector:focus-visible {
  background:
    radial-gradient(130% 130% at 30% 16%, var(--wg-hi) 0%, transparent 56%),
    linear-gradient(165deg, var(--wg-hover-a) 0%, var(--wg-hover-b) 52%, var(--wg-hover-a) 100%);
}
.sector:active { filter: brightness(1.14); }

/* 斜向高光带 */
.sector-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(118deg, transparent 32%, rgba(255, 255, 255, 0.34) 46%, rgba(255, 255, 255, 0.06) 56%, transparent 64%);
  opacity: 0.55;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.45s ease;
}
.sector.hot .sector-sheen { opacity: 0.95; }

.sector-inner {
  position: absolute;
  left: var(--mx);
  top: var(--my);
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.sector.hot .sector-inner { transform: translate(-50%, -50%) scale(1.1); }

.sector-icon {
  display: block;
  filter: drop-shadow(0 1px 1px rgba(255, 255, 255, 0.35));
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.sector.hot .sector-icon { transform: translateY(-1px) rotate(-6deg); }

.sector-label {
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0.06em;
  color: var(--wing);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
  white-space: nowrap;
}

/* 玻璃描边（画在按钮之上） */
.wheel-rim {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}
.rim-wedge {
  fill: none;
  stroke: var(--wrim);
  stroke-width: 1.25;
  stroke-linejoin: round;
  opacity: 0.8;
  transition: opacity 0.2s ease, stroke-width 0.2s ease;
}
.rim-wedge.hot { opacity: 1; stroke-width: 1.9; }

/* 中心小圆：爪印 + 动作名 / 关闭 */
.hub {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 82px;
  height: 82px;
  margin: -41px 0 0 -41px;
  padding: 0;
  border-radius: 50%;
  border: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  background:
    radial-gradient(120% 120% at 32% 22%, var(--wg-hi) 0%, transparent 55%),
    var(--whub);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  backdrop-filter: blur(14px) saturate(150%);
  box-shadow: inset 0 0 0 1.25px var(--wrim);
  color: var(--wing);
  cursor: pointer;
  outline: none;
  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}
.hub:hover, .hub:focus-visible { transform: scale(1.07); filter: brightness(1.06); }
.hub:active { transform: scale(0.96); }
.hub-paw { display: block; opacity: 0.92; transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
.hub:hover .hub-paw { transform: rotate(-12deg) scale(1.06); }
.hub-label {
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0.08em;
  opacity: 0.82;
  white-space: nowrap;
}

/* 减少动态效果：去掉旋转/错峰位移，只保留淡入淡出 */
@media (prefers-reduced-motion: reduce) {
  .wheel,
  .sector,
  .sector-inner,
  .sector-icon,
  .hub {
    transition-duration: 0.18s !important;
    transition-delay: 0s !important;
  }
  .wheel { transform: scale(calc(var(--ws) * 0.96)) rotate(0deg); }
  .sector { transform: none; }
  .wheel-layer.open .sector.hot { transform: scale(1.04); }
}

@media (max-width: 768px) {
  .vroid-viewer { width: 220px; height: 260px; --ws: 0.80; }
  .drag-hint { font-size: 0.68rem; padding: 3px 10px; }
  .action-caption { font-size: 0.72rem; padding: 4px 11px; bottom: 6px; }
}
@media (max-width: 480px) {
  .vroid-viewer { width: 180px; height: 220px; --ws: 0.66; }
  .action-caption { bottom: 4px; }
}
</style>
