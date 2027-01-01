import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function render(snapshot, item, en) {
  const t = (zh, english) => escape(en ? english : zh)
  const { id, project, topic, finding, links } = item
  const field = (name, value) => `<dt>${name}</dt><dd>${escape(value)}</dd>`
  const records = links.map(link => {
    const source = snapshot.sources[link.ref]
    const path = source.blob ? source.url.split('/blob/')[1].slice(41) : source.title
    const url = new URL(source.url + link.lines)
    if (url.origin !== 'https://github.com') throw new Error('Invalid evidence URL')
    return `<section>
      <h2><span>#${String(link.ref).padStart(3, '0')}</span> ${t(...link.label)}</h2>
      <p>${escape(url.pathname.split('/').slice(1, 3).join('/'))} · ${escape(path + link.lines)}</p>
      <dl>
        ${field(t('采集时间', 'Retrieved'), source.retrieved)}
        ${field('Git commit', source.commit)}
        ${source.blob ? field('Git blob', source.blob) : ''}
        ${field(source.blob ? t('文件 SHA-256', 'File SHA-256') : t('提交记录 JSON 的 SHA-256', 'Commit JSON SHA-256'), source.sha256)}
        ${link.linesSha256 ? field(t('所引行 SHA-256', 'Line range SHA-256'), link.linesSha256) : ''}
      </dl>
      <a href="${escape(url.href)}">${t('查看 GitHub 原始出处', 'View pinned GitHub source')} ↗</a>
    </section>`
  }).join('\n')

  return `<!doctype html>
<html lang="${en ? 'en' : 'zh-CN'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escape(project)} · ${t(...topic)} · ${id}</title>
<style>
:root{color-scheme:light dark;--accent:#006c65;--muted:#506077;--line:#dce4eb}
@media(prefers-color-scheme:dark){:root{--accent:#ffcc98;--muted:#d2bfae;--line:#544839}}
body{font:16px/1.65 system-ui,sans-serif;max-width:820px;margin:auto;padding:24px 5vw 64px;overflow-wrap:anywhere}
nav{display:flex;justify-content:space-between;margin-bottom:36px}
a,span{color:var(--accent);font-weight:600;text-underline-offset:4px}
h1{line-height:1.3;font-size:clamp(24px,4vw,34px);margin:10px 0}
h2{font-size:20px;margin:0}
section,footer{border-top:1px solid var(--line);padding:24px 0}
p{margin:8px 0 20px}
dl{display:grid;grid-template-columns:175px minmax(0,1fr);gap:8px}
dt,footer{color:var(--muted);font-size:14px}
dd{font:14px/1.6 monospace;margin:0}
@media(max-width:760px){dl{display:block}dd{margin-bottom:12px}}
</style></head><body>
<nav><a href="${en ? '/en/' : '/'}#adoption">← ${t('基地串流社区', 'Foundation Streaming Community')}</a>
<a href="../../${en ? 'zh' : 'en'}/${id}/">${en ? '中文' : 'English'}</a></nav>
<main>
<span>${t('核对快照', 'Review snapshot')} · ${id} · ${snapshot.date}</span>
<h1>${escape(project)} · ${t(...topic)}</h1>
<p>${t(...finding)}</p>
<p>${t('仅适用于下列版本。此页保留核对结论、出处和校验值，原始文件由社区内部保存。', 'This record covers the revisions below. It preserves the findings, references and checksums. Original files are retained privately by the community.')}</p>
${records}
</main>
<footer><a href="../../manifest.json">${t('查看本批次校验清单', 'View batch manifest')} ↗</a>
<p>${t('行号从 1 开始，包含首尾行。按 UTF-8 读取，以 LF 连接所选行，不追加末尾换行。采集时间来自本地记录，未经独立认证。','Line numbers start at 1 and include both endpoints. Join the selected UTF-8 lines with LF and no trailing newline. Retrieval times were recorded locally and are not independently certified.')}</p>
ZIP SHA-256 · ${snapshot.archiveSha256}</footer>
</body></html>`
}

// Render only from dated records so changes to the live homepage cannot rewrite past findings.
export async function renderEvidence(distDir) {
  const root = resolve(distDir, 'evidence/2027-01-01')
  const snapshot = JSON.parse(await readFile(resolve(root, 'manifest.json'), 'utf8'))
  for (const item of snapshot.cases) {
    if (!/^A20270101-[A-Z]\d{2}$/.test(item.id)) throw new Error('Invalid evidence ID')
    for (const lang of ['zh', 'en']) {
      const dir = resolve(root, lang, item.id)
      await mkdir(dir, { recursive: true })
      await writeFile(resolve(dir, 'index.html'), render(snapshot, item, lang === 'en'))
    }
  }
}
