<script setup vapor>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { resolveReleaseDownloadUrls } from '../downloads.js'
import { pagePath } from '../pages.js'
const props = defineProps({ lang: String, slug: String, product: String, project: String, device: String })
const en = props.lang === 'en'
const line = ref(null)
const details = ref('')
let observer
async function load() {
  observer?.disconnect()
  const release = await resolveReleaseDownloadUrls(props.product, props.device, props.lang)
  details.value = [
    release.version,
    release.publishedAt?.slice?.(0, 10),
    release.size > 0 ? (release.size / 1048576).toFixed(1) + ' MiB' : '',
  ]
    .filter(Boolean)
    .join(' · ')
}
onMounted(() => {
  if (props.product === 'harmonyos-vplus') return
  if (!window.IntersectionObserver) return load()
  observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) load()
  })
  observer.observe(line.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <div ref="line" class="release">
    <span v-if="details">{{ details }}</span>
    <a :href="pagePath(lang, slug)">{{ en ? 'Product details' : '产品介绍' }} →</a>
    <a v-if="product !== 'harmonyos-vplus'" :href="project + '/releases'"
      >{{ en ? 'Release notes' : '更新日志' }} ↗</a
    >
  </div>
</template>
<style scoped>
.release {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  color: var(--text-secondary);
  font-size: 13px;
  margin-top: 6px;
}
</style>
