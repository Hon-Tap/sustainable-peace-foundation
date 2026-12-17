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
  biodiversity:
    'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
  agriculture:
    'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80',
  science_capacity:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  policy_partnerships:
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=80',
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

  return (
    <div className="overflow-x-clip bg-white">
      {/* UNIQUE VIBRANT HERO WITH RICH BACKDROP */}
      <section className="relative bg-spf-forest text-white">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
          alt="Sunlit highlands and green valleys"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/90 via-spf-leaf/75 to-emerald-950/85" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-spf-sun/20 blur-3xl" />
        <div className="absolute -right-20 top-6 h-72 w-72 rounded-full bg-spf-sky/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Our Work
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Core Strategic <span className="text-spf-sun">Pillars</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50 sm:text-lg">
              Our programs combine local ecological stewardship with practical
              science to build long-term food security and conservation outcomes
              in Mundri West County.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING QUICK-JUMP PILLAR BAR */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={100}>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 shadow-xl sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              {spfContent.pillars.map((pillar, idx) => (
                <a
                  key={pillar.id}
                  href={`#${pillar.id}`}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activePillar === pillar.id
                      ? 'border-spf-forest bg-spf-forest text-white'
                      : 'border-green-100 bg-spf-surface text-spf-forest hover:border-spf-leaf hover:bg-spf-forest hover:text-white'
                  }`}
                >
                  0{idx + 1}. {pillar.title.split(' ')[0]}
                </a>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
              <MapPin className="h-3.5 w-3.5 text-spf-leaf" />
              {spfContent.payams.join(' · ')}
            </span>
          </div>
        </Reveal>
      </section>

      {/* COMPACT & UNIQUE PILLARS GRID */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {spfContent.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.id] || Trees
            const image = pillarImages[pillar.id]
            const tags = pillarHighlights[pillar.id] || []
            const isHighlighted = activePillar === pillar.id

            return (
              <Reveal key={pillar.id} delay={idx * 100}>
                <article
                  id={pillar.id}
                  onClick={() =>
                    setActivePillar((prev) =>
                      prev === pillar.id ? null : pillar.id
                    )
                  }
                  className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isHighlighted
                      ? 'border-spf-leaf ring-2 ring-spf-leaf/25 shadow-lg'
                      : 'border-stone-200/90 shadow-xs hover:border-green-200'
                  }`}
                >
                  {/* Top Accent Strip */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-spf-forest via-spf-leaf to-spf-sun" />

                  {/* Compact Image Frame */}
                  <div className="relative h-40 w-full overflow-hidden">
                    <img
                      src={image}
                      alt={pillar.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-stone-950/15 to-transparent" />

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-spf-forest shadow-sm">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded-full bg-stone-950/75 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-spf-sun backdrop-blur-xs">
                        PILLAR 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Compact Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl font-bold leading-snug text-spf-forest">
                      {pillar.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-600">
                      {pillar.summary}
                    </p>

                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-stone-100 pt-4">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#FFFCF5] px-2.5 py-1 text-[11px] font-semibold text-spf-forest ring-1 ring-stone-200/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-12 text-white shadow-2xl sm:px-12 sm:py-14">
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
                  Collaborate With Us
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                  Partner on conservation, agriculture, or field research
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  Reach out to connect with our team in Mundri West County
                  across Kotobi, Bangolo, Mundri Central, and Amadi Payams.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-6 py-3 text-sm font-bold text-stone-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Partner With Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/where-we-work"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Where We Work
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}