import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const aboutSubLinks = [
  {
    to: '/about',
    label: 'About Us',
    description: 'Mission, vision, values & strategy',
  },
  {
    to: '/team',
    label: 'Our Team',
    description: 'Board of Directors & core staff',
  },
  {
    to: '/governance',
    label: 'Governance',
    description: 'Accountability & oversight',
  },
]

const navLinks = [
  { to: '/', label: 'Home' },
  // About Us dropdown is rendered in between
  { to: '/programs', label: 'Programs' },
  { to: '/where-we-work', label: 'Where We Work' },
  { to: '/updates', label: 'Updates' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)

  const isAboutSectionActive = aboutSubLinks.some((item) =>
    pathname.startsWith(item.to)
  )

  useEffect(() => {
    setAboutOpen(false)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMouseDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAboutOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setAboutOpen(false)
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', onMouseDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-gray-200/80 bg-white/95 shadow-md backdrop-blur-md'
            : 'border-b border-gray-100 bg-white'
        }`}
      >
        {/* Top Contact Bar */}
        <div
          className={`hidden overflow-hidden bg-spf-forest text-white transition-all duration-300 md:block ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${spfContent.email}`}
                className="inline-flex items-center gap-1.5 text-green-100 transition-colors hover:text-spf-sun"
              >
                <Mail className="h-3.5 w-3.5 text-spf-sun" />
                <span>{spfContent.email}</span>
              </a>
              <a
                href={`tel:${spfContent.phone}`}
                className="inline-flex items-center gap-1.5 text-green-100 transition-colors hover:text-spf-sun"
              >
                <Phone className="h-3.5 w-3.5 text-spf-sun" />
                <span>{spfContent.phone}</span>
              </a>
            </div>
            <div className="inline-flex items-center gap-1.5 text-green-100">
              <MapPin className="h-3.5 w-3.5 text-spf-sun" />
              <span>Mundri West County, Western Equatoria State</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? 'py-2' : 'py-3'
          }`}
        >
          {/* Brand Logo Lockup */}
          <Link to="/" className="group flex shrink-0 items-center gap-3.5">
            <div
              className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-spf-surface via-white to-emerald-50/70 p-1.5 shadow-sm ring-1 ring-black/5 transition-all duration-300 group-hover:border-spf-leaf/40 group-hover:shadow-md ${
                scrolled ? 'h-12 w-12' : 'h-14 w-14 sm:h-16 sm:w-16'
              }`}
            >
              <img
                src={spfLogo}
                alt={`${spfContent.name} logo`}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0">
              <p
                className={`font-display font-bold leading-tight tracking-tight text-spf-forest transition-all duration-300 ${
                  scrolled ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                }`}
              >
                {spfContent.name}
              </p>
              <p className="mt-0.5 text-[11px] font-medium tracking-wide text-gray-500">
                Conservation • Climate • Food Security
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-spf-forest'
                    : 'text-gray-700 hover:text-spf-forest'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-spf-leaf transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {/* About Us Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                aria-expanded={aboutOpen}
                aria-haspopup="menu"
                onClick={() => setAboutOpen((prev) => !prev)}
                className={`relative inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                  isAboutSectionActive
                    ? 'text-spf-forest'
                    : 'text-gray-700 hover:text-spf-forest'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    aboutOpen ? 'rotate-180 text-spf-leaf' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-spf-leaf transition-transform duration-300 ${
                    isAboutSectionActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>

              {aboutOpen && (
                <div role="menu" className="absolute left-0 top-full w-64 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-xl ring-1 ring-black/5">
                    {aboutSubLinks.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        role="menuitem"
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-2.5 transition-colors ${
                            isActive
                              ? 'bg-spf-surface text-spf-forest'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-spf-forest'
                          }`
                        }
                      >
                        <div className="text-sm font-semibold">{sub.label}</div>
                        <div className="text-xs text-gray-500">
                          {sub.description}
                        </div>
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-spf-forest'
                      : 'text-gray-700 hover:text-spf-forest'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-spf-leaf transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-spf-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-spf-leaf hover:shadow-md"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </nav>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="relative z-50 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-spf-forest shadow-sm transition-colors hover:border-spf-leaf hover:bg-spf-surface lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            <div className="flex h-4 w-5 flex-col items-end justify-between">
              <span
                className={`block h-0.5 rounded-full bg-spf-forest transition-all duration-300 ease-in-out ${
                  open ? 'w-5 translate-y-[7px] rotate-45' : 'w-5'
                }`}
              />
              <span
                className={`block h-0.5 rounded-full bg-spf-leaf transition-all duration-300 ease-in-out ${
                  open ? 'w-0 opacity-0' : 'w-3.5 opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 rounded-full bg-spf-forest transition-all duration-300 ease-in-out ${
                  open ? 'w-5 -translate-y-[7px] -rotate-45' : 'w-4'
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-spf-forest/40 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Mobile Slide-In Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-4/5 max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-emerald-900/10 bg-spf-surface p-1">
              <img
                src={spfLogo}
                alt={`${spfContent.name} logo`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold text-spf-forest">
                {spfContent.shortName}
              </span>
              <span className="block text-[10px] font-medium text-gray-500">
                Conservation • Climate
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-spf-surface text-spf-forest transition-colors hover:bg-green-100"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Navigation
          </p>
          <div className="flex flex-col gap-1.5">
            <NavLink
              to="/"
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all ${
                  isActive
                    ? 'bg-spf-surface font-semibold text-spf-forest'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-spf-forest'
                }`
              }
            >
              <span>Home</span>
              <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf opacity-70" />
            </NavLink>

            <div>
              <button
                type="button"
                aria-expanded={mobileAboutOpen}
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all ${
                  isAboutSectionActive
                    ? 'bg-spf-surface font-semibold text-spf-forest'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-spf-forest'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 text-spf-leaf transition-transform duration-200 ${
                    mobileAboutOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileAboutOpen && (
                <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-green-100 pl-3">
                  {aboutSubLinks.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-spf-surface font-semibold text-spf-forest'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-spf-forest'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all ${
                    isActive
                      ? 'bg-spf-surface font-semibold text-spf-forest'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-spf-forest'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf opacity-70" />
              </NavLink>
            ))}
          </div>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-spf-forest px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-spf-leaf"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>

        <div className="border-t border-gray-100 bg-spf-surface px-5 py-4 text-xs text-gray-600">
          <a
            href={`tel:${spfContent.phone}`}
            className="flex items-center gap-2 py-1 hover:text-spf-forest"
          >
            <Phone className="h-3.5 w-3.5 text-spf-leaf" />
            <span>{spfContent.phone}</span>
          </a>
          <a
            href={`mailto:${spfContent.email}`}
            className="flex items-center gap-2 break-all py-1 hover:text-spf-forest"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-spf-leaf" />
            <span>{spfContent.email}</span>
          </a>
        </div>
      </aside>
    </>
  )
}