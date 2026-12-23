import type { ReactNode } from 'react'
import type { Section } from '@/lib/types'
import { SiteLink } from './SiteLink'

/**
 * Copy from /content. Plain text, with one piece of markup the owners can type in Pages CMS:
 * a link written [words](/page) or [words](https://example.com). Nothing else is interpreted,
 * so text typed in Pages CMS can never break the page.
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const [whole, label, href] = m
    const at = m.index ?? 0
    if (at > last) out.push(text.slice(last, at))
    if (href.startsWith('/')) {
      const [to, hash] = href.split('#')
      out.push(
        <SiteLink key={at} to={to} hash={hash} className="text-link">
          {label}
        </SiteLink>,
      )
    } else if (/^(https?:|mailto:|tel:)/.test(href)) {
      const outside = href.startsWith('http')
      out.push(
        <a key={at} href={href} className="text-link" {...(outside ? { target: '_blank', rel: 'noopener' } : {})}>
          {label}
        </a>,
      )
    } else out.push(whole)
    last = at + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/** Paragraphs are separated by a blank line. */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  const paras = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return (
    <>
      {paras.map((p, i) => (
        <p key={i} className={className}>
          <Inline text={p} />
        </p>
      ))}
    </>
  )
}

/** The body of one block: paragraphs, then a list, then closing paragraphs. */
export function SectionBody({ section }: { section: Section }) {
  return (
    <div className="prose-site measure">
      {section.text ? <Paragraphs text={section.text} /> : null}
      {section.bullets.length ? (
        <ul>
          {section.bullets.map((b) => (
            <li key={b}>
              <Inline text={b} />
            </li>
          ))}
        </ul>
      ) : null}
      {section.numbered.length ? (
        <ol>
          {section.numbered.map((b) => (
            <li key={b}>
              <Inline text={b} />
            </li>
          ))}
        </ol>
      ) : null}
      {section.after ? <Paragraphs text={section.after} /> : null}
    </div>
  )
}

/**
 * Blocks of copy, each with its heading on the left and its text on the right, separated by a rule.
 * A block with no heading runs full width in the text column.
 */
export function Sections({ sections }: { sections: Section[] }) {
  if (!sections.length) return null
  return (
    <div>
      {sections.map((s, i) => {
        // A heading with no copy yet (the old site's "Estate Plan Review & Outline" has none) runs the
        // full width as a single line, so it never leaves an empty column beside it.
        const headingOnly = Boolean(s.heading) && !s.text && !s.bullets.length && !s.numbered.length && !s.after
        return (
          <section key={s.heading || i} className={`${headingOnly ? 'py-7 md:py-9' : 'split py-9 md:py-12'} ${i ? 'ruled' : ''}`}>
            {headingOnly ? (
              <h2 className="h-section">{s.heading}</h2>
            ) : (
              <>
                <div>{s.heading ? <h2 className="h-section">{s.heading}</h2> : null}</div>
                <SectionBody section={s} />
              </>
            )}
          </section>
        )
      })}
    </div>
  )
}
