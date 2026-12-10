import { appendFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { SITE_URL } from '../src/site-meta.js'

const STATE_BRANCH = 'codex/baidu-push-state'
const STATE_PATH = 'baidu-state.json'
const CLOUDFLARE_APP = 'cloudflare-workers-and-pages'
const CLOUDFLARE_PROJECT = '/pages/view/home-sunshine/'

export function validateManifest(manifest) {
  if (manifest?.version !== 1 || !/^[a-f\d]{40}$/.test(manifest.commit) ||
      !manifest.pages || Array.isArray(manifest.pages) || !Object.keys(manifest.pages).length) {
    throw new Error('Invalid deployed manifest')
  }
  for (const [url, hash] of Object.entries(manifest.pages)) {
    const parsed = new URL(url)
    if (parsed.origin !== SITE_URL || parsed.username || parsed.password || parsed.hash || parsed.search ||
        !/^[a-f\d]{64}$/.test(hash)) throw new Error('Invalid manifest page')
  }
  return manifest
}

export const changedPages = (pages, previous = {}) =>
  Object.keys(pages).filter(url => pages[url] !== previous[url]).sort()

export function deploymentStatus(checks) {
  const check = checks.filter(item => item.app?.slug === CLOUDFLARE_APP &&
    item.name === 'Cloudflare Pages' && item.details_url?.includes(CLOUDFLARE_PROJECT))
    .sort((a, b) => b.id - a.id)[0]
  if (!check || check.status !== 'completed') return 'waiting'
  return check.conclusion === 'success' ? 'success' : 'failed'
}

export async function pushBatch(urls, token, request = fetch) {
  // Use the endpoint published in Baidu's resource console. Its HTTPS hostname
  // currently has no matching certificate; never disable TLS verification.
  // Baidu's legacy parser expects the site origin verbatim, as shown by its
  // console. URLSearchParams encodes :// and causes "site init fail".
  const endpoint = `http://data.zz.baidu.com/urls?site=${SITE_URL}&token=${encodeURIComponent(token)}`
  let response
  try {
    response = await request(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: urls.join('\n'), redirect: 'error', signal: AbortSignal.timeout(30000),
    })
  } catch { throw new Error('Baidu API connection failed; submission state was not advanced') }
  let result
  try { result = await response.json() } catch { throw new Error('Baidu API returned invalid JSON') }
  if (!response.ok || result.error || result.success !== urls.length ||
      result.not_same_site?.length || result.not_valid?.length) {
    // Never log the response body or request URL: either can contain the token.
    const knownReasons = ['site init fail', 'site error', 'over quota', 'token is need', 'token error', 'empty content']
    const reason = knownReasons.includes(result.message) ? `, ${result.message}` : ''
    const error = new Error(`Baidu did not accept the complete batch (HTTP ${response.status}, accepted ${Number(result.success) || 0}/${urls.length}, error ${Number(result.error) || 0}${reason})`)
    error.quotaExceeded = result.error === 400 && result.message === 'over quota'
    throw error
  }
  return result
}

export async function run({ env = process.env, request = fetch, sleep = ms => new Promise(r => setTimeout(r, ms)),
  log = console.log } = {}) {
  const repo = env.GITHUB_REPOSITORY
  const commit = env.GITHUB_SHA
  if (!repo || !/^[a-f\d]{40}$/.test(commit || '') || !env.GITHUB_TOKEN) throw new Error('Missing GitHub run context')
  if (env.GITHUB_REF !== 'refs/heads/main') throw new Error('Baidu push is restricted to production main')
  const api = async (path, options = {}) => {
    const response = await request(`https://api.github.com/repos/${repo}/${path}`, {
      ...options, headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28' },
      signal: AbortSignal.timeout(30000),
    })
    if (response.status === 404 && options.allow404) return null
    if (!response.ok) throw new Error(`GitHub API failed (HTTP ${response.status})`)
    return response.json()
  }
  const current = async () => (await api('git/ref/heads/main')).object.sha === commit
  const summary = async message => {
    log(message)
    if (env.GITHUB_STEP_SUMMARY) await appendFile(env.GITHUB_STEP_SUMMARY, `${message}\n`)
  }

  // Match both the deployment check and a marker served by the production host.
  // A green check alone may precede promotion to the production domain.
  let manifest
  for (let attempt = 0; attempt < 45; attempt++) {
    if (!await current()) return summary('Skipped: a newer main commit superseded this deployment.')
    const checks = await api(`commits/${commit}/check-runs?per_page=100`)
    const status = deploymentStatus(checks.check_runs)
    if (status === 'failed') throw new Error('Cloudflare production deployment failed; no URLs submitted')
    if (status === 'success') {
      try {
        const response = await request(`${SITE_URL}/baidu-manifest.json?commit=${commit}`, {
          cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(20000),
        })
        if (response.ok) {
          const candidate = validateManifest(await response.json())
          if (candidate.commit === commit) { manifest = candidate; break }
        }
      } catch { /* Wait for the production marker, without exposing request internals. */ }
    }
    log('Waiting for the matching Cloudflare production deployment...')
    await sleep(20000)
  }
  if (!manifest) throw new Error('Timed out waiting for matching production deployment; no URLs submitted')

  let stateFile = await api(`contents/${STATE_PATH}?ref=${STATE_BRANCH}`, { allow404: true })
  let previous = { version: 1, pages: {} }
  if (stateFile) {
    previous = validateManifest(JSON.parse(Buffer.from(stateFile.content, 'base64').toString('utf8')))
  }
  const urls = changedPages(manifest.pages, previous.pages)
  if (urls.length && !env.BAIDU_PUSH_TOKEN) throw new Error('Missing BAIDU_PUSH_TOKEN repository secret')
  await summary(`Production ${commit}: ${urls.length} new or updated pages (${Object.keys(manifest.pages).length} published).`)
  if (!await current()) return summary('Skipped: a newer main commit superseded this deployment.')

  const save = async state => {
    if (!stateFile) {
      const ref = await api(`git/ref/heads/${STATE_BRANCH}`, { allow404: true })
      if (!ref) await api('git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${STATE_BRANCH}`, sha: commit }) })
    }
    const saved = await api(`contents/${STATE_PATH}`, { method: 'PUT', body: JSON.stringify({
      branch: STATE_BRANCH, message: '[CF-Pages-Skip] chore(seo): checkpoint accepted Baidu URLs',
      content: Buffer.from(`${JSON.stringify(state, null, 2)}\n`).toString('base64'),
      ...(stateFile ? { sha: stateFile.sha } : {}),
    }) })
    stateFile = { sha: saved.content.sha }
  }
  const accepted = { ...previous.pages }
  const defer = async pending => {
    await summary(`::warning::Daily Baidu quota exhausted; ${pending} pages remain pending. The daily retry will resume from confirmed state.`)
    return { pending }
  }
  let batchSize = Math.min(100, urls.length)
  for (let index = 0; index < urls.length;) {
    if (!await current()) return summary('Stopped: a newer main commit superseded this deployment; accepted batches were checkpointed.')
    const batch = urls.slice(index, index + batchSize)
    let result
    try { result = await pushBatch(batch, env.BAIDU_PUSH_TOKEN, request) } catch (error) {
      if (!error.quotaExceeded) throw error
      if (batchSize === 1) return defer(urls.length - index)
      batchSize = Math.max(1, Math.floor(batchSize / 2))
      continue
    }
    for (const url of batch) accepted[url] = manifest.pages[url]
    await save({ version: 1, commit, pages: accepted })
    await summary(`Baidu accepted ${batch.length} URLs; remaining daily quota: ${Number(result.remain) || 0}.`)
    for (const url of batch) log(url)
    index += batch.length
    if (index < urls.length && Number.isInteger(result.remain)) {
      if (result.remain === 0) return defer(urls.length - index)
      batchSize = Math.min(batchSize, result.remain)
    }
  }
  // Drop removed URLs only after every changed page has been accepted.
  if (JSON.stringify(accepted) !== JSON.stringify(manifest.pages)) await save(manifest)
  await summary(urls.length ? 'Submission complete. Acceptance does not guarantee indexing.' : 'No changed pages; no Baidu API request made.')
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  run().catch(error => { console.error(error.message); process.exitCode = 1 })
}
