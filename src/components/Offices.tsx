import { cityLine, settings, telHref } from '@/lib/content'

/** Both offices, with their address and phone numbers, and on Contact their email addresses. Everything comes from Site settings. */
export function Offices({ className = '', showEmails = false }: { className?: string; showEmails?: boolean }) {
  return (
    <div className={`grid gap-8 sm:grid-cols-2 ${className}`}>
      {settings.offices.map((o) => (
        <address key={o.key} className="not-italic">
          <h3 className="h-item">{o.name}</h3>
          <p className="mt-2">
            {o.street}
            <br />
            {cityLine(o)}
          </p>
          <ul className="mt-3 grid gap-1">
            {o.phones.map((p) => (
              <li key={p.number}>
                {o.phones.length > 1 ? <span className="meta">{p.label}: </span> : null}
                <a href={telHref(p.number)} className="text-link">
                  {p.number}
                </a>
              </li>
            ))}
          </ul>
          {showEmails && o.emails.length ? (
            <ul className="mt-3 grid gap-1">
              {o.emails.map((e) => (
                <li key={e}>
                  <span className="meta">Email: </span>
                  <a href={`mailto:${e}`} className="text-link">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </address>
      ))}
    </div>
  )
}
