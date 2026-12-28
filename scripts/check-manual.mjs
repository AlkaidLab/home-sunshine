import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import releases from '../docs/maintenance/releases.json' with { type: 'json' }

const lines = ['## 手册版本检查', '']
let changed = false
for (const { repo, tag, readmeCommit, name, review, screenshots } of Object.values(releases.projects)) {
  // HarmonyOS ships through AppGallery. Only watch changes to its installation guide.
  const endpoint = tag ? 'releases/latest' : 'commits?path=README.md&per_page=1'
  try {
    const data = JSON.parse(execFileSync('gh', ['api', `repos/${repo}/${endpoint}`], { encoding: 'utf8' }))
    const latest = tag ? data.tag_name : data[0]?.sha
    if (!latest) throw new Error('没有可用的版本信息')
    const current = tag ?? readmeCommit
    if (current === latest) {
      lines.push(`- ${name} 与记录一致`)
      continue
    }
    changed = true
    const path = tag ? 'releases/tag/' + encodeURIComponent(latest) : 'blob/' + latest + '/README.md'
    lines.push(`- [ ] [${name}](https://github.com/${repo}/${path}) 从 \`${current}\` 到 \`${latest}\`，复核${review}`)
    if (screenshots) lines.push(`  - [ ] 核对截图和菜单位置，${screenshots}`)
  } catch (error) {
    lines.push(`- ${name} 查询失败，请重试`)
    console.error(error.message)
    process.exitCode = 1
  }
}
if (changed) {
  lines.push('', '同步中英文快速开始、平台表与官网文案，核实后更新 releases.json，再运行构建和测试。')
  if (process.env.GITHUB_ACTIONS) console.log('::warning::上游版本有变化，请查看手册复核清单')
}
const report = lines.join('\n') + '\n'
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report)
