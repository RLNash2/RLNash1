import data from 'virtual:content'
import type { Office, Pages, Service, TeamMember } from './types'

/** Everything here comes from /content, edited in Pages CMS. Page code holds layout only. */
export const settings = data.settings
export const team: TeamMember[] = data.team
export const services: Service[] = data.services
export const pages: Pages = data.pages

export const site = {
  name: settings.name,
  url: data.siteUrl,
}

export const teamBySlug = (slug: string) => team.find((m) => m.slug === slug)
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`

/** "101 W. Venice Ave., Suite 26, Venice, FL 34285" */
export const cityLine = (o: Office) => `${o.city}, ${o.state} ${o.zip}`.trim()

/** The first phone number listed for each office, for the header and the closing band. */
export const mainPhones = settings.offices.flatMap((o) => (o.phones[0] ? [{ office: o.name, key: o.key, ...o.phones[0] }] : []))
