import { NotFound } from '@/components/NotFound'
import { Portrait } from '@/components/Photo'
import { Sections } from '@/components/RichText'
import { asset } from '@/lib/asset'
import { teamBySlug, telHref } from '@/lib/content'

/** A bio page. One template for Robert and Matthew: a part with nothing in it doesn't show. */
export function TeamPage({ slug }: { slug: string }) {
  const m = teamBySlug(slug)
  if (!m) return <NotFound />
  return (
    <>
      <section className="border-b border-line pb-10 pt-12 md:pb-14 md:pt-20" data-track="hero">
        <div className="container-x grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="bar" aria-hidden="true" />
            <h1 className="h-page mt-6">{m.name}</h1>
            {m.role ? <p className="lead mt-3">{m.role}</p> : null}
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              {m.phone ? (
                <li>
                  <span className="meta">Direct: </span>
                  <a href={telHref(m.phone)} className="text-link">
                    {m.phone}
                  </a>
                </li>
              ) : null}
              {m.email ? (
                <li>
                  <a href={`mailto:${m.email}`} className="text-link">
                    {m.email}
                  </a>
                </li>
              ) : null}
              {m.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} className="text-link" target="_blank" rel="noopener">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="max-w-[280px] md:col-span-4 md:justify-self-end">
            <Portrait src={m.photo} alt={m.photoAlt} priority sizes="280px" />
          </div>
        </div>
      </section>

      <div className="container-x pb-8 md:pb-14" data-track="page_body">
        <Sections sections={m.sections} />

        {m.services.items.length ? (
          <section className="split ruled py-9 md:py-12">
            <h2 className="h-section">{m.services.heading}</h2>
            <div className="prose-site measure">
              <ul>
                {m.services.items.map((i) => (
                  <li key={i.label}>
                    {i.url ? (
                      <a href={i.url} className="text-link" target="_blank" rel="noopener">
                        {i.label}
                      </a>
                    ) : (
                      i.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {m.qualifications.length ? (
          <section className="split ruled py-9 md:py-12">
            <h2 className="h-section">Qualifications</h2>
            <div className="grid gap-7 sm:grid-cols-2">
              {m.qualifications.map((q) => (
                <div key={q.heading} className="prose-site">
                  <h3 className="h-item">{q.heading}</h3>
                  <ul>
                    {q.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {m.badges.length ? (
          <section className="ruled flex flex-wrap items-center gap-8 py-9">
            {m.badges.map((b) => (
              <img key={b.image} src={asset(b.image)} alt={b.alt} className="h-12 w-auto" loading="lazy" />
            ))}
          </section>
        ) : null}
      </div>
    </>
  )
}
