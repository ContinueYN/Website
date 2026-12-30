/**
 * clusterIntro —— 3D 碎片球开场转场
 *
 *  - WebGPU 渲染器 + TSL 节点材质
 *  - IcosahedronGeometry(1,1) 拆解为 80 个外扩三棱柱面（BatchedMesh）
 *  - 黑白液态玻璃着色（菲涅尔边缘光 + 高光带）+ 悬停蓝粉渐变 + 自旋 + 扩散
 *  - 深度 Sobel 描边 + Bayer 抖动后处理
 *
 * 在参考实现之上新增的「点击 → 拼合成球 → 平铺马赛克」转场：
 *  - 点击球体（射线拾取隐形内球）触发
 *  - assembleGain 把噪声缩放收敛到 1 → 八十个碎面严丝合缝拼成完整球
 *  - 每个面的几何通过 a_base 属性塌缩为「标准半正方形三角」，再由实例矩阵
 *    插值到铺满视口的网格（40 格 × 2 = 80 菱形），形成盖满屏幕的彩色马赛克
 *  - onReveal 回调 → 宿主挂载内容，随后整层马赛克原位径向溶解为透明，露出下方网站
 *
 * 本模块含 three/webgpu，体积较大，由 ClusterIntro.vue 动态 import（App.vue 在
 * 加载完成时预热），避免拖慢首屏 window load。
 */
import * as THREE from 'three/webgpu'
import {
  pass,
  Fn,
  attribute,
  float,
  mx_noise_float,
  vec3,
  normalWorld,
  positionWorld,
  mix,
  dot,
  modelWorldMatrix,
  uniform,
  cameraPosition,
  distance,
  vec4,
  screenUV,
  length,
} from 'three/tsl'
import { sobel } from 'three/addons/tsl/display/SobelOperatorNode.js'
import { bayerDither } from 'three/addons/tsl/math/Bayer.js'
import { gsap } from 'gsap'

export interface ClusterIntroOptions {
  /** 马赛克盖满屏幕时回调（宿主在此挂载内容） */
  onReveal: () => void
  /** 首帧渲染完成回调（宿主让加载遮罩淡出，露出已开始旋转的小球） */
  onReady?: () => void
  onInteractive?: (enabled: boolean) => void
  onRenderFailure?: (error: unknown) => void
  /**
   * intro（默认）：开场流程，小球自旋等待点击。
   * return：回归流程，首帧即为盖满屏幕的马赛克（「碎开」的页面），
   * 稍后反向拼回并恰好封合成完整球，定格一拍裂开后进入自旋，等待点击重新进入网站。
   */
  mode?: 'intro' | 'return'
}

export interface ClusterIntroHandle {
  enter: () => void
  /** 开始退场：马赛克原位径向溶解为透明，露出下方页面 */
  startDissolve: () => void
  dispose: () => void
}

/** 退场溶解时长（秒） */
const DISSOLVE_DURATION = 1.2

const SPIN_SPEED = -0.4
/** 点击后碎片拼合成完整球 */
const ASSEMBLE_DURATION = 0.55
/** 完整球定格一拍再平铺开，让「拼成了球」被看清 */
const ASSEMBLE_HOLD = 0.2
/** 回归流程：反向封合成球后的定格时长，随后裂开成自旋的碎片球 */
const RETURN_SEAL_HOLD = 0.35
const RETURN_CRACK_DURATION = 0.55
const FLATTEN_DURATION = 1.1

/** 平铺目标：每个实例从「球心矩阵」插值到「屏幕网格矩阵」（three 无类型，按 any 处理） */
interface GridTarget {
  pos: any
  quat: any
  scale: number
  /** 到屏幕中心的归一化距离（0=中心，1=最远角），决定径向铺开/收起的先后 */
  d: number
}

type IntroState = 'spin' | 'assemble' | 'flatten' | 'return' | 'done'

/**
 * 给可能挂起的初始化步骤加超时（如无 WebGPU adapter 时 requestAdapter 可能永不返回）。
 * 超时直接 reject，由组件 catch 后降级到「跳过转场直接进网站」，避免站点被黑屏卡死。
 */
function withTimeout<T>(label: string, promise: Promise<T>, ms: number): Promise<T> {
  // 注意：定时器必须在 race 结束后再清除（.finally 回调），
  // 不能在函数末尾的 finally 块里 clearTimeout——那样会同步清掉刚创建的定时器，超时永不触发。
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(`[ClusterIntro] ${label} 超时（${ms}ms）`)), ms)
    promise.then(resolve, reject).finally(() => window.clearTimeout(timer))
  })
}

/** 把角度卷到 (-π, π]，视觉朝向不变（自旋角归零前先卷绕，避免长时间停留后倒转多圈） */
function wrapAngle(a: number): number {
  const twoPi = Math.PI * 2
  return a - Math.round(a / twoPi) * twoPi
}

export async function createClusterIntro(
  container: HTMLElement,
  opts: ClusterIntroOptions
): Promise<ClusterIntroHandle> {
  const renderer = new THREE.WebGPURenderer({ antialias: true })
  const init = renderer.init()
  try {
    await withTimeout('WebGPU renderer 初始化', init, 8000)
  } catch (error) {
    // 超时不会取消适配器请求。若它迟到，初始化成功后才可安全释放内部帧循环。
    void init.then(() => renderer.dispose(), () => {})
    throw error
  }
  try {
    return mountCluster(container, opts, renderer)
  } catch (error) {
    renderer.domElement.remove()
    renderer.dispose()
    throw error
  }
}

function mountCluster(container: HTMLElement, opts: ClusterIntroOptions, renderer: InstanceType<typeof THREE.WebGPURenderer>): ClusterIntroHandle {
  const disposed = { current: false }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(
    container.clientWidth || window.innerWidth,
    container.clientHeight || window.innerHeight
  )
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 20)
  camera.position.z = 4

  const scenePass = pass(scene, camera)
  const renderPipeline = new THREE.RenderPipeline(renderer, scenePass)

  // ---------- 后处理：深度 Sobel 描边 + Bayer 抖动（逐字移植参考） ----------
  /** 退场溶解进度：0=完整马赛克，1=完全溶解透明露出下方页面 */
  const dissolve = uniform(0)
  /** 溶解后半段马赛克颜色收敛目标：页面主题底色（浅色乳白 / 深色深空） */
  const bgTint = uniform(new THREE.Vector3(0.98, 0.95, 0.89))
  const tintColor = new THREE.Color()
  const scenePassColor = scenePass.getTextureNode()
  const scenePassDepth = scenePass.getTextureNode('depth')
  const scenePassSobel = sobel(scenePassDepth)
  const sobelPass = Fn(() => scenePassSobel.step(0.01))()
  const outputPass = Fn(() => {
    const result = scenePassColor.add(sobelPass)
    const rgb = bayerDither(result.rgb)
    // 径向噪点溶解：order 越大越先化开（四周先、中心后），噪点打散边界避免整层几何收缩
    const d = length(screenUV.sub(0.5)).mul(Math.SQRT2).clamp(0, 1)
    const grain = mx_noise_float(screenUV.mul(9.0)).add(1).mul(0.5)
    const order = d.mul(0.65).add(grain.mul(0.35)).clamp(0, 1)
    const delay = float(1).sub(order).mul(0.55)
    const local = dissolve.sub(delay).div(0.45).clamp(0, 1)
    const vis = float(1).sub(local.smoothstep(0, 1))
    // 快消失时颜色先向页面主题底色收敛，再整体透明，避免生硬叠加
    const tinted = mix(rgb, bgTint, local.mul(0.85))
    // 预乘 alpha 输出：画布透明处直接透出下方页面
    return vec4(tinted.mul(vis), scenePassColor.a.clamp(0, 1).mul(vis))
  })()
  renderPipeline.outputNode = outputPass

  // ---------- TSL uniforms ----------
  const hoverPointWS = uniform(vec3(0))
  const effectStrength = uniform(0)
  /** 径向分离增益：1=簇状（参考效果）；平铺→0（塌缩为标准半正方形三角） */
  const radialGain = uniform(1)
  /** 拼合度：0=裂开簇状（噪声缩放带缝隙）；1=缩放精确收敛到 1，八十面拼成完整球 */
  const assembleGain = uniform(0)
  /** 平铺时把配色从「参考暗簇」渐变为「马赛克彩色」 */
  const flattenMix = uniform(0)

  // 悬停衰减函数：世界坐标点到 hoverPointWS 的距离 → [0,1]
  // （用「1 - smoothstep(近, 远)」而不是反向的 smoothstep(远, 近)：后者在 WGSL/GLSL 里属未定义行为）
  const hoverEffectFn = Fn(([p]: [unknown]) => {
    return float(1)
      .sub(distance(p, hoverPointWS).clamp(0, 1).smoothstep(0.2, 0.8))
      .mul(effectStrength)
  })

  // ---------- 内球材质：不可见，仅作拾取目标 ----------
  // 注意：必须是 FrontSide。three 的 Mesh.raycast 会按 material.side 决定命中哪一面，
  // BackSide 只会命中「背向相机」的那半球 → 悬停点落在球背面，正面的碎面永远够不着，
  // 于是「移入没反应、只有透过缝隙看到的背面在变色」。
  const InnerMaterial = new THREE.MeshBasicNodeMaterial({
    side: THREE.FrontSide,
    colorWrite: false,
    depthWrite: false,
  })
  InnerMaterial.colorNode = Fn(() => hoverEffectFn(positionWorld))()

  // ---------- 簇材质 ----------
  const scaleMin = float(0.15)
  const scaleMax = float(0.75)
  const centered = attribute('position', 'vec3')
  /**
   * 面心（球心坐标系）。必须用显式的 a_centroid 属性：
   * NodeMaterial.setupPosition 中 batch() 先于 positionNode 执行，positionNode 内部
   * 读到的 positionLocal 还没应用批处理矩阵，与 attribute('position') 相同 → 差值恒为 0。
   * 顶点阶段拿不到面心，悬停缩放就永远为 0（片元阶段正常，所以只有染色、没有变大）。
   */
  const centroid = attribute('a_centroid', 'vec3')
  const centroidWS = modelWorldMatrix.mul(centroid).xyz
  const hover = hoverEffectFn(centroidWS)
  /** a_base：每个顶点塌缩到的「标准半正方形三角」本地坐标（平铺时几何退化为平面） */
  const baseLocal = attribute('a_base', 'vec3')

  // ---------- 着色：黑白液态玻璃 / 悬停蓝粉渐变 ----------
  // MeshBasicNodeMaterial 下「液态玻璃」只能用颜色 + 透明度近似（不引入真实折射）：
  //  · 正对相机的面偏亮、侧壁偏暗 → 玻璃的厚薄差异
  //  · 掠射边缘叠菲涅尔亮边 → 玻璃轮廓反光
  //  · 一道锐利高光 + 一片柔光 → 液面反光（纯静态配色，不随时间变化）
  //  · 本体压一道上亮下暗的纵向渐变 → 液体沉降感
  //  · 半透明 + 双面渲染 → 透过前面的碎片看到后面的碎片，玻璃才有层次
  const glassDeep = vec3(0.012, 0.015, 0.022) // 深缝（近黑，偏冷）
  const glassBody = vec3(0.46, 0.5, 0.58) // 玻璃本体（中灰偏冷，给高光留余量）
  const glassRim = vec3(1.0, 1.0, 1.0) // 轮廓 / 高光（纯白）

  // 平铺马赛克与悬停共用同一组蓝粉色：悬停色 = 平铺色
  const skyBlue = vec3(0.529, 0.808, 0.922) // #87CEEB 天蓝
  const pinkPurple = vec3(0.87, 0.64, 0.92) // 浅粉紫

  // 共用：视线方向与正对程度（colorNode 与 opacityNode 都要用）
  const viewDir = cameraPosition.sub(positionWorld).normalize()
  const facing = dot(normalWorld, viewDir).abs().clamp(0, 1) // 1=正对相机，0=掠射侧壁
  const thickness = facing.smoothstep(0.05, 0.9) // 1=厚（正对），0=薄（边缘）

  const ClusterMaterial = new THREE.MeshBasicNodeMaterial({
    transparent: true,
    side: THREE.DoubleSide, // 双面：让后面的碎片能透出来
    depthWrite: true, // 仍写深度，后处理 Sobel 描边才有深度可用
  })

  ClusterMaterial.colorNode = Fn(() => {
    const fresnel = float(1).sub(facing).pow(2.4) // 边缘残光强度
    const keyLight = dot(normalWorld, vec3(0.35, 0.8, 0.5).normalize()).clamp(0, 1)
    const specular = keyLight.pow(36) // 锐利高光点（液面反光）
    const sheen = keyLight.pow(5).mul(0.18) // 大面积柔光

    // 纵向液面渐变（世界 Y）：上亮下暗，像液体在玻璃里沉积
    const liquidT = positionWorld.y.mul(0.5).add(0.5).clamp(0, 1)

    // 悬停渐变：以指针落点为原点沿世界 X 铺开（左天蓝、右粉紫）——
    // 与平铺马赛克同一组颜色；用位移而非方向，落点处不会出现 normalize(0) 的 NaN
    const relX = positionWorld.x.sub(hoverPointWS.x).mul(1.8).clamp(-1, 1)
    const hoverGrad = mix(skyBlue, pinkPurple, relX.mul(0.5).add(0.5))

    // 玻璃本体：厚处偏暗、正面偏亮，叠纵向液面渐变 / 边缘亮边 / 高光 / 柔光 / 极淡色散
    const glass = mix(glassDeep, glassBody, thickness)
      .mul(float(0.8).add(liquidT.mul(0.34)))
      .add(glassRim.mul(fresnel.mul(0.9)))
      .add(glassRim.mul(specular))
      .add(glassRim.mul(sheen))
      .add(hoverGrad.mul(fresnel.pow(3).mul(0.18)))

    // 悬停：蓝粉渐变取代玻璃本色，但保留白色高光点与边缘提亮，仍像一块玻璃
    const hovered = hoverGrad
      .add(glassRim.mul(specular.mul(0.5)))
      .add(hoverGrad.mul(fresnel.mul(0.2)))

    // 平铺态：按屏幕位置（z=0 平面）做天蓝→浅粉紫对角渐变，每块马赛克采到不同色
    const gradPos = positionWorld.x.add(positionWorld.y).mul(0.075).add(0.5)
    const flatShade = mix(skyBlue, pinkPurple, gradPos.clamp(0, 1))
    return mix(mix(glass, hovered, hover), flatShade, flattenMix)
  })()

  // 透明度：厚处更实、边缘更透（玻璃的厚度差）；平铺时全不透明
  const glassAlpha = mix(float(0.52), float(0.8), thickness)
  ClusterMaterial.opacityNode = mix(glassAlpha, float(1), flattenMix)

  ClusterMaterial.positionNode = Fn(() => {
    // 噪声只跟面心位置有关、不随时间变化：碎面的缩放是静态的，
    // 小球等待点击时不再「呼吸」（自身循环动画已去掉），只保留缓慢自旋
    const noise = mx_noise_float(centroid.yz)
    noise.remapAssign(-1, 1, scaleMin, scaleMax)
    // 悬停：指针附近的碎面朝「原始大小 1」长大 → 变大并彼此贴连（几乎封合成球面）
    const hoveredScale = mix(noise, float(1), hover.clamp(0, 1).mul(0.92))
    // assembleGain=1 时缩放精确为 1：碎面回到细分二十面体原始位置，严丝合缝拼成完整球
    const growScale = mix(hoveredScale, float(1), assembleGain)
    // 只用 centered（实例本地坐标）缩放，面心由批处理矩阵平移；
    // 不能在这里加 centroid —— positionNode 的输出还会再经过一次批处理平移，加了就重复平移
    const displaced = centered.mul(growScale)
    // radialGain=1 时 = 参考位移；=0 时退化为标准半正方形三角
    return mix(baseLocal, displaced, radialGain)
  })()

  // ---------- 内球 + 80 个外扩三棱柱面 ----------
  const innerGeometry = new THREE.IcosahedronGeometry(1, 1)
  const innerMesh = new THREE.Mesh(innerGeometry, InnerMaterial)
  innerMesh.name = 'innerMesh'
  scene.add(innerMesh)

  const { geometry } = innerMesh
  const { position: meshPosition } = innerMesh
  const positionAttribute = geometry.getAttribute('position')
  const { length: numVertices } = positionAttribute.array
  const numFaces = numVertices / 9 // 80

  // 每个三棱柱有 8 个非索引三角形。按顶点数分配，避免多余的属性上传和法线计算。
  const verticesPerFace = 8 * 3
  const facesMesh = new THREE.BatchedMesh(numFaces, numFaces * verticesPerFace, 0, ClusterMaterial)
  facesMesh.name = 'facesMesh'

  const faceCentroid = new THREE.Vector3()
  const faceDirection = new THREE.Vector3()
  const instanceMatrix = new THREE.Matrix4()
  const centroids: any[] = []

  // 标准半正方形三角（直角等腰，覆盖单位方格的上半），平铺时所有面塌缩到这个形状。
  // as const：noUncheckedIndexedAccess 下保证按索引取值仍是 number
  const B1 = [-0.5, -0.5, 0] as const
  const B2 = [0.5, -0.5, 0] as const
  const B3 = [-0.5, 0.5, 0] as const

  // addGeometry 会把属性复制进批缓冲。所有面共用一套临时几何，底面映射也只填一遍。
  const instanceGeometry = new THREE.BufferGeometry()
  const attributeArray = new Float32Array(verticesPerFace * 3)
  const centroidArray = new Float32Array(verticesPerFace * 3)
  instanceGeometry.setAttribute('position', new THREE.BufferAttribute(attributeArray, 3))
  instanceGeometry.setAttribute('a_centroid', new THREE.BufferAttribute(centroidArray, 3))
  // a_base：24 个顶点各自映射到标准三角的三个顶点（x1→B1、x2→B2、x3→B3，
  // x4/x5/x6 归位到 B1/B2/B3）。平铺时（radialGain=0）只剩前盖三角为有效 +Z 面，
  // 其余塌缩为退化三角形被剔除，恰好渲染成一个平面三角。
  const baseArray = new Float32Array([
    B1[0], B1[1], B1[2], B3[0], B3[1], B3[2], B2[0], B2[1], B2[2],
    B1[0], B1[1], B1[2], B2[0], B2[1], B2[2], B1[0], B1[1], B1[2],
    B2[0], B2[1], B2[2], B2[0], B2[1], B2[2], B1[0], B1[1], B1[2],
    B2[0], B2[1], B2[2], B3[0], B3[1], B3[2], B2[0], B2[1], B2[2],
    B3[0], B3[1], B3[2], B3[0], B3[1], B3[2], B2[0], B2[1], B2[2],
    B3[0], B3[1], B3[2], B1[0], B1[1], B1[2], B3[0], B3[1], B3[2],
    B1[0], B1[1], B1[2], B1[0], B1[1], B1[2], B3[0], B3[1], B3[2],
    B1[0], B1[1], B1[2], B2[0], B2[1], B2[2], B3[0], B3[1], B3[2],
  ])
  instanceGeometry.setAttribute('a_base', new THREE.BufferAttribute(baseArray, 3))

  for (let i = 0; i < numVertices; i += 9) {
    const x1 = positionAttribute.array[i + 0]
    const y1 = positionAttribute.array[i + 1]
    const z1 = positionAttribute.array[i + 2]
    const x2 = positionAttribute.array[i + 3]
    const y2 = positionAttribute.array[i + 4]
    const z2 = positionAttribute.array[i + 5]
    const x3 = positionAttribute.array[i + 6]
    const y3 = positionAttribute.array[i + 7]
    const z3 = positionAttribute.array[i + 8]

    faceCentroid.set(x1 + x2 + x3, y1 + y2 + y3, z1 + z2 + z3).divideScalar(3)
    faceDirection.copy(faceCentroid).sub(meshPosition).normalize()
    centroids.push(faceCentroid.clone())

    const faceExtrusion = 0.45
    const x4 = x1 + faceDirection.x * faceExtrusion
    const y4 = y1 + faceDirection.y * faceExtrusion
    const z4 = z1 + faceDirection.z * faceExtrusion
    const x5 = x2 + faceDirection.x * faceExtrusion
    const y5 = y2 + faceDirection.y * faceExtrusion
    const z5 = z2 + faceDirection.z * faceExtrusion
    const x6 = x3 + faceDirection.x * faceExtrusion
    const y6 = y3 + faceDirection.y * faceExtrusion
    const z6 = z3 + faceDirection.z * faceExtrusion

    // 三棱柱：底三角 x1x2x3 + 顶三角 x4x5x6 + 三个侧面（逐字移植参考）
    attributeArray.set([
      x1, y1, z1,
      x3, y3, z3,
      x2, y2, z2,

      x1, y1, z1,
      x2, y2, z2,
      x4, y4, z4,

      x2, y2, z2,
      x5, y5, z5,
      x4, y4, z4,

      x2, y2, z2,
      x3, y3, z3,
      x5, y5, z5,

      x3, y3, z3,
      x6, y6, z6,
      x5, y5, z5,

      x3, y3, z3,
      x1, y1, z1,
      x6, y6, z6,

      x1, y1, z1,
      x4, y4, z4,
      x6, y6, z6,

      x4, y4, z4,
      x5, y5, z5,
      x6, y6, z6,
    ])

    // a_centroid：这个面的面心（球心坐标系，未平移）。24 个顶点都填同一个值。
    // 不能靠 positionLocal - attribute('position') 求面心：NodeMaterial.setupPosition 里
    // batch() 先于 positionNode 执行，positionNode 内部读到的 positionLocal 尚未应用
    // 批处理矩阵，与 attribute('position') 完全相同 → 差值恒为 0（悬停缩放永远失效）。
    for (let v = 0; v < verticesPerFace; v++) {
      centroidArray[v * 3 + 0] = faceCentroid.x
      centroidArray[v * 3 + 1] = faceCentroid.y
      centroidArray[v * 3 + 2] = faceCentroid.z
    }

    instanceGeometry.translate(-faceCentroid.x, -faceCentroid.y, -faceCentroid.z)

    const instanceGeometryID = facesMesh.addGeometry(instanceGeometry)
    const instanceID = facesMesh.addInstance(instanceGeometryID)
    instanceMatrix.makeTranslation(faceCentroid.x, faceCentroid.y, faceCentroid.z)
    facesMesh.setMatrixAt(instanceID, instanceMatrix)
  }

  facesMesh.geometry.computeVertexNormals()
  innerMesh.add(facesMesh)

  // ---------- 平铺网格目标 ----------
  const targets: GridTarget[] = []
  const UP_QUAT = new THREE.Quaternion() // 上半三角（标准朝向）
  const DOWN_QUAT = new THREE.Quaternion().setFromAxisAngle(
    new THREE.Vector3(0, 0, 1),
    Math.PI
  )

  // 同一行程中，尚未起步或已经落位的面沿用上一帧矩阵。视口重建后全部失效。
  const lastLocal = new Float64Array(numFaces)
  function buildGridTargets() {
    lastLocal.fill(-1)
    const half = numFaces / 2 // 40 个菱形（每个由 2 个三角拼成）
    const aspect =
      (container.clientWidth || window.innerWidth) /
      (container.clientHeight || window.innerHeight)
    const fov = (camera.fov * Math.PI) / 180
    const worldH = 2 * Math.tan(fov / 2) * camera.position.z
    const worldW = worldH * aspect
    // cols 必须整除 half：rows=half/cols 才能整除，否则最后一行缺菱形，
    // 右下角露出覆盖层黑底（如宽高比≈2 的最大化浏览器窗口会算出 9×5，缺 5 块）。
    // 在 half 的因子里选 cols/rows 最接近 aspect 的一组，保持格子接近正方形。
    let cols = 1
    let bestScore = Infinity
    for (let d = 1; d <= half; d++) {
      if (half % d !== 0) continue
      const score = Math.abs(Math.log(d / (half / d) / aspect))
      if (score < bestScore) {
        bestScore = score
        cols = d
      }
    }
    const rows = half / cols
    const cellW = worldW / cols
    const cellH = worldH / rows
    const cellSize = Math.max(cellW, cellH) * 1.06

    let idx = 0, maxD = 0
    for (let r = 0; r < rows && idx < numFaces; r++) {
      for (let c = 0; c < cols && idx < numFaces; c++) {
        const cx = ((c + 0.5) / cols) * worldW - worldW / 2
        const cy = worldH / 2 - ((r + 0.5) / rows) * worldH
        const d = Math.hypot(cx, cy)
        maxD = Math.max(maxD, d)
        for (let h = 0; h < 2; h++, idx++) {
          const target = targets[idx] ??= {
            pos: new THREE.Vector3(),
            quat: h === 0 ? UP_QUAT : DOWN_QUAT,
            scale: cellSize,
            d,
          }
          target.pos.set(cx, cy, 0)
          target.scale = cellSize
          target.d = d
        }
      }
    }
    if (maxD > 0) for (const t of targets) t.d /= maxD
  }

  // ---------- 平铺：每帧把实例矩阵从「球心」插值到「网格」 ----------
  const tmpPos = new THREE.Vector3()
  const tmpQuatA = new THREE.Quaternion()
  const tmpScale = new THREE.Vector3()
  const tmpMatrix = new THREE.Matrix4()

  /** 径向错峰占比：0.5 = 最内/最外碎片先动，另一半时长留给径向波传到边缘 */
  const RADIAL_STAGGER = 0.5
  const RADIAL_SPAN = 1 - RADIAL_STAGGER

  /**
   * reverse=false：进场铺满，中心先到位 → 径向向外铺开；
   * reverse=true ：退场收起，四周先动 → 径向向中心收拢。
   */
  function applyFlatten(progress: number, reverse = false) {
    for (let n = 0; n < numFaces; n++) {
      // buildGridTargets() 保证 target 与 centroids 数量一致且已填充
      const target = targets[n]!
      const delay = (reverse ? 1 - target.d : target.d) * RADIAL_STAGGER
      const local = Math.min(1, Math.max(0, (progress - delay) / RADIAL_SPAN))
      if (local === lastLocal[n]) continue
      lastLocal[n] = local
      tmpPos.lerpVectors(centroids[n]!, target.pos, local)
      tmpQuatA.identity().slerp(target.quat, local)
      const s = 1 + (target.scale - 1) * local
      tmpScale.set(s, s, 1)
      tmpMatrix.compose(tmpPos, tmpQuatA, tmpScale)
      facesMesh.setMatrixAt(n, tmpMatrix)
    }
  }

  // ---------- 状态机：spin → assemble → flatten → done ----------
  let state: IntroState = 'spin'
  let flattenProgress: { p: number } | null = null
  let flattenReverse = false
  let assembleTimer = 0

  /** 点击后碎片先严丝合缝拼成完整球，定格一拍再平铺开 */
  function startAssemble() {
    if (state !== 'spin') return
    opts.onInteractive?.(false)
    state = 'assemble'
    hovering = false
    // effectStrength 交给 updateHover 的阻尼衰减（state !== 'spin' 时目标为 0）
    // 自旋角先卷绕到 (-π, π] 再平滑归零（球/世界同系，便于平铺矩阵计算），
    // 球封合时恰好停稳；也避免长时间停留后归零时倒转多圈
    innerMesh.rotation.y = wrapAngle(innerMesh.rotation.y)
    gsap.to(innerMesh.rotation, {
      y: 0,
      duration: ASSEMBLE_DURATION,
      ease: 'power2.out',
      overwrite: true,
    })
    gsap.to(assembleGain, {
      value: 1,
      duration: ASSEMBLE_DURATION,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        assembleTimer = window.setTimeout(startFlatten, ASSEMBLE_HOLD * 1000)
      },
    })
  }

  function startFlatten() {
    state = 'flatten'
    flattenReverse = false
    buildGridTargets()
    flattenProgress = { p: 0 }
    gsap.to(flattenProgress, {
      p: 1,
      duration: FLATTEN_DURATION,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (flattenProgress) applyFlatten(flattenProgress.p)
      },
      onComplete: () => {
        state = 'done'
        opts.onReveal()
      },
    })
    gsap.to(radialGain, { value: 0, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
    gsap.to(flattenMix, { value: 1, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
  }

  /** 铺满后原地溶解：颜色与 alpha 径向渐隐融入下方页面，不做任何几何回缩 */
  function startDissolve() {
    if (disposed.current) return
    tintColor.set(document.documentElement.classList.contains('dark') ? '#121736' : '#f7f2e6')
    bgTint.value.set(tintColor.r, tintColor.g, tintColor.b)
    gsap.killTweensOf(dissolve)
    gsap.to(dissolve, {
      value: 1,
      duration: DISSOLVE_DURATION,
      ease: 'power1.inOut',
      overwrite: true,
    })
  }

  // ---------- 回归模式：首帧即满屏马赛克，稍后反向拼回小球 ----------
  let returnTimer = 0
  if (opts.mode === 'return') {
    state = 'return'
    radialGain.value = 0
    flattenMix.value = 1
    innerMesh.rotation.y = 0
    buildGridTargets()
    applyFlatten(1)
    // 先以完整马赛克亮相（宿主此时淡出故障闪烁层），随后反向拼球
    returnTimer = window.setTimeout(() => {
      flattenReverse = true
      flattenProgress = { p: 1 }
      gsap.to(flattenProgress, {
        p: 0,
        duration: FLATTEN_DURATION,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (flattenProgress) applyFlatten(flattenProgress.p, true)
        },
        onComplete: () => {
          // 碎片恰好封合成完整球：定格一拍，随后裂开成自旋的碎片球
          assembleTimer = window.setTimeout(() => {
            state = 'spin'
            opts.onInteractive?.(true)
            gsap.to(assembleGain, {
              value: 0,
              duration: RETURN_CRACK_DURATION,
              ease: 'power2.inOut',
              overwrite: true,
            })
          }, RETURN_SEAL_HOLD * 1000)
        },
      })
      gsap.to(radialGain, { value: 1, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
      gsap.to(flattenMix, { value: 0, duration: FLATTEN_DURATION, ease: 'power2.inOut' })
      // 飞回途中逐渐拼合，抵达球位时恰好封合成完整球
      gsap.to(assembleGain, {
        value: 1,
        duration: FLATTEN_DURATION,
        ease: 'power2.inOut',
        overwrite: true,
      })
    }, 800)
  }

  // ---------- 交互：悬停扩散 + 点击爆开 ----------
  // 悬停状态完全在渲染循环里用「逐帧指数阻尼」驱动，事件里只更新目标值：
  //  · 之前每次 pointermove 都 overwrite 重启 gsap 补间，鼠标晃得快时补间被反复杀掉重启，
  //    悬停点一顿一顿 → 碎面跟着抖；现在事件里不碰任何补间，帧率无关地平滑跟随。
  //  · 拾取改为解析求交（理想球面），不再 Raycaster 打会自旋的 80 面棱角体
  //    —— 同一屏幕位置在不同帧命中不同面，命中点深度会来回跳。
  //  · 进出带滞回（进 1.0 / 出 1.3），鼠标在球边缘来回晃不会反复开关。
  const ndc = new THREE.Vector2()
  const raycaster = new THREE.Raycaster()
  const HIT_RADIUS = 1.0
  const HOVER_ENTER_R = 1.0
  const HOVER_EXIT_R = 1.3
  const sphereCenter = new THREE.Vector3()
  const pickSphere = new THREE.Sphere(new THREE.Vector3(), HIT_RADIUS)
  const closest = new THREE.Vector3()
  const entry = new THREE.Vector3()
  const dirA = new THREE.Vector3()
  const dirB = new THREE.Vector3()
  /** 目标悬停点（世界坐标，球面上） */
  const hoverTarget = new THREE.Vector3(0, 0, 1)
  let hovering = false

  function updateNdc(clientX: number, clientY: number) {
    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight
    ndc.set((clientX / w) * 2 - 1, -(clientY / h) * 2 + 1)
  }

  /** 指针射线 → 球面上的落点（未命中时取射线离球心最近点投影到球面，边界处连续） */
  function pickHover(clientX: number, clientY: number): number {
    updateNdc(clientX, clientY)
    raycaster.setFromCamera(ndc, camera)
    const ray = raycaster.ray
    innerMesh.getWorldPosition(sphereCenter)
    pickSphere.center.copy(sphereCenter)
    const hit = ray.intersectSphere(pickSphere, entry)
    if (hit) {
      hoverTarget.copy(entry)
      return ray.distanceToPoint(sphereCenter)
    }
    ray.closestPointToPoint(sphereCenter, closest)
    const d = closest.distanceTo(sphereCenter)
    if (d > 1e-5) {
      hoverTarget.copy(closest).sub(sphereCenter).multiplyScalar(HIT_RADIUS / d).add(sphereCenter)
    }
    return d
  }

  /** 指针是否落在球上（带滞回，避免边缘快速晃动时反复开关） */
  function isOverSphere(d: number): boolean {
    if (hovering) return d <= HOVER_EXIT_R
    return d <= HOVER_ENTER_R
  }

  function onPointerMove(e: PointerEvent) {
    if (state !== 'spin') return
    hovering = isOverSphere(pickHover(e.clientX, e.clientY))
  }

  function onPointerDown(e: PointerEvent) {
    if (state !== 'spin') return
    const d = pickHover(e.clientX, e.clientY)
    if (d <= HIT_RADIUS) {
      hovering = false
      startAssemble()
    }
  }

  /** 指针离开整个覆盖层：恢复原状（否则最后一次命中的悬停会一直留着） */
  function onPointerLeave() {
    hovering = false
  }

  container.addEventListener('pointermove', onPointerMove)
  container.addEventListener('pointerdown', onPointerDown)
  container.addEventListener('pointerleave', onPointerLeave)

  // ---------- 悬停阻尼（每帧调用，dt 单位：秒） ----------
  const HOVER_POINT_TAU = 0.06
  const HOVER_IN_TAU = 0.1
  const HOVER_OUT_TAU = 0.18

  function updateHover(dt: number) {
    if (state !== 'spin') hovering = false
    innerMesh.getWorldPosition(sphereCenter)
    // 刚从「完全未悬停」进入时，悬停点直接对位，避免生长区从上一次的位置扫过来
    if (hovering && effectStrength.value < 0.02) {
      hoverPointWS.value.copy(hoverTarget)
    } else {
      // 沿球面插值（slerp），不能用直线 lerp：
      // 直线 lerp 走的是弦，快速横穿球体时中间点会陷进球内部（实测半径掉到 0.85），
      // 生长区随之先缩后胀 —— 这正是「快速穿过时晃动」的来源。
      const k = 1 - Math.exp(-dt / HOVER_POINT_TAU)
      dirA.copy(hoverPointWS.value).sub(sphereCenter)
      dirB.copy(hoverTarget).sub(sphereCenter)
      const la = dirA.length()
      const lb = dirB.length()
      if (la > 1e-5 && lb > 1e-5) {
        dirA.divideScalar(la)
        dirB.divideScalar(lb)
        const cos = Math.min(1, Math.max(-1, dirA.dot(dirB)))
        const theta = Math.acos(cos)
        const sinT = Math.sin(theta)
        if (sinT > 1e-4) {
          const wa = Math.sin((1 - k) * theta) / sinT
          const wb = Math.sin(k * theta) / sinT
          hoverPointWS.value
            .copy(dirA.multiplyScalar(wa).add(dirB.multiplyScalar(wb)))
            .multiplyScalar(HIT_RADIUS)
            .add(sphereCenter)
        } else {
          // 两方向几乎重合（或正好反向）：直接落位到目标
          hoverPointWS.value.copy(hoverTarget)
        }
      } else {
        hoverPointWS.value.copy(hoverTarget)
      }
    }
    // 强度：同样走阻尼，不使用逐事件补间
    const target = hovering ? 1 : 0
    const tau = hovering ? HOVER_IN_TAU : HOVER_OUT_TAU
    effectStrength.value += (target - effectStrength.value) * (1 - Math.exp(-dt / tau))
  }

  // ---------- 动画循环 ----------
  let lastT = performance.now()
  let readyNotified = false
  renderer.setAnimationLoop(() => {
    if (disposed.current) return
    if (document.hidden) return
    const now = performance.now()
    const dt = Math.min((now - lastT) / 1000, 0.05)
    lastT = now
    if (state === 'spin') innerMesh.rotation.y += dt * SPIN_SPEED
    updateHover(dt)
    try {
      renderPipeline.render()
    } catch (error) {
      renderer.setAnimationLoop(null)
      opts.onRenderFailure?.(error)
      return
    }
    if (!readyNotified) {
      // 首帧真正渲染完成后（小球已可见）再通知宿主，避免提前判为加载完成
      readyNotified = true
      opts.onReady?.()
      if (state === 'spin') opts.onInteractive?.(true)
    }
  })

  // ---------- 尺寸响应 ----------
  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    // 平铺开始后视口尺寸变化：按新尺寸重建网格目标并按当前进度重铺，
    // 否则马赛克仍按旧视口铺放，边缘会露出黑底
    if (state === 'flatten' || state === 'done' || state === 'return') {
      buildGridTargets()
      // 回归时先以全铺状态停留 800ms，这时补间对象还没有创建。
      applyFlatten(flattenProgress?.p ?? 1, flattenReverse)
    }
  })
  resizeObserver.observe(container)

  // ---------- 释放 ----------
  function dispose() {
    if (disposed.current) return
    disposed.current = true
    window.clearTimeout(returnTimer)
    window.clearTimeout(assembleTimer)
    container.removeEventListener('pointermove', onPointerMove)
    container.removeEventListener('pointerdown', onPointerDown)
    container.removeEventListener('pointerleave', onPointerLeave)
    resizeObserver.disconnect()
    gsap.killTweensOf(radialGain)
    gsap.killTweensOf(assembleGain)
    gsap.killTweensOf(flattenMix)
    gsap.killTweensOf(dissolve)
    gsap.killTweensOf(innerMesh.rotation)
    if (flattenProgress) gsap.killTweensOf(flattenProgress)
    renderer.setAnimationLoop(null)
    renderPipeline.dispose()
    scenePass.dispose()
    ClusterMaterial.dispose()
    InnerMaterial.dispose()
    facesMesh.dispose()
    innerGeometry.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }

  return { enter: startAssemble, startDissolve, dispose }
}
