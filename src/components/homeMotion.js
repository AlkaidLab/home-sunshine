import { onMounted, onBeforeUnmount, ref } from 'vue'

// CSS motion runs only while the illustration is on screen.
export function useHomeMotion() {
  const panel = ref(null)
  const visible = ref(false)
  let observer
  onMounted(() => {
    if (!window.IntersectionObserver) {
      visible.value = true
      return
    }
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting
    })
    observer.observe(panel.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return { panel, visible }
}
