import { defineEventHorizon } from './eventHorizon'

// Quality tiers: the ray-traced scene is the expensive part, so each tier
// scales internal render resolution, geodesic steps, DPR cap, frame-rate cap
// and bloom chain length together.
const TIERS = {
  high: { scale: 1.25, steps: 260, dpr: 2, fps: 60, bloomLevels: 6 },
  medium: { scale: 1, steps: 220, dpr: 1.5, fps: 60, bloomLevels: 5 },
  low: { scale: 0.75, steps: 140, dpr: 1, fps: 30, bloomLevels: 4 },
  static: { scale: 1.5, steps: 240, dpr: 2, fps: 0, bloomLevels: 6 }
}
const EMERGENCY = { scale: 0.55, steps: 110, dpr: 1, fps: 24, bloomLevels: 4 }

// Palettes follow the site's two themes: translucent liquid-glass core with a
// white / light-blue / light-pink vortex over the light sky, electric
// blue-violet over the deep-indigo dark galaxy.
const THEMES = {
  light: {
    glass: 1,
    diskTint: [0.48, 0.78, 1.0],
    diskTint2: [1.0, 0.62, 0.80],
    glowTint: [1.0, 0.98, 1.02],
    highTint: [1.0, 1.0, 1.0],
    shadowTint: [0.012, 0.020, 0.030],
    diskTemp: 11500,
    diskGain: 1.25,
    exposure: 0.42,
    bloom: 0.14
  },
  dark: {
    glass: 0,
    diskTint: [0.88, 0.84, 1.40],
    glowTint: [0.74, 0.80, 1.36],
    highTint: [0.93, 0.97, 1.12],
    shadowTint: [0.004, 0.008, 0.032],
    diskTemp: 10500,
    diskGain: 1.25,
    exposure: 0.36,
    bloom: 0.10
  }
}

function isDarkTheme() {
  const app = document.getElementById('app')
  return document.documentElement.classList.contains('dark') || !!(app && app.classList.contains('dark'))
}

function isSoftwareRenderer(gl) {
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info')
    const name = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : ''
    return /swiftshader|software|llvmpipe/i.test(name)
  } catch {
    return false
  }
}

export function createBlackHole(container, options = {}) {
  if (!container) return null
  const tagName = defineEventHorizon()

  const weak =
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.connection && navigator.connection.saveData)

  let bh = document.createElement(tagName)
  bh.className = 'bh-host'
  const attrs = {
    preset: 'ice',
    'disk-temp': '11500',
    doppler: '0.16',
    bloom: '0.09',
    exposure: '0.38',
    elevation: '7',
    'auto-rotate': '0.7',
    interactive: 'false',
    quality: 'medium',
    paused: ''
  }
  for (const [k, v] of Object.entries(attrs)) bh.setAttribute(k, v)

  let destroyed = false
  let software = false
  let orb = null
  let themeObserver = null
  let isStatic = !!options.static
  let active = false
  let tier = null
  let locked = false
  let mediumWindows = 0
  let staticApplied = false
  let samplerRaf = 0
  let warmUntil = 0
  let windowStart = 0
  let lastTs = 0
  let frames = 0

  function fail() {
    if (destroyed) return
    themeObserver?.disconnect()
    stopSampler()
    if (orb) {
      orb.remove()
      orb = null
    }
    if (bh) {
      bh.removeEventListener('error', onElementError)
      if (bh.canvas) bh.canvas.removeEventListener('webglcontextlost', onContextLost)
      bh.remove()
      bh = null
    }
    container.classList.add('is-fallback')
  }

  function onElementError() {
    fail()
  }

  function onContextLost(e) {
    e.preventDefault()
    fail()
  }

  // Use the actual renderer for tier detection. Creating a second WebGL
  // context just to query the GPU can evict another canvas on mobile.
  bh.addEventListener('ready', (event) => {
    software = isSoftwareRenderer(event.detail.renderer.gl)
  }, { once: true })
  bh.addEventListener('error', onElementError)
  container.appendChild(bh)
  if (!bh) return null // synchronous WebGL initialization failure
  if (bh.canvas) bh.canvas.addEventListener('webglcontextlost', onContextLost)

  // Frosted disc behind the translucent core (light theme only): a real
  // backdrop blur of the scene behind the canvas, sized to the shadow radius.
  orb = document.createElement('div')
  orb.className = 'bh-orb'
  container.appendChild(orb)

  // 透明背景版：只渲染黑洞与吸积盘，天空/星云与暗角关闭，露出网站原背景
  const baseParams = {
    diskInner: 2.7,
    diskOuter: 11,
    nebula: 0,
    starDensity: 0,
    grain: 0.007,
    vignette: 0
  }

  let lastDark
  function applyTheme() {
    if (!bh) return
    const dark = isDarkTheme()
    if (lastDark === dark) return
    lastDark = dark
    bh.params = { ...baseParams, ...THEMES[dark ? 'dark' : 'light'] }
    container.classList.toggle('is-light', !dark)
  }

  let lastWidth = 0
  let lastHeight = 0
  function fit(redraw = true) {
    if (!bh || !container) return
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    if (w === lastWidth && h === lastHeight) return
    lastWidth = w
    lastHeight = h
    const aspect = w / Math.max(h, 1)
    // 透明背景后吸积盘需要完整收在舞台内：按舞台宽度反推相机距离，留出边距
    const fov = 50
    const tanHalf = Math.tan((fov * Math.PI) / 360)
    const distance = Math.max(4, Math.min(40, 15.2 / (tanHalf * Math.max(aspect, 0.45))))
    bh.setCamera({ distance, elevation: 7, fov, roll: -16 }, redraw)
    if (orb) {
      const holeR = 2.598 / distance / (2 * tanHalf)
      const dia = (2 * holeR * h).toFixed(1) + 'px'
      orb.style.width = dia
      orb.style.height = dia
    }
  }

  function applyTier(name, override) {
    if (!bh) return
    tier = name
    bh.dataset.quality = name
    bh.setTier(override || TIERS[name])
  }

  function startTier() {
    if (tier || !bh) return
    if (software) {
      applyTier('low', EMERGENCY)
      locked = true
      return
    }
    if (weak) {
      applyTier('low')
      locked = true
      return
    }
    applyTier('medium')
  }

  function stopSampler() {
    if (samplerRaf) cancelAnimationFrame(samplerRaf)
    samplerRaf = 0
    windowStart = 0
    frames = 0
    lastTs = 0
  }

  function evaluate(fps) {
    if (tier === 'medium') {
      // Never auto-upgrade past medium: keep the scroll-driven scenes smooth.
      if (fps < 20) {
        applyTier('low', EMERGENCY)
        locked = true
        return
      }
      if (fps < 30) {
        applyTier('low')
        locked = true
        return
      }
      mediumWindows++
      if (mediumWindows >= 2) locked = true
    } else {
      locked = true
    }
  }

  function sample(ts) {
    if (destroyed || !active || locked) {
      samplerRaf = 0
      return
    }
    if (ts < warmUntil) {
      samplerRaf = requestAnimationFrame(sample)
      return
    }
    if (!windowStart || (lastTs && ts - lastTs > 300)) {
      windowStart = ts
      frames = 0
    }
    lastTs = ts
    frames++
    if (ts - windowStart >= 2200) {
      const fps = frames / ((ts - windowStart) / 1000)
      windowStart = 0
      frames = 0
      lastTs = 0
      evaluate(fps)
      if (locked) {
        samplerRaf = 0
        return
      }
    }
    samplerRaf = requestAnimationFrame(sample)
  }

  function startSampler() {
    if (samplerRaf || locked || !active || isStatic || !bh) return
    warmUntil = performance.now() + 600
    windowStart = 0
    frames = 0
    lastTs = 0
    samplerRaf = requestAnimationFrame(sample)
  }

  function setStatic(on) {
    if (!bh) return
    const next = !!on
    if (next === isStatic && (next ? staticApplied : !staticApplied)) return
    isStatic = next
    if (isStatic) {
      active = false
      stopSampler()
      bh.setAttribute('paused', '')
      if (!staticApplied) {
        bh.setTier(TIERS.static)
        staticApplied = true
      }
    } else {
      staticApplied = false
      tier = null
      locked = false
      mediumWindows = 0
      bh.dataset.quality = 'medium'
    }
  }

  function setActive(on) {
    if (!bh || destroyed || isStatic) return
    const next = !!on
    if (next === active) return
    active = next
    if (active) {
      startTier()
      bh.removeAttribute('paused')
      startSampler()
    } else {
      stopSampler()
      bh.setAttribute('paused', '')
    }
  }

  function resize() {
    if (!bh) return
    fit()
  }

  // The initial palette update submits the first frame after camera and tier setup.
  fit(false)
  if (isStatic) {
    bh.setTier(TIERS.static, false)
    staticApplied = true
  }
  applyTheme()
  if (!bh) return null
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(applyTheme)
    const observe = (el) => themeObserver.observe(el, { attributes: true, attributeFilter: ['class'] })
    observe(document.documentElement)
    const app = document.getElementById('app')
    if (app) observe(app)
  }

  function destroy() {
    if (destroyed) return
    destroyed = true
    active = false
    if (themeObserver) {
      themeObserver.disconnect()
      themeObserver = null
    }
    stopSampler()
    if (orb) {
      orb.remove()
      orb = null
    }
    if (bh) {
      bh.removeEventListener('error', onElementError)
      if (bh.canvas) bh.canvas.removeEventListener('webglcontextlost', onContextLost)
      bh.remove()
      bh = null
    }
    container.classList.remove('is-fallback', 'is-light')
  }

  return {
    setCollapse(value) {
      if (bh) bh.collapse = value
    },
    setActive,
    setStatic,
    resize,
    destroy,
    get tier() {
      return tier
    }
  }
}
