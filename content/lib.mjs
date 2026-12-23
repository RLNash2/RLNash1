// Loads everything in /content: site settings, team, services and page copy.
// Used by the Vite plugin (build and dev) and by the scripts in /scripts.
// Plain ESM JavaScript so Node can run the scripts without a TypeScript loader.
//
// Everything here is edited by Rob and Matt in Pages CMS (see .pages.yml). Pages CMS drops empty
// fields and adds new ones when it saves, so every value has a safe default here and a missing
// key never breaks a build.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const CONTENT_DIR = path.join(ROOT, 'content')
export const SETTINGS_FILE = path.join(CONTENT_DIR, 'settings', 'site.yml')
export const TEAM_DIR = path.join(CONTENT_DIR, 'team')
export const SERVICES_DIR = path.join(CONTENT_DIR, 'services')
export const PAGES_DIR = path.join(CONTENT_DIR, 'pages')
// The old site's canonical host is www.rlnash.com, so the new site keeps it.
export const SITE_HOST = 'rlnash.com'
export const SITE_URL = 'https://www.rlnash.com'

const readYaml = (file) => (fs.existsSync(file) ? parseYaml(fs.readFileSync(file, 'utf8')) || {} : {})
const str = (v, d = '') => (v === undefined || v === null ? d : String(v).trim())
const num = (v, d = 0) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Number(v) : d)
const list = (v) => (Array.isArray(v) ? v.filter((x) => x !== null && x !== undefined && x !== '') : [])
const bool = (v) => v === true || v === 'true'

/** A team member or service picked in Pages CMS is stored as its file path. Turn that (or a plain slug) into the slug. */
const ref = (v) => path.basename(str(v)).replace(/\.ya?ml$/, '')

/** Image fields hold a site path like /images/team/robert-nash.jpg. */
const img = (v) => {
  const s = str(v)
  if (!s) return ''
  return s.startsWith('/') || s.startsWith('http') ? s : `/${s}`
}

const listFiles = (dir, ext) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(ext))
        .sort()
        .map((f) => path.join(dir, f))
    : []

const strings = (v) => list(v).map((x) => str(x)).filter(Boolean)
const qa = (v) => list(v).map((f) => ({ q: str(f?.q), a: str(f?.a) })).filter((f) => f.q && f.a)
const links = (v) => list(v).map((l) => ({ label: str(l?.label), url: str(l?.url) })).filter((l) => l.label && l.url)

/**
 * A block of page copy: an optional heading, paragraphs, an optional list, and a closing paragraph.
 * Paragraphs are separated by a blank line. A link is written [words](/page) or [words](https://...).
 * An empty block is dropped, so a section with nothing in it never shows.
 */
const sections = (v) =>
  list(v)
    .map((s) => ({
      heading: str(s?.heading),
      text: str(s?.text),
      bullets: strings(s?.bullets),
      numbered: strings(s?.numbered),
      after: str(s?.after),
    }))
    .filter((s) => s.heading || s.text || s.bullets.length || s.numbered.length || s.after)

/* ------------------------------------------------------------ settings */
export function loadSettings() {
  const d = readYaml(SETTINGS_FILE)
  return {
    name: str(d.name, 'Nash & Associates'),
    email: str(d.email),
    hours: str(d.hours),
    offices: list(d.offices)
      .map((o) => ({
        key: str(o?.key),
        name: str(o?.name),
        street: str(o?.street),
        city: str(o?.city),
        state: str(o?.state),
        zip: str(o?.zip),
        phones: list(o?.phones)
          .map((p) => ({ label: str(p?.label), number: str(p?.number) }))
          .filter((p) => p.number),
        emails: strings(o?.emails),
      }))
      .filter((o) => o.key && o.name),
    footer: { about: str(d.footer?.about), pitch: str(d.footer?.pitch) },
    // Compliance-approved text. Never reworded in code: it is shown exactly as written here.
    disclosures: {
      securities: str(d.disclosures?.securities),
      stateRegistration: str(d.disclosures?.stateRegistration),
      advisory: str(d.disclosures?.advisory),
    },
    links: {
      formCrs: str(d.links?.formCrs),
      formCrsResources: str(d.links?.formCrsResources),
      advertisingEmail: str(d.links?.advertisingEmail),
      brokerCheck: str(d.links?.brokerCheck),
    },
    closing: { heading: str(d.closing?.heading, 'To schedule a free consultation, please contact us'), button: str(d.closing?.button, 'Request a consultation') },
    gtmId: str(d.gtmId),
  }
}

/* ------------------------------------------------------------ team */
export const listTeamFiles = () => listFiles(TEAM_DIR, '.yml')

export function loadTeam() {
  return listTeamFiles()
    .map((file) => {
      const slug = path.basename(file, '.yml')
      const d = readYaml(file)
      if (!str(d.name)) throw new Error(`content/team/${slug}.yml needs a name`)
      return {
        slug,
        order: num(d.order, 99),
        hidden: bool(d.hidden),
        name: str(d.name),
        shortName: str(d.shortName, str(d.name)),
        role: str(d.role),
        photo: img(d.photo),
        photoAlt: str(d.photoAlt, str(d.name)),
        phone: str(d.phone),
        email: str(d.email),
        seoTitle: str(d.seoTitle),
        seoDescription: str(d.seoDescription),
        cardLine: str(d.cardLine),
        sections: sections(d.sections),
        // A list of what this person does. Each item is a label, with a link only where the old site had one.
        services: {
          heading: str(d.services?.heading),
          items: list(d.services?.items)
            .map((i) => (typeof i === 'string' ? { label: str(i), url: '' } : { label: str(i?.label), url: str(i?.url) }))
            .filter((i) => i.label),
        },
        qualifications: list(d.qualifications)
          .map((q) => ({ heading: str(q?.heading), items: strings(q?.items) }))
          .filter((q) => q.heading),
        links: links(d.links),
        badges: list(d.badges)
          .map((b) => ({ image: img(b?.image), alt: str(b?.alt) }))
          .filter((b) => b.image),
      }
    })
    .filter((m) => !m.hidden)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
}

/* ------------------------------------------------------------ services */
export const listServiceFiles = () => listFiles(SERVICES_DIR, '.yml')

/**
 * Service pages. The file name is the web address (/financial-planning), which matches the old
 * site's address without ".php", so it never changes. A page needs a matching file in src/routes.
 */
export function loadServices() {
  return listServiceFiles()
    .map((file) => {
      const slug = path.basename(file, '.yml')
      const d = readYaml(file)
      if (!str(d.title)) throw new Error(`content/services/${slug}.yml needs a title`)
      return {
        slug,
        order: num(d.order, 99),
        title: str(d.title),
        navLabel: str(d.navLabel, str(d.title)),
        cardLine: str(d.cardLine),
        seoTitle: str(d.seoTitle),
        seoDescription: str(d.seoDescription),
        lead: str(d.lead),
        sections: sections(d.sections),
        faqs: qa(d.faqs),
        related: strings(d.related).map(ref),
      }
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
}

/* ------------------------------------------------------------ pages */
/** A plain page: title, search fields, an opening paragraph and blocks of copy. */
const plainPage = (file) => {
  const d = readYaml(path.join(PAGES_DIR, file))
  return {
    title: str(d.title),
    seoTitle: str(d.seoTitle),
    seoDescription: str(d.seoDescription),
    lead: str(d.lead),
    sections: sections(d.sections),
    updated: str(d.updated),
  }
}

export function loadPages() {
  const h = readYaml(path.join(PAGES_DIR, 'home.yml'))
  const c = readYaml(path.join(PAGES_DIR, 'contact.yml'))
  return {
    home: {
      seoTitle: str(h.seoTitle),
      seoDescription: str(h.seoDescription),
      hero: { heading: str(h.hero?.heading), lead: str(h.hero?.lead) },
      facts: list(h.facts)
        .map((f) => ({ title: str(f?.title), text: str(f?.text) }))
        .filter((f) => f.title),
      services: { heading: str(h.services?.heading, 'What we do'), intro: str(h.services?.intro) },
      about: { heading: str(h.about?.heading), text: str(h.about?.text), linkLabel: str(h.about?.linkLabel) },
      planning: { heading: str(h.planning?.heading), text: str(h.planning?.text) },
      team: { heading: str(h.team?.heading, 'Who you will work with') },
    },
    about: plainPage('about.yml'),
    services: plainPage('services.yml'),
    financialChecklist: plainPage('financial-checklist.yml'),
    whatWeOffer: plainPage('what-we-offer.yml'),
    careers: plainPage('careers.yml'),
    privacyPolicy: plainPage('privacy-policy.yml'),
    contact: {
      title: str(c.title, 'Contact us'),
      seoTitle: str(c.seoTitle),
      seoDescription: str(c.seoDescription),
      lead: str(c.lead),
      form: {
        heading: str(c.form?.heading, 'Request a consultation'),
        intro: str(c.form?.intro),
        sensitiveNote: str(c.form?.sensitiveNote),
        sentTitle: str(c.form?.sentTitle, 'Request sent'),
        sentText: str(c.form?.sentText),
      },
    },
  }
}
