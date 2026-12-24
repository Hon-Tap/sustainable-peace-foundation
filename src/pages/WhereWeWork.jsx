import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Compass,
  MapPin,
  Sprout,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'

const payamImages = [
  '/images/WesternEquatoria greenness.jpg',
  '/images/farm-land.jpg',
  '/images/farm-produce.png',
  '/images/sustainable work.jpg',
]

const communityPartners = [
  'Traditional Chiefs & Elders',
  'Women’s Associations',
  'Youth Groups',
  'Payam & County Administrators',
]

export default function WhereWeWork() {
  const [selectedPayam, setSelectedPayam] = useState(spfContent.payams[0])

  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* HERO — harmonized with About, Team, Programs & Home */}
      <section className="relative overflow-hidden bg-spf-forest py-16 text-white sm:py-20">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Mundri West County landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/85 to-emerald-950/90" />

        <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-spf-sun backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5" />
              Field Footprint
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Where We <span className="text-spf-sun">Work</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
              Headquartered in{' '}
              <span className="font-semibold text-white">
                {spfContent.location}
              </span>
              , we work directly alongside traditional chiefs, women’s
              associations, youth groups, and payam administrators across four
              operational payams.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING HEADQUARTERS & FOOTPRINT CARD */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={100}>
          <div className="grid gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xl sm:grid-cols-3 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest">
                <Building2 className="h-6 w-6 text-spf-leaf" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Headquarters &amp; Field Base
                </p>
                <p className="mt-1 font-display text-base font-bold text-spf-forest">
                  Mundri West County
                </p>
                <p className="text-xs text-stone-600">
                  Western Equatoria State, South Sudan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:border-x sm:border-stone-100 sm:px-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest">
                <Compass className="h-6 w-6 text-spf-leaf" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Operational Coverage
                </p>
                <p className="mt-1 font-display text-base font-bold text-spf-forest">
                  {spfContent.payams.length} Payams
                </p>
                <p className="text-xs text-stone-600">
                  {spfContent.payams.join(', ')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest">
                <Sprout className="h-6 w-6 text-spf-leaf" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Approach
                </p>
                <p className="mt-1 font-display text-base font-bold text-spf-forest">
                  Grassroots &amp; Science-Led
                </p>
                <p className="text-xs text-stone-600">
                  Locally anchored field teams
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* OPERATIONAL PAYAMS GRID */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Operational Payams
            </span>
            <h2 className="mt-2 text-2xl font-bold text-spf-forest sm:text-4xl">
              Four Payams in Mundri West County
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Select a payam card to highlight its active operational focus in
              Mundri West County, Western Equatoria State.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {spfContent.payams.map((payam, idx) => {
            const isSelected = selectedPayam === payam
            const image = payamImages[idx % payamImages.length]
            return (
              <Reveal key={payam} delay={idx * 90}>
                <button
                  type="button"
                  onClick={() => setSelectedPayam(payam)}
                  className={`group flex h-full w-full flex-col overflow-hidden rounded-3xl border text-left transition-all duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-spf-leaf bg-spf-surface shadow-lg ring-2 ring-spf-leaf/25'
                      : 'border-stone-200 bg-white shadow-xs hover:border-green-200 hover:shadow-lg'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={encodeURI(image)}
                      alt={`${payam} Payam landscape`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-spf-forest shadow-xs">
                      <MapPin className="h-4 w-4 text-spf-leaf" />
                    </span>
                    {isSelected && (
                      <span className="absolute right-3 top-3 rounded-full bg-spf-sun px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-spf-forest shadow-xs">
                        Active
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-spf-leaf">
                      Payam 0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-spf-forest">
                      {payam}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-stone-600">
                      Mundri West County, Western Equatoria State, South Sudan
                    </p>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* GRASSROOTS PARTNERSHIPS SECTION */}
      <section className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-spf-leaf">
                <Users className="h-4 w-4" />
                Local Stewardship
              </span>
              <h2 className="mt-2 text-2xl font-bold text-spf-forest sm:text-4xl">
                Working Side by Side With Communities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                Our work across {selectedPayam} and neighboring payams is
                rooted in direct collaboration with local leaders and community
                institutions.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {communityPartners.map((partner, idx) => (
              <Reveal key={partner} delay={idx * 90}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-stone-200 bg-spf-surface p-5 shadow-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white font-display text-sm font-bold text-spf-forest ring-1 ring-green-100">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-bold text-spf-forest">{partner}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-spf-forest px-8 py-12 text-white shadow-xl sm:px-12 sm:py-14">
            <img
              src={encodeURI('/images/sustainable work.jpg')}
              alt="Community field engagement in South Sudan"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun">
                  Connect in Mundri West
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl">
                  Planning field work or partnerships in Western Equatoria?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
                  Get in touch with our team based in Mundri West County to
                  coordinate across Kotobi, Bangolo, Mundri Central, and Amadi
                  Payams.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-spf-forest shadow-md transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Our Programs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}