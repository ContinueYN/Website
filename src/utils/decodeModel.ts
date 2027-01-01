import { gunzipSync } from 'three/addons/libs/fflate.module.js'
import { restoreModel, type ModelPack } from './modelCodec'
import { sha256Hex } from './sha256'

async function sha256(buffer: ArrayBuffer) {
  if (globalThis.crypto?.subtle) {
    try {
      const digest = await crypto.subtle.digest('SHA-256', buffer)
      return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
    } catch { /* 交由纯 JS 实现继续校验 */ }
  }
  return sha256Hex(new Uint8Array(buffer))
}

export async function decodeModel(blob: Blob, pack: ModelPack): Promise<ArrayBuffer> {
  if (blob.size !== pack.packedSize) throw new Error('角色压缩包长度异常')
  let buffer: ArrayBuffer
  if (typeof DecompressionStream === 'function') {
    const stream = blob.stream().pipeThrough(new DecompressionStream('gzip'))
    buffer = await new Response(stream).arrayBuffer()
  } else {
    // 旧浏览器复用 Three.js 附带的纯 JS 解码器，无需 WebAssembly。
    const raw = gunzipSync(new Uint8Array(await blob.arrayBuffer()))
    buffer = raw.slice().buffer
  }
  if (buffer.byteLength !== pack.size) throw new Error('角色模型解压长度异常')
  restoreModel(new Uint8Array(buffer), pack.blocks)
  if (await sha256(buffer) !== pack.sha256) throw new Error('角色模型与构建时的原件不一致')
  return buffer
}
