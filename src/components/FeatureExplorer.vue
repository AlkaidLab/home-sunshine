<script setup vapor>
import { computed, ref } from 'vue'
import { categories, states, deviceName, features } from '../features.js'

const props = defineProps({ en: Boolean, ids: Array })
const i = props.en ? 1 : 0
const query = ref('')
const group = ref(-1)
function reset() {
  query.value = ''
  group.value = -1
}

const normalize = text => text.normalize('NFKC').toLowerCase()
const terms = computed(() => normalize(query.value).trim().split(/\s+/))
const searchable = features.map(f =>
  normalize([...f.title, ...f.body, ...categories[f.category]].join(' ')),
)
const results = computed(() => features.filter((f, index) => {
  if (props.ids) return props.ids.includes(f.id)
  return terms.value.every(term => searchable[index].includes(term))
}))
const groups = computed(() => categories.map((name, index) => ({
  name: name[i],
  count: results.value.filter(f => f.category === index).length,
})))
const matches = computed(() => group.value === -1 ? results.value :
  results.value.filter(f => f.category === group.value))
</script>

<template>
  <template v-if="!ids">
    <div id="feature-search" class="filters">
      <input type="search" v-model="query" :aria-label="en ? 'Search' : '搜索功能'"
        :placeholder="en ? 'Search for HDR, USB, clipboard…' : '搜索王冠、HDR、USB 等功能'" />
      <button @click="reset">{{ en ? 'Reset' : '重置' }}</button>
    </div>
    <div class="categories" role="group" :aria-label="en ? 'Category' : '功能分类'">
      <button :aria-pressed="group === -1" @click="group = -1">{{ en ? 'All' : '全部' }} <span>{{ results.length }}</span></button>
      <button v-for="(item, n) in groups" :key="n" :aria-pressed="group === n" @click="group = n">
        {{ item.name }} <span>{{ item.count }}</span>
      </button>
    </div>
    <div class="summary">
      <span aria-live="polite">{{ matches.length }} {{ en ? (matches.length === 1 ? 'result' : 'results') : '项功能' }}</span>
      <a href="/docs/getting-started/features.html">{{ en ? 'Platform support (中文)' : '各平台支持的功能' }} ↗</a>
    </div>
    <p v-if="!matches.length">{{ en ? 'No matches. Try another keyword or reset the filters.' : '没找到相关功能。请换个关键词或重置筛选条件。' }}</p>
  </template>
  <div class="tiles">
    <article v-for="f in matches" :key="f.id" :id="'feature-' + f.id">
      <small>{{ categories[f.category][i] }} · {{ states[f.status][i] }}</small>
      <h3>{{ f.title[i] }}</h3>
      <p>{{ f.body[i] }}</p>
      <small>{{ f.platforms.map((d) => deviceName(d, en)).join(' · ') }}</small>
      <div class="links">
        <a :href="f.url" :aria-label="f.title[i] + (en ? ' guide (中文)' : '使用教程')">{{ en ? 'Guide (中文)' : '使用教程' }} ↗</a>
        <a v-if="f.id === 'vibration'" href="/audio-haptics-demo.html">{{ en ? 'Demo' : '体验音频振动' }} →</a>
      </div>
    </article>
  </div>
  <a v-if="!ids && matches.length > 6" href="#feature-search">{{ en ? 'Back to filters' : '返回筛选' }} ↑</a>
</template>

<style scoped>
.categories, .summary { display:flex; flex-wrap:wrap; gap:8px; margin-block:20px; font-size:14px }
.categories button {
  display:flex; align-items:center; gap:6px; padding:9px 8px; border-radius:12px;
  color:var(--text-primary); border:1px solid var(--border-color);
}
.categories button:hover { border-color:var(--primary-strong) }
.categories button[aria-pressed="true"] { background:var(--primary-action); color:var(--primary-action-text) }
.categories span { font-variant-numeric:tabular-nums; font-size:12px; opacity:.85 }
.summary { justify-content:space-between; color:var(--text-secondary) }
.summary + .tiles { margin-top:14px }
.tiles { grid-template-columns:repeat(auto-fill,minmax(min(325px,100%),1fr)) }
@media(max-width:540px) {
  .categories { gap:6px; font-size:13px }
  .categories button { padding:8px; gap:5px }
}
</style>
