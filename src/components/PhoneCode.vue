<script setup vapor>
import { ref, watch, computed, nextTick } from 'vue'
import { pagePath } from '../pages.js'
const props = defineProps({ lang: String, device: String, platforms: Object })
const en = props.lang === 'en'
const phones = ['android', 'ios', 'harmony']
const phone = ref('android')
const open = ref(false)
const canvas = ref(null)
const error = ref(false)
const path = computed(() => pagePath(props.lang) + '?device=' + phone.value + '#stream-guide-client')
watch(
  () => props.device,
  (value) => {
    if (phones.includes(value)) phone.value = value
  },
  { immediate: true },
)
watch([open, path], async ([visible, link], old, cleanup) => {
  if (!visible) return
  let stale = false
  cleanup(() => {
    stale = true
  })
  error.value = false
  try {
    const { default: makeQr } = await import('qrcode-generator')
    await nextTick()
    if (stale || !canvas.value) return
    const code = makeQr(0, 'M')
    code.addData(new URL(link, location.origin).href)
    code.make()
    const n = code.getModuleCount()
    const ctx = canvas.value.getContext('2d')
    canvas.value.width = canvas.value.height = (n + 8) * 5
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, (n + 8) * 5, (n + 8) * 5)
    ctx.fillStyle = '#11242a'
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        if (code.isDark(y, x)) ctx.fillRect((x + 4) * 5, (y + 4) * 5, 5, 5)
      }
  } catch {
    error.value = true
  }
})
</script>
<template>
  <div class="phone">
    <button @click="open = !open" :aria-expanded="open">
      {{ en ? 'Scan to install on a phone' : '手机扫码下载' }} {{ open ? '−' : '+' }}
    </button>
    <div v-if="open" class="qr">
      <select v-model="phone" :aria-label="en ? 'Phone' : '手机系统'">
        <option v-for="id in phones" :key="id" :value="id">{{ platforms[id].label }}</option>
      </select>
      <canvas v-if="!error" ref="canvas" :aria-label="en ? 'Install link' : '安装链接'"></canvas>
      <a :href="path">{{ en ? 'Open the mobile download page' : '打开手机端下载页' }} ↗</a>
    </div>
  </div>
</template>
<style scoped>
.phone {
  margin-top: 15px;
}
button,
select {
  font: inherit;
  cursor: pointer;
  color: var(--primary-strong);
  border: 1px solid var(--border-color);
  background: var(--background-primary);
  padding: 9px 14px;
  border-radius: 10px;
  font-size: 14px;
}
.qr {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 12px;
}
canvas {
  width: 180px;
  image-rendering: pixelated;
}
@media (max-width: 640px) {
  .phone {
    display: none;
  }
}
</style>
