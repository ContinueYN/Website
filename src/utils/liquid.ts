/**
 * 实时液体：一维弹簧-波动高度场 + WebGL2 光学着色器。
 *
 * 物理层不变：把液面离散成 n 根水柱，回复力 + 相邻耦合构成真正的波动方程，
 * 扰动会传播、在壁面反射、叠加并阻尼；对外暴露的交互 API 与之前完全一致。
 *
 * 渲染层换成 GPU 片段着色器：
 *   - 由平滑高度剖面实时求波面斜率与法线，驱动镜面高光、柔和反射与菲涅尔亮线
 *   - 顶面按波面法线计算天空反射与受光面片
 *   - 水体按深度做 Beer-Lambert 风格吸收，两侧带壁厚与玻璃边缘反光
 *   - 水下用旋转/扭曲的正弦干涉网络生成有机焦散，随波面与冲击波折射
 *   - 冲击波只作为水下折射扰动与高光出现，不再画成独立霓虹圈
 *   - 不支持 WebGL2 时回退到极简 Canvas2D 绘制，保证功能不断档
 */

type RGB = [number, number, number]

const hexToRgb = (v: string, fallback: RGB): RGB => {
  const m = v.trim().match(/^#([0-9a-f]{3,8})$/i)
  if (!m) return fallback
  let s: string = m[1]!
  if (s.length === 3) s = s.split('').map((c) => c + c).join('')
  const n = parseInt(s.slice(0, 6), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const WHITE: RGB = [255, 255, 255]

export interface LiquidOptions {
  /** 水柱数量：越多波越细腻，代价是每帧计算量 */
  columns?: number
  /** 静止液面距容器顶部的比例（0 = 满，1 = 空） */
  fill?: number
  /** 波速系数（列/秒²），越大波跑得越快 */
  couple?: number
  /** 整体浓度系数 */
  alpha?: number
  /** 壁面爬升（px）：液体在容器壁上略微上扬 */
  wallClimb?: number
  /** 平时自发的轻微涟漪强度（0 = 静止时完全不动），越小间隔越久 */
  idle?: number
  /** 常态微波的幅度（px）：让液面永远有轻微起伏，0 = 静止时完全平 */
  ambient?: number
  /** 液面顶面的透视厚度（px）：0 = 正侧面看，不画顶面 */
  surfaceDepth?: number
  maxDpr?: number
}

/** 一圈正在扩散的冲击波（CSS 像素坐标） */
interface Ring {
  x: number
  y: number
  /** 当前半径；负数 = 还没出生（尾随的那一圈） */
  r: number
  /** 扩散速度（px/s） */
  speed: number
  /** 消失半径 */
  max: number
  /** 扫过液面时给水柱的加速度（px/s²） */
  strength: number
  /** 波前厚度（px） */
  width: number
  /** 亮度系数 */
  alpha: number
}

const SUB_DT = 1 / 240 // 物理子步长（显式积分的稳定上限约 1/120）
const TENSION = 62 // 回复力：决定晃荡周期（约 0.8s）
const DAMP = 1.9 // 速度阻尼（1/s）：波大约 1.5s 平息
const LEVEL_K = 120 // 液面升降弹簧刚度
const LEVEL_C = 22 // 液面升降阻尼（临界阻尼 ≈ 2√K）
const TURBULENCE = 0.055 // 液面升降时带出的湍流强度
const GRAVITY = 2600 // 自由落体加速度（px/s²）：比真实值大，落得干脆

const PHASE_A = 5.2 // 两列常态微波从左壁到右壁的相位跨度
const PHASE_B = 9.4
const PROFILE_W = 192 // 传给 GPU 的平滑液面剖面采样数
const MAX_RINGS = 8 // 着色器同时感知的冲击波数量

const VERT_SHADER = `#version 300 es
precision highp float;

out vec2 vUv;

void main() {
  vec2 pos[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
  vec2 p = pos[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`

// 容器内、杯口和正在融化的字形使用同一组折射纹理。
export const causticGLSL = `
float causticNetwork(vec2 q, float t) {
  // 迭代折射近似：每个像素的光线被流动波面反复弯折，
  // 汇聚处自然形成大小不一、弯曲连续的亮斑，而不是规则的网线
  vec2 p = q * 1.9 - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < 3; n++) {
    float tt = t * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    vec2 d = vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten));
    c += 1.0 / max(length(d), 0.001);
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 9.0) * 1.8, 0.0, 1.0);
}
`

const FRAG_SHADER = `#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uDpr;
uniform sampler2D uProfile;
uniform float uDepth;
uniform float uAlpha;
uniform vec3 uLight;
uniform vec3 uMain;
uniform vec3 uDark;
uniform vec4 uRings[${MAX_RINGS}];
uniform float uRingA[${MAX_RINGS}];

const int PROFILE_W = ${PROFILE_W};

vec4 over(vec4 dst, vec3 src, float sa) {
  float a = clamp(sa, 0.0, 1.0);
  return vec4(src * a + dst.rgb * (1.0 - a), a + dst.a * (1.0 - a));
}

vec2 sampleProfile(float xPx) {
  float fx = clamp(xPx / max(uRes.x, 1.0), 0.0, 1.0) * float(PROFILE_W - 1);
  int i0 = int(floor(fx));
  int i1 = min(i0 + 1, PROFILE_W - 1);
  float t = fx - float(i0);
  vec2 a = texelFetch(uProfile, ivec2(i0, 0), 0).rg;
  vec2 b = texelFetch(uProfile, ivec2(i1, 0), 0).rg;
  return mix(a, b, t);
}

float microRipple(vec2 p, float t) {
  vec2 q = p / max(48.0, min(uRes.x, uRes.y) * 0.22);
  return sin(q.x * 7.4 + q.y * 3.2 + t * 1.3) * 0.5
       + sin(q.x * 4.3 - q.y * 6.1 - t * 0.95) * 0.32
       + sin((q.x + q.y) * 9.3 + t * 1.7) * 0.18;
}

${causticGLSL}

void main() {
  vec2 p = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  vec2 prof = sampleProfile(p.x);
  float frontY = prof.x;
  float backY = prof.y;

  if (frontY > uRes.y + 3.0) {
    fragColor = vec4(0.0);
    return;
  }

  float aa = max(0.7 / max(uDpr, 1.0), 0.35);
  float slope = clamp((sampleProfile(p.x + 2.2).x - sampleProfile(p.x - 2.2).x) / 4.4, -1.8, 1.8);

  // 冲击波涟漪：只作为水下折射扰动与局部高光
  float ringGlow = 0.0;
  vec2 ringGrad = vec2(0.0);
  for (int i = 0; i < ${MAX_RINGS}; i++) {
    vec4 r = uRings[i];
    if (r.z <= 0.0 || r.w <= 0.0) continue;
    vec2 dv = p - r.xy;
    float dist = length(dv) + 0.001;
    float g = exp(-pow((dist - r.z) / r.w, 2.0)) * uRingA[i];
    float wave = cos((dist - r.z) / r.w * 2.6);
    ringGlow += g * (0.45 + 0.55 * wave);
    ringGrad += (dv / dist) * wave * g;
  }

  float frontMask = smoothstep(frontY - aa, frontY + aa, p.y);
  float planeMask = uDepth > 0.0
    ? smoothstep(backY - aa, backY + aa, p.y) * (1.0 - smoothstep(frontY - aa, frontY + aa, p.y))
    : 0.0;

  vec4 res = vec4(0.0);

  // ---------- 液体本体 ----------
  if (frontMask > 0.001) {
    float depth01 = clamp((p.y - frontY) / max(uRes.y - frontY, 1.0), 0.0, 1.0);

    // Beer-Lambert 风格深度吸收：浅处通透、深处色浓
    vec3 cBody = mix(uLight, uMain, smoothstep(0.0, 0.42, depth01));
    cBody = mix(cBody, uDark, smoothstep(0.30, 1.0, depth01) * 0.9);
    float aBody = mix(0.17, 0.58, pow(depth01, 0.62)) * uAlpha;

    // 两侧壁厚压暗 + 菲涅尔边缘亮带（左浅右深，给光一个方向）
    float edgePx = min(p.x, uRes.x - p.x);
    float edgeW = max(10.0, min(34.0, uRes.x * 0.06));
    float wallT = exp(-edgePx / edgeW);
    cBody = mix(cBody, uDark, wallT * 0.42);

    float rimW = max(0.9, edgeW * 0.10);
    float rim = exp(-edgePx / rimW);
    float rimSoft = exp(-edgePx / (edgeW * 0.9));
    float sideBias = p.x < uRes.x * 0.5 ? 1.12 : 0.88;
    vec3 rimCol = mix(uLight, vec3(1.0), 0.7);
    cBody += rimCol * (rim * 0.55 + rimSoft * 0.15) * sideBias;
    aBody += (rim * 0.30 + rimSoft * 0.06) * sideBias;

    // 水下焦散：局部汇聚的柔和亮斑，随波面斜率与冲击波一起折射
    float scale = max(58.0, min(uRes.x, uRes.y) * 0.30);
    vec2 q = (p - vec2(0.0, frontY)) / scale;
    q += vec2(slope * depth01 * 0.2, 0.0);
    q += ringGrad * 0.06;
    float caMask = smoothstep(0.03, 0.24, depth01) * (1.0 - smoothstep(0.78, 1.0, depth01));
    float ca = causticNetwork(q, uTime) * caMask;
    vec3 caCol = mix(uLight, vec3(1.0), 0.55);
    cBody += caCol * ca * 0.26;
    aBody += ca * 0.04;

    cBody += caCol * ringGlow * 0.10;
    aBody += ringGlow * 0.025;

    // 液面下方的折射暗边
    float darkEdge = exp(-5.0 * pow((p.y - frontY - 2.8) / 2.6, 2.0));
    cBody *= 1.0 - 0.34 * darkEdge;
    cBody = clamp(cBody, 0.0, 1.0);
    aBody = clamp(aBody, 0.0, 1.0);

    res = over(res, cBody, aBody * frontMask);
  }

  // ---------- 液面顶面（略带俯视的透视带） ----------
  if (planeMask > 0.001) {
    float span = max(frontY - backY, 0.001);
    float v = clamp((p.y - backY) / span, 0.0, 1.0);
    float micro = microRipple(p, uTime);
    vec2 nTop = normalize(vec2(slope * 1.5 + micro * 0.22, 1.0));
    float dTopA = dot(nTop, normalize(vec2(-0.32, 1.0)));
    float dTopB = dot(nTop, normalize(vec2(0.38, 1.0)));
    float topSpec = clamp(
      pow(clamp((dTopA - 0.985) / 0.015, 0.0, 1.0), 2.0) +
      pow(clamp((dTopB - 0.988) / 0.012, 0.0, 1.0), 2.0) * 0.55,
      0.0,
      1.0
    );
    float topSheen = pow(clamp((dTopA - 0.94) / 0.06, 0.0, 1.0), 2.0);

    vec3 skyCol = mix(vec3(1.0), uLight, 0.72);
    vec3 base = mix(uLight, uMain, 0.3 + 0.4 * v);
    vec3 cPlane = mix(base, skyCol, 0.18 + 0.18 * (1.0 - v));
    cPlane += vec3(1.0) * (topSpec * 0.85 + topSheen * 0.08);
    cPlane = clamp(cPlane, 0.0, 1.0);
    float aPlane = clamp((0.14 + 0.16 * v) * uAlpha + topSpec * 0.55 + topSheen * 0.025, 0.0, 1.0);
    res = over(res, cPlane, aPlane * planeMask);

    // 后缘细高光
    float lwEdge = max(0.42, 0.72 / max(uDpr, 1.0));
    float backLine = exp(-0.5 * pow((p.y - backY) / lwEdge, 2.0));
    res = over(res, mix(uLight, vec3(1.0), 0.5), backLine * 0.08 * planeMask);
  }

  // ---------- 空气-水界面：暗线 + 迎光波峰的局部高光 ----------
  vec2 nSurf = normalize(vec2(slope, 1.0));
  float dSurfA = dot(nSurf, normalize(vec2(-0.32, 1.0)));
  float dSurfB = dot(nSurf, normalize(vec2(0.38, 1.0)));
  float specSurf = clamp(
    pow(clamp((dSurfA - 0.985) / 0.015, 0.0, 1.0), 3.0) +
    pow(clamp((dSurfB - 0.988) / 0.012, 0.0, 1.0), 3.0) * 0.55,
    0.0,
    1.0
  );
  float sheenA = pow(clamp((dSurfA - 0.93) / 0.07, 0.0, 1.0), 2.0);
  float sheenB = pow(clamp((dSurfB - 0.935) / 0.065, 0.0, 1.0), 2.0);
  float sheenSurf = clamp(sheenA * 0.65 + sheenB * 0.25, 0.0, 1.0);
  float steep = clamp(abs(slope) * 1.2, 0.0, 1.0);

  float lw = max(0.42, 0.72 / max(uDpr, 1.0));
  // 液面下沿的折射暗线：让界面在浅色背景上也有厚度
  float underLine = exp(-0.5 * pow((p.y - frontY - 1.2) / (lw * 1.5), 2.0));
  res = over(res, uDark * 0.72, underLine * 0.16 * uAlpha);

  float lineCore = exp(-0.5 * pow((p.y - frontY) / lw, 2.0));
  float lineA = clamp(lineCore * (0.045 + 0.95 * specSurf + 0.025 * sheenSurf + ringGlow * 0.14), 0.0, 1.0);
  lineA = clamp(lineA * (0.65 + 0.7 * steep), 0.0, 1.0);
  vec3 lineCol = mix(uLight, vec3(1.0), 0.22 + 0.6 * specSurf);

  // 仅在迎光波峰处出现的柔光，避免整条液面变成横向灯带
  float bloom = exp(-abs(p.y - frontY) / 8.0) * (specSurf * 0.5 + sheenSurf * 0.012);
  res = over(res, lineCol, bloom * 0.32 * uAlpha);
  res = over(res, lineCol, lineA);

  fragColor = clamp(res, 0.0, 1.0);
}
`

const compileShader = (gl: WebGL2RenderingContext, type: number, src: string): WebGLShader => {
  const sh = gl.createShader(type)
  if (!sh) throw new Error('shader alloc failed')
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh) || 'shader compile failed'
    gl.deleteShader(sh)
    throw new Error(log)
  }
  return sh
}

export const buildWaterProgram = (gl: WebGL2RenderingContext, fragment = FRAG_SHADER): WebGLProgram => {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragment)
  const prog = gl.createProgram()
  if (!prog) throw new Error('program alloc failed')
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog) || 'program link failed'
    gl.deleteProgram(prog)
    throw new Error(log)
  }
  return prog
}

// 水柱数固定，前后两条曲线共用同一组采样位置和 Catmull-Rom 权重。
const profileSamples = (n: number) => {
  const offsets = new Uint32Array(PROFILE_W)
  const weights = new Float64Array(PROFILE_W * 4)
  const last = n - 1
  for (let j = 0; j < PROFILE_W; j++) {
    const k = j * 4
    const t = (j / (PROFILE_W - 1)) * last
    const i = Math.floor(t)
    const f = t - i
    const f2 = f * f
    const f3 = f2 * f
    offsets[j] = i * 4 // 每个节点按前高、后高、前切线、后切线排列
    weights[k] = 2 * f3 - 3 * f2 + 1
    weights[k + 1] = f3 - 2 * f2 + f
    weights[k + 2] = -2 * f3 + 3 * f2
    weights[k + 3] = f3 - f2
  }
  return { offsets, weights }
}

export class Liquid {
  readonly canvas: HTMLCanvasElement
  private o: Required<LiquidOptions>
  private w = 0
  private h = 0
  private dpr = 1
  private n: number
  private hgt: Float32Array
  private vel: Float32Array
  private ys: Float32Array
  private yb: Float32Array
  private turb: Float32Array
  private knots: Float64Array
  private ringDistances: Float64Array
  private phases: Float64Array
  private wallOffset: Float64Array
  private samples: ReturnType<typeof profileSamples>
  private levelY = 0
  private targetY = 0
  private levelVel = 0
  private explicitLevel = false
  private liftPx = 0 // 震开时液面被抬高的像素
  private holdTimer = 0 // 抬高后还要保持多久（秒）
  private ballistic = false // true = 液面只受重力（自由落体）
  private rings: Ring[] = [] // 正在扩散的冲击波圈
  private idleTimer = 1
  private hotTimer = 0 // 交互余波时长（秒）：期间全速推进并逐帧重绘
  private time = 0
  private isStatic = false
  private themeAlpha = 1
  private light: RGB = [210, 236, 255]
  private main: RGB = [141, 203, 255]
  private dark: RGB = [77, 147, 223]

  private gl: WebGL2RenderingContext | null = null
  private prog: WebGLProgram | null = null
  private vao: WebGLVertexArrayObject | null = null
  private profileTex: WebGLTexture | null = null
  private locs: Record<string, WebGLUniformLocation | null> | null = null
  private profileData = new Float32Array(PROFILE_W * 2)
  private ringsData = new Float32Array(MAX_RINGS * 4)
  private ringAlphaData = new Float32Array(MAX_RINGS)
  private hadRings = false
  private uniformsDirty = true
  private ctx2d: CanvasRenderingContext2D | null = null
  private fallbackLayer?: HTMLCanvasElement

  constructor(canvas: HTMLCanvasElement, opts: LiquidOptions = {}, sibling?: Liquid) {
    this.canvas = canvas
    this.o = {
      columns: 48,
      fill: 0.5,
      couple: 4000,
      alpha: 1,
      wallClimb: 2.5,
      idle: 1,
      ambient: 2.5,
      surfaceDepth: 0,
      maxDpr: 2,
      ...opts,
    }
    const n = (this.n = this.o.columns)
    this.hgt = new Float32Array(n)
    this.vel = new Float32Array(n)
    this.ys = new Float32Array(n)
    this.yb = new Float32Array(n)
    this.knots = new Float64Array((n + 1) * 4)
    this.ringDistances = new Float64Array(n)
    // 同组输入框只共享由列数和爬壁高度确定的只读表。波形、速度、纹理仍各自独立。
    if (sibling && sibling.n === n && sibling.o.wallClimb === this.o.wallClimb) {
      this.samples = sibling.samples
      this.turb = sibling.turb
      this.phases = sibling.phases
      this.wallOffset = sibling.wallOffset
    } else {
      this.samples = profileSamples(n)
      this.turb = new Float32Array(n)
      this.phases = new Float64Array(n * 2)
      this.wallOffset = new Float64Array(n)
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1)
        this.phases[2 * i] = t * PHASE_A
        this.phases[2 * i + 1] = t * PHASE_B
        this.wallOffset[i] = this.o.wallClimb * Math.exp(-Math.min(i, n - 1 - i) / 1.4)
        this.turb[i] =
          Math.sin(t * Math.PI * 2.3 + 0.6) * 0.6 + Math.sin(t * Math.PI * 5.1 + 2.1) * 0.4
      }
    }
    this.initGL()
    if (this.gl) {
      canvas.addEventListener('webglcontextlost', this.onContextLost)
      canvas.addEventListener('webglcontextrestored', this.onContextRestored)
    }
    this.refreshTheme()
  }

  // 已绑定 WebGL 的画布无法改用 2D。上下文被回收时，用同尺寸的相邻层接管绘制。
  private onContextLost = (event: Event) => {
    event.preventDefault()
    if (this.fallbackLayer) return
    const layer = this.canvas.cloneNode(false) as HTMLCanvasElement
    this.fallbackLayer = layer
    this.canvas.after(layer)
    this.canvas.hidden = true
    this.ctx2d = layer.getContext('2d')
    this.draw()
  }

  private onContextRestored = () => {
    this.initGL()
    if (!this.gl) {
      this.ctx2d = this.fallbackLayer?.getContext('2d') ?? null
      return
    }
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
    this.uniformsDirty = true
    this.canvas.hidden = false
    this.fallbackLayer?.remove()
    this.fallbackLayer = undefined
    this.ctx2d = null
    this.draw()
  }

  private initGL() {
    try {
      const gl = this.canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        powerPreference: 'high-performance',
      })
      if (!gl) {
        this.ctx2d = this.canvas.getContext('2d')
        return
      }
      const prog = buildWaterProgram(gl)
      const vao = gl.createVertexArray()
      const profileTex = gl.createTexture()
      if (!vao || !profileTex) throw new Error('webgl resources unavailable')

      // Each Liquid exclusively owns this context, with one program, VAO and profile texture.
      gl.bindVertexArray(vao)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, profileTex)
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, PROFILE_W, 1, 0, gl.RG, gl.FLOAT, null)

      gl.useProgram(prog)
      gl.uniform1i(gl.getUniformLocation(prog, 'uProfile'), 0)
      gl.disable(gl.BLEND)
      gl.disable(gl.DEPTH_TEST)
      gl.disable(gl.CULL_FACE)
      gl.clearColor(0, 0, 0, 0)

      const locs: Record<string, WebGLUniformLocation | null> = {}
      for (const name of [
        'uRes',
        'uTime',
        'uDpr',
        'uDepth',
        'uAlpha',
        'uLight',
        'uMain',
        'uDark',
        'uRings[0]',
        'uRingA[0]',
      ]) {
        locs[name] = gl.getUniformLocation(prog, name)
      }

      this.gl = gl
      this.prog = prog
      this.vao = vao
      this.profileTex = profileTex
      this.locs = locs
    } catch (err) {
      console.warn('Liquid WebGL2 初始化失败，回退 Canvas2D:', err)
      this.gl = null
      this.prog = null
      this.vao = null
      this.profileTex = null
      this.locs = null
      this.ctx2d = this.canvas.getContext('2d')
    }
  }

  /** 读取主题色（优先 --liquid-*，缺失时退回全局 --primary-*） */
  refreshTheme() {
    if (typeof window === 'undefined') return
    // 读取画布自身的计算样式：自定义属性沿祖先链继承，局部（如深色模式下的 Contact 标题）
    // 覆盖 --liquid-* 也能生效，未覆盖的液体仍拿到 :root / .dark 的全局配色
    const cs = getComputedStyle(this.canvas)
    const read = (name: string, fallback: RGB): RGB => {
      const v = cs.getPropertyValue(name).trim()
      return v ? hexToRgb(v, fallback) : fallback
    }
    this.light = read('--liquid-light', hexToRgb(cs.getPropertyValue('--primary-light'), this.light))
    this.main = read('--liquid-main', hexToRgb(cs.getPropertyValue('--primary-color'), this.main))
    this.dark = read('--liquid-dark', hexToRgb(cs.getPropertyValue('--primary-dark'), this.dark))
    // 深色底上液体太浓会糊成一片，整体调淡一档
    this.themeAlpha = document.documentElement.classList.contains('dark') ? 0.82 : 1
    this.uniformsDirty = true
  }

  get palette() {
    return { light: this.light, main: this.main, dark: this.dark, alpha: this.themeAlpha }
  }

  dispose() {
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored)
    this.fallbackLayer?.remove()
    this.fallbackLayer = undefined
    const gl = this.gl
    if (!gl) return
    gl.deleteVertexArray(this.vao)
    gl.deleteTexture(this.profileTex)
    gl.deleteProgram(this.prog)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    this.gl = null
  }

  /** 容器尺寸变化（CSS 像素） */
  resize(w: number, h: number) {
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, this.o.maxDpr)
    if (w === this.w && h === this.h && dpr === this.dpr) return
    this.w = w
    this.h = h
    this.dpr = dpr
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(h * dpr)
    if (this.fallbackLayer) {
      this.fallbackLayer.width = this.canvas.width
      this.fallbackLayer.height = this.canvas.height
    }
    this.gl?.viewport(0, 0, this.canvas.width, this.canvas.height)
    this.uniformsDirty = true
    if (!this.explicitLevel) {
      this.levelY = this.targetY = h * this.o.fill
      this.levelVel = 0
    }
  }

  /** 设置液面目标高度（距容器顶部，px）。液面带弹簧地升降到目标，途中会带出波浪 */
  setLevel(y: number, instant = false) {
    this.explicitLevel = true
    this.targetY = Math.max(-40, Math.min(this.h + 40, y))
    if (instant || this.isStatic) {
      this.levelY = this.targetY
      this.levelVel = 0
      this.ballistic = false
      this.liftPx = 0
      this.holdTimer = 0
      this.hotTimer = 0
      return
    }
    if (Math.abs(this.levelY - this.targetY) > 1) this.hotTimer = Math.max(this.hotTimer, 1.8)
  }

  /** 关闭动态：液面定格成一条轻微起伏的曲线（prefers-reduced-motion） */
  setStatic(on: boolean) {
    this.isStatic = on
    this.rings = []
    this.ballistic = false
    this.liftPx = 0
    this.holdTimer = 0
    this.hotTimer = 0
    if (!on) return
    this.vel.fill(0)
    for (let i = 0; i < this.n; i++) {
      this.hgt[i] = Math.sin((i / (this.n - 1)) * Math.PI * 1.6 + 0.4) * 2.2
    }
    this.levelY = this.targetY
    this.levelVel = 0
  }

  /** 在 x（0~1）处按一下：给附近水柱一个向下的初速度，波会向两侧传开 */
  plunge(x: number, strength: number, hot = true) {
    if (this.isStatic) return
    if (hot) this.hotTimer = Math.max(this.hotTimer, 2.4)
    const { n, vel } = this
    const sigma = Math.max(1.2, n * 0.07)
    for (let i = 0; i < n; i++) {
      const d = (i / (n - 1) - x) * n
      vel[i] = vel[i]! + strength * Math.exp(-(d * d) / (2 * sigma * sigma))
    }
  }

  /** 整体晃荡：按一阶模态（cos）给速度，液面先倾斜再回来荡几次 */
  slosh(strength: number, hot = true) {
    if (this.isStatic) return
    if (hot) this.hotTimer = Math.max(this.hotTimer, 2.4)
    const { n, vel } = this
    for (let i = 0; i < n; i++) {
      vel[i] = vel[i]! + strength * Math.cos((i / (n - 1)) * Math.PI)
    }
  }

  /**
   * 震开：以 (x, y) 为震源（x 为 0~1 的横向比例，y 为距容器顶部的像素，缺省取当前液面），
   * 向外扩散一圈圈冲击波；波前扫过液面时把水推开。
   * 液面整体被抬高 lift 像素并保持 hold 秒，然后自由落体落回原液面，落地时溅起。
   */
  blast(
    x: number,
    strength: number,
    opts: { lift?: number; hold?: number; y?: number; rings?: number } = {}
  ) {
    if (this.isStatic) return
    this.hotTimer = Math.max(this.hotTimer, 2.8)
    const cx = x * this.w // 震源允许落在容器外（波从外面扫进来）
    const cy = opts.y ?? this.surfaceAt(x)
    // 震源到容器四角的最远距离：波要跑这么远才把容器扫完
    const far = Math.max(
      Math.hypot(cx, cy),
      Math.hypot(this.w - cx, cy),
      Math.hypot(cx, this.h - cy),
      Math.hypot(this.w - cx, this.h - cy)
    )
    const speed = Math.max(520, far * 1.35)
    const count = Math.max(1, opts.rings ?? 3)
    for (let k = 0; k < count; k++) {
      // 尾随的几圈：稍晚出发、稍慢、稍弱 —— 读作「一圈圈荡开」而不是单个脉冲
      this.rings.push({
        x: cx,
        y: cy,
        r: -k * speed * 0.11,
        speed: speed * (1 - k * 0.06),
        max: far * 1.05 + 60,
        strength: strength * (k === 0 ? 1 : 0.55 / k),
        width: Math.max(16, this.w * 0.035) * (1 + k * 0.25),
        alpha: k === 0 ? 1 : 0.6,
      })
    }
    const lift = opts.lift ?? 0
    const hold = opts.hold ?? 0
    if (lift > 0 && hold > 0) {
      this.liftPx = Math.min(lift, this.h * 0.45)
      this.holdTimer = hold
      this.ballistic = false
    }
  }

  /** 自由落体落地：把下落速度转成液面波动（溅起） */
  private land(v: number) {
    const k = Math.min(v, 1200)
    this.slosh(k * 0.045)
    this.plunge(0.28, k * 0.05)
    this.plunge(0.72, k * 0.05)
  }

  // 在原始水面模拟上叠加倾倒，不把滚动反复产生的能量写回弹簧。
  private pour: { surface: number; slope: number; lift: number; progress: number } | null = null
  setPour(state: Liquid['pour']) {
    if (this.pour === state) return
    this.pour = state
    this.draw()
  }

  private surfaceY(x: number) {
    if (!this.pour) return this.levelY
    const { surface, slope, lift, progress } = this.pour
    const ripple = 7 * Math.sin(7 * x - 42 * progress) + 3 * Math.sin(14 * x + 56 * progress)
    return this.levelY + lift * (surface - this.levelY + ripple) + this.w * x * slope
  }

  /** 液面在 x（0~1）处的 y（CSS 像素，相对容器顶部） */
  surfaceAt(x: number): number {
    const f = Math.max(0, Math.min(1, x)) * (this.n - 1)
    const i = Math.min(this.n - 2, Math.floor(f))
    const a = this.hgt[i]!
    const b = this.hgt[i + 1]!
    return this.surfaceY(x) + a + (b - a) * (f - i)
  }

  /** 交互余波是否还在：期间全速推进并逐帧重绘；平时只保留慢速常驻微动 */
  isActive(): boolean {
    if (this.isStatic || !this.w) return false
    if (this.hotTimer > 0 || this.rings.length || this.ballistic || this.holdTimer > 0) return true
    if (Math.abs(this.levelY - this.targetY) > 0.1 || Math.abs(this.levelVel) > 0.5) return true
    const waveLimit = Math.max(2.8, this.o.ambient * 2.4)
    const velLimit = waveLimit * 12
    for (let i = 0; i < this.n; i++) {
      if (Math.abs(this.hgt[i]!) > waveLimit || Math.abs(this.vel[i]!) > velLimit) return true
    }
    return false
  }

  step(dt: number) {
    if (this.isStatic || !this.w) return
    const span = Math.min(Math.max(dt, 0), 0.05)
    const steps = Math.max(1, Math.round(span / SUB_DT))
    const h = span / steps
    const damp = Math.exp(-DAMP * h)
    const { n, hgt, vel, turb, phases } = this
    const couple = this.o.couple
    const amb = this.o.ambient
    const limit = this.h * (this.rings.length || this.ballistic ? 0.7 : 0.45)
    // 常态微波：两列不同波长/方向的行波。驱动力按"想要多少像素的起伏"反推，
    // 这样不管容器多大、波速多快，液面的起伏幅度都一致。
    const k1 = PHASE_A / (n - 1)
    const k2 = PHASE_B / (n - 1)
    const f1 = amb * (TENSION + couple * k1 * k1)
    const f2 = amb * 0.55 * (TENSION + couple * k2 * k2)

    for (let s = 0; s < steps; s++) {
      this.time += h
      // 液面基准升降：平时是临界阻尼弹簧；震开保持结束后只受重力（自由落体）
      if (this.ballistic) {
        this.levelVel += GRAVITY * h
        this.levelY += this.levelVel * h
        if (this.levelY >= this.targetY) {
          const v = this.levelVel
          this.levelY = this.targetY
          this.levelVel = 0
          this.ballistic = false
          this.land(v)
        }
      } else {
        const ty = this.targetY - this.liftPx
        this.levelVel += ((ty - this.levelY) * LEVEL_K - this.levelVel * LEVEL_C) * h
        this.levelY += this.levelVel * h
      }
      const push = this.levelVel * TURBULENCE * h
      const t = this.time

      // 环形冲击波：真正的圆波前，从震源向四周扩散；
      // 波前扫到液面某点时，把该处的水柱向外推开（远离震源的方向）
      const distances = this.ringDistances
      let cx = NaN
      let cy = NaN
      for (let k = this.rings.length - 1; k >= 0; k--) {
        const ring = this.rings[k]!
        ring.r += ring.speed * h
        if (ring.r > ring.max) {
          this.rings.splice(k, 1)
          continue
        }
        if (ring.r <= 0) continue
        const fade = 1 - ring.r / ring.max // 越远越弱
        const w2 = ring.width * ring.width
        // 遍历波圈时还未更新柱高，同一子步的同心波可以共用距离。
        if (ring.x !== cx || ring.y !== cy) {
          cx = ring.x
          cy = ring.y
          for (let i = 0; i < n; i++) {
            const px = (i / (n - 1)) * this.w
            const py = this.levelY + hgt[i]!
            distances[i] = Math.hypot(px - cx, py - cy)
          }
        }
        for (let i = 0; i < n; i++) {
          const d = distances[i]! - ring.r
          if (d > ring.width || d < -ring.width) continue
          const kk = Math.exp(-(d * d) / (0.5 * w2))
          // 波前把水顶起来（液面整体向上），横向分量由相邻水柱的耦合自然带出
          vel[i] = vel[i]! - ring.strength * fade * kk * h
        }
      }

      for (let i = 0; i < n; i++) {
        const self = hgt[i]!
        const left = i > 0 ? hgt[i - 1]! : self // 壁面：镜像 → 反射
        const right = i < n - 1 ? hgt[i + 1]! : self
        // 常态微波：两列不同波长/方向的行波，液面永远不会是一条死板的直线
        const wave =
          f1 * Math.sin(t * 1.7 + phases[2 * i]!) +
          f2 * Math.sin(t * 2.9 - phases[2 * i + 1]! + 1.3)
        const acc = -TENSION * self + couple * (left + right - 2 * self) + wave
        vel[i] = (vel[i]! + (acc + push * turb[i]!) * h) * damp
      }
      for (let i = 0; i < n; i++) {
        const v = hgt[i]! + vel[i]! * h
        hgt[i] = v > limit ? limit : v < -limit ? -limit : v
      }
    }

    if (this.hotTimer > 0) this.hotTimer = Math.max(0, this.hotTimer - span)

    // 震开后的保持时间到点：放开液面，让它自由落体
    if (this.holdTimer > 0) {
      this.holdTimer -= span
      if (this.holdTimer <= 0) {
        this.holdTimer = 0
        this.liftPx = 0
        this.ballistic = true
        this.levelVel = 0
      }
    }

    // 平时偶尔起一点涟漪：idle 越小，间隔越长、越轻，且不算交互余波
    if (this.o.idle > 0) {
      this.idleTimer -= span
      if (this.idleTimer <= 0) {
        this.plunge(0.08 + Math.random() * 0.84, (60 + Math.random() * 80) * this.o.idle, false)
        this.idleTimer = (1.8 + Math.random() * 2.8) / Math.max(0.25, Math.sqrt(this.o.idle))
      }
    }
  }

  // 转场只移动绘制基线，不覆盖表单交互的目标水位、速度或波形。
  private reveal = 1
  setReveal(progress: number) {
    if (this.reveal === progress) return
    this.reveal = progress
    this.draw()
  }

  private computeSurface(depth: number): number {
    const { n, hgt, ys, yb, wallOffset } = this
    const shift = Math.max(1, Math.round(n * 0.05))
    const fill = this.reveal
    const base = this.h + depth + 8
    // 标题常态的水面在画布上方，最后一小段再将其移出可视范围。
    const top = Math.max(-8, this.levelY)
    const level = base + (top - base) * fill + (this.levelY - top) * Math.max(0, fill * 10 - 9)
    const surge = Math.min(this.h * 0.04, 12) * Math.sin(Math.PI * fill)
    let front = Infinity
    for (let i = 0; i < n; i++) {
      const c = wallOffset[i]!
      const surface = fill === 1 ? this.surfaceY(i / (n - 1)) : level + surge * Math.sin(i / n * 7 + fill * 14)
      const y = surface + hgt[i]! - c
      const b = surface + hgt[Math.min(n - 1, i + shift)]! - c - depth
      ys[i] = y
      yb[i] = depth > 0 ? b : y
      if (y < front) front = y
    }
    return front
  }

  private buildProfile() {
    const { n, ys, yb, knots, profileData, samples: { offsets, weights } } = this
    // 先按水柱计算 Catmull-Rom 切线。相邻采样点共享前后缘的高度和切线。
    for (let i = 0; i < n; i++) {
      const prev = Math.max(0, i - 1)
      const next = Math.min(n - 1, i + 1)
      knots[4 * i] = ys[i]!
      knots[4 * i + 1] = yb[i]!
      knots[4 * i + 2] = (ys[next]! - ys[prev]!) * 0.5
      knots[4 * i + 3] = (yb[next]! - yb[prev]!) * 0.5
    }
    // 最后一列向右延拓为等高点，末端切线保持为零。
    knots[4 * n] = ys[n - 1]!
    knots[4 * n + 1] = yb[n - 1]!
    for (let j = 0; j < PROFILE_W; j++) {
      const k = j * 4
      const i = offsets[j]!
      const w0 = weights[k]!
      const w1 = weights[k + 1]!
      const w2 = weights[k + 2]!
      const w3 = weights[k + 3]!
      profileData[2 * j] =
        w0 * knots[i]! + w1 * knots[i + 2]! + w2 * knots[i + 4]! + w3 * knots[i + 6]!
      profileData[2 * j + 1] =
        w0 * knots[i + 1]! + w1 * knots[i + 3]! + w2 * knots[i + 5]! + w3 * knots[i + 7]!
    }
  }

  private packRings() {
    const { ringsData, ringAlphaData } = this
    ringsData.fill(0)
    ringAlphaData.fill(0)
    const count = Math.min(this.rings.length, MAX_RINGS)
    const start = this.rings.length - count
    for (let j = 0; j < count; j++) {
      const ring = this.rings[start + j]!
      if (ring.r <= 0) continue
      ringsData[j * 4] = ring.x
      ringsData[j * 4 + 1] = ring.y
      ringsData[j * 4 + 2] = ring.r
      // 着色器里当高斯波包的 sigma 用：比物理波前窄一些
      ringsData[j * 4 + 3] = Math.max(6, ring.width * 0.45)
      ringAlphaData[j] = ring.alpha * Math.pow(Math.max(0, 1 - ring.r / ring.max), 1.7)
    }
  }

  draw() {
    const { w, h } = this
    if (!w || !h) return
    const depth = this.o.surfaceDepth
    const front = this.computeSurface(depth)

    const gl = this.gl
    if (!gl || !this.prog || gl.isContextLost()) {
      this.drawFallback(front, depth)
      return
    }

    gl.clear(gl.COLOR_BUFFER_BIT)
    if (front > h + 2) return

    this.buildProfile()

    const locs = this.locs!
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      0,
      0,
      PROFILE_W,
      1,
      gl.RG,
      gl.FLOAT,
      this.profileData
    )

    gl.uniform1f(locs.uTime!, this.time)
    if (this.uniformsDirty) {
      gl.uniform2f(locs.uRes!, w, h)
      gl.uniform1f(locs.uDpr!, this.dpr)
      gl.uniform1f(locs.uDepth!, depth)
      gl.uniform1f(locs.uAlpha!, this.o.alpha * this.themeAlpha)
      gl.uniform3f(locs.uLight!, this.light[0] / 255, this.light[1] / 255, this.light[2] / 255)
      gl.uniform3f(locs.uMain!, this.main[0] / 255, this.main[1] / 255, this.main[2] / 255)
      gl.uniform3f(locs.uDark!, this.dark[0] / 255, this.dark[1] / 255, this.dark[2] / 255)
      this.uniformsDirty = false
    }
    // uniform 链接后默认为零，最后一圈消失时再清零一次。
    if (this.rings.length || this.hadRings) {
      this.packRings()
      gl.uniform4fv(locs['uRings[0]']!, this.ringsData)
      gl.uniform1fv(locs['uRingA[0]']!, this.ringAlphaData)
      this.hadRings = this.rings.length > 0
    }

    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  /** WebGL2 不可用时的极简兜底：保留液面轮廓与深度渐变 */
  private drawFallback(front: number, depth: number) {
    const ctx = this.ctx2d
    if (!ctx) return
    const { w, h, n, ys, yb } = this
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    if (front > h + 2) return

    const a = this.o.alpha * this.themeAlpha
    const dx = w / (n - 1)
    const body = new Path2D()
    body.moveTo(0, ys[0]!)
    for (let i = 1; i < n; i++) body.lineTo(i * dx, ys[i]!)
    body.lineTo(w, h)
    body.lineTo(0, h)
    body.closePath()

    const g = ctx.createLinearGradient(0, front, 0, h)
    g.addColorStop(0, `rgba(${this.light.join(',')}, ${0.18 * a})`)
    g.addColorStop(0.55, `rgba(${this.main.join(',')}, ${0.34 * a})`)
    g.addColorStop(1, `rgba(${this.dark.join(',')}, ${0.52 * a})`)
    ctx.fillStyle = g
    ctx.fill(body)

    if (depth > 0) {
      const plane = new Path2D()
      plane.moveTo(0, yb[0]!)
      for (let i = 1; i < n; i++) plane.lineTo(i * dx, yb[i]!)
      for (let i = n - 1; i >= 0; i--) plane.lineTo(i * dx, ys[i]!)
      plane.closePath()
      ctx.fillStyle = `rgba(${this.light.join(',')}, ${0.36 * a})`
      ctx.fill(plane)
    }

    ctx.beginPath()
    ctx.moveTo(0, ys[0]!)
    for (let i = 1; i < n; i++) ctx.lineTo(i * dx, ys[i]!)
    ctx.strokeStyle = `rgba(${WHITE.join(',')}, ${0.55 * a})`
    ctx.lineWidth = 1.2
    ctx.stroke()
  }
}
