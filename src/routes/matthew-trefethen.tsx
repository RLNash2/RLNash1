import { createFileRoute } from '@tanstack/react-router'
import { TeamPage } from '@/pages/TeamPage'
import { teamBySlug } from '@/lib/content'
import { breadcrumbNode, profileNode, seo } from '@/lib/seo'

const SLUG = 'matthew-trefethen'

export const Route = createFileRoute('/matthew-trefethen')({
  head: () => {
    const m = teamBySlug(SLUG)
    if (!m) return seo({ title: 'Page not found | Nash & Associates', description: '', path: '/' + SLUG, noindex: true })
    return seo({
      title: m.seoTitle || m.name,
      description: m.seoDescription,
      path: '/' + SLUG,
      jsonLd: [
        breadcrumbNode([
          { name: 'About', path: '/about' },
          { name: m.name, path: '/' + SLUG },
        ]),
        profileNode(m),
      ],
    })
  },
  component: () => <TeamPage slug={SLUG} />,
})
