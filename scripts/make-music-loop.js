/**
 * 从原曲生成无缝循环背景音乐（需本机安装 ffmpeg）。
 *
 * 原理：原曲开头约 27.7s 是一个完整乐句，在 27.704s 处伴奏/节拍再次回到同一乐句起点
 * （样本级互相关对齐偏移 1221743 个采样 @44.1kHz，两遍起音波形相关性约 0.98）。
 * 取 [起音点, 起音点 + 一个乐句周期) 作为循环体；为了让末尾 → 开头的波形连续，
 * 把循环体开头 80ms 与「越过乐句终点的延续段」做等功率交叉淡化：
 *   输出[0..xf) = 第一遍起点段 * sin   + 第二遍延续段 * cos
 *   输出[xf..L) = 第一遍原样
 * 这样文件末尾是原曲 B-1 帧、文件开头是原曲越过 B 的延续，回绕处就是原曲的自然衔接。
 *
 * 用法：node scripts/make-music-loop.js [原曲路径]
 * 完整原曲已不再随仓库分发；需要重新生成时先从 git 历史取回（旧版本提交）：
 *   git show 789a8d9:src/assets/audio/background-music.mp3 > background-music.mp3
 *   node scripts/make-music-loop.js background-music.mp3
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const SOURCE = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(process.cwd(), 'src', 'assets', 'audio', 'background-music.mp3')
const OUTPUT = path.join(process.cwd(), 'src', 'assets', 'audio', 'background-music-loop.m4a')

const SAMPLE_RATE = 44100
const CHANNELS = 2
const LOOP_START_FRAME = 3300 // 原曲第一个起音样本（去掉开头约 75ms 静音）
const LOOP_FRAMES = 1221743 // 一个乐句周期：27.7039s
const CROSSFADE_FRAMES = Math.round(0.08 * SAMPLE_RATE) // 80ms
const BITRATE = '96k' // AAC-LC 立体声，约 345KB / 27.7s

function run(cmd, args) {
  execFileSync(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'] })
}

function buildLoop() {
  if (!existsSync(SOURCE)) throw new Error(`找不到原曲：${SOURCE}`)
  const work = mkdtempSync(path.join(tmpdir(), 'music-loop-'))
  try {
    const pcmPath = path.join(work, 'source.f32')
    run('ffmpeg', ['-v', 'error', '-y', '-i', SOURCE, '-ac', String(CHANNELS), '-ar', String(SAMPLE_RATE), '-f', 'f32le', pcmPath])
    const raw = readFileSync(pcmPath)
    const src = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4))
    const totalFrames = src.length / CHANNELS
    if (LOOP_START_FRAME + LOOP_FRAMES + CROSSFADE_FRAMES > totalFrames) {
      throw new Error('原曲长度不足，无法按当前起点/周期截取循环')
    }

    const out = new Float32Array(LOOP_FRAMES * CHANNELS)
    for (let i = 0; i < LOOP_FRAMES; i++) {
      for (let ch = 0; ch < CHANNELS; ch++) {
        const main = src[(LOOP_START_FRAME + i) * CHANNELS + ch]
        if (i < CROSSFADE_FRAMES) {
          // 等功率交叉淡化：开头以「第二遍延续段」渐出、第一遍起点段渐入
          const t = (i / CROSSFADE_FRAMES) * (Math.PI / 2)
          const cont = src[(LOOP_START_FRAME + LOOP_FRAMES + i) * CHANNELS + ch]
          out[i * CHANNELS + ch] = main * Math.sin(t) + cont * Math.cos(t)
        } else {
          out[i * CHANNELS + ch] = main
        }
      }
    }

    const loopPath = path.join(work, 'loop.f32')
    writeFileSync(loopPath, Buffer.from(out.buffer, out.byteOffset, out.byteLength))
    run('ffmpeg', [
      '-v', 'error', '-y',
      '-f', 'f32le', '-ar', String(SAMPLE_RATE), '-ac', String(CHANNELS), '-i', loopPath,
      '-c:a', 'aac', '-b:a', BITRATE, '-movflags', '+faststart',
      '-f', 'mp4', OUTPUT,
    ])
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

try {
  buildLoop()
  const before = (statSync(SOURCE).size / 1024).toFixed(0)
  const after = (statSync(OUTPUT).size / 1024).toFixed(0)
  console.log(`循环音乐已生成：${(LOOP_FRAMES / SAMPLE_RATE).toFixed(3)}s，${after}KB（原曲 ${before}KB）`)
  console.log(`  ${path.relative(process.cwd(), OUTPUT)}`)
} catch (err) {
  console.error('生成循环音乐失败：', err instanceof Error ? err.message : err)
  console.error('请确认已安装 ffmpeg 并加入 PATH。')
  process.exit(1)
}
