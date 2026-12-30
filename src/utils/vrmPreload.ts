/**
 * 页脚 3D 角色预加载
 *
 * 桌面开场和页脚查看器共享同一份模型。下载完成后才允许加载动画收尾。
 * 初始化三维场景仍由滚动到页脚触发，移动端使用插画。
 *
 * 角色为自建 GLB（loli_web.glb）：高模减面 + 27 根骨骼蒙皮 + blink/smile 形态键 +
 * 烘焙贴图材质（2048 基础色 + 1024 法线），由 Viewer 内的程序化动作系统驱动（点击角色弹出动作转盘）。
 * 早期版本模型（loi.vrm / character.glb）已不再随仓库分发，不会在这里加载。
 */

// Vite 会将此 URL 重写为带 hash 的构建产物路径
export const VRM_URL = new URL('/src/assets/3D/loli_web.glb', import.meta.url).href

let bufferPromise: Promise<ArrayBuffer> | null = null

/** 获取模型 ArrayBuffer（带缓存：多处调用共享同一次下载） */
export function preloadVrmModel(onProgress?: (ratio: number) => void): Promise<ArrayBuffer> {
  if (!bufferPromise) {
    bufferPromise = fetch(VRM_URL).then((res) => {
      if (!res.ok) throw new Error(`模型下载失败：HTTP ${res.status}`)
      const bytes = Number(res.headers.get('content-length'))
      if (!onProgress || !bytes || !res.body || res.headers.get('content-encoding') ||
          typeof TransformStream === 'undefined') return res.arrayBuffer()
      let loaded = 0
      const measured = res.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          loaded += chunk.byteLength
          onProgress(Math.min(1, loaded / bytes))
          controller.enqueue(chunk)
        }
      }))
      return new Response(measured).arrayBuffer()
    }).then(buffer => {
      // 静态托管有时会以 HTTP 200 返回兜底 HTML。校验 GLB 标识及总长度。
      const header = new DataView(buffer)
      if (buffer.byteLength < 12 || header.getUint32(0, true) !== 0x46546c67 ||
          header.getUint32(8, true) !== buffer.byteLength) throw new Error('角色模型不完整')
      return buffer
    })
    // 失败时清空缓存，允许后续（如 Viewer 挂载时）重新尝试下载
    bufferPromise.catch(() => {
      bufferPromise = null
    })
  }
  return bufferPromise
}
