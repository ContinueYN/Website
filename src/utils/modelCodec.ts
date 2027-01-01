// 只变换独立、紧密排列的大型属性块。描述表来自构建产物，不依赖具体网格名或顶点数。
export type ModelBlock = [offset: number, count: number, stride: number]

export interface ModelPack {
  url: string
  blocks: ModelBlock[]
  size: number
  packedSize: number
  sha256: string
}

export function checkGlb(bytes: Uint8Array) {
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (bytes.length < 20 || header.getUint32(0, true) !== 0x46546c67 ||
      header.getUint32(4, true) !== 2 || header.getUint32(8, true) !== bytes.length) {
    throw new Error('角色 GLB 格式或长度异常')
  }
}

// 每个字节平面分别逆差分，原位置写回。浮点数从不转成 JS 数值，保留每一位。
export function restoreModel(bytes: Uint8Array, blocks: ModelBlock[]) {
  const scratch = new Uint8Array(Math.max(0, ...blocks.map(([, n, stride]) => n * stride)))
  for (const [offset, count, stride] of blocks) {
    for (let k = 0; k < stride; k++) {
      let previous = 0
      const start = offset + k * count
      for (let i = 0; i < count; i++) {
        previous ^= bytes[start + i]!
        scratch[i * stride + k] = previous
      }
    }
    bytes.set(scratch.subarray(0, count * stride), offset)
  }
  checkGlb(bytes)
}
