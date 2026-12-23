import { mainPhones, settings, telHref } from '@/lib/content'
import { ConsultLink } from './Header'

/** The navy band that closes every page except Contact: one heading, the red button and the phone numbers. */
export function ClosingBand() {
  return (
    <section className="band band-navy band-edge on-navy" data-track="closing_cta">
      <div className="container-x grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h-page">{settings.closing.heading}</h2>
        </div>
        <div className="lg:col-span-5">
          <ConsultLink />
          <ul className="mt-6 grid gap-1">
            {mainPhones.map((p) => (
              <li key={p.number}>
                <span className="meta">{p.office}: </span>
                <a href={telHref(p.number)} className="text-link">
                  {p.number}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
