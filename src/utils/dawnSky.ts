// 与银河共用相同的种子噪声。所有云团都在等比例像素坐标里生成，宽高只决定布局。
type Noise = (x: number, y: number, seed: number, octaves?: number) => number
const clamp = (a: number) => Math.max(0, Math.min(1, a))
const smooth = (x: number) => { const u = clamp(x); return u*u*(3-2*u) }

/** 对每一层求朝向观察者的云面高度，再沿光照方向分不同尺度采样。 */
function* cloudBank(
  ctx: CanvasRenderingContext2D, cx: number, bottom: number, radius: number,
  seed: number, far: boolean, fbm: Noise, random: () => number
) {
  const { width, height } = ctx.canvas
  const x0 = Math.max(0, Math.floor(cx-2.3*radius)), y0 = Math.max(0, Math.floor(bottom-2.4*radius))
  const w = Math.min(width, Math.ceil(cx+2.3*radius))-x0
  const h = Math.min(height, Math.ceil(bottom+0.35*radius))-y0
  if (w <= 0 || h <= 0) return
  const cloud = ctx.createImageData(w, h)
  const surface = new Float32Array(w*h)
  // 变形的最大位移不超过 0.22r，提前跳过云轮廓外的空白区域。
  const margin = Math.ceil(radius*0.22)+1
  const start = new Int32Array(h).fill(w), end = new Int32Array(h)
  // 用大小不一的团块搭出云塔，储存各团块向镜头凸出的深度。
  const puff = (x: number, y: number, r: number, depth: number) => {
    const px = cx-x0+x*radius, py = bottom-y0-y*radius, size = radius*r
    for (let j = Math.max(0, Math.floor(py-size-margin)); j < Math.min(h, py+size+margin); j++) {
      start[j] = Math.max(0, Math.min(start[j]!, Math.floor(px-size-margin)))
      end[j] = Math.min(w, Math.max(end[j]!, Math.ceil(px+size+margin)))
    }
    const endX = Math.min(w, Math.ceil(px+size)), endY = Math.min(h, Math.ceil(py+size))
    for (let j = Math.max(0, Math.floor(py-size)); j < endY; j++) {
      const dy = (j-py)/radius
      for (let i = Math.max(0, Math.floor(px-size)); i < endX; i++) {
        const dx = (i-px)/radius, q = r*r-dx*dx-dy*dy
        if (q <= 0) continue
        const k = j*w+i
        surface[k] = Math.max(surface[k]!, Math.sqrt(q) + depth*smooth(q*32))
      }
    }
  }
  for (let i = -3; i <= 3; i++) {
    const core = 1-Math.abs(i)/4
    const r = 0.18+core*(0.32+0.28*random())
    const x = i*0.51, y = r*(0.64+random()*0.64)
    puff(x, y, r, 0)
    for (let k = 0; k < 17; k++) {
      const angle = random()*6.2832, offset = Math.sqrt(random())*r*1.14
      puff(x+Math.cos(angle)*offset, y+Math.sin(angle)*offset,
        r*(0.17+0.37*random()), random()*r*0.7)
    }
  }
  yield
  // 轮廓和云内明暗一起扭曲；边界外不采样视口之外的零值，避免屏幕两端有直缝。
  const z = new Float32Array(w*h)
  const index = (x: number, y: number) => Math.max(0, Math.min(h-1, y))*w + Math.max(0, Math.min(w-1, x))
  for (let y = 0; y < h; y++) {
    const v = (y+y0-bottom)/radius
    for (let x = start[y]!; x < end[y]!; x++) {
      const u = (x+x0-cx)/radius
      const a = fbm(u*4.5, v*4.5, seed, 6)-0.5
      const b = fbm(v*5.2, u*5.2, seed+71, 5)-0.5
      const k = index(Math.round(x+radius*0.39*a), Math.round(y+radius*0.44*b))
      if (surface[k]!) z[y*w+x] = Math.max(0, surface[k]! + 0.27*a + 0.13*b)
    }
    yield
  }
  const dx = cx < width*0.78 ? 1 : -1
  const data = cloud.data
  const near = Math.max(1, Math.round(radius*0.035)), mid = near*3, large = near*9
  for (let y = 0; y < h; y++) {
    const altitude = (bottom-y-y0)/radius
    const opacity = smooth((altitude+0.18)*2.3)*(far ? 0.64 : 0.96)
    for (let x = start[y]!; x < end[y]!; x++) {
      const k = y*w+x, d = z[k]!
      if (!d) continue
      const light = 0.43 + altitude*0.19 + 0.92*d
        - 0.58*z[index(x+dx*near, y-near)]!
        - 0.44*z[index(x+dx*mid, y-mid)]!
        - 0.37*z[index(x+dx*large, y-large)]!
      const pink = smooth((light-0.12)/0.53), warm = smooth((light-0.5)/0.5)
      data[k*4] = 132 + 122*pink + 17*warm
      data[k*4+1] = 158 + 45*pink + 50*warm
      data[k*4+2] = 221 + 6*pink + 17*warm
      data[k*4+3] = 255*opacity*smooth(d*10)
    }
    yield
  }
  const layer = document.createElement('canvas')
  layer.width = w
  layer.height = h
  layer.getContext('2d')?.putImageData(cloud, 0, 0)
  ctx.drawImage(layer, x0, y0)
}

export function* paintDawn(ctx: CanvasRenderingContext2D, fbm: Noise, rng: (seed: number) => () => number) {
  const { width: w, height: h } = ctx.canvas
  const short = Math.min(h, w*0.9)
  const random = rng(2405)
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#78bdf5')
  sky.addColorStop(0.44, '#bcdcf9')
  sky.addColorStop(0.82, '#ffdfed')
  sky.addColorStop(1, '#ffe1cc')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)
  const glow = (x: number, y: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,'rgba(255,230,225,0)')
    ctx.fillStyle = g
    ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  glow(w*0.94,h*0.47,short*0.96,'#ffcbdfc4')
  yield
  // 高处薄云由不同频率的噪声拉成长丝，厚云则始终按等比例绘制。
  const veil = ctx.getImageData(0,0,w,h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x/short, v = y/short
      const warp = fbm(u*3,v*4,345,3)-0.5
      const n = fbm(u*3.8, v*33+warp*2.4-u*1.6,54,5)
      const a = smooth(3.1*(n+warp*0.52-0.52)) * 0.54
      const i = (y*w+x)*4
      for (let ch = i; ch < i+3; ch++) {
        const value = veil.data[ch]!
        veil.data[ch] = value + (255-value)*a
      }
    }
    yield
  }
  ctx.putImageData(veil, 0, 0)
  const bank = (x: number, y: number, size: number, seed: number, far = false) =>
    cloudBank(ctx, x*w, y*h, size*short, seed, far, fbm, rng(seed))
  // 横屏增加远处云团数量；竖屏将两侧云塔抬高，保留地平线和中间的留白。
  const count = Math.min(36, Math.ceil(w/(0.22*short)))
  for (let i = 0; i <= count; i++) {
    yield* bank(i/count, 1.01, 0.068 + random()*0.071, 236+i, true)
  }
  const portrait = smooth((1.8-w/h)/1.1)
  if (portrait > 0.25) {
    yield* bank(0.025,0.39,0.15*portrait,91,true)
    yield* bank(0.965,0.41,0.17*portrait,67,true)
  }
  yield* bank(0.16,0.99,0.26-0.1*portrait,181,true)
  yield* bank(0.93,0.94,0.33-0.11*portrait,143,true)
  yield* bank(0.02,0.94-0.12*portrait,0.46-0.15*portrait,43)
  yield* bank(0.99,0.98-0.13*portrait,0.38-0.1*portrait,124)
  yield* bank(0.08,1.035,0.21,127)
  yield* bank(0.97,1.025,0.17,95)
  const haze = ctx.createLinearGradient(0,h*0.84,0,h)
  haze.addColorStop(0,'#ffe8e500')
  haze.addColorStop(0.83,'#ffdfdc7a')
  haze.addColorStop(1,'#fff6ec')
  ctx.fillStyle = haze
  ctx.fillRect(0,h*0.84,w,h*0.16)
  glow(w*0.788,h*0.78,short*0.45,'#ffdebfbb')
  glow(w*0.788,h*0.78,short*0.19,'#fffce5')
  glow(w*0.788,h*0.78,short*0.066,'#ffffff')
}
