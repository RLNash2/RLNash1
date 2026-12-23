// Vite plugin for the YAML content in /content (edited in Pages CMS).
// `virtual:content` exports site settings, the team, the service pages and page copy.
// The site is 13 small pages, so everything ships in one module: no per-page loaders needed.
import { CONTENT_DIR, SITE_URL, listServiceFiles, listTeamFiles, loadPages, loadServices, loadSettings, loadTeam } from './lib.mjs'

const VIRTUAL = 'virtual:content'
const RESOLVED = '\0' + VIRTUAL

export default function contentPlugin() {
  return {
    name: 'rlnash-content',
    enforce: 'pre',
    resolveId(id) {
      if (id === VIRTUAL) return RESOLVED
    },
    load(id) {
      if (id !== RESOLVED) return
      this.addWatchFile(CONTENT_DIR)
      for (const f of listTeamFiles()) this.addWatchFile(f)
      for (const f of listServiceFiles()) this.addWatchFile(f)
      const data = {
        siteUrl: SITE_URL,
        settings: loadSettings(),
        team: loadTeam(),
        services: loadServices(),
        pages: loadPages(),
      }
      return `export default ${JSON.stringify(data)}`
    },
    handleHotUpdate(ctx) {
      if (ctx.file.startsWith(CONTENT_DIR)) {
        const mod = ctx.server.moduleGraph.getModuleById(RESOLVED)
        if (mod) ctx.server.moduleGraph.invalidateModule(mod)
        ctx.server.ws.send({ type: 'full-reload' })
      }
    },
  }
}
