import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/where-we-work', label: 'Where We Work' },
  { to: '/governance', label: 'Governance' },
  { to: '/updates', label: 'Updates' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Detect scroll for shrinking effect & hiding contact top bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll & support Escape key when mobile drawer is open
  useEffect(() => {
    if (!open) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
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
        {/* Top Contact Bar — collapses smoothly on scroll */}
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

        {/* Main Navigation Bar — shrinks on scroll */}
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? 'py-2' : 'py-3.5'
          }`}
        >
          <Link to="/" className="group flex items-center gap-3">
            <img
              src={spfLogo}
              alt={`${spfContent.name} logo`}
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-10' : 'h-12 sm:h-14'
              }`}
            />
            <div className="hidden sm:block">
              <p
                className={`font-display font-bold leading-tight text-spf-forest transition-all duration-300 ${
                  scrolled ? 'text-sm' : 'text-base'
                }`}
              >
                {spfContent.name}
              </p>
              <p className="text-[11px] font-medium tracking-wide text-gray-500">
                Conservation • Climate • Food Security
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium transition-colors ${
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
              className="group inline-flex items-center gap-1.5 rounded-full bg-spf-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-spf-leaf hover:shadow-md"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </nav>

          {/* Custom Animated Hamburger Button (Mobile / Tablet) */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-spf-forest shadow-sm transition-colors hover:border-spf-leaf hover:bg-spf-surface md:hidden"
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
        className={`fixed inset-0 z-40 bg-spf-forest/40 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Mobile 3/4-Width Slide-In Drawer from Right */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-3/4 max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src={spfLogo}
              alt={`${spfContent.name} logo`}
              className="h-9 w-auto object-contain"
            />
            <span className="font-display text-sm font-bold text-spf-forest">
              {spfContent.shortName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-spf-surface text-spf-forest transition-colors hover:bg-green-100"
            aria-label="Close menu"
          >
            <span className="text-lg leading-none">&times;</span>
          </button>
        </div>

        {/* Drawer Links */}
        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Navigation
          </p>
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all ${
                    isActive
                      ? 'bg-spf-surface text-spf-forest font-semibold'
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

        {/* Drawer Footer Contacts */}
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
            className="flex items-center gap-2 py-1 break-all hover:text-spf-forest"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-spf-leaf" />
            <span>{spfContent.email}</span>
          </a>
        </div>
      </aside>
    </>
  )
}