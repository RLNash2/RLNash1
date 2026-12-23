export interface Phone {
  label: string
  number: string
}

export interface Office {
  /** venice or indianapolis. Used by the form and by tracking, so it never changes. */
  key: string
  name: string
  street: string
  city: string
  state: string
  zip: string
  phones: Phone[]
  /** Email addresses shown with this office on the Contact page. */
  emails: string[]
}

export interface Settings {
  name: string
  email: string
  hours: string
  offices: Office[]
  footer: { about: string; pitch: string }
  disclosures: { securities: string; stateRegistration: string; advisory: string }
  links: { formCrs: string; formCrsResources: string; advertisingEmail: string; brokerCheck: string }
  closing: { heading: string; button: string }
  gtmId: string
}

/** A block of page copy. Paragraphs in `text` and `after` are separated by a blank line. */
export interface Section {
  heading: string
  text: string
  bullets: string[]
  numbered: string[]
  after: string
}

export interface LinkItem {
  label: string
  url: string
}

export interface TeamMember {
  slug: string
  order: number
  hidden: boolean
  name: string
  shortName: string
  role: string
  photo: string
  photoAlt: string
  phone: string
  email: string
  seoTitle: string
  seoDescription: string
  cardLine: string
  sections: Section[]
  services: { heading: string; items: LinkItem[] }
  qualifications: { heading: string; items: string[] }[]
  links: LinkItem[]
  badges: { image: string; alt: string }[]
}

export interface Service {
  slug: string
  order: number
  title: string
  navLabel: string
  cardLine: string
  seoTitle: string
  seoDescription: string
  lead: string
  sections: Section[]
  faqs: { q: string; a: string }[]
  related: string[]
}

export interface PlainPage {
  title: string
  seoTitle: string
  seoDescription: string
  lead: string
  sections: Section[]
  updated: string
}

export interface Pages {
  home: {
    seoTitle: string
    seoDescription: string
    hero: { heading: string; lead: string }
    facts: { title: string; text: string }[]
    services: { heading: string; intro: string }
    about: { heading: string; text: string; linkLabel: string }
    planning: { heading: string; text: string }
    team: { heading: string }
  }
  about: PlainPage
  services: PlainPage
  financialChecklist: PlainPage
  whatWeOffer: PlainPage
  careers: PlainPage
  privacyPolicy: PlainPage
  contact: {
    title: string
    seoTitle: string
    seoDescription: string
    lead: string
    form: { heading: string; intro: string; sensitiveNote: string; sentTitle: string; sentText: string }
  }
}
