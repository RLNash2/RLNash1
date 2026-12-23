declare module 'virtual:content' {
  const data: {
    siteUrl: string
    settings: import('./lib/types').Settings
    team: import('./lib/types').TeamMember[]
    services: import('./lib/types').Service[]
    pages: import('./lib/types').Pages
  }
  export default data
}
