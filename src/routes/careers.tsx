import { createFileRoute } from '@tanstack/react-router'
import { PlainPage } from '@/pages/PlainPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/careers')({
  head: () => seo({ title: pages.careers.seoTitle, description: pages.careers.seoDescription, path: '/careers', jsonLd: [breadcrumbNode([{ name: 'Careers', path: '/careers' }])] }),
  component: () => <PlainPage page={pages.careers} />,
})
