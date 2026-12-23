import { PageHero } from '@/components/PageHero'
import { Sections } from '@/components/RichText'
import type { PlainPage as PlainPageData } from '@/lib/types'

/** A page of copy: Services overview, Financial checklist, What we offer, Careers and the Privacy policy. */
export function PlainPage({ page }: { page: PlainPageData }) {
  return (
    <>
      <PageHero title={page.title} lead={page.lead} />
      {page.sections.length ? (
        <div className="container-x pb-8 md:pb-14" data-track="page_body">
          <Sections sections={page.sections} />
        </div>
      ) : null}
    </>
  )
}
