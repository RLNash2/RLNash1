import { cityLine, settings, telHref } from '@/lib/content'
import { Brand } from './Brand'
import { navGroups, navLinks } from './Header'
import { Inline } from './RichText'
import { SiteLink } from './SiteLink'

/**
 * The footer carries the firm's required disclosures. Their wording lives in Site settings and is
 * shown exactly as written there: compliance-approved text is never reworded in code.
 */
export function Footer() {
  const year = new Date().getFullYear()
  const d = settings.disclosures
  const l = settings.links
  return (
    <footer className="band-mist border-t border-line" data-track="footer">
      <div className="container-x grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Brand />
          {settings.footer.about ? <p className="mt-5 max-w-md">{settings.footer.about}</p> : null}
          {settings.footer.pitch ? <p className="mt-4 max-w-md font-semibold text-navy">{settings.footer.pitch}</p> : null}
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <ul className="grid gap-2">
            {[...navGroups.flatMap((g) => g.items), ...navLinks].map((n) => (
              <li key={n.to}>
                <SiteLink to={n.to} className="hover:text-blue-deep hover:underline">
                  {n.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid content-start gap-6 md:col-span-4">
          {settings.offices.map((o) => (
            <address key={o.key} className="not-italic">
              <p className="font-semibold text-navy">{o.name}</p>
              <p>
                {o.street}
                <br />
                {cityLine(o)}
              </p>
              {o.phones.map((p) => (
                <p key={p.number}>
                  {o.phones.length > 1 ? `${p.label}: ` : ''}
                  <a href={telHref(p.number)} className="underline underline-offset-2 hover:text-blue-deep">
                    {p.number}
                  </a>
                </p>
              ))}
            </address>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x disclosure grid gap-3 py-8">
          <p>
            <Inline text={d.securities} /> <em>{d.stateRegistration}</em> <Inline text={d.advisory} />{' '}
            {l.brokerCheck ? (
              <a href={l.brokerCheck} target="_blank" rel="noopener">
                FINRA BrokerCheck
              </a>
            ) : null}
          </p>
          {l.formCrs ? (
            <p>
              <a href={l.formCrs} target="_blank" rel="noopener">
                Cambridge's Form CRS (Customer Relationship Summary)
              </a>
              {l.advertisingEmail ? (
                <>
                  <br />
                  For questions, please contact <a href={`mailto:${l.advertisingEmail}`}>{l.advertisingEmail}</a>
                </>
              ) : null}
              {l.formCrsResources ? (
                <>
                  <br />
                  For more information on Form CRS please{' '}
                  <a href={l.formCrsResources} target="_blank" rel="noopener">
                    see our resources here
                  </a>
                </>
              ) : null}
            </p>
          ) : null}
          <p>
            © {year} {settings.name}, All Rights Reserved. |{' '}
            <SiteLink to="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </SiteLink>
          </p>
        </div>
      </div>
    </footer>
  )
}
