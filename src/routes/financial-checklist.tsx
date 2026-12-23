import { createFileRoute } from '@tanstack/react-router'
import { PlainPage } from '@/pages/PlainPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/financial-checklist')({
  head: () => seo({ title: pages.financialChecklist.seoTitle, description: pages.financialChecklist.seoDescription, path: '/financial-checklist', jsonLd: [breadcrumbNode([{ name: 'Services', path: '/services' }, { name: 'Financial checklist', path: '/financial-checklist' }])] }),
  component: () => <PlainPage page={pages.financialChecklist} />,
})
