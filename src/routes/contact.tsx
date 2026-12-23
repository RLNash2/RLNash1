import { createFileRoute } from '@tanstack/react-router'
import { ContactPage } from '@/pages/ContactPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () => seo({ title: pages.contact.seoTitle, description: pages.contact.seoDescription, path: '/contact', jsonLd: [breadcrumbNode([{ name: 'Contact', path: '/contact' }])] }),
  component: ContactPage,
})
