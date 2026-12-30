import { nextTick } from 'vue'
import type { Router } from 'vue-router'
import { mobileQuery } from '@/composables/useDevice'
import { decodeImage, preparePictures, prepareTrack } from './siteMedia'
import { preloadVrmModel } from './vrmPreload'
import { preloadPoem } from './poem'

declare global {
  interface Window {
    __siteLoader: {
      progress: (percent: number, stage: string) => void
      finish: () => void
      error: (stage: string) => void
    }
    __loadingComplete?: boolean
    __revealDone?: boolean
  }
}

const cursors = import.meta.glob<string>('../assets/cursors/**/*.png', {
  eager: true, import: 'default', query: '?url'
})

const nextFrame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()))

// 按任务分配进度。模型下载占比最大，有 Content-Length 时按已接收字节细分。
// 所有任务与画面均就绪前，进度不能到达 100。计时器不参与放行。
export async function prepareSite(router: Router, sceneReady: () => boolean) {
  const loader = window.__siteLoader
  const pageLoaded = document.readyState === 'complete' ? Promise.resolve() :
    new Promise<void>(resolve => window.addEventListener('load', () => resolve(), { once: true }))
  const desktop = !mobileQuery.matches
  let done = 0
  let partial = 0
  const pending = new Set<string>()
  function update() {
    loader.progress(Math.floor(done + partial), pending.values().next().value ?? '绘制首帧')
  }
  function task(label: string, weight: number, work: Promise<unknown>) {
    pending.add(label)
    return work.then(() => {
      pending.delete(label)
      done += weight
      update()
    }, error => {
      loader.error(label)
      throw error
    })
  }

  function desktopAssets() {
    return Promise.all([
      task('加载角色', desktop ? 50 : 0, preloadVrmModel(ratio => {
        partial = desktop ? ratio * 50 : 0
        update()
      }).then(() => { partial = 0 })),
      task('准备场景', desktop ? 3 : 0, Promise.all([
        import('../components/VRoidViewer.vue'),
        ...Object.values(cursors).map(url => decodeImage(url))
      ])),
      task('拾取诗句', desktop ? 1 : 0, pageLoaded.then(preloadPoem))
    ])
  }
  const work = [
    task('加载页面', 10, Promise.all([router.isReady(), pageLoaded, document.fonts.ready])),
    task('加载插画', desktop ? 12 : 41, preparePictures()),
    task('准备音乐', desktop ? 5 : 13, prepareTrack()),
    task('准备光影', desktop ? 8 : 25, Promise.all([
      import('@techglint/liquid-glass-vue'), import('@techglint/liquid-glass-vue/style.css')
    ]))
  ]
  update()
  await Promise.all([...work, desktop && desktopAssets()])
  let desktopReady = desktop
  // 后台标签页不强行进入。若加载期间切换了文章或桌面布局，等待新目标完成。
  let expected = ''
  let location = ''
  for (;;) {
    await nextTick()
    await nextFrame()
    if (!desktopReady && !mobileQuery.matches) {
      await desktopAssets()
      desktopReady = true
      continue
    }
    if (location !== router.options.history.location) {
      location = router.options.history.location
      expected = router.resolve(location || '/').fullPath
    }
    if (expected && expected !== router.currentRoute.value.fullPath) {
      loader.progress(92, '加载页面')
      continue
    }
    if (sceneReady()) break
    loader.progress(94, '绘制首帧')
  }
  loader.progress(98, '即将见面')
}
