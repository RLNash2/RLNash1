import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/pages/HomePage'
import { pages } from '@/lib/content'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () => seo({ title: pages.home.seoTitle, description: pages.home.seoDescription, path: '/' }),
  component: HomePage,
})
