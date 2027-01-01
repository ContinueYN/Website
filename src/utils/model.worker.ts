import { decodeModel } from './decodeModel'
import type { ModelPack } from './modelCodec'

self.onmessage = async ({ data }: MessageEvent<{ blob: Blob; pack: ModelPack }>) => {
  try {
    const buffer = await decodeModel(data.blob, data.pack)
    self.postMessage({ buffer }, { transfer: [buffer] })
  } catch (error) {
    self.postMessage({ error: String(error) })
  }
}
