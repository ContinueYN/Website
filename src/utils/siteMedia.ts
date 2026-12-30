import avatar from '@/assets/images/user.webp'
import light from '@/assets/images/light.png'
import dark from '@/assets/images/dark.png'
import chibi from '@/assets/images/yuno-chibi.svg'
import irisUrl from '@/assets/images/yuno-iris.webp'
import karma from '@/assets/images/承因果.png'
import destiny from '@/assets/images/受命于天.png'
import nature from '@/assets/images/顺天命.png'
import ballGlitch from '@/assets/images/style-balls/ball-glitch.webp'
import ballGlass from '@/assets/images/style-balls/ball-liquid-glass.webp'
import ballCard from '@/assets/images/style-balls/ball-card-magic.webp'
import music from '@/assets/audio/background-music-loop.m4a'

// 保持同一份源文件。开场解码与各页面共用同一地址，避免无缓存或强制重新验证时再次下载。
// 这些 URL 与单页应用同寿命，路由卸载时仍需保留，关闭文档时由浏览器回收。
export const pictures = { avatar, light, dark, chibi, karma, destiny, nature, ballGlitch, ballGlass, ballCard }
export const iris = new Image()
export let musicSource = music
const owned = new Set<string>()
if (import.meta.hot) import.meta.hot.dispose(() => owned.forEach(url => URL.revokeObjectURL(url)))

async function localUrl(url: string) {
  if (/^(blob:|data:)/.test(url)) return url
  const response = await fetch(url)
  if (!response.ok) throw new Error('资源下载失败 ' + response.status)
  const blob = await response.blob()
  if (!blob.size || blob.type.startsWith('text/html')) throw new Error('资源内容无效 ' + url)
  // 有些静态服务器把 SVG 和 M4A 统一标为二进制。转成 blob URL 后没有扩展名可供浏览器判断。
  const type = url === chibi ? 'image/svg+xml' : url === music ? 'audio/mp4' : blob.type
  const result = URL.createObjectURL(type === blob.type ? blob : blob.slice(0, blob.size, type))
  owned.add(result)
  return result
}

export function decodeImage(url: string, image = new Image()) {
  if (typeof image.decode === 'function') {
    image.src = url
    return image.decode()
  }
  return new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = reject
    image.src = url
  })
}

export async function preparePictures() {
  const keys = Object.keys(pictures) as Array<keyof typeof pictures>
  await Promise.all([
    decodeImage(irisUrl, iris),
    ...keys.map(async key => {
      const url = await localUrl(pictures[key])
      await decodeImage(url)
      pictures[key] = url
    })
  ])
}

// 只取音频字节，AudioContext 和播放仍由访客手势触发。
export async function prepareTrack() {
  musicSource = await localUrl(musicSource)
}
