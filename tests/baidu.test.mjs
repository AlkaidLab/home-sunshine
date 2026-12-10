import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import test from 'node:test'
import { buildManifest, contentHash } from '../scripts/baidu-manifest.mjs'
import { changedPages, deploymentStatus, pushBatch, run, validateManifest } from '../scripts/baidu-push.mjs'

const origin = 'https://www.alkaidlab.com'
const commit = 'a'.repeat(40)
const oldCommit = 'b'.repeat(40)
const digest = 'c'.repeat(64)
const updated = 'd'.repeat(64)
const manifest = pages => ({ version: 1, commit, pages })
const cf = (conclusion = 'success') => ({ id: 10, name: 'Cloudflare Pages', status: 'completed', conclusion,
  app: { slug: 'cloudflare-workers-and-pages' }, details_url: 'https://dash.cloudflare.com/pages/view/home-sunshine/deployment' })

function fixture({ pages = { [`${origin}/`]: digest }, previous, checks = [cf()], latest = commit,
  deployedCommit = commit, accept = batch => ({ success: batch.length, remain: 1900 }) } = {}) {
  const calls = [], saved = [], submitted = [], logs = []
  const env = { GITHUB_REPOSITORY: 'AlkaidLab/home-sunshine', GITHUB_SHA: commit,
    GITHUB_REF: 'refs/heads/main', GITHUB_TOKEN: 'github-test-token', BAIDU_PUSH_TOKEN: 'baidu-test-token' }
  const request = async (input, options = {}) => {
    const url = new URL(input)
    calls.push(url)
    const reply = (data, status = 200) => new Response(JSON.stringify(data), { status })
    if (url.hostname === 'data.zz.baidu.com') {
      assert.ok(String(input).includes(`?site=${origin}&token=`), 'Baidu requires the unescaped site origin')
      assert.ok(!String(input).includes('site=https%3A'), 'do not reserialize site with URLSearchParams')
      const batch = options.body.split('\n')
      submitted.push(batch)
      return reply(accept(batch, submitted.length))
    }
    if (url.origin === origin) return reply({ version: 1, commit: deployedCommit, pages })
    const path = url.pathname.replace('/repos/AlkaidLab/home-sunshine/', '')
    if (path === 'git/ref/heads/main') return reply({ object: { sha: latest } })
    if (path.endsWith('/check-runs')) return reply({ check_runs: checks })
    if (path === 'contents/baidu-state.json' && options.method === 'PUT') {
      const data = JSON.parse(options.body)
      saved.push(JSON.parse(Buffer.from(data.content, 'base64').toString('utf8')))
      return reply({ content: { sha: `state-${saved.length}` } })
    }
    if (path === 'contents/baidu-state.json') return previous
      ? reply({ sha: 'existing-state', content: Buffer.from(JSON.stringify({ version: 1, commit: oldCommit, pages: previous })).toString('base64') })
      : reply({}, 404)
    if (path === 'git/ref/heads/codex/baidu-push-state') return reply({}, 404)
    if (path === 'git/refs' && options.method === 'POST') return reply({})
    throw new Error(`Unexpected request ${path}`)
  }
  return { env, request, calls, saved, submitted, logs,
    options: { env, request, sleep: async () => {}, log: value => logs.push(value) } }
}

test('only new and updated URLs are selected; removed and unchanged pages are omitted', () => {
  assert.deepEqual(changedPages({ a: digest, b: updated, c: digest }, { a: digest, b: digest, deleted: digest }), ['b', 'c'])
})

test('content hashes ignore bundle/hydration churn and preserve meaningful changes', () => {
  const html = '<link rel="canonical" href="https://www.alkaidlab.com/"><h1 data-v-12345678>串流</h1><img src="/docs/assets/screen.12345678.webp"><script src="/assets/index-12345678.js"></script>'
  assert.equal(contentHash(html), contentHash(html.replace('data-v-12345678', 'data-v-abcdef12').replace('index-12345678', 'index-abcdef12')))
  for (const edited of [html.replace('串流', '串流教程'), html.replace('screen.12345678', 'screen.abcdef12'),
    html.replace('canonical', 'alternate'), `${html}<script type="application/ld+json">{"name":"new"}</script>`]) {
    assert.notEqual(contentHash(html), contentHash(edited))
  }
})

test('production manifests cover the built sitemaps with matching canonical URLs', async () => {
  const built = await buildManifest(resolve('dist'), commit)
  assert.ok(Object.keys(built.pages).length >= 37)
  assert.ok(built.pages[`${origin}/docs/en/getting-started/`])
  assert.ok(built.pages[`${origin}/docs/server/display`])
  validateManifest(built)
})

test('manifest validation rejects external domains, query URLs and invalid hashes', () => {
  for (const [url, hash] of [['https://www.alkaidlab.cn/', digest], [`${origin}/?x=1`, digest],
    [`${origin}/`, 'bad'], ['https://user@www.alkaidlab.com/', digest]]) {
    assert.throws(() => validateManifest(manifest({ [url]: hash })))
  }
})

test('only the matching Cloudflare project and official app can open the deployment gate', () => {
  assert.equal(deploymentStatus([cf()]), 'success')
  assert.equal(deploymentStatus([{ ...cf(), app: { slug: 'github-actions' } }]), 'waiting')
  assert.equal(deploymentStatus([{ ...cf(), details_url: 'https://dash.cloudflare.com/pages/view/another/' }]), 'waiting')
  assert.equal(deploymentStatus([cf('failure')]), 'failed')
  assert.equal(deploymentStatus([cf(), { ...cf('failure'), id: 11 }]), 'failed')
})

test('a first successful production deployment submits and checkpoints the current pages', async () => {
  const f = fixture()
  await run(f.options)
  assert.deepEqual(f.submitted, [[`${origin}/`]])
  assert.deepEqual(f.saved.at(-1), manifest({ [`${origin}/`]: digest }))
  const endpoint = f.calls.find(url => url.hostname === 'data.zz.baidu.com')
  assert.equal(endpoint.protocol, 'http:')
  assert.equal(endpoint.searchParams.get('site'), origin)
  assert.ok(f.logs.every(line => !line.includes('baidu-test-token')))
})

test('unchanged deployments never call Baidu, even without an API token', async () => {
  const f = fixture({ previous: { [`${origin}/`]: digest } })
  delete f.env.BAIDU_PUSH_TOKEN
  await run(f.options)
  assert.equal(f.submitted.length, 0)
  assert.equal(f.saved.length, 0)
})

test('removed URLs are pruned from state without being submitted', async () => {
  const f = fixture({ previous: { [`${origin}/`]: digest, [`${origin}/old`]: digest } })
  await run(f.options)
  assert.equal(f.submitted.length, 0)
  assert.deepEqual(f.saved.at(-1).pages, { [`${origin}/`]: digest })
})

test('failed, stale, and superseded deployments do not submit or advance state', async () => {
  for (const setup of [{ checks: [cf('failure')] }, { deployedCommit: oldCommit }]) {
    const f = fixture(setup)
    await assert.rejects(run(f.options), /deployment/i)
    assert.equal(f.submitted.length, 0)
    assert.equal(f.saved.length, 0)
  }
  const f = fixture({ latest: oldCommit })
  await run(f.options)
  assert.equal(f.submitted.length, 0)
  assert.equal(f.saved.length, 0)
})

test('partial API acceptance or a quota error does not mark a batch submitted', async () => {
  const f = fixture({ accept: () => ({ error: 400, success: 0, message: 'quota exceeded' }) })
  await assert.rejects(run(f.options), /did not accept/)
  assert.equal(f.saved.length, 0)
  await assert.rejects(pushBatch(['a', 'b'], 'secret', async () => new Response(JSON.stringify({ success: 1 }))), /1\/2/)
})

test('confirmed batches survive a later failure, so the next run retries only pending pages', async () => {
  const pages = Object.fromEntries(Array.from({ length: 101 }, (_, i) => [`${origin}/page-${i}`, digest]))
  const f = fixture({ pages, accept: (batch, n) => n === 1 ? { success: batch.length, remain: 1 } : { error: 400 } })
  await assert.rejects(run(f.options), /did not accept/)
  assert.equal(Object.keys(f.saved.at(-1).pages).length, 100)
  const retry = fixture({ pages, previous: f.saved.at(-1).pages })
  await run(retry.options)
  assert.equal(retry.submitted.flat().length, 1)
  assert.deepEqual(retry.saved.at(-1).pages, pages)
})

test('limited daily quota shrinks batches and preserves a backlog for the next run', async () => {
  const pages = Object.fromEntries(Array.from({ length: 5 }, (_, i) => [`${origin}/page-${i}`, digest]))
  let quota = 2
  const f = fixture({ pages, accept: batch => {
    if (batch.length > quota) return { error: 400, message: 'over quota' }
    quota -= batch.length
    return { success: batch.length, remain: quota }
  } })
  const result = await run(f.options)
  assert.equal(result.pending, 3)
  assert.equal(Object.keys(f.saved.at(-1).pages).length, 2)
  const retry = fixture({ pages, previous: f.saved.at(-1).pages })
  await run(retry.options)
  assert.equal(retry.submitted.flat().length, 3)
})

test('zero daily quota leaves every changed page pending and never advances state', async () => {
  const f = fixture({ accept: () => ({ error: 400, message: 'over quota' }) })
  assert.equal((await run(f.options)).pending, 1)
  assert.equal(f.saved.length, 0)
})

test('request failures redact credentials and missing secrets fail before sending', async () => {
  await assert.rejects(pushBatch(['a'], 'secret', async () => { throw Error('https://example?token=secret') }),
    error => !error.message.includes('secret'))
  const f = fixture()
  delete f.env.BAIDU_PUSH_TOKEN
  await assert.rejects(run(f.options), /Missing BAIDU_PUSH_TOKEN/)
  assert.equal(f.submitted.length, 0)
})

test('production push job is gated by CI and cannot run on pull requests', async () => {
  const yaml = await readFile(resolve('.github/workflows/ci.yml'), 'utf8')
  assert.match(yaml, /needs: build/)
  assert.match(yaml, /github.ref == 'refs\/heads\/main'/)
  assert.match(yaml, /github.event_name == 'push'/)
  assert.match(yaml, /cancel-in-progress: false/)
})
