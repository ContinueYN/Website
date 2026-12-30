<template>
  <section ref="scene" :id="isMobile ? 'about' : undefined" class="about">
    <div class="header-container" @click="triggerFault">
      <div class="header" :ref="(el) => setHeaderRef(el, 0)">About</div>
      <div class="header" :ref="(el) => setHeaderRef(el, 1)">About</div>
      <div class="header" :ref="(el) => setHeaderRef(el, 2)">About</div>
      <div class="header" :ref="(el) => setHeaderRef(el, 3)">About</div>
    </div>
    <span v-if="!isMobile" class="cut" aria-hidden="true"></span>
    <div ref="deck" class="container" :tabindex="isMobile ? 0 : undefined"
      :aria-label="isMobile ? '关于我，使用方向键换牌' : undefined"
      :role="isMobile ? 'group' : undefined"
      @keydown.left="cycleWithKey(-1)" @keydown.right="cycleWithKey(1)">
      <div
        v-for="(card, index) in cards"
        :key="index"
        ref="pokerRefs"
        class="poker"
        :class="`poker${index + 1}`"
        @mouseenter="handleCardHover(index)"
        @mouseleave="handleCardLeave(index)"
        @click="drawCard(index)"
        @pointerdown="onCardPointerDown($event, index)"
      >
        <div v-if="!isMobile" class="card-face card-front">
          <span
            class="suit-corner suit-corner--front"
            :class="card.suitRed ? 'suit-corner--red' : 'suit-corner--black'"
            aria-hidden="true"
          >{{ card.suit }}</span>
          <div class="card-content">
            <div class="vertical-text">
              <span>{{ card.text.charAt(0) }}</span>
              <span>{{ card.text.charAt(1) }}</span>
            </div>
          </div>
        </div>
        <div class="card-face card-back" data-gleam>
          <span
            class="suit-corner suit-corner--back"
            :class="card.suitRed ? 'suit-corner--red' : 'suit-corner--black'"
            aria-hidden="true"
          >{{ card.suit }}</span>
          <h3 class="back-title">{{ card.title }}</h3>
          <p class="back-desc">{{ card.description }}</p>
          <div class="back-tags">
            <span v-for="(tag, idx) in card.tags" :key="idx" class="back-tag">
              {{ tag }}
            </span>
          </div>
          <div class="back-divider"></div>
          <p class="back-details">{{ card.details }}</p>
        </div>
      </div>
      <div
        v-if="!isMobile"
        ref="topCard"
        class="poker_top"
        :class="`poker5`"
        @click="handleTopClick"
      >
        <div class="mount">
          <div class="strip strip-left">
            <img :src="pictures.karma" alt="承因果" draggable="false" />
          </div>
          <div class="seal" aria-hidden="true">
            <img :src="pictures.destiny" alt="受命于天" draggable="false" />
          </div>
          <div class="strip strip-right">
            <img :src="pictures.nature" alt="顺天命" draggable="false" />
          </div>
        </div>
      </div>

    </div>

    <!-- 抽牌遮罩：落牌后压暗背景，点任意处（含飞行中的牌本身）原路放回 -->
    <div v-show="showFlight" ref="flightOverlayRef" class="flight-overlay" @click="returnCard"></div>
  </section>
</template>

<script setup>
import { pictures } from '@/utils/siteMedia'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useScrollLock } from '../composables/useScrollLock'

import { mobileQuery } from '@/composables/useDevice'

gsap.registerPlugin(MotionPathPlugin)

const isMobile = mobileQuery.matches
const { lock: lockScroll, unlock: unlockScroll } = useScrollLock()

const pokerRefs = ref([])
const pokerEles = ref([])
const imgIndex = ref(0)
const headerRefs = ref([])
const faultPlayer = ref(null)
let faultTimer

const setHeaderRef = (el, index) => {
  if (el) {
    headerRefs.value[index] = el
  }
}

// 连点计数：窗口内点满 3 次触发全站故障；回归流程结束后（cluster-reset）重新武装
// 窗口取 3.5s：单击故障效果本身闪动约 0.6s，留足用户在两次闪烁之间落点的时间
const FAULT_WINDOW_MS = 3500
let faultClicks = 0
let lastFaultAt = 0
let stormFired = false

const onClusterReset = () => {
  stormFired = false
  faultClicks = 0
}

const cards = ref([
  {
    text: '雅好',
    title: '雅好',
    suit: '♥',
    suitRed: true,
    description: '敲键之暇，寄兴所好',
    tags: ['动漫游艺', '丝竹之乐', '格物新器'],
    details: '敲键之暇，吾常寓目于动漫游艺之境：剧之演出、戏之交互，每启吾设计之妙悟；一入丝竹，万虑俱消，首页之曲，即出吾之私藏。至若新出之 AI 利器、开源之奇物，必先试为快——盖好玩之物，多多益善，从不嫌多。'
  },
  {
    text: '秉性',
    title: '秉性',
    suit: '♠',
    suitRed: false,
    description: '好奇为引，然诺为骨，兼有求全之癖',
    tags: ['好奇若渴', '秋毫必察', '一诺千金'],
    details: '吾以「余诺」为号——「余」者，吾也；「诺」者，言也；合而为一，即「吾之诺言」。故平生最重然诺：凡有所诺，必力践之，此吾最珍之德也。遇未闻之物，奇心辄动，新技在前，必亲手一验而后快；行事则秋毫必察，为一像素之偏、一过渡之涩，屡改不厌。胸中常乐，纵代码生虫，亦安然入梦。'
  },
  {
    text: '历练',
    title: '历练',
    suit: '♣',
    suitRed: false,
    description: '始于「Hello World」一行，臻于 AI 全栈之境',
    tags: ['无师自通', '躬行实践', '与 AI 偕行'],
    details: '吾之起点，纯出自学：自「Hello World」一行始，赖文档、开源之社与亲手所营之项目，寸积铢累，乃有所成。使吾真正蜕变者，乃化虚想为完器之功——需求、设计、开发、部署，环环皆曾踬踣，步步亦皆有所得。今吾专志于 AI 原生之道，以新法构筑应用。所营何物，请移步下方 Projects，一探究竟。'
  },
  {
    text: '吾道',
    title: '吾道',
    suit: '♦',
    suitRed: true,
    description: '尽人事于当下，听天命于将来',
    tags: ['承因果', '尽人事', '顺天命'],
    details: '顶牌三语，即吾座右之铭也。承因果者，种何因、结何果，所写每行代码、所下每次抉择，俱自有数；尽人事者，凡事竭尽全力，不使留「本可以」之憾；顺天命者，成败荣辱，付诸时日。信因果者，其行事也必敬。'
  },
  {
    text: '远志',
    title: '远志',
    suit: '♠',
    suitRed: false,
    description: '日就月将，作有温度之数字之作',
    tags: ['深耕不辍', '回馈开源', '薪火相传'],
    details: '近者，愿于 AI 应用之道愈掘愈深，与更具挑战之役，每成一作，必打磨至吾心悦诚服；远者，愿以代码回馈开源之社，录平生所踣之坑，编次分享，俾后来者少行弯路。夫成长无捷径，然所行步步，皆作数也。'
  }
])

// —— 抽牌飞行 ——
// 点击卡牌：克隆一张固定定位的牌挂到牌堆容器内（与原牌同处一个层叠上下文），
// 先保持原层级收窄、滑到牌堆顶部上方（此过程被上层牌自然遮挡，不会突然盖住相邻牌），
// 到顶瞬间再快速切到最上层（此处已脱离所有牌的重叠，层级转换不可见），
// 随后降下并在途中展开恢复卡片形状、翻面，落到当前视口中心（牌堆容器中心并钳制在视口内）。
// 点任意处：timeline.reverse() 从当前进度原路倒放，半途中断同样连续。
const NARROW_D = 0.1
const RISE_D = 0.16
const FALL_D = 0.4
const NARROW_SX = 0.22
const NARROW_SY = 0.42

const clamp = (v, min, max) => (min > max ? (min + max) / 2 : Math.min(Math.max(v, min), max))

const showFlight = ref(false)
const flightOverlayRef = ref(null)

let flightTl = null
let overlayFade = null
let flightClone = null
let flightSource = null
let flightReturning = false

const deckAngleOf = (el, fallbackIndex) => {
  const tf = transformDatas[el?.nums] ?? transformDatas[fallbackIndex] ?? ''
  const m = /rotate\(([-\d.]+)deg\)/.exec(tf)
  return m ? parseFloat(m[1]) : 0
}

const STACK_TOTAL = cards.value.length
let cycling = false
function cycleWithKey(direction) {
  if (!isMobile) return
  const top = pokerEles.value.find(el => el.nums === STACK_TOTAL - 1)
  if (top && !dragState && !cycling) flyCardToBottom(top, direction, 0)
}
// 下边缘不动，只让背后的牌向两侧交错展开。用倾斜代替旋转，两个底角也能对齐。
const mobileStackTransform = (nums) => {
  const depth = STACK_TOTAL - 1 - nums
  const angle = Math.ceil(depth / 2) * (depth % 2 ? 2.25 : -2.25)
  return `translateX(-50%) skewX(${angle}deg)`
}

const placeMobileCard = (el, animate) => {
  const top = el.nums === STACK_TOTAL - 1
  el.setAttribute('aria-hidden', String(!top))
  el.style.transition = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)'
    : 'none'
  el.style.transform = mobileStackTransform(el.nums)
  el.style.zIndex = String(el.nums)
}

let dragState = null

const cleanupDragListeners = () => {
  window.removeEventListener('pointermove', onCardPointerMove)
  window.removeEventListener('pointerup', onCardPointerUp)
  window.removeEventListener('pointercancel', onCardPointerCancel)
}

const onCardPointerDown = (e, index) => {
  if (!isMobile || dragState || cycling) return
  const els = pokerEles.value
  const el = els[index]
  if (!el || el.nums === undefined) return
  // 只有最上层那张牌可以被拖走
  const top = Math.max(...els.map((x) => (x && x.nums !== undefined ? x.nums : -1)))
  if (el.nums !== top) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  dragState = {
    el,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    dx: 0,
    dy: 0,
    startTime: performance.now(),
  }
  el.style.transition = 'none'
  el.style.zIndex = '999'
  el.classList.add('is-dragging')
  window.addEventListener('pointermove', onCardPointerMove, { passive: false })
  window.addEventListener('pointerup', onCardPointerUp)
  window.addEventListener('pointercancel', onCardPointerCancel)
}

const onCardPointerMove = (e) => {
  if (!dragState || e.pointerId !== dragState.pointerId) return
  const dx = e.clientX - dragState.startX
  const dy = e.clientY - dragState.startY
  dragState.dx = dx
  dragState.dy = dy
  if (Math.abs(dy) > Math.abs(dx)) return
  const rot = clamp(dx * 0.035, -14, 14) + clamp(dy * 0.012, -4, 4)
  dragState.el.style.transform =
    `translate(-50%, ${dy}px) translateX(${dx}px) rotate(${rot}deg) scale(1.03)`
  if (e.cancelable) e.preventDefault()
}

// 牌飞出去后：当前牌沉到堆底（nums = 0），其余牌整体上移一层
const cycleTopCardToBottom = (el) => {
  pokerEles.value.forEach((other) => {
    if (!other || other === el || other.nums === undefined) return
    if (other.nums < STACK_TOTAL - 1) {
      other.nums += 1
      placeMobileCard(other, true)
    }
  })
  el.nums = 0
  placeMobileCard(el, false)
  el.classList.remove('is-dragging')
}

const flyCardToBottom = (el, dx, dy) => {
  cycling = true
  const dist = Math.hypot(dx, dy) || 1
  const ux = dx / dist
  const uy = dy / dist
  // 沿拖动方向继续滑出足够远，离开视口
  const reach = Math.max(window.innerWidth, window.innerHeight) * 0.55 + 120
  const endX = dx + ux * reach
  const endY = dy + uy * reach
  const rot = clamp(endX * 0.03, -32, 32)
  const from = el.style.transform
  const to = `translate(-50%, ${endY}px) translateX(${endX}px) rotate(${rot}deg) scale(0.98)`
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finish = () => {
    cycling = false
    cycleTopCardToBottom(el)
  }
  if (typeof el.animate === 'function' && !reduced) {
    const anim = el.animate([{ transform: from }, { transform: to }], {
      duration: 280,
      easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)',
      fill: 'forwards',
    })
    anim.onfinish = () => {
      anim.cancel()
      finish()
    }
  } else {
    finish()
  }
}

const onCardPointerUp = (e) => {
  if (!dragState || e.pointerId !== dragState.pointerId) return
  const { el, dx, dy, startTime } = dragState
  cleanupDragListeners()
  dragState = null
  const dist = Math.hypot(dx, dy)
  const dt = Math.max(1, performance.now() - startTime)
  const velocity = dist / dt
  const shouldCycle = Math.abs(dx) > 64 || (Math.abs(dx) > 24 && velocity > 0.45)
  if (shouldCycle) {
    flyCardToBottom(el, dx, dy)
  } else {
    el.classList.remove('is-dragging')
    placeMobileCard(el, true)
  }
}

const onCardPointerCancel = (e) => {
  if (!dragState || e.pointerId !== dragState.pointerId) return
  const el = dragState.el
  cleanupDragListeners()
  dragState = null
  el.classList.remove('is-dragging')
  placeMobileCard(el, true)
}

const drawCard = (index) => {
  if (isMobile) return
  if (flightTl) return
  const original = pokerEles.value[index]
  if (!original) return

  const rect = original.getBoundingClientRect()
  const W = original.offsetWidth
  const H = original.offsetHeight
  const startAngle = deckAngleOf(original, index)
  const targetScale = Math.max(1, Math.min(
    (window.innerHeight * 0.76) / H,
    (window.innerWidth * 0.88) / W,
    2
  ))
  // 旋转刚体的包围盒中心恒等于牌面中心：克隆以此定位，起始姿态与原牌视觉完全一致
  const sourceCx = rect.left + rect.width / 2
  const sourceCy = rect.top + rect.height / 2
  const startX = sourceCx - W / 2
  const startY = sourceCy - H / 2
  // 落点：牌堆容器中心（抽出来悬在牌堆上方翻开），并钳制在视口内——
  // 无论页面滚到哪、窗口多小，翻开的牌始终完整可见。
  // 注意 scale 围绕元素中心缩放：x/y 定位的是未缩放的左上角，
  // 中心 = x + W/2，故落点换算用 W/2 而非缩放后的半宽
  const pile = document.querySelector('#about .container')
  const pileRect = pile ? pile.getBoundingClientRect() : null
  const margin = 16
  const halfW = (W * targetScale) / 2
  const halfH = (H * targetScale) / 2
  const landCx = clamp(
    pileRect ? pileRect.left + pileRect.width / 2 : window.innerWidth / 2,
    margin + halfW,
    window.innerWidth - margin - halfW
  )
  const landCy = clamp(
    pileRect ? pileRect.top + pileRect.height / 2 : window.innerHeight / 2,
    margin + halfH,
    window.innerHeight - margin - halfH
  )
  const endX = landCx - W / 2
  const endY = landCy - H / 2

  // —— 顶部换层点：收窄后的牌完全越出牌堆顶部，且避开顶部标题/导航 ——
  let pileTop = Infinity
  document.querySelectorAll('#about .container .poker, #about .container .poker_top').forEach((el) => {
    if (el === original) return
    const r = el.getBoundingClientRect()
    if (r.width && r.height) pileTop = Math.min(pileTop, r.top)
  })
  if (!Number.isFinite(pileTop)) pileTop = window.innerHeight * 0.2

  const angleRad = (startAngle * Math.PI) / 180
  const absCos = Math.abs(Math.cos(angleRad))
  const absSin = Math.abs(Math.sin(angleRad))
  const topGap = 10
  let narrowSx = NARROW_SX
  let narrowSy = NARROW_SY
  const narrowBounds = (sx, sy) => ({
    w: W * sx * absCos + H * sy * absSin,
    h: W * sx * absSin + H * sy * absCos
  })
  let narrowBox = narrowBounds(narrowSx, narrowSy)
  // 空间不足时再等比收小一圈，保证换层点完全位于牌堆上方
  const maxApexH = Math.max(48, pileTop - topGap * 2)
  if (narrowBox.h > maxApexH) {
    const k = maxApexH / narrowBox.h
    narrowSx = Math.max(0.06, narrowSx * k)
    narrowSy = Math.max(0.1, narrowSy * k)
    narrowBox = narrowBounds(narrowSx, narrowSy)
  }
  const apexCy = Math.max(topGap + narrowBox.h / 2, pileTop - topGap - narrowBox.h / 2)
  const apexTop = apexCy - narrowBox.h / 2
  const apexBottom = apexCy + narrowBox.h / 2

  // 顶部标题与导航所在横向区间：换层点若与之重叠，平移到它左右两侧的空位
  let blockLeft = Infinity
  let blockRight = -Infinity
  const obstacleEls = [
    ...document.querySelectorAll('#about .header-container .header'),
    document.querySelector('.home-content header .nav-dock') || document.querySelector('.nav-dock')
  ]
  obstacleEls.forEach((el) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) return
    if (r.bottom <= apexTop || r.top >= apexBottom) return
    blockLeft = Math.min(blockLeft, r.left)
    blockRight = Math.max(blockRight, r.right)
  })
  const safeMinCx = margin + narrowBox.w / 2
  const safeMaxCx = window.innerWidth - margin - narrowBox.w / 2
  let apexCx = clamp(sourceCx, safeMinCx, safeMaxCx)
  if (blockLeft < blockRight) {
    const pad = 14
    const half = narrowBox.w / 2
    if (apexCx + half > blockLeft - pad && apexCx - half < blockRight + pad) {
      const leftCx = blockLeft - pad - half
      const rightCx = blockRight + pad + half
      const canLeft = leftCx >= safeMinCx
      const canRight = rightCx <= safeMaxCx
      if (canLeft && canRight) {
        apexCx = Math.abs(leftCx - sourceCx) <= Math.abs(rightCx - sourceCx) ? leftCx : rightCx
      } else if (canLeft) {
        apexCx = leftCx
      } else if (canRight) {
        apexCx = rightCx
      }
    }
  }
  const apexX = apexCx - W / 2
  const apexY = apexCy - H / 2

  const sourceZ = original.style.zIndex || String(original.nums ?? index ?? 0)

  flightClone = original.cloneNode(true)
  flightClone.classList.add('about-flight-card')
  flightClone.style.cssText = ''
  flightClone.style.zIndex = sourceZ
  flightClone.addEventListener('click', returnCard)
  // 挂在原牌同一父容器内：升空阶段沿用原 z-index，与其他牌的遮挡关系与原牌一致
  ;(original.parentElement || document.body).appendChild(flightClone)

  original.style.visibility = 'hidden'
  flightSource = original

  showFlight.value = true
  lockScroll()
  window.addEventListener('keydown', onFlightKeydown)

  gsap.set(flightClone, {
    x: startX,
    y: startY,
    rotation: startAngle,
    rotationY: 0,
    scaleX: 1,
    scaleY: 1,
    transformPerspective: 1200,
    transformOrigin: '50% 50%'
  })

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const apexTime = NARROW_D + RISE_D
  let apexSwitched = false
  const updateLayer = () => {
    if (!flightClone || !flightTl) return
    const onTop = flightTl.time() >= apexTime - 0.001
    if (onTop !== apexSwitched) {
      apexSwitched = onTop
      flightClone.style.zIndex = onTop ? '3600' : sourceZ
    }
  }

  flightTl = gsap.timeline({
    defaults: { ease: 'power1.inOut' },
    onUpdate: updateLayer,
    onReverseComplete: restoreCard
  })

  if (reducedMotion) {
    // 弱动效：不做过顶弹跳，直接直线送达中心并翻面
    flightClone.style.zIndex = '3600'
    flightTl
      .to(flightClone, {
        x: endX,
        y: endY,
        rotation: 0,
        scaleX: targetScale,
        scaleY: targetScale,
        duration: 0.45,
        ease: 'power1.inOut'
      }, 0)
      .to(flightClone, { rotationY: 180, duration: 0.4, ease: 'power2.inOut' }, 0.05)
  } else {
    flightTl
      // ① 收窄：仍在原层级内（被上层牌自然遮挡），不会突然盖住相邻牌
      .to(flightClone, {
        scaleX: narrowSx,
        scaleY: narrowSy,
        duration: NARROW_D,
        ease: 'power1.in'
      }, 0)
      // ② 滑上去：升到牌堆顶部上方，完全脱离与其他牌的重叠。
      // 加速冲过换层点、下降段起步即快，中间不留悬停停顿，异形牌只一闪而过
      .to(flightClone, {
        x: apexX,
        y: apexY,
        duration: RISE_D,
        ease: 'power1.in'
      }, NARROW_D)
      // ③ 到顶瞬间快速切换层级（由 onUpdate 在越过 apexTime 时写入 z-index）
      // ④ 降下来：展开恢复卡片形状、摆正、翻面，落到当前视口中心
      .to(flightClone, {
        x: endX,
        y: endY,
        duration: FALL_D,
        ease: 'power2.out'
      }, apexTime)
      .to(flightClone, {
        scaleX: targetScale,
        scaleY: targetScale,
        duration: FALL_D,
        ease: 'power2.out'
      }, apexTime)
      .to(flightClone, {
        rotation: 0,
        duration: FALL_D * 0.85,
        ease: 'power1.out'
      }, apexTime)
      .to(flightClone, {
        rotationY: 180,
        duration: FALL_D * 0.85,
        ease: 'power1.inOut'
      }, apexTime + 0.03)
  }

  // 落定后再压暗背景：注意力先跟着牌走
  if (flightOverlayRef.value) {
    const overlayDelay = reducedMotion ? 0.24 : apexTime + FALL_D * 0.55
    overlayFade = gsap.fromTo(flightOverlayRef.value,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, delay: overlayDelay }
    )
  }
}

const returnCard = () => {
  if (!flightTl || flightReturning) return
  flightReturning = true
  if (overlayFade) {
    overlayFade.kill()
    overlayFade = null
  }
  if (flightOverlayRef.value) {
    gsap.to(flightOverlayRef.value, { opacity: 0, duration: 0.28, overwrite: 'auto' })
  }
  flightTl.reverse()
}

const restoreCard = () => {
  if (flightClone) {
    flightClone.remove()
    flightClone = null
  }
  if (flightSource) {
    const el = flightSource
    // 先对齐克隆落点（含悬停抽出的位移），显现后下一帧再平滑滑回牌堆槽位
    const slot = transformDatas[el.nums] ?? ''
    el.style.transition = 'none'
    el.style.transform = `${slot} translate(0, -3rem)`
    el.style.visibility = ''
    requestAnimationFrame(() => {
      el.style.transition = 'transform 0.3s ease'
      el.style.transform = slot
    })
    flightSource = null
  }
  flightTl = null
  flightReturning = false
  showFlight.value = false
  unlockScroll()
  window.removeEventListener('keydown', onFlightKeydown)
}

const onFlightKeydown = (e) => {
  if (e.key === 'Escape') returnCard()
}

const cleanupFlight = () => {
  window.removeEventListener('keydown', onFlightKeydown)
  if (overlayFade) {
    overlayFade.kill()
    overlayFade = null
  }
  if (flightTl) {
    flightTl.kill()
    flightTl = null
  }
  if (flightClone) {
    flightClone.remove()
    flightClone = null
  }
  if (flightSource) {
    flightSource.style.visibility = ''
    flightSource.style.transform = transformDatas[flightSource.nums] ?? ''
    flightSource = null
  }
  if (showFlight.value) {
    showFlight.value = false
    unlockScroll()
  }
}

// 所有牌都以左下角为轴。进场和点击换牌共用同一组落点，以免接管时错位。
const slots = [
  [-10, 0, 0], [-6, 35, -12], [-2, 65, -19], [2, 95, -26], [6, 125, -23]
]
const pose = ([angle, x, y]) => `rotate(${angle}deg) translate(${x}%, ${y}%)`
const transformDatas = slots.map(pose)
const scene = ref(null)
const deck = ref(null)
const topCard = ref(null)

// 桌面牌阵固定在视口，翻转只改变子元素的 transform。布局变动后再读取未变形的尺寸。
let dealCenter = null
let lastTurn, lastTilt, lastGlitch
const cardPoses = slots.map(() => ({ card: null, t: -1, reveal: -1 }))
function resetDealLayout() {
  dealCenter = null
  lastTurn = lastTilt = undefined
}

function poseCards(turn, tilt, progress) {
  if (turn !== lastTurn || tilt !== lastTilt) {
    const lead = topCard.value
    if (!dealCenter) {
      const rect = deck.value.getBoundingClientRect()
      dealCenter = {
        dx: (document.documentElement.clientWidth - lead.offsetWidth) / 2 - rect.left,
        dy: (window.innerHeight - lead.offsetHeight) / 2 - rect.top
      }
    }
    const { dx, dy } = dealCenter
    // 翻面绕牌心，倾倒绕左下角。落点与静止时的 transform 完全一致。
    const offset = `translate(${dx * (1 - tilt)}px, ${dy * (1 - tilt) - 18 * Math.sin(Math.PI * tilt)}px)`
    const flip = `translate(50%, -50%) perspective(1200px) rotateY(${turn - 180}deg) translate(-50%, 50%)`
    lead.style.setProperty('--deal', `${offset} ${pose(slots[4].map(v => v * tilt))} ${flip}`)
    lastTurn = turn
    lastTilt = tilt
  }

  const top = slots[4]
  const reveal = clamp(progress * 9, 0, 1)
  for (const card of pokerEles.value) {
    const index = card.nums
    // 换牌时同一个槽位会对应不同 DOM 节点。
    const state = cardPoses[index]
    if (state.card !== card || state.reveal !== reveal) {
      card.style.setProperty('--reveal', String(reveal))
      state.reveal = reveal
    }
    // 第五张是换牌时才出现的底牌，始终藏在主牌下面。
    const t = clamp((progress - index * 0.105) / 0.685, 0, 1)
    if (state.card === card && state.t === t) continue
    state.card = card
    state.t = t
    const k = t * t * (3 - 2 * t)
    const position = slots[index].map((v, i) => top[i] + (v - top[i]) * k)
    if (index < 4) position[2] += 5 * Math.sin(Math.PI * t)
    card.style.setProperty('--deal', pose(position))
  }
}

function dealCards(turn, tilt, progress, glitch) {
  poseCards(turn, tilt, progress)
  if (lastGlitch === glitch) return
  lastGlitch = glitch
  // 四层标题按滚动位置取样，不启动计时器；暂停、倒放时切片也能精确还原。
  const frame = Math.floor(glitch * 14)
  headerRefs.value.forEach((el, i) => {
    const jitter = Math.sin(frame * 17 + i * 5) * (1 - glitch)
    const band = 25 * i
    el.style.setProperty('--slice', `inset(${band * (1 - glitch)}% 0 ${(75 - band) * (1 - glitch)}%)`)
    el.style.setProperty('--offset', `${jitter * 30}px`)
    el.style.setProperty('--signal', String(clamp(glitch * 3, 0, 1) * (1 - Math.abs(jitter))))
    el.style.setProperty('--split', `${(1 - glitch) * 6}px`)
  })
}

// 以未变形的标题中心对齐切口。滚动倒放时也不读取正在掉落的字形位置。
function titleSource() {
  const title = headerRefs.value[0]
  return {
    y: title.offsetParent.offsetTop + title.offsetTop + title.offsetHeight / 2,
    halfWidth: title.offsetWidth / 2,
  }
}

// 切线、光晕和掉落各有自己的时间段，翻牌时不再重复写入已经落定的标题。
let cutY, cutSweep, cutSplit, cutFall
function cutTitle(originY, sweep, split, fall) {
  const style = scene.value.style
  if (originY !== cutY) {
    style.setProperty('--cut-y', `${originY}px`)
    cutY = originY
  }
  if (sweep !== cutSweep) {
    style.setProperty('--cut-x', `${(sweep - 1) * 100}%`)
    style.setProperty('--cut-light', String(Math.sin(Math.PI * sweep)))
    cutSweep = sweep
  }
  if (split === cutSplit && fall === cutFall) return
  cutSplit = split
  cutFall = fall
  // 原标题的两层分别保留上、下半边。先错开，再加速下落。
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1
    const t = clamp((fall - (i === 0 ? 0.12 : 0)) / 0.88, 0, 1)
    const x = side * (5 * split + 108 * t)
    const y = side * 15 * split + t * t * 300
    const half = headerRefs.value[i].style
    half.setProperty('--drop', `translate(${x}px, ${y}px) rotate(${side * 38 * t}deg)`)
    // 切面刚分开就开始化砂，在落进牌面前交给两股砂流。
    const dissolve = clamp(t / 0.52, 0, 1)
    half.setProperty('--fade', String(1 - dissolve * dissolve * (3 - 2 * dissolve)))
  }
}

defineExpose({ scene, topCard, dealCards, poseCards, cutTitle, titleSource, resetDealLayout })

const init = () => {
  pokerEles.value = pokerRefs.value
  
  pokerEles.value.forEach((obj, index) => {
    obj.nums = index
    if (isMobile) placeMobileCard(obj, false)
    else {
      obj.style.zIndex = index
      obj.style.transform = transformDatas[index]
    }
  })
  
  if (topCard.value) topCard.value.style.transform = transformDatas[4]
  imgIndex.value = 5
}

const move = () => {
  pokerEles.value.forEach((ele) => {
    let nums = ele.nums
    if (nums + 1 >= pokerEles.value.length) {
      nums = 0
      ele.style.transition = ""
      const lastCard = cards.value.pop()
      cards.value.unshift(lastCard)
      imgIndex.value++
      if (imgIndex.value >= 9) {
        imgIndex.value = 0
      }
    } else {
      nums += 1
      ele.style.transition = "transform 0.3s ease"
    }
    ele.style.zIndex = nums
    ele.style.transform = transformDatas[nums]
    ele.nums = nums
  })
}

const handleCardHover = (index) => {
  if (isMobile) return
  // 鼠标移入：沿卡片自身朝向抽出一小段距离
  const el = pokerEles.value[index]
  if (el) {
    el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
    const base = el.style.transform || transformDatas[el.nums] || transformDatas[index]
    el.style.transform = `${base} translate(0, -3rem)`
  }
}

const handleCardLeave = (index) => {
  if (isMobile) return
  // 鼠标移出：卡片滑回原位
  const el = pokerEles.value[index]
  if (el && el.nums !== undefined) {
    el.style.transition = 'transform 0.3s ease'
    el.style.transform = transformDatas[el.nums]
  }
}

const handleTopClick = () => {
  if (isMobile) return
  move()
}

const triggerFault = () => {
  if (stormFired) return

  // 2.5s 内连点 3 次：触发全站故障 → 碎开 → 拼回 3D 小球（由 App.vue 接管）
  const now = Date.now()
  faultClicks = now - lastFaultAt <= FAULT_WINDOW_MS ? faultClicks + 1 : 1
  lastFaultAt = now
  if (faultClicks >= 3) {
    stormFired = true
    faultClicks = 0
    window.dispatchEvent(new Event('glitch-storm'))
    return
  }

  if (faultPlayer.value) {
    clearInterval(faultPlayer.value)
  }
  
  clearTimeout(faultTimer)
  faultTimer = setTimeout(() => {
    if (faultPlayer.value) {
      clearInterval(faultPlayer.value)
    }
    headerRefs.value.forEach((header) => {
      if (header) {
        header.classList.remove("header-fault")
        header.style.transform = ''
        header.style.clipPath = ''
      }
    })
  }, 550)

  // 跳幅/裁剪收敛：文字保持在原位附近闪烁，保证连点时仍可命中（3 次触发全站故障）
  faultPlayer.value = setInterval(() => {
    headerRefs.value.forEach((header) => {
      if (header) {
        header.classList.add("header-fault")
        header.style.transform = `translate(${Math.random() * 24 - 12}%,${Math.random() * 16 - 8}%)`
        let x = Math.random() * 60
        let y = Math.random() * 30
        let h = Math.random() * 40 + 60
        let w = Math.random() * 30 + 30
        header.style.clipPath = `polygon(${x}% ${y}%, ${x + w}% ${y}%, ${x + w}% ${y + h}%, ${x}% ${y + h}%)`
      }
    })
  }, 30)
}

onMounted(() => {
  init()
  window.addEventListener('cluster-reset', onClusterReset)
})

onBeforeUnmount(() => {
  window.removeEventListener('cluster-reset', onClusterReset)
  clearInterval(faultPlayer.value)
  clearTimeout(faultTimer)
  if (dragState) {
    cleanupDragListeners()
    dragState.el.classList.remove('is-dragging')
    dragState = null
  }
  cleanupFlight()
})
</script>

<style scoped>
* {
  font-size: 2vmin;
  margin: 0;
  padding: 0;
}

.about {
  padding: 0;
  background: transparent;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.header-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 5rem;
  cursor: pointer;
  z-index: 100;
}

.header {
  position: absolute;
  font-size: 4rem;
  font-family: Impact, sans-serif;
  font-weight: 800;
  margin-bottom: 5rem;
  color: var(--text-main);
  letter-spacing: 0.5rem;
  user-select: none;
}

.header-fault::after,
.header-fault::before {
  content: "About";
  position: absolute;
  left: 0;
  top: 0;
  mix-blend-mode: screen;
}

.header-fault::after {
  color: #ff0000;
  transform: translateX(2%);
}

.header-fault::before {
  color: #0000ff;
  transform: translateX(-2%);
}

/* 悬停：About 四周浮现故障风格的线条（青/品红错位边框 + 扫描条），提示可点击 */
.header-container::before,
.header-container::after {
  content: "";
  position: absolute;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
}

.header-container::before {
  inset: -0.9rem -1.5rem;
  z-index: -1;
  /* 上下左右各两条错位的青/品红短线，模拟信号错乱的取景框 */
  background:
    linear-gradient(90deg, rgba(0, 255, 255, 0.85), rgba(0, 255, 255, 0.85)) 0 0 / 42% 2px,
    linear-gradient(90deg, rgba(255, 0, 255, 0.85), rgba(255, 0, 255, 0.85)) 100% 0 / 48% 2px,
    linear-gradient(90deg, rgba(0, 255, 255, 0.6), rgba(0, 255, 255, 0.6)) 0 100% / 55% 2px,
    linear-gradient(90deg, rgba(255, 0, 255, 0.6), rgba(255, 0, 255, 0.6)) 100% 100% / 50% 2px,
    linear-gradient(180deg, rgba(0, 255, 255, 0.75), rgba(0, 255, 255, 0.75)) 0 0 / 2px 46%,
    linear-gradient(180deg, rgba(255, 0, 255, 0.75), rgba(255, 0, 255, 0.75)) 100% 0 / 2px 52%,
    linear-gradient(180deg, rgba(255, 0, 255, 0.55), rgba(255, 0, 255, 0.55)) 0 100% / 2px 55%,
    linear-gradient(180deg, rgba(0, 255, 255, 0.55), rgba(0, 255, 255, 0.55)) 100% 100% / 2px 50%;
  background-repeat: no-repeat;
  animation: about-frame-jitter 0.28s steps(2, end) infinite;
}

.header-container::after {
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  z-index: -1;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent);
  box-shadow: 0 0 8px rgba(0, 255, 255, 0.8);
  animation: about-scan-sweep 0.9s linear infinite;
}

.header-container:hover::before,
.header-container:hover::after {
  opacity: 1;
}

@keyframes about-frame-jitter {
  0% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(1.5px, -1px);
  }
  100% {
    transform: translate(-1px, 1.5px);
  }
}

@keyframes about-scan-sweep {
  0% {
    /* 桌面标题全为绝对定位，容器高度为零，扫描条原本始终在同一位置。 */
    top: var(--scan-start, 0px);
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    top: var(--scan-end, 0px);
    opacity: 0;
  }
}

/* 悬停时叠加的 About 图层错位出红/蓝图影（RGB 分离感）；
   点击故障期间由 JS 内联 transform 接管，互不冲突 */
.header-container:hover .header:nth-child(2) {
  color: rgba(255, 0, 80, 0.55);
  transform: translateX(3px);
}

.header-container:hover .header:nth-child(3) {
  color: rgba(0, 200, 255, 0.55);
  transform: translateX(-3px);
}

.container {
  position: relative;
  /* 窄桌面给两侧旋转后的牌角预留空间。 */
  width: min(45rem, 83vw);
  height: 25rem;
  margin-top: 10rem;
}

.poker,
.poker_top {
  position: absolute;
  width: min(20rem, 36vw);
  height: 26rem;
  box-shadow: -5px -7px 5px rgba(130, 130, 130, 0.5);
  border-radius: 1.5rem;
  background: var(--about-card);
  transform-origin: bottom left;
}

/* 双面牌：overflow / backdrop-filter 会把 preserve-3d 压扁，
   裁切与毛玻璃必须下放到各个 face 上；顶牌无 3D 子元素，留在自身 */
.poker {
  cursor: pointer;
  transition: filter 0.3s ease, transform 0.3s ease;
  transform-style: preserve-3d;
}

.poker_top {
  overflow: hidden;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  z-index: 1000;
}

.poker:hover {
  filter: brightness(1.2);
  /* 悬浮抽出时的主题光晕（位移由 JS 沿卡片自身朝向设置） */
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.28),
    0 0 28px var(--primary-light);
}

/* 正反两面绝对定位铺满，各带 backface-visibility：
   每个面只在朝向观众时物理可见，翻面任意速度下正反面文字都不会互透 */
.card-face {
  position: absolute;
  inset: 0;
  border-radius: 1.5rem;
  overflow: hidden;
  background: var(--about-card);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.3rem 1.35rem 1.15rem;
}

/* 三级字体层级：
   ① 标题 —— 书法体（STKaiti/KaiTi），大字距、渐变鎏金
   ② 副题 —— 现代无衬线，中字重、宽字距，主色点睛
   ③ 正文 —— 宋体，舒展行高 + 书法体首字下沉，适合长文阅读 */

.back-title {
  font-family: var(--font-calligraphy);
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  text-align: center;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 0.9rem rgba(20, 184, 166, 0.32));
  margin-bottom: 0.15rem;
}

.back-desc {
  font-family: var(--font-ui);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: 0.11em;
  color: var(--primary-dark);
  text-align: center;
  padding: 0 0.25rem;
  margin-bottom: 0.5rem;
}

.back-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.32rem;
  margin-bottom: 0.6rem;
}

.back-tag {
  padding: 0.2rem 0.62rem;
  font-family: var(--font-ui);
  font-size: 0.66rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.06em;
  color: var(--primary-dark);
  background: rgba(20, 184, 166, 0.1);
  border: 1px solid rgba(20, 184, 166, 0.36);
  border-radius: 2rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.65),
    0 0 8px rgba(20, 184, 166, 0.14);
  white-space: nowrap;
}

.back-divider {
  position: relative;
  width: 78%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--primary-color) 28%,
    transparent 46%,
    transparent 54%,
    var(--primary-color) 72%,
    transparent 100%
  );
  margin-bottom: 0.55rem;
}

.back-divider::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5px;
  height: 5px;
  transform: translate(-50%, -50%) rotate(45deg);
  background: var(--primary-color);
  box-shadow: 0 0 8px rgba(20, 184, 166, 0.5);
}

.back-details {
  font-family: var(--font-serif-body);
  font-size: 0.89rem;
  font-weight: 400;
  line-height: 1.78;
  letter-spacing: 0.025em;
  color: var(--text-secondary);
  text-align: justify;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 0.1rem;
  scrollbar-width: none;
}

.back-details::-webkit-scrollbar {
  display: none;
}

/* 首字下沉：书法体大字，主色点题 */
.back-details::first-letter {
  font-family: var(--font-calligraphy);
  font-size: 2.5em;
  font-weight: 700;
  line-height: 0.9;
  float: left;
  margin: 0.08em 0.14em 0 0;
  color: var(--primary-dark);
  text-shadow: 0 2px 10px rgba(20, 184, 166, 0.22);
}

.dark .back-title {
  filter: drop-shadow(0 0 0.9rem rgba(167, 139, 250, 0.45));
}

.dark .back-desc {
  color: var(--primary-light);
}

.dark .back-tag {
  color: var(--primary-light);
  background: rgba(167, 139, 250, 0.14);
  border-color: rgba(196, 181, 253, 0.4);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 0 10px rgba(167, 139, 250, 0.2);
}

.dark .back-divider::after {
  box-shadow: 0 0 10px rgba(167, 139, 250, 0.55);
}

.dark .back-details::first-letter {
  color: var(--primary-light);
  text-shadow: 0 2px 12px rgba(167, 139, 250, 0.4);
}

.poker .card-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 3rem;
}

/* 扑克花色角标：牌面左上角；牌背整体预旋转 180°，翻面后 DOM 右上角即视觉右上角 */
.suit-corner {
  position: absolute;
  top: 1.05rem;
  z-index: 2;
  font-family: 'Segoe UI Symbol', 'Apple Symbols', 'Noto Sans Symbols 2', serif;
  font-size: 1.65rem;
  line-height: 1;
  color: var(--suit-color);
  text-shadow: 0 0 12px var(--suit-glow);
  pointer-events: none;
  user-select: none;
}

.suit-corner--front {
  left: 1.2rem;
}

.suit-corner--back {
  right: 1.2rem;
}

.suit-corner--red {
  --suit-color: #c23b4b;
  --suit-glow: rgba(194, 59, 75, 0.28);
}

.suit-corner--black {
  --suit-color: #1b2733;
  --suit-glow: rgba(27, 39, 51, 0.22);
}

.dark .suit-corner--red {
  --suit-color: #ff8794;
  --suit-glow: rgba(255, 135, 148, 0.4);
}

.dark .suit-corner--black {
  --suit-color: #ece8ff;
  --suit-glow: rgba(236, 232, 255, 0.32);
}

.poker .vertical-text {
  display: flex;
  flex-direction: column;
  gap: 1vmin;
}

.poker .vertical-text span {
  font-size: 10vmin;
  font-weight: 900;
  /* 浅色模式牌面为白色，文字用黑色保证可读 */
  color: #17222c;
  text-shadow: 0 0 1vmin rgba(255, 255, 255, 0.45);
  line-height: 1;
  display: block;
}

/* 深色模式覆盖为白字：作用域只给末段 span 加 [data-v]，.dark(html) 作为祖先限定符直接可用 */
.dark .poker .vertical-text span {
  color: #fff;
  text-shadow: 0 0 1vmin rgba(0, 0, 0, 0.5);
}

/* 顶牌上的书法条幅装饰（装裱卷轴风，跟随主题色） */
.mount {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding: 0 1rem;
  pointer-events: none;
}

/* 去掉横幅边框与黄条，书法图片直接浮在牌面上 */
.strip {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 74%;
  max-width: 42%;
  padding: 0;
}

.strip-left {
  transform: translateY(-1.5rem);
}

.strip-right {
  transform: translateY(1.5rem);
}

.strip img {
  height: 100%;
  max-width: 100%;
  width: auto;
  display: block;
  object-fit: contain;
  transition: transform 0.3s ease;
}

/* 朱红印章（受命于天图片） */
.seal {
  flex-shrink: 0;
  width: 3.6rem;
  height: 3.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.28));
}

.seal img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

/* 矮屏给进度环和切开后的两半标题留出空间。 */
@media (max-height: 799px) {
  .is-pinned .header-container { top: calc(9rem - 18vh); }
  .is-pinned .header { font-size: 8vh; }
  .is-pinned .container { width: min(90vh, 83vw); height: 50vh; }
  .is-pinned .poker,
  .is-pinned .poker_top { width: min(40vh, 36vw); height: 52vh; }
}

/* 过渡期间只覆盖显示姿态，不改写抽牌/换牌所记录的位置。 */
.about:is(.is-arriving, .is-departing) .poker,
.about:is(.is-arriving, .is-departing) .poker_top {
  transition: none !important;
  transform: var(--deal) !important;
}

.about:is(.is-arriving, .is-departing) .poker {
  opacity: var(--reveal, 0);
}

.about.is-arriving .header {
  opacity: var(--signal, 0);
  clip-path: var(--slice);
  transform: translateX(var(--offset));
  text-shadow: var(--split) 0 #ff0050, calc(-1 * var(--split)) 0 #00c8ff;
}

/* 横切光刃的亮点在最前端，后面留一段逐渐变细的光尾。 */
.cut { display: none; }

.is-departing .cut {
  display: block;
  position: absolute;
  z-index: 110;
  pointer-events: none;
  top: var(--cut-y);
  width: min(24rem, 80vw);
  height: 2px;
  opacity: var(--cut-light);
  transform: translateX(var(--cut-x));
  background: linear-gradient(90deg, transparent, var(--primary-color) 72%, white);
  filter: drop-shadow(0 0 4px var(--primary-color));
}

.cut::after {
  content: '';
  position: absolute;
  right: 0;
  top: -2px;
  width: 1.2rem;
  height: 6px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 0 10px 3px var(--primary-light);
}

.is-departing .header {
  opacity: var(--fade, 0);
  transform: var(--drop) !important;
  clip-path: inset(0 0 50%) !important;
}

.is-departing .header:nth-child(2) {
  clip-path: inset(50% 0 0) !important;
}

/* 末段已能抽牌，固定布局的层叠上下文也要能盖过导航。 */
.about.is-pinned:has(.about-flight-card) {
  z-index: 3500;
}

/* 抽牌遮罩：落牌后压暗页面，点击任意处原路放回（无关闭按钮） */
.flight-overlay {
  position: fixed;
  inset: 0;
  background: rgba(5, 9, 13, 0.55);
  z-index: 3500;
  cursor: pointer;
  opacity: 0;
}

@media (max-width: 768px) {
  /* 横向滑走前景牌，剩下的牌以底边为轴展开。 */
  .about {
    min-height: auto;
    padding: 1rem 0 0;
    justify-content: flex-start;
  }

  .header-container {
    --scan-start: -10%;
    --scan-end: 110%;
    margin-top: 0;
    height: 2.6rem;
    margin-bottom: 0.9rem;
  }

  .header {
    font-size: 2.15rem;
    font-weight: 500;
    letter-spacing: 0.32rem;
    margin-bottom: 0;
  }

  .container {
    --stack-card-w: min(80vw, 330px);
    --stack-card-h: clamp(386px, 104vw, 440px);
    width: 100%;
    height: var(--stack-card-h);
    margin-top: 0.5rem;
  }

  .poker {
    left: 50%;
    top: 0;
    width: var(--stack-card-w);
    height: var(--stack-card-h);
    margin: 0;
    transform-origin: bottom center;
    transform-style: flat;
    border-radius: 22px;
    background: transparent;
    box-shadow: none;
    transition: none;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    will-change: transform;
  }

  /* 横滑换牌，纵向保留页面滚动和长文阅读。 */
  .poker, .poker * { touch-action: pan-y pinch-zoom; }

  .poker.is-dragging {
    cursor: grabbing;
  }

  .poker:hover {
    filter: none;
    box-shadow: none;
  }

  .poker .card-back {
    transform: none;
    padding: 1.35rem 1.3rem 1.2rem;
    border-radius: inherit;
    border: 1px solid var(--lens-edge);
    background: var(--lens-fill);
    box-shadow: var(--lens-shadow);
    -webkit-backdrop-filter: var(--lens-blur);
    backdrop-filter: var(--lens-blur);
    backdrop-filter: blur(10px) saturate(165%) url(#lg-refract-card);
  }

  /* 后四张只画折光边和浅色底，不叠加模糊，也不让字迹穿过前景牌。 */
  .poker[aria-hidden="true"] .card-back {
    background: linear-gradient(130deg, var(--lens-edge), transparent 28%),
      color-mix(in srgb, var(--lens-accent) 32%, transparent);
    box-shadow: var(--lens-rim), 0 5px 12px #121b3c0d;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    pointer-events: none;
  }
  .poker[aria-hidden="true"] .card-back > * { visibility: hidden; }

  .suit-corner {
    top: 1.05rem;
    font-size: 1.45rem;
  }

  .suit-corner--back {
    right: 1.1rem;
  }

  .back-title {
    font-size: 1.75rem;
    margin-bottom: 0.2rem;
    letter-spacing: 0.18em;
    text-indent: 0.18em;
  }

  .back-desc {
    font-size: 0.82rem;
    line-height: 1.6;
    letter-spacing: 0.06em;
    margin-bottom: 0.6rem;
  }

  .back-tags {
    gap: 0.35rem;
    margin-bottom: 0.7rem;
  }

  .back-tag {
    font-size: 0.68rem;
    padding: 0.22rem 0.65rem;
  }

  .back-divider {
    width: 100%;
    margin-bottom: 0.75rem;
  }

  .back-divider::after {
    width: 5px;
    height: 5px;
  }

  .back-details {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 0.1rem;
    color: var(--text-primary);
    font-size: clamp(0.82rem, 3.8vw, 0.96rem);
    line-height: 1.72;
    text-align: justify;
  }

  .back-details::first-letter {
    font-size: 2.2em;
  }

}

/* 超窄屏（≤350px）：牌面更窄，收紧字号与行距，保证长牌文不溢出 */
@media (max-width: 350px) {
  .back-title {
    font-size: 1.6rem;
  }

  .back-desc {
    font-size: 0.78rem;
    margin-bottom: 0.5rem;
  }

  .back-details {
    font-size: 0.72rem;
    line-height: 1.62;
  }
}
</style>

<style>
/* 抽牌飞行的克隆牌挂在牌堆容器内（与原牌同一父级，便于沿用原层级），需全局样式。
   克隆同时保有 .poker 类，scoped 的 .poker[data-v] 特异度更高，
   position/left 等必须 !important 才能压过 absolute 定位——否则固定定位失效，
   坐标按视口算、渲染按文档流走，页面滚得越多牌偏得越远 */
.about-flight-card {
  position: fixed !important;
  left: 0 !important;
  top: 0 !important;
  margin: 0;
  z-index: 3600;
  cursor: pointer;
  will-change: transform;
  /* 掐掉 scoped .poker 继承的 transform 过渡：GSAP 逐帧写内联 transform，
     叠 CSS transition 会逐帧插值拖尾，动画发粘失真 */
  transition: none !important;
}

/* 飞行/翻面展示态不吃牌堆的悬停增亮与光晕（指针划过翻开的牌会闪，
   与翻面效果冲突），改用恒定的悬浮投影 */
.about-flight-card,
.about-flight-card:hover {
  filter: none !important;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45) !important;
}

/* 飞行克隆牌不显示牌面两个大字：收窄/升空瞬间保持干净白牌，落地翻面即见背面内容 */
.about-flight-card .vertical-text {
  display: none;
}
</style>
