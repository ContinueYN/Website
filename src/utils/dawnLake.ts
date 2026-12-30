import { paintDawn } from './dawnSky'
import { buildWaterProgram } from './liquid'

// 云层往返周期（秒）。平缓换向，缩短在画面两端近乎静止的时间。
const CLOUD_PERIOD = 32
const cloudDrift = (t: number) =>
  Math.asin(0.97 * Math.sin(2 * Math.PI * t / CLOUD_PERIOD)) / Math.asin(0.97)

// 湖面以当前视口生成的离屏天空为反射源，坐标原点在左上方。
const lakeShader = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 color;
uniform sampler2D sky;
uniform sampler2D breeze;
uniform vec4 crop;
uniform float aspect;
uniform float time;

// 一张周期噪声图叠加不同方向、尺度的风浪。连续插值避免波峰跳动。
vec2 swell(vec2 p) {
  vec2 f = fract(p);
  vec2 st = floor(p) + f*f*(3.0-2.0*f);
  return texture(breeze, (st + 0.5) / 128.0).rg - 0.5;
}

void main() {
  float d = 1.0 - vUv.y; // 0 = 地平线，1 = 近景
  float perspective = 1.0 / (0.32 + d);
  vec2 p = vec2((vUv.x-0.5)*aspect*3.7, 23.0) * perspective;
  vec2 wind = time * vec2(0.24, -0.43);
  vec2 longWave = swell(p*0.68 + wind);
  vec2 wave = swell(p*vec2(1.36, 2.32) + longWave*0.76 - wind*1.4);
  vec2 fine = swell(p*vec2(3.7, 5.15) + wave*1.1 + wind*2.2);
  vec2 slope = longWave + wave*0.64 + fine*0.34;

  // 近处扰动更大，保留云的整体轮廓。远处逐渐压低振幅，消除地平线闪烁。
  float amplitude = smoothstep(0.0, 0.19, d) * (0.044 + 0.135*d);
  vec2 reflected = vec2(vUv.x, 1.0-0.80*d) + slope*amplitude*vec2(0.52/aspect, 1.0);
  vec2 uv = crop.xy + crop.zw*reflected;
  vec3 cloud = texture(sky, uv).rgb;
  vec3 water = mix(vec3(0.62,0.80,0.94), vec3(0.18,0.65,0.88), d);
  vec3 col = mix(cloud, water, 0.08 + d*(0.29 + 0.18*slope.y));
  col += vec3(0.12,0.10,0.077)*slope.y*smoothstep(0.0,0.15,d);

  // 仅朝向晨光的波面出现碎金反光；离开光路后只保留冷色的菲涅尔亮边。
  float dx = (uv.x-0.788)*aspect/crop.z;
  float sun = exp(-dx*dx/(0.007+0.035*d));
  float facing = 1.0 - smoothstep(0.0,0.11,abs(slope.y-0.50+0.24*d));
  float crest = smoothstep(0.47,0.74,slope.y);
  col += vec3(1.0,0.88,0.66)*sun*(0.14+0.85*facing)*smoothstep(0.0,0.15,d);
  col = mix(col,vec3(1.0,0.99,0.98),crest*(0.23 + 0.36*sun)*smoothstep(0.08,0.36,d));
  col = mix(vec3(1.0,0.964,0.94),col,smoothstep(0.0,0.016,d));
  color = vec4(col,1.0);
}`

function createWater() {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { alpha: false, depth: false, antialias: false })
  if (!gl) return null
  const program = buildWaterProgram(gl, lakeShader)
  gl.useProgram(program)
  const uniform = (key: string) => gl.getUniformLocation(program, key)
  const crop = uniform('crop'), time = uniform('time'), aspect = uniform('aspect')
  const sky = gl.createTexture(), noise = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, sky)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.activeTexture(gl.TEXTURE1)
  gl.bindTexture(gl.TEXTURE_2D, noise)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  const wind = new Uint8Array(128 * 128 * 2)
  for (let i = 0; i < wind.length; i++) wind[i] = Math.random() * 256
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, 128, 128, 0, gl.RG, gl.UNSIGNED_BYTE, wind)
  gl.uniform1i(uniform('breeze'), 1)

  return {
    setSky(layer: HTMLCanvasElement) {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, sky)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, layer)
    },
    draw(w: number, h: number, t: number, left: number, top: number, span: number) {
      if (gl.isContextLost()) return null
      // 只渲染水面，限制高分屏上的像素预算。
      const scale = Math.min(window.devicePixelRatio, 1.5, Math.sqrt(900000 / (w*h)))
      const width = Math.max(1, Math.round(w*scale)), height = Math.max(1, Math.round(h*scale))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform4f(crop, left, top, span, 1-top)
      gl.uniform1f(aspect, w/h)
      gl.uniform1f(time, t)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      return canvas
    },
    dispose() {
      gl.deleteTexture(sky)
      gl.deleteTexture(noise)
      gl.deleteProgram(program)
    }
  }
}

export function createDawnLake(redraw: () => void, fbm: Parameters<typeof paintDawn>[1], rng: Parameters<typeof paintDawn>[2]) {
  let sky: HTMLCanvasElement | null = null
  let water: ReturnType<typeof createWater> = null
  try {
    water = createWater()
  } catch (error) {
    console.warn('湖面着色器初始化失败，使用画布倒影', error)
  }
  let timer = 0
  let viewportW = 0, viewportH = 0
  let ready = false

  // 与银河相同：保留上一帧、按时间片重绘新尺寸，每次仅上传一次完整云层。
  function resize(w: number, h: number) {
    if (w === viewportW && h === viewportH) return
    window.clearTimeout(timer)
    viewportW = w
    viewportH = h
    ready = false
    const layer = document.createElement('canvas')
    const scale = Math.min(1, Math.sqrt(520000/(w*h*0.66)))
    layer.width = Math.max(1, Math.round(w*scale))
    layer.height = Math.max(1, Math.round(h*0.66*scale))
    const ctx = layer.getContext('2d', { willReadFrequently: true })
    if (!ctx) { ready = true; return }
    const job = paintDawn(ctx, fbm, rng)
    function pump() {
      const end = performance.now()+5
      do {
        if (job.next().done) {
          sky = layer
          water?.setSky(layer)
          ready = true
          redraw()
          return
        }
      } while (performance.now() < end)
      timer = window.setTimeout(pump, 0)
    }
    pump()
  }

  return {
    resize,
    get ready() { return ready },
    draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
      if (!sky) {
        const base = ctx.createLinearGradient(0, 0, 0, h)
        base.addColorStop(0, '#9ad1fc')
        base.addColorStop(0.66, '#ffeaec')
        base.addColorStop(1, '#94cef0')
        ctx.fillStyle = base
        ctx.fillRect(0, 0, w, h)
        return
      }
      const horizon = Math.round(h*0.66), lakeH = h-horizon
      const iw = sky.width, ih = sky.height
      // 重建时按新视口等比取景，锚定地平线。云和倒影始终使用同一个窗口。
      // 左右各留出至少 5% 的移动空间，等比放大以免改变云团形状。
      const scale = Math.max(w/iw, horizon/ih) / 0.9
      const span = w/(iw*scale)
      const top = 1 - horizon/(ih*scale)
      const left = (1-span)*0.5 - 0.048*cloudDrift(t)
      ctx.drawImage(sky, left*iw, top*ih, span*iw, (1-top)*ih, 0, 0, w, horizon+1)
      const surface = water?.draw(w, lakeH, t, left, top, span)
      if (surface) {
        ctx.drawImage(surface, 0, horizon, w, lakeH)
        return
      }

      // 无 WebGL2 时也保留倒影和水色，以窄条采样近似波面。
      const step = Math.max(2, Math.ceil(lakeH/160))
      for (let y = 0; y < lakeH; y += step) {
        const d = y/lakeH
        const bend = Math.sin(y*0.38+t) + 0.6*Math.sin(y*0.81-t*1.3)
        const sy = ih * (1 - (1-top)*d*(0.80+0.043*bend))
        const sx = Math.min(1-span, Math.max(0, left+0.009*d*bend))
        ctx.drawImage(sky, sx*iw, Math.max(0,sy-2), span*iw, 2, 0, horizon+y, w, step+1)
      }
      const tint = ctx.createLinearGradient(0, horizon, 0, h)
      tint.addColorStop(0, '#fff8f420')
      tint.addColorStop(1, '#359ad965')
      ctx.fillStyle = tint
      ctx.fillRect(0, horizon, w, lakeH)
    },
    dispose() {
      window.clearTimeout(timer)
      water?.dispose()
    }
  }
}
