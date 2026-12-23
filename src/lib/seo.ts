import { cityLine, settings, site, team } from './content'
import type { Office, Service, TeamMember } from './types'

interface SeoInput {
  title: string
  description: string
  path: string
  /** Extra structured data for this page. The firm, its offices, its people and the site are added to every page. */
  jsonLd?: Record<string, unknown>[]
  noindex?: boolean
}

const PRELAUNCH = import.meta.env.VITE_NOINDEX === 'true'

/**
 * Every page has its own 1200 x 630 share image, drawn at build time from the page's own headline
 * and description (scripts/share-images.mjs). /about is /og/about.png, the home page is /og/home.png.
 */
export const shareKey = (path: string) => (path === '/' ? 'home' : path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-'))

const ORG = `${site.url}/#organization`
const WEBSITE = `${site.url}/#website`
const personId = (slug: string) => `${site.url}/${slug}#person`
const officeId = (key: string) => `${site.url}/#office-${key}`
const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

const officeNode = (o: Office) => ({
  '@type': 'FinancialService',
  '@id': officeId(o.key),
  name: `${site.name}, ${o.city}`,
  url: `${site.url}/contact`,
  parentOrganization: { '@id': ORG },
  address: { '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.city, addressRegion: o.state, postalCode: o.zip, addressCountry: 'US' },
  ...(o.phones[0] ? { telephone: `+1-${o.phones[0].number}` } : {}),
})

const personNode = (m: TeamMember) => ({
  '@type': 'Person',
  '@id': personId(m.slug),
  name: m.name,
  jobTitle: m.role,
  url: `${site.url}/${m.slug}`,
  worksFor: { '@id': ORG },
  ...(m.photo ? { image: site.url + m.photo } : {}),
})

/**
 * One graph on every page: the firm (FinancialService), its 2 offices, Robert and Matthew, and the site.
 * Each node has a fixed @id, so page-level nodes point at them instead of repeating them.
 * Built from /content, so a changed phone number or address changes here too. sameAs stays empty
 * until the firm supplies its real profiles.
 */
function baseGraph() {
  return [
    {
      '@type': 'FinancialService',
      '@id': ORG,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      description: stripLinks(settings.footer.about),
      ...(settings.email ? { email: settings.email } : {}),
      areaServed: settings.offices.map((o) => `${o.city}, ${o.state}`),
      department: settings.offices.map((o) => ({ '@id': officeId(o.key) })),
      employee: team.map((m) => ({ '@id': personId(m.slug) })),
    },
    ...settings.offices.map(officeNode),
    ...team.map(personNode),
    { '@type': 'WebSite', '@id': WEBSITE, name: site.name, url: site.url, publisher: { '@id': ORG } },
  ]
}

/** Per-page <head> tags: title, description, canonical, Open Graph, Twitter, JSON-LD. */
export function seo({ title, description, path, jsonLd = [], noindex }: SeoInput) {
  const url = site.url + (path === '/' ? '/' : path)
  const img = `${site.url}/og/${shareKey(path)}.png`
  const graph = { '@context': 'https://schema.org', '@graph': [...baseGraph(), ...jsonLd] }
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(noindex || PRELAUNCH ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: img },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: title },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: img },
      { name: 'twitter:image:alt', content: title },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(graph) }],
  }
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: site.url + (it.path === '/' ? '/' : it.path),
    })),
  }
}

export function faqNode(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripLinks(f.a) } })),
  }
}

/** A service page: what it is, who provides it and where. Only what is on the page. */
export function serviceNode(s: Service) {
  return {
    '@type': 'Service',
    '@id': `${site.url}/${s.slug}#service`,
    name: s.title,
    description: s.seoDescription || s.lead,
    url: `${site.url}/${s.slug}`,
    provider: { '@id': ORG },
    areaServed: settings.offices.map((o) => cityLine(o)),
  }
}

/** A bio page points at the person node that is already in the graph. */
export function profileNode(m: TeamMember) {
  return { '@type': 'ProfilePage', '@id': `${site.url}/${m.slug}#profile`, url: `${site.url}/${m.slug}`, mainEntity: { '@id': personId(m.slug) } }
}
