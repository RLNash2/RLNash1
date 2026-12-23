import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'
import { seo } from '@/lib/seo'

// Prerendered to 404.html, which Netlify serves for any address that doesn't exist.
// An old address that isn't in docs/redirects.csv lands here, never on the home page.
// noindex, and left out of the sitemap by scripts/postbuild.mjs.
export const Route = createFileRoute('/404')({
  head: () => seo({ title: 'Page not found | Nash & Associates', description: "The page you're looking for isn't here.", path: '/404', noindex: true }),
  component: NotFound,
})
