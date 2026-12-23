// Checks the copy in /content and /src against the firm's compliance word list and the site's
// writing rules. Run after any copy change, and after Rob or Matt edit in Pages CMS: npm run check
//
// Errors stop the check (exit 1). Warnings are a reading list: words the firm's list bans that also
// turn up in ordinary sentences, so a person has to read each one in context.
// It catches what a script can catch. It doesn't replace Cambridge's review. See docs/compliance.md.
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

const errors = []
const warnings = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)
const warn = (where, msg) => warnings.push(`${where}: ${msg}`)

// The firm's compliance word list: never use these.
// The first group is never right in marketing copy, so each is an error.
const NEVER = [/\bguarantee[ds]?\b/i, /\brisk[- ]free\b/i, /\bassured?\b/i, /\bnumber one\b/i, /#1\b/, /\bonly advisor who\b/i]
// The rest of the list. These also appear in ordinary sentences ("top of mind"), so each use is listed to be read.
const READ = [/\bsafe\b/i, /\balways\b/i, /\bnever\b/i, /\bbest\b/i, /\btop\b/i, /\bhighest\b/i, /\blowest\b/i]
// Also checked: performance language, and superlatives close to the list above.
const PERFORMANCE = [/\brates? of return\b/i, /\boutperform/i, /\bbeat the market\b/i, /\btestimonial/i]
const SUPERLATIVE = [/\bunparalleled\b/i, /\bcutting[- ]edge\b/i, /\bensure[sd]?\b/i, /\bfantastic\b/i]

function checkText(where, text, { compliance = true } = {}) {
  if (typeof text !== 'string' || !text) return
  if (/[—–]/.test(text)) err(where, 'has an em or en dash. Use a comma, a colon or a new sentence')
  if (/[‘’“”]/.test(text)) err(where, 'has a curly quote. Use straight quotes')
  if (/!/.test(text.replace(/!\[/g, ''))) err(where, 'has an exclamation mark')
  if (/\p{Extended_Pictographic}/u.test(text.replace(/[©®™]/g, ''))) err(where, 'has an emoji')
  if (!compliance) return
  // Check the words, not the web addresses inside links
  const words = text.replace(/\]\([^)]*\)/g, ']')
  for (const re of [...NEVER, ...PERFORMANCE]) {
    const m = words.match(re)
    if (m) err(where, `uses "${m[0]}", which the firm's compliance list rules out`)
  }
  for (const re of [...READ, ...SUPERLATIVE]) {
    const m = words.match(re)
    if (m) warn(where, `uses "${m[0]}". Read it in context: ${JSON.stringify(excerpt(words, m.index))}`)
  }
}
const excerpt = (s, at) => s.slice(Math.max(0, at - 40), at + 50).replace(/\s+/g, ' ').trim()

const SKIP = ['image', 'photo', 'url', 'email', 'key', 'gtmId', 'formCrs', 'formCrsResources', 'advertisingEmail', 'brokerCheck']
function walk(where, value, opts) {
  if (typeof value === 'string') checkText(where, value, opts)
  else if (Array.isArray(value)) value.forEach((v, i) => walk(`${where}[${i + 1}]`, v, opts))
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!SKIP.includes(k)) walk(`${where}.${k}`, v, opts)
}

const read = (f) => parse(fs.readFileSync(f, 'utf8')) || {}
const files = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.yml')).map((f) => path.join(dir, f)) : [])

/* ---------- search fields: every page needs its own title and description ---------- */
const titles = new Map()
const descriptions = new Map()
function searchFields(where, d) {
  const t = String(d.seoTitle || '')
  const s = String(d.seoDescription || '')
  if (t.length < 40 || t.length > 65) err(`${where}.seoTitle`, `${t.length} characters (40 to 65)`)
  if (s.length < 110 || s.length > 165) err(`${where}.seoDescription`, `${s.length} characters (110 to 165, aim for 150 to 160)`)
  else if (s.length < 150 || s.length > 160) warn(`${where}.seoDescription`, `${s.length} characters (aim for 150 to 160)`)
  if (titles.has(t)) err(`${where}.seoTitle`, `same title as ${titles.get(t)}`)
  if (descriptions.has(s)) err(`${where}.seoDescription`, `same description as ${descriptions.get(s)}`)
  titles.set(t, where)
  descriptions.set(s, where)
}
const photoExists = (where, p) => {
  if (p && !fs.existsSync(path.join('public', p))) err(where, `photo not found: ${p}`)
}
function faqs(where, list) {
  for (const f of list || []) {
    const n = String(f?.a || '').split(/\s+/).filter(Boolean).length
    if (n < 40 || n > 70) err(`${where} (FAQ: ${f?.q})`, `answer is ${n} words (40 to 70)`)
    if (!/\?$/.test(String(f?.q || '').trim())) err(`${where} (FAQ: ${f?.q})`, 'question should end with a question mark')
  }
}

/* ---------- settings ---------- */
const site = read('content/settings/site.yml')
// The disclosures are compliance-approved text, so the word list doesn't apply to them. They must not be empty.
const { disclosures, ...rest } = site
walk('settings', rest)
walk('settings.disclosures', disclosures, { compliance: false })
for (const k of ['securities', 'stateRegistration', 'advisory']) if (!String(disclosures?.[k] || '').trim()) err(`settings.disclosures.${k}`, 'is empty. The footer disclosure is required on every page')
for (const o of site.offices || []) {
  if (!/^(indianapolis|venice)$/.test(o.key || '')) err('settings.offices', `office key "${o.key}" must stay indianapolis or venice: the form and the tracking use it`)
  for (const p of o.phones || []) if (!/^\d{3}-\d{3}-\d{4}$/.test(String(p.number))) err(`settings.offices (${o.name})`, `phone "${p.number}" should be written 317-555-0100`)
}

/* ---------- team ---------- */
for (const f of files('content/team')) {
  const d = read(f)
  const w = `team/${path.basename(f, '.yml')}`
  walk(w, d)
  searchFields(w, d)
  photoExists(w, d.photo)
  if (d.photo && !d.photoAlt) err(w, 'photo has no description (alt text)')
  for (const b of d.badges || []) photoExists(w, b.image)
  if (d.phone && !/^\d{3}-\d{3}-\d{4}$/.test(String(d.phone))) err(w, `phone "${d.phone}" should be written 317-555-0100`)
}

/* ---------- services ---------- */
const serviceSlugs = files('content/services').map((f) => path.basename(f, '.yml'))
for (const f of files('content/services')) {
  const d = read(f)
  const w = `services/${path.basename(f, '.yml')}`
  walk(w, d)
  searchFields(w, d)
  faqs(w, d.faqs)
  if (!d.cardLine) err(w, 'needs a card line: it shows on the home page')
  for (const r of d.related || []) if (!serviceSlugs.includes(path.basename(String(r)).replace('.yml', ''))) err(`${w}.related`, `service not found: ${r}`)
}

/* ---------- pages ---------- */
for (const f of files('content/pages')) {
  const d = read(f)
  const w = `pages/${path.basename(f, '.yml')}`
  walk(w, d)
  searchFields(w, d)
}

/* ---------- page code: the same rules for words typed into components ---------- */
const src = []
const collect = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? collect(path.join(d, e.name)) : /\.tsx$/.test(e.name) && src.push(path.join(d, e.name))))
collect('src')
for (const f of src) {
  const code = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  if (/[—–]/.test(code)) err(f, 'has an em or en dash')
  // Visible words only: text between tags, and quoted strings that read like sentences
  const visible = [...code.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]).join(' ')
  for (const re of [...NEVER, ...PERFORMANCE]) {
    const m = visible.match(re)
    if (m) err(f, `uses "${m[0]}", which the firm's compliance list rules out`)
  }
  for (const re of [...READ, ...SUPERLATIVE]) {
    const m = visible.match(re)
    if (m) warn(f, `uses "${m[0]}". Read it in context: ${JSON.stringify(excerpt(visible, m.index))}`)
  }
}

if (warnings.length) console.log(`${warnings.length} to read in context (not failures):\n` + warnings.map((p) => '  - ' + p).join('\n') + '\n')
if (errors.length) {
  console.log(`${errors.length} copy problem(s):\n` + errors.map((p) => '  - ' + p).join('\n'))
  process.exit(1)
}
console.log(`Copy check passed: settings, team, services, pages and page code. ${titles.size} pages have their own title and description.`)
