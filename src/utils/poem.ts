// 第三方诗词接口不可用时使用导航栏原本的本地诗句。只请求一次，避免 Header 二次下载。
type PoemSdk = { load: (ok: (v: { data?: { content?: string } }) => void, fail: () => void) => void }
let poem: Promise<string> | undefined
export function preloadPoem() {
  return poem ??= new Promise<string>(resolve => {
    const script = document.createElement('script')
    const fallback = () => finish('')
    const timer = window.setTimeout(fallback, 3500)
    function finish(line: string) {
      clearTimeout(timer)
      script.onload = script.onerror = null
      script.remove()
      resolve(line)
    }
    function read() {
      const sdk = (window as Window & { jinrishici?: PoemSdk }).jinrishici
      if (!sdk) return fallback()
      try {
        sdk.load(result => finish(result?.data?.content || ''), fallback)
      } catch {
        fallback()
      }
    }
    script.src = 'https://sdk.jinrishici.com/v2/browser/jinrishici.js'
    script.charset = 'utf-8'
    script.dataset.poemSdk = ''
    script.onload = read
    script.onerror = fallback
    document.head.appendChild(script)
  })
}
