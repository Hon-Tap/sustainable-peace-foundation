import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Compass,
  Handshake,
  MapPin,
  Sparkles,
  Sprout,
  Trees,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'

const pillarIcons = {
  biodiversity: Trees,
  agriculture: Sprout,
  science_capacity: Compass,
  policy_partnerships: Handshake,
}

const pillarImages = {
  biodiversity: '/images/WesternEquatoria greenness.jpg',
  agriculture: '/images/farm-land.jpg',
  science_capacity: '/images/farm-produce.png',
  policy_partnerships: '/images/sustainable work.jpg',
}

const pillarHighlights = {
  biodiversity: [
    'Habitat mapping',
    'Conservation bylaws',
    'Riparian agroforestry',
  ],
  agriculture: [
    'Farmer field schools',
    'Drought-tolerant crops',
    'Seed multiplication',
  ],
  science_capacity: [
    'GPS & climate tracking',
    'Soil & biodiversity data',
    'Open-access evidence',
  ],
  policy_partnerships: [
    'Local & regional forums',
    'Farmers & scientists',
    'County policy alignment',
  ],
}

export default function Programs() {
  const [activePillar, setActivePillar] = useState(null)

  const togglePillar = (id) => {
    setActivePillar((prev) => (prev === id ? null : id))
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* HERO — harmonized with Home, Team & Governance */}
      <section className="relative overflow-hidden bg-spf-forest py-16 text-white sm:py-20">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Western Equatoria green landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/85 to-emerald-950/90" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-6 sm:px-6 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-spf-sun backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Our Work
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Core Strategic <span className="text-spf-sun">Pillars</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
              Our programs combine local ecological stewardship with practical
              science to build long-term food security and conservation outcomes
              in Mundri West County.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING QUICK-JUMP PILLAR BAR */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={80}>
          <nav
            aria-label="Jump to strategic pillar"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-lg shadow-emerald-950/5 sm:px-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              {spfContent.pillars.map((pillar, idx) => {
                const isActive = activePillar === pillar.id
                return (
                  <a
                    key={pillar.id}
                    href={`#${pillar.id}`}
                    onClick={() => setActivePillar(pillar.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-spf-leaf ${
                      isActive
                        ? 'border-spf-forest bg-spf-forest text-white shadow-2xs'
                        : 'border-emerald-200/70 bg-spf-surface text-spf-forest hover:border-spf-forest hover:bg-spf-forest hover:text-white'
                    }`}
                  >
                    0{idx + 1}. {pillar.title.split(' ')[0]}
                  </a>
                )
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
              <MapPin className="h-3.5 w-3.5 text-spf-leaf" />
              {spfContent.payams.join(' · ')}
            </span>
          </nav>
        </Reveal>
      </section>

      {/* PILLARS GRID */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2">
          {spfContent.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.id] || Trees
            const image = pillarImages[pillar.id] || '/images/farm-land.jpg'
            const tags = pillarHighlights[pillar.id] || []
            const isHighlighted = activePillar === pillar.id

            return (
              <Reveal key={pillar.id} delay={idx * 85}>
                <article
                  id={pillar.id}
                  className={`group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5 ${
                    isHighlighted
                      ? 'border-spf-leaf ring-2 ring-spf-leaf/25 shadow-md'
                      : 'border-stone-200/90 shadow-xs hover:border-emerald-300'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <img
                      src={encodeURI(image)}
                      alt={pillar.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-spf-forest/80 via-spf-forest/20 to-transparent" />

                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-spf-forest shadow-sm ring-1 ring-black/5">
                        <Icon className="h-5 w-5 text-spf-leaf" />
                      </span>
                      <span className="rounded-full bg-spf-forest/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-spf-sun backdrop-blur-xs">
                        PILLAR 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-xl font-bold leading-snug text-spf-forest transition-colors group-hover:text-spf-leaf">
                        {pillar.title}
                      </h2>
                      <button
                        type="button"
                        aria-pressed={isHighlighted}
                        onClick={() => togglePillar(pillar.id)}
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-spf-leaf ${
                          isHighlighted
                            ? 'bg-spf-forest text-spf-sun'
                            : 'bg-stone-100 text-stone-600 hover:bg-spf-surface hover:text-spf-forest'
                        }`}
                      >
                        {isHighlighted ? 'Selected' : 'Highlight'}
                      </button>
                    </div>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600">
                      {pillar.summary}
                    </p>

                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-stone-100 pt-4">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-spf-surface px-3 py-1 text-[11px] font-semibold text-spf-forest ring-1 ring-emerald-200/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                      <Link
                        to="/contact"
                        state={{ topic: pillar.title }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spf-forest transition-colors hover:text-spf-leaf"
                      >
                        <span>Discuss this pillar</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <span className="text-[11px] text-stone-400">
                        Mundri West County
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* CTA SECTION — harmonized with Team, Governance & About */}
      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-spf-forest px-6 py-12 text-white shadow-xl sm:px-12">
              <img
                src={encodeURI('/images/sustainable work.jpg')}
                alt="Community field work in South Sudan"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />

              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun">
                    Collaborate With Us
                  </span>
                  <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                    Partner on conservation, agriculture, or field research
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-green-50/90">
                    Reach out to connect with our team in Mundri West County
                    across Kotobi, Bangolo, Mundri Central, and Amadi Payams.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 lg:shrink-0">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-6 py-3 text-sm font-bold text-spf-forest shadow-sm transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    Partner With Us
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/where-we-work"
                    className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    Where We Work
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}