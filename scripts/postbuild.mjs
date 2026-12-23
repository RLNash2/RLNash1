// Runs after `vite build`.
//  1. Tidies the sitemap: drops trailing-slash duplicates, in-page links (#...) and the 404 page.
//  2. Writes the redirects file from docs/redirects.csv: every address of the old PHP site points
//     straight at its new page. Edit the CSV, never the rules.
//  3. Writes robots.txt and llms.txt. llms.txt is built from each page's own title and description,
//     so it can't drift from the pages.
//  4. Draws a 1200 x 630 share image for every page (scripts/share-images.mjs).
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'node-html-parser'
import { SITE_URL, loadSettings } from '../content/lib.mjs'
import { drawShareImages } from './share-images.mjs'

const OUT = 'dist/client'
const PRIVATE = ['/404', '/__forms']

/* ---------- sitemap ---------- */
const file = path.join(OUT, 'sitemap.xml')
const xml = fs.readFileSync(file, 'utf8')
const out = xml.replace(/\s*<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (block, loc) => {
  if (loc.includes('#') || loc.includes('?')) return ''
  const p = new URL(loc).pathname
  if (p !== '/' && p.endsWith('/')) return ''
  if (PRIVATE.includes(p)) return ''
  return block
})
fs.writeFileSync(file, out)
const sitemapPaths = [...out.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
console.log(`[postbuild] sitemap: ${sitemapPaths.length} URLs`)

/* ---------- redirects ---------- */
const rows = fs
  .readFileSync('docs/redirects.csv', 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => {
    const [from, to, kind] = line.split(',')
    return { from: (from || '').trim(), to: (to || '').trim(), kind: (kind || '').trim() }
  })
  .filter((r) => r.from && r.to)
const exists = (p) => p === '/' || fs.existsSync(path.join(OUT, `${p}.html`)) || fs.existsSync(path.join(OUT, p, 'index.html'))
const lines = ['# Built from docs/redirects.csv by scripts/postbuild.mjs. Edit the CSV, not this file.', '', '# Addresses of the old PHP site. Each goes straight to its new page: no chains.']
for (const r of rows) {
  // A redirect to a page that doesn't exist would send visitors and Google to a dead end, so the build stops.
  if (!exists(r.to)) throw new Error(`docs/redirects.csv: ${r.from} points at ${r.to}, which isn't a page on this site`)
  lines.push(`${r.from}  ${r.to}  301`)
}
// Anything else that ended in .php never existed on the new site: it gets the 404 page, never the home page.
fs.writeFileSync(path.join(OUT, '_redirects'), lines.join('\n') + '\n')
console.log(`[postbuild] redirects: ${rows.length} old addresses mapped`)

/* ---------- pages: title, description and headline of every built page ---------- */
const htmlFiles = []
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') && htmlFiles.push(path.join(d, e.name))))
walk(OUT)
const pageOf = (f) => '/' + path.relative(OUT, f).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
const built = htmlFiles
  .map((f) => {
    const doc = parse(fs.readFileSync(f, 'utf8'))
    return {
      path: pageOf(f),
      title: doc.querySelector('title')?.text.trim() || '',
      description: doc.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      h1: doc.querySelector('h1')?.text.replace(/\s+/g, ' ').trim() || '',
    }
  })
  .filter((p) => p.path !== '/__forms')

/* ---------- robots.txt ---------- */
// AI and answer-engine crawlers are allowed by name, beside the search crawlers.
// The names change. Checked Nov 23, 2026 against each company's own crawler page:
// OpenAI (developers.openai.com/api/docs/bots), Anthropic (support.claude.com/en/articles/8896518),
// Perplexity (docs.perplexity.ai), Google (developers.google.com/crawling), Common Crawl (commoncrawl.org/ccbot),
// Apple (support.apple.com/119829). Check again before launch if it is more than a few months later.
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'CCBot',
  'Applebot-Extended',
]
const robots = ['User-agent: *', 'Allow: /', 'Disallow: /__forms.html', '', ...AI_BOTS.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', 'Disallow: /__forms.html', '']), `Sitemap: ${SITE_URL}/sitemap.xml`, '']
fs.writeFileSync(path.join(OUT, 'robots.txt'), robots.join('\n'))

/* ---------- llms.txt: the core pages, each with its own description ---------- */
const settings = loadSettings()
const CORE = ['/', '/about', '/robert-nash', '/matthew-trefethen', '/services', '/financial-planning', '/investment-management', '/retirement-planning', '/financial-checklist', '/what-we-offer', '/careers', '/contact']
const strip = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const llms = [`# ${settings.name}`, '', `> ${strip(settings.footer.about)}`, '', '## Pages', '']
for (const p of CORE) {
  const page = built.find((b) => b.path === p)
  if (!page) continue
  llms.push(`- [${page.title.replace(/\s*\|.*$/, '')}](${SITE_URL}${p === '/' ? '/' : p}): ${page.description}`)
}
fs.writeFileSync(path.join(OUT, 'llms.txt'), llms.join('\n') + '\n')
console.log(`[postbuild] llms.txt: ${llms.filter((l) => l.startsWith('- ')).length} pages`)

/* ---------- share images ---------- */
const drawn = await drawShareImages(built, { outDir: path.join(OUT, 'og'), siteName: settings.name })
console.log(`[postbuild] share images: ${drawn} drawn`)
