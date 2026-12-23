import { ConsultLink } from '@/components/Header'
import { Portrait } from '@/components/Photo'
import { Paragraphs } from '@/components/RichText'
import { SiteLink } from '@/components/SiteLink'
import { mainPhones, pages, services, team, telHref } from '@/lib/content'

export function HomePage() {
  const p = pages.home
  return (
    <>
      {/* Hero: the firm's own line, and the two people a client actually works with */}
      <section className="pb-14 pt-12 md:pb-20 md:pt-20" data-track="hero">
        <div className="container-x grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="bar" aria-hidden="true" />
            <h1 className="h-display mt-6 max-w-[19ch]">{p.hero.heading}</h1>
            {p.hero.lead ? <p className="lead mt-6 max-w-[54ch]">{p.hero.lead}</p> : null}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ConsultLink />
              <ul className="grid gap-0.5">
                {mainPhones.map((ph) => (
                  <li key={ph.number}>
                    <span className="meta">{ph.office}: </span>
                    <a href={telHref(ph.number)} className="text-link">
                      {ph.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {team.length ? (
            <div className="lg:col-span-5">
              <h2 className="label">{p.team.heading}</h2>
              <ul className="mt-3 grid grid-cols-2 gap-5">
                {team.map((m, i) => (
                  <li key={m.slug}>
                    <SiteLink to={`/${m.slug}`} className="group block" aria-label={`${m.name}, ${m.role}`}>
                      <Portrait src={m.photo} alt={m.photoAlt} priority={i < 2} />
                      <p className="font-display mt-3 text-lg font-semibold leading-snug text-navy group-hover:underline">{m.name}</p>
                      <p className="meta">{m.role}</p>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* Three plain facts, stated as sentences */}
      {p.facts.length ? (
        <section className="border-y border-line">
          <div className="container-x grid md:grid-cols-3 md:divide-x md:divide-line">
            {p.facts.map((f, i) => (
              <div key={f.title} className={`py-7 md:py-9 ${i ? 'border-t border-line md:border-t-0 md:pl-8' : ''} ${i < p.facts.length - 1 ? 'md:pr-8' : ''}`}>
                <p className="font-display text-xl font-semibold leading-snug text-navy">{f.title}</p>
                <p className="mt-1.5">{f.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Services: a ruled list, one row per service */}
      {services.length ? (
        <section className="band band-mist" data-track="services">
          <div className="container-x split">
            <div>
              <h2 className="h-section">{p.services.heading}</h2>
              {p.services.intro ? <p className="mt-4">{p.services.intro}</p> : null}
              <p className="mt-4">
                <SiteLink to="/services" className="text-link">
                  Overview of services
                </SiteLink>
              </p>
            </div>
            <ul>
              {services.map((s) => (
                <li key={s.slug} className="border-t border-line last:border-b">
                  <SiteLink to={`/${s.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8">
                    <span className="h-item font-display font-semibold text-navy group-hover:underline">{s.title}</span>
                    <span>{s.cardLine}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {p.about.text ? (
        <section className="band" data-track="page_body">
          <div className="container-x">
            <div className="split">
              <h2 className="h-section">{p.about.heading}</h2>
              <div className="prose-site measure">
                <Paragraphs text={p.about.text} />
                {p.about.linkLabel ? (
                  <p>
                    <SiteLink to="/about" className="text-link">
                      {p.about.linkLabel}
                    </SiteLink>
                  </p>
                ) : null}
              </div>
            </div>
            {p.planning.text ? (
              <div className="split ruled mt-12 pt-12">
                <h2 className="h-section">{p.planning.heading}</h2>
                <div className="prose-site measure">
                  <Paragraphs text={p.planning.text} />
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </>
  )
}
