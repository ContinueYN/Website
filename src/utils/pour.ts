import { phase, type Point } from './farewell'
import { buildWaterProgram, causticGLSL, type Liquid } from './liquid'

type Palette = Liquid['palette']
type Context = CanvasRenderingContext2D
type Glyph = Point & { ch: string, start: number }
export type TitleShape = Point & { unit: number, glyphs: Glyph[], font: string }

const { PI, sin, cos, min, max, sqrt } = Math
const flight = 0.114
const jetSegments = 48
export const release = 0.548

function bead(ctx: Context, x: number, y: number, rx: number, ry: number, angle = 0) {
  if (rx < 0.25 || ry < 0.25) return
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, angle, 0, PI * 2)
  ctx.fill()
}

// 同一时刻落在水柱不同高度的水来自不同的出杯时刻。按重力加速，
// 用速度近似计算截面收缩，停流后最后一段水仍继续落向水潭。
function pourJet(ctx: Context, source: Point, foot: Point, p: number, start: number, radius: number, far: Float64Array) {
  const head = min(1, (p - start) / flight)
  const tail = max(0, (p - release) / flight)
  if (head <= tail) return
  const dx = foot.x - source.x, dy = foot.y - source.y
  const count = jetSegments
  const path = new Path2D()
  const leading = phase(p, start, start + 0.024)
  for (let i = 0; i <= count; i++) {
    const t = tail + (head - tail) * i / count
    const born = p - t * flight
    const pressure = phase(born, start, start + 0.048) * (1 - phase(born, release - 0.11, release))
    const leadingDrop = leading * (1 - phase(born, start, start + 0.018))
    // 初涌与断流处的液体受表面张力收束成滴。
    const pulse = sin(112 * born) * 0.078 + sin(211 * born + 0.5) * 0.048
    const jet = 1.35 * t - 0.35 * t * t
    const sway = sin(PI * t) * (sin(65 * born) * 2.5 + 1.4 * sin(152 * born))
    const x = source.x + dx * jet + sway
    const y = source.y + dy * (0.055 * t + 0.945 * t * t)
    const vx = dx * (1.35 - 0.70 * t), vy = dy * (0.055 + 1.89 * t)
    const speed = max(1, Math.hypot(vx, vy))
    const contraction = sqrt(min(1, Math.abs(dx) * 1.35 / speed))
    const r = radius * (sqrt(pressure) + 0.52 * leadingDrop) * (contraction + 0.21 * t ** 12) * (1 + pulse)
    const nx = r * vy / speed, ny = -r * vx / speed
    path.lineTo(x + nx, y + ny)
    far[2 * i] = x - nx
    far[2 * i + 1] = y - ny
    if (i === count) bead(ctx, x, y, r, r)
  }
  for (let i = far.length - 2; i >= 0; i -= 2) path.lineTo(far[i]!, far[i + 1]!)
  path.closePath()
  ctx.fill(path)
  // 水柱断开时分离的小水珠，落点与主体略有错位。
  for (let j = 0; j < 6; j++) {
    const t = (p - (j < 3 ? start + 0.018 : release - 0.049) - j * 0.005) / flight
    if (t <= 0 || t >= 1) continue
    const r = (1.7 + (j % 3) * 1.2) * sin(t * PI) ** 0.6
    const x = source.x + dx * (1.35 * t - 0.35 * t * t) + (j % 2 ? 1 : -1) * (14 + j * 3) * t
    bead(ctx, x, source.y + dy * t * t, r, r * (1.2 + t * 0.55), 0.35)
  }
}

// 轮廓先坍缩，底端逐渐抽出液颈。脱离后每一滴都有独立的起跳时间和落点。
function dissolve(ctx: Context, title: TitleShape, foot: Point, p: number) {
  const { unit } = title
  ctx.save()
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  for (const [i, g] of title.glyphs.entries()) {
    const cx = title.x + unit * g.x, cy = title.y + unit * g.y
    const delay = p - g.start
    const pinch = phase(delay, 0, 0.067)
    const round = phase(delay, 0.016, 0.074)
    const gap = max(12, foot.y - cy)
    const fallTime = 0.036 + 0.078 * sqrt(min(1, gap / 356))
    const t = max(0, (delay - 0.066) / fallTime)
    if (t >= 1.1) continue
    const x = cx + 3 * sin(i * 2.4) * pinch
    const reach = min(44 * unit, gap * 0.26)
    const y = cy + reach * round
    const r = unit * (g.ch === '~' ? 14 : 23)
    if (pinch < 1) {
      ctx.save()
      ctx.translate(x, cy + reach * 0.38 * pinch)
      ctx.scale(unit * (1 - 0.91 * pinch), unit * (1 + 0.18 * sin(pinch * PI) - 0.65 * pinch))
      if (g.ch === '~') ctx.rotate(PI / 4)
      ctx.globalAlpha = 1 - phase(pinch, 0.56, 1)
      ctx.font = '700 ' + (g.ch === '~' ? 108 : 96) + 'px ' + title.font
      ctx.lineWidth = 5 + 14 * pinch
      ctx.strokeText(g.ch, 0, 32)
      ctx.fillText(g.ch, 0, 32)
      ctx.restore()
    }
    if (round <= 0) continue
    const target = foot.x - 13 + sin(4.3 * i) * 16
    const k = min(1, t), dx = target - x
    const xx = x + dx * k + sin(k * PI) * sin(i * 3.51) * 6
    const yy = y + (foot.y - y) * k * k
    const stretch = 1 + 0.62 * sin(PI * k) + 0.34 * sin(PI * round)
    const splash = phase(t, 0.91, 1.1)
    const size = r * sqrt(round) * (1 - splash)
    bead(ctx, xx, yy, size / stretch * (1 + 2 * splash), size * stretch, -0.48 * sin(PI * k))
    if (t < 0.44) {
      const neck = (1 - phase(t, 0, 0.44)) * sin(min(1, round) * PI / 2)
      bead(ctx, x, cy + (yy - cy) * 0.5, r * 0.48 * neck, (yy - cy) * 0.58 + r * neck, -Math.atan2(xx - x, max(1, yy - cy)))
    }
    if (t > 0.09 && t < 1) {
      const u = (t - 0.09) / 0.91
      const b = r * (0.21 + 0.065 * (i % 3)) * sin(u * PI)
      bead(ctx, x + dx * u - 5, y + (foot.y - y) * u * u, b, b * 1.4)
    }
  }
  ctx.restore()
}

function impact(ctx: Context, foot: Point, p: number, first: number) {
  const age = p - first
  if (age <= 0) return
  const scale = phase(age, 0, 0.036) * (1 - phase(p, 0.565, 0.686))
  const spread = scale * (21 + 42 * phase(age, 0, 0.16))
  bead(ctx, foot.x, foot.y, spread, spread * 0.19)
  for (let i = 0; i < 13; i++) {
    const t = (age - i * 0.018) / 0.065
    if (t < 0 || t > 1) continue
    const x = foot.x + (i % 2 ? 1 : -1) * t * (38 + 37 * cos(i * 2.1) ** 2)
    const y = foot.y - 4 * t * (1 - t) * (13 + 24 * sin(i * 3.47) ** 2)
    const r = scale * (2.3 + i % 4) * (1 - t * 0.65)
    bead(ctx, x, y, r, r * 1.36, i % 2 ? 0.56 : -0.56)
  }
}

// 只向 GPU 上传局部轮廓。不同尺度的覆盖率变化近似液滴表面法线，
// 相遇的水滴与水柱共享同一个曲面，没有叠色接缝。
const optics = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMask;
uniform vec2 uPixel;
uniform vec3 uLip;
uniform float uTime, uAlpha;
uniform vec3 uLight, uMain, uDark;
${causticGLSL}

float maskAt(vec2 uv, float lod) {
  return textureLod(uMask, uv, lod).a;
}
vec2 gradientAt(vec2 uv, float lod, float size) {
  vec2 d = uPixel * size;
  return vec2(maskAt(uv - vec2(d.x,0), lod) - maskAt(uv + vec2(d.x,0), lod),
              maskAt(uv - vec2(0,d.y), lod) - maskAt(uv + vec2(0,d.y), lod));
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 pos = uv / uPixel / uLip.z;
  float fine = maskAt(uv, 0.0);
  float soft = maskAt(uv, 1.4);
  float coverage = smoothstep(0.15, 0.87, mix(fine, soft, 0.47));
  if (coverage < 0.002) { fragColor = vec4(0); return; }

  float thick = maskAt(uv, 3.25);
  vec2 slope = gradientAt(uv, 1.1, 1.5) * 0.56 + gradientAt(uv, 2.65, 5.4) * 0.72;
  vec2 wobble = vec2(sin(pos.y * 0.12 - uTime * 4.0 + cos(pos.x * 0.13)),
                     sin(pos.x * 0.17 + uTime * 2.2 + sin(pos.y * 0.07)));
  vec3 n = normalize(vec3(slope + wobble * 0.088, mix(0.32, 1.0, thick)));
  vec2 q = (pos - vec2(0, uTime * 72.0)) / 68.0 + n.xy * 0.19;
  float ca = causticNetwork(q, uTime);
  float rim = pow(1.0 - n.z, 1.7);
  float spec = pow(max(0.0, dot(n, normalize(vec3(-0.78, -0.34, 0.65)))), 19.0);
  spec += 0.57 * pow(max(0.0, dot(n, normalize(vec3(0.63, 0.29, 0.69)))), 28.0);
  float depth = clamp(0.22 + 0.57 * thick + 0.28 * n.x + 0.10 * wobble.x, 0.0, 1.0);
  vec3 body = mix(uLight, uMain, smoothstep(0.0, 0.56, depth));
  body = mix(body, uDark, 0.87 * smoothstep(0.45, 1.0, depth));
  body += mix(uLight, vec3(1), 0.55) * ca * 0.31;
  body = mix(body, mix(uLight, vec3(1), 0.64), min(1.0, rim * 0.78 + spec));
  // 将出水口的折光逐渐过渡到杯内液面，不在玻璃边缘叠出第二个球形高光。
  vec2 delta = uLip.xy - pos;
  float jet = smoothstep(0.0, 43.0, length(delta));
  float flow = mix(smoothstep(-0.5, 20.0, delta.x), 1.0, smoothstep(20.0, 42.0, abs(delta.y)));
  body = mix(mix(uLight, uMain, 0.24), body, 0.24 + 0.76 * jet);
  float alpha = coverage * flow * clamp((0.24 + 0.34 * depth + 0.34 * rim + 0.55 * spec) * uAlpha, 0.0, 1.0);
  fragColor = vec4(body * alpha, alpha);
}`

export class PourLayer {
  private far = new Float64Array((jetSegments + 1) * 2)
  private mask = document.createElement('canvas')
  private ctx = this.mask.getContext('2d')!
  private gl: WebGL2RenderingContext | null
  private program?: WebGLProgram
  private tex?: WebGLTexture
  private clock?: WebGLUniformLocation | null
  private lip?: WebGLUniformLocation | null
  private dpr = 1
  private left = 0
  private progress = 0

  constructor(private canvas: HTMLCanvasElement) {
    const gl = this.gl = canvas.getContext('webgl2', { alpha: true, antialias: false })
    if (!gl) return
    const prog = this.program = buildWaterProgram(gl, optics)
    gl.useProgram(prog)
    this.tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, this.tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    this.clock = gl.getUniformLocation(prog, 'uTime')
    this.lip = gl.getUniformLocation(prog, 'uLip')
  }

  resize(foot: Point, titleLeft: number, palette: Palette) {
    // 出杯口和字形都在页脚落点附近，即使是超宽屏也不重绘全屏。
    const left = this.left = Math.floor(min(titleLeft - 20, foot.x - 106))
    const w = Math.ceil(foot.x + 238 - left)
    const h = Math.ceil(foot.y + 48)
    this.dpr = min(1.5, window.devicePixelRatio || 1)
    const { canvas, mask, gl, program } = this
    canvas.width = mask.width = Math.ceil(w * this.dpr)
    canvas.height = mask.height = Math.ceil(h * this.dpr)
    Object.assign(canvas.style, { left: left + 'px', top: '0px', width: w + 'px', height: h + 'px' })
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, -left * this.dpr, 0)
    if (!gl || !program) return
    gl.viewport(0, 0, mask.width, mask.height)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, mask.width, mask.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.uniform2f(gl.getUniformLocation(program, 'uPixel'), 1 / mask.width, 1 / mask.height)
    this.setColors(palette)
  }

  setColors(palette: Palette) {
    const { gl, program } = this
    if (!gl || !program) return
    const color = (name: string, [r, g, b]: Palette['light']) =>
      gl.uniform3f(gl.getUniformLocation(program, name), r / 255, g / 255, b / 255)
    color('uLight', palette.light)
    color('uMain', palette.main)
    color('uDark', palette.dark)
    gl.uniform1f(gl.getUniformLocation(program, 'uAlpha'), palette.alpha)
  }

  draw(source: Point, foot: Point, p: number, start: number, radius: number, title: TitleShape, palette: Palette) {
    const { ctx, mask, gl } = this
    this.progress = p
    ctx.clearRect(this.left, 0, mask.width / this.dpr, mask.height / this.dpr)
    ctx.fillStyle = ctx.strokeStyle = '#fff'
    dissolve(ctx, title, foot, p)
    pourJet(ctx, source, foot, p, start, radius, this.far)
    impact(ctx, foot, p, start + flight - 0.005)
    if (gl) {
      gl.uniform3f(this.lip!, source.x - this.left, source.y, this.dpr)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, mask)
      gl.generateMipmap(gl.TEXTURE_2D)
      this.shimmer()
    } else {
      const out = this.canvas.getContext('2d')!
      out.clearRect(0, 0, mask.width, mask.height)
      out.drawImage(mask, 0, 0)
      out.globalCompositeOperation = 'source-in'
      const g = out.createLinearGradient(0, 0, mask.width, mask.height)
      g.addColorStop(0, 'rgba(' + palette.light + ',0.65)')
      g.addColorStop(0.54, 'rgba(' + palette.main + ',0.7)')
      g.addColorStop(1, 'rgba(' + palette.dark + ',0.6)')
      out.fillStyle = g
      out.fillRect(0, 0, mask.width, mask.height)
      out.globalCompositeOperation = 'source-over'
    }
  }

  shimmer() {
    const { gl } = this
    if (!gl || gl.isContextLost()) return
    gl.uniform1f(this.clock!, performance.now() * 0.00045 + this.progress * 10)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  dispose() {
    if (this.tex) this.gl?.deleteTexture(this.tex)
    if (this.program) this.gl?.deleteProgram(this.program)
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext()
    this.mask.width = 0
  }
}
