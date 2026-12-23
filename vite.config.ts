import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import netlify from '@netlify/vite-plugin-tanstack-start'
import content from './content/vite-plugin.mjs'
import { SITE_HOST, SITE_URL } from './content/lib.mjs'

// Search engines stay out until the site is on its real domain. Netlify sets URL to the site's
// primary address, so this turns itself off the day rlnash.com becomes the primary domain.
// Only the production build counts: the free preview of the main branch always stays out of search.
const live = (process.env.URL || '').includes(SITE_HOST) && (process.env.CONTEXT || 'production') === 'production'

// Google Tag Manager loads on the real site only, the same day search engines are let in, so the
// preview, the netlify.app address and local builds never send visits to GA4.
// TRACKING=true forces it on for a test build (docs/tracking/README.md).
const tracking = live || process.env.TRACKING === 'true'

export default defineConfig({
  server: { port: 3000 },
  define: {
    'import.meta.env.VITE_NOINDEX': JSON.stringify(live ? '' : 'true'),
    'import.meta.env.VITE_TRACKING': JSON.stringify(tracking ? 'true' : ''),
  },
  plugins: [
    content(),
    tsConfigPaths(),
    tanstackStart({
      // Every page is static content, so prerender all of them to plain HTML.
      // Good for SEO, fast on Netlify's CDN, and Netlify Forms can detect the form.
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Write /about.html, not /about/index.html, so the canonical URLs have no trailing
        // slash and Netlify serves them without a redirect.
        autoSubfolderIndex: false,
        filter: (page) => page.path === '/' || !page.path.endsWith('/'),
      },
      pages: [{ path: '/404' }],
      sitemap: {
        enabled: true,
        host: SITE_URL,
      },
    }),
    viteReact(),
    tailwindcss(),
    netlify(),
  ],
})
