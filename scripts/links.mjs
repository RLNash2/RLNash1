// Checks the built site. Run after a build: npm run build && npm run links
//  1. Broken links: every link to a page or picture on this site has to exist.
//  2. One wording, one page: the same link wording in the body of a page never points at 2 pages.
//  3. Orphans: every page in the sitemap is linked from at least 1 other page.
//  4. Every page: exactly one H1, its own title and description, a canonical that matches its
//     address, its own share image file, structured data that parses, and alt text on every picture.
//  5. Every redirect in _redirects ends on a page that exists.
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'node-html-parser'
import { SITE_URL } from '../content/lib.mjs'

const ROOT = 'dist/client'
if (!fs.existsSync(ROOT)) {
  console.log('Build the site first: npm run build')
  process.exit(1)
}
const files = []
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') && files.push(path.join(d, e.name))))
walk(ROOT)
const pageOf = (f) => '/' + path.relative(ROOT, f).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
const exists = (href) => {
  const p = decodeURI(href.split('#')[0].split('?')[0]).replace(/\/$/, '') || '/'
  if (p === '/') return true
  return fs.existsSync(path.join(ROOT, p)) || fs.existsSync(path.join(ROOT, `${p}.html`)) || fs.existsSync(path.join(ROOT, p, 'index.html'))
}

const problems = []
const anchors = new Map() // wording -> Map(url -> pages)
const inbound = new Map() // url -> Set(pages)
const titles = new Map()
const descriptions = new Map()
const shares = new Map()
for (const f of files) {
  const page = pageOf(f)
  if (page === '/__forms') continue
  const doc = parse(fs.readFileSync(f, 'utf8'))

  /* links and pictures */
  for (const a of doc.querySelectorAll('a[href], img[src]')) {
    const href = a.getAttribute('href') || a.getAttribute('src') || ''
    if (a.tagName === 'IMG' && a.getAttribute('alt') === undefined) problems.push(`${page}: picture without alt text: ${href}`)
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/.netlify/')) continue
    if (!exists(href)) problems.push(`${page}: broken link to ${href}`)
    if (/\/$/.test(href.split('#')[0]) && href.split('#')[0] !== '/') problems.push(`${page}: link ends with a slash: ${href}`)
    if (a.tagName !== 'A') continue
    const url = href.split('#')[0].replace(/\/$/, '') || '/'
    if (url !== page) (inbound.get(url) || inbound.set(url, new Set()).get(url)).add(page)
    // Body links only: a text link in page copy. Menus and buttons aren't counted.
    const inBody = /\btext-link\b/.test(a.getAttribute('class') || '') && !a.closest('nav') && !a.closest('footer')
    const text = a.text.replace(/\s+/g, ' ').trim().toLowerCase()
    if (!inBody || !text) continue
    const m = anchors.get(text) || anchors.set(text, new Map()).get(text)
    ;(m.get(url) || m.set(url, new Set()).get(url)).add(page)
  }

  /* the page itself */
  const h1 = doc.querySelectorAll('h1').length
  if (h1 !== 1) problems.push(`${page}: has ${h1} H1 headings (1 expected)`)
  const title = doc.querySelector('title')?.text.trim() || ''
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') || ''
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || ''
  const share = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || ''
  if (!title) problems.push(`${page}: no title`)
  if (page !== '/404') {
    if (titles.has(title)) problems.push(`${page}: same title as ${titles.get(title)}`)
    if (desc && descriptions.has(desc)) problems.push(`${page}: same description as ${descriptions.get(desc)}`)
    titles.set(title, page)
    descriptions.set(desc, page)
    if (canonical !== SITE_URL + (page === '/' ? '/' : page)) problems.push(`${page}: canonical is ${canonical}`)
  }
  if (!share.startsWith(SITE_URL + '/og/') || !fs.existsSync(path.join(ROOT, share.slice(SITE_URL.length)))) problems.push(`${page}: share image missing (${share})`)
  if (shares.has(share)) problems.push(`${page}: shares its share image with ${shares.get(share)}`)
  shares.set(share, page)
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      JSON.parse(s.text)
    } catch {
      problems.push(`${page}: structured data doesn't parse`)
    }
  }
  if (/[—–]/.test(doc.querySelector('body')?.text || '')) problems.push(`${page}: has an em or en dash`)
}

for (const [text, urls] of anchors) if (urls.size > 1) problems.push(`"${text}" links to ${urls.size} pages: ${[...urls.keys()].join(', ')}`)

const sitemap = fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '') || '/') : []
for (const p of sitemap) {
  if (p !== '/' && !(inbound.get(p) || new Set()).size) problems.push(`${p}: no page links to it`)
  if (!exists(p)) problems.push(`${p}: in the sitemap but not built`)
}

/* redirects */
const redirects = fs.existsSync(path.join(ROOT, '_redirects')) ? fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')) : []
for (const line of redirects) {
  const [from, to] = line.trim().split(/\s+/)
  if (!exists(to)) problems.push(`redirect ${from} points at ${to}, which doesn't exist`)
  if (redirects.some((l) => l.trim().split(/\s+/)[0] === to)) problems.push(`redirect ${from} goes to ${to}, which redirects again (a chain)`)
}

if (problems.length) {
  console.log(`${problems.length} problem(s) in the built site:\n` + problems.map((p) => '  - ' + p).join('\n'))
  process.exit(1)
}
console.log(`Site check passed: ${files.length - 1} pages, ${sitemap.length} in the sitemap, ${redirects.length} redirects, ${anchors.size} body link wordings. No broken links, no orphans, one H1 each, every page has its own title, description and share image.`)
