import { ConsultationForm } from '@/components/ConsultationForm'
import { Offices } from '@/components/Offices'
import { PageHero } from '@/components/PageHero'
import { pages, settings } from '@/lib/content'

export function ContactPage() {
  const page = pages.contact
  return (
    <>
      <PageHero title={page.title} lead={page.lead}>
        <Offices className="mt-9 max-w-3xl" showEmails />
        {settings.email && !settings.offices.some((o) => o.emails.length) ? (
          <p className="mt-6">
            <span className="meta">Email: </span>
            <a href={`mailto:${settings.email}`} className="text-link">
              {settings.email}
            </a>
          </p>
        ) : null}
        {settings.hours ? <p className="meta mt-2">{settings.hours}</p> : null}
      </PageHero>

      <section id="consultation" className="band band-mist scroll-mt-24" data-track="consultation_form">
        <div className="container-x split">
          <div>
            <h2 className="h-section">{page.form.heading}</h2>
            {page.form.intro ? <p className="mt-4">{page.form.intro}</p> : null}
          </div>
          <div className="max-w-2xl border border-line bg-white p-6 md:p-9">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </>
  )
}
