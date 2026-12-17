import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home, Mail, Sprout } from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'

export default function NotFound() {
  return (
    <div className="relative overflow-x-clip bg-spf-surface py-20 sm:py-28">
      {/* Subtle decorative orbs */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-spf-leaf/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-spf-sun/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-gray-200/90 bg-white p-8 text-center shadow-xl sm:p-12">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest shadow-xs">
              <Compass className="h-7 w-7 text-spf-leaf" />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Error 404
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-spf-forest sm:text-4xl">
              Page Not Found
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
              The page you are looking for doesn’t exist or may have moved. Let’s
              get you back on track with{' '}
              <span className="font-semibold text-spf-forest">
                {spfContent.shortName}
              </span>
              .
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="group inline-flex items-center gap-2 rounded-full bg-spf-forest px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-spf-leaf"
              >
                <Home className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>

              <Link
                to="/programs"
                className="group inline-flex items-center gap-2 rounded-full border border-gray-200 bg-spf-surface px-6 py-3 text-sm font-semibold text-spf-forest transition-colors hover:border-spf-leaf hover:bg-green-50"
              >
                <Sprout className="h-4 w-4 text-spf-leaf" />
                <span>Explore Programs</span>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="mt-10 border-t border-gray-100 pt-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                Helpful Destinations
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-600">
                <Link
                  to="/about"
                  className="transition-colors hover:text-spf-forest"
                >
                  About Us
                </Link>
                <Link
                  to="/where-we-work"
                  className="transition-colors hover:text-spf-forest"
                >
                  Where We Work
                </Link>
                <Link
                  to="/governance"
                  className="transition-colors hover:text-spf-forest"
                >
                  Governance
                </Link>
                <Link
                  to="/updates"
                  className="transition-colors hover:text-spf-forest"
                >
                  Field Updates
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-spf-forest transition-colors hover:text-spf-leaf"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}