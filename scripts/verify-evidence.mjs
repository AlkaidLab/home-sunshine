import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [zip, dir] = process.argv.slice(2)
assert(zip && dir, 'Usage: node scripts/verify-evidence.mjs <archive.zip> <extracted-directory>')
const sha256 = data => createHash('sha256').update(data).digest('hex')
const batch = JSON.parse(readFileSync(new URL('../public/evidence/2027-01-01/manifest.json', import.meta.url)))
assert.equal(sha256(readFileSync(zip)), batch.archiveSha256, 'ZIP digest')
const original = JSON.parse(readFileSync(resolve(dir, 'manifest.json')))
assert.deepEqual(Object.keys(original), Object.keys(batch.sources))
const files = new Map()
for (const [id, source] of Object.entries(batch.sources)) {
  const record = original[id]
  assert.match(record.file, /^files\/[\w.-]+$/)
  const bytes = readFileSync(resolve(dir, record.file))
  assert.equal(bytes.length, source.size)
  assert.equal(sha256(bytes), source.sha256, id)
  assert.equal(record.retrieved, source.retrieved)
  if (!source.url) continue
  for (const key of ['url', 'commit', 'blob']) assert.equal(record[key], source[key])
  if (source.blob) {
    const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex')
    assert.equal(blob, source.blob)
  } else {
    const commit = JSON.parse(bytes)
    assert.equal(commit.sha, source.commit)
    assert.equal(commit.commit.message.split('\n')[0], source.title)
  }
  files.set(Number(id), bytes)
}
for (const item of batch.cases) {
  for (const link of item.links) {
    assert(files.has(link.ref))
    if (!link.lines) continue
    const [, start, end = start] = /^#L(\d+)(?:-L(\d+))?$/.exec(link.lines)
    const lines = files.get(link.ref).toString('utf8').split(/\r?\n/)
    assert(+start > 0 && +start <= +end && +end <= lines.length)
    assert.equal(sha256(lines.slice(+start - 1, +end).join('\n')), link.linesSha256, item.id)
  }
}
console.log('Verified ZIP, %d records, %d findings', Object.keys(original).length, batch.cases.length)
