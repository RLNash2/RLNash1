import type { ReactNode } from 'react'
import { Paragraphs } from './RichText'

/** The top of every inner page: the bull and bear bar, the page's one H1 and an opening paragraph. */
export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line pb-10 pt-12 md:pb-14 md:pt-20" data-track="hero">
      <div className="container-x">
        <span className="bar" aria-hidden="true" />
        <h1 className="h-page mt-6 max-w-[22ch]">{title}</h1>
        {lead ? (
          <div className="mt-6 max-w-[62ch]">
            <Paragraphs text={lead} className="lead" />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
