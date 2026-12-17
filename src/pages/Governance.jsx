import { Link } from 'react-router-dom'
import {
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
    title: 'Certified Public Accountant (CPA) Oversight',
    detail:
      'Financial management anchored by CPA-certified expertise enforcing strict accounting standards.',
    icon: Landmark,
  },
  {
    title: 'Segregated Grant Accounting & 100% Traceability',
    detail:
      'Dedicated grant tracking so every dollar is accounted for against its intended project line item.',
    icon: FileCheck2,
  },
  {
    title: 'Competitive Procurement Procedures',
    detail:
      'Transparent vendor selection and purchasing controls across field and administrative operations.',
    icon: Scale,
  },
  {
    title: 'Dual-Signature Controls & 0% Indirect Overhead',
    detail:
      'Dual-authorization internal controls paired with zero indirect overhead so funds reach field work.',
    icon: ShieldCheck,
  },
]

export default function Governance() {
  return (
    <div className="overflow-x-clip bg-white">
      {/* COMPACT EDITORIAL HERO */}
      <section className="relative bg-spf-forest text-white">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80"
          alt="Mundri West landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/90 to-spf-leaf/75" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              Accountability &amp; Trust
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Governance &amp;{' '}
              <span className="text-spf-sun">Accountability</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-100 sm:text-lg">
              Sustainable Peace Foundation pairs deep grassroots legitimacy in
              Mundri West County with CPA-managed fiduciary controls and 0%
              indirect overhead[cite: 1].
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING FIDUCIARY SUMMARY STRIP */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={100}>
          <div className="grid gap-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:grid-cols-3 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-spf-surface font-display text-lg font-bold text-spf-forest">
                0%
              </div>
              <div>
                <p className="font-display text-base font-bold text-spf-forest">
                  Indirect Overhead
                </p>
                <p className="text-xs text-gray-600">
                  Strict adherence to grant budgets[cite: 1]
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:border-x sm:border-gray-100 sm:px-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-spf-surface font-display text-lg font-bold text-spf-forest">
                100%
              </div>
              <div>
                <p className="font-display text-base font-bold text-spf-forest">
                  Fund Traceability
                </p>
                <p className="text-xs text-gray-600">
                  CPA-managed grant accounting[cite: 1]
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-spf-surface text-spf-forest">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-spf-forest">
                  4 Payams Rooted
                </p>
                <p className="text-xs text-gray-600">
                  {spfContent.payams.join(', ')}[cite: 1]
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* THREE GOVERNANCE PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Institutional Standards
            </span>
            <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
              How We Steward Trust
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Built for grassroots credibility in rural South Sudan and
              institutional readiness with foundations and bilateral partners[cite: 1].
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {spfContent.governance.map((item, idx) => {
            const Icon = governanceIcons[idx] || FileCheck2
            return (
              <Reveal key={item.title} delay={idx * 120}>
                <div className="group flex h-full flex-col rounded-2xl border border-gray-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-green-200 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-spf-surface text-spf-forest transition-colors duration-300 group-hover:bg-spf-forest group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-gray-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-spf-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* FINANCIAL CONTROLS & DONOR COMPLIANCE */}
      <section className="bg-spf-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Fiduciary Safeguards
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Financial Controls &amp; Donor Compliance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                Practical internal controls designed to keep grant resources
                accountable, transparent, and focused on community outcomes[cite: 1].
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {controlItems.map((control, idx) => {
              const ControlIcon = control.icon
              return (
                <Reveal key={control.title} delay={idx * 90}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-green-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-spf-surface text-spf-forest">
                      <ControlIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-spf-forest">
                          {control.title}
                        </h3>
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-spf-leaf" />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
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
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-14 text-white shadow-2xl sm:px-14 sm:py-16">
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
              alt="Forest conservation canopy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-900/85 to-stone-800/75" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
                  Partnership &amp; Compliance
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Looking for a transparent local partner in South Sudan?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                  Connect with our leadership and finance team to discuss pilot
                  grants, multi-year partnerships, or compliance documentation[cite: 1].
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-stone-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Explore Programs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}