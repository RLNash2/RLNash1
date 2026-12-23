import { createFileRoute } from '@tanstack/react-router'
import { PlainPage } from '@/pages/PlainPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/privacy-policy')({
  head: () => seo({ title: pages.privacyPolicy.seoTitle, description: pages.privacyPolicy.seoDescription, path: '/privacy-policy', jsonLd: [breadcrumbNode([{ name: 'Privacy policy', path: '/privacy-policy' }])] }),
  component: () => <PlainPage page={pages.privacyPolicy} />,
})
