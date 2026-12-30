// 只用于由动画独占的自定义属性。以元素为单位缓存，换节点时自然失效。
const lastValues = new WeakMap<HTMLElement, Record<string, string | number>>()

export function setMotionStyle(el: HTMLElement, key: string, value: number | string) {
  let values = lastValues.get(el)
  if (!values) {
    values = Object.create(null) as Record<string, string | number>
    lastValues.set(el, values)
  }
  if (values[key] === value) return
  el.style.setProperty(key, String(value))
  values[key] = value
}
