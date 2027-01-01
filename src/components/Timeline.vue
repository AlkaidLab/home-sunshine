<script setup vapor>
import { computed, ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { milestones, projects } from '../timeline.js'

const props = defineProps({ en: Boolean })
const i = props.en ? 1 : 0
const selected = ref('')
const options = { '': props.en ? 'All projects' : '全部项目', ...projects }
const visible = computed(() => milestones.filter(item => !selected.value || item.projects.includes(selected.value)))
const yearStarts = computed(() => visible.value.filter((item, index, list) =>
  index === 0 || item.time.slice(0, 4) !== list[index - 1].time.slice(0, 4)
))
const month = new Intl.DateTimeFormat(props.en ? 'en-US' : 'zh-CN', { year: 'numeric', month: 'long', timeZone: 'UTC' })

function filter(key) {
  selected.value = key
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
}

async function reveal() {
  const id = location.hash.slice(1)
  const group = milestones.find(item => item.id === id || item.entries.some(entry => entry.id === id))
  if (!group) return
  if (!visible.value.includes(group)) selected.value = ''
  await nextTick()
  const target = document.getElementById(id)
  const details = target?.closest('details')
  if (details) details.open = true
  target?.scrollIntoView()
}
onMounted(() => {
  reveal()
  window.addEventListener('hashchange', reveal)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', reveal))
</script>

<template>
  <div class="timeline">
    <div class="choices" role="group" :aria-label="en?'Filter by project':'按项目筛选'">
      <button v-for="(name, key) in options" :key="key" :aria-pressed="selected === key" @click="filter(key)">{{ name }}</button>
    </div>
    <div class="year-links">
      <strong aria-live="polite">{{ visible.length }} {{ en?'milestones':'项进展' }}</strong>
      <nav v-if="yearStarts.length > 1" :aria-label="en?'Jump to year':'按年份跳转'">
        <a v-for="item in yearStarts" :key="item.id" :href="'#'+item.id">{{ item.time.slice(0,4) }} ↓</a>
      </nav>
    </div>
    <p class="legend">
      {{ en?'Each milestone appears under the month of its earliest listed code change, using the Git author date in UTC. Merge and release dates are listed separately.':'每项进展按所列代码首次提交的月份排列，以 Git 作者时间（UTC）为准。合并和发布日期另列。' }}
    </p>
    <ol>
      <li v-for="item in visible" :key="item.id" :id="item.id">
        <div class="stamp">
          <time :datetime="item.time.slice(0,7)">{{ month.format(new Date(item.time)) }}</time>
        </div>
        <article>
          <small><span v-for="key in item.projects" :key="key">{{ projects[key] }}</span></small>
          <h2><a :href="'#'+item.id">{{ item.copy[i] }}<span aria-hidden="true">&nbsp;#</span></a></h2>
          <p>{{ item.copy[i+2] }}</p>
          <div class="credits">{{ en?'Contributors':'贡献者' }} {{ item.authors.map(name => '@'+name).join(' · ') }}</div>
          <details>
            <summary>{{ en?'Development history':'查看开发记录' }} ({{ item.entries.length }})</summary>
            <section v-for="entry in item.entries" :key="entry.id" :id="entry.id">
              <div class="meta">
                <span>{{ entry.tag ? (en?'Released':'公开发布') : (en?'Code change':'代码提交') }} <time :datetime="entry.time">{{ entry.time.slice(0,10) }}</time></span>
                <span>{{ projects[entry.project] }}</span>
                <span>@{{ entry.author }}</span>
              </div>
              <h3><a :href="'#'+entry.id">{{ entry.copy[i] }}</a></h3>
              <p>{{ entry.copy[i+2] }}</p>
              <div class="sources">
                <a v-if="entry.implementation" :href="entry.implementation">{{ en?'View code change':'查看代码变更' }} ↗</a>
                <a v-if="entry.tag || entry.opened" :href="entry.url">{{ entry.tag || 'PR #'+entry.url.split('/').pop() }} ↗</a>
                <span v-if="entry.opened">{{ en?'PR opened':'提出 PR' }} {{ entry.opened.slice(0,10) }}</span>
                <a v-if="entry.sha" :href="entry.commit" :title="entry.sha">{{ en?'Merged':'合入' }} {{ entry.merged.slice(0,10) }} <code>{{ entry.sha.slice(0,10) }}</code> ↗</a>
              </div>
            </section>
          </details>
        </article>
      </li>
    </ol>
  </div>
</template>

<style scoped lang="less">
.timeline {
  max-width: 960px;
  margin: 28px 0 48px;
  .choices, .sources { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  button {
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    padding: 10px 16px;
    min-height: 44px;
    border-radius: 24px;
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    background: var(--background-primary);
    &:hover { border-color: var(--primary-strong); }
    &[aria-pressed=true] { background: var(--primary-action); color: var(--primary-action-text); border-color: transparent; }
  }
  .year-links, .year-links nav { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .year-links { margin-top: 18px; font-size: 14px; }
  .year-links a { padding-block: 8px; color: var(--primary-strong); font-weight: 650; }
  .legend { margin: 4px 0 18px; font-size: 14px; }
  strong { color: var(--text-primary); margin-right: 12px; }
  ol { list-style: none; padding: 0; }
  li {
    display: grid;
    grid-template-columns: 148px 1fr;
    scroll-margin-top: 16px;
    &:target article { background: var(--background-secondary); border-color: var(--primary-strong); }
  }
  .stamp { display: flex; flex-direction: column; gap: 4px; padding-top: 16px; font-size: 14px; color: var(--text-secondary); }
  .stamp time { font-size: 16px; font-weight: 650; color: var(--text-primary); }
  article {
    position: relative;
    border-left: 2px solid var(--border-color);
    padding: 16px 24px 24px;
    &::before {
      content: '';
      position: absolute;
      left: -6px;
      top: 23px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--primary-strong);
      box-shadow: 0 0 0 5px var(--background-primary);
    }
  }
  small { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: 14px; }
  h2 {
    font-size: clamp(20px, 2.1vw, 26px);
    line-height: 1.35;
    margin: 6px 0 10px;
    letter-spacing: -.015em;
    a { color: var(--text-primary); }
    span, a:hover { color: var(--primary-strong); }
  }
  .credits, .sources, .meta { font-size: 14px; }
  .credits { margin-top: 10px; color: var(--text-secondary); }
  summary, .sources a, h3 a { color: var(--primary-strong); font-weight: 650; }
  summary { cursor: pointer; padding-block: 12px; font-size: 15px; }
  section {
    padding: 18px;
    background: var(--background-secondary);
    border-left: 3px solid var(--border-color);
    margin-bottom: 8px;
    scroll-margin-top: 16px;
    &:target { border-color: var(--primary-strong); }
    p { font-size: 15px; }
  }
  h3 { font-size: 17px; margin: 8px 0; line-height: 1.45; }
  .meta { display: flex; flex-wrap: wrap; gap: 3px 14px; color: var(--text-secondary); }
  .meta time, .sources code { margin-left: 4px; }
  .sources { margin-top: 12px; gap: 4px 18px; }
  .sources a { padding-block: 4px; text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--border-color); }
  .sources a:hover { text-decoration-color: currentColor; }
  @media (max-width: 700px) {
    button { padding: 8px 11px; font-size: 13px; }
    li { display: block; border-left: 2px solid var(--border-color); margin-left: 5px; }
    .stamp { flex-direction: row; align-items: center; gap: 12px; padding: 8px 0 0 18px; }
    article { border: 0; padding: 6px 4px 30px 18px; }
    article::before { top: -18px; }
    section { padding: 14px 12px; }
    .meta span:first-child { flex-basis: 100%; }
    .sources { column-gap: 12px; }
    .sources span { flex-basis: 100%; }
    .sources code { display: inline-block; }
  }
}
</style>
