import { SiteLink } from './SiteLink'

export function NotFound() {
  return (
    <section className="band flex min-h-[50svh] items-center">
      <div className="container-x">
        <span className="bar" aria-hidden="true" />
        <h1 className="h-page mt-6">This page isn't here</h1>
        <p className="lead mt-5 max-w-lg">The address may have changed when the site was rebuilt. The pages below will get you back on track.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SiteLink to="/" className="btn">
            Go to the home page
          </SiteLink>
          <SiteLink to="/services" className="btn">
            See our services
          </SiteLink>
        </div>
      </div>
    </section>
  )
}
