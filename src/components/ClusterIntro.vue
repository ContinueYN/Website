<template>
  <div ref="root" class="cluster-intro">
    <div
      ref="mount"
      class="cluster-mount"
      :role="interactive ? 'button' : undefined"
      :tabindex="interactive ? 0 : undefined"
      :aria-hidden="!interactive"
      aria-label="进入网站"
      @keydown.enter.prevent="enter"
      @keydown.space.prevent="enter"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { shouldSkipCluster } from '../utils/clusterGate'
import type { ClusterIntroHandle } from '../utils/clusterIntro'

/**
 * ClusterIntro —— 3D 碎片球开场转场覆盖层
 *
 * 事件时序：
 *  - ready：首帧渲染完成（小球可见），宿主此时让加载遮罩淡出
 *  - reveal：马赛克盖满屏幕（宿主挂载内容 + 内容淡入）
 *  - fading：马赛克原位径向溶解为透明、化入页面（宿主此时初始化 AOS，入场动画随遮罩揭开播放）
 *  - done：化出完成（宿主卸载本组件）
 *
 * 本组件动态 import clusterIntro.ts（含 three/webgpu，体积大），只在需要时加载。
 */
const props = defineProps<{
  /** intro：开场流程（点击后碎片拼合成球再炸开平铺）；return：回归流程（首帧满屏马赛克，反向拼回封合成球后裂开自旋） */
  mode?: 'intro' | 'return'
}>()

const emit = defineEmits<{
  (e: 'ready'): void
  (e: 'reveal'): void
  (e: 'fading'): void
  (e: 'done'): void
}>()

const root = ref<HTMLElement | null>(null)
const mount = ref<HTMLElement | null>(null)
const interactive = ref(false)
let handle: ClusterIntroHandle | null = null
function enter() {
  handle?.enter()
}
let disposed = false
let revealTimer = 0
let fadeTimer = 0

onMounted(async () => {
  if (!mount.value || shouldSkipCluster()) {
    emit('done')
    return
  }

  try {
    const mod = await import('../utils/clusterIntro')
    if (disposed || !mount.value) return

    const next = await mod.createClusterIntro(mount.value, {
      mode: props.mode ?? 'intro',
      onInteractive: enabled => { interactive.value = enabled },
      onRenderFailure: error => {
        if (disposed) return
        console.warn('[ClusterIntro] 渲染失败，回到页面', error)
        emit('done')
      },
      onReady: () => {
        if (disposed) return
        emit('ready')
      },
      onReveal: () => {
        if (disposed) return
        emit('reveal')
        // 等主页内容就绪后，马赛克原位径向溶解（从四周向中心化为透明融入页面）
        revealTimer = window.setTimeout(() => {
          if (disposed) return
          emit('fading')
          // 画布透明处露出下方页面：撤掉覆盖层黑底（铺满时马赛克不透明，无闪烁），
          // 同时整层轻微模糊，和马赛克向主题底色收敛叠成柔和过渡
          const el = root.value
          if (el) {
            el.style.backgroundColor = 'transparent'
            el.style.transition = 'filter 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
            void el.offsetWidth
            el.style.filter = 'blur(8px)'
          }
          handle?.startDissolve()
          fadeTimer = window.setTimeout(() => {
            if (!disposed) emit('done')
          }, 1250)
        }, 500)
      },
    })
    // 等待 GPU 初始化时组件可能已被路由或窗口尺寸变更卸载。
    if (disposed) next.dispose()
    else handle = next
  } catch (err) {
    if (disposed) return
    console.error('[ClusterIntro] 3D 转场初始化失败，跳过', err)
    emit('done')
  }
})

onBeforeUnmount(() => {
  disposed = true
  window.clearTimeout(revealTimer)
  window.clearTimeout(fadeTimer)
  handle?.dispose()
  handle = null
})
</script>

<style scoped>
/* 全屏固定覆盖层：比 index.html 的 #loadback(9999) 低一层，
   加载动画淡出时无缝露出已开始旋转的小球 */
.cluster-intro {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: #000;
  overflow: hidden;
}
.cluster-mount {
  width: 100%;
  height: 100%;
}
.cluster-mount:focus-visible {
  outline: 2px solid var(--accent-start);
  outline-offset: -4px;
}
</style>
