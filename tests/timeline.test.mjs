import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { milestones, projects } from '../src/timeline.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const entries = milestones.flatMap(item => item.entries)

test('the timeline reaches 2025 and keeps early records linked to their project history', () => {
  assert.ok(entries.some(entry => entry.time.startsWith('2025-')))
  const mic = milestones.find(item => item.id === 'microphone-return')
  assert.deepEqual(mic.projects, ['foundation-sunshine', 'moonlight-vplus', 'moonlight-qt'])
  assert.ok(mic.entries.every(entry => entry.time.startsWith('2025-')))
})

test('milestones group records chronologically and credit every project and author', () => {
  const ids = [...milestones, ...entries].map(item => item.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const [index, item] of milestones.entries()) {
    assert.ok(!index || milestones[index - 1].time >= item.time)
    assert.equal(item.time, item.entries[0].time)
    const times = item.entries.map(entry => entry.time)
    assert.deepEqual(times, [...times].sort())
    assert.deepEqual(item.projects, [...new Set(item.entries.map(entry => entry.project))])
    assert.deepEqual(item.authors, [...new Set(item.entries.map(entry => entry.author))])
    assert.equal(item.copy.length, 4)
    assert.ok(item.copy.every(text => text.trim()))
  }
})

test('timeline covers the archived commit, PR and release snapshots with traceable credits', () => {
  const raw = read('archive/timeline.json')
  assert.equal(createHash('sha256').update(raw).digest('hex'), read('archive/timeline.sha256').split(' ')[0])
  const records = JSON.parse(raw)
  assert.deepEqual(entries.map(m => m.id).sort(), Object.keys(records).sort())
  assert.deepEqual(new Set(entries.map(m => m.project)), new Set(Object.keys(projects)))
  for (const m of entries) {
    assert.ok(Number.isFinite(Date.parse(m.time)))
    assert.ok(m.author && !m.author.includes('[bot]'))
    assert.equal(m.copy.length, 4)
    assert.ok(m.copy.every(text => text.trim()))
    const repo = 'https://github.com/' + (m.project === 'foundation-sunshine' ? 'AlkaidLab/' : 'qiin2333/') + m.project
    if (m.tag) {
      assert.equal(m.url, repo + '/releases/tag/' + m.tag)
      assert.ok(records[m.id].body.includes('by @' + m.author + ' in ' + repo + '/pull/'))
      assert.equal(m.time, records[m.id].published_at)
    } else {
      if (!m.opened) {
        const { sha, authored_at, title } = records[m.id].implementation
        assert.match(sha, /^[a-f0-9]{40}$/)
        assert.ok(title.trim())
        assert.equal(m.url, repo + '/commit/' + sha)
        assert.equal(m.implementation, m.url)
        assert.equal(m.time, authored_at)
        assert.equal(m.merged, undefined)
        continue
      }
      assert.equal(m.url, repo + '/pull/' + m.id.split('-').pop())
      assert.match(m.sha, /^[a-f0-9]{40}$/)
      assert.equal(m.commit, repo + '/commit/' + m.sha)
      assert.ok(Date.parse(m.opened) <= Date.parse(m.merged))
      assert.equal(m.merged, records[m.id].merged_at)
      const implementation = records[m.id].implementation
      assert.match(implementation.sha, /^[a-f0-9]{40}$/)
      assert.equal(m.implementation, repo + '/commit/' + implementation.sha)
      assert.equal(m.time, implementation.authored_at)
      assert.ok(m.time <= m.merged && implementation.title.trim())
    }
  }
})

test('implementation dates exclude unrelated commits and later fixes', () => {
  for (const [id, date] of Object.entries({
    'moonlight-vplus-20': '2025-07-20',
    'foundation-sunshine-248': '2025-09-30',
    'moonlight-vplus-295': '2026-04-30',
    'moonlight-vplus-483': '2026-08-12',
  })) assert.equal(entries.find(entry => entry.id === id).time.slice(0, 10), date)
  for (const [id, first] of Object.entries({
    'android-hdr10-plus': 'moonlight-vplus-483',
    'image-clipboard': 'foundation-sunshine-620',
    'dualsense': 'foundation-sunshine-950',
    'virtual-hdr': 'zako-vdd-41',
  })) assert.equal(milestones.find(item => item.id === id).entries[0].id, first)
})

test('ZakoVDD history includes direct commits before the first indexed PR', () => {
  const control = milestones.find(item => item.id === 'virtual-control')
  assert.equal(control.time.slice(0, 10), '2025-04-07')
  assert.equal(control.entries[0].opened, undefined)
  assert.equal(control.entries[1].id, 'zako-vdd-6')
  assert.equal(entries.find(item => item.id === 'zako-vdd-9').time.slice(0, 10), '2026-05-18')
})

for (const prefix of ['', 'en/']) {
  test('static timeline and home links at /' + prefix, () => {
    const path = prefix + 'timeline/'
    const html = read('dist/' + path + 'index.html')
    for (const year of new Set(milestones.map(item => item.time.slice(0, 4)))) {
      const first = milestones.find(item => item.time.startsWith(year))
      assert.match(html, new RegExp('href="#' + first.id + '"[^>]*>' + year + ' ↓</a>'))
    }
    assert.ok(read('dist/' + prefix + 'index.html').split('href="/' + path + '"').length >= 4)
    assert.doesNotMatch(html, /PR #[a-f0-9]{40}/)
    const panels = [...html.matchAll(/<details([^>]*)>(.*?)<\/details>/gs)]
    assert.equal(panels.length, milestones.length)
    for (const [index, group] of milestones.entries()) {
      assert.ok(html.includes('href="#' + group.id + '"'))
      assert.ok(html.includes(group.copy[prefix ? 1 : 0]))
      assert.doesNotMatch(panels[index][1], /\bopen\b/)
      for (const entry of group.entries) assert.ok(panels[index][2].includes(entry.url))
    }
    for (const m of entries) {
      assert.ok(html.includes('id="' + m.id + '"'))
      assert.ok(html.includes('href="#' + m.id + '"'))
      assert.ok(html.includes(m.copy[prefix ? 1 : 0]))
      assert.ok(html.includes(m.url))
      assert.ok(html.includes(m.commit || m.tag || m.implementation))
      if (!m.tag) {
        assert.ok(html.includes(m.implementation))
        if (m.merged) assert.ok(html.includes(m.merged.slice(0, 10)))
      }
    }
  })
}
