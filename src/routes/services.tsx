import { createFileRoute } from '@tanstack/react-router'
import { PlainPage } from '@/pages/PlainPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/services')({
  head: () => seo({ title: pages.services.seoTitle, description: pages.services.seoDescription, path: '/services', jsonLd: [breadcrumbNode([{ name: 'Services', path: '/services' }])] }),
  component: () => <PlainPage page={pages.services} />,
})
