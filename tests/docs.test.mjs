import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, readdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInNewContext } from 'node:vm'
import test from 'node:test'
import config from '../docs/.vitepress/config.js'
import { projects, references } from '../src/adoption.js'
import { SITE_URL } from '../src/site-meta.js'
import { docsUrl, englishDocsPaths, localizedDocPath } from '../src/docs-links.js'
import { tokenizeSearch } from '../docs/.vitepress/search.js'

const rootDir = resolve(import.meta.dirname, '..')
const docsDir = resolve(rootDir, 'dist/docs')
const legacyPages = ['dolby-vision-dev-journal-zh.html', 'razer-haptics-sdk-announcement-zh.html']
/** Discover published Markdown pages recursively, excluding VitePress internals. */
async function findMarkdownPages(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.filter(entry => !entry.name.startsWith('.')).map(entry => {
    const relative = `${prefix}${entry.name}`
    if (entry.isDirectory()) return findMarkdownPages(resolve(directory, entry.name), `${relative}/`)
    return entry.name.endsWith('.md') ? [relative.replace(/\.md$/, '.html')] : []
  }))).flat()
}
const pages = await findMarkdownPages(resolve(rootDir, 'docs'))
const pagePath = page => `/docs/${page.replace(/(^|\/)index\.html$/, '$1')}`
const canonicalDoc = page => `${SITE_URL}${pagePath(page).replace(/\.html$/, '')}`
const htmlByPage = new Map(await Promise.all(pages.map(async page =>
  [page, await readFile(resolve(docsDir, page), 'utf8')],
)))

test('manual release links and platform table match the reviewed releases', async () => {
  const { projects } = JSON.parse(await readFile(resolve(rootDir, 'docs/maintenance/releases.json'), 'utf8'))
  for (const [page, html] of htmlByPage) assert.ok(!html.includes('{{release.'), page)
  for (const { tag, repo } of Object.values(projects)) {
    if (!tag) continue
    for (const page of ['getting-started/index.html', 'en/getting-started/index.html']) {
      assert.ok(htmlByPage.get(page).includes(`/${repo}/releases/tag/${encodeURIComponent(tag)}`), page)
    }
  }
  for (const key of ['android', 'pc']) {
    assert.ok(htmlByPage.get('getting-started/features.html').includes(projects[key].tag.slice(1)))
  }
})

test('docs do not load the unused Inter font', async () => {
  for (const [page, html] of htmlByPage) {
    assert.ok(!html.includes('inter-roman'), page)
    assert.ok(!html.includes('inter-italic'), page)
  }
  const assets = await readdir(resolve(docsDir, 'assets'))
  assert.ok(!assets.some(file => /^inter-.*\.woff2$/.test(file)))
  assert.match(htmlByPage.get('index.html'), /sunshine-girl\.[^"/]+\.webp/)
})

test('lossless delivery images retain their original captures and recorded provenance', async () => {
  for (const group of ['manual', 'branding']) {
    const directory = resolve(rootDir, 'docs/assets', group)
    const sources = JSON.parse(await readFile(resolve(directory, 'sources.json'), 'utf8'))
    for (const image of sources.images) {
      const original = await readFile(resolve(directory, image.file))
      assert.equal(createHash('sha256').update(original).digest('hex'), image.sha256, image.file)
      if (!image.delivery) continue
      const delivery = await readFile(resolve(directory, image.delivery.file))
      assert.equal(image.delivery.encoding, 'lossless WebP')
      assert.equal(createHash('sha256').update(delivery).digest('hex'), image.delivery.sha256, image.delivery.file)
      assert.equal(delivery.toString('ascii', 8, 12), 'WEBP')
      assert.ok(delivery.length < original.length, image.delivery.file)
    }
  }
})

test('document theme bootstrap defaults to light and respects saved preferences', () => {
  const html = htmlByPage.get('index.html')
  const scripts = [...html.matchAll(/<script\b[^>]*\bid="(?:sync-site-theme|check-dark-mode)"[^>]*>([\s\S]*?)<\/script>/gu)]
  assert.equal(scripts.length, 2, 'both theme bootstrap scripts must be rendered')
  for (const systemDark of [false, true]) {
    for (const [saved, expectedDark] of [
      [{}, false],
      [{ theme: 'gura', 'vitepress-theme-appearance': 'dark' }, false],
      [{ theme: 'chocolate', 'vitepress-theme-appearance': 'light' }, true],
      [{ 'vitepress-theme-appearance': 'dark' }, true],
    ]) {
      const storage = new Map(Object.entries(saved))
      const classes = new Set()
      const context = {
        localStorage: {
          getItem: key => storage.get(key) ?? null,
          setItem: (key, value) => storage.set(key, value),
        },
        window: { matchMedia: () => ({ matches: systemDark }) },
        document: { documentElement: { classList: { add: value => classes.add(value) } } },
      }
      for (const [, source] of scripts) runInNewContext(source, context)
      assert.equal(classes.has('dark'), expectedDark, JSON.stringify({ saved, systemDark }))
    }
  }
})

test('all source documents have rendered pages, descriptions and correct canonical URLs', () => {
  for (const [page, html] of htmlByPage) {
    assert.match(html, /<h1\b[^>]*>[^<]+/u, page)
    assert.match(html, /<meta name="description" content="[^"]+"/u, page)
    assert.ok(html.includes(`<link rel="canonical" href="${canonicalDoc(page)}">`), page)
    assert.ok(!html.includes('https://www.alkaidlab.cn'), `stale domain in ${page}`)
    assert.ok(!html.includes('本文档由瑶光流梦静态文档系统生成'), page)
  }
  assert.ok(htmlByPage.get(legacyPages[0]).includes('同机对照，逐步排除假设'))
  assert.ok(htmlByPage.get(legacyPages[1]).includes('为什么我们决定自研触觉 SDK'))
})

test('the four manual sections and every document are reachable from the sidebar', () => {
  for (const section of ['快速开始', '服务端', '客户端', '故障排查']) {
    assert.ok(config.themeConfig.sidebar.some(group => group.text === section), section)
  }
  const collectLinks = items => items.flatMap(item => [
    ...(item.link ? [item.link] : []),
    ...collectLinks(item.items || []),
  ])
  const links = new Set(collectLinks([
    ...config.themeConfig.sidebar,
    ...config.locales.en.themeConfig.sidebar,
  ]).map(link => {
    if (link === '/') return '/docs/'
    return `/docs${link}${link.endsWith('/') || link.endsWith('.html') ? '' : '.html'}`
  }))
  for (const page of pages) assert.ok(links.has(pagePath(page)), page)
})

test('document navigation, section anchors and bundled resources resolve in the final site', async () => {
  const brokenAnchors = []
  for (const [page, html] of htmlByPage) {
    const current = new URL(`/docs/${page}`, SITE_URL)
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gu)) {
      const target = new URL(href, current)
      if (target.origin !== SITE_URL) continue
      const pathname = decodeURIComponent(target.pathname)
      const file = resolve(rootDir, 'dist', `.${pathname}`, ...(pathname.endsWith('/') ? ['index.html'] : []))
      const targetHtml = await readFile(file, 'utf8')
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1))
        if (!targetHtml.includes(`id="${id}"`)) brokenAnchors.push(`${page}: ${href}`)
      }
    }
    for (const [, resource] of html.matchAll(/(?:src|href)="(\/docs\/assets\/[^"#?]+)"/gu)) {
      await readFile(resolve(rootDir, 'dist', `.${resource}`))
    }
  }
  assert.deepEqual(brokenAnchors, [], 'internal section links must resolve')
})

test('mixed-script search treats adjacent and spaced words equivalently', () => {
  for (const [adjacent, spaced] of [
    ['Sunshine安装', 'Sunshine 安装'],
    ['安装Sunshine', '安装 Sunshine'],
    ['USB转发', 'USB 转发'],
    ['AV1编码', 'AV1 编码'],
    ['１２比特HDR设置', '12 比特 HDR 设置'],
    ['游戏手柄DualSense配置', '游戏手柄 DualSense 配置'],
    ['café设置', 'café 设置'],
  ]) {
    assert.deepEqual(tokenizeSearch(adjacent), tokenizeSearch(spaced), adjacent)
  }
})

test('the deployed search index finds Chinese text and mixed Chinese/English terms', async () => {
  // Resolve the same MiniSearch version VitePress uses, including nested npm layouts.
  const MiniSearch = createRequire(import.meta.resolve('vitepress'))('minisearch')
  const chunksDir = resolve(docsDir, 'assets/chunks')
  const searchChunk = (await readdir(chunksDir)).find(file => file.startsWith('@localSearchIndexroot.'))
  assert.ok(searchChunk, 'missing local search index')
  const { default: indexJSON } = await import(pathToFileURL(resolve(chunksDir, searchChunk)).href)
  const { options, searchOptions } = config.themeConfig.search.options.miniSearch
  const index = MiniSearch.loadJSON(indexJSON, {
    fields: ['title', 'titles', 'text'],
    storeFields: ['title', 'titles'],
    ...options,
    searchOptions,
  })
  for (const [query, page] of [
    ['杜比视界', legacyPages[0]],
    ['黑屏', legacyPages[0]],
    ['视界', legacyPages[0]],
    ['低延迟', legacyPages[0]],
    ['Profile 8.4', legacyPages[0]],
    ['触觉', legacyPages[1]],
    ['SDK', legacyPages[1]],
    ['ＳＤＫ', legacyPages[1]],
    ['开放触觉 SDK', legacyPages[1]],
    ['配对', 'getting-started/index.html'],
    ['ZakoDisplay', 'server/display.html'],
    ['麦克风', 'server/audio-input.html'],
    ['Crown', 'clients/android.html'],
    ['503', 'troubleshooting/black-screen.html'],
    ['中继', 'server/network.html'],
    ['有线串流', 'server/usb-stream.html'],
    ['自动共享', 'server/usb-forwarding.html'],
    ['三指平移', 'clients/input.html'],
    ['空间音频', 'clients/spatial-audio.html'],
    ['PyroWave', 'clients/pyrowave.html'],
    ['性能统计条', 'clients/settings.html'],
    ['月光薇薇', 'clients/harmony-apple.html'],
    ['文件剪贴板', 'server/collaboration.html'],
    ['平台支持', 'getting-started/features.html'],
    ['ICC', 'server/hdr.html'],
    ['DLSS NR', 'server/enhancements.html'],
    ['只读', 'server/collaboration.html'],
    ['USB 转发', 'server/collaboration.html'],
    ['超级指令', 'server/automation.html'],
    ['Webhook', 'server/automation.html'],
    ['AI 日志诊断', 'server/integrations.html'],
    ['Crown', 'clients/crown.html'],
    ['HD Haptics', 'clients/controllers.html'],
    ['PyroWave', 'clients/advanced-video.html'],
    ['插帧引擎', 'clients/advanced-video.html'],
    ['渲染尺寸', 'clients/settings.html'],
    ['Sunshine安装', 'server/index.html'],
    ['USB转发', 'server/collaboration.html'],
    ['Webhook配置', 'server/automation.html'],
  ]) {
    const results = index.search(query)
    assert.ok(results.some(result => result.id.startsWith(`${pagePath(page)}#`)), query)
    for (const result of results) {
      const [path, anchor] = result.id.split('#')
      const relative = path.replace('/docs/', '')
      const html = htmlByPage.get(relative.endsWith('/') || !relative ? `${relative}index.html` : relative)
      assert.ok(html?.includes(`id="${decodeURIComponent(anchor)}"`), result.id)
    }
  }
  assert.deepEqual(index.search('zznonexistentxq987654'), [])
})

test('document sitemap uses /docs/ and is advertised by robots.txt', async () => {
  const sitemap = await readFile(resolve(docsDir, 'sitemap.xml'), 'utf8')
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu), match => match[1])
  assert.deepEqual(urls.sort(), pages.map(canonicalDoc).sort())
  const robots = await readFile(resolve(rootDir, 'dist/robots.txt'), 'utf8')
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/docs/sitemap.xml`))
  assert.ok(!robots.includes('alkaidlab.cn'))
  assert.ok(!sitemap.includes('alkaidlab.cn'), 'alternate document URLs must also use .com')
  const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(match => match[1]).sort()
  const cn = await readFile(resolve(rootDir, 'dist/sitemap-cn.xml'), 'utf8')
  const rootMap = await readFile(resolve(rootDir, 'dist/sitemap.xml'), 'utf8')
  const routes = ['', 'about/', 'business/', 'features/', 'stats/', 'sunshine/', 'timeline/',
    'moonlight-vplus/', 'moonlight-pc/', 'macos/', 'harmonyos/']
  const siteUrls = prefix => routes.map(route => SITE_URL + prefix + route)
  const common = [...siteUrls('/'), SITE_URL + '/audio-haptics-demo']
  assert.deepEqual(locs(cn), common.slice().sort())
  assert.deepEqual(locs(rootMap), [...common, ...siteUrls('/en/')].sort())
  for (const route of routes) {
    for (const prefix of ['', 'en/']) {
      const html = await readFile(resolve(rootDir, 'dist', prefix, route, 'index.html'), 'utf8')
      assert.ok(html.includes(`rel="canonical" href="${SITE_URL}/${prefix}${route}"`), route)
      assert.ok(html.includes(`hreflang="zh-CN" href="${SITE_URL}/${route}"`), route)
      assert.ok(html.includes(`hreflang="en" href="${SITE_URL}/en/${route}"`), route)
      assert.equal(html.match(/<h1[ >]/g)?.length, 1, prefix + route)
    }
  }
  for (const xml of [cn, rootMap]) assert.ok(!xml.includes('alkaidlab.cn'))
  const demo = await readFile(resolve(rootDir, 'dist/audio-haptics-demo.html'), 'utf8')
  assert.ok(demo.includes(`<link rel="canonical" href="${SITE_URL}/audio-haptics-demo">`))
})

test('published English translations have stable routes, localized UI and reciprocal SEO links', () => {
  const translatedPages = pages.filter(page => page.startsWith('en/'))
  assert.deepEqual(translatedPages.map(page => pagePath(page).replace('/docs/en', '')).sort(), [...englishDocsPaths].sort())
  assert.equal(config.themeConfig.i18nRouting, false, 'language switching must not invent untranslated routes')
  assert.equal(docsUrl('en'), '/docs/en/')
  assert.equal(docsUrl('en', '/getting-started/'), '/docs/en/getting-started/')
  assert.equal(localizedDocPath('/server/hdr', 'en'), '/server/hdr')
  assert.equal(docsUrl('zh', '/getting-started/'), '/docs/getting-started/')
  for (const page of translatedPages) {
    const html = htmlByPage.get(page)
    const chinesePage = page.slice(3)
    assert.ok(htmlByPage.has(chinesePage), page)
    assert.match(html, /<html[^>]* lang="en"/u, page)
    assert.ok(html.includes('Search English docs'), page)
    assert.ok(html.includes('AlkaidLab · Docs'), page)
    assert.ok(html.includes('property="og:locale" content="en_US"'), page)
    for (const counterpart of [html, htmlByPage.get(chinesePage)]) {
      assert.ok(counterpart.includes(`hreflang="en" href="${canonicalDoc(page)}"`), page)
      assert.ok(counterpart.includes(`hreflang="zh-CN" href="${canonicalDoc(chinesePage)}"`), page)
    }
  }
  const quickStart = htmlByPage.get('en/getting-started/index.html')
  assert.ok(quickStart.includes('aria-label="Table"'))
  assert.ok(quickStart.includes('View full screenshot, focus region 1'))
  assert.ok(quickStart.includes('One stream, two ends'))
  assert.ok(!quickStart.includes('一次串流，两端配合'))
  assert.ok(!htmlByPage.get('server/hdr.html').includes('hreflang="en"'), 'untranslated pages must not advertise an English counterpart')
})

test('English search finds translated chapters without mixing in Chinese documents', async () => {
  const MiniSearch = createRequire(import.meta.resolve('vitepress'))('minisearch')
  const chunksDir = resolve(docsDir, 'assets/chunks')
  const searchChunk = (await readdir(chunksDir)).find(file => file.startsWith('@localSearchIndexen.'))
  assert.ok(searchChunk, 'missing English search index')
  const { default: indexJSON } = await import(pathToFileURL(resolve(chunksDir, searchChunk)).href)
  const { options, searchOptions } = config.themeConfig.search.options.miniSearch
  const index = MiniSearch.loadJSON(indexJSON, { fields: ['title', 'titles', 'text'], storeFields: ['title', 'titles'], ...options, searchOptions })
  for (const query of ['pairing', 'bitrate', 'Desktop', 'PIN']) {
    const results = index.search(query)
    assert.ok(results.some(result => result.id.startsWith('/docs/en/getting-started/#')), query)
    for (const result of results) assert.ok(result.id.startsWith('/docs/en/'), result.id)
  }
  assert.deepEqual(index.search('虚拟显示器'), [])
})

test('building docs preserves both prerendered homepages', async () => {
  for (const [page, lang] of [['index.html', 'zh'], ['en/index.html', 'en']]) {
    const html = await readFile(resolve(rootDir, 'dist', page), 'utf8')
    assert.ok(html.includes(`data-prerendered data-lang="${lang}"`), page)
    assert.ok(!html.includes('https://www.alkaidlab.cn'), `stale homepage metadata in ${page}`)
    assert.ok(html.includes('<meta name="baidu-site-verification" content="codeva-bjrgYrpRaY"'), page)
    assert.ok(html.includes(`<link rel="canonical" href="${lang === 'en' ? SITE_URL + '/en/' : SITE_URL + '/'}">`), page)
    assert.ok(html.includes(`hreflang="zh-CN" href="${SITE_URL}/"`), page)
    assert.ok(html.includes(`hreflang="en" href="${SITE_URL}/en/"`), page)
    assert.ok(html.includes(`href="${docsUrl(lang)}"`), page)
    assert.ok(html.includes(`href="${docsUrl(lang, '/getting-started/')}"`), page)
    assert.ok(html.includes('href="/docs/getting-started/features.html"'), page)
    assert.ok(!html.includes('docs.qq.com'), page)
  }
})

test('both homepages keep project details collapsed and link to pinned sources', async () => {
  for (const [lang, page] of ['index.html', 'en/index.html'].entries()) {
    const html = await readFile(resolve(rootDir, 'dist', page), 'utf8')
    const section = html.match(/<section id="adoption"[\s\S]*?<\/section>/)?.[0]
    assert.ok(section, page)
    assert.doesNotMatch(section, /<details[^>]*\bopen\b/)
    const summaries = [...section.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)]
    assert.equal(summaries.length, projects.length)
    for (const [i, project] of projects.entries()) {
      assert.equal(summaries[i][1].replace(/<[^>]+>/g, '').trim(), project.name)
      assert.ok(summaries[i][1].includes(project.logo))
      await readFile(resolve(rootDir, 'dist', project.logo.slice(1)))
      for (const row of project.rows) {
        assert.ok(section.includes(row.topic[lang]))
        assert.ok(row.links.length)
        for (const link of row.links) {
          const url = references[link.ref] + link.lines
          assert.match(url, /^https:\/\/github\.com\/[^/]+\/[^/]+\/(?:blob|commit)\/[a-f0-9]{40}(?:\/|$)/)
          assert.ok(section.includes(`href="${url}"`), url)
        }
      }
    }
  }
})

test('deployment has root and document 404 pages with valid recovery routes', async () => {
  // Cloudflare Pages uses a top-level 404.html to disable its implicit SPA fallback.
  const root404 = await readFile(resolve(rootDir, 'dist/404.html'), 'utf8')
  const docs404 = await readFile(resolve(docsDir, '404.html'), 'utf8')
  for (const html of [root404, docs404]) {
    assert.ok(html.includes('404'))
    assert.ok(!html.includes('data-prerendered data-lang='), '404 must not be the home page')
  }
  assert.match(root404, /<meta name="robots" content="noindex"/u)
  for (const pathname of ['/', '/en/', '/docs/']) {
    assert.ok(root404.includes(`href="${pathname}"`), pathname)
    await readFile(resolve(rootDir, 'dist', `.${pathname}`, 'index.html'))
  }
})

test('feature explorer links point to published guides and real headings', async () => {
  const { features } = await import('../src/features.js')
  const { productInfo } = await import('../src/pages.js')
  const ids = new Set(features.map(f => f.id))
  assert.equal(features.length, ids.size)
  for (const f of features) {
    const [path, hash] = f.url.split('#')
    const html = await readFile(resolve(rootDir, 'dist', '.' + path), 'utf8')
    if (hash) assert.ok(html.includes(`id="${hash}"`), f.url)
  }
  for (const info of Object.values(productInfo)) {
    for (const id of info.features) assert.ok(ids.has(id), id)
  }
})

test('both feature explorers and the manual share the complete feature index', async () => {
  const { features, categories, states } = await import('../src/features.js')
  const manual = htmlByPage.get('getting-started/features.html')
  assert.ok(!manual.includes('<!-- feature-index -->'))
  for (const [i, route] of ['features/', 'en/features/'].entries()) {
    const html = await readFile(resolve(rootDir, 'dist', route, 'index.html'), 'utf8')
    assert.equal(html.match(/<article\b/g)?.length, features.length)
    assert.doesNotMatch(html, /<select\b/)
    assert.ok(!html.includes(i ? 'All devices' : '全部设备'))
    for (const f of features) {
      assert.ok(categories[f.category] && states[f.status] && f.platforms.length, f.id)
      assert.ok(f.title[i] && f.body[i] && html.includes('id="feature-' + f.id + '"'), f.id)
      assert.ok(manual.includes('>' + f.title[0] + '</a>'), f.id)
    }
  }
})

test('published evidence stays pinned to the reviewed archive and bilingual snapshots', async () => {
  const dir = 'evidence/2027-01-01'
  const raw = await readFile(resolve(rootDir, 'public', dir, 'manifest.json'))
  assert.equal(createHash('sha256').update(raw).digest('hex'), 'b5749ba887017cd001f8e409c04d40f8c18b1ef18ce2d0402b7be2a3ea5384cf')
  assert.deepEqual(await readFile(resolve(rootDir, 'dist', dir, 'manifest.json')), raw)
  const batch = JSON.parse(raw)
  assert.equal(Object.keys(batch.sources).length, 63)
  assert.equal(batch.cases.length, 23)
  assert.equal(new Set(batch.cases.map(item => item.id)).size, batch.cases.length)
  for (const [lang, prefix, index] of [['zh', '', 0], ['en', 'en/', 1]]) {
    const home = await readFile(resolve(rootDir, 'dist', prefix, 'index.html'), 'utf8')
    for (const project of projects) for (const row of project.rows) {
      const item = batch.cases.find(item => item.id === row.archiveId)
      assert.equal(item.project, project.name)
      assert.deepEqual(item.topic, row.topic)
      const path = dir + '/' + lang + '/' + item.id + '/'
      assert.ok(home.includes('href="/' + path + '"'))
      const html = await readFile(resolve(rootDir, 'dist', path, 'index.html'), 'utf8')
      assert.ok(html.includes(item.finding[index]))
      assert.ok(html.includes(batch.archiveSha256))
      assert.ok(html.includes('href="../../manifest.json"'))
      assert.equal(item.links.length, row.links.length)
      for (const [i, link] of item.links.entries()) {
        const source = batch.sources[link.ref]
        assert.equal(source.url + link.lines, references[row.links[i].ref] + row.links[i].lines)
        assert.ok(html.includes(source.url + link.lines))
        assert.ok(html.includes(source.sha256))
        if (link.lines) assert.ok(html.includes(link.linesSha256))
      }
    }
  }
})
