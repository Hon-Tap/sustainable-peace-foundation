import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Handshake,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'

const governanceIcons = [Handshake, ShieldCheck, TrendingUp]

const controlItems = [
  {
    title: 'Accounting & Finance Oversight',
    detail:
      'Financial management anchored by degree-qualified accounting leadership enforcing strict ledger discipline and reporting standards.',
    icon: Landmark,
  },
  {
    title: 'Segregated Grant Accounting & 100% Traceability',
    detail:
      'Dedicated grant tracking so every contribution is accounted for against its approved project line item and audit trail.',
    icon: FileCheck2,
  },
  {
    title: 'Competitive Procurement Procedures',
    detail:
      'Documented quotations, vendor verification, and purchasing controls across field and administrative operations.',
    icon: Scale,
  },
  {
    title: 'Dual-Signature Controls & 0% Indirect Overhead',
    detail:
      'Dual-authorization internal controls paired with zero indirect overhead so donor funds stay focused on community work.',
    icon: ShieldCheck,
  },
]

const summaryMetrics = [
  {
    badge: '0%',
    title: 'Indirect Overhead',
    detail: 'Strict adherence to approved grant budgets',
    isText: true,
  },
  {
    badge: '100%',
    title: 'Fund Traceability',
    detail: 'Segregated grant accounting & reconciliations',
    isText: true,
  },
  {
    badge: 'MapPin',
    title: '4 Payams Rooted',
    detail: spfContent.payams.join(', '),
    isText: false,
  },
]

export default function Governance() {
  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* COMPACT EDITORIAL HERO */}
      <section className="relative bg-spf-forest text-white">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Mundri West County landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-18 lg:px-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to About Us
          </Link>

          <Reveal delay={60} direction="down">
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              Accountability &amp; Trust
            </span>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Governance &amp;{' '}
              <span className="text-spf-sun">Accountability</span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
              Sustainable Peace Foundation pairs deep grassroots legitimacy in
              Mundri West County with disciplined fiduciary controls and 0%
              indirect overhead.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING FIDUCIARY SUMMARY STRIP */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={80}>
          <div className="grid gap-4 rounded-3xl border border-stone-200/90 bg-white p-4 shadow-xl shadow-emerald-950/5 sm:grid-cols-3 sm:gap-5 sm:p-6">
            {summaryMetrics.map((metric) => (
              <div
                key={metric.title}
                className="group flex items-center gap-4 rounded-2xl border border-stone-100 bg-stone-50/70 p-4 transition-colors duration-200 hover:border-emerald-200 hover:bg-spf-surface/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white font-display text-base font-bold text-spf-forest shadow-2xs ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                  {metric.isText ? (
                    metric.badge
                  ) : (
                    <MapPin className="h-5 w-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-spf-forest">
                    {metric.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* THREE GOVERNANCE PILLARS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Institutional Standards
            </span>
            <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
              How We Steward Trust
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Built for grassroots credibility in rural South Sudan and
              institutional readiness with foundations and bilateral partners.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {spfContent.governance.map((item, idx) => {
            const Icon = governanceIcons[idx] || FileCheck2
            return (
              <Reveal key={item.title} delay={idx * 90}>
                <article className="group flex h-full flex-col rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest ring-1 ring-emerald-900/10 transition-colors duration-300 group-hover:bg-spf-forest group-hover:text-spf-sun">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-stone-100 px-3 py-1 font-display text-xs font-bold tracking-widest text-stone-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-spf-forest transition-colors group-hover:text-spf-leaf">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* FINANCIAL CONTROLS & DONOR COMPLIANCE */}
      <section className="border-y border-stone-200 bg-spf-surface py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Fiduciary Safeguards
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Financial Controls &amp; Donor Compliance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                Practical internal controls designed to keep grant resources
                accountable, transparent, and focused on community outcomes.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {controlItems.map((control, idx) => {
              const ControlIcon = control.icon
              return (
                <Reveal key={control.title} delay={idx * 80}>
                  <div className="group flex h-full items-start gap-4 rounded-3xl border border-emerald-200/70 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                      <ControlIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-spf-forest">
                          {control.title}
                        </h3>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-spf-leaf" />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                        {control.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-spf-forest px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <img
              src={encodeURI('/images/sustainable work.jpg')}
              alt="Community conservation and stewardship in South Sudan"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-xs">
                  Partnership &amp; Compliance
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Looking for a transparent local partner in South Sudan?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-green-100 sm:text-base">
                  Connect with our leadership and finance team to discuss pilot
                  grants, multi-year partnerships, or compliance documentation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-spf-forest shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                >
                  Meet Our Team
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}