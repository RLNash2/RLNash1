import { FaqList } from '@/components/Faq'
import { NotFound } from '@/components/NotFound'
import { PageHero } from '@/components/PageHero'
import { Sections } from '@/components/RichText'
import { SiteLink } from '@/components/SiteLink'
import { serviceBySlug } from '@/lib/content'

/** One template for every service page. FAQs and related services hide themselves when empty. */
export function ServicePage({ slug }: { slug: string }) {
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const related = s.related.map(serviceBySlug).filter((r) => r !== undefined)
  return (
    <>
      <PageHero title={s.title} lead={s.lead} />
      <div className="container-x pb-8 md:pb-14" data-track="page_body">
        <Sections sections={s.sections} />

        {s.faqs.length ? (
          <section className="split ruled py-9 md:py-12">
            <h2 className="h-section">Questions about {s.title.toLowerCase()}</h2>
            <FaqList items={s.faqs} />
          </section>
        ) : null}

        {related.length ? (
          <section className="split ruled py-9 md:py-12">
            <h2 className="h-section">Related services</h2>
            <ul>
              {related.map((r) => (
                <li key={r.slug} className="border-t border-line first:border-t-0">
                  <SiteLink to={`/${r.slug}`} className="group grid gap-1 py-5 first:pt-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8">
                    <span className="h-item font-display font-semibold text-navy group-hover:underline">{r.title}</span>
                    <span>{r.cardLine}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  )
}
