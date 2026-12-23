import { Plus } from 'lucide-react'
import { Inline } from './RichText'

/** Accordion list of questions. Answers stay in the page HTML, so search engines can read them. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className="faq">
          <summary>
            {f.q}
            <Plus className="faq-icon h-5 w-5 shrink-0" aria-hidden="true" />
          </summary>
          <div>
            <p>
              <Inline text={f.a} />
            </p>
          </div>
        </details>
      ))}
    </div>
  )
}
