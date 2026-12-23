import { Offices } from '@/components/Offices'
import { PageHero } from '@/components/PageHero'
import { Portrait } from '@/components/Photo'
import { Sections } from '@/components/RichText'
import { SiteLink } from '@/components/SiteLink'
import { pages, team } from '@/lib/content'

export function AboutPage() {
  const page = pages.about
  return (
    <>
      <PageHero title={page.title} lead={page.lead} />
      <div className="container-x" data-track="page_body">
        <Sections sections={page.sections} />

        {team.length ? (
          <section className="split ruled py-9 md:py-12">
            <h2 className="h-section">Our advisors</h2>
            <ul className="grid gap-8 sm:grid-cols-2">
              {team.map((m) => (
                <li key={m.slug}>
                  <SiteLink to={`/${m.slug}`} className="group block" aria-label={`${m.name}, ${m.role}`}>
                    <div className="max-w-[260px]">
                      <Portrait src={m.photo} alt={m.photoAlt} />
                    </div>
                    <p className="h-item font-display mt-4 font-semibold text-navy group-hover:underline">{m.name}</p>
                    <p className="meta">{m.role}</p>
                  </SiteLink>
                  {m.cardLine ? <p className="mt-2">{m.cardLine}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="split ruled py-9 md:py-12">
          <h2 className="h-section">Contact information</h2>
          <Offices />
        </section>
      </div>
    </>
  )
}
