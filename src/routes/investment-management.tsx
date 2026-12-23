import { createFileRoute } from '@tanstack/react-router'
import { ServicePage } from '@/pages/ServicePage'
import { serviceBySlug } from '@/lib/content'
import { breadcrumbNode, faqNode, seo, serviceNode } from '@/lib/seo'

const SLUG = 'investment-management'

export const Route = createFileRoute('/investment-management')({
  head: () => {
    const s = serviceBySlug(SLUG)
    if (!s) return seo({ title: 'Page not found | Nash & Associates', description: '', path: '/' + SLUG, noindex: true })
    return seo({
      title: s.seoTitle || s.title,
      description: s.seoDescription,
      path: '/' + SLUG,
      jsonLd: [
        breadcrumbNode([
          { name: 'Services', path: '/services' },
          { name: s.title, path: '/' + SLUG },
        ]),
        serviceNode(s),
        ...(s.faqs.length ? [faqNode(s.faqs)] : []),
      ],
    })
  },
  component: () => <ServicePage slug={SLUG} />,
})
