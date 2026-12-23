import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { services, settings, team } from '@/lib/content'
import { Brand } from './Brand'
import { SiteLink, useCurrentPath } from './SiteLink'

interface NavItem {
  to: string
  label: string
}

/** The menu follows the old site's, so returning clients find everything where it was. */
export const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: 'About us',
    items: [{ to: '/about', label: 'About Nash & Associates' }, ...team.map((m) => ({ to: `/${m.slug}`, label: m.name }))],
  },
  {
    label: 'Services',
    items: [
      { to: '/services', label: 'Overview of services' },
      ...services.map((s) => ({ to: `/${s.slug}`, label: s.navLabel })),
      { to: '/financial-checklist', label: 'Financial checklist' },
      { to: '/what-we-offer', label: 'What we offer' },
    ],
  },
]
export const navLinks: NavItem[] = [
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact us' },
]

/** The one red button. It always goes to the consultation form. */
export function ConsultLink({ className = 'btn btn-primary', onClick }: { className?: string; onClick?: () => void }) {
  return (
    <SiteLink to="/contact" hash="consultation" className={className} onClick={onClick}>
      {settings.closing.button}
    </SiteLink>
  )
}

function Dropdown({ label, items, path }: { label: string; items: NavItem[]; path: string }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const active = items.some((i) => i.to === path)
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div ref={box} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`flex items-center gap-1 py-2 font-semibold hover:text-blue-deep ${active ? 'text-blue-deep' : 'text-navy'}`}>
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open ? (
        <div className="absolute left-0 top-full z-50 min-w-[17rem] pt-2">
          <ul className="border border-line bg-white py-2 shadow-[0_12px_32px_-16px_rgba(15,39,66,0.35)]">
            {items.map((i) => (
              <li key={i.to}>
                <SiteLink to={i.to} className={`block px-5 py-2.5 hover:bg-mist ${i.to === path ? 'font-semibold text-blue-deep' : 'text-ink'}`}>
                  {i.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const path = useCurrentPath()

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">
        Skip to content
      </a>

      <header data-track="navbar" className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <SiteLink to="/" aria-label={`${settings.name}, home`}>
            <Brand />
          </SiteLink>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {navGroups.map((g) => (
              <Dropdown key={g.label} label={g.label} items={g.items} path={path} />
            ))}
            {navLinks.map((n) => (
              <SiteLink key={n.to} to={n.to} className={`py-2 font-semibold hover:text-blue-deep ${path === n.to ? 'text-blue-deep' : 'text-navy'}`}>
                {n.label}
              </SiteLink>
            ))}
            <ConsultLink className="btn btn-primary btn-sm" />
          </nav>

          <button type="button" onClick={() => setOpen(true)} className="-mr-2 flex h-11 w-11 items-center justify-center text-navy lg:hidden" aria-label="Open menu" aria-expanded={open}>
            <Menu className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Phone menu: every page, grouped the same way as the desktop menu */}
      <div className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden ${open ? '' : 'hidden'}`} role="dialog" aria-modal="true" aria-label="Menu" data-track="mobile_menu">
        <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
          <Brand />
          <button type="button" onClick={() => setOpen(false)} className="-mr-2 flex h-11 w-11 items-center justify-center text-navy" aria-label="Close menu">
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        <nav className="container-x py-6" aria-label="Mobile">
          {navGroups.map((g) => (
            <div key={g.label} className="mb-6">
              <p className="label mb-1">{g.label}</p>
              <ul>
                {g.items.map((i) => (
                  <li key={i.to} className="border-b border-line">
                    <SiteLink to={i.to} className="font-display block py-3 text-xl font-semibold text-navy" onClick={() => setOpen(false)}>
                      {i.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul>
            {navLinks.map((n) => (
              <li key={n.to} className="border-b border-line">
                <SiteLink to={n.to} className="font-display block py-3 text-xl font-semibold text-navy" onClick={() => setOpen(false)}>
                  {n.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <ConsultLink className="btn btn-primary mt-8 w-full" onClick={() => setOpen(false)} />
        </nav>
      </div>
    </>
  )
}
