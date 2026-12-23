import { createFileRoute } from '@tanstack/react-router'
import { PlainPage } from '@/pages/PlainPage'
import { pages } from '@/lib/content'
import { breadcrumbNode, seo } from '@/lib/seo'

export const Route = createFileRoute('/what-we-offer')({
  head: () => seo({ title: pages.whatWeOffer.seoTitle, description: pages.whatWeOffer.seoDescription, path: '/what-we-offer', jsonLd: [breadcrumbNode([{ name: 'Services', path: '/services' }, { name: 'What we offer', path: '/what-we-offer' }])] }),
  component: () => <PlainPage page={pages.whatWeOffer} />,
})
