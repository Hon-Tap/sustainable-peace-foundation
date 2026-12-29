import { Link } from 'react-router-dom'
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react'
import Reveal from './Reveal'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const footerLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/programs', label: 'Strategic Pillars' },
  { to: '/where-we-work', label: 'Where We Work' },
  { to: '/governance', label: 'Governance' },
  { to: '/updates', label: 'Field Updates' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Footer() {
  const phoneHref = spfContent?.phone || '+211917350360'
  const phoneDisplay = spfContent?.formattedPhone || phoneHref
  const websiteUrl = spfContent?.website || 'https://www.spf-southsudan.org'

  return (
    <footer className="border-t border-stone-200 bg-spf-surface text-stone-700">
      <div className="h-1 w-full bg-gradient-to-r from-spf-forest via-spf-leaf to-spf-sun" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Field Summary */}
            <div className="md:col-span-5">
              <Link
                to="/"
                className="group inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-spf-leaf"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-emerald-900/10 bg-white p-1.5 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={spfLogo}
                    alt={`${spfContent.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span className="block font-display text-lg font-bold leading-tight text-spf-forest">
                    {spfContent.name}
                  </span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-spf-leaf">
                    {spfContent.shortName} · South Sudan
                  </span>
                </div>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
                {spfContent.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {spfContent.payams.map((payam) => (
                  <span
                    key={payam}
                    className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-white px-3 py-1 text-[11px] font-semibold text-spf-forest shadow-2xs"
                  >
                    <MapPin className="h-3 w-3 text-spf-leaf" />
                    {payam}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-spf-forest">
                Explore
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 rounded-md py-0.5 text-stone-600 transition-colors hover:text-spf-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-spf-leaf"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-spf-leaf opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Field Base */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-spf-forest">
                Contact &amp; Field Base
              </h3>

              <div className="mt-4 space-y-3.5 rounded-3xl border border-emerald-200/70 bg-white p-5 shadow-xs">
                <div className="flex items-start gap-3 text-sm text-stone-700">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-spf-leaf" />
                  <span>{spfContent.location}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 shrink-0 text-spf-leaf" />
                  <a
                    href={`mailto:${spfContent.email}`}
                    className="break-all font-medium text-spf-forest transition-colors hover:text-spf-leaf hover:underline"
                  >
                    {spfContent.email}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-spf-leaf" />
                  <a
                    href={`tel:${phoneHref}`}
                    className="font-medium text-spf-forest transition-colors hover:text-spf-leaf hover:underline"
                  >
                    {phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3 border-t border-stone-100 pt-3 text-sm">
                  <Globe className="h-4 w-4 shrink-0 text-spf-leaf" />
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-spf-forest transition-colors hover:text-spf-leaf hover:underline"
                  >
                    <span>spf-southsudan.org</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {spfContent.name}. All rights
            reserved.
          </p>
          <p className="text-center sm:text-right">{spfContent.legalStatus}</p>
        </div>
      </div>
    </footer>
  )
}