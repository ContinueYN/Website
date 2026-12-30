<template>
  <svg class="lg-defs" aria-hidden="true" focusable="false" width="0" height="0">
    <defs>
      <filter
        v-for="spec in specs"
        :id="`lg-refract-${spec.name}`"
        :key="spec.name"
        x="0"
        y="0"
        width="100%"
        height="100%"
        filterUnits="objectBoundingBox"
        primitiveUnits="userSpaceOnUse"
        color-interpolation-filters="sRGB"
      >
        <feImage
          :href="spec.href"
          x="0"
          y="0"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          result="map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          :scale="spec.scale"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  </svg>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

/**
 * Liquid Glass 折射滤镜定义（全站挂载一次）。
 *
 * backdrop-filter 引用这里的 SVG 滤镜：feImage 载入用 Canvas 离屏生成的圆角矩形
 * 位移图（R/G = 法线方向 × 边缘衰减，内部中性 128），再由 feDisplacementMap
 * 把元素背后的画面沿法线向中心弯折——叶缘、云朵与光斑在玻璃边缘产生真实折射，
 * 而不是普通的模糊贴膜。圆角、边缘带宽只写在位移图里，滤镜本身不依赖具体尺寸。
 */
interface RefractSpec {
  name: string
  href: string
  scale: number
  /** 圆角半径（以元素高度为 1） */
  radius: number
  /** 折射边缘带宽（以元素高度为 1） */
  band: number
}

const specs = ref<RefractSpec[]>([])

function buildDisplacementMap(
  w: number,
  h: number,
  aspect: number,
  radius: number,
  band: number
): string {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(w, h)
  const data = img.data
  const r = Math.min(radius, aspect / 2, 0.5)

  const strength = (d: number) => {
    if (d >= 0 || -d >= band) return 0
    const t = -d / band
    return Math.pow(1 - t * t * (3 - 2 * t), 1.35)
  }

  // 直边上的距离和法线只取决于一条轴。保留每个采样点原有的浮点坐标和取整方向。
  const axis = (size: number, span: number) => Array.from({ length: size }, (_, i) => {
    const n = ((i + 0.5) / size - 0.5) * span
    const q = Math.abs(n) - (span / 2 - r)
    const sign = Math.sign(n)
    return { q, sign, channel: Math.round(128 + sign * strength(q - r) * 127) }
  })
  const columns = axis(w, aspect)
  const rows = axis(h, 1)

  for (let y = 0; y < h; y++) {
    const row = rows[y]!
    for (let x = 0; x < w; x++) {
      const col = columns[x]!
      const i = (y * w + x) * 4
      if (col.q > 0 && row.q > 0) {
        // 只有圆角区需要二维距离，长度也用于归一化法线。
        const len = Math.hypot(col.q, row.q)
        const amount = strength(len - r)
        data[i] = Math.round(128 + (col.q / len) * col.sign * amount * 127)
        data[i + 1] = Math.round(128 + (row.q / len) * row.sign * amount * 127)
      } else {
        const horizontal = col.q > row.q
        data[i] = horizontal ? col.channel : 128
        data[i + 1] = horizontal ? 128 : row.channel
      }
      data[i + 2] = 128
      data[i + 3] = 255
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

onMounted(() => {
  specs.value = [
    {
      name: 'hero',
      href: buildDisplacementMap(192, 96, 2.05, 0.1, 0.22),
      scale: 64,
      radius: 0.1,
      band: 0.22
    },
    {
      name: 'card',
      href: buildDisplacementMap(100, 125, 0.8, 0.056, 0.1),
      scale: 48,
      radius: 0.056,
      band: 0.1
    },
    {
      name: 'drawer',
      href: buildDisplacementMap(140, 100, 1.4, 0.12, 0.16),
      scale: 38,
      radius: 0.12,
      band: 0.16
    },
    {
      name: 'pill',
      href: buildDisplacementMap(256, 52, 5, 0.5, 0.23),
      scale: 22,
      radius: 0.5,
      band: 0.23
    },
    {
      name: 'round',
      href: buildDisplacementMap(120, 120, 1, 0.5, 0.2),
      scale: 42,
      radius: 0.5,
      band: 0.2
    }
  ]
})
</script>

<style scoped>
.lg-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
