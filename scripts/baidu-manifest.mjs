import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { SITE_URL } from '../src/site-meta.js'

// Ignore bundle names and hydration scaffolding, while retaining visible content,
// links, images, canonical/hreflang, descriptions and structured data.
export function contentHash(html) {
  const content = html
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (tag, attrs) =>
      /type=["']application\/ld\+json["']/i.test(attrs) ? tag : '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<link\b[^>]*>/gi, tag =>
      /rel=["'](?:stylesheet|modulepreload|preload)["']/i.test(tag) ? '' : tag)
    .replace(/<!--[^]*?-->/g, '')
    .replace(/\sdata-v-[a-z\d-]+(?:="[^"]*")?/gi, '')
    .replace(/(\/assets\/[^"'<>\s?#]*?)[.-][a-z\d_-]{8}(?=\.(?:js|css|woff2))/gi, '$1.HASH')
    .trim()
  return createHash('sha256').update(content).digest('hex')
}

export async function buildManifest(distDir, commit) {
  if (!/^[a-f\d]{40}$/.test(commit)) throw new Error('Manifest requires a full Git commit SHA')
  const pages = {}
  for (const map of ['sitemap.xml', 'docs/sitemap.xml']) {
    const xml = await readFile(resolve(distDir, map), 'utf8')
    for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const parsed = new URL(url)
      if (parsed.origin !== SITE_URL || parsed.search || parsed.hash) throw new Error('Invalid sitemap URL')
      const path = decodeURIComponent(parsed.pathname)
      if (path.includes('..') || path.includes('\\')) throw new Error('Invalid page path')
      const file = path.endsWith('/') ? `${path}index.html` : `${path}.html`
      const html = await readFile(resolve(distDir, `.${file}`), 'utf8')
      if (!html.includes(`<link rel="canonical" href="${url}">`)) throw new Error(`Canonical mismatch: ${url}`)
      const images = new Set([...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map(match => match[1]))
      const imageHashes = []
      for (const src of [...images].sort()) {
        const image = new URL(src, url)
        if (image.origin !== SITE_URL) continue
        const imagePath = decodeURIComponent(image.pathname)
        if (imagePath.includes('..') || imagePath.includes('\\')) throw new Error('Invalid image path')
        const bytes = await readFile(resolve(distDir, `.${imagePath}`))
        imageHashes.push(createHash('sha256').update(bytes).digest('hex'))
      }
      pages[url] = contentHash(`${html}\n${imageHashes.join('\n')}`)
    }
  }
  if (!Object.keys(pages).length) throw new Error('Empty page manifest')
  return { version: 1, commit, pages }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const commit = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA ||
    execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  const manifest = await buildManifest(resolve('dist'), commit)
  await writeFile(resolve('dist/baidu-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`Baidu manifest: ${Object.keys(manifest.pages).length} pages, commit ${commit}`)
}
