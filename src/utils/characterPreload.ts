import { mobileQuery } from '@/composables/useDevice'
import type { ModelPack } from './modelCodec'

const cacheName = 'portfolio-footer-model-v1'
let packPromise: Promise<ModelPack> | undefined
const getPack = () => packPromise ??= import('virtual:footer-model').then(module => module.default, error => {
  packPromise = undefined
  throw error
})

// Blob 可以在主线程与 Worker 之间共享。解码完成后转移 ArrayBuffer，避免复制整个 GLB。
async function decode(blob: Blob, pack: ModelPack) {
  if (blob.size !== pack.packedSize) throw new Error('角色压缩包不完整')
  let worker: Worker | undefined
  try {
    worker = new Worker(new URL('./model.worker.ts', import.meta.url), { type: 'module' })
    const task = worker
    const result = await new Promise<{ buffer: ArrayBuffer } | { error: string }>((resolve, reject) => {
      task.onmessage = event => resolve(event.data)
      task.onmessageerror = reject
      task.onerror = reject
      task.postMessage({ blob, pack })
    }).catch(() => null)
    if (result && 'buffer' in result) return result.buffer
    if (result) throw new Error(result.error)
  } catch (error) {
    // Worker 不可用时退回同一份解码实现；数据错误交给缓存层处理。
    if (worker) throw error
  } finally {
    worker?.terminate()
  }
  const { decodeModel } = await import('./decodeModel')
  return decodeModel(blob, pack)
}

async function savePack(cache: Cache, blob: Blob, pack: ModelPack) {
  // 新版本完成校验并写入后才删除本模块的旧包，其他站点资源不受影响。
  await cache.put(pack.url, new Response(blob))
  for (const request of await cache.keys()) {
    if (new URL(request.url).pathname !== pack.url) await cache.delete(request)
  }
}

interface Pending {
  promise: Promise<ArrayBuffer>
  priority: RequestPriority
  controller?: AbortController
}

let pending: Pending | undefined

async function load(priority: RequestPriority, entry: Pending) {
  const pack = await getPack()
  let cache: Cache | undefined
  let reload = false
  try {
    cache = await caches.open(cacheName)
    const cached = await cache.match(pack.url)
    if (cached) {
      try {
        return await decode(await cached.blob(), pack)
      } catch {
        reload = true
        await cache.delete(pack.url)
      }
    }
  } catch { /* 非安全上下文、隐私模式或缓存被禁用时，仍可直接下载。 */ }

  // 只保留下载阶段的控制器；数据到齐后即使升级优先级也不打断解码。
  const controller = new AbortController()
  entry.controller = controller
  let blob: Blob
  try {
    const response = await fetch(pack.url, {
      priority, cache: reload ? 'reload' : 'default', signal: controller.signal,
    })
    if (!response.ok) throw new Error(`模型下载失败：HTTP ${response.status}`)
    blob = await response.blob()
  } finally {
    if (entry.controller === controller) entry.controller = undefined
  }
  const buffer = await decode(blob, pack)
  if (cache) void savePack(cache, blob, pack).catch(() => { /* 存储空间不足不影响本次展示 */ })
  return buffer
}

/** 后台预取、直达联系页、页脚查看器共用同一个请求。失败后允许重试。 */
export function preloadCharacterModel(priority: RequestPriority = 'high') {
  if (pending) {
    if (priority !== 'high' || pending.priority === 'high' || !pending.controller) return pending.promise
    // 后台低优先级下载尚未结束时用户已到页脚：中止后按高优先级重试。
    pending.controller.abort()
  }
  const entry = { priority } as Pending
  entry.promise = load(priority, entry).catch(error => {
    if (pending === entry) pending = undefined
    throw error
  })
  pending = entry
  return entry.promise
}

export function prepareFooter(priority: RequestPriority = 'low') {
  if (mobileQuery.matches) return
  // 预热失败不影响首屏；真正挂载时再尝试，绝不重复下载在途模型。
  void preloadCharacterModel(priority).catch(() => {})
  void import('../components/CharacterViewer.vue').catch(() => {})
}
