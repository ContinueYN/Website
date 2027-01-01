<template>
  <Teleport to="body">
    <div class="fla-overlay" role="dialog" aria-modal="true" aria-label="添加友链" @click.self="$emit('close')" @wheel.stop>
      <div class="fla-card">
        <header class="fla-head">
          <div class="fla-head-main">
            <span class="fla-badge" aria-hidden="true"><Link2 :size="17" /></span>
            <div>
              <h3 class="fla-title">添加友链</h3>
              <p class="fla-sub">用 GitHub 账号提交申请，自动收录到页脚友链列表</p>
            </div>
          </div>
          <button type="button" class="fla-close" aria-label="关闭添加友链" @click="$emit('close')">
            <X :size="17" aria-hidden="true" />
          </button>
        </header>

        <section class="fla-apply" aria-label="申请友链">
          <form class="fla-form" @submit.prevent="submit">
            <label class="fla-field">
              <span class="fla-label">网站名称</span>
              <input v-model="name" class="fla-input" placeholder="YN" maxlength="24" aria-label="网站名称" autocomplete="off" />
            </label>
            <label class="fla-field">
              <span class="fla-label">网站地址</span>
              <input v-model="url" class="fla-input" placeholder="https://你的网站" inputmode="url" aria-label="网站地址" autocomplete="off" />
            </label>
            <button type="submit" class="fla-btn fla-btn--primary">
              <Github :size="17" aria-hidden="true" />
              <span>使用 GitHub 登录并提交</span>
              <ArrowUpRight :size="15" aria-hidden="true" class="fla-btn-arrow" />
            </button>
          </form>

          <p v-if="error" class="fla-msg fla-msg--error" role="alert">{{ error }}</p>
          <p v-if="notice" class="fla-msg fla-msg--ok" role="status">
            <span>{{ notice }}</span>
            <a v-if="fallback" :href="fallback" target="_blank" rel="noopener" class="fla-fallback">手动打开 GitHub</a>
          </p>

          <p class="fla-note">
            <Info :size="14" aria-hidden="true" />
            <span>点击后会打开 GitHub：没登录会先要求登录，填好后点 <strong>Submit new issue</strong>，机器人会自动收录并重新部署（约 1–2 分钟生效）。</span>
          </p>
        </section>

        <section class="fla-current" aria-label="当前友链">
          <div class="fla-section-head">
            <h4 class="fla-section-title">已收录友链</h4>
            <span class="fla-count">{{ links.length }}</span>
          </div>
          <ul class="fla-list">
            <li v-for="l in links" :key="l.url" class="fla-item">
              <a class="fla-item-link" :href="l.url" target="_blank" rel="noopener" :title="l.url">
                <span class="fla-item-name">{{ l.name }}</span>
                <span class="fla-item-url">{{ l.url }}</span>
                <ArrowUpRight :size="14" aria-hidden="true" class="fla-item-arrow" />
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUpRight, Github, Info, Link2, X } from 'lucide-vue-next'
import friendLinks from '@/data/friendLinks.json'
import { friendLinksRepo } from '@/config/friendLinks'
import { useScrollLock } from '../composables/useScrollLock'

const emit = defineEmits(['close'])

const { lock: lockScroll } = useScrollLock()

const links = friendLinks
const name = ref('')
const url = ref('')
const error = ref('')
const notice = ref('')
const fallback = ref('')

const normalizeUrl = (value) => value.trim().replace(/\/+$/, '').toLowerCase()

function submit() {
  error.value = ''
  notice.value = ''
  fallback.value = ''
  const n = name.value.trim()
  const u = url.value.trim()
  if (!n) { error.value = '请填写网站名称'; return }
  if (n.length > 24) { error.value = '网站名称最多 24 个字'; return }
  if (!/^https?:\/\/[^\s]+$/i.test(u)) { error.value = '网站地址需要以 http:// 或 https:// 开头'; return }
  if (links.some((l) => normalizeUrl(l.url) === normalizeUrl(u))) { error.value = '这个地址已经在友链列表里了'; return }
  if (links.some((l) => l.name === n)) { error.value = '已经有同名友链了，换个名称吧'; return }
  const title = '[友链申请] ' + n
  const body = '### 网站名称\n' + n + '\n\n### 网站地址\n' + u + '\n'
  const href = 'https://github.com/' + friendLinksRepo.owner + '/' + friendLinksRepo.repo + '/issues/new'
    + '?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body)
  const win = window.open(href, '_blank')
  if (win) win.opener = null
  fallback.value = href
  notice.value = '已在新标签页打开 GitHub，登录并点击 Submit new issue 即可。'
}

function onKey(e) {
  if (e.key === 'Escape') {
    e.stopPropagation()
    e.preventDefault()
    emit('close')
  }
}

onMounted(() => {
  lockScroll()
  window.addEventListener('keydown', onKey, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey, true)
})
</script>

<style scoped>
.fla-overlay {
  position: fixed;
  inset: 0;
  z-index: 5200;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(16, 30, 56, 0.32);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  overscroll-behavior: contain;
  animation: fla-fade 0.22s ease both;
}

.dark .fla-overlay {
  background: rgba(2, 6, 20, 0.55);
}

.fla-card {
  width: min(560px, 100%);
  max-height: min(680px, calc(100vh - 40px));
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 22px 22px 18px;
  border-radius: 28px;
  color: var(--text-primary);
  background:
    radial-gradient(120% 90% at 12% 0%, rgba(var(--accent-rgb), 0.24), transparent 58%),
    radial-gradient(110% 80% at 100% 100%, rgba(255, 196, 222, 0.22), transparent 60%),
    linear-gradient(var(--glass-bg), var(--glass-bg)), var(--bg-card);
  -webkit-backdrop-filter: blur(24px) saturate(1.2);
  backdrop-filter: blur(24px) saturate(1.2);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-lg), inset 0 1px 0 rgba(255, 255, 255, 0.55);
  font-family: var(--font-body);
  animation: fla-pop 0.3s cubic-bezier(0.34, 1.4, 0.64, 1) both;
}

.dark .fla-card {
  box-shadow: var(--shadow-lg), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* 隐藏滚动条但保留滚动能力（仍可用滚轮 / 触控滚动） */
.fla-card::-webkit-scrollbar,
.fla-list::-webkit-scrollbar { display: none; }
.fla-card,
.fla-list { scrollbar-width: none; -ms-overflow-style: none; }

@keyframes fla-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes fla-pop { from { opacity: 0; transform: translateY(12px) scale(0.96); } to { opacity: 1; transform: none; } }

.fla-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.fla-head-main {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.fla-badge {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 14px;
  color: var(--primary-dark);
  background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.22), rgba(var(--accent-soft-rgb), 0.4));
  border: 1px solid var(--glass-border);
}
.dark .fla-badge { color: var(--primary-color); }

.fla-title {
  font-family: var(--font-display);
  font-size: 1.34rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.02em;
}

.fla-sub {
  margin-top: 3px;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.fla-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  color: var(--text-secondary);
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}
.fla-close:hover {
  color: var(--text-primary);
  background: rgba(var(--accent-rgb), 0.16);
  transform: rotate(90deg);
}

.fla-apply { display: flex; flex-direction: column; gap: 10px; }

.fla-form { display: flex; flex-direction: column; gap: 10px; }

.fla-field { display: flex; flex-direction: column; gap: 6px; }

.fla-label {
  padding-left: 2px;
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.fla-input {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid var(--border-color);
  background: var(--glass-bg);
  color: var(--text-primary);
  font-size: 0.86rem;
  font-family: var(--font-body);
  outline: none;
  user-select: text;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.fla-input::placeholder { color: var(--text-muted); }
.fla-input:hover { border-color: rgba(var(--accent-rgb), 0.4); }
.fla-input:focus {
  border-color: rgba(var(--accent-rgb), 0.75);
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18);
  background: rgba(255, 255, 255, 0.72);
}
.dark .fla-input:focus { background: rgba(255, 255, 255, 0.08); }

.fla-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 0.88rem;
  font-weight: 650;
  font-family: var(--font-body);
  letter-spacing: 0.04em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.fla-btn--primary {
  margin-top: 4px;
  background: var(--gradient-primary);
  color: #16365f;
  box-shadow: var(--shadow-glow);
}
.dark .fla-btn--primary { color: #172e51; }
.fla-btn--primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.04);
  box-shadow: 0 10px 26px -10px rgba(var(--accent-rgb), 0.75);
}
.fla-btn--primary:active { transform: translateY(0); }
.fla-btn-arrow { opacity: 0.7; }

.fla-msg {
  padding: 8px 12px;
  border-radius: 12px;
  font-size: 0.78rem;
  line-height: 1.55;
}
.fla-msg--error {
  color: #c0396b;
  background: rgba(192, 57, 107, 0.1);
  border: 1px solid rgba(192, 57, 107, 0.18);
}
.dark .fla-msg--error { color: #ff9cc4; background: rgba(255, 156, 196, 0.12); }
.fla-msg--ok {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  color: #2c7a53;
  background: rgba(44, 122, 83, 0.1);
  border: 1px solid rgba(44, 122, 83, 0.18);
}
.dark .fla-msg--ok { color: #8be0b4; background: rgba(139, 224, 180, 0.12); }

.fla-fallback {
  color: inherit;
  font-weight: 650;
  text-underline-offset: 3px;
}

.fla-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 0 2px;
  font-size: 0.74rem;
  line-height: 1.6;
  color: var(--text-muted);
}
.fla-note svg { flex: none; margin-top: 2px; }
.fla-note strong { color: var(--text-secondary); font-weight: 650; }

.fla-current {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--border-color);
}

.fla-section-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px;
}

.fla-section-title {
  font-size: 0.74rem;
  font-weight: 650;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.fla-count {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 650;
  color: var(--primary-dark);
  background: rgba(var(--accent-rgb), 0.16);
}
.dark .fla-count { color: var(--primary-color); }

.fla-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  max-height: 190px;
  overflow: auto;
  overscroll-behavior: contain;
  padding-right: 2px;
}

.fla-item { min-width: 0; }

.fla-item-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px 8px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-color);
  background: var(--glass-bg);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}
.fla-item-link:hover {
  transform: translateY(-1px);
  border-color: rgba(var(--accent-rgb), 0.45);
  background: rgba(var(--accent-rgb), 0.1);
}

.fla-item-name {
  flex: none;
  max-width: 46%;
  font-size: 0.82rem;
  font-weight: 650;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fla-item-url {
  flex: 1;
  min-width: 0;
  font-size: 0.7rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fla-item-arrow {
  flex: none;
  color: var(--text-muted);
  opacity: 0.65;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fla-item-link:hover .fla-item-arrow { opacity: 1; transform: translate(1px, -1px); }

@media (max-width: 560px) {
  .fla-overlay { padding: 14px; }
  .fla-card { padding: 18px 16px 14px; border-radius: 24px; gap: 14px; }
  .fla-list { grid-template-columns: 1fr; max-height: 184px; }
}

@media (prefers-reduced-motion: reduce) {
  .fla-overlay, .fla-card { animation: none; }
  .fla-btn--primary, .fla-close, .fla-item-link, .fla-item-arrow { transition: none; }
}
</style>
