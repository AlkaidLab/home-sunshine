<script setup vapor>
import { computed } from 'vue'
import { projects, references } from '../adoption.js'

const props = defineProps({ en: Boolean })
const lang = computed(() => props.en ? 1 : 0)

// Closing a tall sibling can move the newly opened project above the viewport.
function revealProject(event) {
  const panel = event.currentTarget
  if (!panel.open) return
  const summary = panel.querySelector('summary')
  const { top, bottom } = summary.getBoundingClientRect()
  const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  if (top < inset || bottom > window.innerHeight - 120) summary.scrollIntoView()
}
</script>

<template>
  <div class="projects">
    <details v-for="project in projects" :key="project.repo" name="adoption" @toggle="revealProject">
      <summary>
        <img :src="project.logo" alt="" width="48" height="48" loading="lazy" />
        <strong>{{ project.name }}</strong>
      </summary>
      <div class="sources">
        <div v-if="project.overview" class="overview">
          <p>{{ project.overview[lang] }}</p>
          <a :href="project.credits" target="_blank" rel="noopener noreferrer">
            {{ en ? 'Full Rubylight and Nightjar credits' : '查看 Rubylight 与 Nightjar 的完整署名说明' }} ↗
          </a>
        </div>
        <table :aria-label="project.name + (en ? ' technical references' : ' 技术出处')">
          <thead>
            <tr>
              <th scope="col">{{ en ? 'Area' : '技术领域' }}</th>
              <th scope="col">{{ en ? 'How it’s used' : '使用情况' }}</th>
              <th scope="col">{{ en ? 'Sources' : '查看出处' }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in project.rows" :key="row.topic[1]">
              <th scope="row">{{ row.topic[lang] }}</th>
              <td>{{ row.finding[lang] }}</td>
              <td>
                <a v-for="link in row.links" :key="link.ref + link.lines" :href="references[link.ref] + link.lines" target="_blank" rel="noopener noreferrer">{{ link.label[lang] }} ↗</a>
                <a class="snapshot" :href="'/evidence/2027-01-01/' + (en ? 'en/' : 'zh/') + row.archiveId + '/'" target="_blank" rel="noopener noreferrer">
                  {{ en ? 'Snapshot' : '历史快照' }} {{ row.archiveId }} ↗
                </a>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="project-footer">
          <span>{{ en ? 'Reviewed Jan 1, 2027' : '核对日期 2027-01-01' }}</span>
          <a :href="'https://github.com/' + project.repo" target="_blank" rel="noopener noreferrer">{{ en ? 'View' : '访问' }} {{ project.name }} ↗</a>
        </div>
      </div>
    </details>
  </div>
</template>

<style scoped lang="less">
.projects {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}
details {
  border: 1px solid var(--border-color);
  background: var(--card-background);
  border-radius: 18px;
  color: var(--text-secondary);
  font-size: 14px;
  &:hover, &[open] { border-color: var(--primary-color); }
}
summary {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: inherit;
  cursor: pointer;
  list-style: none;
  &::-webkit-details-marker { display: none; }
  img { border-radius: 11px; }
  strong { display: block; color: var(--text-primary); font-size: 19px; }
  &::after {
    content: '';
    width: 8px;
    height: 8px;
    flex: none;
    margin-left: auto;
    border: solid var(--primary-strong);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
}
details[open] summary::after { transform: rotate(225deg); }
.sources {
  padding: 0 16px 12px;
  line-height: 1.6;
  color: var(--text-primary);
  .overview { margin: 0 6px 14px; }
  .overview p { margin: 0 0 6px; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; overflow-wrap: anywhere; }
  th, td { padding: 12px 6px; border-bottom: 1px solid var(--border-color); text-align: left; vertical-align: top; }
  thead { background: var(--background-secondary); }
  th:first-child { width: 20%; }
  th:last-child { width: 27%; }
  a { display: block; color: var(--primary-strong); padding-block: 3px; }
  a:hover { text-decoration: underline; }
  .project-footer { display: flex; align-items: center; justify-content: space-between; gap: 4px; flex-wrap: wrap; margin-top: 10px; }
  .project-footer span { font-size: 12px; color: var(--text-secondary); }
  td a { display: inline-block; margin-right: 12px; }
  td a.snapshot { display: block; flex-basis: 100%; font-size: 13px; font-weight: 600; margin-right: 0; }
  @media (max-width: 640px) {
    padding-inline: 14px;
    thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    tbody, tr, td, th { display: block; }
    tr { padding: 14px 0; border-top: 1px solid var(--border-color); }
    th:first-child { width: auto; font-size: 15px; margin-bottom: 4px; }
    th, td { padding: 0; border: 0; }
    td:last-child { display: flex; flex-wrap: wrap; gap: 0 16px; margin-top: 4px; }
    td a { padding-block: 7px; margin: 0; }
  }
}
// Keep native disclosures as a single column in browsers without this pseudo-element.
@supports selector(details::details-content) {
  @media (min-width: 761px) {
    .projects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    details { display: contents; }
    summary, details::details-content {
      border: 1px solid var(--border-color);
      border-radius: 16px;
      background: var(--card-background);
    }
    summary:hover, details[open] summary { border-color: var(--primary-strong); }
    details:not([open])::details-content { display: none; }
    details[open]::details-content {
      grid-column: 1 / -1;
      order: 1;
      padding: 20px 8px 4px;
    }
    .sources th, .sources td { padding: 14px 12px; }
  }
  @media (min-width: 1080px) {
    .projects { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
}
</style>
