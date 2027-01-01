import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { gzip, gunzip } from 'node:zlib'
import { normalizePath, type Plugin } from 'vite'
import { checkGlb, restoreModel, type ModelBlock, type ModelPack } from '../src/utils/modelCodec'

const modelFile = normalizePath(fileURLToPath(new URL('../src/assets/3D/loli_web.glb', import.meta.url)))
const virtualId = 'virtual:footer-model'
const digest = (data: Uint8Array) => createHash('sha256').update(data).digest('hex')

interface GltfLayout {
  accessors: { bufferView?: number; byteOffset?: number; count: number; componentType: number; type: string }[]
  bufferViews: { buffer: number; byteOffset?: number; byteStride?: number; byteLength: number; target?: number }[]
}

function findBlocks(glb: Buffer): ModelBlock[] {
  checkGlb(glb)
  const jsonEnd = 20 + glb.readUInt32LE(12)
  if (glb.toString('ascii', 16, 20) !== 'JSON' || glb.readUInt32LE(jsonEnd + 4) !== 0x004e4942) {
    throw new Error('角色模型需要 GLB JSON 与 BIN 块')
  }
  const layout: GltfLayout = JSON.parse(glb.toString('utf8', 20, jsonEnd))
  const components: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }
  const blocks: ModelBlock[] = []
  for (const [id, view] of layout.bufferViews.entries()) {
    if (view.buffer !== 0 || view.byteLength < 500_000 || ![34962, 34963].includes(view.target ?? 0)) continue
    const accessors = layout.accessors.filter(a => a.bufferView === id)
    const a = accessors[0]
    if (accessors.length !== 1 || !a || a.byteOffset || ![5125, 5126].includes(a.componentType)) continue
    const stride = 4 * (components[a.type] ?? 0)
    if (stride * a.count !== view.byteLength || (view.byteStride && view.byteStride !== stride)) continue
    const offset = jsonEnd + 8 + (view.byteOffset ?? 0)
    if (offset + view.byteLength > glb.length) throw new Error('角色模型数据越界')
    blocks.push([offset, a.count, stride])
  }
  return blocks
}

async function packModel() {
  const source = await readFile(modelFile)
  const blocks = findBlocks(source)
  const shuffled = Buffer.from(source)
  for (const [offset, count, stride] of blocks) {
    for (let k = 0; k < stride; k++) {
      let previous = 0
      const start = offset + k * count
      for (let i = 0; i < count; i++) {
        const value = source[offset + i * stride + k]!
        shuffled[start + i] = previous ^ value
        previous = value
      }
    }
  }
  const packed = await promisify(gzip)(shuffled, { level: 9 })
  const decoded = await promisify(gunzip)(packed)
  restoreModel(decoded, blocks)
  if (!source.equals(decoded)) throw new Error('角色模型压缩校验失败：还原结果与源文件不同')

  // 使用 .bin 避免静态主机将包内的 gzip 误当作 HTTP Content-Encoding。
  const fileName = `assets/loli_web-${digest(packed).slice(0, 16)}.bin`
  const manifest: ModelPack = {
    url: '/' + fileName, blocks, size: source.length, packedSize: packed.length, sha256: digest(source),
  }
  return { manifest, fileName, packed }
}

export function footerModel(): Plugin {
  let pending: ReturnType<typeof packModel> | undefined
  let dev = false
  const get = () => pending ??= packModel()
  return {
    name: 'lossless-footer-model',
    resolveId(id) { if (id === virtualId) return '\0' + id },
    async load(id) {
      if (id !== '\0' + virtualId) return
      this.addWatchFile(modelFile)
      const { manifest, fileName, packed } = await get()
      if (!dev) {
        this.emitFile({ type: 'asset', fileName, source: packed })
        this.info(`GLB 逐字节校验通过：${manifest.size} → ${manifest.packedSize} bytes`)
      }
      return `export default ${JSON.stringify(manifest)}`
    },
    configureServer(server) {
      dev = true
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/assets/loli_web-')) return next()
        try {
          const { manifest, packed } = await get()
          if (req.url !== manifest.url) return next()
          res.setHeader('Content-Type', 'application/octet-stream')
          res.setHeader('Content-Length', packed.length)
          res.end(packed)
        } catch (error) { next(error) }
      })
    },
    watchChange(id) { if (normalizePath(id) === modelFile) pending = undefined },
    handleHotUpdate({ file, server }) {
      if (normalizePath(file) !== modelFile) return
      const mod = server.moduleGraph.getModuleById('\0' + virtualId)
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}
