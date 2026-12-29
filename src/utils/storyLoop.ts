import { clearLayer, phase } from './farewell'
import irisUrl from '@/assets/images/yuno-iris.webp'

// 取自页脚模型正面渲染的虹膜。只绘制眼睑和反射，不再启动第二个 Three 场景。
const iris = new Image()
iris.src = irisUrl
const tau = 2 * Math.PI
type Context = CanvasRenderingContext2D

// 四块独立的黑色平面，沿各自内侧的法线靠拢。用局部坐标画接缝投影，
// 后一片会遮住前一片的投影，黑场前再将所有高光和投影压成同一色值。
function shutters(ctx: Context, p: number, w: number, h: number) {
  const span = Math.hypot(w, h)
  const light = 1 - phase(p, 0.226, 0.294)
  for (let i = 0; i < 4; i++) {
    const t = p - i * 0.008
    const turn = phase(t, 0.033, 0.248)
    const close = phase(t, 0, 0.243)
    const half = (i % 2 ? w : h) / 2
    const edge = (half + 42) * (1 - close) - 24 * close
    ctx.save()
    ctx.rotate(i * tau / 4 + turn * 1.32)
    ctx.translate(0, -edge)
    const shadow = ctx.createLinearGradient(0, 0, 0, 40)
    shadow.addColorStop(0, `rgba(0,0,0,${0.83 * light})`)
    shadow.addColorStop(0.36, `rgba(0,0,0,${0.29 * light})`)
    shadow.addColorStop(1, 'transparent')
    ctx.fillStyle = shadow
    ctx.fillRect(-span, -1, span * 2, 41)
    const cloth = ctx.createLinearGradient(0, 0, 0, -span * 0.48)
    const tone = (v: number) => `rgb(${v * light},${v * light},${1.23 * v * light})`
    cloth.addColorStop(0, tone(32))
    cloth.addColorStop(0.035, tone(23))
    cloth.addColorStop(0.45, tone(11))
    cloth.addColorStop(1, tone(1))
    ctx.fillStyle = cloth
    ctx.fillRect(-span, -span, span * 2, span)
    ctx.fillStyle = tone(62)
    ctx.fillRect(-span, -1, 2 * span, 1)
    ctx.restore()
  }
}

// 眼睑曲线沿模型眼角取形。开合只移动眼睑，虹膜在其后保持圆润。
function lids(ctx: Context, open: number) {
  const upper = new Path2D()
  upper.moveTo(-180, 2)
  upper.bezierCurveTo(-122, 14 - 139 * open, 21, 42 - 173 * open, 128, 22 - 58 * open)
  upper.quadraticCurveTo(183, 9 - 21 * open, 222, -6)
  const aperture = new Path2D(upper)
  aperture.bezierCurveTo(170, 14 + 92 * open, 91, 32 + 89 * open, -14, 27 + 78 * open)
  aperture.quadraticCurveTo(-135, 22 + 79 * open, -180, 2)
  aperture.closePath()
  const lash = new Path2D(upper)
  lash.quadraticCurveTo(255, -8, 286, -31)
  lash.quadraticCurveTo(261, -20, 235, -24)
  lash.quadraticCurveTo(254, -36, 262, -55)
  lash.quadraticCurveTo(230, -23, 193, -27 - 15 * open)
  lash.bezierCurveTo(46, -20 - 91 * open, -79, 8 - 177 * open, -180, 2)
  const rim = ctx.createLinearGradient(-180, 0, 265, 0)
  rim.addColorStop(0, '#462d35')
  rim.addColorStop(0.43, '#885343')
  rim.addColorStop(0.8, '#492b2c')
  rim.addColorStop(1, '#130b12')
  ctx.fillStyle = rim
  ctx.fill(lash)
  ctx.strokeStyle = '#b97c64'
  ctx.lineWidth = 2.4
  ctx.stroke(aperture)
  ctx.strokeStyle = '#361e26'
  ctx.lineWidth = 7
  ctx.stroke(upper)
  ctx.save()
  ctx.globalAlpha *= open ** 4
  ctx.scale(1, open)
  ctx.fillStyle = '#593132'
  ctx.fill(new Path2D('M200 23 Q184 65 128 87 Q163 67 174 48 Q188 44 200 23'))
  ctx.strokeStyle = '#a16c54'
  ctx.lineWidth = 1.4
  ctx.stroke(new Path2D('M-144 -67 Q-57 -144 80 -102 M164 64 l16 -4 M151 73 l10 0'))
  ctx.restore()
  ctx.clip(aperture)
  const sclera = ctx.createRadialGradient(-30, 84, 12, 0, -42, 221)
  sclera.addColorStop(0, '#fff8f1')
  sclera.addColorStop(0.68, '#e2ced0')
  sclera.addColorStop(1, '#86575b')
  ctx.fillStyle = sclera
  ctx.fillRect(-185, -150, 420, 300)
}

function reflection(ctx: Context, x: number, y: number, size: number, color: string) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, size * 0.8, size, 0.48, 0, tau)
  ctx.fill()
}

function drawIris(ctx: Context, p: number, night: boolean) {
  ctx.beginPath()
  ctx.ellipse(0, 0, 112, 128, 0, 0, tau)
  ctx.clip()
  ctx.fillStyle = '#553d40'
  ctx.fillRect(-115, -130, 230, 260)
  if (iris.naturalWidth) ctx.drawImage(iris, -114, -101, 228, 216)
  const ring = ctx.createRadialGradient(0, 0, 42, 0, 0, 116)
  ring.addColorStop(0, '#190e1e')
  ring.addColorStop(0.32, '#915b4550')
  ring.addColorStop(0.73, '#efb67c5a')
  ring.addColorStop(1, '#1b101cec')
  ctx.fillStyle = ring
  ctx.fillRect(-115, -130, 230, 260)
  ctx.lineWidth = 0.85
  for (let i = 0; i < 108; i++) {
    ctx.rotate(tau / 108)
    ctx.strokeStyle = i % 3 ? '#ffdea342' : '#30112563'
    ctx.beginPath()
    ctx.moveTo(1, 52 + 8 * Math.sin(i * 49))
    ctx.quadraticCurveTo(4, 73, 0, 90 + 14 * Math.sin(i * 13))
    ctx.stroke()
  }
  const pupil = 57 - 10 * phase(p, 0.407, 0.487) + 29 * phase(p, 0.487, 0.64)
  ctx.fillStyle = '#130e19'
  ctx.beginPath()
  ctx.arc(0, 0, pupil, 0, tau)
  ctx.fill()
  const glint = ctx.createLinearGradient(0, -89, 0, 104)
  glint.addColorStop(0, '#0f0815ee')
  glint.addColorStop(0.55, '#26112608')
  glint.addColorStop(1, '#ffc3888f')
  ctx.fillStyle = glint
  ctx.fillRect(-115, -130, 230, 260)
  ctx.save()
  ctx.globalAlpha = 1 - phase(p, 0.53, 0.656)
  reflection(ctx, -64, -48, 15, '#fffbef')
  reflection(ctx, -42, -65, 5, '#fffaf0')
  reflection(ctx, 69, 44, 8, '#fff4decd')
  reflection(ctx, 58, 58, 3, '#fff')
  for (let i = 0; i < 22; i++) {
    const angle = i * 2.4 + p * 0.37
    const r = 55 + 38 * Math.abs(Math.sin(i * 13))
    reflection(ctx, r * Math.cos(angle), r * Math.sin(angle), 1 + i % 3, night ? '#cbddffbb' : '#ffe5c1ce')
  }
  ctx.restore()
  // 镜头穿过瞳孔：在这一层开孔，让后方实时运行的银河 / 湖岸直接接管画面。
  const world = phase(p, 0.447, 0.663)
  const radius = pupil * (0.58 + 0.68 * world)
  const hole = ctx.createRadialGradient(0, 0, radius * 0.74, 0, 0, radius)
  hole.addColorStop(0, `rgba(0,0,0,${world})`)
  hole.addColorStop(1, 'transparent')
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = hole
  ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius)
}

export function drawLoop(canvas: HTMLCanvasElement, p: number) {
  const w = canvas.clientWidth, h = canvas.clientHeight
  const ctx = clearLayer(canvas, w, h)
  if (!ctx) return
  ctx.save()
  ctx.translate(w / 2, h / 2)
  if (p < 0.294) shutters(ctx, p, w, h)
  else {
    ctx.fillStyle = '#000'
    ctx.fillRect(-w / 2, -h / 2, w, h)
    if (p > 0.347) {
      const open = phase(p, 0.35, 0.483)
      const zoom = phase(p, 0.455, 0.724)
      const base = Math.min(w / 1120, h / 680)
      const scale = base * Math.pow(Math.hypot(w, h) / (125 * base), zoom ** 1.8)
      ctx.scale(scale, scale)
      ctx.globalAlpha = phase(p, 0.347, 0.38)
      lids(ctx, open)
      ctx.translate(17 * (1 - open), 15 * (1 - open))
      drawIris(ctx, p, document.documentElement.classList.contains('dark'))
    }
  }
  ctx.restore()
}
