import { renderEvidence } from './render-evidence.mjs'
import { pages, pagePath, pageMeta } from '../src/pages.js'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  LANGUAGES,
  HTML_LANG,
  ogImageFor,
  SITE_URL,
  absoluteUrl,
  buildJsonLd,
  siteMeta,
} from '../src/site-meta.js'

const rootDir = process.cwd()
const distDir = resolve(rootDir, 'dist')
const clientEntryPath = resolve(distDir, 'index.html')
const serverBundleDir = resolve(rootDir, 'dist-ssr')
const serverEntryUrl = pathToFileURL(resolve(serverBundleDir, 'entry-server.js')).href
const outlet = '<div id="app"><!--ssg-outlet--></div>'
const headStart = '<!--seo-head-start-->'
const headEnd = '<!--seo-head-end-->'

const escapeAttr = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

/** JSON-LD 直出到 <script> 里，只需防止 </script> 提前闭合。 */
const serializeJsonLd = (data) => JSON.stringify(data).replaceAll('<', '\\u003c')

const routes = ['', ...Object.keys(pages)]
const buildHead = (lang, page) => {
  const meta = pageMeta(lang, page, siteMeta[lang])
  const canonical = absoluteUrl(pagePath(lang, page))

  const alternates = LANGUAGES.map(
    (code) =>
      `    <link rel="alternate" hreflang="${HTML_LANG[code]}" href="${absoluteUrl(pagePath(code, page))}">`,
  )
  alternates.push(`    <link rel="alternate" hreflang="x-default" href="${absoluteUrl(pagePath('zh', page))}">`)

  return [
    `    <title>${escapeAttr(meta.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(meta.description)}">`,
    `    <meta name="keywords" content="${escapeAttr(meta.keywords)}">`,
    `    <link rel="canonical" href="${canonical}">`,
    ...alternates,
    '',
    '    <!-- Open Graph -->',
    `    <meta property="og:type" content="website">`,
    `    <meta property="og:site_name" content="${escapeAttr(meta.siteName)}">`,
    `    <meta property="og:title" content="${escapeAttr(meta.title)}">`,
    `    <meta property="og:description" content="${escapeAttr(meta.description)}">`,
    `    <meta property="og:url" content="${canonical}">`,
    `    <meta property="og:image" content="${ogImageFor(lang)}">`,
    `    <meta property="og:image:width" content="320">`,
    `    <meta property="og:image:height" content="320">`,
    `    <meta property="og:locale" content="${meta.ogLocale}">`,
    `    <meta property="og:locale:alternate" content="${meta.ogLocaleAlternate}">`,
    '',
    '    <!-- Twitter Card -->',
    `    <meta name="twitter:card" content="summary_large_image">`,
    `    <meta name="twitter:title" content="${escapeAttr(meta.title)}">`,
    `    <meta name="twitter:description" content="${escapeAttr(meta.description)}">`,
    `    <meta name="twitter:image" content="${ogImageFor(lang)}">`,
    '',
    '    <!-- Structured data -->',
    `    <script type="application/ld+json">${serializeJsonLd(page ? { '@context': 'https://schema.org', '@type': 'WebPage', name: meta.title, description: meta.description, url: canonical, inLanguage: HTML_LANG[lang] } : buildJsonLd(lang))}</script>`,
  ].join('\n')
}

const renderPage = async (render, template, lang, page) => {
  const headBlock = template.slice(template.indexOf(headStart) + headStart.length, template.indexOf(headEnd))

  const appHtml = await render(lang, page)

  return template
    .replace(`<html lang="zh-CN"`, `<html lang="${HTML_LANG[lang]}"`)
    .replace(headBlock, `\n${buildHead(lang, page)}\n    `)
    .replace(outlet, `<div id="app" data-prerendered data-lang="${lang}">${appHtml}</div>`)
}

const buildSitemap = (languages = LANGUAGES) => {
  const homes = routes.flatMap((page) => {
    const alternates = LANGUAGES.map(
      (code) =>
        `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[code]}" href="${absoluteUrl(pagePath(code, page))}"/>`,
    ).join('\n')

    return languages.map(
      (lang) => `  <url>\n    <loc>${absoluteUrl(pagePath(lang, page))}</loc>\n${alternates}\n  </url>`,
    )
  })
  // VitePress supplies all translated and Chinese documents in /docs/sitemap.xml.
  const extraPages = ['/audio-haptics-demo.html']
  const entries = extraPages.map((path) => `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n  </url>`)

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...homes, ...entries].join('\n')}
</urlset>
`
}

try {
  const [{ render }, template] = await Promise.all([import(serverEntryUrl), readFile(clientEntryPath, 'utf8')])

  if (!template.includes(outlet)) {
    throw new Error('Unable to find the SSG outlet in dist/index.html')
  }
  if (!template.includes(headStart) || !template.includes(headEnd)) {
    throw new Error('Unable to find the SEO head markers in dist/index.html')
  }

  for (const page of routes)
    for (const lang of LANGUAGES) {
      const html = await renderPage(render, template, lang, page)
      const outputPath = resolve(distDir, pagePath(lang, page).replace(/^\//, ''), 'index.html')
      await mkdir(dirname(outputPath), { recursive: true })
      await writeFile(outputPath, html, 'utf8')
      console.log(`Prerendered ${pagePath(lang, page)}`)
    }

  await renderEvidence(distDir)
  await writeFile(resolve(distDir, 'sitemap.xml'), buildSitemap(), 'utf8')
  // Preserve the previously advertised map URL, with the same .com canonicals.
  await writeFile(resolve(distDir, 'sitemap-cn.xml'), buildSitemap(['zh']), 'utf8')
  await writeFile(
    resolve(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\nSitemap: ${SITE_URL}/docs/sitemap.xml\n`,
    'utf8',
  )
  console.log('Wrote sitemap.xml and robots.txt')
} finally {
  await rm(serverBundleDir, { recursive: true, force: true })
}
