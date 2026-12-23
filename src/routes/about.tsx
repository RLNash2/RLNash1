import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '@/pages/AboutPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () => seo({ title: pages.about.seoTitle, description: pages.about.seoDescription, path: '/about', jsonLd: [breadcrumbNode([{ name: 'About', path: '/about' }])] }),
  component: AboutPage,
})
